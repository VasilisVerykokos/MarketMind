import { useId, useState } from 'react';
import { ChevronDown, LineChart } from 'lucide-react';
import { recordVerdict, isNoise, type CoreKey, type Family, type IndicatorStance, type TrackRecord } from '../../utils/read';
import type { Reading } from '../../utils/readings';
import { StanceBadge } from '../UI/StanceBadge';
import { RecordBar, RecordBarKey } from '../UI/RecordBar';
import { Term, RichText } from '../UI/Term';
import { UsualRange } from '../UI/UsualRange';
import { TERM_FOR } from '../indicatorTerms';
import { formatReading } from './formatReading';
import { useI18n } from '../../i18n';

/** Shared by the header line and the rows, so the columns meet. */
export const ROW_GRID = 'grid-cols-[minmax(0,1fr)_auto] gap-x-4 md:grid-cols-[minmax(0,15rem)_5.5rem_minmax(0,1fr)_9.5rem] xl:grid-cols-[17rem_6rem_minmax(0,1fr)_12rem] md:gap-x-6';

interface ReadingRowProps {
    indicator: CoreKey;
    family: Family;
    reading: Reading;
    stance: IndicatorStance;
    why: string;
    record: TrackRecord;
    /** The chart shows this indicator. */
    selected: boolean;
    onShowOnChart: () => void;
    /** False when the "noise" point is already said once above the rows. */
    sayNoise: boolean;
}

/** One line of the results sheet: the reading on its usual range, opening in place to what it means and how its signals have done. */
export const ReadingRow: React.FC<ReadingRowProps> = ({ indicator, family, reading, stance, why, record, selected, onShowOnChart, sayNoise }) => {
    const { t, fmt } = useI18n();
    const [isOpen, setIsOpen] = useState(false);
    const [oddsOpen, setOddsOpen] = useState(false);
    const uid = useId();
    const panelId = `${uid}-panel`, oddsId = `${uid}-odds`;
    const names = t.indicators[indicator];
    const { value, usual, outside } = reading;
    const { baseline } = record;
    const hit = record.scored ? record.hits / record.scored : 0;
    const verdict = recordVerdict(record);
    const noise = isNoise(stance.stance, verdict);
    const v = (n: number) => formatReading(fmt, indicator, n);

    return (
        <li className="border-t border-line first:border-0 md:first:border-t">
            <div className={`relative grid items-center gap-y-2.5 px-4 py-3.5 transition-colors hover:bg-surface-2/60 sm:px-6 ${ROW_GRID}`}>
                <div className="min-w-0">
                    <h3 className="font-bold leading-snug text-ink">
                        {/* The button's ::after covers the row, so a tap anywhere opens it; the word below sits above that layer */}
                        <button
                            type="button"
                            onClick={() => setIsOpen(o => !o)}
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            className="text-left after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-accent-ink"
                        >
                            {t.readings.names[indicator]}
                        </button>
                    </h3>
                    <p className="text-sm text-ink-3"><Term id={TERM_FOR[indicator]}>{names.name}</Term></p>
                </div>
                <p className="flex items-center gap-2 justify-self-end text-xl font-bold text-ink">
                    <span className="sr-only">{t.readings.now}: </span>
                    {value === null ? '—' : v(value)}
                    <ChevronDown size={18} aria-hidden="true" className={`shrink-0 text-ink-3 transition-transform md:hidden ${isOpen ? 'rotate-180' : ''}`} />
                </p>
                <div className="col-span-2 md:col-span-1">
                    <UsualRange reading={reading} />
                    <p className="mt-2 flex flex-wrap justify-between gap-x-3 text-sm text-ink-3">
                        {usual ? (
                            <>
                                <span>{t.readings.usual(v(usual.low), v(usual.high))}</span>
                                {outside
                                    ? <span className="font-semibold text-flag-ink">{t.readings[outside]}</span>
                                    : <span className="sr-only">{t.readings.inside}</span>}
                            </>
                        ) : t.readings.tooShort}
                    </p>
                </div>
                <div className="col-span-2 flex items-center justify-between gap-2 text-sm md:col-span-1">
                    <StanceBadge stance={stance.stance} muted={noise} />
                    <ChevronDown size={18} aria-hidden="true" className={`hidden shrink-0 text-ink-3 transition-transform md:block ${isOpen ? 'rotate-180' : ''}`} />
                </div>
            </div>

            <div id={panelId} hidden={!isOpen} className="px-4 pb-5 sm:px-6">
                <div className="grid gap-x-10 gap-y-5 rounded-lg bg-surface-2/60 p-4 sm:p-5 lg:grid-cols-2">
                    <div className="grid content-start gap-2">
                        <p className="font-semibold text-ink">{why}</p>
                        <p className="max-w-[60ch] text-ink-2"><RichText text={t.readings.what[indicator]} /></p>
                        <p className="text-sm text-ink-3">{names.full} · {t.families[family]}</p>
                        <button
                            type="button"
                            onClick={onShowOnChart}
                            aria-pressed={selected}
                            className={`mt-1 inline-flex h-10 w-fit items-center gap-2 rounded-lg px-3.5 text-sm font-semibold transition-colors ${selected ? 'bg-accent text-on-accent' : 'bg-surface text-accent-ink ring-1 ring-inset ring-line hover:bg-surface-2'}`}
                        >
                            <LineChart size={16} aria-hidden="true" />
                            {selected ? t.overview.shownOnChart : t.overview.showOnChart}
                        </button>
                    </div>
                    <div className="grid content-start gap-1.5">
                        <h4 className="font-semibold text-ink">{t.record.title}</h4>
                        {verdict && baseline !== null ? (
                            <>
                                <p className="max-w-[60ch] text-ink-2">{t.record.verdict[verdict]}{noise && verdict !== 'better' && (verdict === 'worse' || sayNoise) && t.record.tail[verdict]}</p>
                                {/* Inside the chance band the words say it all; only a record outside it gets the bar */}
                                {verdict !== 'same' && (
                                    <>
                                        <RecordBar hit={hit} baseline={baseline} n={record.scored} />
                                        <RecordBarKey />
                                    </>
                                )}
                                <p className="text-sm text-ink-3">{t.record.right(fmt.share(hit))} · {t.record.signals(record.scored)} · {t.record.baseline(fmt.share(baseline))}</p>
                                <button
                                    type="button"
                                    onClick={() => setOddsOpen(o => !o)}
                                    aria-expanded={oddsOpen}
                                    aria-controls={oddsId}
                                    className="min-h-6 w-fit text-left text-sm font-semibold text-accent-ink hover:underline"
                                >
                                    {t.record.whatIsNormal(names.name)}
                                </button>
                                <p id={oddsId} hidden={!oddsOpen} className="max-w-[60ch] text-sm text-ink-2">{t.overview.normalOdds}</p>
                            </>
                        ) : <p className="text-ink-2">{t.record.tooFew(record.scored)}</p>}
                    </div>
                </div>
            </div>
        </li>
    );
};
