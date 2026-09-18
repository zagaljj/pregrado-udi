// Explicit school -> slug map. Names must match the `school` values in careers.js
// exactly (accents included). Shield files live at public/shields/{slug}.svg.
export const SCHOOLS = [
  { name: 'Ingeniería', slug: 'ingenieria' },
  { name: 'Negocios', slug: 'negocios' },
  { name: 'Gastronomía', slug: 'gastronomia' },
  { name: 'Creatividad', slug: 'creatividad' },
];

const SLUG_BY_NAME = Object.fromEntries(SCHOOLS.map((s) => [s.name, s.slug]));

export function schoolSlug(name) {
  return SLUG_BY_NAME[name] || null;
}
