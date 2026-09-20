import { SITE_URL } from '../../config/site.js';
import { UDISTORE_INTRO, UDISTORE_PRODUCTS } from '../../data/udistore.js';
import { renderUdiStoreGallery } from '../../components/UdiStoreGallery.js';
import { breadcrumbList, udiStoreJsonLd } from '../jsonld.js';

// No form on this page: the contact CTA uses ctx.contactHref (/#contacto).
export function renderUdiStorePage(ctx) {
  const main = `
    <div class="udistore-page">
      ${renderUdiStoreGallery(UDISTORE_PRODUCTS, UDISTORE_INTRO)}
      <section class="udistore-cta section-padding">
        <div class="container">
          <p class="udistore-cta-text">¿Querés consultar por algún producto?</p>
          <a href="${ctx.contactHref}" class="btn-primary">Hablar con un asesor</a>
        </div>
      </section>
    </div>`;

  return {
    main,
    meta: {
      title: 'UDIStore | UDI',
      description: 'Conocé los productos de UDIStore: ropa y accesorios oficiales de la universidad.',
      jsonLd: [
        breadcrumbList([
          { name: 'Inicio', url: SITE_URL + '/' },
          { name: 'UDIStore', url: SITE_URL + ctx.path },
        ]),
        udiStoreJsonLd(UDISTORE_PRODUCTS, ctx.path),
      ],
    },
  };
}
