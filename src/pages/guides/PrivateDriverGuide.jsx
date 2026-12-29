import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowRight, Check, Users, Clock, Calendar, MessageCircle } from 'lucide-react';
import { usePageMeta } from '../../hooks/usePageMeta';
import { getRouteMeta } from '../../data/routeMeta';
import { getGuideMeta, formatGuideDate } from '../../data/guideAuthors';
import './GuidePages.css';

const fleetVehicles = [
  {
    name: 'Toyota Innova Crysta',
    tag: 'The Gold Standard (Couples & Small Families)',
    seats: 'Up to 3-4 passengers + Chauffeur',
    luggage: '3 large bags + 2 cabin bags',
    specs: [
      'Dual climate-control air conditioning',
      'Plush captain seats with reclining backrests',
      'Daily complimentary chilled mineral water & sanitizing amenities',
      'Smooth suspension optimized for inter-city highway travel',
      'Fast onboard mobile charging ports & Wi-Fi hotspot upon request',
    ],
  },
  {
    name: 'Toyota Fortuner / Luxury SUV',
    tag: 'Premium Luxury & Desert Exploration',
    seats: 'Up to 3-4 passengers + Chauffeur',
    luggage: '4 large bags + 3 cabin bags',
    specs: [
      'Elevated road visibility with commanding driving comfort',
      '4WD capability for rugged rural roads and sandy approaches',
      'Premium leather upholstery and rear air vents',
      'Whisper-quiet cabin insulation for relaxed journeys',
      'Complimentary refreshment cooler box',
    ],
  },
  {
    name: 'Executive Luxury Van / Tempo Traveller',
    tag: 'Private Family Groups & Small Parties (5-10 Guests)',
    seats: 'Up to 6-10 luxury recliner seats',
    luggage: 'Spacious dedicated rear luggage compartment',
    specs: [
      'Individual 1x1 or 2x1 custom plush reclining leather seats',
      'High ceiling allowing guests to stand and move comfortably',
      'Dedicated individual AC louvers and USB charging ports',
      'Large panoramic picture windows for scenic photography',
      'Dedicated professional driver + optional tour escort onboard',
    ],
  },
];

const benefitsList = [
  {
    title: 'Total Flexibility & Stress-Free Pace',
    desc: 'You dictate the schedule. Linger longer at Amber Fort, pause at a tranquil temple courtyard, or halt for roadside masala chai without worrying about train schedules or group tours.',
  },
  {
    title: 'Uncompromised Road Safety & Comfort',
    desc: 'Driving in India requires years of specialized local instincts. Our licensed chauffeurs have 10+ years of flawless highway records, maintain strict defensive driving habits, and know every detour.',
  },
  {
    title: 'Zero Shopping Pressure or Commission Traps',
    desc: 'We strictly prohibit commissioned shopping detours. Your guides and driver are dedicated solely to your cultural immersion, not tourist gift shops or commercial factory stops.',
  },
  {
    title: 'The Chauffeur vs Guide Difference Explained',
    desc: 'Your private chauffeur stays with you throughout your entire circuit (Jaipur to Udaipur). In each royal city, a dedicated government-licensed historian joins you for deep monument insights.',
  },
];

