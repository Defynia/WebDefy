import { useSyncExternalStore } from 'react';

// true/false según la media query; re-renderiza al cruzar el breakpoint.
export function useMedia(query) {
  return useSyncExternalStore(
    (cb) => { const mq = matchMedia(query); mq.addEventListener('change', cb); return () => mq.removeEventListener('change', cb); },
    () => matchMedia(query).matches,
    () => false,
  );
}
export const reducedMotion = () => document.documentElement.classList.contains('reduce-motion');
