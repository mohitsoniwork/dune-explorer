import { Link } from 'react-router-dom';
import { Check, Car } from 'lucide-react';
import GuideShell from './GuideShell';

const fourteenDayStops = [
  {
    days: 'Days 1 - 3',
    city: 'Delhi & Agra (Taj Mahal Sunrise)',
    drive: 'DEL Airport arrival + 3.5h Yamuna Expressway to Agra',
    hotel: 'The Oberoi New Delhi + The Oberoi Amarvilas Agra',
    highlights: [
      'Private historian tours of Old & New Delhi monuments and tranquil spice markets',
      'Sunrise Taj Mahal visit, Agra Fort, and Fatehpur Sikri en route west into Rajasthan',
    ],
  },
  {
    days: 'Days 4 - 5',
    city: 'Ranthambore Tiger Reserve (Bengal Tigers)',
    drive: 'Agra to Ranthambore (4.5h private SUV)',
    hotel: 'Aman-i-Khas / SUJAN Sher Bagh / Oberoi Vanyavilas',
    highlights: [
      'Three private 4x4 Gypsy game drives across core Zones 1-5 with veteran naturalists',
      'Candlelit wilderness camp dining between morning and afternoon safaris',
    ],
  },
  {
    days: 'Days 6 - 7',
    city: 'Jaipur (The Royal Pink City)',
    drive: 'Ranthambore to Jaipur (3.5h drive)',
    hotel: 'Rambagh Palace / The Oberoi Rajvilas',
    highlights: [
      'Amber Fort early ascent, private Chandra Mahal courtyard entry, and sunrise balloon flight',
      'Zero-commission master block-printing workshop and royal dinner at 1135 AD',
    ],
  },
  {
    days: 'Days 8 - 9',
    city: 'Jodhpur & Pushkar Oasis',
    drive: 'Jaipur to Jodhpur (5.5h scenic drive stopping at sacred Lake Pushkar)',
    hotel: 'Umaid Bhawan Palace / RAAS Jodhpur',
    highlights: [
      'Curator tour of Mehrangarh Fort, blue old-quarter heritage walk, and Bishnoi village safari',
      'Sunset terrace cocktails with illuminated cliffside fort views',
    ],
  },
  {
    days: 'Days 10 - 11',
    city: 'Jaisalmer & Private Thar Desert Glamping',
    drive: 'Jodhpur to Jaisalmer (4.5h desert highway)',
    hotel: 'The Serai (SUJAN) / Suryagarh / Dune Explorer Private Camp',
    highlights: [
      'Golden Sonar Fort walk, Patwon Ki Haveli, and secluded Khuri or Bherwa dunes',
      'Private camel trek, chef-prepared dune banquet, and acoustic Manganiyar folk evening',
    ],
  },
  {
    days: 'Days 12 - 14',
    city: 'Jawai Leopard Country, Ranakpur & Udaipur',
    drive: 'Jaisalmer -> Jawai (4.5h) -> Ranakpur -> Udaipur (2.5h, UDR departure)',
    hotel: 'SUJAN Jawai / Rawla Narlai + Taj Lake Palace / Oberoi Udaivilas',
    highlights: [
      'Dawn granite-hill 4x4 leopard tracking drive and 1,444-pillar Ranakpur marble temple',
      'Lake Pichola sunset champagne boat charter and farewell palace suite nights in Udaipur',
    ],
  },
];

const fourteenDayFaqs = [
  {
    q: 'Why is 14 days the gold standard for a luxury Rajasthan tour package?',
    a: 'Two weeks is the minimum duration that lets international travelers include Agra (Taj Mahal), Ranthambore Bengal tigers, Jaipur, Jodhpur, a secluded Jaisalmer desert camp, Jawai leopards, and Udaipur lake palaces with two-night minimum stays everywhere.',
  },
  {
    q: 'What does a 14-day grand Rajasthan luxury tour cost per person?',
    a: 'Double-occupancy 14-day luxury packages typically range from $5,040-$7,560 per person in Boutique Heritage stays ($360-$540/day) to $8,500-$13,200+ per person when anchoring Grand Royal Palace suites (Taj Lake Palace, Rambagh, Umaid Bhawan) and tented safaris (Aman-i-Khas, SUJAN Jawai).',
  },
  {
    q: 'Can we shorten long desert drives with a domestic flight on Day 11 or 12?',
    a: 'Yes. During October to March winter schedules, seasonal flights run from Jaisalmer (JSA) and Jodhpur (JDH) toward Delhi, Jaipur, or Mumbai, or your private chauffeur can split the Jaisalmer-to-Udaipur leg smoothly via Jodhpur and Jawai.',
  },
];

