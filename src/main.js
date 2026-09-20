// Bind-only client entry. Every page is a prerendered document; this script
// attaches behaviour to the existing markup. It must NOT import the prerender
// route table or any content glob (build assertion A9 enforces this).
import { bindNavbar } from './components/Navbar.js';
import { bindCareersSection } from './components/CareersSection.js';
import { bindFeaturedShowcase } from './components/FeaturedShowcase.js';
import { bindComparisonSection } from './components/ComparisonSection.js';
import { bindAdmissionsSection } from './components/AdmissionsSection.js';
import { bindFaqSection } from './components/FaqSection.js';
import { bindNewsSection } from './components/NewsSection.js';
import { bindCareerDetail } from './components/CareerDetail.js';
import { bindEventsIndex } from './components/EventsIndex.js';

const binders = {
  home: (root) => {
    bindCareersSection(root);
    bindFeaturedShowcase(root);
    bindComparisonSection(root);
    bindAdmissionsSection(root);
    bindFaqSection(root);
    bindNewsSection();
  },
  career: (root) => {
    bindCareerDetail(root);
  },
  eventos: (root) => {
    bindEventsIndex(root);
  },
  evento: () => {},
  institucional: () => {},
  notfound: () => {},
};

// Reveal-on-scroll: `.reveal-on-scroll` is emitted by the templates; this only
// observes and adds `.visible`. The CSS failsafe reveals everything after 3s if
// the bundle never starts (`.js-ready` is never set).
function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // Only reveal once
        }
      });
    },
    { threshold: 0, rootMargin: '0px 0px -50px 0px' }
  );

  document.querySelectorAll('.reveal-on-scroll').forEach((el) => observer.observe(el));

  // Direct landing on a hash target: reveal its section right away.
  if (location.hash.length > 1) {
    try {
      const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      target?.closest('.reveal-on-scroll')?.classList.add('visible');
    } catch {
      /* malformed hash: the observer still handles it */
    }
  }
}

function start() {
  try {
    bindNavbar(document.querySelector('#navbar'));
    const root = document.querySelector('#app');
    (binders[document.body.dataset.page] ?? (() => {}))(root);
  } finally {
    // Set up reveal first, then tell the CSS failsafe (`.js:not(.js-ready)`) the
    // bundle is alive; content must never stay hidden if a binder throws.
    try {
      initScrollReveal();
    } finally {
      document.documentElement.classList.add('js-ready');
    }
  }
}

// Module scripts are deferred, so DOMContentLoaded may already have fired.
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start);
} else {
  start();
}
