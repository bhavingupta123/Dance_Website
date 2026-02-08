import { FaInstagram, FaYoutube, FaHeart } from 'react-icons/fa';
import { NAV_LINKS, CONTACTS } from '../data/siteData';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__gold-line" />
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand-section">
            <h3 className="footer__brand">Shaadi Shuffle</h3>
            <p className="footer__tagline">Wedding Dance Choreography</p>
            <p className="footer__description">
              Making every sangeet unforgettable with custom choreography that brings families
              together.
            </p>
            <div className="footer__socials">
              <a href="#contact" className="footer__social-link" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="#contact" className="footer__social-link" aria-label="YouTube">
                <FaYoutube />
              </a>
            </div>
          </div>

          <div className="footer__nav-section">
            <h4 className="footer__heading">Quick Links</h4>
            <ul className="footer__nav-links">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="footer__link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__contact-section">
            <h4 className="footer__heading">Contact Us</h4>
            <div className="footer__contact-item">
              <span className="footer__contact-name">{CONTACTS.shravani.name}</span>
              <a href={`tel:+91${CONTACTS.shravani.phone}`} className="footer__contact-phone">
                +91 {CONTACTS.shravani.phone}
              </a>
            </div>
            <div className="footer__contact-item">
              <span className="footer__contact-name">{CONTACTS.aarushi.name}</span>
              <a href={`tel:+91${CONTACTS.aarushi.phone}`} className="footer__contact-phone">
                +91 {CONTACTS.aarushi.phone}
              </a>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            &copy; {new Date().getFullYear()} Shaadi Shuffle. All rights reserved. Made with{' '}
            <FaHeart className="footer__heart" /> in India.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
