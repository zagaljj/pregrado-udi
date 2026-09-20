// UDIStore product gallery data (/udistore). Every entry is PLACEHOLDER content:
// replace names, descriptions and images with the real merchandise.
// Editing this file changes /udistore only. Add or remove entries freely; an
// empty array renders an empty-state message.
//
// Fields: { id, name, description, image?: { src, alt } }
// - `image` is optional. Without it (or when the file is missing under /public)
//   the card shows a marked placeholder tile, never a broken icon.
// - There are no prices on purpose (no e-commerce). If a real price is ever
//   added, extend the page and its JSON-LD deliberately (offers need real data).
export const UDISTORE_INTRO =
  '[Contenido de referencia — pendiente de catálogo oficial.] Llevá la UDI con vos: ropa y accesorios de la universidad.';

export const UDISTORE_PRODUCTS = [
  {
    id: 'polera-udi',
    name: 'Polera UDI [Producto de referencia]',
    description: '[Contenido de referencia] Descripción de la polera institucional.',
    image: { src: '/udistore/polera-udi.jpg', alt: 'Polera institucional UDI' }
  },
  {
    id: 'gorra-udi',
    name: 'Gorra UDI [Producto de referencia]',
    description: '[Contenido de referencia] Descripción de la gorra institucional.',
    image: { src: '/udistore/gorra-udi.jpg', alt: 'Gorra institucional UDI' }
  },
  {
    id: 'mochila-udi',
    name: 'Mochila UDI [Producto de referencia]',
    description: '[Contenido de referencia] Descripción de la mochila institucional.',
    image: null
  },
  {
    id: 'termo-udi',
    name: 'Termo UDI [Producto de referencia]',
    description: '[Contenido de referencia] Descripción del termo institucional.',
    image: null
  },
  {
    id: 'cuaderno-udi',
    name: 'Cuaderno UDI [Producto de referencia]',
    description: '[Contenido de referencia] Descripción del cuaderno institucional.',
    image: null
  },
  {
    id: 'taza-udi',
    name: 'Taza UDI [Producto de referencia]',
    description: '[Contenido de referencia] Descripción de la taza institucional.',
    image: null
  }
];
