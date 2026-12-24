import type { IndicatorData, SignalEvent, StockData } from '../../../types';

/** What every Advanced tool gets: the whole loaded history, never just the range chosen for the charts. */
export interface ToolProps {
    /** Oldest first. */
    prices: StockData[];
    /** The same days with every indicator worked out. */
    rows: IndicatorData[];
    /** Signals of all 13 indicators; `index` is a position in `rows`. */
    signals: SignalEvent[];
    /** Null for CSV files and the sample, which don't say. */
    currency: string | null;
    stockName: string;
    comparison: { symbol: string; prices: StockData[] } | null;
    /** Opens the dialog that picks the comparison stock. */
    onCompare: () => void;
}
