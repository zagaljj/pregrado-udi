export function initAdmissionsSection() {
  const app = document.querySelector('#app');
  
  const section = document.createElement('section');
  section.id = 'admisiones';
  section.className = 'admissions-section section-padding';
  
  const steps = [
    { title: 'Solicitá Info', desc: 'Completá el formulario o escribinos por WhatsApp para recibir asesoramiento personalizado.' },
    { title: 'Entrevista', desc: 'Tendrás una charla con nuestros orientadores para conocer tu perfil y vocación.' },
    { title: 'Documentación', desc: 'Presentá los requisitos básicos (Título de Bachiller, CI, etc.) en nuestras oficinas.' },
    { title: 'Inscripción', desc: '¡Listo! Ya sos parte de la comunidad universitaria más innovadora de la región.' }
  ];

  section.innerHTML = `
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">Proceso de <span class="text-primary">Admisión</span></h2>
        <p class="section-subtitle">Tu camino hacia el éxito profesional comienza aquí. Seguí estos simples pasos para unirte a la UDI.</p>
      </div>
      <ul class="admission-steps">
        ${steps.map((step, index) => `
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
  `;
  
  app.appendChild(section);

  // Tap / click toggles a card and closes the others (touch has no hover).
  const triggers = [...section.querySelectorAll('.admission-trigger')];
  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const willOpen = trigger.getAttribute('aria-expanded') !== 'true';
      triggers.forEach((t) => t.setAttribute('aria-expanded', 'false'));
      trigger.setAttribute('aria-expanded', String(willOpen));
    });
  });

  const closeAll = () => triggers.forEach((t) => t.setAttribute('aria-expanded', 'false'));

  // Tapping elsewhere or pressing Escape closes any open card.
  const onDocumentClick = (e) => {
    if (!section.isConnected) {
      document.removeEventListener('click', onDocumentClick);
      document.removeEventListener('keydown', onKeydown);
      return;
    }
    if (!e.target.closest('.admission-card')) closeAll();
  };
  const onKeydown = (e) => {
    if (e.key === 'Escape') closeAll();
  };
  document.addEventListener('click', onDocumentClick);
  document.addEventListener('keydown', onKeydown);
}
