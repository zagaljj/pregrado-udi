// Post-build prerender. Runs AFTER `vite build` (client) and
// `vite build --ssr src/prerender/entry.js --outDir .prerender`.
//
//  1. reads dist/index.html (Vite's output) and extracts the hashed script and
//     stylesheet tags,
//  2. imports the SSR bundle and renders every route + the 404 page,
//  3. writes dist/**, sitemap.xml and robots.txt,
//  4. runs the build assertions (A1-A13).
//
// Any assertion failure sets process.exitCode = 1 and names the route.
import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { checkContentImage } from '../src/prerender/content-images.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const SSR_DIR = path.join(ROOT, '.prerender');

const failures = [];
const warnings = [];
const fail = (where, msg) => failures.push(`  [FAIL] ${where}: ${msg}`);

// ---------------------------------------------------------------- assets
const viteIndex = await readFile(path.join(DIST, 'index.html'), 'utf8');
const scriptTags = viteIndex.match(/<script\b[^>]*\bsrc="[^"]+"[^>]*><\/script>/g) ?? [];
const styleTags = viteIndex.match(/<link\b[^>]*rel="stylesheet"[^>]*>/g) ?? [];
const modulePreloadTags = viteIndex.match(/<link\b[^>]*rel="modulepreload"[^>]*>/g) ?? [];

if (scriptTags.length < 1) fail('dist/index.html', 'expected at least one hashed <script src>');
if (styleTags.length < 1) fail('dist/index.html', 'expected at least one hashed stylesheet <link>');
for (const tag of [...scriptTags, ...styleTags, ...modulePreloadTags]) {
  const url = /(?:src|href)="([^"]+)"/.exec(tag)?.[1] ?? '';
  // A relative path would break at /carreras/<id>.
  if (!url.startsWith('/')) fail('dist/index.html', `asset URL is not root-absolute: ${url}`);
}
const assets = { styles: [...styleTags], scripts: [...modulePreloadTags, ...scriptTags] };

// ---------------------------------------------------------------- SSR bundle
const ssrFiles = existsSync(SSR_DIR) ? (await readdir(SSR_DIR)).filter((f) => f.endsWith('.js')) : [];
if (ssrFiles.length !== 1) {
  console.error(
    `[prerender] expected exactly one .prerender/*.js, found ${ssrFiles.length}. ` +
      `Directory contents: ${existsSync(SSR_DIR) ? (await readdir(SSR_DIR)).join(', ') || '(empty)' : '(missing)'}`
  );
  process.exit(1);
}
const entry = await import(pathToFileURL(path.join(SSR_DIR, ssrFiles[0])).href);
const {
  routes,
  renderDocument,
  eventFiles,
  validateEvent,
  careerFiles,
  validateCareer,
  careerDevFiles,
  validateCareerDev,
  productFiles,
  validateProduct,
  udiStoreSettingsFile,
  validateUdiStoreSettings,
} = entry;

const siteCfg = await import(pathToFileURL(path.join(ROOT, 'src/config/site.js')).href);
const { SITE_URL, SITE_URL_IS_PLACEHOLDER } = siteCfg;

// A production deploy must never ship canonical/sitemap URLs on the placeholder.
if (SITE_URL_IS_PLACEHOLDER && process.env.VERCEL_ENV === 'production') {
  console.error(
    `[prerender] SITE_URL is still the placeholder (${SITE_URL}) in a production build. ` +
      'Set the real origin in src/config/site.js before deploying to production.'
  );
  process.exit(1);
}

// ---------------------------------------------------------------- render + emit
const notFoundRoute = { path: '/404', page: 'notfound' };
const documents = new Map(); // emitted URL path -> { file, html }

const fileFor = (routePath) =>
  routePath === '/' ? path.join(DIST, 'index.html') : path.join(DIST, routePath, 'index.html');

for (const route of routes) {
  documents.set(route.path, { file: fileFor(route.path), html: renderDocument(route, { assets }) });
}
const notFoundHtml = renderDocument(notFoundRoute, { assets });

for (const { file, html } of documents.values()) {
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, html); // dist/index.html is overwritten by the rendered home
}
await writeFile(path.join(DIST, '404.html'), notFoundHtml);

const sitemap =
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  routes
    .map((r) => `  <url><loc>${SITE_URL}${r.path}</loc></url>`)
    .join('\n') +
  `\n</urlset>\n`;
await writeFile(path.join(DIST, 'sitemap.xml'), sitemap);

const robots = `User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ${SITE_URL}/sitemap.xml\n`;
await writeFile(path.join(DIST, 'robots.txt'), robots);

