import { initNavbar } from './components/Navbar.js';
import { initHero } from './components/Hero.js';
import { initCareersSection } from './components/CareersSection.js';
import { initAdmissionsSection } from './components/AdmissionsSection.js';
import { initComparisonSection } from './components/ComparisonSection.js';
import { initBecasSection } from './components/BecasSection.js';
import { initFaqSection } from './components/FaqSection.js';
import { initEventsSection } from './components/EventsSection.js';
import { initInstitutionalSection } from './components/InstitutionalSection.js';
import { mountContactSection } from './components/ContactSection.js';
import { initNewsSection } from './components/NewsSection.js';
import { initWhatsAppButton } from './components/WhatsAppButton.js';
import { initFooter } from './components/Footer.js';
import { initRouter } from './utils/router.js';

export function initHome() {
  const app = document.querySelector('#app');
  
  // Create a container to hold all home sections
  const homeContainer = document.createElement('div');
  homeContainer.className = 'home-view';
  
  // We need to pass the container or use a different pattern
  // For now, let's just make it so they don't clear #app themselves
  const originalApp = document.querySelector('#app');

  // Undo the career-detail page's WhatsApp offset — home has no sticky CTA footer.
  document.querySelector('.whatsapp-btn')?.classList.remove('whatsapp-btn--raised');

  // Surgical update: keep the old content until the new one is ready
  // (In this simple architecture, we just clear and re-render but without the zero-height jump)
  app.style.minHeight = app.offsetHeight + 'px';
  app.innerHTML = ''; 
  
  initHero();
  initCareersSection();
  initComparisonSection();
  initAdmissionsSection();
  initBecasSection();
  initFaqSection();
  initEventsSection();
  initInstitutionalSection();

  // Reset min-height once the new content has painted
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      app.style.minHeight = '0';

      // Tag sections for reveal in home
      document.querySelectorAll('section').forEach(section => {
        section.classList.add('reveal-on-scroll');
      });
      initScrollReveal();
    });
  });
}

export function initScrollReveal() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Only reveal once
      }
    });
  }, observerOptions);

  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  revealElements.forEach(el => observer.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initHome();
  initNewsSection();
  mountContactSection();
  initFooter();
  initWhatsAppButton();
  initRouter();
  
  // Tag sections for reveal
  document.querySelectorAll('section').forEach(section => {
    section.classList.add('reveal-on-scroll');
  });
  
  initScrollReveal();
  
  console.log('UDI Pregrado site initialized with micro-animations');
});
