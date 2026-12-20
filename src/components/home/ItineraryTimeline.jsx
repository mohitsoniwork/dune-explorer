import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import './ItineraryTimeline.css';

const CITIES = [
  {
    id: 'new-delhi',
    day: 'Destination 1',
    title: 'New Delhi',
    desc: "As the nation's bustling capital, New Delhi boasts magnificent historic landmarks such as the Red Fort, Qutub Minar, and India Gate.",
    x: 50.5,
    y: 45.5,
    labelPlacement: 'right',
    cardPlacement: 'bottom',
  },
  {
    id: 'agra',
    day: 'Destination 2',
    title: 'Agra',
    desc: 'Situated in Uttar Pradesh, Agra is renowned worldwide as the home of the iconic Taj Mahal and the majestic Agra Fort.',
    x: 68.0,
    y: 82.0,
    labelPlacement: 'below-left',
    cardPlacement: 'top-left',
  },
  {
    id: 'jaipur',
    day: 'Destination 3',
    title: 'Jaipur',
    desc: 'Known affectionately as the "Pink City" of Rajasthan, Jaipur captivates travelers with majestic structures like the Amber Fort, Hawa Mahal, and City Palace.',
    x: 28.5,
    y: 86.0,
    labelPlacement: 'below',
    cardPlacement: 'top-right',
  },
];

const TRIANGLE_SEGMENTS = [
  { id: 'new-delhi-agra', from: CITIES[0], to: CITIES[1] },
  { id: 'agra-jaipur', from: CITIES[1], to: CITIES[2] },
  { id: 'jaipur-new-delhi', from: CITIES[2], to: CITIES[0] },
];

const REGION_LABELS = [
  { name: 'Haryana', x: 31, y: 31 },
  { name: 'Rajasthan', x: 16.5, y: 53 },
  { name: 'Uttar Pradesh', x: 83, y: 58 },
];

