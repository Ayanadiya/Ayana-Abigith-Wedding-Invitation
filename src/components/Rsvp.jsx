import { useState } from 'react';
import { saveRsvp } from '../lib/rsvp.js';
import { rsvpWhatsapp } from '../config.js';

const digits = (s) => s.replace(/\D/g, '');

export default function Rsvp() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [attending, setAttending] = useState(true);
  const [guests, setGuests] = useState(1);
  const [wish, setWish] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | saved | fallback
  const [error, setError] = useState('');

  const whatsappUrl = () => {
    const msg =
      'RSVP — Wedding of Ayana & Abigith (10 January 2027)\n' +
      `Name: ${name.trim()}\n` +
      `Phone: ${phone.trim()}\n` +
      `Response: ${attending ? 'Joyfully attending' : 'Regretfully unable to attend'}\n` +
      (attending ? `Guests: ${guests}\n` : '') +
      (wish.trim() ? `Wishes: ${wish.trim()}` : '');
    return `https://wa.me/${rsvpWhatsapp}?text=${encodeURIComponent(msg)}`;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!name.trim()) { setError('Please tell us your name.'); return; }
    const n = digits(phone).length;
    if (n < 7 || n > 15) { setError('Please add a phone number we can reach you on.'); return; }
    setError('');
    if (honeypot) { setStatus('saved'); return; } // a bot filled the hidden field
    setStatus('sending');
    const res = await saveRsvp({ name, phone, attending, guests, wish });
    if (res.ok) setStatus('saved');
    else if (res.reason === 'not-configured') setStatus('fallback');
    else if (res.reason === 'duplicate') { setStatus('idle'); setError('We already have a reply from this phone number. Thank you!'); }
    else { setStatus('idle'); setError('Sorry, we could not save your reply. Please try again in a moment.'); }
  };

  const thanks = attending
    ? `We are so happy you will be with us${guests > 1 ? ` — ${guests} of you, wonderful.` : '.'}`
    : 'We will miss you, and are grateful for your blessings.';
  const done = status === 'saved' || status === 'fallback';

  return (
    <section id="rsvp" className="section">
      <div className="inner reveal" style={{ maxWidth: 640 }}>
        <p className="eyebrow">Kindly reply</p>
        <h2 className="h2">Will You Join Us?</h2>
        <p className="sub" style={{ marginBottom: 18 }}>Let us know if you can celebrate with us.</p>

        {!done && (
          <form onSubmit={submit} className="glass" style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 22, padding: 'clamp(22px,5vw,40px)', borderRadius: 34, textAlign: 'left', position: 'relative' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <label htmlFor="rsvp-name" className="eyebrow" style={{ fontSize: 12 }}>Your name</label>
              <input id="rsvp-name" className="fld" type="text" autoComplete="name" maxLength={120} value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <label htmlFor="rsvp-phone" className="eyebrow" style={{ fontSize: 12 }}>Phone number</label>
              <input id="rsvp-phone" className="fld" type="tel" inputMode="tel" autoComplete="tel" maxLength={20} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 98765 43210" />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span className="eyebrow" style={{ fontSize: 12 }}>Will you attend?</span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <button type="button" className="tog" aria-pressed={attending} onClick={() => setAttending(true)}>Joyfully accept</button>
                <button type="button" className="tog" aria-pressed={!attending} onClick={() => setAttending(false)}>Regretfully decline</button>
              </div>
            </div>

            {attending && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <span className="eyebrow" style={{ fontSize: 12 }}>Number of guests (including you)</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                  <button type="button" className="step" aria-label="Fewer guests" onClick={() => setGuests((g) => Math.max(1, g - 1))}>−</button>
                  <span className="jost" role="status" style={{ minWidth: 44, textAlign: 'center', fontSize: 33, fontWeight: 600, lineHeight: 1, color: '#1f6468' }}>{guests}</span>
                  <button type="button" className="step" aria-label="More guests" onClick={() => setGuests((g) => Math.min(10, g + 1))}>+</button>
                </div>
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <label htmlFor="rsvp-wish" className="eyebrow" style={{ fontSize: 12 }}>Your wishes for the couple</label>
              <textarea id="rsvp-wish" className="fld" rows={4} maxLength={1000} value={wish} onChange={(e) => setWish(e.target.value)} placeholder="Write a few kind words…" style={{ resize: 'vertical' }} />
            </div>

            {/* spam trap: real guests never see or fill this */}
            <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" name="website" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />

            <p role="alert" style={{ margin: 0, minHeight: 20, font: "500 14px/1.4 'Jost',sans-serif", color: '#a23a58' }}>{error}</p>
            <button type="submit" className="btn btn-solid" disabled={status === 'sending'} style={{ width: '100%' }}>
              {status === 'sending' ? 'Sending…' : 'Send my reply'}
            </button>
          </form>
        )}

        {done && (
          <div className="glass" style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, padding: 'clamp(26px,5vw,44px)', borderRadius: 34 }}>
            <span className="names" style={{ fontSize: 36, lineHeight: 1.2, color: '#a23a58' }}>Thank you, {name.trim()}</span>
            <p className="lora" style={{ margin: 0, fontSize: 19, lineHeight: 1.5, textWrap: 'pretty' }}>{thanks}</p>
            {status === 'saved' && <p className="jost" style={{ margin: 0, fontSize: 14, lineHeight: 1.6 }}>Your reply has been saved with the family.</p>}
            {status === 'fallback' && (
              <>
                <p className="jost" style={{ margin: 0, fontSize: 14, lineHeight: 1.6, textWrap: 'pretty' }}>One last step: send your reply to the family on WhatsApp so it reaches them.</p>
                <a className="btn btn-solid" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">Send reply on WhatsApp</a>
              </>
            )}
            {/* <button type="button" className="btn btn-sm" onClick={() => setStatus('idle')}>Send another reply</button> */}
          </div>
        )}
      </div>
    </section>
  );
}