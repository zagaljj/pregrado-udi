import { careers } from '../data/careers.js';
import { createCareerCard } from './CareerCard.js';
import { SCHOOLS, schoolShieldPath } from '../data/schools.js';
import { initFeaturedShowcase } from './FeaturedShowcase.js';

export function initCareersSection() {
  const app = document.querySelector('#app');
  
  const section = document.createElement('section');
  section.id = 'carreras';
  section.className = 'careers-section section-padding';
  
  section.innerHTML = `
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">Nuestras <span class="text-primary">Carreras</span></h2>
        <p class="section-subtitle">Elegí el camino que transformará tu futuro profesional con excelencia académica e innovación.</p>
      </div>
      <div id="featured-showcase-container"></div>
      <div class="school-filter" role="group" aria-label="Filtrar carreras por escuela">
        <button type="button" class="school-chip is-active" data-filter="all" aria-pressed="true">Todas</button>
        ${SCHOOLS.map(s => `<button type="button" class="school-chip school-chip--shield" data-filter="${s.name}" aria-pressed="false" aria-label="${s.name}" title="${s.fullName}"><img class="school-chip-img" src="${schoolShieldPath(s.name)}" alt="" width="76" height="76" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span class="school-chip-fallback" hidden>${s.name}</span></button>`).join('')}
      </div>
      <p class="school-filter-status" role="status" aria-live="polite"></p>
      <div class="careers-grid">
        ${careers.map(career => createCareerCard(career)).join('')}
      </div>
      <div class="careers-compare-cta">
        <a href="#comparador" class="btn-outline">Comparar carreras</a>
      </div>
    </div>
  `;
  
  app.appendChild(section);

  // School filter. All listeners live on elements inside this section, so they
  // are discarded with it when initHome() re-creates the DOM. The showcase above
  // is intentionally independent of the filter.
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
  
  // Initialize the rotating showcase
  initFeaturedShowcase('#featured-showcase-container');
}
