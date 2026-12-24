// Self-check for the Advanced tools' calculations (src/utils/tools). Run: npm run check
// Expected numbers are worked by hand; the sums are in the comments.
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { runStrategy } from '../src/utils/tools/strategy.ts';
import { startPractice, practiceStep, practiceView, type PracticeGame, type PracticeAction } from '../src/utils/tools/practice.ts';
import { planRisk, averageTrueRange, type RiskInput } from '../src/utils/tools/riskPlan.ts';
import { riskReport } from '../src/utils/tools/riskReport.ts';
import { parseNumber } from '../src/utils/tools/parseNumber.ts';
import type { StockData, SignalEvent } from '../src/types/index.ts';

// analysis.ts imports './indicators' without an extension, which plain Node cannot resolve on its own
registerHooks({ resolve: (spec, context, next) => next(/^\.\.?\/[^.]+$/.test(spec) ? `${spec}.ts` : spec, context) });
const { analyze } = await import('../src/utils/analysis.ts');

const near = (actual: number, expected: number, message?: string) =>
    assert.ok(Math.abs(actual - expected) < 1e-6, `${message ?? 'number'}: got ${actual}, expected ${expected}`);
const day = (i: number) => new Date(2025, 0, 1 + i).toISOString();
const row = (i: number, open: number, price: number): StockData =>
    ({ date: day(i), originalDate: '', open, price, high: Math.max(open, price), low: Math.min(open, price), volume: 1000, changePercent: 0 });
const bars = (pairs: [number, number][]) => pairs.map(([open, close], i) => row(i, open, close));
const sig = (index: number, type: 'Buy' | 'Sell', indicator: SignalEvent['indicator'] = 'sma'): SignalEvent =>
    ({ index, date: day(index), price: 0, type, reason: 'test', indicator });

// ---------- Strategy tester ----------
const options = { indicator: 'sma' as const, feePct: 1, startAmount: 1010 };
const run = (rows: StockData[], signals: SignalEvent[], o = options) => {
    const result = runStrategy(rows, signals, o);
    assert.ok(result.ok, 'strategy ran');
    return result;
};

// [open, close] per day
const six = bars([[10, 10], [10, 11], [12, 9], [12, 12], [9, 9], [9, 10]]);
const sixSignals = [
    sig(0, 'Buy'), sig(0, 'Buy'),       // two methods on one day count once
    sig(1, 'Buy'),                      // already holding: ignored
    sig(1, 'Sell', 'rsi'),              // another indicator: ignored
    sig(2, 'Sell'), sig(3, 'Sell'),     // the second is out already: ignored
    sig(4, 'Buy'), sig(5, 'Sell'),      // day 5 is the last: no next open to act on
];
const s = run(six, sixSignals);
// Buy day 1 at 10: 1010 / (10 × 1.01) = 100 shares, fee 10. Sell day 3 at 12: 1200 − fee 12 = 1188.
// Buy day 5 at 9: 1188 / (9 × 1.01) = 130.693069 shares, fee 1188 / 1.01 × 0.01 = 11.762376. At close 10: 1306.930693.
assert.deepEqual(s.days.map(d => Math.round(d.strategy * 100) / 100), [1010, 1100, 900, 1188, 1188, 1306.93]);
assert.deepEqual(s.days.map(d => d.invested), [false, true, true, false, false, true]);
assert.equal(s.days[3].date, day(3));
assert.deepEqual(
    s.trades.map(t => [t.entryIndex, t.entryDate, t.entryPrice, t.exitIndex, t.exitDate, t.exitPrice, t.open]),
    [[1, day(1), 10, 3, day(3), 12, false], [5, day(5), 9, null, null, 10, true]],
);
near(s.trades[0].resultPct, 17.623762, 'closed trade after both fees: 1188 / 1010 − 1');
near(s.trades[1].resultPct, 10.011001, 'open trade, entry fee only: 1306.930693 / 1188 − 1');
near(s.strategy.finalValue, 1306.930693);
near(s.strategy.returnPct, 29.399078, '1306.930693 / 1010 − 1');
near(s.strategy.feesPaid, 33.762376, '10 + 12 + 11.762376');
near(s.strategy.worstFallPct, 18.181818, '1100 → 900');
// Final value = start + price moves of the trades − fees
near(s.strategy.finalValue, 1010 + s.trades.reduce((sum, t) => sum + t.shares * (t.exitPrice - t.entryPrice), 0) - s.strategy.feesPaid);
near(s.strategy.finalValue, 1010 + 100 * (12 - 10) + 130.693069306931 * (10 - 9) - 33.762376);
// Holding: 100 shares from day 0 at 10, fee 10 → 1000, 1100, 900, 1200, 900, 1000
assert.deepEqual(s.days.map(d => Math.round(d.holding * 100) / 100), [1000, 1100, 900, 1200, 900, 1000]);
near(s.holding.finalValue, 1000);
near(s.holding.returnPct, -0.990099);
near(s.holding.feesPaid, 10);
near(s.holding.worstFallPct, 25, '1200 → 900');
near(s.investedShare, 0.5, 'days 1, 2 and 5 of 6');
assert.equal(s.tradeCount, 2);
assert.equal(s.tooFew, true);

