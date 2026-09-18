import { renderContactForm, bindContactForm } from './contactForm.js';

function buildContactSection() {
  const container = document.querySelector('#contact-section-container');
  if (!container) return;

  const section = document.createElement('section');
  section.id = 'contacto';
  section.className = 'contact-section section-padding';

  section.innerHTML = `
    <div class="container">
      <div class="contact-grid">
        <div class="contact-form-side">
          <h2 class="section-title">Iniciá tu <span class="text-primary">inscripción</span></h2>
          <p class="section-subtitle">Completá el formulario y un asesor se pondrá en contacto con vos para guiarte en el proceso.</p>

          ${renderContactForm()}
        </div>

        <div class="contact-branding-side">
          <div class="branding-logo-placeholder">
            <span class="udi-logo-text">UDI</span>
            <p class="branding-tagline">Universidad para el Desarrollo y la Innovación</p>
          </div>
          <div class="contact-quick-info">
            <p>📍 Av. Banzer 4to. Anillo</p>
            <p>📞 +591 73821000</p>
            <p>✉️ info@udi.edu.bo</p>
          </div>
        </div>
      </div>

      <!-- Google Maps Embed -->
      <div class="contact-map">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3799.444983084323!2d-63.1738734!3d-17.7471903!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x93f1e78000000001%3A0x6b6b6b6b6b6b6b6b!2sUDI%20-%20Universidad%20para%20el%20Desarrollo%20y%20la%20Innovaci%C3%B3n!5e0!3m2!1ses!2sbo!4v1714472000000!5m2!1ses!2sbo"
          width="100%"
          height="350"
          style="border:0;"
          allowfullscreen=""
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade">
        </iframe>
      </div>
    </div>
  `;

  container.appendChild(section);

  bindContactForm(section);
}

// Clear-then-mount: idempotent, the only way the global form is created.
export function mountContactSection() {
  unmountContactSection();
  buildContactSection();
}

export function unmountContactSection() {
  const container = document.querySelector('#contact-section-container');
  if (container) container.innerHTML = '';
}
