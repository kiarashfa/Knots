/**
 * The not-found picture: the site's trefoil knot, undone. Drawn with the same geometry as the icon
 * (scripts/brand/mark.mjs): the rope is cut in one arc and both ends fray. The gaps at crossings take
 * the page colour, so it works in the light and dark theme; the rope itself keeps its fixed tan.
 */
const BASE =
  'M-18.5 -6.3L-18.7 -9.1L-18.6 -11.7L-18.4 -14.3L-18 -16.8L-17.4 -19.3L-16.7 -21.6L-15.8 -23.7L-14.8 -25.7L-13.7 -27.6L-12.4 -29.3L-11 -30.8L-9.5 -32.1L-8 -33.2L-6.4 -34.1L-4.7 -34.8L-2.9 -35.3L-1.2 -35.5L0.6 -35.6L2.4 -35.4L4.1 -35L5.8 -34.4L7.4 -33.5L9 -32.5L10.5 -31.2L12 -29.8L13.3 -28.2L14.5 -26.4L15.5 -24.4L16.4 -22.3L17.2 -20L17.8 -17.7L18.3 -15.2L18.6 -12.6L18.7 -10L18.6 -7.3L18.3 -4.5L17.9 -1.7L17.3 1L16.5 3.8L15.5 6.6L14.4 9.3L13.1 11.9L11.7 14.5L10.1 16.9L8.4 19.3L6.5 21.6L4.5 23.7L2.5 25.6L0.3 27.5L-1.9 29.1L-4.2 30.6L-6.6 31.9L-8.9 33L-11.3 33.9L-13.7 34.6L-16 35.1L-18.3 35.5L-20.6 35.6L-22.8 35.5L-24.9 35.3L-26.8 34.8L-28.7 34.2L-30.5 33.4L-32.1 32.4L-33.5 31.3L-34.8 30.1L-35.9 28.7L-36.8 27.2L-37.5 25.6L-38.1 23.8L-38.4 22.1L-38.5 20.2L-38.4 18.3L-38 16.4L-37.5 14.4L-36.7 12.5L-35.8 10.5L-34.6 8.6L-33.2 6.8L-31.7 5L-29.9 3.3L-28 1.7L-25.9 0.1L-23.7 -1.3L-21.3 -2.6L-18.8 -3.7L-16.2 -4.8L-13.4 -5.6L-10.7 -6.3L-7.8 -6.9L-4.9 -7.2L-2 -7.4L1 -7.5L3.9 -7.3L6.8 -7L9.7 -6.5L12.5 -5.9L15.3 -5.1L17.9 -4.1L20.5 -3L22.9 -1.7L25.2 -0.4L27.3 1.1L29.3 2.7L31.1 4.4L32.7 6.2L34.2 8L35.4 9.9L36.4 11.8L37.3 13.8L37.9 15.7L38.3 17.7L38.5 19.6L38.4 21.4L38.2 23.3L37.7 25L37.1 26.6L36.2 28.2L35.2 29.6L34 30.9L32.6 32.1L31 33.1L29.3 34L27.5 34.6L25.5 35.1L23.5 35.5L21.3 35.6L19.1 35.5L16.8 35.3L14.5 34.8L12.1 34.2L9.7 33.3L7.4 32.3L5 31L2.7 29.6L1.9 29.1';
const OVERS = [
  'M12.1 -6L14.8 -5.2L17.5 -4.3L20 -3.2L22.5 -2L23.3 -1.5',
  'M-16.9 2.4L-17.6 -0.3L-18.1 -3.1L-18.5 -5.9L-18.6 -8.6L-18.7 -9.5',
  'M4.9 23.3L2.8 25.3L0.7 27.2L-1.6 28.8L-3.8 30.3L-4.6 30.8',
];
const FRAYS =
  'M-18.5 -6.3Q-22.8 -8.7 -23.9 -13.5 M-18.5 -6.3Q-22.2 -11.5 -22 -17.8 M-18.5 -6.3Q-20.2 -11.9 -17.9 -17.3 M-18.5 -6.3Q-18.8 -10.8 -15.4 -13.7 M1.9 29.1Q6.6 27.4 10.9 29.7 M1.9 29.1Q8.2 29.7 12.9 34 M1.9 29.1Q7.3 31.5 9.8 36.8 M1.9 29.1Q5.5 31.8 5.4 36.3';
const WIDTH = 6.4;

export function UndoneKnot({ className }: { className?: string }) {
  const gap = { stroke: 'var(--paper)' };
  const rope = (d: string, key: string) => (
    <g key={key} fill="none" strokeLinejoin="round">
      <path d={d} style={gap} strokeLinecap="butt" strokeWidth={WIDTH + 4.4} />
      <path d={d} stroke="url(#undone-rope)" strokeLinecap="round" strokeWidth={WIDTH} />
    </g>
  );
  return (
    <svg
      className={className}
      viewBox="-58.9 -56.0 117.7 112.0"
      role="img"
      aria-label="A rope that was tied in a knot and has come undone"
    >
      <defs>
        <linearGradient
          id="undone-rope"
          gradientUnits="userSpaceOnUse"
          x1="-52"
          y1="-52"
          x2="52"
          y2="52"
        >
          <stop offset="0" style={{ stopColor: 'var(--gold)' }} />
          <stop offset="1" style={{ stopColor: 'var(--gold-shade)' }} />
        </linearGradient>
      </defs>
      {rope(BASE, 'base')}
      {OVERS.map((d, i) => rope(d, `over-${i}`))}
      <path
        d={FRAYS}
        fill="none"
        stroke="var(--gold-shade)"
        strokeLinecap="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}
