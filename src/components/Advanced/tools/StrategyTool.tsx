import { useId, useMemo, useState } from 'react';
import type { ToolProps } from './types';
import type { SignalEvent } from '../../../types';
import { useI18n } from '../../../i18n';
import { runStrategy, isPrice, DEFAULT_FEE_PCT, type StrategyResult, type Trade } from '../../../utils/tools/strategy';
import { parseNumber } from '../../../utils/tools/parseNumber';
import { monthTicks, spansYears } from '../../../utils/chartScale';
import { useNarrow } from '../../../hooks/useNarrow';
import { indicatorGroups } from '../../UI/indicatorGroups';
import { Change } from '../../UI/Change';
import { RichText } from '../../UI/Term';
import { Head, NumberField, Panel } from './parts';
import { TimeChart, TipRow, type Series } from './TimeChart';
import { stockKey } from './shared';

type Ran = Extract<StrategyResult, { ok: true }>;
/** Trades listed before "show all". */
const SHOWN = 8;

export default function StrategyTool(props: ToolProps) {
    return <Tester key={stockKey(props.prices)} {...props} />;
}

function Tester({ prices, signals, currency }: ToolProps) {
    const { t, lang } = useI18n();
    const s = t.tools.strategy;
    const selectId = useId();
    const [indicator, setIndicator] = useState<SignalEvent['indicator']>('sma');
    const [feeTyped, setFee] = useState<string | null>(null);
    const fee = feeTyped ?? (lang === 'el' ? String(DEFAULT_FEE_PCT).replace('.', ',') : String(DEFAULT_FEE_PCT));
    const [amount, setAmount] = useState('10000');

    const feePct = parseNumber(fee, lang);
    const startAmount = parseNumber(amount, lang);
    const result = useMemo(() => runStrategy(prices, signals, { indicator, feePct, startAmount }), [prices, signals, indicator, feePct, startAmount]);

    const groups = indicatorGroups(t.advanced.chips);
    const name = groups.flatMap(g => g.items).find(i => i.key === indicator)!.label;
    const amountError = !result.ok && result.error === 'badAmount' ? (Number.isNaN(startAmount) ? t.tools.common.notNumber : t.tools.common.notPositive) : null;
    const feeError = !result.ok && result.error === 'badFee'
        ? (Number.isNaN(feePct) ? t.tools.common.notNumber : feePct < 0 ? t.tools.common.feeNegative : t.tools.common.feeTooHigh)
        : null;

    return (
        <div className="grid gap-4">
            <Head name={t.tools.names.strategy} intro={t.tools.intro.strategy} />

            <Panel>
                <div className="grid gap-4 sm:grid-cols-3">
                    <div className="min-w-0">
                        <label htmlFor={selectId} className="block text-sm font-semibold text-ink-2">{s.indicator}</label>
                        <select id={selectId} value={indicator} onChange={e => setIndicator(e.target.value as SignalEvent['indicator'])} className="mt-1 h-11 w-full rounded-lg border border-field bg-surface px-3 font-semibold text-ink">
                            {groups.map(g => (
                                <optgroup key={g.group} label={t.advanced.groups[g.group]}>
                                    {g.items.map(i => <option key={i.key} value={i.key}>{i.label}</option>)}
                                </optgroup>
                            ))}
                        </select>
                    </div>
                    <NumberField label={s.amount} value={amount} onChange={setAmount} suffix={currency ?? undefined} error={amountError} />
                    <NumberField label={t.tools.common.fee} value={fee} onChange={setFee} suffix="%" error={feeError} hint={t.tools.common.feeHint} />
                </div>
                <p className="mt-3 max-w-[70ch] text-sm text-ink-2"><RichText text={s.rules} /></p>
            </Panel>

            {/* Stays on screen with or without a result */}
            <p className="max-w-[70ch] font-semibold text-ink"><RichText text={s.past} /></p>

            {result.ok
                // Holding buys at the first usable open, so that is how long it has shares
                ? <Outcome result={result} name={name} start={startAmount} currency={currency} holdingShare={1 - prices.findIndex(r => isPrice(r.open)) / prices.length} />
                : (result.error === 'noOpenPrices' || result.error === 'noData') && <Panel><p className="text-ink">{s.noOpens}</p></Panel>}
        </div>
    );
}

