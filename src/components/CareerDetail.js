import { careers } from '../data/careers.js';
import { schoolFullName } from '../data/schools.js';
import { renderContactForm, bindContactForm } from './contactForm.js';

export function renderCareerDetail(id) {
  const career = careers.find(c => c.id === id);
  const app = document.querySelector('#app');
  
  if (!career) {
    app.innerHTML = '<div class="career-not-found container section-padding"><h2>Carrera no encontrada</h2><a href="#">Volver al inicio</a></div>';
    return;
  }

  app.innerHTML = `
    <div class="career-detail-view">
      <!-- Breadcrumbs -->
      <nav class="breadcrumbs container">
        <a href="#">Inicio</a> / <a href="#carreras">Carreras</a> / <span>${career.name}</span>
      </nav>

      <!-- Detail Hero -->
      <header class="detail-hero">
        <div class="container detail-hero-grid">
          <div class="detail-hero-content">
            <span class="detail-school-tag">${schoolFullName(career.school)}</span>
            <h1 class="detail-title">${career.name}</h1>
            <h2 class="detail-tagline">${career.tagline}</h2>
            <p class="detail-description">${career.description}</p>
            <div class="detail-hero-actions">
              <a href="#contacto" class="btn-primary">Iniciar Admisión</a>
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
            <span class="stat-value">${career.duration}</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">Título Otorgado</span>
            <span class="stat-value">${career.degree}</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">Modalidad</span>
            <span class="stat-value">${career.modality}</span>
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
                      <h4>${p.title}</h4>
                      <p>${p.desc}</p>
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
                      <span class="sem-number">${sem.semester}</span>
                      <span class="sem-label">SEMESTRE</span>
                    </div>
                    <ul class="subject-list">
                      ${sem.subjects.map(sub => `<li>${sub}</li>`).join('')}
                    </ul>
                  </div>
                `).join('') : '<p>Consultá el plan de estudios con un asesor.</p>'}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Embedded inquiry form: the only #contact-form on this route -->
      <section id="contacto" class="contact-section career-contact section-padding">
        <div class="container">
          <div class="career-contact-inner">
            <h2 class="section-title">Pedí información sobre <span class="text-primary">${career.name}</span></h2>
            <p class="section-subtitle">Completá el formulario y un asesor se pondrá en contacto con vos para guiarte en el proceso.</p>
            ${renderContactForm({ preselectedCareer: career.id })}
          </div>
        </div>
      </section>

      <!-- Sticky CTA -->
      <div class="sticky-footer">
        <div class="container footer-flex">
          <p>¿Listo para transformar tu futuro?</p>
          <a href="#contacto" class="btn-primary">Postulá Ahora</a>
        </div>
      </div>
    </div>
  `;

  bindContactForm(app.querySelector('#contacto'));

  // Add Tab Logic
  const tabs = document.querySelectorAll('.tab-btn');
  const contents = document.querySelectorAll('.tab-content');
  
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      
      tabs.forEach(t => t.classList.remove('active'));
      contents.forEach(c => c.classList.remove('active'));
      
      tab.classList.add('active');
      document.getElementById(`tab-${target}`).classList.add('active');
    });
  });
}
