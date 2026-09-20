import { postJSON } from '../utils/http.js';
import { esc } from '../utils/escape.js';
import { careers } from '../data/careers.js';

const WHATSAPP_URL = 'https://wa.me/59173821000';

// Ids are intentionally unprefixed and identical for every form instance: the
// router guarantees exactly one live `#contact-form` in the document.
export function renderContactForm({ preselectedCareer = null } = {}) {
  const careerOptions = careers
    .map((c) => `<option value="${esc(c.id)}"${c.id === preselectedCareer ? ' selected' : ''}>${esc(c.name)}</option>`)
    .join('');

  return `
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
          <option value="" disabled${preselectedCareer ? '' : ' selected'}>Seleccioná la carrera</option>
          ${careerOptions}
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
  `;
}

// All lookups are scoped to rootEl so a bound form can never touch another one.
export function bindContactForm(rootEl) {
  const form = rootEl.querySelector('#contact-form');
  const submitBtn = rootEl.querySelector('#contact-submit');
  const statusEl = rootEl.querySelector('#form-status');
  if (!form || !submitBtn || !statusEl) return;

  function setStatus(state, message, { withWhatsApp = false } = {}) {
    statusEl.textContent = message || '';
    statusEl.className = `form-status form-status--${state}`;

    if (withWhatsApp) {
      const link = document.createElement('a');
      link.href = WHATSAPP_URL;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.className = 'form-status-whatsapp';
      link.textContent = 'Escribinos por WhatsApp';
      statusEl.append(' ', link);
    }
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
        // Entered values are kept: only a success resets the form.
        setStatus(
          'error',
          'No pudimos enviar tu solicitud. Por favor intentá nuevamente o escribinos por WhatsApp.',
          { withWhatsApp: true }
        );
      }
    } catch (err) {
      setStatus(
        'error',
        'No pudimos enviar tu solicitud. Revisá tu conexión e intentá nuevamente.',
        { withWhatsApp: true }
      );
    } finally {
      submitBtn.disabled = false;
    }
  });
}
