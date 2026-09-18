// Explicit school -> slug/image map. Names must match the `school` values in careers.js
// exactly (accents included). Shield files live in public/shields/; the file name
// (including extension) is declared here only, so swapping the file type is a one-line change.
export const SCHOOLS = [
  { name: 'Ingeniería', slug: 'ingenieria', image: 'ingenieria.png' },
  { name: 'Informática y Telecomunicaciones', slug: 'informatica-telecomunicaciones', image: 'informatica-telecomunicaciones.png' },
  { name: 'Gastronomía y Turismo', slug: 'gastronomia-turismo', image: 'gastronomia-turismo.png' },
  { name: 'Administración y Negocios', slug: 'administracion-negocios', image: 'administracion-negocios.png' },
];

const BY_NAME = Object.fromEntries(SCHOOLS.map((s) => [s.name, s]));

export function schoolSlug(name) {
  return BY_NAME[name]?.slug || null;
}

export function schoolShieldPath(name) {
  const image = BY_NAME[name]?.image;
  return image ? `/shields/${image}` : null;
}
