// Placeholder content for the "Menciones" and "¿Qué hace diferente a esta carrera?"
// sections of each career page. Edit ONLY this file to change them: one entry per
// career id, keyed by the ids in `careers.js`. Every text below is reference
// content (marked "[Contenido de referencia]") and must be replaced by the
// program directors. A career with no entry, or with an empty array, simply omits
// the corresponding section.

const REF = '[Contenido de referencia] ';

export const CAREER_EXTRAS = {
  'sistemas': {
    menciones: [
      { name: 'Desarrollo de Software', description: REF + 'Descripción de la mención Desarrollo de Software de Ingeniería de Sistemas.' },
      { name: 'Redes e Infraestructura', description: REF + 'Descripción de la mención Redes e Infraestructura de Ingeniería de Sistemas.' },
    ],
    diferenciales: [
      { title: 'Práctica desde el primer semestre', description: REF + 'Qué distingue a Ingeniería de Sistemas por su enfoque práctico.' },
      { title: 'Vinculación con la industria', description: REF + 'Convenios y experiencias profesionales propias de Ingeniería de Sistemas.' },
    ],
  },
  'gastronomia': {
    menciones: [
      { name: 'Cocina Internacional', description: REF + 'Descripción de la mención Cocina Internacional de Gastronomía.' },
      { name: 'Pastelería y Panadería', description: REF + 'Descripción de la mención Pastelería y Panadería de Gastronomía.' },
    ],
    diferenciales: [
      { title: 'Práctica desde el primer semestre', description: REF + 'Qué distingue a Gastronomía por su enfoque práctico.' },
      { title: 'Vinculación con la industria', description: REF + 'Convenios y experiencias profesionales propias de Gastronomía.' },
    ],
  },
  'diseno-grafico': {
    menciones: [
      { name: 'Diseño de Marca', description: REF + 'Descripción de la mención Diseño de Marca de Diseño Gráfico.' },
      { name: 'Diseño Digital y Multimedia', description: REF + 'Descripción de la mención Diseño Digital y Multimedia de Diseño Gráfico.' },
    ],
    diferenciales: [
      { title: 'Práctica desde el primer semestre', description: REF + 'Qué distingue a Diseño Gráfico por su enfoque práctico.' },
      { title: 'Vinculación con la industria', description: REF + 'Convenios y experiencias profesionales propias de Diseño Gráfico.' },
    ],
  },
  'industrial': {
    menciones: [
      { name: 'Gestión de la Producción', description: REF + 'Descripción de la mención Gestión de la Producción de Ingeniería Industrial.' },
      { name: 'Calidad y Mejora Continua', description: REF + 'Descripción de la mención Calidad y Mejora Continua de Ingeniería Industrial.' },
    ],
    diferenciales: [
      { title: 'Práctica desde el primer semestre', description: REF + 'Qué distingue a Ingeniería Industrial por su enfoque práctico.' },
      { title: 'Vinculación con la industria', description: REF + 'Convenios y experiencias profesionales propias de Ingeniería Industrial.' },
    ],
  },
  'marketing-digital': {
    menciones: [
      { name: 'Comercio Electrónico', description: REF + 'Descripción de la mención Comercio Electrónico de Marketing y Negocios Digitales.' },
      { name: 'Analítica y Publicidad Digital', description: REF + 'Descripción de la mención Analítica y Publicidad Digital de Marketing y Negocios Digitales.' },
    ],
    diferenciales: [
      { title: 'Práctica desde el primer semestre', description: REF + 'Qué distingue a Marketing y Negocios Digitales por su enfoque práctico.' },
      { title: 'Vinculación con la industria', description: REF + 'Convenios y experiencias profesionales propias de Marketing y Negocios Digitales.' },
    ],
  },
  'mecanica-automotriz': {
    menciones: [
      { name: 'Diagnóstico Automotriz', description: REF + 'Descripción de la mención Diagnóstico Automotriz de Ingeniería Mecánica Automotriz y Autotrónica.' },
      { name: 'Autotrónica', description: REF + 'Descripción de la mención Autotrónica de Ingeniería Mecánica Automotriz y Autotrónica.' },
    ],
    diferenciales: [
      { title: 'Práctica desde el primer semestre', description: REF + 'Qué distingue a Ingeniería Mecánica Automotriz y Autotrónica por su enfoque práctico.' },
      { title: 'Vinculación con la industria', description: REF + 'Convenios y experiencias profesionales propias de Ingeniería Mecánica Automotriz y Autotrónica.' },
    ],
  },
  'telecomunicaciones': {
    menciones: [
      { name: 'Redes de Telecomunicaciones', description: REF + 'Descripción de la mención Redes de Telecomunicaciones de Ingeniería de Telecomunicaciones y Ciberseguridad.' },
      { name: 'Ciberseguridad', description: REF + 'Descripción de la mención Ciberseguridad de Ingeniería de Telecomunicaciones y Ciberseguridad.' },
    ],
    diferenciales: [
      { title: 'Práctica desde el primer semestre', description: REF + 'Qué distingue a Ingeniería de Telecomunicaciones y Ciberseguridad por su enfoque práctico.' },
      { title: 'Vinculación con la industria', description: REF + 'Convenios y experiencias profesionales propias de Ingeniería de Telecomunicaciones y Ciberseguridad.' },
    ],
  },
  'electromecanica': {
    menciones: [
      { name: 'Automatización Industrial', description: REF + 'Descripción de la mención Automatización Industrial de Ingeniería Electromecánica.' },
      { name: 'Mantenimiento Industrial', description: REF + 'Descripción de la mención Mantenimiento Industrial de Ingeniería Electromecánica.' },
    ],
    diferenciales: [
      { title: 'Práctica desde el primer semestre', description: REF + 'Qué distingue a Ingeniería Electromecánica por su enfoque práctico.' },
      { title: 'Vinculación con la industria', description: REF + 'Convenios y experiencias profesionales propias de Ingeniería Electromecánica.' },
    ],
  },
  'agropecuaria': {
    menciones: [
      { name: 'Gestión de Agronegocios', description: REF + 'Descripción de la mención Gestión de Agronegocios de Administración de Empresas Agropecuarias y Gestión de Agronegocios.' },
      { name: 'Producción Agropecuaria', description: REF + 'Descripción de la mención Producción Agropecuaria de Administración de Empresas Agropecuarias y Gestión de Agronegocios.' },
    ],
    diferenciales: [
      { title: 'Práctica desde el primer semestre', description: REF + 'Qué distingue a Administración de Empresas Agropecuarias y Gestión de Agronegocios por su enfoque práctico.' },
      { title: 'Vinculación con la industria', description: REF + 'Convenios y experiencias profesionales propias de Administración de Empresas Agropecuarias y Gestión de Agronegocios.' },
    ],
  },
  'turismo-hoteleria': {
    menciones: [
      { name: 'Gestión Hotelera', description: REF + 'Descripción de la mención Gestión Hotelera de Administración de Empresas Turísticas, Hoteleras y Gastronómicas.' },
      { name: 'Turismo y Eventos', description: REF + 'Descripción de la mención Turismo y Eventos de Administración de Empresas Turísticas, Hoteleras y Gastronómicas.' },
    ],
    diferenciales: [
      { title: 'Práctica desde el primer semestre', description: REF + 'Qué distingue a Administración de Empresas Turísticas, Hoteleras y Gastronómicas por su enfoque práctico.' },
      { title: 'Vinculación con la industria', description: REF + 'Convenios y experiencias profesionales propias de Administración de Empresas Turísticas, Hoteleras y Gastronómicas.' },
    ],
  },
  'contaduria': {
    menciones: [
      { name: 'Auditoría y Tributación', description: REF + 'Descripción de la mención Auditoría y Tributación de Contaduría Pública y Finanzas.' },
      { name: 'Finanzas Corporativas', description: REF + 'Descripción de la mención Finanzas Corporativas de Contaduría Pública y Finanzas.' },
    ],
    diferenciales: [
      { title: 'Práctica desde el primer semestre', description: REF + 'Qué distingue a Contaduría Pública y Finanzas por su enfoque práctico.' },
      { title: 'Vinculación con la industria', description: REF + 'Convenios y experiencias profesionales propias de Contaduría Pública y Finanzas.' },
    ],
  },
};

const EMPTY = Object.freeze({ menciones: [], diferenciales: [] });

export function getExtras(careerId) {
  const e = CAREER_EXTRAS[careerId];
  return {
    menciones: Array.isArray(e?.menciones) ? e.menciones : EMPTY.menciones,
    diferenciales: Array.isArray(e?.diferenciales) ? e.diferenciales : EMPTY.diferenciales,
  };
}
