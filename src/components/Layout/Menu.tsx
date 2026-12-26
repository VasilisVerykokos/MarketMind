import { Key, List, Upload } from 'lucide-react';
import { useI18n, type Lang } from '../../i18n';
import { readProgress } from '../../learn/progress';
import { TABS, TAB_ICONS, type TabKey } from './tabs';

interface MenuProps {
    tab: TabKey;
    onTab: (key: TabKey) => void;
    onOpenWatchlist: () => void;
    onApiKeyClick: () => void;
    onImportClick: () => void;
    hasApiKey: boolean;
}

const LANGS: { key: Lang; label: string; name: string }[] = [
    { key: 'en', label: 'EN', name: 'English' },
    { key: 'el', label: 'ΕΛ', name: 'Ελληνικά' },
];

const LanguageSwitch: React.FC = () => {
    const { t, lang, setLang } = useI18n();
    return (
        <div role="group" aria-label={t.header.language} className="flex w-fit gap-0.5 rounded-lg bg-menu-2 p-0.5">
            {LANGS.map(l => (
                <button
                    key={l.key}
                    type="button"
                    lang={l.key}
                    aria-pressed={lang === l.key}
                    aria-label={l.name}
                    onClick={() => setLang(l.key)}
                    className={`h-9 min-w-10 rounded-md px-2 text-sm font-bold transition-colors ${lang === l.key ? 'bg-menu-on text-menu-on-ink' : 'text-menu-ink hover:text-white'}`}
                >
                    {l.label}
                </button>
            ))}
        </div>
    );
};

/** Watchlist, API key and Import: words in the side menu, icons with spoken names on the phone bar. */
const useActions = ({ onOpenWatchlist, onApiKeyClick, onImportClick, hasApiKey }: MenuProps) => {
    const { t } = useI18n();
    return [
        { label: t.header.watchlistButton, title: t.header.openWatchlist, Icon: List, onClick: onOpenWatchlist, stress: false },
        {
            label: hasApiKey ? t.header.apiKeyButton : t.header.addApiKey, name: hasApiKey ? t.header.apiKeySaved : undefined,
            title: hasApiKey ? t.header.apiKeySavedTitle : t.header.apiKeyMissingTitle, Icon: Key, onClick: onApiKeyClick, stress: !hasApiKey,
        },
        { label: t.header.importCsv, title: t.header.importTitle, Icon: Upload, onClick: onImportClick, stress: false },
    ];
};

/** From 1024px: the whole menu in one column. */
export const SideMenu: React.FC<MenuProps & { onFirstLesson: () => void }> = props => {
    const { t } = useI18n();
    const actions = useActions(props);
    return (
        <header className="on-menu sticky top-0 hidden h-screen w-[232px] shrink-0 flex-col gap-7 overflow-y-auto bg-menu px-4 py-6 text-menu-ink lg:flex">
            <a href="/" className="rounded-lg px-3.5 text-xl font-extrabold text-white">MarketMind</a>
            <nav aria-label={t.tabs.label} className="grid gap-1">
                {TABS.map(key => {
                    const Icon = TAB_ICONS[key];
                    const active = key === props.tab;
                    return (
                        <button
                            key={key}
                            type="button"
                            aria-current={active ? 'page' : undefined}
                            onClick={() => props.onTab(key)}
                            className={`flex min-h-12 items-center gap-3 rounded-lg px-3.5 py-2 text-left font-semibold leading-tight transition-colors ${active ? 'bg-menu-on text-menu-on-ink' : 'hover:bg-menu-2 hover:text-white'}`}
                        >
                            <Icon size={20} aria-hidden="true" className="shrink-0" />
                            {t.tabs[key]}
                        </button>
                    );
                })}
            </nav>
            {props.tab !== 'learn' && readProgress().done.length === 0 && (
                <button type="button" onClick={props.onFirstLesson} className="rounded-lg bg-menu-2 p-3.5 text-left text-white transition-opacity hover:opacity-90">
                    <span className="block font-bold">{t.learn.newHere}</span>
                    <span className="mt-0.5 block text-sm">{t.learn.firstLesson}</span>
                </button>
            )}
            <div className="mt-auto grid gap-1">
                {actions.map(({ label, name, title, Icon, onClick, stress }) => (
                    <button
                        key={title}
                        type="button"
                        onClick={onClick}
                        aria-label={name}
                        title={title}
                        className={`flex min-h-11 items-center gap-3 rounded-lg px-3.5 py-1.5 text-left text-sm font-semibold transition-colors hover:bg-menu-2 hover:text-white ${stress ? 'text-white ring-1 ring-inset ring-menu-ink/40' : ''}`}
                    >
                        <Icon size={18} aria-hidden="true" className="shrink-0" />
                        {label}
                    </button>
                ))}
                <div className="mt-3 px-3.5"><LanguageSwitch /></div>
            </div>
        </header>
    );
};

/** Below 1024px: name, language and the three actions in one row at the top of the page. */
export const PhoneHeader: React.FC<MenuProps> = props => {
    const actions = useActions(props);
    return (
        <header className="on-menu flex items-center gap-1 bg-menu px-4 py-2 text-menu-ink sm:px-6 lg:hidden">
            <a href="/" className="mr-auto rounded-lg text-lg font-extrabold text-white">MarketMind</a>
            {actions.map(({ label, name, title, Icon, onClick, stress }) => (
                <button
                    key={title}
                    type="button"
                    onClick={onClick}
                    aria-label={name ?? label}
                    title={title}
                    className={`flex h-10 w-10 items-center justify-center rounded-lg transition-colors hover:bg-menu-2 hover:text-white ${stress ? 'text-white ring-1 ring-inset ring-menu-ink/40' : ''}`}
                >
                    <Icon size={20} aria-hidden="true" />
                </button>
            ))}
            <div className="ml-1"><LanguageSwitch /></div>
        </header>
    );
};

/** Below 1024px: the four main places, always within thumb reach. */
export const BottomBar: React.FC<Pick<MenuProps, 'tab' | 'onTab'>> = ({ tab, onTab }) => {
    const { t } = useI18n();
    return (
        // flex-auto items: each takes the room its word needs, so "Για προχωρημένους" stays on one line at 390px
        <nav aria-label={t.tabs.label} className="on-menu fixed inset-x-0 bottom-0 z-40 flex gap-0.5 bg-menu px-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))] pt-1.5 text-menu-ink sm:px-6 lg:hidden">
            {TABS.map(key => {
                const Icon = TAB_ICONS[key];
                const active = key === tab;
                return (
                    <button
                        key={key}
                        type="button"
                        aria-current={active ? 'page' : undefined}
                        onClick={() => onTab(key)}
                        className={`flex min-h-[52px] flex-auto flex-col items-center justify-center gap-0.5 rounded-lg px-1 text-center text-xs font-semibold leading-tight transition-colors ${active ? 'bg-menu-on text-menu-on-ink' : 'hover:text-white'}`}
                    >
                        <Icon size={20} aria-hidden="true" />
                        {t.tabs[key]}
                    </button>
                );
            })}
        </nav>
    );
};
