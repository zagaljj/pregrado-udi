import { schoolShieldPath, schoolFullName } from '../data/schools.js';

export function createCareerCard(career) {
  const isFeatured = career.featured ? 'featured' : '';
  const shieldSrc = schoolShieldPath(career.school);
  // If the shield file is missing (owner replaced/deleted it), hide the image
  // instead of showing a broken-image icon; the school badge still names the school.
  const shield = shieldSrc
    ? `<img class="career-shield" src="${shieldSrc}" alt="Escudo de la Escuela de ${career.school}" width="112" height="112" loading="lazy" onerror="this.hidden=true">`
    : '';

  return `
    <article class="career-card ${isFeatured}" data-school="${career.school}">
      <div class="career-image-container">
        <div class="career-overlay"></div>
        <div class="career-badge">${schoolFullName(career.school)}</div>
        ${shield}
      </div>
      <div class="career-info">
        <h3 class="career-name">${career.name}</h3>
        <p class="career-highlight">${career.highlight}</p>
        <p class="career-description">${career.description}</p>
        <a href="#carrera/${career.id}" class="career-link">Ver plan de estudios <span class="arrow">→</span></a>
      </div>
    </article>
  `;
}
