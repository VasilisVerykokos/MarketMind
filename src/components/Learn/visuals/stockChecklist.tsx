import { useState } from 'react';
import { VISUAL_TEXT } from '../../../learn/visualText';
import { Choice, Picture } from '../visualParts';
import { useSay } from '../visualHooks';

const T = VISUAL_TEXT.stockChecklist;
type Point = keyof typeof T.points;
type Mark = keyof typeof T.marks;
const POINTS = Object.keys(T.points) as Point[];
const MARKS = Object.keys(T.marks) as Mark[];

export default function StockChecklist() {
    const say = useSay();
    const [marks, setMarks] = useState<Partial<Record<Point, Mark>>>({});
    const marked = POINTS.filter(p => marks[p]);
    const names = (mark: Mark) => POINTS.filter(p => marks[p] === mark).map(p => say(T.points[p])).join(', ');
    const unknown = names('unknown'), worry = names('worry'), done = marked.length === POINTS.length;
    const result = marked.length === 0 ? say(T.start)
        : [
            !done && say(T.going, { n: marked.length }),
            unknown ? say(T.unknown, { list: unknown }) : done && (worry ? say(T.worry, { list: worry }) : say(T.clear)),
        ].filter(Boolean).join(' ');
    return (
        <Picture result={result}>
            <h3 className="text-xl font-extrabold text-ink">{say(T.company)}</h3>
            <ul className="mt-2 divide-y divide-line">
                {POINTS.map(p => (
                    <li key={p} className="grid items-center gap-x-6 gap-y-2 py-3 md:grid-cols-[minmax(0,1fr)_auto]">
                        <p className="text-ink-2"><span className="font-bold text-ink">{say(T.points[p])}:</span> {say(T.facts[p])}</p>
                        <Choice label={say(T.points[p])} quiet value={marks[p] ?? null} onChange={m => setMarks(now => ({ ...now, [p]: m }))} options={MARKS.map(value => ({ value, text: say(T.marks[value]) }))} />
                    </li>
                ))}
            </ul>
        </Picture>
    );
}
