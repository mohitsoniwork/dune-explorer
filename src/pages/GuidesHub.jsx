import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Compass, Clock, ArrowRight, ShieldCheck } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { getRouteMeta } from '../data/routeMeta';
import './GuidesHub.css';

export const guidesData = [
  {
    slug: '10-day-luxury-rajasthan-itinerary',
    title: '10-Day Classic Luxury Rajasthan Itinerary',
    category: 'Itinerary',
    badge: 'Flagship Journey',
    readTime: '8 min read',
    summary: 'The definitive circuit: Delhi, Agra (Taj Mahal), Jaipur (Pink City), Jodhpur (Blue City), and Udaipur (City of Lakes) with handpicked 5-star palace accommodations.',
    highlights: ['Oberoi Amarvilas Agra view', 'Private Amber Fort guided exploration', 'Udaipur Lake Pichola sunset boat'],
    image: '/images/jaipur/DSC_5623-01.jpeg',
  },
  {
    slug: 'rajasthan-palace-hotel-itinerary',
    title: 'Rajasthan Palace Hotels & Heritage Stays',
    category: 'Palace Stays',
    badge: 'Royal Heritage',
    readTime: '9 min read',
    summary: 'A curated 12-day palace route staying at Taj Lake Palace, Rambagh Palace, Umaid Bhawan, and SUJÁN Jawai luxury leopard camp.',
    highlights: ['Taj Lake Palace lake-view suites', 'Rambagh Palace royal dining', 'Umaid Bhawan private museum tour'],
    image: '/images/Udaipur/pexels-kushal-verma-123877130-9952977.jpg',
  },
  {
    slug: 'luxury-rajasthan-tour-cost',
    title: 'Luxury Rajasthan Tour Cost Guide (2025-2026)',
    category: 'Costs & Planning',
    badge: 'Pricing & Budget',
    readTime: '7 min read',
    summary: 'Transparent breakdown of 5-star heritage vs ultra-luxury tier pricing, private driver costs, monument VIP entries, and seasonal rate fluctuations.',
    highlights: ['$3,500 - $14,000+ budget tiers', 'Peak season vs shoulder rates', 'Hidden luxury cost insights'],
    image: '/images/jaipur/DSC_5623-01.jpeg',
  },
  {
    slug: 'best-time-to-visit-rajasthan',
    title: 'Best Time to Visit Rajasthan: Season-by-Season',
    category: 'Weather & Timing',
    badge: 'Seasonal Timing',
    readTime: '6 min read',
    summary: 'Detailed climate analysis for winter palace touring (Oct-Mar), wildlife safari prime months, monsoon romance in Udaipur, and avoiding extreme heat.',
    highlights: ['Month-by-month temperature guide', 'Desert Festival & Pushkar timing', 'Monsoon lake retreat guide'],
    image: '/images/jodhpur-fort.webp',
  },
  {
    slug: 'luxury-jaisalmer-desert-camps',
    title: 'Luxury Desert Camp in Jaisalmer & Thar Glamping',
    category: 'Desert & Glamping',
    badge: 'Thar Desert',
    readTime: '7 min read',
    summary: 'Comparing The Serai by SUJAN, Suryagarh, and secluded Khuri private camps vs crowded Sam dunes: rates, dune dinners, and stargazing.',
    highlights: ['SUJÁN The Serai luxury tents', 'Private sunset camel expeditions', 'Live Rajasthani folk music under the stars'],
    image: '/images/jaisalmer-dunes.jpg',
  },
  {
    slug: 'luxury-ranthambore-tiger-safari',
    title: 'Luxury Ranthambore Tiger Safari & Lodge Guide',
    category: 'Wildlife & Safari',
    badge: 'Royal Wildlife',
    readTime: '7 min read',
    summary: 'Exclusive safari planning: private 4x4 Gypsy vs Canter bookings, best tiger zones (1-5), and luxury lodges at Aman-i-Khas and Oberoi Vanyavilas.',
    highlights: ['Private naturalist-guided safaris', 'Aman-i-Khas tented pavilions', 'Zone booking strategy 90 days out'],
    image: '/images/Ranthambore/pexels-amitrai10-37715052.jpg',
  },
  {
    slug: 'rajasthan-luxury-honeymoon',
    title: 'Rajasthan Luxury Honeymoon Itinerary',
    category: 'Occasions',
    badge: 'Romance & Palaces',
    readTime: '8 min read',
    summary: 'Romantic 10-day royal getaway: Lake Pichola candlelit boat dining, desert sunset champagne in Jaisalmer, and couples wellness in Jaipur.',
    highlights: ['Private Udaipur sunset cruise', 'Thar Desert champagne under stars', 'Couple spa rituals at royal retreats'],
    image: '/images/Udaipur/pexels-chetan-jha-624961868-17397822.jpg',
  },
  {
    slug: 'palace-on-wheels-vs-royal-rajasthan',
    title: 'Palace on Wheels vs Royal Rajasthan Luxury Trains',
    category: 'Luxury Trains',
    badge: 'Rail Journeys',
    readTime: '8 min read',
    summary: 'Direct comparison of India\'s top luxury heritage trains: cabins, onboard dining, included excursions, routes, and presidential suites.',
    highlights: ['Palace on Wheels 7-night classic route', 'Maharajas\' Express Heritage of India', 'Butler service & bespoke cabins'],
    image: '/images/Jaisalmer/pexels-axp-photography-500641970-19160088.jpg',
  },
  {
    slug: 'private-rajasthan-tour-driver-guide',
    title: 'Private Rajasthan Chauffeur & Driver Guide',
    category: 'Costs & Planning',
    badge: 'Chauffeur Guide',
    readTime: '6 min read',
    summary: 'Everything you need to know about hiring a private chauffeur in Rajasthan: luxury fleet options (Toyota Crysta, BMW, Mercedes), road etiquette, and tipping.',
    highlights: ['English-speaking vetted chauffeurs', 'Flexible spontaneous stops along scenic routes', 'Zero luggage stress & door-to-door comfort'],
    image: '/images/Jodhpur/pexels-mehul-2025855431-35644782.jpg',
  },
  {
    slug: 'luxury-rajasthan-tour-packages-uk',
    title: 'Luxury Rajasthan Tour Packages for UK & Overseas',
    category: 'Occasions',
    badge: 'UK & Global Guests',
    readTime: '8 min read',
    summary: 'Tailor-made planning for travelers arriving from London Heathrow, Manchester, and North America: direct flight connections, visas, and VIP airport meet & greet.',
    highlights: ['Heathrow to Delhi direct connections', 'VIP expedited airport arrival', 'Dedicated 24/7 UK-friendly concierge'],
    image: '/images/Jaisalmer/pexels-harsh-kukadiya-244412142-37415378.jpg',
  },
  {
    slug: 'luxury-rajasthan-tour-packages-usa',
    title: 'Luxury Rajasthan Tour Packages for US Travelers',
    category: 'Occasions',
    badge: 'US & North America',
    readTime: '9 min read',
    summary: 'Bespoke planning for American luxury travelers: non-stop flights from NYC/SFO/Chicago, 5-star palace suites, private chauffeured SUVs, and transparent USD pricing.',
    highlights: ['Direct non-stop flights from US hubs', 'Taj & Oberoi royal palace suites', 'Dedicated 24/7 on-ground concierge'],
    image: '/images/jaipur/DSC_5623-01.jpeg',
  },
  {
    slug: 'luxury-rajasthan-tour-packages-australia',
    title: 'Luxury Rajasthan Tour Packages for Australian Travelers',
    category: 'Occasions',
    badge: 'Australia & Pacific',
    readTime: '9 min read',
    summary: 'Curated royal escapes for guests from Sydney, Melbourne, and Brisbane: direct non-stop flights, desert glamping in Jaisalmer, and private tiger safaris.',
    highlights: ['Direct flights from Sydney & Melbourne', 'Luxury desert glamping & private dunes', 'Ranthambore private tiger safaris'],
    image: '/images/jaipur/_DSC0038.jpg',
  },
  {
    slug: 'luxury-rajasthan-tour-packages-japan',
    title: 'Luxury Rajasthan Tour Packages for Japanese Travelers',
    category: 'Occasions',
    badge: 'Japan & East Asia',
    readTime: '9 min read',
    summary: 'Thoughtful royal journeys tailored for travelers from Tokyo and Osaka: direct flights from Haneda, serene palace heritage, and immaculate punctuality.',
    highlights: ['Direct non-stop flights from Tokyo Haneda', 'Immaculate private chauffeur luxury', 'Pristine palace stays & mild dining'],
    image: '/images/Udaipur/pexels-chetan-jha-624961868-17397822.jpg',
  },
  {
    slug: 'golden-triangle-with-rajasthan-luxury-tour',
    title: 'Golden Triangle With Rajasthan Luxury Tour Packages',
    category: 'Itinerary',
    badge: 'Delhi · Agra · Jaipur',
    readTime: '9 min read',
    summary: 'Expand Delhi, Agra Taj Mahal sunrise, and Jaipur into Udaipur lake palaces, Ranthambore tiger safaris, or Jaisalmer dunes by private SUV.',
    highlights: ['6 to 12-day custom extensions', 'Taj Mahal dawn scheduling', 'Zero-commission private chauffeurs'],
    image: '/images/experiences/heritage-palaces/jaipur-palace-grandeur.jpg',
  },
  {
    slug: '7-day-rajasthan-luxury-tour',
    title: '7-Day Luxury Rajasthan Tour Package Options',
    category: 'Itinerary',
    badge: '1-Week Circuits',
    readTime: '7 min read',
    summary: 'Three unhurried one-week Rajasthan tour packages covering Jaipur, Jodhpur, and either Udaipur lake palaces or a Jaisalmer desert camp.',
    highlights: ['Jaipur-Jodhpur-Udaipur classic loop', 'Thar Desert glamping 7-day option', 'Transparent USD pricing tiers'],
    image: '/images/jodhpur-fort.webp',
  },
  {
    slug: '14-day-grand-rajasthan-luxury-itinerary',
    title: '14-Day Grand Rajasthan Luxury Tour Package',
    category: 'Itinerary',
    badge: 'Grand Circuit',
    readTime: '10 min read',
    summary: 'Complete two-week royal route linking Delhi, Agra, Ranthambore tigers, Jaipur, Jodhpur, Jaisalmer desert camps, Jawai leopards, and Udaipur.',
    highlights: ['Two nights minimum per royal hub', 'Tigers + Jawai leopards included', 'Flagship Taj & Oberoi palaces'],
    image: '/images/Udaipur/pexels-kushal-verma-123877130-9952977.jpg',
  },
  {
    slug: 'jawai-leopard-safari-rajasthan',
    title: 'Jawai Leopard Safari vs Ranthambore Tiger Reserve',
    category: 'Wildlife & Safari',
    badge: 'Leopards & Tigers',
    readTime: '8 min read',
    summary: 'Side-by-side comparison of SUJAN Jawai granite-hill leopard drives and Ranthambore tiger Zones 1-10: open months, costs, and route fit.',
    highlights: ['Open year-round leopard drives', 'Zero backtracking Jodhpur-Udaipur', 'Relais & Chateaux wilderness camps'],
    image: '/images/experiences/wildlife-safari/ranthambore-bengal-tiger.jpg',
  },
  {
    slug: 'rajasthan-private-driver-safety-tipping-guide',
    title: 'Rajasthan Safety, Scams, Tipping & Driver Standards',
    category: 'Costs & Planning',
    badge: 'Travel Protection',
    readTime: '8 min read',
    summary: 'Essential rules for solo female, family, and senior travelers: avoiding Jaipur shopping scams, driver tipping in USD/INR, and all-in quotes.',
    highlights: ['Zero commissioned shop stops', 'Tolls, permits & driver stay covered', 'Clear USD & INR tipping table'],
    image: '/images/india-village.webp',
  },
  {
    slug: 'visit-india-for-a-week',
    title: 'Visit India for a Week: 7-Day Private India Tours',
    category: 'Itinerary',
    badge: '1-Week India',
    readTime: '8 min read',
    summary: 'Turn 7 days in India into an unhurried private tour of Delhi, Agra Taj Mahal, Jaipur palaces, and Ranthambore tigers or Udaipur lakes.',
    highlights: ['Three 7-day India options', 'Taj Mahal & tiger timing', 'Private chauffeur & hotel tiers'],
    image: '/images/experiences/heritage-palaces/jaipur-palace-grandeur.jpg',
  },
  {
    slug: 'india-evisa-guide-for-tourists',
    title: 'India e-Visa Guide for USA, UK & Australia Tourists',
    category: 'Costs & Planning',
    badge: 'Entry & Visas',
    readTime: '6 min read',
    summary: 'Official Government portal walkthrough covering 30-day vs 5-year e-Visas, documents checklist, eligible airports, and traps to avoid.',
    highlights: ['30-day vs 1-yr / 5-yr e-Visa', 'Official gov.in portal rules', 'Approved within 48-72 hours'],
    image: '/images/home/home-hero.webp',
  },
  {
    slug: 'jaipur-vs-udaipur-vs-jodhpur',
    title: 'Jaipur vs Udaipur vs Jodhpur: Which Cities Should You Visit?',
    category: 'Itinerary',
    badge: 'City Comparison',
    readTime: '7 min read',
    summary: 'Compare atmosphere, palace hotels, crafts, driving links, and recommended nights across Rajasthan top three royal heritage cities.',
    highlights: ['Side-by-side matrix', '2-city vs 3-city pairings', 'Palace hotel tier picks'],
    image: '/images/Udaipur/pexels-chetan-jha-624961868-17397822.jpg',
  },
  {
    slug: 'rajasthan-festivals-calendar',
    title: 'Rajasthan Festivals Calendar (2026 & 2027 Dates)',
    category: 'Costs & Planning',
    badge: 'Festivals',
    readTime: '7 min read',
    summary: 'Official dates for Pushkar Camel Fair, Jaisalmer Desert Festival, Diwali, Jaipur Literature Festival, and private courtyard Royal Holi.',
    highlights: ['Pushkar Fair Nov 17-24, 2026', 'Desert Festival Feb 18-20, 2027', 'Royal Holi Mar 22, 2027'],
    image: '/images/Pushkar/pexels-open-borders-36795132.jpg',
  },
  {
    slug: 'jaipur-to-ranthambore-travel-guide',
    title: 'How to Get from Jaipur & Delhi to Ranthambore (Car vs Train)',
    category: 'Wildlife & Safari',
    badge: 'Safari Transit',
    readTime: '6 min read',
    summary: 'Highway drive times (~3.5h from Jaipur), Sawai Madhopur train trade-offs, and how to catch an afternoon game drive on arrival day.',
    highlights: ['3.5h door-to-door SUV transfer', 'Agra -> Ranthambore -> Jaipur loop', 'Syncing 2:30 PM safari entries'],
    image: '/images/Ranthambore/pexels-amitrai10-37715052.jpg',
  },
];

