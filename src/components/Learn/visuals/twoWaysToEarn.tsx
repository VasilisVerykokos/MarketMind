import { useState } from 'react';
import { VISUAL_TEXT } from '../../../learn/visualText';
import { Picture, Slider } from '../visualParts';
import { useEuro, useSay } from '../visualHooks';

const T = VISUAL_TEXT.twoWaysToEarn;
const PAID = 100, LEAST = -40, MOST = 80;
const at = (v: number) => ((v - LEAST) / (MOST - LEAST)) * 100;

export default function TwoWaysToEarn() {
    const say = useSay(), euro = useEuro();
    const [sold, setSold] = useState(110);
    const [dividends, setDividends] = useState(6);
    const fromPrice = sold - PAID, total = fromPrice + dividends;
    const text = total === 0 ? T.even : fromPrice >= 0 ? T.both : total > 0 ? T.saved : T.lost;
    const rows = [[say(T.fromPrice), fromPrice], [say(T.fromDividends), dividends], [say(T.total), total]] as const;
    return (
        <Picture
            result={say(text, { p: euro(Math.abs(fromPrice)), d: euro(dividends), t: euro(Math.abs(total)) })}
            note={say(T.note)}
            controls={
                <div className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
                    <Slider label={say(T.sold)} value={sold} min={60} max={150} onChange={setSold} show={euro(sold)} />
                    <Slider label={say(T.dividends)} value={dividends} min={0} max={30} onChange={setDividends} show={euro(dividends)} />
                </div>
            }
        >
            <dl className="grid gap-3">
                {rows.map(([name, value], i) => (
                    <div key={name} className={i === 2 ? 'border-t border-line pt-3' : ''}>
                        <div className="flex justify-between gap-4 text-ink">
                            <dt className={i === 2 ? 'font-bold' : ''}>{name}</dt>
                            <dd className={`font-bold ${value > 0 ? 'text-up' : value < 0 ? 'text-down' : ''}`}>
                                <span aria-hidden="true">{value > 0 ? '▲ ' : value < 0 ? '▼ ' : ''}</span>{value < 0 ? '−' : value > 0 ? '+' : ''}{euro(Math.abs(value))}
                            </dd>
                        </div>
                        <div aria-hidden="true" className="relative mt-1 h-6">
                            <span className={`absolute inset-y-0 rounded ${value < 0 ? 'bg-down' : 'bg-up'}`} style={{ left: `${at(Math.min(0, value))}%`, width: `${at(Math.abs(value)) - at(0)}%` }} />
                            <span className="absolute -inset-y-1 w-0.5 bg-ink-2" style={{ left: `${at(0)}%` }} />
                        </div>
                    </div>
                ))}
            </dl>
        </Picture>
    );
}
