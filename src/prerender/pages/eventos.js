import { SITE_URL } from '../../config/site.js';
import { renderEventsIndex } from '../../components/EventsIndex.js';
import { eventList, isUpcoming } from '../events.js';
import { cardItem } from '../eventItems.js';
import { breadcrumbList, eventsCollectionJsonLd } from '../jsonld.js';

// Build-time split: undated events lead "upcoming" (sortEvents), past is most
// recent first. The client re-splits with the visitor's clock (EventsIndex).
export function renderEventsIndexPage(ctx, now = Date.now()) {
  const upcoming = eventList.filter((e) => isUpcoming(e, now)).map(cardItem);
  const past = eventList.filter((e) => !isUpcoming(e, now)).reverse().map(cardItem);
  return {
    main: renderEventsIndex({ upcoming, past }),
    meta: {
      title: 'Eventos | UDI',
      description: 'Jornadas, ferias y charlas de la UDI: enterate de las actividades que organiza la universidad.',
      jsonLd: [
        breadcrumbList([
          { name: 'Inicio', url: SITE_URL + '/' },
          { name: 'Eventos', url: SITE_URL + ctx.path },
        ]),
        eventsCollectionJsonLd(eventList),
      ],
    },
  };
}