// No trades: the money is untouched and no fee is paid; holding still pays its entry fee
const idle = run(six, []);
assert.deepEqual([idle.strategy.finalValue, idle.strategy.feesPaid, idle.strategy.returnPct, idle.strategy.worstFallPct], [1010, 0, 0, 0]);
assert.deepEqual([idle.trades.length, idle.tradeCount, idle.investedShare, idle.tooFew], [0, 0, 0, true]);
near(idle.holding.feesPaid, 10);

// Opposite signals on the same day cancel out
assert.equal(run(six, [sig(0, 'Buy'), sig(0, 'Sell')]).tradeCount, 0);
// The fall is measured from the money put in: buying costs the fee on day one
near(run(bars([[10, 10]]), []).holding.worstFallPct, 0.990099, 'one row: 1010 → 1000');

// A missing or zero open: the order waits for the next usable one
for (const bad of [0, NaN]) {
    const gap = run(bars([[10, 10], [bad, 11], [12, 12]]), [sig(0, 'Buy')]);
    assert.deepEqual([gap.trades[0].entryIndex, gap.trades[0].entryPrice], [2, 12]);
}
// A missing close carries the last known price
const holes = run([row(0, 10, 10), row(1, 10, NaN), row(2, NaN, NaN)], [sig(0, 'Buy')]);
assert.deepEqual(holes.days.map(d => Math.round(d.holding)), [1000, 1000, 1000]);
assert.ok(holes.days.every(d => Number.isFinite(d.strategy)));
// Zero volume changes nothing (CSV files without a volume column read as zero)
assert.deepEqual(run(six.map(r => ({ ...r, volume: 0 })), sixSignals), s);
// Identical prices: only fees move the money
near(run(bars([[10, 10], [10, 10], [10, 10]]), [sig(0, 'Buy'), sig(1, 'Sell')]).strategy.finalValue, 990, '1000 shares-worth sold at 10, fee 10');

// 10 completed trades are enough to judge; 9 and an open one are not
const flat = bars(Array.from({ length: 22 }, () => [10, 10] as [number, number]));
const flips = Array.from({ length: 20 }, (_, i) => sig(i, i % 2 ? 'Sell' : 'Buy'));
assert.deepEqual([run(flat, flips).tradeCount, run(flat, flips).tooFew], [10, false]);
assert.deepEqual([run(flat, flips.slice(0, 19)).tradeCount, run(flat, flips.slice(0, 19)).tooFew], [10, true]);

assert.deepEqual(runStrategy([], [], options), { ok: false, error: 'noData' });
assert.deepEqual(runStrategy(bars([[0, 10], [NaN, 11]]), [], options), { ok: false, error: 'noOpenPrices' });
for (const feePct of [-1, NaN, 100]) assert.deepEqual(runStrategy(six, [], { ...options, feePct }), { ok: false, error: 'badFee' });
for (const startAmount of [0, -5, NaN, Infinity]) assert.deepEqual(runStrategy(six, [], { ...options, startAmount }), { ok: false, error: 'badAmount' });

