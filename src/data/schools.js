// Explicit school -> slug/image map. Names must match the `school` values in careers.js
// exactly (accents included). Shield files live in public/shields/; the file name
// (including extension) is declared here only, so swapping the file type is a one-line change.
export const SCHOOLS = [
  { name: 'Ingeniería', fullName: 'Escuela de Ingeniería', slug: 'ingenieria', image: 'ingenieria.png' },
  { name: 'Informática y Telecomunicaciones', fullName: 'Escuela de Informática y Telecomunicaciones', slug: 'informatica-telecomunicaciones', image: 'informatica-telecomunicaciones.png' },
  { name: 'Gastronomía y Turismo', fullName: 'Escuela de Gastronomía y Turismo', slug: 'gastronomia-turismo', image: 'gastronomia-turismo.png' },
  { name: 'Administración y Negocios', fullName: 'Escuela de Administración y Negocios', slug: 'administracion-negocios', image: 'administracion-negocios.png' },
];

const BY_NAME = Object.fromEntries(SCHOOLS.map((s) => [s.name, s]));

// Full official name for display; falls back to the given name for unknown schools.
export function schoolFullName(name) {
  return BY_NAME[name]?.fullName || name;
}

export function schoolSlug(name) {
  return BY_NAME[name]?.slug || null;
}

export function schoolShieldPath(name) {
  const image = BY_NAME[name]?.image;
  return image ? `/shields/${image}` : null;
}
