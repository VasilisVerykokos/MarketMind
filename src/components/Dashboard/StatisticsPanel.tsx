import { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
    TrendingUp, TrendingDown, BarChart2, Target,
    Activity, AlertTriangle, Award
} from 'lucide-react';
import type { IndicatorData, SignalEvent } from '../../types';

interface StatisticsPanelProps {
    data: IndicatorData[];
    signals: SignalEvent[];
}

interface StatCardProps {
    icon: React.ReactNode;
    label: string;
    value: string;
    subValue?: string;
    trend?: 'up' | 'down' | 'neutral';
    delay?: number;
    /** How the number is calculated, shown on hover/focus. */
    help?: string;
}

const StatCard: React.FC<StatCardProps> = ({ icon, label, value, subValue, trend, delay = 0, help }) => (
    <motion.div
        className="glass-card p-3 flex items-center gap-2"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay }}
        title={help}
    >
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${trend === 'up' ? 'bg-emerald-500/20' :
            trend === 'down' ? 'bg-red-500/20' :
                'bg-blue-500/20'
            }`} aria-hidden="true">
            {icon}
        </div>
        <dl className="flex-1 min-w-0">
            <dt className="text-xs text-slate-400 leading-tight truncate">{label}</dt>
            <dd className={`text-sm font-bold font-mono leading-tight ${trend === 'up' ? 'text-emerald-400' :
                trend === 'down' ? 'text-red-400' :
                    'text-white'
                }`}>
                {value}
            </dd>
            {subValue && (
                <dd className="text-xs text-slate-400 leading-tight truncate">{subValue}</dd>
            )}
            {help && <dd className="sr-only">{help}</dd>}
        </dl>
    </motion.div>
);

// Bars after a signal at which it is scored
const HIT_HORIZON = 5;

export const StatisticsPanel: React.FC<StatisticsPanelProps> = ({ data, signals }) => {
    const stats = useMemo(() => {
        if (data.length === 0) {
            return null;
        }

        const prices = data.map(d => d.price);
        const returns = data.slice(1).map((d, i) => ((d.price - data[i].price) / data[i].price) * 100);

        // Basic stats
        const currentPrice = prices[prices.length - 1];
        const firstPrice = prices[0];
        const highPrice = Math.max(...data.map(d => d.high));
        const lowPrice = Math.min(...data.map(d => d.low));
        const avgPrice = prices.reduce((a, b) => a + b, 0) / prices.length;
        const totalReturn = ((currentPrice - firstPrice) / firstPrice) * 100;

        // Volatility (annualized); needs at least one return
        const avgReturn = returns.length ? returns.reduce((a, b) => a + b, 0) / returns.length : 0;
        const variance = returns.length ? returns.reduce((a, b) => a + Math.pow(b - avgReturn, 2), 0) / returns.length : 0;
        const dailyVolatility = Math.sqrt(variance);
        const annualizedVolatility = dailyVolatility * Math.sqrt(252);

        // Max Drawdown
        let maxDrawdown = 0;
        let peak = prices[0];
        for (const price of prices) {
            if (price > peak) peak = price;
            const drawdown = ((peak - price) / peak) * 100;
            if (drawdown > maxDrawdown) maxDrawdown = drawdown;
        }

        // Signal Performance
        const buySignals = signals.filter(s => s.type === 'Buy');
        const sellSignals = signals.filter(s => s.type === 'Sell');

        // Hit rate: did price move the signalled way HIT_HORIZON bars later?
        // Signals too recent to have that bar yet are not scored (they used to be scored against the last bar).
        const scored = signals.filter(s => s.index + HIT_HORIZON < data.length);
        const hits = scored.filter(s => {
            const later = data[s.index + HIT_HORIZON].price;
            return s.type === 'Buy' ? later > s.price : later < s.price;
        }).length;
        const hitRate = scored.length > 0 ? (hits / scored.length) * 100 : null;

        // Average Volume
        const avgVolume = data.reduce((a, d) => a + d.volume, 0) / data.length;

        return {
            currentPrice,
            highPrice,
            lowPrice,
            avgPrice,
            totalReturn,
            annualizedVolatility,
            maxDrawdown,
            hitRate,
            hits,
            scoredSignals: scored.length,
            buySignals: buySignals.length,
            sellSignals: sellSignals.length,
            avgVolume,
            dataPoints: data.length,
        };
    }, [data, signals]);

    if (!stats) return null;

    const formatPrice = (p: number) => `$${p.toFixed(2)}`;
    const formatPercent = (p: number) => `${p >= 0 ? '+' : ''}${p.toFixed(2)}%`;
    const formatVolume = (v: number) => v >= 1000000 ? `${(v / 1000000).toFixed(1)}M` : `${(v / 1000).toFixed(0)}K`;

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-2">
            <StatCard
                icon={<TrendingUp size={16} className="text-blue-400" />}
                label="Current Price"
                value={formatPrice(stats.currentPrice)}
                subValue={formatPercent(stats.totalReturn)}
                trend={stats.totalReturn >= 0 ? 'up' : 'down'}
                delay={0}
            />

            <StatCard
                icon={<BarChart2 size={16} className="text-purple-400" />}
                label="Price range"
                value={`${formatPrice(stats.lowPrice)} - ${formatPrice(stats.highPrice)}`}
                subValue={`Avg ${formatPrice(stats.avgPrice)}`}
                trend="neutral"
                delay={0.05}
                help="Lowest low and highest high over the selected date range."
            />

            <StatCard
                icon={<Activity size={16} className="text-cyan-400" />}
                label="Volatility"
                value={`${stats.annualizedVolatility.toFixed(2)}%`}
                subValue="Annualized"
                help="Standard deviation of daily returns × √252, over the selected date range."
                trend="neutral"
                delay={0.1}
            />

            <StatCard
                icon={<AlertTriangle size={16} className="text-amber-400" />}
                label="Max Drawdown"
                value={formatPercent(-stats.maxDrawdown)}
                subValue="Peak to trough"
                trend="down"
                delay={0.15}
            />

            <StatCard
                icon={<Target size={16} className="text-slate-300" />}
                label={`${HIT_HORIZON}-bar hit rate`}
                value={stats.hitRate === null ? '—' : `${stats.hitRate.toFixed(0)}%`}
                subValue={stats.scoredSignals > 0 ? `${stats.hits} of ${stats.scoredSignals} signals` : 'Not enough signals yet'}
                trend="neutral"
                delay={0.2}
                help={`Share of signals from the indicators you have on where the close ${HIT_HORIZON} bars later moved the signalled way. Signals from the last ${HIT_HORIZON} bars aren't scored yet. This is not a backtest: it ignores exits, costs and position size.`}
            />

            <StatCard
                icon={<TrendingUp size={16} className="text-emerald-400" />}
                label="Buy Signals"
                value={stats.buySignals.toString()}
                subValue="Indicators on"
                trend="up"
                delay={0.25}
            />

            <StatCard
                icon={<TrendingDown size={16} className="text-red-400" />}
                label="Sell Signals"
                value={stats.sellSignals.toString()}
                subValue="Indicators on"
                trend="down"
                delay={0.3}
            />

            <StatCard
                icon={<Award size={16} className="text-yellow-400" />}
                label="Avg Daily Volume"
                value={formatVolume(stats.avgVolume)}
                subValue={`${stats.dataPoints} data points`}
                trend="neutral"
                delay={0.35}
            />
        </div>
    );
};
