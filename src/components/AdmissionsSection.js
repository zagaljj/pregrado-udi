import { ORG } from '../config/site.js';
import { renderContactForm, bindContactForm } from './contactForm.js';

// `cta: true` steps expose a link to the contact form (steps 1 and 4).
const STEPS = [
  { title: 'Solicitá Info', desc: 'Completá el formulario o escribinos por WhatsApp para recibir asesoramiento personalizado.', cta: true, ctaLabel: 'Pedí información' },
  { title: 'Entrevista', desc: 'Tendrás una charla con nuestros orientadores para conocer tu perfil y vocación.' },
  { title: 'Documentación', desc: 'Presentá los requisitos básicos (Título de Bachiller, CI, etc.) en nuestras oficinas.' },
  { title: 'Inscripción', desc: '¡Listo! Ya sos parte de la comunidad universitaria más innovadora de la región.', cta: true, ctaLabel: 'Iniciá tu inscripción' }
];

// The contact form lives here (single #contact-form per document). `ctx`
// carries the page-aware `contactHref` used by the step CTAs.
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
            <li class="admission-card${step.cta ? ' admission-card--cta' : ''}">
              <button type="button" class="admission-trigger" aria-expanded="false" aria-controls="admission-desc-${index + 1}">
                <span class="admission-number" aria-hidden="true">${index + 1}</span>
                <span class="admission-title">${step.title}</span>
                <span class="admission-hint" aria-hidden="true">Ver detalle</span>
              </button>
              <p class="admission-desc" id="admission-desc-${index + 1}">${step.desc}</p>
              ${step.cta ? `<a class="admission-cta" href="${ctx.contactHref}">${step.ctaLabel}</a>` : ''}
            </li>
          `).join('')}
        </ul>

        <div id="contacto" class="admissions-contact" tabindex="-1" role="group" aria-labelledby="admissions-contact-title">
          <div class="contact-grid">
            <div class="contact-form-side">
              <h3 id="admissions-contact-title" class="admissions-contact-title">Iniciá tu <span class="text-primary">inscripción</span></h3>
              <p class="section-subtitle">Completá el formulario y un asesor se pondrá en contacto con vos para guiarte en el proceso.</p>

              ${renderContactForm()}
            </div>

            <div class="contact-branding-side">
              <div class="branding-logo-placeholder">
                <span class="udi-logo-text">UDI</span>
                <p class="branding-tagline">Universidad para el Desarrollo y la Innovación</p>
              </div>
              <div class="contact-quick-info">
                <p>📍 ${ORG.streetAddress}</p>
                <p>📞 +591 73821000</p>
                <p>✉️ info@udi.edu.bo</p>
              </div>
            </div>
          </div>

          <div class="contact-map">
            <iframe
              title="Mapa de la ubicación de la UDI"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3799.444983084323!2d-63.1738734!3d-17.7471903!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x93f1e78000000001%3A0x6b6b6b6b6b6b6b6b!2sUDI%20-%20Universidad%20para%20el%20Desarrollo%20y%20la%20Innovaci%C3%B3n!5e0!3m2!1ses!2sbo!4v1714472000000!5m2!1ses!2sbo"
              width="100%"
              height="350"
              style="border:0;"
              allowfullscreen=""
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"></iframe>
          </div>
        </div>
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

  // Step CTAs: collapse the card and move focus to the form wrapper so
  // keyboard and screen-reader users land on it (the hash navigation scrolls).
  const contact = section.querySelector('#contacto');
  section.querySelectorAll('.admission-cta').forEach((cta) => {
    cta.addEventListener('click', () => {
      closeAll();
      if (contact) contact.focus({ preventScroll: true });
    });
  });

  // The form belongs to this section (single #contact-form per document).
  if (contact) bindContactForm(contact);

  // Tapping elsewhere or pressing Escape closes any open card. The page is a
  // real document now, so these listeners live as long as the page does.
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.admission-card')) closeAll();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
  });
}
