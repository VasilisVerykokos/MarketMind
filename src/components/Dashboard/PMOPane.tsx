import { useMemo } from 'react';
import type { IndicatorData } from '../../types';
import { IndicatorPane } from './OscillatorPane';
import { useThemeColors } from '../../theme/useThemeColors';

/** PMO Method B: T10-20 (SMA10 − SMA20) around its zero line. Method A is drawn on the price chart. */
export const PMOPane: React.FC<{ data: IndicatorData[] }> = ({ data }) => {
    const c = useThemeColors();
    const rows = useMemo(
        () => data.map(d => ({ date: d.date, t1020: d.pmo && Number.isFinite(d.pmo.t1020) ? d.pmo.t1020 : null })),
        [data]
    );
    return <IndicatorPane title="PMO · T10-20" data={rows} series={[{ key: 't1020', name: 'T10-20', color: c('momentum') }]} />;
};
