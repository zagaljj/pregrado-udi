# Owner runbook — site-v4-cms (Pages CMS)

This runbook is for the site owner. It covers what infrastructure is already
in place, the one remaining manual step, and how to handle problems once
editors are using the CMS. Nothing here is automated — every step is
owner-executed, in GitHub, Vercel, or Pages CMS, none of it in this repo.

## 1. Current state (already done)

- **GitHub repository**: `https://github.com/zagaljj/pregrado-udi`,
  private, owner `zagaljj`. Complete — nothing to do here.
- **Vercel**: project `pregrado-site` (team
  `zagaljj-gmailcoms-projects`) is connected to the GitHub repo via Git
  integration. Every push to `main` auto-deploys to production. Complete —
  nothing to do here.
- **Pages CMS config**: `.pages.yml` at the repo root defines the three
  editable collections (`eventos`, `productos`, `carreras`) and the
  `udistore-intro` file. It is live-tested — see the incident log in §4.
  Complete on the config side.

## 2. Remaining manual step — invite the 2 editors

This is the only outstanding action after this slice.

1. **Add them as GitHub collaborators** (they need at least read/write
   access to commit through Pages CMS):
   - Go to `https://github.com/zagaljj/pregrado-udi` → Settings →
     Collaborators → "Add people".
   - You'll need each editor's GitHub username or the email associated
     with their GitHub account.
   - They'll get a GitHub invite email; they must accept it before Pages
     CMS will work for them.
2. **Confirm they can log into Pages CMS**:
   - Send them to `https://app.pagescms.org`.
   - They sign in with "Sign in with GitHub" — no separate Pages CMS
     account is needed, it uses their GitHub login.
   - Once signed in (and after accepting the GitHub invite from step 1),
     they should see the `pregrado-udi` site listed with its three
     collections (Eventos, Productos UDIStore, Carreras).
3. If an editor doesn't see the site after accepting the invite, have them
   sign out and back in — Pages CMS caches the list of repos at login.

## 3. What a failed build looks like

Every push (including CMS saves) triggers a Vercel deployment. If the
build assertions fail (missing required field, bad school name, broken
image path, etc.), the deployment fails, but:

- **The last good deployment stays live in production.** A failed build
  never takes the site down.
- To check what failed: open the Vercel dashboard →
  `pregrado-site` project → Deployments → find the failed one (marked with
  an error icon) → open its build log. The `npm run build` assertions
  (A1-A13) name the exact file and the exact problem, e.g.:
  `src/content/careers/x.json: A13 school "Ingenieria" is not one of: ...`
- **If an editor's save didn't go live**: check Vercel deployments first
  for a failed build matching the time of their save. If you find one,
  read the assertion message, fix the offending file directly in the repo
  (or ask the editor to correct the field in Pages CMS and save again),
  and push/re-save to trigger a new deployment. If there's no failed
  deployment at all, wait a couple more minutes — deploys normally
  complete within 1-2 minutes of a save.

## 4. Incident log — sistemas tagline edit wiped developer-owned fields

**What happened**: on a live test of the CMS (post-config, pre-fix), the
owner edited only the "Frase destacada" (tagline) field on the `sistemas`
career through Pages CMS. The resulting commit (`8cf594b`, "Update
src/content/careers/sistemas.json (via Pages CMS)") rewrote the whole file
down to only the fields declared in `.pages.yml`'s `carreras` schema,
silently dropping `order`, `duration`, `degree`, `modality`, `profile`, and
`curriculum`. This happened despite `settings.content: true` (Pages CMS's
documented "merge mode") being enabled — the docs say merge mode should
preserve undeclared keys, but it didn't in practice for this collection.

**How it was fixed**:
- Commit `de92a6b` manually restored the wiped values for `sistemas`.
- Commit `59eb419` (merged to `main`) implemented a structural fix: the
  developer-owned fields (`duration`, `degree`, `modality`, `profile`,
  `curriculum`) were moved out of `src/content/careers/<id>.json`
  entirely, into a sibling file `src/content/careers-dev/<id>.json` that
  Pages CMS never references and therefore can never overwrite, regardless
  of how the CMS's merge/rewrite behavior works. The site's data loader
  merges both files at build/render time, so nothing changes for site
  visitors.

**Is it safe now?** Yes — this is no longer a "be careful" situation for
editors. Because the developer-owned fields live in a file the CMS schema
never touches, a CMS save can only ever affect the fields declared in
`.pages.yml` (id, name, school, visible, tagline, highlight, description,
image, menciones, diferenciales). Editors don't need to take any special
precaution; the fix is structural, not procedural. You don't need to
re-run the live test above to trust this — it's covered by a break-test in
the repo (writing a career file with only the CMS-schema fields and
confirming the developer-owned data still renders correctly from the
sibling file).

## 5. Where developer-owned career fields live now

- `src/content/careers/<id>.json` — CMS-editable fields only (id, order,
  name, school, visible, tagline, highlight, description, image,
  menciones, diferenciales).
- `src/content/careers-dev/<id>.json` — developer-owned fields (duration,
  degree, modality, profile, curriculum). **Never give editors access to
  edit these files directly** (e.g. don't add them to `.pages.yml`, don't
  grant editors direct repo write access beyond what Pages CMS needs).
  They're outside the CMS's reach by design — that's what makes the
  protection structural rather than a policy editors have to remember.

## 6. Code-only tasks (not available from the CMS)

- **Adding a new school**: the 4 schools in the "Escuela" dropdown are
  defined in `src/data/schools.js` and hardcoded into `.pages.yml`'s
  `carreras.school` select options. Adding a 5th school requires editing
  both files and redeploying — not a CMS action.
- **Fully deleting a career**: Pages CMS has no delete action for careers
  by design (see `.pages.yml`, `carreras.operations.delete: false` —
  career URLs are indexed and linked from other pages, so deleting
  silently would create broken links). To fully remove a career, a
  developer must delete both
  `src/content/careers/<id>.json` and
  `src/content/careers-dev/<id>.json` directly in the repo, check for any
  remaining references to that career's id elsewhere in the site, and
  commit/push. The CMS "Visible en el sitio" toggle is the editor-facing
  equivalent (hides without deleting) and should be used instead whenever
  possible.
