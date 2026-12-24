import type { useI18n } from '../../i18n';
import type { CoreKey } from '../../utils/read';

/** A reading in its own units: percent from the average, price units for MACD, shares for OBV. */
export function formatReading(fmt: ReturnType<typeof useI18n>['fmt'], key: CoreKey, v: number): string {
    switch (key) {
        case 'sma': return `${fmt.signed(v, 1)}%`;
        case 'macd': return fmt.signed(v, 2);
        case 'bollinger': return fmt.number(v, 2);
        case 'obv': return fmt.signedCompact(v);
        default: return fmt.number(v, 0);
    }
}
