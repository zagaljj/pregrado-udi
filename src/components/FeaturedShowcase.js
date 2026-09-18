import { careers } from '../data/careers.js';
import { schoolFullName } from '../data/schools.js';

export function initFeaturedShowcase(containerSelector) {
  const container = document.querySelector(containerSelector);
  if (!container) return;

  let currentIndex = 0;
  
  const render = (index) => {
    const career = careers[index];
    container.innerHTML = `
      <div class="showcase-card">
        <div class="showcase-content">
          <div class="showcase-tag">Carrera Destacada</div>
          <h2 class="showcase-title">${career.name}</h2>
          <p class="showcase-description">${career.description}</p>
          <div class="showcase-footer">
            <span class="showcase-school">${schoolFullName(career.school)}</span>
            <a href="#carrera/${career.id}" class="btn-primary">Ver Carrera</a>
          </div>
        </div>
        <div class="showcase-visual">
          <div class="visual-placeholder" style="background-color: var(--color-primary);">
            <span class="visual-text">UDI</span>
          </div>
        </div>
      </div>
    `;
  };

  const next = () => {
    const card = container.querySelector('.showcase-card');
    if (card) {
      card.classList.add('fade-out');
      setTimeout(() => {
        currentIndex = (currentIndex + 1) % careers.length;
        render(currentIndex);
      }, 500); // Match CSS transition
    } else {
      render(currentIndex);
    }
  };

  render(currentIndex);
  setInterval(next, 8000); // Rotate every 8 seconds
}
