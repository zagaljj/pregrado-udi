// Event content loader + pure helpers. SSR/prerender graph ONLY: the glob
// inlines every event body, so this module must never be imported from the
// client entry (build assertion A9 checks the bundle for a leak).
//
// One JSON file per event in src/content/events/<slug>.json. Validation is
// pure (validateEvent) so scripts/prerender.mjs can fail the build naming the
// offending file (assertion A8).
// Loaded as raw text and parsed here so a syntax error names the file (Vite's
// own JSON plugin error does not).
const modules = import.meta.glob('../content/events/*.json', {
  eager: true,
  query: '?raw',
  import: 'default',
});

export const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
// Date-only, or date + time with a mandatory timezone (Z or +/-hh:mm).
export const ISO_DATE_RE = /^(\d{4})-(\d{2})-(\d{2})(?:T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2}))?$/;

const isFilled = (v) => typeof v === 'string' && v.trim().length > 0;

// True only for a real ISO 8601 date that parses (used to gate Event JSON-LD
// and to classify upcoming vs past). Placeholder dates return false.
export function isIsoDate(value) {
  if (typeof value !== 'string') return false;
  const m = ISO_DATE_RE.exec(value);
  if (!m) return false;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  // Round-trip the calendar date: Date.parse("2026-02-30") rolls over instead of failing.
  const rt = new Date(Date.UTC(y, mo - 1, d));
  if (rt.getUTCFullYear() !== y || rt.getUTCMonth() !== mo - 1 || rt.getUTCDate() !== d) return false;
  return !Number.isNaN(Date.parse(value));
}

// Text shown to visitors: the display string, else a safe fallback.
export function eventDateLabel(event) {
  if (isFilled(event.dateDisplay)) return event.dateDisplay;
  return isIsoDate(event.startDate) ? event.startDate.slice(0, 10) : 'Fecha por confirmar';
}

// Returns a list of human-readable problems (empty = valid). `file` is the
// bare filename, used to check that the slug matches it.
export function validateEvent(data, file) {
  const errors = [];
  if (!data || typeof data !== 'object' || Array.isArray(data)) return ['file must contain a JSON object'];
  for (const key of ['slug', 'title', 'summary']) {
    if (!isFilled(data[key])) errors.push(`missing or empty "${key}"`);
  }
  if (!Array.isArray(data.body) || data.body.length === 0 || !data.body.every(isFilled)) {
    errors.push('"body" must be a non-empty array of non-empty strings');
  }
  if (!data.image || !isFilled(data.image.src)) errors.push('missing or empty "image.src"');
  if (!data.image || !isFilled(data.image.alt)) errors.push('missing or empty "image.alt"');
  if (isFilled(data.slug)) {
    if (!SLUG_RE.test(data.slug)) errors.push(`slug "${data.slug}" must match ${SLUG_RE}`);
    if (data.slug !== file.replace(/\.json$/, '')) errors.push(`slug "${data.slug}" does not match filename "${file}"`);
  }
  if (data.startDate !== null && data.startDate !== undefined && typeof data.startDate !== 'string') {
    errors.push('"startDate" must be null or a string');
  }
  if (typeof data.startDate === 'string' && !isIsoDate(data.startDate)) {
    errors.push(`"startDate" "${data.startDate}" is not a valid ISO date (YYYY-MM-DD or YYYY-MM-DDThh:mm[:ss]Z|+hh:mm)`);
  }
  if (!isIsoDate(data.startDate) && !isFilled(data.dateDisplay)) {
    errors.push('"dateDisplay" is required when "startDate" is not an ISO date');
  }
  if (data.registrationUrl != null && !isFilled(data.registrationUrl)) {
    errors.push('"registrationUrl" must be a non-empty string when present');
  } else if (isFilled(data.registrationUrl) && !/^https?:\/\//i.test(data.registrationUrl)) {
    errors.push('"registrationUrl" must start with http:// or https://');
  }
  return errors;
}

// [{ file, data, parseError? }] straight from disk, not yet validated.
export const eventFiles = Object.entries(modules).map(([key, raw]) => {
  const file = key.split('/').pop();
  try {
    return { file, data: JSON.parse(raw) };
  } catch (err) {
    return { file, data: null, parseError: err.message };
  }
});

// Undated events first (intentional: undated/pinned entries lead the home list), then dated ones soonest first, ties by title.
export function sortEvents(list) {
  const dated = (e) => isIsoDate(e.startDate);
  return [...list].sort((a, b) => {
    if (dated(a) !== dated(b)) return dated(a) ? 1 : -1; // undated first
    if (dated(a)) return Date.parse(a.startDate) - Date.parse(b.startDate) || a.title.localeCompare(b.title, 'es');
    return a.title.localeCompare(b.title, 'es');
  });
}

// Valid, sorted events. Invalid files are skipped here on purpose: the build
// (assertion A8) is what fails on them, so rendering never sees broken data.
export const eventList = sortEvents(
  eventFiles.filter(({ data, file, parseError }) => !parseError && validateEvent(data, file).length === 0).map(({ data }) => data)
);

// Placeholder-dated events are always "upcoming": they must never fall to past.
export function isUpcoming(event, now = Date.now()) {
  return !isIsoDate(event.startDate) || Date.parse(event.startDate) >= now;
}
