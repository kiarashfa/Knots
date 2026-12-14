// The brand colors, read from the one place they are written: the tokens at the top of
// src/app/styles/global.css. Change a color there and rerun `pnpm brand` and `pnpm brand:icons`.
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../../src/app/styles/global.css', import.meta.url), 'utf8');

/** The hex value of a `--name: #rrggbb` token in global.css. */
function token(name) {
  const match = css.match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})\\b`));
  if (!match) throw new Error(`palette: --${name} is missing from src/app/styles/global.css`);
  return match[1];
}

/** Primary, light and dark tone of the favicon rope. */
export const gold = token('gold');
export const goldShade = token('gold-shade');
/** Secondary, as used on dark surfaces and light ones. */
export const blue = token('blue');
