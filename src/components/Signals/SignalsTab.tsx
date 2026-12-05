import { useMemo } from 'react';
import { ChevronDown } from 'lucide-react';
import type { IndicatorData, SignalEvent } from '../../types';
import { CORE, readAt, directionChanges, recordVerdict, isNoise, noiseLeans, chanceBand, evidenceFor, RECORD_HORIZON, STANCE_WINDOW, type CoreKey, type Read, type ReadLabel, type TrackRecord } from '../../utils/read';
import { staleFor } from '../../utils/dateRange';
import { ReadCard } from '../Overview/ReadCard';
import { FAMILY_DOT } from '../familyStyle';
import { StanceBadge } from '../UI/StanceBadge';
import { RecordBar, RecordBarKey } from '../UI/RecordBar';
import { useI18n } from '../../i18n';

interface SignalsTabProps {
    rows: IndicatorData[];
    signals: SignalEvent[];
    read: Read;
    records: Record<CoreKey, TrackRecord>;
    stockName: string;
    /** The bundled sample can't be refreshed, so its stale line doesn't offer to. */
    isSample: boolean;
    onHowItWorks: () => void;
}

// Grey discs for every day: ten green and red discs outshouted a read that "doesn't tell you much".
// Only the glyph carries direction (colour) and strength (size).
const UP = 'bg-surface-2 text-up';
const DOWN = 'bg-surface-2 text-down';
const STRONG = 'text-xl font-extrabold';
const LEAN = 'text-sm font-bold';
const TILE: Record<ReadLabel, { glyph: string; tone: string }> = {
    strongBullish: { glyph: '▲', tone: `${UP} ${STRONG}` },
    leanBullish: { glyph: '▲', tone: `${UP} ${LEAN}` },
    mixed: { glyph: '◆', tone: `bg-surface-2 text-ink-2 ${LEAN}` },
    quiet: { glyph: '◆', tone: `bg-surface-2 text-ink-3 ${LEAN}` },
    leanBearish: { glyph: '▼', tone: `${DOWN} ${LEAN}` },
    strongBearish: { glyph: '▼', tone: `${DOWN} ${STRONG}` },
};
const KEY_DISC = 'flex h-6 w-6 items-center justify-center rounded-full font-bold';

