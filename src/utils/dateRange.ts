// Calendar date ranges, counted back from the latest data point, as investing apps do.
// No runtime imports, so scripts/check-read.ts can run it under plain Node.

export type RangeKey = '1M' | '3M' | '6M' | '1Y' | 'all';
export const RANGE_KEYS: readonly RangeKey[] = ['1M', '3M', '6M', '1Y', 'all'];

const MONTHS: Record<Exclude<RangeKey, 'all'>, number> = { '1M': 1, '3M': 3, '6M': 6, '1Y': 12 };

// A range still counts as available when the data starts this close after its start date
// (e.g. the start falls on a weekend or holiday).
const SLACK_MS = 7 * 24 * 60 * 60 * 1000;

/** The first date included in a range: same day of month, `n` months before `last` (clamped to month end). */
export function rangeStart(last: Date, key: RangeKey): Date | null {
    if (key === 'all') return null;
    const start = new Date(last);
    start.setDate(1);
    start.setMonth(start.getMonth() - MONTHS[key]);
    const daysInMonth = new Date(start.getFullYear(), start.getMonth() + 1, 0).getDate();
    start.setDate(Math.min(last.getDate(), daysInMonth));
    return start;
}

export function sliceByRange<T extends { date: string }>(rows: readonly T[], key: RangeKey): T[] {
    if (key === 'all' || rows.length === 0) return [...rows];
    const start = rangeStart(new Date(rows[rows.length - 1].date), key)!.getTime();
    return rows.filter(r => new Date(r.date).getTime() >= start);
}

/** A weekend plus a Monday holiday is normal; data older than this is flagged as not current. */
const STALE_AFTER_DAYS = 4;

/** Whole days since the latest data point, or null while the data is still current. */
export function staleFor(lastIso: string, now = Date.now()): number | null {
    const days = Math.floor((now - new Date(lastIso).getTime()) / 86_400_000);
    return days > STALE_AFTER_DAYS ? days : null;
}

/** Whether the loaded data reaches back far enough for this range to mean what its label says. */
export function rangeAvailable(rows: ReadonlyArray<{ date: string }>, key: RangeKey): boolean {
    if (key === 'all') return rows.length > 0;
    if (rows.length === 0) return false;
    const start = rangeStart(new Date(rows[rows.length - 1].date), key)!.getTime();
    return new Date(rows[0].date).getTime() <= start + SLACK_MS;
}