const ItineraryTimeline = () => {
  const prefersReduced = useReducedMotion();
  const [hoveredId, setHoveredId] = useState(null);
  const [pinnedId, setPinnedId] = useState(null);
  const mapRef = useRef(null);

  const activeId = hoveredId ?? pinnedId;
  const activeCity = CITIES.find((c) => c.id === activeId) || null;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setPinnedId(null);
        setHoveredId(null);
      }
    };
    const handleClickOutside = (e) => {
      if (mapRef.current && !mapRef.current.contains(e.target)) {
        setPinnedId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handleClickOutside);
    };
  }, []);

  const handleTogglePin = (id) => {
    setPinnedId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="section itinerary-section">
      <div className="container">
        <div className="section-header text-center">
          <motion.span
            className="section-subtitle"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            Iconic Cultural Circuits
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            The Golden Triangle Route
          </motion.h2>
          <motion.p
            className="section-description"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          >
            India&apos;s iconic cultural circuit through Delhi, Agra, and Jaipur. Ideal for travel from October to March.
          </motion.p>
        </div>

        <motion.div
          ref={mapRef}
          className="golden-map-frame"
          initial={{
            opacity: 0,
            y: prefersReduced ? 0 : 28,
            scale: prefersReduced ? 1 : 0.98,
          }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div
            className="golden-map-canvas"
            role="region"
            aria-label="Interactive Golden Triangle route map of New Delhi, Agra, and Jaipur"
          >
            <img
              src="/images/home/golden-triangle-map.jpg"
              alt="Illustrated vintage map of Northern India showing New Delhi, Agra, and Jaipur"
              width="1152"
              height="864"
              className="golden-map-bg"
              decoding="async"
            />

            <svg
              className="golden-map-compass"
              viewBox="0 0 64 64"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="32" cy="32" r="26" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" opacity="0.55" />
              <circle cx="32" cy="32" r="18" stroke="currentColor" strokeWidth="0.75" opacity="0.4" />
              <path d="M32 4L36 28L60 32L36 36L32 60L28 36L4 32L28 28L32 4Z" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1" />
              <path d="M32 4L35 29L32 32L29 29L32 4Z" fill="currentColor" fillOpacity="0.75" />
              <text x="32" y="13" textAnchor="middle" fontSize="6" fontWeight="700" fill="currentColor">N</text>
            </svg>

            {REGION_LABELS.map((region) => (
              <span
                key={region.name}
                className="golden-region-label"
                style={{ left: `${region.x}%`, top: `${region.y}%` }}
                aria-hidden="true"
              >
                {region.name}
              </span>
            ))}

            <svg
              className="golden-triangle-svg"
              viewBox="0 0 100 75"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <polygon
                points={CITIES.map((c) => `${c.x},${c.y * 0.75}`).join(' ')}
                className="triangle-fill-area"
              />
              {TRIANGLE_SEGMENTS.map((seg) => {
                const isHighlighted =
                  activeId === seg.from.id || activeId === seg.to.id;
                return (
                  <g key={seg.id}>
                    <line
                      x1={seg.from.x}
                      y1={seg.from.y * 0.75}
                      x2={seg.to.x}
                      y2={seg.to.y * 0.75}
                      className={`triangle-line-halo ${isHighlighted ? 'is-active' : ''}`}
                    />
                    <line
                      x1={seg.from.x}
                      y1={seg.from.y * 0.75}
                      x2={seg.to.x}
                      y2={seg.to.y * 0.75}
                      className={`triangle-line ${isHighlighted ? 'is-active' : ''}`}
                    />
                  </g>
                );
              })}
            </svg>

            <div
              className={`golden-triangle-center ${activeId ? 'is-dimmed' : ''}`}
              aria-hidden="true"
            >
              <span className="triangle-center-hint">Hover a city to explore</span>
            </div>

            {CITIES.map((city) => {
              const isActive = activeId === city.id;
              return (
                <div
                  key={city.id}
                  className={`city-node ${isActive ? 'is-active' : ''}`}
                  style={{ left: `${city.x}%`, top: `${city.y}%` }}
                  onMouseEnter={() => setHoveredId(city.id)}
                  onMouseLeave={() => setHoveredId((prev) => (prev === city.id ? null : prev))}
                >
                  <button
                    type="button"
                    className="city-trigger"
                    onClick={() => handleTogglePin(city.id)}
                    onFocus={() => setHoveredId(city.id)}
                    onBlur={() => setHoveredId((prev) => (prev === city.id ? null : prev))}
                    aria-expanded={isActive}
                    aria-label={`${city.day}: ${city.title}. Hover or activate to view details.`}
                  >
                    <span className="city-pin-pulse" aria-hidden="true" />
                    <span className="city-pin-dot" aria-hidden="true" />
                    <span className={`city-name-badge placement-${city.labelPlacement}`}>
                      <span className="city-name-text">{city.title}</span>
                    </span>
                  </button>

                  <AnimatePresence>
                    {isActive && (
                      <motion.article
                        className={`city-detail-popover popover-${city.cardPlacement}`}
                        initial={
                          prefersReduced
                            ? { opacity: 0 }
                            : { opacity: 0, y: 8, scale: 0.96 }
                        }
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={
                          prefersReduced
                            ? { opacity: 0 }
                            : { opacity: 0, y: 6, scale: 0.97 }
                        }
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <div className="city-popover-header">
                          <span className="city-popover-day">{city.day}</span>
                          <MapPin size={14} className="city-popover-icon" aria-hidden="true" />
                        </div>
                        <h3>{city.title}</h3>
                        <p>{city.desc}</p>
                      </motion.article>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="golden-mobile-panel">
            <div className="golden-mobile-tabs" role="tablist" aria-label="Golden Triangle cities">
              {CITIES.map((city) => {
                const isSelected = (activeCity?.id ?? CITIES[0].id) === city.id;
                return (
                  <button
                    key={city.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`golden-mobile-tab ${isSelected ? 'is-active' : ''}`}
                    onClick={() => setPinnedId(city.id)}
                  >
                    {city.title}
                  </button>
                );
              })}
            </div>
            {(() => {
              const mobileCity = activeCity ?? CITIES[0];
              return (
                <article className="golden-mobile-card">
                  <div className="city-popover-header">
                    <span className="city-popover-day">{mobileCity.day}</span>
                    <MapPin size={15} className="city-popover-icon" aria-hidden="true" />
                  </div>
                  <h3>{mobileCity.title}</h3>
                  <p>{mobileCity.desc}</p>
                </article>
              );
            })()}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ItineraryTimeline;
