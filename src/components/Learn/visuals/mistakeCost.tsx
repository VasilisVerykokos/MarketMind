import { useState } from 'react';
import { VISUAL_TEXT } from '../../../learn/visualText';
import { busyTrader } from '../../../learn/visualMath';
import { useI18n } from '../../../i18n';
import { Picture, Slider } from '../visualParts';
import { useEuro, useSay } from '../visualHooks';

const T = VISUAL_TEXT.mistakeCost;
const MONEY = 10_000, GROWTH = 5, YEARS = 5;

export default function MistakeCost() {
    const { fmt } = useI18n();
    const say = useSay(), euro = useEuro();
    const [trades, setTrades] = useState(12);
    const [cost, setCost] = useState(0.3);
    const hold = Math.round(busyTrader(MONEY, GROWTH, 0, 0, YEARS)[YEARS]);
    const busy = Math.round(busyTrader(MONEY, GROWTH, trades, cost, YEARS)[YEARS]);
    const gap = hold - busy;
    // The yearly rise the busy one needs so that costs leave the other's 5%, less that 5%
    const needed = (1 + GROWTH / 100) / (1 - cost / 100) ** trades * 100 - 100 - GROWTH;
    const width = (v: number) => ({ width: `${(v / hold) * 100}%` });
    return (
        <Picture
            result={say(gap === 0 ? T.same : T.result, { hold: euro(hold), busy: euro(busy), gap: euro(gap), x: `${fmt.number(needed, 1)}%` })}
            note={say(T.note)}
            room="min-h-[125px] sm:min-h-[78px]"
            controls={
                <div className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
                    <Slider label={say(T.trades)} value={trades} min={0} max={50} onChange={setTrades} show={String(trades)} />
                    <Slider label={say(T.cost)} value={cost} min={0} max={1} step={0.05} onChange={setCost} show={`${fmt.number(cost)}%`} />
                </div>
            }
        >
            <dl aria-label={say(T.label)} className="grid gap-4">
                <div>
                    <div className="flex justify-between gap-4 text-ink"><dt>{say(T.patient)}</dt><dd className="font-bold">{euro(hold)}</dd></div>
                    <div aria-hidden="true" className="mt-1 h-9 rounded bg-accent" />
                </div>
                <div>
                    <div className="flex justify-between gap-4 text-ink"><dt>{say(T.busy)}</dt><dd className="font-bold">{euro(busy)}</dd></div>
                    <div aria-hidden="true" className="mt-1 flex h-9 overflow-hidden rounded border-2 border-dashed border-ink-3">
                        <span className="-m-0.5 mr-0 bg-accent" style={width(busy)} />
                    </div>
                    <div className="mt-1 flex justify-end gap-2 text-ink-2"><dt>{say(T.lost)}</dt><dd className="font-bold">{euro(gap)}</dd></div>
                </div>
            </dl>
        </Picture>
    );
}
