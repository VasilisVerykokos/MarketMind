import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, FileSpreadsheet, Image, ChevronDown } from 'lucide-react';
import type { IndicatorData, SignalEvent } from '../../types';

interface ExportButtonProps {
    data: IndicatorData[];
    /** Signals from the indicators currently on; written to the CSV's Signals column. */
    signals: SignalEvent[];
    onError: (message: string) => void;
}

// Quote a CSV cell when it contains a delimiter, quote or line break
const csvCell = (value: string | number) => {
    const s = String(value);
    return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

const today = () => new Date().toISOString().split('T')[0];

const download = (href: string, filename: string) => {
    const link = document.createElement('a');
    link.href = href;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

export const ExportButton: React.FC<ExportButtonProps> = ({ data, signals, onError }) => {
    const [isOpen, setIsOpen] = useState(false);

    const signalsByIndex = useMemo(() => {
        const map = new Map<number, string[]>();
        for (const s of signals) {
            map.set(s.index, [...(map.get(s.index) ?? []), `${s.type}: ${s.reason}`]);
        }
        return map;
    }, [signals]);

    const exportToCSV = () => {
        setIsOpen(false);
        if (data.length === 0) return;

        const headers = [
            'Date', 'Open', 'High', 'Low', 'Close', 'Volume',
            'SMA_20', 'WMA_20', 'EMA_12', 'RSI_14',
            'MACD', 'MACD_Signal', 'MACD_Histogram',
            'Bollinger_Upper', 'Bollinger_Middle', 'Bollinger_Lower',
            'Williams_R', 'Stochastic_K', 'Stochastic_D',
            'OBV', 'ROC', 'Signals'
        ];

        const rows = data.map((d, i) => [
            d.date,
            d.open?.toFixed(2) ?? '',
            d.high?.toFixed(2) ?? '',
            d.low?.toFixed(2) ?? '',
            d.price?.toFixed(2) ?? '',
            d.volume ?? '',
            d.sma?.toFixed(2) ?? '',
            d.wma?.toFixed(2) ?? '',
            d.ema?.toFixed(2) ?? '',
            d.rsi?.toFixed(2) ?? '',
            d.macd?.macdLine?.toFixed(4) ?? '',
            d.macd?.signalLine?.toFixed(4) ?? '',
            d.macd?.histogram?.toFixed(4) ?? '',
            d.bollingerBands?.upper?.toFixed(2) ?? '',
            d.bollingerBands?.middle?.toFixed(2) ?? '',
            d.bollingerBands?.lower?.toFixed(2) ?? '',
            d.williamsR?.toFixed(2) ?? '',
            d.stochastic?.k?.toFixed(2) ?? '',
            d.stochastic?.d?.toFixed(2) ?? '',
            d.obv?.toFixed(0) ?? '',
            d.roc?.toFixed(2) ?? '',
            signalsByIndex.get(i)?.join('; ') ?? ''
        ]);

        const csvContent = [headers, ...rows].map(row => row.map(csvCell).join(',')).join('\n');
        const url = URL.createObjectURL(new Blob([csvContent], { type: 'text/csv;charset=utf-8;' }));
        download(url, `stock_analysis_${today()}.csv`);
        URL.revokeObjectURL(url);
    };

    const exportToPNG = async () => {
        setIsOpen(false);
        const chartElement = document.querySelector<HTMLElement>('[data-export="main-chart"]');
        if (!chartElement) {
            onError("Couldn't find the price chart to export. Make sure the chart is showing, then try again.");
            return;
        }

        try {
            const html2canvas = (await import('html2canvas')).default;
            const canvas = await html2canvas(chartElement, {
                backgroundColor: '#0f172a',
                scale: 2,
            });
            download(canvas.toDataURL('image/png'), `chart_${today()}.png`);
        } catch (error) {
            console.error('Failed to export PNG:', error);
            onError("Couldn't create the chart image. Try again, or export the data as CSV instead.");
        }
    };

    return (
        <div
            className="relative"
            onKeyDown={e => {
                if (e.key === 'Escape' && isOpen) {
                    e.stopPropagation();
                    setIsOpen(false);
                }
            }}
        >
            <motion.button
                type="button"
                aria-haspopup="true"
                aria-expanded={isOpen}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-700/50 hover:bg-slate-700 text-slate-300 text-sm font-medium transition-colors border border-slate-600/50"
                onClick={() => setIsOpen(!isOpen)}
                whileTap={{ scale: 0.98 }}
            >
                <Download size={16} aria-hidden="true" />
                <span>Export</span>
                <ChevronDown size={14} aria-hidden="true" className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="absolute top-full right-0 mt-2 w-52 glass-card p-2 z-50"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.15 }}
                    >
                        <button
                            type="button"
                            autoFocus
                            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-700/50 text-left text-sm text-slate-300 transition-colors"
                            onClick={exportToCSV}
                        >
                            <FileSpreadsheet size={16} className="text-emerald-400" aria-hidden="true" />
                            <span>
                                <span className="block font-medium">Export CSV</span>
                                <span className="block text-xs text-slate-400">Prices, indicators and signals</span>
                            </span>
                        </button>

                        <button
                            type="button"
                            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-700/50 text-left text-sm text-slate-300 transition-colors"
                            onClick={exportToPNG}
                        >
                            <Image size={16} className="text-blue-400" aria-hidden="true" />
                            <span>
                                <span className="block font-medium">Export PNG</span>
                                <span className="block text-xs text-slate-400">Price chart as an image</span>
                            </span>
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Backdrop to close menu */}
            {isOpen && (
                <div
                    className="fixed inset-0 z-40"
                    onClick={() => setIsOpen(false)}
                />
            )}
        </div>
    );
};
