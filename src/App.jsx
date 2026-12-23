import { useState } from 'react';
import Welcome from './components/Welcome.jsx';
import Invitation from './components/Invitation.jsx';
import Petals from './components/Petals.jsx';
import MusicButton from './components/MusicButton.jsx';
import { useMusic } from './hooks/useMusic.js';

export default function App() {
  const [view, setView] = useState('welcome');
  const music = useMusic();

  const enterInvitation = () => {
    setView('invitation');
    window.scrollTo(0, 0);
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh', background: '#fcf5e8', color: '#4a4d1c', overflowX: 'clip' }}>
      {view === 'invitation' && <Petals />}
      {music.started && <MusicButton on={music.on} onToggle={music.toggle} />}
      {view === 'welcome' ? <Welcome onOpen={music.start} onDone={enterInvitation} /> : <Invitation />}
    </div>
  );
}
