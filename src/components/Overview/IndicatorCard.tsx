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
    return (
        <button
            type="button"
            onClick={onSelect}
            aria-pressed={selected}
            className={`w-full rounded-2xl p-4 text-left transition-colors ${selected ? 'bg-surface shadow-card ring-2 ring-accent' : 'bg-surface shadow-card hover:bg-surface-2/60'
                }`}
        >
            <span className="flex items-start justify-between gap-3">
                <span className="min-w-0">
                    <span className="flex items-center gap-2">
                        <span aria-hidden="true" className={`h-2.5 w-2.5 shrink-0 rounded-full ${FAMILY_DOT[family]}`} />
                        <span className="font-bold text-ink">{names.name}</span>
                        <span className="text-[13px] text-ink-3">{t.families[family]}</span>
                    </span>
                    <span className="sr-only">{names.full}</span>
                </span>
                <StanceBadge stance={stance.stance} />
            </span>
            <span className="mt-2 block text-[15px] leading-snug text-ink-2">{why}</span>
            {record.enough && record.baseline !== null && (
                <span className="mt-2 block text-[13px] text-ink-3">
                    {t.record.right(fmt.share(record.hits / record.scored))} · {t.record.baseline(fmt.share(record.baseline))} · {t.record.signals(record.scored)}
                </span>
            )}
            <span className="mt-1 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[13px] text-ink-3">
                <span className={record.enough && record.baseline !== null ? 'font-semibold text-ink-2' : ''}>
                    {record.enough && record.baseline !== null
                        ? t.record.verdict[verdictFor(record.hits / record.scored, record.baseline)]
                        : t.record.tooFew(record.scored)}
                </span>
                <span className={`font-semibold ${selected ? 'text-accent-ink' : ''}`}>
                    {selected ? t.overview.shownOnChart : t.overview.showOnChart}
                </span>
            </span>
        </button>
    );
};
