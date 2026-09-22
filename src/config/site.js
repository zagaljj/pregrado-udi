// Site-wide constants. This is the ONE file to edit when the production domain
// or the organization contact data are confirmed.
import { INSTAGRAM_PROFILE_URL } from './social.js';

// Production origin (no trailing slash). Canonical URLs, Open Graph URLs, the
// sitemap and robots.txt all derive from this value. This is the Vercel-issued
// domain (project `pregrado-site`, team zagaljj-gmailcoms-projects); swap it
// for a custom domain here if one is ever connected.
export const SITE_URL = 'https://pregrado-site-zagaljj-gmailcoms-projects.vercel.app';
export const SITE_URL_IS_PLACEHOLDER = SITE_URL.includes('REPLACE-ME');

export const SITE_NAME = 'UDI';
export const SITE_FULL_NAME = 'UDI | Universidad para el Desarrollo y la Innovación';
export const SITE_LOCALE = 'es_BO';

// Social preview image, served from /public.
export const OG_IMAGE_PATH = '/og-default.jpg';
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
export const OG_IMAGE_ALT = 'Campus de la Universidad para el Desarrollo y la Innovación (UDI)';
// Home hero background (LCP element): preloaded from the home <head>.
export const HERO_IMAGE_PATH = '/hero-bg.jpg';
export const LOGO_PATH = '/logo.png';

// Street address confirmed by the owner. TO CONFIRM with the owner: locality,
// phone and email (taken from the data already shown on the site).
export const ORG = {
  name: 'UDI - Universidad para el Desarrollo y la Innovación',
  streetAddress: 'Av. Cristo Redentor entre 5to y 6to anillo',
  addressLocality: 'Santa Cruz de la Sierra', // TO CONFIRM with the owner
  addressCountry: 'BO',
  telephone: '+59173821000',
  email: 'info@udi.edu.bo',
  sameAs: [INSTAGRAM_PROFILE_URL],
};
