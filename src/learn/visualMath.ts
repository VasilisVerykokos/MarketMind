// The arithmetic behind the lessons' interactive pictures. Pure functions, no text. Tested in scripts/check-visuals.ts.
import { calculateBollingerBands, calculateRSI, calculateSMA } from '../utils/indicators.ts';

/** The same "random" numbers (0 to 1) every time, so a made-up price looks alike on every visit. */
export const seeded = (seed: number) => () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/** Your part of a company (0 to 1) and of its yearly profit. */
export const slice = (owned: number, shares: number, profit: number) => ({ part: owned / shares, profit: (owned / shares) * profit });

/** The next made-up price after a trade: it moves toward the side with more people, and stays when they are level. */
export const nextPrice = (price: number, buyers: number, sellers: number) =>
    Math.max(0.5, Math.round((price + (buyers - sellers) * 0.1) * 100) / 100);

/** An index weighted by size: each member's weight (0 to 1) and the index's move in percent. */
export const indexMove = (members: { size: number; change: number }[]) => {
    const total = members.reduce((s, m) => s + m.size, 0);
    const weights = members.map(m => (total ? m.size / total : 0));
    return { weights, change: members.reduce((s, m, i) => s + weights[i] * m.change, 0) };
};

// Midpoints of 20 equal parts of a normal distribution (2.5%, 7.5%, … 97.5%)
const Z = [1.96, 1.44, 1.15, 0.935, 0.755, 0.598, 0.454, 0.319, 0.189, 0.063];
const SPREAD = [...Z.map(z => -z), ...[...Z].reverse()];
/** 20 equally likely made-up outcomes after some years, poorest first: 5% a year in the middle, with yearly swings of 15%. */
export const outcomes = (amount: number, years: number) =>
    SPREAD.map(z => amount * Math.exp(0.05 * years + 0.15 * Math.sqrt(years) * z));

/** How far the last value is below the highest one so far, in percent (0 or negative). */
export const belowPeak = (values: number[]) => (values[values.length - 1] / Math.max(...values) - 1) * 100;

/** Money left when it is spread equally over `companies` and one of them loses everything. */
export const leftAfterOneFails = (amount: number, companies: number) => amount - amount / companies;

/** Value after each year (from year 0), growing by `growth` % and then paying `fee` % of the total. */
export const withFee = (amount: number, growth: number, fee: number, years: number) =>
    Array.from({ length: years + 1 }, (_, y) => amount * ((1 + growth / 100) * (1 - fee / 100)) ** y);

export type OrderType = 'market' | 'limit' | 'stop';
/** When an order goes through and at what price, or null if it never does. A limit buys at the level or lower; a stop sells at the first price at or under it. */
export const fillOrder = (type: OrderType, level: number, prices: number[]) => {
    const at = type === 'market' ? 0 : prices.findIndex(p => p <= level);
    return at < 0 ? null : { at, price: prices[at] };
};

/** Two made-up days for the order picture: one drifts, one jumps down past 49 to under 45. */
export const ORDER_DAYS = {
    calm: [50, 50.2, 49.9, 49.5, 49.1, 48.8, 48.9, 48.5, 48.2, 48.4, 48.8, 49.3, 49, 49.4, 49.9, 50.3, 50.1, 50.6, 51, 50.8, 51.2, 51.5, 51.3, 51.6],
    jump: [50, 49.8, 50.1, 49.9, 49.6, 49.7, 49.4, 49.5, 44.6, 44.9, 44.4, 44.8, 45.2, 45, 45.3, 45.1, 45.5, 45.4, 45.8, 45.6, 45.9, 45.7, 45.9, 46],
};

/** Market value and P/E. A company without a profit has no P/E. */
export const valuation = (price: number, shares: number, profit: number) => ({
    marketValue: price * shares,
    pe: profit > 0 ? (price * shares) / profit : null,
});

