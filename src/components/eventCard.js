import { esc } from '../utils/escape.js';

// Shared event card. Pure string function (no loader import) so both the
// client-safe EventsIndex and the SSR-only teaser / landing pages can use it.
// `event` must carry `dateLabel` (computed by the caller with eventDateLabel).
// `data-start` holds the ISO start date ('' when undated) so the client can
// re-split upcoming/past without the event bodies.
export function renderEventCard(event) {
  return `
    <article class="event-card" data-start="${esc(event.isoStart ?? '')}">
      <p class="event-meta">
        <span class="event-date">${esc(event.dateLabel)}</span>
        ${event.location ? `<span class="event-location">${esc(event.location)}</span>` : ''}
      </p>
      <h3 class="event-title">${esc(event.title)}</h3>
      <p class="event-description">${esc(event.summary)}</p>
      <a class="event-link" href="/eventos/${esc(event.slug)}" aria-label="Ver detalles: ${esc(event.title)}">Ver detalles</a>
    </article>`;
}