// No look-ahead: change every price after day k and nothing decided up to day k moves
const wave = (i: number) => 100 + 12 * Math.sin(i / 9) + 5 * Math.sin(i / 2.3) + i / 20;
const market = Array.from({ length: 300 }, (_, i): StockData => ({
    ...row(i, wave(i - 0.5), wave(i)), high: wave(i) + 2, low: wave(i) - 2, volume: 1000 + (i % 7) * 100,
}));
const k = 180;
const changed = market.map((r, i) => i <= k ? r
    : { ...r, open: 300 - r.open, price: 300 - r.price, high: 302 - r.price, low: 298 - r.price, volume: 5000 - r.volume });
const upToK = (rows: StockData[], indicator: SignalEvent['indicator']) => {
    const { signals } = analyze(rows);
    const result = run(rows, signals, { indicator, feePct: 0.1, startAmount: 1000 });
    return {
        signals: signals.filter(x => x.indicator === indicator && x.index <= k),
        days: result.days.slice(0, k + 1),
        fills: result.trades.flatMap(t => [['buy', t.entryIndex, t.entryPrice], ['sell', t.exitIndex, t.exitPrice]])
            .filter(([, index]) => index !== null && index <= k),
        all: result.days,
    };
};
let tradedIndicators = 0;
for (const indicator of ['sma', 'wma', 'ema', 'bollinger', 'envelopes', 'rsi', 'macd', 'pmo', 'ppo', 'roc', 'williamsR', 'stochastic', 'obv'] as const) {
    const before = upToK(market, indicator), after = upToK(changed, indicator);
    assert.deepEqual(after.signals, before.signals, `${indicator}: signals up to day k`);
    assert.deepEqual(after.days, before.days, `${indicator}: values up to day k`);
    assert.deepEqual(after.fills, before.fills, `${indicator}: trades up to day k`);
    assert.notDeepEqual(after.all, before.all, `${indicator}: the change after day k is real`);
    if (before.fills.length > 1) tradedIndicators++;
}
assert.ok(tradedIndicators >= 10, `the look-ahead check exercised real trades (${tradedIndicators} indicators)`);

// ---------- Practice mode ----------
const start = (rows: StockData[], seed: number) => {
    const result = startPractice(rows, seed);
    assert.ok(result.ok, 'practice started');
    return result.game;
};
const play = (game: PracticeGame, ...actions: PracticeAction[]) => actions.reduce(practiceStep, game);
const next: PracticeAction = { type: 'next' };

// Exactly 120 rows, so the stretch is rows 0–119: days 0–59 are shown, rows 60–119 are played
const stretch = bars(Array.from({ length: 120 }, (_, i): [number, number] =>
    i === 60 ? [10, 11] : i === 61 ? [12, 12] : i === 119 ? [12, 20] : [12, 15]));
const game = start(stretch, 1);
const opening = practiceView(game);
assert.deepEqual([opening.day, opening.rows.length, opening.rows[0].day, opening.rows[59].day], [0, 60, -59, 0]);
assert.deepEqual([opening.cash, opening.shares, opening.value, opening.done, opening.summary], [10000, 0, 10000, false, null]);
assert.ok(!JSON.stringify(opening).includes('2025'), 'no dates while playing');

const ordered = play(game, { type: 'buy', share: 0.5 });
assert.deepEqual(practiceView(ordered).order, { side: 'buy', share: 0.5 });
assert.equal(practiceView(ordered).cash, 10000, 'nothing happens before the next open');
assert.equal(practiceView(play(ordered, { type: 'cancel' }, next)).shares, 0);
// Half of 10000 at open 10 with 0.1% fee: 5000 / 10.01 = 499.500500 shares, fee 4.995005; at close 11: 5000 + 5494.505495
const bought = practiceView(play(ordered, next));
assert.deepEqual([bought.day, bought.rows.length, bought.order], [1, 61, null]);
near(bought.cash, 5000);
near(bought.shares, 499.5004995);
near(bought.value, 10494.505495);
near(bought.feesPaid, 4.995005);
// Sell all at open 12: 5994.005994 − fee 5.994006 = 5988.011988, plus 5000
const sold = play(ordered, next, { type: 'sell', share: 1 }, next);
near(practiceView(sold).cash, 10988.011988);
assert.equal(practiceView(sold).shares, 0);
assert.deepEqual(practiceView(sold).fills.map(f => [f.day, f.side, f.price]), [[1, 'buy', 10], [2, 'sell', 12]]);
assert.equal(practiceView(game).day, 0, 'earlier states are not changed');

