/** Where the site is served: a GitHub Pages project site. The only place the address lives. */
export const SITE_ORIGIN = 'https://kiarashfa.github.io';
/** The path the site is served under, with a leading and a trailing slash (the repository name). */
export const BASE_PATH = '/Knots/';
export const SITE_URL = `${SITE_ORIGIN}${BASE_PATH}`;
export const SITE_NAME = 'Knots Made Easy';
export const SITE_DESCRIPTION =
  'See how knots are tied, step by step, with a physically simulated rope.';
export const REPO_URL = 'https://github.com/kiarashfa/Knots';

/** A knot's page, as the router sees it (without the base path); the trailing slash matches the prerendered knots/<id>/index.html. */
export const knotPath = (id: string) => `/knots/${encodeURIComponent(id)}/`;
/** A knot's finished-state picture, relative to the site root: the picker card and the poster. Made by `pnpm thumbs`. */
export const knotImagePath = (id: string) => `/thumbs/${encodeURIComponent(id)}.jpg`;
/** The one share image of the site (also the GitHub social preview). Made by `pnpm brand`. */
export const SOCIAL_IMAGE = '/og-image.jpg';

/** A file in `public/`, as the browser asks for it: the base path in front. */
export const assetPath = (path: string) => `${BASE_PATH}${path.replace(/^\//, '')}`;
/** A full address, for share previews and the sitemap. Takes a router path or a site-root path. */
export const absoluteUrl = (path: string) => new URL(path.replace(/^\//, ''), SITE_URL).href;
