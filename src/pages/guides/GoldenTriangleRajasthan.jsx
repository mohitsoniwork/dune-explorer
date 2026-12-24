import { Link } from 'react-router-dom';
import { Check, Car } from 'lucide-react';
import GuideShell from './GuideShell';

const circuitOptions = [
  {
    name: 'Classic Golden Triangle + Ranthambore (7 Days)',
    route: 'Delhi (2N) - Agra (1N) - Ranthambore Tiger Reserve (2N) - Jaipur (2N)',
    budget: '$2,520 - $4,900+ / person',
    bestFor: 'First-time travelers pairing Taj Mahal heritage with Bengal tiger safaris',
  },
  {
    name: 'Golden Triangle with Udaipur Lake Palaces (8 Days)',
    route: 'Delhi (2N) - Agra (1N) - Jaipur (2N) - Udaipur (3N)',
    budget: '$2,880 - $6,400+ / person',
    bestFor: 'Couples pairing Delhi-Agra-Jaipur with Lake Pichola and Taj Lake Palace',
  },
  {
    name: 'Grand Golden Triangle + Full Rajasthan (12 Days)',
    route: 'Delhi - Agra - Jaipur - Jodhpur - Jaisalmer Desert Camp - Udaipur',
    budget: '$4,320 - $9,800+ / person',
    bestFor: 'Complete palace, desert, and fort loop without backtracking',
  },
];

const segmentCards = [
  {
    days: 'Days 1 - 2',
    city: 'Delhi - Mughal Capitals & Lutyens Heritage',
    drive: 'VIP Delhi Airport (DEL) arrival & private transfer',
    hotel: 'The Oberoi New Delhi / The Leela Palace / The Imperial',
    highlights: [
      'Private historian walk through Humayun Tomb, Qutub Minar, and Old Delhi backstreets',
      'Curated spice market rickshaw exploration without shopping pressure',
      'Flexible rest window to adjust smoothly to local time',
    ],
  },
  {
    days: 'Day 3',
    city: 'Agra - The Taj Mahal at Dawn',
    drive: 'Delhi to Agra (3.5h via Yamuna Expressway)',
    hotel: 'The Oberoi Amarvilas / Tajview Agra',
    highlights: [
      'Sunrise Taj Mahal entry planned when light hits white marble without heavy queues (note: closed Fridays)',
      'Private courtyard exploration of UNESCO-listed Agra Fort',
      'Mehtab Bagh river-bank sunset silhouette opposite the Taj Mahal',
    ],
  },
  {
    days: 'Days 4 - 5',
    city: 'Jaipur - Royal Pink City & Amber Citadel',
    drive: 'Agra to Jaipur (4.5h via Fatehpur Sikri & Chand Baori stepwell)',
    hotel: 'Rambagh Palace / The Oberoi Rajvilas / Samode Haveli',
    highlights: [
      'En-route walk through Fatehpur Sikri and Abhaneri stepwells with private historian',
      'Early jeep ascent up Amber Fort, Hawa Mahal facade photography, and City Palace',
      'Zero-commission Bagru block-printing atelier and Jaipur bazaar walk',
    ],
  },
  {
    days: 'Days 6 - 8',
    city: 'Extension: Udaipur Lake Palaces or Ranthambore Safari',
    drive: 'Jaipur to Ranthambore (3.5h drive) or Udaipur (1h flight / 6h drive)',
    hotel: 'Taj Lake Palace / Oberoi Udaivilas / SUJAN Sher Bagh',
    highlights: [
      'Private solar-boat sunset cruise on Lake Pichola past Jagmandir Island',
      'Optional Ranthambore Zones 1-5 private 4x4 Gypsy tiger safaris',
      'Chauffeur connection to Udaipur (UDR) or Jaipur (JAI) airport for return home',
    ],
  },
];

