import type { Read, ReadLabel } from '../../utils/read';
import { useI18n } from '../../i18n';

const GLYPH: Record<ReadLabel, { glyph: string; tone: string }> = {
    strongBullish: { glyph: '▲', tone: 'text-up' },
    leanBullish: { glyph: '▲', tone: 'text-up' },
    mixed: { glyph: '◆', tone: 'text-ink-3' },
    quiet: { glyph: '◆', tone: 'text-ink-3' },
    leanBearish: { glyph: '▼', tone: 'text-down' },
    strongBearish: { glyph: '▼', tone: 'text-down' },
};

/** Six cells, up on the left and down on the right, so the balance reads at a glance. */
const Tally: React.FC<{ read: Read; label: string }> = ({ read, label }) => {
    const cells = [
        ...Array<'up'>(read.up).fill('up'),
        ...Array<'none'>(read.neutral).fill('none'),
        ...Array<'down'>(read.down).fill('down'),
    ];
    return (
        <div className="flex gap-1" role="img" aria-label={label}>
            {cells.map((kind, i) => (
                <span
                    key={i}
                    className={`flex h-7 flex-1 items-center justify-center rounded-md text-[11px] font-bold ${kind === 'up' ? 'bg-up text-surface' : kind === 'down' ? 'bg-down text-surface' : 'bg-surface-2 text-ink-3'
                        }`}
                    aria-hidden="true"
                >
                    {kind === 'up' ? '▲' : kind === 'down' ? '▼' : '◆'}
                </span>
            ))}
        </div>
    );
};

interface ReadCardProps {
    read: Read;
    headingId: string;
    size?: 'default' | 'large';
    onHowItWorks: () => void;
    onSeeHistory?: () => void;
}

export const ReadCard: React.FC<ReadCardProps> = ({ read, headingId, size = 'default', onHowItWorks, onSeeHistory }) => {
    const { t } = useI18n();
    const { glyph, tone } = GLYPH[read.label];
    return (
        <section aria-labelledby={headingId} className="rounded-card bg-surface p-5 shadow-card sm:p-6">
            {/* The read sentence is the heading; no label above it */}
            <h2 id={headingId} className={`flex items-start gap-2.5 font-extrabold leading-tight tracking-tight text-ink ${size === 'large' ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-[28px]'}`}>
                <span aria-hidden="true" className={`${tone} ${size === 'large' ? 'text-2xl sm:text-3xl' : 'text-xl'} leading-[1.3]`}>{glyph}</span>
                <span>{t.read.labels[read.label]}</span>
            </h2>
            <p className="mt-1.5 text-[15px] text-ink-2">{t.read.counts(read.up, read.down, read.neutral)}</p>

            <div className="mt-4">
                <Tally read={read} label={t.read.tallyLabel(read.up, read.down, read.neutral)} />
            </div>

            <p className="mt-4 text-[13px] leading-relaxed text-ink-3">
                {t.read.caution} {t.common.notAdvice}
            </p>

            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
                <button type="button" onClick={onHowItWorks} className="text-sm font-semibold text-accent-ink hover:underline">
                    {t.read.howItWorks}
                </button>
                {onSeeHistory && (
                    <button type="button" onClick={onSeeHistory} className="text-sm font-semibold text-accent-ink hover:underline">
                        {t.read.seeHistory}
                    </button>
                )}
            </div>
        </section>
    );
};
