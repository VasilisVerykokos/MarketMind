import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpCircle, ArrowDownCircle, Clock, DollarSign } from 'lucide-react';
import type { SignalEvent } from '../../types';

interface SignalPanelProps {
    signals: SignalEvent[];
    hoveredSignalIndex: number | null;
    onHoverSignal: (index: number | null) => void;
    selectedSignal: SignalEvent | null;
    onSelectSignal: (signal: SignalEvent) => void;
}

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            duration: 0.2
        }
    }
};

const cardVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { duration: 0.15 }
    }
};

export const SignalPanel: React.FC<SignalPanelProps> = ({
    signals,
    hoveredSignalIndex,
    onHoverSignal,
    selectedSignal,
    onSelectSignal
}) => {
    // Show ALL signals (reversed to show newest first)
    const recentSignals = [...signals].reverse();

    return (
        <aside className="h-full flex flex-col gap-4 w-[320px]">
            {/* Feed Content */}
            <motion.div
                className="glass-card flex-1 flex flex-col overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
            >
                <div className="p-4 border-b border-slate-700/50 flex justify-between items-center">
                    <div>
                        <h4 className="text-sm font-semibold text-slate-300">
                            Signal Feed
                        </h4>
                        <p className="text-xs text-slate-500 mt-0.5">
                            Click to view details • Hover to highlight
                        </p>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-3 space-y-2">
                    <AnimatePresence>
                        {recentSignals.length > 0 ? (
                            <motion.div
                                variants={containerVariants}
                                initial="hidden"
                                animate="visible"
                                className="space-y-2"
                            >
                                {recentSignals.map((signal) => {
                                    const isBuy = signal.type === 'Buy';
                                    const isHovered = hoveredSignalIndex === signal.index;

                                    return (
                                        <motion.div
                                            key={`${signal.index}-${signal.type}-${signal.indicator}`}
                                            variants={cardVariants}
                                            className={`signal-card ${isBuy ? 'signal-card-buy' : 'signal-card-sell'} ${isHovered ? 'ring-2 ring-blue-500/50' : ''
                                                } ${selectedSignal?.index === signal.index && selectedSignal?.indicator === signal.indicator ? 'ring-2 ring-amber-500' : ''}`}
                                            onMouseEnter={() => onHoverSignal(signal.index)}
                                            onMouseLeave={() => onHoverSignal(null)}
                                            onClick={() => onSelectSignal(signal)}
                                            whileHover={{ scale: 1.01 }}
                                            whileTap={{ scale: 0.98 }}
                                            style={{ cursor: 'pointer' }}
                                        >
                                            <div className="flex items-start justify-between mb-2">
                                                <div className="flex items-center gap-2">
                                                    {isBuy ? (
                                                        <div className="w-6 h-6 rounded bg-emerald-500/20 flex items-center justify-center">
                                                            <ArrowUpCircle size={14} className="text-emerald-400" />
                                                        </div>
                                                    ) : (
                                                        <div className="w-6 h-6 rounded bg-red-500/20 flex items-center justify-center">
                                                            <ArrowDownCircle size={14} className="text-red-400" />
                                                        </div>
                                                    )}
                                                    <span className={`text-sm font-bold ${isBuy ? 'text-emerald-400' : 'text-red-400'}`}>
                                                        {signal.type.toUpperCase()}
                                                    </span>
                                                </div>
                                                <span className="text-xs text-slate-500 font-mono flex items-center gap-1">
                                                    <Clock size={10} />
                                                    {new Date(signal.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                                </span>
                                            </div>

                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-1 text-sm">
                                                    <DollarSign size={12} className="text-slate-500" />
                                                    <span className="font-mono text-white font-semibold">
                                                        {signal.price.toFixed(2)}
                                                    </span>
                                                </div>
                                                <div className={`text-xs px-2 py-0.5 rounded ${isBuy
                                                    ? 'bg-emerald-500/10 text-emerald-400'
                                                    : 'bg-red-500/10 text-red-400'
                                                    }`}>
                                                    {signal.reason}
                                                </div>
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </motion.div>
                        ) : (
                            <div className="text-center py-8 text-slate-500 text-sm">No signals detected for current index</div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>
        </aside>
    );
};
