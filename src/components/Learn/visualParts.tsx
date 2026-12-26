import { useId } from 'react';
import { useI18n } from '../../i18n';
import { useWidth } from './visualHooks';

/**
 * The frame of every interactive picture: the picture, one sentence that says what it shows now, then the controls.
 * The sentence keeps room for its longest wording, so nothing below it jumps under the reader's finger.
 */
export const Picture: React.FC<{
    result: string;
    /** Added after "Everything here is made up." */
    note?: string;
    /** Room for the sentence, as a class; the default holds four lines on a phone and two on a wide screen. */
    room?: string;
    controls?: React.ReactNode;
    children: React.ReactNode;
}> = ({ result, note, room = 'min-h-[100px] sm:min-h-[52px]', controls, children }) => {
    const { t } = useI18n();
    return (
        <div>
            {children}
            <p aria-live="polite" className={`mt-4 max-w-[66ch] font-semibold text-ink sm:text-lg ${room}`}>{result}</p>
            {controls && <div className="mt-3 grid gap-3">{controls}</div>}
            <p className="mt-4 text-sm text-ink-3">{t.learn.visual.madeUp}{note && ` ${note}`}</p>
        </div>
    );
};

/** A labelled slider that shows its value in words. Arrow keys, Home and End work as in any browser slider. */
export const Slider: React.FC<{
    label: React.ReactNode;
    value: number;
    min: number;
    max: number;
    step?: number;
    onChange: (value: number) => void;
    /** The value as people read it, e.g. "20 years". */
    show: string;
}> = ({ label, value, min, max, step = 1, onChange, show }) => {
    const id = useId();
    return (
        <div>
            <div className="flex items-baseline justify-between gap-4 text-ink">
                <label htmlFor={id}>{label}</label>
                <span aria-hidden="true" className="shrink-0 font-bold">{show}</span>
            </div>
            <input
                id={id}
                type="range"
                min={min}
                max={max}
                step={step}
                value={value}
                aria-valuetext={show}
                onChange={e => onChange(Number(e.target.value))}
                className="slider block h-11 w-full cursor-pointer sm:h-9"
            />
        </div>
    );
};

/** One choice out of a few, as real radio buttons. */
export function Choice<T extends string | number>({ label, quiet, options, value, onChange }: {
    label: string;
    /** The label is already on screen beside the choice, so only screen readers get it here. */
    quiet?: boolean;
    options: { value: T; text: string }[];
    value: T | null;
    onChange: (value: T) => void;
}) {
    const name = useId();
    return (
        <fieldset className="min-w-0">
            <legend className={quiet ? 'sr-only' : 'mb-1.5 text-ink'}>{label}</legend>
            <div className="flex flex-wrap gap-2">
                {options.map(o => (
                    <label
                        key={o.value}
                        className="flex min-h-11 cursor-pointer items-center rounded-lg border border-field bg-surface px-3 py-1.5 font-semibold text-ink-2 transition-colors sm:px-3.5 hover:text-ink has-[:checked]:border-accent has-[:checked]:bg-accent has-[:checked]:text-on-accent has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent-ink"
                    >
                        <input type="radio" name={name} checked={o.value === value} onChange={() => onChange(o.value)} className="sr-only" />
                        {o.text}
                    </label>
                ))}
            </div>
        </fieldset>
    );
}

export const Buttons: React.FC<{ children: React.ReactNode }> = ({ children }) => <div className="flex flex-wrap gap-2">{children}</div>;

/** `aria-disabled` instead of `disabled`, so a button that reaches its limit keeps the keyboard focus. */
export const Button: React.FC<{ onClick: () => void; main?: boolean; off?: boolean; children: React.ReactNode }> = ({ onClick, main, off, children }) => (
    <button
        type="button"
        aria-disabled={off || undefined}
        onClick={() => !off && onClick()}
        className={`min-h-11 rounded-lg px-4 py-1.5 font-semibold transition ${main ? 'bg-accent text-on-accent' : 'border border-line bg-surface text-ink'} ${off ? 'cursor-not-allowed opacity-50' : 'hover:opacity-90'}`}
    >
        {children}
    </button>
);

/** A numbered pin, as on the Stock tab's chart. */
export const PinDot: React.FC<{ n: number; className?: string }> = ({ n, className = '' }) => (
    <span aria-hidden="true" className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-flag text-sm font-bold text-on-flag ${className}`}>{n}</span>
);

export interface PlotScale {
    x: (i: number) => number;
    y: (v: number) => number;
    /** The plot's right and bottom edges in pixels. */
    right: number;
    bottom: number;
    /** A line through values at 0, 1, 2, …; gaps where a value is missing. */
    line: (values: number[]) => string;
}

const AXIS = 58, PAD = 8, FOOT = 24;

/** A small line chart in the app's style: value labels on the right, hairline rules, real-size text at any width. */
export const Plot: React.FC<{
    /** What the chart shows, for people who can't see it. */
    label: string;
    height?: number;
    lo: number;
    hi: number;
    /** The last position on the horizontal axis; the first is 0. */
    end: number;
    ticks: { at: number; text: string }[];
    foot?: { at: number; text: string }[];
    log?: boolean;
    children: (s: PlotScale) => React.ReactNode;
}> = ({ label, height = 230, lo, hi, end, ticks, foot = [], log, children }) => {
    const [ref, width] = useWidth();
    const right = width - AXIS, bottom = height - (foot.length ? FOOT : PAD);
    const f = log ? Math.log : (v: number) => v;
    const x = (i: number) => PAD + (i / end) * (right - 2 * PAD);
    const y = (v: number) => bottom - ((f(v) - f(lo)) / (f(hi) - f(lo))) * (bottom - PAD);
    const line = (values: number[]) => values.reduce((d, v, i) =>
        Number.isFinite(v) ? `${d}${d && Number.isFinite(values[i - 1]) ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}` : d, '');
    return (
        <div ref={ref} style={{ height }}>
            {width > 0 && (
                <svg role="img" aria-label={label} width={width} height={height} className="block overflow-visible text-[13px]">
                    {ticks.map(k => (
                        <g key={k.at}>
                            <line x1={0} x2={right} y1={y(k.at)} y2={y(k.at)} className="stroke-line" />
                            <text x={right + 8} y={y(k.at)} dy="0.35em" className="fill-ink-3">{k.text}</text>
                        </g>
                    ))}
                    {foot.map(k => (
                        <text key={k.at} x={x(k.at)} y={height - 4} textAnchor={k.at === 0 ? 'start' : k.at === end ? 'end' : 'middle'} className="fill-ink-3">{k.text}</text>
                    ))}
                    {children({ x, y, right, bottom, line })}
                </svg>
            )}
        </div>
    );
};

/** What a line in the chart is, with a sample of it. */
export const Key: React.FC<{ items: { text: string; swatch: string }[] }> = ({ items }) => (
    <ul className="mb-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-2">
        {items.map((i, n) => <li key={n} className="flex items-center gap-1.5"><span aria-hidden="true" className={`shrink-0 ${i.swatch}`} />{i.text}</li>)}
    </ul>
);
