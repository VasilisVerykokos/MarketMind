import { useI18n } from '../../i18n';
import { TOOLS, type ToolKey } from './tools';

/** Advanced's second level. Wraps instead of scrolling sideways, so every tool is in sight on a phone. */
export const ToolMenu: React.FC<{ value: ToolKey; onChange: (key: ToolKey) => void }> = ({ value, onChange }) => {
    const { t } = useI18n();
    return (
        <nav aria-label={t.tools.menu} className="flex flex-wrap gap-1.5">
            {TOOLS.map(key => (
                <button
                    key={key}
                    type="button"
                    aria-current={key === value ? 'page' : undefined}
                    onClick={() => onChange(key)}
                    className={`h-10 rounded-lg px-3 text-sm font-semibold transition-colors sm:px-3.5 sm:text-base ${key === value ? 'bg-accent text-on-accent' : 'text-ink-2 hover:bg-surface hover:text-ink'}`}
                >
                    {t.tools.names[key]}
                </button>
            ))}
        </nav>
    );
};
