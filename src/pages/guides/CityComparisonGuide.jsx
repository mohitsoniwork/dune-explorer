import { Link } from 'react-router-dom';
import GuideShell from './GuideShell';

const cityComparisonRows = [
  {
    factor: 'Nicknames & Atmosphere',
    jaipur: 'The Pink City: vibrant bazaar energy, astronomical courts, artisan workshops & grand Rajput forts',
    udaipur: 'City of Lakes: romantic white marble palaces on tranquil Lake Pichola framed by forested hills',
    jodhpur: 'The Blue City: dramatic 400-foot sheer cliff fort looming over quiet indigo residential lanes',
  },
  {
    factor: 'Recommended Stay',
    jaipur: '2 to 3 Nights (gateway city near Delhi/Agra)',
    udaipur: '2 to 3 Nights (slow lakeside unwind at end of tour)',
    jodhpur: '2 Nights (gateway between Jaipur and Jaisalmer dunes)',
  },
  {
    factor: 'Flagship Palace Stays',
    jaipur: 'Rambagh Palace (Taj), Oberoi Rajvilas, Samode Haveli',
    udaipur: 'Taj Lake Palace, Oberoi Udaivilas, The Leela Palace',
    jodhpur: 'Umaid Bhawan Palace (Taj), RAAS Jodhpur, Mihir Garh',
  },
  {
    factor: 'Signature Experiences',
    jaipur: 'Amber Fort sunrise, City Palace private wing, Bagru block printing, hot air ballooning',
    udaipur: 'Private solar-boat sunset charter, Jagmandir dining, miniature art, Sajjangarh Monsoon Palace',
    jodhpur: 'Mehrangarh Fort curator walkthrough, Navchowkiya blue alleys, Bishnoi blackbuck jeep drive',
  },
];

const cityFaqs = [
  {
    q: 'If I only have time for two cities out of Jaipur, Udaipur, and Jodhpur, which should I pick?',
    a: 'For most first-time travelers on a 7-day Rajasthan tour, choose Jaipur (classic Rajput forts, crafts, and proximity to Agra/Delhi) and Udaipur (serene Lake Pichola palaces and romance). Choose Jodhpur instead of Udaipur only if you are continuing west to a Jaisalmer desert camp.',
  },
  {
    q: 'Which city is better for honeymoons and romantic scenery: Jaipur or Udaipur?',
    a: 'Udaipur is India\'s signature romantic retreat. Floating across Lake Pichola by boat to Taj Lake Palace or watching sunset from Ambrai Ghat provides an unhurried lakeside calm that bustling Jaipur cannot replicate.',
  },
  {
    q: 'How do drive times work between Jaipur, Jodhpur, and Udaipur?',
    a: 'Jaipur to Jodhpur takes ~5.5 hours by private Toyota Innova Crysta (breaking cleanly at sacred Pushkar), Jodhpur to Udaipur takes ~4.5 hours via the Ranakpur marble temples (or 2.5 hours each side if stopping overnight in Jawai leopard hills), and direct Udaipur-Jaipur takes ~6 hours.',
  },
];

