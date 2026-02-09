import { motion } from 'framer-motion';
import { TrendingUp, Upload, LineChart, Key, RefreshCw, Star, List } from 'lucide-react';
import type { IndicatorData } from '../../types';
import { ExportButton } from '../UI/ExportButton';
import { StockSearch } from '../UI/StockSearch';

interface HeaderProps {
    fileName: string | null;
    stockName: string | null;
    data: IndicatorData[];
    onImportClick: () => void;
    onSelectSymbol: (symbol: string, name: string) => void;
    onApiKeyClick: () => void;
    onRefresh: () => void;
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
    onImportClick,
    onSelectSymbol,
    onApiKeyClick,
    onRefresh,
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
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                        <LineChart size={22} className="text-white" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-medium text-slate-400">Financial Dashboard</span>
                        {displayName && (
                            <div className="flex items-center gap-2">
                                <span className="text-lg font-bold text-white">{displayName}</span>
                                {onToggleWatchlist && (
                                    <button
                                        onClick={onToggleWatchlist}
                                        className={`p-1 rounded-full transition-colors ${isInWatchlist
                                                ? 'text-yellow-400 hover:text-yellow-300'
                                                : 'text-slate-600 hover:text-slate-400'
                                            }`}
                                        title={isInWatchlist ? "Remove from Watchlist" : "Add to Watchlist"}
                                    >
                                        <Star size={16} fill={isInWatchlist ? "currentColor" : "none"} />
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                </motion.div>

                {/* Stock Search */}
                <StockSearch onSelectSymbol={onSelectSymbol} isLoading={isLoading} />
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
                            ${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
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
                            <TrendingUp size={14} className={!isPositive ? 'rotate-180' : ''} />
                            <span className="text-sm font-semibold font-mono">
                                {isPositive ? '+' : ''}{change.toFixed(2)}%
                            </span>
                        </motion.div>
                    </div>

                    <div className="h-8 w-px bg-slate-700" />

                    <div className="flex gap-4 text-sm">
                        <div className="flex flex-col items-center">
                            <span className="text-slate-500 text-xs">OPEN</span>
                            <span className="text-price text-slate-300">${latestData.open.toFixed(2)}</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <span className="text-slate-500 text-xs">HIGH</span>
                            <span className="text-price text-emerald-400">${latestData.high.toFixed(2)}</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <span className="text-slate-500 text-xs">LOW</span>
                            <span className="text-price text-red-400">${latestData.low.toFixed(2)}</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <span className="text-slate-500 text-xs">VOL</span>
                            <span className="text-price text-slate-300">
                                {(latestData.volume / 1000000).toFixed(1)}M
                            </span>
                        </div>
                    </div>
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
                {data.length > 0 && (
                    <motion.button
                        onClick={onRefresh}
                        className="p-2 rounded-lg bg-slate-700/50 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors border border-slate-600/50"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        title="Refresh Data"
                        disabled={isLoading}
                    >
                        <RefreshCw size={18} className={isLoading ? 'animate-spin' : ''} />
                    </motion.button>
                )}

                {/* API Key Button */}
                <motion.button
                    onClick={onApiKeyClick}
                    className={`p-2 rounded-lg transition-colors border ${hasApiKey
                            ? 'bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 border-emerald-500/30'
                            : 'bg-amber-500/20 hover:bg-amber-500/30 text-amber-400 border-amber-500/30'
                        }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    title={hasApiKey ? 'API Key Configured' : 'Set API Key'}
                >
                    <Key size={18} />
                </motion.button>

                {/* Watchlist Button */}
                {onOpenWatchlist && (
                    <motion.button
                        onClick={onOpenWatchlist}
                        className="p-2 rounded-lg bg-slate-700/50 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors border border-slate-600/50"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        title="Open Watchlist"
                    >
                        <List size={18} />
                    </motion.button>
                )}

                {data.length > 0 && (
                    <ExportButton data={data} />
                )}

                <motion.button
                    onClick={onImportClick}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-200"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                >
                    <Upload size={18} />
                    <span>CSV</span>
                </motion.button>
            </motion.div>
        </header>
    );
};
