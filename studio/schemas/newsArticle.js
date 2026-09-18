/**
 * `newsArticle` document schema — Actualidad/news section content.
 *
 * Fields map 1:1 to what `src/lib/news.js` queries and `NewsSection.js`
 * renders: title, category, date (`publishedAt`), summary (`excerpt`),
 * image (`mainImage`), and an optional rich `body` for a future article
 * detail page (not yet consumed by the site, kept for forward-compat).
 */
export default {
  name: 'newsArticle',
  title: 'Noticia',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Título',
      type: 'string',
      validation: (Rule) => Rule.required()
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required()
    },
    {
      name: 'category',
      title: 'Categoría',
      type: 'string',
      description: 'Ej: Institucional, Académico, Vida UDI',
      validation: (Rule) => Rule.required()
    },
    {
      name: 'publishedAt',
      title: 'Fecha de publicación',
      type: 'datetime',
      validation: (Rule) => Rule.required()
    },
    {
      name: 'excerpt',
      title: 'Resumen',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required().max(240)
    },
    {
      name: 'mainImage',
      title: 'Imagen principal',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required()
    },
    {
      name: 'body',
      title: 'Cuerpo',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Contenido completo del artículo (opcional, para una futura página de detalle).'
    }
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'category',
      media: 'mainImage'
    }
  }
};
