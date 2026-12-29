import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Car,
  MapPin,
  Calendar,
  ArrowRight,
  MessageCircle,
  ShieldCheck,
  Star
} from 'lucide-react';
import { destinationsList } from '../data/destinations';
import { usePageMeta } from '../hooks/usePageMeta';
import { getRouteMeta } from '../data/routeMeta';
import AutoImageSlider from '../components/ui/AutoImageSlider';
import ExperiencePhotoSlider from '../components/common/ExperiencePhotoSlider';
import './DestinationDetail.css';

const destinationGuideMap = {
  jaipur: { to: '/rajasthan-palace-hotel-itinerary', label: 'Compare Jaipur Palace Hotels' },
  udaipur: { to: '/rajasthan-palace-hotel-itinerary', label: 'Compare Udaipur Palace Hotels' },
  jodhpur: { to: '/10-day-luxury-rajasthan-itinerary', label: 'See Jodhpur in 10-Day Route' },
  jaisalmer: { to: '/luxury-jaisalmer-desert-camps', label: 'Compare Jaisalmer Desert Camps' },
  ranthambore: { to: '/luxury-ranthambore-tiger-safari', label: 'Read Ranthambore Safari Guide' },
  pushkar: { to: '/best-time-to-visit-rajasthan', label: 'Check Pushkar Fair Season Dates' },
};

