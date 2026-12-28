import { useEffect, useState } from 'react';

export function useAnimatedNumber(target: number, durationMs = 1100): number {
  const [displayValue, setDisplayValue] = useState(target);

  useEffect(() => {
    if (typeof window === 'undefined') {
      setDisplayValue(target);
      return;
    }

    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || durationMs <= 0) {
      setDisplayValue(target);
      return;
    }

    let rafId = 0;
    const startValue = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // Smooth ease-out-quart so numbers decelerate gracefully and settle on exact target
      const eased = 1 - Math.pow(1 - progress, 4);
      const next = Math.round(startValue + (target - startValue) * eased);
      setDisplayValue(next);
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setDisplayValue(target);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [target, durationMs]);

  return displayValue;
}
