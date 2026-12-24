import { useId, useState } from 'react';
import { Search } from 'lucide-react';
import { LESSONS } from '../../learn/content';
import { GLOSSARY } from '../../learn/glossary';
import { plain } from '../../learn/search';
import { useI18n } from '../../i18n';
import { LearnPages } from './LearnPages';

export const WordList: React.FC<{ onOpenLesson: (id: string | null) => void }> = ({ onOpenLesson }) => {
    const { t, lang } = useI18n();
    const [query, setQuery] = useState('');
    const inputId = useId();
    const wanted = plain(query.trim());
    const found = GLOSSARY
        .filter(g => plain(`${g.term.en} ${g.term.el} ${g.short[lang]}`).includes(wanted))
        // Words whose name matches come before words that only mention it
        .map(g => ({ g, inName: plain(`${g.term.en} ${g.term.el}`).includes(wanted) }))
        .sort((a, b) => Number(b.inName) - Number(a.inName) || a.g.term[lang].localeCompare(b.g.term[lang], lang))
        .map(x => x.g);

    return (
        <div className="grid gap-5 lg:gap-6">
            <LearnPages current="words" onOpenLesson={onOpenLesson} />
            <section aria-labelledby="learn-heading" className="rounded-card bg-surface shadow-card">
                <div className="px-4 pb-5 pt-5 sm:px-6 sm:pt-6">
                    <h1 id="learn-heading" tabIndex={-1} className="text-2xl font-extrabold text-ink focus:outline-none">{t.learn.words}</h1>
                    <label htmlFor={inputId} className="mt-1 block text-ink-2">{t.learn.searchHint}</label>
                    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                        <div className="relative w-full max-w-md">
                            <Search size={18} aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-3" />
                            <input
                                id={inputId}
                                type="search"
                                value={query}
                                onChange={e => setQuery(e.target.value)}
                                placeholder={t.learn.search}
                                autoComplete="off"
                                className="h-12 w-full rounded-lg border border-field bg-surface pl-11 pr-3 text-ink placeholder:text-ink-3"
                            />
                        </div>
                        <p role="status" className="text-sm text-ink-3">{t.learn.found(found.length)}</p>
                    </div>
                </div>
                <dl>
                    {found.map(g => {
                        const lesson = LESSONS.find(l => l.id === g.lesson);
                        return (
                            <div key={g.id} className="grid gap-x-8 gap-y-1 border-t border-line px-4 py-4 sm:px-6 lg:grid-cols-[280px_minmax(0,1fr)]">
                                <dt className="font-bold text-ink">{g.term[lang]}</dt>
                                <dd className="max-w-[68ch] text-ink-2">
                                    {g.short[lang]}
                                    {lesson && (
                                        <button type="button" onClick={() => onOpenLesson(lesson.id)} className="mt-1 block min-h-8 text-left text-sm font-semibold text-accent-ink hover:underline">
                                            {t.learn.openLesson(lesson.title[lang])}
                                        </button>
                                    )}
                                </dd>
                            </div>
                        );
                    })}
                </dl>
            </section>
        </div>
    );
};
