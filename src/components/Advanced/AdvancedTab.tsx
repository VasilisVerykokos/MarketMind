import { GitCompare } from 'lucide-react';
import type { IndicatorData, SignalEvent, ChartVisibility } from '../../types';
import type { RangeKey } from '../../utils/dateRange';
import { ChartSection } from '../Dashboard/ChartSection';
import { SignalPanel } from '../Dashboard/SignalPanel';
import { StatisticsPanel } from '../Dashboard/StatisticsPanel';
import { ChartLegend } from '../UI/ChartLegend';
import { ChartModeToggle } from '../UI/ChartModeToggle';
import { ExportButton } from '../UI/ExportButton';
import { MarkerLimit } from '../UI/MarkerLimit';
import { RangePills } from '../UI/RangePills';
import { AdvancedHelp } from './AdvancedHelp';
import { useI18n } from '../../i18n';

interface AdvancedTabProps {
    allRows: ReadonlyArray<{ date: string }>;
    data: IndicatorData[];
    signals: SignalEvent[];
    currency: string | null;
    range: RangeKey;
    onRangeChange: (key: RangeKey) => void;
    visibility: ChartVisibility;
    onToggle: (key: keyof ChartVisibility) => void;
    /** Present only when the chips differ from the defaults. */
    onResetChips?: () => void;
    pmoMethod: 'A' | 'B';
    onPmoMethod: (m: 'A' | 'B') => void;
    chartMode: 'line' | 'candlestick';
    onChartMode: (m: 'line' | 'candlestick') => void;
    comparisonSymbol: string | null;
    onCompare: () => void;
    onRemoveComparison: () => void;
    selectedSignal: SignalEvent | null;
    onSelectSignal: (s: SignalEvent) => void;
    hoveredSignalIndex: number | null;
    onHoverSignal: (i: number | null) => void;
    onError: (message: string) => void;
    exportName: string;
    markerLimit: number | null;
    onMarkerLimit: (value: number | null) => void;
}

const pill = (on: boolean) =>
    `h-8 rounded-full px-3 text-[13px] font-semibold transition-colors ${on ? 'bg-surface text-ink shadow-card' : 'text-ink-2 hover:text-ink'}`;

export const AdvancedTab: React.FC<AdvancedTabProps> = p => {
    const { t } = useI18n();
    return (
        <div className="grid gap-4">
            <p className="max-w-3xl text-[15px] text-ink-2">{t.advanced.intro}</p>

            <div className="flex flex-wrap items-center gap-2">
                <RangePills rows={p.allRows} value={p.range} onChange={p.onRangeChange} />
                <ChartModeToggle mode={p.chartMode} onModeChange={p.onChartMode} />
                {/* The on/off switch sits with the count it governs */}
                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={() => p.onToggle('signals')}
                        aria-pressed={p.visibility.signals}
                        title={t.advanced.legend.signals}
                        className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-[13px] font-semibold transition-colors ${p.visibility.signals ? 'bg-ink-2 text-bg' :'bg-surface-2 text-ink-2 hover:text-ink'}`}
                    >
                        <span aria-hidden="true" className="text-up">▲</span><span aria-hidden="true" className="-ml-1 text-down">▼</span>
                        {t.advanced.signalsToggle}
                    </button>
                    <MarkerLimit value={p.markerLimit} onChange={p.onMarkerLimit} />
                </div>
                {p.visibility.pmo && (
                    <div className="inline-flex items-center gap-1 rounded-full bg-surface-2 p-1" role="group" aria-labelledby="pmo-method-label">
                        <span id="pmo-method-label" className="px-2 text-[13px] font-semibold text-ink-3">{t.advanced.pmoMethod}</span>
                        <button type="button" onClick={() => p.onPmoMethod('A')} aria-pressed={p.pmoMethod === 'A'} title={t.advanced.methodATitle} className={pill(p.pmoMethod === 'A')}>{t.advanced.methodA}</button>
                        <button type="button" onClick={() => p.onPmoMethod('B')} aria-pressed={p.pmoMethod === 'B'} title={t.advanced.methodBTitle} className={pill(p.pmoMethod === 'B')}>{t.advanced.methodB}</button>
                    </div>
                )}
                <div className="ml-auto flex items-center gap-2">
                    <button
                        type="button"
                        onClick={p.onCompare}
                        className={`inline-flex h-9 items-center gap-2 rounded-full px-4 text-sm font-semibold text-ink transition-colors ${p.comparisonSymbol ? 'bg-compare/10' : 'bg-surface-2 hover:bg-line'}`}
                    >
                        {/* Pink marks the comparison; the label stays ink so it keeps 4.5:1 */}
                        <GitCompare size={15} aria-hidden="true" className={p.comparisonSymbol ? 'text-compare' : undefined} />
                        {p.comparisonSymbol ? `${t.compare.active} ${p.comparisonSymbol}` : t.compare.button}
                    </button>
                    <ExportButton data={p.data} signals={p.signals} onError={p.onError} name={p.exportName} />
                </div>
            </div>

            <ChartLegend visibility={p.visibility} onToggle={p.onToggle} onReset={p.onResetChips} />

            {/* Chart first; statistics and help follow it at every width */}
            <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
                <div className="self-start rounded-card bg-surface p-3 shadow-card">
                    <ChartSection
                        data={p.data}
                        signals={p.signals}
                        visibility={p.visibility}
                        hoveredSignalIndex={p.hoveredSignalIndex}
                        onHoverSignal={p.onHoverSignal}
                        chartMode={p.chartMode}
                        comparisonSymbol={p.comparisonSymbol}
                        onRemoveComparison={p.onRemoveComparison}
                        selectedSignal={p.selectedSignal}
                        pmoMethod={p.pmoMethod}
                        currency={p.currency}
                        markerLimit={p.markerLimit}
                    />
                </div>
                {/* Desktop: the column takes the chart's height (contain:size keeps the long list from growing the row) and the feed stays in view while the panes scroll by */}
                <div className="lg:[contain:size]">
                    <div className="lg:sticky lg:top-24 lg:h-full lg:max-h-[calc(100vh-7rem)]">
                    <SignalPanel
                        signals={p.signals}
                        hoveredSignalIndex={p.hoveredSignalIndex}
                        onHoverSignal={p.onHoverSignal}
                        selectedSignal={p.selectedSignal}
                        onSelectSignal={p.onSelectSignal}
                        currency={p.currency}
                    />
                    </div>
                </div>
            </div>

            <StatisticsPanel data={p.data} signals={p.signals} currency={p.currency} />
            <AdvancedHelp />
        </div>
    );
};
