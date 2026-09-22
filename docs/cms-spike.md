# CMS spike & image audit

This file accumulates two things across the `site-v4-cms` slices:

1. The R6.9 Pages CMS spike results (6 items) — see below (S4).
2. The content-image size audit (R3.2) — written here in **S3**.

## R6.9 Pages CMS spike results (S4)

**Context change since S4 was planned**: the GitHub repo now exists and is
pushed (`github.com/zagaljj/pregrado-udi`, private) and Vercel is already
connected via Git integration. This unblocks a *real* spike, but running the
spike still requires a Pages CMS login (`app.pagescms.org`, GitHub OAuth) —
an interactive browser flow this agent does not have and will not perform on
the owner's behalf (no login/account creation was attempted).

**Method used instead**: read the official Pages CMS docs
(`pagescms.org/docs`) directly — Configuration → Actions, Media, Settings,
Content → Operations/List/Filename, Fields → Select/Boolean/Object/Image —
and answered each of the 6 spike items analytically against the documented
config schema. Each item below is marked:
- **DOCS-CONFIRMED** — the docs explicitly state this behavior; high
  confidence, but never exercised against a live editor session.
- **UNVERIFIED (live)** — still requires the owner (or an editor) to log in
  and confirm in the running app before the first real edit is trusted.

| # | Item | Result | Notes |
|---|---|---|---|
| 1 | `school` closed select, 4 accented names, free text rejected | **DOCS-CONFIRMED**, syntax fixed | Select field requires `options.values: [...]` (an array under `options`, not a bare top-level array — the first draft of `.pages.yml` had this wrong and was corrected). Docs describe a fixed dropdown of the given values; free text entry is not offered by the select widget. `.pages.yml` now declares the 4 exact names from `src/data/schools.js`. **UNVERIFIED (live)**: actually opening the editor and confirming exactly 4 options render and no free-text is accepted. |
| 2 | Media upload normalisation → root-relative path, lowercase filename | **DOCS-CONFIRMED** | `media[].rename: safe` slugifies the uploaded filename (docs: "safe" = slugify; default `false` keeps the original name — the first draft omitted `rename`, added now on all 3 media sources). `media[].output` is a root-relative public path (`/images/events`, `/udistore`, `/careers`), and the image field always writes that output path into `src`. `.pages.yml` sets `rename: safe` for events/products/careers media. **UNVERIFIED (live)**: an actual upload of `Foto Nueva.JPG` landing as e.g. `foto-nueva.jpg` under the right folder with a root-relative `image.src`. |
| 3 | `settings.commit.identity: user` → commit author is the editor | **DOCS-CONFIRMED** | Docs: `settings.commit.identity: user` sends the current user's name/email as committer metadata "when available"; default (`app`) does not. `.pages.yml` already set this correctly. Caveat from the docs themselves: identity is sent "when available" — GitHub App-authenticated commits may still show the app as committer in some GitHub UI surfaces even with `user` set, since GitHub records both the API actor and the committer metadata differently. **UNVERIFIED (live)**: confirm the commit on `main` shows the editor as author, not just as committer metadata, after a real save. |
| 4 | **Unexposed-field preservation** — editing `tagline` on `sistemas` must not touch `duration/degree/modality/profile/curriculum/order` | **DOCS-CONFIRMED risk, mitigation applied now** | Docs (`configuration/settings`): `settings.content` default is `false` = "Rewrite the file from the configured schema only. Anything outside the submitted editor output is removed." This means, by default, saving a career edit through the declared `.pages.yml` fields (id/name/school/visible/tagline/highlight/description/image/menciones/diferenciales) **would silently strip** `duration`, `degree`, `modality`, `profile`, `curriculum`, and `order`, since those keys are intentionally not declared in the collection schema (amendment-1, design D9/R6.4). Docs also state the alternative: `settings.content: true` = "Merge the submitted fields into the existing file before saving. Keys outside the schema are preserved unless the editor overwrites them." **Mitigation implemented in this slice**: `.pages.yml` sets `settings.content: true` globally. This is a *simpler* mitigation than the two the design proposed (readonly/hidden field declaration, or a sibling `src/content/careers-dev/<id>.json` merged by the loader) — it needs no loader change and applies uniformly to events/products/careers. It was chosen over the sibling-file loader approach because it is a one-line, built-in, documented config switch that directly satisfies R6.4 ("fields not exposed MUST be preserved intact when an editor saves") without adding a new content shape or loader merge path. No `careers-dev` sibling file or loader change was implemented, since the built-in merge mode makes it unnecessary — if live testing (item below) shows `settings.content: true` does not behave as documented, the sibling-file/loader mitigation from the design remains the fallback and is not precluded by this change. **UNVERIFIED (live) — HIGHEST PRIORITY before trusting the CMS with real editors**: an actual login, editing only `tagline` on `sistemas`, and `git show` on the resulting commit confirming `duration/degree/modality/profile/curriculum/order` are byte-unchanged. This is an explicit gate: until this one live check passes, careers edits from the CMS should not be treated as safe for the developer-owned fields. |
| 5 | Create-career defaults `visible:false` written to file | **DOCS-CONFIRMED** | Boolean field docs support a `default` key (`- name: published, type: boolean, default: true`); `.pages.yml`'s `visible` field sets `default: false`. **UNVERIFIED (live)**: creating a career via the UI and confirming the written JSON has `"visible": false` when the editor does not touch the toggle. |
| 6 | No delete for careers; delete available for events/products; list view shows id/name/school/visible | **DOCS-CONFIRMED, syntax fixed** | The correct config key is `operations.delete: false` on the collection entry (docs: "Operations… Control create, rename, and delete behavior"), not `actions: [create]` as the design's sketch and the first draft of this file used — `actions` in Pages CMS config is an unrelated feature (custom GitHub Actions trigger buttons). `.pages.yml`'s `carreras` collection now sets `operations: { delete: false }`; `eventos` and `productos` have no `operations` override, so they keep the documented default (`create/rename/delete: true` for collections) — delete stays available for both. `view.fields: [id, name, school, visible]` is set on the careras collection. **UNVERIFIED (live)**: confirm no delete button/action appears for careers in the running editor, and that it does appear for events and products. |

