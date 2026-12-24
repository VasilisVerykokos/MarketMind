import { lazy } from 'react';
import type { VisualId } from '../../../learn/types';

export const VISUALS: Partial<Record<VisualId, React.LazyExoticComponent<React.FC>>> = {
    slices: lazy(() => import('./slices')),
};
