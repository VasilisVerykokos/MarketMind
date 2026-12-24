/** Which lessons were finished, and where the reader is now. Kept in this browser only. */
export interface Progress {
    done: string[];
    /** The lesson opened last, and its screen, so a reload or "Continue" returns there. */
    last: string | null;
    step: number;
}

const KEY = 'mm-learn-progress';
const HINT_KEY = 'mm-learn-hint';
const NONE: Progress = { done: [], last: null, step: 0 };
const isId = (v: unknown): v is string => typeof v === 'string' && /^[a-z0-9-]{1,40}$/.test(v);

/** Storage can hold anything (an older version, an edit by hand), so every field is checked. */
export const parseProgress = (raw: string | null): Progress => {
    let v: unknown = null;
    try { v = JSON.parse(raw ?? 'null'); } catch { /* not ours: start clean */ }
    if (!v || typeof v !== 'object') return NONE;
    const { done, last, step } = v as Record<string, unknown>;
    return {
        done: Array.isArray(done) ? [...new Set(done.filter(isId))] : [],
        last: isId(last) ? last : null,
        step: Number.isInteger(step) && (step as number) >= 0 ? (step as number) : 0,
    };
};

/** The lesson to suggest: the open one if unfinished, else the next unfinished after it, else the first unfinished. */
export const nextUp = (ids: readonly string[], { done, last }: Progress): string | null => {
    const from = Math.max(0, ids.indexOf(last ?? ''));
    return [...ids.slice(from), ...ids.slice(0, from)].find(id => !done.includes(id)) ?? null;
};

// Used when the browser blocks storage, so progress still holds until the page closes
let memory: Progress | null = null;

export const readProgress = (): Progress => {
    if (memory) return memory;
    try { return parseProgress(localStorage.getItem(KEY)); } catch { return NONE; }
};

/** Changes the saved progress, not a copy held since the page opened, so two browser tabs don't undo each other. */
export const updateProgress = (change: (p: Progress) => Progress): Progress => {
    const next = change(readProgress());
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { memory = next; }
    return next;
};

/** A finished lesson that is opened again starts from its beginning. */
export const restartIfDone = (id: string) => {
    const p = readProgress();
    if (p.last === id && p.done.includes(id)) updateProgress(now => ({ ...now, step: 0 }));
};

export const clearProgress = () => updateProgress(() => NONE);

/** The Stock tab's line about the course: for people who finished no lesson and have not closed it. */
export const showsLearnHint = () => {
    try { return readProgress().done.length === 0 && localStorage.getItem(HINT_KEY) !== 'off'; } catch { return false; }
};
export const closeLearnHint = () => {
    try { localStorage.setItem(HINT_KEY, 'off'); } catch { /* it just comes back next time */ }
};
