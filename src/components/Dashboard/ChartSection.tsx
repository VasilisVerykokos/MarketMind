import { useMemo } from 'react';
import {
    ComposedChart, Area, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    ReferenceLine, ReferenceDot, ReferenceArea,
} from 'recharts';
import { ZoomIn, ZoomOut, Maximize2, XCircle } from 'lucide-react';
import type { IndicatorData, ChartVisibility, SignalEvent } from '../../types';
import { useI18n } from '../../i18n';
import { useThemeColors } from '../../theme/useThemeColors';
import { SERIES_STYLE } from './seriesStyle';
import { niceScale, spansYears, latestSignals, monthTicks } from '../../utils/chartScale';
import { useChartZoom, barTicks, X_PAD } from '../../hooks/useChartZoom';
import { Histogram, Candles, Markers } from '../UI/chartShapes';

const AXIS_WIDTH = 64;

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
    /** Position in the full data: the numeric x value. */
    idx: number;
    normalizedPrice?: number;
    normalizedCompare?: number | null;
}

type Get = (d: ChartItem) => number | null;
type Bars = { x: number; v: number | null }[];
const val = (v: number | undefined) => (v !== undefined && Number.isFinite(v) ? v : null);
// Accessors live outside the component: a new function each render made recharts re-read every series every frame
const GET = {
    rsi: (d: ChartItem) => val(d.rsi),
    stochK: (d: ChartItem) => val(d.stochastic?.k),
    stochD: (d: ChartItem) => val(d.stochastic?.d),
    williamsR: (d: ChartItem) => val(d.williamsR),
    macd: (d: ChartItem) => val(d.macd?.macdLine),
    macdSignal: (d: ChartItem) => val(d.macd?.signalLine),
    ppo: (d: ChartItem) => val(d.ppo?.ppo),
    ppoSignal: (d: ChartItem) => val(d.ppo?.signal),
    roc: (d: ChartItem) => val(d.roc),
    pmo: (d: ChartItem) => val(d.pmo?.t1020),
    obv: (d: ChartItem) => val(d.obv),
    bbUpper: (d: ChartItem) => d.bollingerBands?.upper,
    bbLower: (d: ChartItem) => d.bollingerBands?.lower,
    envUpper: (d: ChartItem) => d.envelopes?.upper,
    envLower: (d: ChartItem) => d.envelopes?.lower,
    sma10: (d: ChartItem) => d.pmo?.sma10,
    sma20: (d: ChartItem) => d.pmo?.sma20,
};

/** One oscillator under the price chart, at its real scale. `lines[0]` is the indicator; later lines are its grey companions. */
interface Pane {
    key: keyof typeof SERIES_STYLE;
    title: string;
    lines: Get[];
    histogram?: Bars;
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
    // Wheel, pinch, swipe and drag zoom; the x axis is the bar index, so the view slides between bars
    const { zoom, lo, hi, from, to, gliding, step, zoomArea, drag, dragHandlers } = useChartZoom(data, AXIS_WIDTH);
    // Whole bars in view, for scales, the summary and counts
    const view = useMemo(() => data.slice(lo, hi + 1), [data, lo, hi]);

    // Of the signals in view, only the latest `markerLimit` are drawn (zooming in shows more of them)
    const { visibleSignals, inView } = useMemo(() => {
        if (comparisonSymbol || !visibility.signals) return { visibleSignals: [], inView: 0 };
        const all = signals.filter(s => s.index >= lo && s.index <= hi && visibility[s.indicator]);
        return { visibleSignals: latestSignals(all, markerLimit), inView: all.length };
    }, [signals, lo, hi, comparisonSymbol, visibility, markerLimit]);

