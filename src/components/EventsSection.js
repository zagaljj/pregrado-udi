import events from '../data/events.json';

export function initEventsSection() {
  const app = document.querySelector('#app');
  if (!app) return;

  const section = document.createElement('section');
  section.id = 'eventos';
  section.className = 'events-section section-padding';

  const list = Array.isArray(events) ? events : [];

  const body = list.length
    ? `<div class="events-grid">
        ${list
          .map(
            (event, index) => `
              <article class="event-card" id="evento-${event.id ?? index}-${index}">
                <p class="event-meta">
                  <span class="event-date">${event.date}</span>
                  <span class="event-location">${event.location}</span>
                </p>
                <h3 class="event-title">${event.title}</h3>
                <p class="event-description">${event.description}</p>
              </article>
            `
          )
          .join('')}
      </div>`
    : `<p class="events-empty">Por el momento no hay eventos programados. ¡Volvé pronto para enterarte de las novedades!</p>`;

  section.innerHTML = `
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">Próximos <span class="text-primary">Eventos</span></h2>
        <p class="section-subtitle">Enterate de las actividades y encuentros que tenemos preparados para vos.</p>
      </div>
      ${body}
    </div>
  `;

  app.appendChild(section);
}
