import { useRef, useState } from 'react';
import { Upload, Check, ArrowRight } from 'lucide-react';
import { useI18n } from '../../i18n';
import { Tally } from '../Overview/ReadCard';
import { IndicatorCard } from '../Overview/IndicatorCard';
import { StockSearch } from './StockSearch';

interface EmptyStateProps {
    /** Receives any dropped or chosen file; the caller validates the type. */
    onFileSelect: (file: File) => void;
    onTrySample: () => void;
    onSelectSymbol: (symbol: string, name: string, mic?: string) => void;
    isLoading: boolean;
}

/** A sample of what MarketMind shows, built from the real read card's parts so the first impression teaches the same reading: evidence first, count second. */
const Preview: React.FC = () => {
    const { t } = useI18n();
    return (
        // inert: a picture of the product, so its card can't be focused or clicked
        <div inert className="relative select-none rounded-[24px] bg-surface p-5 shadow-card">
            <span className="absolute right-4 top-4 rounded-full bg-surface-2 px-2.5 py-0.5 text-xs font-semibold text-ink-3">{t.empty.example}</span>
            <p className="max-w-[24ch] pr-20 text-xl font-extrabold leading-tight tracking-tight text-ink">{t.read.headline('little', false)}</p>
            <p className="mt-2 flex items-baseline gap-2 font-bold text-ink-2">
                {/* Muted like the real card: the headline says the read tells you little */}
                <span className="text-[13px] text-ink-3">▲</span>{t.read.count('leanBullish', 3, 1)}
            </p>
            <div className="mt-3">
                <Tally read={{ up: 3, neutral: 2, down: 1 }} muted />
            </div>
            {/* The page's ground behind the card, as on Overview */}
            <div className="mt-4 rounded-2xl bg-bg p-2">
                <IndicatorCard
                    indicator="sma"
                    family="trend"
                    stance={{ key: 'sma', stance: 'buy', signal: null, sessionsAgo: 3 }}
                    why={t.why.sma.buy(t.common.ago(3, false))}
                    record={{ hits: 22, scored: 45, baseline: 0.53, enough: true }}
                    selected={false}
                    onSelect={() => { }}
                />
            </div>
        </div>
    );
};

export const EmptyState: React.FC<EmptyStateProps> = ({ onFileSelect, onTrySample, onSelectSymbol, isLoading }) => {
    const { t } = useI18n();
    const inputRef = useRef<HTMLInputElement>(null);
    const [isDragOver, setIsDragOver] = useState(false);

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(false);
        const file = e.dataTransfer.files[0];
        if (file) onFileSelect(file);
    };

    return (
        // Phones: hero, then the example, then CSV, so the example isn't ~800px down. Desktop: the example spans the right column.
        <div className="mx-auto grid w-full max-w-[1120px] gap-8 py-10 lg:grid-cols-[1.1fr_1fr] lg:gap-x-14 lg:gap-y-8 lg:py-16">
            <div className="lg:self-end">
                <h1 className="max-w-[16ch] text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl">{t.empty.title}</h1>
                <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-ink-2">{t.empty.body}</p>

                {/* The two quickest ways in, side by side: a real stock, or no setup at all */}
                {/* Wraps instead of squeezing: the longer Greek button drops below rather than crushing the search to ~250px */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                    <div className="min-w-[min(100%,18rem)] flex-1">
                        <StockSearch onSelectSymbol={onSelectSymbol} isLoading={isLoading} focusShortcut large />
                    </div>
                    <button
                        type="button"
                        onClick={onTrySample}
                        disabled={isLoading}
                        className="inline-flex h-14 shrink-0 items-center max-sm:w-full justify-center gap-2 rounded-full bg-accent px-6 font-semibold text-on-accent transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {t.empty.sample}
                        <ArrowRight size={18} aria-hidden="true" />
                    </button>
                </div>
                <p className="mt-3 max-w-[60ch] text-sm text-ink-3">{t.empty.searchHint} {t.empty.sampleHint}</p>
            </div>
            <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
                <Preview />
            </div>
            <div className="lg:self-start">
                {/* One place for CSV: the zone takes a dropped file or a click; its link is the way in for keyboard and touch */}
                <div
                    className={`upload-zone grid cursor-pointer gap-2 px-5 py-4 ${isDragOver ? 'drag-over' : ''}`}
                    onClick={() => inputRef.current?.click()}
                    onDragOver={e => { e.preventDefault(); setIsDragOver(true); }}
                    onDragLeave={() => setIsDragOver(false)}
                    onDrop={handleDrop}
                >
                    <input
                        type="file"
                        ref={inputRef}
                        className="hidden"
                        accept=".csv,text/csv"
                        tabIndex={-1}
                        aria-hidden="true"
                        onClick={e => e.stopPropagation()}
                        onChange={e => {
                            if (e.target.files?.[0]) onFileSelect(e.target.files[0]);
                            e.target.value = ''; // allow choosing the same file again after an error
                        }}
                    />
                    {/* Inline flow, not flex: the sentence wraps word by word instead of dropping whole pieces to a new line */}
                    <p className="text-sm text-ink-2">
                        <Upload size={16} aria-hidden="true" className="mr-1.5 inline align-[-3px] text-ink-3" />
                        {t.empty.csvPrompt}{' '}
                        <button
                            type="button"
                            onClick={e => { e.stopPropagation(); inputRef.current?.click(); }}
                            className="font-semibold text-accent-ink underline-offset-2 hover:underline"
                        >
                            {t.empty.choose}
                        </button>
                        <span className="hidden [@media(hover:hover)_and_(pointer:fine)]:inline"> {t.empty.dropInline}</span>
                    </p>
                    <ul className="flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-ink-3">
                        {t.empty.features.map(f => (
                            <li key={f} className="flex items-center gap-1.5">
                                <Check size={14} className="text-accent-ink" aria-hidden="true" />{f}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};
