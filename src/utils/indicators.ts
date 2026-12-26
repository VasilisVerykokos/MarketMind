import type { StockData, IndicatorData } from '../types';

// ============================================
// MOVING AVERAGES
// ============================================

export const calculateSMA = (data: number[], window: number): number[] => {
    const sma = new Array(data.length).fill(NaN);
    for (let i = window - 1; i < data.length; i++) {
        const slice = data.slice(i - window + 1, i + 1);
        const sum = slice.reduce((a, b) => a + b, 0);
        sma[i] = sum / window;
    }
    return sma;
};

export const calculateWMA = (data: number[], window: number): number[] => {
    const wma = new Array(data.length).fill(NaN);
    const weightSum = (window * (window + 1)) / 2;

    for (let i = window - 1; i < data.length; i++) {
        let weightedSum = 0;
        for (let j = 0; j < window; j++) {
            weightedSum += data[i - window + 1 + j] * (j + 1);
        }
        wma[i] = weightedSum / weightSum;
    }
    return wma;
};

export const calculateEMA = (data: number[], window: number): number[] => {
    const ema = new Array(data.length).fill(NaN);
    const k = 2 / (window + 1);

    // An average of another average starts with NaN: seed from the first real value, or NaN spreads to every day
    const start = data.findIndex(v => !isNaN(v));
    const first = start + window - 1;
    if (start === -1 || first >= data.length) return ema;

    // Start with SMA for the first valid point
    let sum = 0;
    for (let i = start; i <= first; i++) {
        sum += data[i];
    }
    ema[first] = sum / window;

    for (let i = first + 1; i < data.length; i++) {
        ema[i] = data[i] * k + ema[i - 1] * (1 - k);
    }
    return ema;
};

// ============================================
// OSCILLATORS
// ============================================

// RSI using SMA approach (as per user notebook)
export const calculateRSI = (data: number[], period: number = 14): number[] => {
    const rsi = new Array(data.length).fill(NaN);

    const changes = [];
    for (let i = 1; i < data.length; i++) {
        changes.push(data[i] - data[i - 1]);
    }

    const gains = changes.map(c => c > 0 ? c : 0);
    const losses = changes.map(c => c < 0 ? Math.abs(c) : 0);

    const avgGains = calculateSMA(gains, period);
    const avgLosses = calculateSMA(losses, period);

    for (let i = 0; i < avgGains.length; i++) {
        const gain = avgGains[i];
        const loss = avgLosses[i];

        if (isNaN(gain) || isNaN(loss)) continue;

        let rs = 0;
        if (loss === 0) {
            rs = gain === 0 ? 0 : 100;
        } else {
            rs = gain / loss;
        }

        const val = 100 - (100 / (1 + rs));
        rsi[i + 1] = val;
    }

    return rsi;
};

// MACD - Moving Average Convergence Divergence
export const calculateMACD = (data: number[], fast: number = 12, slow: number = 26, signal: number = 9) => {
    const emaFast = calculateEMA(data, fast);
    const emaSlow = calculateEMA(data, slow);

    const macdLine = new Array(data.length).fill(NaN);
    for (let i = 0; i < data.length; i++) {
        if (!isNaN(emaFast[i]) && !isNaN(emaSlow[i])) {
            macdLine[i] = emaFast[i] - emaSlow[i];
        }
    }

    const firstValid = macdLine.findIndex(v => !isNaN(v));
    if (firstValid === -1) return { macdLine, signalLine: macdLine, histogram: macdLine };

    const validMacd = macdLine.slice(firstValid);
    const validSignal = calculateEMA(validMacd, signal);

    const signalLine = new Array(data.length).fill(NaN);
    const histogram = new Array(data.length).fill(NaN);

    for (let i = 0; i < validSignal.length; i++) {
        signalLine[firstValid + i] = validSignal[i];
        if (!isNaN(macdLine[firstValid + i]) && !isNaN(validSignal[i])) {
            histogram[firstValid + i] = macdLine[firstValid + i] - validSignal[i];
        }
    }

    return { macdLine, signalLine, histogram };
};

// ROC - Rate of Change
export const calculateROC = (data: number[], period: number = 12): number[] => {
    const roc = new Array(data.length).fill(NaN);

    for (let i = period; i < data.length; i++) {
        if (data[i - period] !== 0) {
            roc[i] = ((data[i] - data[i - period]) / data[i - period]) * 100;
        }
    }

    return roc;
};

