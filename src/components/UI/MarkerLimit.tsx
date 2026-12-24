import { useId, useState } from 'react';
import { useI18n } from '../../i18n';
import { MAX_MARKER_LIMIT } from '../../utils/chartScale';

interface MarkerLimitProps {
    /** How many of the latest signals the chart draws; null draws all of them. */
    value: number | null;
    onChange: (value: number | null) => void;
}

/** Lets the visitor choose how many signal markers the charts draw. */
export const MarkerLimit: React.FC<MarkerLimitProps> = ({ value, onChange }) => {
    const { t } = useI18n();
    const id = useId();
    // The box can be empty while typing; the limit only changes when it holds a valid number
    const [draft, setDraft] = useState(value === null ? '' : String(value));
    return (
        <div className="flex items-center gap-2 text-sm font-semibold text-ink-2">
            {/* nowrap: the Greek label broke onto two lines in the phone toolbar */}
            <label htmlFor={id} className="whitespace-nowrap">{t.markers.label}</label>
            <input
                id={id}
                type="number"
                inputMode="numeric"
                min={1}
                max={MAX_MARKER_LIMIT}
                value={draft}
                placeholder="—"
                onChange={e => {
                    setDraft(e.target.value);
                    const n = Math.floor(Number(e.target.value));
                    if (e.target.value !== '' && n >= 1) onChange(Math.min(n, MAX_MARKER_LIMIT));
                }}
                onBlur={() => setDraft(value === null ? '' : String(value))}
                className="h-9 w-[4.5rem] rounded-lg border border-field bg-surface px-3 text-center text-ink placeholder:text-ink-3"
            />
            <button
                type="button"
                aria-pressed={value === null}
                onClick={() => { setDraft(''); onChange(null); }}
                className={`h-9 rounded-lg px-3 transition-colors ${value === null ? 'bg-accent text-on-accent' : 'bg-surface-2 hover:text-ink'}`}
            >
                {t.markers.all}
            </button>
        </div>
    );
};
