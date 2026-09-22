# CMS spike & image audit

This file accumulates two things across the `site-v4-cms` slices:

1. The R6.9 Pages CMS spike results (6 items) — written in **S4** (`.pages.yml`
   slice), not yet run as of this commit.
2. The content-image size audit (R3.2) — written here in **S3**.

## Content-image size audit (S3, `MAX_CONTENT_IMAGE_KB = 300`)

Scanned `public/` for every file referenced by content JSON (`src/content/events/*.json`,
`src/content/products/*.json`, `src/content/careers/*.json`) via `image.src`
plus the careers convention path `/careers/<id>.jpg`.

**Result: zero content images exist under `public/` as of this migration.**
None of `public/events/`, `public/udistore/`, or `public/careers/` exist yet —
every event/career image reference in the JSON content is currently a
placeholder path that the build WARNs about as "not found under public/"
(see `scripts/prerender.mjs` A8/A12/A13 output). No product currently
declares an `image`, so A12 has nothing to warn about yet.

The 300 KB soft limit (`src/prerender/content-images.js`,
`MAX_CONTENT_IMAGE_KB`) is therefore **prospective**: it has never fired
against a real file. The first real image upload through the CMS (or added
manually to `public/`) is the de-facto first test of the size WARN path.

Non-content static assets (`public/hero-bg.png` at 759 KB, `public/logo.png`,
`public/og-default.jpg`, shield icons) are outside this audit's scope — they
are not referenced by any `src/content/**` JSON and are not checked by
`checkContentImage`.
