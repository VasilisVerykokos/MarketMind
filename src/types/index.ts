export interface StockData {
    date: string;
    originalDate: string;
    price: number;
    open: number;
    high: number;
    low: number;
    volume: number;
    changePercent: number;
}

export interface IndicatorData extends StockData {
    // Moving Averages
    sma?: number;
    wma?: number;
    ema?: number;

    // Oscillators
    rsi?: number;
    macd?: {
        macdLine: number;
        signalLine: number;
        histogram: number;
    };
    pmo?: {
        pmo: number;
        signal: number;
        sma10: number;
        sma20: number;
        t1020: number; // Difference between SMA10 and SMA20
    };
    ppo?: {
        ppo: number;
        signal: number;
        histogram: number;
    };
    roc?: number;
    priceOsc?: number;
    williamsR?: number;
    stochastic?: {
        k: number;
        d: number;
    };

    // Volume
    obv?: number;

    // Bands & Envelopes
    bollingerBands?: {
        upper: number;
        middle: number;
        lower: number;
    };
    envelopes?: {
        upper: number;
        middle: number;
        lower: number;
    };

    // Signals
    signal?: 'Buy' | 'Sell' | 'Hold';
    signalReason?: string;
    comparisonPrice?: number;
}

export interface ChartDomain {
    startIndex: number;
    endIndex: number;
}

export interface SignalEvent {
    index: number;
    date: string;
    price: number;
    type: 'Buy' | 'Sell';
    reason: string;
    indicatorValue?: number;
    indicator: 'sma' | 'wma' | 'ema' | 'bollinger' | 'envelopes' | 'rsi' | 'macd' | 'pmo' | 'ppo' | 'roc' | 'williamsR' | 'stochastic' | 'obv';
}

export interface ChartVisibility {
    // Moving Averages
    sma: boolean;
    wma: boolean;
    ema: boolean;

    // Bands & Envelopes
    bollinger: boolean;
    envelopes: boolean;

    // Oscillators
    rsi: boolean;
    macd: boolean;
    pmo: boolean;
    ppo: boolean;
    roc: boolean;
    williamsR: boolean;
    stochastic: boolean;
    obv: boolean;

    // Other
    volume: boolean;
    signals: boolean;
}

export type OscillatorType = 'RSI' | 'MACD' | 'PMO' | 'PPO' | 'ROC' | 'WilliamsR' | 'Stochastic' | 'OBV';

export interface DashboardState {
    data: IndicatorData[];
    signals: SignalEvent[];
    fileName: string | null;
    hoveredSignalIndex: number | null;
    chartDomain: ChartDomain | null;
    visibility: ChartVisibility;
    activeOscillator: OscillatorType;
}
