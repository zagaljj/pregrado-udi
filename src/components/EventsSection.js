import { esc } from '../utils/escape.js';
import { eventList, eventDateLabel } from '../prerender/events.js';

// S1: the existing placeholder section, unchanged (id="eventos" keeps the nav
// item `/#eventos` valid). Fed by the one-file-per-event loader (S4a). Replaced
// by the events teaser in S4b. Prerender graph only (the loader inlines every
// event body); it must not be imported from the client entry.
export function renderEventsSection() {
  const list = eventList;

  const body = list.length
    ? `<div class="events-grid">
        ${list
          .map(
            (event) => `
              <article class="event-card" id="evento-${esc(event.slug)}">
                <p class="event-meta">
                  <span class="event-date">${esc(eventDateLabel(event))}</span>
                  <span class="event-location">${esc(event.location ?? '')}</span>
                </p>
                <h3 class="event-title">${esc(event.title)}</h3>
                <p class="event-description">${esc(event.summary)}</p>
              </article>
            `
          )
          .join('')}
      </div>`
    : `<p class="events-empty">Por el momento no hay eventos programados. ¡Volvé pronto para enterarte de las novedades!</p>`;

  return `
    <section id="eventos" class="events-section section-padding reveal-on-scroll">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Próximos <span class="text-primary">Eventos</span></h2>
          <p class="section-subtitle">Enterate de las actividades y encuentros que tenemos preparados para vos.</p>
        </div>
        ${body}
      </div>
    </section>
  `;
}
