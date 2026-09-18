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
      <div class="timeline">
        ${steps.map((step, index) => `
          <div class="timeline-item" style="--delay: ${index * 0.2}s">
            <div class="timeline-dot">${index + 1}</div>
            <div class="timeline-content">
              <h3>${step.title}</h3>
              <p>${step.desc}</p>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
  
  app.appendChild(section);
}
