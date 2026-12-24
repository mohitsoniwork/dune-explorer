import { Link } from 'react-router-dom';
import GuideShell from './GuideShell';

const evisaOptions = [
  {
    type: '30-Day e-Tourist Visa',
    entries: 'Double entry within 30 days of first arrival',
    applyWindow: '4 to 30 days before your arrival flight',
    idealFor: '7-day, 10-day, and 14-day Rajasthan & Golden Triangle holidays',
  },
  {
    type: '1-Year e-Tourist Visa',
    entries: 'Multiple entry (max 90 or 180 days per stay by nationality)',
    applyWindow: 'Up to 120 days ahead (valid 365 days from issue)',
    idealFor: 'Travelers planning winter trips plus return visits or flexible dates',
  },
  {
    type: '5-Year e-Tourist Visa',
    entries: 'Multiple entry across 5 full years',
    applyWindow: 'Up to 120 days before travel',
    idealFor: 'Frequent India visitors from the USA, UK, Canada & Australia',
  },
];

const documentChecklist = [
  ['Valid Passport', 'At least 6 months validity remaining from arrival date, plus 2 blank pages'],
  ['Digital Face Photo', 'Recent front-facing photo against a plain light/white background (JPEG)'],
  ['Passport Bio Scan', 'PDF scan of your passport information page (clear edges, no glare)'],
  ['Arrival Airport', 'e-Visa entry is valid at Delhi (DEL), Mumbai (BOM), Jaipur (JAI), and 25+ designated airports'],
  ['Hotel & Local Sponsor', 'Your first-night hotel name/address or Dune Explorer Jaipur operations contact'],
];

const evisaFaqs = [
  {
    q: 'Which official website should tourists use for an India e-Visa?',
    a: 'Apply only on the official Government of India website (indianvisaonline.gov.in/evisa). Third-party commercial sites charge $60-$150 extra service fees for the exact same form.',
  },
  {
    q: 'How long does India e-Visa approval take for US, UK, and Australian citizens?',
    a: 'Most clean applications are approved by email (ETA, Electronic Travel Authorization) within 48 to 72 hours. Apply at least 10 days before departure to avoid pre-flight stress.',
  },
  {
    q: 'Do I print my Electronic Travel Authorization (ETA)?',
    a: 'Yes. Bring one printed copy of your granted ETA alongside your passport when boarding your flight and clearing immigration in Delhi, Mumbai, or Jaipur.',
  },
];