const DestinationDetail = () => {
  const { id } = useParams();
  const destination = destinationsList.find(d => d.id.toLowerCase() === (id || '').toLowerCase());
  const destinationMeta = destination ? getRouteMeta(`destination/${destination.id.toLowerCase()}`) : null;
  const companionGuide = destination ? destinationGuideMap[destination.id.toLowerCase()] : null;

  usePageMeta({
    title: destinationMeta?.title || (destination
      ? `${destination.name} Tour & Luxury Itinerary | Dune Explorer`
      : 'Destination | Dune Explorer'),
    description: destinationMeta?.description || (destination
      ? `${destination.name} luxury itinerary, curated palace hotel stays, private chauffeur transportation, and bespoke travel by Dune Explorer.`
      : 'Rajasthan Destination Travel Guide.'),
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!destination) {
    return (
      <div className="dest-detail-page">
        <div className="container" style={{ padding: '8rem 1rem', textAlign: 'center' }}>
          <h1>Destination Not Found</h1>
          <p>The destination you are looking for is currently being updated or does not exist.</p>
          <Link to="/destinations" className="btn btn-primary" style={{ marginTop: '2rem' }}>
            Back to Destinations
          </Link>
        </div>
      </div>
    );
  }

  const whatsappMessage = encodeURIComponent(
    `Hello Dune Explorer! I am interested in planning a luxury travel itinerary for ${destination.name}. Could you please share more details?`
  );

  return (
    <div className="dest-detail-page">
      {/* Hero Header */}
      <header className="dest-detail-hero">
        <AutoImageSlider
          images={destination.images}
          alt={destination.name}
          className="dest-detail-hero-slider"
        />
        <div className="dest-detail-hero-overlay"></div>
        <motion.div
          className="dest-detail-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <span className="dest-detail-badge">{destination.subtitle}</span>
          <h1>{destination.name}</h1>
          <p className="dest-detail-tagline">{destination.heroSubtitle || destination.description}</p>
          <div className="dest-detail-meta">
            <span className="dest-detail-duration">
              <Calendar size={15} />
              <span>Recommended Duration: {destination.duration}</span>
            </span>
          </div>
        </motion.div>
      </header>

      {/* Photo Slider Over Boundary */}
      <ExperiencePhotoSlider images={destination.images} title={destination.name} />

      {/* Main Content Area */}
      <div className="dest-detail-main">
        <div className="container">

          {/* Section 1: Royal History & Travel Philosophy */}
          <section className="dest-section dest-history-section">
            <motion.div
              className="dest-section-header"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="dest-section-eyebrow">ROYAL HERITAGE & LORE</span>
              <h2>History & How We Craft Your {destination.name} Travel</h2>
            </motion.div>

            <motion.div
              className="dest-card dest-history-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              {(destination.history || [destination.description]).map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </motion.div>
          </section>

          {/* Section 2: Curated Day-by-Day Itinerary */}
          {destination.itinerary && destination.itinerary.length > 0 && (
            <section className="dest-section dest-itinerary-section">
              <motion.div
                className="dest-section-header"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="dest-section-eyebrow">CURATED ITINERARY</span>
                <h2>The Signature {destination.name} Itinerary</h2>
                <p className="dest-section-sub">
                  A balanced sequence of private guided discoveries, scenic leisure, and atmospheric evening dining.
                </p>
              </motion.div>

              <div className="dest-cards-grid">
                {destination.itinerary.map((item, idx) => (
                  <motion.div
                    className="dest-card dest-itinerary-card"
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                  >
                    <div className="dest-itinerary-card-header">
                      <span className="dest-itinerary-day-label">{item.day}</span>
                      <h3>{item.title}</h3>
                    </div>
                    <div className="dest-itinerary-timeline">
                      <div className="timeline-segment">
                        <span className="timeline-time">Morning</span>
                        <p>{item.morning}</p>
                      </div>
                      <div className="timeline-segment">
                        <span className="timeline-time">Afternoon</span>
                        <p>{item.afternoon}</p>
                      </div>
                      {item.evening && (
                        <div className="timeline-segment">
                          <span className="timeline-time">Evening</span>
                          <p>{item.evening}</p>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>
          )}

          {/* Section 3: Luxury & Palace Hotels (Where You Stay) */}
          {destination.luxuryHotels && destination.luxuryHotels.length > 0 && (
            <section className="dest-section dest-hotels-section">
              <motion.div
                className="dest-section-header"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="dest-section-eyebrow">WHERE YOU STAY</span>
                <h2>Handpicked Palace & Boutique Stays in {destination.name}</h2>
                <p className="dest-section-sub">
                  Selected for authentic royal architecture, impeccable butler service, and private atmosphere.
                </p>
              </motion.div>

              <div className="dest-cards-grid">
                {destination.luxuryHotels.map((hotel, idx) => (
                  <motion.div
                    className="dest-card dest-hotel-card"
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                  >
                    <span className="dest-hotel-tag">{hotel.tag}</span>
                    <h3>{hotel.name}</h3>
                    <p className="dest-hotel-desc">{hotel.description}</p>
                    <ul className="dest-hotel-highlights-list">
                      {hotel.features.map((feat, fIdx) => (
                        <li key={fIdx}>
                          <span className="dest-bullet">✦</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </section>
          )}

          {/* Section 4: Transportation Logistics */}
          {destination.transportation && (
            <section className="dest-section dest-transport-section">
              <motion.div
                className="dest-section-header"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="dest-section-eyebrow">PRIVATE CHAUFFEUR SERVICE</span>
                <h2>Private Chauffeur & Luxury Transportation</h2>
                <p className="dest-section-sub">
                  Every mile is managed by Dune Explorer with dedication, discretion, and total comfort.
                </p>
              </motion.div>

              <div className="dest-transport-grid">
                <motion.div 
                  className="dest-card dest-transport-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <div className="dest-transport-icon-box">
                    <Car size={22} />
                  </div>
                  <h3>The Dedicated Fleet</h3>
                  <p>{destination.transportation.fleet}</p>
                </motion.div>

                <motion.div 
                  className="dest-card dest-transport-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                >
                  <div className="dest-transport-icon-box">
                    <ShieldCheck size={22} />
                  </div>
                  <h3>Professional Royal Chauffeur</h3>
                  <p>{destination.transportation.chauffeur}</p>
                </motion.div>

                <motion.div 
                  className="dest-card dest-transport-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="dest-transport-icon-box">
                    <MapPin size={22} />
                  </div>
                  <h3>VIP Airport & Station Transfers</h3>
                  <p>{destination.transportation.transfers}</p>
                </motion.div>

                <motion.div 
                  className="dest-card dest-transport-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                >
                  <div className="dest-transport-icon-box">
                    <Star size={22} />
                  </div>
                  <h3>In-Cabin Amenities</h3>
                  <p>{destination.transportation.comfort}</p>
                </motion.div>
              </div>
            </section>
          )}

          {/* Section 5: Bespoke Luxury We Provide */}
          {destination.bespokeLuxury && destination.bespokeLuxury.length > 0 && (
            <section className="dest-section dest-privileges-section">
              <motion.div
                className="dest-section-header"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="dest-section-eyebrow">BESPOKE PRIVILEGES</span>
                <h2>The Luxury We Provide in {destination.name}</h2>
                <p className="dest-section-sub">
                  Experiences rarely accessible to the general public, curated exclusively for our guests.
                </p>
              </motion.div>

              <div className="dest-cards-grid">
                {destination.bespokeLuxury.map((item, idx) => (
                  <motion.div
                    className="dest-card dest-privilege-card"
                    key={idx}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                  >
                    <div className="dest-bullet-gold">✦</div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </section>
          )}

          {/* Section 6: Traveler Favorites & Uniqueness */}
          <section className="dest-section dest-unique-section">
            <div className="dest-unique-grid">
              {destination.uniqueness && (
                <motion.div
                  className="dest-card dest-unique-card"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <span className="dest-section-eyebrow">WHAT MAKES {destination.name.toUpperCase()} UNIQUE</span>
                  <h3>{destination.uniqueness.title}</h3>
                  <p>{destination.uniqueness.description}</p>
                </motion.div>
              )}

              {destination.favoritePlaces && destination.favoritePlaces.length > 0 && (
                <motion.div
                  className="dest-card dest-favs-card"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <span className="dest-section-eyebrow">TRAVELER FAVORITES & PHOTOGRAPHY</span>
                  <h3>Iconic Spots in {destination.name}</h3>
                  <ul className="dest-favs-list">
                    {destination.favoritePlaces.map((place, pIdx) => (
                      <li key={pIdx}>
                        <span className="dest-bullet">✦</span>
                        <span>{place}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </div>
          </section>

          {/* Section 7: Call to Action */}
          <section className="dest-cta-section">
            <motion.div
              className="dest-cta-box"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2>Ready to Experience {destination.name}?</h2>
              <p>
                Every itinerary is completely flexible and customized to your travel window, party size, and preferred luxury hotels.
              </p>

              <div className="dest-cta-actions">
                <Link 
                  to={`/plan-journey?destination=${encodeURIComponent(destination.name)}`} 
                  className="btn btn-primary"
                >
                  <span>Plan This {destination.name} Itinerary</span>
                  <ArrowRight size={18} />
                </Link>

                <a
                  href={`https://wa.me/919950620566?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline dest-whatsapp-btn"
                >
                  <MessageCircle size={18} />
                  <span>Chat with Tour Curator</span>
                </a>

                {companionGuide && (
                  <Link to={companionGuide.to} className="dest-back-link">
                    {companionGuide.label}
                  </Link>
                )}

                <Link to="/destinations" className="dest-back-link">
                  View All Destinations
                </Link>
              </div>
            </motion.div>
          </section>

        </div>
      </div>
    </div>
  );
};

export default DestinationDetail;
