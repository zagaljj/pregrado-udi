// SSR entry: consumed by the Vite dev middleware and by scripts/prerender.mjs.
// Must stay free of `document` / `window` access (it runs in Node).
import { routes, PRERENDER_ONLY_SENTINEL } from './routes.js';
import { shell } from './html.js';
import { renderHead, headWarnings } from './head.js';
import { renderNavbar } from '../components/Navbar.js';
import { renderFooter } from '../components/Footer.js';
import { renderWhatsAppButton } from '../components/WhatsAppButton.js';
import { renderHomePage } from './pages/home.js';
import { renderCareerPage } from './pages/career.js';
import { renderNotFoundPage } from './pages/notfound.js';
import { renderEventsIndexPage } from './pages/eventos.js';
import { renderEventPage } from './pages/evento.js';
import { renderInstitucionalPage } from './pages/institucional.js';
import { renderUdiStorePage } from './pages/udistore.js';
import { eventFiles, validateEvent } from './events.js';
import { careerFiles, validateCareer, careerDevFiles, validateCareerDev } from '../data/careers-loader.js';
import { productFiles, validateProduct, udiStoreSettingsFile, validateUdiStoreSettings } from './products.js';

// Pages that own a contact form scroll to it in-document; everywhere else the
// contact anchor points at the home form.
const ownsContactForm = (page) => page === 'home' || page === 'career';

function renderPage(route, ctx) {
  switch (route.page) {
    case 'home':
      return renderHomePage(ctx);
    case 'career':
      return renderCareerPage(route.data, ctx);
    case 'institucional':
      return renderInstitucionalPage(ctx);
    case 'udistore':
      return renderUdiStorePage(ctx);
    case 'eventos':
      return renderEventsIndexPage(ctx);
    case 'evento':
      return renderEventPage(route.data, ctx);
    default:
      return renderNotFoundPage(ctx);
  }
}

export function renderDocument(route, { assets }) {
  const ctx = {
    page: route.page,
    path: route.path,
    contactHref: ownsContactForm(route.page) ? '#contacto' : '/#contacto',
  };
  const page = renderPage(route, ctx);

  return shell({
    ctx,
    assets,
    careerId: page.careerId,
    head: renderHead({ path: route.page === 'notfound' ? '/404' : route.path, ...page.meta }),
    navbar: renderNavbar(ctx),
    main: page.main,
    afterMain: page.afterMain,
    footer: renderFooter(ctx),
    whatsapp: renderWhatsAppButton({ raised: route.page === 'career' }),
  });
}

export {
  routes,
  PRERENDER_ONLY_SENTINEL,
  headWarnings,
  eventFiles,
  validateEvent,
  careerFiles,
  validateCareer,
  careerDevFiles,
  validateCareerDev,
  productFiles,
  validateProduct,
  udiStoreSettingsFile,
  validateUdiStoreSettings,
};
