import { useMemo, useState, useCallback } from 'react';
import {
    ComposedChart, Area, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    ReferenceLine, ReferenceDot, Bar, Cell, Scatter,
} from 'recharts';
import { ZoomIn, ZoomOut, Maximize2, XCircle } from 'lucide-react';
import type { IndicatorData, ChartVisibility, SignalEvent } from '../../types';
import { useI18n } from '../../i18n';
import { useThemeColors } from '../../theme/useThemeColors';
import { SERIES_STYLE } from './seriesStyle';
import { niceScale, spansYears, latestSignals, monthTicks } from '../../utils/chartScale';

interface ChartSectionProps {
    data: IndicatorData[];
    signals: SignalEvent[];
    visibility: ChartVisibility;
    hoveredSignalIndex: number | null;
    onHoverSignal: (index: number | null) => void;
    chartMode?: 'line' | 'candlestick';
    comparisonSymbol?: string | null;
    onRemoveComparison?: () => void;
    selectedSignal?: SignalEvent | null;
    pmoMethod?: 'A' | 'B';
    currency?: string | null;
    /** Latest signals to draw; null draws all. */
    markerLimit: number | null;
}

interface ChartItem extends IndicatorData {
    idx: number;
    normalizedPrice?: number;
    normalizedCompare?: number | null;
    candleRange?: number[];
    candleBody?: number[];
    isUp?: boolean;
    normalizedRsi?: number | null;
    normalizedMacd?: number | null;
    normalizedPmo?: number | null;
    normalizedPpo?: number | null;
    normalizedRoc?: number | null;
    normalizedWilliamsR?: number | null;
    normalizedStochastic?: number | null;
    normalizedObv?: number | null;
    buyMark?: number | null;
    sellMark?: number | null;
}

// Oscillators share one −100…100 axis on this chart (kept from the original Advanced view)
const normalizeValue = (value: number | undefined, min: number, max: number): number | null => {
    if (value === undefined || isNaN(value) || max === min) return null;
    return ((value - min) / (max - min)) * 200 - 100;
};

const minMax = (values: (number | undefined)[]) => {
    const v = values.filter((x): x is number => x !== undefined && !isNaN(x));
    return v.length ? [Math.min(...v), Math.max(...v)] : [0, 1];
};

const Triangle = ({ cx, cy, up, fill, stroke, big }: { cx?: number; cy?: number; up: boolean; fill: string; stroke: string; big: boolean }) => {
    if (cx === undefined || cy === undefined || !Number.isFinite(cx) || !Number.isFinite(cy)) return null;
    const s = big ? 8 : 5.5;
    const d = up
        ? `M ${cx} ${cy - s} L ${cx + s} ${cy + s * 0.75} L ${cx - s} ${cy + s * 0.75} Z`
        : `M ${cx} ${cy + s} L ${cx + s} ${cy - s * 0.75} L ${cx - s} ${cy - s * 0.75} Z`;
    return <path d={d} fill={fill} stroke={stroke} strokeWidth={1.5} strokeLinejoin="round" />;
};

