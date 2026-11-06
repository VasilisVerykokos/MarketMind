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
            { key: 'sma' as const, label: 'SMA (20)', color: '#f97316', help: 'Simple moving average of the last 20 closes' },
            { key: 'wma' as const, label: 'WMA (20)', color: '#06b6d4', help: 'Weighted moving average of 20 closes; recent closes count more' },
            { key: 'ema' as const, label: 'EMA (12)', color: '#a855f7', help: 'Exponential moving average of 12 closes' },
        ]
    },
    {
        title: 'Bands',
        items: [
            { key: 'bollinger' as const, label: 'Bollinger', color: '#ec4899', help: 'Bollinger Bands: 20-period average ± 2 standard deviations' },
            { key: 'envelopes' as const, label: 'Envelopes', color: '#8b5cf6', help: 'Moving average envelopes: 20-period average ± 2.5%' },
        ]
    },
    {
        title: 'Oscillators',
        items: [
            { key: 'rsi' as const, label: 'RSI', color: '#a855f7', help: 'Relative Strength Index (14). Above 70 overbought, below 30 oversold' },
            { key: 'macd' as const, label: 'MACD', color: '#3b82f6', help: 'MACD (12, 26, 9): difference of two EMAs, with a signal line' },
            { key: 'pmo' as const, label: 'PMO', color: '#06b6d4', help: 'Price Momentum. Method A: SMA10 crossing SMA20 on price. Method B: T10-20 (SMA10 − SMA20) crossing zero' },
            { key: 'ppo' as const, label: 'PPO', color: '#ec4899', help: 'Percentage Price Oscillator: MACD expressed as a percentage of price' },
            { key: 'roc' as const, label: 'ROC', color: '#84cc16', help: 'Rate of change: % move over 12 periods' },
            { key: 'williamsR' as const, label: '%R', color: '#f59e0b', help: 'Williams %R (14). Above −20 overbought, below −80 oversold' },
            { key: 'stochastic' as const, label: 'Stoch', color: '#3b82f6', help: 'Stochastic %K (14, 3). Above 80 overbought, below 20 oversold' },
            { key: 'obv' as const, label: 'OBV', color: '#22c55e', help: 'On-balance volume: running volume total, signed by the day\'s price direction' },
        ]
    },
    {
        title: 'Other',
        items: [
            { key: 'signals' as const, label: 'Signals', color: '#22c55e', help: 'Show buy and sell markers on the chart' },
        ]
    }
];

export const ChartLegend: React.FC<ChartLegendProps> = ({ visibility, onToggle }) => {
    return (
        <motion.div
            role="group"
            aria-label="Chart indicators"
            className="flex items-center gap-2.5 px-2.5 py-1 bg-slate-800/50 backdrop-blur-sm rounded-md border border-slate-700/50"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
        >
            {legendSections.map((section, sectionIdx) => (
                <div key={section.title} role="group" aria-label={section.title} className="flex items-center gap-2">
                    {sectionIdx > 0 && <div className="w-px h-3.5 bg-slate-700" aria-hidden="true" />}
                    <div className="flex items-center gap-1">
                        {section.items.map((item) => (
                            <button
                                type="button"
                                key={item.key}
                                onClick={() => onToggle(item.key)}
                                aria-pressed={visibility[item.key]}
                                title={item.help}
                                className={`flex items-center gap-1 px-1.5 py-0.5 rounded text-[11px] font-medium transition-colors ${visibility[item.key]
                                        ? 'bg-slate-700/60 text-slate-100 hover:bg-slate-700'
                                        : 'text-slate-400 hover:text-slate-200'
                                    }`}
                            >
                                <span
                                    aria-hidden="true"
                                    className="w-1.5 h-1.5 rounded-full"
                                    style={{ backgroundColor: visibility[item.key] ? item.color : 'transparent', boxShadow: visibility[item.key] ? undefined : 'inset 0 0 0 1px #64748b' }}
                                />
                                <span>{item.label}</span>
                            </button>
                        ))}
                    </div>
                </div>
            ))}
        </motion.div>
    );
};
