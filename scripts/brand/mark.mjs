// The site's mark: a rope tied in a trefoil (overhand) knot. Geometry only; icons.mjs draws it.
// The curve is sampled, crossings are found, and the strand that goes over at each crossing is
// drawn a second time on top with a gap-coloured outline, which reads as over and under.

import { gold, goldShade } from './palette.mjs';

/** Ground of the dark theme: the tile of every icon and the gap colour at crossings. */
export const GROUND = '#14171c';
/** Rope tones, light to dark, for the fill gradient. */
export const ROPE = [gold, goldShade];

const N = 900;

/** The trefoil, centred on 0,0 and scaled so its widest reach is `radius`. */
export function points(radius) {
  const raw = Array.from({ length: N }, (_, i) => {
    const t = (i / N) * Math.PI * 2;
    return [Math.sin(t) + 2 * Math.sin(2 * t), Math.cos(t) - 2 * Math.cos(2 * t)];
  });
  const xs = raw.map((p) => p[0]);
  const ys = raw.map((p) => p[1]);
  const cx = (Math.max(...xs) + Math.min(...xs)) / 2;
  const cy = (Math.max(...ys) + Math.min(...ys)) / 2;
  const reach = Math.max(...raw.map(([x, y]) => Math.hypot(x - cx, y - cy)));
  return raw.map(([x, y]) => [((x - cx) / reach) * radius, ((y - cy) / reach) * radius]);
}

/** Indexes (along the curve) where the curve crosses itself, as [first pass, second pass]. */
export function crossings(pts) {
  const found = [];
  const at = (i) => pts[((i % N) + N) % N];
  for (let i = 0; i < N; i++) {
    for (let j = i + 3; j < N; j++) {
      if (i === 0 && j >= N - 2) continue;
      const [a, b, c, d] = [at(i), at(i + 1), at(j), at(j + 1)];
      const r = [b[0] - a[0], b[1] - a[1]];
      const s = [d[0] - c[0], d[1] - c[1]];
      const den = r[0] * s[1] - r[1] * s[0];
      if (Math.abs(den) < 1e-12) continue;
      const u = ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / den;
      const v = ((c[0] - a[0]) * r[1] - (c[1] - a[1]) * r[0]) / den;
      if (u >= 0 && u < 1 && v >= 0 && v < 1) found.push([i, j]);
    }
  }
  return found;
}

const fmt = (n) => (Math.round(n * 100) / 100).toString();
/** Path data for the samples from..to; every STEP-th sample is enough to look smooth at icon sizes. */
const STEP = 6;
const path = (pts, from, to, closed) => {
  const parts = [];
  for (let k = from; k <= to + STEP - 1; k += STEP) {
    const [x, y] = pts[((Math.min(k, to) % N) + N) % N];
    parts.push(`${k === from ? 'M' : 'L'}${fmt(x)} ${fmt(y)}`);
  }
  return parts.join('') + (closed ? 'Z' : '');
};

/**
 * Path data of the knot, centred on 0,0: `base` is the whole rope, `overs` are the stretches drawn
 * again on top where a strand passes over another. `width` is the rope's thickness (same units).
 */
export function trefoil(radius, width, reachOver) {
  const pts = points(radius);
  // How many samples to go from a crossing, in one direction, to cover `length` of rope.
  const samples = (from, dir, length) => {
    let run = 0;
    let k = 0;
    while (run < length && k < N / 4) {
      const a = pts[(((from + dir * k) % N) + N) % N];
      const b = pts[(((from + dir * (k + 1)) % N) + N) % N];
      run += Math.hypot(a[0] - b[0], a[1] - b[1]);
      k++;
    }
    return k;
  };
  // Over, under, over, under, over, under along the curve: an alternating knot.
  const events = crossings(pts)
    .flatMap(([i, j]) => [i, j])
    .sort((a, b) => a - b);
  const overs = events
    .filter((_, k) => k % 2 === 0)
    .map((e) => path(pts, e - samples(e, -1, reachOver), e + samples(e, 1, reachOver), false));
  return { base: path(pts, 0, N - 1, true), overs, pts };
}

/** The knot as SVG elements (no wrapper) in a box that goes from -half to +half on both axes. */
export function markElements({ radius, width, gradientId = 'rope', outline = 3, ground = GROUND }) {
  // An over-pass reaches past the strand it crosses by that strand's half width and the gap.
  const { base, overs } = trefoil(radius, width, width / 2 + outline + 0.4);
  const attrs = 'fill="none" stroke-linejoin="round"';
  // The gap outline has flat ends so it never bites into the rope beyond the crossing.
  const rope = (d) =>
    `<path d="${d}" ${attrs} stroke-linecap="butt" stroke="${ground}" stroke-width="${fmt(width + outline * 2)}"/>` +
    `<path d="${d}" ${attrs} stroke-linecap="round" stroke="url(#${gradientId})" stroke-width="${fmt(width)}"/>`;
  const reach = radius + width;
  return (
    `<defs><linearGradient id="${gradientId}" gradientUnits="userSpaceOnUse" x1="${fmt(-reach)}" y1="${fmt(-reach)}" x2="${fmt(reach)}" y2="${fmt(reach)}">` +
    `<stop offset="0" stop-color="${ROPE[0]}"/><stop offset="1" stop-color="${ROPE[1]}"/></linearGradient></defs>` +
    rope(base) +
    overs.map(rope).join('')
  );
}
