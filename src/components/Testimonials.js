import { FaStar, FaQuoteLeft } from 'react-icons/fa';
import { TESTIMONIALS } from '../data/siteData';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import './Testimonials.css';

function TestimonialCard({ testimonial, index }) {
  const [ref, isVisible] = useIntersectionObserver();

  return (
    <div
      ref={ref}
      className={`testimonial-card ${isVisible ? 'visible' : ''}`}
      style={{ transitionDelay: `${index * 0.15}s` }}
    >
      <FaQuoteLeft className="testimonial-card__quote-icon" />
      <div className="testimonial-card__stars">
        {Array.from({ length: testimonial.rating }, (_, i) => (
          <FaStar key={i} />
        ))}
      </div>
      <p className="testimonial-card__text">{testimonial.text}</p>
      <div className="testimonial-card__author">
        <div className="testimonial-card__avatar">
          {testimonial.name.charAt(0)}
        </div>
        <div>
          <h4 className="testimonial-card__name">{testimonial.name}</h4>
          <span className="testimonial-card__event">{testimonial.event}</span>
        </div>
      </div>
    </div>
  );
}

function Testimonials() {
  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <div className="section-heading">
          <h2 className="section-heading__title" style={{ color: 'white' }}>
            What Our Clients Say
          </h2>
          <div className="section-heading__bar" />
          <p className="section-heading__subtitle" style={{ color: 'rgba(255,255,255,0.8)' }}>
            Don't just take our word for it — hear from the families who danced their hearts out!
          </p>
        </div>

        <div className="testimonials__grid">
          {TESTIMONIALS.map((testimonial, index) => (
            <TestimonialCard key={testimonial.name} testimonial={testimonial} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
