import { useMemo } from 'react';

function makePetals() {
  let seed = 7;
  const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  const cols = ['#ffffff', '#ffd0e0', '#f78fb3', '#ec6a9a', '#d9487f', '#ffb8d0'];
  return Array.from({ length: 24 }, () => {
    const size = 12 + rnd() * 16, dur = 9 + rnd() * 9, sway = 3 + rnd() * 3;
    const col = cols[Math.floor(rnd() * cols.length)];
    return {
      outer: { left: `${(rnd() * 100).toFixed(1)}%`, width: size, height: size * 1.15, '--dx': `${Math.round(-70 + rnd() * 140)}px`, animationDuration: `${dur.toFixed(1)}s`, animationDelay: `-${(rnd() * dur).toFixed(1)}s` },
      inner: { background: `linear-gradient(135deg,#ffffff,${col})`, animationDuration: `${sway.toFixed(1)}s`, animationDelay: `-${(rnd() * sway).toFixed(1)}s` },
    };
  });
}

export default function Petals() {
  const petals = useMemo(makePetals, []);
  return (
    <div className="petals" aria-hidden="true">
      {petals.map((p, i) => (<span className="petal" key={i} style={p.outer}><i style={p.inner} /></span>))}
    </div>
  );
}
