// Risk report: how rough the ride has been. Describes the loaded past only.
import type { StockData } from '../../types';
import { fallSeries, isPrice } from './strategy.ts';

/** Fewer shared daily returns than this and no correlation is given. */
export const MIN_SHARED_RETURNS = 30;

export interface Fall {
    /** How far below the peak, as a positive percent. */
    fallPct: number;
    /** The peak it fell from, the lowest close, and the first close back at the peak (null: not recovered yet). */
    startDate: string;
    bottomDate: string;
    recoveryDate: string | null;
    /** Positions in the rows given, for counting trading days. */
    startIndex: number;
    bottomIndex: number;
    recoveryIndex: number | null;
}

export interface MonthResult {
    /** 'YYYY-MM' */
    month: string;
    returnPct: number;
    /** False for the latest month (it may not be over) and for one without the month before it to measure from. */
    full: boolean;
}

export interface RiskReport {
    /** Distance below the highest close so far, as a positive percent (0 = at the peak). */
    fallFromPeak: { date: string; fallPct: number }[];
    /** Up to three separate falls, deepest first. */
    worstFalls: Fall[];
    months: MonthResult[];
    /** Among full months; null when there is none. */
    bestMonth: MonthResult | null;
    worstMonth: MonthResult | null;
    /** Yearly, as the statistics panel computes it; null with fewer than two closes. */
    volatilityPct: number | null;
    /** −1 to 1, of daily returns on shared dates; null without a comparison, enough shared days or movement. */
    correlation: number | null;
}

// Twelve Data gives 'YYYY-MM-DD'; CSV rows are local midnight as an ISO time, so read those in local time
export function dayKey(date: string): string {
    if (date.length === 10) return date;
    const d = new Date(date);
    const two = (n: number) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
}

const dailyReturns = (prices: readonly number[]) => prices.slice(1).map((p, i) => ((p - prices[i]) / prices[i]) * 100);
const mean = (values: readonly number[]) => values.reduce((a, b) => a + b, 0) / values.length;

interface Close { index: number; date: string; price: number }

function worstFalls(closes: readonly Close[]): Fall[] {
    const falls: Fall[] = [];
    let peak = closes[0];
    let bottom: Close | null = null;
    const add = (low: Close, recovery: Close | null) => falls.push({
        fallPct: ((peak.price - low.price) / peak.price) * 100,
        startDate: peak.date, bottomDate: low.date, recoveryDate: recovery?.date ?? null,
        startIndex: peak.index, bottomIndex: low.index, recoveryIndex: recovery?.index ?? null,
    });
    for (const c of closes) {
        if (c.price >= peak.price) {
            if (bottom) add(bottom, c);
            peak = c;
            bottom = null;
        } else if (!bottom || c.price < bottom.price) {
            bottom = c;
        }
    }
    if (bottom) add(bottom, null);
    return falls.sort((a, b) => b.fallPct - a.fallPct).slice(0, 3);
}

function monthly(closes: readonly Close[]): MonthResult[] {
    const groups: { month: string; first: number; last: number }[] = [];
    for (const { date, price } of closes) {
        const month = dayKey(date).slice(0, 7);
        const current = groups[groups.length - 1];
        if (current?.month === month) current.last = price;
        else groups.push({ month, first: price, last: price });
    }
    const serial = (month: string) => Number(month.slice(0, 4)) * 12 + Number(month.slice(5));
    return groups.map(({ month, first, last }, i) => {
        const before = groups[i - 1];
        return {
            month,
            returnPct: (last / (before?.last ?? first) - 1) * 100,
            full: i < groups.length - 1 && !!before && serial(month) - serial(before.month) === 1,
        };
    });
}

function correlationOf(closes: readonly Close[], compare: readonly StockData[]): number | null {
    const other = new Map(compare.filter(r => isPrice(r.price)).map(r => [dayKey(r.date), r.price]));
    // Returns run between consecutive shared days, so both sides always cover the same stretch of time
    const shared = closes.flatMap(c => {
        const match = other.get(dayKey(c.date));
        return match === undefined ? [] : [[c.price, match]];
    });
    const x = dailyReturns(shared.map(s => s[0]));
    const y = dailyReturns(shared.map(s => s[1]));
    if (x.length < MIN_SHARED_RETURNS) return null;
    const mx = mean(x), my = mean(y);
    let xy = 0, xx = 0, yy = 0;
    for (let i = 0; i < x.length; i++) {
        xy += (x[i] - mx) * (y[i] - my);
        xx += (x[i] - mx) ** 2;
        yy += (y[i] - my) ** 2;
    }
    // A steady series leaves only rounding noise here, which would read as any correlation at all
    if (xx < 1e-12 || yy < 1e-12) return null;
    return xy / Math.sqrt(xx * yy);
}

/** `rows` oldest first; days without a usable close are skipped. Null when none is usable. */
export function riskReport(rows: readonly StockData[], compare: readonly StockData[] = []): RiskReport | null {
    const closes = rows.flatMap((r, index) => (isPrice(r.price) ? [{ index, date: r.date, price: r.price }] : []));
    if (closes.length === 0) return null;

    const falls = fallSeries(closes.map(c => c.price));
    const months = monthly(closes);
    const full = months.filter(m => m.full).sort((a, b) => b.returnPct - a.returnPct);
    const returns = dailyReturns(closes.map(c => c.price));
    const average = mean(returns);

    return {
        fallFromPeak: closes.map((c, i) => ({ date: c.date, fallPct: falls[i] })),
        worstFalls: worstFalls(closes),
        months,
        bestMonth: full[0] ?? null,
        worstMonth: full[full.length - 1] ?? null,
        volatilityPct: returns.length ? Math.sqrt(mean(returns.map(r => (r - average) ** 2))) * Math.sqrt(252) : null,
        correlation: correlationOf(closes, compare),
    };
}
