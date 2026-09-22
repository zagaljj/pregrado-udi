// Career content loader + pure validator. Client + prerender graph (careers
// data is already in the client bundle today, unlike events/products).
//
// One JSON file per career in src/content/careers/<id>.json (CMS-editable
// fields) merged with a sibling src/content/careers-dev/<id>.json
// (developer-owned fields: duration, degree, modality, profile, curriculum).
// The split exists because Pages CMS overwrites a whole file with only the
// fields declared in .pages.yml on save — the careers-dev file is never
// referenced by .pages.yml, so it can never be touched by a CMS save, no
// matter what merge/rewrite behaviour the CMS tool actually has in
// practice. See docs/cms-spike.md for the live-test failure that made this
// necessary (settings.content: true did not prevent the overwrite).
//
// Both files are loaded as raw text and parsed here so a syntax error names
// the file (Vite's own JSON plugin error does not) — same pattern as
// src/prerender/events.js. A new career created via the CMS has no
// careers-dev file yet; that is expected (R2.5) and the loader treats a
// missing careers-dev file as "no developer-owned fields yet", falling back
// to career-fallbacks.js's safe rendering.
import { withCareerDefaults } from './career-fallbacks.js';

const modules = import.meta.glob('../content/careers/*.json', {
  eager: true,
  query: '?raw',
  import: 'default',
});

const devModules = import.meta.glob('../content/careers-dev/*.json', {
  eager: true,
  query: '?raw',
  import: 'default',
});

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const isFilled = (v) => typeof v === 'string' && v.trim().length > 0;
const isNonEmptyStringArrayOf = (arr, check) => Array.isArray(arr) && arr.every(check);

// Schools closed set is intentionally re-read at call time so a schools.js
// edit (out of this slice's scope) is picked up without touching this file.
import { SCHOOLS } from './schools.js';

