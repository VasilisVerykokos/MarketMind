// Up to three facts about the prices on screen, for the numbered pins on the Stock chart.
// Facts only: what happened and when. The sentences live in the dictionaries.
import type { SignalEvent } from '../types';

/** A shorter run above the average is not worth pointing at. */
export const MIN_STRETCH = 5;

/** `index`, `from` and `to` are positions in the rows given to findPins. */
export type Pin =
    /** The deepest fall from a high close: `from` is the high, `index` the low, `change` the percent (negative). */
    | { kind: 'fall'; index: number; from: number; change: number }
    /** The longest run of closes above the 20-day average; `index` is its highest close. */
    | { kind: 'above'; index: number; from: number; to: number; days: number }
    | { kind: 'signal'; index: number; signal: SignalEvent };

type Row = { price: number; sma?: number };

export function biggestFall(rows: readonly Row[]): Pin | null {
    let peak = 0, best: Pin | null = null, worst = 0;
    rows.forEach((r, i) => {
        if (r.price > rows[peak].price) peak = i;
        const change = ((r.price - rows[peak].price) / rows[peak].price) * 100;
        if (change < worst) {
            worst = change;
            best = { kind: 'fall', index: i, from: peak, change };
        }
    });
    return best;
}

export function longestAbove(rows: readonly Row[]): Pin | null {
    let best: { from: number; to: number } | null = null, start = -1;
    for (let i = 0; i <= rows.length; i++) {
        const r = rows[i];
        if (r && r.sma !== undefined && r.price > r.sma) {
            if (start < 0) start = i;
        } else if (start >= 0) {
            if (!best || i - start > best.to - best.from + 1) best = { from: start, to: i - 1 };
            start = -1;
        }
    }
    if (!best) return null;
    const { from, to } = best, days = to - from + 1;
    if (days < MIN_STRETCH) return null;
    let index = from;
    for (let i = from; i <= to; i++) if (rows[i].price > rows[index].price) index = i;
    return { kind: 'above', index, from, to, days };
}

/** The pins for these rows in date order, so 1, 2, 3 run left to right. `signals` hold indexes into `rows`. */
export function findPins(rows: readonly Row[], signals: readonly SignalEvent[]): Pin[] {
    const latest = signals.reduce<SignalEvent | null>((a, s) => (!a || s.index >= a.index ? s : a), null);
    const pins = [biggestFall(rows), longestAbove(rows), latest && { kind: 'signal' as const, index: latest.index, signal: latest }];
    return pins.filter((p): p is Pin => p !== null).sort((a, b) => a.index - b.index);
}
