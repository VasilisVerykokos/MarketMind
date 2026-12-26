// Pieces the four tools share, in the Results Sheet style.
import { useId } from 'react';
import { AlertTriangle } from 'lucide-react';
import { RichText } from '../../UI/Term';

export const Head: React.FC<{ name: string; intro: string }> = ({ name, intro }) => (
    <header>
        <h2 className="text-2xl font-extrabold text-ink">{name}</h2>
        <p className="mt-1 max-w-[65ch] text-ink-2"><RichText text={intro} /></p>
    </header>
);

export const Panel: React.FC<{ title?: string; className?: string; children: React.ReactNode }> = ({ title, className = '', children }) => (
    <section className={`min-w-0 rounded-card bg-surface p-4 shadow-card sm:p-5 ${className}`}>
        {title && <h3 className="mb-3 text-lg font-bold text-ink">{title}</h3>}
        {children}
    </section>
);

export const FieldError: React.FC<{ id?: string; children: React.ReactNode }> = ({ id, children }) => (
    <p id={id} className="mt-1 flex items-start gap-1.5 text-sm font-semibold text-ink">
        <AlertTriangle size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-down" />
        {children}
    </p>
);

interface NumberFieldProps {
    label: string;
    /** Exactly what was typed: the field never rewrites it. */
    value: string;
    onChange: (value: string) => void;
    suffix?: string;
    /** May mark words with [[glossaryId|words]]. */
    hint?: string;
    error?: string | null;
}

export const NumberField: React.FC<NumberFieldProps> = ({ label, value, onChange, suffix, hint, error }) => {
    const id = useId();
    return (
        <div className="min-w-0">
            <label htmlFor={id} className="block text-sm font-semibold text-ink-2">{label}</label>
            <div className={`mt-1 flex h-11 items-center gap-2 rounded-lg border bg-surface px-3 focus-within:outline focus-within:outline-2 focus-within:outline-accent-ink ${error ? 'border-down ring-1 ring-down' : 'border-field'}`}>
                <input
                    id={id}
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    value={value}
                    onChange={e => onChange(e.target.value)}
                    aria-invalid={!!error}
                    aria-describedby={[error && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(' ') || undefined}
                    className="min-w-0 flex-1 bg-transparent font-semibold text-ink outline-none"
                />
                {suffix && <span className="shrink-0 text-sm text-ink-3">{suffix}</span>}
            </div>
            {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
            {hint && <p id={`${id}-hint`} className="mt-1 text-sm text-ink-3"><RichText text={hint} /></p>}
        </div>
    );
};

interface SegmentedProps<T extends string | number> {
    label: string;
    options: readonly { value: T; label: string }[];
    value: T;
    onChange: (value: T) => void;
}

export function Segmented<T extends string | number>({ label, options, value, onChange }: SegmentedProps<T>) {
    const id = useId();
    return (
        <div>
            <span id={id} className="block text-sm font-semibold text-ink-2">{label}</span>
            <div role="group" aria-labelledby={id} className="mt-1 inline-flex max-w-full flex-wrap gap-1 rounded-lg bg-surface-2 p-1">
                {options.map(o => (
                    <button
                        key={o.value}
                        type="button"
                        aria-pressed={o.value === value}
                        onClick={() => onChange(o.value)}
                        className={`h-9 rounded-lg px-3 text-sm font-semibold transition-colors ${o.value === value ? 'bg-surface text-ink shadow-card' : 'text-ink-2 hover:text-ink'}`}
                    >
                        {o.label}
                    </button>
                ))}
            </div>
        </div>
    );
}

/** Figures with their names, two across on a phone. */
export const Facts: React.FC<{ items: { label: string; value: React.ReactNode; sub?: string }[] }> = ({ items }) => (
    <dl className="grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-3">
        {items.map(item => (
            <div key={item.label} className="min-w-0">
                <dt className="text-sm font-semibold text-ink-3">{item.label}</dt>
                <dd className="mt-0.5 break-words text-lg font-bold text-ink">{item.value}</dd>
                {item.sub && <dd className="text-sm text-ink-3">{item.sub}</dd>}
            </div>
        ))}
    </dl>
);
