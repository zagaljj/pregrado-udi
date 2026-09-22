import { INSTAGRAM_HANDLE, INSTAGRAM_PROFILE_URL } from '../config/social.js';
import { isInstagramWidgetConfigured, mountInstagramWidget } from '../lib/instagramWidget.js';

const INSTAGRAM_ICON = `
  <svg class="ig-fallback-icon" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
    <rect x="3" y="3" width="18" height="18" rx="5"></rect>
    <circle cx="12" cy="12" r="4"></circle>
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"></circle>
  </svg>`;

function renderFallback() {
  return `
    <a class="ig-fallback" href="${INSTAGRAM_PROFILE_URL}" target="_blank" rel="noopener noreferrer">
      ${INSTAGRAM_ICON}
      <span class="ig-fallback-text">
        <strong>Seguinos en Instagram ${INSTAGRAM_HANDLE}</strong>
        <span>Mirá las últimas novedades de nuestra comunidad universitaria.</span>
      </span>
      <span class="arrow" aria-hidden="true">→</span>
    </a>`;
}

function renderStage() {
  // Fixed-height stage (see news.css) reserves the space so the widget
  // rendering in does not shift the layout.
  return `
    <div class="ig-stage" aria-busy="true">
      <div class="ig-skeleton" aria-hidden="true">
        ${'<span class="ig-skeleton-tile"></span>'.repeat(6)}
      </div>
      <div class="ig-embed"></div>
    </div>`;
}

// Prerendered on the home only. `.ig-stage` / `.ig-embed` exist ONLY when the
// widget is configured at build time; the crawlable fallback link always exists.
export function renderNewsSection() {
  const configured = isInstagramWidgetConfigured();
  return `
    <section id="actualidad" class="news-section section-padding reveal-on-scroll">
      <div class="container">
        <div class="section-header">
          <span class="section-label">Actualidad UDI</span>
          <h2 class="section-title">Últimas Noticias</h2>
          <p class="section-subtitle">Mantenete al tanto de los logros, eventos y el día a día de nuestra comunidad universitaria.</p>
        </div>

        <div class="ig-feed">
          ${configured ? renderStage() : ''}
          ${renderFallback()}
        </div>
      </div>
    </section>
  `;
}

// Binds against the prerendered markup. Never assigns innerHTML (that would wipe
// the prerendered content) and is idempotent through `dataset.igMounted`.
export function bindNewsSection() {
  const embedHost = document.querySelector('.ig-embed');
  if (!embedHost) return; // widget not configured: fallback card only, no third-party script
  // Idempotency is mountInstagramWidget's job (it sets dataset.igMounted itself);
  // pre-setting it here would make its own guard trip immediately and no-op.
  if (embedHost.dataset.igMounted) return;

  const stage = embedHost.closest('.ig-stage');
  const fallback = document.querySelector('#actualidad .ig-fallback');

  mountInstagramWidget(embedHost, {
    onReady() {
      // A late widget (after the timeout collapsed the stage) must win: restore
      // the stage and hide the fallback so the two states never both hide.
      stage.classList.remove('is-collapsed');
      stage.classList.add('is-ready');
      stage.removeAttribute('aria-busy');
      fallback.classList.add('is-hidden');
    },
    onFail() {
      // Collapse the stage without display:none (a late provider can still lay
      // out inside it) and show the always-present fallback.
      stage.classList.add('is-collapsed');
      stage.removeAttribute('aria-busy');
      fallback.classList.remove('is-hidden');
    },
  });
}