// PMO - Price Momentum Oscillator
export const calculatePMO = (data: number[], rocPeriod: number = 1, smoothing1: number = 35, smoothing2: number = 20, signalPeriod: number = 10) => {
    // Step 1: Calculate ROC
    const roc = new Array(data.length).fill(NaN);
    for (let i = rocPeriod; i < data.length; i++) {
        if (data[i - rocPeriod] !== 0) {
            roc[i] = ((data[i] / data[i - rocPeriod]) - 1) * 100;
        }
    }

    // Step 2: First smoothing (EMA of ROC)
    const firstValid = roc.findIndex(v => !isNaN(v));
    if (firstValid === -1) {
        return { pmo: new Array(data.length).fill(NaN), signal: new Array(data.length).fill(NaN) };
    }

    const validRoc = roc.slice(firstValid).map(v => isNaN(v) ? 0 : v);
    const smooth1 = calculateEMA(validRoc, smoothing1);

    // Step 3: Second smoothing (EMA of first smoothing) * 10
    const smooth2 = calculateEMA(smooth1, smoothing2);
    const pmoValues = smooth2.map(v => v * 10);

    // Step 4: Signal line (EMA of PMO)
    const signalValues = calculateEMA(pmoValues, signalPeriod);

    // Map back to original array length
    const pmo = new Array(data.length).fill(NaN);
    const signal = new Array(data.length).fill(NaN);

    for (let i = 0; i < pmoValues.length; i++) {
        pmo[firstValid + i] = pmoValues[i];
        signal[firstValid + i] = signalValues[i];
    }

    return { pmo, signal };
};

// Price Oscillator (absolute difference between two EMAs)
export const calculatePriceOsc = (data: number[], shortPeriod: number = 12, longPeriod: number = 26): number[] => {
    const emaShort = calculateEMA(data, shortPeriod);
    const emaLong = calculateEMA(data, longPeriod);

    const priceOsc = new Array(data.length).fill(NaN);

    for (let i = 0; i < data.length; i++) {
        if (!isNaN(emaShort[i]) && !isNaN(emaLong[i])) {
            priceOsc[i] = emaShort[i] - emaLong[i];
        }
    }

    return priceOsc;
};

// PPO - Percentage Price Oscillator
export const calculatePPO = (data: number[], shortPeriod: number = 12, longPeriod: number = 26, signalPeriod: number = 9) => {
    const emaShort = calculateEMA(data, shortPeriod);
    const emaLong = calculateEMA(data, longPeriod);

    const ppoLine = new Array(data.length).fill(NaN);

    for (let i = 0; i < data.length; i++) {
        if (!isNaN(emaShort[i]) && !isNaN(emaLong[i]) && emaLong[i] !== 0) {
            ppoLine[i] = ((emaShort[i] - emaLong[i]) / emaLong[i]) * 100;
        }
    }

    const firstValid = ppoLine.findIndex(v => !isNaN(v));
    if (firstValid === -1) {
        return { ppo: ppoLine, signal: ppoLine, histogram: ppoLine };
    }

    const validPPO = ppoLine.slice(firstValid);
    const validSignal = calculateEMA(validPPO, signalPeriod);

    const signalLine = new Array(data.length).fill(NaN);
    const histogram = new Array(data.length).fill(NaN);

    for (let i = 0; i < validSignal.length; i++) {
        signalLine[firstValid + i] = validSignal[i];
        if (!isNaN(ppoLine[firstValid + i]) && !isNaN(validSignal[i])) {
            histogram[firstValid + i] = ppoLine[firstValid + i] - validSignal[i];
        }
    }

    return { ppo: ppoLine, signal: signalLine, histogram };
};

// Williams %R
export const calculateWilliamsR = (high: number[], low: number[], close: number[], period: number = 14): number[] => {
    const williamsR = new Array(close.length).fill(NaN);

    for (let i = period - 1; i < close.length; i++) {
        const highSlice = high.slice(i - period + 1, i + 1);
        const lowSlice = low.slice(i - period + 1, i + 1);

        const highestHigh = Math.max(...highSlice);
        const lowestLow = Math.min(...lowSlice);

        if (highestHigh !== lowestLow) {
            williamsR[i] = ((highestHigh - close[i]) / (highestHigh - lowestLow)) * -100;
        }
    }

    return williamsR;
};

