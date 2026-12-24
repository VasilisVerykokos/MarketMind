import { useState } from 'react';
import { VISUAL_TEXT } from '../../../learn/visualText';
import { valuation } from '../../../learn/visualMath';
import { useI18n } from '../../../i18n';
import { Picture, Slider } from '../visualParts';
import { useEuro, useSay } from '../visualHooks';

const T = VISUAL_TEXT.priceTag;
// In millions
const SHARES = 10, BLOCKS = 60;

export default function PriceTag() {
    const { fmt } = useI18n();
    const say = useSay(), euro = useEuro();
    const [price, setPrice] = useState(20);
    const [profit, setProfit] = useState(10);
    const { marketValue, pe } = valuation(price, SHARES, profit);
    const million = (v: number) => say(T.million, { n: `${v < 0 ? '−' : ''}${fmt.number(Math.abs(v), 0)}` });
    const ratio = pe === null ? '–' : fmt.number(pe, pe < 10 ? 1 : 0);
    const figure = (name: string, value: string) => (
        <div><dt className="text-ink-2">{name}</dt><dd className="text-2xl font-extrabold text-ink sm:text-[34px] sm:leading-10">{value}</dd></div>
    );
    return (
        <Picture
            result={say(pe === null ? T.none : profit <= 3 && pe > 40 ? T.thin : T.result, { value: million(marketValue), pe: ratio })}
            note={say(T.note)}
            controls={
                <div className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
                    <Slider label={say(T.price)} value={price} min={5} max={100} onChange={setPrice} show={euro(price)} />
                    <Slider label={say(T.profit)} value={profit} min={-10} max={50} onChange={setProfit} show={million(profit)} />
                </div>
            }
        >
            <dl className="grid grid-cols-[3fr_2fr] gap-6">{figure(say(T.value), million(marketValue))}{figure(say(T.pe), ratio)}</dl>
            <div aria-hidden="true" className="mt-4 grid grid-cols-[repeat(20,minmax(0,1fr))] gap-[3px] sm:grid-cols-[repeat(30,minmax(0,1fr))] sm:gap-1">
                {Array.from({ length: BLOCKS }, (_, i) => (
                    <span key={i} className="block aspect-square overflow-hidden rounded-[3px] bg-band/40">
                        <span className="block h-full bg-accent-ink" style={{ width: `${Math.max(0, Math.min(1, (pe ?? 0) - i)) * 100}%` }} />
                    </span>
                ))}
            </div>
            <p className="mt-2 text-sm text-ink-2 sm:min-h-[42px]">{say(T.blocks)}{pe !== null && pe > BLOCKS && ` (${BLOCKS}+)`}</p>
        </Picture>
    );
}
