import { fetchLatestNews } from '../lib/news.js';

function renderShell(bodyHtml) {
  return `
    <section id="actualidad" class="news-section section-padding">
      <div class="container">
        <div class="section-header">
          <span class="section-label">Actualidad UDI</span>
          <h2 class="section-title">Últimas Noticias</h2>
          <p class="section-subtitle">Mantenete al tanto de los logros, eventos y el día a día de nuestra comunidad universitaria.</p>
        </div>

        ${bodyHtml}
      </div>
    </section>
  `;
}

function renderLoading() {
  return renderShell(`
    <div class="news-grid news-grid--loading" aria-live="polite" aria-busy="true">
      <p class="news-status">Cargando noticias…</p>
    </div>
  `);
}

function renderEmpty() {
  return renderShell(`
    <div class="news-grid news-grid--empty" aria-live="polite">
      <p class="news-status">Todavía no hay noticias publicadas. Volvé a visitarnos pronto.</p>
    </div>
  `);
}

function renderNews(news) {
  return renderShell(`
    <div class="news-grid">
      ${news.map(item => `
        <article class="news-card">
          <div class="news-image">
            <img src="${item.image}" alt="${item.title}" loading="lazy">
            <span class="news-category">${item.category}</span>
          </div>
          <div class="news-body">
            <span class="news-date">${item.date}</span>
            <h3 class="news-card-title">${item.title}</h3>
            <p class="news-excerpt">${item.excerpt}</p>
            <a href="#" class="news-link">Leer más <span class="arrow">→</span></a>
          </div>
        </article>
      `).join('')}
    </div>

    <div class="news-footer">
      <a href="#" class="btn-secondary">Ver todas las noticias</a>
    </div>
  `);
}

export async function initNewsSection() {
  const container = document.querySelector('#news-section-container');
  if (!container) return;

  // Render a loading state immediately, then fetch. `fetchLatestNews()`
  // never rejects — it resolves to `[]` on any error, missing env vars, or
  // an empty dataset, so the empty-state branch also covers failures
  // (spec: content-data / "Sanity fetch failure" — must degrade gracefully,
  // never crash the page).
  container.innerHTML = renderLoading();

  const news = await fetchLatestNews();

  // Guard against the container having been removed/replaced (e.g. a route
  // re-render) while the fetch was in flight.
  if (!document.body.contains(container)) return;

  container.innerHTML = news.length > 0 ? renderNews(news) : renderEmpty();
}
