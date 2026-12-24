import { useState } from 'react';
import { VISUAL_TEXT } from '../../../learn/visualText';
import { Picture, Plot, Slider } from '../visualParts';
import { useEuro, useSay } from '../visualHooks';

const T = VISUAL_TEXT.candleBuilder;
const FIELDS = ['open', 'high', 'low', 'close'] as const;
type Day = Record<(typeof FIELDS)[number], number>;

/** The high and the low always hold the open and the close between them. */
const settle = (d: Day): Day => ({ ...d, high: Math.max(d.high, d.open, d.close), low: Math.min(d.low, d.open, d.close) });

export default function CandleBuilder() {
    const say = useSay(), euro = useEuro();
    const [d, setDay] = useState<Day>({ open: 24, high: 46, low: 18, close: 38 });
    const body = Math.abs(d.close - d.open), reach = d.high - d.low;
    const text = reach >= 15 && body <= reach * 0.15 ? T.swing : body === 0 ? T.flat : d.close > d.open ? T.up : T.down;
    const tone = d.close >= d.open ? 'stroke-up fill-surface' : 'stroke-down fill-down';
    return (
        <Picture
            result={say(text, { o: euro(d.open), h: euro(d.high), l: euro(d.low), c: euro(d.close) })}
            note={say(T.note)}
            controls={
                <div className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
                    {FIELDS.map(f => <Slider key={f} label={say(T[f])} value={d[f]} min={10} max={60} onChange={v => setDay(now => settle({ ...now, [f]: v }))} show={euro(d[f])} />)}
                </div>
            }
        >
            <Plot label={say(T.chart)} height={260} lo={6} hi={64} end={2} ticks={[10, 20, 30, 40, 50, 60].map(at => ({ at, text: euro(at) }))}>
                {s => {
                    const x = s.x(1), top = s.y(Math.max(d.open, d.close)), bottom = s.y(Math.min(d.open, d.close));
                    // Labels of two close prices are pushed apart so both stay readable
                    const push = Math.max(0, 9 - (bottom - top) / 2), openTop = d.open >= d.close;
                    return (
                        <>
                            <line x1={x} x2={x} y1={s.y(d.high)} y2={s.y(d.low)} className={tone} strokeWidth={3} />
                            <rect x={x - 32} y={top} width={64} height={Math.max(2, bottom - top)} className={tone} strokeWidth={3} />
                            <g className="fill-ink text-[15px] font-semibold">
                                <text x={x - 46} y={openTop ? top - push : bottom + push} dy="0.35em" textAnchor="end">{say(T.open)}</text>
                                <text x={x - 46} y={openTop ? bottom + push : top - push} dy="0.35em" textAnchor="end">{say(T.close)}</text>
                                <text x={x + 46} y={s.y(d.high)} dy="0.35em">{say(T.high)}</text>
                                <text x={x + 46} y={s.y(d.low) + Math.max(0, 18 - (s.y(d.low) - s.y(d.high)))} dy="0.35em">{say(T.low)}</text>
                            </g>
                        </>
                    );
                }}
            </Plot>
        </Picture>
    );
}
