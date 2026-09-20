import { SITE_URL } from '../../config/site.js';
import { renderInstitutionalSection } from '../../components/InstitutionalSection.js';
import { renderBecasSection } from '../../components/BecasSection.js';
import { renderCampusSection } from '../../components/CampusSection.js';
import { breadcrumbList, aboutPageJsonLd } from '../jsonld.js';

// No form on this page: contact CTAs use ctx.contactHref (/#contacto).
export function renderInstitucionalPage(ctx) {
  const main = `
    <div class="institucional-page">
      <header class="institucional-header container">
        <h1 class="section-title">Información <span class="text-primary">Institucional</span></h1>
        <p class="section-subtitle">Conocé a la UDI: nuestra identidad, las becas disponibles y el campus donde vas a estudiar.</p>
      </header>
      ${renderInstitutionalSection()}
      ${renderBecasSection()}
      ${renderCampusSection()}
      <section class="institucional-cta section-padding">
        <div class="container">
          <p class="institucional-cta-text">¿Querés más información sobre becas o el proceso de admisión?</p>
          <a href="${ctx.contactHref}" class="btn-primary">Hablar con un asesor</a>
        </div>
      </section>
    </div>`;

  return {
    main,
    meta: {
      title: 'Información Institucional | UDI',
      description: 'Misión, visión e historia de la UDI, becas y financiamiento, y un recorrido por el campus.',
      jsonLd: [
        breadcrumbList([
          { name: 'Inicio', url: SITE_URL + '/' },
          { name: 'Información Institucional', url: SITE_URL + ctx.path },
        ]),
        aboutPageJsonLd(ctx.path),
      ],
    },
  };
}
