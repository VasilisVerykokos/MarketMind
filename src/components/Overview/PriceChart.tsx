import { useId, useMemo } from 'react';
import {
    ComposedChart, Area, Line, XAxis, YAxis, CartesianGrid, Tooltip,
    ResponsiveContainer, ReferenceLine, ReferenceArea,
} from 'recharts';
import { useNarrow } from '../../hooks/useNarrow';
import { useChartZoom, barTicks, X_PAD } from '../../hooks/useChartZoom';
import { Histogram, Markers, Pins } from '../UI/chartShapes';
import { ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';
import type { IndicatorData, SignalEvent } from '../../types';
import type { CoreKey } from '../../utils/read';
import type { Pin } from '../../utils/pins';
import { useI18n } from '../../i18n';
import { useThemeColors } from '../../theme/useThemeColors';
import { niceScale, spansYears, monthTicks, latestSignals } from '../../utils/chartScale';

interface PriceChartProps {
    rows: IndicatorData[];
    /** Signals of the selected indicator, with `index` relative to `rows`. */
    signals: SignalEvent[];
    selected: CoreKey;
    currency: string | null;
    /** Numbered in this order; their `index` is a position in `rows`. */
    pins: Pin[];
    /** Shown at the left of the zoom buttons. */
    children?: React.ReactNode;
}

interface ChartRow {
    /** Position in the full rows: the numeric x value. */
    idx: number;
    date: string;
    price: number;
    high: number;
    low: number;
    sma: number | null;
    bbUpper: number | null;
    bbMiddle: number | null;
    bbLower: number | null;
    rsi: number | null;
    stochK: number | null;
    stochD: number | null;
    macd: number | null;
    macdSignal: number | null;
    macdHist: number | null;
    obv: number | null;
    upMark: number | null;
    downMark: number | null;
}

const val = (v: number | undefined) => (v !== undefined && Number.isFinite(v) ? v : null);
const SUB_PANE: Partial<Record<CoreKey, true>> = { macd: true, rsi: true, stochastic: true, obv: true };
const AXIS_WIDTH = 60;

// Below 640px a long range packs markers into a solid band, so phones draw only the latest ones
const PHONE_MARKERS = 20;

// One indicator's markers are one path per direction, so wider screens draw them all (the limit box lives on Advanced)
export const PriceChart: React.FC<PriceChartProps> = ({ rows: allRows, signals: rangeSignals, selected, currency, pins, children }) => {
    const { t, fmt } = useI18n();
    const c = useThemeColors();
    const summaryId = useId();

    // Wheel, pinch, swipe and drag zoom; the x axis is the bar index, so the view slides between bars
    const { zoom, lo, hi, from, to, gliding, step, zoomArea, drag, dragHandlers } = useChartZoom(allRows, AXIS_WIDTH);

    const rows = useMemo(() => allRows.slice(lo, hi + 1), [allRows, lo, hi]);
    // Signals keep their index into allRows, which is also each chart row's x position
    const allSignals = useMemo(() => rangeSignals.filter(s => s.index >= lo && s.index <= hi), [rangeSignals, lo, hi]);
    const narrow = useNarrow();
    const linePrices = useMemo(() => rows.map(r => r.price), [rows]);
    const signals = useMemo(() => (narrow ? latestSignals(allSignals, PHONE_MARKERS) : allSignals), [narrow, allSignals]);
    const { data, yMin, yMax, ups, downs } = useMemo(() => {
        const lows = rows.map(r => r.low).filter(Number.isFinite);
        const highs = rows.map(r => r.high).filter(Number.isFinite);
        let min = Math.min(...lows), max = Math.max(...highs);
        if (selected === 'bollinger') {
            for (const r of rows) {
                const u = val(r.bollingerBands?.upper), l = val(r.bollingerBands?.lower);
                if (u !== null) max = Math.max(max, u);
                if (l !== null) min = Math.min(min, l);
            }
        }
        const pad = (max - min || max || 1) * 0.2; // room for the pins above and below the line
        const byIndex = new Map<number, SignalEvent['type'][]>();
        for (const s of signals) byIndex.set(s.index, [...(byIndex.get(s.index) ?? []), s.type]);

        const data: ChartRow[] = allRows.slice(from, to + 1).map((r, k) => {
            const i = from + k;
            const types = byIndex.get(i) ?? [];
            return {
                idx: i,
                date: r.date,
                price: r.price,
                high: r.high,
                low: r.low,
                sma: val(r.sma),
                bbUpper: val(r.bollingerBands?.upper),
                bbMiddle: val(r.bollingerBands?.middle),
                bbLower: val(r.bollingerBands?.lower),
                rsi: val(r.rsi),
                stochK: val(r.stochastic?.k),
                stochD: val(r.stochastic?.d),
                macd: val(r.macd?.macdLine),
                macdSignal: val(r.macd?.signalLine),
                macdHist: val(r.macd?.histogram),
                obv: val(r.obv),
                // Anchored on the plotted close, so the marker's tip touches the line at the signal's bar
                upMark: types.includes('Buy') ? r.price : null,
                downMark: types.includes('Sell') ? r.price : null,
            };
        });
        // A signal is confirmed on bar i's close, but the lines cross between bars i-1 and i:
        // price-vs-SMA markers sit on that crossing; every other signal stays on its bar's close.
        // shortcut: straight-line crossing, the drawn curve is smoothed so it can be a pixel or two off at extreme zoom.
        const mark = (s: SignalEvent) => {
            const r = allRows[s.index], p = allRows[s.index - 1];
            if (s.indicator === 'sma' && p && Number.isFinite(p.sma) && Number.isFinite(r.sma)) {
                const d0 = p.price - p.sma!, d1 = r.price - r.sma!;
                const k = d0 / (d0 - d1);
                if (Number.isFinite(k)) return { idx: s.index - 1 + k, y: p.sma! + k * (r.sma! - p.sma!) };
            }
            return { idx: s.index, y: r.price };
        };
        const marks = (type: SignalEvent['type']) => signals.filter(s => s.type === type).map(s => mark(s));
        return {
            data, yMin: min - pad, yMax: max + pad,
            ups: marks('Buy').map(m => ({ x: m.idx, y: m.y })),
            downs: marks('Sell').map(m => ({ x: m.idx, y: m.y })),
        };
    }, [rows, signals, selected, allRows, from, to]);
    // The scale fits the bars in view; it moves smoothly because the view glides
    const nice = niceScale(yMin, yMax);
    const scale = { digits: nice.digits, ticks: nice.ticks.filter(v => v >= yMin && v <= yMax) };
    const domain: [number, number] = [yMin, yMax];
    // Explicit, so the hand-drawn histogram and the axis share one scale
    const macdScale = useMemo(() => {
        const v = rows.flatMap(r => [val(r.macd?.macdLine), val(r.macd?.signalLine), val(r.macd?.histogram)]).filter((x): x is number => x !== null);
        return v.length ? niceScale(Math.min(0, ...v), Math.max(0, ...v), 3) : niceScale(-1, 1, 3);
    }, [rows]);
    const longAxis = spansYears(rows);
    const maxTicks = narrow ? 4 : 6;
    const xTicks = useMemo(() => barTicks(allRows, lo, hi, longAxis ? monthTicks(rows, maxTicks) : null, maxTicks), [allRows, longAxis, rows, lo, hi, maxTicks]);

    const familyColor = selected === 'sma' || selected === 'macd' ? c('trend') : selected === 'bollinger' ? c('volatility') : selected === 'obv' ? c('volume') : c('momentum');
    const hasSubPane = !!SUB_PANE[selected];
    const priceDigits = scale.digits;
    const axisTick = { fontSize: 13, fill: c('ink-3') };

    // The picture is not readable by assistive tech, so the same facts are given as text
    const first = rows[0], last = rows[rows.length - 1];
    const summary = t.overview.chartSummary(
        t.indicators[selected].name,
        fmt.date(first.date), fmt.date(last.date),
        fmt.price(first.price, currency), fmt.price(last.price, currency),
        fmt.change(((last.price - first.price) / first.price) * 100),
        fmt.price(Math.min(...rows.map(r => r.low)), currency), fmt.price(Math.max(...rows.map(r => r.high)), currency),
        allSignals.filter(s => s.type === 'Buy').length, allSignals.filter(s => s.type === 'Sell').length,
    );

    const tooltip = (
        <Tooltip
            cursor={{ stroke: c('ink-3'), strokeDasharray: '3 3' }}
            content={({ active, payload }) => {
                if (!active || !payload?.length) return null;
                const row = payload[0].payload as ChartRow;
                const extra: [string, string][] = [];
                if (selected === 'sma' && row.sma !== null) extra.push(['SMA 20', fmt.price(row.sma, currency)]);
                if (selected === 'bollinger' && row.bbUpper !== null && row.bbLower !== null) extra.push(['Bollinger', `${fmt.number(row.bbLower)} – ${fmt.number(row.bbUpper)}`]);
                if (selected === 'rsi' && row.rsi !== null) extra.push(['RSI', fmt.number(row.rsi, 1)]);
                if (selected === 'stochastic' && row.stochK !== null) extra.push(['%K', fmt.number(row.stochK, 1)]);
                if (selected === 'macd' && row.macd !== null) extra.push(['MACD', fmt.number(row.macd, 3)]);
                if (selected === 'obv' && row.obv !== null) extra.push(['OBV', fmt.compact(row.obv)]);
                return (
                    <div className="rounded-lg bg-surface px-3 py-2 text-sm shadow-pop">
                        <div className="text-xs font-semibold text-ink-3">{fmt.date(row.date, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</div>
                        <div className="mt-1 flex justify-between gap-6"><span className="text-ink-2">{t.overview.price}</span><span className="font-bold text-ink">{fmt.price(row.price, currency)}</span></div>
                        {extra.map(([k, v]) => (
                            <div key={k} className="flex justify-between gap-6"><span className="text-ink-2">{k}</span><span className="font-semibold text-ink">{v}</span></div>
                        ))}
                        {row.upMark !== null && <div className="mt-1 font-semibold text-up">▲ {t.overview.signalUp}</div>}
                        {row.downMark !== null && <div className="mt-1 font-semibold text-down">▼ {t.overview.signalDown}</div>}
                    </div>
                );
            }}
        />
    );

    const xAxis = (show: boolean) => (
        <XAxis
            dataKey="idx"
            type="number"
            domain={[zoom.start, zoom.end]}
            allowDataOverflow
            ticks={xTicks}
            // Show every tick as given: xTicks already keeps them apart, and the overlap check measured every label each frame
            interval={0}
            tickFormatter={i => (allRows[Math.round(i)] ? fmt.axisDate(allRows[Math.round(i)].date, longAxis) : '')}
            tick={axisTick}
            axisLine={false}
            tickLine={false}
            minTickGap={longAxis ? 16 : 56}
            hide={!show}
            height={show ? 28 : 0}
            // Half a marker's width each side, so a signal on the first or last bar isn't cut in half
            padding={{ left: X_PAD, right: X_PAD }}
        />
    );

    return (
        // Definite pane heights: percentage heights inside flex children let the charts collapse
        <div className="w-full" data-export="main-chart">
            <p id={summaryId} className="sr-only">{summary}</p>
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                {children}
                <div className="flex grow items-center justify-between gap-2 sm:grow-0">
                <div className="flex items-center gap-1" role="group" aria-label={t.advanced.zoom}>
                    {[
                        { label: t.advanced.zoomIn, factor: 0.6, Icon: ZoomIn },
                        { label: t.advanced.zoomOut, factor: 1 / 0.6, Icon: ZoomOut },
                        { label: t.advanced.zoomReset, factor: Infinity, Icon: Maximize2 },
                    ].map(({ label, factor, Icon }) => (
                        <button key={label} type="button" onClick={() => step(factor, 0.5, 0)} aria-label={label} title={label} className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-2 text-ink-2 transition-colors hover:text-ink">
                            <Icon size={16} aria-hidden="true" />
                        </button>
                    ))}
                    <span className="ml-1.5 text-xs font-semibold text-ink-3">
                        {Math.round((rows.length / allRows.length) * 100)}%<span className="sr-only"> {t.advanced.zoomShare}</span>
                    </span>
                    <span className="ml-2 hidden text-xs text-ink-3 sm:inline">{t.overview.dragToZoom}</span>
                </div>
                {/* Always rendered, so screen readers hear it when a rotation, range change or zoom hides markers */}
                <p role="status" className="text-right text-xs font-semibold leading-5 text-ink-3">
                    {signals.length < allSignals.length ? t.markers.capped(signals.length, allSignals.length) : ''}
                </p>
                </div>
            </div>
            <div ref={zoomArea}>
            <div className={`w-full select-none ${hasSubPane ? 'h-[220px] sm:h-[250px] xl:h-[220px]' : 'h-[260px] sm:h-[300px] xl:h-[260px]'}`}>
                <ResponsiveContainer width="100%" height="100%">
                    {/* No keyboard layer: its tooltip stayed on screen after focus left, and the summary above already gives the facts */}
                    <ComposedChart
                        // Synced by x value (bar index), not list position: the marker series made positions disagree between panes
                        data={data} syncId="mm-overview" syncMethod="value" accessibilityLayer={false} margin={{ top: 8, right: 0, bottom: 0, left: 0 }} aria-label={t.overview.chartLabel(t.indicators[selected].name)} aria-describedby={summaryId}
                        {...dragHandlers}
                    >
                        <CartesianGrid vertical={false} stroke={c('line')} />
                        {xAxis(!hasSubPane)}
                        <YAxis
                            orientation="right"
                            domain={domain}
                            ticks={scale.ticks}
                            tickFormatter={v => fmt.number(v, priceDigits)}
                            tick={axisTick}
                            interval={0}
                            axisLine={false}
                            tickLine={false}
                            width={AXIS_WIDTH}
                        />
                        {!gliding && tooltip}
                        <Area type="monotone" dataKey="price" stroke={c('ink')} strokeWidth={2} fill={c('ink')} fillOpacity={0.06} isAnimationActive={false} activeDot={{ r: 4, fill: c('ink'), stroke: c('surface'), strokeWidth: 2 }} />
                        {selected === 'sma' && (
                            <Line type="monotone" dataKey="sma" stroke={familyColor} strokeWidth={2} dot={false} isAnimationActive={false} connectNulls={false} />
                        )}
                        {selected === 'bollinger' && (
                            <>
                                <Line type="monotone" dataKey="bbUpper" stroke={familyColor} strokeWidth={1.5} dot={false} isAnimationActive={false} />
                                <Line type="monotone" dataKey="bbMiddle" stroke={familyColor} strokeWidth={1} strokeDasharray="4 4" dot={false} isAnimationActive={false} />
                                <Line type="monotone" dataKey="bbLower" stroke={familyColor} strokeWidth={1.5} dot={false} isAnimationActive={false} />
                            </>
                        )}
                        {/* Drawn by hand: a Scatter layer with its own data made the tooltip snap to the markers and drop the price */}
                        <Markers points={ups} x0={zoom.start} x1={zoom.end} y0={yMin} y1={yMax} up fill={c('up')} stroke={c('surface')} big={null} />
                        <Markers points={downs} x0={zoom.start} x1={zoom.end} y0={yMin} y1={yMax} up={false} fill={c('down')} stroke={c('surface')} big={null} />
                        <Pins
                            line={linePrices}
                            points={pins.map((p, i) => ({
                                n: i + 1, x: p.index, y: allRows[p.index].price,
                                // Opposite the signal's triangle: down signals sit above the line
                                below: p.kind === 'fall' || (p.kind === 'signal' && p.signal.type === 'Sell'),
                            }))}
                            x0={zoom.start} x1={zoom.end} y0={yMin} y1={yMax} fill={c('flag')} ink={c('on-flag')} stroke={c('surface')}
                        />
                        {drag && <ReferenceArea x1={drag.from} x2={drag.to} fill={c('ink')} fillOpacity={0.08} stroke={c('ink-3')} strokeOpacity={0.4} />}
                    </ComposedChart>
                </ResponsiveContainer>
            </div>

            {hasSubPane && (
                <div className="mt-2 h-[120px] w-full border-t border-line pt-2 sm:h-[130px] xl:h-[120px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart data={data} syncId="mm-overview" syncMethod="value" accessibilityLayer={false} margin={{ top: 4, right: 0, bottom: 0, left: 0 }}>
                            <CartesianGrid vertical={false} stroke={c('line')} />
                            {xAxis(true)}
                            {(selected === 'rsi' || selected === 'stochastic') && (
                                <YAxis orientation="right" domain={[0, 100]} ticks={selected === 'rsi' ? [30, 70] : [20, 80]} tick={axisTick} interval={0} axisLine={false} tickLine={false} width={AXIS_WIDTH} />
                            )}
                            {selected === 'macd' && (
                                <YAxis orientation="right" domain={macdScale.domain} ticks={macdScale.ticks} tickFormatter={v => fmt.number(v, 2)} tick={axisTick} interval={0} axisLine={false} tickLine={false} width={AXIS_WIDTH} />
                            )}
                            {selected === 'obv' && (
                                <YAxis orientation="right" domain={['auto', 'auto']} tickFormatter={v => fmt.compact(v)} tick={axisTick} interval={0} axisLine={false} tickLine={false} width={AXIS_WIDTH} tickCount={3} />
                            )}
                            {!gliding && tooltip}
                            {selected === 'rsi' && (
                                <>
                                    <ReferenceLine y={70} stroke={c('ink-3')} strokeDasharray="4 4" />
                                    <ReferenceLine y={30} stroke={c('ink-3')} strokeDasharray="4 4" />
                                    <Line type="monotone" dataKey="rsi" stroke={familyColor} strokeWidth={2} dot={false} isAnimationActive={false} />
                                </>
                            )}
                            {selected === 'stochastic' && (
                                <>
                                    <ReferenceLine y={80} stroke={c('ink-3')} strokeDasharray="4 4" />
                                    <ReferenceLine y={20} stroke={c('ink-3')} strokeDasharray="4 4" />
                                    <Line type="monotone" dataKey="stochD" stroke={c('ink-3')} strokeWidth={1.5} dot={false} isAnimationActive={false} />
                                    <Line type="monotone" dataKey="stochK" stroke={familyColor} strokeWidth={2} dot={false} isAnimationActive={false} />
                                </>
                            )}
                            {selected === 'macd' && (
                                <>
                                    <ReferenceLine y={0} stroke={c('ink-3')} />
                                    <Histogram points={data.map(d => ({ x: d.idx, v: d.macdHist }))} x0={zoom.start} x1={zoom.end} y0={macdScale.domain[0]} y1={macdScale.domain[1]} fill={c('trend', 0.25)} />
                                    <Line type="monotone" dataKey="macdSignal" stroke={c('ink-3')} strokeWidth={1.5} dot={false} isAnimationActive={false} />
                                    <Line type="monotone" dataKey="macd" stroke={familyColor} strokeWidth={2} dot={false} isAnimationActive={false} />
                                </>
                            )}
                            {selected === 'obv' && (
                                <Line type="monotone" dataKey="obv" stroke={familyColor} strokeWidth={2} dot={false} isAnimationActive={false} />
                            )}
                        </ComposedChart>
                    </ResponsiveContainer>
                </div>
            )}
            </div>
        </div>
    );
};
