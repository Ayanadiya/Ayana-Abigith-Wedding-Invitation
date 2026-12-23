import Hero from './Hero.jsx';
import Events from './Events.jsx';
import Countdown from './Countdown.jsx';
import WeddingCard from './WeddingCard.jsx';
import Rsvp from './Rsvp.jsx';
import Gallery from './Gallery.jsx';
import Footer from './Footer.jsx';

export default function Invitation() {
  return (
    <main style={{ animation: 'unfold 1.4s cubic-bezier(.2,.7,.2,1) both' }}>
      <Hero />
      <Events />
      <Countdown />
      <WeddingCard />
      <Rsvp />
      <Gallery />
      <Footer />
    </main>
  );
}
