import { useEffect, useRef } from 'react';

const FOCUSABLE =
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Modal behaviour for an open dialog: moves focus inside (to `[data-autofocus]` or the first
 * focusable element), keeps Tab inside, closes on Escape, and returns focus to the opener on close.
 */
export function useDialog<T extends HTMLElement>(isOpen: boolean, onClose: () => void) {
    const ref = useRef<T>(null);
    const onCloseRef = useRef(onClose);

    useEffect(() => {
        onCloseRef.current = onClose;
    });

    useEffect(() => {
        if (!isOpen) return;

        const opener = document.activeElement as HTMLElement | null;
        // Check the live disabled/tabIndex state too: the attribute selector alone let a disabled
        // submit button count as the last stop, so Tab escaped the dialog.
        const focusables = () =>
            ref.current
                ? Array.from(ref.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
                      el => !(el as HTMLButtonElement).disabled && el.tabIndex >= 0
                  )
                : [];

        (ref.current?.querySelector<HTMLElement>('[data-autofocus]') ?? focusables()[0])?.focus();

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                onCloseRef.current();
                return;
            }
            if (e.key !== 'Tab') return;

            const items = focusables();
            if (items.length === 0) return;
            const first = items[0];
            const last = items[items.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            opener?.focus();
        };
    }, [isOpen]);

    return ref;
}