const driverFaqs = [
  {
    q: 'Does a private Rajasthan driver quote include fuel, state permits, tolls, and driver lodging?',
    a: 'Yes. Every Dune Explorer chauffeur quote includes fuel, interstate border taxes between Delhi, Agra, and Rajasthan, highway FASTag tolls, parking fees, and separate driver lodging/meals in writing.',
  },
  {
    q: 'How do private tour operators guarantee no commission-shopping stops in Jaipur?',
    a: 'Commission traps occur when drivers take discounted fares and chase emporium kickbacks. Dune Explorer pays vetted drivers fair retainers and enforces a strict zero-shopping-detour clause on every route (see our Safety & Tipping Standards guide).',
  },
  {
    q: 'Does the driver stay in the same hotels as the guests?',
    a: 'No. Premier luxury palace hotels and boutique havelis provide dedicated driver quarters, or Dune Explorer arranges separate vetted driver accommodation and daily meal allowances nearby. You never need to manage or pay for driver lodging.',
  },
  {
    q: 'Can our private driver speak fluent English?',
    a: 'Yes. All Dune Explorer chauffeurs speak conversational English, possess impeccable manners, and maintain courteous professional discretion. For detailed historical and architectural storytelling, we pair you with senior licensed city historians.',
  },
  {
    q: 'How are tipping guidelines structured for drivers and guides in India?',
    a: 'Tipping is discretionary. For a private chauffeur over a multi-day trip, $15-$25 per day per party is customary; for full-day city historians, $10-$20 per day is typical.',
  },
  {
    q: 'Is it better to hire a private driver or take trains in Rajasthan?',
    a: 'For multi-city luxury circuits across Jaipur, Jodhpur, Jaisalmer, Ranakpur, and Udaipur, a private chauffeur-driven Toyota Innova Crysta is markedly superior: it eliminates station transfers, connects hill forts and desert towns without rail bottlenecks (like Ranakpur or Bherwa desert camps), and allows spontaneous cultural stops.',
  },
  {
    q: 'Why is self-driving not recommended for tourists in Rajasthan?',
    a: 'Navigating Indian traffic involves unmarked speed bumps, free-roaming cattle, and unpredictable highway traffic patterns. Having a seasoned professional driver eliminates all stress, ensuring you arrive rested and relaxed at every palace.',
  },
];

