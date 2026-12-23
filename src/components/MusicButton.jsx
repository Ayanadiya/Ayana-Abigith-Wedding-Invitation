export default function MusicButton({ on, onToggle }) {
  return (
    <button type="button" className="tog" onClick={onToggle} aria-label={on ? 'Mute music' : 'Play music'}
      style={{ position: 'fixed', right: 18, bottom: 18, zIndex: 80, width: 54, height: 54, flex: 'none', padding: 0, borderRadius: '50%', background: '#fffaf0', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 26px -10px rgba(74,77,28,.7)' }}>
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#1f6468" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 9.5v5h3.6L12.5 19V5L7.6 9.5H4z" />
        {on ? (<><path d="M16 9a4.2 4.2 0 0 1 0 6" /><path d="M18.6 6.4a8 8 0 0 1 0 11.2" /></>) : <path d="M16.5 9.5l5 5M21.5 9.5l-5 5" />}
      </svg>
    </button>
  );
}
