import { useEffect, useRef, useState } from 'react';
import { HERO_MEDIA, LIQUID_REVEAL_PARAMS } from '../data/content';
import { usePrefersReducedMotion } from '../hooks/useMotion';
import { computeCoverDrawRect, interpolateTrailPoints } from '../utils/lumora';

export function LiquidReveal() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [baseImgError, setBaseImgError] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { brushRadius, decay, maxDpr, fadeFrames, idleFadeRamp, idleFadeCap, maxInterpPoints } =
      LIQUID_REVEAL_PARAMS;

    // Offscreen cover canvas holding the brush-revealed image (afterSrc = before.jpg)
    const coverCanvas = document.createElement('canvas');
    const coverCtx = coverCanvas.getContext('2d');

    // Offscreen brush canvas for soft radial mask composition
    const brushCanvas = document.createElement('canvas');
    const brushCtx = brushCanvas.getContext('2d');
    if (!coverCtx || !brushCtx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    let width = 0;
    let height = 0;
    let radius = brushRadius * dpr;
    let diameter = Math.ceil(radius * 2);

    const afterImg = new Image();
    let imgLoaded = false;

    const drawCoverImage = () => {
      if (!imgLoaded || width === 0 || height === 0) return;
      coverCtx.clearRect(0, 0, width, height);
      const { dx, dy, dw, dh } = computeCoverDrawRect(
        afterImg.naturalWidth,
        afterImg.naturalHeight,
        width,
        height,
      );
      coverCtx.drawImage(afterImg, dx, dy, dw, dh);
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      width = Math.max(1, Math.round(rect.width * dpr));
      height = Math.max(1, Math.round(rect.height * dpr));

      canvas.width = width;
      canvas.height = height;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;

      coverCanvas.width = width;
      coverCanvas.height = height;

      radius = brushRadius * dpr;
      diameter = Math.ceil(radius * 2);
      brushCanvas.width = diameter;
      brushCanvas.height = diameter;

      drawCoverImage();
    };

    afterImg.onload = () => {
      imgLoaded = true;
      drawCoverImage();
    };
    afterImg.src = HERO_MEDIA.afterSrc;

    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const points: Array<{ x: number; y: number }> = [];
    let lastPoint: { x: number; y: number } | null = null;
    let idle = fadeFrames + 1;
    let rafId = 0;

    const stamp = (x: number, y: number) => {
      if (!imgLoaded) return;
      const half = diameter / 2;

      brushCtx.clearRect(0, 0, diameter, diameter);
      brushCtx.globalCompositeOperation = 'source-over';
      const grad = brushCtx.createRadialGradient(half, half, 0, half, half, radius);
      grad.addColorStop(0, 'rgba(255,255,255,1)');
      grad.addColorStop(0.55, 'rgba(255,255,255,0.82)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      brushCtx.fillStyle = grad;
      brushCtx.fillRect(0, 0, diameter, diameter);

      brushCtx.globalCompositeOperation = 'source-in';
      brushCtx.drawImage(
        coverCanvas,
        x - half,
        y - half,
        diameter,
        diameter,
        0,
        0,
        diameter,
        diameter,
      );

      ctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(brushCanvas, x - half, y - half);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const x = (event.clientX - rect.left) * dpr;
      const y = (event.clientY - rect.top) * dpr;

      if (x < -radius || x > width + radius || y < -radius || y > height + radius) {
        lastPoint = null;
        return;
      }

      const nextPoint = { x, y };
      const interpolated = interpolateTrailPoints(
        lastPoint,
        nextPoint,
        radius,
        maxInterpPoints,
      );
      for (const pt of interpolated) {
        points.push(pt);
      }
      lastPoint = nextPoint;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const tick = () => {
      const drawing = points.length > 0;
      if (drawing) {
        idle = 0;
      } else {
        idle += 1;
      }

      if (idle <= fadeFrames) {
        const fade = drawing
          ? decay
          : Math.min(decay + idle * idleFadeRamp, idleFadeCap);

        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillStyle = `rgba(0,0,0,${fade})`;
        ctx.fillRect(0, 0, width, height);

        if (drawing) {
          for (const pt of points) {
            stamp(pt.x, pt.y);
          }
          points.length = 0;
        }

        if (idle === fadeFrames) {
          ctx.clearRect(0, 0, width, height);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      ro.disconnect();
    };
  }, [prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-0 overflow-hidden bg-gradient-to-br from-[#ecebe9] to-[#c9c9c9]"
      data-testid="liquid-reveal"
    >
      {!baseImgError ? (
        <img
          src={HERO_MEDIA.beforeSrc}
          alt="Lumora design and engineering studio showcase"
          referrerPolicy="no-referrer"
          onError={() => setBaseImgError(true)}
          className="absolute inset-0 h-full w-full object-cover"
          loading="eager"
          decoding="async"
        />
      ) : (
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#ecebe9] via-[#dcdad6] to-[#c9c9c9]"
          aria-hidden="true"
        />
      )}
      {!prefersReducedMotion && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          data-testid="liquid-reveal-canvas"
          className="pointer-events-none absolute inset-0 h-full w-full"
        />
      )}
    </div>
  );
}
