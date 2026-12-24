import { Activity, BookOpen, LineChart, SlidersHorizontal } from 'lucide-react';

/** `overview` is the Stock tab: the key stays so old links work. */
export const TABS = ['learn', 'overview', 'signals', 'advanced'] as const;
export type TabKey = (typeof TABS)[number];

export const TAB_ICONS = { learn: BookOpen, overview: LineChart, signals: Activity, advanced: SlidersHorizontal };
