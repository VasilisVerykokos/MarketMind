import { useState, useMemo, useRef, useCallback, useEffect, useDeferredValue } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import { Header } from './components/Layout/Header';
import { EmptyState } from './components/UI/EmptyState';
import { ChartSection } from './components/Dashboard/ChartSection';
import { SignalPanel } from './components/Dashboard/SignalPanel';
import { StatisticsPanel } from './components/Dashboard/StatisticsPanel';
import { WatchlistSidebar } from './components/Dashboard/WatchlistSidebar';
import { PMOPane } from './components/Dashboard/PMOPane';
import { OscillatorPane } from './components/Dashboard/OscillatorPane';
import { DateRangeSelector } from './components/UI/DateRangeSelector';
import { ChartModeToggle } from './components/UI/ChartModeToggle';
import { ApiKeyModal } from './components/UI/ApiKeyModal';
import { CompareModal } from './components/UI/CompareModal';
import { ChartLegend } from './components/UI/ChartLegend';
import { GitCompare, AlertTriangle, X } from 'lucide-react';
import { parseCSV } from './utils/csvParser';
import {
  calculateRSI, calculateMACD, calculateSMA, calculateEMA, calculateWMA,
  calculateROC, calculatePMO, calculatePPO, calculateBollingerBands,
  calculateEnvelopes, calculateWilliamsR, calculateStochastic, calculateOBV
} from './utils/indicators';
import { detectCrossAbove, detectCrossBelow, calculateSlope, detectSlopeCross } from './utils/signalDetection';
import { getTimeSeries, convertToStockData, getApiKey, setApiKey } from './services/twelveDataApi';
import type { StockData, IndicatorData, SignalEvent, ChartVisibility } from './types';

const errorMessage = (err: unknown, fallback: string) => (err instanceof Error && err.message ? err.message : fallback);