const finished = play(sold, ...Array.from({ length: 58 }, () => next));
const end = practiceView(finished);
assert.deepEqual([end.day, end.rows.length, end.done], [60, 120, true]);
assert.equal(play(finished, { type: 'buy', share: 1 }, next), finished, 'a finished game stays as it is');
assert.ok(end.summary);
near(end.summary.finalValue, 10988.011988);
near(end.summary.returnPct, 9.880120);
near(end.summary.feesPaid, 10.989011, '4.995005 + 5.994006');
// Holding: 10000 / 10.01 = 999.000999 shares from the first played open, valued at the last close 20
near(end.summary.holdingFinalValue, 19980.01998);
near(end.summary.holdingReturnPct, 99.8001998);
near(end.summary.holdingFeesPaid, 9.99001);
assert.deepEqual([end.summary.tradeCount, end.summary.startDate, end.summary.endDate], [2, day(60), day(119)]);

// Orders that make no sense change nothing
for (const share of [0, -0.5, 1.5, NaN]) assert.equal(play(game, { type: 'buy', share }), game);
assert.equal(play(game, { type: 'sell', share: 1 }), game, 'nothing to sell');
const allIn = play(game, { type: 'buy', share: 1 }, next);
assert.equal(practiceView(allIn).cash, 0);
assert.equal(play(allIn, { type: 'buy', share: 1 }), allIn, 'no cash left');

// Too little data, and days that can't be traded are never picked
for (const rows of [[], stretch.slice(0, 1), stretch.slice(0, 119), stretch.map((r, i) => i === 70 ? { ...r, open: 0 } : r), stretch.map((r, i) => i === 5 ? { ...r, price: NaN } : r)]) {
    assert.deepEqual(startPractice(rows, 1), { ok: false, error: 'notEnoughData' });
}
const long = bars(Array.from({ length: 200 }, (_, i): [number, number] => [100 + i, 100.5 + i]));
const startIndex = (rows: StockData[], seed: number) => practiceView(start(rows, seed)).rows[0].open - 100;
assert.equal(startIndex(long, 7), startIndex(long, 7), 'the same seed gives the same stretch');
const starts = Array.from({ length: 50 }, (_, seed) => startIndex(long, seed));
assert.ok(starts.every(x => x >= 0 && x <= 80) && new Set(starts).size > 20, 'seeds spread over the history');
const withHole = long.map((r, i) => i === 100 ? { ...r, open: 0 } : r);
assert.ok(Array.from({ length: 20 }, (_, seed) => seed).every(seed => startPractice(withHole, seed).ok === false), 'every 120-day stretch of 200 days includes day 100');

// No look-ahead: change every row after the 30th played day and every view up to that day stays the same
const seed = 11;
const lastSame = startIndex(long, seed) + 59 + 30;
const later = long.map((r, i) => i <= lastSame ? r : { ...r, open: r.open * 3, price: r.price * 2, volume: 5 });
let a = start(long, seed), b = start(later, seed);
assert.deepEqual(practiceView(b), practiceView(a));
for (let d = 1; d <= 30; d++) {
    for (const action of [d % 2 ? { type: 'buy', share: 0.3 } as const : { type: 'sell', share: 0.5 } as const, next]) {
        a = practiceStep(a, action);
        b = practiceStep(b, action);
        assert.deepEqual(practiceView(b), practiceView(a), `practice day ${d}`);
    }
}
assert.notDeepEqual(practiceView(play(b, next)), practiceView(play(a, next)), 'the change after day 30 is real');

