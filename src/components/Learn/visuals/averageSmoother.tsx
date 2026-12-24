import { useMemo, useState } from 'react';
import { VISUAL_TEXT } from '../../../learn/visualText';
import { peakAt, smooth, TURN_LEAD, turningPrice } from '../../../learn/visualMath';
import { Key, Picture, Plot, Slider } from '../visualParts';
import { useEuro, useSay } from '../visualHooks';

const T = VISUAL_TEXT.averageSmoother;
const ALL = turningPrice(), PRICE = ALL.slice(TURN_LEAD), TURN = peakAt(PRICE);

export default function AverageSmoother() {
    const say = useSay(), euro = useEuro();
    const [days, setDays] = useState(20);
    const average = useMemo(() => smooth(ALL, days), [days]);
    const turn = peakAt(average), late = turn - TURN;
    return (
        <Picture
            result={say(T.result, { p: TURN + 1, n: days, a: turn + 1, late: late === 1 ? say(T.one) : say(T.many, { n: late }) })}
            controls={<Slider label={say(T.days)} value={days} min={5} max={50} onChange={setDays} show={String(days)} />}
        >
            <Key items={[{ text: say(T.price), swatch: 'h-0.5 w-5 bg-ink' }, { text: say(T.average, { n: days }), swatch: 'h-1 w-5 bg-trend' }]} />
            <Plot label={say(T.chart)} height={250} lo={29} hi={66} end={99} ticks={[30, 40, 50, 60].map(at => ({ at, text: euro(at) }))} foot={[0, 49, 99].map(at => ({ at, text: say(T.day, { n: at + 1 }) }))}>
                {s => (
                    <>
                        <path d={s.line(PRICE)} className="fill-none stroke-ink" strokeWidth={1.5} strokeLinejoin="round" />
                        <path d={s.line(average)} className="fill-none stroke-trend" strokeWidth={3.5} strokeLinejoin="round" />
                        {/* The price's pin over its peak, the average's pin under its own, so they never meet */}
                        {[{ i: TURN, at: PRICE[TURN], up: -1 }, { i: turn, at: average[turn], up: 1 }].map(({ i, at, up }, n) => (
                            <g key={n}>
                                <line x1={s.x(i)} x2={s.x(i)} y1={s.y(at)} y2={s.y(at) + up * (n ? 44 : 20)} className="stroke-flag" strokeWidth={2} />
                                <circle cx={s.x(i)} cy={s.y(at)} r={4} className="fill-flag" />
                                <circle cx={s.x(i)} cy={s.y(at) + up * (n ? 44 : 20)} r={12} className="fill-flag" />
                                <text x={s.x(i)} y={s.y(at) + up * (n ? 44 : 20)} dy="0.36em" textAnchor="middle" className="fill-on-flag text-sm font-bold">{n + 1}</text>
                            </g>
                        ))}
                    </>
                )}
            </Plot>
        </Picture>
    );
}
