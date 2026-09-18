/**
 * Sanity Studio config for PregradoSite's Actualidad/news content.
 *
 * This is a SEPARATE deployable app (deploy with `npx sanity deploy` from
 * inside `studio/`, e.g. to a hosted `*.sanity.studio` URL) — it is never
 * imported into or bundled with the main Vite site under `src/`. Keeping
 * Studio (and its React dependency) out of the public bundle is a design
 * decision for this project (site-improvements design, Decision 4).
 *
 * Fill in `projectId` / `dataset` below (or via env vars — see
 * https://www.sanity.io/docs/environment-variables) after running
 * `npx sanity init` from this folder, or after creating the project in
 * https://www.sanity.io/manage. These MUST match the `VITE_SANITY_PROJECT_ID`
 * / `VITE_SANITY_DATASET` values used by the main site's runtime client
 * (see `src/lib/sanityClient.js`).
 */
import { defineConfig } from 'sanity';
import { deskTool } from 'sanity/desk';
import { visionTool } from '@sanity/vision';

import { schemaTypes } from './schemas/index.js';

export default defineConfig({
  name: 'default',
  title: 'PregradoSite',

  projectId: process.env.SANITY_STUDIO_PROJECT_ID || '',
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',

  plugins: [deskTool(), visionTool()],

  schema: {
    types: schemaTypes
  }
});
