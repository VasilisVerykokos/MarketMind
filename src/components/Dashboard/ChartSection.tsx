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
    buyMark?: number | null;
    sellMark?: number | null;
}

type Get = (d: ChartItem) => number | null;
const val = (v: number | undefined) => (v !== undefined && Number.isFinite(v) ? v : null);

/** One oscillator under the price chart, at its real scale. `lines[0]` is the indicator; later lines are its grey companions. */
interface Pane {
    key: keyof typeof SERIES_STYLE;
    title: string;
    lines: Get[];
    histogram?: Get;
    /** Fixed scale for bounded oscillators; otherwise a round-number scale fitted to the visible values. */
    fixed?: [number, number];
    /** The levels the signal rule crosses; they double as the ticks on a fixed scale. */
    levels: number[];
    compact?: boolean;
}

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

    // Each oscillator that is on gets its own pane at its real scale, in the legend's order
    const panes = ([
        visibility.rsi && { key: 'rsi', title: 'RSI 14', lines: [d => val(d.rsi)], fixed: [0, 100], levels: [30, 70] },
        visibility.stochastic && { key: 'stochastic', title: `${t.advanced.chips.stochastic} %K · %D`, lines: [d => val(d.stochastic?.k), d => val(d.stochastic?.d)], fixed: [0, 100], levels: [20, 80] },
        visibility.williamsR && { key: 'williamsR', title: 'Williams %R 14', lines: [d => val(d.williamsR)], fixed: [-100, 0], levels: [-80, -20] },
        visibility.macd && { key: 'macd', title: 'MACD 12/26/9', lines: [d => val(d.macd?.macdLine), d => val(d.macd?.signalLine)], histogram: d => val(d.macd?.histogram), levels: [0] },
        visibility.ppo && { key: 'ppo', title: 'PPO', lines: [d => val(d.ppo?.ppo), d => val(d.ppo?.signal)], histogram: d => val(d.ppo?.histogram), levels: [0] },
        visibility.roc && { key: 'roc', title: 'ROC 12', lines: [d => val(d.roc)], levels: [0] },
        // Method A's SMA10 and SMA20 are drawn on the price; Method B's signal line crosses zero here
        visibility.pmo && pmoMethod === 'B' && { key: 'pmo', title: 'PMO · T10-20', lines: [d => val(d.pmo?.t1020)], levels: [0] },
        visibility.obv && { key: 'obv', title: 'OBV', lines: [d => val(d.obv)], levels: [], compact: true },
    ] as (Pane | false)[]).filter((p): p is Pane => !!p && !comparisonSymbol);

    const paneScale = (p: Pane) => {
        if (p.fixed) return { domain: p.fixed, ticks: p.levels, digits: 0 };
        const values = chartData.flatMap(d => [...p.lines.map(get => get(d)), p.histogram?.(d) ?? null]).filter((v): v is number => v !== null);
        return values.length ? niceScale(Math.min(...values, ...p.levels), Math.max(...values, ...p.levels), 3) : niceScale(-1, 1, 3);
    };

    const xAxis = (show: boolean) => (
        <XAxis dataKey="date" ticks={longAxis ? monthTicks(chartData) : undefined} interval={longAxis ? 'equidistantPreserveStart' : 'preserveEnd'} tickFormatter={d => fmt.axisDate(d, longAxis)} tick={axisTick} axisLine={false} tickLine={false} minTickGap={longAxis ? 16 : 56} hide={!show} height={show ? 30 : 0} />
    );

    // The picture is not readable by assistive tech, so the facts of the visible span are given as text
    const first = chartData[0], last = chartData[chartData.length - 1];
    const inSpan = zoomRange ? signals.filter(s => s.index >= zoomRange.start && s.index <= zoomRange.end && visibility[s.indicator]) : [];
    const summary = first && last && t.advanced.chartSummary(
        fmt.date(first.date), fmt.date(last.date),
        fmt.price(first.price, currency), fmt.price(last.price, currency),
        fmt.change(((last.price - first.price) / first.price) * 100),
        fmt.price(Math.min(...chartData.map(r => r.low)), currency), fmt.price(Math.max(...chartData.map(r => r.high)), currency),
        inSpan.filter(s => s.type === 'Buy').length, inSpan.filter(s => s.type === 'Sell').length,
    );

    return (
        <div className="relative w-full" data-export="main-chart">
        <p id="advanced-chart-summary" className="sr-only">{summary}</p>
        {/* Always rendered, so screen readers hear the caption change as zoom, range or chips hide markers.
            Phones: its own line above the chart (floating, it covered the top price tick); from 640px it floats top right */}
        <p role="status" className="px-2 pb-1 text-right text-xs font-semibold text-ink-3 empty:p-0 sm:absolute sm:right-3 sm:top-3 sm:z-20 sm:max-w-[calc(100%-13rem)] sm:p-0">
            {visibleSignals.length < inView ? t.markers.capped(visibleSignals.length, inView) : ''}
        </p>
        <div className="relative h-[436px] w-full sm:h-[516px]">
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
                    <button key={label} type="button" onClick={onClick} aria-label={label} title={label} className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-2 text-ink-2 transition-colors hover:text-ink">
                        <Icon size={16} aria-hidden="true" />
                    </button>
                ))}
                <span className="ml-1.5 text-xs font-semibold text-ink-3">{zoomPercent}%<span className="sr-only"> {t.advanced.zoomShare}</span></span>
            </div>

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
                <ComposedChart data={chartData} syncId="mm-advanced" margin={{ top: 56, right: 4, left: 0, bottom: 0 }} aria-label={t.advanced.chartLabel} aria-describedby="advanced-chart-summary">
                    <defs>
                        <linearGradient id="adv-price" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={c('ink')} stopOpacity={0.12} />
                            <stop offset="100%" stopColor={c('ink')} stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    {/* The grid must name the price axis: there is no default axis 0 here, so it drew nothing */}
                    <CartesianGrid vertical={false} stroke={c('line')} yAxisId="price" />
                    {xAxis(panes.length === 0)}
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
                                    ...(visibility.ppo && d.ppo && !isNaN(d.ppo.ppo) ? [['PPO', fmt.number(d.ppo.ppo, 2)] as [string, string]] : []),
                                    ...(visibility.pmo && pmoMethod === 'B' && d.pmo && !isNaN(d.pmo.t1020) ? [['T10-20', fmt.number(d.pmo.t1020, 2)] as [string, string]] : []),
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

            {panes.map((p, i) => {
                const scale = paneScale(p);
                const last = i === panes.length - 1;
                return (
                    <section key={p.key} aria-label={p.title} className="mt-1 border-t border-line pt-1.5">
                        <p className="px-1 text-xs font-semibold text-ink-2">{p.title}</p>
                        {/* Fixed heights: percentage heights inside flexible parents let charts collapse */}
                        <div className={last ? 'h-[126px] sm:h-[146px]' : 'h-[96px] sm:h-[116px]'}>
                            <ResponsiveContainer width="100%" height="100%">
                                <ComposedChart data={chartData} syncId="mm-advanced" margin={{ top: 6, right: 4, left: 0, bottom: 0 }}>
                                    <CartesianGrid vertical={false} stroke={c('line')} />
                                    {xAxis(last)}
                                    <YAxis orientation="right" domain={scale.domain} ticks={scale.ticks} tick={axisTick} axisLine={false} tickLine={false} width={64} tickFormatter={v => (p.compact ? fmt.compact(v) : fmt.number(v, scale.digits))} />
                                    {/* The price chart's tooltip lists every value; here only the hover line follows along */}
                                    <Tooltip content={() => null} cursor={{ stroke: c('ink-3'), strokeDasharray: '3 3' }} />
                                    {p.levels.map(y => <ReferenceLine key={y} y={y} stroke={c('ink-3')} strokeDasharray="4 4" />)}
                                    {p.histogram && <Bar dataKey={p.histogram} fill={c(SERIES_STYLE[p.key].color, 0.25)} isAnimationActive={false} />}
                                    {p.lines.slice(1).map((get, j) => <Line key={j} type="monotone" dataKey={get} stroke={c('ink-3')} strokeWidth={1.5} dot={false} isAnimationActive={false} />)}
                                    {/* Solid: the chips' dashes only tell lines apart on the shared price chart; here the pane's title names the line */}
                                    <Line type="monotone" dataKey={p.lines[0]} stroke={c(SERIES_STYLE[p.key].color)} strokeWidth={2} dot={false} isAnimationActive={false} />
                                </ComposedChart>
                            </ResponsiveContainer>
                        </div>
                    </section>
                );
            })}
        </div>
    );
};
