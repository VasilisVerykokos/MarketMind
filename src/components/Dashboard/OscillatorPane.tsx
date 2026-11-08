import { useMemo } from 'react';
import { Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, ComposedChart } from 'recharts';
import type { IndicatorData } from '../../types';
import { useI18n } from '../../i18n';
import { useThemeColors } from '../../theme/useThemeColors';
import { spansYears, monthTicks } from '../../utils/chartScale';

interface PaneSeries {
    key: string;
    name: string;
    color: string;
    dashed?: boolean;
}

/** A small chart under the price chart showing one oscillator at its real scale. */
export const IndicatorPane: React.FC<{ title: string; data: Record<string, number | string | null>[]; series: PaneSeries[] }> = ({ title, data, series }) => {
    const { fmt } = useI18n();
    const c = useThemeColors();
    const longAxis = spansYears(data as { date: string }[]);
    return (
        <section aria-label={title} className="flex h-full flex-col overflow-hidden rounded-card bg-surface shadow-card">
            <h3 className="px-4 pt-3 text-sm font-semibold text-ink-2">{title}</h3>
            <div className="min-h-0 flex-1 p-2 pr-3">
                <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={data} margin={{ top: 8, right: 0, left: 0, bottom: 0 }}>
                        <CartesianGrid vertical={false} stroke={c('line')} />
                        <XAxis dataKey="date" ticks={longAxis ? monthTicks(data as { date: string }[]) : undefined} interval={longAxis ? 'equidistantPreserveStart' : 'preserveEnd'}tickFormatter={d => fmt.axisDate(d, longAxis)} tick={{ fontSize: 12, fill: c('ink-3') }} axisLine={false} tickLine={false} minTickGap={longAxis ? 16 : 56} />
                        <YAxis orientation="right" width={60} tickFormatter={v => fmt.number(v, 2)} tick={{ fontSize: 12, fill: c('ink-3') }} axisLine={false} tickLine={false} tickCount={4} />
                        <Tooltip
                            cursor={{ stroke: c('ink-3'), strokeDasharray: '3 3' }}
                            content={({ active, payload, label }) =>
                                active && payload?.length ? (
                                    <div className="chart-tooltip min-w-[180px] text-sm">
                                        <div className="mb-1 text-xs font-semibold text-ink-3">{fmt.date(String(label))}</div>
                                        {payload.map(p => (
                                            <div key={String(p.dataKey)} className="flex justify-between gap-4">
                                                <span style={{ color: p.color }} className="font-semibold">{p.name}</span>
                                                <span className="text-ink">{typeof p.value === 'number' ? fmt.number(p.value, 2) : '—'}</span>
                                            </div>
                                        ))}
                                    </div>
                                ) : null
                            }
                        />
                        <ReferenceLine y={0} stroke={c('ink-3')} strokeDasharray="4 4" />
                        {series.map(s => (
                            <Line key={s.key} type="monotone" dataKey={s.key} name={s.name} stroke={s.color} strokeWidth={2} strokeDasharray={s.dashed ? '5 4' : undefined} dot={false} isAnimationActive={false} />
                        ))}
                    </ComposedChart>
                </ResponsiveContainer>
            </div>
        </section>
    );
};

const val = (v: number | undefined) => (v !== undefined && Number.isFinite(v) ? v : null);

/** MACD at its real values: MACD line and its 9-period signal line. */
export const OscillatorPane: React.FC<{ data: IndicatorData[] }> = ({ data }) => {
    const c = useThemeColors();
    const rows = useMemo(() => data.map(d => ({ date: d.date, macd: val(d.macd?.macdLine), signal: val(d.macd?.signalLine) })), [data]);
    return (
        <IndicatorPane
            title="MACD (12, 26, 9)"
            data={rows}
            series={[
                { key: 'macd', name: 'MACD', color: c('trend') },
                { key: 'signal', name: 'Signal (9)', color: c('ink-3'), dashed: true },
            ]}
        />
    );
};
