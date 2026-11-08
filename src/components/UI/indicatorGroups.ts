import type { SERIES_STYLE } from '../Dashboard/seriesStyle';

type Key = keyof typeof SERIES_STYLE;
// Abbreviations stay as they are in both languages; the two plain words come from the dictionary
type Chips = { envelopes: string; stochastic: string };
export const indicatorGroups = (chips: Chips): { group: 'ma' | 'bands' | 'osc' | 'volume'; items: { key: Key; label: string }[] }[] => [
    { group: 'ma', items: [{ key: 'sma', label: 'SMA 20' }, { key: 'wma', label: 'WMA 20' }, { key: 'ema', label: 'EMA 12' }] },
    { group: 'bands', items: [{ key: 'bollinger', label: 'Bollinger' }, { key: 'envelopes', label: chips.envelopes }] },
    {
        group: 'osc', items: [
            { key: 'rsi', label: 'RSI' }, { key: 'macd', label: 'MACD' }, { key: 'pmo', label: 'PMO' }, { key: 'ppo', label: 'PPO' },
            { key: 'roc', label: 'ROC' }, { key: 'williamsR', label: '%R' }, { key: 'stochastic', label: chips.stochastic },
        ],
    },
    // OBV is a running volume total, not an oscillator
    { group: 'volume', items: [{ key: 'obv', label: 'OBV' }] },
];