export const SignalsTab: React.FC<SignalsTabProps> = ({ rows, signals, read, records, stockName, isSample, onHowItWorks }) => {
    const { t, fmt } = useI18n();

    // The signature strip: the read as it stood on each of the last trading days
    const strip = useMemo(() => {
        const from = Math.max(0, rows.length - STANCE_WINDOW);
        return rows.slice(from).map((row, i) => ({ date: row.date, read: readAt(signals, from + i) }));
    }, [rows, signals]);
    const changes = directionChanges(strip.map(s => s.read));
    const staleDays = staleFor(rows[rows.length - 1].date);
    const evidence = read.label === 'mixed' ? null : evidenceFor(read, records);
    const pooled = evidence && evidence.verdict !== 'tooFew' ? evidence : null;
    const noise = noiseLeans(read, records);
    const anyBar = CORE.some(c => (recordVerdict(records[c.key]) ?? 'same') !== 'same');
    // The bar's spoken name carries the band too, since sighted users see it shaded
    const barLabel = (hit: number, base: number, n: number) => {
        const band = chanceBand(base, n);
        return t.signals.bar(fmt.share(hit), fmt.share(base), fmt.share(Math.max(0, base - band)), fmt.share(Math.min(1, base + band)));
    };

    return (
        <div className="grid gap-4 lg:gap-5">
            {/* Side by side from 1024: today's read beside how it got here, so the read card isn't a half-empty copy of Overview's */}
            {/* items-start: the read card ends where its text does instead of stretching to the strip's height */}
            <div className="grid gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-5">
            <ReadCard read={read} records={records} rows={rows} signals={signals} headingId="signals-read-heading" onHowItWorks={onHowItWorks} caution={false} />

            <section aria-labelledby="strip-heading" className="rounded-card bg-surface p-5 shadow-card sm:p-6">
                {/* Focus target for Overview's "See how the read has changed" */}
                <h2 id="strip-heading" tabIndex={-1} className="scroll-mt-28 text-lg font-bold text-ink focus:outline-none">{t.signals.stripHeading}</h2>
                {/* The takeaway first: how often the read flipped says more than any single day */}
                <p className="mt-1 text-[15px] text-ink-2">{t.signals.changes(changes, strip.length)}</p>
                <p className="mt-1 text-sm text-ink-3">{t.signals.stripHint}</p>
                {staleDays !== null && (
                    <p className="mt-1 text-sm font-semibold text-ink-2">
                        {t.signals.stale(fmt.date(rows[rows.length - 1].date), staleDays)}{!isSample && <> {t.signals.staleFix}</>}
                    </p>
                )}
                <ul aria-label={t.signals.key.label} className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-ink-2">
                    <li className="flex items-center gap-2">
                        <span aria-hidden="true" className="flex gap-0.5">
                            <span className={`${KEY_DISC} ${UP} text-[15px]`}>▲</span>
                            <span className={`${KEY_DISC} ${DOWN} text-[15px]`}>▼</span>
                        </span>
                        {t.signals.key.strong}
                    </li>
                    <li className="flex items-center gap-2">
                        <span aria-hidden="true" className="flex gap-0.5">
                            <span className={`${KEY_DISC} ${UP} text-[11px]`}>▲</span>
                            <span className={`${KEY_DISC} ${DOWN} text-[11px]`}>▼</span>
                        </span>
                        {t.signals.key.lean}
                    </li>
                    <li className="flex items-center gap-2">
                        <span aria-hidden="true" className={`${KEY_DISC} bg-surface-2 text-[11px] text-ink-2`}>◆</span>
                        {t.signals.key.mixed}
                    </li>
                </ul>
                {/* Ten a row only where a tile is ~60px wide (768–1023, 1280+): narrower, the day counts ran into each other */}
                {/* Phones: 6px gaps and 2px tile padding, so the latest tile's counts clear its ring */}
                <ol className="mt-4 grid grid-cols-5 gap-1.5 sm:gap-2 md:grid-cols-10 lg:grid-cols-5 xl:grid-cols-10">
                    {strip.map(({ date, read: r }, i) => {
                        const isLatest = i === strip.length - 1;
                        const { glyph, tone } = TILE[r.label];
                        return (
                            // Text inside the item, not aria-label: screen readers ignore labels on plain list items
                            <li key={date} className={`flex flex-col items-center gap-1.5 rounded-2xl px-0.5 py-3 sm:px-1 ${isLatest ? 'ring-2 ring-accent' : ''}`}>
                                <span className="sr-only">
                                    {`${isLatest ? `${t.signals.latest}, ` : ''}${fmt.date(date)}: ${t.read.count(r.label, r.up, r.down)}, ${t.read.tallyLabel(r.up, r.down, r.neutral)}`}
                                </span>
                                <span aria-hidden="true" className={`text-xs font-semibold ${isLatest ? 'text-accent-ink' : 'text-ink-3'}`}>
                                    {fmt.shortDate(date)}
                                </span>
                                <span aria-hidden="true" className={`flex h-11 w-11 items-center justify-center rounded-full ${tone}`}>{glyph}</span>
                                {/* All three, so each day visibly adds up to six; gaps instead of spaces keep it on one line.
                                    12px where five tiles share a row, 11px where ten do */}
                                <span aria-hidden="true" className="flex gap-px whitespace-nowrap sm:gap-0.5 text-xs font-semibold text-ink-2 md:text-[11px] lg:text-xs xl:text-[11px]">
                                    <span className="text-up">{r.up}▲</span><span className="text-down">{r.down}▼</span><span className="text-ink-3">{r.neutral}◆</span>
                                </span>
                            </li>
                        );
                    })}
                </ol>
            </section>
            </div>

            <section aria-labelledby="records-heading" className="rounded-card bg-surface p-5 shadow-card sm:p-6">
                <h2 id="records-heading" className="text-lg font-bold text-ink">{t.signals.recordsHeading(stockName)}</h2>
                <p className="mt-1 max-w-[60ch] text-sm text-ink-3">
                    {t.record.explain}
                    {rows.length > RECORD_HORIZON && <> {t.record.period(fmt.date(rows[0].date), fmt.date(rows[rows.length - 1 - RECORD_HORIZON].date))}</>}
                </p>
                {anyBar && <RecordBarKey className="mt-3" />}
                {/* Said once here instead of on every leaning row */}
                {noise.n >= 2 && <p className="mt-3 max-w-[60ch] text-sm text-ink-2">{t.record.noiseNote(noise)}</p>}
                {/* The numbers behind the read card's headline; a split read has no direction to pool */}
                {pooled && (
                    <>
                        <p className="mt-3 max-w-[60ch] text-[15px] leading-snug text-ink-2">
                            {t.signals.pooled(pooled.verdict, pooled.pooled, pooled.pointing, fmt.share(pooled.hit), fmt.share(pooled.baseline))}
                        </p>
                        {/* Only when a row below says otherwise: explains the disagreement, so it reads as a footnote */}
                        {pooled.differsFromCards && <p className="mt-1.5 max-w-[60ch] text-[13px] text-ink-3">{t.signals.pooledNote}</p>}
                    </>
                )}
                <table className="mt-4 w-full border-collapse text-left">
                    <thead className="sr-only sm:not-sr-only">
                        <tr className="border-b border-line text-[13px] text-ink-3">
                            <th scope="col" className="py-2 pr-3 font-semibold">{t.signals.colIndicator}</th>
                            <th scope="col" className="py-2 pr-3 font-semibold">{t.signals.colNow}</th>
                            {/* No separate normal-odds column: the bar's tick and the line above it already say it */}
                            <th scope="col" className="py-2 font-semibold">{t.signals.colRecord}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {CORE.map(({ key, family }, i) => {
                            const rec = records[key];
                            const hit = rec.scored ? rec.hits / rec.scored : 0;
                            const verdict = recordVerdict(rec);
                            const isNoisy = isNoise(read.stances[i].stance, verdict);
                            return (
                                // Phones: name and badge on one line, the record full-width under them
                                <tr key={key} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 border-b border-line py-3 last:border-0 sm:table-row">
                                    <th scope="row" className="py-0 pr-3 text-left font-normal sm:py-3">
                                        {/* Same wrap as the indicator cards: a long family name drops a line instead of splitting "RSI 14" */}
                                        <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                                            <span className="flex items-center gap-2 whitespace-nowrap">
                                                <span aria-hidden="true" className={`h-2.5 w-2.5 shrink-0 rounded-full ${FAMILY_DOT[family]}`} />
                                                <span className="font-bold text-ink">{t.indicators[key].name}</span>
                                            </span>
                                            <span className="text-[13px] text-ink-3">{t.families[family]}</span>
                                        </span>
                                    </th>
                                    <td className="justify-self-end py-0 sm:py-3 sm:pr-3"><StanceBadge stance={read.stances[i].stance} muted={isNoisy} /></td>
                                    <td className="col-span-2 py-0 sm:min-w-[180px] sm:py-3">
                                        {verdict === 'same' && rec.baseline !== null ? (
                                            // Same rule as the cards: inside the chance band is one line, no bar
                                            <p className="max-w-[60ch] text-[13px] text-ink-3">
                                                <span className="font-semibold text-ink-2">{t.record.verdict.same}{isNoisy && noise.n < 2 && t.record.tail.same}</span>
                                                {' · '}{t.record.right(fmt.share(hit))} · {t.record.signals(rec.scored)} · {t.record.baseline(fmt.share(rec.baseline))}
                                            </p>
                                        ) : verdict && rec.baseline !== null ? (
                                            // Same order as the cards: verdict, bar, numbers
                                            <div>
                                                {/* 60ch like the rest of the page's prose */}
                                                <div className="max-w-[60ch] text-[13px] font-semibold text-ink-2">
                                                    {t.record.verdict[verdict]}{isNoisy && t.record.tail[verdict as 'worse']}
                                                </div>
                                                {/* Capped: the bar is drawn around normal odds, and a 900px-wide one stretches the gaps out of proportion */}
                                                <div className="mt-1 max-w-md">
                                                    <RecordBar hit={hit} baseline={rec.baseline} n={rec.scored} label={barLabel(hit, rec.baseline, rec.scored)} />
                                                </div>
                                                <div className="mt-1 text-[13px] text-ink-3">
                                                    {t.record.right(fmt.share(hit))} · {t.record.signals(rec.scored)} · {t.record.baseline(fmt.share(rec.baseline))}
                                                </div>
                                            </div>
                                        ) : (
                                            <span className="text-sm text-ink-3">{t.record.tooFew(rec.scored)}</span>
                                        )}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </section>

            <section id="how-it-works" aria-labelledby="how-heading" className="scroll-mt-24 rounded-card bg-surface p-5 shadow-card sm:p-6">
                <h2 id="how-heading" tabIndex={-1} className="scroll-mt-28 text-lg font-bold text-ink focus:outline-none">{t.how.heading}</h2>
                <div className="mt-3 divide-y divide-line">
                    {t.how.items.map((item, i) => (
                        // The first answer and the advice answer open; the rest wait to be asked
                        <details key={i} className="group py-3" open={i === 0 || i === t.how.items.length - 1}>
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg py-1 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                                {item.q}
                                {/* A chevron, as in Advanced help: a + turned 45° reads as a close button */}
                                <ChevronDown size={18} aria-hidden="true" className="shrink-0 text-ink-3 transition-transform group-open:rotate-180" />
                            </summary>
                            {/* 60ch, not 70: Manrope's wide figures make 70ch run past 90 characters */}
                            <p className="mt-2 max-w-[60ch] text-[15px] leading-relaxed text-ink-2">{item.a}</p>
                        </details>
                    ))}
                </div>
            </section>
        </div>
    );
};
