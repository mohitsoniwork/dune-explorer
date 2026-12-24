import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, X, Compass, ZoomIn, ZoomOut } from 'lucide-react';
import { imageManifest, imageOrientationMap } from '../data/imageManifest';
import { usePageMeta } from '../hooks/usePageMeta';
import { getRouteMeta } from '../data/routeMeta';
import './Gallery.css';

const cityMeta = {
  jaipur: {
    name: 'Jaipur',
    tagline: 'The Pink City · Palaces, Forts & Royal Courtyards',
    altScenes: [
      'Amer Fort ramparts overlooking Maota Lake in Jaipur',
      'carved Pink City palace archways and royal courtyards in Jaipur',
      'sunrise light across heritage sandstone jharokhas in Jaipur',
      'Hawa Mahal and traditional bazaar architecture in Old Jaipur',
      'Rambagh and Rajput palace gardens in Jaipur, Rajasthan',
    ],
  },
  jaisalmer: {
    name: 'Jaisalmer',
    tagline: 'The Golden Citadel · Thar Desert Dunes & Haveli Carvings',
    altScenes: [
      'golden sand dunes of the Thar Desert near Jaisalmer at sunset',
      'Sonar Quila living Golden Fort rising over Jaisalmer',
      'intricately carved Patwon Ki Haveli sandstone facade in Jaisalmer',
      'private camel trek and serene desert horizon outside Jaisalmer',
      'Gadisar Lake stone pavilions illuminated in golden desert light',
    ],
  },
  udaipur: {
    name: 'Udaipur',
    tagline: 'The City of Lakes · Floating Palaces & Serene Waters',
    altScenes: [
      'white marble Taj Lake Palace floating on Lake Pichola in Udaipur',
      'City Palace balconies reflecting across calm Udaipur lake waters',
      'sunset boat cruise gliding past Jagmandir Island in Udaipur',
      'Aravalli hill panorama framing Monsoon Palace and Udaipur lakes',
      'Ambrai Ghat twilight views of royal Udaipur palaces',
    ],
  },
  jodhpur: {
    name: 'Jodhpur',
    tagline: 'The Blue Realm · Mehrangarh Citadel & Desert Ramparts',
    altScenes: [
      'Mehrangarh Fort towering over the blue houses of Jodhpur',
      'indigo-painted Brahmpuri rooftops beneath Mehrangarh cliffs',
      'carved red-sandstone battlements and ramparts of Jodhpur Fort',
      'Jaswant Thada marble cenotaph and desert horizon in Jodhpur',
    ],
  },
  ranthambore: {
    name: 'Ranthambore',
    tagline: 'Royal Wilderness · Bengal Tigers & Ancient Forest Ruins',
    altScenes: [
      'wild Royal Bengal tiger patrolling Ranthambore National Park',
      'Aravalli forest trails and lake shores in Ranthambore Reserve',
      'private open-top Gypsy safari route near Ranthambore Fort ruins',
      'wilderness reflection at Padam Talao lake in Ranthambore',
    ],
  },
  pushkar: {
    name: 'Pushkar',
    tagline: 'Sacred Oasis · Holy Ghats, Temples & Desert Horizons',
    altScenes: [
      'sacred Pushkar Lake steps and whitewashed temple ghats',
      'evening aarti lights reflecting across calm Pushkar water',
      'Aravalli valley and desert camel trails surrounding Pushkar',
      'traditional Rajasthan temple bells and heritage rooftops in Pushkar',
    ],
  },
};

function getGalleryAltText(cityKey, meta, src, index) {
  const lower = String(src || '').toLowerCase();
  if (lower.includes('dunes')) {
    return `${meta.name} golden Thar Desert sand dunes and desert camp horizon (${index + 1})`;
  }
  if (lower.includes('jodhpur-fort')) {
    return `Mehrangarh Fort rising above the Blue City of ${meta.name} (${index + 1})`;
  }
  const scenes = meta.altScenes || [];
  if (scenes.length > 0) {
    return `${scenes[index % scenes.length]} — Dune Explorer ${meta.name} travel photography`;
  }
  return `${meta.name} luxury heritage and travel view — Dune Explorer Rajasthan photography`;
}

const cityKeys = ['jaipur', 'jaisalmer', 'udaipur', 'jodhpur', 'ranthambore', 'pushkar'];

