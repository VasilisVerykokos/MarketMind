// Strategy tester: follow one indicator's up and down signals on past prices, beside simply holding.
// Long only, all in or all out, fractional shares. A signal on day i is acted on at the open of day i+1, never sooner.
// Type-only imports keep this file runnable by scripts/check-tools.ts under plain Node.
import type { StockData, SignalEvent } from '../../types';

export const DEFAULT_FEE_PCT = 0.1;
/** Below this many completed trades a result is too few to judge. */
export const MIN_TRADES = 10;

/** A price that can be traded at or valued at; CSV gaps arrive as 0 or NaN. */
export const isPrice = (value: number) => Number.isFinite(value) && value > 0;

/** For each value, how far it sits below the highest so far, in percent (0 = at the peak). */
export function fallSeries(values: readonly number[], firstPeak = values[0]): number[] {
    let peak = firstPeak;
    return values.map(value => {
        if (value > peak) peak = value;
        return ((peak - value) / peak) * 100;
    });
}

export interface StrategyOptions {
    indicator: SignalEvent['indicator'];
    /** Charged on the value of every buy and every sell, in percent. */
    feePct: number;
    startAmount: number;
}

export interface StrategyDay {
    date: string;
    /** Value of the strategy at the day's close. */
    strategy: number;
    /** Value of simply holding at the day's close. */
    holding: number;
    /** Whether the strategy held shares at the close. */
    invested: boolean;
}

export interface Trade {
    entryIndex: number;
    entryDate: string;
    entryPrice: number;
    /** Null while the position is open. */
    exitIndex: number | null;
    exitDate: string | null;
    /** For an open trade: the last close, which it is valued at. */
    exitPrice: number;
    shares: number;
    /** Change of the money put in, after fees, in percent. An open trade has paid only its buy fee. */
    resultPct: number;
    open: boolean;
}

export interface Performance {
    finalValue: number;
    returnPct: number;
    /** Largest fall from a peak, the starting amount included, as a positive percent. */
    worstFallPct: number;
    feesPaid: number;
}

export type StrategyError = 'noData' | 'noOpenPrices' | 'badAmount' | 'badFee';

export type StrategyResult =
    | { ok: false; error: StrategyError }
    | {
        ok: true;
        days: StrategyDay[];
        trades: Trade[];
        strategy: Performance;
        holding: Performance;
        /** Share of days (0–1) the strategy held shares at the close. */
        investedShare: number;
        /** Trades made, an open one included. */
        tradeCount: number;
        /** Fewer than MIN_TRADES completed trades. */
        tooFew: boolean;
    };

/**
 * `signals` must come from the same `rows` (their `index` points into them).
 * Holding buys once, at the first usable open, with the same fee. Neither side pays a fee for what it still holds at the end.
 */
export function runStrategy(rows: readonly StockData[], signals: readonly SignalEvent[], options: StrategyOptions): StrategyResult {
    const { indicator, feePct, startAmount } = options;
    if (!isPrice(startAmount)) return { ok: false, error: 'badAmount' };
    if (!(feePct >= 0 && feePct < 100)) return { ok: false, error: 'badFee' };
    if (rows.length === 0) return { ok: false, error: 'noData' };
    if (!rows.some(r => isPrice(r.open))) return { ok: false, error: 'noOpenPrices' };
    const fee = feePct / 100;

    const bySignalDay = new Map<number, Set<SignalEvent['type']>>();
    for (const s of signals) {
        if (s.indicator !== indicator) continue;
        const types = bySignalDay.get(s.index) ?? new Set();
        bySignalDay.set(s.index, types.add(s.type));
    }

    let cash = startAmount, shares = 0, spent = 0, feesPaid = 0;
    let holdCash = startAmount, holdShares = 0, holdFees = 0;
    // What the latest signal asks for. An order that finds no usable open simply waits.
    let wantsIn = false;
    let mark = 0;
    const days: StrategyDay[] = [];
    const trades: Trade[] = [];

    rows.forEach((row, i) => {
        if (isPrice(row.open)) {
            mark = row.open;
            if (holdShares === 0) {
                holdShares = holdCash / (row.open * (1 + fee));
                holdFees = holdShares * row.open * fee;
                holdCash = 0;
            }
            if (wantsIn && shares === 0) {
                shares = cash / (row.open * (1 + fee));
                spent = cash;
                feesPaid += shares * row.open * fee;
                cash = 0;
                trades.push({
                    entryIndex: i, entryDate: row.date, entryPrice: row.open,
                    exitIndex: null, exitDate: null, exitPrice: row.open, shares, resultPct: 0, open: true,
                });
            } else if (!wantsIn && shares > 0) {
                const gross = shares * row.open;
                feesPaid += gross * fee;
                cash = gross * (1 - fee);
                shares = 0;
                Object.assign(trades[trades.length - 1], {
                    exitIndex: i, exitDate: row.date, exitPrice: row.open, resultPct: (cash / spent - 1) * 100, open: false,
                });
            }
        }
        if (isPrice(row.price)) mark = row.price;
        days.push({ date: row.date, strategy: cash + shares * mark, holding: holdCash + holdShares * mark, invested: shares > 0 });

        // Read only after today's orders, so it can't be acted on before tomorrow. Up and down on one day cancel out.
        const types = bySignalDay.get(i);
        if (types?.size === 1) wantsIn = types.has('Buy');
    });

    const last = trades[trades.length - 1];
    if (last?.open) {
        last.exitPrice = mark;
        last.resultPct = ((shares * mark) / spent - 1) * 100;
    }

    const performance = (values: number[], fees: number): Performance => ({
        finalValue: values[values.length - 1],
        returnPct: (values[values.length - 1] / startAmount - 1) * 100,
        worstFallPct: fallSeries(values, startAmount).reduce((a, b) => Math.max(a, b), 0),
        feesPaid: fees,
    });
    const completed = trades.filter(t => !t.open).length;

    return {
        ok: true,
        days,
        trades,
        strategy: performance(days.map(d => d.strategy), feesPaid),
        holding: performance(days.map(d => d.holding), holdFees),
        investedShare: days.filter(d => d.invested).length / days.length,
        tradeCount: trades.length,
        tooFew: completed < MIN_TRADES,
    };
}
