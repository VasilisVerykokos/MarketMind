// Practice mode: a hidden stretch of the loaded history, played one day at a time.
// A screen keeps the PracticeGame, sends it actions (it works with useReducer) and renders only practiceView(game).
import type { StockData } from '../../types';
import { DEFAULT_FEE_PCT, isPrice } from './strategy.ts';

export const PRACTICE_HISTORY = 60;
export const PRACTICE_DAYS = 60;
export const PRACTICE_CASH = 10_000;
const FEE = DEFAULT_FEE_PCT / 100;

export interface PracticeOrder {
    side: 'buy' | 'sell';
    /** Share (above 0, up to 1) of the cash to spend, or of the holding to sell. */
    share: number;
}

export type PracticeAction =
    | { type: 'buy' | 'sell'; share: number }
    | { type: 'cancel' }
    | { type: 'next' };

export interface PracticeFill {
    /** The played day (1–60) at whose open the order filled. */
    day: number;
    side: PracticeOrder['side'];
    price: number;
    shares: number;
    fee: number;
}

/** Holds the future. Screens must not render from this: use practiceView. */
export interface PracticeGame {
    /** The whole stretch: PRACTICE_HISTORY rows, then PRACTICE_DAYS rows to play. */
    hidden: readonly StockData[];
    /** Days played so far (0–60). */
    day: number;
    cash: number;
    shares: number;
    feesPaid: number;
    order: PracticeOrder | null;
    fills: readonly PracticeFill[];
}

export type PracticeRow = Pick<StockData, 'open' | 'high' | 'low' | 'price' | 'volume'> & {
    /** 0 is the last day shown at the start: history runs -59…0, play 1…60. */
    day: number;
};

export interface PracticeSummary {
    finalValue: number;
    returnPct: number;
    /** Buying once at the first played open, same fee, valued at the last close. */
    holdingFinalValue: number;
    holdingReturnPct: number;
    feesPaid: number;
    holdingFeesPaid: number;
    /** Orders filled, buys and sells each counted. */
    tradeCount: number;
    /** First and last played day. */
    startDate: string;
    endDate: string;
}

export interface PracticeView {
    day: number;
    daysTotal: number;
    /** Only the days revealed so far, without dates. */
    rows: PracticeRow[];
    cash: number;
    shares: number;
    /** Cash plus the holding at the latest shown close. */
    value: number;
    feesPaid: number;
    /** Waiting to fill at the next open. */
    order: PracticeOrder | null;
    fills: readonly PracticeFill[];
    done: boolean;
    /** Set once all days are played. */
    summary: PracticeSummary | null;
}

export type PracticeStart = { ok: true; game: PracticeGame } | { ok: false; error: 'notEnoughData' };

// mulberry32: one well-mixed number in [0, 1) from a seed
function random(seed: number): number {
    let t = (seed + 0x6d2b79f5) | 0;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

/**
 * Picks a stretch in which every day has a usable open and close, so every order can fill.
 * `seed` is a whole number such as Date.now(); fractions like Math.random() would all pick the same stretch.
 */
export function startPractice(rows: readonly StockData[], seed: number): PracticeStart {
    const length = PRACTICE_HISTORY + PRACTICE_DAYS;
    const starts: number[] = [];
    let run = 0;
    rows.forEach((row, i) => {
        run = isPrice(row.open) && isPrice(row.price) ? run + 1 : 0;
        if (run >= length) starts.push(i - length + 1);
    });
    if (starts.length === 0) return { ok: false, error: 'notEnoughData' };
    const from = starts[Math.floor(random(seed) * starts.length)];
    return {
        ok: true,
        game: { hidden: rows.slice(from, from + length), day: 0, cash: PRACTICE_CASH, shares: 0, feesPaid: 0, order: null, fills: [] },
    };
}

function nextDay(game: PracticeGame): PracticeGame {
    const day = game.day + 1;
    const { open } = game.hidden[PRACTICE_HISTORY + day - 1];
    const next: PracticeGame = { ...game, day, order: null };
    if (!game.order) return next;
    const { side, share } = game.order;
    let shares: number, fee: number;
    if (side === 'buy') {
        const spend = game.cash * share;
        shares = spend / (open * (1 + FEE));
        fee = shares * open * FEE;
        next.cash = game.cash - spend;
        next.shares = game.shares + shares;
    } else {
        shares = game.shares * share;
        fee = shares * open * FEE;
        next.cash = game.cash + shares * open - fee;
        next.shares = game.shares - shares;
    }
    next.feesPaid = game.feesPaid + fee;
    next.fills = [...game.fills, { day, side, price: open, shares, fee }];
    return next;
}

/** Returns a new game, or the same one when the action changes nothing. */
export function practiceStep(game: PracticeGame, action: PracticeAction): PracticeGame {
    if (game.day >= PRACTICE_DAYS) return game;
    if (action.type === 'next') return nextDay(game);
    if (action.type === 'cancel') return game.order ? { ...game, order: null } : game;
    const { type: side, share } = action;
    const has = side === 'buy' ? game.cash : game.shares;
    if (!(share > 0 && share <= 1) || has <= 0) return game;
    return { ...game, order: { side, share } };
}

export function practiceView(game: PracticeGame): PracticeView {
    const { hidden, day, cash, shares, feesPaid, order, fills } = game;
    const rows = hidden.slice(0, PRACTICE_HISTORY + day).map(({ open, high, low, price, volume }, i) =>
        ({ day: i - PRACTICE_HISTORY + 1, open, high, low, price, volume }));
    const close = rows[rows.length - 1].price;
    const value = cash + shares * close;
    const done = day >= PRACTICE_DAYS;

    let summary: PracticeSummary | null = null;
    if (done) {
        const first = hidden[PRACTICE_HISTORY];
        const held = PRACTICE_CASH / (first.open * (1 + FEE));
        summary = {
            finalValue: value,
            returnPct: (value / PRACTICE_CASH - 1) * 100,
            holdingFinalValue: held * close,
            holdingReturnPct: ((held * close) / PRACTICE_CASH - 1) * 100,
            feesPaid,
            holdingFeesPaid: held * first.open * FEE,
            tradeCount: fills.length,
            startDate: first.date,
            endDate: hidden[hidden.length - 1].date,
        };
    }
    return { day, daysTotal: PRACTICE_DAYS, rows, cash, shares, value, feesPaid, order, fills, done, summary };
}
