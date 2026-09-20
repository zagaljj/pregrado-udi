import { INSTITUCIONAL_BLOCKS } from '../data/institucional.js';
import { esc } from '../utils/escape.js';

// Misión / Visión / Historia. Lives on /institucional only (not on the home).
export function renderInstitutionalSection() {
  return `
    <section id="identidad" class="institutional-section section-padding">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Misión, Visión e <span class="text-primary">Historia</span></h2>
          <p class="section-subtitle">Conocé quiénes somos, hacia dónde vamos y de dónde venimos.</p>
        </div>
        <div class="institutional-grid">
          ${INSTITUCIONAL_BLOCKS.map(
            (block) => `
              <article class="institutional-card" id="${esc(block.id)}">
                <h3 class="institutional-title">${esc(block.title)}</h3>
                <p class="institutional-text">${esc(block.text)}</p>
              </article>
            `
          ).join('')}
        </div>
      </div>
    </section>
  `;
}
