import type { ChartVisibility } from '../../types';
import { SERIES_STYLE } from '../Dashboard/seriesStyle';
import { useI18n } from '../../i18n';
import { useThemeColors } from '../../theme/useThemeColors';

interface ChartLegendProps {
    visibility: ChartVisibility;
    onToggle: (key: keyof ChartVisibility) => void;
}

type Key = keyof typeof SERIES_STYLE;
// Abbreviations stay as they are in both languages; the two plain words come from the dictionary
type Chips = { envelopes: string; stochastic: string };
const sections = (chips: Chips): { group: 'ma' | 'bands' | 'osc'; items: { key: Key; label: string }[] }[] => [
    { group: 'ma', items: [{ key: 'sma', label: 'SMA 20' }, { key: 'wma', label: 'WMA 20' }, { key: 'ema', label: 'EMA 12' }] },
    { group: 'bands', items: [{ key: 'bollinger', label: 'Bollinger' }, { key: 'envelopes', label: chips.envelopes }] },
    {
        group: 'osc', items: [
            { key: 'rsi', label: 'RSI' }, { key: 'macd', label: 'MACD' }, { key: 'pmo', label: 'PMO' }, { key: 'ppo', label: 'PPO' },
            { key: 'roc', label: 'ROC' }, { key: 'williamsR', label: '%R' }, { key: 'stochastic', label: chips.stochastic }, { key: 'obv', label: 'OBV' },
        ],
    },
];

const chip = (on: boolean) =>
    `inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[13px] font-semibold transition-colors ${on ? 'bg-ink text-bg' : 'bg-surface-2 text-ink-2 hover:text-ink'}`;

/** Indicator toggles; each swatch matches the line drawn on the chart (colour and dash). */
export const ChartLegend: React.FC<ChartLegendProps> = ({ visibility, onToggle }) => {
    const { t } = useI18n();
    const c = useThemeColors();
    return (
        <div role="group" aria-label={t.advanced.indicatorsLabel} className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {sections(t.advanced.chips).map(section => (
                <div key={section.group} role="group" aria-label={t.advanced.groups[section.group]} className="flex flex-wrap items-center gap-1.5">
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
            <button type="button" onClick={() => onToggle('signals')} aria-pressed={visibility.signals} title={t.advanced.legend.signals} className={chip(visibility.signals)}>
                <span aria-hidden="true" className="text-up">▲</span><span aria-hidden="true" className="-ml-1 text-down">▼</span>
                {t.advanced.signalsToggle}
            </button>
        </div>
    );
};
