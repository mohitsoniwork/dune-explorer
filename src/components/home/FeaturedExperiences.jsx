import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { experiencesData } from '../../data/experiences';
import './FeaturedExperiences.css';

// Infinite 3-set loop array so sliding never hits a dead end
const infiniteExperiences = [
  ...experiencesData.map((e, idx) => ({ ...e, uniqueKey: `set1-${e.id}-${idx}` })),
  ...experiencesData.map((e, idx) => ({ ...e, uniqueKey: `set2-${e.id}-${idx}` })),
  ...experiencesData.map((e, idx) => ({ ...e, uniqueKey: `set3-${e.id}-${idx}` })),
];

const FeaturedExperiences = () => {
  const trackRef = useRef(null);

  // Decoupled pointer drag & momentum tracking (identical to gallery)
  const isDownRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);
  const hasMovedRef = useRef(false);
  const lastXRef = useRef(0);
  const velRef = useRef(0);
  const lastTimeRef = useRef(0);
  const rafIdRef = useRef(null);

  // Position at middle set on mount and auto-wrap on scroll
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const timer = setTimeout(() => {
      if (el) {
        const setWidth = el.scrollWidth / 3;
        if (setWidth > 0 && el.scrollLeft < 10) {
          el.scrollLeft = setWidth;
        }
      }
    }, 50);

    let isAdjusting = false;
    const handleScroll = () => {
      if (isAdjusting || isDownRef.current || !el) return;
      const currentSetWidth = el.scrollWidth / 3;
      if (currentSetWidth <= 0) return;

      if (el.scrollLeft >= currentSetWidth * 2) {
        isAdjusting = true;
        el.scrollLeft -= currentSetWidth;
        isAdjusting = false;
      } else if (el.scrollLeft <= 50) {
        isAdjusting = true;
        el.scrollLeft += currentSetWidth;
        isAdjusting = false;
      }
    };

    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      el.removeEventListener('scroll', handleScroll);
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
    };
  }, []);

  // Global window listeners for 1:1 real-time drag and momentum glide
  useEffect(() => {
    const handleGlobalPointerMove = (e) => {
      if (!isDownRef.current || !trackRef.current) return;
      const dx = e.clientX - startXRef.current;
      if (Math.abs(dx) > 6) {
        hasMovedRef.current = true;
      }

      const now = performance.now();
      const dt = Math.max(1, now - lastTimeRef.current);
      velRef.current = (e.clientX - lastXRef.current) / dt;
      lastXRef.current = e.clientX;
      lastTimeRef.current = now;

      trackRef.current.scrollLeft = scrollLeftRef.current - dx;

      // Wrap check during drag
      const setWidth = trackRef.current.scrollWidth / 3;
      if (setWidth > 0) {
        if (trackRef.current.scrollLeft >= setWidth * 2) {
          trackRef.current.scrollLeft -= setWidth;
          scrollLeftRef.current -= setWidth;
        } else if (trackRef.current.scrollLeft <= 50) {
          trackRef.current.scrollLeft += setWidth;
          scrollLeftRef.current += setWidth;
        }
      }
    };

    const handleGlobalPointerUp = () => {
      if (!isDownRef.current) return;
      isDownRef.current = false;
      if (!trackRef.current) return;

      let momentumVelocity = velRef.current * 14;
      const friction = 0.94;

      const applyMomentum = () => {
        if (!trackRef.current || Math.abs(momentumVelocity) < 0.2) return;
        trackRef.current.scrollLeft -= momentumVelocity;
        momentumVelocity *= friction;

        const setWidth = trackRef.current.scrollWidth / 3;
        if (setWidth > 0) {
          if (trackRef.current.scrollLeft >= setWidth * 2) {
            trackRef.current.scrollLeft -= setWidth;
          } else if (trackRef.current.scrollLeft <= 50) {
            trackRef.current.scrollLeft += setWidth;
          }
        }

        rafIdRef.current = requestAnimationFrame(applyMomentum);
      };

      if (Math.abs(momentumVelocity) > 0.8) {
        rafIdRef.current = requestAnimationFrame(applyMomentum);
      }
    };

    window.addEventListener('pointermove', handleGlobalPointerMove);
    window.addEventListener('pointerup', handleGlobalPointerUp);
    window.addEventListener('pointercancel', handleGlobalPointerUp);
    return () => {
      window.removeEventListener('pointermove', handleGlobalPointerMove);
      window.removeEventListener('pointerup', handleGlobalPointerUp);
      window.removeEventListener('pointercancel', handleGlobalPointerUp);
    };
  }, []);

  const handlePointerDown = (e) => {
    if (e.pointerType === 'touch' || e.button !== 0) return;
    if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);

    isDownRef.current = true;
    hasMovedRef.current = false;
    startXRef.current = e.clientX;
    lastXRef.current = e.clientX;
    scrollLeftRef.current = trackRef.current ? trackRef.current.scrollLeft : 0;
    lastTimeRef.current = performance.now();
    velRef.current = 0;
  };

  // Horizontal wheel scroll delegation while keeping vertical page scroll intact
  const handleWheel = (e) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && trackRef.current) {
      trackRef.current.scrollLeft += e.deltaX;
      const setWidth = trackRef.current.scrollWidth / 3;
      if (setWidth > 0) {
        if (trackRef.current.scrollLeft >= setWidth * 2) {
          trackRef.current.scrollLeft -= setWidth;
        } else if (trackRef.current.scrollLeft <= 50) {
          trackRef.current.scrollLeft += setWidth;
        }
      }
    }
  };

  const handleLinkClick = (e) => {
    if (hasMovedRef.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return (
    <section className="section experiences-section" aria-label="Curated luxury experiences">
      <div className="container experiences-container">
        {/* Left Column: Editorial Headline & Actions */}
        <div className="experiences-intro-col">
          <h2 className="experiences-intro-title">
            Book Your Experience
          </h2>
          <p className="experiences-intro-desc">
            Browse our handcrafted luxury journeys and bespoke itineraries across Rajasthan’s royal palaces, golden dunes, and tiger reserves.
          </p>

          <div className="experiences-intro-actions">
            <Link to="/experiences" className="btn btn-primary experiences-primary-btn">
              View All Experiences
            </Link>
            <Link to="/plan-journey" className="btn btn-outline experiences-outline-btn">
              Plan Your Journey
            </Link>
          </div>
        </div>

        {/* Right Column: Horizontal Infinite Sliding Cards Track */}
        <div className="experiences-slider-col">
          <div
            className="experiences-slider-track"
            ref={trackRef}
            onPointerDown={handlePointerDown}
            onWheel={handleWheel}
            tabIndex={0}
            role="region"
            aria-label="Horizontal experiences carousel"
          >
            {infiniteExperiences.map((exp, index) => (
              <article key={exp.uniqueKey} className="experience-slide-card">
                <Link
                  to={exp.link || `/experience/${exp.slug}`}
                  className="experience-slide-link"
                  draggable={false}
                  onClick={handleLinkClick}
                >
                  <img
                    src={exp.heroImage}
                    alt={exp.title}
                    width="343"
                    height="520"
                    className="experience-slide-img"
                    loading={index < 4 ? 'eager' : 'lazy'}
                    draggable={false}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/images/jaipur.webp';
                    }}
                  />
                  <div className="experience-slide-overlay" aria-hidden="true" />

                  {/* Top Meta */}
                  <div className="experience-slide-top">
                    <span className="experience-slide-type">{exp.type}</span>
                    <span className="experience-slide-duration">{exp.duration}</span>
                  </div>

                  {/* Bottom Information */}
                  <div className="experience-slide-bottom">
                    <h3 className="experience-slide-title">{exp.title}</h3>
                    <p className="experience-slide-subtitle">{exp.subtitle}</p>

                    <div className="experience-slide-footer">
                      <span className="experience-slide-btn">View Details</span>
                      <span className="experience-slide-tag">Private Tour</span>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedExperiences;
