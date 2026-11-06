import { motion } from 'framer-motion';
import { LineChart, CandlestickChart } from 'lucide-react';

interface ChartModeToggleProps {
    mode: 'line' | 'candlestick';
    onModeChange: (mode: 'line' | 'candlestick') => void;
}

const modes = [
    { value: 'line' as const, label: 'Line chart', Icon: LineChart },
    { value: 'candlestick' as const, label: 'Candlestick chart', Icon: CandlestickChart },
];

export const ChartModeToggle: React.FC<ChartModeToggleProps> = ({ mode, onModeChange }) => {
    return (
        <div role="group" aria-label="Chart type" className="flex items-center gap-1 p-1 rounded-lg bg-slate-800/50 border border-slate-700/50">
            {modes.map(({ value, label, Icon }) => (
                <button
                    type="button"
                    key={value}
                    onClick={() => onModeChange(value)}
                    aria-pressed={mode === value}
                    aria-label={label}
                    title={label}
                    className={`relative p-2 rounded-md transition-colors ${mode === value ? 'text-white' : 'text-slate-400 hover:text-slate-200'}`}
                >
                    {mode === value && (
                        <motion.div
                            layoutId="chartModeActive"
                            className="absolute inset-0 bg-blue-600/30 border border-blue-500/40 rounded-md"
                            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        />
                    )}
                    <Icon size={16} className="relative z-10" aria-hidden="true" />
                </button>
            ))}
        </div>
    );
};
