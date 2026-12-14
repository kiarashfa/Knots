// Draws the favicon set into public/ from the mark in mark.mjs:
//   npm run brand:icons        (or: node scripts/brand/icons.mjs)
// favicon.svg, favicon.ico (16, 32, 48), apple-touch-icon.png, icon-192.png, icon-512.png and
// icon-maskable-512.png. PNGs are drawn by Google Chrome (set CHROME_PATH to use another binary).
// The page ground and the manifest colours are in src/app/shared/ui/ThemeToggle.tsx (THEME_COLOR)
// and public/site.webmanifest: change them together.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { GROUND, markElements } from './mark.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const out = (file) => resolve(root, 'public', file);

/** The icon as SVG: a 64 x 64 tile with the knot. `round` rounds the corners; `fit` scales the knot. */
function icon({ round, fit = 1 }) {
  const k = 19 * fit; // the knot's reach in tile units (the tile is 64 wide)
  const width = 4.8 * fit;
  const body = markElements({ radius: k, width, outline: 1.7 * fit });
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">` +
    `<rect width="64" height="64"${round ? ' rx="14"' : ''} fill="${GROUND}"/>` +
    `<g transform="translate(32 32)">${body}</g></svg>`
  );
}

const browser = await chromium.launch(
  process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' },
);
const page = await (await browser.newContext()).newPage();
async function png(svg, size, transparent = false) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(
    `<style>html,body{margin:0;background:transparent}svg{display:block;width:${size}px;height:${size}px}</style>${svg}`,
  );
  return page.screenshot({ type: 'png', omitBackground: transparent });
}

/** A .ico holding PNG frames (supported by every browser since Windows Vista). */
function ico(frames) {
  const head = Buffer.alloc(6);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(frames.length, 4);
  let offset = 6 + frames.length * 16;
  const entries = frames.map(({ size, data }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size, 0);
    e.writeUInt8(size, 1);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(data.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += data.length;
    return e;
  });
  return Buffer.concat([head, ...entries, ...frames.map((f) => f.data)]);
}

try {
  mkdirSync(out('.'), { recursive: true });
  const rounded = icon({ round: true });
  const square = icon({ round: false });
  writeFileSync(out('favicon.svg'), rounded + '\n');
  writeFileSync(
    out('favicon.ico'),
    ico(
      await Promise.all(
        [16, 32, 48].map(async (size) => ({ size, data: await png(rounded, size, true) })),
      ),
    ),
  );
  writeFileSync(out('apple-touch-icon.png'), await png(square, 180));
  writeFileSync(out('icon-192.png'), await png(square, 192));
  writeFileSync(out('icon-512.png'), await png(square, 512));
  // Maskable: full bleed, everything important inside the central 80 % circle.
  writeFileSync(out('icon-maskable-512.png'), await png(icon({ round: false, fit: 0.8 }), 512));
  console.log(
    'brand:icons: wrote favicon.svg, favicon.ico, apple-touch-icon.png, icon-192.png, icon-512.png, icon-maskable-512.png in public/',
  );
} finally {
  await browser.close();
}
