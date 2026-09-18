// Placeholder copy: the institution must replace these texts with the official ones.
const BLOCKS = [
  {
    id: 'institucional-mision',
    title: 'Misión',
    text: '[Contenido de referencia — pendiente de redacción oficial.] Acá va la misión de la UDI: quiénes somos y qué hacemos por nuestros estudiantes.'
  },
  {
    id: 'institucional-vision',
    title: 'Visión',
    text: '[Contenido de referencia — pendiente de redacción oficial.] Acá va la visión de la UDI: hacia dónde queremos llegar como institución.'
  },
  {
    id: 'institucional-historia',
    title: 'Historia',
    text: '[Contenido de referencia — pendiente de redacción oficial.] Acá va la historia de la UDI: cómo nació y cómo evolucionó hasta hoy.'
  }
];

export function initInstitutionalSection() {
  const app = document.querySelector('#app');
  if (!app) return;

  const section = document.createElement('section');
  section.id = 'institucional';
  section.className = 'institutional-section section-padding';

  section.innerHTML = `
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">Información <span class="text-primary">Institucional</span></h2>
        <p class="section-subtitle">Conocé quiénes somos, hacia dónde vamos y de dónde venimos.</p>
      </div>
      <div class="institutional-grid">
        ${BLOCKS.map(
          (block) => `
            <article class="institutional-card" id="${block.id}">
              <h3 class="institutional-title">${block.title}</h3>
              <p class="institutional-text">${block.text}</p>
            </article>
          `
        ).join('')}
      </div>
    </div>
  `;

  app.appendChild(section);
}
