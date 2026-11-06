import { useMemo } from 'react';
import type { IndicatorData, SignalEvent } from '../../types';
import { useI18n } from '../../i18n';

interface StatisticsPanelProps {
    data: IndicatorData[];
    signals: SignalEvent[];
    currency?: string | null;
}

// Trading days after a signal at which it is scored
const HIT_HORIZON = 5;

// Green/red only for a change, always with its ▲/▼
const Stat: React.FC<{ label: string; value: string; sub?: string; subChange?: number; help?: string }> = ({ label, value, sub, subChange, help }) => (
    <div className="min-w-0 rounded-2xl bg-surface p-3.5 shadow-card" title={help}>
        <dl>
            <dt className="text-xs font-semibold text-ink-3">{label}</dt>
            <dd className="mt-1 text-base font-bold text-ink">{value}</dd>
            {sub && (
                <dd className={`text-xs ${subChange === undefined || subChange === 0 ? 'text-ink-3' : subChange > 0 ? 'font-semibold text-up' : 'font-semibold text-down'}`}>
                    {subChange !== undefined && subChange !== 0 && <span aria-hidden="true">{subChange > 0 ? '▲ ' : '▼ '}</span>}
                    {sub}
                </dd>
            )}
            {help && <dd className="sr-only">{help}</dd>}
        </dl>
    </div>
);

export const StatisticsPanel: React.FC<StatisticsPanelProps> = ({ data, signals, currency = null }) => {
    const { t, fmt } = useI18n();
    const s = t.advanced.stats;

    const stats = useMemo(() => {
        if (data.length === 0) return null;
        const prices = data.map(d => d.price);
        const returns = data.slice(1).map((d, i) => ((d.price - data[i].price) / data[i].price) * 100);

        const currentPrice = prices[prices.length - 1];
        const totalReturn = ((currentPrice - prices[0]) / prices[0]) * 100;
        const highPrice = Math.max(...data.map(d => d.high));
        const lowPrice = Math.min(...data.map(d => d.low));
        const avgPrice = prices.reduce((a, b) => a + b, 0) / prices.length;

        // Volatility (annualized); needs at least one return
        const avgReturn = returns.length ? returns.reduce((a, b) => a + b, 0) / returns.length : 0;
        const variance = returns.length ? returns.reduce((a, b) => a + Math.pow(b - avgReturn, 2), 0) / returns.length : 0;
        const annualizedVolatility = Math.sqrt(variance) * Math.sqrt(252);

        let maxDrawdown = 0;
        let peak = prices[0];
        for (const price of prices) {
            if (price > peak) peak = price;
            maxDrawdown = Math.max(maxDrawdown, ((peak - price) / peak) * 100);
        }

        // Hit rate: did price move the signalled way HIT_HORIZON days later? Signals without that day yet are not scored.
        const scored = signals.filter(sig => sig.index + HIT_HORIZON < data.length);
        const hits = scored.filter(sig => {
            const later = data[sig.index + HIT_HORIZON].price;
            return sig.type === 'Buy' ? later > sig.price : later < sig.price;
        }).length;

        return {
            currentPrice, totalReturn, highPrice, lowPrice, avgPrice, annualizedVolatility, maxDrawdown,
            hits, scoredSignals: scored.length, hitRate: scored.length ? hits / scored.length : null,
            buySignals: signals.filter(sig => sig.type === 'Buy').length,
            sellSignals: signals.filter(sig => sig.type === 'Sell').length,
            avgVolume: data.reduce((a, d) => a + d.volume, 0) / data.length,
            dataPoints: data.length,
        };
    }, [data, signals]);

    if (!stats) return null;

    return (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <Stat label={s.current} value={fmt.price(stats.currentPrice, currency)} sub={fmt.change(stats.totalReturn)} subChange={stats.totalReturn} />
            <Stat label={s.range} value={`${fmt.number(stats.lowPrice)} – ${fmt.number(stats.highPrice)}`} sub={s.avg(fmt.number(stats.avgPrice))} help={s.rangeHelp} />
            <Stat label={s.volatility} value={`${fmt.number(stats.annualizedVolatility)}%`} sub={s.annualized} help={s.volatilityHelp} />
            <Stat label={s.drawdown} value={`${fmt.number(stats.maxDrawdown)}%`} sub={s.peakToTrough} />
            <Stat
                label={s.hitRate(HIT_HORIZON)}
                value={stats.hitRate === null ? '—' : fmt.share(stats.hitRate)}
                sub={stats.scoredSignals > 0 ? s.hitOf(stats.hits, stats.scoredSignals) : s.notEnough}
                help={s.hitHelp(HIT_HORIZON)}
            />
            <Stat label={s.buys} value={String(stats.buySignals)} sub={s.fromOn} />
            <Stat label={s.sells} value={String(stats.sellSignals)} sub={s.fromOn} />
            <Stat label={s.avgVolume} value={fmt.compact(stats.avgVolume)} sub={s.points(stats.dataPoints)} />
        </div>
    );
};