    // The loaded bars run past the view to the next block edge, so the chart data stays the same object for
    // several frames of a glide. Dev React deep-compares changed props (big blocks keep that rare); a built app
    // pays instead for drawing off-screen bars (small blocks). Only off-screen bars differ, never the picture.
    const block = 2 ** Math.ceil(Math.log2(Math.max(4, (hi - lo) / (import.meta.env.DEV ? 4 : 16))));
    const dataFrom = Math.floor(from / block) * block;
    const dataTo = Math.min(data.length - 1, Math.ceil(to / block) * block);
    // Comparison lines start at 0% on the first bar in view
    const startPrice = comparisonSymbol ? view[0]?.price || 1 : 1;
    const firstComp = comparisonSymbol ? view.find(r => r.comparisonPrice !== undefined)?.comparisonPrice || 1 : 1;
    const chartData = useMemo<ChartItem[]>(() =>
        data.slice(dataFrom, dataTo + 1).map((d, k) => ({
            ...d,
            idx: dataFrom + k,
            normalizedPrice: comparisonSymbol ? ((d.price - startPrice) / startPrice) * 100 : undefined,
            normalizedCompare: comparisonSymbol && d.comparisonPrice !== undefined ? ((d.comparisonPrice - firstComp) / firstComp) * 100 : null,
        })), [data, dataFrom, dataTo, comparisonSymbol, startPrice, firstComp]);
    const inViewData = useMemo(() => chartData.filter(d => d.idx >= lo && d.idx <= hi), [chartData, lo, hi]);

    // Markers anchored to the bar, drawn as one path per direction (a shape per marker cost a component each per frame).
    // On the plotted close in line mode (the tip touches the line); at the wick's end in candles
    const { buys, sells } = useMemo(() => {
        const [min, max] = minMax(view.flatMap(r => [r.low, r.high]));
        const pad = (max - min || 1) * 0.04;
        const at = (type: string, mark: (d: IndicatorData) => number) => [...new Set(visibleSignals.filter(s => s.type === type).map(s => s.index))]
            .filter(i => data[i])
            .map(i => ({ x: i, y: mark(data[i]) }));
        return {
            buys: at('Buy', d => (chartMode === 'candlestick' ? d.low - pad * 0.3 : d.price)),
            sells: at('Sell', d => (chartMode === 'candlestick' ? d.high + pad * 0.3 : d.price)),
        };
    }, [data, view, visibleSignals, chartMode]);

    // Fitted to the bars in view (not rounded out to whole ticks), so it moves smoothly while the view glides
    const priceScale = useMemo(() => {
        const values = comparisonSymbol
            ? inViewData.flatMap(d => [d.normalizedPrice ?? 0, d.normalizedCompare ?? NaN])
            : [...inViewData.flatMap(d => [d.low, d.high, ...(visibility.bollinger && d.bollingerBands ? [d.bollingerBands.upper, d.bollingerBands.lower] : [])]), ...[...buys, ...sells].map(m => m.y)];
        const finite = values.filter(Number.isFinite);
        const [min, max] = finite.length ? [Math.min(...finite), Math.max(...finite)] : [0, 100];
        const pad = (max - min || Math.abs(max) || 1) * 0.035;
        const domain: [number, number] = [min - pad, max + pad];
        const nice = niceScale(domain[0], domain[1]);
        return { domain, ticks: nice.ticks.filter(v => v >= domain[0] && v <= domain[1]), digits: nice.digits };
    }, [inViewData, buys, sells, visibility.bollinger, comparisonSymbol]);
    const longAxis = spansYears(view);
    const xTicks = useMemo(() => barTicks(data, lo, hi, longAxis ? monthTicks(view) : null), [data, lo, hi, longAxis, view]);
    // Drawn by hand; built once per data change, not per frame
    const candles = useMemo(() => chartData.map(d => ({ x: d.idx, open: d.open, close: d.price, high: d.high, low: d.low })), [chartData]);
    const macdBars = useMemo<Bars>(() => chartData.map(d => ({ x: d.idx, v: val(d.macd?.histogram) })), [chartData]);
    const ppoBars = useMemo<Bars>(() => chartData.map(d => ({ x: d.idx, v: val(d.ppo?.histogram) })), [chartData]);

