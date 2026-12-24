import { useState } from 'react';
import { VISUAL_TEXT } from '../../../learn/visualText';
import { slice } from '../../../learn/visualMath';
import { useI18n } from '../../../i18n';
import { Picture, Slider } from '../visualParts';
import { useEuro, useSay } from '../visualHooks';

const T = VISUAL_TEXT.slices;
const SHARES = 10_000, PROFIT = 50_000;

export default function Slices() {
    const { fmt } = useI18n();
    const say = useSay(), euro = useEuro();
    const [owned, setOwned] = useState(50);
    const mine = slice(owned, SHARES, PROFIT);
    return (
        <Picture
            result={say(T.result, { n: fmt.number(owned, 0), all: fmt.number(SHARES, 0), part: `${fmt.number(mine.part * 100, 1)}%`, profit: euro(PROFIT), yours: euro(mine.profit) })}
            note={say(T.note)}
            controls={<Slider label={say(T.owned)} value={owned} min={10} max={1000} step={10} onChange={setOwned} show={fmt.number(owned, 0)} />}
        >
            <div role="img" aria-label={say(T.label)} className="grid grid-cols-[repeat(20,minmax(0,1fr))] gap-[3px] sm:gap-1">
                {Array.from({ length: 100 }, (_, i) => (
                    <span key={i} className="block aspect-square overflow-hidden rounded-[3px] bg-band/50">
                        <span className="block h-full bg-accent-ink" style={{ width: `${Math.max(0, Math.min(1, owned / 100 - i)) * 100}%` }} />
                    </span>
                ))}
            </div>
            <p className="mt-2 text-sm text-ink-2">{say(T.square)}</p>
        </Picture>
    );
}
