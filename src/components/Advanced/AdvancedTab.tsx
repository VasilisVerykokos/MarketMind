import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GitCompare, SlidersHorizontal, X } from 'lucide-react';
import { indicatorGroups } from '../UI/indicatorGroups';
import { useDialog } from '../../hooks/useDialog';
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

/** Phones: the 14 chips in a bottom sheet, so they don't push the chart ~650px down the page. Same sheet pattern as Compare. */
const IndicatorSheet: React.FC<{ isOpen: boolean; onClose: () => void; children: React.ReactNode }> = ({ isOpen, onClose, children }) => {
    const { t } = useI18n();
    const dialogRef = useDialog<HTMLDivElement>(isOpen, onClose);
    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 z-[100] flex items-end bg-black/40">
                    <motion.div
                        ref={dialogRef}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="indicator-sheet-title"
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 24 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        onClick={e => e.stopPropagation()}
                        className="max-h-[85vh] w-full overflow-y-auto rounded-t-[28px] bg-surface p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-pop"
                    >
                        <div className="mb-4 flex items-center justify-between gap-4">
                            <h2 id="indicator-sheet-title" className="text-lg font-bold text-ink">{t.advanced.indicatorsLabel}</h2>
                            <button type="button" onClick={onClose} aria-label={t.common.close} className="rounded-full p-2 text-ink-3 transition-colors hover:bg-surface-2 hover:text-ink">
                                <X size={20} aria-hidden="true" />
                            </button>
                        </div>
                        {children}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export const AdvancedTab: React.FC<AdvancedTabProps> = p => {
    const { t } = useI18n();
    const [sheetOpen, setSheetOpen] = useState(false);
    const onCount = indicatorGroups(t.advanced.chips).flatMap(g => g.items).filter(i => p.visibility[i.key]).length;
    const legend = <ChartLegend visibility={p.visibility} onToggle={p.onToggle} onReset={p.onResetChips} />;
    return (
        <div className="grid gap-4">
            <p className="max-w-3xl text-[15px] text-ink-2">{t.advanced.intro}</p>

            <div className="flex flex-wrap items-center gap-2">
                <RangePills rows={p.allRows} value={p.range} onChange={p.onRangeChange} />
                <ChartModeToggle mode={p.chartMode} onModeChange={p.onChartMode} />
                {/* The on/off switch sits with the count it governs; on a phone the count wraps under it rather than off the screen */}
                <div className="flex flex-wrap items-center gap-2">
                    <button
                        type="button"
                        onClick={() => p.onToggle('signals')}
                        aria-pressed={p.visibility.signals}
                        title={t.advanced.legend.signals}
                        className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-[13px] font-semibold transition-colors ${p.visibility.signals ? 'bg-ink-2 text-bg' :'bg-surface-2 text-ink-2 hover:text-ink'}`}
                    >
                        {/* On, the glyphs take the label's colour: green and red on the ink-2 fill fell to ~2:1 */}
                        <span aria-hidden="true" className={p.visibility.signals ? '' : 'text-up'}>▲</span><span aria-hidden="true" className={`-ml-1 ${p.visibility.signals ? '' : 'text-down'}`}>▼</span>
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
                {/* Left on phones, so the wrapped rows share one edge instead of ending ragged on the right */}
                <div className="flex items-center gap-2 sm:ml-auto">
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

            <div className="hidden sm:block">{legend}</div>
            <div className="sm:hidden">
                <button
                    type="button"
                    onClick={() => setSheetOpen(true)}
                    aria-haspopup="dialog"
                    className="inline-flex h-10 items-center gap-2 rounded-full bg-surface-2 px-4 text-sm font-semibold text-ink transition-colors hover:bg-line"
                >
                    <SlidersHorizontal size={16} aria-hidden="true" className="text-ink-2" />
                    {t.advanced.indicatorsButton(onCount)}
                </button>
            </div>
            <IndicatorSheet isOpen={sheetOpen} onClose={() => setSheetOpen(false)}>{legend}</IndicatorSheet>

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
