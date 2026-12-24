import type { Lesson } from '../../learn/types';
import { useI18n } from '../../i18n';

export interface LearnTabProps {
    /** The lesson named in the address (`lesson=`), or null for the course home. Not checked against the course. */
    lesson: string | null;
    onOpenLesson: (id: string | null) => void;
    /** Leaves the course for another tab, e.g. a lesson's "try it" link. */
    onOpenTab: (tab: NonNullable<Lesson['tryIt']>['tab']) => void;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars -- the lesson screens are built on these props next
export default function LearnTab(_props: LearnTabProps) {
    const { t } = useI18n();
    return <h1 className="text-2xl font-extrabold text-ink">{t.learn.heading}</h1>;
}
