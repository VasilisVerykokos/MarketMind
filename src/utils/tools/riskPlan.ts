// Risk planner: how many shares keep the loss at the stop within what the user accepts.
import type { StockData } from '../../types';
import { isPrice } from './strategy.ts';

export interface RiskInput {
    account: number;
    /** Share of the account the user accepts losing, in percent. */
    riskPct: number;
    entry: number;
    stop: number;
    /** Leave undefined or null when not given. */
    target?: number | null;
    /** Charged on the value of the buy and of the sale, in percent. */
    feePct: number;
}

export type RiskErrorCode =
    | 'notANumber' | 'notPositive' | 'negative' | 'tooHigh'
    | 'stopNotBelowEntry' | 'targetNotAboveEntry' | 'lessThanOneShare';

/** `field` is the input to point at. For lessThanOneShare it says which limit is too small: the account or the accepted loss. */
export interface RiskError {
    field: keyof RiskInput;
    code: RiskErrorCode;
}

export type RiskPlan =
    | { ok: false; errors: RiskError[] }
    | {
        ok: true;
        /** Whole shares. */
        shares: number;
        /** Lost if sold exactly at the stop, both fees included. A real stop can fill at a worse price. */
        moneyAtRisk: number;
        /** The buy fee plus the fee for selling at the stop. */
        fees: number;
        /** Shares × entry, before the fee. */
        positionValue: number;
        positionPct: number;
        /** After both fees; null without a target. */
        potentialGain: number | null;
        /** potentialGain ÷ moneyAtRisk; zero or less when fees eat the whole gain. */
        gainToLoss: number | null;
        /** What stopped the share count going higher. */
        limitedBy: 'risk' | 'account';
    };

// Binary fractions put 100 / (1.1 − 1) at 999.999999999999; without the nudge that loses a whole share
const wholeShares = (money: number, perShare: number) => Math.floor((money / perShare) * (1 + 1e-9));

export function planRisk(input: RiskInput): RiskPlan {
    const { account, riskPct, entry, stop, target, feePct } = input;
    const hasTarget = target !== undefined && target !== null;
    const errors: RiskError[] = [];

    for (const field of ['account', 'riskPct', 'entry', 'stop', 'target', 'feePct'] as const) {
        const value = input[field];
        if (field === 'target' && !hasTarget) continue;
        if (!Number.isFinite(value)) errors.push({ field, code: 'notANumber' });
        else if (field === 'feePct') {
            if (feePct < 0) errors.push({ field, code: 'negative' });
            else if (feePct >= 100) errors.push({ field, code: 'tooHigh' });
        } else if (value! <= 0) errors.push({ field, code: 'notPositive' });
        else if (field === 'riskPct' && riskPct > 100) errors.push({ field, code: 'tooHigh' });
    }
    if (isPrice(entry) && isPrice(stop) && stop >= entry) errors.push({ field: 'stop', code: 'stopNotBelowEntry' });
    if (isPrice(entry) && hasTarget && isPrice(target) && target <= entry) errors.push({ field: 'target', code: 'targetNotAboveEntry' });
    if (errors.length) return { ok: false, errors };

    const fee = feePct / 100;
    const cost = entry * (1 + fee);
    const lossPerShare = cost - stop * (1 - fee);
    const byRisk = wholeShares((account * riskPct) / 100, lossPerShare);
    const byAccount = wholeShares(account, cost);
    const shares = Math.min(byRisk, byAccount);
    const limitedBy = byAccount < byRisk ? 'account' : 'risk';
    if (shares < 1) return { ok: false, errors: [{ field: byAccount < 1 ? 'account' : 'riskPct', code: 'lessThanOneShare' }] };

    const moneyAtRisk = shares * lossPerShare;
    const potentialGain = hasTarget ? shares * (target * (1 - fee) - cost) : null;
    return {
        ok: true,
        shares,
        moneyAtRisk,
        fees: shares * (entry + stop) * fee,
        positionValue: shares * entry,
        positionPct: ((shares * entry) / account) * 100,
        potentialGain,
        gainToLoss: potentialGain === null ? null : potentialGain / moneyAtRisk,
        limitedBy,
    };
}

/**
 * Wilder's average true range on the latest day: the plain average of the first `period` true ranges,
 * then each new day counts for 1/period. Null with fewer than `period` rows that have high, low and close.
 */
export function averageTrueRange(rows: readonly StockData[], period = 14): number | null {
    const usable = rows.filter(r => isPrice(r.high) && isPrice(r.low) && isPrice(r.price) && r.high >= r.low);
    if (usable.length < period) return null;
    const ranges = usable.map((r, i) => {
        const previous = i > 0 ? usable[i - 1].price : r.price;
        return Math.max(r.high - r.low, Math.abs(r.high - previous), Math.abs(r.low - previous));
    });
    let average = ranges.slice(0, period).reduce((a, b) => a + b, 0) / period;
    for (const range of ranges.slice(period)) average = (average * (period - 1) + range) / period;
    return average;
}
