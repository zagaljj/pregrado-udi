import { schoolFullName } from '../data/schools.js';
import { esc } from '../utils/escape.js';

export function renderCareerCard(career) {
  const isFeatured = career.featured ? 'featured' : '';
  // Per-career photo: public/careers/<career-id>.jpg. If it is missing the image is
  // hidden and the CSS placeholder (gray + faint UDI logo) shows instead.
  return `
    <article class="career-card ${isFeatured}" data-school="${esc(career.school)}">
      <div class="career-image-container">
        <img class="career-photo" src="/careers/${esc(career.id)}.jpg" alt="" width="400" height="200" loading="lazy" onerror="this.hidden=true">
        <div class="career-overlay"></div>
        <div class="career-badge">${esc(schoolFullName(career.school))}</div>
      </div>
      <div class="career-info">
        <h3 class="career-name">${esc(career.name)}</h3>
        <p class="career-highlight">${esc(career.highlight)}</p>
        <p class="career-description">${esc(career.description)}</p>
        <a href="/carreras/${esc(career.id)}" class="career-link">Ver plan de estudios <span class="arrow">→</span></a>
      </div>
    </article>
  `;
}
