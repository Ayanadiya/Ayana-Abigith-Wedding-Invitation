import { WEDDING_START } from '../config.js';
import { useCountdown } from '../hooks/useCountdown.js';

const pad = (n) => String(n).padStart(2, '0');

export default function Countdown() {
  const { days, hours, minutes, seconds, over } = useCountdown(WEDDING_START);
  const items = [['Days', String(days)], ['Hours', pad(hours)], ['Minutes', pad(minutes)], ['Seconds', pad(seconds)]];
  return (
    <section id="countdown" className="section">
      <div className="inner reveal" style={{ maxWidth: 900 }}>
        <p className="eyebrow">Until we tie the sacred knot</p>
        <h2 className="h2" style={{ marginBottom: 20 }}>The Countdown</h2>
        <div style={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 'clamp(8px,2vw,22px)' }}>
          {items.map(([label, value]) => (
            <div key={label} className="glass" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, padding: 'clamp(16px,3vw,32px) 4px', borderRadius: 28 }}>
              <span className="jost" style={{ fontSize: 'clamp(28px,5.95vw,57px)', fontWeight: 600, lineHeight: 1, color: '#1f6468', fontVariantNumeric: 'tabular-nums' }}>{value}</span>
              <span className="jost" style={{ fontSize: 'clamp(10px,1.36vw,12px)', fontWeight: 500, letterSpacing: '.2em', textTransform: 'uppercase', color: '#8a3612' }}>{label}</span>
            </div>
          ))}
        </div>
        <p className="sub" style={{ marginTop: 18 }}>{over ? 'Today is the day. Welcome, and thank you for being here.' : 'until the Thalikettu, 10 January 2027, 10.00 am'}</p>
      </div>
    </section>
  );
}
