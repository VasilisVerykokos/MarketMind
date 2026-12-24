// The contract between the course content (src/learn/content) and the screens that show it.

/** Every course text carries both languages side by side, so a missing translation is a type error. */
export type L10n = Record<'en' | 'el', string>;

export const UNITS = ['market', 'before', 'buying', 'charts', 'safety', 'together'] as const;
export type UnitId = (typeof UNITS)[number];

/** Interactive pictures, one component each. A lesson names the one it needs. */
export type VisualId =
    | 'slices' | 'orderBalance' | 'tradePath' | 'indexBuilder'
    | 'timeHorizon' | 'bumpyRide' | 'spread' | 'feeDrag'
    | 'quoteAnatomy' | 'orderTypes' | 'twoWaysToEarn' | 'priceTag'
    | 'chartAnatomy' | 'candleBuilder' | 'averageSmoother' | 'momentumGauge' | 'bandStretch' | 'coinToss'
    | 'mistakeCost' | 'redFlags'
    | 'stockChecklist' | 'brokerCheck';

/**
 * Body text is plain text. A blank line starts a new paragraph, and [[glossaryId|words shown]]
 * marks a word the reader can tap for its meaning.
 */
export interface Step {
    heading: L10n;
    body: L10n;
    visual?: VisualId;
}

export interface CheckOption {
    text: L10n;
    correct: boolean;
    /** Shown after answering: why this option is right or wrong. */
    why: L10n;
}

export interface Check {
    question: L10n;
    options: CheckOption[];
}

export interface Lesson {
    id: string;
    unit: UnitId;
    minutes: number;
    title: L10n;
    /** One sentence: what the reader will be able to do afterwards. */
    summary: L10n;
    /** Three to five steps, one idea each. */
    steps: Step[];
    checks: Check[];
    takeaway: L10n;
    /** Where in the app to use it straight away. */
    tryIt?: { label: L10n; tab: 'overview' | 'signals' | 'advanced' };
    sources: { label: string; url: string }[];
}

export interface GlossaryEntry {
    id: string;
    term: L10n;
    /** At most about 25 words, with no other jargon in it. */
    short: L10n;
    /** The lesson that explains it fully. */
    lesson?: string;
}
