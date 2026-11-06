import { useState, useCallback, useRef, useEffect, useId } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Loader2, Building2 } from 'lucide-react';
import { searchSymbol } from '../../services/twelveDataApi';
import type { SymbolSearchResult } from '../../services/twelveDataApi';

interface StockSearchProps {
    onSelectSymbol: (symbol: string, name: string) => void;
    isLoading?: boolean;
    /** Focus the input when the containing dialog opens. */
    autoFocus?: boolean;
    /** Let "/" focus this input from anywhere on the page. */
    focusShortcut?: boolean;
}

const isTypingTarget = (el: Element | null) =>
    el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || (el as HTMLElement | null)?.isContentEditable;

export const StockSearch: React.FC<StockSearchProps> = ({ onSelectSymbol, isLoading, autoFocus, focusShortcut }) => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<SymbolSearchResult[]>([]);
    const [searchedQuery, setSearchedQuery] = useState('');
    const [searchError, setSearchError] = useState<string | null>(null);
    const [isSearching, setIsSearching] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);
    const inputRef = useRef<HTMLInputElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const requestIdRef = useRef(0);
    const listId = useId();
    const optionId = (index: number) => `${listId}-option-${index}`;

    // Debounced search; only the latest request may update the results.
    const handleSearch = useCallback(async (searchQuery: string) => {
        const requestId = ++requestIdRef.current;
        if (!searchQuery) {
            setResults([]);
            setSearchedQuery('');
            setSearchError(null);
            return;
        }

        setIsSearching(true);
        try {
            const data = await searchSymbol(searchQuery);
            if (requestId !== requestIdRef.current) return;
            setResults(data);
            setSearchError(null);
        } catch (error) {
            if (requestId !== requestIdRef.current) return;
            setResults([]);
            setSearchError(error instanceof Error ? error.message : 'Search failed. Try again.');
        } finally {
            if (requestId === requestIdRef.current) {
                setSearchedQuery(searchQuery);
                setActiveIndex(0);
                setIsSearching(false);
            }
        }
    }, []);

    const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setQuery(value);
        setIsOpen(true);

        if (debounceRef.current) {
            clearTimeout(debounceRef.current);
        }
        debounceRef.current = setTimeout(() => {
            handleSearch(value.trim());
        }, 300);
    }, [handleSearch]);

    const handleSelect = useCallback((result: SymbolSearchResult) => {
        setQuery(result.symbol);
        setIsOpen(false);
        setResults([]);
        onSelectSymbol(result.symbol, result.instrument_name);
    }, [onSelectSymbol]);

    const showResults = isOpen && results.length > 0;

    const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
        if (e.key === 'ArrowDown' && results.length > 0) {
            e.preventDefault();
            setIsOpen(true);
            setActiveIndex(i => (showResults ? (i + 1) % results.length : 0));
        } else if (e.key === 'ArrowUp' && results.length > 0) {
            e.preventDefault();
            setIsOpen(true);
            setActiveIndex(i => (i - 1 + results.length) % results.length);
        } else if (e.key === 'Enter' && showResults) {
            e.preventDefault();
            handleSelect(results[activeIndex]);
        } else if (e.key === 'Escape' && isOpen && query) {
            // Close the list first; a second Escape reaches any surrounding dialog.
            e.stopPropagation();
            setIsOpen(false);
        }
    }, [results, showResults, activeIndex, handleSelect, isOpen, query]);

    // Keep the highlighted option in view
    useEffect(() => {
        if (showResults) {
            document.getElementById(`${listId}-option-${activeIndex}`)?.scrollIntoView({ block: 'nearest' });
        }
    }, [activeIndex, showResults, listId]);

    // "/" focuses the search, like most trading and dev tools
    useEffect(() => {
        if (!focusShortcut) return;
        const handleShortcut = (e: KeyboardEvent) => {
            if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
            if (isTypingTarget(document.activeElement)) return;
            if (document.querySelector('[aria-modal="true"]')) return;
            e.preventDefault();
            inputRef.current?.focus();
        };
        document.addEventListener('keydown', handleShortcut);
        return () => document.removeEventListener('keydown', handleShortcut);
    }, [focusShortcut]);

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

    useEffect(() => () => {
        if (debounceRef.current) clearTimeout(debounceRef.current);
    }, []);

    const handleClear = useCallback(() => {
        requestIdRef.current++;
        setQuery('');
        setResults([]);
        setSearchedQuery('');
        setSearchError(null);
        setIsSearching(false);
        setIsOpen(false);
        inputRef.current?.focus();
    }, []);

    const showEmpty = isOpen && query.trim() !== '' && !isSearching && searchedQuery === query.trim() && results.length === 0;

    return (
        <div ref={containerRef} className="relative">
            {/* Search Input */}
            <div className="relative flex items-center">
                <div className="absolute left-3 text-slate-400 pointer-events-none" aria-hidden="true">
                    {isSearching || isLoading ? (
                        <Loader2 size={18} className="animate-spin" />
                    ) : (
                        <Search size={18} />
                    )}
                </div>

                <input
                    ref={inputRef}
                    type="text"
                    role="combobox"
                    aria-label="Search stocks by symbol or company name"
                    aria-autocomplete="list"
                    aria-expanded={showResults}
                    aria-controls={listId}
                    aria-activedescendant={showResults ? optionId(activeIndex) : undefined}
                    autoComplete="off"
                    spellCheck={false}
                    data-autofocus={autoFocus || undefined}
                    value={query}
                    onChange={handleInputChange}
                    onFocus={() => query && setIsOpen(true)}
                    onKeyDown={handleKeyDown}
                    placeholder="Search stocks..."
                    className="w-64 pl-10 pr-10 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400/50 transition-all"
                />

                {query ? (
                    <button
                        type="button"
                        onClick={handleClear}
                        aria-label="Clear search"
                        className="absolute right-2 p-1 rounded text-slate-400 hover:text-white transition-colors"
                    >
                        <X size={16} />
                    </button>
                ) : focusShortcut ? (
                    <kbd
                        className="absolute right-2.5 px-1.5 rounded border border-slate-600 text-[11px] leading-5 font-mono text-slate-400 pointer-events-none"
                        title="Press / to search"
                    >
                        /
                    </kbd>
                ) : null}
            </div>

            {/* Results Dropdown */}
            <AnimatePresence>
                {showResults && (
                    <motion.div
                        id={listId}
                        role="listbox"
                        aria-label="Matching stocks"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-0 right-0 mt-2 bg-slate-800/95 backdrop-blur-xl border border-slate-700/50 rounded-xl shadow-2xl z-[100] overflow-hidden max-h-80 overflow-y-auto"
                    >
                        {results.map((result, index) => {
                            const isActive = index === activeIndex;
                            return (
                                <div
                                    key={`${result.symbol}-${result.exchange}`}
                                    id={optionId(index)}
                                    role="option"
                                    aria-selected={isActive}
                                    onMouseDown={e => e.preventDefault()}
                                    onMouseEnter={() => setActiveIndex(index)}
                                    onClick={() => handleSelect(result)}
                                    className={`w-full px-4 py-3 flex items-center gap-3 cursor-pointer transition-colors text-left border-b border-slate-700/30 last:border-0 ${isActive ? 'bg-slate-700/70' : ''}`}
                                >
                                    <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center shrink-0" aria-hidden="true">
                                        <span className="text-blue-300 font-bold text-xs">
                                            {result.symbol.slice(0, 2)}
                                        </span>
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2">
                                            <span className="font-bold text-white">{result.symbol}</span>
                                            <span className={`text-xs px-1.5 py-0.5 rounded ${result.instrument_type === 'Common Stock'
                                                ? 'bg-emerald-500/20 text-emerald-300'
                                                : 'bg-purple-500/20 text-purple-300'
                                                }`}>
                                                {result.instrument_type}
                                            </span>
                                        </div>
                                        <div className="text-sm text-slate-300 truncate">{result.instrument_name}</div>
                                        <div className="flex items-center gap-2 text-xs text-slate-400">
                                            <Building2 size={10} aria-hidden="true" />
                                            <span>{result.exchange}</span>
                                            <span aria-hidden="true">•</span>
                                            <span>{result.country}</span>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* No results / error state */}
            <AnimatePresence>
                {(showEmpty || (isOpen && searchError)) && (
                    <motion.div
                        role="status"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute top-full left-0 right-0 mt-2 p-4 bg-slate-800/95 backdrop-blur-xl border border-slate-700/50 rounded-xl shadow-2xl z-[100] text-center"
                    >
                        <p className={`text-sm ${searchError ? 'text-red-300' : 'text-slate-300'}`}>
                            {searchError ?? `No stocks match "${query.trim()}". Try the ticker symbol, e.g. AAPL.`}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
