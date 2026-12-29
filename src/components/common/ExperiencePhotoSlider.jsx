import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';
import { imageOrientationMap } from '../../data/imageManifest';
import './ExperiencePhotoSlider.css';

const ExperiencePhotoSlider = ({ images = [], title = 'Experience' }) => {
  const trackRef = useRef(null);

  // Drag and inertia state
  const isDownRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);
  const hasMovedRef = useRef(false);
  const lastXRef = useRef(0);
  const velRef = useRef(0);
  const lastTimeRef = useRef(0);
  const rafMomentumRef = useRef(null);
  const rafAutoRef = useRef(null);
  const isHoveredRef = useRef(false);

  // Lightbox modal state
  const [lightbox, setLightbox] = useState({
    isOpen: false,
    index: 0,
    zoom: 1,
  });

  // Ensure enough items so track wraps seamlessly without gaps
  const minItemsPerSet = 8;
  const repeatCount = Math.max(1, Math.ceil(minItemsPerSet / Math.max(1, images.length)));
  const baseItems = [];
  for (let r = 0; r < repeatCount; r++) {
    images.forEach((img, idx) => {
      baseItems.push({ src: img, originalIndex: idx });
    });
  }
  // 3 sets: Left buffer (Set 1), Center active (Set 2), Right buffer (Set 3)
  const infiniteItems = [...baseItems, ...baseItems, ...baseItems];

  // Initialize track position to center set
  useEffect(() => {
    const el = trackRef.current;
    if (!el || images.length === 0) return;

    const timer = setTimeout(() => {
      if (el) {
        const setWidth = el.scrollWidth / 3;
        if (setWidth > 0) {
          el.scrollLeft = setWidth;
        }
      }
    }, 60);

    let isAdjusting = false;
    const handleScroll = () => {
      if (isAdjusting || isDownRef.current || !el) return;
      const setWidth = el.scrollWidth / 3;
      if (setWidth <= 0) return;

      if (el.scrollLeft >= setWidth * 2) {
        isAdjusting = true;
        el.scrollLeft -= setWidth;
        isAdjusting = false;
      } else if (el.scrollLeft <= 40) {
        isAdjusting = true;
        el.scrollLeft += setWidth;
        isAdjusting = false;
      }
    };

    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      el.removeEventListener('scroll', handleScroll);
    };
  }, [images]);

  // Fast continuous auto-glide
  useEffect(() => {
    if (images.length === 0) return;

    const autoGlideSpeed = 1.25; // Snappy, smooth forward glide

    const glide = () => {
      const el = trackRef.current;
      if (el && !isDownRef.current && !isHoveredRef.current && !lightbox.isOpen) {
        el.scrollLeft += autoGlideSpeed;
        const setWidth = el.scrollWidth / 3;
        if (setWidth > 0 && el.scrollLeft >= setWidth * 2) {
          el.scrollLeft -= setWidth;
        }
      }
      rafAutoRef.current = requestAnimationFrame(glide);
    };

    rafAutoRef.current = requestAnimationFrame(glide);
    return () => {
      if (rafAutoRef.current) cancelAnimationFrame(rafAutoRef.current);
    };
  }, [images, lightbox.isOpen]);

  // Global pointer listeners for smooth 1:1 dragging & momentum release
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
        } else if (trackRef.current.scrollLeft <= 40) {
          trackRef.current.scrollLeft += setWidth;
          scrollLeftRef.current += setWidth;
        }
      }
    };

    const handleGlobalPointerUp = () => {
      if (!isDownRef.current) return;
      isDownRef.current = false;
      if (!trackRef.current) return;

      // Inertia momentum glide
      let momentumVelocity = velRef.current * 14;
      const friction = 0.94;

      const applyMomentum = () => {
        if (!trackRef.current || Math.abs(momentumVelocity) < 0.25) return;
        trackRef.current.scrollLeft -= momentumVelocity;
        momentumVelocity *= friction;

        const setWidth = trackRef.current.scrollWidth / 3;
        if (setWidth > 0) {
          if (trackRef.current.scrollLeft >= setWidth * 2) {
            trackRef.current.scrollLeft -= setWidth;
          } else if (trackRef.current.scrollLeft <= 40) {
            trackRef.current.scrollLeft += setWidth;
          }
        }
        rafMomentumRef.current = requestAnimationFrame(applyMomentum);
      };

      if (Math.abs(momentumVelocity) > 0.8) {
        rafMomentumRef.current = requestAnimationFrame(applyMomentum);
      }
    };

    window.addEventListener('pointermove', handleGlobalPointerMove);
    window.addEventListener('pointerup', handleGlobalPointerUp);
    window.addEventListener('pointercancel', handleGlobalPointerUp);
    return () => {
      window.removeEventListener('pointermove', handleGlobalPointerMove);
      window.removeEventListener('pointerup', handleGlobalPointerUp);
      window.removeEventListener('pointercancel', handleGlobalPointerUp);
      if (rafMomentumRef.current) cancelAnimationFrame(rafMomentumRef.current);
    };
  }, []);

  const handlePointerDown = (e) => {
    if (e.pointerType === 'touch' || e.button !== 0) return;
    if (rafMomentumRef.current) cancelAnimationFrame(rafMomentumRef.current);

    isDownRef.current = true;
    hasMovedRef.current = false;
    startXRef.current = e.clientX;
    lastXRef.current = e.clientX;
    scrollLeftRef.current = trackRef.current ? trackRef.current.scrollLeft : 0;
    lastTimeRef.current = performance.now();
    velRef.current = 0;
  };

  const handleWheel = (e) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && trackRef.current) {
      trackRef.current.scrollLeft += e.deltaX;
      const setWidth = trackRef.current.scrollWidth / 3;
      if (setWidth > 0) {
        if (trackRef.current.scrollLeft >= setWidth * 2) {
          trackRef.current.scrollLeft -= setWidth;
        } else if (trackRef.current.scrollLeft <= 40) {
          trackRef.current.scrollLeft += setWidth;
        }
      }
    }
  };

  // Nav Arrow buttons for fast manual step
  const scrollStep = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const distance = 360 * direction;
    el.scrollBy({ left: distance, behavior: 'smooth' });
  };

  // Lightbox navigation
  const openLightbox = (originalIdx) => {
    if (hasMovedRef.current) return;
    setLightbox({
      isOpen: true,
      index: originalIdx,
      zoom: 1,
    });
  };

  const closeLightbox = useCallback(() => {
    setLightbox({ isOpen: false, index: 0, zoom: 1 });
  }, []);

  const nextPhoto = useCallback(() => {
    if (images.length <= 1) return;
    setLightbox(prev => ({
      ...prev,
      index: (prev.index + 1) % images.length,
      zoom: 1,
    }));
  }, [images.length]);

  const prevPhoto = useCallback(() => {
    if (images.length <= 1) return;
    setLightbox(prev => ({
      ...prev,
      index: (prev.index - 1 + images.length) % images.length,
      zoom: 1,
    }));
  }, [images.length]);

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (!lightbox.isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextPhoto();
      if (e.key === 'ArrowLeft') prevPhoto();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightbox.isOpen, closeLightbox, nextPhoto, prevPhoto]);

  if (!images || images.length === 0) return null;

  return (
    <div
      className="exp-slider-wrapper"
      onMouseEnter={() => { isHoveredRef.current = true; }}
      onMouseLeave={() => { isHoveredRef.current = false; }}
    >
      {/* Floating Left / Right Nav Arrows */}
      <button
        type="button"
        className="exp-slider-arrow exp-slider-arrow-left"
        onClick={() => scrollStep(-1)}
        aria-label="Previous photos"
      >
        <ChevronLeft size={22} />
      </button>

      <button
        type="button"
        className="exp-slider-arrow exp-slider-arrow-right"
        onClick={() => scrollStep(1)}
        aria-label="Next photos"
      >
        <ChevronRight size={22} />
      </button>

      {/* Infinite Horizontal Sliding Track */}
      <div
        className="exp-slider-track"
        ref={trackRef}
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
      >
        {infiniteItems.map((item, globalIdx) => {
          const isLandscape = imageOrientationMap[item.src] === 'landscape';
          return (
            <article
              key={`exp-photo-${globalIdx}`}
              className={`exp-photo-card ${isLandscape ? 'is-landscape' : ''}`}
              onClick={() => openLightbox(item.originalIndex)}
            >
              <div className="exp-photo-card-inner">
                <img
                  src={item.src}
                  alt={`${title} - Photo ${item.originalIndex + 1}`}
                  width="640"
                  height="420"
                  className="exp-photo-card-img"
                  loading="lazy"
                  draggable={false}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/images/home-hero.webp';
                  }}
                />
                <div className="exp-photo-card-overlay">
                  <span className="exp-photo-zoom-pill">
                    <Maximize2 size={14} />
                    <span>View</span>
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Fullscreen Interactive Lightbox Modal */}
      <AnimatePresence>
        {lightbox.isOpen && (
          <motion.div
            className="exp-lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeLightbox}
          >
            {/* Top Bar Controls */}
            <div className="exp-lightbox-top-bar" onClick={(e) => e.stopPropagation()}>
              <span className="exp-lightbox-counter">
                {lightbox.index + 1} / {images.length}
              </span>

              <button
                type="button"
                className="exp-lightbox-tool-btn"
                onClick={() => setLightbox(prev => ({ ...prev, zoom: prev.zoom === 1 ? 1.5 : 1 }))}
                aria-label={lightbox.zoom === 1 ? 'Zoom in' : 'Zoom out'}
              >
                {lightbox.zoom === 1 ? <ZoomIn size={18} /> : <ZoomOut size={18} />}
              </button>

              <button
                type="button"
                className="exp-lightbox-tool-btn exp-lightbox-close"
                onClick={closeLightbox}
                aria-label="Close photo preview"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Image Display */}
            <div className="exp-lightbox-stage" onClick={(e) => e.stopPropagation()}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={lightbox.index}
                  className="exp-lightbox-img-wrapper"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{
                    opacity: 1,
                    scale: lightbox.zoom,
                    transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
                  }}
                  exit={{ opacity: 0, scale: 0.95 }}
                >
                  <img
                    src={images[lightbox.index]}
                    alt={`${title} - Photo ${lightbox.index + 1}`}
                    className="exp-lightbox-img"
                    style={{
                      cursor: lightbox.zoom > 1 ? 'zoom-out' : 'zoom-in'
                    }}
                    onClick={() => setLightbox(prev => ({ ...prev, zoom: prev.zoom === 1 ? 1.5 : 1 }))}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Previous Photo Button */}
            {images.length > 1 && (
              <button
                type="button"
                className="exp-lightbox-nav-btn exp-lightbox-nav-left"
                onClick={(e) => {
                  e.stopPropagation();
                  prevPhoto();
                }}
                aria-label="Previous photo"
              >
                <ChevronLeft size={24} />
              </button>
            )}

            {/* Next Photo Button */}
            {images.length > 1 && (
              <button
                type="button"
                className="exp-lightbox-nav-btn exp-lightbox-nav-right"
                onClick={(e) => {
                  e.stopPropagation();
                  nextPhoto();
                }}
                aria-label="Next photo"
              >
                <ChevronRight size={24} />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ExperiencePhotoSlider;
