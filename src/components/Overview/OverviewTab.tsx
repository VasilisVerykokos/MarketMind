import { useMemo, useRef } from 'react';
import { Star, RefreshCw } from 'lucide-react';
import type { IndicatorData, SignalEvent } from '../../types';
import { CORE, RECORD_HORIZON, noiseLeans, recordVerdict, type CoreKey, type Read, type TrackRecord } from '../../utils/read';
import { readingFor } from '../../utils/readings';
import { findPins } from '../../utils/pins';
import { rangeStart, staleFor, type RangeKey } from '../../utils/dateRange';
import { RangePills } from '../UI/RangePills';
import { PriceChart } from './PriceChart';
import { ReadCard } from './ReadCard';
import { PinList } from './PinList';
import { ReadingRow, ROW_GRID } from './ReadingRow';
import { Term, RichText } from '../UI/Term';
import { FAMILY_DOT } from '../familyStyle';
import { TERM_FOR } from '../indicatorTerms';
import { describeIndicator } from './describe';
import { Change } from '../UI/Change';
import { useI18n } from '../../i18n';

export interface StockIdentity {
    name: string;
    /** Second line under the name: symbol for live data, file name for imports. */
    detail: string;
    currency: string | null;
    watch: { isWatched: boolean; onToggle: () => void } | null;
    /** Reload live prices; absent for imported files. */
    onReload?: () => void;
    isLoading?: boolean;
}

interface OverviewTabProps {
    rows: IndicatorData[];
    signals: SignalEvent[];
    read: Read;
    records: Record<CoreKey, TrackRecord>;
    stock: StockIdentity;
    range: RangeKey;
    onRangeChange: (key: RangeKey) => void;
    selected: CoreKey;
    onSelect: (key: CoreKey) => void;
    onOpenSignals: (section: 'strip' | 'how') => void;
}

