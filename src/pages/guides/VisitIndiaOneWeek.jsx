import { Link } from 'react-router-dom';
import { Check, Car } from 'lucide-react';
import GuideShell from './GuideShell';

const oneWeekIndiaRoutes = [
  {
    name: 'Classic India: Delhi, Agra Taj Mahal & Jaipur + Ranthambore (7 Days)',
    stops: '2N Delhi · 1N Agra · 2N Ranthambore · 2N Jaipur',
    budget: '$2,520 - $6,200+ / person',
    highlight: 'Most balanced first-time India week covering monuments, tigers, and Pink City palaces.',
  },
  {
    name: 'Royal Rajasthan & Udaipur Lakes Express (7 Days)',
    stops: '1N Delhi · 2N Jaipur · 1N Jodhpur · 3N Udaipur',
    budget: '$2,600 - $7,500+ / person',
    highlight: 'Best for luxury palaces (Taj Lake Palace & Rambagh) using an open-jaw UDR flight.',
  },
  {
    name: 'Golden Triangle & Pushkar Oasis or Jaisalmer Dunes (7 Days)',
    stops: '1N Delhi · 1N Agra · 2N Jaipur · 2N Jaisalmer Luxury Camp · 1N Return',
    budget: '$2,450 - $6,400+ / person',
    highlight: 'Pairs the Taj Mahal with quiet Thar Desert glamping away from mass tourist camps.',
  },
];

const weekTimeline = [
  {
    days: 'Days 1 - 2',
    city: 'Delhi Arrival & Old/New Delhi Heritage',
    drive: 'Private VIP meet & greet at Indira Gandhi Airport (DEL)',
    stay: 'The Imperial / The Oberoi New Delhi / The Lodhi',
    points: [
      'Recover comfortably from overnight international flights before morning sightseeing',
      'Private guided tour of Humayun Tomb, Qutub Minar, India Gate, and Old Delhi spice lanes',
    ],
  },
  {
    days: 'Day 3',
    city: 'Agra: Sunrise at the Taj Mahal & Agra Fort',
    drive: '3.5h smooth Yamuna Expressway private SUV transfer from Delhi',
    stay: 'The Oberoi Amarvilas / ITC Mughal',
    points: [
      'Sunset Mehtab Bagh river view and dawn entry into the white marble Taj Mahal (closed Fridays)',
      'Curator tour of red sandstone Agra Fort overlooking the Yamuna bend',
    ],
  },
  {
    days: 'Days 4 - 5',
    city: 'Ranthambore Tiger Reserve (or Bharatpur + Fatehpur Sikri)',
    drive: '4.5h scenic drive west into Rajasthan borderlands',
    stay: 'Aman-i-Khas / SUJAN Sher Bagh / Oberoi Vanyavilas',
    points: [
      'Stop en route at UNESCO ghost capital Fatehpur Sikri and Chand Baori stepwell',
      'Evening and morning private open-top 4x4 Gypsy safaris in Ranthambore Zones 1-10',
    ],
  },
  {
    days: 'Days 6 - 7',
    city: 'Jaipur: Amber Fort, City Palace & Departure',
    drive: '3.5h highway drive from Ranthambore to Jaipur (4.5h back to Delhi DEL or fly JAI)',
    stay: 'Rambagh Palace / The Oberoi Rajvilas / Samode Haveli',
    points: [
      'Private sunrise ascent to Amber Fort, Hawa Mahal courtyard photography, and Bagru block printing',
      'Chauffeured transfer directly to Delhi International terminal or Jaipur Airport (JAI)',
    ],
  },
];

const weekIndiaFaqs = [
  {
    q: 'Can you really visit India in a week without feeling exhausted?',
    a: 'Yes, provided you stick strictly to northern India: either the Golden Triangle (Delhi, Agra, Jaipur) paired with Ranthambore tigers, or Rajasthan alone (Jaipur, Jodhpur, Udaipur). Trying to mix Mumbai, Varanasi, Kerala, and Rajasthan inside seven days wastes half the trip in airports.',
  },
  {
    q: 'Should I start in Delhi or Mumbai when visiting India for one week?',
    a: 'For Rajasthan and India\'s classic heritage icons (Taj Mahal, Jaipur palaces, Ranthambore tigers), always fly into Delhi (DEL). Non-stop flights serve Delhi from New York, San Francisco, Chicago, London Heathrow, Sydney, Melbourne, and Tokyo.',
  },
  {
    q: 'How much does a private luxury 1-week India tour cost?',
    a: 'Expect $2,520 to $3,780 per person for boutique 4-star and 5-star heritage stays, and $4,900 to $7,700+ per person for flagship Taj and Oberoi palaces, including private SUV chauffeur, licensed local guides, fuel, tolls, and breakfast.',
  },
];

