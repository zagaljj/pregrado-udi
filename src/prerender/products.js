// Product content loader + pure validator. PRERENDER-ONLY: the glob inlines
// every product's JSON, so this module must never be imported from the
// client entry (build assertion A9 checks the bundle for a leak).
//
// One JSON file per product in src/content/products/<id>.json, plus a single
// settings file src/content/settings/udistore.json for the intro text.
// Loaded as raw text and parsed here so a syntax error names the file (Vite's
// own JSON plugin error does not) — same pattern as src/prerender/events.js.
const productModules = import.meta.glob('../content/products/*.json', {
  eager: true,
  query: '?raw',
  import: 'default',
});

const settingsModules = import.meta.glob('../content/settings/udistore.json', {
  eager: true,
  query: '?raw',
  import: 'default',
});

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const isFilled = (v) => typeof v === 'string' && v.trim().length > 0;

// Returns a list of human-readable problems (empty = valid). `file` is the
// bare filename, used to check id == filename.
export function validateProduct(data, file) {
  const errors = [];
  if (!data || typeof data !== 'object' || Array.isArray(data)) return ['file must contain a JSON object'];
  for (const key of ['id', 'name', 'description']) {
    if (!isFilled(data[key])) errors.push(`missing or empty "${key}"`);
  }
  if (isFilled(data.id)) {
    if (!SLUG_RE.test(data.id)) errors.push(`id "${data.id}" must match ${SLUG_RE}`);
    if (data.id !== file.replace(/\.json$/, '')) errors.push(`id "${data.id}" does not match filename "${file}"`);
  }
  if (data.order !== undefined && typeof data.order !== 'number') {
    errors.push('"order" must be a number');
  }
  if (data.image !== undefined && data.image !== null) {
    if (!isFilled(data.image.src)) errors.push('"image.src" must be a non-empty string when "image" is present');
    if (!isFilled(data.image.alt)) errors.push('"image.alt" must be a non-empty string when "image" is present');
    if (isFilled(data.image.src) && (!data.image.src.startsWith('/') || data.image.src.includes('..'))) {
      errors.push(`"image.src" "${data.image.src}" must be root-relative and must not contain ".."`);
    }
  }
  return errors;
}

// Returns a list of human-readable problems for the settings file (empty = valid).
export function validateUdiStoreSettings(data) {
  const errors = [];
  if (!data || typeof data !== 'object' || Array.isArray(data)) return ['file must contain a JSON object'];
  if (!isFilled(data.intro)) errors.push('missing or empty "intro"');
  return errors;
}

// [{ file, data, parseError? }] straight from disk, not yet validated.
export const productFiles = Object.entries(productModules).map(([key, raw]) => {
  const file = key.split('/').pop();
  try {
    return { file, data: JSON.parse(raw) };
  } catch (err) {
    return { file, data: null, parseError: err.message };
  }
});

// { file, data, parseError? } for the single settings file (undefined if the
// file is missing entirely — the build assertion treats that as a failure).
const settingsEntry = Object.entries(settingsModules)[0];
export const udiStoreSettingsFile = settingsEntry
  ? (() => {
      const file = settingsEntry[0].split('/').pop();
      try {
        return { file, data: JSON.parse(settingsEntry[1]) };
      } catch (err) {
        return { file, data: null, parseError: err.message };
      }
    })()
  : undefined;

function compareOrder(a, b) {
  const orderA = typeof a.order === 'number' ? a.order : 9999;
  const orderB = typeof b.order === 'number' ? b.order : 9999;
  if (orderA !== orderB) return orderA - orderB;
  return a.name.localeCompare(b.name, 'es');
}

// Valid, sorted products, each normalised to expose `image: null` when absent
// so consumers (pages/udistore.js, UdiStoreGallery.js) render byte-identical
// output whether `image` was omitted or explicitly null. Invalid files never
// reach this list; the build (assertion A12) is what fails on invalid files.
export const productList = productFiles
  .filter(({ data, file, parseError }) => !parseError && validateProduct(data, file).length === 0)
  .map(({ data }) => ({ ...data, image: data.image ?? null }))
  .sort(compareOrder);

// Intro text for /udistore. Falls back to an empty string when the settings
// file is missing/invalid so the build assertion (A12) — not a runtime
// crash — is what surfaces the problem.
export const udiStoreIntro =
  udiStoreSettingsFile && !udiStoreSettingsFile.parseError && isFilled(udiStoreSettingsFile.data?.intro)
    ? udiStoreSettingsFile.data.intro
    : '';