// ---------------------------------------------------------------- assertions
const idsOf = (html) => [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
const COLLISION_SET = new Set([
  'contact-form', 'name', 'phone', 'parent-phone', 'grade', 'school', 'career', 'company',
  'contact-submit', 'form-status', 'contacto', 'comparison-select-a', 'comparison-select-b',
  'admission-desc-1', 'admission-desc-2', 'admission-desc-3', 'admission-desc-4',
]);

const allDocs = [
  ...[...documents.entries()].map(([p, d]) => ({ path: p, html: d.html, isRoute: true })),
  { path: '/404', html: notFoundHtml, isRoute: false },
];
const idsByPath = new Map(allDocs.map((d) => [d.path, new Set(idsOf(d.html))]));
const emittedRoutePaths = new Set(routes.map((r) => r.path));
const homeIds = idsByPath.get('/') ?? new Set();

// Static files that legitimately exist under public/ and may be linked.
const isPublicFile = (p) => existsSync(path.join(ROOT, 'public', p));

const normalize = (p) => (p.length > 1 ? p.replace(/\/$/, '') : p);

for (const doc of allDocs) {
  const where = doc.path;
  const body = doc.html;

  // A1: exactly one <h1>.
  const h1s = (body.match(/<h1[\s>]/g) ?? []).length;
  if (h1s !== 1) fail(where, `A1 expected exactly 1 <h1>, found ${h1s}`);

  // A10: heading outline never skips a level (h1 -> h3 is a failure).
  let prevLevel = 0;
  for (const m of body.matchAll(/<h([1-6])[\s>]/g)) {
    const level = Number(m[1]);
    if (prevLevel && level > prevLevel + 1) {
      fail(where, `A10 heading level skipped (h${prevLevel} -> h${level})`);
      break;
    }
    prevLevel = level;
  }

  // A11: every <img> declares alt and none renders "undefined".
  for (const m of body.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt=/.test(m[0])) fail(where, `A11 <img> without alt: ${m[0].slice(0, 80)}`);
    else if (/\salt="(undefined|null)"/.test(m[0])) fail(where, `A11 <img> alt renders "undefined": ${m[0].slice(0, 80)}`);
    // alt="" is allowed: decorative images sit next to a text label (shield chips, career photos).
  }

  // A2: #contact-form <= 1 everywhere, === 1 on / and /carreras/*.
  const forms = (body.match(/\sid="contact-form"/g) ?? []).length;
  if (forms > 1) fail(where, `A2 duplicate id="contact-form" (${forms})`);
  if ((doc.path === '/' || doc.path.startsWith('/carreras/')) && forms !== 1) {
    fail(where, `A2 expected exactly 1 #contact-form, found ${forms}`);
  }

  // A3: duplicate ids. Collision set = failure; any other duplicate = warning.
  const seen = new Map();
  for (const id of idsOf(body)) seen.set(id, (seen.get(id) ?? 0) + 1);
  for (const [id, n] of seen) {
    if (n < 2) continue;
    if (COLLISION_SET.has(id)) fail(where, `A3 duplicate id="${id}" (${n})`);
    else warnings.push(`${where}: duplicate id="${id}" (${n}) outside the collision set`);
  }

  // A4 + A5: internal <a href> resolution and fragments.
  for (const m of body.matchAll(/<a\b[^>]*?\shref=(?:"([^"]*)"|'([^']*)')/g)) {
    const href = m[1] ?? m[2];
    if (href.startsWith('#')) {
      const frag = href.slice(1);
      if (!frag) fail(where, `A5 dead link href="#"`);
      else if (!idsByPath.get(doc.path).has(frag)) fail(where, `A5 href="${href}" has no matching id in this document`);
      continue;
    }
    if (!href.startsWith('/') || href.startsWith('//')) continue; // external / mailto / etc.
    const [rawPath, frag] = href.split('#');
    const target = normalize(rawPath.split('?')[0] || '/');
    if (!emittedRoutePaths.has(target) && !isPublicFile(target)) {
      fail(where, `A4 href="${href}" does not resolve to an emitted route`);
      continue;
    }
    if (frag) {
      const targetIds = idsByPath.get(target);
      if (!targetIds) fail(where, `A5 href="${href}" targets a non-document`);
      else if (!targetIds.has(frag)) fail(where, `A5 href="${href}": #${frag} not found in ${target}`);
    }
  }
}
if (!homeIds.size) fail('/', 'A5 home document has no ids');

// A6 is enforced while extracting the asset tags (see above).

// A7: file count and sitemap coverage.
async function countHtml(dir) {
  let n = 0;
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (e.isDirectory()) n += await countHtml(path.join(dir, e.name));
    else if (e.name.endsWith('.html')) n += 1;
  }
  return n;
}
const htmlCount = await countHtml(DIST);
if (htmlCount !== routes.length + 1) {
  fail('dist', `A7 expected ${routes.length + 1} .html files (routes + 404), found ${htmlCount}`);
}
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (sitemapUrls.length !== routes.length) {
  fail('sitemap.xml', `A7 expected ${routes.length} URLs, found ${sitemapUrls.length}`);
}
for (const u of sitemapUrls) {
  const p = u.slice(SITE_URL.length);
  if (p !== '/' && p.endsWith('/')) fail('sitemap.xml', `A7 trailing slash: ${u}`);
}

