import { Fragment, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check as Tick, X } from 'lucide-react';
import { LESSONS } from '../../learn/content';
import type { Check, Lesson } from '../../learn/types';
import type { Progress } from '../../learn/progress';
import { useI18n } from '../../i18n';
import { LazyPage } from '../UI/LazyPage';
import { RichText } from '../UI/Term';
import { VISUALS } from './visuals';
import type { LearnTabProps } from './LearnTab';

interface LessonViewProps extends Omit<LearnTabProps, 'lesson'> {
    lesson: Lesson;
    progress: Progress;
    onProgress: (change: (p: Progress) => Progress) => void;
}

/** One screen at a time: the steps, then the questions, then the takeaway. Reaching the last screen finishes the lesson. */
export const LessonView: React.FC<LessonViewProps> = ({ lesson, progress, onProgress, onOpenLesson, onOpenTab }) => {
    const { t, lang } = useI18n();
    const { steps, checks } = lesson;
    const last = steps.length + checks.length;
    const [screen, setScreen] = useState(() => (progress.last === lesson.id ? Math.min(progress.step, last) : 0));
    const index = LESSONS.indexOf(lesson);
    const next = LESSONS[index + 1];

    useEffect(() => {
        onProgress(p => ({
            done: screen === last && !p.done.includes(lesson.id) ? [...p.done, lesson.id] : p.done,
            last: lesson.id,
            step: screen,
        }));
        // eslint-disable-next-line react-hooks/exhaustive-deps -- saves when the screen changes; onProgress is a new function on every render
    }, [screen, last, lesson.id]);

    // Next replaces the text above it, so the reader (and a screen reader) is taken to the new screen's heading
    const moved = useRef(false);
    const heading = useRef<HTMLHeadingElement>(null);
    const go = (to: number) => {
        moved.current = true;
        setScreen(to);
    };
    useEffect(() => {
        if (!moved.current) return;
        window.scrollTo(0, 0);
        heading.current?.focus({ preventScroll: true });
    }, [screen]);

    const step = steps[screen];
    const check = checks[screen - steps.length];
    const Visual = step?.visual && VISUALS[step.visual];
    const h2 = 'text-2xl font-extrabold text-ink focus:outline-none';
    const names = [...steps.map(s => s.heading[lang]), ...checks.map((_, i) => t.learn.question + (checks.length > 1 ? ` ${i + 1}` : '')), t.learn.remember];

    return (
        <div>
            <button type="button" onClick={() => onOpenLesson(null)} className="-ml-1 inline-flex min-h-11 items-center gap-1.5 rounded-lg px-1 font-semibold text-accent-ink hover:underline">
                <ArrowLeft size={18} aria-hidden="true" />{t.learn.lessons}
            </button>
            <h1 id="learn-heading" tabIndex={-1} className="mt-1 max-w-[30ch] text-[26px] font-extrabold leading-tight text-ink focus:outline-none sm:text-[34px]">
                {index + 1}. {lesson.title[lang]}
            </h1>

            <div className="mt-4 grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_260px] xl:gap-8">
                <section aria-labelledby="screen-heading" className="min-w-0 rounded-card bg-surface shadow-card">
                    <div className="px-4 pt-5 sm:px-8 sm:pt-7">
                        <h2 ref={heading} id="screen-heading" tabIndex={-1} className={h2}>{names[screen]}<span className="sr-only">, {t.learn.step(screen + 1, last + 1)}</span></h2>
                    </div>

                    {step && (
                        <>
                            <div className="grid max-w-[calc(66ch+4rem)] gap-4 px-4 pt-3 text-ink-2 sm:px-8 sm:text-lg">
                                {step.body[lang].split('\n\n').map((p, i) => <p key={i}><RichText text={p} /></p>)}
                            </div>
                            {Visual && (
                                <div className="mt-6 border-y border-line bg-surface-2/50 px-4 py-5 sm:px-8 sm:py-6">
                                    <LazyPage><Visual /></LazyPage>
                                </div>
                            )}
                        </>
                    )}
                    {check && <Question key={screen} check={check} />}
                    {screen === last && (
                        <div className="px-4 pt-3 sm:px-8">
                            <p className="max-w-[40ch] text-xl font-semibold leading-snug text-ink sm:text-[24px]">{lesson.takeaway[lang]}</p>
                            <p role="status" className="mt-4 flex items-center gap-1.5 text-ink-2">
                                <Tick size={18} aria-hidden="true" className="text-accent-ink" />
                                {t.learn.doneCount(LESSONS.filter(l => progress.done.includes(l.id)).length, LESSONS.length)}
                            </p>
                            {lesson.tryIt && (
                                <div className="mt-6">
                                    <h3 className="text-lg font-bold text-ink">{t.learn.tryIt}</h3>
                                    <button type="button" onClick={() => onOpenTab(lesson.tryIt!.tab)} className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-lg border border-line px-4 py-2 text-left font-semibold text-accent-ink transition-colors hover:bg-surface-2">
                                        {lesson.tryIt.label[lang]}
                                        <ArrowRight size={18} aria-hidden="true" className="shrink-0" />
                                    </button>
                                </div>
                            )}
                            <h3 className="mt-6 text-lg font-bold text-ink">{t.learn.sources}</h3>
                            <ul className="mt-1 grid gap-1">
                                {lesson.sources.map(s => (
                                    <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer" className="inline-block min-h-6 text-base text-accent-ink underline [overflow-wrap:anywhere]">{s.label}</a></li>
                                ))}
                            </ul>
                        </div>
                    )}

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 px-4 pb-5 sm:px-8 sm:pb-7">
                        {screen > 0 ? (
                            <button type="button" onClick={() => go(screen - 1)} className="min-h-12 rounded-lg border border-line px-5 font-semibold text-ink transition-colors hover:bg-surface-2">{t.learn.back}</button>
                        ) : <span />}
                        {/* The heading already says it to screen readers, and the route on the right shows it on wide screens */}
                        <span aria-hidden="true" className="text-sm text-ink-3 xl:hidden">{t.learn.step(screen + 1, last + 1)}</span>
                        {screen < last ? (
                            <button type="button" onClick={() => go(screen + 1)} className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-accent px-5 font-bold sm:px-7 text-on-accent transition-opacity hover:opacity-90">
                                {t.learn.next}<ArrowRight size={18} aria-hidden="true" />
                            </button>
                        ) : (
                            <button type="button" onClick={() => onOpenLesson(next?.id ?? null)} className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-accent px-6 py-2 text-left font-bold text-on-accent transition-opacity hover:opacity-90">
                                {next ? `${t.learn.nextLesson}: ${next.title[lang]}` : t.learn.lessons}
                                <ArrowRight size={18} aria-hidden="true" className="shrink-0" />
                            </button>
                        )}
                    </div>
                </section>

                {/* The step count says enough on smaller screens; here there is room for the whole route */}
                <nav aria-label={t.learn.inLesson} className="hidden xl:block">
                    <h2 className="font-bold text-ink">{t.learn.inLesson}</h2>
                    <ol className="mt-2 grid gap-0.5">
                        {names.map((name, i) => (
                            <li key={i}>
                                <button
                                    type="button"
                                    onClick={() => go(i)}
                                    aria-current={i === screen ? 'step' : undefined}
                                    className={`grid min-h-10 w-full grid-cols-[20px_minmax(0,1fr)] gap-2 rounded-lg px-2.5 py-2 text-left text-sm transition-colors ${i === screen ? 'bg-surface font-bold text-ink shadow-card' : 'text-ink-2 hover:bg-surface hover:text-ink'}`}
                                >
                                    <span>{i + 1}</span><span>{name}</span>
                                </button>
                            </li>
                        ))}
                    </ol>
                </nav>
            </div>
        </div>
    );
};

