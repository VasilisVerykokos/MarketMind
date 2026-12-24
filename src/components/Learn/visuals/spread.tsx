import { useState } from 'react';
import { X } from 'lucide-react';
import { VISUAL_TEXT } from '../../../learn/visualText';
import { leftAfterOneFails } from '../../../learn/visualMath';
import { Button, Buttons, Choice, Picture } from '../visualParts';
import { useEuro, useSay } from '../visualHooks';

const T = VISUAL_TEXT.spread;
const MONEY = 1000;
const LAYOUT: Record<number, string> = { 1: 'grid-cols-1', 5: 'grid-cols-5', 20: 'grid-cols-5 sm:grid-cols-10' };

export default function Spread() {
    const say = useSay(), euro = useEuro();
    const [n, setN] = useState(1);
    const [failed, setFailed] = useState(false);
    const left = leftAfterOneFails(MONEY, n);
    return (
        <Picture
            result={say(failed ? (n === 1 ? T.lostAll : T.lost) : n === 1 ? T.allInOne : T.inEach, { n, each: euro(MONEY / n), lost: euro(MONEY - left), left: euro(left) })}
            note={say(T.note)}
            room="min-h-[75px] sm:min-h-[52px]"
            controls={
                <>
                    <Choice label={say(T.over)} value={n} onChange={setN} options={[1, 5, 20].map(value => ({ value, text: value === 1 ? say(T.one) : say(T.many, { n: value }) }))} />
                    <Buttons><Button main onClick={() => setFailed(f => !f)}>{say(failed ? T.undo : T.fail)}</Button></Buttons>
                </>
            }
        >
            <div role="img" aria-label={say(T.label)} className={`grid h-[200px] auto-rows-fr gap-1.5 ${LAYOUT[n]}`}>
                {Array.from({ length: n }, (_, i) => {
                    const gone = failed && i === 0;
                    return (
                        <span key={i} className={`flex min-w-0 flex-col items-center justify-center rounded-lg text-sm font-bold sm:text-base ${gone ? 'border-2 border-dashed border-ink-3 text-ink-2' : 'bg-accent text-on-accent'}`}>
                            {gone && <X size={20} />}
                            {euro(gone ? 0 : MONEY / n)}
                        </span>
                    );
                })}
            </div>
        </Picture>
    );
}
