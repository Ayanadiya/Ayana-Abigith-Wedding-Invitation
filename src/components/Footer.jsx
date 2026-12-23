import { assets } from '../config.js';

export default function Footer() {
  return (
    <footer style={{ padding: '72px 20px 110px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
      <img src={assets.divider} alt="" aria-hidden="true" style={{ width: 'min(300px,70%)', height: 'auto' }} />
      <span className="names" style={{ fontSize: 'clamp(29px,5.1vw,46px)', lineHeight: 1.2, color: '#a23a58' }}>Here's to Love, Laughter &amp; Forever!</span>
      <span className="lora" style={{ fontSize: 18 }}><span style={{ color: '#8a3612' }}>Best Wishes from</span> <span style={{ fontWeight: 600 }}>Amaldev Divakaran</span></span>
      {/* <span className="eyebrow" style={{ marginTop: 8 }}>Ayana &amp; Abigith · 10 · 01 · 2027</span> */}
    </footer>
  );
}