export const ChartSection: React.FC<ChartSectionProps> = ({
    data,
    signals,
    visibility,
    hoveredSignalIndex,
    chartMode = 'line',
    comparisonSymbol,
    onRemoveComparison,
    selectedSignal,
    pmoMethod = 'A',
    currency = null,
    markerLimit,
}) => {
    const { t, fmt, reason } = useI18n();
    const c = useThemeColors();
    // Zoom is tied to the data it was set on; new data (another stock or range) shows everything again
    const [zoom, setZoom] = useState<{ start: number; end: number; length: number } | null>(null);
    const zoomRange = useMemo(
        () => (zoom && zoom.length === data.length ? zoom : data.length ? { start: 0, end: data.length - 1 } : null),
        [zoom, data.length]
    );
    const setZoomRange = useCallback((r: { start: number; end: number }) => setZoom({ ...r, length: data.length }), [data.length]);

    const zoomBy = useCallback((factor: number) => {
        if (!zoomRange || data.length === 0) return;
        const { start, end } = zoomRange;
        const range = end - start;
        const center = Math.floor((start + end) / 2);
        const newRange = Math.min(data.length - 1, Math.max(10, Math.round(range * factor)));
        const newStart = Math.max(0, Math.min(center - Math.floor(newRange / 2), data.length - 1 - newRange));
        setZoomRange({ start: newStart, end: Math.min(data.length - 1, newStart + newRange) });
    }, [zoomRange, data.length, setZoomRange]);

    const visibleRawData = useMemo(() => {
        if (!zoomRange || data.length === 0) return data.map((d, i) => ({ d, i }));
        return data.slice(zoomRange.start, zoomRange.end + 1).map((d, i) => ({ d, i: zoomRange.start + i }));
    }, [data, zoomRange]);

    // Of the signals in view, only the latest `markerLimit` are drawn (zooming in shows more of them)
    const { visibleSignals, inView } = useMemo(() => {
        if (!zoomRange || comparisonSymbol || !visibility.signals) return { visibleSignals: [], inView: 0 };
        const all = signals.filter(s => s.index >= zoomRange.start && s.index <= zoomRange.end && visibility[s.indicator]);
        return { visibleSignals: latestSignals(all, markerLimit), inView: all.length };
    }, [signals, zoomRange, comparisonSymbol, visibility, markerLimit]);

    const chartData = useMemo<ChartItem[]>(() => {
        const rows = visibleRawData.map(v => v.d);
        const [macdMin, macdMax] = minMax(rows.map(r => r.macd?.macdLine));
        const [pmoMin, pmoMax] = minMax(rows.map(r => r.pmo?.pmo));
        const [ppoMin, ppoMax] = minMax(rows.map(r => r.ppo?.ppo));
        const [rocMin, rocMax] = minMax(rows.map(r => r.roc));
        const [obvMin, obvMax] = minMax(rows.map(r => r.obv));
        const [lo, hi] = minMax(rows.flatMap(r => [r.low, r.high]));
        const pad = (hi - lo || 1) * 0.04;
        const types = new Map<number, Set<string>>();
        for (const s of visibleSignals) types.set(s.index, (types.get(s.index) ?? new Set()).add(s.type));

        const startPrice = rows[0]?.price || 1;
        const firstComp = rows.find(r => r.comparisonPrice !== undefined)?.comparisonPrice || 1;

        return visibleRawData.map(({ d, i }) => ({
            ...d,
            idx: i,
            candleRange: [d.low, d.high],
            candleBody: [Math.min(d.open, d.price), Math.max(d.open, d.price)],
            isUp: d.price >= d.open,
            normalizedPrice: comparisonSymbol ? ((d.price - startPrice) / startPrice) * 100 : undefined,
            normalizedCompare: comparisonSymbol && d.comparisonPrice !== undefined ? ((d.comparisonPrice - firstComp) / firstComp) * 100 : null,
            normalizedRsi: normalizeValue(d.rsi, 0, 100),
            normalizedMacd: normalizeValue(d.macd?.macdLine, macdMin, macdMax),
            normalizedPmo: normalizeValue(d.pmo?.pmo, pmoMin, pmoMax),
            normalizedPpo: normalizeValue(d.ppo?.ppo, ppoMin, ppoMax),
            normalizedRoc: normalizeValue(d.roc, rocMin, rocMax),
            normalizedWilliamsR: normalizeValue(d.williamsR, -100, 0),
            normalizedStochastic: normalizeValue(d.stochastic?.k, 0, 100),
            normalizedObv: normalizeValue(d.obv, obvMin, obvMax),
            // Markers anchored to the bar, drawn as one Scatter layer: one ReferenceLine per signal
            // made React throw "Invalid array length" on long histories with every indicator on.
            buyMark: types.get(i)?.has('Buy') ? d.low - pad : null,
            sellMark: types.get(i)?.has('Sell') ? d.high + pad : null,
        }));
    }, [visibleRawData, visibleSignals, comparisonSymbol]);

    const priceScale = useMemo(() => {
        if (chartData.length === 0) return niceScale(0, 100);
        if (comparisonSymbol) {
            const all = chartData.flatMap(d => [d.normalizedPrice ?? 0, ...(d.normalizedCompare !== null && d.normalizedCompare !== undefined ? [d.normalizedCompare] : [])]);
            return niceScale(Math.min(...all), Math.max(...all));
        }
        const values = chartData.flatMap(d => [d.low, d.high, d.buyMark ?? d.low, d.sellMark ?? d.high]);
        if (visibility.bollinger) chartData.forEach(d => d.bollingerBands && values.push(d.bollingerBands.upper, d.bollingerBands.lower));
        const finite = values.filter(Number.isFinite);
        return niceScale(Math.min(...finite), Math.max(...finite));
    }, [chartData, visibility.bollinger, comparisonSymbol]);
    const longAxis = spansYears(chartData);

    const zoomPercent = zoomRange && data.length ? Math.round(((zoomRange.end - zoomRange.start + 1) / data.length) * 100) : 100;
    const hoveredRow = hoveredSignalIndex;
    const selectedRow = selectedSignal ? chartData.find(d => d.idx === selectedSignal.index) : undefined;
    const axisTick = { fontSize: 12, fill: c('ink-3') };
    const style = (key: keyof typeof SERIES_STYLE) => ({ stroke: c(SERIES_STYLE[key].color), strokeDasharray: SERIES_STYLE[key].dash });

    const osc = (key: keyof typeof SERIES_STYLE, dataKey: keyof ChartItem, name: string) =>
        visibility[key] && !comparisonSymbol && (
            <Line yAxisId="osc" type="monotone" dataKey={dataKey} name={name} {...style(key)} strokeWidth={1.5} dot={false} isAnimationActive={false} />
        );

    return (
        <div className="relative h-full w-full" data-export="main-chart">
            {comparisonSymbol && (
                <div className="absolute left-1/2 top-2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full bg-surface px-3 py-1.5 text-[13px] shadow-pop">
                    <span className="text-ink-2">{t.compare.with}</span>
                    <span className="flex items-center gap-1.5 font-bold text-ink"><span aria-hidden="true" className="h-2 w-2 rounded-full bg-compare" />{comparisonSymbol}</span>
                    <button type="button" onClick={onRemoveComparison} aria-label={t.compare.stop(comparisonSymbol)} className="rounded-full p-0.5 text-ink-3 hover:text-ink">
                        <XCircle size={15} aria-hidden="true" />
                    </button>
                </div>
            )}

            <div className="absolute left-2 top-2 z-20 flex items-center gap-1" role="group" aria-label={t.advanced.zoom}>
                {[
                    { label: t.advanced.zoomIn, onClick: () => zoomBy(0.8), Icon: ZoomIn },
                    { label: t.advanced.zoomOut, onClick: () => zoomBy(1.25), Icon: ZoomOut },
                    { label: t.advanced.zoomReset, onClick: () => setZoomRange({ start: 0, end: data.length - 1 }), Icon: Maximize2 },
                ].map(({ label, onClick, Icon }) => (
                    <button key={label} type="button" onClick={onClick} aria-label={label} title={label} className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-2 text-ink-2 transition-colors hover:text-ink">
                        <Icon size={15} aria-hidden="true" />
                    </button>
                ))}
                <span className="ml-1.5 text-xs font-semibold text-ink-3">{zoomPercent}%<span className="sr-only"> {t.advanced.zoomShare}</span></span>
            </div>

            {/* Always rendered, so screen readers hear the caption change as zoom, range or chips hide markers */}
            <p role="status" className="absolute right-3 top-3 z-20 max-w-[calc(100%-11rem)] text-right text-xs font-semibold text-ink-3">
                {visibleSignals.length < inView ? t.markers.capped(visibleSignals.length, inView) : ''}
            </p>

            {selectedSignal && (
                <div className="absolute bottom-10 left-2 z-20 max-w-[280px] rounded-xl bg-surface px-3 py-2 text-sm shadow-pop" role="status">
                    <div className={`font-bold ${selectedSignal.type === 'Buy' ? 'text-up' : 'text-down'}`}>
                        {selectedSignal.type === 'Buy' ? '▲' : '▼'} {selectedSignal.type === 'Buy' ? t.advanced.buy : t.advanced.sell} · {fmt.date(selectedSignal.date)}
                    </div>
                    <div className="text-ink-2">{reason(selectedSignal.reason)}</div>
                    <div className="font-semibold text-ink">{fmt.price(selectedSignal.price, currency)}</div>
                </div>
            )}

            <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={chartData} margin={{ top: 56, right: 4, left: 0, bottom: 0 }}>
                    <defs>
                        <linearGradient id="adv-price" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={c('ink')} stopOpacity={0.12} />
                            <stop offset="100%" stopColor={c('ink')} stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    {/* The grid must name the price axis: there is no default axis 0 here, so it drew nothing */}
                    <CartesianGrid vertical={false} stroke={c('line')} yAxisId="price" />
                    <XAxis dataKey="date" ticks={longAxis ? monthTicks(chartData) : undefined} interval={longAxis ? 'equidistantPreserveStart' : 'preserveEnd'}tickFormatter={d => fmt.axisDate(d, longAxis)} tick={axisTick} axisLine={false} tickLine={false} minTickGap={longAxis ? 16 : 56} />
                    <YAxis
                        yAxisId="price"
                        orientation="right"
                        domain={priceScale.domain}
                        ticks={priceScale.ticks}
                        tick={axisTick}
                        axisLine={false}
                        tickLine={false}
                        width={64}
                        tickFormatter={v => (comparisonSymbol ? `${fmt.number(v, priceScale.digits)}%` : fmt.number(v, priceScale.digits))}
                    />
                    <YAxis
                        yAxisId="osc"
                        orientation="left"
                        domain={[-100, 100]}
                        ticks={[-100, 0, 100]}
                        tick={axisTick}
                        axisLine={false}
                        tickLine={false}
                        width={44}
                        hide={!!comparisonSymbol}
                    />
                    <Tooltip
                        cursor={{ stroke: c('ink-3'), strokeDasharray: '3 3' }}
                        content={({ active, payload }) => {
                            if (!active || !payload?.length) return null;
                            const d = payload[0].payload as ChartItem;
                            const rows: [string, string][] = comparisonSymbol
                                ? [[t.advanced.tooltip.close, `${fmt.number(d.normalizedPrice ?? 0)}%`], ...(d.normalizedCompare != null ? [[comparisonSymbol, `${fmt.number(d.normalizedCompare)}%`] as [string, string]] : [])]
                                : [
                                    [t.advanced.tooltip.close, fmt.price(d.price, currency)],
                                    [t.advanced.tooltip.high, fmt.price(d.high, currency)],
                                    [t.advanced.tooltip.low, fmt.price(d.low, currency)],
                                    [t.advanced.tooltip.volume, fmt.compact(d.volume)],
                                    ...(['rsi', 'williamsR', 'roc', 'obv'] as const).filter(k => d[k] !== undefined && !isNaN(d[k] as number)).map(k => [k === 'williamsR' ? '%R' : k.toUpperCase(), k === 'obv' ? fmt.compact(d.obv!) : fmt.number(d[k] as number, 1)] as [string, string]),
                                    ...(d.macd && !isNaN(d.macd.macdLine) ? [['MACD', fmt.number(d.macd.macdLine, 2)] as [string, string]] : []),
                                    ...(d.stochastic && !isNaN(d.stochastic.k) ? [[t.advanced.chips.stochastic, fmt.number(d.stochastic.k, 1)] as [string, string]] : []),
                                ];
                            return (
                                <div className="chart-tooltip min-w-[200px] text-sm">
                                    <div className="mb-1 text-xs font-semibold text-ink-3">{fmt.date(d.date, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</div>
                                    {rows.map(([k, v]) => (
                                        <div key={k} className="flex justify-between gap-4"><span className="text-ink-2">{k}</span><span className="font-semibold text-ink">{v}</span></div>
                                    ))}
                                </div>
                            );
                        }}
                    />

                    {!comparisonSymbol && (
                        <>
                            {visibility.bollinger && (
                                <>
                                    <Line yAxisId="price" type="monotone" dataKey={(d: ChartItem) => d.bollingerBands?.upper} {...style('bollinger')} strokeWidth={1.5} dot={false} isAnimationActive={false} />
                                    <Line yAxisId="price" type="monotone" dataKey={(d: ChartItem) => d.bollingerBands?.lower} {...style('bollinger')} strokeWidth={1.5} dot={false} isAnimationActive={false} />
                                </>
                            )}
                            {visibility.envelopes && (
                                <>
                                    <Line yAxisId="price" type="monotone" dataKey={(d: ChartItem) => d.envelopes?.upper} {...style('envelopes')} strokeWidth={1.5} dot={false} isAnimationActive={false} />
                                    <Line yAxisId="price" type="monotone" dataKey={(d: ChartItem) => d.envelopes?.lower} {...style('envelopes')} strokeWidth={1.5} dot={false} isAnimationActive={false} />
                                </>
                            )}
                            {visibility.sma && <Line yAxisId="price" type="monotone" dataKey="sma" {...style('sma')} strokeWidth={2} dot={false} isAnimationActive={false} />}
                            {visibility.wma && <Line yAxisId="price" type="monotone" dataKey="wma" {...style('wma')} strokeWidth={2} dot={false} isAnimationActive={false} />}
                            {visibility.ema && <Line yAxisId="price" type="monotone" dataKey="ema" {...style('ema')} strokeWidth={2} dot={false} isAnimationActive={false} />}
                            {visibility.pmo && pmoMethod === 'A' && (
                                <>
                                    <Line yAxisId="price" type="monotone" dataKey={(d: ChartItem) => d.pmo?.sma10} name="SMA10" stroke={c('volume')} strokeWidth={2} dot={false} isAnimationActive={false} />
                                    <Line yAxisId="price" type="monotone" dataKey={(d: ChartItem) => d.pmo?.sma20} name="SMA20" stroke={c('volume')} strokeDasharray="6 4" strokeWidth={2} dot={false} isAnimationActive={false} />
                                </>
                            )}
                        </>
                    )}

                    {comparisonSymbol ? (
                        <>
                            <Area yAxisId="price" type="monotone" dataKey="normalizedPrice" stroke={c('ink')} strokeWidth={2} fill="url(#adv-price)" isAnimationActive={false} />
                            <Line yAxisId="price" type="monotone" dataKey="normalizedCompare" name={comparisonSymbol} stroke={c('compare')} strokeWidth={2} dot={false} isAnimationActive={false} />
                        </>
                    ) : chartMode === 'candlestick' ? (
                        <>
                            <Bar yAxisId="price" dataKey="candleRange" barSize={1} isAnimationActive={false}>
                                {chartData.map((e, i) => <Cell key={`w-${i}`} fill={e.isUp ? c('up') : c('down')} />)}
                            </Bar>
                            <Bar yAxisId="price" dataKey="candleBody" barSize={6} isAnimationActive={false}>
                                {/* Up candles hollow, down candles filled: direction doesn't rely on colour alone */}
                                {chartData.map((e, i) => <Cell key={`b-${i}`} fill={e.isUp ? c('surface') : c('down')} stroke={e.isUp ? c('up') : c('down')} />)}
                            </Bar>
                        </>
                    ) : (
                        <Area yAxisId="price" type="monotone" dataKey="price" stroke={c('ink')} strokeWidth={2} fill="url(#adv-price)" isAnimationActive={false} />
                    )}

                    {!comparisonSymbol && <ReferenceLine yAxisId="osc" y={0} stroke={c('ink-3')} strokeDasharray="3 3" strokeOpacity={0.5} />}
                    {!comparisonSymbol && visibility.rsi && (
                        <>
                            <ReferenceLine yAxisId="osc" y={40} stroke={c('ink-3')} strokeDasharray="4 3" label={{ value: 'RSI 70', position: 'insideTopRight', fontSize: 11, fill: c('ink-3') }} />
                            <ReferenceLine yAxisId="osc" y={-40} stroke={c('ink-3')} strokeDasharray="4 3" label={{ value: 'RSI 30', position: 'insideBottomRight', fontSize: 11, fill: c('ink-3') }} />
                        </>
                    )}
                    {osc('rsi', 'normalizedRsi', 'RSI')}
                    {osc('macd', 'normalizedMacd', 'MACD')}
                    {osc('pmo', 'normalizedPmo', 'PMO')}
                    {osc('ppo', 'normalizedPpo', 'PPO')}
                    {osc('roc', 'normalizedRoc', 'ROC')}
                    {osc('williamsR', 'normalizedWilliamsR', 'Williams %R')}
                    {osc('stochastic', 'normalizedStochastic', 'Stochastic')}
                    {osc('obv', 'normalizedObv', 'OBV')}

                    {!comparisonSymbol && visibility.signals && (
                        <>
                            <Scatter yAxisId="price" dataKey="buyMark" isAnimationActive={false} shape={(p: { cx?: number; cy?: number; payload?: ChartItem }) => <Triangle {...p} up fill={c('up')} stroke={c('surface')} big={p.payload?.idx === hoveredRow} />} />
                            <Scatter yAxisId="price" dataKey="sellMark" isAnimationActive={false} shape={(p: { cx?: number; cy?: number; payload?: ChartItem }) => <Triangle {...p} up={false} fill={c('down')} stroke={c('surface')} big={p.payload?.idx === hoveredRow} />} />
                        </>
                    )}

                    {selectedRow && !comparisonSymbol && (
                        <>
                            <ReferenceLine yAxisId="price" x={selectedRow.date} stroke={c('accent')} strokeWidth={2} strokeDasharray="5 5" />
                            <ReferenceDot yAxisId="price" x={selectedRow.date} y={selectedRow.price} r={6} fill={c('accent')} stroke={c('surface')} strokeWidth={2.5} />
                        </>
                    )}
                </ComposedChart>
            </ResponsiveContainer>
        </div>
    );
};
