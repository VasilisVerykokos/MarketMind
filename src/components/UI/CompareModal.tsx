import { motion, AnimatePresence } from 'framer-motion';
import { X, GitCompare } from 'lucide-react';
import { StockSearch } from './StockSearch';

interface CompareModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSelectSymbol: (symbol: string, name: string) => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({ isOpen, onClose, onSelectSymbol }) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-slate-900 border border-slate-700/50 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden"
                        >
                            <div className="p-6">
                                <div className="flex items-center justify-between mb-6">
                                    <div className="flex items-center gap-3">
                                        <div className="p-3 bg-amber-500/20 rounded-xl">
                                            <GitCompare className="text-amber-500" size={24} />
                                        </div>
                                        <div>
                                            <h2 className="text-xl font-bold text-white">Compare Stocks</h2>
                                            <p className="text-sm text-slate-400">Layer another symbol on the chart</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={onClose}
                                        className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
                                    >
                                        <X size={20} />
                                    </button>
                                </div>

                                <div className="relative z-50">
                                    <StockSearch
                                        onSelectSymbol={(symbol, name) => {
                                            onSelectSymbol(symbol, name);
                                            onClose();
                                        }}
                                        isLoading={false}
                                    />
                                    <p className="mt-4 text-xs text-slate-500 text-center">
                                        Select a stock to compare percentage performance over the same time period.
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};
