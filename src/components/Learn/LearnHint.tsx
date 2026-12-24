import { useState } from 'react';
import { X } from 'lucide-react';
import { closeLearnHint, showsLearnHint } from '../../learn/progress';
import { useI18n } from '../../i18n';

/** One line on the Stock tab for people who have finished no lesson. The side menu's card says it on wide screens. */
export const LearnHint: React.FC<{ onOpen: () => void }> = ({ onOpen }) => {
    const { t } = useI18n();
    const [shown, setShown] = useState(showsLearnHint);
    if (!shown) return null;
    // Both buttons go away when used, so the keyboard continues from the page content
    const leave = (then: () => void) => {
        document.getElementById('main')?.focus({ preventScroll: true });
        then();
    };
    return (
        <div className="mb-2 flex items-start gap-2 text-ink-2 lg:hidden">
            <p className="py-2">
                {t.learn.hint}{' '}
                <button type="button" onClick={() => leave(onOpen)} className="py-1 font-semibold text-accent-ink underline underline-offset-4">{t.learn.hintOpen}</button>
            </p>
            <button type="button" onClick={() => leave(() => { closeLearnHint(); setShown(false); })} aria-label={t.learn.hintClose} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-ink-3 transition-colors hover:bg-surface-2 hover:text-ink">
                <X size={18} aria-hidden="true" />
            </button>
        </div>
    );
};
