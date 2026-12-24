// The one chart the tools draw: values over time, in the app's Recharts style, with the same facts given as text.
import { useId } from 'react';
import { ComposedChart, Line, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useThemeColors, type ThemeColorName } from '../../../theme/useThemeColors';
import { niceScale } from '../../../utils/chartScale';
import { useI18n } from '../../../i18n';

export interface Series {
    key: string;
    name: string;
    color: ThemeColorName;
    /** Dashed marks the line that is only there to compare with. */
    dashed?: boolean;
    /** Shades between the line and zero. */
    filled?: boolean;
}

interface TimeChartProps<Row> {
    data: Row[];
    xKey: keyof Row & string;
    /** A numeric axis running over this domain; without it the x values are labels. */
    xDomain?: [number, number];
    xTicks: (string | number)[];
    xLabel: (x: never) => string;
    series: Series[];
    /** Smallest and largest value to show. */
    yRange: [number, number];
    yLabel: (value: number, digits: number) => string;
    tooltip: (row: Row) => React.ReactNode;
    /** Read aloud in place of the picture. */
    label: string;
    summary: string;
    /** Extra marks drawn on the chart. */
    children?: React.ReactNode;
}

export const Key: React.FC<{ series: Series[] }> = ({ series }) => {
    const c = useThemeColors();
    return (
        <ul className="mb-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-2">
            {series.map(s => (
                <li key={s.key} className="flex items-center gap-1.5">
                    <svg width="22" height="8" aria-hidden="true"><path d="M0 4H22" stroke={c(s.color)} strokeWidth={2.5} strokeDasharray={s.dashed ? '5 4' : undefined} /></svg>
                    {s.name}
                </li>
            ))}
        </ul>
    );
};

export function TimeChart<Row>({ data, xKey, xDomain, xTicks, xLabel, series, yRange, yLabel, tooltip, label, summary, children }: TimeChartProps<Row>) {
    const c = useThemeColors();
    const { fmt } = useI18n();
    const summaryId = useId();
    const [min, max] = yRange;
    const scale = niceScale(min, max, 5);
    // Large sums would run past the axis
    const format = (v: number) => (Math.max(Math.abs(min), Math.abs(max)) >= 100_000 ? fmt.compact(v) : yLabel(v, scale.digits));
    const tick = { fontSize: 13, fill: c('ink-3') };

    return (
        <figure>
            <figcaption id={summaryId} className="sr-only">{summary}</figcaption>
            {series.length > 1 && <Key series={series} />}
            <div className="h-[230px] w-full sm:h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={data} accessibilityLayer={false} margin={{ top: 8, right: 0, bottom: 0, left: 8 }} aria-label={label} aria-describedby={summaryId}>
                        <CartesianGrid vertical={false} stroke={c('line')} />
                        <XAxis
                            dataKey={xKey}
                            {...(xDomain ? { type: 'number' as const, domain: xDomain, allowDataOverflow: true } : {})}
                            ticks={xTicks}
                            tickFormatter={v => xLabel(v as never)}
                            tick={tick}
                            axisLine={false}
                            tickLine={false}
                            height={28}
                        />
                        <YAxis orientation="right" domain={scale.domain} ticks={scale.ticks} tickFormatter={format} tick={tick} interval={0} axisLine={false} tickLine={false} width={62} />
                        <Tooltip
                            cursor={{ stroke: c('ink-3'), strokeDasharray: '3 3' }}
                            content={({ active, payload }) => (active && payload?.length
                                ? <div className="rounded-lg bg-surface px-3 py-2 text-sm shadow-pop">{tooltip(payload[0].payload as Row)}</div>
                                : null)}
                        />
                        {series.map(s => {
                            const shared = { dataKey: s.key, type: 'linear' as const, stroke: c(s.color), strokeWidth: 2, strokeDasharray: s.dashed ? '5 4' : undefined, dot: false, isAnimationActive: false };
                            return s.filled
                                ? <Area key={s.key} {...shared} fill={c(s.color)} fillOpacity={0.14} />
                                : <Line key={s.key} {...shared} />;
                        })}
                        {children}
                    </ComposedChart>
                </ResponsiveContainer>
            </div>
        </figure>
    );
}

export const TipRow: React.FC<{ name: string; value: string }> = ({ name, value }) => (
    <div className="flex justify-between gap-6"><span className="text-ink-2">{name}</span><span className="font-bold text-ink">{value}</span></div>
);
