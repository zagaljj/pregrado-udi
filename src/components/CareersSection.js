import { careers } from '../data/careers.js';
import { createCareerCard } from './CareerCard.js';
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
      <div class="careers-grid">
        ${careers.map(career => createCareerCard(career)).join('')}
      </div>
      <div class="careers-compare-cta">
        <a href="#comparador" class="btn-outline">Comparar carreras</a>
      </div>
    </div>
  `;
  
  app.appendChild(section);
  
  // Initialize the rotating showcase
  initFeaturedShowcase('#featured-showcase-container');
}
