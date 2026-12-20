import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Lock } from 'lucide-react';
import './Footer.css';

const CONTACT_KEY = 0x5a;
const ENCODED_EMAIL = [51, 52, 60, 53, 26, 62, 47, 52, 63, 63, 34, 42, 54, 53, 40, 63, 40, 116, 57, 53, 55];
const ENCODED_PHONE = [113, 99, 107, 122, 108, 105, 109, 111, 106, 122, 108, 106, 111, 108, 108];
const ENCODED_WA = [99, 107, 108, 105, 109, 111, 106, 108, 106, 111, 108, 108];

const decodeContact = (bytes) => String.fromCharCode(...bytes.map((b) => b ^ CONTACT_KEY));

const InstagramIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const Footer = () => {
  const [revealedEmail, setRevealedEmail] = useState(null);
  const [revealedPhone, setRevealedPhone] = useState(null);

  const handleRevealEmail = () => {
    setRevealedEmail(decodeContact(ENCODED_EMAIL));
  };

  const handleRevealPhone = () => {
    setRevealedPhone(decodeContact(ENCODED_PHONE));
  };

  const handleWhatsAppClick = () => {
    const waNumber = decodeContact(ENCODED_WA);
    window.open(`https://wa.me/${waNumber}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <div className="footer-logo-box">
            <img src="/logo.png" alt="Dune Explorer" width="157" height="180" className="footer-logo-img" />
          </div>
          <div className="footer-socials">
            <a
              href="https://www.instagram.com/dune_explorer_/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <InstagramIcon />
            </a>
          </div>
          <a
            href="https://tourist.com/p/130271?s=website"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-tourist-badge"
          >
            <img
              src="https://badge.tourist.com/badge/130271.svg?variant=offer&theme=dark&msg=discount&lang=en&v=2"
              width="280"
              height="84"
              alt="Tourist Friendly – special offers for Tourist Card holders"
            />
          </a>
        </div>

        <div className="footer-links">
          <div className="footer-column footer-column-explore">
            <h3>Explore</h3>
            <Link to="/destinations">Destinations</Link>
            <Link to="/experiences">Experiences</Link>
            <Link to="/about">About Us</Link>
            <Link to="/plan-journey">Plan Your Journey</Link>
          </div>
          <div className="footer-column footer-column-guides">
            <h3>Guides</h3>
            <div className="footer-guides-grid">
              <Link to="/guides">All Travel Guides Hub</Link>
              <Link to="/luxury-rajasthan-tour-packages-usa">US Tour Packages</Link>
              <Link to="/luxury-rajasthan-tour-packages-uk">UK Tour Packages</Link>
              <Link to="/luxury-rajasthan-tour-packages-australia">Australia Packages</Link>
              <Link to="/luxury-rajasthan-tour-packages-japan">Japan Packages</Link>
              <Link to="/10-day-luxury-rajasthan-itinerary">10-Day Luxury Route</Link>
              <Link to="/rajasthan-palace-hotel-itinerary">Palace Hotels Guide</Link>
              <Link to="/luxury-jaisalmer-desert-camps">Desert Camps Guide</Link>
              <Link to="/luxury-ranthambore-tiger-safari">Tiger Safari Guide</Link>
              <Link to="/rajasthan-luxury-honeymoon">Honeymoon Tours</Link>
              <Link to="/palace-on-wheels-vs-royal-rajasthan">Luxury Trains Guide</Link>
              <Link to="/private-rajasthan-tour-driver-guide">Driver &amp; Guide Info</Link>
              <Link to="/luxury-rajasthan-tour-cost">Tour Cost Guide</Link>
              <Link to="/best-time-to-visit-rajasthan">Best Time to Visit</Link>
            </div>
          </div>
          <div className="footer-column footer-column-support">
            <h3>Support</h3>
            <Link to="/contact">Contact Us</Link>
            <Link to="/faq">FAQ</Link>
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
            <Link to="/payment-policy">Payment Policy</Link>
          </div>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p className="footer-contact-row">
            <span>Email:</span>{' '}
            {revealedEmail ? (
              <a href={`mailto:${revealedEmail}`} className="footer-contact-link">
                {revealedEmail}
              </a>
            ) : (
              <button
                type="button"
                className="footer-reveal-btn"
                onClick={handleRevealEmail}
                aria-label="Reveal protected email address"
              >
                <Lock size={13} aria-hidden="true" /> Click to reveal
              </button>
            )}
          </p>
          <p className="footer-contact-row">
            <span>Phone:</span>{' '}
            {revealedPhone ? (
              <a href={`tel:${revealedPhone.replace(/\s+/g, '')}`} className="footer-contact-link">
                {revealedPhone}
              </a>
            ) : (
              <button
                type="button"
                className="footer-reveal-btn"
                onClick={handleRevealPhone}
                aria-label="Reveal protected phone number"
              >
                <Lock size={13} aria-hidden="true" /> Click to reveal
              </button>
            )}
          </p>
          <button
            type="button"
            className="btn whatsapp-btn"
            onClick={handleWhatsAppClick}
          >
            <MessageCircle size={18} aria-hidden="true" /> Chat on WhatsApp
          </button>
        </div>
      </div>
      <div className="footer-bottom text-center">
        <p>&copy; {new Date().getFullYear()} Dune Explorer. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
