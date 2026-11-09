/** A track record as a bar (share right) with a tick at the stock's normal odds, so the gap reads without comparing two numbers. */
export const RecordBar: React.FC<{ hit: number; baseline: number; label?: string }> = ({ hit, baseline, label }) => (
    <div
        className="relative h-2 rounded-full bg-surface-2"
        {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
        <div className="h-2 rounded-full bg-accent" style={{ width: `${hit * 100}%` }} />
        <div className="absolute -top-1 h-4 w-0.5 rounded bg-ink" style={{ left: `calc(${baseline * 100}% - 1px)` }} />
    </div>
);
