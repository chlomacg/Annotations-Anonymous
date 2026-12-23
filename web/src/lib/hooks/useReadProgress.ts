import { useState, useEffect, useCallback } from 'react';

export function useReadProgress<T extends HTMLElement = HTMLElement>() {
  const [element, setElement] = useState<T | null>(null);
  const [progress, setProgress] = useState(0);

  // Callback ref safely captures the DOM node without render-time ref access issues
  const ref = useCallback((node: T | null) => {
    setElement(node);
  }, []);

  useEffect(() => {
    if (!element) return;

    const calculateProgress = () => {
      const rect = element.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Total scrollable distance of the element relative to the viewport
      // 0% starts when the top of the element hits the top of the screen
      // 100% finishes when the bottom of the element hits the bottom of the screen
      const totalScrollableDistance = rect.height - windowHeight;

      // Handle short elements that fit entirely within the viewport
      if (totalScrollableDistance <= 0) {
        setProgress(rect.top <= 0 ? 100 : 0);
        return;
      }

      // How far past the top of the viewport the element has scrolled
      const scrolledDistance = -rect.top;

      // Clamp the percentage between 0 and 100
      const rawPercentage = (scrolledDistance / totalScrollableDistance) * 100;
      const clampedPercentage = Math.min(100, Math.max(0, rawPercentage));

      setProgress(clampedPercentage);
    };

    // Run once on mount to set initial state
    calculateProgress();

    // Listen to scroll and resize events
    window.addEventListener('scroll', calculateProgress, { passive: true });
    window.addEventListener('resize', calculateProgress, { passive: true });

    return () => {
      window.removeEventListener('scroll', calculateProgress);
      window.removeEventListener('resize', calculateProgress);
    };
  }, [element]);

  return { ref, progress };
}
