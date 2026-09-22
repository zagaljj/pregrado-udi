// Shared content-image check, used by the build's A8/A12/A13 assertions for
// event, product and career images respectively. Pure and side-effect free
// except for the `statSync`/`existsSync` filesystem reads it needs to check
// the referenced file. Node-only (uses node:fs); never import from client code.
//
// `src` must be a root-relative path resolved under `public/` (e.g.
// "/careers/sistemas.jpg" -> "<root>/public/careers/sistemas.jpg").
import { existsSync, statSync } from 'node:fs';
import path from 'node:path';

// Soft limit only — oversize images never fail the build (R3.2, amendment-1).
export const MAX_CONTENT_IMAGE_KB = 300;

// checkContentImage({ where, src, root }) -> { error?, warnings: string[] }
//
// - `src` not root-relative, or containing "..": `error` (the caller's
//   assertion should fail the build naming `where`). In practice this never
//   fires from A8/A12/A13 today because validateEvent/validateProduct/
//   validateCareer already reject a malformed image.src before this runs;
//   kept here so the rule has a single source of truth per the design.
// - `src` not found under `public/`: WARN, same message text as the
//   pre-S3 inline check (`image "<src>" not found under public/ (placeholder;
//   add the file)`).
// - `src` found but over MAX_CONTENT_IMAGE_KB: WARN.
export function checkContentImage({ where, src, root }) {
  const warnings = [];
  if (typeof src !== 'string' || !src.startsWith('/') || src.includes('..')) {
    return { error: `image "${src}" must be root-relative and must not contain ".."`, warnings };
  }
  const abs = path.join(root, 'public', src);
  if (!existsSync(abs)) {
    warnings.push(`${where}: image "${src}" not found under public/ (placeholder; add the file)`);
    return { warnings };
  }
  const kb = statSync(abs).size / 1024;
  if (kb > MAX_CONTENT_IMAGE_KB) {
    warnings.push(`${where}: image "${src}" is ${Math.round(kb)} KB, over the ${MAX_CONTENT_IMAGE_KB} KB soft limit`);
  }
  return { warnings };
}
