import { LineChart, CandlestickChart } from 'lucide-react';
import { useI18n } from '../../i18n';

interface ChartModeToggleProps {
    mode: 'line' | 'candlestick';
    onModeChange: (mode: 'line' | 'candlestick') => void;
}

export const ChartModeToggle: React.FC<ChartModeToggleProps> = ({ mode, onModeChange }) => {
    const { t } = useI18n();
    const modes = [
        { value: 'line' as const, label: t.advanced.line, Icon: LineChart },
        { value: 'candlestick' as const, label: t.advanced.candles, Icon: CandlestickChart },
    ];
    return (
        <div role="group" aria-label={t.advanced.chartType} className="inline-flex rounded-full bg-surface-2 p-1">
            {modes.map(({ value, label, Icon }) => (
                <button
                    type="button"
                    key={value}
                    onClick={() => onModeChange(value)}
                    aria-pressed={mode === value}
                    aria-label={label}
                    title={label}
                    className={`flex h-8 w-9 items-center justify-center rounded-full transition-colors ${mode === value ? 'bg-surface text-ink shadow-card' : 'text-ink-2 hover:text-ink'}`}
                >
                    <Icon size={16} aria-hidden="true" />
                </button>
            ))}
        </div>
    );
};
