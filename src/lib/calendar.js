import { calendarEvent } from '../config.js';

const enc = encodeURIComponent;

export const mapsUrl = (q) => `https://www.google.com/maps/search/?api=1&query=${enc(q)}`;

export const googleCalendarUrl = () =>
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  `&text=${enc(calendarEvent.title)}&dates=${calendarEvent.dates}` +
  `&details=${enc(calendarEvent.details)}&location=${enc(calendarEvent.location)}`;
