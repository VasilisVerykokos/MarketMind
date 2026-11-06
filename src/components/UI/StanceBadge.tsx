import type { Stance } from '../../utils/read';
import { useI18n } from '../../i18n';

// Direction is carried by shape first (▲ ▼ ◆), colour second.
const STANCE_GLYPH: Record<Stance, string> = { buy: '▲', sell: '▼', neutral: '◆' };

const TONE: Record<Stance, string> = {
    buy: 'bg-up/10 text-up',
    sell: 'bg-down/10 text-down',
    neutral: 'bg-surface-2 text-ink-2',
};

export const StanceBadge: React.FC<{ stance: Stance; compact?: boolean }> = ({ stance, compact }) => {
    const { t } = useI18n();
    return (
        <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[13px] font-semibold ${TONE[stance]}`}>
            <span aria-hidden="true" className="text-[11px] leading-none">{STANCE_GLYPH[stance]}</span>
            <span className={compact ? 'sr-only' : undefined}>{t.stance[stance]}</span>
        </span>
    );
};
