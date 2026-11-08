import { useRef } from 'react';
import { useI18n } from '../../i18n';
import { TABS, tabId, panelId, type TabKey } from './tabs';

/** Pill segmented control following the WAI-ARIA tabs pattern (arrow keys move between tabs). */
export const TabBar: React.FC<{ value: TabKey; onChange: (key: TabKey) => void }> = ({ value, onChange }) => {
    const { t } = useI18n();
    const refs = useRef<Record<TabKey, HTMLButtonElement | null>>({ overview: null, signals: null, advanced: null });

    const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
        const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        const target = e.key === 'Home' ? 0 : e.key === 'End' ? TABS.length - 1 : step ? (index + step + TABS.length) % TABS.length : -1;
        if (target < 0) return;
        e.preventDefault();
        onChange(TABS[target]);
        refs.current[TABS[target]]?.focus();
    };

    return (
        <div role="tablist" aria-label={t.tabs.label} className="flex w-full rounded-full bg-surface-2 p-1 sm:inline-flex sm:w-auto">
            {TABS.map((key, i) => {
                const active = key === value;
                return (
                    <button
                        key={key}
                        ref={el => { refs.current[key] = el; }}
                        id={tabId(key)}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        aria-controls={active ? panelId(key) : undefined} // only the open tab's panel is rendered
                        tabIndex={active ? 0 : -1}
                        onClick={() => onChange(key)}
                        onKeyDown={e => handleKeyDown(e, i)}
                        className={`min-w-0 flex-auto rounded-full px-3 py-2 text-sm font-semibold leading-tight transition-colors sm:flex-none sm:whitespace-nowrap sm:px-5 ${active ? 'bg-surface text-ink shadow-card' : 'text-ink-2 hover:text-ink'
                            }`}
                    >
                        {t.tabs[key]}
                    </button>
                );
            })}
        </div>
    );
};