const CityComparisonGuide = () => (
  <GuideShell
    routeKey="jaipur-vs-udaipur-vs-jodhpur"
    heroImage="/images/Udaipur/pexels-chetan-jha-624961868-17397822.jpg"
    heroAlt="Jaipur vs Udaipur vs Jodhpur Comparison for Rajasthan Tours"
    title="Jaipur vs Udaipur vs Jodhpur: Which Rajasthan Cities Should You Visit?"
    subtitle="Side-by-side comparison of palace hotels, forts, driving links, shopping, and atmosphere so you spend nights where they match your travel style."
    breadcrumbLabel="City Comparison"
    readTime="7 min read"
    editionLabel="Route Planning Guide"
    faqTitle="Comparing Jaipur, Udaipur, and Jodhpur"
    faqs={cityFaqs}
    sidebarCtaTitle="Still Torn Between Cities?"
    sidebarCtaText="Tell us how many nights you have in India and whether you prefer palaces, crafts, or desert dunes; we will balance the route for you."
    sidebarCtaButton="Compare Custom Routes"
    whatsappMessage="Hello Dune Explorer, I want help choosing between Jaipur, Udaipur, and Jodhpur for my Rajasthan tour"
    whatsappLabel="Ask City Advice"
    sidebarCards={[
      {
        title: 'All 6 Rajasthan Destinations',
        desc: 'Browse Jaipur, Udaipur, Jodhpur, Jaisalmer, Ranthambore, and Pushkar together.',
        to: '/destinations',
        linkText: 'See Places to Visit',
      },
      {
        title: 'Compare Palace Hotel Rates',
        desc: 'Nightly USD ranges for Rambagh, Taj Lake Palace, and Umaid Bhawan.',
        to: '/rajasthan-palace-hotel-itinerary',
        linkText: 'View Palace Directory',
      },
    ]}
    relatedCards={[
      {
        to: '/destination/jaipur',
        image: '/images/jaipur/DSC_5623-01.jpeg',
        alt: 'Jaipur Pink City Tour',
        title: 'Jaipur Luxury Tour Itinerary',
        tag: 'Pink City',
        desc: 'Amber Fort, Rambagh Palace, and artisanal block-printing walks.',
      },
      {
        to: '/destination/udaipur',
        image: '/images/Udaipur/pexels-kushal-verma-123877130-9952977.jpg',
        alt: 'Udaipur Lake Pichola Tour',
        title: 'Udaipur City of Lakes Guide',
        tag: 'Romantic Lakes',
        desc: 'Taj Lake Palace stays, private cruises, and Aravalli mountain vistas.',
      },
      {
        to: '/destination/jodhpur',
        image: '/images/jodhpur-fort.webp',
        alt: 'Jodhpur Mehrangarh Fort Tour',
        title: 'Jodhpur Blue City & Forts',
        tag: 'Sun City',
        desc: 'Mehrangarh ramparts, Umaid Bhawan, and Bishnoi village safaris.',
      },
    ]}
  >
    <p className="guide-lead">
      Choosing between <Link to="/destination/jaipur">Jaipur</Link>, <Link to="/destination/udaipur">Udaipur</Link>, and <Link to="/destination/jodhpur">Jodhpur</Link> comes down to days available: <Link to="/7-day-rajasthan-luxury-tour">7-day itineraries</Link> work best with Jaipur + Udaipur (or Jodhpur + Jaisalmer), while a <Link to="/10-day-luxury-rajasthan-itinerary">10-day Rajasthan tour</Link> lets you experience all three at an unhurried pace. Explore our <Link to="/destinations">complete places to visit in Rajasthan</Link>.
    </p>

    <h2>Jaipur vs Udaipur vs Jodhpur at a glance</h2>
    <div className="guide-table-wrap">
      <table className="guide-table">
        <thead>
          <tr>
            <th scope="col">Comparison Area</th>
            <th scope="col">Jaipur (Pink City)</th>
            <th scope="col">Udaipur (Lakes)</th>
            <th scope="col">Jodhpur (Blue City)</th>
          </tr>
        </thead>
        <tbody>
          {cityComparisonRows.map((row) => (
            <tr key={row.factor}>
              <td><strong>{row.factor}</strong></td>
              <td>{row.jaipur}</td>
              <td>{row.udaipur}</td>
              <td>{row.jodhpur}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <h2>How each city fits your itinerary length</h2>
    <div className="guide-callout">
      <h4>Recommended Combinations by Trip Length</h4>
      <ul style={{ paddingLeft: '1.2rem', marginTop: '0.5rem', color: 'var(--color-text-deep)', lineHeight: 1.7 }}>
        <li><strong>If you visit India for a week (7 Days):</strong> Focus on Delhi + Agra Taj Mahal + Jaipur + Ranthambore, OR Jaipur + Jodhpur + Udaipur by private SUV and domestic flight (<Link to="/visit-india-for-a-week">see 1-week India blueprints</Link>).</li>
        <li><strong>For 10 to 12 Days:</strong> Link all three cities cleanly: Jaipur (2N), Jodhpur (2N), <Link to="/luxury-jaisalmer-desert-camps">Jaisalmer desert camps</Link> (2N), Ranakpur/Jawai (1N), and Udaipur (2-3N).</li>
        <li><strong>For Wildlife + Culture:</strong> Pair Jaipur with <Link to="/luxury-ranthambore-tiger-safari">Ranthambore Bengal tigers</Link>, or connect Jodhpur and Udaipur via <Link to="/jawai-leopard-safari-rajasthan">Jawai leopard hills</Link>.</li>
      </ul>
    </div>
  </GuideShell>
);

export default CityComparisonGuide;
