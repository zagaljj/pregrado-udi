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
import { bindContactSection } from './components/ContactSection.js';
import { bindCareerDetail } from './components/CareerDetail.js';

const binders = {
  home: (root) => {
    bindCareersSection(root);
    bindFeaturedShowcase(root);
    bindComparisonSection(root);
    bindAdmissionsSection(root);
    bindFaqSection(root);
    bindNewsSection();
    // S1 only: the global contact form is still rendered on the home, outside
    // <main>. Folded into bindAdmissionsSection in S2 (design gate 2, M1).
    bindContactSection(document.querySelector('#contacto'));
  },
  career: (root) => {
    bindCareerDetail(root);
  },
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
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );

  document.querySelectorAll('.reveal-on-scroll').forEach((el) => observer.observe(el));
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
