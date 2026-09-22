# S2 equivalence verification — products migration

Method (design §5): build the baseline dist from the pre-S2 commit, build the
post-S2 working tree, recursively diff `dist/`.

## Baseline

Commit: `9ee8236` (merge: site-v4-cms S1b career validation (A13) and
equivalence check — the tip of `main` before S2 started).

```
git stash -u
git checkout 9ee8236 -- .
npm run build   # exit 0
cp -R dist /tmp/s2-baseline
git checkout site-v4-cms/s2-products-data-layer -- .
git stash pop
```

## Post-S2

```
npm run build   # exit 0
diff -rq /tmp/s2-baseline dist
```

Result: **no output** — `dist/` is byte-identical to the pre-migration
baseline, including `dist/udistore/index.html`, `dist/sitemap.xml`, and the
client asset filenames/hashes (`index-fRKUKAKU.js`, `index-BOElq9d8.css`
unchanged in both builds).

## Additional checks

- A9 (prerender-only leak): `rg -l "UDI_PRERENDER_ONLY_7f3a" dist/assets/*.js`
  and `rg -c "polera-udi|Cuaderno UDI" dist/assets/*.js` both return nothing
  — no product JSON content or the sentinel leaks into the client bundle.
  `src/prerender/products.js` is only ever imported from
  `src/data/udistore.js`, which in turn is only imported by
  `src/prerender/pages/udistore.js` (SSR-only), so the glob never enters the
  client graph.
- `dist/udistore/index.html` contains exactly 6 `udistore-card` entries and
  no `"@type":"Product"` JSON-LD (still plain `ItemList`, per the existing
  S6-gate fix in `udiStoreJsonLd`).
- A12 break-test: renamed `taza-udi`'s `id` to `"taza"` (mismatching the
  filename) → build failed with
  `[FAIL] src/content/products/taza-udi.json: A12 id "taza" does not match
  filename "taza-udi.json"`, naming the correct file. Reverted; `git status`
  clean afterward, confirmed byte-identical rebuild.

## Build time

3-run median ≈ 0.71 s (0.49 s – 0.86 s), well within the ≤ +10%/+5s
tolerance (design §5).

## Verdict

R5.1 (S5.1a-d) satisfied: dist equivalence holds, A1-A13 pass before and
after, asset hashes unchanged (no hash churn to explain), build time within
tolerance.
