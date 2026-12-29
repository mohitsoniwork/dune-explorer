import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowRight, Calendar, Clock, MessageCircle, Thermometer, Sparkles } from 'lucide-react';
import { usePageMeta } from '../../hooks/usePageMeta';
import { getRouteMeta } from '../../data/routeMeta';
import { getGuideMeta, formatGuideDate } from '../../data/guideAuthors';
import './GuidePages.css';

const seasonSummary = [
  {
    type: 'peak',
    tag: 'Prime Travel Season',
    title: 'Winter & Festive Season',
    months: 'October to March',
    temp: '10°C - 28°C (50°F - 82°F)',
    desc: 'The peak season for palace touring and desert camps. Clear blue skies, mild daytime warmth, cool desert nights, and festivals including Diwali, Pushkar Fair, and Jaisalmer Desert Festival.',
  },
  {
    type: 'shoulder',
    tag: 'Shoulder Season',
    title: 'Spring & Early Autumn',
    months: 'April & September',
    temp: '22°C - 36°C (72°F - 97°F)',
    desc: 'Warm afternoons with uncrowded palaces, lower heritage resort rates, and strong tiger sightings in Ranthambore as foliage thins.',
  },
  {
    type: 'monsoon',
    tag: 'Romantic Greenery',
    title: 'Monsoon Renewal',
    months: 'July to August',
    temp: '24°C - 34°C (75°F - 93°F)',
    desc: 'Udaipur and the Aravalli Hills turn lush green as lakes fill and rain clouds pass over historic fortresses.',
  },
];

const monthData = [
  {
    month: 'October',
    temp: '20°C - 33°C',
    status: 'Season Opening',
    verdict: 'Crisp mornings, national park reopenings, and pleasant evening palace dining.',
    highlights: 'Ranthambore National Park reopens Oct 1. Mild evenings ideal for Jaipur and Udaipur heritage walks.',
  },
  {
    month: 'November',
    temp: '13°C - 29°C',
    status: 'Peak Luxury',
    verdict: 'One of the two finest months of the year for a complete Rajasthan loop.',
    highlights: 'Pushkar Camel Fair and Diwali celebrations, calm Jaisalmer desert camp nights, and Jaipur ballooning.',
  },
  {
    month: 'December',
    temp: '9°C - 24°C',
    status: 'Peak Luxury',
    verdict: 'Festive palace galas and crisp starlit desert nights.',
    highlights: 'Christmas and New Year celebrations at Taj Lake Palace and Rambagh Palace; pack layers for evenings.',
  },
  {
    month: 'January',
    temp: '8°C - 22°C',
    status: 'Peak Luxury',
    verdict: 'Cool winter sightseeing ideal for full-day fort walks.',
    highlights: 'Jaipur Literature Festival and comfortable midday touring in Jodhpur and Chittorgarh.',
  },
  {
    month: 'February',
    temp: '11°C - 26°C',
    status: 'Peak Luxury',
    verdict: 'Sunny, mild warmth ideal for honeymoons and desert festivals.',
    highlights: 'Jaisalmer Desert Festival and World Sacred Spirit Festival across calm winter skies.',
  },
  {
    month: 'March',
    temp: '16°C - 32°C',
    status: 'Spring & Festivals',
    verdict: 'Warm sunny days, Royal Holi celebrations, and softer hotel rates.',
    highlights: 'Royal Holi in Udaipur; luxury palace room rates soften noticeably by late March.',
  },
  {
    month: 'April',
    temp: '23°C - 38°C',
    status: 'Shoulder Season',
    verdict: 'Warm afternoons paired with peak tiger sightings and lower hotel rates.',
    highlights: 'Prime month for spotting Bengal tigers in Ranthambore; mornings and late afternoons suit touring.',
  },
  {
    month: 'May - June',
    temp: '28°C - 43°C',
    status: 'Summer Heat',
    verdict: 'High midday heat suited best for spa retreats and Ranthambore waterhole safaris.',
    highlights: 'Highest Ranthambore tiger sighting odds near forest lakes, plus seasonal palace suite promotions.',
  },
  {
    month: 'July - September',
    temp: '24°C - 34°C',
    status: 'Monsoon Magic',
    verdict: 'Quiet lakes and green Aravalli hills in Udaipur and Mount Abu.',
    highlights: 'Full lakes, misty Aravalli slopes, and quiet heritage properties (core safari parks closed Jul-Sep).',
  },
];

