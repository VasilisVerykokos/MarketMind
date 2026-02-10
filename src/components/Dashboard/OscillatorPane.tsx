import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
    Line, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, ReferenceLine, ComposedChart
} from 'recharts';
import type { IndicatorData } from '../../types';

interface OscillatorPaneProps {
    data: IndicatorData[];
    activeOscillator: string; // Not used anymore but kept for compatibility
    onOscillatorChange: (oscillator: any) => void; // Not used anymore but kept for compatibility
}

interface OscillatorVisibility {
    rsi: boolean;
    macd: boolean;
    pmo: boolean;
    ppo: boolean;
    roc: boolean;
    williamsR: boolean;
    stochastic: boolean;
    obv: boolean;
}

// Normalize data to -100 to 100 scale for better comparison
const normalizeValue = (value: number | undefined, min: number, max: number): number | null => {
    if (value === undefined || isNaN(value)) return null;
    return ((value - min) / (max - min)) * 200 - 100;
};

// Custom Tooltip for All Oscillators
const AllOscillatorsTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload || payload.length === 0) return null;

    return (
        <motion.div
            className="chart-tooltip min-w-[200px]"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.15 }}
        >
            <div className="text-xs text-slate-400 mb-2 font-medium">
                {new Date(label).toLocaleDateString('en-US', {
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                })}
            </div>
            <div className="grid gap-1 text-xs">
                {payload.map((entry: any, idx: number) => (
                    <div key={idx} className="flex justify-between gap-3">
                        <span style={{ color: entry.color }} className="font-medium">{entry.name}</span>
                        <span className="font-mono text-white">
                            {typeof entry.value === 'number' ? entry.value.toFixed(2) : 'N/A'}
                        </span>
                    </div>
                ))}
            </div>
        </motion.div>
    );
};

export const OscillatorPane: React.FC<OscillatorPaneProps> = ({ data }) => {
    const [visibility, setVisibility] = useState<OscillatorVisibility>({
        rsi: false,
        macd: true,
        pmo: false,
        ppo: false,
        roc: false,
        williamsR: false,
        stochastic: false,
        obv: false,
    });

    const formatDate = (date: string) => {
        const d = new Date(date);
        return `${d.getMonth() + 1}/${d.getDate()}`;
    };

    // Process MACD data (NO normalization - use actual values)
    const macdChartData = useMemo(() => {
        return data.map(d => ({
            date: d.date,
            macdLine: d.macd?.macdLine,
            signalLine: d.macd?.signalLine,
        }));
    }, [data]);

    // Normalize all oscillator data
    const normalizedData = useMemo(() => {
        return data.map(d => {
            // RSI: 0-100 -> normalize
            const rsi = d.rsi !== undefined ? normalizeValue(d.rsi, 0, 100) : null;

            // MACD: find min/max across all data
            const macdValues = data.map(item => item.macd?.macdLine).filter(v => v !== undefined) as number[];
            const macdMin = Math.min(...macdValues);
            const macdMax = Math.max(...macdValues);
            const macd = d.macd?.macdLine !== undefined ? normalizeValue(d.macd.macdLine, macdMin, macdMax) : null;

            // PMO: find min/max
            const pmoValues = data.map(item => item.pmo?.pmo).filter(v => v !== undefined) as number[];
            const pmoMin = Math.min(...pmoValues);
            const pmoMax = Math.max(...pmoValues);
            const pmo = d.pmo?.pmo !== undefined ? normalizeValue(d.pmo.pmo, pmoMin, pmoMax) : null;

            // PPO: find min/max
            const ppoValues = data.map(item => item.ppo?.ppo).filter(v => v !== undefined) as number[];
            const ppoMin = Math.min(...ppoValues);
            const ppoMax = Math.max(...ppoValues);
            const ppo = d.ppo?.ppo !== undefined ? normalizeValue(d.ppo.ppo, ppoMin, ppoMax) : null;

            // ROC: find min/max
            const rocValues = data.map(item => item.roc).filter(v => v !== undefined) as number[];
            const rocMin = Math.min(...rocValues);
            const rocMax = Math.max(...rocValues);
            const roc = d.roc !== undefined ? normalizeValue(d.roc, rocMin, rocMax) : null;

            // Williams %R: -100 to 0 -> normalize
            const williamsR = d.williamsR !== undefined ? normalizeValue(d.williamsR, -100, 0) : null;

            // Stochastic: 0-100 -> normalize
            const stochastic = d.stochastic?.k !== undefined ? normalizeValue(d.stochastic.k, 0, 100) : null;

            // OBV: find min/max
            const obvValues = data.map(item => item.obv).filter(v => v !== undefined) as number[];
            const obvMin = Math.min(...obvValues);
            const obvMax = Math.max(...obvValues);
            const obv = d.obv !== undefined ? normalizeValue(d.obv, obvMin, obvMax) : null;

            return {
                date: d.date,
                rsi,
                macd,
                pmo,
                ppo,
                roc,
                williamsR,
                stochastic,
                obv,
            };
        });
    }, [data]);

    const toggleVisibility = (key: keyof OscillatorVisibility) => {
        setVisibility(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const oscillatorConfig = [
        { key: 'rsi' as const, label: 'RSI', color: '#a855f7' },
        { key: 'macd' as const, label: 'MACD', color: '#3b82f6' },
        { key: 'pmo' as const, label: 'PMO', color: '#06b6d4' },
        { key: 'ppo' as const, label: 'PPO', color: '#ec4899' },
        { key: 'roc' as const, label: 'ROC', color: '#84cc16' },
        { key: 'williamsR' as const, label: 'Williams %R', color: '#f59e0b' },
        { key: 'stochastic' as const, label: 'Stochastic', color: '#3b82f6' },
        { key: 'obv' as const, label: 'OBV', color: '#22c55e' },
    ];

    return (
        <div className="h-full flex flex-col glass-card overflow-hidden">
            {/* Header */}
            <div className="flex items-center gap-2 p-3 border-b border-slate-700/50">
                <span className="text-sm text-slate-300 font-semibold">MACD Indicator</span>
            </div>

            {/* MACD Chart */}
            <div className="flex-1 p-3">
                <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={macdChartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.1)" vertical={false} />
                        <XAxis
                            dataKey="date"
                            tickFormatter={formatDate}
                            stroke="#64748b"
                            tick={{ fontSize: 10, fill: '#64748b' }}
                            axisLine={{ stroke: 'rgba(148, 163, 184, 0.2)' }}
                            tickLine={false}
                        />
                        <YAxis
                            width={50}
                            tick={{ fontSize: 10, fill: '#64748b' }}
                            axisLine={false}
                            tickLine={false}
                            label={{ value: 'MACD Values', angle: -90, position: 'insideLeft', style: { fontSize: 10, fill: '#64748b' } }}
                        />
                        <Tooltip content={<AllOscillatorsTooltip />} />
                        <ReferenceLine y={0} stroke="#64748b" strokeDasharray="3 3" strokeOpacity={0.5} />

                        {/* MACD Line (Red) */}
                        <Line
                            type="monotone"
                            dataKey="macdLine"
                            stroke="#ef4444"
                            strokeWidth={2}
                            dot={false}
                            name="MACD"
                        />

                        {/* Signal Line (Blue) */}
                        <Line
                            type="monotone"
                            dataKey="signalLine"
                            stroke="#3b82f6"
                            strokeWidth={2}
                            dot={false}
                            name="MACD_EMA9"
                        />
                    </ComposedChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};
