import { useMemo, useState } from 'react';
import { VISUAL_TEXT } from '../../../learn/visualText';
import { bandsFor } from '../../../learn/visualMath';
import { Key, Picture, Plot, Slider } from '../visualParts';
import { useEuro, useSay } from '../visualHooks';

const T = VISUAL_TEXT.bandStretch;

export default function BandStretch() {
    const say = useSay(), euro = useEuro();
    const [wild, setWild] = useState(2);
    const b = useMemo(() => bandsFor(wild), [wild]);
    const out = b.outside[b.outside.length - 1], end = b.price.length - 1;
    const level = say(T.level[wild < 2.5 ? 'calm' : wild < 4 ? 'lively' : 'wild']);
    return (
        <Picture
            result={say(T.result, { w: euro(b.upper[end] - b.lower[end], true), d: out + 1, x: euro(Math.abs(b.price[out] - b.middle[out]), true) })}
            note={say(T.note)}
            controls={<Slider label={say(T.wild)} value={wild} min={1} max={5} step={0.5} onChange={setWild} show={level} />}
        >
            <Key items={[
                { text: say(T.price), swatch: 'h-0.5 w-5 bg-ink' },
                { text: say(T.bands), swatch: 'h-3 w-5 rounded-sm bg-band/60' },
                { text: say(T.outside), swatch: 'h-3 w-3 rounded-full bg-flag' },
            ]} />
            <Plot label={say(T.chart)} height={250} lo={42} hi={58} end={end} ticks={[45, 50, 55].map(at => ({ at, text: euro(at) }))}>
                {s => (
                    <>
                        <path d={`${s.line(b.upper)}${b.lower.map((_, i) => `L${s.x(end - i)} ${s.y(b.lower[end - i])}`).join('')}Z`} className="fill-band/40" />
                        <path d={s.line(b.upper)} className="fill-none stroke-volatility" strokeWidth={1.5} />
                        <path d={s.line(b.lower)} className="fill-none stroke-volatility" strokeWidth={1.5} />
                        <path d={s.line(b.price)} className="fill-none stroke-ink" strokeWidth={2} strokeLinejoin="round" />
                        {b.outside.map(i => <circle key={i} cx={s.x(i)} cy={s.y(b.price[i])} r={i === out ? 7 : 4.5} strokeWidth={i === out ? 2 : 0} className="fill-flag stroke-ink" />)}
                    </>
                )}
            </Plot>
        </Picture>
    );
}
