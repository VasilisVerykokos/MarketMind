import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';

interface DateRangeSelectorProps {
    totalDays: number;
    selectedRange: number | null; // null = All
    onRangeChange: (days: number | null) => void;
}

const presets = [
    { label: '1M', days: 30 },
    { label: '3M', days: 90 },
    { label: '6M', days: 180 },
    { label: '1Y', days: 365 },
    { label: 'All', days: null },
];

export const DateRangeSelector: React.FC<DateRangeSelectorProps> = ({
    totalDays,
    selectedRange,
    onRangeChange
}) => {
    return (
        <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 text-slate-400 mr-1">
                <Calendar size={14} />
                <span className="text-xs font-medium">Range:</span>
            </div>

            <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-800/50 border border-slate-700/50">
                {presets.map((preset) => {
                    const isActive = selectedRange === preset.days;
                    const isDisabled = preset.days !== null && preset.days > totalDays;

                    return (
                        <motion.button
                            key={preset.label}
                            onClick={() => !isDisabled && onRangeChange(preset.days)}
                            className={`relative px-3 py-1 text-xs font-medium rounded-md transition-colors ${isDisabled
                                    ? 'text-slate-600 cursor-not-allowed'
                                    : isActive
                                        ? 'text-white'
                                        : 'text-slate-400 hover:text-slate-200'
                                }`}
                            whileHover={!isDisabled ? { scale: 1.05 } : {}}
                            whileTap={!isDisabled ? { scale: 0.95 } : {}}
                            disabled={isDisabled}
                        >
                            {isActive && (
                                <motion.div
                                    layoutId="dateRangeActive"
                                    className="absolute inset-0 bg-blue-600/30 border border-blue-500/40 rounded-md"
                                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                />
                            )}
                            <span className="relative z-10">{preset.label}</span>
                        </motion.button>
                    );
                })}
            </div>

            {selectedRange !== null && (
                <span className="text-xs text-slate-500 ml-2">
                    Last {selectedRange} days
                </span>
            )}
        </div>
    );
};