// Returns a list of human-readable problems (empty = valid). `file` is the
// bare filename, used to check id == filename.
export function validateCareer(data, file) {
  const errors = [];
  if (!data || typeof data !== 'object' || Array.isArray(data)) return ['file must contain a JSON object'];
  for (const key of ['id', 'name', 'school']) {
    if (!isFilled(data[key])) errors.push(`missing or empty "${key}"`);
  }
  if (isFilled(data.id)) {
    if (!SLUG_RE.test(data.id)) errors.push(`id "${data.id}" must match ${SLUG_RE}`);
    if (data.id !== file.replace(/\.json$/, '')) errors.push(`id "${data.id}" does not match filename "${file}"`);
  }
  const schoolNames = SCHOOLS.map((s) => s.name);
  if (isFilled(data.school) && !schoolNames.includes(data.school)) {
    errors.push(`school "${data.school}" is not one of: ${schoolNames.join(', ')}`);
  }
  if (data.visible !== undefined && typeof data.visible !== 'boolean') {
    errors.push('"visible" must be a boolean');
  }
  if (data.visible === true) {
    if (!isFilled(data.tagline)) errors.push('visible career is missing or has empty "tagline"');
    if (!isFilled(data.description)) errors.push('visible career is missing or has empty "description"');
  }
  for (const key of ['duration', 'degree', 'modality', 'tagline', 'highlight', 'description']) {
    if (data[key] !== undefined && data[key] !== null && typeof data[key] !== 'string') {
      errors.push(`"${key}" must be a string`);
    }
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
  if (data.menciones !== undefined) {
    if (!isNonEmptyStringArrayOf(data.menciones, (m) => m && isFilled(m.name) && isFilled(m.description))) {
      errors.push('"menciones" must be an array of {name, description} with non-empty strings');
    }
  }
  if (data.diferenciales !== undefined) {
    if (!isNonEmptyStringArrayOf(data.diferenciales, (d) => d && isFilled(d.title) && isFilled(d.description))) {
      errors.push('"diferenciales" must be an array of {title, description} with non-empty strings');
    }
  }
  if (data.profile !== undefined) {
    if (!isNonEmptyStringArrayOf(data.profile, (p) => p && isFilled(p.title) && isFilled(p.desc))) {
      errors.push('"profile" must be an array of {title, desc} with non-empty strings');
    }
  }
  if (data.curriculum !== undefined) {
    const ok = isNonEmptyStringArrayOf(
      data.curriculum,
      (s) => s && isFilled(String(s.semester ?? '')) && isNonEmptyStringArrayOf(s.subjects, isFilled)
    );
    if (!ok) errors.push('"curriculum" must be an array of {semester, subjects[]} with non-empty string subjects');
  }
  return errors;
}

// Developer-owned field shape check (light — this file is never touched by
// the CMS, so it doesn't need the same rigor as validateCareer). Returns a
// list of problems (empty = valid).
export function validateCareerDev(data, file) {
  const errors = [];
  if (!data || typeof data !== 'object' || Array.isArray(data)) return ['file must contain a JSON object'];
  const expectedId = file.replace(/\.json$/, '');
  if (data.id !== undefined && data.id !== expectedId) {
    errors.push(`id "${data.id}" does not match filename "${file}"`);
  }
  for (const key of ['duration', 'degree', 'modality']) {
    if (data[key] !== undefined && data[key] !== null && typeof data[key] !== 'string') {
      errors.push(`"${key}" must be a string`);
    }
  }
  if (data.profile !== undefined) {
    if (!isNonEmptyStringArrayOf(data.profile, (p) => p && isFilled(p.title) && isFilled(p.desc))) {
      errors.push('"profile" must be an array of {title, desc} with non-empty strings');
    }
  }
  if (data.curriculum !== undefined) {
    const ok = isNonEmptyStringArrayOf(
      data.curriculum,
      (s) => s && isFilled(String(s.semester ?? '')) && isNonEmptyStringArrayOf(s.subjects, isFilled)
    );
    if (!ok) errors.push('"curriculum" must be an array of {semester, subjects[]} with non-empty string subjects');
  }
  return errors;
}

// [{ file, data, parseError? }] straight from disk, not yet validated.
// Unfiltered (includes hidden and invalid files) — intended for the build's
// A13 assertion and src/prerender/entry.js once that wiring lands (S1b), not
// yet consumed anywhere. Never import this from a client-facing consumer;
// use `careerList` instead.
export const careerFiles = Object.entries(modules).map(([key, raw]) => {
  const file = key.split('/').pop();
  try {
    return { file, data: JSON.parse(raw) };
  } catch (err) {
    return { file, data: null, parseError: err.message };
  }
});

// Same shape as careerFiles, but for the developer-owned sibling directory.
// Not every career has one (a brand-new CMS-created career won't, until a
// developer fills it in) — that's expected, not an error.
export const careerDevFiles = Object.entries(devModules).map(([key, raw]) => {
  const file = key.split('/').pop();
  try {
    return { file, data: JSON.parse(raw) };
  } catch (err) {
    return { file, data: null, parseError: err.message };
  }
});

const careerDevById = new Map(
  careerDevFiles
    .filter(({ data, parseError }) => !parseError && data)
    .map(({ file, data }) => [file.replace(/\.json$/, ''), data])
);

function compareOrder(a, b) {
  const orderA = typeof a.order === 'number' ? a.order : 9999;
  const orderB = typeof b.order === 'number' ? b.order : 9999;
  if (orderA !== orderB) return orderA - orderB;
  return a.name.localeCompare(b.name, 'es');
}

// Valid, visible, sorted careers with the sibling developer-owned file
// merged in (if any) and developer-owned fallbacks applied. The sole export
// every client-facing consumer imports (via careers.js/career-extras.js
// re-export shims). Invalid or hidden files never reach this list; the
// build (assertion A13) is what fails on invalid files.
export const careerList = careerFiles
  .filter(({ data, file, parseError }) => !parseError && data?.visible === true && validateCareer(data, file).length === 0)
  .map(({ data, file }) => {
    const devData = careerDevById.get(file.replace(/\.json$/, ''));
    return withCareerDefaults(devData ? { ...data, ...devData, id: data.id } : data);
  })
  .sort(compareOrder);