const categories = ['All Guides', 'Itinerary', 'Palace Stays', 'Costs & Planning', 'Desert & Glamping', 'Wildlife & Safari', 'Occasions'];

const GuidesHub = () => {
  const [activeCategory, setActiveCategory] = useState('All Guides');

  usePageMeta(getRouteMeta('guides'));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredGuides = activeCategory === 'All Guides'
    ? guidesData
    : guidesData.filter((guide) => guide.category === activeCategory);

  return (
    <div className="guides-hub-page">
      {/* Hero Header */}
      <header className="guides-hub-hero">
        <img
          src="/images/jaipur/DSC_5623-01.jpeg"
          alt="Luxury Rajasthan Travel Guides"
          width="1400"
          height="933"
          fetchPriority="high"
          className="guides-hub-hero-img"
        />
        <div className="guides-hub-hero-overlay"></div>
        <div className="container guides-hub-hero-container">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="guides-hub-hero-content"
          >
            <h1>Luxury Rajasthan Travel Guides</h1>
            <p className="guides-hub-hero-desc">
              Curated itineraries, palace hotel insights, and insider advice for royal Indian journeys.
            </p>
          </motion.div>
        </div>
      </header>

      {/* Filter Tabs */}
      <section className="guides-hub-filters-section">
        <div className="container">
          <div className="guides-hub-filters" data-lenis-prevent role="tablist" aria-label="Guides categories">
            {categories.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={activeCategory === cat}
                className={`guides-filter-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Guides Grid */}
      <section className="guides-hub-grid-section">
        <div className="container">
          <div className="guides-hub-grid">
            {filteredGuides.map((guide, idx) => (
              <motion.article
                key={guide.slug}
                className="guide-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
              >
                <Link to={`/${guide.slug}`} className="guide-card-image-wrap" tabIndex={-1} aria-hidden="true">
                  <img
                    src={guide.image}
                    alt={guide.title}
                    width="640"
                    height="420"
                    className="guide-card-image"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/images/jaipur/DSC_5623-01.jpeg';
                    }}
                  />
                  <span className="guide-card-badge">{guide.badge}</span>
                </Link>

                <div className="guide-card-body">
                  <div className="guide-card-meta">
                    <span className="guide-card-category">{guide.category}</span>
                    <span className="guide-card-readtime">
                      <Clock size={13} />
                      {guide.readTime}
                    </span>
                  </div>

                  <h2 className="guide-card-title">
                    <Link to={`/${guide.slug}`}>{guide.title}</Link>
                  </h2>

                  <p className="guide-card-summary">{guide.summary}</p>

                  <ul className="guide-card-highlights">
                    {guide.highlights.map((item, i) => (
                      <li key={i}>
                        <ShieldCheck size={14} className="highlight-icon" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="guide-card-footer">
                    <Link to={`/${guide.slug}`} className="guide-card-link">
                      <span>Read Complete Guide</span>
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="guides-hub-cta-section">
        <div className="container">
          <div className="guides-hub-cta-card">
            <div className="guides-hub-cta-icon">
              <Compass size={36} />
            </div>
            <h2>Ready to Transform These Ideas Into a Bespoke Journey?</h2>
            <p>
              Every itinerary we craft is custom-tailored to your timing, preferred{' '}
              <Link to="/experience/rajasthan-heritage-palaces">palace and fort stays</Link>,{' '}
              <Link to="/experience/thar-desert-adventures">desert expeditions</Link>,{' '}
              <Link to="/experience/rajasthan-luxury-escapes">luxury escapes</Link>, or serene{' '}
              <Link to="/destination/pushkar">Pushkar retreats</Link>. Explore our{' '}
              <Link to="/styles/luxury">luxury</Link>,{' '}
              <Link to="/styles/heritage">heritage</Link>,{' '}
              <Link to="/styles/desert">desert</Link>,{' '}
              <Link to="/styles/wildlife">wildlife</Link>,{' '}
              <Link to="/styles/village">village</Link>, and{' '}
              <Link to="/styles/local">cultural</Link> travel styles or speak with a Jaipur specialist directly.
            </p>
            <div className="guides-hub-cta-actions">
              <Link to="/plan-journey" className="btn btn-primary">
                Plan Your Royal Journey
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Contact Concierge
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GuidesHub;
