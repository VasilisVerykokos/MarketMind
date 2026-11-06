// Twelve Data API Service
// Get your free API key at: https://twelvedata.com/register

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

const describeApiError = (data: { code?: number; message?: string }) => {
    if (data.code === 401 || data.code === 403) {
        return 'Twelve Data rejected the API key. Check the key in API key settings.';
    }
    if (data.code === 429) {
        return 'Twelve Data rate limit reached. Wait a minute and try again.';
    }
    return data.message || 'Twelve Data returned an error. Try again.';
};

/**
 * Fetch a Twelve Data endpoint. Throws an Error with a user-readable message on
 * network failures and API errors (Twelve Data reports errors as { status: 'error', code, message }).
 */
const request = async <T>(path: string): Promise<T> => {
    let response: Response;
    try {
        response = await fetch(`${BASE_URL}${path}`);
    } catch {
        throw new Error("Couldn't reach Twelve Data. Check your connection and try again.");
    }

    const data = await response.json().catch(() => null);
    if (!data) {
        throw new Error('Twelve Data sent a response that could not be read. Try again.');
    }
    if (data.status === 'error' || data.code) {
        const error = new Error(describeApiError(data)) as Error & { code?: number };
        error.code = data.code;
        throw error;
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
        const code = (error as { code?: number }).code;
        // Only an auth failure proves the key is bad; other API errors shouldn't block saving.
        if (code === undefined || code === 401 || code === 403) throw error;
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
    return Array.isArray(data.data) ? data.data : [];
};

/**
 * Get real-time quote for a symbol
 */
export const getQuote = async (symbol: string): Promise<StockQuote | null> => {
    if (!apiKey) {
        console.warn('No API key set. Get one at https://twelvedata.com/register');
        return null;
    }

    try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any -- raw Twelve Data quote payload, fields parsed below
        const data = await request<any>(
            `/quote?symbol=${encodeURIComponent(symbol)}&apikey=${encodeURIComponent(apiKey)}`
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
    outputsize: number = 365
): Promise<TimeSeriesData[]> => {
    if (!apiKey) {
        throw new Error('Add a Twelve Data API key to load live prices.');
    }

    const data = await request<TimeSeriesResponse>(
        `/time_series?symbol=${encodeURIComponent(symbol)}&interval=${interval}&outputsize=${outputsize}&apikey=${encodeURIComponent(apiKey)}`
    );

    if (!Array.isArray(data.values)) return [];

    // Parse and reverse (API returns newest first)
    return data.values
        .map(item => ({
            datetime: item.datetime,
            open: parseFloat(item.open as unknown as string),
            high: parseFloat(item.high as unknown as string),
            low: parseFloat(item.low as unknown as string),
            close: parseFloat(item.close as unknown as string),
            volume: parseInt(item.volume as unknown as string),
        }))
        .reverse(); // Oldest first for charting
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