const bestTimeFaqs = [
  {
    q: 'What is the absolute best month for a luxury Rajasthan tour?',
    a: 'November and February offer the best overall balance of 24C-27C daytime warmth, crisp desert evenings, calm skies, and fewer holiday peak surcharges than Christmas week.',
  },
  {
    q: 'When should I travel if I want to combine Rajasthan palaces with a tiger safari?',
    a: 'Ranthambore National Park runs October 1 to June 30 (closed Jul-Sep for monsoon). For mild weather travel November to March; for maximum waterhole tiger sightings visit March through May.',
  },
  {
    q: 'How cold does Rajasthan get in December and January?',
    a: 'Daytime temperatures sit near 22C-24C under clear sun, while desert nights in Jaisalmer drop to 6C-9C. Camps such as The Serai provide heated tents, bonfires, and winter duvets.',
  },
  {
    q: 'How far in advance should I book for peak winter travel?',
    a: 'For November to February travel (especially Diwali, Pushkar Fair, and Christmas/New Year), reserve 4 to 6 months ahead so Taj Lake Palace, Rambagh Palace, and Ranthambore permits stay available.',
  },
  {
    q: 'Is it worth visiting Rajasthan during the monsoon (July-August)?',
    a: 'Yes for Udaipur and the Aravalli region. Moderate rainfall fills palace lakes and turns the hills green while heritage hotels remain tranquil.',
  },
];

