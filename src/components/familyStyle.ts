import type { Family } from '../utils/read';

/** Background class for each indicator family's colour (dots, legend swatches). */
export const FAMILY_DOT: Record<Family, string> = {
    trend: 'bg-trend',
    momentum: 'bg-momentum',
    volatility: 'bg-volatility',
    volume: 'bg-volume',
};
