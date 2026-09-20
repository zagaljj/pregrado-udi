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
