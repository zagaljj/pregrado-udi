// Thin re-export shim: careers data now lives one JSON file per career under
// src/content/careers/, loaded and validated by ./careers-loader.js. Kept as
// a separate module so the 6 existing importers (CareersSection,
// FeaturedShowcase, contactForm, utils/comparison, prerender/routes.js,
// prerender/pages/home.js) need zero changes.
export { careerList as careers } from './careers-loader.js';
