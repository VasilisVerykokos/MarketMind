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

// ink-2, not ink: in dark mode an ink fill is near-white and became the brightest thing on the tab
const chip = (on: boolean) =>
    `inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[13px] font-semibold transition-colors ${on ? 'bg-ink-2 text-bg' : 'bg-surface-2 text-ink-2 hover:text-ink'}`;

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
                            <svg width="16" height="6" aria-hidden="true">
                                <line x1="1" y1="3" x2="15" y2="3" stroke={c(SERIES_STYLE[key].color)} strokeWidth="2.5" strokeDasharray={SERIES_STYLE[key].dash} strokeLinecap="round" />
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
