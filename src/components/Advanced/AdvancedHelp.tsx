import { ChevronDown } from 'lucide-react';
import { indicatorGroups } from '../UI/indicatorGroups';
import { RECORD_HORIZON } from '../../utils/read';
import { useI18n } from '../../i18n';

/** The same explanations the chips and stat cards carry as hover tooltips, readable by touch, keyboard and screen readers. */
export const AdvancedHelp: React.FC = () => {
    const { t } = useI18n();
    const a = t.advanced;
    const s = a.stats;
    const stats: [string, string][] = [
        [s.range, s.rangeHelp],
        [s.volatility, s.volatilityHelp],
        [s.hitRate(RECORD_HORIZON), s.hitHelp(RECORD_HORIZON)],
    ];
    const indicators: [string, string][] = [
        ...indicatorGroups(a.chips).flatMap(g => g.items).map(({ key, label }): [string, string] => [label, a.legend[key]]),
        [`PMO ${a.methodA}`, a.methodATitle],
        [`PMO ${a.methodB}`, a.methodBTitle],
    ];

    return (
        <details className="group rounded-2xl bg-surface shadow-card">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 px-4 py-2 text-sm font-semibold text-accent-ink [&::-webkit-details-marker]:hidden">
                {a.helpTitle}
                <ChevronDown size={18} aria-hidden="true" className="shrink-0 transition-transform group-open:rotate-180" />
            </summary>
            <div className="grid gap-x-8 gap-y-5 px-4 pb-4 md:grid-cols-2">
                {([[a.helpIndicators, indicators], [a.helpStats, stats]] as const).map(([heading, items]) => (
                    <div key={heading}>
                        <h3 className="text-sm font-bold text-ink">{heading}</h3>
                        <dl className="mt-2 grid gap-2.5">
                            {items.map(([term, text]) => (
                                <div key={term}>
                                    <dt className="text-[13px] font-semibold text-ink">{term}</dt>
                                    <dd className="max-w-prose text-[13px] text-ink-2">{text}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                ))}
            </div>
        </details>
    );
};
