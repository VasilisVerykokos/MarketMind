import { Fragment, useState, useCallback, useRef, useEffect, useId } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Loader2 } from 'lucide-react';
import { searchSymbol, ApiError } from '../../services/twelveDataApi';
import type { SymbolSearchResult } from '../../services/twelveDataApi';
import { isUS, isCommonStock } from '../../utils/listings';
import { useI18n } from '../../i18n';

interface StockSearchProps {
    /** `mic` is the exchange the result is listed on; pass it on so the right listing loads. */
    onSelectSymbol: (symbol: string, name: string, mic?: string) => void;
    isLoading?: boolean;
    /** Focus the input when the containing dialog opens. */
    autoFocus?: boolean;
    /** Let "/" focus this input from anywhere on the page. */
    focusShortcut?: boolean;
    /** The start screen's hero field: taller, on a card instead of a track. */
    large?: boolean;
}

const isTypingTarget = (el: Element | null) =>
    el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || (el as HTMLElement | null)?.isContentEditable;

export const StockSearch: React.FC<StockSearchProps> = ({ onSelectSymbol, isLoading, autoFocus, focusShortcut, large }) => {
    const { t } = useI18n();
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<SymbolSearchResult[]>([]);
    const [searchedQuery, setSearchedQuery] = useState('');
    const [searchError, setSearchError] = useState<ApiError | Error | null>(null);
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
            setSearchError(error instanceof Error ? error : new Error('search failed'));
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
        onSelectSymbol(result.symbol, result.instrument_name, result.mic_code || undefined);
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
    const errorText = searchError ? (searchError instanceof ApiError ? t.errors.api[searchError.kind] : t.search.failed) : null;

    return (
        <div ref={containerRef} className="relative">
            <div className="relative flex items-center">
                <div className="pointer-events-none absolute left-3.5 text-ink-3" aria-hidden="true">
                    {isSearching || isLoading ? <Loader2 size={18} className="animate-spin" /> : <Search size={18} />}
                </div>

                <input
                    ref={inputRef}
                    type="text"
                    role="combobox"
                    aria-label={t.header.searchLabel}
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
                    placeholder={t.header.searchPlaceholder}
                    className={`w-full rounded-full border pl-10 pr-10 text-ink placeholder:text-ink-3 transition-colors focus:border-accent focus:bg-surface ${large
                        ? 'h-14 border-line bg-surface text-base shadow-card'
                        : 'h-10 border-transparent bg-surface-2 text-[15px]'}`}
                />

                {query ? (
                    <button
                        type="button"
                        onClick={handleClear}
                        aria-label={t.search.clear}
                        className="absolute right-2 rounded-full p-1.5 text-ink-3 transition-colors hover:text-ink"
                    >
                        <X size={16} />
                    </button>
                ) : focusShortcut ? (
                    <kbd
                        className="pointer-events-none absolute right-3 hidden rounded-md border border-line px-1.5 font-sans text-[11px] font-semibold leading-5 text-ink-3 sm:block"
                        title={t.header.searchHint}
                    >
                        /
                    </kbd>
                ) : null}
            </div>

            <AnimatePresence>
                {showResults && (
                    <motion.div
                        id={listId}
                        role="listbox"
                        aria-label={t.search.listLabel}
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.15 }}
                        className="absolute left-0 right-0 top-full z-[100] mt-2 max-h-80 overflow-y-auto rounded-2xl bg-surface p-1.5 shadow-pop"
                    >
                        {results.map((result, index) => {
                            const isActive = index === activeIndex;
                            // Results arrive ranked (utils/listings.ts); a line marks where other exchanges begin
                            const firstAbroad = !isUS(result) && (index === 0 || isUS(results[index - 1]));
                            return (
                                <Fragment key={`${result.symbol}-${result.exchange}-${result.mic_code}`}>
                                {firstAbroad && index > 0 && (
                                    <div aria-hidden="true" className="mx-3 mb-1 mt-2 border-t border-line pt-2 text-xs font-semibold text-ink-3">
                                        {t.search.otherExchanges}
                                    </div>
                                )}
                                <div
                                    id={optionId(index)}
                                    role="option"
                                    aria-selected={isActive}
                                    onMouseDown={e => e.preventDefault()}
                                    onMouseEnter={() => setActiveIndex(index)}
                                    onClick={() => handleSelect(result)}
                                    className={`flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 ${isActive ? 'bg-surface-2' : ''}`}
                                >
                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-xs font-bold text-accent-ink" aria-hidden="true">
                                        {result.symbol.slice(0, 2)}
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <div className="flex items-baseline justify-between gap-2">
                                            <span className="flex min-w-0 items-baseline gap-1.5">
                                                <span className="font-bold text-ink">{result.symbol}</span>
                                                {/* ETFs, ETNs and the like are not shares in one company; say so before it loads */}
                                                {result.instrument_type && !isCommonStock(result) && (
                                                    <span className="truncate rounded-full bg-surface-2 px-1.5 text-xs font-semibold text-ink-2">{result.instrument_type}</span>
                                                )}
                                            </span>
                                            <span className="shrink-0 text-xs text-ink-3">{result.exchange} · {result.country}</span>
                                        </div>
                                        <div className="truncate text-sm text-ink-2">{result.instrument_name}</div>
                                    </div>
                                </div>
                                </Fragment>
                            );
                        })}
                    </motion.div>
                )}
            </AnimatePresence>

            <AnimatePresence>
                {(showEmpty || (isOpen && errorText)) && (
                    <motion.div
                        role="status"
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        className="absolute left-0 right-0 top-full z-[100] mt-2 rounded-2xl bg-surface p-4 text-center shadow-pop"
                    >
                        <p className={`text-sm ${errorText ? 'text-down' : 'text-ink-2'}`}>
                            {errorText ?? t.search.noMatch(query.trim())}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
