import type { ChartVisibility } from '../../types';
import type { ThemeColorName } from '../../theme/useThemeColors';

type SeriesKey = Exclude<keyof ChartVisibility, 'volume' | 'signals'>;

/**
 * One colour + dash per Advanced-tab indicator, shared by the chart and its legend so they always match.
 * Five family hues cover thirteen series, so related indicators are told apart by dash pattern.
 */
export const SERIES_STYLE: Record<SeriesKey, { color: ThemeColorName; dash?: string }> = {
    sma: { color: 'trend' },
    wma: { color: 'volume' },
    ema: { color: 'momentum', dash: '6 4' },
    bollinger: { color: 'volatility' },
    envelopes: { color: 'compare', dash: '2 3' },
    rsi: { color: 'momentum' },
    macd: { color: 'trend', dash: '6 4' },
    pmo: { color: 'volume', dash: '6 4' },
    ppo: { color: 'compare' },
    roc: { color: 'volatility', dash: '6 4' },
    williamsR: { color: 'ink-2', dash: '2 3' },
    stochastic: { color: 'momentum', dash: '2 3' },
    obv: { color: 'volume', dash: '2 3' },
};
