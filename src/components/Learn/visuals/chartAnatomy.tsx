import { useMemo, useState } from 'react';
import { VISUAL_TEXT } from '../../../learn/visualText';
import { MONTH_DAYS, peakAt, sampleYear } from '../../../learn/visualMath';
import { niceScale } from '../../../utils/chartScale';
import { useI18n } from '../../../i18n';
import { Choice, Picture, PinDot, Plot } from '../visualParts';
import { useEuro, useSay } from '../visualHooks';

const T = VISUAL_TEXT.chartAnatomy;
const PINS = ['dates', 'scale', 'high', 'low', 'last'] as const;
const YEAR = sampleYear();

export default function ChartAnatomy() {
    const { fmt } = useI18n();
    const say = useSay(), euro = useEuro();
    const [period, setPeriod] = useState<'month' | 'year'>('month');
    const [pin, setPin] = useState<(typeof PINS)[number] | null>(null);
    const { rows, prices, high, low, scale } = useMemo(() => {
        const rows = period === 'month' ? YEAR.slice(-MONTH_DAYS) : YEAR;
        const prices = rows.map(r => r.price);
        return { rows, prices, high: peakAt(prices), low: peakAt(prices.map(p => -p)), scale: niceScale(Math.min(...prices) - 1, Math.max(...prices) + 1, 5) };
    }, [period]);
    const end = rows.length - 1;
    const day = (i: number) => fmt.date(rows[i].date);
    const pct = `${fmt.number(Math.abs(prices[end] / prices[0] - 1) * 100, 0)}%`;
    const says = {
        dates: { from: day(0), to: day(end) },
        scale: { from: euro(scale.domain[0]), to: euro(scale.domain[1]) },
        high: { v: euro(prices[high], true), d: day(high) },
        low: { v: euro(prices[low], true), d: day(low) },
        last: { v: euro(prices[end], true), d: day(end) },
    };
    return (
        <Picture
            result={pin ? say(T.says[pin], says[pin]) : say(period === 'month' ? T.fell : T.rose, { pct })}
            controls={
                <>
                    <ol className="flex flex-wrap gap-2">
                        {PINS.map((key, i) => (
                            <li key={key}>
                                <button
                                    type="button"
                                    aria-pressed={pin === key}
                                    onClick={() => setPin(key)}
                                    className={`flex min-h-11 items-center gap-2 rounded-lg border bg-surface py-1.5 pl-2 pr-3 font-semibold text-ink transition-colors ${pin === key ? 'border-accent-ink' : 'border-field hover:border-ink-3'}`}
                                >
                                    <PinDot n={i + 1} />{say(T.pins[key])}
                                </button>
                            </li>
                        ))}
                    </ol>
                    <Choice label={say(T.period)} value={period} onChange={v => { setPeriod(v); setPin(null); }} options={(['month', 'year'] as const).map(value => ({ value, text: say(T[value]) }))} />
                </>
            }
        >
            <Plot
                label={say(T.chart)} height={270} lo={scale.domain[0]} hi={scale.domain[1]} end={end}
                ticks={scale.ticks.map(at => ({ at, text: euro(at) }))}
                foot={[0, end].map(at => ({ at, text: fmt.axisDate(rows[at].date, period === 'year') }))}
            >
                {s => {
                    // The latest close sits under the line over a year (the peak is close by) and over it in a month (the low is)
                    const lastUp = period === 'month';
                    // The scale's pin takes the gap between two labels that the latest close leaves free
                    const gap = lastUp ? scale.ticks.length - 2 : 0;
                    const spots = [
                        { x: s.right / 2, y: s.bottom + 12 },
                        { x: s.right + 20, y: (s.y(scale.ticks[gap]) + s.y(scale.ticks[gap + 1])) / 2 },
                        { x: s.x(high), y: s.y(prices[high]) - 26, to: s.y(prices[high]) },
                        { x: s.x(low), y: s.y(prices[low]) + 26, to: s.y(prices[low]) },
                        { x: s.x(end), y: s.y(prices[end]) + (lastUp ? -36 : 36), to: s.y(prices[end]) },
                    ];
                    return (
                        <>
                            <path d={s.line(prices)} className="fill-none stroke-ink" strokeWidth={2} strokeLinejoin="round" />
                            {/* The numbered buttons below do the same for keyboards and screen readers */}
                            {spots.map((p, i) => (
                                <g key={i} onClick={() => setPin(PINS[i])} className="cursor-pointer">
                                    {p.to !== undefined && <><line x1={p.x} x2={p.x} y1={p.y} y2={p.to} className="stroke-flag" strokeWidth={2} /><circle cx={p.x} cy={p.to} r={4} className="fill-flag" /></>}
                                    <circle cx={p.x} cy={p.y} r={20} fill="transparent" />
                                    <circle cx={p.x} cy={p.y} r={pin === PINS[i] ? 15 : 12} className={`fill-flag ${pin === PINS[i] ? 'stroke-ink' : ''}`} strokeWidth={2} />
                                    <text x={p.x} y={p.y} dy="0.36em" textAnchor="middle" className="fill-on-flag text-sm font-bold">{i + 1}</text>
                                </g>
                            ))}
                        </>
                    );
                }}
            </Plot>
        </Picture>
    );
}
