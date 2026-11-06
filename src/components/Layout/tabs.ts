export type TabKey = 'overview' | 'signals' | 'advanced';
export const TABS: readonly TabKey[] = ['overview', 'signals', 'advanced'];

export const tabId = (key: TabKey) => `tab-${key}`;
export const panelId = (key: TabKey) => `panel-${key}`;
