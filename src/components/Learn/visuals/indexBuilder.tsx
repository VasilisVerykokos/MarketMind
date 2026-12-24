import { useState } from 'react';
import { VISUAL_TEXT } from '../../../learn/visualText';
import { indexMove } from '../../../learn/visualMath';
import { useI18n } from '../../../i18n';
import { Change } from '../../UI/Change';
import { Picture, Slider } from '../visualParts';
import { useSay } from '../visualHooks';

const T = VISUAL_TEXT.indexBuilder;
const COMPANIES = [
    { key: 'giant', size: 600, fill: 'bg-accent' },
    { key: 'big', size: 250, fill: 'bg-trend' },
    { key: 'medium', size: 100, fill: 'bg-band' },
    { key: 'small', size: 50, fill: 'bg-ink-3' },
] as const;

export default function IndexBuilder() {
    const { fmt } = useI18n();
    const say = useSay();
    const [state, setState] = useState(COMPANIES.map((_, i) => ({ on: i === 1 || i === 2, change: 0 })));
    const set = (i: number, part: Partial<(typeof state)[number]>) => setState(now => now.map((s, j) => (j === i ? { ...s, ...part } : s)));

    const { weights, change } = indexMove(COMPANIES.map((c, i) => ({ size: state[i].on ? c.size : 0, change: state[i].change })));
    const members = state.filter(s => s.on);
    const against = members.filter(m => m.change * change < 0).length;
    const w = fmt.share(Math.max(...weights));
    // Rounded first, so a tiny move isn't called one while the figure reads 0.00%
    const moved = Math.abs(change) >= 0.005;
    const text = members.length === 0 ? T.empty : !moved ? T.still : against * 2 > members.length ? T.against : T.moved;

    return (
        <Picture result={say(text, { w, move: fmt.change(change), n: against, all: members.length })} note={say(T.note)}>
            <p className="flex items-baseline gap-3 text-xl font-bold text-ink">{say(T.index)}: <Change value={moved ? change : 0} /></p>
            <div role="img" aria-label={say(T.weights)} className="mt-2 flex h-7 overflow-hidden rounded-md bg-line">
                {COMPANIES.map((c, i) => <span key={c.key} className={`${c.fill} border-r-2 border-surface transition-[width] duration-300 last:border-0 motion-reduce:transition-none`} style={{ width: `${weights[i] * 100}%` }} />)}
            </div>
            <ul className="mt-4 divide-y divide-line">
                {COMPANIES.map((c, i) => {
                    const { on, change: own } = state[i];
                    return (
                        <li key={c.key} className="grid items-center gap-x-6 py-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
                            <label className="flex min-h-11 cursor-pointer items-center gap-3">
                                <input type="checkbox" checked={on} onChange={e => set(i, { on: e.target.checked })} className="h-6 w-6 shrink-0" />
                                <span aria-hidden="true" className={`h-4 w-4 shrink-0 rounded ${c.fill}`} />
                                <span className="min-w-0 flex-1 leading-snug">
                                    <span className="font-semibold text-ink">{say(T.names[c.key])}</span>
                                    <span className="block text-sm text-ink-3">{say(T.size, { n: c.size })}</span>
                                </span>
                                <span className="font-bold text-ink">{on ? fmt.share(weights[i]) : '–'}</span>
                            </label>
                            {/* Keeps its place while the company is out, so the rows below stay put */}
                            <div className={on ? '' : 'invisible'}>
                                <Slider
                                    label={<>{say(T.move)}<span className="sr-only">, {say(T.names[c.key])}</span></>}
                                    value={own} min={-10} max={10} onChange={v => set(i, { change: v })}
                                    show={`${fmt.signed(own, 0)}%`}
                                />
                            </div>
                        </li>
                    );
                })}
            </ul>
        </Picture>
    );
}
