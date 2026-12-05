import { useMemo, useRef } from 'react';
import { Star, RefreshCw } from 'lucide-react';
import type { IndicatorData, SignalEvent } from '../../types';
import { CORE, RECORD_HORIZON, noiseLeans, recordVerdict, type CoreKey, type Read, type TrackRecord } from '../../utils/read';
import { rangeStart, staleFor, type RangeKey } from '../../utils/dateRange';
import { RangePills } from '../UI/RangePills';
import { PriceChart } from './PriceChart';
import { ReadCard } from './ReadCard';
import { IndicatorCard } from './IndicatorCard';
import { RecordBarKey } from '../UI/RecordBar';
import { FAMILY_DOT } from '../familyStyle';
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

    const staleDays = staleFor(last.date);
    const noise = noiseLeans(read, records);
    const noiseOnce = noise.n >= 2;
    // Only records outside the chance band draw a bar, so the key shows only when one does
    const anyBar = CORE.some(c => (recordVerdict(records[c.key]) ?? 'same') !== 'same');
    const dayChange = prev ? ((last.price - prev.price) / prev.price) * 100 : 0;
    const rangeChange = ((last.price - visible[0].price) / visible[0].price) * 100;
    const selectedFamily = CORE.find(c => c.key === selected)!.family;
    const selRecord = records[selected];
    // The grey companion line PriceChart draws under these two
    const secondLine = selected === 'stochastic' ? 'stochD' : selected === 'macd' ? 'macdSignal' : null;

    // Below 1280px (two columns start there) the chart sits above the cards, so a tap on a card would change something off-screen.
    const chartRef = useRef<HTMLElement>(null);
    const selectIndicator = (key: CoreKey) => {
        onSelect(key);
        const chart = chartRef.current;
        if (!chart || window.matchMedia('(min-width: 1280px)').matches) return;
        const { top, bottom } = chart.getBoundingClientRect();
        if (top >= 72 && bottom <= window.innerHeight) return; // already fully in view
        const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        chart.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
    };

    return (
        // 1024–1279: price and read side by side, so the read card isn't a full-width half-empty band pushing the chart ~700px down
        <div className="grid gap-4 [grid-template-areas:'price''read''chart''cards'] lg:grid-cols-2 lg:[grid-template-areas:'price_read''chart_chart''cards_cards'] xl:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-5 xl:grid-rows-[auto_auto_1fr] xl:[grid-template-areas:'price_read''chart_read''chart_cards']">
            {/* Desktop: the chart rises beside the end of the read card, so the price card never stretches to the read card's height */}
            <section aria-labelledby="stock-heading" className="rounded-card bg-surface p-5 shadow-card [grid-area:price] sm:p-6">
                <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                        <h1 id="stock-heading" className="truncate text-xl font-bold text-ink">{stock.name}</h1>
                        <p className="truncate text-sm text-ink-3">{stock.detail}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                    {stock.onReload && (
                        <button
                            type="button"
                            onClick={stock.onReload}
                            disabled={stock.isLoading}
                            aria-label={t.header.reload(stock.name)}
                            title={t.header.reload(stock.name)}
                            className="flex h-10 w-10 items-center justify-center rounded-full text-ink-3 transition-colors hover:bg-surface-2 hover:text-ink disabled:opacity-50"
                        >
                            <RefreshCw size={18} className={stock.isLoading ? 'animate-spin' : ''} aria-hidden="true" />
                        </button>
                    )}
                    {stock.watch && (
                        <button
                            type="button"
                            onClick={stock.watch.onToggle}
                            aria-pressed={stock.watch.isWatched}
                            aria-label={t.header.watch(stock.name)}
                            title={stock.watch.isWatched ? t.header.removeFromWatchlist : t.header.addToWatchlist}
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-surface-2 ${stock.watch.isWatched ? 'text-accent' : 'text-ink-3'}`}
                        >
                            <Star size={20} fill={stock.watch.isWatched ? 'currentColor' : 'none'} aria-hidden="true" />
                        </button>
                    )}
                    </div>
                </div>

                {/* 1024–1279 the card is half width, so the stats go under the price instead of squeezing the change line */}
                <div className="mt-4 grid gap-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start lg:grid-cols-1 xl:grid-cols-[minmax(0,1fr)_auto]">
                <div className="min-w-0">
                <p className="text-[40px] font-extrabold leading-none tracking-tight text-ink">{fmt.price(last.price, stock.currency)}</p>
                <p className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1 text-[15px]">
                    <span><Change value={dayChange} /> <span className="text-ink-3">{t.price.sincePrevious}</span></span>
                    <span><Change value={rangeChange} /> <span className="text-ink-3">{t.price.overRange}</span></span>
                </p>
                <p className="mt-1 text-[13px] text-ink-3">
                    {t.price.asOf(fmt.date(last.date))}
                    {staleDays !== null && <span className="font-semibold text-ink-2">, {t.price.stale(staleDays)}</span>}
                </p>
                </div>
                <dl className="grid grid-cols-4 gap-x-5 gap-y-3 rounded-2xl bg-surface-2/60 px-4 py-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-2">
                    {([
                        [t.price.open, fmt.price(last.open, stock.currency)],
                        [t.price.high, fmt.price(last.high, stock.currency)],
                        [t.price.low, fmt.price(last.low, stock.currency)],
                        [t.price.volume, fmt.compact(last.volume)],
                    ] as const).map(([label, value]) => (
                        <div key={label} className="min-w-0">
                            <dt className="text-xs font-semibold text-ink-3">{label}</dt>
                            <dd className="truncate text-sm font-bold text-ink">{value}</dd>
                        </div>
                    ))}
                </dl>
                </div>
            </section>

            <div className="[grid-area:read]">
                <ReadCard
                    read={read}
                    records={records}
                    rows={rows}
                    signals={signals}
                    headingId="read-heading"
                    onHowItWorks={() => onOpenSignals('how')}
                    onSeeHistory={() => onOpenSignals('strip')}
                />
            </div>

            {/* Sticky on desktop so the chart stays in view while the indicator cards beside it scroll */}
            <section ref={chartRef} aria-label={t.overview.chartLabel(t.indicators[selected].name)} className="scroll-mt-32 rounded-card bg-surface p-4 shadow-card [grid-area:chart] sm:p-5 xl:sticky xl:top-24 xl:self-start">
                <div className="mb-4">
                    <RangePills rows={rows} value={range} onChange={onRangeChange} />
                </div>
                <div className="mb-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-ink-2">
                    <span className="flex items-center gap-1.5"><span aria-hidden="true" className="h-0.5 w-4 rounded bg-ink" />{t.overview.price}</span>
                    <span className="flex items-center gap-1.5"><span aria-hidden="true" className={`h-0.5 w-4 rounded ${FAMILY_DOT[selectedFamily]}`} />{t.indicators[selected].name}</span>
                    {secondLine && (
                        <span className="flex items-center gap-1.5"><span aria-hidden="true" className="h-0.5 w-4 rounded bg-ink-3" />{t.overview.legend[secondLine]}</span>
                    )}
                    {/* The pair wraps together, so "Καθοδικό σήμα" never sits alone on a second line */}
                    <span className="flex items-center gap-x-4">
                        <span className="flex items-center gap-1"><span aria-hidden="true" className="text-up">▲</span>{t.overview.signalUp}</span>
                        <span className="flex items-center gap-1"><span aria-hidden="true" className="text-down">▼</span>{t.overview.signalDown}</span>
                    </span>
                </div>
                {/* The markers' record, so 20 coloured triangles don't read as more than the card says they are */}
                <p className="mb-2 max-w-[60ch] text-[13px] text-ink-3">
                    {t.overview.chartRecord(
                        t.indicators[selected].name,
                        recordVerdict(selRecord),
                        fmt.share(selRecord.scored ? selRecord.hits / selRecord.scored : 0),
                        selRecord.scored,
                        fmt.share(selRecord.baseline ?? 0),
                    )}
                </p>
                <PriceChart rows={visible} signals={chartSignals} selected={selected} currency={stock.currency} />
            </section>

            <section aria-labelledby="indicators-heading" className="[grid-area:cards]">
                {/* Title size: the heading must outrank the card names under it. Normal odds is explained on each card, where the number is */}
                <h2 id="indicators-heading" className="px-1 text-lg font-bold text-ink">{t.overview.indicatorsHeading}</h2>
                <p className="mt-1 max-w-[60ch] px-1 text-sm text-ink-3">
                    {rows.length > RECORD_HORIZON && t.record.period(fmt.date(rows[0].date), fmt.date(rows[rows.length - 1 - RECORD_HORIZON].date))}
                </p>
                {anyBar && <RecordBarKey className="mt-2 px-1" />}
                {/* Said once here instead of on every leaning card */}
                {noiseOnce && <p className="mt-2 max-w-[60ch] px-1 text-sm text-ink-2">{t.record.noiseNote(noise)}</p>}
                <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
                    {CORE.map(({ key, family }, i) => (
                        <IndicatorCard
                            key={key}
                            indicator={key}
                            family={family}
                            stance={read.stances[i]}
                            why={describeIndicator(t, fmt.number, read.stances[i], last, staleDays !== null)}
                            record={records[key]}
                            sayNoise={!noiseOnce}
                            selected={selected === key}
                            onSelect={() => selectIndicator(key)}
                        />
                    ))}
                </div>
            </section>
        </div>
    );
};
