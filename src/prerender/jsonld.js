import { SITE_URL, ORG, LOGO_PATH } from '../config/site.js';

const ORG_ID = `${SITE_URL}/#org`;

export function breadcrumbList(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  };
}

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollegeOrUniversity',
    '@id': ORG_ID,
    name: ORG.name,
    url: SITE_URL + '/',
    logo: SITE_URL + LOGO_PATH,
    telephone: ORG.telephone,
    email: ORG.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: ORG.streetAddress,
      addressLocality: ORG.addressLocality,
      addressCountry: ORG.addressCountry,
    },
    sameAs: ORG.sameAs,
  };
}

// "9 Semestres" -> "P54M" (6 months per semester). No match -> undefined (omit).
export function isoDuration(text) {
  const m = /^(\d+)\s+Semestres?$/i.exec(String(text ?? '').trim());
  return m ? `P${Number(m[1]) * 6}M` : undefined;
}

// EducationalOccupationalProgram, not Course: Course requires hasCourseInstance
// / offers, which this site does not have.
export function careerJsonLd(career, path) {
  const program = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOccupationalProgram',
    name: career.name,
    description: career.description,
    url: SITE_URL + path,
    provider: { '@type': 'CollegeOrUniversity', '@id': ORG_ID, name: ORG.name },
    educationalCredentialAwarded: career.degree,
  };
  const timeToComplete = isoDuration(career.duration);
  if (timeToComplete) program.timeToComplete = timeToComplete;
  return program;
}

export function eventsCollectionJsonLd(events) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Eventos UDI',
    url: SITE_URL + '/eventos',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: events.map((e, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `${SITE_URL}/eventos/${e.slug}`,
        name: e.title,
      })),
    },
  };
}

// Caller guarantees `event.startDate` is a valid ISO date (isIsoDate).
export function eventJsonLd(event, path) {
  // Empty or bracketed ("[Lugar por confirmar]") locations are placeholders: use the org address.
  const hasLocation = event.location && !event.location.trim().startsWith('[');
  const location = hasLocation
    ? { '@type': 'Place', name: event.location, address: event.location }
    : { '@type': 'Place', name: ORG.name, address: ORG.streetAddress };
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.title,
    description: event.summary,
    startDate: event.startDate,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location,
    image: [SITE_URL + event.image.src],
    url: SITE_URL + path,
    organizer: { '@type': 'CollegeOrUniversity', '@id': ORG_ID, name: ORG.name },
  };
}

// Only confirmed facts: no descriptive text beyond the page name (the page copy is placeholder).
export function aboutPageJsonLd(path) {
  return {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'Información Institucional',
    url: SITE_URL + path,
    about: { '@type': 'CollegeOrUniversity', '@id': ORG_ID, name: ORG.name },
  };
}

// Products carry no `offers`: there are no real prices or availability (R10/R20).
// Placeholder descriptions are left out on purpose; only name and image (when set).
export function udiStoreJsonLd(products, path) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'UDIStore',
    url: SITE_URL + path,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: products.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Product',
          name: p.name,
          ...(p.image ? { image: SITE_URL + p.image.src } : {}),
        },
      })),
    },
  };
}
