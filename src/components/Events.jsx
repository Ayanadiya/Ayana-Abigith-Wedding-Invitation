import { assets, events } from '../config.js';
import { googleCalendarUrl, mapsUrl } from '../lib/calendar.js';
import { CalendarIcon, PinIcon } from './Icons.jsx';

export default function Events() {
  return (
    <section id="events" className="section" style={{ paddingTop: 40 }}>
      <div className="inner reveal" style={{ maxWidth: 1080 }}>
        <img src={assets.divider} alt="" aria-hidden="true" style={{ width: 'min(300px,70%)', height: 'auto' }} />
        {/* <p className="eyebrow">Save the date</p> */}
        <a className="btn btn-solid" href={googleCalendarUrl()} target="_blank" rel="noopener noreferrer"><CalendarIcon /> Mark the Calendar</a>
        <h2 className="h2" style={{ marginTop: 44 }}>Wedding Events</h2>
        <p className="sub" style={{ marginBottom: 2 }}>Tap a card for directions</p>
        <div className="evgrid">
          <div className="apsara feather-l" aria-hidden="true" style={{ width: '100%' }}>
            <img src={assets.apsara} alt="" style={{ display: 'block', width: '100%', height: 'auto' }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px,100%), 1fr))', gap: 26, textAlign: 'left', alignItems: 'stretch' }}>
            {events.map((e) => (
              <a className="evt" key={e.id} href={mapsUrl(e.mapQuery)} target="_blank" rel="noopener noreferrer">
                <span className="lora" style={{ fontSize: 28, fontWeight: 600, lineHeight: 1.15, color: '#8a3612' }}>{e.title}</span>
                <span className="lora" style={{ fontSize: 20, lineHeight: 1.35, fontWeight: 600 }}>
                  {e.venue.map((l, i) => (<span key={i}>{i > 0 && <br />}{l}</span>))}
                </span>
                <span className="lora" style={{ fontSize: 18, lineHeight: 1.4, fontWeight: 500 }}>
                  {e.detail.map((l, i) => (
                    <span key={i}>{i > 0 && <br />}{i === 0 && e.detail.length > 1 ? <span style={{ color: '#8a3612', fontWeight: 600 }}>{l}</span> : l}</span>
                  ))}
                </span>
                <span style={{ marginTop: 'auto', paddingTop: 10, display: 'inline-flex', alignItems: 'center', gap: 10, font: "500 13px/1 'Jost',sans-serif", letterSpacing: '.16em', textTransform: 'uppercase' }}>
                  <PinIcon /> Get directions
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
