import { SITE_URL, SITE_NAME, SITE_LOCALE, OG_IMAGE_PATH, OG_IMAGE_WIDTH, OG_IMAGE_HEIGHT, OG_IMAGE_ALT } from '../config/site.js';
import { esc, jsonld } from './html.js';

const TITLE_MAX = 60;
const DESC_MAX = 155;

// Build-time warnings (never fatal). Collected here, printed by prerender.mjs.
export const headWarnings = [];

export const canonicalFor = (path) => SITE_URL + path; // '/' for home, no trailing slash elsewhere

/**
 * @param {object} p
 * @param {string} p.path
 * @param {string} p.title
 * @param {string} p.description
 * @param {'website'|'article'} [p.ogType]
 * @param {boolean} [p.noindex]
 * @param {{href:string,as:string,type?:string}[]} [p.preload]  resource hints for the LCP asset
 * @param {object[]} [p.jsonLd]   objects serialized as separate JSON-LD blocks
 */
export function renderHead({ path, title, description, ogType = 'website', noindex = false, preload = [], jsonLd = [] }) {
  if (title.length > TITLE_MAX) headWarnings.push(`${path}: title is ${title.length} chars (> ${TITLE_MAX})`);
  if (description.length > DESC_MAX) headWarnings.push(`${path}: description is ${description.length} chars (> ${DESC_MAX})`);

  const url = canonicalFor(path);
  const image = SITE_URL + OG_IMAGE_PATH;
  const robots = noindex ? 'noindex,follow' : 'index,follow';

  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}">`,
    `<meta name="robots" content="${robots}">`,
    ...(noindex ? [] : [`<link rel="canonical" href="${esc(url)}">`]),
    `<meta name="theme-color" content="#D31011">`,
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(description)}">`,
    ...(noindex ? [] : [`<meta property="og:url" content="${esc(url)}">`]),
    `<meta property="og:type" content="${ogType}">`,
    `<meta property="og:image" content="${esc(image)}">`,
    `<meta property="og:image:width" content="${OG_IMAGE_WIDTH}">`,
    `<meta property="og:image:height" content="${OG_IMAGE_HEIGHT}">`,
    `<meta property="og:image:alt" content="${esc(OG_IMAGE_ALT)}">`,
    `<meta property="og:locale" content="${SITE_LOCALE}">`,
    `<meta property="og:site_name" content="${esc(SITE_NAME)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(title)}">`,
    `<meta name="twitter:description" content="${esc(description)}">`,
    `<meta name="twitter:image" content="${esc(image)}">`,
    ...preload.map((r) => `<link rel="preload" href="${esc(r.href)}" as="${r.as}"${r.type ? ` type="${r.type}"` : ''} fetchpriority="high">`),
    ...jsonLd.map((o) => `<script type="application/ld+json">${jsonld(o)}</script>`),
  ].join('\n');
}