// ---------- Risk planner ----------
const input: RiskInput = { account: 10000, riskPct: 1, entry: 50, stop: 47, target: 59, feePct: 0.1 };
const plan = (change: Partial<RiskInput> = {}) => {
    const result = planRisk({ ...input, ...change });
    assert.ok(result.ok, `planned: ${JSON.stringify(result)}`);
    return result;
};
// Loss per share if stopped: 50 × 1.001 − 47 × 0.999 = 3.097; 100 / 3.097 = 32.29 → 32 shares
const p = plan();
assert.deepEqual([p.shares, p.limitedBy], [32, 'risk']);
near(p.moneyAtRisk, 99.104, '32 × 3.097');
near(p.fees, 3.104, '32 × (0.05 + 0.047)');
near(p.positionValue, 1600);
near(p.positionPct, 16);
near(p.potentialGain!, 284.512, '32 × (59 × 0.999 − 50.05)');
near(p.gainToLoss!, 2.870843, '8.891 / 3.097');
for (const target of [undefined, null]) assert.deepEqual([plan({ target }).potentialGain, plan({ target }).gainToLoss], [null, null]);
// The account is the cap: the risk would allow 50 shares, 1000 buys only 20
const capped = plan({ account: 1000, riskPct: 5, stop: 49, target: null, feePct: 0 });
assert.deepEqual([capped.shares, capped.limitedBy, capped.moneyAtRisk, capped.positionPct], [20, 'account', 20, 100]);
// ...and it covers the buy fee too: 1000 / 50.05 = 19.98
assert.equal(plan({ account: 1000, riskPct: 100, stop: 1, target: null }).shares, 19);
// Floating point: 100 / (1.1 − 1) is 999.999999999999 in binary, and 0.3 / 0.1 is 2.9999999999999996
assert.equal(plan({ entry: 1.1, stop: 1, target: null, feePct: 0 }).shares, 1000);
assert.equal(plan({ account: 0.3, riskPct: 100, entry: 0.1, stop: 0.05, target: null, feePct: 0 }).shares, 3);

const errors = (change: Partial<RiskInput>) => {
    const result = planRisk({ ...input, ...change });
    assert.ok(!result.ok, `refused: ${JSON.stringify(change)}`);
    return result.errors.map(e => `${e.field}:${e.code}`);
};
for (const field of ['account', 'riskPct', 'entry', 'stop', 'target', 'feePct'] as const) {
    for (const bad of [NaN, Infinity]) assert.deepEqual(errors({ [field]: bad }), [`${field}:notANumber`]);
}
for (const field of ['account', 'riskPct', 'entry', 'stop', 'target'] as const) {
    for (const bad of [0, -1]) assert.deepEqual(errors({ [field]: bad }), [`${field}:notPositive`]);
}
assert.deepEqual(errors({ feePct: -0.1 }), ['feePct:negative']);
assert.deepEqual(errors({ feePct: 100 }), ['feePct:tooHigh']);
assert.deepEqual(errors({ riskPct: 101 }), ['riskPct:tooHigh']);
assert.deepEqual(errors({ stop: 50 }), ['stop:stopNotBelowEntry']);
assert.deepEqual(errors({ target: 50 }), ['target:targetNotAboveEntry']);
assert.deepEqual(errors({ account: NaN, stop: 60, target: 40 }), ['account:notANumber', 'stop:stopNotBelowEntry', 'target:targetNotAboveEntry']);
assert.deepEqual(errors({ account: 100 }), ['riskPct:lessThanOneShare'], '1 of risk, 3.097 per share');
assert.deepEqual(errors({ account: 40, riskPct: 100 }), ['account:lessThanOneShare'], 'a share costs 50.05');
assert.deepEqual(errors({ account: 1 }), ['account:lessThanOneShare'], 'too small for both: the account is the thing to say');

