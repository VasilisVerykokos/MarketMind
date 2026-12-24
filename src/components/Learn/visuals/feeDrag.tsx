import { useState } from 'react';
import { VISUAL_TEXT } from '../../../learn/visualText';
import { withFee } from '../../../learn/visualMath';
import { niceScale } from '../../../utils/chartScale';
import { useI18n } from '../../../i18n';
import { Key, Picture, Plot, Slider } from '../visualParts';
import { useEuro, useSay } from '../visualHooks';

const T = VISUAL_TEXT.feeDrag;
const MONEY = 10_000, GROWTH = 4, LOW = 0.25;

export default function FeeDrag() {
    const { fmt } = useI18n();
    const say = useSay(), euro = useEuro();
    const [fee, setFee] = useState(1);
    const [years, setYears] = useState(20);
    const cheap = withFee(MONEY, GROWTH, LOW, years), dear = withFee(MONEY, GROWTH, fee, years);
    const pct = (v: number) => `${fmt.number(v)}%`;
    const { domain, ticks } = niceScale(0, cheap[years], 5);
    const more = Math.round(cheap[years]), less = Math.round(dear[years]);
    return (
        <Picture
            result={say(fee === LOW ? T.same : T.result, { n: years, fee: pct(fee), low: pct(LOW), high: pct(fee), more: euro(more), less: euro(less), gap: euro(more - less) })}
            note={say(T.note)}
            controls={
                <div className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
                    <Slider label={say(T.fee)} value={fee} min={LOW} max={3} step={0.25} onChange={setFee} show={pct(fee)} />
                    <Slider label={say(T.years)} value={years} min={5} max={40} onChange={setYears} show={String(years)} />
                </div>
            }
        >
            <Key items={[{ text: say(T.line, { fee: pct(LOW) }), swatch: 'h-1 w-5 bg-trend' }, { text: say(T.line, { fee: pct(fee) }), swatch: 'h-1 w-5 bg-ink' }]} />
            <Plot
                label={say(T.chart)} lo={domain[0]} hi={domain[1]} end={years}
                ticks={ticks.map(at => ({ at, text: euro(at) }))}
                foot={[0, Math.round(years / 2), years].map(at => ({ at, text: String(at) }))}
            >
                {s => (
                    <>
                        <path d={`${s.line(cheap)}${dear.map((_, i) => `L${s.x(years - i)} ${s.y(dear[years - i])}`).join('')}Z`} className="fill-band/50" />
                        <path d={s.line(cheap)} className="fill-none stroke-trend" strokeWidth={2.5} />
                        <path d={s.line(dear)} className="fill-none stroke-ink" strokeWidth={2.5} />
                    </>
                )}
            </Plot>
        </Picture>
    );
}
