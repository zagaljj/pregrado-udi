import { careers } from '../data/careers.js';
import { schoolFullName } from '../data/schools.js';
import { esc } from '../utils/escape.js';

function renderShowcaseCard(career) {
  return `
      <div class="showcase-card">
        <div class="showcase-content">
          <div class="showcase-tag">Carrera Destacada</div>
          <h2 class="showcase-title">${esc(career.name)}</h2>
          <p class="showcase-description">${esc(career.description)}</p>
          <div class="showcase-footer">
            <span class="showcase-school">${esc(schoolFullName(career.school))}</span>
            <a href="/carreras/${esc(career.id)}" class="btn-primary">Ver Carrera</a>
          </div>
        </div>
        <div class="showcase-visual">
          <div class="visual-placeholder" style="background-color: var(--color-primary);">
            <span class="visual-text">UDI</span>
          </div>
        </div>
      </div>
    `;
}

// Prerenders the first career; the rotation starts on bind.
export function renderFeaturedShowcase() {
  return `<div id="featured-showcase-container">${renderShowcaseCard(careers[0])}</div>`;
}

export function bindFeaturedShowcase(root) {
  const container = root.querySelector('#featured-showcase-container');
  if (!container) return;

  let currentIndex = 0;
  let fadeTimer = null;

  const next = () => {
    const card = container.querySelector('.showcase-card');
    if (!card) return;
    card.classList.add('fade-out');
    fadeTimer = setTimeout(() => {
      currentIndex = (currentIndex + 1) % careers.length;
      container.innerHTML = renderShowcaseCard(careers[currentIndex]);
    }, 500); // Match CSS transition
  };

  let intervalId = null;
  const start = () => {
    stop();
    intervalId = setInterval(next, 8000); // Rotate every 8 seconds
  };
  const stop = () => {
    clearInterval(intervalId);
    clearTimeout(fadeTimer);
    intervalId = null;
  };

  start();

  // No interval leak when the page is left (or enters the bfcache); restart on
  // a bfcache restore, where the page is shown again without re-running scripts.
  window.addEventListener('pagehide', stop);
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) start();
  });
}