const goldenFaqs = [
  {
    q: 'How many days do you need for the Golden Triangle with Rajasthan?',
    a: 'Six to seven days covers Delhi, Agra, and Jaipur comfortably with a Ranthambore stop, while eight to twelve days gives you enough pace to continue into Udaipur, Jodhpur, and a luxury desert camp in Jaisalmer.',
  },
  {
    q: 'What day is the Taj Mahal closed, and how should we schedule Agra?',
    a: 'The Taj Mahal is closed every Friday for prayers. Dune Explorer plans your Golden Triangle sequence so Agra falls between Saturday and Thursday, arriving the evening prior for a calm sunrise entry.',
  },
  {
    q: 'Is it better to drive or fly between Delhi, Agra, Jaipur, and Udaipur?',
    a: 'Delhi to Agra (3.5 hours) and Agra to Jaipur (4.5 hours) are smooth modern highways where a private Toyota Innova Crysta saves airport delays and allows stops at Fatehpur Sikri and Chand Baori. For Jaipur to Udaipur or Jaisalmer, you can fly in 1 hour or split the drive via Jodhpur or Ranakpur.',
  },
  {
    q: 'How does Dune Explorer differ from generic Golden Triangle cab companies?',
    a: 'Generic cab quotes often exclude highway tolls, state permits, monuments, or vetted guides, and drivers frequently push commissioned gem or carpet shops. Our Jaipur-operated luxury packages include verified SUVs, government-licensed historians, palace allocations, and zero shopping stops in writing.',
  },
];

