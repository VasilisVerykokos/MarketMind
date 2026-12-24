import { useRef, useState } from 'react';
import { Upload, ArrowRight } from 'lucide-react';
import { useI18n } from '../../i18n';
import type { CoreKey } from '../../utils/read';
import type { Reading } from '../../utils/readings';
import { StockSearch } from './StockSearch';
import { UsualRange } from './UsualRange';

interface EmptyStateProps {
    /** Receives any dropped or chosen file; the caller validates the type. */
    onFileSelect: (file: File) => void;
    onTrySample: () => void;
    onSelectSymbol: (symbol: string, name: string, mic?: string) => void;
    /** Opens the first lesson. */
    onLearn: () => void;
    /** Shown in place of Signals or Advanced, which can't open without a stock. */
    needsStock: boolean;
    isLoading: boolean;
}

const EXAMPLE: { key: CoreKey; value: number; low: number; high: number; position: number; outside: Reading['outside'] }[] = [
    { key: 'rsi', value: 74, low: 38, high: 66, position: 0.86, outside: 'above' },
    { key: 'stochastic', value: 52, low: 12, high: 91, position: 0.5, outside: null },
];

/** A sample of what the Stock tab shows, so the usual-range bar is familiar before the first stock. */
const Example: React.FC = () => {
    const { t, fmt } = useI18n();
    return (
        <section aria-labelledby="example-heading">
            <h2 id="example-heading" className="font-bold text-ink">{t.empty.example}: {t.empty.exampleTitle}</h2>
            <p className="mt-1 max-w-[60ch] text-sm text-ink-2">{t.empty.exampleBody}</p>
            <ul className="mt-4 grid gap-5">
                {EXAMPLE.map(e => (
                    <li key={e.key}>
                        <p className="flex justify-between gap-4 font-semibold text-ink"><span>{t.readings.names[e.key]}</span><span>{e.value}</span></p>
                        <div className="mt-2"><UsualRange reading={e} /></div>
                        <p className="mt-2 flex flex-wrap justify-between gap-x-3 text-sm text-ink-3">
                            <span>{t.readings.usual(fmt.number(e.low, 0), fmt.number(e.high, 0))}</span>
                            {e.outside && <span className="font-semibold text-flag-ink">{t.readings[e.outside]}</span>}
                        </p>
                    </li>
                ))}
            </ul>
        </section>
    );
};

export const EmptyState: React.FC<EmptyStateProps> = ({ onFileSelect, onTrySample, onSelectSymbol, onLearn, needsStock, isLoading }) => {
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
        <div className="mx-auto grid max-w-[1120px] gap-5 py-4 lg:py-8">
            <h1 className="max-w-[24ch] text-[34px] font-extrabold leading-[1.1] text-ink sm:text-price">{t.empty.title}</h1>
            {needsStock && <p role="status" className="font-semibold text-ink">{t.empty.needsStock}</p>}

            {/* Two doors. On a page that needs a stock, the stock door comes first */}
            <div className="grid gap-5 lg:grid-cols-[5fr_7fr]">
                <section aria-labelledby="door-learn" className={`on-menu flex flex-col rounded-card bg-menu p-6 text-menu-ink sm:p-8 ${needsStock ? 'max-lg:order-2' : ''}`}>
                    <h2 id="door-learn" className="text-2xl font-extrabold text-white">{t.empty.learnTitle}</h2>
                    <p className="mt-2 max-w-[44ch]">{t.empty.learnBody}</p>
                    <div className="mt-auto pt-6">
                        <button
                            type="button"
                            onClick={onLearn}
                            className="inline-flex min-h-14 items-center justify-center gap-2 rounded-lg bg-menu-on px-6 py-2 font-bold text-menu-on-ink transition-opacity hover:opacity-90 max-sm:w-full"
                        >
                            {t.empty.learnButton}
                            <ArrowRight size={18} aria-hidden="true" />
                        </button>
                    </div>
                </section>

                <section aria-labelledby="door-stock" className="rounded-card bg-surface p-6 shadow-card sm:p-8">
                    <h2 id="door-stock" className="text-2xl font-extrabold text-ink">{t.empty.stockTitle}</h2>
                    <p className="mt-2 max-w-[56ch] text-ink-2">{t.empty.stockBody}</p>
                    {/* Wraps instead of squeezing: the longer Greek button drops below rather than crushing the search */}
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                        <div className="min-w-[min(100%,16rem)] flex-1">
                            <StockSearch onSelectSymbol={onSelectSymbol} isLoading={isLoading} focusShortcut large />
                        </div>
                        <button
                            type="button"
                            onClick={onTrySample}
                            disabled={isLoading}
                            className="inline-flex min-h-14 items-center justify-center rounded-lg bg-accent px-6 py-2 font-bold text-on-accent transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 max-sm:w-full"
                        >
                            {t.empty.sample}
                        </button>
                    </div>
                    <p className="mt-3 max-w-[60ch] text-sm text-ink-3">{t.empty.searchHint} {t.empty.sampleHint}</p>
                </section>
            </div>

            <div className="mt-3 grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-x-5">
                {/* One place for CSV: the zone takes a dropped file or a click; its link is the way in for keyboard and touch */}
                <div
                    className={`upload-zone h-fit cursor-pointer px-5 py-4 max-lg:order-2 lg:mr-8 ${isDragOver ? 'drag-over' : ''}`}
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
                </div>
                <div className="px-1 lg:px-8"><Example /></div>
            </div>
        </div>
    );
};
