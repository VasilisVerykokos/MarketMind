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
}

const StatCard: React.FC<StatCardProps> = ({ icon, label, value, subValue, trend, delay = 0 }) => (
    <motion.div
        className="glass-card p-3 flex items-center gap-2"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay }}
    >
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${trend === 'up' ? 'bg-emerald-500/20' :
            trend === 'down' ? 'bg-red-500/20' :
                'bg-blue-500/20'
            }`}>
            {icon}
        </div>
        <div className="flex-1 min-w-0">
            <div className="text-[10px] text-slate-400 leading-tight">{label}</div>
            <div className={`text-sm font-bold font-mono leading-tight ${trend === 'up' ? 'text-emerald-400' :
                trend === 'down' ? 'text-red-400' :
                    'text-white'
                }`}>
                {value}
            </div>
            {subValue && (
                <div className="text-[10px] text-slate-500 leading-tight truncate">{subValue}</div>
            )}
        </div>
    </motion.div>
);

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

        // Volatility (annualized)
        const avgReturn = returns.reduce((a, b) => a + b, 0) / returns.length;
        const variance = returns.reduce((a, b) => a + Math.pow(b - avgReturn, 2), 0) / returns.length;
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

        // Calculate signal accuracy (simplified: did price go up after buy, down after sell?)
        let correctBuys = 0;
        let correctSells = 0;

        for (const signal of buySignals) {
            const futureIndex = Math.min(signal.index + 5, data.length - 1);
            if (data[futureIndex].price > signal.price) correctBuys++;
        }

        for (const signal of sellSignals) {
            const futureIndex = Math.min(signal.index + 5, data.length - 1);
            if (data[futureIndex].price < signal.price) correctSells++;
        }

        const totalSignals = buySignals.length + sellSignals.length;
        const correctSignals = correctBuys + correctSells;
        const winRate = totalSignals > 0 ? (correctSignals / totalSignals) * 100 : 0;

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
            winRate,
            totalSignals,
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
                label="52-Period Range"
                value={`${formatPrice(stats.lowPrice)} - ${formatPrice(stats.highPrice)}`}
                subValue={`Avg: ${formatPrice(stats.avgPrice)}`}
                trend="neutral"
                delay={0.05}
            />

            <StatCard
                icon={<Activity size={16} className="text-cyan-400" />}
                label="Volatility (Ann.)"
                value={formatPercent(stats.annualizedVolatility)}
                subValue="Daily std dev × √252"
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
                icon={<Target size={16} className="text-emerald-400" />}
                label="Signal Win Rate"
                value={`${stats.winRate.toFixed(1)}%`}
                subValue={`${stats.totalSignals} signals (5-day horizon)`}
                trend={stats.winRate >= 50 ? 'up' : 'down'}
                delay={0.2}
            />

            <StatCard
                icon={<TrendingUp size={16} className="text-emerald-400" />}
                label="Buy Signals"
                value={stats.buySignals.toString()}
                subValue="Total generated"
                trend="up"
                delay={0.25}
            />

            <StatCard
                icon={<TrendingDown size={16} className="text-red-400" />}
                label="Sell Signals"
                value={stats.sellSignals.toString()}
                subValue="Total generated"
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
