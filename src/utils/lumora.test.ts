import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeAdaptiveFontSize,
  easeInOutCubic,
  formatLoaderProgress,
  formatLocalClock,
  wrapCarouselIndex,
  computeScrollProgress,
  computeCountUpValue,
  interpolateTrailPoints,
  computeCoverDrawRect,
  validateRequestForm,
  shouldAutoStart,
} from './lumora';

test('computeAdaptiveFontSize returns null at or below 1920px and scales up above', () => {
  assert.equal(computeAdaptiveFontSize(1440), null);
  assert.equal(computeAdaptiveFontSize(1920), null);
  const size2560 = computeAdaptiveFontSize(2560);
  assert.ok(size2560 !== null && size2560 > 16);
  // widthReduction = (1920-2560)/1920 * 100 = -33.3333
  // size = 16 - (16 * -33.3333 * 0.6666)/100 ≈ 19.555
  assert.ok(Math.abs(size2560 - 19.555) < 0.05);
});

test('easeInOutCubic and formatLoaderProgress handle boundaries cleanly', () => {
  assert.equal(easeInOutCubic(-0.2), 0);
  assert.equal(easeInOutCubic(0), 0);
  assert.equal(easeInOutCubic(0.5), 0.5);
  assert.equal(easeInOutCubic(1), 1);
  assert.equal(easeInOutCubic(1.5), 1);

  assert.equal(formatLoaderProgress(0), '000');
  assert.equal(formatLoaderProgress(7.4), '007');
  assert.equal(formatLoaderProgress(99.6), '100');
  assert.equal(formatLoaderProgress(140), '100');
  assert.equal(formatLoaderProgress(-5), '000');
});

test('formatLocalClock formats time without leading hour zero and full month date', () => {
  const morning = new Date(2025, 2, 12, 9, 41, 0);
  assert.deepEqual(formatLocalClock(morning), {
    time: '9:41am',
    date: '12 March, 2025',
  });

  const midnight = new Date(2026, 0, 5, 0, 7, 0);
  assert.deepEqual(formatLocalClock(midnight), {
    time: '12:07am',
    date: '5 January, 2026',
  });

  const afternoon = new Date(2026, 11, 30, 15, 5, 0);
  assert.deepEqual(formatLocalClock(afternoon), {
    time: '3:05pm',
    date: '30 December, 2026',
  });
});

test('wrapCarouselIndex wraps smoothly in both directions', () => {
  assert.equal(wrapCarouselIndex(0, 1, 3), 1);
  assert.equal(wrapCarouselIndex(2, 1, 3), 0);
  assert.equal(wrapCarouselIndex(0, -1, 3), 2);
  assert.equal(wrapCarouselIndex(1, -4, 3), 0);
  assert.equal(wrapCarouselIndex(0, 1, 0), 0);
});

test('computeScrollProgress and computeCountUpValue match top-bottom to center-center trigger', () => {
  const vh = 900;
  const height = 200;
  // Element top at viewport bottom -> 0
  assert.equal(computeScrollProgress(900, height, vh), 0);
  // Element top below viewport bottom -> clamped to 0
  assert.equal(computeScrollProgress(1200, height, vh), 0);
  // Element center at viewport center -> top = 450 - 100 = 350 -> 1
  assert.equal(computeScrollProgress(350, height, vh), 1);
  // Halfway -> top = (900 + 350) / 2 = 625 -> 0.5
  assert.ok(Math.abs(computeScrollProgress(625, height, vh) - 0.5) < 0.001);

  assert.equal(computeCountUpValue(150, 0), 0);
  assert.equal(computeCountUpValue(150, 0.5), 75);
  assert.equal(computeCountUpValue(150, 1), 150);
  assert.equal(computeCountUpValue(98, 1.4), 98);
});

test('interpolateTrailPoints interpolates up to maxPoints cap', () => {
  assert.deepEqual(interpolateTrailPoints(null, { x: 10, y: 20 }, 100), [{ x: 10, y: 20 }]);

  const pts = interpolateTrailPoints({ x: 0, y: 0 }, { x: 100, y: 0 }, 50, 60);
  assert.ok(pts.length > 1 && pts.length <= 60);
  assert.deepEqual(pts[pts.length - 1], { x: 100, y: 0 });

  const capped = interpolateTrailPoints({ x: 0, y: 0 }, { x: 10000, y: 0 }, 10, 60);
  assert.equal(capped.length, 60);
});

test('computeCoverDrawRect centers and covers canvas without distortion', () => {
  const rect = computeCoverDrawRect(1000, 500, 800, 800);
  assert.equal(rect.dh, 800);
  assert.equal(rect.dw, 1600);
  assert.equal(rect.dx, -400);
  assert.equal(rect.dy, 0);
});

test('validateRequestForm enforces required fields and email format', () => {
  assert.deepEqual(
    validateRequestForm({ name: '', email: '', project: '' }),
    {
      name: 'Please enter your name.',
      email: 'Please enter your email address.',
      project: 'Please tell us a bit about your project.',
    },
  );
  assert.equal(
    validateRequestForm({ name: 'Ari', email: 'not-an-email', project: 'Brand site' }).email,
    'Please enter a valid email address.',
  );
  assert.deepEqual(
    validateRequestForm({ name: 'Ari', email: 'ari@lumora.studio', project: 'New website' }),
    {},
  );
});

test('shouldAutoStart parses autostart=1 query param', () => {
  assert.equal(shouldAutoStart('?autostart=1'), true);
  assert.equal(shouldAutoStart('?foo=bar&autostart=1'), true);
  assert.equal(shouldAutoStart('?autostart=0'), false);
  assert.equal(shouldAutoStart(''), false);
});
