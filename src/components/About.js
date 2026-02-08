import { FaMusic, FaHeart, FaStar } from 'react-icons/fa';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import './About.css';

function About() {
  const [ref, isVisible] = useIntersectionObserver();

  return (
    <section id="about" className="about" ref={ref}>
      <div className={`container about__inner ${isVisible ? 'visible' : ''}`}>
        <div className="about__text">
          <div className="section-heading" style={{ textAlign: 'left' }}>
            <h2 className="section-heading__title">About Shaadi Shuffle</h2>
            <div className="section-heading__bar" style={{ margin: '1rem 0' }} />
          </div>
          <p className="about__description">
            We believe every sangeet deserves to be a night of pure joy, laughter, and unforgettable
            performances. <strong>Shaadi Shuffle</strong> is a passionate team of dance
            choreographers who specialize in creating custom wedding dance routines that bring
            families and friends together.
          </p>
          <p className="about__description">
            Whether you're a complete beginner or a seasoned dancer, we craft routines that match
            your skill level, energy, and personality. From Bollywood hits to romantic classics, we
            make sure every performance is a showstopper!
          </p>
          <div className="about__highlights">
            <div className="about__highlight-item">
              <div className="about__highlight-icon">
                <FaMusic />
              </div>
              <div>
                <h4>Custom Routines</h4>
                <p>Tailored to your songs & style</p>
              </div>
            </div>
            <div className="about__highlight-item">
              <div className="about__highlight-icon">
                <FaHeart />
              </div>
              <div>
                <h4>All Skill Levels</h4>
                <p>Beginners to advanced dancers</p>
              </div>
            </div>
            <div className="about__highlight-item">
              <div className="about__highlight-icon">
                <FaStar />
              </div>
              <div>
                <h4>Online & In-Person</h4>
                <p>Flexible session formats</p>
              </div>
            </div>
          </div>
        </div>

        <div className="about__visual">
          <div className="about__image-frame">
            <div className="about__image-inner">
              <div className="about__decorative-text">
                <span className="about__big-emoji">💃</span>
                <span className="about__big-emoji about__big-emoji--2">🕺</span>
              </div>
            </div>
          </div>
          <div className="about__floating-badge">
            <span className="about__badge-number">100+</span>
            <span className="about__badge-text">Happy Families</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