const GoldenTriangleRajasthan = () => (
  <GuideShell
    routeKey="golden-triangle-with-rajasthan-luxury-tour"
    heroImage="/images/experiences/heritage-palaces/jaipur-palace-grandeur.jpg"
    heroAlt="Luxury Golden Triangle and Rajasthan Private Palace Tour"
    title="Golden Triangle With Rajasthan Luxury Tour: Routes, Stays and Pricing"
    subtitle="How to expand Delhi, Agra, and Jaipur into Udaipur lake palaces, Ranthambore tiger reserves, or Jaisalmer desert camps by private chauffeur."
    breadcrumbLabel="Golden Triangle + Rajasthan"
    readTime="9 min read"
    editionLabel="2026 Private Circuit Guide"
    faqTitle="Frequently Asked Questions About Golden Triangle & Rajasthan Tours"
    faqs={goldenFaqs}
    sidebarCtaTitle="Customize Your Golden Triangle Route"
    sidebarCtaText="Share your arrival dates in Delhi and whether you want Udaipur lakes, tiger safaris, or Thar Desert glamping. Receive an itemized proposal within 24 hours."
    sidebarCtaButton="Plan Golden Triangle Tour"
    whatsappMessage="Hello Dune Explorer, I would like a custom Golden Triangle with Rajasthan luxury tour proposal"
    whatsappLabel="Chat About This Route"
    sidebarCards={[
      {
        title: '10-Day Rajasthan Blueprint',
        desc: 'Prefer a dedicated Rajasthan circuit from Jaipur to Udaipur with Jaisalmer dunes?',
        to: '/10-day-luxury-rajasthan-itinerary',
        linkText: 'View 10-Day Itinerary',
      },
      {
        title: 'Daily Tour Cost Breakdown',
        desc: 'See exact USD hotel, SUV chauffeur, and guide benchmarks across tiers.',
        to: '/luxury-rajasthan-tour-cost',
        linkText: 'Check Tour Costs',
      },
    ]}
    relatedCards={[
      {
        to: '/7-day-rajasthan-luxury-tour',
        image: '/images/jaipur/DSC_5623-01.jpeg',
        alt: '7-Day Luxury Rajasthan Tour Package',
        title: '7-Day Luxury Rajasthan Tour Packages',
        tag: '1-Week Circuits',
        desc: 'Short-break private routes connecting Jaipur, Jodhpur, Jaisalmer, and Udaipur.',
      },
      {
        to: '/14-day-grand-rajasthan-luxury-itinerary',
        image: '/images/Udaipur/pexels-kushal-verma-123877130-9952977.jpg',
        alt: '14-Day Grand Rajasthan Luxury Tour',
        title: '14-Day Grand Rajasthan Tour Package',
        tag: 'Full Circuit',
        desc: 'Two-week pace combining Golden Triangle, Ranthambore, Jaisalmer, Jawai, and Udaipur.',
      },
      {
        to: '/rajasthan-private-driver-safety-tipping-guide',
        image: '/images/india-village.webp',
        alt: 'Private Driver Safety and Tipping Guide',
        title: 'Safety, Tipping & Zero-Scam Driver Guide',
        tag: 'Travel Standards',
        desc: 'Clear rules on tipping, highway tolls, female traveler safety, and zero-commission touring.',
      },
    ]}
  >
    <p className="guide-lead">
      A private Golden Triangle with Rajasthan luxury tour links Delhi, Agra (Taj Mahal), and{' '}
      <Link to="/destination/jaipur">Jaipur</Link> before extending into{' '}
      <Link to="/destination/udaipur">Udaipur lake palaces</Link>,{' '}
      <Link to="/destination/ranthambore">Ranthambore tiger safaris</Link>, or{' '}
      <Link to="/luxury-jaisalmer-desert-camps">Jaisalmer luxury desert camps</Link>. Packages start at $360 to $1,400+ per person per day with a dedicated SUV chauffeur.{' '}
      <Link to="/plan-journey">Request your 24-hour route quote</Link>.
    </p>

    <h2>Which Golden Triangle and Rajasthan tour package fits your schedule?</h2>
    <p>
      Comparing route length upfront prevents rushed highway transfers between Delhi, Agra, and deeper Rajasthan kingdoms. Choose the circuit matching your available nights:
    </p>

    <div className="guide-table-wrap">
      <table className="guide-table">
        <thead>
          <tr>
            <th scope="col">Circuit Option</th>
            <th scope="col">Night-by-Night Route</th>
            <th scope="col">Indicative Total (Per Person)</th>
            <th scope="col">Best For</th>
          </tr>
        </thead>
        <tbody>
          {circuitOptions.map((item) => (
            <tr key={item.name}>
              <td><strong>{item.name}</strong></td>
              <td>{item.route}</td>
              <td>{item.budget}</td>
              <td>{item.bestFor}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <h2>Day-by-day Golden Triangle with Udaipur or Ranthambore flow</h2>
    <div className="itinerary-timeline">
      {segmentCards.map((item) => (
        <div key={item.days} className="itinerary-day-card">
          <div className="day-header">
            <div>
              <span className="day-badge">{item.days}</span>
              <h3 className="day-destination" style={{ marginTop: '0.4rem', marginBottom: 0 }}>
                {item.city}
              </h3>
            </div>
            <div className="day-travel-time">
              <Car size={15} />
              <span>{item.drive}</span>
            </div>
          </div>

          <div className="day-hotel-callout">
            <strong>Flagship Hotel Pairings:</strong> {item.hotel}
          </div>

          <ul className="day-activities-list">
            {item.highlights.map((act) => (
              <li key={act}>
                <Check size={16} />
                <span>{act}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>

    <h2>Why book with a Jaipur specialist rather than an overseas middleman?</h2>
    <div className="guide-callout">
      <h4>Direct Ground Control From Delhi to Udaipur</h4>
      <p>
        Overseas agencies sub-contract Delhi-Agra-Jaipur transport to local brokers, adding 25% to 40% markup. With Dune Explorer, your{' '}
        <Link to="/private-rajasthan-tour-driver-guide">private Toyota Innova Crysta chauffeur</Link> stays with you end-to-end, while you explore{' '}
        <Link to="/experience/rajasthan-heritage-palaces">royal forts and palaces</Link> and{' '}
        <Link to="/styles/heritage">UNESCO heritage circuits</Link> with zero shopping detours.
      </p>
    </div>
  </GuideShell>
);

export default GoldenTriangleRajasthan;
