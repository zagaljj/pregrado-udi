import { initHome } from '../main.js';
import { renderCareerDetail } from '../components/CareerDetail.js';
import { mountContactSection, unmountContactSection } from '../components/ContactSection.js';

// Monotonic token: every route resolution invalidates timeouts armed by earlier ones.
let routeToken = 0;

export function initRouter() {
  const handleRoute = () => {
    const hash = window.location.hash;
    const app = document.querySelector('#app');
    const newsContainer = document.querySelector('#news-section-container');

    // Two different questions: a REAL career detail has an embedded #contacto to
    // scroll to; the detail FAMILY (detail or not-found) owns #app and needs a
    // full initHome() re-render to leave.
    const isCareerDetailMounted = !!document.querySelector('.career-detail-view');
    const isDetailActive = isCareerDetailMounted || !!document.querySelector('.career-not-found');

    const isCareerRoute = hash.startsWith('#carrera/');
    const detailWillBeActive = isCareerRoute || (isCareerDetailMounted && hash === '#contacto');

    // Cleared on every entry so a stale timeout that bails out cannot strand it.
    app.classList.remove('view-transitioning');

    // Sole owner of the WhatsApp offset (sticky CTA footer overlap fix).
    document.querySelector('.whatsapp-btn')
      ?.classList.toggle('whatsapp-btn--raised', detailWillBeActive);

    const token = ++routeToken;

    // A. #contacto on a real detail: scroll to the embedded form, no re-render.
    if (isCareerDetailMounted && hash === '#contacto') {
      document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    // B. Career detail (found or not-found; renderCareerDetail owns both).
    if (isCareerRoute) {
      app.classList.add('view-transitioning');

      setTimeout(() => {
        if (token !== routeToken) return;
        renderCareerDetail(hash.split('/')[1]);
        // The embedded form is the only form on this route (unique ids).
        unmountContactSection();
        newsContainer?.classList.add('is-route-hidden');
        window.scrollTo(0, 0);
        app.classList.remove('view-transitioning');
      }, 300);
      return;
    }

    // C. Leaving a detail-family view, or absolute home (also fires home -> home).
    if (isDetailActive || hash === '' || hash === '#') {
      app.classList.add('view-transitioning');

      setTimeout(() => {
        if (token !== routeToken) return;
        initHome(); // #app only; never mounts contact
        newsContainer?.classList.remove('is-route-hidden');
        // Clear-then-mount, before initHome()'s rAF reveal tagging runs.
        mountContactSection();
        app.classList.remove('view-transitioning');

        if (hash && hash !== '#') {
          document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo(0, 0);
        }
      }, 300);
      return;
    }

    // D. Already on home, plain anchor.
    if (hash.startsWith('#')) {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  window.addEventListener('hashchange', handleRoute);

  // Initial load
  if (window.location.hash) {
    handleRoute();
  }
}
