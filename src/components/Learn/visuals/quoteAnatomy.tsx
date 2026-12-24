import { useState } from 'react';
import { VISUAL_TEXT } from '../../../learn/visualText';
import { useI18n } from '../../../i18n';
import { Change } from '../../UI/Change';
import { Picture } from '../visualParts';
import { useEuro, useSay } from '../visualHooks';

const T = VISUAL_TEXT.quoteAnatomy;
const PRICE = 48.6, PREV = 47.9, CHANGE = (PRICE / PREV - 1) * 100;
type Part = keyof typeof T.names;

export default function QuoteAnatomy() {
    const { fmt } = useI18n();
    const say = useSay(), euro = useEuro();
    const [part, setPart] = useState<Part | null>(null);
    const shown: Record<Part, string> = {
        price: euro(PRICE, true),
        change: fmt.change(CHANGE),
        prev: euro(PREV, true),
        open: euro(48.1, true),
        high: euro(49.2, true),
        low: euro(47.6, true),
        volume: fmt.number(1_240_000, 0),
    };
    const cell = (key: Part, big = '') => (
        <button
            type="button"
            aria-pressed={part === key}
            onClick={() => setPart(key)}
            className={`min-h-14 rounded-lg border px-3 py-2 text-left transition-colors ${part === key ? 'border-accent-ink bg-surface-2' : 'border-field hover:bg-surface-2'}`}
        >
            <span className="block text-sm text-ink-3">{say(T.names[key])}</span>
            <span className={`block font-bold text-ink ${big}`}>{key === 'change' ? <Change value={CHANGE} /> : shown[key]}</span>
        </button>
    );
    return (
        <Picture result={part ? say(T.says[part], { v: shown[part], diff: euro(PRICE - PREV, true) }) : say(T.start)}>
            <div className="max-w-[560px] rounded-card bg-surface p-4 shadow-card">
                <p className="text-xl font-extrabold text-ink">{say(T.company)} <span className="text-base font-normal text-ink-3">MADE · EUR</span></p>
                <div className="mt-3 grid grid-cols-2 gap-2">{cell('price', 'text-2xl')}{cell('change', 'text-xl')}</div>
                <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {cell('prev')}{cell('open')}{cell('high')}{cell('low')}<span className="contents max-sm:[&>button]:col-span-2 sm:[&>button]:col-span-2">{cell('volume')}</span>
                </div>
            </div>
        </Picture>
    );
}
