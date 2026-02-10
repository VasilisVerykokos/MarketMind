import { useMemo, useState, useCallback, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ComposedChart, Area, Line, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, ReferenceLine, ReferenceDot, Bar, Cell
} from 'recharts';
import type { IndicatorData, ChartVisibility, SignalEvent } from '../../types';
import { ZoomIn, ZoomOut, Maximize2, XCircle } from 'lucide-react';

interface ChartSectionProps {
    data: IndicatorData[];
    signals: SignalEvent[];
    visibility: ChartVisibility;
    hoveredSignalIndex: number | null;
    onHoverSignal: (index: number | null) => void;
    chartMode?: 'line' | 'candlestick';
    comparisonSymbol?: string | null;
    onRemoveComparison?: () => void;
    selectedSignal?: SignalEvent | null;
    pmoMethod?: 'A' | 'B';
}

interface ChartItem extends IndicatorData {
    normalizedPrice?: number;
    normalizedCompare?: number | null;
    candleRange?: number[];
    candleBody?: number[];
    isUp?: boolean;
    // Normalized oscillators
    normalizedRsi?: number | null;
    normalizedMacd?: number | null;
    normalizedPmo?: number | null;
    normalizedPpo?: number | null;
    normalizedRoc?: number | null;
    normalizedWilliamsR?: number | null;
    normalizedStochastic?: number | null;
    normalizedObv?: number | null;
}

