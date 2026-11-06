import { motion, AnimatePresence } from 'framer-motion';
import { X, GitCompare } from 'lucide-react';
import { StockSearch } from './StockSearch';
import { useDialog } from '../../hooks/useDialog';
import { useI18n } from '../../i18n';

interface CompareModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSelectSymbol: (symbol: string, name: string, mic?: string) => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({ isOpen, onClose, onSelectSymbol }) => {
    const { t } = useI18n();
    const dialogRef = useDialog<HTMLDivElement>(isOpen, onClose);

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="fixed inset-0 z-[100] flex items-end justify-center bg-black/40 sm:items-center sm:p-4"
                >
                    <motion.div
                        ref={dialogRef}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="compare-title"
                        aria-describedby="compare-description"
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 24 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        onClick={e => e.stopPropagation()}
                        className="w-full max-w-lg rounded-t-[28px] bg-surface p-6 shadow-pop sm:rounded-[28px]"
                    >
                        <div className="mb-5 flex items-start justify-between gap-4">
                            <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-compare/10 text-compare" aria-hidden="true">
                                    <GitCompare size={20} />
                                </div>
                                <div>
                                    <h2 id="compare-title" className="text-lg font-bold text-ink">{t.compare.title}</h2>
                                    <p className="text-sm text-ink-3">{t.compare.subtitle}</p>
                                </div>
                            </div>
                            <button type="button" onClick={onClose} aria-label={t.common.close} className="rounded-full p-2 text-ink-3 transition-colors hover:bg-surface-2 hover:text-ink">
                                <X size={20} />
                            </button>
                        </div>
                        <div className="relative z-50">
                            <StockSearch
                                autoFocus
                                onSelectSymbol={(symbol, name, mic) => {
                                    onSelectSymbol(symbol, name, mic);
                                    onClose();
                                }}
                                isLoading={false}
                            />
                            <p id="compare-description" className="mt-4 text-center text-[13px] text-ink-3">{t.compare.description}</p>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
