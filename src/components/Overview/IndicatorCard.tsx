import { useId } from 'react';
import { LineChart } from 'lucide-react';
import { verdictFor, type CoreKey, type Family, type IndicatorStance, type TrackRecord } from '../../utils/read';
import { StanceBadge } from '../UI/StanceBadge';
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
}

/** The whole card toggles which indicator the chart shows. */
export const IndicatorCard: React.FC<IndicatorCardProps> = ({ indicator, family, stance, why, record, selected, onSelect }) => {
    const { t, fmt } = useI18n();
    const names = t.indicators[indicator];
    // Short name = indicator + stance; the explanation is announced as its description
    const uid = useId();
    const [nameId, stanceId, fullId, whyId, recordId, verdictId] = ['name', 'stance', 'full', 'why', 'record', 'verdict'].map(k => `${uid}-${k}`);
    const { baseline } = record;
    const hasRecord = record.enough && baseline !== null;
    return (
        <button
            type="button"
            onClick={onSelect}
            aria-pressed={selected}
            aria-labelledby={`${nameId} ${stanceId}`}
            aria-describedby={`${fullId} ${whyId} ${verdictId}${hasRecord ? ` ${recordId}` : ''}`}
            // Selected is a tint and a chip; the outline is left to keyboard focus alone
            className={`group w-full rounded-2xl bg-surface p-4 text-left shadow-card transition-colors ${selected ? '[background-image:linear-gradient(rgb(var(--accent)/0.08),rgb(var(--accent)/0.08))]' : 'hover:bg-surface-2/60'
                }`}
        >
            <span className="flex items-start justify-between gap-3">
                <span className="min-w-0">
                    <span className="flex items-center gap-2">
                        <span aria-hidden="true" className={`h-2.5 w-2.5 shrink-0 rounded-full ${FAMILY_DOT[family]}`} />
                        <span id={nameId} className="font-bold text-ink">{names.name}</span>
                    </span>
                    {/* The full name teaches the abbreviation; the dot already shows the family, so screen readers get it in words */}
                    <span id={fullId} className="mt-0.5 block text-[13px] text-ink-3">
                        {names.full}<span className="sr-only">, {t.families[family]}</span>
                    </span>
                </span>
                <span id={stanceId} className="shrink-0"><StanceBadge stance={stance.stance} /></span>
            </span>
            <span id={whyId} className="mt-2 block text-[15px] leading-snug text-ink-2">{why}</span>
            {/* One line: the verdict, then the numbers behind it */}
            <span className="mt-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-[13px] text-ink-3">
                <span>
                    <span id={verdictId} className={hasRecord ? 'font-semibold text-ink-2' : ''}>
                        {hasRecord
                            ? t.record.verdict[verdictFor(record.hits / record.scored, baseline, record.scored)]
                            : t.record.tooFew(record.scored)}
                    </span>
                    {hasRecord && (
                        <span id={recordId}>
                            {' · '}{t.record.right(fmt.share(record.hits / record.scored))} · {t.record.baseline(fmt.share(baseline))} · {t.record.signals(record.scored)}
                        </span>
                    )}
                </span>
                {/* aria-pressed already says which card is shown; the words are for sighted users */}
                {selected ? (
                    <span aria-hidden="true" className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-2.5 py-0.5 font-semibold text-accent-ink">
                        <LineChart size={13} aria-hidden="true" />{t.overview.shownOnChart}
                    </span>
                ) : (
                    <span aria-hidden="true" className="hidden font-semibold text-ink-2 group-hover:inline group-focus-visible:inline">
                        {t.overview.showOnChart}
                    </span>
                )}
            </span>
        </button>
    );
};
