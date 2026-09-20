import { careers } from '../../data/careers.js';
import { SITE_FULL_NAME } from '../../config/site.js';
import { renderHero } from '../../components/Hero.js';
import { renderCareersSection } from '../../components/CareersSection.js';
import { renderComparisonSection } from '../../components/ComparisonSection.js';
import { renderAdmissionsSection } from '../../components/AdmissionsSection.js';
import { renderBecasSection } from '../../components/BecasSection.js';
import { renderFaqSection } from '../../components/FaqSection.js';
import { renderEventsSection } from '../../components/EventsSection.js';
import { renderInstitutionalSection } from '../../components/InstitutionalSection.js';
import { renderNewsSection } from '../../components/NewsSection.js';
import { renderContactSection } from '../../components/ContactSection.js';
import { organizationJsonLd } from '../jsonld.js';

// S1 composition (design 8b): every current section stays on the home, in the
// current order. The featured showcase is rendered inside the careers section.
export function renderHomePage(ctx) {
  const main = [
    renderHero(ctx),
    renderCareersSection(),
    renderComparisonSection(),
    renderAdmissionsSection(ctx),
    renderBecasSection(),
    renderFaqSection(),
    renderEventsSection(),
    renderInstitutionalSection(),
  ].join('\n');

  // News and the global contact form live outside <main>, as in site-v2.
  const afterMain = `<div id="news-section-container">${renderNewsSection()}</div>
<div id="contact-section-container">${renderContactSection()}</div>`;

  return {
    main,
    afterMain,
    meta: {
      title: SITE_FULL_NAME,
      description: `Conocé las ${careers.length} carreras de la Universidad para el Desarrollo y la Innovación, el proceso de admisión y pedí información a un asesor.`,
      jsonLd: [organizationJsonLd()],
    },
  };
}