const IndiaEvisaGuide = () => (
  <GuideShell
    routeKey="india-evisa-guide-for-tourists"
    heroImage="/images/home/home-hero.webp"
    heroAlt="India Tourist e-Visa Guide for USA UK and Australia"
    title="India e-Visa Guide for Tourists (USA, UK, Australia & Europe)"
    subtitle="Official application windows, 30-day vs 5-year tourist options, document checklist, and common mistakes to avoid before your Rajasthan tour."
    breadcrumbLabel="India e-Visa Guide"
    readTime="6 min read"
    editionLabel="2026 / 2027 Entry Guide"
    faqTitle="Frequently Asked Questions About the India Tourist e-Visa"
    faqs={evisaFaqs}
    sidebarCtaTitle="Need Invitation & Hotel Confirmation?"
    sidebarCtaText="Every booked Dune Explorer guest receives verified hotel details and our Jaipur local reference info to complete the e-Visa form in minutes."
    sidebarCtaButton="Plan My Rajasthan Tour"
    whatsappMessage="Hello Dune Explorer, I am planning a trip to Rajasthan and have questions about the India e-Visa"
    whatsappLabel="Ask Entry Questions"
    sidebarCards={[
      {
        title: 'Tours for US Travelers',
        desc: 'Non-stop JFK/SFO/ORD flights and transparent USD luxury tour packages.',
        to: '/luxury-rajasthan-tour-packages-usa',
        linkText: 'View US Packages',
      },
      {
        title: 'Tours for UK & Australia',
        desc: 'GBP & AUD guidance with Heathrow, Sydney & Melbourne flight tips.',
        to: '/luxury-rajasthan-tour-packages-uk',
        linkText: 'View UK Packages',
      },
    ]}
    relatedCards={[
      {
        to: '/luxury-rajasthan-tour-packages-usa',
        image: '/images/jaipur/DSC_5623-01.jpeg',
        alt: 'Rajasthan Tours for US Travelers',
        title: 'Luxury Rajasthan Tours from USA',
        tag: 'US Travelers',
        desc: 'USD packages, JFK/SFO flights, and Thanksgiving to Spring Break timing.',
      },
      {
        to: '/luxury-rajasthan-tour-packages-australia',
        image: '/images/jaipur/_DSC0038.jpg',
        alt: 'Rajasthan Tours from Australia',
        title: 'Rajasthan Luxury Tours from Australia',
        tag: 'Australia',
        desc: 'AUD equivalents, Qantas/Air India non-stops, and December-January warmth.',
      },
      {
        to: '/visit-india-for-a-week',
        image: '/images/experiences/heritage-palaces/jaipur-palace-grandeur.jpg',
        alt: 'Visit India for a Week',
        title: 'Visit India for a Week (7-Day Blueprint)',
        tag: '1-Week Routes',
        desc: 'Turn 7 days into a relaxed private Golden Triangle & Rajasthan loop.',
      },
    ]}
  >
    <p className="guide-lead">
      Citizens of the United States, United Kingdom, Australia, Canada, Japan, and most European nations qualify for India&apos;s online <strong>e-Tourist Visa</strong> before flying into Delhi (DEL), Mumbai (BOM), or <Link to="/destination/jaipur">Jaipur (JAI)</Link>. Apply on the official Government portal for your <Link to="/7-day-rajasthan-luxury-tour">7-day</Link> or <Link to="/10-day-luxury-rajasthan-itinerary">10-day Rajasthan tour</Link> and avoid unofficial agency fee markups.
    </p>

    <h2>Comparing India e-Tourist Visa options (30-Day, 1-Year &amp; 5-Year)</h2>
    <div className="guide-table-wrap">
      <table className="guide-table">
        <thead>
          <tr>
            <th scope="col">e-Visa Option</th>
            <th scope="col">Entries Allowed</th>
            <th scope="col">When to Apply</th>
            <th scope="col">Best For</th>
          </tr>
        </thead>
        <tbody>
          {evisaOptions.map((opt) => (
            <tr key={opt.type}>
              <td><strong>{opt.type}</strong></td>
              <td>{opt.entries}</td>
              <td>{opt.applyWindow}</td>
              <td>{opt.idealFor}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <h2>Required Documents Checklist</h2>
    <div className="guide-table-wrap">
      <table className="guide-table">
        <thead>
          <tr>
            <th scope="col">Item</th>
            <th scope="col">Official Requirement</th>
          </tr>
        </thead>
        <tbody>
          {documentChecklist.map(([item, req]) => (
            <tr key={item}>
              <td><strong>{item}</strong></td>
              <td>{req}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <h2>4 mistakes that delay or complicate tourist e-Visa approvals</h2>
    <div className="guide-callout">
      <h4>Avoid Unofficial Resellers &amp; Window Timing Traps</h4>
      <ul style={{ paddingLeft: '1.2rem', marginTop: '0.5rem', color: 'var(--color-text-deep)', lineHeight: 1.7 }}>
        <li><strong>Avoid paid lookalike URLs:</strong> Check that the address ends cleanly in <code>gov.in</code> (`indianvisaonline.gov.in`) before paying by card.</li>
        <li><strong>Watch the 30-day entry window:</strong> A 30-day e-Visa expires if your arrival flight lands past the printed ETA arrival cutoff. If your trip is over 35 days away, either wait until inside 30 days or pick the 1-Year option.</li>
        <li><strong>Do not crop shoulders out of photos:</strong> Blurry webcam shots or shadowed passport scans trigger rejection without fee refunds.</li>
        <li><strong>Print your ETA before boarding:</strong> Airline check-in desks in London, New York, Sydney, and Tokyo check paper or PDF ETA copies alongside passports.</li>
      </ul>
    </div>
  </GuideShell>
);

export default IndiaEvisaGuide;
