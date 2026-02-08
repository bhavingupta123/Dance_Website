import { HOW_IT_WORKS_STEPS } from '../data/siteData';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import './HowItWorks.css';

function StepCard({ step, index }) {
  const [ref, isVisible] = useIntersectionObserver();
  const isEven = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={`step ${isEven ? 'step--left' : 'step--right'} ${isVisible ? 'visible' : ''}`}
      style={{ transitionDelay: `${index * 0.15}s` }}
    >
      <div className="step__number">
        <span>{step.step}</span>
      </div>
      <div className="step__card">
        <h3 className="step__title">{step.title}</h3>
        <p className="step__description">{step.description}</p>
      </div>
    </div>
  );
}

function HowItWorks() {
  return (
    <section id="how-it-works" className="how-it-works">
      <div className="container">
        <div className="section-heading">
          <h2 className="section-heading__title">How It Works</h2>
          <div className="section-heading__bar" />
          <p className="section-heading__subtitle">
            From your first call to your showstopping performance — here's the journey.
          </p>
        </div>

        <div className="how-it-works__timeline">
          <div className="how-it-works__line" />
          {HOW_IT_WORKS_STEPS.map((step, index) => (
            <StepCard key={step.step} step={step} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
