import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Star, Loader2, ChevronRight } from 'lucide-react';
import { getQuote, parseListing, type StockQuote } from '../../services/twelveDataApi';
import { useDialog } from '../../hooks/useDialog';
import { useI18n } from '../../i18n';
import { Change } from '../UI/Change';
import { StockSearch } from '../UI/StockSearch';

interface WatchlistSidebarProps {
    isOpen: boolean;
    onClose: () => void;
    onSelectSymbol: (symbol: string, name?: string, mic?: string) => void;
    /** Entries are listing keys: "AAPL" or "SAP:XETR" (see listingKey). */
    watchlist: string[];
    onRemoveFromWatchlist: (symbol: string) => void;
    onRestoreToWatchlist: (symbol: string, index: number) => void;
    /** The stock on screen: a live listing (has a star), a sample or CSV (no star), or none. */
    current: 'live' | 'local' | 'none';
}

// Every quote costs one API call per symbol; the free plan allows 800 a day.
const QUOTE_REFRESH_MS = 5 * 60 * 1000;

export const WatchlistSidebar: React.FC<WatchlistSidebarProps> = ({
    isOpen,
    onClose,
    onSelectSymbol,
    watchlist,
    onRemoveFromWatchlist,
    onRestoreToWatchlist,
    current
}) => {
    const { t, fmt } = useI18n();
    const [quotes, setQuotes] = useState<Record<string, StockQuote | null>>({});
    const [isLoading, setIsLoading] = useState(false);
    const [lastRemoved, setLastRemoved] = useState<{ symbol: string; index: number } | null>(null);
    const dialogRef = useDialog<HTMLDivElement>(isOpen, onClose);

    useEffect(() => {
        if (!isOpen || watchlist.length === 0) return;
        let cancelled = false;

        const fetchQuotes = async () => {
            setIsLoading(true);
            const entries = await Promise.all(
                watchlist.map(async (key) => {
                    const { symbol, mic } = parseListing(key);
                    return [key, await getQuote(symbol, mic)] as const;
                })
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
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={handleClose}
                        className="fixed inset-0 z-[90] bg-black/40"
                    />

                    <motion.div
                        ref={dialogRef}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="watchlist-title"
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="fixed bottom-0 right-0 top-0 z-[100] flex w-[360px] max-w-full flex-col bg-surface shadow-pop"
                    >
                        <div className="flex items-center justify-between px-5 py-4">
                            <h2 id="watchlist-title" className="flex items-center gap-2 text-lg font-bold text-ink">
                                {t.watchlist.title}
                                {/* No "0": the empty state below already says so */}
                                {watchlist.length > 0 && (
                                    <span className="rounded-full bg-surface-2 px-2 py-0.5 text-xs font-semibold text-ink-2">
                                        {watchlist.length}<span className="sr-only"> {t.watchlist.symbols}</span>
                                    </span>
                                )}
                            </h2>
                            <button type="button" onClick={handleClose} aria-label={t.watchlist.close} className="rounded-full p-2 text-ink-3 transition-colors hover:bg-surface-2 hover:text-ink">
                                <X size={20} />
                            </button>
                        </div>

                        <div aria-live="polite">
                            {lastRemoved && !watchlist.includes(lastRemoved.symbol) && (
                                <div className="mx-4 mb-2 flex items-center justify-between gap-3 rounded-2xl bg-ink px-4 py-2.5 text-sm text-bg">
                                    <span>{t.watchlist.removed(parseListing(lastRemoved.symbol).symbol)}</span>
                                    {/* Focus lands here so it isn't lost with the removed row */}
                                    <button
                                        type="button"
                                        autoFocus
                                        onClick={() => {
                                            onRestoreToWatchlist(lastRemoved.symbol, lastRemoved.index);
                                            setLastRemoved(null);
                                        }}
                                        className="font-bold underline"
                                    >
                                        {t.watchlist.undo}
                                    </button>
                                </div>
                            )}
                        </div>

                        <div className="flex-1 overflow-y-auto px-3 pb-3">
                            {watchlist.length === 0 ? (
                                <div className="px-4 py-12 text-center">
                                    <Star className="mx-auto mb-3 text-ink-3" size={28} aria-hidden="true" />
                                    <p className="font-semibold text-ink">{t.watchlist.emptyTitle}</p>
                                    {/* Sample and CSV stocks have no star, so point to a stock that does */}
                                    <p className="mt-1 text-sm text-ink-3">{current === 'local' ? t.watchlist.emptyLocal : t.watchlist.emptyBody}</p>
                                    {current !== 'live' && (
                                        <div className="mt-5 text-left">
                                            <StockSearch
                                                onSelectSymbol={(symbol, name, mic) => {
                                                    onSelectSymbol(symbol, name, mic);
                                                    handleClose();
                                                }}
                                            />
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <ul className="divide-y divide-line">
                                    {watchlist.map((key) => {
                                        const { symbol, mic } = parseListing(key);
                                        const quote = quotes[key];
                                        const change = quote?.percent_change ?? 0;
                                        const name = quote?.name;

                                        return (
                                            <motion.li key={key} layout className="group relative">
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        onSelectSymbol(symbol, name, mic);
                                                        handleClose();
                                                    }}
                                                    className="flex w-full items-center gap-3 rounded-2xl px-2 py-3 pr-12 text-left transition-colors hover:bg-surface-2"
                                                >
                                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-xs font-bold text-accent-ink" aria-hidden="true">
                                                        {symbol.slice(0, 2)}
                                                    </span>
                                                    <span className="min-w-0 flex-1">
                                                        <span className="block font-bold text-ink">
                                                            {symbol}
                                                            {mic && <span className="ml-1.5 text-xs font-semibold text-ink-3">{mic}</span>}
                                                        </span>
                                                        <span className="block truncate text-[13px] text-ink-3">
                                                            {name ?? (isLoading ? t.watchlist.loading : t.watchlist.unavailable)}
                                                        </span>
                                                    </span>
                                                    <span className="shrink-0 text-right">
                                                        {quote ? (
                                                            <>
                                                                <span className="block font-semibold text-ink">{fmt.number(quote.close)}</span>
                                                                <span className="block text-[13px]"><Change value={change} /></span>
                                                            </>
                                                        ) : isLoading ? (
                                                            <Loader2 size={14} className="animate-spin text-ink-3" aria-label={t.watchlist.loadingQuote} />
                                                        ) : null}
                                                    </span>
                                                    <ChevronRight size={16} className="shrink-0 text-ink-3" aria-hidden="true" />
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() => handleRemove(key)}
                                                    aria-label={t.watchlist.remove(symbol)}
                                                    title={t.watchlist.remove(symbol)}
                                                    className="absolute right-0.5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-ink-3 opacity-0 transition-opacity hover:bg-down/10 hover:text-down focus:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
                                                >
                                                    <Trash2 size={16} aria-hidden="true" />
                                                </button>
                                            </motion.li>
                                        );
                                    })}
                                </ul>
                            )}
                        </div>

                        {watchlist.length > 0 && (
                            <p className="border-t border-line px-5 py-3 text-center text-xs text-ink-3">{t.watchlist.footer}</p>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};