export const OverviewTab: React.FC<OverviewTabProps> = ({
    rows, signals, read, records, stock, range, onRangeChange, selected, onSelect, onOpenSignals,
}) => {
    const { t, fmt } = useI18n();
    const last = rows[rows.length - 1];
    const prev = rows[rows.length - 2];

    // The chart shows the chosen calendar range; indicators were computed on the full history.
    const { visible, offset } = useMemo(() => {
        const start = rangeStart(new Date(rows[rows.length - 1].date), range)?.getTime();
        const offset = start === undefined ? 0 : Math.max(0, rows.findIndex(r => new Date(r.date).getTime() >= start));
        return { visible: rows.slice(offset), offset };
    }, [rows, range]);

    const chartSignals = useMemo(
        () => signals.filter(s => s.indicator === selected && s.index >= offset).map(s => ({ ...s, index: s.index - offset })),
        [signals, selected, offset]
    );

    const pins = useMemo(() => findPins(visible, chartSignals), [visible, chartSignals]);
    const readings = useMemo(() => CORE.map(c => readingFor(rows, c.key)), [rows]);
    const judged = readings.filter(x => x.usual);

    const staleDays = staleFor(last.date);
    const noise = noiseLeans(read, records);
    const noiseOnce = noise.n >= 2;
    const dayChange = prev ? ((last.price - prev.price) / prev.price) * 100 : 0;
    const rangeChange = ((last.price - visible[0].price) / visible[0].price) * 100;
    const selectedFamily = CORE.find(c => c.key === selected)!.family;
    const selRecord = records[selected];
    // The grey companion line PriceChart draws under these two
    const secondLine = selected === 'stochastic' ? 'stochD' : selected === 'macd' ? 'macdSignal' : null;

    // The readings sit under the chart, so "Show on chart" would otherwise change something off-screen
    const chartRef = useRef<HTMLDivElement>(null);
    const showOnChart = (key: CoreKey) => {
        onSelect(key);
        const chart = chartRef.current;
        if (!chart) return;
        const { top, bottom } = chart.getBoundingClientRect();
        if (top >= 0 && bottom <= window.innerHeight) return; // already fully in view
        const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        chart.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
    };

    const iconButton = 'flex h-11 w-11 items-center justify-center rounded-lg transition-colors hover:bg-surface-2 disabled:opacity-50';

    return (
        <div className="grid gap-4 lg:gap-5 xl:grid-cols-[minmax(0,1fr)_380px]">
            <section aria-labelledby="stock-heading" className="min-w-0 rounded-card bg-surface p-4 shadow-card sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-3">
                    <div className="flex min-w-0 max-w-full items-start gap-2">
                        <div className="min-w-0">
                            <h1 id="stock-heading" className="text-2xl font-extrabold text-ink [overflow-wrap:anywhere]">{stock.name}</h1>
                            <p className="truncate text-sm text-ink-3">{stock.detail}</p>
                        </div>
                        <div className="-mt-1 flex shrink-0">
                            {stock.watch && (
                                <button
                                    type="button"
                                    onClick={stock.watch.onToggle}
                                    aria-pressed={stock.watch.isWatched}
                                    aria-label={t.header.watch(stock.name)}
                                    title={stock.watch.isWatched ? t.header.removeFromWatchlist : t.header.addToWatchlist}
                                    className={`${iconButton} ${stock.watch.isWatched ? 'text-accent-ink' : 'text-ink-3 hover:text-ink'}`}
                                >
                                    <Star size={20} fill={stock.watch.isWatched ? 'currentColor' : 'none'} aria-hidden="true" />
                                </button>
                            )}
                            {stock.onReload && (
                                <button
                                    type="button"
                                    onClick={stock.onReload}
                                    disabled={stock.isLoading}
                                    aria-label={t.header.reload(stock.name)}
                                    title={t.header.reload(stock.name)}
                                    className={`${iconButton} text-ink-3 hover:text-ink`}
                                >
                                    <RefreshCw size={18} className={stock.isLoading ? 'animate-spin' : ''} aria-hidden="true" />
                                </button>
                            )}
                        </div>
                    </div>
                    <div className="sm:text-right">
                        <p className="text-price font-extrabold text-ink">{fmt.price(last.price, stock.currency)}</p>
                        <p className="mt-1.5 flex flex-wrap gap-x-4 text-sm sm:justify-end">
                            <span><Change value={dayChange} /> <span className="text-ink-3">{t.price.sincePrevious}</span></span>
                            <span><Change value={rangeChange} /> <span className="text-ink-3">{t.price.overRange}</span></span>
                        </p>
                        <p className="mt-0.5 text-sm text-ink-3">
                            {t.price.asOf(fmt.date(last.date))}
                            {staleDays !== null && <span className="font-semibold text-ink-2">, {t.price.stale(staleDays)}</span>}
                        </p>
                    </div>
                </div>

                <div ref={chartRef} role="group" aria-label={t.overview.chartLabel(t.indicators[selected].name)} className="mt-4 scroll-mt-4">
                    <RangePills rows={rows} value={range} onChange={onRangeChange} />
                    <div className="mb-1 mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-2">
                        <span className="flex items-center gap-1.5"><span aria-hidden="true" className="h-0.5 w-4 rounded bg-ink" />{t.overview.price}</span>
                        <span className="flex items-center gap-1.5"><span aria-hidden="true" className={`h-0.5 w-4 rounded ${FAMILY_DOT[selectedFamily]}`} /><Term id={TERM_FOR[selected]}>{t.indicators[selected].name}</Term></span>
                        {secondLine && (
                            <span className="flex items-center gap-1.5"><span aria-hidden="true" className="h-0.5 w-4 rounded bg-ink-3" />{t.overview.legend[secondLine]}</span>
                        )}
                        {/* The pair wraps together, so "Καθοδικό σήμα" never sits alone on a second line */}
                        <span className="flex items-center gap-x-4">
                            <span className="flex items-center gap-1"><span aria-hidden="true" className="text-up">▲</span>{t.overview.signalUp}</span>
                            <span className="flex items-center gap-1"><span aria-hidden="true" className="text-down">▼</span>{t.overview.signalDown}</span>
                        </span>
                    </div>
                    <PriceChart rows={visible} signals={chartSignals} selected={selected} currency={stock.currency} pins={pins} />
                    {/* The markers' record, so 20 coloured triangles don't read as more than they are */}
                    <p className="mt-2 text-sm text-ink-3">
                        {t.overview.chartRecord(
                            t.indicators[selected].name,
                            recordVerdict(selRecord),
                            fmt.share(selRecord.scored ? selRecord.hits / selRecord.scored : 0),
                            selRecord.scored,
                            fmt.share(selRecord.baseline ?? 0),
                        )}
                    </p>
                </div>

                <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-line pt-4 sm:grid-cols-4">
                    {([
                        ['open-price', t.price.open, fmt.price(last.open, stock.currency)],
                        ['day-high', t.price.high, fmt.price(last.high, stock.currency)],
                        ['day-low', t.price.low, fmt.price(last.low, stock.currency)],
                        ['volume', t.price.volume, fmt.compact(last.volume)],
                    ] as const).map(([id, label, value]) => (
                        <div key={id} className="min-w-0">
                            <dt className="text-sm text-ink-3"><Term id={id}>{label}</Term></dt>
                            <dd className="truncate font-bold text-ink">{value}</dd>
                        </div>
                    ))}
                </dl>
            </section>

            <ReadCard
                read={read}
                records={records}
                rows={rows}
                signals={signals}
                headingId="read-heading"
                headline={t.readings.headline(judged.filter(x => x.outside).length, judged.length)}
                onHowItWorks={() => onOpenSignals('how')}
                onSeeHistory={() => onOpenSignals('strip')}
            >
                {pins.length > 0 && <PinList pins={pins} rows={visible} />}
            </ReadCard>

            <section aria-labelledby="readings-heading" className="rounded-card bg-surface pt-5 shadow-card sm:pt-6 xl:col-span-2">
                <div className="grid gap-2 px-4 pb-4 sm:px-6">
                    <h2 id="readings-heading" className="text-xl font-extrabold text-ink">{t.readings.heading}</h2>
                    <p className="max-w-[75ch] text-ink-2"><RichText text={t.readings.intro} /></p>
                    {/* Said once here instead of in every leaning row */}
                    {noiseOnce && <p className="max-w-[75ch] text-ink-2">{t.record.noiseNote(noise)}</p>}
                </div>
                {/* Column names for the eye; each row carries its own words for screen readers */}
                <div aria-hidden="true" className={`hidden px-6 pb-2 text-sm text-ink-3 md:grid ${ROW_GRID}`}>
                    <span>{t.readings.columns.reading}</span>
                    <span className="text-right">{t.readings.columns.now}</span>
                    <span>{t.readings.columns.range}</span>
                    <span>{t.readings.columns.says}</span>
                </div>
                <ul>
                    {CORE.map(({ key, family }, i) => (
                        <ReadingRow
                            key={key}
                            indicator={key}
                            family={family}
                            reading={readings[i]}
                            stance={read.stances[i]}
                            why={describeIndicator(t, fmt.number, read.stances[i], last, staleDays !== null)}
                            record={records[key]}
                            sayNoise={!noiseOnce}
                            selected={selected === key}
                            onShowOnChart={() => showOnChart(key)}
                        />
                    ))}
                </ul>
                {rows.length > RECORD_HORIZON && (
                    <p className="border-t border-line px-4 py-4 text-sm text-ink-3 sm:px-6">
                        {t.record.period(fmt.date(rows[0].date), fmt.date(rows[rows.length - 1 - RECORD_HORIZON].date))}
                    </p>
                )}
            </section>
        </div>
    );
};
