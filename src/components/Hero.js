// Hero: the only <h1> on the home page. Not `.reveal-on-scroll` (above the fold;
// it keeps its own CSS-only entrance animation).
export function renderHero(ctx) {
  return `
    <section class="hero">
      <div class="hero-overlay"></div>
      <div class="container hero-container">
        <div class="hero-content">
          <h1 class="hero-title">Tu futuro <span class="text-primary">empieza aquí</span></h1>
          <p class="hero-subtitle">Viví la experiencia UDI y convertite en el profesional que el mundo de hoy necesita.</p>
          <div class="hero-actions">
            <a href="/#carreras" class="btn-primary">Ver Carreras</a>
            <a href="${ctx.contactHref}" class="btn-outline btn-outline--cta-image">
              <img src="/cta-indispensable.png" alt="Conviértete Prácticamente Indispensable Aquí" class="hero-btn-cta-img" width="900" height="386">
            </a>
          </div>
        </div>
      </div>
    </section>
  `;
}
