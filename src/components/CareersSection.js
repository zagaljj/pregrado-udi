import { careers } from '../data/careers.js';
import { renderCareerCard } from './CareerCard.js';
import { SCHOOLS, schoolShieldPath } from '../data/schools.js';
import { renderFeaturedShowcase } from './FeaturedShowcase.js';
import { esc } from '../utils/escape.js';

// Prerenders the unfiltered state: "Todas" pressed, all careers, status text.
export function renderCareersSection() {
  return `
    <section id="carreras" class="careers-section section-padding reveal-on-scroll">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Nuestras <span class="text-primary">Carreras</span></h2>
          <p class="section-subtitle">Elegí el camino que transformará tu futuro profesional con excelencia académica e innovación.</p>
        </div>
        ${renderFeaturedShowcase()}
        <div class="school-filter" role="group" aria-label="Filtrar carreras por escuela">
          <button type="button" class="school-chip is-active" data-filter="all" aria-pressed="true">Todas</button>
          ${SCHOOLS.map(s => `<button type="button" class="school-chip school-chip--shield" data-filter="${esc(s.name)}" aria-pressed="false" title="${esc(s.fullName)}"><img class="school-chip-img" src="${schoolShieldPath(s.name)}" alt="" width="76" height="76" onerror="this.hidden=true"><span class="school-chip-name">${esc(s.name)}</span></button>`).join('')}
        </div>
        <p class="school-filter-status" role="status" aria-live="polite">Mostrando ${careers.length} carreras</p>
        <div class="careers-grid">
          ${careers.map(career => renderCareerCard(career)).join('')}
        </div>
        <div class="careers-compare-cta">
          <a href="#comparador" class="btn-outline">Comparar carreras</a>
        </div>
      </div>
    </section>
  `;
}

// School filter. The showcase above is intentionally independent of the filter.
export function bindCareersSection(root) {
  const section = root.querySelector('#carreras');
  if (!section) return;

  const cards = section.querySelectorAll('.careers-grid .career-card');
  const chips = section.querySelectorAll('.school-chip');
  const status = section.querySelector('.school-filter-status');

  const applyFilter = (school) => {
    let shown = 0;
    cards.forEach((card) => {
      const match = school === 'all' || card.dataset.school === school;
      card.hidden = !match; // hidden => display:none => not focusable, not in a11y tree
      if (match) shown += 1;
    });
    chips.forEach((chip) => {
      const active = chip.dataset.filter === school;
      chip.classList.toggle('is-active', active);
      chip.setAttribute('aria-pressed', String(active));
    });
    status.textContent = `Mostrando ${shown} ${shown === 1 ? 'carrera' : 'carreras'}`;
  };

  chips.forEach((chip) => chip.addEventListener('click', () => applyFilter(chip.dataset.filter)));
}
