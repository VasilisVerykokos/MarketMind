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

/**
 * Search for stock symbols
 */
export const searchSymbol = async (query: string): Promise<SymbolSearchResult[]> => {
    if (!query || query.length < 1) return [];

    try {
        const response = await fetch(
            `${BASE_URL}/symbol_search?symbol=${encodeURIComponent(query)}&outputsize=10`
        );

        const data = await response.json();

        if (data.data && Array.isArray(data.data)) {
            return data.data;
        }

        return [];
    } catch (error) {
        console.error('Symbol search error:', error);
        return [];
    }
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
        const response = await fetch(
            `${BASE_URL}/quote?symbol=${encodeURIComponent(symbol)}&apikey=${apiKey}`
        );

        const data = await response.json();

        if (data.code) {
            console.error('Quote API error:', data.message);
            return null;
        }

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
        console.warn('No API key set. Get one at https://twelvedata.com/register');
        return [];
    }

    try {
        const response = await fetch(
            `${BASE_URL}/time_series?symbol=${encodeURIComponent(symbol)}&interval=${interval}&outputsize=${outputsize}&apikey=${apiKey}`
        );

        const data: TimeSeriesResponse = await response.json();

        if (!data.values || !Array.isArray(data.values)) {
            console.error('Time series API error:', data);
            return [];
        }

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
    } catch (error) {
        console.error('Time series fetch error:', error);
        return [];
    }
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
