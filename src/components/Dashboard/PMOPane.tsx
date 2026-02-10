import { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
    Line, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, ReferenceLine, ComposedChart
} from 'recharts';
import type { IndicatorData } from '../../types';

interface PMOPaneProps {
    data: IndicatorData[];
    activeOscillator: string;
    onOscillatorChange: (oscillator: any) => void;
    method: 'A' | 'B';
    onMethodChange: (method: 'A' | 'B') => void;
}

// Custom Tooltip
const PMOTooltip = ({ active, payload, label }: any) => {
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

export const PMOPane: React.FC<PMOPaneProps> = ({ data, method, onMethodChange }) => {

    const formatDate = (date: string) => {
        const d = new Date(date);
        return `${d.getMonth() + 1}/${d.getDate()}`;
    };

    // Method A: Price with SMA10 and SMA20
    const methodAData = useMemo(() => {
        return data.map(d => ({
            date: d.date,
            price: d.price,
            sma10: d.pmo?.sma10,
            sma20: d.pmo?.sma20,
        }));
    }, [data]);

    // Method B: T10-20 (difference)
    const methodBData = useMemo(() => {
        return data.map(d => ({
            date: d.date,
            t1020: d.pmo?.t1020,
        }));
    }, [data]);

    return (
        <div className="h-full flex flex-col glass-card overflow-hidden">
            {/* Header with Toggle */}
            <div className="flex items-center justify-between p-3 border-b border-slate-700/50">
                <span className="text-sm text-slate-300 font-semibold">PMO Indicator</span>

                {/* Method Toggle */}
                <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400">Method:</span>
                    <div className="flex bg-slate-800/50 rounded-lg p-0.5">
                        <button
                            onClick={() => onMethodChange('A')}
                            className={`px-3 py-1 text-xs font-medium rounded transition-all ${
                                method === 'A'
                                    ? 'bg-blue-500 text-white'
                                    : 'text-slate-400 hover:text-slate-300'
                            }`}
                        >
                            Method A
                        </button>
                        <button
                            onClick={() => onMethodChange('B')}
                            className={`px-3 py-1 text-xs font-medium rounded transition-all ${
                                method === 'B'
                                    ? 'bg-blue-500 text-white'
                                    : 'text-slate-400 hover:text-slate-300'
                            }`}
                        >
                            Method B
                        </button>
                    </div>
                </div>
            </div>

            {/* Chart */}
            <div className="flex-1 p-3">
                <ResponsiveContainer width="100%" height="100%">
                    {method === 'A' ? (
                        // Method A: Price with SMA10 and SMA20
                        <ComposedChart data={methodAData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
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
                                label={{ value: 'Price USD', angle: -90, position: 'insideLeft', style: { fontSize: 10, fill: '#64748b' } }}
                            />
                            <Tooltip content={<PMOTooltip />} />

                            {/* Price Line (violet) */}
                            <Line
                                type="monotone"
                                dataKey="price"
                                stroke="#a855f7"
                                strokeWidth={2}
                                dot={false}
                                name="Price"
                            />

                            {/* SMA10 (blue) */}
                            <Line
                                type="monotone"
                                dataKey="sma10"
                                stroke="#3b82f6"
                                strokeWidth={2}
                                dot={false}
                                name="SMA10"
                            />

                            {/* SMA20 (green) */}
                            <Line
                                type="monotone"
                                dataKey="sma20"
                                stroke="#22c55e"
                                strokeWidth={2}
                                dot={false}
                                name="SMA20"
                            />
                        </ComposedChart>
                    ) : (
                        // Method B: T10-20 (difference)
                        <ComposedChart data={methodBData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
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
                                label={{ value: 'T10-20 PMO values', angle: -90, position: 'insideLeft', style: { fontSize: 10, fill: '#64748b' } }}
                            />
                            <Tooltip content={<PMOTooltip />} />
                            <ReferenceLine y={0} stroke="#64748b" strokeDasharray="3 3" strokeOpacity={0.5} />

                            {/* T10-20 Line (red) */}
                            <Line
                                type="monotone"
                                dataKey="t1020"
                                stroke="#ef4444"
                                strokeWidth={2}
                                dot={false}
                                name="T10-20"
                            />
                        </ComposedChart>
                    )}
                </ResponsiveContainer>
            </div>
        </div>
    );
};
