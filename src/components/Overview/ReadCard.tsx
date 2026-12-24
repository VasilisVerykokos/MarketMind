import { useMemo } from 'react';
import type { IndicatorData, SignalEvent } from '../../types';
import { evidenceFor, strengthFor, lastDirectionChange, CHANGE_LOOKBACK, type CoreKey, type Read, type ReadLabel, type TrackRecord } from '../../utils/read';
import { staleFor } from '../../utils/dateRange';
import { useI18n } from '../../i18n';

const GLYPH: Record<ReadLabel, { glyph: string; tone: string }> = {
    strongBullish: { glyph: '▲', tone: 'text-up' },
    leanBullish: { glyph: '▲', tone: 'text-up' },
    mixed: { glyph: '◆', tone: 'text-ink-3' },
    quiet: { glyph: '◆', tone: 'text-ink-3' },
    leanBearish: { glyph: '▼', tone: 'text-down' },
    strongBearish: { glyph: '▼', tone: 'text-down' },
};

/**
 * Six cells, up on the left and down on the right, so the balance reads at a glance. Tinted, not solid: the evidence, not the colour, should carry the weight.
 * `muted`: the headline says the read tells you little, so the cells keep their glyphs but drop green and red, like the muted stance badges.
 */
export const Tally: React.FC<{ read: Pick<Read, 'up' | 'neutral' | 'down'>; muted?: boolean }> = ({ read, muted }) => {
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
                    className={`flex h-7 flex-1 items-center justify-center rounded-md text-xs font-bold ${kind === 'none' ? 'bg-surface-2 text-ink-3'
                        : muted ? 'bg-surface-2 text-ink-2'
                            : kind === 'up' ? 'bg-up/10 text-up' : 'bg-down/10 text-down'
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
    /** The full history: for the data's age and the last change of direction. */
    rows: IndicatorData[];
    signals: SignalEvent[];
    headingId: string;
    /** The Stock tab leads with its readings; the evidence comes second; the count, tally and last change are left to Signals. */
    headline?: string;
    onHowItWorks: () => void;
    /** Stock only, with the caution line: on Signals "How this works" already says it with the advice answer open. */
    onSeeHistory?: () => void;
    /** Shown last, e.g. the chart's pins explained. */
    children?: React.ReactNode;
}

const LINK = 'min-h-6 text-sm font-semibold text-accent-ink hover:underline';

export const ReadCard: React.FC<ReadCardProps> = ({ read, records, rows, signals, headingId, headline, onHowItWorks, onSeeHistory, children }) => {
    const { t, fmt } = useI18n();
    const last = rows.length - 1;
    const stale = staleFor(rows[last].date) !== null;
    // The next thing to watch, as a fact: when the read last flipped. Not "closest to firing", which would read as a tip
    const changed = useMemo(() => lastDirectionChange(signals, last), [signals, last]);
    const strength = strengthFor(read, evidenceFor(read, records));
    // When the headline says the read tells you little, its direction stops wearing green and red
    const muted = strength === 'little';
    const { glyph } = GLYPH[read.label];
    const tone = muted ? 'text-ink-3' : GLYPH[read.label].tone;
    // Non-breaking spaces: a date never splits across lines ("Nov / 6, 2026")
    const day = (i: number) => fmt.date(rows[i].date).replace(/ /g, String.fromCharCode(160));
    return (
        <section aria-labelledby={headingId} className="rounded-card bg-surface p-5 shadow-card sm:p-6">
            {/* On Signals the heading says how much today's read is worth, in neutral ink; the direction comes second, smaller */}
            {/* tabIndex: the target of the page's "Skip to the read" link */}
            <h2 id={headingId} tabIndex={-1} className="scroll-mt-6 max-w-[26ch] text-2xl font-extrabold text-ink focus:outline-none">
                {headline ?? t.read.headline(strength, stale)}
            </h2>
            {headline && <p className="mt-3 font-semibold text-ink">{t.read.headline(strength, stale)}.</p>}
            {!headline && read.label !== 'quiet' && (
                // Baseline, not top: a smaller glyph aligned to the top of the line box floats above the text
                <p className="mt-2 flex items-baseline gap-2 font-bold text-ink-2">
                    <span aria-hidden="true" className={`${tone} text-base`}>{glyph}</span>
                    <span>{t.read.count(read.label, read.up, read.down)}</span>
                </p>
            )}
            {/* One plain reason; a split read has no direction to back, and "too few" already says why */}
            {(strength === 'some' || (strength === 'little' && read.label !== 'mixed')) && (
                <p className="mt-2 max-w-[60ch] text-base text-ink-2">{t.read.because(strength === 'some')}</p>
            )}

            {/* Capped so the cells stay tally-sized on the full-width Signals card */}
            <div className={headline ? '' : 'mt-4 max-w-[420px]'}>
                {!headline && <Tally read={read} muted={muted} />}
                {/* The count line already says it on screen; the tally is aria-hidden, so its numbers stay for screen readers */}
                <p className="sr-only">{t.read.counts(read.up, read.down, read.neutral)}</p>
            </div>
            {!headline && <p className="mt-3 max-w-[60ch] text-sm text-ink-2">
                {changed !== null
                    ? t.read.lastChange(changed.dir, day(changed.index), changed.since === null ? null : { label: read.label === 'quiet' ? 'quiet' : 'mixed', since: day(changed.since), onLast: changed.since === last })
                    : t.signals.changes(0, Math.min(rows.length, CHANGE_LOOKBACK))}
            </p>}

            {onSeeHistory && (
                <p className="mt-3 max-w-[60ch] text-base text-ink-2">
                    {t.read.caution} {t.common.notAdvice}
                </p>
            )}

            {/* min-h-6: text links meet the 24px target size */}
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
                <button type="button" onClick={onHowItWorks} className={LINK}>
                    {t.read.howItWorks}
                </button>
                {onSeeHistory && (
                    <button type="button" onClick={onSeeHistory} className={LINK}>
                        {t.read.seeHistory}
                    </button>
                )}
            </div>
            {children && <div className="mt-5 border-t border-line pt-4">{children}</div>}
        </section>
    );
};
