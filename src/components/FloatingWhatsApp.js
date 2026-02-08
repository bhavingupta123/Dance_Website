import { FaWhatsapp } from 'react-icons/fa';
import { CONTACTS } from '../data/siteData';
import './FloatingWhatsApp.css';

function FloatingWhatsApp() {
  const whatsappUrl = `https://wa.me/${CONTACTS.shravani.whatsapp}?text=${encodeURIComponent(
    "Hi! I'm interested in Shaadi Shuffle's dance choreography services!"
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-whatsapp"
      aria-label="Chat with us on WhatsApp"
    >
      <FaWhatsapp />
      <span className="floating-whatsapp__tooltip">Chat with us!</span>
    </a>
  );
}

export default FloatingWhatsApp;