const FourteenDayItinerary = () => (
  <GuideShell
    routeKey="14-day-grand-rajasthan-luxury-itinerary"
    heroImage="/images/Udaipur/pexels-kushal-verma-123877130-9952977.jpg"
    heroAlt="14-Day Grand Luxury Rajasthan Tour Package Itinerary"
    title="14-Day Grand Rajasthan Tour Package: Palaces, Desert and Twin Safaris"
    subtitle="The complete two-week bespoke itinerary pairing Delhi, the Taj Mahal, Ranthambore Bengal tigers, Jaipur, Jodhpur, Jaisalmer desert camps, Jawai leopards, and Udaipur."
    breadcrumbLabel="14-Day Grand Circuit"
    readTime="10 min read"
    editionLabel="Signature 2-Week Edition"
    faqTitle="Frequently Asked Questions About 14-Day Rajasthan Tours"
    faqs={fourteenDayFaqs}
    sidebarCtaTitle="Reserve This Two-Week Royal Circuit"
    sidebarCtaText="Because Ranthambore Zones 1-5 permits and flagship palace suites fill months ahead, share your target window early for an itemized quote."
    sidebarCtaButton="Customize 14-Day Package"
    whatsappMessage="Hello Dune Explorer, I would like a quote for the 14-day grand luxury Rajasthan tour package"
    whatsappLabel="Speak With Tour Director"
    sidebarCards={[
      {
        title: 'Compare With 10-Day Circuit',
        desc: 'Short on time? Focus purely on Jaipur, Jodhpur, Jaisalmer, and Udaipur in 10 days.',
        to: '/10-day-luxury-rajasthan-itinerary',
        linkText: 'View 10-Day Route',
      },
      {
        title: 'Palace Hotels Ranked',
        desc: 'Compare Taj Lake Palace, Rambagh Palace, Umaid Bhawan, and boutique forts.',
        to: '/rajasthan-palace-hotel-itinerary',
        linkText: 'Compare Palace Hotels',
      },
    ]}
    relatedCards={[
      {
        to: '/luxury-jaisalmer-desert-camps',
        image: '/images/jaisalmer-dunes.jpg',
        alt: 'Luxury Desert Camp in Jaisalmer',
        title: 'Luxury Desert Camp in Jaisalmer Guide',
        tag: 'Thar Desert',
        desc: 'Comparing The Serai, Suryagarh, and secluded Khuri camps for Nights 10-11.',
      },
      {
        to: '/jawai-leopard-safari-rajasthan',
        image: '/images/experiences/wildlife-safari/ranthambore-bengal-tiger.jpg',
        alt: 'Jawai Leopard vs Ranthambore Tiger Safari',
        title: 'Jawai Leopard vs Ranthambore Safari',
        tag: 'Twin Safaris',
        desc: 'How this 14-day itinerary integrates both Bengal tigers and Jawai leopards.',
      },
      {
        to: '/luxury-rajasthan-tour-packages-usa',
        image: '/images/jaipur/DSC_5623-01.jpeg',
        alt: 'US Luxury Rajasthan Tour Packages',
        title: 'International Flights & Package Pricing',
        tag: 'Long-Haul Guide',
        desc: 'Explore 14-day regional flight planning and transparent USD billing.',
      },
    ]}
  >
    <p className="guide-lead">
      Our 14-day grand Rajasthan luxury tour package links Delhi, Agra (Taj Mahal),{' '}
      <Link to="/destination/ranthambore">Ranthambore</Link>, <Link to="/destination/jaipur">Jaipur</Link>,{' '}
      <Link to="/destination/pushkar">Pushkar</Link>, <Link to="/destination/jodhpur">Jodhpur</Link>,{' '}
      <Link to="/luxury-jaisalmer-desert-camps">Jaisalmer desert camps</Link>,{' '}
      <Link to="/jawai-leopard-safari-rajasthan">Jawai leopard hills</Link>, and{' '}
      <Link to="/destination/udaipur">Udaipur</Link> with a single private SUV chauffeur ($8,300-$13,200+ flagship tier).{' '}
      <Link to="/plan-journey">Plan your 2-week journey</Link>.
    </p>

    <h2>Two-week grand circuit overview table</h2>
    <div className="guide-table-wrap">
      <table className="guide-table">
        <thead>
          <tr>
            <th scope="col">Days</th>
            <th scope="col">Region</th>
            <th scope="col">Transfer Details</th>
            <th scope="col">Flagship Luxury Pairings</th>
          </tr>
        </thead>
        <tbody>
          {fourteenDayStops.map((stop) => (
            <tr key={stop.days}>
              <td><strong>{stop.days}</strong></td>
              <td>{stop.city}</td>
              <td>{stop.drive}</td>
              <td>{stop.hotel}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <h2>Detailed two-week royal pace breakdown</h2>
    <div className="itinerary-timeline">
      {fourteenDayStops.map((item) => (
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
            <strong>Iconic Luxury Stays:</strong> {item.hotel}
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

    <h2>Best seasonal months for this two-week route</h2>
    <div className="guide-callout" style={{ borderLeftColor: 'var(--color-sand)' }}>
      <h4>October Through March Fits All Eight Destinations Simultaneously</h4>
      <p>
        Because Ranthambore closes July to September and Thar Desert temperatures peak May-June, check our{' '}
        <Link to="/best-time-to-visit-rajasthan">month-by-month Rajasthan calendar</Link> alongside{' '}
        <Link to="/luxury-rajasthan-tour-cost">daily USD pricing tiers</Link> so both safaris and desert camps run at peak comfort.
      </p>
    </div>
  </GuideShell>
);

export default FourteenDayItinerary;
