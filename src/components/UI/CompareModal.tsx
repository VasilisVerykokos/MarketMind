import { motion, AnimatePresence } from 'framer-motion';
import { X, GitCompare } from 'lucide-react';
import { StockSearch } from './StockSearch';
import { useDialog } from '../../hooks/useDialog';

interface CompareModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSelectSymbol: (symbol: string, name: string) => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({ isOpen, onClose, onSelectSymbol }) => {
    const dialogRef = useDialog<HTMLDivElement>(isOpen, onClose);

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
                >
                    <motion.div
                        ref={dialogRef}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="compare-title"
                        aria-describedby="compare-description"
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        onClick={(e) => e.stopPropagation()}
                        className="bg-slate-900 border border-slate-700/50 rounded-2xl w-full max-w-lg shadow-2xl"
                    >
                        <div className="p-6">
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-3">
                                    <div className="p-3 bg-amber-500/20 rounded-xl" aria-hidden="true">
                                        <GitCompare className="text-amber-500" size={24} />
                                    </div>
                                    <div>
                                        <h2 id="compare-title" className="text-xl font-bold text-white">Compare Stocks</h2>
                                        <p className="text-sm text-slate-400">Layer another symbol on the chart</p>
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={onClose}
                                    aria-label="Close"
                                    className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="relative z-50">
                                <StockSearch
                                    autoFocus
                                    onSelectSymbol={(symbol, name) => {
                                        onSelectSymbol(symbol, name);
                                        onClose();
                                    }}
                                    isLoading={false}
                                />
                                <p id="compare-description" className="mt-4 text-xs text-slate-400 text-center">
                                    Both lines are rebased to 0% at the start of the visible range, so you compare performance, not price.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