    const zoomPercent = data.length ? Math.round((view.length / data.length) * 100) : 100;
    const hoveredRow = hoveredSignalIndex;
    const selectedRow = selectedSignal ? chartData.find(d => d.idx === selectedSignal.index) : undefined;
    const axisTick = { fontSize: 12, fill: c('ink-3') };
    const style = (key: keyof typeof SERIES_STYLE) => ({ stroke: c(SERIES_STYLE[key].color), strokeDasharray: SERIES_STYLE[key].dash });

    // Each oscillator that is on gets its own pane at its real scale, in the legend's order
    const panes = ([
        visibility.rsi && { key: 'rsi', title: 'RSI 14', lines: [GET.rsi], fixed: [0, 100], levels: [30, 70] },
        visibility.stochastic && { key: 'stochastic', title: `${t.advanced.chips.stochastic} %K · %D`, lines: [GET.stochK, GET.stochD], fixed: [0, 100], levels: [20, 80] },
        visibility.williamsR && { key: 'williamsR', title: 'Williams %R 14', lines: [GET.williamsR], fixed: [-100, 0], levels: [-80, -20] },
        visibility.macd && { key: 'macd', title: 'MACD 12/26/9', lines: [GET.macd, GET.macdSignal], histogram: macdBars, levels: [0] },
        visibility.ppo && { key: 'ppo', title: 'PPO', lines: [GET.ppo, GET.ppoSignal], histogram: ppoBars, levels: [0] },
        visibility.roc && { key: 'roc', title: 'ROC 12', lines: [GET.roc], levels: [0] },
        // Method A's SMA10 and SMA20 are drawn on the price; Method B's signal line crosses zero here
        visibility.pmo && pmoMethod === 'B' && { key: 'pmo', title: 'PMO · T10-20', lines: [GET.pmo], levels: [0] },
        visibility.obv && { key: 'obv', title: 'OBV', lines: [GET.obv], levels: [], compact: true },
    ] as (Pane | false)[]).filter((p): p is Pane => !!p && !comparisonSymbol);

    const paneScale = (p: Pane) => {
        if (p.fixed) return { domain: p.fixed, ticks: p.levels, digits: 0 };
        const values = [
            ...inViewData.flatMap(d => p.lines.map(get => get(d))),
            ...(p.histogram ?? []).filter(b => b.x >= lo && b.x <= hi).map(b => b.v),
        ].filter((v): v is number => v !== null);
        return values.length ? niceScale(Math.min(...values, ...p.levels), Math.max(...values, ...p.levels), 3) : niceScale(-1, 1, 3);
    };

    const xAxis = (show: boolean) => (
        // Every tick as given (xTicks keeps them apart): the overlap check measured each label every frame
        <XAxis dataKey="idx" type="number" domain={[zoom.start, zoom.end]} allowDataOverflow ticks={xTicks} interval={0} tickFormatter={i => (data[Math.round(i)] ? fmt.axisDate(data[Math.round(i)].date, longAxis) : '')} tick={axisTick} axisLine={false} tickLine={false} hide={!show} height={show ? 30 : 0} padding={{ left: X_PAD, right: X_PAD }} />
    );

    // The picture is not readable by assistive tech, so the facts of the visible span are given as text
    const first = view[0], last = view[view.length - 1];
    const inSpan = signals.filter(s => s.index >= lo && s.index <= hi && visibility[s.indicator]);
    const summary = first && last && t.advanced.chartSummary(
        fmt.date(first.date), fmt.date(last.date),
        fmt.price(first.price, currency), fmt.price(last.price, currency),
        fmt.change(((last.price - first.price) / first.price) * 100),
        fmt.price(Math.min(...view.map(r => r.low)), currency), fmt.price(Math.max(...view.map(r => r.high)), currency),
        inSpan.filter(s => s.type === 'Buy').length, inSpan.filter(s => s.type === 'Sell').length,
    );

