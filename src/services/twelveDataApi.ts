// Twelve Data API Service
// Get your free API key at: https://twelvedata.com/register
import { rankListings } from '../utils/listings';

const BASE_URL = 'https://api.twelvedata.com';

// Store API key - can be set via environment or directly
let apiKey = import.meta.env.VITE_TWELVE_DATA_API_KEY || '';

export const setApiKey = (key: string) => {
    apiKey = key;
};

export const getApiKey = () => apiKey;

// Types
export interface SymbolSearchResult {
    symbol: string;
    instrument_name: string;
    exchange: string;
    mic_code: string;
    exchange_timezone: string;
    instrument_type: string;
    country: string;
    currency: string;
}

export interface StockQuote {
    symbol: string;
    name: string;
    exchange: string;
    datetime: string;
    open: number;
    high: number;
    low: number;
    close: number;
    volume: number;
    previous_close: number;
    change: number;
    percent_change: number;
    is_market_open: boolean;
}

export interface TimeSeriesData {
    datetime: string;
    open: number;
    high: number;
    low: number;
    close: number;
    volume: number;
}

export interface TimeSeriesResponse {
    meta: {
        symbol: string;
        interval: string;
        currency: string;
        exchange_timezone: string;
        exchange: string;
        type: string;
    };
    values: TimeSeriesData[];
    status: string;
}

// API Functions

/** What went wrong, so the interface can explain it in the user's language (see i18n errors.api). */
export type ApiErrorKind = 'auth' | 'rate' | 'plan' | 'network' | 'unreadable' | 'noKey' | 'other';

export class ApiError extends Error {
    readonly kind: ApiErrorKind;
    readonly code?: number;
    constructor(kind: ApiErrorKind, message: string, code?: number) {
        super(message);
        this.kind = kind;
        this.code = code;
    }
}

const kindFor = (code?: number, message = ''): ApiErrorKind => {
    // Twelve Data answers symbols outside the user's plan (e.g. non-US exchanges on the free plan)
    // with a 4xx whose message points to upgrading
    if (/\b(plan|upgrad)/i.test(message)) return 'plan';
    return code === 401 || code === 403 ? 'auth' : code === 429 ? 'rate' : 'other';
};

/**
 * Fetch a Twelve Data endpoint. Throws an ApiError on network failures and API errors
 * (Twelve Data reports errors as { status: 'error', code, message }).
 */
const request = async <T>(path: string): Promise<T> => {
    let response: Response;
    try {
        response = await fetch(`${BASE_URL}${path}`);
    } catch {
        throw new ApiError('network', "Couldn't reach Twelve Data.");
    }

    const data = await response.json().catch(() => null);
    if (!data) {
        throw new ApiError('unreadable', 'Twelve Data sent a response that could not be read.');
    }
    if (data.status === 'error' || data.code) {
        throw new ApiError(kindFor(data.code, data.message), data.message || 'Twelve Data returned an error.', data.code);
    }
    return data as T;
};

/**
 * Check a key before saving it. Resolves when Twelve Data accepts it, throws otherwise.
 */
export const validateApiKey = async (key: string): Promise<void> => {
    try {
        await request(`/api_usage?apikey=${encodeURIComponent(key)}`);
    } catch (error) {
        // Only an auth failure (or no answer at all) proves nothing good; other API errors shouldn't block saving.
        if (!(error instanceof ApiError) || (error.kind !== 'other' && error.kind !== 'plan')) throw error;
    }
};

/**
 * Search for stock symbols
 */
export const searchSymbol = async (query: string): Promise<SymbolSearchResult[]> => {
    if (!query) return [];

    const data = await request<{ data?: SymbolSearchResult[] }>(
        `/symbol_search?symbol=${encodeURIComponent(query)}&outputsize=10`
    );
    return Array.isArray(data.data) ? rankListings(data.data) : [];
};

// A listing is a ticker plus the exchange (MIC) it was picked on. Without the MIC, Twelve Data
// assumes the US market, so "SAP" picked on XETRA would load the US listing and "MC" (LVMH, Paris)
// a different company altogether.
const micParam = (mic?: string) => (mic ? `&mic_code=${encodeURIComponent(mic)}` : '');

/** Storage form for a listing, e.g. "SAP:XETR"; a bare "AAPL" (older watchlists) still parses. */
export const listingKey = (symbol: string, mic?: string | null) => (mic ? `${symbol}:${mic}` : symbol);
export const parseListing = (key: string) => {
    const [symbol, mic] = key.split(':');
    return { symbol, mic: mic || undefined };
};

/**
 * Get real-time quote for a symbol
 */
export const getQuote = async (symbol: string, mic?: string): Promise<StockQuote | null> => {
    if (!apiKey) {
        console.warn('No API key set. Get one at https://twelvedata.com/register');
        return null;
    }

    try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any -- raw Twelve Data quote payload, fields parsed below
        const data = await request<any>(
            `/quote?symbol=${encodeURIComponent(symbol)}${micParam(mic)}&apikey=${encodeURIComponent(apiKey)}`
        );

        return {
            symbol: data.symbol,
            name: data.name,
            exchange: data.exchange,
            datetime: data.datetime,
            open: parseFloat(data.open),
            high: parseFloat(data.high),
            low: parseFloat(data.low),
            close: parseFloat(data.close),
            volume: parseInt(data.volume),
            previous_close: parseFloat(data.previous_close),
            change: parseFloat(data.change),
            percent_change: parseFloat(data.percent_change),
            is_market_open: data.is_market_open,
        };
    } catch (error) {
        console.error('Quote fetch error:', error);
        return null;
    }
};

/**
 * Get historical time series data
 */
export const getTimeSeries = async (
    symbol: string,
    interval: '1day' | '1week' | '1month' | '1min' | '5min' | '15min' | '30min' | '1h' = '1day',
    // About 5 years of daily bars: one API call either way, and enough signals for meaningful track records.
    outputsize: number = 1260,
    mic?: string
): Promise<{ values: TimeSeriesData[]; currency: string | null }> => {
    if (!apiKey) {
        throw new ApiError('noKey', 'No Twelve Data API key set.');
    }

    const data = await request<TimeSeriesResponse>(
        `/time_series?symbol=${encodeURIComponent(symbol)}${micParam(mic)}&interval=${interval}&outputsize=${outputsize}&apikey=${encodeURIComponent(apiKey)}`
    );

    const currency = data.meta?.currency || null;
    if (!Array.isArray(data.values)) return { values: [], currency };

    // Parse and reverse (API returns newest first)
    const values = data.values
        .map(item => ({
            datetime: item.datetime,
            open: parseFloat(item.open as unknown as string),
            high: parseFloat(item.high as unknown as string),
            low: parseFloat(item.low as unknown as string),
            close: parseFloat(item.close as unknown as string),
            volume: parseInt(item.volume as unknown as string),
        }))
        .reverse(); // Oldest first for charting
    return { values, currency };
};

/**
 * Convert Twelve Data time series to our StockData format
 */
export const convertToStockData = (data: TimeSeriesData[]) => {
    return data.map(item => ({
        date: item.datetime,
        originalDate: item.datetime,
        open: item.open,
        high: item.high,
        low: item.low,
        price: item.close,
        volume: item.volume,
        changePercent: 0, // Will be calculated
    }));
};
