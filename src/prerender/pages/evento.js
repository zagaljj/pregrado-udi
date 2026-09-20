import { SITE_URL } from '../../config/site.js';
import { esc } from '../html.js';
import { renderEventCard } from '../../components/eventCard.js';
import { eventList, isIsoDate, isUpcoming } from '../events.js';
import { cardItem } from '../eventItems.js';
import { breadcrumbList, eventJsonLd } from '../jsonld.js';

const RELATED_COUNT = 3;

// Defensive: A8 already rejects non-http(s) registration URLs, but an href must
// never be built from a value that was not scheme-checked.
const safeHttpUrl = (url) => (typeof url === 'string' && /^https?:\/\//i.test(url) ? url : null);

export function renderEventPage(event, ctx, now = Date.now()) {
  const item = cardItem(event);
  const registration = safeHttpUrl(event.registrationUrl);
  const cta = registration
    ? `<a href="${esc(registration)}" class="btn-primary" target="_blank" rel="noopener noreferrer">Inscribirme</a>`
    : `<a href="${ctx.contactHref}" class="btn-primary">Consultar por este evento</a>`;

  // Related: other events, upcoming first (eventList is already ordered).
  const others = eventList.filter((e) => e.slug !== event.slug);
  const related = [...others.filter((e) => isUpcoming(e, now)), ...others.filter((e) => !isUpcoming(e, now))]
    .slice(0, RELATED_COUNT)
    .map(cardItem);

  const main = `
    <div class="event-detail-view">
      <nav class="breadcrumbs container" aria-label="Ruta de navegación">
        <a href="/">Inicio</a> / <a href="/eventos">Eventos</a> / <span>${esc(event.title)}</span>
      </nav>
      <article class="event-detail container section-padding">
        <header class="event-detail-header">
          <p class="event-meta">
            <span class="event-date">${esc(item.dateLabel)}</span>
            ${event.location ? `<span class="event-location">${esc(event.location)}</span>` : ''}
          </p>
          <h1 class="event-detail-title">${esc(event.title)}</h1>
          <p class="event-detail-summary">${esc(event.summary)}</p>
          <div class="event-detail-actions">
            ${cta}
            <a href="/eventos" class="btn-outline">Volver a eventos</a>
          </div>
        </header>
        <figure class="event-detail-figure">
          <img src="${esc(event.image.src)}" alt="${esc(event.image.alt)}" loading="lazy" onerror="this.parentNode.hidden=true">
        </figure>
        <div class="event-detail-body">
          ${event.body.map((p) => `<p>${esc(p)}</p>`).join('')}
        </div>
      </article>
      ${
        related.length
          ? `<section class="event-related section-padding" aria-labelledby="event-related-title">
        <div class="container">
          <h2 id="event-related-title" class="events-group-title">Otros eventos</h2>
          <div class="events-grid">${related.map(renderEventCard).join('')}</div>
        </div>
      </section>`
          : ''
      }
    </div>`;

  return {
    main,
    meta: {
      title: `${event.title} | UDI`,
      description: event.summary,
      ogType: 'article',
      jsonLd: [
        breadcrumbList([
          { name: 'Inicio', url: SITE_URL + '/' },
          { name: 'Eventos', url: SITE_URL + '/eventos' },
          { name: event.title, url: SITE_URL + ctx.path },
        ]),
        // Only real ISO dates get Event structured data: placeholder-dated
        // events stay indexable but must not advertise a fake date to search engines.
        ...(isIsoDate(event.startDate) ? [eventJsonLd(event, ctx.path)] : []),
      ],
    },
  };
}
