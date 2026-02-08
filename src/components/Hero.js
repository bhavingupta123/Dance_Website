import { FaPlay } from 'react-icons/fa';
import { HiChevronDown } from 'react-icons/hi';
import './Hero.css';

const sparkles = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  top: `${Math.random() * 90 + 5}%`,
  left: `${Math.random() * 90 + 5}%`,
  size: Math.random() * 4 + 3,
  delay: Math.random() * 4,
  duration: Math.random() * 2 + 2,
}));

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__bg-pattern" />

      {sparkles.map((s) => (
        <span
          key={s.id}
          className="hero__sparkle"
          style={{
            top: s.top,
            left: s.left,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
        />
      ))}

      <div className="hero__content">
        <p className="hero__pre-title">Welcome to</p>
        <h1 className="hero__brand">Shaadi Shuffle</h1>
        <h2 className="hero__tagline">Wedding Dance Choreography</h2>
        <p className="hero__subtitle">
          Fun & unforgettable sangeet performances for couples, family, friends & kids.
        </p>
        <div className="hero__ctas">
          <a href="#services" className="btn btn--primary hero__btn">
            <FaPlay size={12} />
            Explore Services
          </a>
          <a href="#contact" className="btn btn--secondary hero__btn">
            Book Free Consultation
          </a>
        </div>
      </div>

      <a href="#about" className="hero__scroll-indicator" aria-label="Scroll to learn more">
        <HiChevronDown size={28} />
      </a>

      <div className="hero__wave">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path
            d="M0,60 C200,120 400,0 600,60 C800,120 1000,0 1200,60 L1200,120 L0,120 Z"
            fill="var(--color-bg)"
          />
        </svg>
      </div>
    </section>
  );
}

export default Hero;
