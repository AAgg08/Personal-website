const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

/**
 * Adaptive grid root font-size scale-up formula above 1920px.
 * Returns null when the viewport should rely on CSS media queries (<= 1920px).
 */
export function computeAdaptiveFontSize(
  viewportWidth: number,
  fontBase = 16,
  baseWidth = 1920,
  coef = 0.6666,
): number | null {
  const widthReduction = ((baseWidth - viewportWidth) / baseWidth) * 100;
  const size = fontBase - (fontBase * (widthReduction * coef)) / 100;
  return size > fontBase ? size : null;
}

/**
 * Cubic ease-in-out used by PageLoader progress counter.
 */
export function easeInOutCubic(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return clamped < 0.5
    ? 4 * clamped * clamped * clamped
    : 1 - Math.pow(-2 * clamped + 2, 3) / 2;
}

/**
 * Formats loader percentage as 3-digit zero-padded string (000..100).
 */
export function formatLoaderProgress(value: number): string {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  return String(clamped).padStart(3, '0');
}

/**
 * Formats local clock time (H:MMam/pm, no leading zero on hour) and date (D Month, YYYY).
 */
export function formatLocalClock(date: Date): { time: string; date: string } {
  const hours24 = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const meridiem = hours24 >= 12 ? 'pm' : 'am';
  const hours12 = hours24 % 12 || 12;
  const time = `${hours12}:${minutes}${meridiem}`;

  const day = date.getDate();
  const month = MONTH_NAMES[date.getMonth()];
  const year = date.getFullYear();
  const formattedDate = `${day} ${month}, ${year}`;

  return { time, date: formattedDate };
}

/**
 * Wraps carousel index forward or backward across length items.
 */
export function wrapCarouselIndex(current: number, step: number, length: number): number {
  if (length <= 0) return 0;
  return (((current + step) % length) + length) % length;
}

/**
 * Computes scroll-progress in [0, 1] from start="top bottom" to end="center center".
 * progress = 0 when element top reaches viewport bottom;
 * progress = 1 when element center reaches viewport center.
 */
export function computeScrollProgress(
  rectTop: number,
  rectHeight: number,
  viewportHeight: number,
): number {
  if (viewportHeight <= 0) return 1;
  const startTop = viewportHeight;
  const endTop = viewportHeight / 2 - rectHeight / 2;
  const range = startTop - endTop;
  if (range <= 0) return rectTop <= startTop ? 1 : 0;
  const raw = (startTop - rectTop) / range;
  return Math.max(0, Math.min(1, raw));
}

/**
 * Computes integer stat display value from scroll progress.
 */
export function computeCountUpValue(target: number, progress: number): number {
  const clamped = Math.max(0, Math.min(1, progress));
  return Math.round(clamped * target);
}

/**
 * Interpolates pointer trail points between two canvas coordinates.
 */
export function interpolateTrailPoints(
  from: { x: number; y: number } | null,
  to: { x: number; y: number },
  radius: number,
  maxPoints = 60,
): Array<{ x: number; y: number }> {
  if (!from) return [to];
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const dist = Math.hypot(dx, dy);
  const step = Math.max(radius * 0.3, 1);
  const n = Math.min(Math.ceil(dist / step), maxPoints);
  if (n <= 1) return [to];

  const points: Array<{ x: number; y: number }> = [];
  for (let i = 1; i <= n; i++) {
    const ratio = i / n;
    points.push({
      x: from.x + dx * ratio,
      y: from.y + dy * ratio,
    });
  }
  return points;
}

/**
 * Computes object-fit: cover destination rectangle for drawing an image onto a canvas.
 */
export function computeCoverDrawRect(
  imgWidth: number,
  imgHeight: number,
  canvasWidth: number,
  canvasHeight: number,
): { dx: number; dy: number; dw: number; dh: number } {
  if (imgWidth <= 0 || imgHeight <= 0 || canvasWidth <= 0 || canvasHeight <= 0) {
    return { dx: 0, dy: 0, dw: canvasWidth, dh: canvasHeight };
  }
  const scale = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight);
  const dw = imgWidth * scale;
  const dh = imgHeight * scale;
  const dx = (canvasWidth - dw) / 2;
  const dy = (canvasHeight - dh) / 2;
  return { dx, dy, dw, dh };
}

/**
 * Validates the request modal form fields.
 */
export interface RequestFormValues {
  name: string;
  email: string;
  project: string;
}

export interface RequestFormErrors {
  name?: string;
  email?: string;
  project?: string;
}

export function validateRequestForm(values: RequestFormValues): RequestFormErrors {
  const errors: RequestFormErrors = {};
  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  }
  const trimmedEmail = values.email.trim();
  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.project.trim()) {
    errors.project = 'Please tell us a bit about your project.';
  }
  return errors;
}

/**
 * Checks whether the current URL requests skipping the intro loader (`?autostart=1`).
 */
export function shouldAutoStart(search: string): boolean {
  try {
    const params = new URLSearchParams(search);
    return params.get('autostart') === '1';
  } catch {
    return false;
  }
}
