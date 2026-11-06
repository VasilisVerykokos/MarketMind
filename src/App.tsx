import { useState, useMemo, useRef, useCallback, useEffect, useDeferredValue } from 'react';
import { MotionConfig } from 'framer-motion';
import { AlertTriangle, X } from 'lucide-react';
import { Header } from './components/Layout/Header';
import { TabBar } from './components/Layout/TabBar';
import { tabId, panelId, type TabKey } from './components/Layout/tabs';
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
import { sliceByRange, rangeAvailable, type RangeKey } from './utils/dateRange';
import { getTimeSeries, convertToStockData, getApiKey, setApiKey, ApiError } from './services/twelveDataApi';
import { useI18n } from './i18n';
import type { Dict } from './i18n/en';
import type { StockData, SignalEvent, ChartVisibility } from './types';

// Errors are kept as message builders so they re-render in the current language
type ErrorMessage = (t: Dict) => string;
const apiReason = (t: Dict, err: unknown) => (err instanceof ApiError ? t.errors.api[err.kind] : t.errors.api.other);

const API_KEY_STORAGE = 'twelveDataApiKey';

function App() {
  const { t } = useI18n();

  // Data
  const [rawData, setRawData] = useState<StockData[]>([]);
  const [rawCompareData, setRawCompareData] = useState<StockData[]>([]);
  const [fileName, setFileName] = useState<string | null>(null);
  const [stockName, setStockName] = useState<string | null>(null);
  const [currentSymbol, setCurrentSymbol] = useState<string | null>(null);
  const [currency, setCurrency] = useState<string | null>(null);
  const [comparisonSymbol, setComparisonSymbol] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setErrorState] = useState<ErrorMessage | null>(null);
  const showError = useCallback((message: ErrorMessage | null) => setErrorState(() => message), []);

  // Dialogs
  const [showApiKeyModal, setShowApiKeyModal] = useState(false);
  const [showWatchlist, setShowWatchlist] = useState(false);
  const [showCompareModal, setShowCompareModal] = useState(false);

  // View
  const [tab, setTab] = useState<TabKey>('overview');
  const [range, setRange] = useState<RangeKey>('all');
  const [selectedCore, setSelectedCore] = useState<CoreKey>('sma');
  const [selectedSignal, setSelectedSignal] = useState<SignalEvent | null>(null);
  const [hoveredSignalIndex, setHoveredSignalIndex] = useState<number | null>(null);
  const [chartMode, setChartMode] = useState<'line' | 'candlestick'>('line');
  const [pmoMethod, setPmoMethod] = useState<'A' | 'B'>('A');
  const [visibility, setVisibility] = useState<ChartVisibility>({
    sma: true, wma: false, ema: false, bollinger: true, envelopes: true,
    rsi: false, macd: false, pmo: false, ppo: false, roc: false, williamsR: false, stochastic: false, obv: false,
    volume: true, signals: true,
  });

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

  const toggleWatchlist = useCallback(() => {
    if (!currentSymbol) return;
    setWatchlist(prev => (prev.includes(currentSymbol) ? prev.filter(s => s !== currentSymbol) : [...prev, currentSymbol]));
  }, [currentSymbol]);

  const removeFromWatchlist = useCallback((symbol: string) => {
    setWatchlist(prev => prev.filter(s => s !== symbol));
  }, []);

  const restoreToWatchlist = useCallback((symbol: string, index: number) => {
    setWatchlist(prev => (prev.includes(symbol) ? prev : [...prev.slice(0, index), symbol, ...prev.slice(index)]));
  }, []);

  const handleSelectSignal = useCallback((signal: SignalEvent) => {
    setSelectedSignal(prev => (prev?.index === signal.index && prev?.indicator === signal.indicator ? null : signal));
  }, []);

  // API key, loaded from this browser once
  const [hasApiKey, setHasApiKey] = useState(() => {
    try {
      const saved = localStorage.getItem(API_KEY_STORAGE);
      if (saved) setApiKey(saved);
      return !!saved;
    } catch {
      return false;
    }
  });

  // A symbol picked before an API key existed; loaded once the key is saved
  const pendingSymbolRef = useRef<{ symbol: string; name?: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // A year is the readable default; ten years of markers is noise. Shorter files show everything.
  const resetView = (data: StockData[]) => {
    setRange(rangeAvailable(data, '1Y') ? '1Y' : 'all');
    setSelectedSignal(null);
    setComparisonSymbol(null);
    setRawCompareData([]);
  };

  const fetchStockData = useCallback(async (symbol: string, name?: string) => {
    if (!getApiKey()) {
      pendingSymbolRef.current = { symbol, name };
      setShowApiKeyModal(true);
      return;
    }
    setIsLoading(true);
    showError(null);
    try {
      const { values, currency: cur } = await getTimeSeries(symbol, '1day');
      if (values.length === 0) {
        showError(tr => tr.errors.noDaily(symbol));
        return;
      }
      const data = convertToStockData(values);
      setRawData(data);
      setCurrency(cur);
      setFileName(null);
      setStockName(name ?? symbol);
      setCurrentSymbol(symbol);
      resetView(data);
    } catch (err) {
      console.error('Error fetching stock data:', err);
      showError(tr => tr.errors.couldntLoad(symbol, apiReason(tr, err)));
    } finally {
      setIsLoading(false);
    }
  }, [showError]);

  const fetchComparisonData = useCallback(async (symbol: string) => {
    if (!getApiKey()) {
      setShowApiKeyModal(true);
      return;
    }
    setIsLoading(true);
    showError(null);
    try {
      const { values } = await getTimeSeries(symbol, '1day');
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
      setRawData(data);
      setCurrency(null); // Investing.com CSVs don't say which currency they use
      setFileName(file.name);
      setStockName(null);
      setCurrentSymbol(null);
      resetView(data);
    } catch (err) {
      console.error('Error parsing CSV:', err);
      showError(tr => tr.errors.unreadable(file.name));
    } finally {
      setIsLoading(false);
    }
  }, [showError]);

  const handleApiKeySave = useCallback((key: string) => {
    setHasApiKey(!!key);
    const pending = pendingSymbolRef.current;
    pendingSymbolRef.current = null;
    if (key && pending) fetchStockData(pending.symbol, pending.name);
  }, [fetchStockData]);

  // Overview and Signals: indicators on the full history (so a short range still has warmed-up values)
  const deferredRaw = useDeferredValue(rawData);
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

  // "How this works" lives on the Signals tab; scroll there after the tab renders
  const pendingSection = useRef<'top' | 'how' | null>(null);
  const openSignals = useCallback((section: 'top' | 'how') => {
    pendingSection.current = section;
    setTab('signals');
  }, []);
  useEffect(() => {
    if (tab !== 'signals' || !pendingSection.current) return;
    const target = pendingSection.current === 'how' ? document.getElementById('how-heading') : document.getElementById(tabId('signals'));
    pendingSection.current = null;
    if (target?.id === 'how-heading') {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      target.focus({ preventScroll: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [tab]);

  const displayName = stockName ?? (fileName ? fileName.replace(/^\d+-/, '').replace(/_.*$/, '').replace(/\.csv$/i, '').toUpperCase() : '');
  const stock: StockIdentity = {
    name: displayName,
    detail: currentSymbol ? `${currentSymbol}${currency ? ` · ${currency}` : ''}` : t.price.fromFile(fileName ?? ''),
    currency,
    watch: currentSymbol ? { isWatched: watchlist.includes(currentSymbol), onToggle: toggleWatchlist } : null,
    onReload: currentSymbol ? () => fetchStockData(currentSymbol, stockName ?? undefined) : undefined,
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
          onSelectSymbol={(s, name) => fetchStockData(s, name)}
          watchlist={watchlist}
          onRemoveFromWatchlist={removeFromWatchlist}
          onRestoreToWatchlist={restoreToWatchlist}
        />
        <CompareModal isOpen={showCompareModal} onClose={() => setShowCompareModal(false)} onSelectSymbol={symbol => fetchComparisonData(symbol)} />

        <Header
          hasData={hasData}
          onImportClick={() => fileInputRef.current?.click()}
          onSelectSymbol={(symbol, name) => fetchStockData(symbol, name)}
          onApiKeyClick={() => setShowApiKeyModal(true)}
          onOpenWatchlist={() => setShowWatchlist(true)}
          isLoading={isLoading}
          hasApiKey={hasApiKey}
        />

        {/* Announces loading to screen readers; the visible cue is the spinner in the search box */}
        <p className="sr-only" role="status">{isLoading ? t.common.loading : ''}</p>

        <main className="mx-auto max-w-[1320px] px-4 pb-16 sm:px-6">
          {error && (
            <div role="alert" className="mt-4 flex items-start gap-3 rounded-2xl bg-down/10 px-4 py-3 text-sm text-ink">
              <AlertTriangle size={18} className="mt-px shrink-0 text-down" aria-hidden="true" />
              <p className="flex-1">{error(t)}</p>
              <button type="button" onClick={() => showError(null)} aria-label={t.common.dismiss} className="-m-1 rounded-full p-1 text-ink-2 transition-colors hover:text-ink">
                <X size={18} aria-hidden="true" />
              </button>
            </div>
          )}

          {!hasData ? (
            <EmptyState onFileSelect={handleFileSelect} />
          ) : (
            <>
              <div className="py-5">
                <TabBar value={tab} onChange={setTab} />
              </div>
              <div role="tabpanel" id={panelId(tab)} aria-labelledby={tabId(tab)}>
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
                    onHowItWorks={() => openSignals('how')}
                  />
                )}
                {tab === 'advanced' && (
                  <AdvancedTab
                    allRows={rawData}
                    data={advanced.processedData}
                    signals={advancedSignals}
                    currency={currency}
                    range={range}
                    onRangeChange={setRange}
                    visibility={visibility}
                    onToggle={key => setVisibility(prev => ({ ...prev, [key]: !prev[key] }))}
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
