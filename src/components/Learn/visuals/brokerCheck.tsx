import { useState } from 'react';
import { Check, X } from 'lucide-react';
import { VISUAL_TEXT } from '../../../learn/visualText';
import { useI18n } from '../../../i18n';
import { Button, Buttons, Picture } from '../visualParts';
import { useSay } from '../visualHooks';

const T = VISUAL_TEXT.brokerCheck;
const STEPS = ['name', 'licence', 'web', 'phone'] as const;

export default function BrokerCheck() {
    const { t } = useI18n();
    const say = useSay();
    const [step, setStep] = useState(0);
    const firm = say(T.firm), licence = say(T.licence), phone = '+30 210 000 0000';
    const rows = [
        { key: 'name', message: firm, list: firm },
        { key: 'licence', message: licence, list: licence },
        { key: 'web', message: 'madeup-harbour-invest.example', list: 'madeup-harbour.example' },
        { key: 'phone', message: phone, list: phone },
    ] as const;
    return (
        <Picture
            result={step === 0 ? say(T.start) : say(T.says[STEPS[step - 1]])}
            note={say(T.note)}
            controls={
                <Buttons>
                    {/* Its own line on a phone, where some of its names are too long to share one */}
                    <div className="max-sm:w-full"><Button main off={step === STEPS.length} onClick={() => setStep(s => s + 1)}>{say(T.next[STEPS[Math.min(step, STEPS.length - 1)]])}</Button></div>
                    <Button off={step === 0} onClick={() => setStep(0)}>{t.learn.visual.startOver}</Button>
                </Buttons>
            }
        >
            <div role="group" aria-label={say(T.table)} className="divide-y divide-line rounded-card bg-surface px-4 shadow-card">
                {rows.map(({ key, message, list }, i) => {
                    // The list is opened in step 2, so the name's own row is compared then
                    const checked = step >= Math.max(2, i + 1), now = step === i + 1, same = message === list;
                    return (
                        <dl key={key} className={`grid gap-x-6 gap-y-1 py-3 sm:min-h-[92px] sm:grid-cols-[110px_minmax(0,1fr)_minmax(0,1fr)] ${now ? '-mx-4 bg-surface-2 px-4' : ''}`}>
                            <dt className="font-bold text-ink">{say(T.rows[key])}</dt>
                            <dd className="min-w-0 text-ink [overflow-wrap:anywhere]"><span className="block text-sm text-ink-3">{say(T.message)}</span>{message}</dd>
                            <dd className="min-h-[70px] min-w-0 text-ink [overflow-wrap:anywhere]">
                                <span className="block text-sm text-ink-3">{say(T.list)}</span>
                                {checked ? (
                                    <>
                                        {list}
                                        <span className={`flex items-center gap-1 text-sm font-bold ${same ? 'text-accent-ink' : 'text-flag-ink'}`}>
                                            {same ? <Check size={16} aria-hidden="true" /> : <X size={16} aria-hidden="true" />}{say(same ? T.same : T.differs)}
                                        </span>
                                    </>
                                ) : <span className="text-ink-3">{say(T.hidden)}</span>}
                            </dd>
                        </dl>
                    );
                })}
            </div>
        </Picture>
    );
}
