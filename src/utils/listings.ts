// Search results: US common stock first (what the free plan covers and what beginners usually mean),
// then other US listings such as ETFs, then other exchanges. Sort is stable, so Twelve Data's own order holds within each.
// Type-only import keeps this file runnable by scripts/check-read.ts under plain Node.
import type { SymbolSearchResult } from '../services/twelveDataApi';

export const isUS = (r: Pick<SymbolSearchResult, 'country'>) => r.country === 'United States';
export const isCommonStock = (r: Pick<SymbolSearchResult, 'instrument_type'>) => r.instrument_type === 'Common Stock';

const rank = (r: SymbolSearchResult) => (isUS(r) ? (isCommonStock(r) ? 0 : 1) : 2);

export const rankListings = (results: SymbolSearchResult[]): SymbolSearchResult[] =>
    [...results].sort((a, b) => rank(a) - rank(b));
