import { schoolFullName } from '../data/schools.js';
import { renderContactForm, bindContactForm } from './contactForm.js';
import { esc } from '../utils/escape.js';
import { getExtras } from '../data/career-extras.js';

// `career` is always a real career: unknown ids are not emitted routes, so they
// get the branded 404 document instead of a "not found" view.
function renderMenciones(items) {
  if (!items.length) return '';
  return `
      <section class="career-extra career-menciones section-padding" aria-labelledby="menciones-title">
        <div class="container">
          <h2 id="menciones-title" class="career-extra-title">Menciones</h2>
          <ul class="extra-grid">
            ${items.map((m) => `
              <li class="extra-card">
                <h3>${esc(m.name)}</h3>
                <p>${esc(m.description)}</p>
              </li>`).join('')}
          </ul>
        </div>
      </section>`;
}

function renderDiferenciales(items) {
  if (!items.length) return '';
  return `
      <section class="career-extra career-diferenciales section-padding" aria-labelledby="diferenciales-title">
        <div class="container">
          <h2 id="diferenciales-title" class="career-extra-title">¿Qué hace diferente a esta carrera?</h2>
          <ul class="extra-grid">
            ${items.map((d) => `
              <li class="extra-card">
                <h3>${esc(d.title)}</h3>
                <p>${esc(d.description)}</p>
              </li>`).join('')}
          </ul>
        </div>
      </section>`;
}

export function renderCareerDetail(career, ctx) {
  const extras = getExtras(career.id);
  return `
    <div class="career-detail-view">
      <!-- Breadcrumbs -->
      <nav class="breadcrumbs container">
        <a href="/">Inicio</a> / <a href="/#carreras">Carreras</a> / <span>${esc(career.name)}</span>
      </nav>

      <!-- Detail Hero -->
      <header class="detail-hero">
        <div class="container detail-hero-grid">
          <div class="detail-hero-content">
            <span class="detail-school-tag">${esc(schoolFullName(career.school))}</span>
            <h1 class="detail-title">${esc(career.name)}</h1>
            <p class="detail-tagline">${esc(career.tagline)}</p>
            <p class="detail-description">${esc(career.description)}</p>
            <div class="detail-hero-actions">
              <a href="${ctx.contactHref}" class="btn-primary">Iniciar Admisión</a>
              <a href="https://wa.me/59173821000" class="btn-outline">Contactar Asesor</a>
            </div>
          </div>
          <div class="detail-hero-visual">
             <div class="visual-circle">UDI</div>
          </div>
        </div>
      </header>

      <!-- Stats Bar -->
      <div class="stats-bar">
        <div class="container stats-grid">
          <div class="stat-item">
            <span class="stat-label">Duración</span>
            <span class="stat-value">${esc(career.duration)}</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">Título Otorgado</span>
            <span class="stat-value">${esc(career.degree)}</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">Modalidad</span>
            <span class="stat-value">${esc(career.modality)}</span>
          </div>
        </div>
      </div>
      
      <!-- Tab Navigation -->
      <div class="detail-tabs">
        <div class="container tabs-container">
          <button class="tab-btn active" data-tab="info">Tu carrera en la UDI</button>
          <button class="tab-btn" data-tab="plan">Plan de estudios</button>
          <div class="tab-indicator"></div>
        </div>
      </div>

      <!-- Main Content -->
      <section class="detail-main section-padding">
        <div class="container">
          <!-- Tab: Info -->
          <div id="tab-info" class="tab-content active">
            <div class="content-grid">
              <div class="profile-section">
                <h3 class="section-label">Perfil del Egresado</h3>
                <div class="profile-cards">
                  ${career.profile ? career.profile.map(p => `
                    <div class="profile-card">
                      <div class="p-card-icon">🎯</div>
                      <h4>${esc(p.title)}</h4>
                      <p>${esc(p.desc)}</p>
                    </div>
                  `).join('') : '<p>Información en proceso...</p>'}
                </div>
              </div>
              <div class="extra-info-section">
                <h3 class="section-label">¿Por qué la UDI?</h3>
                <p>En la UDI formamos líderes con visión global. Nuestra metodología práctica y convenios internacionales te aseguran una formación de clase mundial.</p>
              </div>
            </div>
          </div>

          <!-- Tab: Plan -->
          <div id="tab-plan" class="tab-content">
            <div class="curriculum-section">
              <h3 class="section-label">Plan de Estudios</h3>
              <div class="curriculum-grid">
                ${career.curriculum ? career.curriculum.map(sem => `
                  <div class="semester-column">
                    <div class="semester-header">
                      <span class="sem-number">${esc(sem.semester)}</span>
                      <span class="sem-label">SEMESTRE</span>
                    </div>
                    <ul class="subject-list">
                      ${sem.subjects.map(sub => `<li>${esc(sub)}</li>`).join('')}
                    </ul>
                  </div>
                `).join('') : '<p>Consultá el plan de estudios con un asesor.</p>'}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Menciones and differentiators (data: src/data/career-extras.js; omitted when empty) -->
      ${renderMenciones(extras.menciones)}
      ${renderDiferenciales(extras.diferenciales)}

      <!-- Embedded inquiry form: the only #contact-form on this route -->
      <section id="contacto" class="contact-section career-contact section-padding">
        <div class="container">
          <div class="career-contact-inner">
            <h2 class="section-title">Pedí información sobre <span class="text-primary">${esc(career.name)}</span></h2>
            <p class="section-subtitle">Completá el formulario y un asesor se pondrá en contacto con vos para guiarte en el proceso.</p>
            ${renderContactForm({ preselectedCareer: career.id })}
          </div>
        </div>
      </section>

      <!-- Sticky CTA -->
      <div class="sticky-footer">
        <div class="container footer-flex">
          <p>¿Listo para transformar tu futuro?</p>
          <a href="${ctx.contactHref}" class="btn-primary">Postulá Ahora</a>
        </div>
      </div>
    </div>
  `;
}

export function bindCareerDetail(root) {
  bindContactForm(root.querySelector('#contacto'));

  // Tabs, scoped to this root.
  const tabs = root.querySelectorAll('.tab-btn');
  const contents = root.querySelectorAll('.tab-content');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      tabs.forEach((t) => t.classList.remove('active'));
      contents.forEach((c) => c.classList.remove('active'));

      tab.classList.add('active');
      root.querySelector(`#tab-${target}`).classList.add('active');
    });
  });
}
