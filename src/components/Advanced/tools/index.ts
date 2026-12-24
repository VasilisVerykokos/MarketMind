import { lazy } from 'react';

/** The open tool's name in the address (`tool=`); `chart` is the default and stays out of it. */
export const TOOLS = ['chart', 'practice', 'strategy', 'plan', 'report'] as const;
export type ToolKey = (typeof TOOLS)[number];

export const TOOL_SCREENS = {
    practice: lazy(() => import('./PracticeTool')),
    strategy: lazy(() => import('./StrategyTool')),
    plan: lazy(() => import('./RiskPlanTool')),
    report: lazy(() => import('./RiskReportTool')),
};
