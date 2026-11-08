import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Key, X, ExternalLink, Loader2, AlertTriangle, CircleCheck } from 'lucide-react';
import { setApiKey, getApiKey, validateApiKey, ApiError } from '../../services/twelveDataApi';
import { useDialog } from '../../hooks/useDialog';
import { useI18n } from '../../i18n';

interface ApiKeyModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (key: string) => void;
}

const STORAGE_KEY = 'twelveDataApiKey';

export const ApiKeyModal: React.FC<ApiKeyModalProps> = ({ isOpen, onClose, onSave }) => {
    const { t } = useI18n();
    // Only a key the visitor saved in this browser; a build-time key must never be shown or re-saved from here
    const [key, setKey] = useState(() => {
        try { return localStorage.getItem(STORAGE_KEY) ?? ''; } catch { return ''; }
    });
    const [isChecking, setIsChecking] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleClose = () => {
        if (isChecking) return;
        setError(null);
        onClose();
    };

    const dialogRef = useDialog<HTMLDivElement>(isOpen, handleClose);

    // Which key, if any, is loading prices right now; the key itself is never shown
    let saved = false;
    try { saved = !!localStorage.getItem(STORAGE_KEY); } catch { /* storage blocked */ }
    const inUse = saved ? t.apiKey.inUseSaved : getApiKey() ? t.apiKey.inUseBuilt : null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const trimmed = key.trim();
        if (!trimmed || isChecking) return;

        setIsChecking(true);
        setError(null);
        try {
            await validateApiKey(trimmed);
            setApiKey(trimmed);
            // Blocked storage (private mode) must not turn a valid key into an error: it just lasts until the tab closes
            try { localStorage.setItem(STORAGE_KEY, trimmed); } catch { /* not persisted */ }
            onSave(trimmed);
            onClose();
        } catch (err) {
            setError(err instanceof ApiError ? t.errors.api[err.kind] : t.apiKey.checkFailed);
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
                    className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-0 sm:items-center sm:p-4"
                    onClick={handleClose}
                >
                    <motion.div
                        ref={dialogRef}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="api-key-title"
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 24 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="w-full max-w-md rounded-t-[28px] bg-surface p-6 shadow-pop sm:rounded-[28px]"
                        onClick={e => e.stopPropagation()}
                    >
                        <div className="mb-5 flex items-start justify-between gap-4">
                            <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/10 text-accent-ink" aria-hidden="true">
                                    <Key size={20} />
                                </div>
                                <div>
                                    <h2 id="api-key-title" className="text-lg font-bold text-ink">{t.apiKey.title}</h2>
                                    <p className="text-sm text-ink-3">{t.apiKey.subtitle}</p>
                                </div>
                            </div>
                            <button type="button" onClick={handleClose} aria-label={t.common.close} className="rounded-full p-2 text-ink-3 transition-colors hover:bg-surface-2 hover:text-ink">
                                <X size={20} />
                            </button>
                        </div>

                        {inUse && (
                            <p className="mb-4 flex items-start gap-2 rounded-2xl bg-surface-2 px-4 py-3 text-sm text-ink-2">
                                <CircleCheck size={16} className="mt-0.5 shrink-0 text-accent-ink" aria-hidden="true" />
                                {inUse}
                            </p>
                        )}

                        <form className="space-y-4" onSubmit={handleSubmit} noValidate>
                            <div>
                                <label htmlFor="api-key-input" className="mb-2 block text-sm font-semibold text-ink">{t.apiKey.label}</label>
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
                                    placeholder={t.apiKey.placeholder}
                                    aria-invalid={error ? true : undefined}
                                    aria-describedby={error ? 'api-key-error api-key-storage' : 'api-key-storage'}
                                    className="h-12 w-full rounded-2xl border border-line bg-surface px-4 text-ink placeholder:text-ink-3 focus:border-accent"
                                />
                                {error && (
                                    <p id="api-key-error" role="alert" className="mt-2 flex items-start gap-2 text-sm text-down">
                                        <AlertTriangle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                                        {error}
                                    </p>
                                )}
                                <p id="api-key-storage" className="mt-2 text-xs leading-relaxed text-ink-3">{t.apiKey.storage}</p>
                            </div>

                            <div className="rounded-2xl bg-surface-2 p-4">
                                <p className="text-sm font-semibold text-ink">{t.apiKey.noKey}</p>
                                <a
                                    href="https://twelvedata.com/register"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink underline"
                                >
                                    {t.apiKey.getKey}
                                    <ExternalLink size={14} aria-hidden="true" />
                                    <span className="sr-only">{t.common.opensNewTab}</span>
                                </a>
                                <p className="mt-1 text-xs text-ink-3">{t.apiKey.freePlan}</p>
                            </div>

                            <div className="flex gap-3 pt-1">
                                {/* Cancel takes only its width, so the longer Save label fits on one line on a phone */}
                                <button type="button" onClick={handleClose} className="h-12 shrink-0 rounded-full bg-surface-2 px-5 font-semibold text-ink transition-colors hover:bg-line">
                                    {t.common.cancel}
                                </button>
                                <button
                                    type="submit"
                                    disabled={!key.trim() || isChecking}
                                    className="flex h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-accent px-4 font-semibold text-on-accent transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {isChecking ? (
                                        <>
                                            <Loader2 size={18} className="animate-spin" aria-hidden="true" />
                                            {t.apiKey.checking}
                                        </>
                                    ) : t.apiKey.save}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
