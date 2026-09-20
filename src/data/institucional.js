// Content for /institucional (Misión / Visión / Historia and the campus
// gallery). Every text here is PLACEHOLDER copy: the institution must replace it
// with the official wording. Becas live in src/data/becas.json.
// Editing this file changes /institucional only.

export const INSTITUCIONAL_BLOCKS = [
  {
    id: 'institucional-mision',
    title: 'Misión',
    text: '[Contenido de referencia — pendiente de redacción oficial.] Acá va la misión de la UDI: quiénes somos y qué hacemos por nuestros estudiantes.'
  },
  {
    id: 'institucional-vision',
    title: 'Visión',
    text: '[Contenido de referencia — pendiente de redacción oficial.] Acá va la visión de la UDI: hacia dónde queremos llegar como institución.'
  },
  {
    id: 'institucional-historia',
    title: 'Historia',
    text: '[Contenido de referencia — pendiente de redacción oficial.] Acá va la historia de la UDI: cómo nació y cómo evolucionó hasta hoy.'
  }
];

// `image` is optional ({ src, alt }); without it the card shows a marked
// placeholder tile. Images must exist under /public when set.
export const CAMPUS_INTRO =
  '[Contenido de referencia — pendiente de fotos y textos oficiales.] Un recorrido por los espacios donde vas a estudiar y compartir.';

export const CAMPUS_ITEMS = [
  {
    id: 'campus-aulas',
    title: 'Aulas y laboratorios',
    description: '[Contenido de referencia] Descripción de las aulas y laboratorios del campus.',
    image: null
  },
  {
    id: 'campus-biblioteca',
    title: 'Biblioteca y espacios de estudio',
    description: '[Contenido de referencia] Descripción de la biblioteca y las áreas de estudio.',
    image: null
  },
  {
    id: 'campus-comunidad',
    title: 'Áreas comunes y deportes',
    description: '[Contenido de referencia] Descripción de las áreas comunes, cafetería y espacios deportivos.',
    image: null
  }
];