const BestTimeToVisit = () => {
  usePageMeta(getRouteMeta('best-time-to-visit-rajasthan'));

  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const toggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <div className="guide-page">
      {/* Hero Banner */}
      <header className="guide-hero">
        <img
          src="/images/jodhpur-fort.webp"
          alt="Best Time to Visit Rajasthan Forts and Palaces"
          className="guide-hero-img" width="1500" height="1000" fetchPriority="high" />
        <div className="guide-hero-overlay"></div>
        <motion.div
          className="guide-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <h1>Best Time to Visit Rajasthan for Luxury Travel</h1>
          <p className="guide-hero-sub">
            A comprehensive month-by-month guide covering climate, royal festivals, luxury palace rates, and wildlife safari seasons.
          </p>
        </motion.div>
      </header>

      {/* Meta Strip */}
      <div className="guide-meta-strip">
        <div className="container guide-meta-inner">
          <div className="guide-breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/guides">Guides</Link>
            <span>/</span>
            <span>Best Time to Visit</span>
          </div>
          <div className="guide-meta-info">
            <span><Clock size={15} style={{ verticalAlign: 'middle', marginRight: 4 }} /> 9 min read</span>
            <span><Calendar size={15} style={{ verticalAlign: 'middle', marginRight: 4 }} /> Updated {formatGuideDate(getGuideMeta('best-time-to-visit-rajasthan')?.dateModified)}</span>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <section className="guide-content-section">
        <div className="container">
          <div className="guide-layout">
            {/* Article Body */}
            <article className="guide-article">
              <p className="guide-lead">
                The best months to visit Rajasthan are <strong>November and February</strong> (22C-29C sunny days, clear skies, cool desert nights). Overall prime touring runs October through March across <Link to="/destination/jaipur">Jaipur</Link>, <Link to="/destination/jaisalmer">Jaisalmer</Link>, and <Link to="/destination/udaipur">Udaipur</Link>, while March-May offers peak Bengal tiger sightings in <Link to="/destination/ranthambore">Ranthambore</Link>. <Link to="/plan-journey">Plan your preferred dates</Link>.
              </p>

              <h2>When is the best time to visit Rajasthan?</h2>
              <div className="season-summary-grid">
                {seasonSummary.map((season, idx) => (
                  <div key={idx} className={`season-card ${season.type}`}>
                    <span className="season-tag">{season.tag}</span>
                    <h3 className="season-title">{season.title}</h3>
                    <div className="season-months">{season.months}</div>
                    <div className="season-temp">
                      <Thermometer size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                      {season.temp}
                    </div>
                    <p className="season-desc">{season.desc}</p>
                  </div>
                ))}
              </div>

              <h2>Rajasthan weather, events and safari openings by month</h2>
              <p>
                Compare monthly temperatures, crowd levels, and key seasonal milestones before pairing dates with our <Link to="/luxury-rajasthan-tour-cost">Rajasthan luxury cost guide</Link>:
              </p>

              <div className="guide-table-wrap">
                <table className="guide-table">
                  <thead>
                    <tr>
                      <th scope="col">Month</th>
                      <th scope="col">Temperatures</th>
                      <th scope="col">Season Tier</th>
                      <th scope="col">Best For</th>
                    </tr>
                  </thead>
                  <tbody>
                    {monthData.map((row) => (
                      <tr key={row.month}>
                        <td><strong>{row.month}</strong></td>
                        <td>{row.temp}</td>
                        <td>{row.status}</td>
                        <td>{row.highlights}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="month-cards-list">
                {monthData.map((m, idx) => (
                  <div key={idx} className="month-item-card">
                    <div className="month-badge-col">
                      <span className="month-name">{m.month}</span>
                      <span className="month-temp">{m.temp}</span>
                      <span className="month-status-pill">{m.status}</span>
                    </div>
                    <div className="month-details-col">
                      <h4>{m.verdict}</h4>
                      <p>{m.highlights}</p>
                      <div className="month-highlights">
                        <Sparkles size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                        Recommended for: Curated bespoke tours & private chauffeur circuits.
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <h2>Best Time by Travel Style</h2>
              <div className="guide-callout">
                <h4>1. For Luxury Honeymoons (October to March)</h4>
                <p>
                  Crisp starlit dinners on private Lake Pichola terraces in Udaipur, private desert dune suites in Jaisalmer, and serene sunset cocktails overlooking the Pink City of Jaipur.
                </p>
              </div>

              <div className="guide-callout" style={{ borderLeftColor: 'var(--color-forest)' }}>
                <h4>2. For Tiger &amp; Leopard Safaris (Ranthambore &amp; Jawai)</h4>
                <p>
                  Ranthambore reopens October 1st through June 30 (March to May offers top waterhole tiger frequency). Traveling July to September? Compare <Link to="/jawai-leopard-safari-rajasthan">Jawai leopard safaris vs Ranthambore</Link> since Jawai stays open year-round, or browse <Link to="/7-day-rajasthan-luxury-tour">7-day luxury Rajasthan tour packages</Link>.
                </p>
              </div>

              <div className="guide-callout" style={{ borderLeftColor: 'var(--color-gold)' }}>
                <h4>3. For Palace Architecture, Cultural Fairs &amp; Safaris (October to March)</h4>
                <p>
                  Clear blue skies highlight the golden sandstone of Jaisalmer, <Link to="/destination/pushkar">Pushkar Camel Fair</Link>, <Link to="/styles/local">artisan craft walks</Link>, <Link to="/styles/village">rural village visits</Link>, <Link to="/experience/royal-jaipur-forts-palaces">Royal Jaipur forts</Link>, <Link to="/experience/udaipur-luxury-wellness">Udaipur lake wellness</Link>, and <Link to="/experience/ranthambore-wildlife-safari">Ranthambore tiger safaris</Link>.
                </p>
              </div>

              <h2 id="peak-booking-window">How far in advance should palace suites be booked for Nov-Feb peak season?</h2>
              <p>
                Reserve <strong>4 to 6 months in advance</strong> for standard November to February travel, and <strong>6 to 9 months ahead</strong> for Diwali, Pushkar Camel Fair, or Christmas and New Year weeks. Iconic palace properties operate with small room inventories, and <Link to="/luxury-ranthambore-tiger-safari">Ranthambore core safari permits (Zones 1-5)</Link> open on strict Rajasthan Forest Department quotas that sell out 90 to 120 days ahead.
              </p>

              <div className="guide-table-wrap">
                <table className="guide-table">
                  <thead>
                    <tr>
                      <th scope="col">Travel Window</th>
                      <th scope="col">Recommended Lead Time</th>
                      <th scope="col">Why Book Early</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Christmas, New Year &amp; Pushkar Fair</strong></td>
                      <td>6 to 9 months ahead</td>
                      <td>Flagship suites and gala-night rooms at Taj Lake Palace, Rambagh and Umaid Bhawan sell out first.</td>
                    </tr>
                    <tr>
                      <td><strong>November - February (Peak Season)</strong></td>
                      <td>4 to 6 months ahead</td>
                      <td>Secures preferred palace room categories, desert camp tents and connected SUV logistics.</td>
                    </tr>
                    <tr>
                      <td><strong>Ranthambore Core Zones 1-5</strong></td>
                      <td>90 to 120 days ahead</td>
                      <td>Forest Department restricts private 4x4 Gypsy quotas per morning and afternoon drive.</td>
                    </tr>
                    <tr>
                      <td><strong>October, March &amp; April (Shoulder)</strong></td>
                      <td>2 to 3 months ahead</td>
                      <td>Good suite availability with 20-30% softer nightly rates than December peak weeks.</td>
                    </tr>
                    <tr>
                      <td><strong>July - September (Monsoon Escapes)</strong></td>
                      <td>4 to 6 weeks ahead</td>
                      <td>Calm Aravalli lake retreats in Udaipur remain tranquil (note: core tiger parks are closed).</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Flagship properties with the tightest winter inventory include:
              </p>
              <ul style={{ paddingLeft: '1.5rem', marginBottom: '1.5rem', color: '#3A352D', lineHeight: 1.8 }}>
                <li><strong>Taj Lake Palace & Oberoi Udaivilas</strong> (Udaipur)</li>
                <li><strong>Rambagh Palace & The Oberoi Rajvilas</strong> (Jaipur)</li>
                <li><strong>Umaid Bhawan Palace & Raas Haveli</strong> (Jodhpur)</li>
                <li><strong>The Serai & Suryagarh</strong> (Jaisalmer)</li>
              </ul>

              {/* FAQ Section */}
              <div className="guide-faq-section">
                <h2>Frequently Asked Questions</h2>
                <div style={{ marginTop: '1.5rem' }}>
                  {bestTimeFaqs.map((item, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div key={idx} className={`guide-faq-item ${isOpen ? 'open' : ''}`}>
                        <button
                          type="button"
                          className="guide-faq-question"
                          onClick={() => toggleFaq(idx)}
                          aria-expanded={isOpen}
                        >
                          <span>{item.q}</span>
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
                              <p>{item.a}</p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            </article>

            {/* Sidebar Column */}
            <aside className="guide-sidebar">
              {/* CTA Box */}
              <div className="sidebar-card cta-card">
                <h3>Ready to Pick Your Dates?</h3>
                <p>
                  Tell us your ideal travel month and preferences. We will design a custom itinerary with weather-optimized schedules and reserved palace suites.
                </p>
                <Link to="/plan-journey" className="btn btn-primary sidebar-cta-btn">
                  Plan Your Journey
                </Link>
                <a
                  href="https://wa.me/919950620566?text=Hello%20Dune%20Explorer,%20I%20am%20planning%20a%20luxury%20Rajasthan%20tour%20and%20want%20advice%20on%20dates"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sidebar-whatsapp-btn"
                >
                  <MessageCircle size={17} /> Ask Date Recommendations
                </a>
              </div>

              {/* Related Pricing Guide */}
              <div className="sidebar-card">
                <h4>
                  Rajasthan Tour Cost Per Person
                </h4>
                <span className="guide-badge" style={{ color: '#8A5A2B', background: 'rgba(141, 90, 43, 0.12)', borderColor: 'rgba(141, 90, 43, 0.35)', marginBottom: '0.6rem', fontWeight: 700 }}>
                  Cost Breakdown
                </span>
                <p style={{ fontSize: '0.88rem', color: '#3A352D', marginBottom: '1rem', lineHeight: 1.6 }}>
                  Explore how hotel rates, private chauffeurs, and royal experiences price out per person.
                </p>
                <Link to="/luxury-rajasthan-tour-cost" style={{ color: '#8A5A2B', fontWeight: 700, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  View Cost Breakdown <ArrowRight size={15} />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Guides / Footer Links */}
      <section className="related-guides-section">
        <div className="container">
          <h2 style={{ textAlign: 'center', fontSize: 'clamp(1.8rem, 3vw, 2.4rem)' }}>
            Explore Rajasthan Journeys by Dune Explorer
          </h2>
          <div className="related-guides-grid">
            <Link to="/luxury-rajasthan-tour-cost" className="related-card">
              <img src="/images/jaipur/DSC_5623-01.jpeg" alt="Rajasthan Tour Cost" className="related-card-img" width="640" height="420" loading="lazy" />
              <div className="related-card-body">
                <h3 className="related-card-title">How Much Does a Luxury Rajasthan Tour Cost?</h3>
                <span className="related-card-tag">Pricing Guide</span>
                <p className="related-card-desc">Detailed price ranges for heritage hotels, private drivers, guides, and luxury safaris.</p>
                <span className="related-card-link">Read Pricing Guide <ArrowRight size={15} /></span>
              </div>
            </Link>

            <Link to="/destinations" className="related-card">
              <img src="/images/jaipur/DSC_5623-01.jpeg" alt="Jaipur Pink City" className="related-card-img" width="640" height="420" loading="lazy" />
              <div className="related-card-body">
                <h3 className="related-card-title">Curated Cities & Fortresses</h3>
                <span className="related-card-tag">Destinations</span>
                <p className="related-card-desc">Explore Jaipur, Udaipur, Jodhpur, Jaisalmer, and Pushkar with insider access.</p>
                <span className="related-card-link">View Destinations <ArrowRight size={15} /></span>
              </div>
            </Link>

            <Link to="/plan-journey" className="related-card">
              <img src="/images/jaisalmer-dunes.jpg" alt="Plan Your Journey" className="related-card-img" width="640" height="420" loading="lazy" />
              <div className="related-card-body">
                <h3 className="related-card-title">Design Your Bespoke Royal Tour</h3>
                <span className="related-card-tag">Custom Itineraries</span>
                <p className="related-card-desc">Fill in our quick travel planner to receive a personalized day-by-day proposal.</p>
                <span className="related-card-link">Start Planning <ArrowRight size={15} /></span>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BestTimeToVisit;