// A9: no prerender-only code in the client bundle.
const { PRERENDER_ONLY_SENTINEL } = entry;
if (!PRERENDER_ONLY_SENTINEL) fail('entry', 'A9 sentinel export missing');
// Markers that only exist in prerender/html.js and prerender/jsonld.js.
const PRERENDER_MARKERS = ['location.replace(\'/carreras/\'', 'EducationalOccupationalProgram', 'BreadcrumbList'];
const assetsDir = path.join(DIST, 'assets');
for (const f of existsSync(assetsDir) ? await readdir(assetsDir) : []) {
  if (!f.endsWith('.js')) continue;
  const code = await readFile(path.join(assetsDir, f), 'utf8');
  if (PRERENDER_ONLY_SENTINEL && code.includes(PRERENDER_ONLY_SENTINEL)) {
    fail(`dist/assets/${f}`, 'A9 contains the prerender-only sentinel (client bundle leak)');
  }
  for (const marker of PRERENDER_MARKERS) {
    if (code.includes(marker)) fail(`dist/assets/${f}`, `A9 contains prerender-only marker ${marker}`);
  }
}

// A8: event files. Every file in src/content/events/ must be valid; the
// failure names the file. Slugs must be unique across files.
const slugOwners = new Map();
for (const { file, data, parseError } of eventFiles ?? []) {
  const where = `src/content/events/${file}`;
  if (parseError) {
    fail(where, `A8 invalid JSON: ${parseError}`);
    continue;
  }
  for (const problem of validateEvent(data, file)) fail(where, `A8 ${problem}`);
  if (data && typeof data.slug === 'string') {
    if (slugOwners.has(data.slug)) fail(where, `A8 duplicate slug "${data.slug}" (also in ${slugOwners.get(data.slug)})`);
    else slugOwners.set(data.slug, file);
  }
  const src = data?.image?.src;
  if (typeof src === 'string') {
    const { error, warnings: imgWarnings } = checkContentImage({ where, src, root: ROOT });
    if (error) fail(where, `A8 ${error}`);
    warnings.push(...imgWarnings);
  }
}

// A12: product files + udistore settings. Every file in src/content/products/
// must be valid; the failure names the file. Ids must be unique across files.
const productIdOwners = new Map();
for (const { file, data, parseError } of productFiles ?? []) {
  const where = `src/content/products/${file}`;
  if (parseError) {
    fail(where, `A12 invalid JSON: ${parseError}`);
    continue;
  }
  for (const problem of validateProduct(data, file)) fail(where, `A12 ${problem}`);
  if (data && typeof data.id === 'string') {
    if (productIdOwners.has(data.id)) fail(where, `A12 duplicate id "${data.id}" (also in ${productIdOwners.get(data.id)})`);
    else productIdOwners.set(data.id, file);
  }
  if (data?.image?.src) {
    const { error, warnings: imgWarnings } = checkContentImage({ where, src: data.image.src, root: ROOT });
    if (error) fail(where, `A12 ${error}`);
    warnings.push(...imgWarnings);
  }
}
if (udiStoreSettingsFile) {
  const where = `src/content/settings/${udiStoreSettingsFile.file}`;
  if (udiStoreSettingsFile.parseError) {
    fail(where, `A12 invalid JSON: ${udiStoreSettingsFile.parseError}`);
  } else {
    for (const problem of validateUdiStoreSettings(udiStoreSettingsFile.data)) fail(where, `A12 ${problem}`);
  }
} else {
  fail('src/content/settings/udistore.json', 'A12 missing settings file');
}

