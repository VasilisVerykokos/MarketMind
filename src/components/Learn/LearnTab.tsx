import { useEffect, useRef, useState } from 'react';
import { LESSONS } from '../../learn/content';
import { CurrentLesson } from '../../learn/openLesson';
import { readProgress, updateProgress } from '../../learn/progress';
import type { Lesson } from '../../learn/types';
import { CourseHome } from './CourseHome';
import { LessonView } from './LessonView';
import { WordList } from './WordList';
import { WORDS } from './pages';

export interface LearnTabProps {
    /** The lesson named in the address (`lesson=`), the word list, or null for the course home. Not checked against the course. */
    lesson: string | null;
    onOpenLesson: (id: string | null) => void;
    /** Leaves the course for another tab, e.g. a lesson's "try it" link. */
    onOpenTab: (tab: NonNullable<Lesson['tryIt']>['tab']) => void;
}

export default function LearnTab({ lesson, onOpenLesson, onOpenTab }: LearnTabProps) {
    const [progress, setProgress] = useState(readProgress);
    const open = LESSONS.find(l => l.id === lesson);

    // The button that opened a page is gone once the page shows, so focus moves to the new page's heading.
    // Not on the course home's first showing: there the menu button was used, and it is still in place.
    const shown = useRef<string | null>(null);
    useEffect(() => {
        if (shown.current !== lesson) document.getElementById('learn-heading')?.focus({ preventScroll: true });
        shown.current = lesson;
    }, [lesson]);

    if (open) {
        return (
            <CurrentLesson.Provider value={open.id}>
                <LessonView
                    key={open.id}
                    lesson={open}
                    progress={progress}
                    onProgress={change => setProgress(updateProgress(change))}
                    onOpenLesson={onOpenLesson}
                    onOpenTab={onOpenTab}
                />
            </CurrentLesson.Provider>
        );
    }
    if (lesson === WORDS) return <WordList onOpenLesson={onOpenLesson} />;
    return <CourseHome progress={progress} onProgress={setProgress} onOpenLesson={onOpenLesson} unknown={lesson !== null} />;
}