// Average true range (Wilder). True range: max(high − low, |high − previous close|, |low − previous close|)
const hlc = (bars: [number, number, number][]) => bars.map(([high, low, price], i) => ({ ...row(i, price, price), high, low }));
// ranges 2, 2, 5 → first average 3; then 3 → (3×2 + 3) / 3 = 3; then 6 → (3×2 + 6) / 3 = 4
const five = hlc([[10, 8, 9], [11, 9, 10], [15, 14, 14], [14, 11, 12], [12, 6, 7]]);
near(averageTrueRange(five, 3)!, 4);
near(averageTrueRange(five.slice(0, 3), 3)!, 3);
assert.equal(averageTrueRange(five.slice(0, 2), 3), null);
const even = hlc(Array.from({ length: 14 }, () => [11, 9, 10] as [number, number, number]));
assert.equal(averageTrueRange(even), 2, '14 days by default');
assert.equal(averageTrueRange(even.slice(1)), null);
assert.equal(averageTrueRange(hlc(Array.from({ length: 20 }, () => [10, 10, 10] as [number, number, number]))), 0, 'identical prices');
near(averageTrueRange([...five.slice(0, 2), ...hlc([[NaN, 1, 1], [0, 0, 10], [5, 6, 5]]), ...five.slice(2)], 3)!, 4, 'broken rows are skipped');
assert.equal(averageTrueRange([]), null);

// ---------- Risk report ----------
const closes = (values: number[], date: (i: number) => string = day) =>
    values.map((value, i) => ({ ...row(i, value, value), date: date(i) }));
const report = (rows: StockData[], compare?: StockData[]) => {
    const result = riskReport(rows, compare);
    assert.ok(result, 'report');
    return result;
};
// Falls: 100→90 (10%), 110→88 (20%), 120→114 (5%), 121→119 (1.65%, still open)
const hills = report(closes([100, 90, 100, 110, 88, 99, 120, 114, 119, 121, 119]));
assert.deepEqual(hills.fallFromPeak.map(f => Math.round(f.fallPct * 100) / 100), [0, 10, 0, 0, 20, 10, 0, 5, 0.83, 0, 1.65]);
assert.equal(hills.fallFromPeak[4].date, day(4));
assert.deepEqual(
    hills.worstFalls.map(f => [Math.round(f.fallPct), f.startDate, f.bottomDate, f.recoveryDate, f.startIndex, f.bottomIndex, f.recoveryIndex]),
    [[20, day(3), day(4), day(6), 3, 4, 6], [10, day(0), day(1), day(2), 0, 1, 2], [5, day(6), day(7), day(9), 6, 7, 9]],
    'three worst separate falls, deepest first; the dip inside a fall (119 after 114) is not its own',
);
const open = report(closes([100, 50, 60])).worstFalls;
assert.deepEqual([open.length, open[0].fallPct, open[0].recoveryDate, open[0].recoveryIndex], [1, 50, null, null], 'not recovered yet');
assert.deepEqual(report(closes([110, 110, 90])).worstFalls[0].startIndex, 1, 'the fall starts at the last day at the peak');
assert.deepEqual(report(closes([10, 10, 10])).worstFalls, []);

// Months by the local calendar (a CSV date is local midnight, which in Greece is the evening before in UTC)
const on = (...dates: [number, number][]) => (i: number) => new Date(2025, dates[i][0], dates[i][1]).toISOString();
// Jan 30–31: 100, Feb 110, Mar 99, Apr 118.8. Jan has no month before it and April may not be over: neither is full.
const year = report(closes([100, 100, 105, 110, 99, 118.8], on([0, 30], [0, 31], [1, 3], [1, 28], [2, 31], [3, 1])));
assert.deepEqual(year.months.map(m => [m.month, Math.round(m.returnPct * 10) / 10, m.full]),
    [['2025-01', 0, false], ['2025-02', 10, true], ['2025-03', -10, true], ['2025-04', 20, false]]);
