import { useEffect, useState } from 'react';
import { LOADER_FILL_MS } from '../data/content';
import { easeInOutCubic, formatLoaderProgress } from '../utils/lumora';
import { LogoMark } from './Icons';

interface PageLoaderProps {
  onComplete: () => void;
}

export function PageLoader({ onComplete }: PageLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    let rafId = 0;
    let exitTimer = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / LOADER_FILL_MS, 1);
      const eased = easeInOutCubic(t);
      const value = Math.round(eased * 100);
      setProgress(value);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setExiting(true);
        exitTimer = window.setTimeout(() => {
          onComplete();
        }, 720);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(exitTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`loader-panel fixed inset-0 z-[120] flex flex-col items-center justify-center gap-[2rem] rounded-b-[2rem] bg-[#0a0a0a] text-white ${
        exiting ? 'is-exiting' : ''
      }`}
      aria-label="Loading Lumora"
      data-testid="page-loader"
    >
      <div
        className={`loader-content flex flex-col items-center gap-[1.25rem] text-center ${
          exiting ? 'is-exiting' : ''
        }`}
      >
        <div className="flex items-center gap-[0.625rem] text-[1.5rem] font-semibold tracking-[-0.02em] sm:text-[1.875rem]">
          <LogoMark className="text-[1.875rem] text-[#cf8047]" />
          <span>Lumora</span>
        </div>
        <p className="max-w-[24ch] text-[0.875rem] leading-[1.5] text-white/55">
          Bold ideas, shipped with quiet precision.
        </p>
      </div>

      <div
        className={`loader-content flex w-[min(22rem,72vw)] flex-col gap-[0.75rem] ${
          exiting ? 'is-exiting' : ''
        }`}
      >
        <div className="h-[1px] w-full overflow-hidden bg-white/15">
          <div
            className="h-full bg-[#cf8047] transition-[width] duration-100 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-[0.75rem] font-medium uppercase tracking-[0.05em] text-white/45">
          <span>Loading</span>
          <span className="tabular-nums text-white/80">
            {formatLoaderProgress(progress)}
          </span>
        </div>
      </div>
    </div>
  );
}
