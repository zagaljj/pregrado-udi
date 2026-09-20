import { SITE_URL } from '../../config/site.js';
import { renderCareerDetail } from '../../components/CareerDetail.js';
import { getExtras } from '../../data/career-extras.js';
import { breadcrumbList, careerJsonLd } from '../jsonld.js';

export function renderCareerPage(career, ctx) {
  const extras = getExtras(career.id);
  if (!extras.menciones.length) console.warn(`[prerender] ${ctx.path}: no menciones in src/data/career-extras.js (section omitted)`);
  if (!extras.diferenciales.length) console.warn(`[prerender] ${ctx.path}: no diferenciales in src/data/career-extras.js (section omitted)`);
  return {
    main: renderCareerDetail(career, ctx),
    careerId: career.id,
    meta: {
      title: `${career.name} | UDI`,
      description: career.description,
      jsonLd: [
        breadcrumbList([
          { name: 'Inicio', url: SITE_URL + '/' },
          { name: career.name, url: SITE_URL + ctx.path },
        ]),
        careerJsonLd(career, ctx.path),
      ],
    },
  };
}
