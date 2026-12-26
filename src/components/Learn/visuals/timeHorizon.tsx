import { useState } from 'react';
import { VISUAL_TEXT } from '../../../learn/visualText';
import { outcomes } from '../../../learn/visualMath';
import { Key, Picture, Plot, Slider } from '../visualParts';
import { useEuro, useSay } from '../visualHooks';

const T = VISUAL_TEXT.timeHorizon;
const START = 1000;

export default function TimeHorizon() {
    const say = useSay(), euro = useEuro();
    const [years, setYears] = useState(2);
    const list = outcomes(START, years);
    const span = years === 1 ? say(T.one) : say(T.many, { n: years });
    return (
        <Picture
            result={say(T.result, { y: span, n: list.filter(v => v < START).length, low: euro(list[0]), high: euro(list[19]) })}
            note={say(T.note)}
            controls={<Slider label={say(T.years)} value={years} min={1} max={20} onChange={setYears} show={String(years)} />}
        >
            <Key items={[{ text: say(T.above), swatch: 'h-3 w-3 rounded-full bg-accent-ink' }, { text: say(T.below), swatch: 'h-3 w-3 rounded-full border-2 border-ink bg-surface' }]} />
            <Plot
                label={say(T.chart)} height={260} log lo={450} hi={12000} end={19}
                ticks={[500, 1000, 2000, 4000, 8000].map(at => ({ at, text: euro(at) }))}
                foot={[{ at: 0, text: say(T.poorest) }, { at: 19, text: say(T.best) }]}
            >
                {s => (
                    <>
                        <line x1={0} x2={s.right} y1={s.y(START)} y2={s.y(START)} className="stroke-ink-2" strokeWidth={2} />
                        {list.map((v, i) => (
                            <g key={i}>
                                <line x1={s.x(i)} x2={s.x(i)} y1={s.y(START)} y2={s.y(v)} className={v < START ? 'stroke-ink-3' : 'stroke-band'} strokeWidth={2} />
                                <circle cx={s.x(i)} cy={s.y(v)} r={5} strokeWidth={2} className={v < START ? 'fill-surface stroke-ink' : 'fill-accent-ink stroke-accent-ink'} />
                            </g>
                        ))}
                    </>
                )}
            </Plot>
        </Picture>
    );
}
