import { useState, useMemo, useRef, useCallback, useEffect, useDeferredValue } from 'react';
import { MotionConfig } from 'framer-motion';
import { AlertTriangle, X } from 'lucide-react';
import { Header } from './components/Layout/Header';
import { TabBar } from './components/Layout/TabBar';
import { tabId, panelId, TABS, type TabKey } from './components/Layout/tabs';
import { EmptyState } from './components/UI/EmptyState';
import { WatchlistSidebar } from './components/Dashboard/WatchlistSidebar';
import { ApiKeyModal } from './components/UI/ApiKeyModal';
import { CompareModal } from './components/UI/CompareModal';
import { OverviewTab, type StockIdentity } from './components/Overview/OverviewTab';
import { SignalsTab } from './components/Signals/SignalsTab';
import { AdvancedTab } from './components/Advanced/AdvancedTab';
import { parseCSV } from './utils/csvParser';
import { analyze } from './utils/analysis';
import { CORE, readAt, trackRecord, type CoreKey, type TrackRecord } from './utils/read';
import { DEFAULT_MARKER_LIMIT, MAX_MARKER_LIMIT } from './utils/chartScale';
import { sliceByRange, rangeAvailable, RANGE_KEYS, type RangeKey } from './utils/dateRange';
import { getTimeSeries, convertToStockData, getApiKey, setApiKey, ApiError, listingKey, parseListing } from './services/twelveDataApi';
import { useI18n } from './i18n';
import type { Dict } from './i18n/en';
import type { StockData, SignalEvent, ChartVisibility } from './types';

// Errors are kept as message builders so they re-render in the current language
type ErrorMessage = (t: Dict) => string;
const apiReason = (t: Dict, err: unknown) => (err instanceof ApiError ? t.errors.api[err.kind] : t.errors.api.other);

const API_KEY_STORAGE = 'twelveDataApiKey';
const SAMPLE_FILE = 'sample-stock.csv';
// An imported file can't be re-read after a reload, so its text is kept for this tab only (sessionStorage)
const IMPORT_STORAGE = 'mm-imported-file';
const MARKER_STORAGE = 'mm-marker-limit';

interface Source {
  data: StockData[];
  name: string | null;
  symbol: string | null;
  /** Exchange the listing was picked on (null for imported files and older watchlist entries). */
  mic: string | null;
  currency: string | null;
  fileName: string | null;
  /** The bundled made-up prices, labelled as such everywhere. */
  isSample: boolean;
}
const EMPTY_SOURCE: Source = { data: [], name: null, symbol: null, mic: null, currency: null, fileName: null, isSample: false };

// Advanced's chips; volume has no chip and stays on
const CHIPS = ['sma', 'wma', 'ema', 'bollinger', 'envelopes', 'rsi', 'macd', 'pmo', 'ppo', 'roc', 'williamsR', 'stochastic', 'obv', 'signals'] as const;
const DEFAULT_VISIBILITY: ChartVisibility = {
  sma: false, wma: false, ema: false, bollinger: false, envelopes: false,
  rsi: false, macd: false, pmo: false, ppo: false, roc: false, williamsR: false, stochastic: false, obv: false,
  volume: true, signals: true,
};
const chipsParam = (v: ChartVisibility) => CHIPS.filter(k => v[k]).join('.');
const DEFAULT_CHIPS = chipsParam(DEFAULT_VISIBILITY);

// Source (symbol, sample or imported file), tab, range, indicator and Advanced chips live in the address bar, so a reload or a shared link returns to the same view.
// Everything is validated: the address is user-editable.
const readUrl = () => {
  const q = new URLSearchParams(window.location.search);
  const symbol = q.get('symbol');
  const on = q.get('on');
  return {
    // Unknown names are ignored; an empty list means every chip off
    visibility: on === null ? DEFAULT_VISIBILITY
      : { ...DEFAULT_VISIBILITY, ...Object.fromEntries(CHIPS.map(k => [k, on.split('.').includes(k)])) },
    tab: TABS.find(k => k === q.get('tab')) ?? 'overview',
    range: RANGE_KEYS.find(k => k === q.get('range')) ?? null,
    indicator: CORE.find(c => c.key === q.get('ind'))?.key ?? 'sma',
    symbol: symbol && /^[\w.\-/^]{1,24}(:\w{1,8})?$/.test(symbol) ? symbol : null,
    sample: q.get('sample') === '1',
    file: q.get('file') === '1',
  };
};
const initialUrl = readUrl();

