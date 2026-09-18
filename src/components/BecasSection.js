import becas from '../data/becas.json';

export function initBecasSection() {
  const app = document.querySelector('#app');
  if (!app) return;

  const section = document.createElement('section');
  section.id = 'becas';
  section.className = 'becas-section section-padding';

  section.innerHTML = `
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">Becas y <span class="text-primary">Financiamiento</span></h2>
        <p class="section-subtitle">Conocé las opciones que tenemos disponibles para ayudarte a financiar tu carrera.</p>
      </div>
      <div class="becas-grid">
        ${becas
          .map(
            (beca) => `
              <article class="beca-card">
                <h3 class="beca-title">${beca.title}</h3>
                <p class="beca-description">${beca.description}</p>
              </article>
            `
          )
          .join('')}
      </div>
    </div>
  `;

  app.appendChild(section);
}
