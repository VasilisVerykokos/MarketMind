import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, FileSpreadsheet, Image, ChevronDown } from 'lucide-react';
import type { IndicatorData, SignalEvent } from '../../types';
import { useI18n } from '../../i18n';

interface ExportButtonProps {
    data: IndicatorData[];
    /** Signals from the indicators currently on; written to the CSV's Signals column. */
    signals: SignalEvent[];
    onError: (message: string) => void;
    /** Listing or file the data came from; leads the file names so downloads from different stocks don't collide. */
    name: string;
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

export const ExportButton: React.FC<ExportButtonProps> = ({ data, signals, onError, name }) => {
    const { t } = useI18n();
    const [isOpen, setIsOpen] = useState(false);
    // Letters and digits only, so ":" in "SAP:XETR" or spaces in a file name can't break the download name
    const base = name.replace(/[^\p{L}\p{N}.-]+/gu, '_').replace(/^_+|_+$/g, '') || 'stock';

    const signalsByIndex = useMemo(() => {
        const map = new Map<number, string[]>();
        for (const s of signals) {
            map.set(s.index, [...(map.get(s.index) ?? []), `${s.type}: ${s.reason}`]);
        }
        return map;
    }, [signals]);

    // The file stays in English with dot decimals so spreadsheets and scripts read it the same everywhere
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
        download(url, `${base}_analysis_${today()}.csv`);
        URL.revokeObjectURL(url);
    };

    const exportToPNG = async () => {
        setIsOpen(false);
        const chartElement = document.querySelector<HTMLElement>('[data-export="main-chart"]');
        if (!chartElement) {
            onError(t.errors.exportMissing);
            return;
        }

        try {
            const html2canvas = (await import('html2canvas')).default;
            const canvas = await html2canvas(chartElement, {
                backgroundColor: getComputedStyle(document.body).backgroundColor,
                scale: 2,
            });
            download(canvas.toDataURL('image/png'), `${base}_chart_${today()}.png`);
        } catch (error) {
            console.error('Failed to export PNG:', error);
            onError(t.errors.exportFailed);
        }
    };

    const item = 'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-ink transition-colors hover:bg-surface-2';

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
            <button
                type="button"
                aria-haspopup="true"
                aria-expanded={isOpen}
                className="inline-flex h-9 items-center gap-2 rounded-full bg-surface-2 px-4 text-sm font-semibold text-ink transition-colors hover:bg-line"
                onClick={() => setIsOpen(!isOpen)}
            >
                <Download size={16} aria-hidden="true" />
                <span>{t.export.button}</span>
                <ChevronDown size={14} aria-hidden="true" className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="absolute right-0 top-full z-50 mt-2 w-60 rounded-2xl bg-surface p-1.5 shadow-pop"
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.15 }}
                    >
                        <button type="button" autoFocus className={item} onClick={exportToCSV}>
                            <FileSpreadsheet size={18} className="text-ink-2" aria-hidden="true" />
                            <span>
                                <span className="block font-semibold">{t.export.csv}</span>
                                <span className="block text-xs text-ink-3">{t.export.csvHint}</span>
                            </span>
                        </button>
                        <button type="button" className={item} onClick={exportToPNG}>
                            <Image size={18} className="text-accent-ink" aria-hidden="true" />
                            <span>
                                <span className="block font-semibold">{t.export.png}</span>
                                <span className="block text-xs text-ink-3">{t.export.pngHint}</span>
                            </span>
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            {isOpen && <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />}
        </div>
    );
};
