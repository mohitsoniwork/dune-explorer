import { Link } from 'react-router-dom';
import { Check, Car } from 'lucide-react';
import GuideShell from './GuideShell';

const weekOptions = [
  {
    name: 'Option A: The Royal Triangle (Jaipur - Jodhpur - Udaipur)',
    nights: '2N Jaipur · 2N Jodhpur · 3N Udaipur',
    estimate: '$2,520 - $6,900+ / person',
    bestFor: 'Palace hotels, forts, stepwells, and Lake Pichola without desert drives',
  },
  {
    name: 'Option B: Pink City & Thar Desert Camp (Jaipur - Jodhpur - Jaisalmer)',
    nights: '2N Jaipur · 2N Jodhpur · 2N Jaisalmer Luxury Camp · 1N Departure',
    estimate: '$2,450 - $6,200+ / person',
    bestFor: 'Luxury desert camp in Jaisalmer, sunset dunes, and Blue City heritage',
  },
  {
    name: 'Option C: Golden Triangle + Jaipur & Ranthambore (7 Days)',
    nights: '2N Delhi · 1N Agra · 2N Ranthambore · 2N Jaipur',
    estimate: '$2,520 - $5,800+ / person',
    bestFor: 'Taj Mahal sunrise, Bengal tiger safaris, and Amber Fort in one week',
  },
];

const sevenDayFlow = [
  {
    days: 'Days 1 - 2',
    city: 'Jaipur (Pink City & Amber Fort)',
    drive: 'Arrive Jaipur Airport (JAI) or 4.5h private SUV from Delhi',
    hotel: 'Rambagh Palace / The Oberoi Rajvilas / Samode Haveli',
    highlights: [
      'Private sunrise ascent to Amber Fort and guided City Palace residential wing access',
      'Hawa Mahal dawn walk, Jantar Mantar observatory, and zero-commission bazaar artisans',
    ],
  },
  {
    days: 'Days 3 - 4',
    city: 'Jodhpur (Blue City & Mehrangarh Fort)',
    drive: '5.5h smooth toll highway drive via Pushkar (optional lunch stop)',
    hotel: 'Umaid Bhawan Palace / RAAS Jodhpur / Rohet Garh',
    highlights: [
      'Curator-led Mehrangarh Fort rampart walkthrough and indigo old-quarter walk',
      'Private rural Bishnoi jeep excursion or sunset terrace dining overlooking the fort',
    ],
  },
  {
    days: 'Days 5 - 7',
    city: 'Udaipur Lake Palaces (or Jaisalmer Luxury Desert Camp)',
    drive: '4.5h drive via Ranakpur Marble Temple (or 4.5h west to Jaisalmer)',
    hotel: 'Taj Lake Palace / Oberoi Udaivilas (or The Serai / Suryagarh in Jaisalmer)',
    highlights: [
      'Option A: Private Lake Pichola champagne cruise, City Palace, and Udaipur (UDR) flight out Day 7',
      'Option B: Two nights in a secluded luxury desert camp in Jaisalmer with dune dining and stargazing',
    ],
  },
];

const sevenDayFaqs = [
  {
    q: 'Is 7 days enough for a luxury Rajasthan tour package?',
    a: 'Yes, if you focus on three destinations (such as Jaipur, Jodhpur, and Udaipur, OR Jaipur, Jodhpur, and Jaisalmer) rather than rushing across six cities. Spending two to three nights per hub keeps daytime travel relaxed.',
  },
  {
    q: 'How much does a 7-day luxury Rajasthan tour cost per person?',
    a: 'Based on double occupancy, 7-day Boutique Heritage packages average $2,520 to $3,780 per person ($360-$540/day), while Grand Royal Palace stays at Taj Lake Palace and Rambagh Palace average $4,900 to $7,700 per person ($700-$1,100/day).',
  },
  {
    q: 'Which airports save driving time on a 1-week Rajasthan tour?',
    a: 'Fly into Delhi (DEL) or Jaipur (JAI) and depart from Udaipur (UDR) or Jaisalmer (JSA) back via Delhi/Mumbai. Flying open-jaw avoids backtracking 7 to 9 hours on Day 7.',
  },
];