// A13: career files. Every file in src/content/careers/ must be valid; the
// failure names the file. Ids must be unique across files. Visible careers
// missing developer-owned fields (duration/degree/modality/profile/
// curriculum) WARN but never fail (R2.5). Hidden and invalid files still
// validate (R4.3). Developer-owned fields live in the sibling
// src/content/careers-dev/<id>.json file (never touched by the CMS — see
// docs/cms-spike.md); a career without one yet (e.g. brand new from the CMS)
// is expected, not an error.
const DEV_OWNED_FIELDS = ['duration', 'degree', 'modality', 'profile', 'curriculum'];
const careerDevById = new Map(
  (careerDevFiles ?? [])
    .filter(({ parseError }) => !parseError)
    .map(({ file, data }) => [file.replace(/\.json$/, ''), data])
);
const careerIdOwners = new Map();
for (const { file, data, parseError } of careerFiles ?? []) {
  const where = `src/content/careers/${file}`;
  if (parseError) {
    fail(where, `A13 invalid JSON: ${parseError}`);
    continue;
  }
  for (const problem of validateCareer(data, file)) fail(where, `A13 ${problem}`);
  if (data && typeof data.id === 'string') {
    if (careerIdOwners.has(data.id)) fail(where, `A13 duplicate id "${data.id}" (also in ${careerIdOwners.get(data.id)})`);
    else careerIdOwners.set(data.id, file);
  }
  if (data?.visible === true) {
    const devData = typeof data.id === 'string' ? careerDevById.get(data.id) : undefined;
    const missing = DEV_OWNED_FIELDS.filter((k) => devData?.[k] === undefined || devData?.[k] === null);
    if (missing.length) {
      warnings.push(
        `${where}: career "${data.id}" is visible but missing developer-owned field(s): ${missing.join(', ')} — a developer must complete them (src/content/careers-dev/${data.id}.json)`
      );
    }
  }
  // Explicit image field, when present, already validated by validateCareer;
  // check existence/size for it. Convention fallback path (/careers/<id>.jpg)
  // is checked the same way whenever no explicit image is set — the client
  // already hides a broken photo via onerror, but the build still WARNs so
  // an editor/developer knows the file is missing or oversize (R3.1/R3.2).
  const careerImageSrc = data?.image?.src ?? (typeof data?.id === 'string' ? `/careers/${data.id}.jpg` : undefined);
  if (careerImageSrc) {
    const { error, warnings: imgWarnings } = checkContentImage({ where, src: careerImageSrc, root: ROOT });
    if (error) fail(where, `A13 ${error}`);
    warnings.push(...imgWarnings);
  }
}

// A13 (cont.): careers-dev files. Developer-only, never CMS-editable, so
// validation stays light — valid JSON, id (when present) matches filename.
for (const { file, data, parseError } of careerDevFiles ?? []) {
  const where = `src/content/careers-dev/${file}`;
  if (parseError) {
    fail(where, `A13 invalid JSON: ${parseError}`);
    continue;
  }
  for (const problem of validateCareerDev(data, file)) fail(where, `A13 ${problem}`);
}

// ---------------------------------------------------------------- report
if (SITE_URL_IS_PLACEHOLDER) {
  console.warn(
    '\n⚠️  SITE_URL is still the placeholder (' + SITE_URL + ').\n' +
      '    Canonical URLs, og:url, sitemap.xml and robots.txt point to it.\n' +
      '    Set the real origin in src/config/site.js before going live.\n'
  );
}

// Pre-launch checklist (warnings only, never fails the build).
const PLACEHOLDER_MARKERS = [
  '[Contenido de referencia]', '[Producto de referencia]', '[Fecha de referencia]',
  '[Lugar por confirmar]', '[Fecha por confirmar]',
];
const markerCounts = new Map(PLACEHOLDER_MARKERS.map((m) => [m, { total: 0, pages: new Set() }]));
for (const doc of allDocs) {
  for (const marker of PLACEHOLDER_MARKERS) {
    const n = doc.html.split(marker).length - 1;
    if (n) {
      const entryCount = markerCounts.get(marker);
      entryCount.total += n;
      entryCount.pages.add(doc.path);
    }
  }
}
const placeholderTotal = [...markerCounts.values()].reduce((a, c) => a + c.total, 0);
if (placeholderTotal) {
  console.warn('\n⚠️  Pre-launch checklist: placeholder content still present in emitted HTML');
  for (const [marker, { total, pages }] of markerCounts) {
    if (total) console.warn(`    ${marker}: ${total} occurrence(s) on ${pages.size} page(s)`);
  }
  console.warn(`    Total: ${placeholderTotal}. Replace the reference content before going live.`);
}
const { ORG } = siteCfg;
const orgToConfirm = [
  ['addressLocality', ORG.addressLocality],
  ['telephone', ORG.telephone], ['email', ORG.email],
];
console.warn('\n⚠️  Pre-launch checklist: organization data in JSON-LD to confirm with the owner (src/config/site.js)');
for (const [k, v] of orgToConfirm) console.warn(`    ORG.${k} = ${JSON.stringify(v)}`);
console.warn('');

for (const w of entry.headWarnings ?? []) console.warn(`[prerender] warning: ${w}`);
for (const w of warnings) console.warn(`[prerender] warning: ${w}`);

console.log(
  `[prerender] emitted ${routes.length} routes + 404.html, sitemap.xml, robots.txt ` +
    `(${htmlCount} html files).`
);
if (failures.length) {
  console.error(`\n[prerender] ${failures.length} assertion failure(s):\n${failures.join('\n')}\n`);
  process.exitCode = 1;
} else {
  console.log('[prerender] assertions A1-A13 passed.');
}
