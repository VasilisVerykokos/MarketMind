import { useMemo } from 'react';
import { GitCompare } from 'lucide-react';
import type { ToolProps } from './types';
import { useI18n } from '../../../i18n';
import { riskReport, type Fall, type MonthResult } from '../../../utils/tools/riskReport';
import { monthTicks, spansYears } from '../../../utils/chartScale';
import { useNarrow } from '../../../hooks/useNarrow';
import { Change } from '../../UI/Change';
import { RichText } from '../../UI/Term';
import { Facts, Head, Panel } from './parts';
import { TimeChart, TipRow } from './TimeChart';

export default function RiskReportTool({ prices, stockName, comparison, onCompare }: ToolProps) {
    const { t, fmt } = useI18n();
    const s = t.tools.report;
    const narrow = useNarrow();
    const report = useMemo(() => riskReport(prices, comparison?.prices), [prices, comparison]);
    // Drawn below zero, so a deeper fall goes further down
    const falls = useMemo(() => report?.fallFromPeak.map(d => ({ date: d.date, fall: -d.fallPct })) ?? [], [report]);
    const pct = (value: number) => `${fmt.number(value, 1)}%`;

    if (!report) {
        return (
            <div className="grid gap-4">
                <Head name={t.tools.names.report} intro={t.tools.intro.report} />
                <Panel><p className="text-ink">{s.noPrices}</p></Panel>
            </div>
        );
    }

    const { bestMonth, worstMonth, volatilityPct, correlation } = report;
    // A dip that would print as 0.0% is not a fall worth listing
    const worstFalls = report.worstFalls.filter(fall => fall.fallPct >= 0.05);
    const worst = worstFalls[0];
    const now = report.fallFromPeak[report.fallFromPeak.length - 1].fallPct;
    const long = spansYears(falls);
    const ticks = long ? monthTicks(falls, narrow ? 4 : 6) : falls.filter((_, i) => i % Math.max(1, Math.ceil(falls.length / (narrow ? 4 : 6))) === 0).map(d => d.date);
    const monthName = (m: MonthResult) => fmt.date(`${m.month}-15T12:00:00`, { month: 'long', year: 'numeric' });

    const recovery = (fall: Fall) => fall.recoveryIndex === null
        ? s.notBack(prices.length - 1 - fall.bottomIndex)
        : s.back(fmt.date(fall.recoveryDate!), fall.recoveryIndex - fall.bottomIndex);

    return (
        <div className="grid gap-4">
            <Head name={t.tools.names.report} intro={t.tools.intro.report} />

            <Panel>
                <p className="max-w-[50ch] text-2xl font-bold text-ink">{worst ? s.answer(pct(worst.fallPct)) : s.neverFell}</p>
                <p className="mt-1 text-ink-2">{now > 0 ? s.nowBelow(pct(now)) : s.nowAtHigh}</p>
                <p className="mt-2 text-sm text-ink-3">{s.span(fmt.date(falls[0].date), fmt.date(falls[falls.length - 1].date))}</p>
            </Panel>

            <Panel title={s.chartTitle}>
                <p className="mb-2 max-w-[65ch] text-sm text-ink-2"><RichText text={s.chartHelp} /></p>
                <TimeChart
                    data={falls}
                    xKey="date"
                    xTicks={ticks}
                    xLabel={(date: string) => fmt.axisDate(date, long)}
                    series={[{ key: 'fall', name: s.chartTitle, color: 'accent-ink', filled: true }]}
                    yRange={[Math.min(-1, ...falls.map(d => d.fall)), 0]}
                    yLabel={v => `${fmt.number(v, 0)}%`}
                    label={s.chartTitle}
                    summary={s.chartSummary(fmt.date(falls[0].date), fmt.date(falls[falls.length - 1].date), pct(worst?.fallPct ?? 0), pct(now))}
                    tooltip={day => (
                        <>
                            <div className="text-xs font-semibold text-ink-3">{fmt.date(day.date)}</div>
                            <TipRow name={s.belowHigh} value={pct(-day.fall)} />
                        </>
                    )}
                />
            </Panel>

            {worstFalls.length > 0 && (
                <Panel title={s.fallsTitle(worstFalls.length)}>
                    <table className="hidden w-full border-collapse text-left sm:table">
                        <thead>
                            <tr className="border-b border-line text-sm text-ink-3">
                                <th scope="col" className="py-2 pr-4 font-semibold">{s.columns.fall}</th>
                                <th scope="col" className="py-2 pr-4 font-semibold">{s.columns.high}</th>
                                <th scope="col" className="py-2 pr-4 font-semibold">{s.columns.low}</th>
                                <th scope="col" className="py-2 pr-4 text-right font-semibold">{s.columns.days}</th>
                                <th scope="col" className="py-2 pl-4 font-semibold">{s.columns.back}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {worstFalls.map(fall => (
                                <tr key={fall.startIndex} className="border-b border-line align-top last:border-0">
                                    <th scope="row" className="py-2 pr-4 font-bold text-ink">▼ {pct(fall.fallPct)}</th>
                                    <td className="py-2 pr-4 text-ink-2">{fmt.date(fall.startDate)}</td>
                                    <td className="py-2 pr-4 text-ink-2">{fmt.date(fall.bottomDate)}</td>
                                    <td className="py-2 pr-4 text-right font-bold text-ink">{fall.bottomIndex - fall.startIndex}</td>
                                    <td className="py-2 pl-4 text-ink-2">{fall.recoveryDate ? fmt.date(fall.recoveryDate) : s.notYet}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <ol className="grid gap-3 sm:hidden">
                        {worstFalls.map(fall => (
                            <li key={fall.startIndex} className="border-t border-line pt-3 first:border-0 first:pt-0">
                                <p className="text-lg font-bold text-ink">▼ {pct(fall.fallPct)}</p>
                                <p className="max-w-[65ch] text-ink-2">{s.fall(fmt.date(fall.startDate), fmt.date(fall.bottomDate), fall.bottomIndex - fall.startIndex)}</p>
                                <p className="max-w-[65ch] text-ink-2">{recovery(fall)}</p>
                            </li>
                        ))}
                    </ol>
                </Panel>
            )}

            <Panel title={s.swingsTitle}>
                <Facts
                    items={[
                        { label: s.volatility, value: volatilityPct === null ? '—' : pct(volatilityPct), sub: s.volatilitySub },
                        ...(bestMonth && worstMonth ? [
                            { label: s.bestMonth, value: <Change value={bestMonth.returnPct} />, sub: monthName(bestMonth) },
                            { label: s.worstMonth, value: <Change value={worstMonth.returnPct} />, sub: monthName(worstMonth) },
                        ] : []),
                    ]}
                />
                {!bestMonth && <p className="mt-3 text-sm text-ink-3">{s.noMonth}</p>}
                <p className="mt-4 max-w-[65ch] text-sm text-ink-2"><RichText text={s.volatilityHelp} /></p>
            </Panel>

            <Panel title={s.togetherTitle}>
                {comparison && correlation !== null && (
                    <>
                        <p className="max-w-[55ch] text-xl font-bold text-ink">{s.together(stockName, comparison.symbol, correlation)}</p>
                        <p className="mt-1 max-w-[65ch] text-ink-2"><RichText text={s.correlation(fmt.number(correlation))} /></p>
                    </>
                )}
                {comparison && correlation === null && <p className="max-w-[65ch] text-ink">{s.fewShared(comparison.symbol)}</p>}
                {!comparison && <p className="max-w-[65ch] text-ink-2">{s.noComparison}</p>}
                <button type="button" onClick={onCompare} className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent px-4 py-2 text-left font-semibold text-on-accent hover:opacity-90">
                    <GitCompare size={17} aria-hidden="true" className="shrink-0" />
                    {comparison ? s.compareOther : s.compare}
                </button>
            </Panel>
        </div>
    );
}
