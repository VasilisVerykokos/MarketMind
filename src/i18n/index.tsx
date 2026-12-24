import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { en, type Dict } from './en';
import { el } from './el';

export type Lang = 'en' | 'el';
const dictionaries: Record<Lang, Dict> = { en, el };
const STORAGE_KEY = 'mm-lang';

const initialLang = (): Lang => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === 'en' || saved === 'el') return saved;
    } catch {
        // storage blocked: fall through to the browser language
    }
    return navigator.language?.toLowerCase().startsWith('el') ? 'el' : 'en';
};

/** Locale-aware number and date formatting for the active language. */
const makeFormat = (locale: string) => {
    const num2 = new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const compact = new Intl.NumberFormat(locale, { notation: 'compact', maximumFractionDigits: 1 });
    const signedCompact = new Intl.NumberFormat(locale, { notation: 'compact', maximumFractionDigits: 1, signDisplay: 'exceptZero' });
    const pct0 = new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 0 });
    // Building a formatter is slow, and chart axes format every label on every frame while zooming
    const byDigits = new Map<number, Intl.NumberFormat>();
    const fixed = (digits: number) => {
        let f = byDigits.get(digits);
        if (!f) byDigits.set(digits, (f = new Intl.NumberFormat(locale, { minimumFractionDigits: digits, maximumFractionDigits: digits })));
        return f;
    };
    const monthYear = new Intl.DateTimeFormat(locale, { month: 'short', year: 'numeric' });
    const dayMonth = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short' });
    return {
        /** A price, in its currency when known (CSV files don't say which currency they use). */
        price: (value: number, currency?: string | null) =>
            currency
                ? new Intl.NumberFormat(locale, { style: 'currency', currency, minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value)
                : num2.format(value),
        number: (value: number, digits = 2) => fixed(digits).format(value),
        /** A percent change with an explicit sign, e.g. +1.25% */
        change: (percent: number) =>
            new Intl.NumberFormat(locale, { signDisplay: 'exceptZero', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(percent) + '%',
        /** A share (0–1) as a whole percent, e.g. 54% */
        share: (fraction: number) => pct0.format(fraction),
        compact: (value: number) => compact.format(value),
        /** With an explicit + or −, for values that swing around zero. */
        signed: (value: number, digits: number) =>
            new Intl.NumberFormat(locale, { signDisplay: 'exceptZero', minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value),
        signedCompact: (value: number) => signedCompact.format(value),
        date: (iso: string, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' }) =>
            new Date(iso).toLocaleDateString(locale, opts),
        shortDate: (iso: string) => dayMonth.format(new Date(iso)),
        /** Chart axis label: day and month, or month and year when the axis spans years. */
        axisDate: (iso: string, withYear: boolean) => (withYear ? monthYear : dayMonth).format(new Date(iso)),
    };
};

interface I18n {
    lang: Lang;
    setLang: (lang: Lang) => void;
    t: Dict;
    fmt: ReturnType<typeof makeFormat>;
    /** Translates a signal reason produced by utils/analysis.ts (English is the source). */
    reason: (english: string) => string;
}

const I18nContext = createContext<I18n | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [lang, setLangState] = useState<Lang>(initialLang);

    useEffect(() => {
        document.documentElement.lang = lang;
    }, [lang]);

    const value = useMemo<I18n>(() => {
        const t = dictionaries[lang];
        return {
            lang,
            setLang: (next: Lang) => {
                setLangState(next);
                try { localStorage.setItem(STORAGE_KEY, next); } catch { /* preference just won't persist */ }
            },
            t,
            fmt: makeFormat(t.locale),
            reason: (english: string) => t.reasons[english] ?? english,
        };
    }, [lang]);

    return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components -- the hook belongs with its provider
export const useI18n = () => {
    const ctx = useContext(I18nContext);
    if (!ctx) throw new Error('useI18n must be used inside LanguageProvider');
    return ctx;
};
