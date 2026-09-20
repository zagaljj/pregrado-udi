import becas from '../data/becas.json';
import { esc } from '../utils/escape.js';

export function renderBecasSection() {
  return `
    <section id="becas" class="becas-section section-padding reveal-on-scroll">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Becas y <span class="text-primary">Financiamiento</span></h2>
          <p class="section-subtitle">Conocé las opciones que tenemos disponibles para ayudarte a financiar tu carrera.</p>
        </div>
        <div class="becas-grid">
          ${becas
            .map(
              (beca) => `
                <article class="beca-card" id="${esc(beca.id)}">
                  <h3 class="beca-title">${esc(beca.title)}</h3>
                  <p class="beca-description">${esc(beca.description)}</p>
                </article>
              `
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}
