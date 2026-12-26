// Each core indicator as one number against its usual range on this stock: a description, never a buy or sell call.
// Type-only imports keep this file runnable by scripts/check-readings.ts under plain Node.
import type { IndicatorData } from '../types';
import type { CoreKey } from './read';

/** The usual range looks back this many trading days, about a year. */
export const USUAL_DAYS = 252;
/** Fewer past values than this say too little about what is usual. */
export const MIN_USUAL_VALUES = 60;
/** Where the usual range sits on every bar (shares of its width), so six bars read alike. */
export const BAND_START = 0.28;
export const BAND_END = 0.72;
/** OBV is a running total, so its reading is the change over the days its signal rule looks at. */
export const OBV_DAYS = 5;

export interface Reading {
    key: CoreKey;
    /** Today's value, or null while the indicator has none. */
    value: number | null;
    /** 10th and 90th percentile, or null with too little history. */
    usual: { low: number; high: number } | null;
    /** Where the marker sits on the bar, 0–1; null without a usual range. */
    position: number | null;
    outside: 'above' | 'below' | null;
}

const ok = (v: number | undefined): number | null => (v !== undefined && Number.isFinite(v) ? v : null);

/** The number shown for an indicator on day `i`. */
export function readingValue(rows: readonly IndicatorData[], key: CoreKey, i: number): number | null {
    const row = rows[i];
    if (!row) return null;
    switch (key) {
        // Percent above (+) or below (−) the 20-day average
        case 'sma': return row.sma ? ok(((row.price - row.sma) / row.sma) * 100) : null;
        case 'macd': return ok(row.macd?.macdLine);
        case 'rsi': return ok(row.rsi);
        case 'stochastic': return ok(row.stochastic?.k);
        // %B: 0 at the lower band, 1 at the upper band
        case 'bollinger': {
            const b = row.bollingerBands;
            return b && b.upper > b.lower ? ok((row.price - b.lower) / (b.upper - b.lower)) : null;
        }
        case 'obv': return ok((row.obv ?? NaN) - (rows[i - OBV_DAYS]?.obv ?? NaN));
    }
}

/** The p-th percentile (0–1) of values sorted ascending, interpolated between neighbours. */
export function percentile(sorted: readonly number[], p: number): number {
    const at = (sorted.length - 1) * p;
    const lo = Math.floor(at);
    return sorted[lo] + (sorted[Math.min(lo + 1, sorted.length - 1)] - sorted[lo]) * (at - lo);
}

/** The latest reading of one indicator against the last USUAL_DAYS trading days, the latest day included. */
export function readingFor(rows: readonly IndicatorData[], key: CoreKey): Reading {
    const last = rows.length - 1;
    const value = readingValue(rows, key, last);
    const values: number[] = [];
    for (let i = Math.max(0, last - USUAL_DAYS + 1); i <= last; i++) {
        const v = readingValue(rows, key, i);
        if (v !== null) values.push(v);
    }
    if (value === null || values.length < MIN_USUAL_VALUES) return { key, value, usual: null, position: null, outside: null };
    values.sort((a, b) => a - b);
    const low = percentile(values, 0.1), high = percentile(values, 0.9);
    const share = high > low ? (value - low) / (high - low) : 0.5;
    // The ends of the bar stay clear of the marker's own width
    const position = Math.min(0.98, Math.max(0.02, BAND_START + share * (BAND_END - BAND_START)));
    return { key, value, usual: { low, high }, position, outside: value > high ? 'above' : value < low ? 'below' : null };
}