const SevenDayItinerary = () => (
  <GuideShell
    routeKey="7-day-rajasthan-luxury-tour"
    heroImage="/images/jaipur/DSC_5623-01.jpeg"
    heroAlt="7-Day Luxury Rajasthan Tour Package with Private Driver"
    title="7-Day Luxury Rajasthan Tour Package: Three Ideal One-Week Routes"
    subtitle="How to experience Rajasthan palace hotels, Mehrangarh Fort, and either Udaipur lake palaces or a Jaisalmer desert camp in seven relaxed days."
    breadcrumbLabel="7-Day Tour Package"
    readTime="7 min read"
    editionLabel="1-Week Circuit Guide"
    faqTitle="Frequently Asked Questions About 7-Day Rajasthan Tour Packages"
    faqs={sevenDayFaqs}
    sidebarCtaTitle="Build Your 7-Day Rajasthan Package"
    sidebarCtaText="Tell us whether you prefer Lake Pichola palaces, Jaisalmer desert glamping, or the Taj Mahal + tigers. We return an itemized quote in 24 hours."
    sidebarCtaButton="Customize 7-Day Tour"
    whatsappMessage="Hello Dune Explorer, I am interested in a 7-day luxury Rajasthan tour package"
    whatsappLabel="Discuss 1-Week Routes"
    sidebarCards={[
      {
        title: 'Have 10 Days Instead?',
        desc: 'Add Jaisalmer dunes plus Udaipur in one classic loop without skipping either.',
        to: '/10-day-luxury-rajasthan-itinerary',
        linkText: 'Compare 10-Day Route',
      },
      {
        title: 'Jaisalmer Luxury Desert Camps',
        desc: 'See exact camp rates if Option B desert glamping is your top priority.',
        to: '/luxury-jaisalmer-desert-camps',
        linkText: 'Explore Jaisalmer Camps',
      },
    ]}
    relatedCards={[
      {
        to: '/10-day-luxury-rajasthan-itinerary',
        image: '/images/jodhpur-fort.webp',
        alt: '10-Day Luxury Rajasthan Itinerary',
        title: '10-Day Classic Luxury Rajasthan Itinerary',
        tag: 'Most Popular',
        desc: 'Cover Jaipur, Jodhpur, Jaisalmer desert dunes, Ranakpur, and Udaipur.',
      },
      {
        to: '/golden-triangle-with-rajasthan-luxury-tour',
        image: '/images/experiences/heritage-palaces/jaipur-palace-grandeur.jpg',
        alt: 'Golden Triangle with Rajasthan Tour',
        title: 'Golden Triangle With Rajasthan Luxury Tour',
        tag: 'Delhi & Agra',
        desc: 'Pair the Taj Mahal with Jaipur, Ranthambore, or Udaipur lake palaces.',
      },
      {
        to: '/luxury-rajasthan-tour-cost',
        image: '/images/Udaipur/pexels-kushal-verma-123877130-9952977.jpg',
        alt: 'Luxury Rajasthan Tour Cost',
        title: 'Luxury Rajasthan Tour Cost Breakdown',
        tag: 'USD Pricing',
        desc: 'Transparent daily cost ratios for hotels, Innova Crysta chauffeurs, and guides.',
      },
    ]}
  >
    <p className="guide-lead">
      Want to <strong>visit India for a week</strong> or book a 7-day luxury Rajasthan tour package? A 1-week private India tour works best across three hubs so you spend mornings at forts rather than on highways. Pick{' '}
      <Link to="/destination/jaipur">Jaipur</Link>-<Link to="/destination/jodhpur">Jodhpur</Link>-<Link to="/destination/udaipur">Udaipur</Link> for lake palaces,{' '}
      <Link to="/destination/jaisalmer">Jaisalmer</Link> for a private Thar Desert camp, or combine Delhi and the Taj Mahal via our{' '}
      <Link to="/visit-india-for-a-week">1-week India tour planner</Link>. Rates average $360 to $1,100+ per person/day.{' '}
      <Link to="/plan-journey">Request your 1-week itinerary</Link> or browse our{' '}
      <Link to="/faq">travel FAQ</Link> and{' '}
      <Link to="/gallery">photo gallery</Link>.
    </p>

    <h2>Comparing the best 7-day luxury Rajasthan tour packages</h2>
    <div className="guide-table-wrap">
      <table className="guide-table">
        <thead>
          <tr>
            <th scope="col">1-Week Package</th>
            <th scope="col">Night Split</th>
            <th scope="col">Estimated Package Range</th>
            <th scope="col">Ideal Travel Focus</th>
          </tr>
        </thead>
        <tbody>
          {weekOptions.map((opt) => (
            <tr key={opt.name}>
              <td><strong>{opt.name}</strong></td>
              <td>{opt.nights}</td>
              <td>{opt.estimate}</td>
              <td>{opt.bestFor}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <h2>Day-by-day one-week royal circuit (Option A &amp; Option B)</h2>
    <div className="itinerary-timeline">
      {sevenDayFlow.map((item) => (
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
            <strong>Recommended Stays:</strong> {item.hotel}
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

    <h2>Should you upgrade a 7-day trip to 10 or 14 days?</h2>
    <div className="guide-callout">
      <h4>Balancing Heritage, Desert, and Wildlife</h4>
      <p>
        If your schedule stretches to 10 days, see our flagship{' '}
        <Link to="/10-day-luxury-rajasthan-itinerary">10-day luxury Rajasthan itinerary</Link> covering both Jaisalmer dunes and Udaipur. Have two full weeks? Our{' '}
        <Link to="/14-day-grand-rajasthan-luxury-itinerary">14-day grand Rajasthan package</Link> adds the Taj Mahal, Ranthambore tigers, and{' '}
        <Link to="/jawai-leopard-safari-rajasthan">Jawai leopards</Link> without rushed drives.
      </p>
    </div>
  </GuideShell>
);

export default SevenDayItinerary;
