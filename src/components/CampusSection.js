import { CAMPUS_INTRO, CAMPUS_ITEMS } from '../data/institucional.js';
import { esc } from '../utils/escape.js';

// "Conoce el campus" gallery. Items without an image render a marked
// placeholder tile; a missing image file hides itself (no broken icon).
export function renderCampusSection() {
  return `
    <section id="campus" class="campus-section section-padding reveal-on-scroll">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Conoce el <span class="text-primary">campus</span></h2>
          <p class="section-subtitle">${esc(CAMPUS_INTRO)}</p>
        </div>
        <div class="campus-grid">
          ${CAMPUS_ITEMS.map(
            (item) => `
              <figure class="campus-card" id="${esc(item.id)}">
                ${
                  item.image
                    ? `<img class="campus-image" src="${esc(item.image.src)}" alt="${esc(item.image.alt)}" loading="lazy" onerror="this.hidden=true">`
                    : `<div class="campus-placeholder" aria-hidden="true">Imagen de referencia</div>`
                }
                <figcaption>
                  <h3 class="campus-title">${esc(item.title)}</h3>
                  <p class="campus-text">${esc(item.description)}</p>
                </figcaption>
              </figure>
            `
          ).join('')}
        </div>
      </div>
    </section>
  `;
}
