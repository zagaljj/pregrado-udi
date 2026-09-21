import { careers } from '../../data/careers.js';
import { SITE_FULL_NAME, HERO_IMAGE_PATH } from '../../config/site.js';
import { renderHero } from '../../components/Hero.js';
import { renderCareersSection } from '../../components/CareersSection.js';
import { renderComparisonSection } from '../../components/ComparisonSection.js';
import { renderAdmissionsSection } from '../../components/AdmissionsSection.js';
import { renderFaqSection } from '../../components/FaqSection.js';
import { renderEventsTeaser } from '../../components/EventsTeaser.js';
import { renderNewsSection } from '../../components/NewsSection.js';
import { organizationJsonLd } from '../jsonld.js';

// S5 composition: no Becas / Misión-Visión-Historia (moved to /institucional).
// S2 composition (design 8b): as S1 minus the separate contact section; the
// form now lives inside Proceso de Admisión. The featured showcase is rendered
// inside the careers section.
export function renderHomePage(ctx) {
  const main = [
    renderHero(ctx),
    renderCareersSection(),
    renderComparisonSection(),
    renderAdmissionsSection(ctx),
    renderFaqSection(),
    renderEventsTeaser(),
  ].join('\n');

  // The news block lives outside <main>, as in site-v2.
  const afterMain = `<div id="news-section-container">${renderNewsSection()}</div>`;

  return {
    main,
    afterMain,
    meta: {
      title: SITE_FULL_NAME,
      description: `Conocé las ${careers.length} carreras de la Universidad para el Desarrollo y la Innovación, el proceso de admisión y pedí información a un asesor.`,
      preload: [{ href: HERO_IMAGE_PATH, as: 'image', type: 'image/jpeg' }],
      jsonLd: [organizationJsonLd()],
    },
  };
}
