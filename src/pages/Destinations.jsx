import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { useLenis } from 'lenis/react';
import { rajasthanOverview, destinationsList } from '../data/destinations';
import { usePageMeta } from '../hooks/usePageMeta';
import { getRouteMeta } from '../data/routeMeta';
import AutoImageSlider from '../components/ui/AutoImageSlider';
import { JharokhaArchDefs, JharokhaArchBorder } from '../components/ui/JharokhaArch';
import './Destinations.css';

const Destinations = () => {
  const location = useLocation();

  usePageMeta(getRouteMeta('destinations'));

  const lenis = useLenis();

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        if (lenis) {
          lenis.scrollTo(el, { offset: -110, duration: 1.2 });
        } else {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  }, [location.hash, location.pathname, lenis]);

  return (
    <div className="destinations-page">
      <header className="destinations-header">
        <img
          src="/images/home-hero.webp"
          alt="Rajasthan Architecture"
          width="1500"
          height="1000"
          fetchPriority="high"
          className="destinations-hero-img"
        />
        <div className="destinations-hero-overlay"></div>
        <motion.div
          className="destinations-header-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1>Places to Visit in Rajasthan: Heritage Destinations</h1>
          <p>
            {rajasthanOverview.description} Browse our{' '}
            <Link to="/gallery" style={{ color: 'var(--color-pink-soft)', textDecoration: 'underline' }}>
              Rajasthan photo gallery
            </Link>{' '}
            or read common route answers on our{' '}
            <Link to="/faq" style={{ color: 'var(--color-pink-soft)', textDecoration: 'underline' }}>
              travel FAQ
            </Link>.
          </p>
        </motion.div>
      </header>

      <section className="destinations-grid-section">
        <JharokhaArchDefs />

        <div className="container">
          <div className="destinations-grid">
            {destinationsList.map((dest, index) => (
              <motion.div 
                className="destination-card" 
                key={dest.id}
                id={dest.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="destination-img-wrapper">
                  <div className="destination-img-arch">
                    <Link to={`/destination/${dest.id}`} aria-label={`View ${dest.name} Tour Itinerary`}>
                      <AutoImageSlider images={dest.images} alt={dest.name} />
                    </Link>
                  </div>
                  <JharokhaArchBorder className="destination-arch-border" />
                </div>
                <div className="destination-content">
                  <span className="destination-subtitle">{dest.subtitle}</span>
                  <h2>
                    <Link to={`/destination/${dest.id}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                      {dest.name}
                    </Link>
                  </h2>
                  <p className="destination-desc">{dest.description}</p>
                  
                  <ul className="destination-highlights">
                    {dest.highlights.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>

                  <Link to={`/destination/${dest.id}`} className="destination-btn">
                    Explore Tours
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Destinations;
