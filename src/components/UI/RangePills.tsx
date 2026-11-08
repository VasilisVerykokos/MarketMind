import { useId } from 'react';
import { RANGE_KEYS, rangeAvailable, type RangeKey } from '../../utils/dateRange';
import { useI18n } from '../../i18n';

interface RangePillsProps {
    rows: ReadonlyArray<{ date: string }>;
    value: RangeKey;
    onChange: (key: RangeKey) => void;
}

/** Calendar date-range control shared by every tab. */
export const RangePills: React.FC<RangePillsProps> = ({ rows, value, onChange }) => {
    const { t } = useI18n();
    const whyId = useId();
    return (
        <div role="group" aria-label={t.range.label} className="inline-flex rounded-full bg-surface-2 p-1">
            <span id={whyId} className="sr-only">{t.range.tooShort}</span>
            {RANGE_KEYS.map(key => {
                const available = rangeAvailable(rows, key);
                const active = key === value;
                return (
                    <button
                        key={key}
                        type="button"
                        // aria-disabled, not disabled: it stays focusable so a screen reader can reach the reason
                        aria-disabled={!available || undefined}
                        aria-describedby={available ? undefined : whyId}
                        aria-pressed={active}
                        title={available ? t.range.titles[key] : t.range.tooShort}
                        onClick={() => available && onChange(key)}
                        className={`min-w-[44px] rounded-full px-3 py-1.5 text-[13px] font-semibold transition-colors ${active
                            ? 'bg-surface text-ink shadow-card'
                            : available
                                ? 'text-ink-2 hover:text-ink'
                                : 'cursor-not-allowed text-ink-3/50'
                            }`}
                    >
                        {t.range.presets[key]}
                    </button>
                );
            })}
        </div>
    );
};