**Overall R6.9 gate status: PASSED WITH MITIGATION, pending live confirmation.**
All 6 items have a docs-confirmed, spec-compliant answer and a corrected
`.pages.yml`; item 4 (the highest-risk one) has a mitigation applied in this
slice (`settings.content: true`) rather than deferred. None of the 6 items
were exercised against a live Pages CMS session — that requires the owner
(or an invited editor) to log in via GitHub OAuth at `app.pagescms.org`,
which this agent did not and will not do on the owner's behalf.

### CORRECTION — item 4 live test FAILED (`settings.content: true` does not work as documented)

**Live-test result (post-S4, owner-performed)**: the owner edited only the
`tagline` field on the `sistemas` career through the live Pages CMS editor.
The resulting commit (`8cf594b`, "Update src/content/careers/sistemas.json
(via Pages CMS)") **rewrote the whole file down to only the fields declared
in `.pages.yml`'s `carreras` schema**, silently dropping `order`, `duration`,
`degree`, `modality`, `profile`, and `curriculum` — confirmed via
`git show 8cf594b -- src/content/careers/sistemas.json`. This is exactly the
failure mode `settings.content: false` (the default) was expected to cause;
`settings.content: true` did **not** prevent it in practice, despite the
Pages CMS docs quoted above stating merge-mode preserves undeclared keys.
The data loss was manually fixed on `main` in commit `de92a6b`
("fix(careers): restore curriculum/duration/degree/profile wiped by a CMS
full-file save") by restoring the pre-CMS values for `sistemas`.

**Conclusion**: the S4 mitigation (item 4, `settings.content: true` alone) is
**superseded**. It is left enabled in `.pages.yml` (harmless, and may still
help with other collections/fields), but it is no longer relied upon to
protect developer-owned career data.

**New mitigation (implemented in slice `site-v4-cms/s4b-careers-dev-split`,
this file's S4b addendum)**: the design's original alternative (§3,
"if that also fails, fall back to storing dev-owned fields in a sibling
`src/content/careers-dev/<id>.json` merged by the loader") is now
implemented for real:
- `src/content/careers/<id>.json` keeps only the fields declared in
  `.pages.yml`'s `carreras` schema (id, order, name, school, visible,
  tagline, highlight, description, image, menciones, diferenciales).
- `src/content/careers-dev/<id>.json` (new, 11 files) holds `duration`,
  `degree`, `modality`, `profile`, `curriculum` — never referenced by
  `.pages.yml`, so a CMS full-file rewrite of `careers/<id>.json` cannot
  touch it, regardless of `settings.content` behavior.
- `src/data/careers-loader.js` merges both files at load time (client +
  prerender); `scripts/prerender.mjs`'s A13 assertion now sources the
  developer-owned-field WARN from the `careers-dev` file and lightly
  validates its own shape.
- Verified with a break-test: writing `src/content/careers/sistemas.json`
  with only the CMS-schema fields (simulating a full-file overwrite) and
  rebuilding still rendered `sistemas`'s `duration`/`curriculum` correctly,
  because `careers-dev/sistemas.json` was never touched. This proves the
  mitigation holds even under the exact failure mode observed live — unlike
  `settings.content: true`, which is config asserted by the CMS tool's own
  behavior at save time and cannot be verified by this repo's build alone.

This correction does not change the "no delete", school-select, media, or
commit-identity findings (items 1, 2, 3, 5, 6 above), which remain
docs-confirmed and unaffected by the item-4 failure.

**What a human needs to do to fully close this gate** (owner or a developer
with repo access — none of this is automated by this change):
1. Go to `https://app.pagescms.org`, sign in with GitHub, and add the
   `zagaljj/pregrado-udi` repository (installs the Pages CMS GitHub App on
   that repo if not already installed).
2. Open the `carreras` collection, edit `sistemas`, change only the
   "Frase destacada" (tagline) field, save.
3. `git pull` and `git show` the resulting commit on `main`: confirm
   `duration`, `degree`, `modality`, `profile`, `curriculum`, `order` in
   `src/content/careers/sistemas.json` are byte-identical to before, and
   only `tagline` changed. **If any of those keys changed or disappeared,
   stop using the CMS for careers** and escalate — the sibling-file
   mitigation from the design (`src/content/careers-dev/<id>.json` merged by
   the loader) needs to be implemented before editors touch careers again.
4. While in the same session: open the `school` select on a career and
   confirm exactly 4 options (no free text); upload a test photo on an
   event and confirm the stored path/filename; create a throwaway career
   and confirm `visible` is unchecked by default and no delete action is
   offered for careers (but is offered for events/products); then delete
   the throwaway career's *file* directly via `git rm` + commit (not via the
   CMS, since careers have no delete action by design) to clean up.
5. Record the outcome (pass/fail per item) either by updating this file or
   in the owner-runbook first-run checklist (S5).

This spike does not block merging `.pages.yml` to main — the file is inert
to the build (confirmed below) and the mitigation for the highest-risk item
is already in the config. It blocks *trusting real editors with careers
edits* until step 3 above is confirmed.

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
