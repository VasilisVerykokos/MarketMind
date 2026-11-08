import { useId } from 'react';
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
            aria-describedby={`${fullId} ${whyId} ${hasRecord ? `${recordId} ` : ''}${verdictId}`}
            className={`w-full rounded-2xl p-4 text-left transition-colors ${selected ? 'bg-surface shadow-card ring-2 ring-accent' : 'bg-surface shadow-card hover:bg-surface-2/60'
                }`}
        >
            <span className="flex items-start justify-between gap-3">
                <span className="min-w-0">
                    {/* Wraps so a long Greek family name drops to its own line instead of running into the badge */}
                    <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                        <span className="flex items-center gap-2 whitespace-nowrap">
                            <span aria-hidden="true" className={`h-2.5 w-2.5 shrink-0 rounded-full ${FAMILY_DOT[family]}`} />
                            <span id={nameId} className="font-bold text-ink">{names.name}</span>
                        </span>
                        <span className="text-[13px] text-ink-3">{t.families[family]}</span>
                    </span>
                    <span id={fullId} className="sr-only">{names.full}</span>
                </span>
                <span id={stanceId} className="shrink-0"><StanceBadge stance={stance.stance} /></span>
            </span>
            <span id={whyId} className="mt-2 block text-[15px] leading-snug text-ink-2">{why}</span>
            {hasRecord && (
                <span id={recordId} className="mt-2 block text-[13px] text-ink-3">
                    {t.record.right(fmt.share(record.hits / record.scored))} · {t.record.baseline(fmt.share(baseline))} · {t.record.signals(record.scored)}
                </span>
            )}
            <span className="mt-1 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[13px] text-ink-3">
                <span id={verdictId} className={hasRecord ? 'font-semibold text-ink-2' : ''}>
                    {hasRecord
                        ? t.record.verdict[verdictFor(record.hits / record.scored, baseline)]
                        : t.record.tooFew(record.scored)}
                </span>
                <span className={`font-semibold ${selected ? 'text-accent-ink' : ''}`}>
                    {selected ? t.overview.shownOnChart : t.overview.showOnChart}
                </span>
            </span>
        </button>
    );
};
