import { motion } from 'framer-motion';
import { TrendingUp, Upload, LineChart, Key, RefreshCw, Star, List } from 'lucide-react';
import type { IndicatorData, SignalEvent } from '../../types';
import { ExportButton } from '../UI/ExportButton';
import { StockSearch } from '../UI/StockSearch';

interface HeaderProps {
    fileName: string | null;
    stockName: string | null;
    data: IndicatorData[];
    signals: SignalEvent[];
    onImportClick: () => void;
    onSelectSymbol: (symbol: string, name: string) => void;
    onApiKeyClick: () => void;
    onRefresh: () => void;
    onError: (message: string) => void;
    /** Refresh only applies to live (API) data, not imported files. */
    canRefresh?: boolean;
    isLoading?: boolean;
    hasApiKey?: boolean;
    isInWatchlist?: boolean;
    onToggleWatchlist?: () => void;
    onOpenWatchlist?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
    fileName,
    stockName,
    data,
    signals,
    onImportClick,
    onSelectSymbol,
    onApiKeyClick,
    onRefresh,
    onError,
    canRefresh,
    isLoading,
    hasApiKey,
    isInWatchlist,
    onToggleWatchlist,
    onOpenWatchlist
}) => {
    const latestData = data.length > 0 ? data[data.length - 1] : null;
    const previousData = data.length > 1 ? data[data.length - 2] : null;

    const price = latestData?.price ?? 0;
    const change = latestData && previousData
        ? ((latestData.price - previousData.price) / previousData.price) * 100
        : 0;
    const isPositive = change >= 0;

    // Extract symbol from filename or use stockName
    const displayName = stockName || (fileName
        ? fileName.replace(/^\d+-/, '').replace(/_.*$/, '').replace('.csv', '').toUpperCase()
        : null);

    return (
        <header className="glass-header h-16 px-4 flex items-center justify-between shrink-0 gap-4 relative z-50">
            {/* Left: Logo & Symbol */}
            <div className="flex items-center gap-4">
                <motion.div
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20" aria-hidden="true">
                        <LineChart size={22} className="text-white" />
                    </div>
                    <div className="flex flex-col">
                        <h1 className="text-sm font-medium text-slate-400 whitespace-nowrap">Financial Dashboard</h1>
                        {displayName && (
                            <div className="flex items-center gap-2">
                                <span className="text-lg font-bold text-white">{displayName}</span>
                                {onToggleWatchlist && (
                                    <button
                                        type="button"
                                        onClick={onToggleWatchlist}
                                        aria-pressed={!!isInWatchlist}
                                        aria-label={`Watch ${displayName}`}
                                        title={isInWatchlist ? 'Remove from watchlist' : 'Add to watchlist'}
                                        className={`p-1 rounded-full transition-colors ${isInWatchlist
                                                ? 'text-yellow-400 hover:text-yellow-300'
                                                : 'text-slate-400 hover:text-slate-200'
                                            }`}
                                    >
                                        <Star size={16} fill={isInWatchlist ? "currentColor" : "none"} aria-hidden="true" />
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                </motion.div>

                {/* Stock Search */}
                <StockSearch onSelectSymbol={onSelectSymbol} isLoading={isLoading} focusShortcut />
            </div>

            {/* Center: Price Display */}
            {latestData && (
                <motion.div
                    className="flex items-center gap-6"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                >
                    <div className="flex items-baseline gap-3">
                        <span className="text-3xl font-bold text-price text-white">
                            {/* USD prices: en-US separators to match every other number on screen */}
                            ${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                        <motion.div
                            className={`flex items-center gap-1 px-2 py-1 rounded-md ${isPositive
                                ? 'bg-emerald-500/20 text-emerald-400'
                                : 'bg-red-500/20 text-red-400'
                                }`}
                            initial={{ scale: 0.8 }}
                            animate={{ scale: 1 }}
                            key={change.toFixed(2)}
                        >
                            <TrendingUp size={14} className={!isPositive ? 'rotate-180' : ''} aria-hidden="true" />
                            <span className="text-sm font-semibold font-mono">
                                {isPositive ? '+' : ''}{change.toFixed(2)}%
                                <span className="sr-only"> since previous close</span>
                            </span>
                        </motion.div>
                    </div>

                    <div className="h-8 w-px bg-slate-700" aria-hidden="true" />

                    <dl className="flex gap-4 text-sm">
                        <div className="flex flex-col items-center">
                            <dt className="text-slate-400 text-xs">OPEN</dt>
                            <dd className="text-price text-slate-200">${latestData.open.toFixed(2)}</dd>
                        </div>
                        <div className="flex flex-col items-center">
                            <dt className="text-slate-400 text-xs">HIGH</dt>
                            <dd className="text-price text-slate-200">${latestData.high.toFixed(2)}</dd>
                        </div>
                        <div className="flex flex-col items-center">
                            <dt className="text-slate-400 text-xs">LOW</dt>
                            <dd className="text-price text-slate-200">${latestData.low.toFixed(2)}</dd>
                        </div>
                        <div className="flex flex-col items-center">
                            <dt className="text-slate-400 text-xs">VOL</dt>
                            <dd className="text-price text-slate-200">
                                {(latestData.volume / 1000000).toFixed(1)}M
                            </dd>
                        </div>
                    </dl>
                </motion.div>
            )}

            {/* Right: Actions */}
            <motion.div
                className="flex items-center gap-2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
            >
                {/* Refresh Button */}
                {canRefresh && data.length > 0 && (
                    <motion.button
                        type="button"
                        onClick={onRefresh}
                        className="p-2 rounded-lg bg-slate-700/50 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors border border-slate-600/50 disabled:opacity-60"
                        whileTap={{ scale: 0.95 }}
                        aria-label={displayName ? `Reload ${displayName} prices` : 'Reload prices'}
                        title="Reload prices"
                        disabled={isLoading}
                    >
                        <RefreshCw size={18} className={isLoading ? 'animate-spin' : ''} aria-hidden="true" />
                    </motion.button>
                )}

{/* API Key Button: text label on the empty screen, where first-time users need it;
                    icon-only once a chart fills the header */}
                <motion.button
                    type="button"
                    onClick={onApiKeyClick}
                    className={`flex items-center gap-2 p-2 rounded-lg transition-colors border ${hasApiKey
                            ? 'bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 border-emerald-500/30'
                            : 'bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border-amber-500/30'
                        } ${!hasApiKey && data.length === 0 ? 'pr-3' : ''}`}
                    whileTap={{ scale: 0.95 }}
                    aria-label={hasApiKey ? 'API key saved. Change API key' : data.length > 0 ? 'Add API key' : undefined}
                    title={hasApiKey ? 'API key saved. Click to change it' : 'Add a Twelve Data API key to load live prices'}
                >
                    <Key size={18} aria-hidden="true" />
                    {!hasApiKey && data.length === 0 && <span className="text-sm font-medium whitespace-nowrap">Add API key</span>}
                </motion.button>

                {/* Watchlist Button */}
                {onOpenWatchlist && (
                    <motion.button
                        type="button"
                        onClick={onOpenWatchlist}
                        className="p-2 rounded-lg bg-slate-700/50 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors border border-slate-600/50"
                        whileTap={{ scale: 0.95 }}
                        aria-label="Open watchlist"
                        title="Open watchlist"
                    >
                        <List size={18} aria-hidden="true" />
                    </motion.button>
                )}

                {data.length > 0 && (
                    <ExportButton data={data} signals={signals} onError={onError} />
                )}

                <motion.button
                    type="button"
                    onClick={onImportClick}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-200"
                    whileTap={{ scale: 0.98 }}
                    title="Import a CSV exported from Investing.com"
                >
                    <Upload size={18} aria-hidden="true" />
                    <span className="whitespace-nowrap">Import CSV</span>
                </motion.button>
            </motion.div>
        </header>
    );
};