    return (
        <div ref={zoomArea} className="relative w-full" data-export="main-chart">
        <p id="advanced-chart-summary" className="sr-only">{summary}</p>
        {/* Always rendered, so screen readers hear the caption change as zoom, range or chips hide markers.
            Phones: its own line above the chart (floating, it covered the top price tick); from 640px it floats top right */}
        <p role="status" className="px-2 pb-1 text-right text-xs font-semibold text-ink-3 empty:p-0 sm:absolute sm:right-3 sm:top-3 sm:z-20 sm:max-w-[calc(100%-13rem)] sm:p-0">
            {visibleSignals.length < inView ? t.markers.capped(visibleSignals.length, inView) : ''}
        </p>
        <div className="relative h-[436px] w-full select-none sm:h-[516px]">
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
                    { label: t.advanced.zoomIn, factor: 0.6, Icon: ZoomIn },
                    { label: t.advanced.zoomOut, factor: 1 / 0.6, Icon: ZoomOut },
                    { label: t.advanced.zoomReset, factor: Infinity, Icon: Maximize2 },
                ].map(({ label, factor, Icon }) => (
                    <button key={label} type="button" onClick={() => step(factor, 0.5, 0)} aria-label={label} title={label} className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-2 text-ink-2 transition-colors hover:text-ink">
                        <Icon size={16} aria-hidden="true" />
                    </button>
                ))}
                <span className="ml-1.5 text-xs font-semibold text-ink-3">{zoomPercent}%<span className="sr-only"> {t.advanced.zoomShare}</span></span>
                <span className="ml-2 hidden text-xs text-ink-3 lg:inline">{t.overview.dragToZoom}</span>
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
                {/* Synced by x value (bar index), not list position: the marker series made positions disagree between panes */}
                <ComposedChart data={chartData} syncId="mm-advanced" syncMethod="value" margin={{ top: 56, right: 4, left: 0, bottom: 0 }} aria-label={t.advanced.chartLabel} aria-describedby="advanced-chart-summary" {...dragHandlers}>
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
                        interval={0}
                        axisLine={false}
                        tickLine={false}
                        width={AXIS_WIDTH}
                        tickFormatter={v => (comparisonSymbol ? `${fmt.number(v, priceScale.digits)}%` : fmt.number(v, priceScale.digits))}
                    />
                    {/* Hidden while the view glides: it re-measures itself every render, which forced a layout each frame */}
                    {!gliding && <Tooltip
                        cursor={{ stroke: c('ink-3'), strokeDasharray: '3 3' }}
                        content={({ active, payload }) => {
                            if (!active || !payload?.length) return null;
                            const d = payload.find(e => e.payload && 'date' in e.payload)?.payload as ChartItem | undefined;
                            if (!d) return null;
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
                                    {/* Same rule as the markers: hidden in comparison mode or when signals are off */}
                                    {!comparisonSymbol && visibility.signals && buys.some(m => m.x === d.idx) && <div className="mt-1 font-semibold text-up">▲ {t.overview.signalUp}</div>}
                                    {!comparisonSymbol && visibility.signals && sells.some(m => m.x === d.idx) && <div className="mt-1 font-semibold text-down">▼ {t.overview.signalDown}</div>}
                                </div>
                            );
                        }}
                    />}

                    {!comparisonSymbol && (
                        <>
                            {visibility.bollinger && (
                                <>
                                    <Line yAxisId="price" type="monotone" dataKey={GET.bbUpper} {...style('bollinger')} strokeWidth={1.5} dot={false} isAnimationActive={false} />
                                    <Line yAxisId="price" type="monotone" dataKey={GET.bbLower} {...style('bollinger')} strokeWidth={1.5} dot={false} isAnimationActive={false} />
                                </>
                            )}
                            {visibility.envelopes && (
                                <>
                                    <Line yAxisId="price" type="monotone" dataKey={GET.envUpper} {...style('envelopes')} strokeWidth={1.5} dot={false} isAnimationActive={false} />
                                    <Line yAxisId="price" type="monotone" dataKey={GET.envLower} {...style('envelopes')} strokeWidth={1.5} dot={false} isAnimationActive={false} />
                                </>
                            )}
                            {visibility.sma && <Line yAxisId="price" type="monotone" dataKey="sma" {...style('sma')} strokeWidth={2} dot={false} isAnimationActive={false} />}
                            {visibility.wma && <Line yAxisId="price" type="monotone" dataKey="wma" {...style('wma')} strokeWidth={2} dot={false} isAnimationActive={false} />}
                            {visibility.ema && <Line yAxisId="price" type="monotone" dataKey="ema" {...style('ema')} strokeWidth={2} dot={false} isAnimationActive={false} />}
                            {visibility.pmo && pmoMethod === 'A' && (
                                <>
                                    <Line yAxisId="price" type="monotone" dataKey={GET.sma10} name="SMA10" stroke={c('volume')} strokeWidth={2} dot={false} isAnimationActive={false} />
                                    <Line yAxisId="price" type="monotone" dataKey={GET.sma20} name="SMA20" stroke={c('volume')} strokeDasharray="6 4" strokeWidth={2} dot={false} isAnimationActive={false} />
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
                            <Candles points={candles} x0={zoom.start} x1={zoom.end} y0={priceScale.domain[0]} y1={priceScale.domain[1]} up={c('up')} down={c('down')} surface={c('surface')} />
                            {/* Invisible: gives the tooltip and hover line a series to follow, since the candles are drawn by hand */}
                            <Line yAxisId="price" dataKey="price" stroke="transparent" dot={false} activeDot={false} isAnimationActive={false} />
                        </>
                    ) : (
                        <Area yAxisId="price" type="monotone" dataKey="price" stroke={c('ink')} strokeWidth={2} fill="url(#adv-price)" isAnimationActive={false} />
                    )}

                    {!comparisonSymbol && visibility.signals && (
                        <>
                            <Markers points={buys} x0={zoom.start} x1={zoom.end} y0={priceScale.domain[0]} y1={priceScale.domain[1]} up fill={c('up')} stroke={c('surface')} big={hoveredRow} />
                            <Markers points={sells} x0={zoom.start} x1={zoom.end} y0={priceScale.domain[0]} y1={priceScale.domain[1]} up={false} fill={c('down')} stroke={c('surface')} big={hoveredRow} />
                        </>
                    )}

                    {selectedRow && !comparisonSymbol && (
                        <>
                            <ReferenceLine yAxisId="price" x={selectedRow.idx} stroke={c('accent')} strokeWidth={2} strokeDasharray="5 5" />
                            <ReferenceDot yAxisId="price" x={selectedRow.idx} y={selectedRow.price} r={6} fill={c('accent')} stroke={c('surface')} strokeWidth={2.5} />
                        </>
                    )}
                    {drag && <ReferenceArea yAxisId="price" x1={drag.from} x2={drag.to} fill={c('ink')} fillOpacity={0.08} stroke={c('ink-3')} strokeOpacity={0.4} />}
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
                                <ComposedChart data={chartData} syncId="mm-advanced" syncMethod="value" margin={{ top: 6, right: 4, left: 0, bottom: 0 }}>
                                    <CartesianGrid vertical={false} stroke={c('line')} />
                                    {xAxis(last)}
                                    <YAxis orientation="right" domain={scale.domain} ticks={scale.ticks} tick={axisTick} interval={0} axisLine={false} tickLine={false} width={AXIS_WIDTH} tickFormatter={v => (p.compact ? fmt.compact(v) : fmt.number(v, scale.digits))} />
                                    {/* The price chart's tooltip lists every value; here only the hover line follows along */}
                                    {!gliding && <Tooltip content={() => null} cursor={{ stroke: c('ink-3'), strokeDasharray: '3 3' }} />}
                                    {p.levels.map(y => <ReferenceLine key={y} y={y} stroke={c('ink-3')} strokeDasharray="4 4" />)}
                                    {p.histogram && <Histogram points={p.histogram} x0={zoom.start} x1={zoom.end} y0={scale.domain[0]} y1={scale.domain[1]} fill={c(SERIES_STYLE[p.key].color, 0.25)} />}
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
