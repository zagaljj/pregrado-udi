import { careers } from '../data/careers.js';
import { eventList } from './events.js';

// Bundle-leak marker: build assertion A9 fails if this string ever appears in
// dist/assets/*.js (i.e. the client graph pulled in the prerender route table).
export const PRERENDER_ONLY_SENTINEL = 'UDI_PRERENDER_ONLY_7f3a';
// Side-effectful use so tree-shaking can never drop the sentinel from a bundle
// that includes this module (which is exactly what A9 must detect).
globalThis.__UDI_PRERENDER_ONLY__ = PRERENDER_ONLY_SENTINEL;

// Route table (see design 8b): home, careers, events index + one page per
// event, /institucional, /udistore. 404 is emitted
// separately: it is not a route and not in the sitemap.
export const routes = [
  { path: '/', page: 'home' },
  ...careers.map((c) => ({ path: `/carreras/${c.id}`, page: 'career', data: c })),
  { path: '/institucional', page: 'institucional' },
  { path: '/eventos', page: 'eventos' },
  ...eventList.map((e) => ({ path: `/eventos/${e.slug}`, page: 'evento', data: e })),
  { path: '/udistore', page: 'udistore' },
];
