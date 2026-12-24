import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { LESSONS } from '../../learn/content';
import { clearProgress, nextUp, type Progress } from '../../learn/progress';
import { UNITS } from '../../learn/types';
import { useI18n } from '../../i18n';
import { LearnPages } from './LearnPages';

interface CourseHomeProps {
    progress: Progress;
    onProgress: (p: Progress) => void;
    onOpenLesson: (id: string | null) => void;
    /** The address named a lesson that isn't in the course. */
    unknown: boolean;
}

export const CourseHome: React.FC<CourseHomeProps> = ({ progress, onProgress, onOpenLesson, unknown }) => {
    const { t, lang } = useI18n();
    const isDone = (id: string) => progress.done.includes(id);
    const doneCount = LESSONS.filter(l => isDone(l.id)).length;
    const next = LESSONS.find(l => l.id === nextUp(LESSONS.map(x => x.id), progress));
    const begun = doneCount > 0 || LESSONS.some(l => l.id === progress.last);

    return (
        <div className="grid gap-5 lg:gap-6">
            <LearnPages current="lessons" onOpenLesson={onOpenLesson} />
            {unknown && <p role="status" className="font-semibold text-ink">{t.learn.unknown}</p>}

            <section aria-labelledby="learn-heading" className="on-menu rounded-card bg-menu p-6 text-menu-ink sm:p-8">
                <h1 id="learn-heading" tabIndex={-1} className="max-w-[20ch] text-[30px] font-extrabold leading-[1.1] text-white focus:outline-none sm:text-[40px]">{t.learn.heading}</h1>
                <p className="mt-3 max-w-[62ch]">{next ? t.learn.intro(LESSONS.length) : t.learn.allDone}</p>
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                    {next && (
                        <button
                            type="button"
                            onClick={() => onOpenLesson(next.id)}
                            className="inline-flex min-h-14 items-center gap-2 rounded-lg bg-menu-on px-6 py-2 text-left font-bold text-menu-on-ink transition-opacity hover:opacity-90 max-sm:w-full max-sm:justify-between"
                        >
                            {begun ? t.learn.continue(next.title[lang]) : t.learn.start(next.title[lang])}
                            <ArrowRight size={18} aria-hidden="true" className="shrink-0" />
                        </button>
                    )}
                    <p className="font-semibold text-white">{t.learn.doneCount(doneCount, LESSONS.length)}</p>
                </div>
            </section>

            <div className="rounded-card bg-surface shadow-card">
                <p className="px-4 py-4 text-ink-2 sm:px-6">{t.learn.order}</p>
                {UNITS.map(unit => (
                    <section key={unit} aria-labelledby={`unit-${unit}`} className="grid border-t border-line px-4 pt-5 sm:px-6 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-x-8 lg:py-3">
                        <h2 id={`unit-${unit}`} className="text-xl font-extrabold text-ink lg:pt-3">{t.learn.units[unit]}</h2>
                        <ol className="divide-y divide-line">
                            {LESSONS.map((l, i) => l.unit === unit && (
                                <li key={l.id}>
                                    <button
                                        type="button"
                                        onClick={() => onOpenLesson(l.id)}
                                        className="group -mx-2 grid w-[calc(100%+1rem)] grid-cols-[28px_minmax(0,1fr)] gap-x-2 rounded-lg px-2 py-3 text-left transition-colors hover:bg-surface-2 sm:grid-cols-[28px_minmax(0,1fr)_auto]"
                                    >
                                        <span className="font-semibold text-ink-3">{i + 1}</span>
                                        <span>
                                            <span className="block font-bold text-ink group-hover:text-accent-ink">{l.title[lang]}</span>
                                            <span className="mt-0.5 block max-w-[62ch] text-ink-2">{l.summary[lang]}</span>
                                        </span>
                                        <span className="flex items-baseline gap-3 text-sm text-ink-3 max-sm:col-start-2 max-sm:mt-1 sm:flex-col sm:items-end sm:gap-0.5">
                                            {t.learn.minutes(l.minutes)}
                                            {isDone(l.id) && (
                                                <span className="flex items-center gap-1 font-semibold text-accent-ink"><Check size={15} aria-hidden="true" />{t.learn.done}</span>
                                            )}
                                        </span>
                                    </button>
                                </li>
                            ))}
                        </ol>
                    </section>
                ))}
                {begun && <StartOver onStartOver={() => onProgress(clearProgress())} />}
            </div>
        </div>
    );
};

/** Asks in place before the finished marks are cleared. */
const StartOver: React.FC<{ onStartOver: () => void }> = ({ onStartOver }) => {
    const { t } = useI18n();
    const [asks, setAsks] = useState(false);
    const keep = useRef<HTMLButtonElement>(null);
    const start = useRef<HTMLButtonElement>(null);
    const asked = useRef(false);
    useEffect(() => {
        if (asks) keep.current?.focus();
        else if (asked.current) start.current?.focus();
        asked.current = asks;
    }, [asks]);
    const button = 'min-h-11 rounded-lg px-4 py-2 font-semibold transition-colors';
    return (
        <div className="border-t border-line px-4 py-4 sm:px-6">
            {asks ? (
                <div role="group" aria-labelledby="start-over-ask">
                    <p id="start-over-ask" className="text-ink">{t.learn.startOverAsk}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                        <button ref={keep} type="button" onClick={() => setAsks(false)} className={`${button} bg-accent text-on-accent hover:opacity-90`}>{t.learn.startOverNo}</button>
                        <button
                            type="button"
                            onClick={() => {
                                onStartOver();
                                window.scrollTo(0, 0);
                                document.getElementById('learn-heading')?.focus({ preventScroll: true });
                            }}
                            className={`${button} border border-line text-ink hover:bg-surface-2`}
                        >
                            {t.learn.startOverYes}
                        </button>
                    </div>
                </div>
            ) : (
                <button ref={start} type="button" onClick={() => setAsks(true)} className="min-h-11 font-semibold text-accent-ink hover:underline">{t.learn.startOver}</button>
            )}
        </div>
    );
};
