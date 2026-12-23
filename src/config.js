// Everything you may want to edit lives here.
export const WEDDING_START = '2027-01-10T10:00:00+05:30';

export const assets = {
  garland: '/assets/garland.jpg',
  ganesha: '/assets/ganesha.png',
  lotus: '/assets/lotus.jpg',
  divider: '/assets/divider.jpg',
  apsara: '/assets/apsara.jpg',
  rings: '/assets/rings.webp',
  card: '/assets/card.jpg',
  cardPdf: '/assets/Ayana-Abigith-Wedding-Invitation.pdf',
  music: '/audio/wedding-music.mp3',
};

export const events = [
  {
    id: 'thalikettu',
    title: 'Thalikettu',
    venue: ['@ Keezhanikavu', 'Vishnu Bhagavathi Temple, Thiruvalloor'],
    detail: ['Muhoortham', '10.00 am to 10.45 am'],
    mapQuery: 'Keezhanikavu Vishnu Bhagavathi Temple Thiruvalloor',
  },
  {
    id: 'lunch',
    title: 'Lunch thereafter',
    venue: ['@ Dhanya Auditorium', 'Panayikulam'],
    detail: ['Following the Muhoortham'],
    mapQuery: 'Dhanya Auditorium Panayikulam',
  },
];

export const calendarEvent = {
  title: 'Thalikettu — Ayana & Abigith Wedding',
  dates: '20270110T043000Z/20270110T051500Z', // 10:00–10:45 IST in UTC
  details:
    'Thalikettu of Ayana Divakaran & Abigith T A. Muhoortham 10.00 am to 10.45 am. Lunch thereafter at Dhanya Auditorium, Panayikulam.',
  location: 'Keezhanikavu Vishnu Bhagavathi Temple, Thiruvalloor',
};

export const shareText =
  'You are invited to the wedding of Ayana Divakaran & Abigith T A — Sunday, 10 January 2027. Thalikettu at Keezhanikavu Vishnu Bhagavathi Temple, Thiruvalloor (10.00–10.45 am), lunch thereafter at Dhanya Auditorium, Panayikulam.';

export const rsvpWhatsapp = (import.meta.env.VITE_RSVP_WHATSAPP || '').replace(/\D/g, '');