// Extracted Tooltip Content for reuse
const TooltipContent = ({ data, comparisonSymbol }: { data: ChartItem, comparisonSymbol?: string | null }) => {
    // Check if we are in comparison mode (normalized values)
    const isComparison = !!comparisonSymbol;

    return (
        <div className="chart-tooltip min-w-[200px]">
            <div className="text-xs text-slate-400 mb-2 font-medium">
                {new Date(data.date).toLocaleDateString('en-US', {
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                })}
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
                <div className="flex justify-between">
                    <span className="text-slate-500">Close</span>
                    <span className="font-mono text-white font-semibold">
                        {isComparison
                            ? `${data.normalizedPrice?.toFixed(2)}%`
                            : `$${data.price?.toFixed(2)}`
                        }
                    </span>
                </div>

                {data.comparisonPrice !== undefined && comparisonSymbol && (
                    <div className="flex justify-between border-t border-slate-700/50 mt-1 pt-1">
                        <span className="text-amber-400 font-bold">{comparisonSymbol}</span>
                        <span className="font-mono text-amber-400 font-semibold">
                            {data.normalizedCompare?.toFixed(2)}%
                        </span>
                    </div>
                )}

                {!isComparison && (
                    <>
                        <div className="flex justify-between">
                            <span className="text-slate-500">High</span>
                            <span className="font-mono text-emerald-400">${data.high?.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-slate-500">Low</span>
                            <span className="font-mono text-red-400">${data.low?.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between col-span-2 pt-2 border-t border-slate-700/50 mt-1">
                            <span className="text-slate-500">Volume</span>
                            <span className="font-mono text-slate-300">
                                {data.volume >= 1000000
                                    ? `${(data.volume / 1000000).toFixed(2)}M`
                                    : `${(data.volume / 1000).toFixed(0)}K`}
                            </span>
                        </div>
                    </>
                )}
            </div>

            {/* Oscillators Section */}
            {!isComparison && (
                <div className="col-span-2 mt-2 border-t border-slate-700/50 pt-2">
                    <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1">Oscillators</div>
                    <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs">
                        {data.rsi !== undefined && !isNaN(data.rsi) && (
                            <div className="flex justify-between">
                                <span className="text-slate-500">RSI</span>
                                <span className={`font-mono ${data.rsi < 30 ? 'text-emerald-400' : data.rsi > 70 ? 'text-red-400' : 'text-slate-300'}`}>
                                    {data.rsi.toFixed(1)}
                                </span>
                            </div>
                        )}
                        {data.macd?.macdLine !== undefined && !isNaN(data.macd.macdLine) && (
                            <div className="flex justify-between">
                                <span className="text-slate-500">MACD</span>
                                <span className="font-mono text-slate-300">{data.macd.macdLine.toFixed(2)}</span>
                            </div>
                        )}
                        {data.pmo?.pmo !== undefined && !isNaN(data.pmo.pmo) && (
                            <div className="flex justify-between">
                                <span className="text-slate-500">PMO</span>
                                <span className="font-mono text-slate-300">{data.pmo.pmo.toFixed(2)}</span>
                            </div>
                        )}
                        {data.ppo?.ppo !== undefined && !isNaN(data.ppo.ppo) && (
                            <div className="flex justify-between">
                                <span className="text-slate-500">PPO</span>
                                <span className="font-mono text-slate-300">{data.ppo.ppo.toFixed(2)}</span>
                            </div>
                        )}
                        {data.roc !== undefined && !isNaN(data.roc) && (
                            <div className="flex justify-between">
                                <span className="text-slate-500">ROC</span>
                                <span className="font-mono text-slate-300">{data.roc.toFixed(2)}</span>
                            </div>
                        )}
                        {data.williamsR !== undefined && !isNaN(data.williamsR) && (
                            <div className="flex justify-between">
                                <span className="text-slate-500">%R</span>
                                <span className="font-mono text-slate-300">{data.williamsR.toFixed(1)}</span>
                            </div>
                        )}
                        {data.stochastic?.k !== undefined && !isNaN(data.stochastic.k) && (
                            <div className="flex justify-between">
                                <span className="text-slate-500">Stoch</span>
                                <span className="font-mono text-slate-300">{data.stochastic.k.toFixed(1)}</span>
                            </div>
                        )}
                        {data.obv !== undefined && !isNaN(data.obv) && (
                            <div className="flex justify-between">
                                <span className="text-slate-500">OBV</span>
                                <span className="font-mono text-slate-300">{(data.obv / 1000000).toFixed(1)}M</span>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

// Custom Crosshair Tooltip Wrapper
const CrosshairTooltip = ({ active, payload, comparisonSymbol }: any) => {
    if (!active || !payload || payload.length === 0) return null;
    const data = payload[0]?.payload as ChartItem;
    if (!data) return null;

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.15 }}
        >
            <TooltipContent data={data} comparisonSymbol={comparisonSymbol} />
        </motion.div>
    );
};

// Signal Marker Component
const SignalMarker: React.FC<{
    cx: number;
    cy: number;
    signal: SignalEvent;
    isHovered: boolean;
    isSelected: boolean;
    onPositionUpdate?: (x: number, y: number) => void;
}> = ({ cx, cy, signal, isHovered, isSelected, onPositionUpdate }) => {
    const isBuy = signal.type === 'Buy';
    const color = isBuy ? '#22c55e' : '#ef4444';

    // Update position when selected
    useEffect(() => {
        if (isSelected && onPositionUpdate) {
            onPositionUpdate(cx, cy);
        }
    }, [isSelected, cx, cy, onPositionUpdate]);

    // Format date for title
    const formattedDate = new Date(signal.date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });

    const titleText = `${signal.type} Signal\n${signal.reason}\n${signal.indicatorValue !== undefined ? `Value: ${signal.indicatorValue.toFixed(2)}` : ''}\n${formattedDate}\nPrice: $${signal.price.toFixed(2)}`;

    return (
        <g className="signal-marker-group" style={{ pointerEvents: 'none' }}>
            <defs>
                <radialGradient id={`signal-gradient-${signal.index}`}>
                    <stop offset="0%" stopColor={color} stopOpacity={1} />
                    <stop offset="100%" stopColor={color} stopOpacity={0.8} />
                </radialGradient>
                <filter id={`signal-shadow-${signal.index}`}>
                    <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor={color} floodOpacity="0.5" />
                </filter>
            </defs>
            <title>{titleText}</title>

            {/* Animated pulse ring when hovered/selected */}
            {(isHovered || isSelected) && (
                <>
                    <circle
                        cx={cx}
                        cy={cy}
                        r={20}
                        fill="none"
                        stroke={color}
                        strokeWidth={2}
                        opacity={0.15}
                        className="animate-signal-pulse"
                    />
                    <circle
                        cx={cx}
                        cy={cy}
                        r={15}
                        fill="none"
                        stroke={color}
                        strokeWidth={1.5}
                        opacity={0.25}
                    />
                </>
            )}

            {/* Outer ring */}
            <circle
                cx={cx}
                cy={cy}
                r={isHovered || isSelected ? 12 : 11}
                fill="rgba(15, 23, 42, 0.9)"
                stroke={color}
                strokeWidth={2}
                style={{ transition: 'all 0.2s ease' }}
            />

            {/* Inner gradient circle */}
            <circle
                cx={cx}
                cy={cy}
                r={isHovered || isSelected ? 9 : 8}
                fill={`url(#signal-gradient-${signal.index})`}
                filter={`url(#signal-shadow-${signal.index})`}
                style={{ transition: 'all 0.2s ease' }}
            />

            {/* Arrow icon */}
            <polygon
                points={isBuy
                    ? `${cx},${cy - 3.5} ${cx - 2.5},${cy + 1.5} ${cx + 2.5},${cy + 1.5}`
                    : `${cx},${cy + 3.5} ${cx - 2.5},${cy - 1.5} ${cx + 2.5},${cy - 1.5}`
                }
                fill="white"
                opacity={0.95}
                style={{ transition: 'all 0.2s ease' }}
            />
        </g>
    );
};

export const ChartSection: React.FC<ChartSectionProps> = ({
    data,
    signals,
    visibility,
    hoveredSignalIndex,
    chartMode = 'line',
    comparisonSymbol,
    onRemoveComparison,
    selectedSignal,
    pmoMethod = 'A'
}) => {
    const chartContainerRef = useRef<HTMLDivElement>(null);
    const [selectedTooltipPos, setSelectedTooltipPos] = useState<{ x: number; y: number } | null>(null);

    // Zoom state - MUST be declared before useEffects that use it
    const [zoomRange, setZoomRange] = useState<{ start: number; end: number } | null>(null);

    // Stable handler to prevent infinite loops
    const handlePositionUpdate = useCallback((x: number, y: number) => {
        setSelectedTooltipPos(prev => {
            if (prev?.x === x && prev?.y === y) return prev;
            return { x, y };
        });
    }, []);

    // Set tooltip position when signal is selected
    useEffect(() => {
        if (!selectedSignal) {
            setSelectedTooltipPos(null);
            return;
        }

        // Calculate position based on the selected signal's actual position
        if (chartContainerRef.current && zoomRange) {
            const container = chartContainerRef.current;
            const rect = container.getBoundingClientRect();

            // Calculate where the signal is in the visible data range
            const signalIndexInRange = selectedSignal.index - zoomRange.start;
            const totalVisiblePoints = zoomRange.end - zoomRange.start + 1;
            const relativePosition = signalIndexInRange / totalVisiblePoints;

            // Calculate x position based on signal location (accounting for chart margins)
            const chartMarginLeft = 60; // Approximate left margin for Y-axis
            const chartMarginRight = 75; // Approximate right margin for second Y-axis
            const chartWidth = rect.width - chartMarginLeft - chartMarginRight;
            const x = chartMarginLeft + (chartWidth * relativePosition);

            // Position in the middle vertically
            const y = rect.height * 0.5;

            setSelectedTooltipPos({ x, y });
        }
    }, [selectedSignal, zoomRange]);

    // Initialize zoom range
    useEffect(() => {
        if (data.length > 0) {
            setZoomRange({ start: 0, end: data.length - 1 });
        }
    }, [data.length]);

    // Handle mouse wheel zoom
    const handleWheel = useCallback((e: React.WheelEvent) => {
        if (!zoomRange || data.length === 0) return;

        e.preventDefault();

        const { start, end } = zoomRange;
        const range = end - start;
        const minRange = 10;
        const zoomIn = e.deltaY < 0;
        const zoomFactor = 0.1;

        if (zoomIn) {
            const reduction = Math.max(1, Math.floor(range * zoomFactor));
            const newRange = Math.max(minRange, range - reduction * 2);
            const center = Math.floor((start + end) / 2);
            const newStart = Math.max(0, center - Math.floor(newRange / 2));
            const newEnd = Math.min(data.length - 1, newStart + newRange);
            setZoomRange({ start: newStart, end: newEnd });
        } else {
            const increase = Math.max(1, Math.floor(range * zoomFactor));
            const newStart = Math.max(0, start - increase);
            const newEnd = Math.min(data.length - 1, end + increase);
            setZoomRange({ start: newStart, end: newEnd });
        }
    }, [zoomRange, data.length]);

    // Zoom controls...
    const handleZoomIn = useCallback(() => {
        if (!zoomRange || data.length === 0) return;
        const { start, end } = zoomRange;
        const range = end - start;
        const reduction = Math.max(10, Math.floor(range * 0.2));
        const center = Math.floor((start + end) / 2);
        const newRange = Math.max(10, range - reduction);
        const newStart = Math.max(0, center - Math.floor(newRange / 2));
        const newEnd = Math.min(data.length - 1, newStart + newRange);
        setZoomRange({ start: newStart, end: newEnd });
    }, [zoomRange, data.length]);

    const handleZoomOut = useCallback(() => {
        if (!zoomRange || data.length === 0) return;
        const { start, end } = zoomRange;
        const increase = Math.max(10, Math.floor((end - start) * 0.2));
        const newStart = Math.max(0, start - increase);
        const newEnd = Math.min(data.length - 1, end + increase);
        setZoomRange({ start: newStart, end: newEnd });
    }, [zoomRange, data.length]);

    const handleResetZoom = useCallback(() => {
        setZoomRange({ start: 0, end: data.length - 1 });
    }, [data.length]);

    // Get visible data
    const visibleRawData = useMemo(() => {
        if (!zoomRange || data.length === 0) return data;
        return data.slice(zoomRange.start, zoomRange.end + 1);
    }, [data, zoomRange]);

    // Normalize oscillators helper
    const normalizeValue = (value: number | undefined, min: number, max: number): number | null => {
        if (value === undefined || isNaN(value)) return null;
        return ((value - min) / (max - min)) * 200 - 100;
    };

    // Normalize data if comparison is active + always normalize oscillators
    const chartData = useMemo<ChartItem[]>(() => {
        // Calculate oscillator min/max for normalization
        const macdValues = visibleRawData.map(item => item.macd?.macdLine).filter(v => v !== undefined) as number[];
        const macdMin = macdValues.length > 0 ? Math.min(...macdValues) : 0;
        const macdMax = macdValues.length > 0 ? Math.max(...macdValues) : 1;

        const pmoValues = visibleRawData.map(item => item.pmo?.pmo).filter(v => v !== undefined) as number[];
        const pmoMin = pmoValues.length > 0 ? Math.min(...pmoValues) : 0;
        const pmoMax = pmoValues.length > 0 ? Math.max(...pmoValues) : 1;

        const ppoValues = visibleRawData.map(item => item.ppo?.ppo).filter(v => v !== undefined) as number[];
        const ppoMin = ppoValues.length > 0 ? Math.min(...ppoValues) : 0;
        const ppoMax = ppoValues.length > 0 ? Math.max(...ppoValues) : 1;

        const rocValues = visibleRawData.map(item => item.roc).filter(v => v !== undefined) as number[];
        const rocMin = rocValues.length > 0 ? Math.min(...rocValues) : 0;
        const rocMax = rocValues.length > 0 ? Math.max(...rocValues) : 1;

        const obvValues = visibleRawData.map(item => item.obv).filter(v => v !== undefined) as number[];
        const obvMin = obvValues.length > 0 ? Math.min(...obvValues) : 0;
        const obvMax = obvValues.length > 0 ? Math.max(...obvValues) : 1;

        if (!comparisonSymbol) {
            // Normal mode
            return visibleRawData.map(d => ({
                ...d,
                candleRange: [d.low, d.high],
                candleBody: [Math.min(d.open, d.price), Math.max(d.open, d.price)],
                isUp: d.price >= d.open,
                // Normalize oscillators
                normalizedRsi: normalizeValue(d.rsi, 0, 100),
                normalizedMacd: normalizeValue(d.macd?.macdLine, macdMin, macdMax),
                normalizedPmo: normalizeValue(d.pmo?.pmo, pmoMin, pmoMax),
                normalizedPpo: normalizeValue(d.ppo?.ppo, ppoMin, ppoMax),
                normalizedRoc: normalizeValue(d.roc, rocMin, rocMax),
                normalizedWilliamsR: normalizeValue(d.williamsR, -100, 0),
                normalizedStochastic: normalizeValue(d.stochastic?.k, 0, 100),
                normalizedObv: normalizeValue(d.obv, obvMin, obvMax),
            }));
        } else {
            // Comparison mode: Normalize to %
            const startPrice = visibleRawData[0]?.price || 1;
            // Find first valid comparison price
            const firstValid = visibleRawData.find(d => d.comparisonPrice !== undefined);
            const firstValidComp = firstValid?.comparisonPrice || 1;

            return visibleRawData.map(d => ({
                ...d,
                normalizedPrice: ((d.price - startPrice) / startPrice) * 100,
                normalizedCompare: d.comparisonPrice !== undefined
                    ? ((d.comparisonPrice - firstValidComp) / firstValidComp) * 100
                    : null,
                // Normalize oscillators
                normalizedRsi: normalizeValue(d.rsi, 0, 100),
                normalizedMacd: normalizeValue(d.macd?.macdLine, macdMin, macdMax),
                normalizedPmo: normalizeValue(d.pmo?.pmo, pmoMin, pmoMax),
                normalizedPpo: normalizeValue(d.ppo?.ppo, ppoMin, ppoMax),
                normalizedRoc: normalizeValue(d.roc, rocMin, rocMax),
                normalizedWilliamsR: normalizeValue(d.williamsR, -100, 0),
                normalizedStochastic: normalizeValue(d.stochastic?.k, 0, 100),
                normalizedObv: normalizeValue(d.obv, obvMin, obvMax),
            }));
        }
    }, [visibleRawData, comparisonSymbol]);

    // Calculate domain
    const priceDomain = useMemo(() => {
        if (chartData.length === 0) return [0, 100];

        if (!comparisonSymbol) {
            // Standard Price Domain logic
            const prices = chartData.map(d => d.price);
            const highs = chartData.map(d => d.high);
            const lows = chartData.map(d => d.low);
            const allValues = [...prices, ...highs, ...lows];

            // Add bands if visible
            if (visibility.bollinger) {
                chartData.forEach(d => {
                    if (d.bollingerBands) {
                        allValues.push(d.bollingerBands.upper, d.bollingerBands.lower);
                    }
                });
            }
            // ... (other indicators)

            const min = Math.min(...allValues);
            const max = Math.max(...allValues);
            const padding = (max - min) * 0.05;
            return [min - padding, max + padding];
        } else {
            // Percentage Domain
            const main = chartData.map(d => d.normalizedPrice || 0);
            const compare = chartData.map(d => d.normalizedCompare || 0).filter(v => v !== 0 || chartData[0].normalizedCompare === 0);
            const allValues = [...main, ...compare];
            const min = Math.min(...allValues);
            const max = Math.max(...allValues);
            const padding = Math.max(1, (max - min) * 0.1);
            return [min - padding, max + padding];
        }
    }, [chartData, visibility, comparisonSymbol]);

    // Visible signals (hide in comparison mode to reduce clutter?)
    const visibleSignals = useMemo(() => {
        if (!zoomRange || comparisonSymbol) return []; // Hide signals in comparison mode

        // Filter by zoom range AND oscillator visibility
        return signals.filter(s => {
            const inZoomRange = s.index >= zoomRange.start && s.index <= zoomRange.end;
            const oscillatorVisible = visibility[s.indicator];
            return inZoomRange && oscillatorVisible;
        });
    }, [signals, zoomRange, comparisonSymbol, visibility]);

    const formatDate = (date: string) => {
        const d = new Date(date);
        return `${d.getMonth() + 1}/${d.getDate()}`;
    };

    const zoomPercent = zoomRange ? Math.round(((zoomRange.end - zoomRange.start + 1) / data.length) * 100) : 100;

    return (
        <div className="relative w-full h-full" ref={chartContainerRef}>
            {/* Comparison Notification */}
            <AnimatePresence>
                {comparisonSymbol && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute top-12 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 bg-slate-800/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-amber-500/30 text-xs"
                    >
                        <span className="text-slate-300">Comparing with</span>
                        <span className="font-bold text-amber-400">{comparisonSymbol}</span>
                        <button
                            onClick={onRemoveComparison}
                            className="ml-1 p-0.5 hover:bg-white/10 rounded-full transition-colors"
                        >
                            <XCircle size={14} className="text-slate-400 hover:text-white" />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Zoom Controls */}
            <div className="absolute top-2 left-2 z-20 flex items-center gap-1">
                <motion.button
                    onClick={handleZoomIn}
                    className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors border border-slate-700/50"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <ZoomIn size={14} />
                </motion.button>
                <motion.button
                    onClick={handleZoomOut}
                    className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors border border-slate-700/50"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <ZoomOut size={14} />
                </motion.button>
                <motion.button
                    onClick={handleResetZoom}
                    className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors border border-slate-700/50"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <Maximize2 size={14} />
                </motion.button>
                <span className="text-xs text-slate-500 ml-2 font-mono">{zoomPercent}%</span>
            </div>

            {/* Selected Signal Tooltip Overlay */}
            <AnimatePresence>
                {selectedSignal && selectedTooltipPos && chartContainerRef.current && (() => {
                    const rect = chartContainerRef.current.getBoundingClientRect();
                    const tooltipWidth = 250; // Approximate tooltip width
                    const isNearRightEdge = selectedTooltipPos.x + tooltipWidth + 30 > rect.width;

                    return (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, x: -10 }}
                            animate={{ opacity: 1, scale: 1, x: 0 }}
                            exit={{ opacity: 0, scale: 0.95, x: -10 }}
                            transition={{ duration: 0.2 }}
                            style={{
                                position: 'absolute',
                                // If near right edge, position to the left of the signal
                                left: isNearRightEdge
                                    ? selectedTooltipPos.x - tooltipWidth - 30
                                    : selectedTooltipPos.x + 30,
                                top: selectedTooltipPos.y + 20,
                                zIndex: 50,
                                pointerEvents: 'none'
                            }}
                        >
                            {(() => {
                                const dataItem = chartData.find(d => d.date === selectedSignal.date);
                                if (!dataItem) return null;
                                return (
                                    <div className="bg-slate-900/95 backdrop-blur-md border border-slate-700/50 rounded-lg shadow-xl p-1">
                                        <TooltipContent data={dataItem} comparisonSymbol={comparisonSymbol} />
                                    </div>
                                );
                            })()}
                        </motion.div>
                    );
                })()}
            </AnimatePresence>

            {/* Main Chart */}
            <div
                className="w-full h-full"
                onWheel={handleWheel}
                style={{ cursor: 'grab' }}
            >
                <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart
                        data={chartData}
                        margin={{ top: 40, right: 30, left: 0, bottom: 0 }}
                    >
                        <defs>
                            <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.4} />
                                <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="compareGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.4} />
                                <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
                            </linearGradient>
                        </defs>

                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.1)" vertical={false} />

                        <XAxis
                            dataKey="date"
                            tickFormatter={formatDate}
                            stroke="#64748b"
                            tick={{ fontSize: 11, fill: '#64748b' }}
                            axisLine={{ stroke: 'rgba(148, 163, 184, 0.2)' }}
                            tickLine={false}
                            minTickGap={50}
                        />

                        <YAxis
                            domain={priceDomain}
                            stroke="#64748b"
                            tick={{ fontSize: 11, fill: '#64748b' }}
                            axisLine={false}
                            tickLine={false}
                            tickFormatter={(value) => comparisonSymbol ? `${value.toFixed(1)}%` : `$${value.toFixed(0)}`}
                            width={60}
                        />

                        <Tooltip
                            content={<CrosshairTooltip comparisonSymbol={comparisonSymbol} />}
                            cursor={{ stroke: 'rgba(148, 163, 184, 0.3)', strokeWidth: 1 }}
                        />

                        {/* Standard Indicators (only shown if NO comparison) */}
                        {!comparisonSymbol && (
                            <>
                                {visibility.bollinger && (
                                    <>
                                        {/* Bollinger Areas/Lines */}
                                        <Area type="monotone" dataKey="bollingerBands.upper" stroke="none" fill="transparent" />
                                        <Line type="monotone" dataKey="bollingerBands.upper" stroke="#ec4899" dot={false} strokeOpacity={0.6} />
                                        <Line type="monotone" dataKey="bollingerBands.lower" stroke="#ec4899" dot={false} strokeOpacity={0.6} />
                                    </>
                                )}
                                {visibility.envelopes && (
                                    <>
                                        {/* Envelopes Lines */}
                                        <Line type="monotone" dataKey="envelopes.upper" stroke="#8b5cf6" dot={false} strokeOpacity={0.6} />
                                        <Line type="monotone" dataKey="envelopes.lower" stroke="#8b5cf6" dot={false} strokeOpacity={0.6} />
                                    </>
                                )}
                                {visibility.sma && <Line type="monotone" dataKey="sma" stroke="#f97316" dot={false} strokeWidth={2} />}
                                {visibility.wma && <Line type="monotone" dataKey="wma" stroke="#06b6d4" dot={false} strokeWidth={2} />}
                                {visibility.ema && <Line type="monotone" dataKey="ema" stroke="#a855f7" dot={false} strokeWidth={2} strokeDasharray="5 5" />}

                                {/* PMO Method A: Show SMA10 and SMA20 on main chart */}
                                {visibility.pmo && pmoMethod === 'A' && (
                                    <>
                                        <Line type="monotone" dataKey="pmo.sma10" stroke="#3b82f6" dot={false} strokeWidth={2} name="SMA10" />
                                        <Line type="monotone" dataKey="pmo.sma20" stroke="#22c55e" dot={false} strokeWidth={2} name="SMA20" />
                                    </>
                                )}
                            </>
                        )}

                        {/* Main Price Line / Body */}
                        {!comparisonSymbol ? (
                            chartMode === 'candlestick' ? (
                                <>
                                    <Bar dataKey="candleRange" fill="transparent" stroke="transparent" barSize={1} isAnimationActive={false}>
                                        {chartData.map((entry, index) => (
                                            <Cell key={`wick-${index}`} fill={entry.isUp ? '#22c55e' : '#ef4444'} stroke={entry.isUp ? '#22c55e' : '#ef4444'} />
                                        ))}
                                    </Bar>
                                    <Bar dataKey="candleBody" barSize={6} isAnimationActive={false}>
                                        {chartData.map((entry, index) => (
                                            <Cell key={`body-${index}`} fill={entry.isUp ? '#22c55e' : '#ef4444'} stroke={entry.isUp ? '#22c55e' : '#ef4444'} />
                                        ))}
                                    </Bar>
                                </>
                            ) : (
                                <Area type="monotone" dataKey="price" stroke="#3b82f6" strokeWidth={2} fill="url(#priceGradient)" />
                            )
                        ) : (
                            // Comparison Mode - Normalized Main Price
                            <Area
                                type="monotone"
                                dataKey="normalizedPrice"
                                stroke="#3b82f6"
                                strokeWidth={2}
                                fill="url(#priceGradient)"
                                name="Main"
                            />
                        )}

                        {/* Comparison Line */}
                        {comparisonSymbol && (
                            <Area
                                type="monotone"
                                dataKey="normalizedCompare"
                                stroke="#f59e0b"
                                strokeWidth={2}
                                fill="url(#compareGradient)"
                                name={comparisonSymbol}
                                yAxisId="left"
                            />
                        )}

                        {/* Dual Y-Axis for Oscillators */}
                        <YAxis
                            yAxisId="right"
                            orientation="right"
                            domain={[-100, 100]}
                            ticks={[-100, -50, 0, 50, 100]}
                            stroke="#64748b"
                            tick={{ fontSize: 10, fill: '#64748b' }}
                            axisLine={false}
                            tickLine={false}
                            width={45}
                            label={{ value: 'Oscillators', angle: 90, position: 'insideRight', style: { fontSize: 10, fill: '#64748b' } }}
                        />

                        {/* Oscillator Reference Lines */}
                        <ReferenceLine yAxisId="right" y={0} stroke="#64748b" strokeDasharray="3 3" strokeOpacity={0.3} />

                        {/* RSI Threshold Lines (30 = oversold, 70 = overbought) */}
                        {!comparisonSymbol && visibility.rsi && (
                            <>
                                <ReferenceLine yAxisId="right" y={40} stroke="#ef4444" strokeDasharray="5 2" strokeOpacity={0.4} label={{ value: 'RSI 70', position: 'insideTopRight', fontSize: 9, fill: '#ef4444' }} />
                                <ReferenceLine yAxisId="right" y={-40} stroke="#22c55e" strokeDasharray="5 2" strokeOpacity={0.4} label={{ value: 'RSI 30', position: 'insideBottomRight', fontSize: 9, fill: '#22c55e' }} />
                            </>
                        )}

                        {/* Williams %R Threshold Lines (-20 = overbought, -80 = oversold) */}
                        {!comparisonSymbol && visibility.williamsR && (
                            <>
                                <ReferenceLine yAxisId="right" y={60} stroke="#ef4444" strokeDasharray="5 2" strokeOpacity={0.4} label={{ value: '%R -20', position: 'insideTopRight', fontSize: 9, fill: '#ef4444' }} />
                                <ReferenceLine yAxisId="right" y={-60} stroke="#22c55e" strokeDasharray="5 2" strokeOpacity={0.4} label={{ value: '%R -80', position: 'insideBottomRight', fontSize: 9, fill: '#22c55e' }} />
                            </>
                        )}

                        {/* Stochastic Threshold Lines (20 = oversold, 80 = overbought) */}
                        {!comparisonSymbol && visibility.stochastic && (
                            <>
                                <ReferenceLine yAxisId="right" y={60} stroke="#ef4444" strokeDasharray="5 2" strokeOpacity={0.4} label={{ value: 'Stoch 80', position: 'insideTopRight', fontSize: 9, fill: '#ef4444' }} />
                                <ReferenceLine yAxisId="right" y={-60} stroke="#22c55e" strokeDasharray="5 2" strokeOpacity={0.4} label={{ value: 'Stoch 20', position: 'insideBottomRight', fontSize: 9, fill: '#22c55e' }} />
                            </>
                        )}

                        {/* Oscillator Lines */}
                        {!comparisonSymbol && visibility.rsi && (
                            <Line yAxisId="right" type="monotone" dataKey="normalizedRsi" stroke="#a855f7" strokeWidth={1.5} dot={false} name="RSI" />
                        )}
                        {!comparisonSymbol && visibility.macd && (
                            <Line yAxisId="right" type="monotone" dataKey="normalizedMacd" stroke="#3b82f6" strokeWidth={1.5} dot={false} name="MACD" />
                        )}
                        {!comparisonSymbol && visibility.pmo && (
                            <Line yAxisId="right" type="monotone" dataKey="normalizedPmo" stroke="#06b6d4" strokeWidth={1.5} dot={false} name="PMO" />
                        )}
                        {!comparisonSymbol && visibility.ppo && (
                            <Line yAxisId="right" type="monotone" dataKey="normalizedPpo" stroke="#ec4899" strokeWidth={1.5} dot={false} name="PPO" />
                        )}
                        {!comparisonSymbol && visibility.roc && (
                            <Line yAxisId="right" type="monotone" dataKey="normalizedRoc" stroke="#84cc16" strokeWidth={1.5} dot={false} name="ROC" />
                        )}
                        {!comparisonSymbol && visibility.williamsR && (
                            <Line yAxisId="right" type="monotone" dataKey="normalizedWilliamsR" stroke="#f59e0b" strokeWidth={1.5} dot={false} name="Williams %R" />
                        )}
                        {!comparisonSymbol && visibility.stochastic && (
                            <Line yAxisId="right" type="monotone" dataKey="normalizedStochastic" stroke="#3b82f6" strokeWidth={1.5} dot={false} name="Stochastic" strokeDasharray="5 5" />
                        )}
                        {!comparisonSymbol && visibility.obv && (
                            <Line yAxisId="right" type="monotone" dataKey="normalizedObv" stroke="#22c55e" strokeWidth={1.5} dot={false} name="OBV" />
                        )}

                        {/* Signal Markers */}
                        {!comparisonSymbol && visibility.signals && visibleSignals.map((signal, idx) => (
                            <ReferenceLine
                                key={`signal-${idx}`}
                                x={signal.date}
                                stroke="transparent"
                                label={({ viewBox }) => (
                                    <SignalMarker
                                        cx={viewBox.x}
                                        cy={viewBox.y - 20}
                                        signal={signal}
                                        isHovered={hoveredSignalIndex === signal.index}
                                        isSelected={selectedSignal?.index === signal.index && selectedSignal?.indicator === signal.indicator}
                                        onPositionUpdate={handlePositionUpdate}
                                    />
                                )}
                            />
                        ))}

                        {/* Selected Signal Dots - Show exact position on chart lines */}
                        {selectedSignal && !comparisonSymbol && (() => {
                            const selectedData = chartData.find(d => d.date === selectedSignal.date);

                            // Debug: log if we can't find the data
                            if (!selectedData) {
                                console.log('Selected signal date:', selectedSignal.date);
                                console.log('Available dates:', chartData.slice(0, 3).map(d => d.date));
                                return null;
                            }

                            // Determine indicator value and color based on signal type
                            let indicatorValue: number | null = null;
                            let indicatorColor = '#3b82f6'; // default blue
                            let yAxisId: 'left' | 'right' = 'left';

                            switch (selectedSignal.indicator) {
                                case 'sma':
                                    indicatorValue = selectedData.sma || null;
                                    indicatorColor = '#f97316'; // orange
                                    break;
                                case 'wma':
                                    indicatorValue = selectedData.wma || null;
                                    indicatorColor = '#06b6d4'; // cyan
                                    break;
                                case 'ema':
                                    indicatorValue = selectedData.ema || null;
                                    indicatorColor = '#a855f7'; // purple
                                    break;
                                case 'bollinger':
                                    // Use the specific band that was touched/broken
                                    if (selectedSignal.reason.includes('lower')) {
                                        indicatorValue = selectedData.bollingerBands?.lower || null;
                                    } else if (selectedSignal.reason.includes('upper')) {
                                        indicatorValue = selectedData.bollingerBands?.upper || null;
                                    }
                                    indicatorColor = '#ec4899'; // pink
                                    break;
                                case 'envelopes':
                                    // Use the specific envelope that was touched/broken
                                    if (selectedSignal.reason.includes('lower')) {
                                        indicatorValue = selectedData.envelopes?.lower || null;
                                    } else if (selectedSignal.reason.includes('upper')) {
                                        indicatorValue = selectedData.envelopes?.upper || null;
                                    }
                                    indicatorColor = '#8b5cf6'; // purple
                                    break;
                                case 'rsi':
                                    indicatorValue = selectedData.normalizedRsi || null;
                                    indicatorColor = '#a855f7'; // purple
                                    yAxisId = 'right';
                                    break;
                                case 'macd':
                                    indicatorValue = selectedData.normalizedMacd || null;
                                    indicatorColor = '#ef4444'; // red
                                    yAxisId = 'right';
                                    break;
                                case 'pmo':
                                    if (pmoMethod === 'A') {
                                        // For Method A, show the SMA lines
                                        indicatorValue = selectedData.pmo?.sma10 || null;
                                        indicatorColor = '#3b82f6'; // blue for SMA10
                                    } else {
                                        indicatorValue = selectedData.normalizedPmo || null;
                                        indicatorColor = '#06b6d4'; // cyan
                                        yAxisId = 'right';
                                    }
                                    break;
                                case 'ppo':
                                    indicatorValue = selectedData.normalizedPpo || null;
                                    indicatorColor = '#ec4899'; // pink
                                    yAxisId = 'right';
                                    break;
                                case 'roc':
                                    indicatorValue = selectedData.normalizedRoc || null;
                                    indicatorColor = '#84cc16'; // lime
                                    yAxisId = 'right';
                                    break;
                                case 'williamsR':
                                    indicatorValue = selectedData.normalizedWilliamsR || null;
                                    indicatorColor = '#f59e0b'; // amber
                                    yAxisId = 'right';
                                    break;
                                case 'stochastic':
                                    indicatorValue = selectedData.normalizedStochastic || null;
                                    indicatorColor = '#3b82f6'; // blue
                                    yAxisId = 'right';
                                    break;
                                case 'obv':
                                    indicatorValue = selectedData.normalizedObv || null;
                                    indicatorColor = '#22c55e'; // green
                                    yAxisId = 'right';
                                    break;
                            }

                            return (
                                <>
                                    {/* Vertical line to highlight signal position */}
                                    <ReferenceLine
                                        x={selectedData.date}
                                        stroke="#fbbf24"
                                        strokeWidth={2}
                                        strokeDasharray="5 5"
                                        opacity={0.6}
                                    />

                                    {/* Dot on price line - larger and more visible */}
                                    <ReferenceDot
                                        x={selectedData.date}
                                        y={selectedData.price}
                                        r={8}
                                        fill="#3b82f6"
                                        stroke="#ffffff"
                                        strokeWidth={3}
                                        yAxisId="left"
                                        opacity={1}
                                    />

                                    {/* Dot on indicator line (if applicable) - larger and more visible */}
                                    {indicatorValue !== null && !isNaN(indicatorValue) && (
                                        <ReferenceDot
                                            x={selectedData.date}
                                            y={indicatorValue}
                                            r={8}
                                            fill={indicatorColor}
                                            stroke="#ffffff"
                                            strokeWidth={3}
                                            yAxisId={yAxisId}
                                            opacity={1}
                                        />
                                    )}
                                </>
                            );
                        })()}
                    </ComposedChart>
                </ResponsiveContainer>
            </div>
        </div >
    );
}