function App() {
  // Data State
  const [rawData, setRawData] = useState<StockData[]>([]);
  const [rawCompareData, setRawCompareData] = useState<StockData[]>([]);
  const [fileName, setFileName] = useState<string | null>(null);
  const [stockName, setStockName] = useState<string | null>(null);
  const [currentSymbol, setCurrentSymbol] = useState<string | null>(null);
  const [comparisonSymbol, setComparisonSymbol] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Modal State
  const [showApiKeyModal, setShowApiKeyModal] = useState(false);
  const [showWatchlist, setShowWatchlist] = useState(false);
  const [showCompareModal, setShowCompareModal] = useState(false);

  // Watchlist State
  const [watchlist, setWatchlist] = useState<string[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('stockWatchlist') ?? '[]');
      return Array.isArray(saved) ? saved.filter((s): s is string => typeof s === 'string') : [];
    } catch {
      return []; // corrupted storage shouldn't stop the app from loading
    }
  });

  // Save watchlist on change
  useEffect(() => {
    localStorage.setItem('stockWatchlist', JSON.stringify(watchlist));
  }, [watchlist]);

  const toggleWatchlist = useCallback(() => {
    if (!currentSymbol) return;

    setWatchlist(prev => {
      if (prev.includes(currentSymbol)) {
        return prev.filter(s => s !== currentSymbol);
      } else {
        return [...prev, currentSymbol];
      }
    });
  }, [currentSymbol]);

  const removeFromWatchlist = useCallback((symbol: string) => {
    setWatchlist(prev => prev.filter(s => s !== symbol));
  }, []);

  const restoreToWatchlist = useCallback((symbol: string, index: number) => {
    setWatchlist(prev => prev.includes(symbol) ? prev : [...prev.slice(0, index), symbol, ...prev.slice(index)]);
  }, []);

  // UI State
  const [selectedSignal, setSelectedSignal] = useState<SignalEvent | null>(null);
  const [hoveredSignalIndex, setHoveredSignalIndex] = useState<number | null>(null);

  // Handle signal selection with toggle behavior
  const handleSelectSignal = useCallback((signal: SignalEvent) => {
    setSelectedSignal(prev => {
      // If clicking the same signal, deselect it
      if (prev?.index === signal.index && prev?.indicator === signal.indicator) {
        return null;
      }
      // Otherwise, select the new signal
      return signal;
    });
  }, []);
  const [dateRange, setDateRange] = useState<number | null>(null);
  const [chartMode, setChartMode] = useState<'line' | 'candlestick'>('line');
  const [pmoMethod, setPmoMethod] = useState<'A' | 'B'>('A');
  const [visibility, setVisibility] = useState<ChartVisibility>({
    sma: true,
    wma: false,
    ema: false,
    bollinger: true,  // Enable Bollinger by default
    envelopes: true,  // Enable Envelopes by default
    rsi: false,
    macd: false,
    pmo: false,
    ppo: false,
    roc: false,
    williamsR: false,
    stochastic: false,
    obv: false,
    volume: true,
    signals: true,
  });

  // Hidden file input ref
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Check for API key on mount
  const [hasApiKey, setHasApiKey] = useState(false);

  useEffect(() => {
    const savedKey = localStorage.getItem('twelveDataApiKey');
    if (savedKey) {
      setApiKey(savedKey);
      setHasApiKey(true);
    }
  }, []);

  // A symbol picked before an API key existed; loaded once the key is saved
  const pendingSymbolRef = useRef<{ symbol: string; name?: string } | null>(null);

  // Fetch stock data from API
  const fetchStockData = useCallback(async (symbol: string, name?: string) => {
    if (!getApiKey()) {
      pendingSymbolRef.current = { symbol, name };
      setShowApiKeyModal(true);
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const timeSeriesData = await getTimeSeries(symbol, '1day', 365);

      if (timeSeriesData.length === 0) {
        setError(`Twelve Data has no daily prices for ${symbol}. Check the symbol, or try its main exchange listing.`);
        return;
      }

      const stockData = convertToStockData(timeSeriesData);
      setRawData(stockData);
      setFileName(null);
      setStockName(name ?? symbol);
      setCurrentSymbol(symbol);
      setDateRange(null);
      setSelectedSignal(null);
      // Reset comparison when main symbol changes
      setComparisonSymbol(null);
      setRawCompareData([]);
    } catch (err) {
      console.error('Error fetching stock data:', err);
      setError(`Couldn't load ${symbol}. ${errorMessage(err, 'Try again.')}`);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Fetch Comparison Data
  const fetchComparisonData = useCallback(async (symbol: string) => {
    if (!getApiKey()) {
      setShowApiKeyModal(true);
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const timeSeriesData = await getTimeSeries(symbol, '1day', 365);

      if (timeSeriesData.length === 0) {
        setError(`Twelve Data has no daily prices for ${symbol}, so it can't be compared.`);
        return;
      }

      const stockData = convertToStockData(timeSeriesData);
      setRawCompareData(stockData);
      setComparisonSymbol(symbol);
    } catch (err) {
      console.error('Error fetching comparison data:', err);
      setError(`Couldn't load ${symbol} for comparison. ${errorMessage(err, 'Try again.')}`);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Handle symbol selection from search
  const handleSelectSymbol = useCallback((symbol: string, name: string) => {
    fetchStockData(symbol, name);
  }, [fetchStockData]);

  // Handle refresh
  const handleRefresh = useCallback(() => {
    if (currentSymbol) {
      fetchStockData(currentSymbol, stockName ?? undefined);
    }
  }, [currentSymbol, stockName, fetchStockData]);

  // Filter data by date range
  const filteredRawData = useMemo(() => {
    if (dateRange === null || rawData.length === 0) {
      return rawData;
    }
    return rawData.slice(-dateRange);
  }, [rawData, dateRange]);

  // Defer the expensive calculation to keep UI responsive
  const deferredFilteredData = useDeferredValue(filteredRawData);

  // Process data with ALL indicators AND Comparison
  const { processedData, signals } = useMemo(() => {
    if (deferredFilteredData.length === 0) {
      return { processedData: [], signals: [] };
    }

    // Create Comparison Map if available
    const compareMap = new Map<string, number>();
    if (comparisonSymbol && rawCompareData.length > 0) {
      rawCompareData.forEach(d => {
        // Use simpler date string matching
        compareMap.set(d.date.split(' ')[0], d.price);
      });
    }

    const prices = deferredFilteredData.map(d => d.price);
    const highs = deferredFilteredData.map(d => d.high);
    const lows = deferredFilteredData.map(d => d.low);
    const volumes = deferredFilteredData.map(d => d.volume);

    // Moving Averages
    const sma = calculateSMA(prices, 20);
    const wma = calculateWMA(prices, 20);
    const ema = calculateEMA(prices, 12);

    // PMO Moving Averages (for Method A)
    const sma10 = calculateSMA(prices, 10);
    const sma20_pmo = calculateSMA(prices, 20);

    // Oscillators
    const rsi = calculateRSI(prices, 14);
    const macd = calculateMACD(prices, 12, 26, 9);
    const pmo = calculatePMO(prices);
    const ppo = calculatePPO(prices);
    const roc = calculateROC(prices, 12);
    const williamsR = calculateWilliamsR(highs, lows, prices, 14);
    const stochastic = calculateStochastic(highs, lows, prices, 14, 3);

    // Volume Indicators
    const obv = calculateOBV(prices, volumes);

    // Bands & Envelopes
    const bollinger = calculateBollingerBands(prices, 20, 2);
    const envelopes = calculateEnvelopes(prices, 20, 2.5);

    // Generate EVENT-BASED signals (no spam, only on crossovers/zone entries)
    const signalEvents: SignalEvent[] = [];

    const processed: IndicatorData[] = deferredFilteredData.map((d, i) => {
      // Collect all signals from different indicators
      const signals: Array<{
        type: 'Buy' | 'Sell';
        reason: string;
        value?: number;
        indicator: 'sma' | 'wma' | 'ema' | 'bollinger' | 'envelopes' | 'rsi' | 'macd' | 'pmo' | 'ppo' | 'roc' | 'williamsR' | 'stochastic' | 'obv';
      }> = [];

      // Previous values for crossover detection
      const prevPrice = i > 0 ? deferredFilteredData[i - 1].price : NaN;
      const prevClose = i > 0 ? deferredFilteredData[i - 1].price : NaN;

      // ============================================
      // MOVING AVERAGE CROSSOVERS
      // ============================================

      // SMA Crossover
      const prevSma = i > 0 ? sma[i - 1] : NaN;
      if (detectCrossAbove(prevPrice, d.price, prevSma, sma[i])) {
        signals.push({ type: 'Buy', reason: 'Price crossed above SMA', value: sma[i], indicator: 'sma' });
      }
      if (detectCrossBelow(prevPrice, d.price, prevSma, sma[i])) {
        signals.push({ type: 'Sell', reason: 'Price crossed below SMA', value: sma[i], indicator: 'sma' });
      }

      // WMA Crossover
      const prevWma = i > 0 ? wma[i - 1] : NaN;
      if (detectCrossAbove(prevPrice, d.price, prevWma, wma[i])) {
        signals.push({ type: 'Buy', reason: 'Price crossed above WMA', value: wma[i], indicator: 'wma' });
      }
      if (detectCrossBelow(prevPrice, d.price, prevWma, wma[i])) {
        signals.push({ type: 'Sell', reason: 'Price crossed below WMA', value: wma[i], indicator: 'wma' });
      }

      // EMA Crossover
      const prevEma = i > 0 ? ema[i - 1] : NaN;
      if (detectCrossAbove(prevPrice, d.price, prevEma, ema[i])) {
        signals.push({ type: 'Buy', reason: 'Price crossed above EMA', value: ema[i], indicator: 'ema' });
      }
      if (detectCrossBelow(prevPrice, d.price, prevEma, ema[i])) {
        signals.push({ type: 'Sell', reason: 'Price crossed below EMA', value: ema[i], indicator: 'ema' });
      }

      // ============================================
      // RSI - EVENT-BASED (no spam)
      // ============================================

      const rsiVal = rsi[i];
      const prevRsi = i > 0 ? rsi[i - 1] : NaN;

      // RSI, Stochastic and %R all signal on leaving a zone, not entering it: a reading can
      // stay overbought/oversold for weeks in a trend, so the cross back out is the trigger.

      // BUY: RSI crosses back above 30 after being oversold
      if (!isNaN(prevRsi) && prevRsi < 30 && rsiVal >= 30) {
        signals.push({ type: 'Buy', reason: 'RSI left oversold (crossed above 30)', value: rsiVal, indicator: 'rsi' });
      }

      // SELL: RSI crosses back below 70 after being overbought
      if (!isNaN(prevRsi) && prevRsi > 70 && rsiVal <= 70) {
        signals.push({ type: 'Sell', reason: 'RSI left overbought (crossed below 70)', value: rsiVal, indicator: 'rsi' });
      }

      // ============================================
      // MACD - Crossover Detection
      // ============================================

      const macdLine = macd.macdLine[i];
      const signalLine = macd.signalLine[i];
      const prevMacdLine = i > 0 ? macd.macdLine[i - 1] : NaN;
      const prevSignalLine = i > 0 ? macd.signalLine[i - 1] : NaN;

      if (detectCrossAbove(prevMacdLine, macdLine, prevSignalLine, signalLine)) {
        signals.push({ type: 'Buy', reason: 'MACD bullish cross', value: macdLine, indicator: 'macd' });
      }
      if (detectCrossBelow(prevMacdLine, macdLine, prevSignalLine, signalLine)) {
        signals.push({ type: 'Sell', reason: 'MACD bearish cross', value: macdLine, indicator: 'macd' });
      }

      // ============================================
      // PMO - Two Methods
      // ============================================

      const sma10Val = sma10[i];
      const sma20Val = sma20_pmo[i];
      const prevSma10 = i > 0 ? sma10[i - 1] : NaN;
      const prevSma20 = i > 0 ? sma20_pmo[i - 1] : NaN;

      // METHOD A: SMA10 crosses SMA20
      if (detectCrossAbove(prevSma10, sma10Val, prevSma20, sma20Val)) {
        signals.push({ type: 'Buy', reason: 'PMO: SMA10 crossed above SMA20', value: sma10Val, indicator: 'pmo' });
      }
      if (detectCrossBelow(prevSma10, sma10Val, prevSma20, sma20Val)) {
        signals.push({ type: 'Sell', reason: 'PMO: SMA10 crossed below SMA20', value: sma10Val, indicator: 'pmo' });
      }

      // METHOD B: T10-20 crosses zero line
      const t1020 = !isNaN(sma10Val) && !isNaN(sma20Val) ? sma10Val - sma20Val : NaN;
      const prevT1020 = !isNaN(prevSma10) && !isNaN(prevSma20) ? prevSma10 - prevSma20 : NaN;

      if (detectCrossAbove(prevT1020, t1020, 0, 0)) {
        signals.push({ type: 'Buy', reason: 'PMO: T10-20 crossed above 0', value: t1020, indicator: 'pmo' });
      }
      if (detectCrossBelow(prevT1020, t1020, 0, 0)) {
        signals.push({ type: 'Sell', reason: 'PMO: T10-20 crossed below 0', value: t1020, indicator: 'pmo' });
      }

      // ============================================
      // PPO - Dual Mode (Signal Line + Centerline)
      // ============================================

      const ppoVal = ppo.ppo[i];
      const ppoSignal = ppo.signal[i];
      const prevPpo = i > 0 ? ppo.ppo[i - 1] : NaN;
      const prevPpoSignal = i > 0 ? ppo.signal[i - 1] : NaN;

      // Mode 1: Signal-line crossover
      if (detectCrossAbove(prevPpo, ppoVal, prevPpoSignal, ppoSignal)) {
        signals.push({ type: 'Buy', reason: 'PPO crossed above signal', value: ppoVal, indicator: 'ppo' });
      }
      if (detectCrossBelow(prevPpo, ppoVal, prevPpoSignal, ppoSignal)) {
        signals.push({ type: 'Sell', reason: 'PPO crossed below signal', value: ppoVal, indicator: 'ppo' });
      }

      // Mode 2: Centerline cross
      if (detectCrossAbove(prevPpo, ppoVal, 0, 0)) {
        signals.push({ type: 'Buy', reason: 'PPO crossed above 0', value: ppoVal, indicator: 'ppo' });
      }
      if (detectCrossBelow(prevPpo, ppoVal, 0, 0)) {
        signals.push({ type: 'Sell', reason: 'PPO crossed below 0', value: ppoVal, indicator: 'ppo' });
      }

      // ============================================
      // ROC - Zero Line Cross
      // ============================================

      const rocVal = roc[i];
      const prevRoc = i > 0 ? roc[i - 1] : NaN;

      if (detectCrossAbove(prevRoc, rocVal, 0, 0)) {
        signals.push({ type: 'Buy', reason: 'ROC crossed above 0', value: rocVal, indicator: 'roc' });
      }
      if (detectCrossBelow(prevRoc, rocVal, 0, 0)) {
        signals.push({ type: 'Sell', reason: 'ROC crossed below 0', value: rocVal, indicator: 'roc' });
      }

      // ============================================
      // BOLLINGER BANDS - Touch/Break Logic
      // ============================================

      const prevBBUpper = i > 0 ? bollinger.upper[i - 1] : NaN;
      const prevBBLower = i > 0 ? bollinger.lower[i - 1] : NaN;

      // RULE 1: Touch lower band but don't break → BUY (reversal signal)
      if (d.low <= bollinger.lower[i] && d.price >= bollinger.lower[i]) {
        if (prevClose > prevBBLower) { // Avoid repeated triggers
          signals.push({ type: 'Buy', reason: 'BB: Touched lower band (reversal)', value: bollinger.lower[i], indicator: 'bollinger' });
        }
      }

      // RULE 2: Touch upper band but don't break → SELL (reversal signal)
      if (d.high >= bollinger.upper[i] && d.price <= bollinger.upper[i]) {
        if (prevClose < prevBBUpper) {
          signals.push({ type: 'Sell', reason: 'BB: Touched upper band (reversal)', value: bollinger.upper[i], indicator: 'bollinger' });
        }
      }

      // RULE 3: Break ABOVE upper band → BUY (trend continuation)
      if (detectCrossAbove(prevClose, d.price, prevBBUpper, bollinger.upper[i])) {
        signals.push({ type: 'Buy', reason: 'BB: Broke above upper band (bullish trend)', value: bollinger.upper[i], indicator: 'bollinger' });
      }

      // RULE 4: Break BELOW lower band → SELL (trend continuation)
      if (detectCrossBelow(prevClose, d.price, prevBBLower, bollinger.lower[i])) {
        signals.push({ type: 'Sell', reason: 'BB: Broke below lower band (bearish trend)', value: bollinger.lower[i], indicator: 'bollinger' });
      }

      // ============================================
      // MOVING AVERAGE ENVELOPES - Touch/Break Logic
      // ============================================

      const prevEnvUpper = i > 0 ? envelopes.upper[i - 1] : NaN;
      const prevEnvLower = i > 0 ? envelopes.lower[i - 1] : NaN;

      // RULE 1: Touch lower envelope but don't break → BUY (reversal signal)
      if (d.low <= envelopes.lower[i] && d.price >= envelopes.lower[i]) {
        if (prevClose > prevEnvLower) { // Avoid repeated triggers
          signals.push({ type: 'Buy', reason: 'Envelope: Touched lower band (reversal)', value: envelopes.lower[i], indicator: 'envelopes' });
        }
      }

      // RULE 2: Touch upper envelope but don't break → SELL (reversal signal)
      if (d.high >= envelopes.upper[i] && d.price <= envelopes.upper[i]) {
        if (prevClose < prevEnvUpper) {
          signals.push({ type: 'Sell', reason: 'Envelope: Touched upper band (reversal)', value: envelopes.upper[i], indicator: 'envelopes' });
        }
      }

      // RULE 3: Break ABOVE upper envelope → BUY (trend continuation)
      if (detectCrossAbove(prevClose, d.price, prevEnvUpper, envelopes.upper[i])) {
        signals.push({ type: 'Buy', reason: 'Envelope: Broke above upper band (bullish trend)', value: envelopes.upper[i], indicator: 'envelopes' });
      }

      // RULE 4: Break BELOW lower envelope → SELL (trend continuation)
      if (detectCrossBelow(prevClose, d.price, prevEnvLower, envelopes.lower[i])) {
        signals.push({ type: 'Sell', reason: 'Envelope: Broke below lower band (bearish trend)', value: envelopes.lower[i], indicator: 'envelopes' });
      }

      // ============================================
      // WILLIAMS %R - Zone Entry/Exit Events
      // ============================================

      const wrVal = williamsR[i];
      const prevWR = i > 0 ? williamsR[i - 1] : NaN;

      // Cross down out of overbought (below -20)
      if (prevWR >= -20 && wrVal < -20) {
        signals.push({ type: 'Sell', reason: 'Williams %R left overbought (crossed below -20)', value: wrVal, indicator: 'williamsR' });
      }

      // Cross up out of oversold (above -80)
      if (prevWR <= -80 && wrVal > -80) {
        signals.push({ type: 'Buy', reason: 'Williams %R left oversold (crossed above -80)', value: wrVal, indicator: 'williamsR' });
      }

      // ============================================
      // STOCHASTIC - Zone Entry/Exit Events
      // ============================================

      const stochK = stochastic.k[i];
      const prevStochK = i > 0 ? stochastic.k[i - 1] : NaN;

      // Cross up out of oversold (above 20)
      if (prevStochK <= 20 && stochK > 20) {
        signals.push({ type: 'Buy', reason: 'Stochastic left oversold (crossed above 20)', value: stochK, indicator: 'stochastic' });
      }

      // Cross down out of overbought (below 80)
      if (prevStochK >= 80 && stochK < 80) {
        signals.push({ type: 'Sell', reason: 'Stochastic left overbought (crossed below 80)', value: stochK, indicator: 'stochastic' });
      }

      // ============================================
      // OBV - Slope-Based Trend Detection
      // ============================================

      const obvSlopePeriod = 5;
      if (i >= obvSlopePeriod) {
        const obvSlice = obv.slice(i - obvSlopePeriod + 1, i + 1);
        const slope = calculateSlope(obvSlice, obvSlopePeriod);

        const prevObvSlice = obv.slice(i - obvSlopePeriod, i);
        const prevSlope = calculateSlope(prevObvSlice, obvSlopePeriod);

        const slopeCross = detectSlopeCross(prevSlope, slope);
        if (slopeCross === 'up') {
          signals.push({ type: 'Buy', reason: 'OBV trend turned up', value: obv[i], indicator: 'obv' });
        } else if (slopeCross === 'down') {
          signals.push({ type: 'Sell', reason: 'OBV trend turned down', value: obv[i], indicator: 'obv' });
        }
      }

      // Add all signals to the events array
      signals.forEach(sig => {
        signalEvents.push({
          index: i,
          date: d.date,
          price: d.price,
          type: sig.type,
          reason: sig.reason,
          indicatorValue: sig.value,
          indicator: sig.indicator
        });
      });

      // Comparison Lookups
      const dateKey = d.date.split(' ')[0]; // Ensure key format matches
      const compPrice = compareMap.get(dateKey);

      return {
        ...d,
        sma: sma[i],
        wma: wma[i],
        ema: ema[i],
        rsi: rsiVal,
        macd: {
          macdLine: macd.macdLine[i],
          signalLine: macd.signalLine[i],
          histogram: macd.histogram[i],
        },
        pmo: {
          pmo: pmo.pmo[i],
          signal: pmo.signal[i],
          sma10: sma10[i],
          sma20: sma20_pmo[i],
          t1020: !isNaN(sma10[i]) && !isNaN(sma20_pmo[i]) ? sma10[i] - sma20_pmo[i] : NaN,
        },
        ppo: {
          ppo: ppo.ppo[i],
          signal: ppo.signal[i],
          histogram: ppo.histogram[i],
        },
        roc: roc[i],
        williamsR: williamsR[i],
        stochastic: {
          k: stochastic.k[i],
          d: stochastic.d[i],
        },
        obv: obv[i],
        bollingerBands: {
          upper: bollinger.upper[i],
          middle: bollinger.middle[i],
          lower: bollinger.lower[i],
        },
        envelopes: {
          upper: envelopes.upper[i],
          middle: envelopes.middle[i],
          lower: envelopes.lower[i],
        },
        comparisonPrice: compPrice // Add comparison price
      };
    });

    return { processedData: processed, signals: signalEvents };
  }, [deferredFilteredData, rawCompareData, comparisonSymbol]);

  // Show ONLY signals from visible indicators
  // If you toggle SMA on → see only SMA signals
  // If you toggle Bollinger + Envelopes on → see only those signals
  const filteredSignals = useMemo(() => {
    return signals.filter(signal => {
      if (!visibility[signal.indicator]) return false;
      // PMO methods A and B fire on the same bar (SMA10 crossing SMA20 is T10-20 crossing 0),
      // so keep only the selected method's signal instead of counting it twice.
      if (signal.indicator === 'pmo') {
        return signal.reason.startsWith(pmoMethod === 'A' ? 'PMO: SMA10' : 'PMO: T10-20');
      }
      return true;
    });
  }, [signals, visibility, pmoMethod]);

  // Handle file selection
  const handleFileSelect = useCallback(async (file: File) => {
    if (!file.name.toLowerCase().endsWith('.csv')) {
      setError(`"${file.name}" isn't a CSV file. Export the price history from Investing.com as CSV and import that.`);
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const data = await parseCSV(file);
      if (data.length === 0) {
        setError(`No price rows found in "${file.name}". The file needs Investing.com's columns: Date, Price, Open, High, Low, Vol.`);
        return;
      }
      setRawData(data);
      setFileName(file.name);
      setStockName(null);
      setCurrentSymbol(null);
      setDateRange(null);
      setSelectedSignal(null);
      setComparisonSymbol(null);
      setRawCompareData([]);
    } catch (err) {
      console.error('Error parsing CSV:', err);
      setError(`Couldn't read "${file.name}". Check that it's an unedited Investing.com CSV export with readable dates.`);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Handle import button click
  const handleImportClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  // Handle visibility toggle
  const handleVisibilityToggle = useCallback((key: keyof ChartVisibility) => {
    setVisibility(prev => ({ ...prev, [key]: !prev[key] }));
  }, []);

  // Handle file input change
  const handleFileInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelect(e.target.files[0]);
    }
  }, [handleFileSelect]);

  // Handle API key save; load the stock that was picked before the key existed
  const handleApiKeySave = useCallback((key: string) => {
    setHasApiKey(!!key);
    const pending = pendingSymbolRef.current;
    pendingSymbolRef.current = null;
    if (key && pending) fetchStockData(pending.symbol, pending.name);
  }, [fetchStockData]);

  const hasData = processedData.length > 0;

  return (
    <MotionConfig reducedMotion="user">
    <div className="flex flex-col h-screen overflow-hidden">
      <input
        type="file"
        ref={fileInputRef}
        style={{ display: 'none' }}
        accept=".csv,text/csv"
        onChange={(e) => {
          handleFileInputChange(e);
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

      <CompareModal
        isOpen={showCompareModal}
        onClose={() => setShowCompareModal(false)}
        onSelectSymbol={(symbol) => fetchComparisonData(symbol)}
      />

      <Header
        fileName={fileName}
        stockName={stockName}
        data={processedData}
        signals={filteredSignals}
        onImportClick={handleImportClick}
        onSelectSymbol={handleSelectSymbol}
        onApiKeyClick={() => setShowApiKeyModal(true)}
        onRefresh={handleRefresh}
        onError={setError}
        canRefresh={!!currentSymbol}
        isLoading={isLoading}
        hasApiKey={hasApiKey}
        isInWatchlist={currentSymbol ? watchlist.includes(currentSymbol) : false}
        onToggleWatchlist={currentSymbol ? toggleWatchlist : undefined}
        onOpenWatchlist={() => setShowWatchlist(true)}
      />

      {/* Announces loading to screen readers; the visible cue is the spinner in the search box */}
      <p className="sr-only" role="status">{isLoading ? 'Loading price data…' : ''}</p>

      {error && (
        <div
          role="alert"
          className="mx-4 mt-3 flex items-start gap-3 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm text-red-200 shrink-0"
        >
          <AlertTriangle size={16} className="mt-0.5 shrink-0 text-red-400" aria-hidden="true" />
          <p className="flex-1">{error}</p>
          <button
            type="button"
            onClick={() => setError(null)}
            aria-label="Dismiss message"
            className="-m-1 p-1 rounded text-red-300 hover:text-white hover:bg-red-500/20 transition-colors"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      )}

      <main className="flex-1 flex flex-col overflow-hidden">
        <AnimatePresence mode="wait">
          {!hasData ? (
            <motion.div
              key="empty"
              className="flex-1 flex"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <EmptyState onFileSelect={handleFileSelect} />
            </motion.div>
          ) : (
            <motion.div
              key="dashboard"
              className="flex-1 flex flex-col p-4 gap-3 overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Top Control Bar */}
              <div className="shrink-0 flex flex-col gap-3">
                <StatisticsPanel data={processedData} signals={filteredSignals} />
                <div className="flex items-center justify-between">
                  <DateRangeSelector
                    totalDays={rawData.length}
                    selectedRange={dateRange}
                    onRangeChange={setDateRange}
                  />

                  <ChartLegend visibility={visibility} onToggle={handleVisibilityToggle} />

                  {/* PMO Method Toggle - Only visible when PMO is enabled */}
                  {visibility.pmo && (
                    <div className="flex items-center gap-2 px-3 py-1 bg-slate-800/50 rounded-lg border border-slate-700">
                      <span className="text-xs text-slate-400" id="pmo-method-label">PMO:</span>
                      <div className="flex bg-slate-900/50 rounded p-0.5" role="group" aria-labelledby="pmo-method-label">
                        <button
                          type="button"
                          onClick={() => setPmoMethod('A')}
                          aria-pressed={pmoMethod === 'A'}
                          title="Method A: SMA10 crossing SMA20, drawn on the price chart"
                          className={`px-2 py-0.5 text-xs font-medium rounded transition-all ${
                            pmoMethod === 'A'
                              ? 'bg-blue-500 text-white'
                              : 'text-slate-400 hover:text-slate-300'
                          }`}
                        >
                          Method A
                        </button>
                        <button
                          type="button"
                          onClick={() => setPmoMethod('B')}
                          aria-pressed={pmoMethod === 'B'}
                          title="Method B: T10-20 (SMA10 − SMA20) crossing zero, in its own pane"
                          className={`px-2 py-0.5 text-xs font-medium rounded transition-all ${
                            pmoMethod === 'B'
                              ? 'bg-blue-500 text-white'
                              : 'text-slate-400 hover:text-slate-300'
                          }`}
                        >
                          Method B
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setShowCompareModal(true)}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors border ${comparisonSymbol
                        ? 'bg-amber-500/20 text-amber-400 border-amber-500/30 hover:bg-amber-500/30'
                        : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700 hover:text-white'
                        }`}
                    >
                      <GitCompare size={14} />
                      <span>{comparisonSymbol ? 'Comparing' : 'Compare'}</span>
                    </button>

                    <ChartModeToggle
                      mode={chartMode}
                      onModeChange={setChartMode}
                    />
                  </div>
                </div>
              </div>

              {/* Chart + Sidebar */}
              <div className="flex-1 flex gap-4 min-h-0">
                <SignalPanel
                  signals={filteredSignals}
                  hoveredSignalIndex={hoveredSignalIndex}
                  onHoverSignal={setHoveredSignalIndex}
                  selectedSignal={selectedSignal}
                  onSelectSignal={handleSelectSignal}
                />

                <div className="flex-1 flex flex-col gap-4 min-w-0">
                  <motion.div
                    className="glass-card flex-1 min-h-0 overflow-hidden"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    <ChartSection
                      data={processedData}
                      signals={filteredSignals}
                      visibility={visibility}
                      hoveredSignalIndex={hoveredSignalIndex}
                      onHoverSignal={setHoveredSignalIndex}
                      chartMode={chartMode}
                      comparisonSymbol={comparisonSymbol}
                      onRemoveComparison={() => {
                        setComparisonSymbol(null);
                        setRawCompareData([]);
                      }}
                      selectedSignal={selectedSignal}
                      pmoMethod={pmoMethod}
                    />
                  </motion.div>

                  {/* MACD Panel - Shows when MACD is enabled */}
                  {visibility.macd && (
                    <motion.div
                      className="h-[300px] min-h-[200px]"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.15 }}
                    >
                      <OscillatorPane
                        data={processedData}
                        activeOscillator="MACD"
                        onOscillatorChange={() => {}}
                      />
                    </motion.div>
                  )}

                  {/* PMO Panel - Shows only when PMO is enabled AND Method B is selected */}
                  {visibility.pmo && pmoMethod === 'B' && (
                    <motion.div
                      className="h-[300px] min-h-[200px]"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.15 }}
                    >
                      <PMOPane
                        data={processedData}
                        activeOscillator="PMO"
                        onOscillatorChange={() => {}}
                        method={pmoMethod}
                        onMethodChange={setPmoMethod}
                      />
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
    </MotionConfig>
  );
}

export default App;
