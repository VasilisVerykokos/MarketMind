import { Upload, Key, List } from 'lucide-react';
import { StockSearch } from '../UI/StockSearch';
import { useI18n, type Lang } from '../../i18n';

interface HeaderProps {
    hasData: boolean;
    onImportClick: () => void;
    onSelectSymbol: (symbol: string, name: string, mic?: string) => void;
    onApiKeyClick: () => void;
    onOpenWatchlist: () => void;
    isLoading?: boolean;
    hasApiKey?: boolean;
}

const LANGS: { key: Lang; label: string; name: string }[] = [
    { key: 'en', label: 'EN', name: 'English' },
    { key: 'el', label: 'ΕΛ', name: 'Ελληνικά' },
];

const iconButton = 'inline-flex h-10 items-center justify-center gap-2 rounded-full px-3 text-sm font-semibold transition-colors';

export const Header: React.FC<HeaderProps> = ({
    hasData,
    onImportClick,
    onSelectSymbol,
    onApiKeyClick,
    onOpenWatchlist,
    isLoading,
    hasApiKey,
}) => {
    const { t, lang, setLang } = useI18n();

    return (
        <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur supports-[backdrop-filter]:bg-surface/85">
            <div className="mx-auto flex max-w-[1320px] flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2.5 sm:px-6">
                <a href="/" className="flex shrink-0 items-center gap-2 rounded-lg" aria-label="MarketMind">
                    <img src="/marketmind.svg" alt="" width={32} height={32} />
                    {/* Icon only on the narrowest phones so the actions fit on the same row */}
                    <span className="hidden text-lg font-extrabold tracking-tight text-ink min-[420px]:inline">MarketMind</span>
                </a>

                {/* The start screen has its own large search, so the header only carries one once a stock is loaded */}
                {hasData && (
                    <div className="order-last w-full sm:order-none sm:w-auto sm:flex-1 sm:max-w-sm">
                        <StockSearch onSelectSymbol={onSelectSymbol} isLoading={isLoading} focusShortcut />
                    </div>
                )}

                {/* Words from 1024px, where the row has room beside the search; icons with names below that */}
                <div className="ml-auto flex items-center gap-1.5">
                    <button
                        type="button"
                        onClick={onOpenWatchlist}
                        title={t.header.openWatchlist}
                        className={`${iconButton} min-w-10 px-2.5 text-ink-2 hover:bg-surface-2 hover:text-ink`}
                    >
                        <List size={20} aria-hidden="true" />
                        <span className="sr-only whitespace-nowrap lg:not-sr-only">{t.header.watchlistButton}</span>
                    </button>

                    <button
                        type="button"
                        onClick={onApiKeyClick}
                        aria-label={hasApiKey ? t.header.apiKeySaved : undefined}
                        title={hasApiKey ? t.header.apiKeySavedTitle : t.header.apiKeyMissingTitle}
                        className={`${iconButton} min-w-10 px-2.5 ${hasApiKey
                            ? 'text-ink-2 hover:bg-surface-2 hover:text-ink'
                            : 'bg-accent/10 text-accent-ink hover:bg-accent/15'
                            }`}
                    >
                        <Key size={18} aria-hidden="true" />
                        {/* A missing key is named from 640px on the start screen, where first-time users need it */}
                        <span className={`sr-only whitespace-nowrap lg:not-sr-only ${!hasApiKey && !hasData ? 'sm:not-sr-only' : ''}`}>
                            {hasApiKey ? t.header.apiKeyButton : t.header.addApiKey}
                        </span>
                    </button>

                    <div role="group" aria-label={t.header.language} className="flex rounded-full bg-surface-2 p-0.5">
                        {LANGS.map(l => (
                            <button
                                key={l.key}
                                type="button"
                                lang={l.key}
                                aria-pressed={lang === l.key}
                                aria-label={l.name}
                                onClick={() => setLang(l.key)}
                                className={`h-9 min-w-[40px] rounded-full px-2.5 text-[13px] font-bold transition-colors ${lang === l.key ? 'bg-surface text-ink shadow-card' : 'text-ink-2 hover:text-ink'
                                    }`}
                            >
                                {l.label}
                            </button>
                        ))}
                    </div>

                    <button
                        type="button"
                        onClick={onImportClick}
                        title={t.header.importTitle}
                        className={`${iconButton} bg-ink px-4 text-bg hover:bg-ink/85`}
                    >
                        <Upload size={17} aria-hidden="true" />
                        <span className="hidden whitespace-nowrap sm:inline">{t.header.importCsv}</span>
                        <span className="sr-only sm:hidden">{t.header.importCsv}</span>
                    </button>
                </div>
            </div>
        </header>
    );
};