function App() {
  const { t } = useI18n();

  // Data: prices and the identity they belong to change together, so the screen never shows
  // one stock's name over another's prices while the new analysis is still computing
  const [source, setSource] = useState<Source>(EMPTY_SOURCE);
  const view = useDeferredValue(source);
  const [rawCompareData, setRawCompareData] = useState<StockData[]>([]);
  const [comparisonSymbol, setComparisonSymbol] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setErrorState] = useState<ErrorMessage | null>(null);
  const showError = useCallback((message: ErrorMessage | null) => setErrorState(() => message), []);

  // Dialogs
  const [showApiKeyModal, setShowApiKeyModal] = useState(false);
  const [showWatchlist, setShowWatchlist] = useState(false);
  const [showCompareModal, setShowCompareModal] = useState(false);

  // View
  const [tab, setTab] = useState<TabKey>(initialUrl.tab);
  const [range, setRange] = useState<RangeKey>(initialUrl.range ?? 'all');
  const [selectedCore, setSelectedCore] = useState<CoreKey>(initialUrl.indicator);
  const [selectedSignal, setSelectedSignal] = useState<SignalEvent | null>(null);
  const [hoveredSignalIndex, setHoveredSignalIndex] = useState<number | null>(null);
  // How many signal markers the charts draw (null = all); a preference, so it is kept in this browser
  const [markerLimit, setMarkerLimit] = useState<number | null>(() => {
    try {
      const saved = localStorage.getItem(MARKER_STORAGE);
      if (saved === 'all') return null;
      const n = Number(saved);
      return Number.isInteger(n) && n >= 1 && n <= MAX_MARKER_LIMIT ? n : DEFAULT_MARKER_LIMIT;
    } catch {
      return DEFAULT_MARKER_LIMIT;
    }
  });
  useEffect(() => {
    try { localStorage.setItem(MARKER_STORAGE, markerLimit === null ? 'all' : String(markerLimit)); } catch { /* preference just will not persist */ }
  }, [markerLimit]);
  const [chartMode, setChartMode] = useState<'line' | 'candlestick'>('line');
  const [pmoMethod, setPmoMethod] = useState<'A' | 'B'>('A');
  const [visibility, setVisibility] = useState<ChartVisibility>(initialUrl.visibility);

  // Watchlist
  const [watchlist, setWatchlist] = useState<string[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('stockWatchlist') ?? '[]');
      return Array.isArray(saved) ? saved.filter((s): s is string => typeof s === 'string') : [];
    } catch {
      return []; // corrupted storage shouldn't stop the app from loading
    }
  });

  useEffect(() => {
    try { localStorage.setItem('stockWatchlist', JSON.stringify(watchlist)); } catch { /* storage blocked */ }
  }, [watchlist]);

  // Watchlist entries keep the exchange ("SAP:XETR") so the same listing reloads
  const currentKey = view.symbol ? listingKey(view.symbol, view.mic) : null;
  const toggleWatchlist = useCallback(() => {
    if (!currentKey) return;
    setWatchlist(prev => (prev.includes(currentKey) ? prev.filter(s => s !== currentKey) : [...prev, currentKey]));
  }, [currentKey]);

  const removeFromWatchlist = useCallback((symbol: string) => {
    setWatchlist(prev => prev.filter(s => s !== symbol));
  }, []);

  const restoreToWatchlist = useCallback((symbol: string, index: number) => {
    setWatchlist(prev => (prev.includes(symbol) ? prev : [...prev.slice(0, index), symbol, ...prev.slice(index)]));
  }, []);

  const handleSelectSignal = useCallback((signal: SignalEvent) => {
    setSelectedSignal(prev => (prev?.index === signal.index && prev?.indicator === signal.indicator ? null : signal));
  }, []);

  // API key: one saved in this browser wins; otherwise the VITE_TWELVE_DATA_API_KEY build setting, if any
  const [hasApiKey, setHasApiKey] = useState(() => {
    try {
      const saved = localStorage.getItem(API_KEY_STORAGE);
      if (saved) setApiKey(saved);
    } catch {
      // storage blocked: fall back to the build setting
    }
    return !!getApiKey();
  });

  // A symbol picked before an API key existed; loaded once the key is saved
  const pendingSymbolRef = useRef<{ symbol: string; name?: string; mic?: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // A year is the readable default; ten years of markers is noise. Shorter files show everything.
  // The first load after opening a link keeps the range the link asked for
  const urlRange = useRef(initialUrl.range);
  const resetView = (data: StockData[]) => {
    const wanted = urlRange.current;
    urlRange.current = null;
    setRange(wanted && rangeAvailable(data, wanted) ? wanted : rangeAvailable(data, '1Y') ? '1Y' : 'all');
    setSelectedSignal(null);
    setComparisonSymbol(null);
    setRawCompareData([]);
  };

  const fetchStockData = useCallback(async (symbol: string, name?: string, mic?: string) => {
    if (!getApiKey()) {
      pendingSymbolRef.current = { symbol, name, mic };
      setShowApiKeyModal(true);
      return;
    }
    setIsLoading(true);
    showError(null);
    try {
      const { values, currency } = await getTimeSeries(symbol, '1day', undefined, mic);
      if (values.length === 0) {
        showError(tr => tr.errors.noDaily(symbol));
        return;
      }
      const data = convertToStockData(values);
      setSource({ ...EMPTY_SOURCE, data, name: name ?? symbol, symbol, mic: mic ?? null, currency });
      resetView(data);
    } catch (err) {
      console.error('Error fetching stock data:', err);
      showError(tr => tr.errors.couldntLoad(symbol, apiReason(tr, err)));
    } finally {
      setIsLoading(false);
    }
  }, [showError]);

  const fetchComparisonData = useCallback(async (symbol: string, mic?: string) => {
    if (!getApiKey()) {
      setShowApiKeyModal(true);
      return;
    }
    setIsLoading(true);
    showError(null);
    try {
      const { values } = await getTimeSeries(symbol, '1day', undefined, mic);
      if (values.length === 0) {
        showError(tr => tr.errors.compareNoDaily(symbol));
        return;
      }
      setRawCompareData(convertToStockData(values));
      setComparisonSymbol(symbol);
    } catch (err) {
      console.error('Error fetching comparison data:', err);
      showError(tr => tr.errors.compareCouldnt(symbol, apiReason(tr, err)));
    } finally {
      setIsLoading(false);
    }
  }, [showError]);

  const handleFileSelect = useCallback(async (file: File) => {
    if (!file.name.toLowerCase().endsWith('.csv')) {
      showError(tr => tr.errors.notCsv(file.name));
      return;
    }
    setIsLoading(true);
    showError(null);
    try {
      const data = await parseCSV(file);
      if (data.length === 0) {
        showError(tr => tr.errors.noRows(file.name));
        return;
      }
      // Investing.com CSVs don't say which currency they use
      setSource({ ...EMPTY_SOURCE, data, fileName: file.name });
      resetView(data);
      file.text().then(text => sessionStorage.setItem(IMPORT_STORAGE, JSON.stringify({ name: file.name, text }))).catch(() => { /* too big or blocked: a reload just returns to the start screen */ });
    } catch (err) {
      console.error('Error parsing CSV:', err);
      showError(tr => tr.errors.unreadable(file.name));
    } finally {
      setIsLoading(false);
    }
  }, [showError]);

  // Made-up prices bundled in public/ (scripts/make-sample.ts), so a first visit works without a key or a file
  const loadSample = useCallback(async () => {
    setIsLoading(true);
    showError(null);
    try {
      const res = await fetch(`${import.meta.env.BASE_URL}${SAMPLE_FILE}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await parseCSV(new File([await res.text()], SAMPLE_FILE));
      if (data.length === 0) throw new Error('empty sample');
      setSource({ ...EMPTY_SOURCE, data, fileName: SAMPLE_FILE, isSample: true });
      resetView(data);
    } catch (err) {
      console.error('Error loading sample:', err);
      showError(tr => tr.errors.sampleFailed);
    } finally {
      setIsLoading(false);
    }
  }, [showError]);

  // Opened with a source in the address: load it once (the ref keeps StrictMode's second effect run from loading twice)
  const boot = useRef<typeof initialUrl | null>(initialUrl);
  useEffect(() => {
    const b = boot.current;
    boot.current = null;
    if (!b) return;
    if (b.symbol) {
      const { symbol, mic } = parseListing(b.symbol);
      fetchStockData(symbol, undefined, mic);
    } else if (b.sample) {
      loadSample();
    } else if (b.file) {
      try {
        const saved = JSON.parse(sessionStorage.getItem(IMPORT_STORAGE) ?? 'null');
        if (typeof saved?.name === 'string' && typeof saved?.text === 'string') handleFileSelect(new File([saved.text], saved.name));
      } catch { /* nothing saved in this tab: stay on the start screen */ }
    }
  }, [fetchStockData, loadSample, handleFileSelect]);

  const handleApiKeySave = useCallback((key: string) => {
    setHasApiKey(!!key);
    const pending = pendingSymbolRef.current;
    pendingSymbolRef.current = null;
    if (key && pending) fetchStockData(pending.symbol, pending.name, pending.mic);
  }, [fetchStockData]);

  // Overview and Signals: indicators on the full history (so a short range still has warmed-up values)
  const deferredRaw = view.data;
  const full = useMemo(() => analyze(deferredRaw), [deferredRaw]);
  const hasData = full.processedData.length > 0;
  const latestRead = useMemo(() => readAt(full.signals, full.processedData.length - 1), [full]);
  const records = useMemo(
    () => Object.fromEntries(CORE.map(c => [c.key, trackRecord(full.processedData, full.signals, c.key)])) as Record<CoreKey, TrackRecord>,
    [full]
  );

  // Advanced: the original behaviour, indicators computed on the selected range only
  const rangedRaw = useMemo(() => sliceByRange(deferredRaw, range), [deferredRaw, range]);
  const advanced = useMemo(
    () => (tab === 'advanced' ? analyze(rangedRaw, rawCompareData, comparisonSymbol) : { processedData: [], signals: [] }),
    [tab, rangedRaw, rawCompareData, comparisonSymbol]
  );
  const advancedSignals = useMemo(
    () => advanced.signals.filter(s => {
      if (!visibility[s.indicator]) return false;
      // PMO methods A and B fire on the same bar (SMA10 crossing SMA20 is T10-20 crossing 0); count the selected one
      if (s.indicator === 'pmo') return s.reason.startsWith(pmoMethod === 'A' ? 'PMO: SMA10' : 'PMO: T10-20');
      return true;
    }),
    [advanced.signals, visibility, pmoMethod]
  );

  // A tab change adds a history entry so Back steps through the tabs; range and indicator changes just update the current one.
  const lastTab = useRef(initialUrl.tab);
  useEffect(() => {
    if (!hasData) return;
    const q = new URLSearchParams();
    if (currentKey) q.set('symbol', currentKey);
    else q.set(view.isSample ? 'sample' : 'file', '1');
    if (tab !== 'overview') q.set('tab', tab);
    q.set('range', range);
    if (selectedCore !== 'sma') q.set('ind', selectedCore);
    const chips = chipsParam(visibility);
    if (chips !== DEFAULT_CHIPS) q.set('on', chips);
    const url = `${window.location.pathname}?${q}`;
    const tabChanged = tab !== lastTab.current;
    lastTab.current = tab;
    window.history[tabChanged ? 'pushState' : 'replaceState'](null, '', url);
  }, [hasData, currentKey, view.isSample, tab, range, selectedCore, visibility]);

  useEffect(() => {
    const onPop = () => {
      const u = readUrl();
      lastTab.current = u.tab; // so the effect above rewrites this entry instead of pushing a new one
      setTab(u.tab);
      if (u.range) setRange(u.range);
      setSelectedCore(u.indicator);
      setVisibility(u.visibility);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // "How this works" and the ten-day strip live on the Signals tab; scroll to the heading after the tab renders
  const pendingSection = useRef<'strip' | 'how' | null>(null);
  const openSignals = useCallback((section: 'strip' | 'how') => {
    pendingSection.current = section;
    setTab('signals');
  }, []);
  useEffect(() => {
    if (tab !== 'signals' || !pendingSection.current) return;
    const target = document.getElementById(pendingSection.current === 'how' ? 'how-heading' : 'strip-heading');
    pendingSection.current = null;
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    target?.focus({ preventScroll: true });
  }, [tab]);

  const { isSample } = view;
  const displayName = isSample ? t.empty.sampleName
    : view.name ?? (view.fileName ? view.fileName.replace(/^\d+-/, '').replace(/_.*$/, '').replace(/\.csv$/i, '').toUpperCase() : '');
  // The browser tab names the stock, so several open tabs can be told apart
  useEffect(() => {
    document.title = hasData && displayName ? `${displayName} · MarketMind` : 'MarketMind';
  }, [hasData, displayName]);

  // An error clears itself after a while, but not while the pointer or focus is on it
  // Tied to the error itself: a bar closed while hovered must not hold the next one open
  const [heldError, setHeldError] = useState<ErrorMessage | null>(null);
  const errorHeld = heldError !== null && heldError === error;
  useEffect(() => {
    if (!error || errorHeld) return;
    const timer = window.setTimeout(() => showError(null), 12000);
    return () => window.clearTimeout(timer);
  }, [error, errorHeld, showError]);

  const stock: StockIdentity = {
    name: displayName,
    detail: view.symbol
      ? [view.symbol, view.mic, view.currency].filter(Boolean).join(' · ')
      : isSample ? t.empty.sampleDetail : t.price.fromFile(view.fileName ?? ''),
    currency: view.currency,
    watch: currentKey ? { isWatched: watchlist.includes(currentKey), onToggle: toggleWatchlist } : null,
    onReload: view.symbol ? () => fetchStockData(view.symbol!, view.name ?? undefined, view.mic ?? undefined) : undefined,
    isLoading,
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-bg">
        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          accept=".csv,text/csv"
          tabIndex={-1}
          aria-hidden="true"
          onChange={e => {
            if (e.target.files?.[0]) handleFileSelect(e.target.files[0]);
            e.target.value = ''; // allow re-importing the same file
          }}
        />

        <ApiKeyModal
          isOpen={showApiKeyModal}
          onClose={() => {
            setShowApiKeyModal(false);
            pendingSymbolRef.current = null;
          }}
          onSave={handleApiKeySave}
        />
        <WatchlistSidebar
          isOpen={showWatchlist}
          onClose={() => setShowWatchlist(false)}
          onSelectSymbol={(s, name, mic) => fetchStockData(s, name, mic)}
          watchlist={watchlist}
          onRemoveFromWatchlist={removeFromWatchlist}
          onRestoreToWatchlist={restoreToWatchlist}
          current={currentKey ? 'live' : hasData ? 'local' : 'none'}
        />
        <CompareModal isOpen={showCompareModal} onClose={() => setShowCompareModal(false)} onSelectSymbol={(symbol, _name, mic) => fetchComparisonData(symbol, mic)} />

        {/* First tab stop: past the header and tabs (~17 stops) straight to the read */}
        <a
          href={hasData && tab !== 'advanced' ? `#${tab === 'signals' ? 'signals-read-heading' : 'read-heading'}` : '#main'}
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-surface focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-accent-ink focus:shadow-pop"
        >
          {hasData && tab !== 'advanced' ? t.common.skipToRead : t.common.skipToMain}
        </a>
        <Header
          hasData={hasData}
          onImportClick={() => fileInputRef.current?.click()}
          onSelectSymbol={(symbol, name, mic) => fetchStockData(symbol, name, mic)}
          onApiKeyClick={() => setShowApiKeyModal(true)}
          onOpenWatchlist={() => setShowWatchlist(true)}
          isLoading={isLoading}
          hasApiKey={hasApiKey}
        />

        {/* Announces loading to screen readers; the visible cue is the spinner in the search box */}
        <p className="sr-only" role="status">{isLoading ? t.common.loading : ''}</p>

        {/* Extra bottom room while an error shows, so the page can scroll out from under the bar */}
        <main id="main" tabIndex={-1} className={`focus:outline-none mx-auto max-w-[1320px] px-4 sm:px-6 ${error ? 'pb-40' : 'pb-16'}`}>
          {error && (
            // Fixed to the bottom so it is seen wherever the page is scrolled, and within thumb reach on a phone
            <div
              role="alert"
              onPointerEnter={() => setHeldError(() => error)}
              onPointerLeave={() => setHeldError(null)}
              onFocus={() => setHeldError(() => error)}
              onBlur={() => setHeldError(null)}
              className="fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 mx-auto flex max-w-2xl items-start gap-3 rounded-2xl bg-surface px-4 py-3 text-sm text-ink shadow-pop ring-1 ring-down/30"
            >
              <AlertTriangle size={18} className="mt-px shrink-0 text-down" aria-hidden="true" />
              <p className="flex-1">{error(t)}</p>
              <button type="button" onClick={() => showError(null)} aria-label={t.common.dismiss} className="-m-1 rounded-full p-1 text-ink-2 transition-colors hover:text-ink">
                <X size={18} aria-hidden="true" />
              </button>
            </div>
          )}

          {!hasData ? (
            <EmptyState onFileSelect={handleFileSelect} onTrySample={loadSample} onSelectSymbol={(symbol, name, mic) => fetchStockData(symbol, name, mic)} isLoading={isLoading} />
          ) : (
            <>
              <div className="py-5">
                <TabBar value={tab} onChange={setTab} />
              </div>
              <div role="tabpanel" id={panelId(tab)} aria-labelledby={tabId(tab)}>
                {/* Overview's price card carries the visible h1; the other tabs name the stock for screen readers */}
                {tab !== 'overview' && <h1 className="sr-only">{displayName}</h1>}
                {tab === 'overview' && (
                  <OverviewTab
                    rows={full.processedData}
                    signals={full.signals}
                    read={latestRead}
                    records={records}
                    stock={stock}
                    range={range}
                    onRangeChange={setRange}
                    selected={selectedCore}
                    onSelect={setSelectedCore}
                    onOpenSignals={openSignals}
                  />
                )}
                {tab === 'signals' && (
                  <SignalsTab
                    rows={full.processedData}
                    signals={full.signals}
                    read={latestRead}
                    records={records}
                    stockName={displayName}
                    isSample={isSample}
                    onHowItWorks={() => openSignals('how')}
                  />
                )}
                {tab === 'advanced' && (
                  <AdvancedTab
                    allRows={view.data}
                    data={advanced.processedData}
                    signals={advancedSignals}
                    currency={view.currency}
                    range={range}
                    onRangeChange={setRange}
                    visibility={visibility}
                    onToggle={key => setVisibility(prev => ({ ...prev, [key]: !prev[key] }))}
                    onResetChips={chipsParam(visibility) !== DEFAULT_CHIPS ? () => setVisibility(DEFAULT_VISIBILITY) : undefined}
                    pmoMethod={pmoMethod}
                    onPmoMethod={setPmoMethod}
                    chartMode={chartMode}
                    onChartMode={setChartMode}
                    comparisonSymbol={comparisonSymbol}
                    onCompare={() => setShowCompareModal(true)}
                    onRemoveComparison={() => {
                      setComparisonSymbol(null);
                      setRawCompareData([]);
                    }}
                    selectedSignal={selectedSignal}
                    onSelectSignal={handleSelectSignal}
                    hoveredSignalIndex={hoveredSignalIndex}
                    onHoverSignal={setHoveredSignalIndex}
                    onError={message => showError(() => message)}
                    exportName={currentKey ?? (isSample ? 'sample' : displayName)}
                    markerLimit={markerLimit}
                    onMarkerLimit={setMarkerLimit}
                  />
                )}
              </div>
            </>
          )}
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
