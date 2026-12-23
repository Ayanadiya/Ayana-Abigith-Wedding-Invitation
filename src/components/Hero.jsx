import { assets } from '../config.js';

const nav = [['events', 'Events'], ['countdown', 'Countdown'], ['card', 'Wedding card'], ['rsvp', 'RSVP'], ['gallery', 'Gallery']];

export default function Hero() {
  return (
    <section style={{ position: 'relative', padding: '0 20px 48px' }}>
      <img className="garland" src={assets.garland} alt="Jasmine and lotus bud garlands with Lord Ganesha" style={{ margin: '0 -20px', width: 'calc(100% + 40px)', maxWidth: 'none' }} />
      <div className="deco feather" aria-hidden="true" style={{ position: 'absolute', right: 0, top: '60%', width: 'clamp(80px,11vw,150px)' }}>
        <img src={assets.lotus} alt="" style={{ display: 'block', width: '100%', height: 'auto' }} />
      </div>
      <div style={{ position: 'relative', maxWidth: 820, margin: '10px auto 0', padding: 'clamp(28px,5vw,54px) clamp(18px,4vw,50px)', border: '1.5px solid #8a3612', borderRadius: 32, outline: '1px solid rgba(138,54,18,.35)', outlineOffset: -9, background: 'linear-gradient(180deg,rgba(255,255,255,.6),rgba(255,247,230,.4))', boxShadow: '0 26px 54px -32px rgba(74,77,28,.45)', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
        <p className="lora rise" style={{ margin: 0, fontSize: 'clamp(17px,2.21vw,22px)', lineHeight: 1.5, fontWeight: 600, textWrap: 'balance', animationDelay: '.2s' }}>
          Mr. Divakaran P I (late) &amp; Jalaja Divakaran,<br />Pottanthara House, Thiruvalloor,<br />Alangad
        </p>
        <p className="lora rise" style={{ margin: 0, maxWidth: 700, fontSize: 'clamp(17px,2.21vw,22px)', lineHeight: 1.5, fontStyle: 'italic', color: '#1f6468', textWrap: 'balance', animationDelay: '.5s' }}>
          Cordially invite your esteemed presence and blessings with family to grace the auspicious occasion of the Wedding of our daughter
        </p>
        <h1 className="names rise" style={{ margin: '6px 0 0', fontSize: 'clamp(38px,8.07vw,79px)', lineHeight: 1.15, color: '#a23a58', animationDelay: '.8s' }}>Ayana Divakaran</h1>
        <p className="names rise" style={{ margin: '-6px 0', fontSize: 'clamp(20px,2.89vw,29px)', lineHeight: 1, color: '#a23a58', animationDelay: '1s' }}>Weds</p>
        <h1 className="names rise" style={{ margin: 0, fontSize: 'clamp(38px,8.07vw,79px)', lineHeight: 1.15, color: '#a23a58', animationDelay: '1.2s' }}>Abigith T A</h1>
        <p className="lora rise" style={{ margin: '6px 0 0', maxWidth: 720, fontSize: 'clamp(16px,1.95vw,21px)', lineHeight: 1.55, fontWeight: 600, textWrap: 'balance', animationDelay: '1.5s' }}>
          (S/o Ajithan T G &amp; Geetha Ajithan, Thoppil House, Thaikkattukara, S N Puram, Aluva)
        </p>
        <div className="rise" style={{ marginTop: 8, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, animationDelay: '1.8s' }}>
          <p className="lora rise" style={{ margin: '6px 0 0', maxWidth: 720, fontSize: 'clamp(16px,1.95vw,21px)', lineHeight: 1.55, fontWeight: 600, textWrap: 'balance', animationDelay: '1.5s' }}>
          On
        </p>
          <span className="jost" style={{ fontSize: 'clamp(29px,5.1vw,48px)', fontWeight: 600, lineHeight: 1.1, letterSpacing: '-.01em', color: '#1f6468' }}>
            10<sup style={{ fontSize: '.5em', verticalAlign: 'top', position: 'relative', top: '.08em' }}>th</sup> January 2027
          </span>
          <span className="jost" style={{ fontSize: 'clamp(15px,1.87vw,19px)', fontWeight: 600, color: '#1f6468' }}>( 1202 Dhanu 26 )</span>
        </div>
      </div>
      <nav aria-label="Sections" style={{ maxWidth: 860, margin: '34px auto 0', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10 }}>
        {nav.map(([id, label]) => (<a className="btn btn-sm" href={`#${id}`} key={id}>{label}</a>))}
      </nav>
    </section>
  );
}
