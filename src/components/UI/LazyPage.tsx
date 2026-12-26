import { Component, Suspense } from 'react';
import { useI18n } from '../../i18n';

class CatchFailure extends Component<{ fallback: React.ReactNode; children: React.ReactNode }, { failed: boolean }> {
    state = { failed: false };
    static getDerivedStateFromError() { return { failed: true }; }
    render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

/** Holds a screen that loads on demand: a line while it loads, and a way out if the download fails. */
export const LazyPage: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { t } = useI18n();
    return (
        <CatchFailure
            fallback={
                <div role="alert" className="rounded-card bg-surface p-5 shadow-card">
                    <p className="text-ink">{t.common.pageFailed}</p>
                    <button type="button" onClick={() => window.location.reload()} className="mt-3 h-11 rounded-lg bg-accent px-5 font-semibold text-on-accent hover:opacity-90">
                        {t.common.reload}
                    </button>
                </div>
            }
        >
            <Suspense fallback={<p role="status" className="py-8 text-ink-3">{t.common.loadingPage}</p>}>{children}</Suspense>
        </CatchFailure>
    );
};
