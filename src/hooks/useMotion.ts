import { useEffect, useRef, useState } from 'react';
import { CLOCK_FALLBACK } from '../data/content';
import { computeAdaptiveFontSize, formatLocalClock } from '../utils/lumora';

/**
 * Applies adaptive grid scale-up above 1920px; clears inline font-size below so CSS media queries drive.
 */
export function useAdaptiveGrid(): void {
  useEffect(() => {
    function applyAdaptiveGrid() {
      const size = computeAdaptiveFontSize(window.innerWidth);
      if (size !== null) {
        document.documentElement.style.fontSize = `${size}px`;
      } else {
        document.documentElement.style.removeProperty('font-size');
      }
    }
    applyAdaptiveGrid();
    window.addEventListener('resize', applyAdaptiveGrid);
    return () => {
      window.removeEventListener('resize', applyAdaptiveGrid);
      document.documentElement.style.removeProperty('font-size');
    };
  }, []);
}

/**
 * Live local clock updated every second. Shows fallback before first tick.
 */
export function useLocalClock(): { time: string; date: string } {
  const [clock, setClock] = useState<{ time: string; date: string }>({
    time: CLOCK_FALLBACK.time,
    date: CLOCK_FALLBACK.date,
  });

  useEffect(() => {
    const tick = () => setClock(formatLocalClock(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return clock;
}

/**
 * Detects prefers-reduced-motion media query.
 */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

/**
 * IntersectionObserver once-only visibility hook, optionally gated by a `ready` boolean.
 */
export function useRevealOnce<T extends HTMLElement>(
  enabled = true,
  threshold = 0.12,
  rootMargin = '0px 0px -4% 0px',
) {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!enabled || visible) return;
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [enabled, visible, threshold, rootMargin]);

  return { ref, visible };
}

/**
 * Critically-ish damped spring interpolation helper for discrete state transitions.
 */
export function runSpring(
  from: number,
  to: number,
  tension: number,
  friction: number,
  onUpdate: (value: number) => void,
  onComplete?: () => void,
): () => void {
  let x = from;
  let v = 0;
  let frameId = 0;
  let lastTime = performance.now();
  let stopped = false;

  const step = (now: number) => {
    if (stopped) return;
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    const accel = tension * (to - x) - friction * v;
    v += accel * dt;
    x += v * dt;

    if (Math.abs(to - x) < 0.001 && Math.abs(v) < 0.001) {
      onUpdate(to);
      onComplete?.();
      return;
    }

    onUpdate(x);
    frameId = requestAnimationFrame(step);
  };

  frameId = requestAnimationFrame(step);
  return () => {
    stopped = true;
    cancelAnimationFrame(frameId);
  };
}
