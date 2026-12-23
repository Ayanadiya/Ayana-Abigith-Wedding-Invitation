import { useCallback, useEffect, useRef, useState } from 'react';
import { assets } from '../config.js';

// Soft looping background music; must be started from a tap (browser autoplay rules).
export function useMusic() {
  const audio = useRef(null);
  const fade = useRef(null);
  const [started, setStarted] = useState(false);
  const [on, setOn] = useState(true);

  const start = useCallback(() => {
    if (audio.current) { audio.current.play().catch(() => {}); return; }
    const a = new Audio(assets.music);
    a.loop = true; a.preload = 'auto'; a.volume = 0;
    audio.current = a;
    a.play().catch(() => {});
    let v = 0;
    fade.current = setInterval(() => {
      v = Math.min(0.7, v + 0.035);
      if (audio.current) audio.current.volume = v;
      if (v >= 0.7) clearInterval(fade.current);
    }, 120);
    setStarted(true); setOn(true);
  }, []);

  const toggle = useCallback(() => {
    const a = audio.current;
    if (!a) return;
    clearInterval(fade.current);
    if (on) a.pause(); else { a.volume = 0.7; a.play().catch(() => {}); }
    setOn(!on);
  }, [on]);

  useEffect(() => () => { clearInterval(fade.current); audio.current?.pause(); }, []);
  return { started, on, start, toggle };
}
