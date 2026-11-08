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

/** Signal markers drawn on the Overview chart; past this they merge into a flood, so only the latest are drawn. */
export const MAX_MARKERS = 40;

/** Whether a date axis spans long enough that tick labels need the year. */
export const spansYears = (rows: ReadonlyArray<{ date: string }>) =>
    rows.length > 1 && new Date(rows[rows.length - 1].date).getTime() - new Date(rows[0].date).getTime() > 300 * 24 * 60 * 60 * 1000;
