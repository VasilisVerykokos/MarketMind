// The beginner read: the six core indicators' stances, the overall read, and each one's track record.
// Rules are recorded in PRODUCT.md; evidence for describing (not forecasting) in docs/indicator-research.md.
// Type-only imports keep this file runnable by scripts/check-read.ts under plain Node.
import type { SignalEvent } from '../types';

export type CoreKey = 'sma' | 'macd' | 'rsi' | 'stochastic' | 'bollinger' | 'obv';
export type Family = 'trend' | 'momentum' | 'volatility' | 'volume';
export type Stance = 'buy' | 'sell' | 'neutral';
export type ReadLabel = 'strongBullish' | 'leanBullish' | 'mixed' | 'leanBearish' | 'strongBearish' | 'quiet';

/** Chosen for distinct jobs and plain explanations, not accuracy (none tested better than chance). */
export const CORE: ReadonlyArray<{ key: CoreKey; family: Family }> = [
    { key: 'sma', family: 'trend' },
    { key: 'macd', family: 'trend' },
    { key: 'rsi', family: 'momentum' },
    { key: 'stochastic', family: 'momentum' },
    { key: 'bollinger', family: 'volatility' },
    { key: 'obv', family: 'volume' },
];

/** A signal counts toward an indicator's stance for this many trading days, including the day it fired. */
export const STANCE_WINDOW = 10;
/** Track records score each signal this many trading days later. */
export const RECORD_HORIZON = 5;
/** Below this many scored signals a record is shown as "too few to judge". */
export const MIN_RECORD_SIGNALS = 5;
/** This many of six agreeing turns "lean" into "clearly". */
export const STRONG_COUNT = 4;

export interface IndicatorStance {
    key: CoreKey;
    stance: Stance;
    signal: SignalEvent | null;
    /** Trading days since the signal fired (0 = the day itself), or null when neutral. */
    sessionsAgo: number | null;
}

/** An indicator's stance on day `index`: its latest signal within the window, else neutral. */
export function stanceAt(signals: readonly SignalEvent[], key: CoreKey, index: number): IndicatorStance {
    let latest: SignalEvent | null = null;
    for (const s of signals) {
        if (s.indicator !== key || s.index > index || index - s.index >= STANCE_WINDOW) continue;
        if (!latest || s.index >= latest.index) latest = s;
    }
    return latest
        ? { key, stance: latest.type === 'Buy' ? 'buy' : 'sell', signal: latest, sessionsAgo: index - latest.index }
        : { key, stance: 'neutral', signal: null, sessionsAgo: null };
}

export function labelFor(up: number, down: number): ReadLabel {
    if (up === 0 && down === 0) return 'quiet';
    if (up >= STRONG_COUNT) return 'strongBullish';
    if (down >= STRONG_COUNT) return 'strongBearish';
    if (up > down) return 'leanBullish';
    if (down > up) return 'leanBearish';
    return 'mixed';
}

export interface Read {
    label: ReadLabel;
    up: number;
    down: number;
    neutral: number;
    stances: IndicatorStance[];
}

/** The overall read on day `index`. */
export function readAt(signals: readonly SignalEvent[], index: number): Read {
    const stances = CORE.map(c => stanceAt(signals, c.key, index));
    const up = stances.filter(s => s.stance === 'buy').length;
    const down = stances.filter(s => s.stance === 'sell').length;
    return { label: labelFor(up, down), up, down, neutral: stances.length - up - down, stances };
}

/** Positions of the days the read switched between up and down; mixed and quiet days don't break or start a run. */
export function directionChangeDays(reads: ReadonlyArray<Pick<Read, 'up' | 'down'>>): number[] {
    let last = 0;
    const days: number[] = [];
    reads.forEach(({ up, down }, i) => {
        const dir = Math.sign(up - down);
        if (dir === 0) return;
        if (last !== 0 && dir !== last) days.push(i);
        last = dir;
    });
    return days;
}

export const directionChanges = (reads: ReadonlyArray<Pick<Read, 'up' | 'down'>>) => directionChangeDays(reads).length;

/** How far back the read card looks for the last change of direction: about a year of trading days. */
export const CHANGE_LOOKBACK = 250;

export interface DirectionChange {
    /** The day the read turned. */
    index: number;
    dir: 'up' | 'down';
    /** When today's read is split or quiet: the first day of that run, so "turned up" isn't read as "still up". */
    since: number | null;
}

/** The latest day the read switched direction, looking back CHANGE_LOOKBACK days from `index`; null if it didn't. */
export function lastDirectionChange(signals: readonly SignalEvent[], index: number): DirectionChange | null {
    const from = Math.max(0, index - CHANGE_LOOKBACK + 1);
    const reads = Array.from({ length: index - from + 1 }, (_, i) => readAt(signals, from + i));
    const days = directionChangeDays(reads);
    if (!days.length) return null;
    const turned = days[days.length - 1];
    const today = reads[reads.length - 1];
    let since: number | null = null;
    if (today.up === today.down) {
        since = reads.length - 1;
        while (since > turned && reads[since - 1].label === today.label) since--;
        since += from;
    }
    return { index: from + turned, dir: reads[turned].up > reads[turned].down ? 'up' : 'down', since };
}

export interface TrackRecord {
    /** Signals whose price RECORD_HORIZON days later moved the signalled way. */
    hits: number;
    /** Signals old enough to score. */
    scored: number;
    /** How often the price moved the signalled way over any RECORD_HORIZON-day window (0–1), or null with no scored signals. */
    baseline: number | null;
    enough: boolean;
}

