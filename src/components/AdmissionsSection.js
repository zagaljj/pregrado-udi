const STEPS = [
  { title: 'Solicitá Info', desc: 'Completá el formulario o escribinos por WhatsApp para recibir asesoramiento personalizado.' },
  { title: 'Entrevista', desc: 'Tendrás una charla con nuestros orientadores para conocer tu perfil y vocación.' },
  { title: 'Documentación', desc: 'Presentá los requisitos básicos (Título de Bachiller, CI, etc.) en nuestras oficinas.' },
  { title: 'Inscripción', desc: '¡Listo! Ya sos parte de la comunidad universitaria más innovadora de la región.' }
];

// `ctx` is accepted for the S2 step CTAs (ctx.contactHref); unused in S1.
export function renderAdmissionsSection(ctx) {
  return `
    <section id="admisiones" class="admissions-section section-padding reveal-on-scroll">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Proceso de <span class="text-primary">Admisión</span></h2>
          <p class="section-subtitle">Tu camino hacia el éxito profesional comienza aquí. Seguí estos simples pasos para unirte a la UDI.</p>
        </div>
        <ul class="admission-steps">
          ${STEPS.map((step, index) => `
            <li class="admission-card">
              <button type="button" class="admission-trigger" aria-expanded="false" aria-controls="admission-desc-${index + 1}">
                <span class="admission-number" aria-hidden="true">${index + 1}</span>
                <span class="admission-title">${step.title}</span>
                <span class="admission-hint" aria-hidden="true">Ver detalle</span>
              </button>
              <p class="admission-desc" id="admission-desc-${index + 1}">${step.desc}</p>
            </li>
          `).join('')}
        </ul>
      </div>
    </section>
  `;
}

export function bindAdmissionsSection(root) {
  const section = root.querySelector('#admisiones');
  if (!section) return;

  // Tap / click toggles a card and closes the others (touch has no hover).
  const triggers = [...section.querySelectorAll('.admission-trigger')];
  const closeAll = () => triggers.forEach((t) => t.setAttribute('aria-expanded', 'false'));

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const willOpen = trigger.getAttribute('aria-expanded') !== 'true';
      closeAll();
      trigger.setAttribute('aria-expanded', String(willOpen));
    });
  });

  // Tapping elsewhere or pressing Escape closes any open card. The page is a
  // real document now, so these listeners live as long as the page does.
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.admission-card')) closeAll();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
  });
}
