import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, TrendingUp, Loader2, ArrowRight } from 'lucide-react';
import { getQuote, type StockQuote } from '../../services/twelveDataApi';
import { useDialog } from '../../hooks/useDialog';

interface WatchlistSidebarProps {
    isOpen: boolean;
    onClose: () => void;
    onSelectSymbol: (symbol: string, name?: string) => void;
    watchlist: string[];
    onRemoveFromWatchlist: (symbol: string) => void;
    onRestoreToWatchlist: (symbol: string, index: number) => void;
}

// Every quote costs one API call per symbol; the free plan allows 800 a day.
const QUOTE_REFRESH_MS = 5 * 60 * 1000;

export const WatchlistSidebar: React.FC<WatchlistSidebarProps> = ({
    isOpen,
    onClose,
    onSelectSymbol,
    watchlist,
    onRemoveFromWatchlist,
    onRestoreToWatchlist
}) => {
    const [quotes, setQuotes] = useState<Record<string, StockQuote | null>>({});
    const [isLoading, setIsLoading] = useState(false);
    const [lastRemoved, setLastRemoved] = useState<{ symbol: string; index: number } | null>(null);
    const dialogRef = useDialog<HTMLDivElement>(isOpen, onClose);

    // Fetch quotes for watchlist items while the drawer is open
    useEffect(() => {
        if (!isOpen || watchlist.length === 0) return;
        let cancelled = false;

        const fetchQuotes = async () => {
            setIsLoading(true);
            const entries = await Promise.all(
                watchlist.map(async (symbol) => [symbol, await getQuote(symbol)] as const)
            );
            if (cancelled) return;
            setQuotes(Object.fromEntries(entries));
            setIsLoading(false);
        };

        fetchQuotes();
        const interval = setInterval(fetchQuotes, QUOTE_REFRESH_MS);
        return () => {
            cancelled = true;
            clearInterval(interval);
        };
    }, [watchlist, isOpen]);

    const handleRemove = (symbol: string) => {
        setLastRemoved({ symbol, index: watchlist.indexOf(symbol) });
        onRemoveFromWatchlist(symbol);
    };

    const handleClose = () => {
        setLastRemoved(null);
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={handleClose}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[90]"
                    />

                    {/* Sidebar */}
                    <motion.div
                        ref={dialogRef}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="watchlist-title"
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 20 }}
                        className="fixed right-0 top-0 bottom-0 w-80 max-w-full bg-slate-900/95 backdrop-blur-xl border-l border-slate-700/50 shadow-2xl z-[100] flex flex-col"
                    >
                        {/* Header */}
                        <div className="p-4 border-b border-slate-700/50 flex items-center justify-between">
                            <h2 id="watchlist-title" className="text-lg font-bold text-white flex items-center gap-2">
                                <span>My Watchlist</span>
                                <span className="text-xs font-normal text-slate-300 bg-slate-800 px-2 py-0.5 rounded-full">
                                    {watchlist.length}
                                    <span className="sr-only"> symbols</span>
                                </span>
                            </h2>
                            <button
                                type="button"
                                onClick={handleClose}
                                aria-label="Close watchlist"
                                className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Undo removal */}
                        <div aria-live="polite">
                            {lastRemoved && !watchlist.includes(lastRemoved.symbol) && (
                                <div className="mx-2 mt-2 flex items-center justify-between gap-3 rounded-lg bg-slate-800 px-3 py-2 text-sm text-slate-200">
                                    <span>Removed {lastRemoved.symbol}</span>
                                    {/* Focus lands here so it isn't lost with the removed row */}
                                    <button
                                        type="button"
                                        autoFocus
                                        onClick={() => {
                                            onRestoreToWatchlist(lastRemoved.symbol, lastRemoved.index);
                                            setLastRemoved(null);
                                        }}
                                        className="font-semibold text-blue-300 hover:text-blue-200 underline underline-offset-2"
                                    >
                                        Undo
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Content */}
                        <div className="flex-1 overflow-y-auto p-2">
                            {watchlist.length === 0 ? (
                                <div className="text-center py-10 px-4">
                                    <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center mx-auto mb-3" aria-hidden="true">
                                        <TrendingUp className="text-slate-400" />
                                    </div>
                                    <p className="text-slate-300 font-medium">Your watchlist is empty</p>
                                    <p className="text-slate-400 text-sm mt-1">
                                        Load a stock with the search, then click the star next to its name to add it here.
                                    </p>
                                </div>
                            ) : (
                                <ul className="space-y-2">
                                    {watchlist.map((symbol) => {
                                        const quote = quotes[symbol];
                                        const isUp = quote && quote.change >= 0;
                                        const name = quote?.name;

                                        return (
                                            <motion.li key={symbol} layout className="group relative">
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        onSelectSymbol(symbol, name);
                                                        handleClose();
                                                    }}
                                                    className="w-full text-left p-3 pr-10 rounded-xl bg-slate-800/30 hover:bg-slate-800/60 border border-slate-700/30 hover:border-slate-600 transition-all"
                                                >
                                                    <span className="flex items-center justify-between mb-1">
                                                        <span className="font-bold text-white">{symbol}</span>
                                                        {quote ? (
                                                            <span className={`text-sm font-mono font-medium ${isUp ? 'text-emerald-400' : 'text-red-400'}`}>
                                                                {isUp ? '+' : ''}{quote.percent_change.toFixed(2)}%
                                                            </span>
                                                        ) : isLoading ? (
                                                            <Loader2 size={12} className="animate-spin text-slate-400" aria-label="Loading quote" />
                                                        ) : null}
                                                    </span>

                                                    <span className="flex items-center justify-between">
                                                        <span className="text-xs text-slate-400 truncate max-w-[120px]">
                                                            {name ?? (isLoading ? 'Loading…' : 'Quote unavailable')}
                                                        </span>
                                                        {quote && (
                                                            <span className="text-sm font-bold text-slate-200">
                                                                ${quote.close.toFixed(2)}
                                                            </span>
                                                        )}
                                                    </span>

                                                    <ArrowRight
                                                        size={14}
                                                        aria-hidden="true"
                                                        className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity text-blue-400"
                                                    />
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() => handleRemove(symbol)}
                                                    aria-label={`Remove ${symbol} from watchlist`}
                                                    title="Remove from watchlist"
                                                    className="absolute top-2 right-2 p-1.5 rounded-lg bg-red-500/10 text-red-400 opacity-0 group-hover:opacity-100 focus:opacity-100 hover:bg-red-500/20 transition-all"
                                                >
                                                    <Trash2 size={14} />
                                                </button>
                                            </motion.li>
                                        );
                                    })}
                                </ul>
                            )}
                        </div>

                        {/* Footer */}
                        {watchlist.length > 0 && (
                            <div className="p-4 border-t border-slate-700/50 bg-slate-900/50">
                                <p className="text-xs text-center text-slate-400">
                                    Data provided by Twelve Data · quotes refresh every 5 minutes
                                </p>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};
