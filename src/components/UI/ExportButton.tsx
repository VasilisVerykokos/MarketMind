import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, FileSpreadsheet, Image, ChevronDown } from 'lucide-react';
import type { IndicatorData } from '../../types';

interface ExportButtonProps {
    data: IndicatorData[];
    chartRef?: React.RefObject<HTMLDivElement>;
}

export const ExportButton: React.FC<ExportButtonProps> = ({ data }) => {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    const exportToCSV = () => {
        if (data.length === 0) return;

        const headers = [
            'Date', 'Open', 'High', 'Low', 'Close', 'Volume',
            'SMA_20', 'WMA_20', 'EMA_12', 'RSI_14',
            'MACD', 'MACD_Signal', 'MACD_Histogram',
            'Bollinger_Upper', 'Bollinger_Middle', 'Bollinger_Lower',
            'Williams_R', 'Stochastic_K', 'Stochastic_D',
            'OBV', 'ROC', 'Signal'
        ];

        const rows = data.map(d => [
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
            d.signal ?? 'Hold'
        ]);

        const csvContent = [
            headers.join(','),
            ...rows.map(row => row.join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `stock_analysis_${new Date().toISOString().split('T')[0]}.csv`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);

        setIsOpen(false);
    };

    const exportToPNG = async () => {
        // Find the chart container and use html2canvas or similar
        const chartElement = document.querySelector('.recharts-wrapper');
        if (!chartElement) {
            alert('Chart not found. Please ensure chart is visible.');
            return;
        }

        try {
            // Dynamically import html2canvas
            const html2canvas = (await import('html2canvas')).default;
            const canvas = await html2canvas(chartElement as HTMLElement, {
                backgroundColor: '#0f172a',
                scale: 2,
            });

            const url = canvas.toDataURL('image/png');
            const link = document.createElement('a');
            link.href = url;
            link.download = `chart_${new Date().toISOString().split('T')[0]}.png`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } catch (error) {
            console.error('Failed to export PNG:', error);
            alert('PNG export requires html2canvas. Install with: npm install html2canvas');
        }

        setIsOpen(false);
    };

    return (
        <div className="relative" ref={menuRef}>
            <motion.button
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-700/50 hover:bg-slate-700 text-slate-300 text-sm font-medium transition-colors border border-slate-600/50"
                onClick={() => setIsOpen(!isOpen)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
            >
                <Download size={16} />
                <span>Export</span>
                <ChevronDown size={14} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="absolute top-full right-0 mt-2 w-48 glass-card p-2 z-50"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.15 }}
                    >
                        <button
                            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-700/50 text-left text-sm text-slate-300 transition-colors"
                            onClick={exportToCSV}
                        >
                            <FileSpreadsheet size={16} className="text-emerald-400" />
                            <div>
                                <div className="font-medium">Export CSV</div>
                                <div className="text-xs text-slate-500">All data + indicators</div>
                            </div>
                        </button>

                        <button
                            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-700/50 text-left text-sm text-slate-300 transition-colors"
                            onClick={exportToPNG}
                        >
                            <Image size={16} className="text-blue-400" />
                            <div>
                                <div className="font-medium">Export PNG</div>
                                <div className="text-xs text-slate-500">Save chart as image</div>
                            </div>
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