// Individual City Infinite Horizontal Sliding Carousel Track with Direct Pointer Drag
const CitySliderTrack = ({ cityKey, onPhotoClick }) => {
  const meta = cityMeta[cityKey];
  const images = imageManifest[cityKey] || [];
  const trackRef = useRef(null);

  // Mouse drag-to-scroll & inertia tracking
  const isDownRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);
  const hasMovedRef = useRef(false);
  const lastXRef = useRef(0);
  const velRef = useRef(0);
  const lastTimeRef = useRef(0);
  const rafIdRef = useRef(null);

  // Generate enough items so middle set is comfortably wider than 4K displays
  const minItemsPerSet = 8;
  const repeatCount = Math.max(1, Math.ceil(minItemsPerSet / Math.max(1, images.length)));
  const baseItems = [];
  for (let r = 0; r < repeatCount; r++) {
    images.forEach((img, idx) => {
      baseItems.push({ src: img, originalIndex: idx });
    });
  }
  // Triple the base items: Set 1 (left buffer), Set 2 (center active), Set 3 (right buffer)
  const infiniteItems = [...baseItems, ...baseItems, ...baseItems];

  // Initialize track position to Set 2 (middle set) for seamless infinite wrap
  useEffect(() => {
    const el = trackRef.current;
    if (!el || images.length === 0) return;

    const timer = setTimeout(() => {
      const setWidth = el.scrollWidth / 3;
      if (setWidth > 0) {
        el.scrollLeft = setWidth;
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
  }, [images]);

  // Global window listeners for drag movement (ensures child onClick fires cleanly when not dragged)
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

      // Smooth inertia glide after releasing the drag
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

  // Allow horizontal trackpad gestures while letting vertical mouse wheel scroll page naturally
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

  if (images.length === 0) return null;

  return (
    <section className="city-gallery-section" id={`city-${cityKey}`}>
      <div className="city-gallery-header">
        <div className="city-gallery-title-group">
          <h2>{meta.name}</h2>
          <p className="city-gallery-tagline">{meta.tagline}</p>
        </div>
      </div>

      <div
        className="horizontal-slider-track"
        ref={trackRef}
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
      >
        {infiniteItems.map((item, globalIdx) => {
          const isLandscape = imageOrientationMap[item.src] === 'landscape';
          return (
            <article
              key={`${cityKey}-${globalIdx}`}
              className={`photo-card ${isLandscape ? 'is-landscape' : 'is-portrait'}`}
              onClick={(e) => {
                e.stopPropagation();
                if (!hasMovedRef.current) {
                  onPhotoClick({ cityKey, index: item.originalIndex, src: item.src });
                }
              }}
            >
              <div className="photo-card-inner">
                <img
                  src={item.src}
                  alt={getGalleryAltText(cityKey, meta, item.src, item.originalIndex)}
                  width={isLandscape ? 660 : 344}
                  height={isLandscape ? 440 : 574}
                  className="photo-card-img"
                  loading={globalIdx < 3 ? 'eager' : 'lazy'}
                  fetchPriority={globalIdx === 0 ? 'high' : 'auto'}
                  draggable={false}
                />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

const Gallery = () => {
  usePageMeta(getRouteMeta('gallery'));

  const [lightboxData, setLightboxData] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const isPanningRef = useRef(false);
  const panStartRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Reset zoom and pan on photo change
  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [lightboxData]);

  const toggleZoom = () => {
    setZoom((prev) => (prev > 1 ? 1 : 2));
    setPan({ x: 0, y: 0 });
  };

  const handleLightboxWheel = (e) => {
    e.stopPropagation();
    e.preventDefault();
    const delta = -e.deltaY * 0.003;
    setZoom((prev) => {
      const next = Math.min(3.5, Math.max(1, prev + delta));
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  const handlePanDown = (e) => {
    if (zoom <= 1) return;
    e.preventDefault();
    isPanningRef.current = true;
    panStartRef.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
  };

  const handlePanMove = (e) => {
    if (!isPanningRef.current || zoom <= 1) return;
    setPan({
      x: e.clientX - panStartRef.current.x,
      y: e.clientY - panStartRef.current.y,
    });
  };

  const handlePanUp = () => {
    isPanningRef.current = false;
  };

  // Keyboard navigation for lightbox
  const handleNextLightbox = useCallback(() => {
    if (!lightboxData) return;
    const { cityKey, index } = lightboxData;
    const cityImages = imageManifest[cityKey] || [];
    const nextIndex = (index + 1) % cityImages.length;
    setLightboxData({
      cityKey,
      index: nextIndex,
      src: cityImages[nextIndex],
    });
  }, [lightboxData]);

  const handlePrevLightbox = useCallback(() => {
    if (!lightboxData) return;
    const { cityKey, index } = lightboxData;
    const cityImages = imageManifest[cityKey] || [];
    const prevIndex = (index - 1 + cityImages.length) % cityImages.length;
    setLightboxData({
      cityKey,
      index: prevIndex,
      src: cityImages[prevIndex],
    });
  }, [lightboxData]);

  useEffect(() => {
    if (!lightboxData) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightboxData(null);
      } else if (e.key === 'ArrowRight') {
        handleNextLightbox();
      } else if (e.key === 'ArrowLeft') {
        handlePrevLightbox();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxData, handleNextLightbox, handlePrevLightbox]);

  return (
    <main className="gallery-page">
      {/* Editorial Luxury Header */}
      <header className="gallery-hero">
        <div className="container">
          <motion.div
            className="gallery-hero-content"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1>Royal Rajasthan Photo Gallery</h1>
          </motion.div>
        </div>
      </header>

      {/* Infinite Horizontal Rails City-by-City */}
      <div className="gallery-tracks-wrapper">
        {cityKeys.map((key) => (
          <CitySliderTrack
            key={key}
            cityKey={key}
            onPhotoClick={(item) => setLightboxData(item)}
          />
        ))}
      </div>

      {/* Footer CTA */}
      <section className="gallery-cta-section">
        <div className="container text-center">
          <h2>Inspired by the Beauty of Rajasthan?</h2>
          <p className="gallery-cta-desc">
            Let our royal travel specialists craft your personalized journey across these unforgettable destinations.
          </p>
          <div className="gallery-cta-actions">
            <Link to="/plan-journey" className="btn btn-primary">
              <Compass size={18} />
              Plan Your Journey
            </Link>
            <Link to="/destinations" className="btn btn-outline-light">
              Explore Destinations
            </Link>
          </div>
        </div>
      </section>

      {/* Fullscreen Translucent Lightbox Modal (Text-Free & Zoomable) */}
      <AnimatePresence>
        {lightboxData && (
          <motion.div
            className="gallery-lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxData(null)}
          >
            {/* Floating Top Controls */}
            <div className="lightbox-top-bar" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="lightbox-tool-btn"
                aria-label={zoom > 1 ? 'Zoom out' : 'Zoom in'}
                onClick={toggleZoom}
              >
                {zoom > 1 ? <ZoomOut size={22} /> : <ZoomIn size={22} />}
              </button>

              <button
                type="button"
                className="lightbox-tool-btn"
                aria-label="Close enlarged preview"
                onClick={() => setLightboxData(null)}
              >
                <X size={24} />
              </button>
            </div>

            {/* Floating Prev / Next Navigation Arrows */}
            <button
              type="button"
              className="lightbox-side-btn lightbox-prev-btn"
              aria-label="Previous photograph"
              onClick={(e) => {
                e.stopPropagation();
                handlePrevLightbox();
              }}
            >
              <ChevronLeft size={30} />
            </button>

            <button
              type="button"
              className="lightbox-side-btn lightbox-next-btn"
              aria-label="Next photograph"
              onClick={(e) => {
                e.stopPropagation();
                handleNextLightbox();
              }}
            >
              <ChevronRight size={30} />
            </button>

            {/* Zoomable Photo Viewport */}
            <div
              className={`lightbox-viewport ${zoom > 1 ? 'is-zoomed' : ''}`}
              onClick={(e) => e.stopPropagation()}
              onWheel={handleLightboxWheel}
              onPointerDown={handlePanDown}
              onPointerMove={handlePanMove}
              onPointerUp={handlePanUp}
              onPointerLeave={handlePanUp}
            >
              <img
                src={lightboxData.src}
                alt={getGalleryAltText(
                  lightboxData.cityKey,
                  cityMeta[lightboxData.cityKey] || { name: 'Rajasthan', altScenes: [] },
                  lightboxData.src,
                  lightboxData.index || 0
                )}
                width="1200"
                height="800"
                className="lightbox-zoom-img"
                style={{
                  transform: `scale(${zoom}) translate(${pan.x / zoom}px, ${pan.y / zoom}px)`,
                }}
                onDoubleClick={toggleZoom}
                draggable={false}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default Gallery;
