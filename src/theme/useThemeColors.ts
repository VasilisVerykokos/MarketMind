import { useEffect, useState } from 'react';

// Recharts draws SVG with presentation attributes, which can't use CSS var(); this resolves the
// tokens from src/index.css into concrete colours and re-reads them when light/dark mode flips.
const NAMES = [
    'bg', 'surface', 'surface-2', 'line', 'ink', 'ink-2', 'ink-3', 'accent', 'accent-ink', 'band', 'flag', 'on-flag', 'up', 'down', 'neutral',
    'trend', 'momentum', 'volatility', 'volume', 'compare',
] as const;

export type ThemeColorName = (typeof NAMES)[number];

const readChannels = (): Record<ThemeColorName, string> => {
    const style = getComputedStyle(document.documentElement);
    return Object.fromEntries(NAMES.map(name => [name, style.getPropertyValue(`--${name}`).trim()])) as Record<ThemeColorName, string>;
};

export function useThemeColors() {
    const [channels, setChannels] = useState(readChannels);

    useEffect(() => {
        const query = window.matchMedia('(prefers-color-scheme: dark)');
        const update = () => setChannels(readChannels());
        query.addEventListener('change', update);
        return () => query.removeEventListener('change', update);
    }, []);

    /** A token as a CSS colour, optionally with alpha: c('up'), c('up', 0.15) */
    return (name: ThemeColorName, alpha?: number) =>
        alpha === undefined ? `rgb(${channels[name]})` : `rgb(${channels[name]} / ${alpha})`;
}
