import { useState } from 'react';
import { Building2, Check, Store, User, Wallet } from 'lucide-react';
import { VISUAL_TEXT } from '../../../learn/visualText';
import { Picture } from '../visualParts';
import { useEuro, useSay } from '../visualHooks';

const T = VISUAL_TEXT.tradePath;
const STOPS = [['you', User], ['broker', Building2], ['market', Store], ['account', Wallet]] as const;

export default function TradePath() {
    const say = useSay(), euro = useEuro();
    const [at, setAt] = useState(-1);
    const [reached, setReached] = useState(-1);
    return (
        <Picture room="min-h-[125px] sm:min-h-[78px]" result={at < 0 ? say(T.start) : say(T.says[STOPS[at][0]], { seen: euro(20, true), paid: euro(20.03, true) })}>
            {/* Down the page on a phone, across it on a wider screen; the line behind joins the stops */}
            <ol aria-label={say(T.label)} className="relative grid gap-3 before:absolute before:bottom-6 before:left-6 before:top-6 before:w-0.5 before:bg-band sm:grid-cols-4 sm:gap-0 sm:before:inset-x-[12.5%] sm:before:bottom-auto sm:before:h-0.5 sm:before:w-auto">
                {STOPS.map(([key, Icon], i) => (
                    <li key={key} className="relative">
                        <button
                            type="button"
                            aria-current={i === at ? 'step' : undefined}
                            onClick={() => { setAt(i); setReached(r => Math.max(r, i)); }}
                            className="flex w-full items-center gap-3 rounded-lg text-left sm:flex-col sm:gap-2 sm:px-1 sm:text-center"
                        >
                            <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border-2 transition-colors ${i === at ? 'border-accent bg-accent text-on-accent' : i <= reached ? 'border-accent-ink bg-surface text-accent-ink' : 'border-line bg-surface text-ink-3'}`}>
                                <Icon size={22} aria-hidden="true" />
                            </span>
                            <span className={`flex items-center gap-1 ${i === at ? 'font-bold text-ink' : 'font-semibold text-ink-2'}`}>
                                {i + 1}. {say(T.stops[key])}
                                {i <= reached && i !== at && <Check size={15} aria-hidden="true" className="shrink-0 text-accent-ink" />}
                            </span>
                        </button>
                    </li>
                ))}
            </ol>
        </Picture>
    );
}
