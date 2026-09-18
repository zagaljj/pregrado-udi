export function initHero() {
  const app = document.querySelector('#app');
  
  const heroSection = document.createElement('section');
  heroSection.className = 'hero';
  heroSection.innerHTML = `
    <div class="hero-overlay"></div>
    <div class="container hero-container">
      <div class="hero-content">
        <h1 class="hero-title">Tu futuro <span class="text-primary">empieza aquí</span></h1>
        <p class="hero-subtitle">Viví la experiencia UDI y convertite en el profesional que el mundo de hoy necesita.</p>
        <div class="hero-actions">
          <a href="#carreras" class="btn-primary">Ver Carreras</a>
          <a href="#contacto" class="btn-outline">Conviértete Prácticamente Indispensable Aquí</a>
        </div>
      </div>
    </div>
  `;
  
  app.appendChild(heroSection);
}
