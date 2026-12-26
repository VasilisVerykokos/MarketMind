import type { Stance } from '../../utils/read';
import { useI18n } from '../../i18n';

// Direction is carried by shape first (▲ ▼ ◆), colour second.
const STANCE_GLYPH: Record<Stance, string> = { buy: '▲', sell: '▼', neutral: '◆' };

const TONE: Record<Stance, string> = { buy: 'text-up', sell: 'text-down', neutral: 'text-ink-2' };

/** `muted`: the lean hasn't beaten normal odds here, so it keeps its glyph and word but loses the colour that would outrank the verdict. */
export const StanceBadge: React.FC<{ stance: Stance; muted?: boolean }> = ({ stance, muted }) => {
    const { t } = useI18n();
    return (
        <span className={`inline-flex items-baseline gap-1.5 font-semibold ${TONE[muted ? 'neutral' : stance]}`}>
            <span aria-hidden="true" className="text-xs">{STANCE_GLYPH[stance]}</span>
            {t.stance[stance]}
        </span>
    );
};