/** The last RSI(14) of a made-up price whose days all move by the same amount, from the app's own calculation. */
export const rsiOf = (daysUp: boolean[]) => {
    const closes = daysUp.reduce((list, up) => [...list, list[list.length - 1] + (up ? 1 : -1)], [100]);
    return calculateRSI(closes, 14)[closes.length - 1];
};

/** A made-up price with one clear climb and one clear fall. The first 50 days only feed the averages. */
export const TURN_LEAD = 50;
export const turningPrice = () => {
    const rnd = seeded(11);
    return Array.from({ length: TURN_LEAD + 100 }, (_, i) => {
        const day = i - TURN_LEAD, trend = day < 45 ? 40 + day * 0.4 : 58 - (day - 45) * 0.45;
        return trend + (rnd() - 0.5) * 3.4;
    });
};
/** An average of the last `days` prices beside the price it was made from, without the lead-in. */
export const smooth = (prices: number[], days: number) => calculateSMA(prices, days).slice(TURN_LEAD);
export const peakAt = (values: number[]) => values.indexOf(Math.max(...values));
/** How many times a line changes direction. */
export const turns = (values: number[]) =>
    values.reduce((n, v, i) => (i > 1 && (v - values[i - 1]) * (values[i - 1] - values[i - 2]) < 0 ? n + 1 : n), 0);

const BAND_LEAD = 20;
/** A made-up price around 50 whose swings are `wild` times bigger, with its Bollinger Bands and the days that closed outside them. */
export const bandsFor = (wild: number, days = 60) => {
    const rnd = seeded(5);
    let drift = 0;
    const closes = Array.from({ length: BAND_LEAD + days }, () => {
        drift = drift * 0.86 + (rnd() - 0.5) * 1.3;
        return 50 + drift * wild;
    });
    const b = calculateBollingerBands(closes, 20, 2);
    const cut = (list: number[]) => list.slice(BAND_LEAD);
    const price = cut(closes), upper = cut(b.upper), middle = cut(b.middle), lower = cut(b.lower);
    return { price, upper, middle, lower, outside: price.flatMap((p, i) => (p > upper[i] || p < lower[i] ? [i] : [])) };
};

/** A made-up year of closes, on weekdays up to 30 November 2026: higher than a year ago, lower than a month ago. */
export const YEAR_DAYS = 250, MONTH_DAYS = 22;
export const sampleYear = () => {
    const rnd = seeded(3);
    const day = new Date(Date.UTC(2026, 10, 30));
    const dates: string[] = [];
    while (dates.length < YEAR_DAYS) {
        if (day.getUTCDay() % 6 !== 0) dates.unshift(day.toISOString().slice(0, 10));
        day.setUTCDate(day.getUTCDate() - 1);
    }
    let wobble = 0;
    return dates.map((date, i) => {
        wobble = wobble * 0.8 + (rnd() - 0.5) * 1.6;
        const trend = i < 226 ? 40 + i * 0.1 : i < 244 ? 62.6 - (i - 226) * 0.5 : 53.6 + (i - 244) * 0.3;
        return { date, price: Math.round((trend + wobble) * 100) / 100 };
    });
};

const choose = (n: number, k: number) => {
    let c = 1;
    for (let i = 1; i <= k; i++) c = (c * (n - k + i)) / i;
    return c;
};
/** The chance (0 to 1) that a fair coin lands heads `from` to `to` times in `n` tosses. */
export const coinChance = (n: number, from: number, to: number) => {
    let ways = 0;
    for (let k = from; k <= to; k++) ways += choose(n, k);
    return ways / 2 ** n;
};

/** Value after each year for someone who pays `cost` % of the money on each of `trades` trades a year; prices rise by `growth` % a year. */
export const busyTrader = (amount: number, growth: number, trades: number, cost: number, years: number) =>
    Array.from({ length: years + 1 }, (_, y) => amount * ((1 + growth / 100) * (1 - cost / 100) ** trades) ** y);