// Stochastic Oscillator
export const calculateStochastic = (high: number[], low: number[], close: number[], kPeriod: number = 14, dPeriod: number = 3) => {
    const kValues = new Array(close.length).fill(NaN);

    for (let i = kPeriod - 1; i < close.length; i++) {
        const highSlice = high.slice(i - kPeriod + 1, i + 1);
        const lowSlice = low.slice(i - kPeriod + 1, i + 1);

        const highestHigh = Math.max(...highSlice);
        const lowestLow = Math.min(...lowSlice);

        if (highestHigh !== lowestLow) {
            kValues[i] = ((close[i] - lowestLow) / (highestHigh - lowestLow)) * 100;
        }
    }

    // %D is SMA of %K
    const dValues = calculateSMA(kValues.map(v => isNaN(v) ? 0 : v), dPeriod);

    // Fix: only return valid D values where K was valid
    for (let i = 0; i < dValues.length; i++) {
        if (isNaN(kValues[i])) {
            dValues[i] = NaN;
        }
    }

    return { k: kValues, d: dValues };
};

// ============================================
// BANDS & ENVELOPES
// ============================================

// Standard Deviation helper
const calculateStdDev = (data: number[], period: number): number[] => {
    const stdDev = new Array(data.length).fill(NaN);

    for (let i = period - 1; i < data.length; i++) {
        const slice = data.slice(i - period + 1, i + 1);
        const mean = slice.reduce((a, b) => a + b, 0) / period;
        const squaredDiffs = slice.map(v => Math.pow(v - mean, 2));
        const variance = squaredDiffs.reduce((a, b) => a + b, 0) / period;
        stdDev[i] = Math.sqrt(variance);
    }

    return stdDev;
};

// Bollinger Bands
export const calculateBollingerBands = (data: number[], period: number = 20, stdDevMultiplier: number = 2) => {
    const middle = calculateSMA(data, period);
    const stdDev = calculateStdDev(data, period);

    const upper = new Array(data.length).fill(NaN);
    const lower = new Array(data.length).fill(NaN);

    for (let i = 0; i < data.length; i++) {
        if (!isNaN(middle[i]) && !isNaN(stdDev[i])) {
            upper[i] = middle[i] + (stdDevMultiplier * stdDev[i]);
            lower[i] = middle[i] - (stdDevMultiplier * stdDev[i]);
        }
    }

    return { upper, middle, lower };
};

// Filter Envelopes (percentage-based)
export const calculateEnvelopes = (data: number[], period: number = 20, percentage: number = 2.5) => {
    const middle = calculateSMA(data, period);

    const upper = new Array(data.length).fill(NaN);
    const lower = new Array(data.length).fill(NaN);

    for (let i = 0; i < data.length; i++) {
        if (!isNaN(middle[i])) {
            const offset = middle[i] * (percentage / 100);
            upper[i] = middle[i] + offset;
            lower[i] = middle[i] - offset;
        }
    }

    return { upper, middle, lower };
};

// ============================================
// OBV - On-Balance Volume
// ============================================

export const calculateOBV = (close: number[], volume: number[]): number[] => {
    const obv = new Array(close.length).fill(NaN);

    if (close.length === 0) return obv;

    obv[0] = volume[0];

    for (let i = 1; i < close.length; i++) {
        if (close[i] > close[i - 1]) {
            obv[i] = obv[i - 1] + volume[i];
        } else if (close[i] < close[i - 1]) {
            obv[i] = obv[i - 1] - volume[i];
        } else {
            obv[i] = obv[i - 1];
        }
    }

    return obv;
};

// ============================================
// LEGACY HELPER (for backwards compatibility)
// ============================================

export const calculateIndicators = (data: StockData[]): IndicatorData[] => {
    const prices = data.map(d => d.price);
    const rsi = calculateRSI(prices, 14);
    const macd = calculateMACD(prices);

    return data.map((d, i) => {
        let signal: 'Buy' | 'Sell' | 'Hold' = 'Hold';
        if (rsi[i] < 30) signal = 'Buy';
        if (rsi[i] > 70) signal = 'Sell';

        return {
            ...d,
            rsi: rsi[i],
            macd: {
                macdLine: macd.macdLine[i],
                signalLine: macd.signalLine[i],
                histogram: macd.histogram[i]
            },
            signal
        };
    });
};
