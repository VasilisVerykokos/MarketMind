import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Key, X, ExternalLink, Loader2, AlertTriangle } from 'lucide-react';
import { setApiKey, getApiKey, validateApiKey } from '../../services/twelveDataApi';
import { useDialog } from '../../hooks/useDialog';

interface ApiKeyModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (key: string) => void;
}

const STORAGE_KEY = 'twelveDataApiKey';

export const ApiKeyModal: React.FC<ApiKeyModalProps> = ({ isOpen, onClose, onSave }) => {
    const [key, setKey] = useState(() => getApiKey() || localStorage.getItem(STORAGE_KEY) || '');
    const [isChecking, setIsChecking] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleClose = () => {
        if (isChecking) return;
        setError(null);
        onClose();
    };

    const dialogRef = useDialog<HTMLDivElement>(isOpen, handleClose);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const trimmed = key.trim();
        if (!trimmed || isChecking) return;

        setIsChecking(true);
        setError(null);
        try {
            await validateApiKey(trimmed);
            setApiKey(trimmed);
            localStorage.setItem(STORAGE_KEY, trimmed);
            onSave(trimmed);
            onClose();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Could not check the key. Try again.');
        } finally {
            setIsChecking(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                    onClick={handleClose}
                >
                    <motion.div
                        ref={dialogRef}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="api-key-title"
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ duration: 0.2 }}
                        className="glass-card w-full max-w-md p-6"
                        onClick={e => e.stopPropagation()}
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center" aria-hidden="true">
                                    <Key size={20} className="text-white" />
                                </div>
                                <div>
                                    <h2 id="api-key-title" className="text-lg font-bold text-white">Twelve Data API Key</h2>
                                    <p className="text-xs text-slate-400">Needed to search and load live prices</p>
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={handleClose}
                                aria-label="Close"
                                className="p-2 rounded-lg hover:bg-slate-700/50 text-slate-400 hover:text-white transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Content */}
                        <form className="space-y-4" onSubmit={handleSubmit} noValidate>
                            <div>
                                <label htmlFor="api-key-input" className="block text-sm font-medium text-slate-300 mb-2">
                                    API Key
                                </label>
                                <input
                                    id="api-key-input"
                                    data-autofocus
                                    type="password"
                                    autoComplete="off"
                                    spellCheck={false}
                                    value={key}
                                    onChange={e => {
                                        setKey(e.target.value);
                                        setError(null);
                                    }}
                                    placeholder="Paste your Twelve Data API key"
                                    aria-invalid={error ? true : undefined}
                                    aria-describedby={error ? 'api-key-error api-key-storage' : 'api-key-storage'}
                                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400/50 transition-all"
                                />
                                {error && (
                                    <p id="api-key-error" role="alert" className="mt-2 flex items-start gap-2 text-sm text-red-300">
                                        <AlertTriangle size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
                                        {error}
                                    </p>
                                )}
                                <p id="api-key-storage" className="mt-2 text-xs text-slate-400">
                                    The key is stored only in this browser and sent only to Twelve Data. Anyone using this browser profile can read it.
                                </p>
                            </div>

                            <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
                                <p className="text-sm text-blue-300 mb-2">
                                    Don't have an API key?
                                </p>
                                <a
                                    href="https://twelvedata.com/register"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-sm text-blue-300 hover:text-blue-200 underline underline-offset-2 transition-colors"
                                >
                                    Get a free API key at Twelve Data
                                    <ExternalLink size={14} aria-hidden="true" />
                                    <span className="sr-only">(opens in a new tab)</span>
                                </a>
                                <p className="text-xs text-slate-400 mt-2">
                                    The free plan includes 800 API calls a day.
                                </p>
                            </div>

                            {/* Buttons */}
                            <div className="flex gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={handleClose}
                                    className="flex-1 px-4 py-3 rounded-xl bg-slate-700/50 hover:bg-slate-700 text-slate-300 font-medium transition-colors"
                                >
                                    Cancel
                                </button>
                                <motion.button
                                    type="submit"
                                    disabled={!key.trim() || isChecking}
                                    className="flex-1 px-4 py-3 rounded-xl font-medium transition-all flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white disabled:opacity-60 disabled:cursor-not-allowed"
                                    whileTap={{ scale: 0.98 }}
                                >
                                    {isChecking ? (
                                        <>
                                            <Loader2 size={18} className="animate-spin" aria-hidden="true" />
                                            Checking key…
                                        </>
                                    ) : (
                                        'Save API Key'
                                    )}
                                </motion.button>
                            </div>
                        </form>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
