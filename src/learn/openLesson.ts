import { createContext } from 'react';

/** Opens a lesson on the Learn tab. App provides it, so a word's popover can link to its lesson from any screen. */
export const OpenLesson = createContext<(lessonId: string) => void>(() => { });

/** The lesson being read, so a word inside it doesn't offer to open the same lesson. */
export const CurrentLesson = createContext<string | null>(null);
