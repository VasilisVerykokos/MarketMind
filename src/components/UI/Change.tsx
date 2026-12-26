import { useI18n } from '../../i18n';

/** A percent change shown once: the glyph carries the direction on screen, the signed figure is read aloud. */
export const Change: React.FC<{ value: number }> = ({ value }) => {
    const { fmt } = useI18n();
    const tone = value > 0 ? 'text-up' : value < 0 ? 'text-down' : 'text-ink-2';
    return (
        <span className={`font-semibold ${tone}`}>
            <span aria-hidden="true">{value > 0 ? '▲' : value < 0 ? '▼' : '◆'} {fmt.number(Math.abs(value))}%</span>
            <span className="sr-only">{fmt.change(value)}</span>
        </span>
    );
};
