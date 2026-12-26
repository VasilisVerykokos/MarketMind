import { useState } from 'react';
import { VISUAL_TEXT } from '../../../learn/visualText';
import { useI18n } from '../../../i18n';
import { Button, Buttons, Picture } from '../visualParts';
import { useSay } from '../visualHooks';

const T = VISUAL_TEXT.coinToss;
const TOSSES = 20, FROM = 6, TO = 14;
const round = () => Array.from({ length: TOSSES }, () => Math.random() < 0.5);
const heads = (coins: boolean[]) => coins.filter(Boolean).length;

export default function CoinToss() {
    const { t } = useI18n();
    const say = useSay();
    const [{ coins, counts }, set] = useState<{ coins: boolean[] | null; counts: number[] }>({ coins: null, counts: [] });
    const play = (times: number) => {
        const rounds = Array.from({ length: times }, round);
        set(s => ({ coins: rounds[times - 1], counts: [...s.counts, ...rounds.map(heads)] }));
    };
    const last = counts[counts.length - 1];
    const ordinary = (h: number) => h >= FROM && h <= TO;
    const byHeads = Array.from({ length: TOSSES + 1 }, (_, h) => counts.filter(c => c === h).length);
    const tallest = Math.max(4, ...byHeads);
    return (
        <Picture
            result={coins ? say(ordinary(last) ? T.ordinary : T.rare, { r: counts.length, h: last, k: counts.filter(ordinary).length }) : say(T.start)}
            controls={
                <Buttons>
                    <Button main onClick={() => play(1)}>{say(T.toss)}</Button>
                    <Button onClick={() => play(10)}>{say(T.many)}</Button>
                    <Button off={!coins} onClick={() => set({ coins: null, counts: [] })}>{t.learn.visual.startOver}</Button>
                </Buttons>
            }
        >
            <div role="img" aria-label={say(T.coins)} className="grid max-w-[520px] grid-cols-10 gap-1.5">
                {(coins ?? Array<null>(TOSSES).fill(null)).map((c, i) => (
                    <span key={i} className={`flex aspect-square items-center justify-center rounded-full border-2 text-sm font-bold sm:text-base ${c === null ? 'border-dashed border-ink-3/50' : c ? 'border-accent bg-accent text-on-accent' : 'border-ink-3 bg-surface text-ink-2'}`}>
                        {c !== null && say(c ? T.heads : T.tails)}
                    </span>
                ))}
            </div>
            <p className="mt-1.5 text-sm text-ink-2">{say(T.key)}</p>
            <div role="img" aria-label={say(T.chart)} className="relative mt-4 grid grid-cols-[repeat(21,minmax(0,1fr))]">
                <span className="absolute inset-y-0 rounded bg-band/45" style={{ left: `${(FROM / 21) * 100}%`, width: `${((TO - FROM + 1) / 21) * 100}%` }} />
                {byHeads.map((n, h) => (
                    <span key={h} className="relative">
                        <span className="flex h-[90px] items-end justify-center">
                            <span className={`w-3/4 rounded-t-sm ${ordinary(h) ? 'bg-accent-ink' : 'bg-flag'}`} style={{ height: `${(n / tallest) * 100}%` }} />
                        </span>
                        <span className={`block border-t border-ink-3 pt-0.5 text-center text-[13px] text-ink-2 ${h % 2 ? 'max-sm:invisible' : ''}`}>{h}</span>
                    </span>
                ))}
            </div>
            <p className="mt-1 text-sm text-ink-2">{say(T.axis)}</p>
        </Picture>
    );
}
