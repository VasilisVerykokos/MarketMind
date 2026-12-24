import { Fragment, useContext, useEffect, useId, useRef, useState } from 'react';
import { GLOSSARY } from '../../learn/glossary';
import { CurrentLesson, OpenLesson } from '../../learn/openLesson';
import { useI18n } from '../../i18n';

const MARGIN = 12;

/**
 * A finance word that opens its meaning. Uses the browser's own popover: it closes on Escape and outside clicks,
 * returns focus to the word and draws above everything, so no card can cut it off.
 * An id missing from the word list shows as plain text.
 */
export const Term: React.FC<{ id: string; children: React.ReactNode }> = ({ id, children }) => {
    const { t, lang } = useI18n();
    const openLesson = useContext(OpenLesson);
    const currentLesson = useContext(CurrentLesson);
    const popId = useId();
    const word = useRef<HTMLButtonElement>(null);
    const pop = useRef<HTMLSpanElement>(null);
    const [isOpen, setIsOpen] = useState(false);

    // The popover is fixed to the window, so scrolling or resizing would leave it behind its word
    useEffect(() => {
        if (!isOpen) return;
        const close = () => pop.current?.hidePopover();
        window.addEventListener('scroll', close, { passive: true });
        window.addEventListener('resize', close);
        return () => {
            window.removeEventListener('scroll', close);
            window.removeEventListener('resize', close);
        };
    }, [isOpen]);

    const entry = GLOSSARY.find(g => g.id === id);
    if (!entry) return <>{children}</>;

    // Under the word, or over it when there is no room; never past the window's edge
    const place = () => {
        const el = pop.current, at = word.current?.getBoundingClientRect();
        if (!el || !at) return;
        const { offsetWidth: w, offsetHeight: h } = el;
        el.style.left = `${Math.max(MARGIN, Math.min(at.left, document.documentElement.clientWidth - w - MARGIN))}px`;
        el.style.top = `${at.bottom + 8 + h > window.innerHeight - MARGIN && at.top - 8 - h > 0 ? at.top - 8 - h : at.bottom + 8}px`;
    };

    return (
        <>
            <button
                ref={word}
                type="button"
                popoverTarget={popId}
                aria-expanded={isOpen}
                className="term relative z-10 text-left [font:inherit] text-inherit"
            >
                {children}
            </button>
            {/* Spans, so a word can sit inside a paragraph; right after the word, so Tab and screen readers reach it next */}
            <span
                ref={pop}
                id={popId}
                popover="auto"
                role="dialog"
                aria-label={entry.term[lang]}
                onToggle={e => {
                    const open = e.newState === 'open';
                    if (open) place();
                    setIsOpen(open);
                }}
                className="term-popover"
            >
                <span className="block text-base font-bold text-ink">{entry.term[lang]}</span>
                <span className="mt-1 block text-base font-normal text-ink-2">{entry.short[lang]}</span>
                {entry.lesson && entry.lesson !== currentLesson && (
                    <button
                        type="button"
                        onClick={() => {
                            pop.current?.hidePopover();
                            openLesson(entry.lesson!);
                        }}
                        className="mt-2 min-h-6 text-sm font-semibold text-accent-ink hover:underline"
                    >
                        {t.term.lesson}
                    </button>
                )}
            </span>
        </>
    );
};

/** Text with [[glossaryId|words shown]] marks turned into Terms. */
export const RichText: React.FC<{ text: string }> = ({ text }) => (
    <>
        {/* split with two groups: plain text, id, words, plain text, id, words, … */}
        {text.split(/\[\[([^\]|]+)\|([^\]]+)\]\]/).map((part, i, parts) =>
            i % 3 === 0 ? <Fragment key={i}>{part}</Fragment>
                : i % 3 === 1 ? <Term key={i} id={part}>{parts[i + 1]}</Term>
                    : null
        )}
    </>
);
