import { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, CheckCircle, Loader, Sparkles, MessageCircle } from 'lucide-react';
import { useLenis } from 'lenis/react';
import { submitInquiry } from '../../services/contactService';
import Turnstile from './Turnstile';
import './ConsultationPopup.css';

const EXCLUDED_ROUTES = [
  '/plan-journey',
  '/contact',
  '/privacy-policy',
  '/terms-and-conditions',
  '/payment-policy',
];

const DIAL_CODES = [
  { code: '+91', label: 'IN +91', country: 'India' },
  { code: '+1', label: 'US +1', country: 'United States / Canada' },
  { code: '+44', label: 'UK +44', country: 'United Kingdom' },
  { code: '+61', label: 'AU +61', country: 'Australia' },
  { code: '+81', label: 'JP +81', country: 'Japan' },
  { code: '+971', label: 'AE +971', country: 'UAE' },
  { code: '+65', label: 'SG +65', country: 'Singapore' },
  { code: '+49', label: 'DE +49', country: 'Germany' },
  { code: '+33', label: 'FR +33', country: 'France' },
  { code: '+41', label: 'CH +41', country: 'Switzerland' },
  { code: '+64', label: 'NZ +64', country: 'New Zealand' },
];

const SCROLL_THRESHOLD_PX = 60;
const SCROLL_DELAY_MS = 5000;
const DISMISSED_KEY = 'dune_popup_dismissed';
const SUBMITTED_KEY = 'dune_popup_submitted';

