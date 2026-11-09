import { evidenceFor, strengthFor, type CoreKey, type Read, type ReadLabel, type TrackRecord } from '../../utils/read';
import { useI18n } from '../../i18n';

const GLYPH: Record<ReadLabel, { glyph: string; tone: string }> = {
    strongBullish: { glyph: '▲', tone: 'text-up' },
    leanBullish: { glyph: '▲', tone: 'text-up' },
    mixed: { glyph: '◆', tone: 'text-ink-3' },
    quiet: { glyph: '◆', tone: 'text-ink-3' },
    leanBearish: { glyph: '▼', tone: 'text-down' },
    strongBearish: { glyph: '▼', tone: 'text-down' },
};

/** Six cells, up on the left and down on the right, so the balance reads at a glance. Tinted, not solid: the evidence, not the colour, should carry the weight. */
export const Tally: React.FC<{ read: Pick<Read, 'up' | 'neutral' | 'down'> }> = ({ read }) => {
    const cells = [
        ...Array<'up'>(read.up).fill('up'),
        ...Array<'none'>(read.neutral).fill('none'),
        ...Array<'down'>(read.down).fill('down'),
    ];
    return (
        <div className="flex gap-1" aria-hidden="true">
            {cells.map((kind, i) => (
                <span
                    key={i}
                    className={`flex h-7 flex-1 items-center justify-center rounded-md text-[11px] font-bold ${kind === 'up' ? 'bg-up/10 text-up' : kind === 'down' ? 'bg-down/10 text-down' : 'bg-surface-2 text-ink-3'
                        }`}
                >
                    {kind === 'up' ? '▲' : kind === 'down' ? '▼' : '◆'}
                </span>
            ))}
        </div>
    );
};

interface ReadCardProps {
    read: Read;
    records: Record<CoreKey, TrackRecord>;
    headingId: string;
    size?: 'default' | 'large';
    onHowItWorks: () => void;
    onSeeHistory?: () => void;
}

export const ReadCard: React.FC<ReadCardProps> = ({ read, records, headingId, size = 'default', onHowItWorks, onSeeHistory }) => {
    const { t } = useI18n();
    const { glyph, tone } = GLYPH[read.label];
    const strength = strengthFor(read, evidenceFor(read, records));
    const large = size === 'large';
    return (
        <section aria-labelledby={headingId} className="rounded-card bg-surface p-5 shadow-card sm:p-6">
            {/* The heading says how much today's read is worth, in neutral ink; the direction comes second, smaller */}
            <h2 id={headingId} className={`max-w-[24ch] font-extrabold leading-tight tracking-tight text-ink ${large ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-[28px]'}`}>
                {t.read.headline(strength)}
            </h2>
            {read.label !== 'quiet' && (
                // Baseline, not top: a smaller glyph aligned to the top of the line box floats above the text
                <p className={`mt-2 flex items-baseline gap-2 font-bold text-ink-2 ${large ? 'text-xl' : 'text-lg'}`}>
                    <span aria-hidden="true" className={`${tone} text-[15px]`}>{glyph}</span>
                    <span>{t.read.count(read.label, read.up, read.down)}</span>
                </p>
            )}
            {/* One plain reason; a split read has no direction to back, and "too few" already says why */}
            {(strength === 'some' || (strength === 'little' && read.label !== 'mixed')) && (
                <p className="mt-2 max-w-[60ch] text-[15px] leading-snug text-ink-2">{t.read.because(strength === 'some')}</p>
            )}

            {/* Capped so the cells stay tally-sized on the full-width Signals card */}
            <div className="mt-4 max-w-[420px]">
                <Tally read={read} />
                {/* The count line already says it on screen; the tally is aria-hidden, so its numbers stay for screen readers */}
                <p className="sr-only">{t.read.counts(read.up, read.down, read.neutral)}</p>
            </div>

            <p className="mt-4 max-w-[60ch] text-[15px] leading-relaxed text-ink-2">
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
