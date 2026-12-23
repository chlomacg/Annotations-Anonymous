import { useRef, useCallback, useEffect } from 'react';

export function useOnReachTop(onReachTop: () => void, options?: IntersectionObserverInit) {
  const observerRef = useRef<IntersectionObserver | null>(null);
  const callbackRef = useRef(onReachTop);

  // Always keep the latest callback without recreating the observer
  useEffect(() => {
    callbackRef.current = onReachTop;
  });

  const root = options?.root ?? null;
  const rootMargin = options?.rootMargin ?? '0px 0px -99.9% 0px';
  const threshold = options?.threshold ?? 0;

  const ref = useCallback(
    (node: HTMLElement | null) => {
      if (observerRef.current) {
        observerRef.current.disconnect();
        observerRef.current = null;
      }

      if (!node) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            callbackRef.current();
          }
        },
        { root, rootMargin, threshold },
      );

      observer.observe(node);
      observerRef.current = observer;
    },
    [root, rootMargin, threshold],
  );

  return ref;
}
