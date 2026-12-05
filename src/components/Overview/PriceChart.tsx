import { useId, useMemo, useSyncExternalStore } from 'react';
import {
    ComposedChart, Area, Line, Bar, Scatter, XAxis, YAxis, CartesianGrid, Tooltip,
    ResponsiveContainer, ReferenceLine,
} from 'recharts';
import type { IndicatorData, SignalEvent } from '../../types';
import type { CoreKey } from '../../utils/read';
import { useI18n } from '../../i18n';
import { useThemeColors } from '../../theme/useThemeColors';
import { niceScale, spansYears, monthTicks, latestSignals } from '../../utils/chartScale';

interface PriceChartProps {
    rows: IndicatorData[];
    /** Signals of the selected indicator, with `index` relative to `rows`. */
    signals: SignalEvent[];
    selected: CoreKey;
    currency: string | null;
}

interface ChartRow {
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

// Triangle markers drawn as one Scatter layer (one ReferenceLine per signal crashed long histories)
const Marker = ({ cx, cy, fill, stroke, up }: { cx?: number; cy?: number; fill: string; stroke: string; up: boolean }) => {
    if (cx === undefined || cy === undefined || !Number.isFinite(cx) || !Number.isFinite(cy)) return null;
    const s = 6;
    const d = up
        ? `M ${cx} ${cy - s} L ${cx + s} ${cy + s * 0.75} L ${cx - s} ${cy + s * 0.75} Z`
        : `M ${cx} ${cy + s} L ${cx + s} ${cy - s * 0.75} L ${cx - s} ${cy - s * 0.75} Z`;
    return <path d={d} fill={fill} stroke={stroke} strokeWidth={1.5} strokeLinejoin="round" />;
};

// Below 640px a long range packs markers into a solid band, so phones draw only the latest ones
const NARROW = '(max-width: 639px)';
const PHONE_MARKERS = 20;
const subscribeNarrow = (cb: () => void) => {
    const q = window.matchMedia(NARROW);
    q.addEventListener('change', cb);
    return () => q.removeEventListener('change', cb);
};

// One indicator's markers in one Scatter layer stay readable and fast, so wider screens draw them all (the limit box lives on Advanced)
export const PriceChart: React.FC<PriceChartProps> = ({ rows, signals: allSignals, selected, currency }) => {
    const { t, fmt } = useI18n();
    const c = useThemeColors();
    const summaryId = useId();
    const narrow = useSyncExternalStore(subscribeNarrow, () => window.matchMedia(NARROW).matches);
    const signals = useMemo(() => (narrow ? latestSignals(allSignals, PHONE_MARKERS) : allSignals), [narrow, allSignals]);

    const { data, scale } = useMemo(() => {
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
        const pad = (max - min || max || 1) * 0.035;
        const byIndex = new Map<number, SignalEvent['type'][]>();
        for (const s of signals) byIndex.set(s.index, [...(byIndex.get(s.index) ?? []), s.type]);

        const data: ChartRow[] = rows.map((r, i) => {
            const types = byIndex.get(i) ?? [];
            return {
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
                // Anchored to the bar: up signals under the low, down signals over the high
                upMark: types.includes('Buy') ? r.low - pad * 0.6 : null,
                downMark: types.includes('Sell') ? r.high + pad * 0.6 : null,
            };
        });
        return { data, scale: niceScale(min - pad, max + pad) };
    }, [rows, signals, selected]);
    const domain = scale.domain;
    const longAxis = spansYears(rows);

    const familyColor = selected === 'sma' || selected === 'macd' ? c('trend') : selected === 'bollinger' ? c('volatility') : selected === 'obv' ? c('volume') : c('momentum');
    const hasSubPane = !!SUB_PANE[selected];
    const priceDigits = scale.digits;
    const axisTick = { fontSize: 12, fill: c('ink-3') };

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
                    <div className="rounded-xl bg-surface px-3 py-2 text-sm shadow-pop">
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
            dataKey="date"
            ticks={longAxis ? monthTicks(rows) : undefined}
            interval={longAxis ? 'equidistantPreserveStart' : 'preserveEnd'}
            tickFormatter={d => fmt.axisDate(d, longAxis)}
            tick={axisTick}
            axisLine={false}
            tickLine={false}
            minTickGap={longAxis ? 16 : 56}
            hide={!show}
            height={show ? 28 : 0}
            // Half a marker's width each side, so a signal on the first or last bar isn't cut in half
            padding={{ left: 8, right: 8 }}
        />
    );