function getPageContextLabel(pathname) {
  if (pathname.startsWith('/destination/')) {
    const city = pathname.replace('/destination/', '').replace(/-/g, ' ');
    return `${city.charAt(0).toUpperCase()}${city.slice(1)}`;
  }
  if (pathname.startsWith('/experience/')) {
    return pathname.replace('/experience/', '').replace(/-/g, ' ');
  }
  return pathname === '/' ? 'Home' : pathname.replace(/^\//, '').replace(/-/g, ' ');
}

const ConsultationPopup = ({ isAppLoading }) => {
  const location = useLocation();
  const lenis = useLenis();

  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [dialCode, setDialCode] = useState('+91');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState(null);

  const timerRef = useRef(null);
  const scrollStartedRef = useRef(false);

  const isExcludedRoute = EXCLUDED_ROUTES.some((route) =>
    location.pathname.startsWith(route)
  );

  const showModal = isOpen && !isExcludedRoute;

  // Allow manual trigger via window for testing or footer CTA if desired
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    window.openDuneConsultationPopup = () => setIsOpen(true);
    return () => {
      delete window.openDuneConsultationPopup;
    };
  }, []);

  // Auto-open 5 seconds after visitor begins scrolling on eligible routes (once per session)
  useEffect(() => {
    if (isAppLoading || isExcludedRoute || isOpen || isSubmitted) {
      return undefined;
    }

    try {
      if (
        sessionStorage.getItem(DISMISSED_KEY) === 'true' ||
        sessionStorage.getItem(SUBMITTED_KEY) === 'true'
      ) {
        return undefined;
      }
    } catch {
      // Ignore private browsing restrictions
    }

    const startFiveSecondTimer = () => {
      if (scrollStartedRef.current) return;
      scrollStartedRef.current = true;
      timerRef.current = setTimeout(() => {
        setIsOpen(true);
      }, SCROLL_DELAY_MS);
    };

    const handleScroll = () => {
      if (window.scrollY > SCROLL_THRESHOLD_PX) {
        startFiveSecondTimer();
      }
    };

    // Also handle visitors navigating back with scroll offset
    if (window.scrollY > SCROLL_THRESHOLD_PX) {
      startFiveSecondTimer();
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      scrollStartedRef.current = false;
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isAppLoading, isExcludedRoute, isOpen, isSubmitted, location.pathname]);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    try {
      sessionStorage.setItem(DISMISSED_KEY, 'true');
    } catch {
      // Ignore private browsing restrictions
    }
  }, []);

  // Lock page scroll and bind Escape key while modal is open
  useEffect(() => {
    if (!showModal) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    lenis?.stop();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      lenis?.start();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [showModal, lenis, handleClose]);

  const validate = () => {
    const nextErrors = {};
    if (!name.trim()) {
      nextErrors.name = 'Please enter your full name';
    }
    if (!email.trim()) {
      nextErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address';
    }
    const cleanPhone = phone.replace(/[^\d]/g, '');
    if (!cleanPhone || cleanPhone.length < 6 || cleanPhone.length > 14) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    setIsSubmitting(true);
    const dialMeta = DIAL_CODES.find((d) => d.code === dialCode);
    const contextLabel = getPageContextLabel(location.pathname);

    try {
      const result = await submitInquiry(
        {
          name: name.trim(),
          email: email.trim(),
          country: dialMeta?.country || 'International',
          whatsapp: `${dialCode} ${phone.trim()}`,
          destinations: [`Quick Consultation (${contextLabel})`],
          notes: `Submitted via 5-second consultation popup on ${location.pathname}`,
          consent: true,
        },
        turnstileToken
      );

      if (result.status === 'success' || result.status === 'duplicate') {
        setIsSubmitted(true);
        try {
          sessionStorage.setItem(SUBMITTED_KEY, 'true');
        } catch {
          // Ignore storage error
        }
      } else if (result.httpStatus === 429) {
        setSubmitError('Too many requests. Please wait a minute or chat with us on WhatsApp.');
      } else {
        setSubmitError(result.message || 'Could not send right now. Please try WhatsApp below.');
      }
    } catch {
      setSubmitError('Network error while sending. Please try again or reach us via WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {showModal && (
        <motion.div
          className="consultation-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="consultation-popup-title"
        >
          <motion.div
            className="consultation-card"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="consultation-top-row">
              <span className="consultation-pill">Personalized consultation</span>
              <button
                type="button"
                className="consultation-close"
                onClick={handleClose}
                aria-label="Close consultation form"
              >
                <X size={18} />
              </button>
            </div>

            {isSubmitted ? (
              <div className="consultation-success">
                <span className="consultation-success-icon" aria-hidden="true">
                  <CheckCircle size={52} />
                </span>
                <h3>Proposal Request Received</h3>
                <p>
                  Thank you, {name.trim() || 'Explorer'}. Our Jaipur destination specialists are preparing your tailored Rajasthan itinerary and will reach out within 24 hours.
                </p>
                <div className="consultation-success-actions">
                  <a
                    href={`https://wa.me/916375060566?text=${encodeURIComponent(
                      `Hello Dune Explorer! I just requested a Rajasthan trip consultation (${name.trim()}).`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="consultation-whatsapp-link"
                  >
                    <MessageCircle size={17} aria-hidden="true" />
                    <span>Chat on WhatsApp Now</span>
                  </a>
                  <button
                    type="button"
                    className="consultation-submit-btn"
                    onClick={handleClose}
                  >
                    Continue Exploring
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h2 id="consultation-popup-title" className="consultation-heading">
                  Get your dream trip planned by experts
                </h2>
                <p className="consultation-sub">
                  Receive a personalized Rajasthan itinerary and 1-on-1 consultation with our Jaipur travel specialists.
                </p>

                <form className="consultation-form" onSubmit={handleSubmit} noValidate>
                  <div className="consultation-field">
                    <input
                      type="text"
                      name="name"
                      aria-label="Full name"
                      placeholder="Enter your full name"
                      className="consultation-input"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                      }}
                    />
                    {errors.name && (
                      <span className="consultation-error" role="alert">{errors.name}</span>
                    )}
                  </div>

                  <div className="consultation-field">
                    <input
                      type="email"
                      name="email"
                      aria-label="Email address"
                      placeholder="Enter your email address"
                      className="consultation-input"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                      }}
                    />
                    {errors.email && (
                      <span className="consultation-error" role="alert">{errors.email}</span>
                    )}
                  </div>

                  <div className="consultation-field">
                    <div className="consultation-phone-group">
                      <select
                        aria-label="Country dial code"
                        className="consultation-code-select"
                        value={dialCode}
                        onChange={(e) => setDialCode(e.target.value)}
                      >
                        {DIAL_CODES.map((d) => (
                          <option key={`${d.label}-${d.code}`} value={d.code}>
                            {d.label}
                          </option>
                        ))}
                      </select>
                      <input
                        type="tel"
                        name="phone"
                        aria-label="Phone or WhatsApp number"
                        placeholder="Phone or WhatsApp number"
                        className="consultation-phone-input"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                        }}
                      />
                    </div>
                    {errors.phone && (
                      <span className="consultation-error" role="alert">{errors.phone}</span>
                    )}
                  </div>

                  <Turnstile
                    onToken={(token) => {
                      setTurnstileToken(token);
                      setSubmitError('');
                    }}
                    onError={() => {
                      setTurnstileToken(null);
                      setSubmitError('Security check unavailable. Please try again.');
                    }}
                  />

                  {submitError && (
                    <span className="consultation-error" role="alert">{submitError}</span>
                  )}

                  <button
                    type="submit"
                    className="consultation-submit-btn"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader size={16} className="consultation-spin" aria-hidden="true" />
                        <span>Submitting…</span>
                      </>
                    ) : (
                      <span>Submit</span>
                    )}
                  </button>
                </form>

                <div className="consultation-footer-note">
                  <div className="consultation-footer-guarantee">
                    <Sparkles size={13} aria-hidden="true" />
                    <span>Tailored Rajasthan Itineraries in 24 Hours</span>
                  </div>
                  <Link
                    to="/privacy-policy"
                    className="consultation-privacy-link"
                    onClick={handleClose}
                  >
                    Privacy policy
                  </Link>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ConsultationPopup;
