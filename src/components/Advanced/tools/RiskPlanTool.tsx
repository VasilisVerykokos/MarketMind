import { useMemo, useState } from 'react';
import type { ToolProps } from './types';
import { useI18n } from '../../../i18n';
import { planRisk, averageTrueRange, type RiskError, type RiskInput } from '../../../utils/tools/riskPlan';
import { parseNumber } from '../../../utils/tools/parseNumber';
import { isPrice, DEFAULT_FEE_PCT } from '../../../utils/tools/strategy';
import { RichText } from '../../UI/Term';
import { Facts, Head, NumberField, Panel, Segmented } from './parts';
import { stockKey } from './shared';

export default function RiskPlanTool(props: ToolProps) {
    return <Planner key={stockKey(props.prices)} {...props} />;
}

function Planner({ prices, currency }: ToolProps) {
    const { t, fmt, lang } = useI18n();
    const s = t.tools.plan;
    const money = (value: number) => fmt.price(value, currency);
    // Defaults are written the way the language writes decimals, so they read back the same
    const written = (value: number) => (lang === 'el' ? String(value).replace('.', ',') : String(value));

    const last = useMemo(() => [...prices].reverse().find(r => isPrice(r.price))?.price, [prices]);
    const atr = useMemo(() => averageTrueRange(prices), [prices]);

    const [account, setAccount] = useState('10000');
    const [riskPct, setRiskPct] = useState('1');
    // Null until typed in, so the starting values follow the language's decimal mark
    const [entryTyped, setEntry] = useState<string | null>(null);
    const entry = entryTyped ?? (last === undefined ? '' : written(Number(last.toFixed(2))));
    const [stopMode, setStopMode] = useState<'atr' | 'price'>(atr === null ? 'price' : 'atr');
    const [stopTyped, setStopTyped] = useState('');
    const [multiple, setMultiple] = useState('2');
    const [target, setTarget] = useState('');
    const [feeTyped, setFee] = useState<string | null>(null);
    const fee = feeTyped ?? written(DEFAULT_FEE_PCT);

    const read = (text: string) => parseNumber(text, lang);
    const entryValue = read(entry);
    const times = read(multiple);
    // In cents (more places under 1), so the stop shown is exactly the stop used
    const atrStop = atr === null ? NaN : Number((entryValue - times * atr).toFixed(entryValue < 1 ? 4 : 2));
    const stopValue = stopMode === 'price' ? read(stopTyped) : times > 0 ? atrStop : NaN;

    const input: RiskInput = {
        account: read(account),
        riskPct: read(riskPct),
        entry: entryValue,
        stop: stopValue,
        target: target.trim() === '' ? null : read(target),
        feePct: read(fee),
    };
    const plan = planRisk(input);
    const errors: RiskError[] = plan.ok ? [] : plan.errors;
    const code = (field: RiskError['field']) => errors.find(e => e.field === field)?.code;
    // Nothing typed as a stop yet is a step still to do, not a mistake
    const needsStop = stopMode === 'price' && stopTyped.trim() === '';
    const message = (field: RiskError['field']): string | null => {
        const c = code(field);
        if (c === undefined || c === 'lessThanOneShare' || (field === 'stop' && needsStop)) return null;
        if (c === 'tooHigh') return field === 'feePct' ? t.tools.common.feeTooHigh : s.riskTooHigh;
        if (c === 'negative') return t.tools.common.feeNegative;
        return c === 'notANumber' ? t.tools.common.notNumber
            : c === 'notPositive' ? t.tools.common.notPositive
                : c === 'stopNotBelowEntry' ? s.stopNotBelow
                    : s.targetNotAbove;
    };
    // In range mode the stop's problems belong to the multiple; with no usable buy price they are not its own
    const multipleError = !(entryValue > 0) && times > 0 ? null
        : Number.isNaN(times) ? t.tools.common.notNumber
            : !(times > 0) ? t.tools.common.notPositive
                : !(atrStop > 0) ? s.tooWide
                    : null;

    const short = errors.find(e => e.code === 'lessThanOneShare');
    const switchStop = (mode: 'atr' | 'price') => {
        // Start the typed stop from the one on screen rather than an empty box
        if (mode === 'price' && stopTyped === '' && atrStop > 0) setStopTyped(written(atrStop));
        setStopMode(mode);
    };

    return (
        <div className="grid gap-4">
            <Head name={t.tools.names.plan} intro={t.tools.intro.plan} />

            {/* Phones: answer, numbers, picture. Wide screens: numbers on the left, the answer and picture beside them */}
            <div className="grid items-start gap-4 lg:grid-cols-[340px_minmax(0,1fr)] lg:grid-rows-[auto_1fr]">
            <Panel className="lg:col-start-2">
                <div role="status">
                    {plan.ok ? (
                        <>
                            <p className="max-w-[45ch] text-2xl font-bold text-ink">
                                {s.answer(plan.shares, fmt.number(plan.shares, 0), money(input.stop), money(plan.moneyAtRisk))}
                            </p>
                            <p className="mt-1 text-ink-2">{s.answerShare(`${fmt.number((plan.moneyAtRisk / input.account) * 100)}%`, money(input.account))}</p>
                        </>
                    ) : (
                        <p className="max-w-[55ch] text-xl font-bold text-ink">
                            {short ? (short.field === 'account' ? s.tooSmallAccount : s.tooSmallRisk) : needsStop && errors.length === 1 ? s.needStop : s.waiting}
                        </p>
                    )}
                </div>
                {plan.ok && <p className="mt-2 max-w-[65ch] text-sm text-ink-2"><RichText text={s.worse} /></p>}
            </Panel>

                <Panel title={s.inputs} className="lg:col-start-1 lg:row-span-2 lg:row-start-1">
                    <div className="grid gap-4">
                        <p className="text-sm text-ink-3">{s.examples}</p>
                        <NumberField label={s.account} value={account} onChange={setAccount} suffix={currency ?? undefined} error={message('account')} />
                        <NumberField label={s.riskPct} value={riskPct} onChange={setRiskPct} suffix="%" error={message('riskPct')} />
                        <NumberField label={s.entry} value={entry} onChange={setEntry} error={message('entry')} hint={last === undefined ? undefined : s.entryHint(money(last))} />
                        {atr !== null && (
                            <Segmented label={s.stopMode} value={stopMode} onChange={switchStop} options={[{ value: 'atr', label: s.byRange }, { value: 'price', label: s.byPrice }]} />
                        )}
                        {stopMode === 'price' ? (
                            <NumberField label={s.stop} value={stopTyped} onChange={setStopTyped} error={message('stop')} hint={atr === null ? s.noRange : s.stopHint} />
                        ) : (
                            <NumberField label={s.multiple} value={multiple} onChange={setMultiple} error={multipleError} hint={s.rangeHint(money(atr!), atrStop > 0 ? money(atrStop) : '—')} />
                        )}
                        <NumberField label={s.target} value={target} onChange={setTarget} error={message('target')} hint={s.targetHint} />
                        <NumberField label={t.tools.common.fee} value={fee} onChange={setFee} suffix="%" error={message('feePct')} hint={t.tools.common.feeHint} />
                    </div>
                </Panel>

                {plan.ok && (
                    <div className="grid gap-4 lg:col-start-2">
                        <Panel title={s.picture}>
                            <Levels stop={input.stop} entry={input.entry} target={input.target ?? null} money={money} />
                        </Panel>
                        <Panel title={s.details}>
                            <Facts
                                items={[
                                    { label: s.shares, value: fmt.number(plan.shares, 0) },
                                    { label: s.position, value: money(plan.positionValue), sub: s.positionShare(`${fmt.number(plan.positionPct)}%`) },
                                    { label: s.lossAtStop, value: money(plan.moneyAtRisk), sub: s.lossSub },
                                    { label: s.fees, value: money(plan.fees), sub: s.feesSub },
                                    ...(plan.potentialGain === null ? [] : [
                                        { label: s.gain, value: money(plan.potentialGain), sub: s.gainSub },
                                        { label: s.ratio, value: fmt.number(Math.max(0, plan.gainToLoss!)), sub: s.ratioSub },
                                    ]),
                                ]}
                            />
                            {plan.gainToLoss !== null && plan.gainToLoss <= 0 && <p className="mt-4 font-semibold text-ink">{s.feesEatGain}</p>}
                            {plan.limitedBy === 'account' && <p className="mt-4 max-w-[65ch] text-ink-2"><RichText text={s.limitedByAccount} /></p>}
                        </Panel>
                    </div>
                )}
            </div>
        </div>
    );
}

