import { useState } from 'react';
import { VISUAL_TEXT } from '../../../learn/visualText';
import { belowPeak } from '../../../learn/visualMath';
import { useI18n } from '../../../i18n';
import { Button, Buttons, Key, Picture, Plot, Slider } from '../visualParts';
import { useEuro, useSay } from '../visualHooks';

const T = VISUAL_TEXT.bumpyRide;
const BUMPY = [1000, 1060, 1120, 1050, 960, 900, 820, 760, 800, 880, 960, 1050, 1150, 1240, 1300, 1220, 1100, 980, 900, 940, 1020, 1080, 1130, 1170, 1200];
const CALM = [1000, 1010, 1018, 1024, 1030, 1041, 1052, 1058, 1064, 1072, 1083, 1094, 1100, 1106, 1115, 1126, 1134, 1140, 1147, 1156, 1167, 1175, 1182, 1190, 1200];
const END = 24;
const WORST = Math.min(...BUMPY.map((_, i) => belowPeak(BUMPY.slice(0, i + 1))));

export default function BumpyRide() {
    const { t, fmt } = useI18n();
    const say = useSay(), euro = useEuro();
    const [month, setMonth] = useState(0);
    const bumpy = BUMPY.slice(0, month + 1), calm = CALM.slice(0, month + 1);
    const fall = belowPeak(bumpy);
    const pct = (v: number) => `${fmt.number(Math.abs(v), 0)}%`;
    const values = { m: month, start: euro(1000), end: euro(1200), calm: euro(calm[month]), bumpy: euro(bumpy[month]), fall: pct(month === END ? WORST : fall) };
    return (
        <Picture
            result={say(month === 0 ? T.start : month === END ? T.end : fall < 0 ? T.fallen : T.high, values)}
            controls={
                <>
                    <Slider label={say(T.month)} value={month} min={0} max={END} onChange={setMonth} show={String(month)} />
                    <Buttons>
                        <Button main off={month === END} onClick={() => setMonth(m => m + 1)}>{say(T.next)}</Button>
                        <Button off={month === 0} onClick={() => setMonth(0)}>{t.learn.visual.startOver}</Button>
                    </Buttons>
                </>
            }
        >
            <Key items={[{ text: say(T.calm), swatch: 'h-1 w-5 bg-trend' }, { text: say(T.bumpy), swatch: 'h-1 w-5 bg-ink' }]} />
            <Plot label={say(T.chart)} lo={700} hi={1350} end={END} ticks={[800, 1000, 1200].map(at => ({ at, text: euro(at) }))} foot={[0, 6, 12, 18, END].map(at => ({ at, text: String(at) }))}>
                {s => (
                    <>
                        <path d={s.line(calm)} className="fill-none stroke-trend" strokeWidth={2.5} />
                        <path d={s.line(bumpy)} className="fill-none stroke-ink" strokeWidth={2.5} strokeLinejoin="round" />
                        <circle cx={s.x(month)} cy={s.y(calm[month])} r={5} className="fill-trend" />
                        <circle cx={s.x(month)} cy={s.y(bumpy[month])} r={5} className="fill-ink" />
                    </>
                )}
            </Plot>
        </Picture>
    );
}
