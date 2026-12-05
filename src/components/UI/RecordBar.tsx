import { chanceBand, verdictFor } from '../../utils/read';
import { useI18n } from '../../i18n';

const BAND = 'bg-ink-3/40';

/** The bar's key, drawn with the bar's own marks so nobody has to decode it from memory. */
export const RecordBarKey: React.FC<{ className?: string }> = ({ className = '' }) => {
    const { t } = useI18n();
    const k = t.record.barKey;
    return (
        <ul aria-label={k.label} className={`flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-ink-2 ${className}`}>
            <li className="flex items-center gap-1.5"><span aria-hidden="true" className="h-3.5 w-0.5 rounded bg-ink" />{k.tick}</li>
            <li className="flex items-center gap-1.5"><span aria-hidden="true" className={`h-1.5 w-5 rounded-full ${BAND}`} />{k.band}</li>
            <li className="flex items-center gap-1.5"><span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-ink-2" />{k.dot}</li>
        </ul>
    );
};

/**
 * A track record drawn against the stock's normal odds, not as a 0–100 progress bar: the tick (normal odds) sits in the
 * middle, the shaded band is what chance alone gives this many signals, and the dot is the record. The scale is a window
 * around normal odds, so a 42% vs 50% gap looks different from 48% vs 50%. The dot only gains weight outside the band.
 */
export const RecordBar: React.FC<{ hit: number; baseline: number; n: number; label?: string }> = ({ hit, baseline, n, label }) => {
    const band = chanceBand(baseline, n);
    // Wide enough to hold the band with room either side, and never narrower than ±15 points
    const half = Math.max(0.15, band * 1.4);
    const x = (v: number) => `${Math.min(100, Math.max(0, 50 + ((v - baseline) / half) * 50))}%`;
    const outside = verdictFor(hit, baseline, n) !== 'same';
    return (
        <div
            className="relative h-4"
            {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
        >
            <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-surface-2" />
            {/* 40%: at 25% the band all but vanished on the selected card's accent tint */}
            <div className={`absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full ${BAND}`} style={{ left: x(baseline - band), right: `calc(100% - ${x(baseline + band)})` }} />
            <div className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 rounded bg-ink" />
            <div
                className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full ${outside ? 'h-3.5 w-3.5 bg-ink' : 'h-2.5 w-2.5 bg-ink-2'}`}
                style={{ left: x(hit) }}
            />
        </div>
    );
};