/** One indicator's record on this stock, next to the stock's own odds of moving that way anyway. */
export function trackRecord(rows: ReadonlyArray<{ price: number }>, signals: readonly SignalEvent[], key: CoreKey): TrackRecord {
    const score = scoreSignals(rows, signals.filter(s => s.indicator === key));
    return { ...score, enough: score.scored >= MIN_RECORD_SIGNALS };
}

export type Verdict = 'better' | 'same' | 'worse';

/** A leaning indicator whose signals haven't beaten normal odds on this stock: its lean shouldn't be taken at face value. */
export const isNoise = (stance: Stance, verdict: Verdict | null) => stance !== 'neutral' && (verdict === 'same' || verdict === 'worse');

/** Half-width (0–1) of the 95% band chance alone would give `n` signals around normal odds p: 1.96·√(p(1−p)/n). */
export const chanceBand = (baseline: number, n: number) => 1.96 * Math.sqrt((baseline * (1 - baseline)) / n);

/**
 * "About the same" unless the record sits outside the chance band around the normal odds.
 * Compares whole percents, so the verdict always agrees with the rounded numbers shown beside it.
 */
export function verdictFor(hitShare: number, baseline: number, n: number): Verdict {
    const band = chanceBand(baseline, n) * 100;
    const diff = Math.round(hitShare * 100) - Math.round(baseline * 100);
    return diff > band ? 'better' : diff < -band ? 'worse' : 'same';
}

/** A record's verdict, or null below MIN_RECORD_SIGNALS. */
export const recordVerdict = (r: TrackRecord): Verdict | null =>
    r.enough && r.baseline !== null ? verdictFor(r.hits / r.scored, r.baseline, r.scored) : null;

/** Today's leaning indicators that haven't beaten normal odds, by direction, out of all leaning: at 2 or more the noise point is said once, above the cards. */
export function noiseLeans(read: Read, records: Record<CoreKey, TrackRecord>) {
    const noisy = read.stances.filter(s => isNoise(s.stance, recordVerdict(records[s.key])));
    const up = noisy.filter(s => s.stance === 'buy').length;
    return { n: noisy.length, up, down: noisy.length - up, leaning: read.up + read.down };
}
export type NoiseLeans = ReturnType<typeof noiseLeans>;

export type Evidence =
    | {
        verdict: Verdict; hit: number; baseline: number;
        /** Indicators pooled (pointing now, with enough signals) out of those pointing now. */
        pooled: number; pointing: number;
        /** Some pooled indicator's own card shows a different verdict: pooling more signals narrows the band. */
        differsFromCards: boolean;
    }
    | { verdict: 'tooFew'; pointing: number }
    | null;

/** How the indicators behind today's read have done on this stock, pooled; null when none point either way. */
export function evidenceFor(read: Read, records: Record<CoreKey, TrackRecord>): Evidence {
    const pointing = read.stances.filter(s => s.stance !== 'neutral').map(s => records[s.key]);
    if (pointing.length === 0) return null;
    const pooled = pointing.filter((r): r is TrackRecord & { baseline: number } => r.enough && r.baseline !== null);
    let hits = 0, scored = 0, expected = 0;
    for (const r of pooled) {
        hits += r.hits;
        scored += r.scored;
        expected += r.baseline * r.scored;
    }
    if (scored === 0) return { verdict: 'tooFew', pointing: pointing.length };
    const verdict = verdictFor(hits / scored, expected / scored, scored);
    return {
        verdict, hit: hits / scored, baseline: expected / scored,
        pooled: pooled.length, pointing: pointing.length,
        differsFromCards: pooled.some(r => verdictFor(r.hits / r.scored, r.baseline, r.scored) !== verdict),
    };
}

export type Strength = 'quiet' | 'tooFew' | 'little' | 'some';

/** How much today's read is worth on this stock: the headline leads with this, the count comes second. */
export function strengthFor(read: Read, evidence: Evidence): Strength {
    if (read.label === 'quiet') return 'quiet';
    // A split read points nowhere, whatever the records say
    if (read.label === 'mixed') return 'little';
    if (!evidence || evidence.verdict === 'tooFew') return 'tooFew';
    return evidence.verdict === 'better' ? 'some' : 'little';
}

/** Scores signals RECORD_HORIZON days later, next to the stock's own odds of moving each signal's way. */
export function scoreSignals(rows: ReadonlyArray<{ price: number }>, signals: readonly SignalEvent[]): Omit<TrackRecord, 'enough'> {
    const H = RECORD_HORIZON;
    let rose = 0, fell = 0, windows = 0;
    for (let i = 0; i + H < rows.length; i++) {
        windows++;
        if (rows[i + H].price > rows[i].price) rose++;
        else if (rows[i + H].price < rows[i].price) fell++;
    }
    const pUp = windows ? rose / windows : 0;
    const pDown = windows ? fell / windows : 0;

    let hits = 0, scored = 0, expected = 0;
    for (const s of signals) {
        if (s.index + H >= rows.length) continue;
        scored++;
        const later = rows[s.index + H].price;
        const isBuy = s.type === 'Buy';
        if (isBuy ? later > s.price : later < s.price) hits++;
        expected += isBuy ? pUp : pDown;
    }
    return { hits, scored, baseline: scored ? expected / scored : null };
}
