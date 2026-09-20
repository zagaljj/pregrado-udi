import { careers } from '../data/careers.js';

// Bundle-leak marker: build assertion A9 fails if this string ever appears in
// dist/assets/*.js (i.e. the client graph pulled in the prerender route table).
export const PRERENDER_ONLY_SENTINEL = 'UDI_PRERENDER_ONLY_7f3a';
// Side-effectful use so tree-shaking can never drop the sentinel from a bundle
// that includes this module (which is exactly what A9 must detect).
globalThis.__UDI_PRERENDER_ONLY__ = PRERENDER_ONLY_SENTINEL;

// S1 table (see design 8b): home + one page per career. /institucional,
// /eventos, /eventos/<slug> and /udistore arrive in later slices. 404 is emitted
// separately: it is not a route and not in the sitemap.
export const routes = [
  { path: '/', page: 'home' },
  ...careers.map((c) => ({ path: `/carreras/${c.id}`, page: 'career', data: c })),
];
