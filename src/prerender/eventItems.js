import { eventDateLabel, isIsoDate } from './events.js';

// Card item for eventCard.js: adds the visitor-facing date label and the ISO
// start ('' for placeholder dates, which the client must never classify as past).
export const cardItem = (event) => ({
  ...event,
  dateLabel: eventDateLabel(event),
  isoStart: isIsoDate(event.startDate) ? event.startDate : '',
});
