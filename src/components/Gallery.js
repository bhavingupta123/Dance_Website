import { FaCamera } from 'react-icons/fa';
import { GALLERY_ITEMS } from '../data/siteData';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import './Gallery.css';

function GalleryCard({ item, index }) {
  const [ref, isVisible] = useIntersectionObserver();

  return (
    <div
      ref={ref}
      className={`gallery-card ${isVisible ? 'visible' : ''}`}
      style={{
        background: item.gradient,
        transitionDelay: `${index * 0.1}s`,
      }}
    >
      <div className="gallery-card__overlay">
        <FaCamera className="gallery-card__icon" />
        <span className="gallery-card__label">{item.label}</span>
      </div>
    </div>
  );
}

function Gallery() {
  return (
    <section id="gallery" className="gallery">
      <div className="container">
        <div className="section-heading">
          <h2 className="section-heading__title">Our Performances</h2>
          <div className="section-heading__bar" />
          <p className="section-heading__subtitle">
            A glimpse of the magic we create. Photos and videos coming soon!
          </p>
        </div>

        <div className="gallery__grid">
          {GALLERY_ITEMS.map((item, index) => (
            <GalleryCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Gallery;
