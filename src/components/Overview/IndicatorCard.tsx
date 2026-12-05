import { useId, useState } from 'react';
import { Info, LineChart } from 'lucide-react';
import { recordVerdict, isNoise, type CoreKey, type Family, type IndicatorStance, type TrackRecord } from '../../utils/read';
import { StanceBadge } from '../UI/StanceBadge';
import { RecordBar } from '../UI/RecordBar';
import { FAMILY_DOT } from '../familyStyle';
import { useI18n } from '../../i18n';

interface IndicatorCardProps {
    indicator: CoreKey;
    family: Family;
    stance: IndicatorStance;
    why: string;
    record: TrackRecord;
    selected: boolean;
    onSelect: () => void;
    /** False when the "noise" point is already said once above the cards. */
    sayNoise?: boolean;
}

/** The whole card toggles which indicator the chart shows. */
export const IndicatorCard: React.FC<IndicatorCardProps> = ({ indicator, family, stance, why, record, selected, onSelect, sayNoise = true }) => {
    const { t, fmt } = useI18n();
    const [oddsOpen, setOddsOpen] = useState(false);
    const names = t.indicators[indicator];
    // Short name = indicator + stance; the explanation is announced as its description
    const uid = useId();
    const [nameId, stanceId, whyId, verdictId, oddsId] = ['name', 'stance', 'why', 'verdict', 'odds'].map(k => `${uid}-${k}`);
    const { baseline } = record;
    const hit = record.scored ? record.hits / record.scored : 0;
    const verdict = recordVerdict(record);
    // The hardest case for a beginner: the card leans one way, but its signals haven't beaten normal odds here
    const noise = isNoise(stance.stance, verdict);
    return (
        // A container, not a button, so the normal-odds disclosure can sit inside; the toggle's ::after covers the card
        <div
            className={`group relative rounded-2xl bg-surface p-4 shadow-card transition-colors ${selected ? '[background-image:linear-gradient(rgb(var(--accent)/0.08),rgb(var(--accent)/0.08))]' : 'hover:bg-surface-2/60'
                }`}
        >
            <button
                type="button"
                onClick={onSelect}
                aria-pressed={selected}
                aria-labelledby={`${nameId} ${stanceId}`}
                // Why-line and verdict only: the numbers follow the button for anyone who reads on, so six cards aren't ~230 words
                aria-describedby={`${whyId} ${verdictId}`}
                // Selected is a tint and a chip; the outline, drawn on the card-sized ::after, is left to keyboard focus alone
                className="peer block w-full text-left after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent-ink"
            >
                <span className="flex items-start justify-between gap-3">
                    <span className="min-w-0">
                        <span className="flex items-center gap-2">
                            <span aria-hidden="true" className={`h-2.5 w-2.5 shrink-0 rounded-full ${FAMILY_DOT[family]}`} />
                            <span id={nameId} className="font-bold text-ink">{names.name}</span>
                        </span>
                        {/* The full name teaches the abbreviation; the dot already shows the family, so screen readers get it in words */}
                        <span className="mt-0.5 block text-[13px] text-ink-3">
                            {names.full}<span className="sr-only">, {t.families[family]}</span>
                        </span>
                    </span>
                    {/* A lean that hasn't beaten normal odds keeps its glyph but not its colour, so it can't outrank the verdict below */}
                    <span id={stanceId} className="shrink-0"><StanceBadge stance={stance.stance} muted={noise} /></span>
                </span>
                <span id={whyId} className="mt-2 block text-[15px] leading-snug text-ink-2">{why}</span>
            </button>

            {/* The record: verdict in words, then the bar against normal odds, then the numbers.
                "About the same" is one line with no bar: five near-identical bars said nothing the words didn't */}
            <div className="mt-3 text-[13px] text-ink-3">
                {verdict && verdict !== 'same' && (
                    <>
                        <p id={verdictId} className="font-semibold text-ink-2">{t.record.verdict[verdict]}{noise && t.record.tail[verdict as 'worse']}</p>
                        <div className="mt-1.5"><RecordBar hit={hit} baseline={baseline!} n={record.scored} /></div>
                    </>
                )}
                <div className={`flex flex-wrap items-center justify-between gap-x-3 gap-y-1 ${verdict === 'same' ? '' : 'mt-1.5'}`}>
                    {verdict ? (
                        // Inline, not flex: the ⓘ follows the last word instead of drifting to the far edge when the line wraps
                        <span>
                            {verdict === 'same'
                                ? <><span id={verdictId} className="font-semibold text-ink-2">{t.record.verdict.same}{noise && sayNoise && t.record.tail.same}</span> · {t.record.right(fmt.share(hit))} · {t.record.signals(record.scored)} · </>
                                : <span>{t.record.right(fmt.share(hit))} · {t.record.signals(record.scored)} · </span>}
                            {/* nowrap: the ⓘ travels with "normal odds 50%" instead of landing alone on the next line (Greek, phones) */}
                            <span className="whitespace-nowrap">
                            {t.record.baseline(fmt.share(baseline!))}
                            {/* Above the toggle's overlay, so it opens the definition instead of switching the chart */}
                            <button
                                type="button"
                                onClick={() => setOddsOpen(o => !o)}
                                aria-expanded={oddsOpen}
                                aria-controls={oddsId}
                                aria-label={t.record.whatIsNormal(names.name)}
                                title={t.record.whatIsNormal(names.name)}
                                className="relative -my-1 ml-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full align-middle text-ink-3 transition-colors hover:bg-surface-2 hover:text-ink"
                            >
                                <Info size={14} aria-hidden="true" />
                            </button>
                            </span>
                        </span>
                    ) : (
                        <span id={verdictId}>{t.record.tooFew(record.scored)}</span>
                    )}
                    {/* aria-pressed already says which card is shown; the words are for sighted users */}
                    {selected ? (
                        <span aria-hidden="true" className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-2.5 py-0.5 font-semibold text-accent-ink">
                            <LineChart size={13} aria-hidden="true" />{t.overview.shownOnChart}
                        </span>
                    ) : (
                        <span aria-hidden="true" className="hidden py-0.5 font-semibold text-ink-2 group-hover:inline [.peer:focus-visible~*_&]:inline">
                            {t.overview.showOnChart}
                        </span>
                    )}
                </div>
                {verdict && <p id={oddsId} hidden={!oddsOpen} className="mt-1.5 max-w-[60ch] text-ink-2">{t.overview.normalOdds}</p>}
            </div>
        </div>
    );
};
