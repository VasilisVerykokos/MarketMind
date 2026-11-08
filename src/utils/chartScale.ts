/**
 * Round axis bounds and evenly spaced ticks (1, 2, 2.5 or 5 × 10ⁿ steps) covering [min, max],
 * plus how many decimals the tick labels need (none when the step is a whole number).
 */
export function niceScale(min: number, max: number, count = 6): { domain: [number, number]; ticks: number[]; digits: number } {
    const span = max - min || Math.abs(max) || 1;
    const rough = span / (count - 1);
    const exp = Math.floor(Math.log10(rough));
    const pow = 10 ** exp;
    const mult = [1, 2, 2.5, 5, 10].find(m => m * pow >= rough) ?? 10;
    const step = mult * pow;
    const lo = Math.floor(min / step) * step;
    const hi = Math.ceil(max / step) * step;
    const ticks: number[] = [];
    for (let v = lo; v <= hi + step / 2; v += step) ticks.push(Number(v.toFixed(10)));
    const digits = Math.max(0, -exp + (mult === 2.5 ? 1 : 0) - (mult === 10 ? 1 : 0));
    return { domain: [lo, hi], ticks, digits };
}

/** Signal markers the charts draw by default; past this they merge into a flood. The visitor can change it. */
export const DEFAULT_MARKER_LIMIT = 40;
export const MAX_MARKER_LIMIT = 9999;

/** The latest `limit` signals by bar (all of them when `limit` is null). */
export const latestSignals = <T extends { index: number }>(signals: T[], limit: number | null): T[] =>
    limit === null || signals.length <= limit ? signals : [...signals].sort((a, b) => a.index - b.index).slice(-limit);

/**
 * Ticks for a long date axis: the first bar of every 1, 2, 3, 6 or 12 months (at most `max` ticks),
 * so a "Mar 2026" label sits where March begins instead of wherever an evenly spaced bar happens to land.
 */
export const monthTicks = (rows: ReadonlyArray<{ date: string }>, max = 6): string[] => {
    const starts: { date: string; month: number; index: number }[] = [];
    rows.forEach(({ date }, index) => {
        const d = new Date(date);
        const month = d.getFullYear() * 12 + d.getMonth();
        if (starts[starts.length - 1]?.month !== month) starts.push({ date, month, index });
    });
    // The first month is usually joined part-way through, so its first bar is not where it starts
    const whole = starts.slice(1);
    const step = [1, 2, 3, 6, 12, 24, 60].find(s => whole.length / s <= max) ?? 120;
    // A label hard against the left edge gets cut off on narrow charts
    const edge = rows.length / (2 * max);
    return whole.filter(s => s.month % step === 0 && s.index >= edge).map(s => s.date);
};

/** Whether a date axis spans long enough that tick labels need the year. */
export const spansYears = (rows: ReadonlyArray<{ date: string }>) =>
    rows.length > 1 && new Date(rows[rows.length - 1].date).getTime() - new Date(rows[0].date).getTime() > 300 * 24 * 60 * 60 * 1000;
