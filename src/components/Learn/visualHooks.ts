import { useEffect, useMemo, useState } from 'react';
import type { L10n } from '../../learn/types';
import { useI18n } from '../../i18n';

/** A picture's text in the current language, with its {numbers} filled in. */
export const useSay = () => {
    const { lang } = useI18n();
    return (text: L10n, values: Record<string, string | number> = {}) =>
        text[lang].replace(/\{(\w+)\}/g, (hole, name: string) => String(values[name] ?? hole));
};

/** Made-up euro amounts: whole euros, or with cents for a share price. */
export const useEuro = () => {
    const { t } = useI18n();
    return useMemo(() => {
        const make = (digits: number) => new Intl.NumberFormat(t.locale, { style: 'currency', currency: 'EUR', minimumFractionDigits: digits, maximumFractionDigits: digits });
        const whole = make(0), cents = make(2);
        return (value: number, withCents = false) => (withCents ? cents : whole).format(value);
    }, [t.locale]);
};

/** The width an element was given, so a chart can draw its text at the real size on every screen. */
export const useWidth = () => {
    const [el, setEl] = useState<HTMLElement | null>(null);
    const [width, setWidth] = useState(0);
    useEffect(() => {
        if (!el) return;
        const watch = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)));
        watch.observe(el);
        return () => watch.disconnect();
    }, [el]);
    return [setEl, width] as const;
};

/** Moves `step` forward on a timer while `running`; jumps straight to `end` for people who asked for less motion. */
export const usePlay = (end: number, ms: number) => {
    const [step, setStep] = useState(0);
    const running = step > 0 && step < end;
    useEffect(() => {
        if (!running) return;
        const timer = window.setTimeout(() => setStep(s => s + 1), ms);
        return () => window.clearTimeout(timer);
    }, [running, step, ms]);
    const play = () => setStep(window.matchMedia('(prefers-reduced-motion: reduce)').matches ? end : 1);
    return { step, running, play, reset: () => setStep(0) };
};
