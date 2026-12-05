import { useId, useRef } from 'react';
import { RANGE_KEYS, rangeAvailable, type RangeKey } from '../../utils/dateRange';
import { useI18n } from '../../i18n';

interface RangePillsProps {
    rows: ReadonlyArray<{ date: string }>;
    value: RangeKey;
    onChange: (key: RangeKey) => void;
}

/** Calendar date-range control shared by every tab: a radio group, so one Tab stop and arrow keys to choose. */
export const RangePills: React.FC<RangePillsProps> = ({ rows, value, onChange }) => {
    const { t } = useI18n();
    const whyId = useId();
    const groupRef = useRef<HTMLDivElement>(null);
    const available = RANGE_KEYS.filter(k => rangeAvailable(rows, k));

    const onKeyDown = (e: React.KeyboardEvent) => {
        const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        const edge = e.key === 'Home' ? available[0] : e.key === 'End' ? available[available.length - 1] : undefined;
        if (step === undefined && edge === undefined) return;
        e.preventDefault();
        // Arrows skip ranges too long for the data and wrap around
        const i = available.indexOf(value);
        const next = edge ?? available[(i + step! + available.length) % available.length];
        if (!next) return;
        onChange(next);
        groupRef.current?.querySelector<HTMLElement>(`[data-range="${next}"]`)?.focus();
    };

    return (
        <div ref={groupRef} role="radiogroup" aria-label={t.range.label} onKeyDown={onKeyDown} className="inline-flex rounded-full bg-surface-2 p-1">
            <span id={whyId} className="sr-only">{t.range.tooShort}</span>
            {RANGE_KEYS.map(key => {
                const ok = available.includes(key);
                const active = key === value;
                return (
                    <button
                        key={key}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        data-range={key}
                        tabIndex={active ? 0 : -1}
                        // aria-disabled, not disabled: a screen reader still lists it and its reason
                        aria-disabled={!ok || undefined}
                        aria-describedby={ok ? undefined : whyId}
                        title={ok ? t.range.titles[key] : t.range.tooShort}
                        onClick={() => ok && onChange(key)}
                        className={`min-w-[44px] rounded-full px-3 py-1.5 text-[13px] font-semibold transition-colors ${active
                            ? 'bg-surface text-ink shadow-card'
                            : ok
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
