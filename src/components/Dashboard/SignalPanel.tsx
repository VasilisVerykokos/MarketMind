import { useState } from 'react';
import { motion } from 'framer-motion';
import type { SignalEvent } from '../../types';
import { useI18n } from '../../i18n';

interface SignalPanelProps {
    signals: SignalEvent[];
    hoveredSignalIndex: number | null;
    onHoverSignal: (index: number | null) => void;
    selectedSignal: SignalEvent | null;
    onSelectSignal: (signal: SignalEvent) => void;
    currency?: string | null;
}

// Below lg the feed sits under a tall chart, so it opens short instead of becoming a scroll trap
const PHONE_COUNT = 5;

export const SignalPanel: React.FC<SignalPanelProps> = ({
    signals,
    hoveredSignalIndex,
    onHoverSignal,
    selectedSignal,
    onSelectSignal,
    currency = null,
}) => {
    const { t, fmt, reason } = useI18n();
    const [showAll, setShowAll] = useState(false);
    // Newest first
    const recentSignals = [...signals].reverse();
    const extra = recentSignals.length - PHONE_COUNT;

    return (
        <aside className="flex flex-col overflow-hidden rounded-card bg-surface shadow-card lg:h-full" aria-labelledby="signal-feed-title">
            {/* The feed can hold 100+ buttons; keyboard users jump past it */}
            {recentSignals.length > 0 && (
                <button
                    type="button"
                    onClick={() => document.getElementById('signal-feed-end')?.focus()}
                    className="sr-only px-4 py-2 text-left text-sm font-semibold text-accent-ink focus:not-sr-only"
                >
                    {t.advanced.skipFeed}
                </button>
            )}
            <div className="flex items-baseline justify-between gap-3 border-b border-line px-4 py-3.5">
                <div>
                    <h2 id="signal-feed-title" className="text-sm font-bold text-ink">{t.advanced.feedTitle}</h2>
                    <p className="mt-0.5 text-xs text-ink-3">{t.advanced.feedHint}</p>
                </div>
                <span className="shrink-0 text-xs font-semibold text-ink-2" aria-live="polite">{t.advanced.feedCount(signals.length)}</span>
            </div>

            <div className="flex-1 lg:overflow-y-auto">
                {recentSignals.length > 0 ? (
                    <ul className="divide-y divide-line">
                        {recentSignals.map((signal, i) => {
                            const isBuy = signal.type === 'Buy';
                            const isSelected = selectedSignal?.index === signal.index && selectedSignal?.indicator === signal.indicator;
                            // With the year: "All" spans years, and "Mar 4" alone doesn't say which
                            const date = fmt.date(signal.date);
                            const label = isBuy ? t.advanced.buy : t.advanced.sell;
                            const text = reason(signal.reason);
                            return (
                                // Each row animates itself: inheriting variants from the list left later rows at opacity 0
                                <motion.li
                                    key={`${signal.index}-${signal.type}-${signal.indicator}-${signal.reason}`}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 0.15 }}
                                    className={i >= PHONE_COUNT && !showAll ? 'max-lg:hidden' : undefined}
                                >
                                    <button
                                        type="button"
                                        aria-pressed={isSelected}
                                        aria-label={t.advanced.signalLabel(label, date, fmt.price(signal.price, currency), text)}
                                        className={`signal-card w-full text-left ${hoveredSignalIndex === signal.index ? 'bg-surface-2' : ''} ${isSelected ? 'bg-surface-2 ring-2 ring-inset ring-accent-ink' : ''}`}
                                        onMouseEnter={() => onHoverSignal(signal.index)}
                                        onMouseLeave={() => onHoverSignal(null)}
                                        onFocus={() => onHoverSignal(signal.index)}
                                        onBlur={() => onHoverSignal(null)}
                                        onClick={() => onSelectSignal(signal)}
                                    >
                                        <span className="flex items-center justify-between gap-2">
                                            <span className={`text-sm font-bold ${isBuy ? 'text-up' : 'text-down'}`}>
                                                <span aria-hidden="true">{isBuy ? '▲' : '▼'} </span>{label}
                                            </span>
                                            <span className="text-xs font-semibold text-ink-3">{date}</span>
                                        </span>
                                        <span className="mt-1 flex items-baseline justify-between gap-3">
                                            <span className="text-sm text-ink-2">{text}</span>
                                            <span className="shrink-0 text-sm font-bold text-ink">{fmt.price(signal.price, currency)}</span>
                                        </span>
                                    </button>
                                </motion.li>
                            );
                        })}
                    </ul>
                ) : null}
                {extra > 0 && (
                    <button
                        type="button"
                        onClick={() => setShowAll(s => !s)}
                        aria-expanded={showAll}
                        className="h-11 w-full border-t border-line text-sm font-semibold text-ink transition-colors hover:bg-line lg:hidden"
                    >
                        {showAll ? t.advanced.feedShowLatest(PHONE_COUNT) : t.advanced.feedShowAll(recentSignals.length)}
                    </button>
                )}
                {recentSignals.length === 0 && (
                    <p className="px-4 py-8 text-center text-sm text-ink-3">{t.advanced.feedEmpty}</p>
                )}
            </div>
            <p id="signal-feed-end" tabIndex={-1} className="sr-only">{t.advanced.feedEnd}</p>
        </aside>
    );
};
