import { useEffect, useRef, useState } from 'react';
import { STAT_ITEMS } from '../data/content';
import { usePrefersReducedMotion } from '../hooks/useMotion';
import { computeCountUpValue, computeScrollProgress } from '../utils/lumora';
import { Eyebrow, LineReveal, Reveal } from './Primitives';

export function Stats() {
  const gridRef = useRef<HTMLUListElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [progress, setProgress] = useState(prefersReducedMotion ? 1 : 0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setProgress(1);
      return;
    }

    let lastUpdate = 0;
    let maxProgress = 0;

    const update = () => {
      const now = performance.now();
      if (now - lastUpdate < 30) return;
      lastUpdate = now;

      const el = gridRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const next = computeScrollProgress(rect.top, rect.height, window.innerHeight);
      // Keep the highest reached progress so numbers count up smoothly as user scrolls past
      if (next >= maxProgress) {
        maxProgress = next;
        setProgress(next);
      } else if (rect.top > window.innerHeight) {
        maxProgress = next;
        setProgress(next);
      }
    };

    const onScroll = () => update();
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [prefersReducedMotion]);

  return (
    <section id="careers" className="bg-white">
      <div className="shell px-[1.25rem] pb-[5rem] sm:px-[2rem] lg:pb-[7rem]">
        <Reveal y={40} scaleFrom={0.99} duration={850}>
          <div className="rounded-[2rem] bg-[#0a0a0a] px-[1.5rem] py-[3rem] text-white sm:px-[2rem] sm:py-[4rem] md:px-[4rem]">
            <Eyebrow tone="light">By the numbers</Eyebrow>

            <h2 className="mt-[1rem] max-w-[20ch] text-[1.875rem] font-medium leading-[1.15] tracking-[-0.01em] text-white md:text-[2.25rem]">
              <LineReveal delay={120} lines={['Proof in the work, not the words.']} />
            </h2>

            <ul
              ref={gridRef}
              className="mt-[3.5rem] grid grid-cols-2 gap-x-[2rem] gap-y-[3rem] lg:grid-cols-4"
            >
              {STAT_ITEMS.map((stat, index) => (
                <li key={stat.label}>
                  <Reveal y={20} delay={index * 90} duration={750}>
                    <div
                      className="text-[3rem] font-semibold leading-none tracking-[-0.02em] tabular-nums sm:text-[3.75rem] md:text-[4.5rem]"
                      aria-label={`${stat.value}${stat.suffix} ${stat.label}`}
                    >
                      {computeCountUpValue(stat.value, progress)}
                      {stat.suffix}
                    </div>
                    <p className="mt-[0.75rem] text-[0.875rem] text-white/55">
                      {stat.label}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
