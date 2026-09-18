/**
 * GROQ query + mapper for the news/Actualidad section.
 *
 * Fetches the latest published `newsArticle` documents from Sanity and maps
 * them to the shape `NewsSection.js` renders: { id, category, date, title,
 * excerpt, image }. Degrades gracefully (returns `[]`) on any failure —
 * missing env vars, network error, or an empty dataset — per spec
 * (content-data / "Sanity fetch failure" scenario): the news section must
 * never crash the page.
 */

import { getSanityClient } from './sanityClient.js';

const NEWS_QUERY = `*[_type == "newsArticle" && defined(publishedAt)] | order(publishedAt desc) [0...3] {
  _id,
  title,
  "category": category,
  publishedAt,
  excerpt,
  "imageUrl": mainImage.asset->url
}`;

const DATE_FORMATTER = new Intl.DateTimeFormat('es-BO', {
  day: 'numeric',
  month: 'long',
  year: 'numeric'
});

function formatDate(isoDate) {
  if (!isoDate) return '';
  try {
    return DATE_FORMATTER.format(new Date(isoDate));
  } catch {
    return '';
  }
}

function mapDocument(doc) {
  return {
    id: doc._id,
    category: doc.category || 'Institucional',
    date: formatDate(doc.publishedAt),
    title: doc.title || '',
    excerpt: doc.excerpt || '',
    image: doc.imageUrl || ''
  };
}

/**
 * Fetches the latest 3 published news articles from Sanity.
 *
 * @returns {Promise<Array<{id:string, category:string, date:string, title:string, excerpt:string, image:string}>>}
 *   Resolves to `[]` (never rejects) when Sanity is not configured or
 *   unreachable, so callers can render an empty-state without try/catch.
 */
export async function fetchLatestNews() {
  try {
    const client = await getSanityClient();
    if (!client) return [];

    const docs = await client.fetch(NEWS_QUERY);
    if (!Array.isArray(docs)) return [];

    return docs.map(mapDocument);
  } catch (error) {
    // Network error, dynamic import failure, or malformed response — all
    // degrade to an empty result set rather than throwing into the caller.
    console.warn('[news] Failed to fetch news from Sanity:', error);
    return [];
  }
}
