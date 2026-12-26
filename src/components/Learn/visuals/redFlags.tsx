import { useState } from 'react';
import { VISUAL_TEXT } from '../../../learn/visualText';
import { useI18n } from '../../../i18n';
import { Button, Buttons, Picture, PinDot } from '../visualParts';
import { useSay } from '../visualHooks';

const T = VISUAL_TEXT.redFlags;
type Line = keyof typeof T.lines;
const LINES = Object.keys(T.lines) as Line[];
const HARMLESS: Line[] = ['hello', 'amount'];

export default function RedFlags() {
    const { t } = useI18n();
    const say = useSay();
    /** In the order they were tapped; the last one is explained. */
    const [tapped, setTapped] = useState<Line[]>([]);
    const signs = tapped.filter(l => !HARMLESS.includes(l));
    const [last, setLast] = useState<Line | null>(null);
    return (
        <Picture
            result={last ? say(signs.length === LINES.length - HARMLESS.length ? T.all : T.found, { n: signs.length, why: say(T.whys[last]) }) : say(T.start)}
            room="min-h-[125px] sm:min-h-[78px]"
            controls={<Buttons><Button off={!last} onClick={() => { setTapped([]); setLast(null); }}>{t.learn.visual.startOver}</Button></Buttons>}
        >
            <div className="max-w-[560px] rounded-card bg-surface p-3 shadow-card sm:p-4">
                <p className="px-2 text-sm text-ink-3">{say(T.from)}</p>
                <ul className="mt-1">
                    {LINES.map(line => {
                        const sign = signs.indexOf(line);
                        return (
                            <li key={line}>
                                <button
                                    type="button"
                                    aria-pressed={tapped.includes(line)}
                                    onClick={() => { setLast(line); setTapped(now => (now.includes(line) ? now : [...now, line])); }}
                                    className={`grid min-h-11 w-full grid-cols-[minmax(0,1fr)_28px] items-center gap-3 rounded-lg px-2 py-2 text-left text-ink transition-colors hover:bg-surface-2 ${last === line ? 'bg-surface-2' : ''}`}
                                >
                                    <span className={sign >= 0 ? 'underline decoration-flag decoration-2 underline-offset-4' : ''}>{say(T.lines[line])}</span>
                                    {sign >= 0 && <PinDot n={sign + 1} />}
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </Picture>
    );
}
