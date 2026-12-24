import type { IndicatorData } from '../../types';
import type { Pin } from '../../utils/pins';
import { RichText } from '../UI/Term';
import { useI18n } from '../../i18n';

/** What the numbers on the chart point at, one plain sentence each. `rows` are the rows the pins were found in. */
export const PinList: React.FC<{ pins: Pin[]; rows: IndicatorData[] }> = ({ pins, rows }) => {
    const { t, fmt, reason } = useI18n();
    if (pins.length === 0) return null;
    const day = (i: number) => fmt.date(rows[i].date);
    const say = (p: Pin): [string, string] =>
        p.kind === 'fall' ? [t.pins.fall, t.pins.fallText(`${fmt.number(Math.abs(p.change), 1)}%`, day(p.from), day(p.index))]
            : p.kind === 'above' ? [t.pins.above, t.pins.aboveText(p.days, day(p.from), day(p.to))]
                : [t.pins.signal(t.indicators[p.signal.indicator as keyof typeof t.indicators].name), t.pins.signalText(reason(p.signal.reason), day(p.index))];
    return (
        <section aria-labelledby="pins-heading">
            <h3 id="pins-heading" className="text-lg font-bold text-ink">{t.pins.heading}</h3>
            <ol className="mt-1 divide-y divide-line">
                {pins.map((p, i) => {
                    const [title, text] = say(p);
                    return (
                        <li key={p.kind} className="grid grid-cols-[28px_minmax(0,1fr)] gap-3 py-2 last:pb-0">
                            <span aria-hidden="true" className="flex h-7 w-7 items-center justify-center rounded-full bg-flag text-sm font-bold text-on-flag">{i + 1}</span>
                            <div>
                                <p className="font-semibold leading-snug text-ink">{title}</p>
                                <p className="text-base leading-snug text-ink-2"><RichText text={text} /></p>
                            </div>
                        </li>
                    );
                })}
            </ol>
        </section>
    );
};
