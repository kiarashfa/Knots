import { existsSync } from 'node:fs';
import { expect, test } from 'vitest';
import { knots } from '../../engine/knots';
import { SOCIAL_IMAGE, knotImagePath } from './site';

test.each(knots.map((k) => k.id))('%s has a picture (run `pnpm thumbs`)', (id) => {
  expect(existsSync(new URL(`../../../public${knotImagePath(id)}`, import.meta.url))).toBe(true);
});

test('the site has its one share image (run `pnpm brand`)', () => {
  expect(existsSync(new URL(`../../../public${SOCIAL_IMAGE}`, import.meta.url))).toBe(true);
});