function Outcome({ result, name, start, currency, holdingShare }: { result: Ran; name: string; start: number; currency: string | null; holdingShare: number }) {
    const { t, fmt } = useI18n();
    const s = t.tools.strategy;
    const narrow = useNarrow();
    const money = (value: number) => fmt.price(value, currency);
    const { days, strategy, holding, trades } = result;
    const completed = trades.filter(trade => !trade.open).length;

    const series: Series[] = [
        { key: 'strategy', name: s.following(name), color: 'accent-ink' },
        { key: 'holding', name: s.holding, color: 'ink-3', dashed: true },
    ];
    const values = days.flatMap(d => [d.strategy, d.holding]);
    const long = spansYears(days);
    const ticks = long ? monthTicks(days, narrow ? 4 : 6) : days.filter((_, i) => i % Math.max(1, Math.ceil(days.length / (narrow ? 4 : 6))) === 0).map(d => d.date);
    const first = days[0], last = days[days.length - 1];

    const rows: [string, React.ReactNode, React.ReactNode][] = [
        [s.endedWith, money(strategy.finalValue), money(holding.finalValue)],
        [s.result, <Change value={strategy.returnPct} />, <Change value={holding.returnPct} />],
        [s.worstFall, `${fmt.number(strategy.worstFallPct)}%`, `${fmt.number(holding.worstFallPct)}%`],
        [s.timeIn, fmt.share(result.investedShare), fmt.share(holdingShare)],
        [s.trades, fmt.number(result.tradeCount, 0), fmt.number(1, 0)],
        [s.fees, money(strategy.feesPaid), money(holding.feesPaid)],
    ];

    return (
        <>
            <Panel>
                <div role="status">
                    <p className="max-w-[50ch] text-2xl font-bold text-ink">
                        {result.tradeCount === 0 ? s.noTrades(name) : s.answer(name, money(start), money(strategy.finalValue))}
                    </p>
                    <p className="mt-1 text-lg text-ink-2">{s.beside(money(holding.finalValue))}</p>
                    {result.tooFew && result.tradeCount > 0 && <p className="mt-2 font-semibold text-ink">{s.tooFew(completed)}</p>}
                </div>
                <p className="mt-2 text-sm text-ink-3">{s.span(fmt.date(first.date), fmt.date(last.date))}</p>
            </Panel>

            <Panel title={s.chartTitle}>
                <TimeChart
                    data={days}
                    xKey="date"
                    xTicks={ticks}
                    xLabel={(date: string) => fmt.axisDate(date, long)}
                    series={series}
                    yRange={[Math.min(...values), Math.max(...values)]}
                    yLabel={v => fmt.number(v, 0)}
                    label={s.chartTitle}
                    summary={s.chartSummary(name, fmt.date(first.date), fmt.date(last.date), money(start), money(strategy.finalValue), money(holding.finalValue))}
                    tooltip={day => (
                        <>
                            <div className="text-xs font-semibold text-ink-3">{fmt.date(day.date)}</div>
                            <TipRow name={s.following(name)} value={money(day.strategy)} />
                            <TipRow name={s.holding} value={money(day.holding)} />
                            <div className="mt-1 text-ink-2">{day.invested ? s.inShares : s.inCash}</div>
                        </>
                    )}
                />
            </Panel>

            <Panel title={s.compareTitle}>
                <table className="w-full table-fixed border-collapse text-left">
                    <thead>
                        <tr className="border-b border-line text-sm text-ink-3">
                            <td className="w-[36%]" />
                            <th scope="col" className="py-2 pr-2 text-right font-semibold">{s.following(name)}</th>
                            <th scope="col" className="py-2 text-right font-semibold">{s.holding}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map(([label, a, b]) => (
                            <tr key={label} className="border-b border-line last:border-0">
                                <th scope="row" className="py-2 pr-2 text-sm font-semibold text-ink-2">{label}</th>
                                <td className="break-words py-2 pr-2 text-right font-bold text-ink">{a}</td>
                                <td className="break-words py-2 text-right font-bold text-ink">{b}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </Panel>

            <Trades trades={trades} money={money} />
        </>
    );
}

function Trades({ trades, money }: { trades: Trade[]; money: (v: number) => string }) {
    const { t, fmt } = useI18n();
    const s = t.tools.strategy;
    const [all, setAll] = useState(false);
    if (trades.length === 0) return null;
    const newest = [...trades].reverse();
    const cell = (date: string, price: number) => (
        <>
            <div className="font-semibold text-ink">{money(price)}</div>
            <div className="text-sm text-ink-3">{fmt.date(date)}</div>
        </>
    );
    return (
        <Panel title={s.tradesTitle}>
            <table className="w-full table-fixed border-collapse text-left">
                <thead>
                    <tr className="border-b border-line text-sm text-ink-3">
                        <th scope="col" className="py-2 pr-2 font-semibold">{s.bought}</th>
                        <th scope="col" className="py-2 pr-2 font-semibold">{s.sold}</th>
                        <th scope="col" className="py-2 text-right font-semibold">{s.result}</th>
                    </tr>
                </thead>
                <tbody>
                    {(all ? newest : newest.slice(0, SHOWN)).map(trade => (
                        <tr key={trade.entryIndex} className="border-b border-line align-top last:border-0">
                            <td className="py-2 pr-2">{cell(trade.entryDate, trade.entryPrice)}</td>
                            <td className="py-2 pr-2">
                                {trade.open
                                    ? <><div className="font-semibold text-ink">{s.stillHeld}</div><div className="text-sm text-ink-3">{s.valuedAt(money(trade.exitPrice))}</div></>
                                    : cell(trade.exitDate!, trade.exitPrice)}
                            </td>
                            <td className="py-2 text-right"><Change value={trade.resultPct} /></td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {newest.length > SHOWN && (
                <button type="button" aria-expanded={all} onClick={() => setAll(v => !v)} className="mt-3 h-11 rounded-lg bg-surface-2 px-4 text-sm font-semibold text-ink hover:bg-line">
                    {all ? s.showFewer : s.showAll(newest.length)}
                </button>
            )}
        </Panel>
    );
}