/** Every answer explains itself when tapped. Nothing is counted, and any number can be opened. */
const Question: React.FC<{ check: Check }> = ({ check }) => {
    const { t, lang } = useI18n();
    const [picked, setPicked] = useState<number[]>([]);
    return (
        <div className="max-w-[calc(66ch+4rem)] px-4 pt-3 sm:px-8">
            <p id="question" className="text-lg font-semibold text-ink sm:text-xl">{check.question[lang]}</p>
            <p className="mt-1 text-base text-ink-3">{t.learn.pickOne}</p>
            <ul aria-labelledby="question" className="mt-4 grid gap-2.5">
                {check.options.map((o, i) => {
                    const open = picked.includes(i);
                    const Icon = o.correct ? Tick : X;
                    return (
                        <li key={i} className={`rounded-lg border transition-colors ${open && o.correct ? 'border-accent-ink' : 'border-field'}`}>
                            <button
                                type="button"
                                aria-expanded={open}
                                onClick={() => setPicked(p => (p.includes(i) ? p : [...p, i]))}
                                className="flex min-h-12 w-full items-center gap-3 rounded-lg px-4 py-3 text-left font-semibold text-ink transition-colors hover:bg-surface-2"
                            >
                                <span aria-hidden="true" className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border ${open ? (o.correct ? 'border-accent bg-accent text-on-accent' : 'border-ink-3 text-ink-3') : 'border-ink-3/60'}`}>
                                    {open && <Icon size={16} strokeWidth={2.5} />}
                                </span>
                                {o.text[lang]}
                            </button>
                            {/* Always in the page, so a screen reader hears the explanation arrive */}
                            <div aria-live="polite">
                                {open && (
                                    <p className="pb-4 pl-[52px] pr-4 text-ink-2">
                                        {!o.correct && <Fragment><span className="font-semibold text-ink">{t.learn.notThis}.</span> </Fragment>}
                                        {o.why[lang]}
                                    </p>
                                )}
                            </div>
                        </li>
                    );
                })}
            </ul>
            <button
                type="button"
                onClick={() => setPicked([])}
                className={`mt-3 min-h-11 font-semibold text-accent-ink hover:underline ${picked.length ? '' : 'invisible'}`}
            >
                {t.learn.tryAgain}
            </button>
        </div>
    );
};
