import {
  calculateRSI, calculateMACD, calculateSMA, calculateEMA, calculateWMA,
  calculateROC, calculatePMO, calculatePPO, calculateBollingerBands,
  calculateEnvelopes, calculateWilliamsR, calculateStochastic, calculateOBV
} from './indicators';
import { detectCrossAbove, detectCrossBelow, calculateSlope, detectSlopeCross } from './signalDetection';
import { dayKey } from './tools/riskReport';
import type { StockData, IndicatorData, SignalEvent } from '../types';

/**
 * Computes every indicator and the event-based buy/sell signals for a price series (oldest first).
 * Moved verbatim from App.tsx so the dashboard, the read and the track records share one implementation.
 */
export function analyze(
  deferredFilteredData: StockData[],
  rawCompareData: StockData[] = [],
  comparisonSymbol: string | null = null
): { processedData: IndicatorData[]; signals: SignalEvent[] } {
    if (deferredFilteredData.length === 0) {
      return { processedData: [], signals: [] };
    }

    // Create Comparison Map if available
    const compareMap = new Map<string, number>();
    if (comparisonSymbol && rawCompareData.length > 0) {
      rawCompareData.forEach(d => {
        // By calendar day: the two series may write their dates differently (CSV vs Twelve Data)
        compareMap.set(dayKey(d.date), d.price);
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
        signals.push({ type: 'Buy', reason: 'MACD crossed above signal line', value: macdLine, indicator: 'macd' });
      }
      if (detectCrossBelow(prevMacdLine, macdLine, prevSignalLine, signalLine)) {
        signals.push({ type: 'Sell', reason: 'MACD crossed below signal line', value: macdLine, indicator: 'macd' });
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
          signals.push({ type: 'Buy', reason: 'BB: Touched lower band, closed inside', value: bollinger.lower[i], indicator: 'bollinger' });
        }
      }

      // RULE 2: Touch upper band but don't break → SELL (reversal signal)
      if (d.high >= bollinger.upper[i] && d.price <= bollinger.upper[i]) {
        if (prevClose < prevBBUpper) {
          signals.push({ type: 'Sell', reason: 'BB: Touched upper band, closed inside', value: bollinger.upper[i], indicator: 'bollinger' });
        }
      }

      // RULE 3: Break ABOVE upper band → BUY (trend continuation)
      if (detectCrossAbove(prevClose, d.price, prevBBUpper, bollinger.upper[i])) {
        signals.push({ type: 'Buy', reason: 'BB: Closed above upper band', value: bollinger.upper[i], indicator: 'bollinger' });
      }

      // RULE 4: Break BELOW lower band → SELL (trend continuation)
      if (detectCrossBelow(prevClose, d.price, prevBBLower, bollinger.lower[i])) {
        signals.push({ type: 'Sell', reason: 'BB: Closed below lower band', value: bollinger.lower[i], indicator: 'bollinger' });
      }

      // ============================================
      // MOVING AVERAGE ENVELOPES - Touch/Break Logic
      // ============================================

      const prevEnvUpper = i > 0 ? envelopes.upper[i - 1] : NaN;
      const prevEnvLower = i > 0 ? envelopes.lower[i - 1] : NaN;

      // RULE 1: Touch lower envelope but don't break → BUY (reversal signal)
      if (d.low <= envelopes.lower[i] && d.price >= envelopes.lower[i]) {
        if (prevClose > prevEnvLower) { // Avoid repeated triggers
          signals.push({ type: 'Buy', reason: 'Envelope: Touched lower band, closed inside', value: envelopes.lower[i], indicator: 'envelopes' });
        }
      }

      // RULE 2: Touch upper envelope but don't break → SELL (reversal signal)
      if (d.high >= envelopes.upper[i] && d.price <= envelopes.upper[i]) {
        if (prevClose < prevEnvUpper) {
          signals.push({ type: 'Sell', reason: 'Envelope: Touched upper band, closed inside', value: envelopes.upper[i], indicator: 'envelopes' });
        }
      }

      // RULE 3: Break ABOVE upper envelope → BUY (trend continuation)
      if (detectCrossAbove(prevClose, d.price, prevEnvUpper, envelopes.upper[i])) {
        signals.push({ type: 'Buy', reason: 'Envelope: Closed above upper band', value: envelopes.upper[i], indicator: 'envelopes' });
      }

      // RULE 4: Break BELOW lower envelope → SELL (trend continuation)
      if (detectCrossBelow(prevClose, d.price, prevEnvLower, envelopes.lower[i])) {
        signals.push({ type: 'Sell', reason: 'Envelope: Closed below lower band', value: envelopes.lower[i], indicator: 'envelopes' });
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
      const compPrice = compareMap.get(dayKey(d.date));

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
}
