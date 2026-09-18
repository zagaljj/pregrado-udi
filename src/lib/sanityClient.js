/**
 * Runtime Sanity client factory for the news/Actualidad section.
 *
 * Design decision (site-improvements, Slice C): the client is fetched
 * RUNTIME (browser CDN read), not build-time, so editorial staff can publish
 * without a developer redeploy. `@sanity/client` is loaded via a dynamic
 * `import()` (never a static top-level import) so it never ends up in the
 * critical-path bundle of a currently dependency-free site (design risk R6).
 *
 * Required env vars (Vite requires the `VITE_` prefix to expose them to
 * client code — set these in `.env` locally and in your hosting provider's
 * build environment):
 *   VITE_SANITY_PROJECT_ID  — Sanity project ID (public by design)
 *   VITE_SANITY_DATASET     — Sanity dataset name, e.g. "production"
 *   VITE_SANITY_API_VERSION — optional, GROQ API version date string
 *                              (defaults to a fixed recent date below)
 *
 * If the project ID or dataset is unset, `getSanityClient()` returns `null`
 * so callers can degrade gracefully instead of crashing (spec:
 * content-data / "Sanity fetch failure" scenario).
 */

const DEFAULT_API_VERSION = '2024-01-01';

let clientPromise = null;

/**
 * Lazily creates (and memoizes) a read-only Sanity client bound to the
 * public CDN endpoint (`apicdn.sanity.io`). Returns `null` when the required
 * env vars are not configured, instead of throwing.
 *
 * @returns {Promise<import('@sanity/client').SanityClient | null>}
 */
export async function getSanityClient() {
  const projectId = import.meta.env.VITE_SANITY_PROJECT_ID;
  const dataset = import.meta.env.VITE_SANITY_DATASET;

  if (!projectId || !dataset) {
    return null;
  }

  if (!clientPromise) {
    clientPromise = import('@sanity/client')
      .then(({ createClient }) =>
        createClient({
          projectId,
          dataset,
          apiVersion: import.meta.env.VITE_SANITY_API_VERSION || DEFAULT_API_VERSION,
          useCdn: true,
          perspective: 'published'
        })
      )
      .catch((error) => {
        // Reset the memoized promise so a transient failure (e.g. the
        // dynamic import failing offline) can be retried on next call.
        clientPromise = null;
        throw error;
      });
  }

  return clientPromise;
}
