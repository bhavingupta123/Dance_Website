import { FaHeart, FaUsers, FaCrown, FaFireAlt, FaChild } from 'react-icons/fa';
import { SERVICES } from '../data/siteData';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import './Services.css';

const iconMap = {
  couples: FaHeart,
  family: FaUsers,
  'bride-groom': FaCrown,
  cousins: FaFireAlt,
  'friends-kids': FaChild,
};

function ServiceCard({ service, index }) {
  const [ref, isVisible] = useIntersectionObserver();
  const Icon = iconMap[service.id];

  return (
    <div
      ref={ref}
      className={`service-card ${isVisible ? 'visible' : ''}`}
      style={{ transitionDelay: `${index * 0.12}s` }}
    >
      <div className="service-card__icon-wrapper">
        <div className="service-card__icon">
          {Icon && <Icon />}
        </div>
      </div>
      <h3 className="service-card__title">{service.title}</h3>
      <p className="service-card__description">{service.description}</p>
      <a href="#contact" className="service-card__link">
        Get Started &rarr;
      </a>
    </div>
  );
}

function Services() {
  return (
    <section id="services" className="services">
      <div className="container">
        <div className="section-heading">
          <h2 className="section-heading__title">Our Services</h2>
          <div className="section-heading__bar" />
          <p className="section-heading__subtitle">
            From intimate couple dances to high-energy group performances, we've got every sangeet moment covered.
          </p>
        </div>

        <div className="services__grid">
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
