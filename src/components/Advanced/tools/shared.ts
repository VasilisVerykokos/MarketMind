import type { StockData } from '../../../types';

/** Changes when another history is loaded (not when the language or the name shown does), so a tool starts afresh. */
export const stockKey = (prices: readonly StockData[]) => {
    const first = prices[0], last = prices[prices.length - 1];
    return `${prices.length}|${first?.date}|${first?.price}|${last?.date}|${last?.price}`;
};
