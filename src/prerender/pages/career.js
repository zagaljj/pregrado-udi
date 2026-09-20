import { SITE_URL } from '../../config/site.js';
import { renderCareerDetail } from '../../components/CareerDetail.js';
import { breadcrumbList, careerJsonLd } from '../jsonld.js';

export function renderCareerPage(career, ctx) {
  return {
    main: renderCareerDetail(career, ctx),
    careerId: career.id,
    meta: {
      title: `${career.name} | UDI`,
      description: career.description,
      jsonLd: [
        breadcrumbList([
          { name: 'Inicio', url: SITE_URL + '/' },
          { name: 'Carreras', url: SITE_URL + '/#carreras' },
          { name: career.name, url: SITE_URL + ctx.path },
        ]),
        careerJsonLd(career, ctx.path),
      ],
    },
  };
}
