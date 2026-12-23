import { useEffect, useState } from 'react';
import { FlowerIcon } from './Icons.jsx';

const MIN_TILES = 8; // repeat small galleries so the strip always fills the screen

export default function Gallery() {
  const [photos, setPhotos] = useState(null);

  useEffect(() => {
    let alive = true;
    fetch('/gallery/photos.json', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : []))
      .then((list) => alive && setPhotos(Array.isArray(list) ? list : []))
      .catch(() => alive && setPhotos([]));
    return () => { alive = false; };
  }, []);

  const hasPhotos = photos && photos.length > 0;
  let tiles = [];
  if (hasPhotos) { while (tiles.length < MIN_TILES) tiles = tiles.concat(photos); }
  const seconds = Math.max(30, tiles.length * 6);

  const renderSet = (hidden) => (
    <div className="set" aria-hidden={hidden || undefined}>
      {tiles.map((t, i) => (
        <figure className="tile" key={i}>
          <img src={`/gallery/${encodeURIComponent(t)}`} alt={hidden ? '' : `Wedding photo ${(i % photos.length) + 1}`} loading="lazy" draggable="false" />
        </figure>
      ))}
    </div>
  );

  return (
    <section id="gallery" className="section" style={{ paddingInline: 0 }}>
      <div className="inner reveal" style={{ maxWidth: 1280 }}>
        <p className="eyebrow">Moments</p>
        <h2 className="h2" style={{ marginBottom: 22, paddingInline: 20 }}>Our Gallery</h2>
        {hasPhotos && (
          <div className="marquee" aria-label="Photo gallery, scrolling">
            <div className="track" style={{ '--marquee-time': `${seconds}s` }}>
              {renderSet(false)}
              {renderSet(true)}
            </div>
          </div>
        )}
        {photos && !hasPhotos && (
          <div className="glass" style={{ margin: '0 20px', padding: 'clamp(28px,5vw,44px)', borderRadius: 30, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
            <FlowerIcon />
            <p className="lora" style={{ margin: 0, fontSize: 20, fontStyle: 'italic', color: '#1f6468' }}>Our gallery will launch soon</p>
          </div>
        )}
      </div>
    </section>
  );
}