    return (
        // Definite pane heights: percentage heights inside flex children let the charts collapse
        <div className="w-full" data-export="main-chart">
            <p id={summaryId} className="sr-only">{summary}</p>
            {/* Always rendered, so screen readers hear it when a rotation or range change hides markers */}
            <p role="status" className="text-right text-xs font-semibold leading-5 text-ink-3">
                {signals.length < allSignals.length ? t.markers.capped(signals.length, allSignals.length) : ''}
            </p>
            <div className={`w-full ${hasSubPane ? 'h-[220px] sm:h-[290px]' : 'h-[280px] sm:h-[400px]'}`}>
                <ResponsiveContainer width="100%" height="100%">
                    {/* No keyboard layer: its tooltip stayed on screen after focus left, and the summary above already gives the facts */}
                    <ComposedChart data={data} syncId="mm-overview" accessibilityLayer={false} margin={{ top: 8, right: 0, bottom: 0, left: 0 }} aria-label={t.overview.chartLabel(t.indicators[selected].name)} aria-describedby={summaryId}>
                        <defs>
                            <linearGradient id="mm-price-fill" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor={c('ink')} stopOpacity={0.12} />
                                <stop offset="100%" stopColor={c('ink')} stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid vertical={false} stroke={c('line')} />
                        {xAxis(!hasSubPane)}
                        <YAxis
                            orientation="right"
                            domain={domain}
                            ticks={scale.ticks}
                            tickFormatter={v => fmt.number(v, priceDigits)}
                            tick={axisTick}
                            axisLine={false}
                            tickLine={false}
                            width={AXIS_WIDTH}
                        />
                        {tooltip}
                        <Area type="monotone" dataKey="price" stroke={c('ink')} strokeWidth={2} fill="url(#mm-price-fill)" isAnimationActive={false} activeDot={{ r: 4, fill: c('ink'), stroke: c('surface'), strokeWidth: 2 }} />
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
                        <Scatter dataKey="upMark" isAnimationActive={false} shape={(p: { cx?: number; cy?: number }) => <Marker {...p} up fill={c('up')} stroke={c('surface')} />} />
                        <Scatter dataKey="downMark" isAnimationActive={false} shape={(p: { cx?: number; cy?: number }) => <Marker {...p} up={false} fill={c('down')} stroke={c('surface')} />} />
                    </ComposedChart>
                </ResponsiveContainer>
            </div>

            {hasSubPane && (
                <div className="mt-2 h-[130px] w-full border-t border-line pt-2 sm:h-[150px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart data={data} syncId="mm-overview" accessibilityLayer={false} margin={{ top: 4, right: 0, bottom: 0, left: 0 }}>
                            <CartesianGrid vertical={false} stroke={c('line')} />
                            {xAxis(true)}
                            {(selected === 'rsi' || selected === 'stochastic') && (
                                <YAxis orientation="right" domain={[0, 100]} ticks={selected === 'rsi' ? [30, 70] : [20, 80]} tick={axisTick} axisLine={false} tickLine={false} width={AXIS_WIDTH} />
                            )}
                            {selected === 'macd' && (
                                <YAxis orientation="right" tickFormatter={v => fmt.number(v, 2)} tick={axisTick} axisLine={false} tickLine={false} width={AXIS_WIDTH} tickCount={3} />
                            )}
                            {selected === 'obv' && (
                                <YAxis orientation="right" domain={['auto', 'auto']} tickFormatter={v => fmt.compact(v)} tick={axisTick} axisLine={false} tickLine={false} width={AXIS_WIDTH} tickCount={3} />
                            )}
                            {tooltip}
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
                                    <Bar dataKey="macdHist" fill={c('trend', 0.25)} isAnimationActive={false} />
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
    );
};
