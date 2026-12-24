import { lazy } from 'react';
import type { VisualId } from '../../../learn/types';

/** Every lesson's picture, loaded when its step opens. */
export const VISUALS: Record<VisualId, React.LazyExoticComponent<React.FC>> = {
    slices: lazy(() => import('./slices')),
    orderBalance: lazy(() => import('./orderBalance')),
    tradePath: lazy(() => import('./tradePath')),
    indexBuilder: lazy(() => import('./indexBuilder')),
    timeHorizon: lazy(() => import('./timeHorizon')),
    bumpyRide: lazy(() => import('./bumpyRide')),
    spread: lazy(() => import('./spread')),
    feeDrag: lazy(() => import('./feeDrag')),
    quoteAnatomy: lazy(() => import('./quoteAnatomy')),
    orderTypes: lazy(() => import('./orderTypes')),
    twoWaysToEarn: lazy(() => import('./twoWaysToEarn')),
    priceTag: lazy(() => import('./priceTag')),
    chartAnatomy: lazy(() => import('./chartAnatomy')),
    candleBuilder: lazy(() => import('./candleBuilder')),
    averageSmoother: lazy(() => import('./averageSmoother')),
    momentumGauge: lazy(() => import('./momentumGauge')),
    bandStretch: lazy(() => import('./bandStretch')),
    coinToss: lazy(() => import('./coinToss')),
    mistakeCost: lazy(() => import('./mistakeCost')),
    redFlags: lazy(() => import('./redFlags')),
    stockChecklist: lazy(() => import('./stockChecklist')),
    brokerCheck: lazy(() => import('./brokerCheck')),
};
