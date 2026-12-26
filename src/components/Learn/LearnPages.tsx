import { useI18n } from '../../i18n';
import { WORDS } from './pages';

/** Lessons or word list: the course's two pages, in the style of the Advanced tab's menu. */
export const LearnPages: React.FC<{ current: 'lessons' | 'words'; onOpenLesson: (id: string | null) => void }> = ({ current, onOpenLesson }) => {
    const { t } = useI18n();
    return (
        <nav aria-label={t.learn.pages} className="flex flex-wrap gap-1.5">
            {(['lessons', 'words'] as const).map(page => (
                <button
                    key={page}
                    type="button"
                    aria-current={page === current ? 'page' : undefined}
                    onClick={() => onOpenLesson(page === 'words' ? WORDS : null)}
                    className={`h-11 rounded-lg px-3.5 font-semibold transition-colors ${page === current ? 'bg-accent text-on-accent' : 'text-ink-2 hover:bg-surface hover:text-ink'}`}
                >
                    {t.learn[page]}
                </button>
            ))}
        </nav>
    );
};
