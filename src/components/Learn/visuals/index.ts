import { lazy } from 'react';
import type { VisualId } from '../../../learn/types';

export const VISUALS: Partial<Record<VisualId, React.LazyExoticComponent<React.FC>>> = {
    slices: lazy(() => import('./slices')),
    orderBalance: lazy(() => import('./orderBalance')),
    tradePath: lazy(() => import('./tradePath')),
    indexBuilder: lazy(() => import('./indexBuilder')),
    timeHorizon: lazy(() => import('./timeHorizon')),
    bumpyRide: lazy(() => import('./bumpyRide')),
    spread: lazy(() => import('./spread')),
    feeDrag: lazy(() => import('./feeDrag')),
};
