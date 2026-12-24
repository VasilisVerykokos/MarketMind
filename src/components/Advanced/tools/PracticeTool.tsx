import { useEffect, useRef, useState } from 'react';
import { ReferenceDot, ReferenceLine } from 'recharts';
import type { ToolProps } from './types';
import { useI18n } from '../../../i18n';
import {
    startPractice, practiceStep, practiceView, PRACTICE_CASH, PRACTICE_DAYS, PRACTICE_HISTORY,
    type PracticeAction, type PracticeGame, type PracticeView,
} from '../../../utils/tools/practice';
import { useThemeColors } from '../../../theme/useThemeColors';
import { useNarrow } from '../../../hooks/useNarrow';
import { Change } from '../../UI/Change';
import { RichText } from '../../UI/Term';
import { Facts, Head, Panel, Segmented } from './parts';
import { TimeChart, TipRow } from './TimeChart';
import { stockKey } from './shared';

// The game outlives the screen: looking a word up in a lesson and coming back doesn't throw it away
let kept: { key: string; game: PracticeGame } | null = null;

const SHARES = [0.25, 0.5, 1];

export default function PracticeTool(props: ToolProps) {
    const key = stockKey(props.prices);
    return <Practice key={key} gameKey={key} {...props} />;
}

const newGame = (prices: ToolProps['prices']) => {
    const start = startPractice(prices, Date.now());
    return start.ok ? start.game : null;
};

// Only practiceView() is read below: the game itself holds the days still to come
function Practice({ prices, currency, gameKey }: ToolProps & { gameKey: string }) {
    const { t, fmt } = useI18n();
    const s = t.tools.practice;
    const [game, setGame] = useState<PracticeGame | null>(() => (kept?.key === gameKey ? kept.game : newGame(prices)));
    useEffect(() => { if (game) kept = { key: gameKey, game }; }, [game, gameKey]);

    const head = <Head name={t.tools.names.practice} intro={t.tools.intro.practice} />;
    if (!game) {
        return (
            <div className="grid gap-4">
                {head}
                <Panel title={s.notEnoughTitle}>
                    <p className="max-w-[65ch] text-ink">{s.notEnough(prices.length)}</p>
                </Panel>
            </div>
        );
    }

    const act = (...actions: PracticeAction[]) => setGame(actions.reduce(practiceStep, game));
    const view = practiceView(game);
    const money = (value: number) => fmt.price(value, currency);

    return (
        <div className="grid gap-4">
            {head}
            {view.summary
                ? <Result view={view} money={money} onAgain={() => setGame(newGame(prices))} />
                : <p className="max-w-[70ch] text-ink-2"><RichText text={s.rules(money(PRACTICE_CASH))} /></p>}

            <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
                <Chart view={view} money={money} />
                {!view.done && <Controls view={view} money={money} act={act} />}
            </div>
        </div>
    );
}

type Money = (value: number) => string;

function Chart({ view, money }: { view: PracticeView; money: Money }) {
    const { t, fmt } = useI18n();
    const s = t.tools.practice;
    const c = useThemeColors();
    const narrow = useNarrow();
    const closes = view.rows.map(r => r.price);
    const low = Math.min(...closes), high = Math.max(...closes);
    const fills = view.fills.map(f => s.filled(f.side, f.day, fmt.number(f.shares), money(f.price)));

    return (
        <Panel title={s.day(view.day, view.daysTotal)} className={view.done ? 'lg:col-span-2' : ''}>
            <TimeChart
                data={view.rows}
                xKey="day"
                // The room to the right is the days still to play: the same width in every game
                xDomain={[1 - PRACTICE_HISTORY, PRACTICE_DAYS]}
                xTicks={narrow ? [-40, 0, 30, 60] : [-40, -20, 0, 20, 40, 60]}
                xLabel={(day: number) => (day === 0 ? s.startTick : fmt.number(day, 0))}
                series={[{ key: 'price', name: s.close, color: 'ink' }]}
                yRange={[low, high]}
                yLabel={(v, digits) => fmt.number(v, digits)}
                label={s.chartLabel}
                summary={[s.chartSummary(view.day, money(closes[closes.length - 1]), money(low), money(high)), ...fills].join(' ')}
                tooltip={row => (
                    <>
                        <div className="text-xs font-semibold text-ink-3">{row.day > 0 ? s.playDay(row.day) : s.beforeStart}</div>
                        <TipRow name={s.open} value={money(row.open)} />
                        <TipRow name={s.close} value={money(row.price)} />
                    </>
                )}
            >
                <ReferenceLine x={0} stroke={c('ink-3')} strokeDasharray="4 4" />
                {view.fills.map(f => (
                    // ▲ under the price for a buy, ▼ over it for a sale: the shape says it without the colour
                    <ReferenceDot
                        key={f.day}
                        x={f.day}
                        y={f.price}
                        ifOverflow="extendDomain"
                        shape={({ cx, cy }: { cx?: number; cy?: number }) => (
                            <path
                                d={f.side === 'buy' ? `M${cx} ${cy! + 2}l6 11h-12Z` : `M${cx} ${cy! - 2}l6 -11h-12Z`}
                                fill={c(f.side === 'buy' ? 'up' : 'down')}
                                stroke={c('surface')}
                                strokeWidth={1.5}
                            />
                        )}
                    />
                ))}
            </TimeChart>
            {view.fills.length > 0 && <p className="mt-2 text-sm text-ink-3">{s.marksKey}</p>}
        </Panel>
    );
}

