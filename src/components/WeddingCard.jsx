import { useState } from 'react';
import { assets, shareText } from '../config.js';
import { DownloadIcon, ShareIcon } from './Icons.jsx';

export default function WeddingCard() {
  const [msg, setMsg] = useState('');

  const share = async () => {
    const title = 'Ayana & Abigith — Wedding Invitation';
    try {
      const blob = await (await fetch(assets.card)).blob();
      const file = new File([blob], 'Ayana-Abigith-Wedding-Invitation.jpg', { type: 'image/jpeg' });
      if (navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file], title, text: shareText }); setMsg('Shared with love.'); return; }
      if (navigator.share) { await navigator.share({ title, text: shareText, url: window.location.href }); setMsg('Shared with love.'); return; }
    } catch (err) {
      if (err?.name === 'AbortError') return;
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(shareText + ' ' + window.location.href)}`, '_blank', 'noopener');
    setMsg('Opening WhatsApp so you can share the invitation.');
  };

  return (
    <section id="card" className="section">
      <div className="inner reveal" style={{ maxWidth: 900 }}>
        <p className="eyebrow">Keep &amp; share</p>
        <h2 className="h2" style={{ marginBottom: 20 }}>Our Wedding Card</h2>
        <div className="cardstage">
          <div className="cardfloat">
            <div className="cardtilt">
              <img src={assets.card} alt="Wedding invitation card of Ayana Divakaran and Abigith T A, 10 January 2027" style={{ display: 'block', width: '100%', height: 'auto' }} />
            </div>
            <span className="cardshadow" aria-hidden="true" />
          </div>
        </div>
        <div style={{ marginTop: 24, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 14 }}>
          <a className="btn btn-solid" href={assets.cardPdf} download="Ayana-Abigith-Wedding-Invitation.pdf" onClick={() => setMsg('Your invitation PDF is downloading — thank you.')}>
            <DownloadIcon /> Download card (PDF)
          </a>
          <button type="button" className="btn" onClick={share}><ShareIcon /> Share card</button>
        </div>
        <p role="status" className="sub" style={{ margin: '6px 0 0', minHeight: 28, fontSize: 17 }}>{msg}</p>
      </div>
    </section>
  );
}
