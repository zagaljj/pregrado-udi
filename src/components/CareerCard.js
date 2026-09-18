export function createCareerCard(career) {
  const isFeatured = career.featured ? 'featured' : '';
  
  return `
    <article class="career-card ${isFeatured}" data-school="${career.school}">
      <div class="career-image-container">
        <div class="career-overlay"></div>
        <div class="career-badge">${career.school}</div>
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
