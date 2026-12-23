import { useEffect, useRef, useState } from 'react';
import { assets } from '../config.js';

export default function Welcome({ onOpen, onDone }) {
  const [stage, setStage] = useState(0);
  const timers = useRef([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const open = () => {
    if (stage > 0) return;
    onOpen();
    setStage(1);
    const later = (ms, fn) => timers.current.push(setTimeout(fn, ms));
    later(1300, () => setStage(2));
    later(3100, () => setStage(3));
    later(4700, () => setStage(4));
    later(5700, () => { setStage(5); onDone(); });
  };

  let clip = 'inset(0 0 0 0)';
  let letterTf = 'translateY(0) scale(1)';
  if (stage === 2) { clip = 'inset(-260% -40% 0 -40%)'; letterTf = 'translateY(-50%) scale(1)'; }
  if (stage >= 3) { clip = 'inset(-320% -90% -260% -90%)'; letterTf = 'translateY(-50%) scale(1.75)'; }

  const shell = stage >= 3 ? 0 : 1;
  const flap = {
    transform: stage >= 1 ? 'rotateX(180deg)' : 'rotateX(0deg)',
    zIndex: stage >= 1 ? 1 : 4,
    transition: 'transform 1.2s cubic-bezier(.45,0,.55,1), z-index 0s linear .6s, opacity .9s ease',
    opacity: stage >= 3 ? 0 : 1,
  };

  return (
    <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '36px 20px 56px', textAlign: 'center', opacity: stage >= 4 ? 0 : 1, transition: 'opacity .9s ease' }}>
      <img className="rise" src={assets.ganesha} alt="Lord Ganesha" style={{ display: 'block', width: 'clamp(96px,15vw,140px)', height: 'auto', margin: '0 0 6px', animationDelay: '.05s' }} />

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, opacity: stage >= 2 ? 0 : 1, transition: 'opacity .7s ease' }}>
        <p className="eyebrow rise" style={{ animationDelay: '.2s' }}>You are invited</p>
        <h1 className="names rise" style={{ margin: 0, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '.12em .28em', fontSize: 'clamp(41px,8.5vw,82px)', lineHeight: 1.15, color: '#a23a58', animationDelay: '.6s' }}>
          <span>Ayana</span>
          <img className="rings" src={assets.rings} alt="weds" style={{ width: '.95em', height: 'auto', flex: 'none', position: 'relative', top: '.16em' }} />
          <span>Abigith</span>
        </h1>
      </div>

      <div className="rise" style={{ width: 'min(440px,84vw)', marginTop: 'clamp(36px,6vw,64px)', animationDelay: '1.4s' }}>
        <div className={stage === 0 ? 'floaty' : ''} style={{ perspective: 1400 }}>
          <button type="button" className="envbtn" onClick={open} aria-label="Tap to open the wedding letter"
            style={{ position: 'relative', display: 'block', width: '100%', aspectRatio: '3 / 2', padding: 0, border: 0, background: 'transparent', cursor: 'pointer', borderRadius: '0 0 16px 16px' }}>
            <span aria-hidden="true" style={{ position: 'absolute', left: '6%', right: '6%', bottom: -22, height: 26, borderRadius: '50%', background: 'rgba(74,40,10,.28)', filter: 'blur(14px)', transition: 'opacity .9s ease', opacity: shell }} />
            <span aria-hidden="true" style={{ position: 'absolute', inset: 0, zIndex: 0, display: 'block', background: 'linear-gradient(180deg,#f1dfbd,#f0dcb6)', borderRadius: '0 0 16px 16px', transition: 'opacity .9s ease', opacity: shell }} />
            <span aria-hidden="true" style={{ position: 'absolute', inset: 0, zIndex: 2, display: 'block', clipPath: clip, transition: 'clip-path .8s cubic-bezier(.4,.1,.2,1)' }}>
              <img src={assets.card} alt="" style={{ position: 'absolute', left: '8%', top: '7%', width: '84%', height: 'auto', display: 'block', borderRadius: 6, background: '#fcf5e8', boxShadow: '0 22px 44px -14px rgba(60,30,10,.5)', willChange: 'transform', transition: 'transform 1.6s cubic-bezier(.22,.8,.2,1)', transform: letterTf }} />
            </span>
            <svg viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true" style={{ position: 'absolute', inset: -1, zIndex: 3, width: 'calc(100% + 2px)', height: 'calc(100% + 2px)', borderRadius: '0 0 17px 17px', transition: 'opacity .9s ease', opacity: shell }}>
              <defs><linearGradient id="pk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f9edd4" /><stop offset="1" stopColor="#f0dcb6" /></linearGradient></defs>
              <path d="M0 0 L150 112 L300 0 L300 200 L0 200 Z" fill="url(#pk)" />
            </svg>
            <svg viewBox="0 0 300 112" preserveAspectRatio="none" aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: '56%', transformOrigin: 'top center', filter: 'drop-shadow(0 3px 4px rgba(74,40,10,.22))', ...flap }}>
              <defs><linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4e3c2" /><stop offset="1" stopColor="#e8cf9f" /></linearGradient></defs>
              <path d="M0 0 L300 0 L150 112 Z" fill="url(#fl)" />
            </svg>
            <span className="seal" aria-hidden="true" style={{ position: 'absolute', left: '50%', top: '54%', zIndex: 6, width: 64, height: 64, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%,#c4506e,#a23a58 55%,#80283f)', color: '#fffaf0', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 16px -4px rgba(80,20,40,.6), inset 0 0 0 3px rgba(255,236,200,.35)', transition: 'opacity .5s ease', ...(stage >= 1 ? { opacity: 0, pointerEvents: 'none' } : { opacity: 1 }) }}>
              <span className="names" style={{ fontSize: 20, lineHeight: 1 }}>A&amp;A</span>
            </span>
          </button>
        </div>
      </div>

      <div style={{ marginTop: 36, opacity: stage >= 2 ? 0 : 1, transition: 'opacity .7s ease' }}>
        <p className="lora rise" style={{ margin: 0, fontSize: 'clamp(17px,2.38vw,22px)', fontWeight: 600, letterSpacing: '.03em', animationDelay: '1.7s' }}>Join Our Journey of Love</p>
      </div>
      <p className="hint jost" style={{ margin: '16px 0 0', fontSize: 13, fontWeight: 500, letterSpacing: '.3em', textTransform: 'uppercase', color: '#1f6468', opacity: stage >= 1 ? 0 : 1, transition: 'opacity .4s ease' }}>Tap the letter to open</p>
    </section>
  );
}
