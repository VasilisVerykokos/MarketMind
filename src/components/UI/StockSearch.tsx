import { useState, useCallback, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Loader2, Building2 } from 'lucide-react';
import { searchSymbol } from '../../services/twelveDataApi';
import type { SymbolSearchResult } from '../../services/twelveDataApi';

interface StockSearchProps {
    onSelectSymbol: (symbol: string, name: string) => void;
    isLoading?: boolean;
}

export const StockSearch: React.FC<StockSearchProps> = ({ onSelectSymbol, isLoading }) => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<SymbolSearchResult[]>([]);
    const [isSearching, setIsSearching] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    // Debounced search
    const handleSearch = useCallback(async (searchQuery: string) => {
        if (!searchQuery || searchQuery.length < 1) {
            setResults([]);
            return;
        }

        setIsSearching(true);
        try {
            const data = await searchSymbol(searchQuery);
            setResults(data);
        } catch (error) {
            console.error('Search error:', error);
            setResults([]);
        } finally {
            setIsSearching(false);
        }
    }, []);

    // Handle input change with debounce
    const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setQuery(value);
        setIsOpen(true);

        if (debounceRef.current) {
            clearTimeout(debounceRef.current);
        }

        debounceRef.current = setTimeout(() => {
            handleSearch(value);
        }, 300);
    }, [handleSearch]);

    // Handle symbol selection
    const handleSelect = useCallback((result: SymbolSearchResult) => {
        setQuery(result.symbol);
        setIsOpen(false);
        setResults([]);
        onSelectSymbol(result.symbol, result.instrument_name);
    }, [onSelectSymbol]);

    // Handle keyboard navigation
    const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
        if (e.key === 'Escape') {
            setIsOpen(false);
            inputRef.current?.blur();
        } else if (e.key === 'Enter' && results.length > 0) {
            handleSelect(results[0]);
        }
    }, [results, handleSelect]);

    // Close on outside click
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Clear search
    const handleClear = useCallback(() => {
        setQuery('');
        setResults([]);
        setIsOpen(false);
        inputRef.current?.focus();
    }, []);

    return (
        <div ref={containerRef} className="relative">
            {/* Search Input */}
            <div className="relative flex items-center">
                <div className="absolute left-3 text-slate-400">
                    {isSearching || isLoading ? (
                        <Loader2 size={18} className="animate-spin" />
                    ) : (
                        <Search size={18} />
                    )}
                </div>

                <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={handleInputChange}
                    onFocus={() => query && setIsOpen(true)}
                    onKeyDown={handleKeyDown}
                    placeholder="Search stocks..."
                    className="w-64 pl-10 pr-10 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all"
                />

                {query && (
                    <button
                        onClick={handleClear}
                        className="absolute right-3 text-slate-400 hover:text-white transition-colors"
                    >
                        <X size={16} />
                    </button>
                )}
            </div>

            {/* Results Dropdown */}
            <AnimatePresence>
                {isOpen && results.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-0 right-0 mt-2 bg-slate-800/95 backdrop-blur-xl border border-slate-700/50 rounded-xl shadow-2xl z-[100] overflow-hidden max-h-80 overflow-y-auto"
                    >
                        {results.map((result, index) => (
                            <motion.button
                                key={`${result.symbol}-${result.exchange}`}
                                onClick={() => handleSelect(result)}
                                className="w-full px-4 py-3 flex items-center gap-3 hover:bg-slate-700/50 transition-colors text-left border-b border-slate-700/30 last:border-0"
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.03 }}
                            >
                                <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center shrink-0">
                                    <span className="text-blue-400 font-bold text-xs">
                                        {result.symbol.slice(0, 2)}
                                    </span>
                                </div>

                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2">
                                        <span className="font-bold text-white">{result.symbol}</span>
                                        <span className={`text-xs px-1.5 py-0.5 rounded ${result.instrument_type === 'Common Stock'
                                            ? 'bg-emerald-500/20 text-emerald-400'
                                            : 'bg-purple-500/20 text-purple-400'
                                            }`}>
                                            {result.instrument_type}
                                        </span>
                                    </div>
                                    <div className="text-sm text-slate-400 truncate">{result.instrument_name}</div>
                                    <div className="flex items-center gap-2 text-xs text-slate-500">
                                        <Building2 size={10} />
                                        <span>{result.exchange}</span>
                                        <span>•</span>
                                        <span>{result.country}</span>
                                    </div>
                                </div>
                            </motion.button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* No results state */}
            <AnimatePresence>
                {isOpen && query && !isSearching && results.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute top-full left-0 right-0 mt-2 p-4 bg-slate-800/95 backdrop-blur-xl border border-slate-700/50 rounded-xl shadow-2xl z-[100] text-center"
                    >
                        <p className="text-slate-400 text-sm">No stocks found for "{query}"</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
