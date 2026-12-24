import { useState } from 'react';
import { User } from 'lucide-react';
import { VISUAL_TEXT } from '../../../learn/visualText';
import { nextPrice } from '../../../learn/visualMath';
import { useI18n } from '../../../i18n';
import { Button, Buttons, Picture, Plot } from '../visualParts';
import { useEuro, useSay } from '../visualHooks';

const T = VISUAL_TEXT.orderBalance;
const MOST = 12, START = { buyers: 5, sellers: 5, prices: [20] };

export default function OrderBalance() {
    const { t } = useI18n();
    const say = useSay(), euro = useEuro();
    const [{ buyers, sellers, prices }, set] = useState(START);
    const add = (b: number, s: number) => set(now => ({
        buyers: now.buyers + b,
        sellers: now.sellers + s,
        prices: [...now.prices, nextPrice(now.prices[now.prices.length - 1], now.buyers + b, now.sellers + s)],
    }));
    const to = prices[prices.length - 1], from = prices[prices.length - 2] ?? to;
    const people = (count: number, name: string, tone: string) => (
        <div className="min-w-0">
            <p className="font-semibold text-ink">{name}: {count}</p>
            <div aria-hidden="true" className={`mt-1 grid grid-cols-6 content-start gap-0.5 ${tone}`} style={{ maxWidth: 190 }}>
                {Array.from({ length: MOST }, (_, i) => <User key={i} className={`h-auto w-full max-w-7 ${i < count ? '' : 'opacity-20'}`} strokeWidth={2.25} />)}
            </div>
        </div>
    );
    return (
        <Picture
            result={say(to > from ? T.up : to < from ? T.down : T.level, { b: buyers, s: sellers, from: euro(from, true), to: euro(to, true) })}
            note={say(T.note)}
            controls={
                <Buttons>
                    <Button main off={buyers === MOST} onClick={() => add(1, 0)}>{say(T.addBuyer)}</Button>
                    <Button main off={sellers === MOST} onClick={() => add(0, 1)}>{say(T.addSeller)}</Button>
                    <Button off={prices.length === 1} onClick={() => set(START)}>{t.learn.visual.startOver}</Button>
                </Buttons>
            }
        >
            <div className="mb-4 grid grid-cols-2 gap-6">
                {people(buyers, say(T.buyers), 'text-accent-ink')}
                {people(sellers, say(T.sellers), 'text-ink-2')}
            </div>
            <Plot label={say(T.chart)} height={170} lo={14.5} hi={25.5} end={2 * MOST - 10} ticks={[15, 20, 25].map(at => ({ at, text: euro(at) }))}>
                {s => (
                    <>
                        <path d={s.line(prices)} className="fill-none stroke-ink" strokeWidth={2} />
                        {prices.map((p, i) => <circle key={i} cx={s.x(i)} cy={s.y(p)} r={i === prices.length - 1 ? 6 : 3} className="fill-ink" />)}
                    </>
                )}
            </Plot>
        </Picture>
    );
}