const VisitIndiaOneWeek = () => (
  <GuideShell
    routeKey="visit-india-for-a-week"
    heroImage="/images/experiences/heritage-palaces/jaipur-palace-grandeur.jpg"
    heroAlt="Visit India for a Week Luxury Rajasthan and Golden Triangle Tour"
    title="How to Visit India for a Week: Three High-Impact 7-Day Private Itineraries"
    subtitle="Turn seven days in India into an unhurried journey across Delhi, Agra Taj Mahal, Jaipur palaces, and Ranthambore tigers with a private chauffeur."
    breadcrumbLabel="Visit India for a Week"
    readTime="8 min read"
    editionLabel="2026 / 2027 Week Blueprint"
    faqTitle="Questions About Visiting India for One Week"
    faqs={weekIndiaFaqs}
    sidebarCtaTitle="Customize Your 1-Week India Trip"
    sidebarCtaText="Share your international arrival flight into Delhi and whether you prefer the Taj Mahal, Udaipur lakes, or Ranthambore safaris."
    sidebarCtaButton="Plan My 7-Day India Tour"
    whatsappMessage="Hello Dune Explorer, I want to visit India for a week and customize a 7-day private tour"
    whatsappLabel="Chat About 1-Week Routes"
    sidebarCards={[
      {
        title: 'See 7-Day Rajasthan Options',
        desc: 'Compare Jaipur-Jodhpur-Udaipur vs Jaisalmer Desert Camp one-week loops.',
        to: '/7-day-rajasthan-luxury-tour',
        linkText: 'View 7-Day Rajasthan',
      },
      {
        title: 'Check India e-Visa Rules',
        desc: 'Official 30-day & 1-year e-Visa requirements for US, UK & Australian passports.',
        to: '/india-evisa-guide-for-tourists',
        linkText: 'Read e-Visa Guide',
      },
    ]}
    relatedCards={[
      {
        to: '/golden-triangle-with-rajasthan-luxury-tour',
        image: '/images/jaipur/DSC_5623-01.jpeg',
        alt: 'Golden Triangle with Rajasthan Tour',
        title: 'Golden Triangle & Rajasthan Luxury Tour',
        tag: 'Delhi · Agra · Jaipur',
        desc: 'Extend past the classic triangle to Udaipur palaces or Ranthambore tigers.',
      },
      {
        to: '/jaipur-vs-udaipur-vs-jodhpur',
        image: '/images/Udaipur/pexels-chetan-jha-624961868-17397822.jpg',
        alt: 'Jaipur vs Udaipur vs Jodhpur Comparison',
        title: 'Jaipur vs Udaipur vs Jodhpur',
        tag: 'City Comparison',
        desc: 'Decide which Rajasthan cities belong in your one-week window.',
      },
      {
        to: '/luxury-rajasthan-tour-cost',
        image: '/images/jodhpur-fort.webp',
        alt: 'Luxury Rajasthan Tour Cost Guide',
        title: 'India & Rajasthan Tour Cost Per Person',
        tag: 'Pricing Tiers',
        desc: 'Full USD budget ranges across boutique heritage and palace hotel tiers.',
      },
    ]}
  >
    <p className="guide-lead">
      Planning to <strong>visit India for a week</strong>? Because driving distances across India are huge, the highest-value 7-day <Link to="/golden-triangle-with-rajasthan-luxury-tour">India tour</Link> focuses on a tight northern corridor: Delhi, Agra (Taj Mahal), <Link to="/destination/jaipur">Jaipur</Link>, and either <Link to="/destination/ranthambore">Ranthambore</Link> tigers or <Link to="/destination/udaipur">Udaipur</Link> lakes by private SUV. <Link to="/plan-journey">Request a tailored 7-day route in 24 hours</Link>.
    </p>

    <h2>Which 7-day India tour itinerary delivers the most without rushing?</h2>
    <div className="guide-table-wrap">
      <table className="guide-table">
        <thead>
          <tr>
            <th scope="col">One-Week Route</th>
            <th scope="col">Overnight Split</th>
            <th scope="col">Indicative Cost (Per Person)</th>
            <th scope="col">Why Travelers Choose It</th>
          </tr>
        </thead>
        <tbody>
          {oneWeekIndiaRoutes.map((route) => (
            <tr key={route.name}>
              <td><strong>{route.name}</strong></td>
              <td>{route.stops}</td>
              <td>{route.budget}</td>
              <td>{route.highlight}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <h2>Sample day-by-day route: One week in Northern India</h2>
    <div className="itinerary-timeline">
      {weekTimeline.map((leg) => (
        <div key={leg.days} className="itinerary-day-card">
          <div className="day-header">
            <div>
              <span className="day-badge">{leg.days}</span>
              <h3 className="day-destination" style={{ marginTop: '0.4rem', marginBottom: 0 }}>
                {leg.city}
              </h3>
            </div>
            <div className="day-travel-time">
              <Car size={15} />
              <span>{leg.drive}</span>
            </div>
          </div>

          <div className="day-hotel-callout">
            <strong>Handpicked Stays:</strong> {leg.stay}
          </div>

          <ul className="day-activities-list">
            {leg.points.map((pt) => (
              <li key={pt}>
                <Check size={16} />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>

    <h2>Before you fly: Visa, packing, and best visiting months</h2>
    <div className="guide-callout">
      <h4>Pre-Trip Planning Checklist</h4>
      <p>
        Apply online at least 7 to 14 days ahead using our <Link to="/india-evisa-guide-for-tourists">India e-Visa guide for US, UK &amp; Australian visitors</Link>, match your week with the ideal weather in our <Link to="/best-time-to-visit-rajasthan">best month to visit Rajasthan calendar</Link>, and review <Link to="/rajasthan-private-driver-safety-tipping-guide">safety &amp; tipping standards</Link> before landing.
      </p>
    </div>
  </GuideShell>
);

export default VisitIndiaOneWeek;
