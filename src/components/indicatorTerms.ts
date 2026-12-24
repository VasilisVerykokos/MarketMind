import type { CoreKey } from '../utils/read';

/** The word-list entry that explains each core indicator. */
export const TERM_FOR: Record<CoreKey, string> = {
    sma: 'moving-average',
    macd: 'macd',
    rsi: 'rsi',
    stochastic: 'stochastic',
    bollinger: 'bollinger-bands',
    obv: 'obv',
};
