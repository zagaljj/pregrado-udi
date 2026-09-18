import { postJSON } from '../utils/http.js';

export function initContactSection() {
  const container = document.querySelector('#contact-section-container');

  const section = document.createElement('section');
  section.id = 'contacto';
  section.className = 'contact-section section-padding';

  section.innerHTML = `
    <div class="container">
      <div class="contact-grid">
        <div class="contact-form-side">
          <h2 class="section-title">Iniciá tu <span class="text-primary">inscripción</span></h2>
          <p class="section-subtitle">Completá el formulario y un asesor se pondrá en contacto con vos para guiarte en el proceso.</p>

          <form id="contact-form" class="contact-form">
            <div class="form-row">
              <div class="form-group">
                <label for="name">Nombre Completo</label>
                <input type="text" id="name" name="name" placeholder="Ej. Juan Pérez" required>
              </div>
              <div class="form-group">
                <label for="phone">Celular</label>
                <input type="tel" id="phone" name="phone" placeholder="Ej. 70000000" required>
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="parent-phone">Celular de Padre o Tutor</label>
                <input type="tel" id="parent-phone" name="parent-phone" placeholder="Ej. 70000000">
              </div>
              <div class="form-group">
                <label for="grade">Curso</label>
                <select id="grade" name="grade" required>
                  <option value="" disabled selected>Seleccioná tu curso</option>
                  <option value="5to">5to. de Secundaria</option>
                  <option value="6to">6to. de Secundaria</option>
                  <option value="egresado">Ya egresado</option>
                </select>
              </div>
            </div>

            <div class="form-group">
              <label for="school">Colegio</label>
              <input type="text" id="school" name="school" placeholder="Nombre de tu colegio" required>
            </div>

            <div class="form-group">
              <label for="career">Carrera de Interés</label>
              <select id="career" name="career" required>
                <option value="" disabled selected>Seleccioná la carrera</option>
                <option value="sistemas">Ingeniería de Sistemas</option>
                <option value="gastronomia">Gastronomía</option>
                <option value="industrial">Ingeniería Industrial</option>
                <option value="marketing">Marketing y Negocios Digitales</option>
                <option value="otros">Otras carreras...</option>
              </select>
            </div>

            <!-- Honeypot field: hidden off-screen (not display:none) so it stays
                 invisible/unreachable to humans but bots that auto-fill every
                 input still populate it, revealing themselves server-side. -->
            <div class="form-group form-group--honeypot" aria-hidden="true">
              <label for="company">Empresa</label>
              <input type="text" id="company" name="company" tabindex="-1" autocomplete="off">
            </div>

            <button type="submit" id="contact-submit" class="btn-primary w-full">Enviar Solicitud de Información</button>
            <div id="form-status" class="form-status" role="status" aria-live="polite"></div>
          </form>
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

  const form = section.querySelector('#contact-form');
  const submitBtn = section.querySelector('#contact-submit');
  const statusEl = section.querySelector('#form-status');

  function setStatus(state, message) {
    statusEl.textContent = message || '';
    statusEl.className = `form-status form-status--${state}`;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const payload = {
      name: formData.get('name'),
      phone: formData.get('phone'),
      parentPhone: formData.get('parent-phone'),
      grade: formData.get('grade'),
      school: formData.get('school'),
      career: formData.get('career'),
      company: formData.get('company'), // honeypot
    };

    submitBtn.disabled = true;
    setStatus('submitting', 'Enviando tu solicitud...');

    try {
      const { status, data } = await postJSON('/api/contact', payload);

      if (status === 200 && data?.ok) {
        setStatus('success', '¡Mensaje enviado con éxito! Un asesor te contactará pronto.');
        form.reset();
      } else {
        setStatus(
          'error',
          'No pudimos enviar tu solicitud. Por favor intentá nuevamente o escribinos por WhatsApp.'
        );
      }
    } catch (err) {
      setStatus(
        'error',
        'No pudimos enviar tu solicitud. Revisá tu conexión e intentá nuevamente.'
      );
    } finally {
      submitBtn.disabled = false;
    }
  });
}
