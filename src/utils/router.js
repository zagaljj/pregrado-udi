import { initHome } from '../main.js';
import { renderCareerDetail } from '../components/CareerDetail.js';

export function initRouter() {
  const handleRoute = () => {
    const hash = window.location.hash;
    const app = document.querySelector('#app');
    const isDetailActive = !!document.querySelector('.career-detail-view');
    
    // 1. PATH: Navigating to a Career Detail
    if (hash.startsWith('#carrera/')) {
      app.classList.add('view-transitioning');
      
      setTimeout(() => {
        const careerId = hash.split('/')[1];
        renderCareerDetail(careerId);
        window.scrollTo(0, 0);
        app.classList.remove('view-transitioning');
      }, 300);
      return;
    }

    // 2. PATH: Navigating to Home (from Detail) or Home Anchor
    // If we are coming from a detail page OR we want the absolute home
    if (isDetailActive || hash === '' || hash === '#') {
      app.classList.add('view-transitioning');
      
      setTimeout(() => {
        initHome(); // Re-render home components
        app.classList.remove('view-transitioning');
        
        if (hash && hash !== '#') {
          const target = document.querySelector(hash);
          if (target) target.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo(0, 0);
        }
      }, 300);
    } 
    // 3. PATH: Already on Home, just scrolling to an anchor
    else if (hash.startsWith('#')) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  window.addEventListener('hashchange', handleRoute);
  
  // Initial load
  if (window.location.hash) {
    handleRoute();
  }
}
