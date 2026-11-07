import { useRef, useState } from 'react';
import { Upload, Check, ArrowRight } from 'lucide-react';
import { useI18n } from '../../i18n';

interface EmptyStateProps {
    /** Receives any dropped or chosen file; the caller validates the type. */
    onFileSelect: (file: File) => void;
    onTrySample: () => void;
    isLoading: boolean;
}

/** A sample of what MarketMind shows, so first-time visitors see the product before loading data. */
const Preview: React.FC = () => {
    const { t } = useI18n();
    const rows: { name: string; stance: 'buy' | 'sell' | 'neutral'; dot: string }[] = [
        { name: 'SMA 20', stance: 'buy', dot: 'bg-trend' },
        { name: 'RSI 14', stance: 'neutral', dot: 'bg-momentum' },
        { name: 'Bollinger', stance: 'sell', dot: 'bg-volatility' },
    ];
    const glyph = { buy: '▲', sell: '▼', neutral: '◆' };
    const tone = { buy: 'bg-up/10 text-up', sell: 'bg-down/10 text-down', neutral: 'bg-surface-2 text-ink-2' };
    return (
        <div aria-hidden="true" className="pointer-events-none relative select-none rounded-[24px] bg-surface p-5 shadow-card">
            <span className="absolute right-4 top-4 rounded-full bg-surface-2 px-2.5 py-0.5 text-xs font-semibold text-ink-3">{t.empty.example}</span>
            <p className="flex items-center gap-2 pr-20 text-xl font-extrabold tracking-tight text-ink">
                <span className="text-up">▲</span>{t.read.headline('leanBullish', 3, 1)}
            </p>
            <div className="mt-3 flex gap-1">
                {['up', 'up', 'up', 'none', 'none', 'down'].map((k, i) => (
                    <span key={i} className={`h-2 flex-1 rounded-full ${k === 'up' ? 'bg-up' : k === 'down' ? 'bg-down' : 'bg-surface-2'}`} />
                ))}
            </div>
            <ul className="mt-4 space-y-2">
                {rows.map(r => (
                    <li key={r.name} className="flex items-center justify-between rounded-xl bg-bg px-3 py-2.5">
                        <span className="flex items-center gap-2 text-sm font-bold text-ink">
                            <span className={`h-2 w-2 rounded-full ${r.dot}`} />{r.name}
                        </span>
                        <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${tone[r.stance]}`}>
                            {glyph[r.stance]} {t.stance[r.stance]}
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export const EmptyState: React.FC<EmptyStateProps> = ({ onFileSelect, onTrySample, isLoading }) => {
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
        <div className="mx-auto grid w-full max-w-[1120px] items-center gap-8 py-10 lg:min-h-[calc(100vh-140px)] lg:grid-cols-[1.1fr_1fr] lg:gap-14">
            <div>
                <h1 className="max-w-[16ch] text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl">{t.empty.title}</h1>
                <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-ink-2">{t.empty.body}</p>

                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
                    <button
                        type="button"
                        onClick={onTrySample}
                        disabled={isLoading}
                        className="inline-flex h-12 items-center gap-2 rounded-full bg-surface-2 px-6 font-semibold text-ink transition-colors hover:bg-line disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {t.empty.sample}
                        <ArrowRight size={18} aria-hidden="true" />
                    </button>
                    <p className="max-w-[32ch] text-sm text-ink-3">{t.empty.sampleHint}</p>
                </div>

                {/* The whole zone accepts drops and clicks; the button inside is the keyboard path */}
                <div
                    className={`upload-zone mt-8 cursor-pointer p-6 ${isDragOver ? 'drag-over' : ''}`}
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
                    {/* Click bubbles to the zone, which opens the file picker */}
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                        <button type="button" className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 font-semibold text-on-accent transition-opacity hover:opacity-90">
                            <Upload size={18} aria-hidden="true" />
                            {t.empty.choose}
                        </button>
                        {/* Only devices with a mouse can drag a file in; phones just choose */}
                        <span className="hidden text-sm text-ink-3 [@media(hover:hover)_and_(pointer:fine)]:inline">{t.empty.dropHint}</span>
                    </div>
                    <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-2">
                        {t.empty.features.map(f => (
                            <li key={f} className="flex items-center gap-1.5">
                                <Check size={16} className="text-accent-ink" aria-hidden="true" />{f}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            <Preview />
        </div>
    );
};
