import { motion } from 'framer-motion';
import { LineChart, CandlestickChart } from 'lucide-react';

interface ChartModeToggleProps {
    mode: 'line' | 'candlestick';
    onModeChange: (mode: 'line' | 'candlestick') => void;
}

export const ChartModeToggle: React.FC<ChartModeToggleProps> = ({ mode, onModeChange }) => {
    return (
        <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-800/50 border border-slate-700/50">
            <motion.button
                onClick={() => onModeChange('line')}
                className={`relative p-2 rounded-md transition-colors ${mode === 'line' ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                    }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                title="Line Chart"
            >
                {mode === 'line' && (
                    <motion.div
                        layoutId="chartModeActive"
                        className="absolute inset-0 bg-blue-600/30 border border-blue-500/40 rounded-md"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                )}
                <LineChart size={16} className="relative z-10" />
            </motion.button>

            <motion.button
                onClick={() => onModeChange('candlestick')}
                className={`relative p-2 rounded-md transition-colors ${mode === 'candlestick' ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                    }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                title="Candlestick Chart"
            >
                {mode === 'candlestick' && (
                    <motion.div
                        layoutId="chartModeActive"
                        className="absolute inset-0 bg-blue-600/30 border border-blue-500/40 rounded-md"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                )}
                <CandlestickChart size={16} className="relative z-10" />
            </motion.button>
        </div>
    );
};
