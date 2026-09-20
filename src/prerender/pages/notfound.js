// Branded 404: navbar + footer come from the shell. No form; CTAs use /#contacto.
export function renderNotFoundPage() {
  return {
    main: `
    <section class="not-found container section-padding">
      <h1 class="section-title">Página <span class="text-primary">no encontrada</span></h1>
      <p class="section-subtitle">La dirección que buscás no existe o fue movida.</p>
      <p><a href="/" class="btn-primary">Volver al inicio</a></p>
    </section>`,
    meta: {
      title: 'Página no encontrada | UDI',
      description: 'La página que buscás no existe. Volvé al inicio para conocer las carreras de la UDI.',
      noindex: true,
    },
  };
}
