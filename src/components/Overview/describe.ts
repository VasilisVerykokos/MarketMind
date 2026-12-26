import type { Dict } from '../../i18n/en';
import type { IndicatorData } from '../../types';
import type { IndicatorStance } from '../../utils/read';

const ok = (v: number | undefined): v is number => v !== undefined && Number.isFinite(v);

/**
 * One plain-language sentence for an indicator card: what its latest signal was, or,
 * when it has none in the window, what the indicator shows right now.
 */
export function describeIndicator(t: Dict, num: (v: number, digits?: number) => string, s: IndicatorStance, row: IndicatorData | undefined, stale: boolean): string {
    const when = t.common.ago(s.sessionsAgo ?? 0, stale);
    const sig = s.signal;
    switch (s.key) {
        case 'sma':
            if (sig) return sig.type === 'Buy' ? t.why.sma.buy(when) : t.why.sma.sell(when);
            if (!row || !ok(row.sma)) return t.why.notEnough;
            return row.price >= row.sma ? t.why.sma.above : t.why.sma.below;
        case 'macd':
            if (sig) return sig.type === 'Buy' ? t.why.macd.buy(when) : t.why.macd.sell(when);
            if (!row?.macd || !ok(row.macd.macdLine) || !ok(row.macd.signalLine)) return t.why.notEnough;
            return row.macd.macdLine >= row.macd.signalLine ? t.why.macd.above : t.why.macd.below;
        case 'rsi':
            if (sig) return sig.type === 'Buy' ? t.why.rsi.buy(when) : t.why.rsi.sell(when);
            if (!row || !ok(row.rsi)) return t.why.notEnough;
            if (row.rsi > 70) return t.why.rsi.high(num(row.rsi, 0));
            if (row.rsi < 30) return t.why.rsi.low(num(row.rsi, 0));
            return t.why.rsi.normal(num(row.rsi, 0));
        case 'stochastic':
            if (sig) return sig.type === 'Buy' ? t.why.stochastic.buy(when) : t.why.stochastic.sell(when);
            if (!row?.stochastic || !ok(row.stochastic.k)) return t.why.notEnough;
            return t.why.stochastic.position(num(row.stochastic.k, 0));
        case 'bollinger':
            if (sig) {
                const r = sig.reason;
                if (r.includes('Touched lower')) return t.why.bollinger.touchLower(when);
                if (r.includes('Closed above')) return t.why.bollinger.breakUpper(when);
                if (r.includes('Touched upper')) return t.why.bollinger.touchUpper(when);
                return t.why.bollinger.breakLower(when);
            }
            if (!row?.bollingerBands || !ok(row.bollingerBands.upper)) return t.why.notEnough;
            return t.why.bollinger.inside;
        case 'obv':
            if (sig) return sig.type === 'Buy' ? t.why.obv.buy(when) : t.why.obv.sell(when);
            if (!row || !ok(row.obv)) return t.why.notEnough;
            return t.why.obv.flat;
    }
}
