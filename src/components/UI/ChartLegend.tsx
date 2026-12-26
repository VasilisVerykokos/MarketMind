import { useId } from 'react';
import type { ChartVisibility } from '../../types';
import { SERIES_STYLE } from '../Dashboard/seriesStyle';
import { indicatorGroups } from './indicatorGroups';
import { useI18n } from '../../i18n';
import { useThemeColors } from '../../theme/useThemeColors';

interface ChartLegendProps {
    visibility: ChartVisibility;
    onToggle: (key: keyof ChartVisibility) => void;
    onReset?: () => void;
}

const chip = (on: boolean) =>
    `inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-sm font-semibold transition-colors ${on ? 'bg-accent text-on-accent' : 'bg-surface-2 text-ink-2 hover:text-ink'}`;

/** Indicator toggles; each swatch matches the line drawn on the chart (colour and dash). */
export const ChartLegend: React.FC<ChartLegendProps> = ({ visibility, onToggle, onReset }) => {
    const { t } = useI18n();
    const c = useThemeColors();
    // Unique per instance: on phones a second copy lives in the indicators sheet
    const uid = useId();
    return (
        <div role="group" aria-label={t.advanced.indicatorsLabel} className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {indicatorGroups(t.advanced.chips).map(section => (
                <div key={section.group} role="group" aria-labelledby={`${uid}-${section.group}`} className="flex flex-wrap items-center gap-1.5">
                    {/* Own line on phones, so a group's chips wrap together instead of stranding one */}
                    <span id={`${uid}-${section.group}`} className="w-full text-xs font-semibold text-ink-3 sm:mr-1 sm:w-auto">{t.advanced.groups[section.group]}</span>
                    {section.items.map(({ key, label }) => (
                        <button key={key} type="button" onClick={() => onToggle(key)} aria-pressed={visibility[key]} title={t.advanced.legend[key]} className={chip(visibility[key])}>
                            {/* On the sheet's own colour when chosen: the line colours fade on petrol */}
                            <svg width="20" height="10" aria-hidden="true" className={visibility[key] ? 'rounded-sm bg-surface' : ''}>
                                <line x1="3" y1="5" x2="17" y2="5" stroke={c(SERIES_STYLE[key].color)} strokeWidth="2.5" strokeDasharray={SERIES_STYLE[key].dash} strokeLinecap="round" />
                            </svg>
                            {label}
                        </button>
                    ))}
                </div>
            ))}
            {onReset && (
                // Phones: its own line under the last group, instead of floating mid-row
                <button type="button" onClick={onReset} className="h-8 text-sm font-semibold text-accent-ink hover:underline max-sm:w-full max-sm:text-left">
                    {t.advanced.resetChips}
                </button>
            )}
        </div>
    );
};