/** Stop, buy price and target on one scale: the loss part and the gain part, sized by the price distance. */
function Levels({ stop, entry, target, money }: { stop: number; entry: number; target: number | null; money: (v: number) => string }) {
    const { t, fmt } = useI18n();
    const s = t.tools.plan;
    // An empty stretch as long as the loss stands in for a missing target
    const gain = target === null ? entry - stop : target - entry;
    // The buy price is written under the line between the two parts, held back from the edges so the three figures never meet
    const buyAt = Math.min(0.6, Math.max(0.25, (entry - stop) / (entry - stop + gain)));
    const away = (price: number) => `${fmt.number(Math.abs(price / entry - 1) * 100)}%`;
    return (
        <div role="img" aria-label={s.pictureLabel(money(stop), money(entry), target === null ? null : money(target))}>
            <div className="flex h-9 gap-0.5 overflow-hidden rounded-lg">
                <div className="min-w-[8%] bg-down/25" style={{ flex: `${entry - stop} 1 0%` }} />
                <div className={`min-w-[8%] ${target === null ? 'bg-surface-2' : 'bg-up/25'}`} style={{ flex: `${gain} 1 0%` }} />
            </div>
            <div className="mt-2 grid text-sm" style={{ gridTemplateColumns: `${buyAt * 100}% minmax(0,1fr) auto` }}>
                <div>
                    <div className="font-semibold text-ink-3">{s.stopName}</div>
                    <div className="text-base font-bold text-ink">{money(stop)}</div>
                    <div className="font-semibold text-down">▼ {away(stop)}</div>
                </div>
                <div>
                    <div className="font-semibold text-ink-3">{s.entryName}</div>
                    <div className="text-base font-bold text-ink">{money(entry)}</div>
                </div>
                <div className="text-right">
                    <div className="font-semibold text-ink-3">{s.targetName}</div>
                    {target === null ? <div className="text-base text-ink-3">{s.noTarget}</div> : (
                        <>
                            <div className="text-base font-bold text-ink">{money(target)}</div>
                            <div className="font-semibold text-up">▲ {away(target)}</div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
