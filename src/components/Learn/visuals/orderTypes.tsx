import { useState } from 'react';
import { VISUAL_TEXT } from '../../../learn/visualText';
import { fillOrder, ORDER_DAYS, type OrderType } from '../../../learn/visualMath';
import { useI18n } from '../../../i18n';
import { Button, Buttons, Choice, Picture, Plot, Slider } from '../visualParts';
import { useEuro, usePlay, useSay } from '../visualHooks';

const T = VISUAL_TEXT.orderTypes;
const END = ORDER_DAYS.calm.length - 1;

export default function OrderTypes() {
    const { t } = useI18n();
    const say = useSay(), euro = useEuro();
    const [type, setType] = useState<OrderType>('market');
    const [day, setDay] = useState<keyof typeof ORDER_DAYS>('calm');
    const [level, setLevel] = useState(48.5);
    const { step, play, reset } = usePlay(END, 130);

    const prices = ORDER_DAYS[day];
    const fill = fillOrder(type, level, prices);
    const filled = step > 0 && fill !== null && fill.at <= step ? fill : null;
    const values = { level: euro(level, true), now: euro(prices[0], true), price: euro(fill?.price ?? 0, true), gap: euro(level - (fill?.price ?? 0), true) };
    const text = filled
        ? type === 'stop' && level - filled.price > 1 ? T.stopJumped : T[type]
        : step === END ? (type === 'limit' ? T.limitMissed : T.stopMissed) : T.waiting[type];
    // A new choice starts the day again
    const pick = <V,>(set: (v: V) => void) => (v: V) => { set(v); reset(); };

    return (
        <Picture
            result={say(text, values)}
            room="min-h-[125px] sm:min-h-[52px]"
            controls={
                <>
                    <div className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                        <Choice label={say(T.type)} value={type} onChange={pick(setType)} options={(['market', 'limit', 'stop'] as const).map(value => ({ value, text: say(T.types[value]) }))} />
                        <Choice label={say(T.day)} value={day} onChange={pick(setDay)} options={(['calm', 'jump'] as const).map(value => ({ value, text: say(T[value]) }))} />
                    </div>
                    <div className="min-h-[69px] sm:min-h-[61px]">
                        {type === 'market'
                            ? <p className="text-ink-3">{say(T.noLevel)}</p>
                            : <Slider label={say(type === 'limit' ? T.limitAt : T.stopAt)} value={level} min={44} max={49.5} step={0.5} onChange={pick(setLevel)} show={euro(level, true)} />}
                    </div>
                    <Buttons>
                        <Button main onClick={play}>{say(T.play)}</Button>
                        <Button off={step === 0} onClick={reset}>{t.learn.visual.startOver}</Button>
                    </Buttons>
                </>
            }
        >
            <Plot label={say(T.chart)} lo={43.5} hi={52.5} end={END} ticks={[44, 46, 48, 50, 52].map(at => ({ at, text: euro(at) }))}>
                {s => (
                    <>
                        {type !== 'market' && <line x1={0} x2={s.right} y1={s.y(level)} y2={s.y(level)} className="stroke-accent-ink" strokeWidth={2} strokeDasharray="6 4" />}
                        <path d={s.line(prices.slice(0, step + 1))} className="fill-none stroke-ink" strokeWidth={2.5} strokeLinejoin="round" />
                        <circle cx={s.x(step)} cy={s.y(prices[step])} r={5} className="fill-ink" />
                        {filled && <circle cx={s.x(filled.at)} cy={s.y(filled.price)} r={9} strokeWidth={3} className="fill-surface/60 stroke-flag" />}
                    </>
                )}
            </Plot>
        </Picture>
    );
}
