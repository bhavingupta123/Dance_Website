import { FaWhatsapp, FaPhoneAlt } from 'react-icons/fa';
import { CONTACTS } from '../data/siteData';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import './Contact.css';

function ContactCard({ contact }) {
  const whatsappUrl = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
    "Hi! I'm interested in Shaadi Shuffle's dance choreography services!"
  )}`;

  return (
    <div className="contact-card">
      <div className="contact-card__avatar">
        {contact.name.charAt(0)}
      </div>
      <h3 className="contact-card__name">{contact.name}</h3>
      <a href={`tel:+91${contact.phone}`} className="contact-card__phone">
        <FaPhoneAlt />
        <span>+91 {contact.phone}</span>
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn--whatsapp contact-card__whatsapp"
      >
        <FaWhatsapp size={20} />
        Chat on WhatsApp
      </a>
    </div>
  );
}

function Contact() {
  const [ref, isVisible] = useIntersectionObserver();

  return (
    <section id="contact" className="contact" ref={ref}>
      <div className={`container contact__inner ${isVisible ? 'visible' : ''}`}>
        <div className="section-heading">
          <h2 className="section-heading__title">Ready to Steal the Show?</h2>
          <div className="section-heading__bar" />
          <p className="section-heading__subtitle">
            Get in touch today and let's start choreographing your dream sangeet performance!
          </p>
        </div>

        <div className="contact__cards">
          <ContactCard contact={CONTACTS.shravani} />
          <ContactCard contact={CONTACTS.aarushi} />
        </div>

        <p className="contact__note">
          We respond within 24 hours! Feel free to reach out on WhatsApp for the fastest response.
        </p>
      </div>
    </section>
  );
}

export default Contact;
