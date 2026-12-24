import type { GlossaryEntry } from './types';

// Placeholder: the full word list comes from the lesson-texts branch and replaces this file.
export const GLOSSARY: GlossaryEntry[] = [
    {
        id: 'moving-average',
        term: { en: 'Moving average', el: 'Κινητός μέσος όρος' },
        short: {
            en: 'The average closing price of the last days, worked out again every day. It smooths out the daily jumps.',
            el: 'Ο μέσος όρος των τιμών κλεισίματος των τελευταίων ημερών, που υπολογίζεται ξανά κάθε μέρα. Εξομαλύνει τα καθημερινά σκαμπανεβάσματα.',
        },
        lesson: 'trends-and-averages',
    },
    {
        id: 'volume',
        term: { en: 'Volume', el: 'Όγκος συναλλαγών' },
        short: {
            en: 'How many shares changed hands during the day.',
            el: 'Πόσες μετοχές άλλαξαν χέρια μέσα στην ημέρα.',
        },
        lesson: 'candles-and-volume',
    },
    {
        id: 'rsi',
        term: { en: 'RSI', el: 'RSI' },
        short: {
            en: 'A number from 0 to 100 that compares recent rises with recent falls. High means mostly rises, low means mostly falls.',
            el: 'Ένας αριθμός από 0 έως 100 που συγκρίνει τις πρόσφατες ανόδους με τις πρόσφατες πτώσεις. Ψηλά σημαίνει κυρίως άνοδοι, χαμηλά κυρίως πτώσεις.',
        },
        lesson: 'momentum',
    },
];
