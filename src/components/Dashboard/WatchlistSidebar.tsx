import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, TrendingUp, Loader2, ArrowRight } from 'lucide-react';
import { getQuote, type StockQuote } from '../../services/twelveDataApi';

interface WatchlistSidebarProps {
    isOpen: boolean;
    onClose: () => void;
    onSelectSymbol: (symbol: string) => void;
    watchlist: string[];
    onRemoveFromWatchlist: (symbol: string) => void;
}

export const WatchlistSidebar: React.FC<WatchlistSidebarProps> = ({
    isOpen,
    onClose,
    onSelectSymbol,
    watchlist,
    onRemoveFromWatchlist
}) => {
    const [quotes, setQuotes] = useState<Record<string, StockQuote | null>>({});
    const [isLoading, setIsLoading] = useState(false);

    // Fetch quotes for watchlist items
    useEffect(() => {
        const fetchQuotes = async () => {
            if (watchlist.length === 0) return;

            setIsLoading(true);
            const newQuotes: Record<string, StockQuote | null> = {};

            // Fetch in parallel
            await Promise.all(
                watchlist.map(async (symbol) => {
                    const quote = await getQuote(symbol);
                    newQuotes[symbol] = quote;
                })
            );

            setQuotes(newQuotes);
            setIsLoading(false);
        };

        if (isOpen) {
            fetchQuotes();
            // Refresh every minute if open
            const interval = setInterval(fetchQuotes, 60000);
            return () => clearInterval(interval);
        }
    }, [watchlist, isOpen]);

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[90]"
                    />

                    {/* Sidebar */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 20 }}
                        className="fixed right-0 top-0 bottom-0 w-80 bg-slate-900/95 backdrop-blur-xl border-l border-slate-700/50 shadow-2xl z-[100] flex flex-col"
                    >
                        {/* Header */}
                        <div className="p-4 border-b border-slate-700/50 flex items-center justify-between">
                            <h2 className="text-lg font-bold text-white flex items-center gap-2">
                                <span>My Watchlist</span>
                                <span className="text-xs font-normal text-slate-400 bg-slate-800 px-2 py-0.5 rounded-full">
                                    {watchlist.length}
                                </span>
                            </h2>
                            <button
                                onClick={onClose}
                                className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="flex-1 overflow-y-auto p-2 space-y-2">
                            {watchlist.length === 0 ? (
                                <div className="text-center py-10 px-4">
                                    <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center mx-auto mb-3">
                                        <TrendingUp className="text-slate-500" />
                                    </div>
                                    <p className="text-slate-300 font-medium">Your watchlist is empty</p>
                                    <p className="text-slate-500 text-sm mt-1">
                                        Search for stocks and click the star icon to add them here.
                                    </p>
                                </div>
                            ) : (
                                watchlist.map((symbol) => {
                                    const quote = quotes[symbol];
                                    const isUp = quote && quote.change >= 0;

                                    return (
                                        <motion.div
                                            key={symbol}
                                            layout
                                            className="group relative p-3 rounded-xl bg-slate-800/30 hover:bg-slate-800/60 border border-slate-700/30 hover:border-slate-600 transition-all cursor-pointer"
                                            onClick={() => {
                                                onSelectSymbol(symbol);
                                                if (window.innerWidth < 768) onClose();
                                            }}
                                        >
                                            <div className="flex items-center justify-between mb-1">
                                                <span className="font-bold text-white">{symbol}</span>
                                                {quote ? (
                                                    <span className={`text-sm font-mono font-medium ${isUp ? 'text-emerald-400' : 'text-red-400'}`}>
                                                        {isUp ? '+' : ''}{quote.percent_change.toFixed(2)}%
                                                    </span>
                                                ) : isLoading ? (
                                                    <Loader2 size={12} className="animate-spin text-slate-500" />
                                                ) : null}
                                            </div>

                                            <div className="flex items-center justify-between">
                                                <div className="text-xs text-slate-400 truncate max-w-[120px]">
                                                    {quote?.name || 'Loading...'}
                                                </div>
                                                {quote && (
                                                    <span className="text-sm font-bold text-slate-200">
                                                        ${quote.close.toFixed(2)}
                                                    </span>
                                                )}
                                            </div>

                                            {/* Remove Button (visible on hover) */}
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    onRemoveFromWatchlist(symbol);
                                                }}
                                                className="absolute top-2 right-2 p-1.5 rounded-lg bg-red-500/10 text-red-400 opacity-0 group-hover:opacity-100 hover:bg-red-500/20 transition-all"
                                                title="Remove from watchlist"
                                            >
                                                <Trash2 size={14} />
                                            </button>

                                            {/* Arrow (visible on hover) */}
                                            <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-all text-blue-400">
                                                <ArrowRight size={14} />
                                            </div>
                                        </motion.div>
                                    );
                                })
                            )}
                        </div>

                        {/* Footer */}
                        {watchlist.length > 0 && (
                            <div className="p-4 border-t border-slate-700/50 bg-slate-900/50">
                                <p className="text-xs text-center text-slate-500">
                                    Data provided by Twelve Data
                                </p>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};