const PrivateDriverGuide = () => {
  usePageMeta(getRouteMeta('private-rajasthan-tour-driver-guide'));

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
          src="/images/india-village.webp"
          alt="Private Rajasthan Tour with Chauffeur and Driver"
          className="guide-hero-img" width="1500" height="1000" fetchPriority="high" />
        <div className="guide-hero-overlay"></div>
        <motion.div
          className="guide-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <h1>Private Rajasthan Tour With Driver and Guide: Is It Worth It?</h1>
          <p className="guide-hero-sub">
            A practical guide to chauffeured luxury travel across Rajasthan: vehicle fleet standards, safety, licensed guides, and honest costs.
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
            <span>Private Driver & Guide</span>
          </div>
          <div className="guide-meta-info">
            <span><Clock size={15} style={{ verticalAlign: 'middle', marginRight: 4 }} /> 8 min read</span>
            <span><Calendar size={15} style={{ verticalAlign: 'middle', marginRight: 4 }} /> Updated {formatGuideDate(getGuideMeta('private-rajasthan-tour-driver-guide')?.dateModified)}</span>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <section className="guide-content-section">
        <div className="container">
          <div className="guide-layout">
            <article className="guide-article">
              <p className="guide-lead">
                Yes: hiring a private chauffeur and licensed city guides is the top upgrade for any Rajasthan circuit across <Link to="/destination/jaipur">Jaipur</Link>, <Link to="/destination/jodhpur">Jodhpur</Link>, and <Link to="/destination/udaipur">Udaipur</Link>. You travel door-to-door in a sanitized Toyota Innova Crysta or Fortuner ($80-$150/day vehicle rate) with strict no-commission shopping rules. <Link to="/plan-journey">Book a private chauffeured itinerary</Link>.
              </p>

              <h2>Why do international travelers choose a private Rajasthan driver over self-driving?</h2>
              <p>
                Unlike Europe or North America, renting a car to self-drive in India is neither practical nor relaxing for international visitors. Unregulated road customs, livestock, and rural navigations turn driving into an ordeal.
              </p>
              <p>
                A private chauffeur grants you <strong>complete peace of mind</strong>. You travel door-to-door from your palace lobby to ancient fortress gates without haggling for taxis, carrying heavy luggage through train stations, or worrying about logistics.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.2rem', margin: '2rem 0' }}>
                {benefitsList.map((item, idx) => (
                  <div key={idx} style={{ background: '#FFFFFF', border: '1px solid rgba(187, 135, 96, 0.35)', borderRadius: '10px', padding: '1.3rem', boxShadow: '0 4px 16px rgba(79, 14, 14, 0.04)' }}>
                    <h4 style={{ color: 'var(--color-oxblood)', marginBottom: '0.4rem', fontSize: '1.05rem', fontWeight: 700 }}>
                      {item.title}
                    </h4>
                    <p style={{ fontSize: '0.9rem', color: '#3A352D', margin: 0, lineHeight: 1.6 }}>
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>

              <h2>What vehicles are in our private Rajasthan chauffeur fleet?</h2>
              <p>
                Every vehicle arranged by Dune Explorer meets strict commercial luxury criteria: tourist licensing, dual air conditioning, daily sanitization, seatbelts, and sealed spring water. See <Link to="/luxury-rajasthan-tour-cost">full vehicle and daily tour cost percentages</Link> or compare <Link to="/10-day-luxury-rajasthan-itinerary">inter-city driving times</Link>.
              </p>

              <div className="guide-table-wrap">
                <table className="guide-table">
                  <thead>
                    <tr>
                      <th scope="col">Vehicle</th>
                      <th scope="col">Passenger Capacity</th>
                      <th scope="col">Luggage Capacity</th>
                      <th scope="col">Best For</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fleetVehicles.map((v) => (
                      <tr key={v.name}>
                        <td><strong>{v.name}</strong></td>
                        <td>{v.seats}</td>
                        <td>{v.luggage}</td>
                        <td>{v.tag}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="driver-fleet-grid">
                {fleetVehicles.map((v, idx) => (
                  <div key={idx} className="fleet-card">
                    <div className="fleet-card-header">
                      <div className="fleet-vehicle-name">{v.name}</div>
                      <div className="fleet-vehicle-tag">{v.tag}</div>
                    </div>
                    <div className="fleet-card-body">
                      <div style={{ fontSize: '0.86rem', color: '#1E6B47', fontWeight: 700, marginBottom: '0.8rem' }}>
                        <Users size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                        {v.seats}
                      </div>
                      <ul className="fleet-specs">
                        {v.specs.map((sp, sIdx) => (
                          <li key={sIdx}>
                            <Check size={14} />
                            <span>{sp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>

              <h2>Is It Better to Hire a Private Driver or Take Trains in Rajasthan?</h2>
              <p>
                While first-class Indian Railways overnight trains have nostalgic appeal, key luxury destinations across Rajasthan, including Jaisalmer dunes, the 15th-century Ranakpur marble temples, and Jawai leopard hills, lie hours from mainline stations. A private chauffeur connects doorstep to palace courtyard effortlessly:
              </p>

              <div className="guide-table-wrap">
                <table className="guide-table">
                  <thead>
                    <tr>
                      <th scope="col">Travel Factor</th>
                      <th scope="col">Private Chauffeur SUV (Innova Crysta / Fortuner)</th>
                      <th scope="col">Point-to-Point Trains in Rajasthan</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Door-to-Door Ease</strong></td>
                      <td>Hotel lobby pickup to next palace porte-cochere; luggage loaded once.</td>
                      <td>Requires early station taxis, platform porters, and arrival hotel transfers.</td>
                    </tr>
                    <tr>
                      <td><strong>Route Coverage</strong></td>
                      <td>Reaches Ranakpur, Pushkar, Kumbhalgarh, Jawai, and private Khuri dunes directly.</td>
                      <td>Rail only stops in major cities; rural forts and desert camps still require cars.</td>
                    </tr>
                    <tr>
                      <td><strong>Schedule Flexibility</strong></td>
                      <td>Depart after breakfast; pause for Pushkar Lake or Abhaneri stepwell en route.</td>
                      <td>Fixed departure hours, potential winter fog delays, and advance seat lotteries.</td>
                    </tr>
                    <tr>
                      <td><strong>All-In Cost ($85-$145/day)</strong></td>
                      <td>Fuel, FASTag tolls, state permits, parking, and driver lodging all included.</td>
                      <td>Lower ticket fare alone, but separate station cabs add cost and friction.</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2>How Our Private Guides Enhance Your Exploration</h2>
              <p>
                There is a vital distinction between a <strong>driver</strong> and a <strong>guide</strong> in India:
              </p>
              <div className="guide-callout">
                <h4>Your Dedicated Chauffeur</h4>
                <p>
                  Accompanies you across all cities and highways. Handles luggage, navigates traffic, coordinates with hotels, and recommends clean culinary stops.
                </p>
              </div>
              <div className="guide-callout" style={{ borderLeftColor: 'var(--color-forest)' }}>
                <h4>Your Certified City Historians & Guides</h4>
                <p>
                  Join you in Jaipur, Jodhpur, Udaipur, or Jaisalmer for deep architectural walkthroughs, royal genealogy stories, and VIP monument entrance bypassing long visitor queues.
                </p>
              </div>

              <h2 id="driver-quote-inclusions">Does a private Rajasthan driver quote include fuel, permits, tolls and driver lodging?</h2>
              <p>
                Yes. Every Dune Explorer private chauffeur quote includes <strong>fuel, interstate border permits (Delhi, Uttar Pradesh and Rajasthan), highway FASTag tolls, monument parking fees, and separate driver lodging and meal allowances</strong> in writing. Average rates for a private air-conditioned Toyota Innova Crysta range from <strong>$85 to $145 per day</strong>, with zero hidden highway surcharges.
              </p>

              <div className="guide-table-wrap">
                <table className="guide-table">
                  <thead>
                    <tr>
                      <th scope="col">Quote Item</th>
                      <th scope="col">Status</th>
                      <th scope="col">Written Guarantee / Policy</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Fuel, FASTag tolls &amp; parking</strong></td>
                      <td>Included</td>
                      <td>Covered across your entire agreed city-to-city circuit with no cash reimbursement asked from guests.</td>
                    </tr>
                    <tr>
                      <td><strong>Interstate border permits</strong></td>
                      <td>Included</td>
                      <td>Commercial tourist permits for Delhi, Agra (UP) and Rajasthan highways are prepaid prior to pickup.</td>
                    </tr>
                    <tr>
                      <td><strong>Driver lodging &amp; meals</strong></td>
                      <td>Included</td>
                      <td>Palace driver quarters or separate vetted accommodation and meal allowances are handled by Dune Explorer.</td>
                    </tr>
                    <tr>
                      <td><strong>Commission-shopping stops</strong></td>
                      <td>Prohibited</td>
                      <td>Zero unrequested gem, carpet, textile or emporium detours; chauffeurs are paid fair fixed retainers instead of shop kickbacks.</td>
                    </tr>
                    <tr>
                      <td><strong>Voluntary tipping &amp; extra detours</strong></td>
                      <td>Separate</td>
                      <td>Discretionary tips ($15-$25/day chauffeur; $10-$20/day city guide). Unplanned multi-hour off-route changes are quoted before departure.</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2 id="no-commission-guarantee">How do we guarantee zero commission-shopping stops in Jaipur?</h2>
              <p>
                Commission shopping traps happen when agencies sell discounted car rates and drivers recover margin through kickbacks from carpet, gem or textile emporiums. Dune Explorer pays vetted chauffeurs fair daily retainers and enforces a <strong>written zero-commission clause</strong> on every Jaipur, Jodhpur, Udaipur and Agra itinerary. If you ever want to visit a verified artisan workshop, it happens only when you request it (see our <Link to="/rajasthan-private-driver-safety-tipping-guide">safety, scam avoidance and tipping guide</Link>).
              </p>

              <h2>What Does a Private Driver & Guide Cost?</h2>
              <p>
                On average, an air-conditioned luxury SUV (such as a Toyota Innova Crysta) with a private chauffeur costs approximately <strong>$85 to $145 per day</strong>.
              </p>
              <p>
                This rate includes fuel, all interstate border permits, commercial toll taxes, parking fees, and driver boarding allowances. When shared between a couple or family, it represents exceptional value compared to standard train tickets or airport transfers.
              </p>

              {/* FAQ Section */}
              <div className="guide-faq-section">
                <h2>Frequently Asked Questions</h2>
                <div style={{ marginTop: '1.5rem' }}>
                  {driverFaqs.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div key={idx} className={`guide-faq-item ${isOpen ? 'open' : ''}`}>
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
            </article>

            {/* Sidebar */}
            <aside className="guide-sidebar">
              <div className="sidebar-card cta-card">
                <h3>Book a Chauffeured Journey</h3>
                <p>
                  Tell us your travel route and group size. We will assign a premier vehicle and trusted chauffeur with a customized luxury itinerary.
                </p>
                <Link to="/plan-journey" className="btn btn-primary sidebar-cta-btn">
                  Plan Your Tour
                </Link>
                <a
                  href="https://wa.me/919950620566?text=Hello%20Dune%20Explorer,%20I%20am%20interested%20in%20a%20private%20tour%20with%20a%20driver%20and%20guide%20in%20Rajasthan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sidebar-whatsapp-btn"
                >
                  <MessageCircle size={17} /> Ask Driver Details
                </a>
              </div>

              {/* Route Blueprint Cross-Link */}
              <div className="sidebar-card">
                <h4 style={{ fontFamily: 'var(--font-heading)', marginTop: 0, marginBottom: '0.4rem' }}>
                  10-Day Luxury Itinerary
                </h4>
                <p style={{ fontSize: '0.88rem', color: 'var(--color-text-dim)', marginBottom: '1rem' }}>
                  Explore the classic driving route connecting Jaipur, Jodhpur, the desert, and Udaipur.
                </p>
                <Link to="/10-day-luxury-rajasthan-itinerary" style={{ color: 'var(--color-sand)', fontWeight: 600, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  View 10-Day Route <ArrowRight size={15} />
                </Link>
              </div>

              <div className="sidebar-card">
                <h4 style={{ fontFamily: 'var(--font-heading)', marginTop: 0, marginBottom: '0.4rem' }}>
                  Safety, Scams &amp; Tipping Rules
                </h4>
                <p style={{ fontSize: '0.88rem', color: 'var(--color-text-dim)', marginBottom: '1rem' }}>
                  Read solo female safety advice, tipping tables in USD/INR, and scam avoidance checks.
                </p>
                <Link to="/rajasthan-private-driver-safety-tipping-guide" style={{ color: 'var(--color-sand)', fontWeight: 600, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  Read Protection Guide <ArrowRight size={15} />
                </Link>
              </div>

              {/* Cost Guide Cross-Link */}
              <div className="sidebar-card">
                <h4 style={{ fontFamily: 'var(--font-heading)', marginTop: 0, marginBottom: '0.4rem' }}>
                  Total Trip Cost Breakdown
                </h4>
                <p style={{ fontSize: '0.88rem', color: 'var(--color-text-dim)', marginBottom: '1rem' }}>
                  See how private vehicle and hotel costs combine into full package pricing.
                </p>
                <Link to="/luxury-rajasthan-tour-cost" style={{ color: 'var(--color-sand)', fontWeight: 600, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  Tour Cost Guide <ArrowRight size={15} />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Section */}
      <section className="related-guides-section">
        <div className="container">
          <h2 style={{ textAlign: 'center', fontSize: 'clamp(1.8rem, 3vw, 2.4rem)' }}>
            More Guides to Plan Your Rajasthan Vacation
          </h2>
          <div className="related-guides-grid">
            <Link to="/10-day-luxury-rajasthan-itinerary" className="related-card">
              <img src="/images/jaipur/DSC_5623-01.jpeg" alt="10 Day Luxury Rajasthan Itinerary" className="related-card-img" width="640" height="420" loading="lazy" />
              <div className="related-card-body">
                <h3 className="related-card-title">10 Day Luxury Rajasthan Itinerary</h3>
                <span className="related-card-tag">Itineraries</span>
                <p className="related-card-desc">Day-by-day route with palace stays, desert camps, and timings.</p>
                <span className="related-card-link">View Route <ArrowRight size={15} /></span>
              </div>
            </Link>

            <Link to="/best-time-to-visit-rajasthan" className="related-card">
              <img src="/images/jodhpur-fort.webp" alt="Best Time to Visit" className="related-card-img" width="640" height="420" loading="lazy" />
              <div className="related-card-body">
                <h3 className="related-card-title">Best Time to Visit Rajasthan for Luxury Travel</h3>
                <span className="related-card-tag">Seasonal Planning</span>
                <p className="related-card-desc">Month-by-month temperature, festival, and palace hotel rate guide.</p>
                <span className="related-card-link">Explore Seasons <ArrowRight size={15} /></span>
              </div>
            </Link>

            <Link to="/luxury-rajasthan-tour-cost" className="related-card">
              <img src="/images/jaipur/DSC_5623-01.jpeg" alt="Tour Cost Breakdown" className="related-card-img" width="640" height="420" loading="lazy" />
              <div className="related-card-body">
                <h3 className="related-card-title">Rajasthan Tour Cost Per Person</h3>
                <span className="related-card-tag">Pricing Guide</span>
                <p className="related-card-desc">Comprehensive price tiers for luxury palace tours.</p>
                <span className="related-card-link">View Pricing <ArrowRight size={15} /></span>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivateDriverGuide;
