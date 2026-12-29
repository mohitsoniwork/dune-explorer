import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const CONTACT_KEY = 0x5a;
const ENCODED_WA = [99, 107, 99, 99, 111, 106, 108, 104, 106, 111, 108, 108];

const decodeContact = (bytes) => String.fromCharCode(...bytes.map((b) => b ^ CONTACT_KEY));

const InstagramIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const WhatsAppIcon = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="11" fill="#25D366" />
    <path
      d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"
      fill="#ffffff"
    />
  </svg>
);

const Footer = () => {
  useEffect(() => {
    const widgetUrls = [
      {
        key: '883',
        src: 'https://www.tripadvisor.com/WidgetEmbed-rated?lang=en_US&locationId=34884828&display_version=2&uniq=883',
      },
      {
        key: '644',
        src: 'https://www.tripadvisor.com/WidgetEmbed-socialButtonIcon?lang=en_US&locationId=34884828&color=green&size=rect&display_version=2&uniq=644',
      },
    ];

    const injectWidgets = () => {
      widgetUrls.forEach(({ key, src }) => {
        const existing = document.querySelector(`script[data-ta-embed="${key}"]`);
        if (existing) existing.remove();

        const embedScript = document.createElement('script');
        embedScript.async = true;
        embedScript.src = src;
        embedScript.setAttribute('data-ta-embed', key);
        embedScript.onload = () => {
          if (document.readyState === 'complete' && typeof window.taValidate === 'function') {
            try {
              window.taValidate();
              window.taValIndex = 0;
            } catch {
              // Ignore widget re-init errors
            }
          }
        };
        document.body.appendChild(embedScript);
      });
    };

    const runTimer = setTimeout(injectWidgets, 0);
    return () => clearTimeout(runTimer);
  }, []);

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
              data-tooltip="Instagram"
              className="footer-social-tooltip"
            >
              <InstagramIcon />
            </a>
            <div className="footer-social-tooltip" data-tooltip="TripAdvisor">
              <div id="TA_socialButtonIcon644" className="TA_socialButtonIcon">
                <ul id="whX70PZgiO" className="TA_links YjcTYXmwESV">
                  <li id="UHlzzEHrwr" className="pHzzeyA">
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="TripAdvisor"
                      href="https://www.tripadvisor.com/Attraction_Review-g304555-d34884828-Reviews-Dune_Explorer-Jaipur_Jaipur_District_Rajasthan.html"
                    >
                      <img
                        src="https://static.tacdn.com/img2/brand_refresh/Tripadvisor_logomark.svg"
                        alt="TripAdvisor"
                        width="20"
                        height="20"
                      />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <a
              href="https://tourist.com/p/130271"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Tourist.com"
              data-tooltip="Tourist.com"
              className="footer-tourist-social-link footer-social-tooltip"
            >
              <img
                src="https://badge.tourist.com/img/badges/tourist-social-dark.svg"
                width="44"
                height="44"
                alt="Tourist Friendly – verified partner on Tourist.com"
                className="footer-tourist-social-img"
              />
            </a>
            <button
              type="button"
              className="footer-social-wa-btn footer-social-tooltip"
              onClick={handleWhatsAppClick}
              aria-label="WhatsApp"
              data-tooltip="WhatsApp"
            >
              <WhatsAppIcon />
            </button>
          </div>
          <div className="footer-badges">
            <div className="footer-tripadvisor-badge">
              <div id="TA_rated883" className="TA_rated">
                <ul id="fwLYIhEFGclE" className="TA_links EZq958">
                  <li id="QrFARfIBkW0a" className="Pxsu0It">
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href="https://www.tripadvisor.com/Attraction_Review-g304555-d34884828-Reviews-Dune_Explorer-Jaipur_Jaipur_District_Rajasthan.html"
                    >
                      <img
                        src="https://www.tripadvisor.com/img/cdsi/img2/badges/ollie-11424-2.gif"
                        alt="TripAdvisor"
                        width="37"
                        height="22"
                      />
                    </a>
                  </li>
                </ul>
              </div>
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
        </div>

        <div className="footer-links">
          <div className="footer-column footer-column-explore">
            <h3>Explore</h3>
            <Link to="/destinations">Destinations</Link>
            <Link to="/experiences">Experiences</Link>
            <Link to="/stories">Stories</Link>
            <Link to="/guides">Travel Guides</Link>
            <Link to="/gallery">Photo Gallery</Link>
            <Link to="/about">About Us</Link>
            <Link to="/plan-journey">Plan Your Journey</Link>
          </div>
          <div className="footer-column footer-column-destinations">
            <h3>Destinations</h3>
            <div className="footer-destinations-list">
              <Link to="/destination/jaipur">Jaipur Tours</Link>
              <Link to="/destination/udaipur">Udaipur Tours</Link>
              <Link to="/destination/jodhpur">Jodhpur Tours</Link>
              <Link to="/destination/jaisalmer">Jaisalmer Desert</Link>
              <Link to="/destination/ranthambore">Ranthambore Safari</Link>
              <Link to="/destination/pushkar">Pushkar Oasis</Link>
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
            <a href="mailto:info@duneexplorer.com" className="footer-contact-link">
              info@duneexplorer.com
            </a>
          </p>
          <p className="footer-contact-row">
            <span>Phone:</span>{' '}
            <a href="tel:+919950620566" className="footer-contact-link">
              +91 99506 20566
            </a>
          </p>
          <p className="footer-contact-row">
            <span>WhatsApp:</span>{' '}
            <a href="https://wa.me/919950620566" target="_blank" rel="noopener noreferrer" className="footer-contact-link">
              +91 99506 20566
            </a>
          </p>
          <p className="footer-contact-row">
            <span>Based in:</span> <span>Jaipur, Rajasthan, India</span>
          </p>
        </div>
      </div>
      <nav className="container footer-guides-spread" aria-label="Rajasthan Tour Packages and Travel Guides">
        <Link to="/guides">Rajasthan Tour Packages &amp; Guides</Link>
        <Link to="/7-day-rajasthan-luxury-tour">7-Day Luxury Rajasthan Tour Package</Link>
        <Link to="/10-day-luxury-rajasthan-itinerary">10-Day Luxury Rajasthan Itinerary</Link>
        <Link to="/14-day-grand-rajasthan-luxury-itinerary">14-Day Grand Rajasthan Tour Package</Link>
        <Link to="/golden-triangle-with-rajasthan-luxury-tour">Golden Triangle With Rajasthan Tour</Link>
        <Link to="/luxury-jaisalmer-desert-camps">Luxury Desert Camp in Jaisalmer</Link>
        <Link to="/rajasthan-palace-hotel-itinerary">Best Palace Hotels in Rajasthan</Link>
        <Link to="/jawai-leopard-safari-rajasthan">Jawai Leopard Safari vs Ranthambore</Link>
        <Link to="/luxury-ranthambore-tiger-safari">Luxury Ranthambore Tiger Safari</Link>
        <Link to="/rajasthan-luxury-honeymoon">Rajasthan Luxury Honeymoon Tour</Link>
        <Link to="/palace-on-wheels-vs-royal-rajasthan">Palace on Wheels vs Royal Rajasthan</Link>
        <Link to="/private-rajasthan-tour-driver-guide">Private Rajasthan Driver &amp; Guide</Link>
        <Link to="/rajasthan-private-driver-safety-tipping-guide">Rajasthan Safety, Scams &amp; Tipping</Link>
        <Link to="/luxury-rajasthan-tour-cost">Luxury Rajasthan Tour Cost</Link>
        <Link to="/best-time-to-visit-rajasthan">Best Time to Visit Rajasthan</Link>
        <Link to="/luxury-rajasthan-tour-packages-usa">Rajasthan Tour Packages USA</Link>
        <Link to="/luxury-rajasthan-tour-packages-uk">Rajasthan Tour Packages UK</Link>
        <Link to="/luxury-rajasthan-tour-packages-australia">Rajasthan Tours Australia</Link>
        <Link to="/luxury-rajasthan-tour-packages-japan">Rajasthan Tours Japan</Link>
        <Link to="/visit-india-for-a-week">Visit India for a Week</Link>
        <Link to="/india-evisa-guide-for-tourists">India e-Visa Guide</Link>
        <Link to="/jaipur-vs-udaipur-vs-jodhpur">Jaipur vs Udaipur vs Jodhpur</Link>
        <Link to="/rajasthan-festivals-calendar">Rajasthan Festivals Calendar</Link>
        <Link to="/jaipur-to-ranthambore-travel-guide">Jaipur to Ranthambore Guide</Link>
      </nav>
      <div className="footer-bottom text-center">
        <p>&copy; {new Date().getFullYear()} Dune Explorer. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
