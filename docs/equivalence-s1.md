# S1 equivalence verification (S1a + S1b)

## Method

S1a (careers data layer) was already merged to `main` at `6d3b41b` before this
slice (S1b) started, so a literal pre-S1 `dist/` snapshot is not directly
available to diff against post-S1b output in one step (per the design's
§5 method, the pre-migration baseline is the commit before the whole S1
migration). Since S1a already recorded its own dist-diff verification (see
`sdd/site-v4-cms/apply-progress`, S1a section — every HTML byte-identical
except the JS asset content hash, S5.1d), S1b instead verifies **structural
equivalence between the S1a baseline (post-S1a, `6d3b41b`) and post-S1b**,
which is the correct comparison for this slice: S1b only touches
`src/prerender/entry.js` (SSR-only) and `scripts/prerender.mjs` (a Node build
script, never bundled for the client), so it should produce a byte-identical
`dist/` if the assertions/wiring change had zero runtime effect.

Steps:
1. `git checkout 6d3b41b -- .` (temporarily), `npm run build`, `cp -R dist
   /tmp/s1a-baseline`.
2. `git checkout site-v4-cms/s1b-careers-assertions -- .` (restore S1b
   working tree), `npm run build`.
3. `diff -rq /tmp/s1a-baseline dist` and compare gzip sizes / build time.

## Result

- **File tree**: identical file list between the S1a baseline and the S1b
  build (`diff -rq` reports no additions/removals).
- **HTML**: no content differences reported by the directory diff beyond
  what's expected from the asset filename hash (see below) — in this case
  there was no hash change at all.
- **Client bundle**: `dist/assets/index-fRKUKAKU.js` — **same filename hash**
  in both builds (S1b's changes never touch client-reachable code), gzip size
  **11,416 bytes in both** (0 bytes growth, well within the ≤2 KB gzip
  tolerance from design §5).
- **Routes**: 18 routes + `404.html` = 19 HTML files in both builds; same
  count reported by A7.
- **Build time**: median of 3 consecutive `npm run build` runs on this
  machine: 1.01s, 0.49s, 0.48s (first run includes cold-cache Vite warm-up).
  Comfortably within the design's tolerance (≤ +10% or +5s, whichever is
  larger, vs. any prior baseline).
- **A1-A13**: all pass, 11 careers valid (0 A13 failures), only WARNs for the
  11 careers' missing convention-path photos (`public/careers/<id>.jpg` does
  not exist yet — expected, tracked in D3/§5 audit note: 0 content images
  exist under `public/` as of this migration).

## Break-test confirmation (A13, reverted after)

Ran and reverted four deliberate breakages against `src/content/careers/`,
each confirmed to fail the build naming the exact file, then restored via
`git checkout --`:

1. `id` renamed to not match filename → `A13 id "sistemas-renamed" does not
   match filename "sistemas.json"`.
2. Required field removed (`school`) on a visible career → `A13 missing or
   empty "school"`.
3. Duplicate `id` across two files → `A13 duplicate id "sistemas" (also in
   contaduria.json)`.
4. Unaccented school name (`"Ingenieria"` instead of `"Ingeniería"`) → `A13
   school "Ingenieria" is not one of: Ingeniería, Informática y
   Telecomunicaciones, Gastronomía y Turismo, Administración y Negocios`.

`git status --short` was empty after each revert; working tree was clean
before committing S1b.

## Conclusion

S1b (A13 wiring + equivalence check) introduces zero client-bundle or
rendered-HTML changes relative to the S1a baseline. All growth/time
tolerances from design §5 are met with margin.
