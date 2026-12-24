import { useMemo } from 'react';
import type { IndicatorData, SignalEvent } from '../../types';
import { useI18n } from '../../i18n';
import { scoreSignals, verdictFor, RECORD_HORIZON, MIN_RECORD_SIGNALS } from '../../utils/read';
import { Change } from '../UI/Change';

interface StatisticsPanelProps {
    data: IndicatorData[];
    signals: SignalEvent[];
    currency?: string | null;
}

const Stat: React.FC<{ label: string; value: string; sub?: React.ReactNode; notes?: string[]; help?: string }> = ({ label, value, sub, notes, help }) => (
    <div className="min-w-0 border-line px-4 py-3.5 sm:px-5" title={help}>
        <dl>
            <dt className="text-xs font-semibold text-ink-3">{label}</dt>
            <dd className="mt-0.5 text-lg font-bold text-ink">{value}</dd>
            {sub && <dd className="text-xs text-ink-3">{sub}</dd>}
            {notes?.map(n => <dd key={n} className="mt-0.5 text-xs font-semibold text-ink-2">{n}</dd>)}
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

        // Hit rate: did price move the signalled way RECORD_HORIZON days later, next to this range's normal odds
        const { hits, scored, baseline } = scoreSignals(data, signals);

        return {
            currentPrice, totalReturn, highPrice, lowPrice, avgPrice, annualizedVolatility, maxDrawdown,
            hits, scoredSignals: scored, hitRate: scored ? hits / scored : null, baseline,
            buySignals: signals.filter(sig => sig.type === 'Buy').length,
            sellSignals: signals.filter(sig => sig.type === 'Sell').length,
            avgVolume: data.reduce((a, d) => a + d.volume, 0) / data.length,
            dataPoints: data.length,
        };
    }, [data, signals]);

    if (!stats) return null;

    return (
        <div className="grid grid-cols-2 gap-y-1 rounded-card bg-surface py-2 shadow-card md:grid-cols-4">
            <Stat label={s.current} value={fmt.price(stats.currentPrice, currency)} sub={<><Change value={stats.totalReturn} /> {t.price.overRange}</>} />
            <Stat label={s.range} value={`${fmt.number(stats.lowPrice)} – ${fmt.number(stats.highPrice)}`} sub={`${s.avg(fmt.price(stats.avgPrice, currency))} · ${t.price.overRange}`} help={s.rangeHelp} />
            <Stat label={s.volatility} value={`${fmt.number(stats.annualizedVolatility)}%`} sub={s.annualized} help={s.volatilityHelp} />
            <Stat label={s.drawdown} value={`${fmt.number(stats.maxDrawdown)}%`} sub={s.peakToTrough} />
            <Stat
                label={s.hitRate(RECORD_HORIZON)}
                value={stats.hitRate === null ? '—' : fmt.share(stats.hitRate)}
                sub={stats.baseline !== null ? `${s.hitOf(stats.hits, stats.scoredSignals)} · ${s.hitNormal(fmt.share(stats.baseline))}` : s.notEnough}
                // The cards' verdict words, by the same rule; scope and "not a backtest" lead its help text instead of stacking here
                notes={stats.hitRate !== null && stats.baseline !== null && stats.scoredSignals >= MIN_RECORD_SIGNALS
                    ? [t.record.verdict[verdictFor(stats.hitRate, stats.baseline, stats.scoredSignals)]] : undefined}
                help={s.hitHelp(RECORD_HORIZON)}
            />
            <Stat label={s.buys} value={String(stats.buySignals)} sub={s.fromOn} />
            <Stat label={s.sells} value={String(stats.sellSignals)} sub={s.fromOn} />
            <Stat label={s.avgVolume} value={fmt.compact(stats.avgVolume)} sub={s.points(stats.dataPoints)} />
        </div>
    );
};