function Controls({ view, money, act }: { view: PracticeView; money: Money; act: (...actions: PracticeAction[]) => void }) {
    const { t, fmt } = useI18n();
    const s = t.tools.practice;
    const [share, setShare] = useState(SHARES[0]);
    const close = view.rows[view.rows.length - 1].price;
    const lastFill = view.fills[view.fills.length - 1];
    const next: PracticeAction = { type: 'next' };
    const trade = 'h-12 rounded-lg bg-surface-2 font-bold text-ink hover:bg-line disabled:cursor-not-allowed disabled:opacity-50';

    return (
        <div className="grid gap-4">
            <Panel>
                <Segmented label={s.howMuch} value={share} onChange={setShare} options={SHARES.map(value => ({ value, label: fmt.share(value) }))} />
                <div className="mt-3 grid grid-cols-2 gap-2">
                    <button type="button" className={trade} disabled={view.cash <= 0} onClick={() => act({ type: 'buy', share })}>{s.buy}</button>
                    <button type="button" className={trade} disabled={view.shares <= 0} onClick={() => act({ type: 'sell', share })}>{s.sell}</button>
                </div>
                <div role="status" className="mt-3">
                    {view.order ? (
                        <div className="rounded-lg border-2 border-accent-ink p-3">
                            <p className="font-semibold text-ink">{s.waiting(view.order.side, fmt.share(view.order.share))}</p>
                            <button type="button" onClick={() => act({ type: 'cancel' })} className="mt-1 min-h-9 text-sm font-semibold text-accent-ink hover:underline">{s.cancel}</button>
                        </div>
                    ) : <p className="text-sm text-ink-3">{s.noOrder}</p>}
                </div>
                <div className="mt-3 grid grid-cols-[2fr_1fr] gap-2">
                    <button type="button" className="h-12 rounded-lg bg-accent font-bold text-on-accent hover:opacity-90" onClick={() => act(next)}>{s.next}</button>
                    <button type="button" className={trade} onClick={() => act(next, next, next, next, next)}>{s.five}</button>
                </div>
                <p role="status" className="mt-2 text-sm text-ink-2">
                    {view.day > 0 && s.now(view.day, money(close))}
                    {lastFill && lastFill.day > view.day - 5 && ` ${s.filled(lastFill.side, lastFill.day, fmt.number(lastFill.shares), money(lastFill.price))}`}
                </p>
            </Panel>

            <Panel title={s.yourMoney}>
                <dl className="grid gap-1.5">
                    {[
                        [s.cash, money(view.cash)],
                        [s.holding, s.shares(fmt.number(view.shares), money(view.shares * close))],
                        [s.total, money(view.value)],
                        [s.feesPaid, money(view.feesPaid)],
                    ].map(([label, value]) => (
                        <div key={label} className="flex flex-wrap justify-between gap-x-4">
                            <dt className="text-ink-2">{label}</dt>
                            <dd className="font-bold text-ink">{value}</dd>
                        </div>
                    ))}
                </dl>
            </Panel>
        </div>
    );
}

function Result({ view, money, onAgain }: { view: PracticeView; money: Money; onAgain: () => void }) {
    const { t, fmt } = useI18n();
    const s = t.tools.practice;
    const summary = view.summary!;
    const heading = useRef<HTMLHeadingElement>(null);
    // The buttons just pressed are gone: put keyboard and screen-reader users on the result
    useEffect(() => heading.current?.focus(), []);

    return (
        <Panel>
            <h3 ref={heading} tabIndex={-1} className="max-w-[50ch] text-2xl font-bold text-ink focus:outline-none">{s.ended(money(summary.finalValue))}</h3>
            <p className="mt-1 max-w-[60ch] text-lg text-ink-2">{s.holdingEnded(money(summary.holdingFinalValue))}</p>
            <p className="mt-2 max-w-[65ch] text-ink">{s.dates(fmt.date(summary.startDate), fmt.date(summary.endDate))}</p>
            <p className="mt-1 max-w-[65ch] text-ink-2">{s.neutral}</p>
            <div className="mt-4">
                <Facts
                    items={[
                        { label: s.yourResult, value: <Change value={summary.returnPct} /> },
                        { label: s.holdingResult, value: <Change value={summary.holdingReturnPct} /> },
                        { label: s.orders, value: fmt.number(summary.tradeCount, 0) },
                        { label: s.feesPaid, value: money(summary.feesPaid) },
                        { label: s.holdingFees, value: money(summary.holdingFeesPaid) },
                    ]}
                />
            </div>
            <button type="button" onClick={onAgain} className="mt-4 h-11 rounded-lg bg-surface-2 px-4 font-semibold text-ink hover:bg-line">{s.again}</button>
        </Panel>
    );
}
