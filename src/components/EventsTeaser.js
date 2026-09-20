import { eventList, isUpcoming } from '../prerender/events.js';
import { renderEventCard } from './eventCard.js';
import { cardItem } from '../prerender/eventItems.js';

const TEASER_COUNT = 3;

// Teaser is chosen at build time (accepted; R15 only requires the client re-split on /eventos).

// Home teaser: the nearest upcoming events (undated first, then soonest) plus a
// link to the full index. Prerender graph only (the loader inlines every event
// body); it must not be imported from the client entry.
export function renderEventsTeaser(now = Date.now()) {
  const items = eventList.filter((e) => isUpcoming(e, now)).slice(0, TEASER_COUNT).map(cardItem);
  const body = items.length
    ? `<div class="events-grid">${items.map(renderEventCard).join('')}</div>`
    : `<p class="events-empty">Por el momento no hay eventos programados. ¡Volvé pronto para enterarte de las novedades!</p>`;

  return `
    <section id="eventos-teaser" class="events-section section-padding reveal-on-scroll">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Próximos <span class="text-primary">Eventos</span></h2>
          <p class="section-subtitle">Enterate de las actividades y encuentros que tenemos preparados para vos.</p>
        </div>
        ${body}
        <p class="events-more"><a href="/eventos" class="btn-outline">Ver todos los eventos</a></p>
      </div>
    </section>`;
}
