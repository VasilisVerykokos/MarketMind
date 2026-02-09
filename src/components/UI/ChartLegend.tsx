import { motion } from 'framer-motion';
import type { ChartVisibility } from '../../types';

interface ChartLegendProps {
    visibility: ChartVisibility;
    onToggle: (key: keyof ChartVisibility) => void;
}

const legendSections = [
    {
        title: 'Moving Averages',
        items: [
            { key: 'sma' as const, label: 'SMA (20)', color: '#f97316' },
            { key: 'wma' as const, label: 'WMA (20)', color: '#06b6d4' },
            { key: 'ema' as const, label: 'EMA (12)', color: '#a855f7' },
        ]
    },
    {
        title: 'Bands',
        items: [
            { key: 'bollinger' as const, label: 'Bollinger', color: '#ec4899' },
            { key: 'envelopes' as const, label: 'Envelopes', color: '#84cc16' },
        ]
    },
    {
        title: 'Oscillators',
        items: [
            { key: 'rsi' as const, label: 'RSI', color: '#a855f7' },
            { key: 'macd' as const, label: 'MACD', color: '#3b82f6' },
            { key: 'pmo' as const, label: 'PMO', color: '#06b6d4' },
            { key: 'ppo' as const, label: 'PPO', color: '#ec4899' },
            { key: 'roc' as const, label: 'ROC', color: '#84cc16' },
            { key: 'williamsR' as const, label: '%R', color: '#f59e0b' },
            { key: 'stochastic' as const, label: 'Stoch', color: '#3b82f6' },
            { key: 'obv' as const, label: 'OBV', color: '#22c55e' },
        ]
    },
    {
        title: 'Other',
        items: [
            { key: 'signals' as const, label: 'Signals', color: '#22c55e' },
        ]
    }
];

export const ChartLegend: React.FC<ChartLegendProps> = ({ visibility, onToggle }) => {
    return (
        <motion.div
            className="flex items-center gap-2.5 px-2.5 py-1 bg-slate-800/50 backdrop-blur-sm rounded-md border border-slate-700/50"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
        >
            {legendSections.map((section, sectionIdx) => (
                <div key={section.title} className="flex items-center gap-2">
                    {sectionIdx > 0 && <div className="w-px h-3.5 bg-slate-700" />}
                    <div className="flex items-center gap-1">
                        {section.items.map((item) => (
                            <motion.button
                                key={item.key}
                                onClick={() => onToggle(item.key)}
                                className={`flex items-center gap-1 px-1.5 py-0.5 rounded text-[11px] font-medium transition-all ${visibility[item.key]
                                        ? 'bg-slate-700/50 text-slate-200 hover:bg-slate-700'
                                        : 'text-slate-500 hover:text-slate-400'
                                    }`}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <div
                                    className="w-1.5 h-1.5 rounded-full"
                                    style={{ backgroundColor: visibility[item.key] ? item.color : '#475569' }}
                                />
                                <span>{item.label}</span>
                            </motion.button>
                        ))}
                    </div>
                </div>
            ))}
        </motion.div>
    );
};
