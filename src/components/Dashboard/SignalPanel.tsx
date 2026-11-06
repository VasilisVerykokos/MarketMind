import { motion } from 'framer-motion';
import { ArrowUpCircle, ArrowDownCircle, Clock, DollarSign } from 'lucide-react';
import type { SignalEvent } from '../../types';

interface SignalPanelProps {
    signals: SignalEvent[];
    hoveredSignalIndex: number | null;
    onHoverSignal: (index: number | null) => void;
    selectedSignal: SignalEvent | null;
    onSelectSignal: (signal: SignalEvent) => void;
}

const formatSignalDate = (date: string) =>
    new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

export const SignalPanel: React.FC<SignalPanelProps> = ({
    signals,
    hoveredSignalIndex,
    onHoverSignal,
    selectedSignal,
    onSelectSignal
}) => {
    // Newest first
    const recentSignals = [...signals].reverse();

    return (
        <aside className="h-full flex flex-col gap-4 w-[320px]" aria-labelledby="signal-feed-title">
            {/* Feed Content */}
            <motion.div
                className="glass-card flex-1 flex flex-col overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
            >
                <div className="p-4 border-b border-slate-700/50 flex justify-between items-baseline gap-3">
                    <div>
                        <h2 id="signal-feed-title" className="text-sm font-semibold text-slate-200">
                            Signal Feed
                        </h2>
                        <p className="text-xs text-slate-400 mt-0.5">
                            Select a signal to mark it on the chart
                        </p>
                    </div>
                    <span className="text-xs font-mono text-slate-300 shrink-0" aria-live="polite">
                        {signals.length} {signals.length === 1 ? 'signal' : 'signals'}
                    </span>
                </div>

                <div className="flex-1 overflow-y-auto p-3">
                    {recentSignals.length > 0 ? (
                        <ul className="space-y-2">
                            {recentSignals.map((signal) => {
                                const isBuy = signal.type === 'Buy';
                                const isHovered = hoveredSignalIndex === signal.index;
                                const isSelected =
                                    selectedSignal?.index === signal.index && selectedSignal?.indicator === signal.indicator;
                                const date = formatSignalDate(signal.date);

                                return (
                                    // Each card animates itself: inheriting variants from the list made cards
                                    // added after the first render stay at opacity 0.
                                    <motion.li
                                        key={`${signal.index}-${signal.type}-${signal.indicator}-${signal.reason}`}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ duration: 0.15 }}
                                    >
                                        <button
                                            type="button"
                                            aria-pressed={isSelected}
                                            aria-label={`${signal.type} on ${date} at $${signal.price.toFixed(2)}: ${signal.reason}`}
                                            className={`signal-card w-full text-left ${isBuy ? 'signal-card-buy' : 'signal-card-sell'} ${isHovered ? 'ring-2 ring-blue-500/50' : ''
                                                } ${isSelected ? 'ring-2 ring-amber-500' : ''}`}
                                            onMouseEnter={() => onHoverSignal(signal.index)}
                                            onMouseLeave={() => onHoverSignal(null)}
                                            onFocus={() => onHoverSignal(signal.index)}
                                            onBlur={() => onHoverSignal(null)}
                                            onClick={() => onSelectSignal(signal)}
                                        >
                                            <span className="flex items-start justify-between mb-2">
                                                <span className="flex items-center gap-2">
                                                    {isBuy ? (
                                                        <span className="w-6 h-6 rounded bg-emerald-500/20 flex items-center justify-center" aria-hidden="true">
                                                            <ArrowUpCircle size={14} className="text-emerald-400" />
                                                        </span>
                                                    ) : (
                                                        <span className="w-6 h-6 rounded bg-red-500/20 flex items-center justify-center" aria-hidden="true">
                                                            <ArrowDownCircle size={14} className="text-red-400" />
                                                        </span>
                                                    )}
                                                    <span className={`text-sm font-bold ${isBuy ? 'text-emerald-400' : 'text-red-400'}`}>
                                                        {signal.type.toUpperCase()}
                                                    </span>
                                                </span>
                                                <span className="text-xs text-slate-400 font-mono flex items-center gap-1">
                                                    <Clock size={10} aria-hidden="true" />
                                                    {date}
                                                </span>
                                            </span>

                                            <span className="flex items-center justify-between gap-2">
                                                <span className="flex items-center gap-1 text-sm">
                                                    <DollarSign size={12} className="text-slate-400" aria-hidden="true" />
                                                    <span className="font-mono text-white font-semibold">
                                                        {signal.price.toFixed(2)}
                                                    </span>
                                                </span>
                                                <span className={`text-xs px-2 py-0.5 rounded text-right ${isBuy
                                                    ? 'bg-emerald-500/10 text-emerald-300'
                                                    : 'bg-red-500/10 text-red-300'
                                                    }`}>
                                                    {signal.reason}
                                                </span>
                                            </span>
                                        </button>
                                    </motion.li>
                                );
                            })}
                        </ul>
                    ) : (
                        <p className="text-center py-8 px-4 text-slate-400 text-sm">
                            No signals from the indicators you have on in this range. Turn on another indicator in the toolbar, or widen the date range.
                        </p>
                    )}
                </div>
            </motion.div>
        </aside>
    );
};
