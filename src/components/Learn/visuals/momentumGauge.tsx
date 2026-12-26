import { useState } from 'react';
import { VISUAL_TEXT } from '../../../learn/visualText';
import { rsiOf } from '../../../learn/visualMath';
import { useI18n } from '../../../i18n';
import { Button, Buttons, Picture } from '../visualParts';
import { useEuro, useSay } from '../visualHooks';

const T = VISUAL_TEXT.momentumGauge;
const MOVE = 0.5;
const FIRST = [true, false, true, true, false, false, true, false, true, true, false, true, false, false];

const R = 110, CX = 140, CY = 128;
const point = (value: number, r: number) => {
    const a = Math.PI * (1 - value / 100);
    return [CX + r * Math.cos(a), CY - r * Math.sin(a)] as const;
};
const arc = (from: number, to: number) => {
    const [x0, y0] = point(from, R), [x1, y1] = point(to, R);
    return `M${x0} ${y0}A${R} ${R} 0 0 1 ${x1} ${y1}`;
};

export default function MomentumGauge() {
    const { t, fmt } = useI18n();
    const say = useSay(), euro = useEuro();
    /** `base` is the price before the first of the 14 days; `added` is true right after a rising day was added. */
    const [{ days, base, added }, set] = useState({ days: FIRST, base: 20, added: false });
    const up = days.filter(Boolean).length;
    const rsi = rsiOf(days);
    const price = base + (2 * up - days.length) * MOVE;
    const text = rsi > 70 ? (added ? T.stays : T.high) : rsi < 30 ? T.low : T.middle;
    const toggle = (i: number) => set(s => ({ ...s, days: s.days.map((d, j) => (j === i ? !d : d)), added: false }));
    const addDay = () => set(s => ({ days: [...s.days.slice(1), true], base: s.base + (s.days[0] ? MOVE : -MOVE), added: rsiOf(s.days) > 70 }));
    return (
        <Picture
            result={say(text, { up, rsi: fmt.number(rsi, 0), price: euro(price, true) })}
            note={say(T.note)}
            controls={
                <Buttons>
                    <Button main onClick={addDay}>{say(T.add)}</Button>
                    <Button onClick={() => set({ days: FIRST, base: 20, added: false })}>{t.learn.visual.startOver}</Button>
                </Buttons>
            }
        >
            <svg role="img" aria-label={say(T.gauge)} viewBox="0 0 280 150" className="mx-auto block h-[190px] w-full max-w-[355px] text-[13px]">
                <path d={arc(0, 30)} className="fill-none stroke-ink-3" strokeWidth={20} />
                <path d={arc(30, 70)} className="fill-none stroke-band" strokeWidth={20} />
                <path d={arc(70, 100)} className="fill-none stroke-ink-3" strokeWidth={20} />
                {[0, 30, 70, 100].map(v => {
                    const [x, y] = v % 100 ? point(v, R + 20) : [point(v, R)[0], CY + 17];
                    return <text key={v} x={x} y={y} textAnchor="middle" className="fill-ink-2 font-semibold">{v}</text>;
                })}
                <g className="transition-transform duration-500 motion-reduce:transition-none" style={{ transform: `rotate(${(rsi / 100) * 180 - 90}deg)`, transformOrigin: `${CX}px ${CY}px` }}>
                    <path d={`M${CX - 4} ${CY}L${CX} ${CY - R + 6}L${CX + 4} ${CY}Z`} className="fill-ink" />
                </g>
                <circle cx={CX} cy={CY} r={7} className="fill-ink" />
                <text x={CX} y={CY - 26} textAnchor="middle" strokeWidth={6} paintOrder="stroke" className="fill-ink stroke-surface text-[26px] font-extrabold">{fmt.number(rsi, 0)}</text>
            </svg>
            <p id="gauge-days" className="mt-2 text-ink">{say(T.days)}</p>
            <div role="group" aria-labelledby="gauge-days" className="mt-2 grid grid-cols-7 gap-1.5 sm:grid-cols-[repeat(14,minmax(0,1fr))]">
                {days.map((rose, i) => (
                    <button
                        key={i}
                        type="button"
                        aria-label={say(rose ? T.up : T.down, { n: i + 1 })}
                        onClick={() => toggle(i)}
                        className={`min-h-11 rounded-lg border border-field bg-surface font-bold transition-colors hover:border-ink-3 ${rose ? 'text-up' : 'text-down'}`}
                    >
                        {rose ? '▲' : '▼'}
                    </button>
                ))}
            </div>
        </Picture>
    );
}
