import type { ToolProps } from './types';
import { useI18n } from '../../../i18n';

// eslint-disable-next-line @typescript-eslint/no-unused-vars -- the tool is built on these props next
export default function PracticeTool(_props: ToolProps) {
    const { t } = useI18n();
    return (
        <section className="rounded-card bg-surface p-5 shadow-card sm:p-6">
            <h2 className="text-2xl font-extrabold text-ink">{t.tools.names.practice}</h2>
            <p className="mt-2 max-w-[60ch] text-ink-2">{t.tools.intro.practice}</p>
        </section>
    );
}
