import { useSyncExternalStore } from 'react';

const NARROW = '(max-width: 639px)';
const subscribe = (cb: () => void) => {
    const q = window.matchMedia(NARROW);
    q.addEventListener('change', cb);
    return () => q.removeEventListener('change', cb);
};

/** True on phone-width screens, where charts draw fewer markers and date labels. */
export const useNarrow = () => useSyncExternalStore(subscribe, () => window.matchMedia(NARROW).matches);
