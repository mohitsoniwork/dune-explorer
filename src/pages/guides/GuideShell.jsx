import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowRight, Clock, Calendar, MessageCircle } from 'lucide-react';
import { usePageMeta } from '../../hooks/usePageMeta';
import { getRouteMeta } from '../../data/routeMeta';
import { getGuideMeta, formatGuideDate } from '../../data/guideAuthors';
import './GuidePages.css';

/**
 * Shared editorial layout shell for Dune Explorer luxury travel guides.
 */
const GuideShell = ({
  routeKey,
  heroImage,
  heroAlt,
  title,
  subtitle,
  breadcrumbLabel,
  readTime,
  editionLabel,
  faqTitle = 'Frequently Asked Questions',
  faqs = [],
  sidebarCtaTitle,
  sidebarCtaText,
  sidebarCtaButton,
  whatsappMessage,
  whatsappLabel,
  sidebarCards = [],
  relatedHeading = 'More Rajasthan Luxury Tour Packages & Guides',
  relatedCards = [],
  children,
}) => {
  usePageMeta(getRouteMeta(routeKey));
  const guideMeta = getGuideMeta(routeKey);
  const updatedText = guideMeta ? `Updated ${formatGuideDate(guideMeta.dateModified)}` : editionLabel;

  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const toggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <div className="guide-page">
      <header className="guide-hero">
        <img
          src={heroImage}
          alt={heroAlt}
          width="1500"
          height="1000"
          fetchPriority="high"
          className="guide-hero-img"
        />
        <div className="guide-hero-overlay"></div>
        <motion.div
          className="guide-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <h1>{title}</h1>
          <p className="guide-hero-sub">{subtitle}</p>
        </motion.div>
      </header>

      <div className="guide-meta-strip">
        <div className="container guide-meta-inner">
          <div className="guide-breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/guides">Guides</Link>
            <span>/</span>
            <span>{breadcrumbLabel}</span>
          </div>
          <div className="guide-meta-info">
            <span>
              <Clock size={15} style={{ verticalAlign: 'middle', marginRight: 4 }} /> {readTime}
            </span>
            <span>
              <Calendar size={15} style={{ verticalAlign: 'middle', marginRight: 4 }} /> {updatedText}
            </span>
          </div>
        </div>
      </div>

      <section className="guide-content-section">
        <div className="container">
          <div className="guide-layout">
            <article className="guide-article">
              {children}

              {faqs.length > 0 && (
                <div className="guide-faq-section">
                  <h2>{faqTitle}</h2>
                  <div style={{ marginTop: '1.5rem' }}>
                    {faqs.map((faq, idx) => {
                      const isOpen = openFaq === idx;
                      return (
                        <div key={faq.q} className={`guide-faq-item ${isOpen ? 'open' : ''}`}>
                          <button
                            type="button"
                            className="guide-faq-question"
                            onClick={() => toggleFaq(idx)}
                            aria-expanded={isOpen}
                          >
                            <span>{faq.q}</span>
                            <ChevronDown size={20} className="guide-faq-icon" />
                          </button>
                          <AnimatePresence>
                            {isOpen && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.3 }}
                                className="guide-faq-answer"
                              >
                                <p>{faq.a}</p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </article>

            <aside className="guide-sidebar">
              <div className="sidebar-card cta-card">
                <h3>{sidebarCtaTitle}</h3>
                <p>{sidebarCtaText}</p>
                <Link to="/plan-journey" className="btn btn-primary sidebar-cta-btn">
                  {sidebarCtaButton}
                </Link>
                <a
                  href={`https://wa.me/919950620566?text=${encodeURIComponent(whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sidebar-whatsapp-btn"
                >
                  <MessageCircle size={17} /> {whatsappLabel}
                </a>
              </div>

              {sidebarCards.map((card) => (
                <div key={card.to} className="sidebar-card">
                  <h4 style={{ fontFamily: 'var(--font-heading)', marginTop: 0, marginBottom: '0.4rem' }}>
                    {card.title}
                  </h4>
                  <p style={{ fontSize: '0.88rem', color: 'var(--color-text-dim)', marginBottom: '1rem' }}>
                    {card.desc}
                  </p>
                  <Link
                    to={card.to}
                    style={{
                      color: 'var(--color-sand)',
                      fontWeight: 600,
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                    }}
                  >
                    {card.linkText} <ArrowRight size={15} />
                  </Link>
                </div>
              ))}
            </aside>
          </div>
        </div>
      </section>

      {relatedCards.length > 0 && (
        <section className="related-guides-section">
          <div className="container">
            <h2 style={{ textAlign: 'center', fontSize: 'clamp(1.8rem, 3vw, 2.4rem)' }}>
              {relatedHeading}
            </h2>
            <div className="related-guides-grid">
              {relatedCards.map((card) => (
                <Link key={card.to} to={card.to} className="related-card">
                  <img
                    src={card.image}
                    alt={card.alt}
                    width="640"
                    height="420"
                    loading="lazy"
                    className="related-card-img"
                  />
                  <div className="related-card-body">
                    <h3 className="related-card-title">{card.title}</h3>
                    <span className="related-card-tag">{card.tag}</span>
                    <p className="related-card-desc">{card.desc}</p>
                    <span className="related-card-link">
                      {card.cta || 'Read Guide'} <ArrowRight size={15} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default GuideShell;