assert.deepEqual([year.bestMonth?.month, year.worstMonth?.month], ['2025-02', '2025-03']);
// A month right after a missing one spans two months, so it is not a full month
const gap = report(closes([100, 130, 140, 150], on([0, 31], [2, 31], [3, 30], [4, 1])));
assert.deepEqual(gap.months.map(m => m.full), [false, false, true, false]);
assert.deepEqual([gap.bestMonth?.month, gap.worstMonth?.month], ['2025-04', '2025-04']);
assert.equal(report(closes([100])).bestMonth, null);
// Twelve Data dates are plain 'YYYY-MM-DD' and must not shift a day
assert.deepEqual(report(closes([1, 2], i => ['2025-01-31', '2025-02-01'][i])).months.map(m => m.month), ['2025-01', '2025-02']);

// Volatility as StatisticsPanel: returns +10% and −10%, average 0, spread 10, × √252
near(report(closes([100, 110, 99])).volatilityPct!, 158.745079, '10 × √252');
assert.equal(report(closes([7, 7, 7])).volatilityPct, 0);
assert.equal(report(closes([7])).volatilityPct, null);

// Correlation of daily returns, shared dates only, 30 returns at least
const path = (sign: number) => {
    let price = 100;
    return Array.from({ length: 31 }, (_, i) => (i ? (price *= 1 + (sign * ((i % 5) - 2)) / 100) : price));
};
const own = closes(path(1));
near(report(own, closes(path(1).map(x => x * 3))).correlation!, 1);
near(report(own, closes(path(-1))).correlation!, -1);
const extra = { ...row(99, 500, 500), date: day(99) };
near(report([...own, extra], [{ ...row(-5, 1, 1), date: day(-5) }, ...closes(path(1))]).correlation!, 1, 'dates only one side has are left out');
assert.equal(report(own.slice(0, 30), closes(path(1))).correlation, null, '29 shared returns are too few');
assert.equal(report(own).correlation, null);
assert.equal(report(own, closes(path(1).map(() => 5))).correlation, null, 'a price that never moves has no correlation');
// A CSV stock compared with a Twelve Data one: different date formats, same days
const plain = (i: number) => `2025-01-${String(i + 1).padStart(2, '0')}`;
near(report(own, closes(path(1), plain)).correlation!, 1);

// Broken rows are skipped; positions still point into the rows given
const broken = report([...closes([NaN]), ...closes([100, 0, 90, 100]).map((r, i) => ({ ...r, date: day(i + 1) }))]);
assert.deepEqual([broken.fallFromPeak.length, broken.worstFalls[0].startIndex, broken.worstFalls[0].bottomIndex, broken.worstFalls[0].recoveryIndex], [3, 1, 3, 4]);
assert.equal(riskReport([]), null);
assert.equal(riskReport(closes([NaN, 0])), null);

// The comparison line matches rows by calendar day: a CSV or sample stock (ISO times) beside a Twelve Data one (plain dates)
const matched = analyze(closes([100, 101]), closes([50, 51], plain), 'X').processedData.map(r => r.comparisonPrice);
assert.deepEqual(matched, [50, 51]);

// ---------- Typed numbers ----------
// [typed, read in English, read in Greek]; NaN = not a number
const typed: [string, number, number][] = [
    ['10000', 10000, 10000], [' 10 000 ', 10000, 10000], ['12.5', 12.5, 12.5], ['12,5', 12.5, 12.5],
    // One separator before exactly three digits: the language says whether it groups thousands
    ['1,000', 1000, 1], ['1.000', 1, 1000], ['12,345', 12345, 12.345],
    ['1,234.56', 1234.56, 1234.56], ['1.234,56', 1234.56, 1234.56], ['1,234,567', 1234567, 1234567],
    ['0.125', 0.125, 0.125], ['0,125', 0.125, 0.125], ['-3', -3, -3], ['.5', 0.5, 0.5], ['5.', 5, 5],
    ['', NaN, NaN], ['abc', NaN, NaN], ['1e3', NaN, NaN], ['12,34,5', NaN, NaN], ['1.2.3', NaN, NaN], ['1,23.4', NaN, NaN], ['.', NaN, NaN],
];
for (const [text, english, greek] of typed) {
    assert.equal(parseNumber(text, 'en'), english, `en: ${text}`);
    assert.equal(parseNumber(text, 'el'), greek, `el: ${text}`);
}

console.log('check-tools: all assertions passed');
