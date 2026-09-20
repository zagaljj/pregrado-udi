import { renderEventCard } from './eventCard.js';

const EMPTY_UPCOMING =
  'Por el momento no hay eventos programados. ¡Volvé pronto para enterarte de las novedades!';

// Prerendered index. `upcoming` / `past` are card items (see eventCard.js),
// already split at build time; the client re-splits with the visitor's clock.
export function renderEventsIndex({ upcoming, past }) {
  return `
    <div class="events-page container section-padding">
      <div class="section-header">
        <h1 class="section-title">Eventos <span class="text-primary">UDI</span></h1>
        <p class="section-subtitle">Enterate de las actividades y encuentros que tenemos preparados para vos.</p>
      </div>
      <section id="eventos-upcoming" aria-labelledby="eventos-upcoming-title">
        <h2 id="eventos-upcoming-title" class="events-group-title">Próximos eventos</h2>
        <div class="events-grid" data-events-list="upcoming">${upcoming.map(renderEventCard).join('')}</div>
        <p class="events-empty"${upcoming.length ? ' hidden' : ''}>${EMPTY_UPCOMING}</p>
      </section>
      <section id="eventos-past" aria-labelledby="eventos-past-title"${past.length ? '' : ' hidden'}>
        <h2 id="eventos-past-title" class="events-group-title">Eventos pasados</h2>
        <div class="events-grid" data-events-list="past">${past.map(renderEventCard).join('')}</div>
      </section>
    </div>`;
}

// Re-split by the visitor's clock. Undated events never move to "past" and stay
// pinned first in "upcoming" (their relative order is kept).
export function bindEventsIndex(root) {
  const upcomingList = root?.querySelector('[data-events-list="upcoming"]');
  const pastList = root?.querySelector('[data-events-list="past"]');
  if (!upcomingList || !pastList) return;

  const now = Date.now();
  const cards = [...root.querySelectorAll('.event-card')];
  const startOf = (card) => {
    const t = Date.parse(card.dataset.start || '');
    return Number.isNaN(t) ? null : t;
  };
  const upcoming = cards.filter((c) => startOf(c) === null || startOf(c) >= now);
  const past = cards.filter((c) => startOf(c) !== null && startOf(c) < now);

  const undated = upcoming.filter((c) => startOf(c) === null);
  const dated = upcoming.filter((c) => startOf(c) !== null).sort((a, b) => startOf(a) - startOf(b));
  past.sort((a, b) => startOf(b) - startOf(a)); // most recent first

  [...undated, ...dated].forEach((c) => upcomingList.appendChild(c));
  past.forEach((c) => pastList.appendChild(c));

  root.querySelector('#eventos-upcoming .events-empty').hidden = upcoming.length > 0;
  root.querySelector('#eventos-past').hidden = past.length === 0;
}
