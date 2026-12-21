import { Link } from 'react-router-dom';
import GuideShell from './GuideShell';

const tippingRows = [
  {
    role: 'Dedicated Multi-Day Private Chauffeur',
    usd: '$15 - $25 / day per party',
    inr: 'INR 1,300 - 2,100 / day',
    timing: 'Presented in a sealed envelope on your final farewell day',
  },
  {
    role: 'Licensed Full-Day City Historian / Guide',
    usd: '$10 - $20 / full day per party',
    inr: 'INR 850 - 1,700 / day',
    timing: 'Given at the end of your city tour (e.g. Jaipur, Agra, Udaipur)',
  },
  {
    role: 'Safari Naturalist & Gypsy Tracker',
    usd: '$10 - $15 / game drive combined',
    inr: 'INR 800 - 1,200 / drive',
    timing: 'Split smoothly at the end of your Ranthambore or Jawai drive',
  },
  {
    role: 'Palace Hotel Bellhops & Housekeeping',
    usd: '$2 - $5 per service',
    inr: 'INR 200 - 400 per service',
    timing: 'Per luggage delivery or check-out concierge gratuity',
  },
];

const scamProtections = [
  {
    title: 'Zero Commissioned Shopping Detours in Writing',
    desc: 'Low-cost operators and independent taxi drivers earn 20-40% commissions by steering tourists into gem, carpet, or textile "government emporiums". Dune Explorer strictly forbids unrequested shopping detours; you only visit master artisan studios when you explicitly ask.',
  },
  {
    title: 'Yellow-Plate Commercial Permits, Tolls & Driver Lodging Included',
    desc: 'Genuine tourist vehicles in Rajasthan carry commercial yellow plates, interstate border permits, comprehensive passenger insurance, and highway FASTag tolls. Our quotes include driver meals and lodging 100%, so no surprise highway cash demands ever occur.',
  },
  {
    title: 'Solo Female, Senior & Multi-Generational Safety',
    desc: 'Every chauffeur is background-verified by our Jaipur family desk, speaks conversational English, stays in direct WhatsApp contact with operations, and coordinates smooth lobby handoffs at palace hotels and monuments.',
  },
  {
    title: 'Licensed Historians vs Tout "Guides"',
    desc: 'Outside major gates like Amber Fort or the Taj Mahal, unofficial touts offer cheap tours before pushing souvenir shops. Dune Explorer pairs you exclusively with government-licensed Ministry of Tourism historians.',
  },
];

const safetyFaqs = [
  {
    q: 'Is Rajasthan safe for solo female travelers and senior guests?',
    a: 'Yes, when structured with pre-vetted private transport and reliable palace or heritage properties. Having a single dedicated chauffeur through your entire circuit, airport curbside meet-and-greet, and 24/7 Jaipur concierge check-ins removes train-station hassles and late-night taxi uncertainty.',
  },
  {
    q: 'Does a private Rajasthan driver quote include fuel, state permits, tolls, and driver lodging?',
    a: 'At Dune Explorer, yes: every vehicle quote covers fuel, Rajasthan and UP/Delhi interstate border permits, highway tolls, parking fees, and dedicated driver lodging and meal allowances. Always insist on getting these four items in writing with any India tour operator.',
  },
  {
    q: 'How do private operators guarantee no commission shopping stops in Jaipur?',
    a: 'Commission traps happen when drivers work below-cost day rates and rely on shop kickbacks. We compensate vetted drivers fairly on fixed luxury retainers and include a strict written no-shopping-detour policy on every itinerary.',
  },
  {
    q: 'Should guests book palace hotels separately or through the local tour operator?',
    a: 'Either works, though booking hotels + chauffeur together under one Jaipur DMC locks contracted palace inventory, protects inter-city logistics if flights shift, and gives you a single 24/7 escalation desk in India.',
  },
];

const RajasthanSafetyTippingGuide = () => (
  <GuideShell
    routeKey="rajasthan-private-driver-safety-tipping-guide"
    heroImage="/images/india-village.webp"
    heroAlt="Private Rajasthan Chauffeur Safety, Tipping and Zero-Commission Standards"
    title="Rajasthan Safety, Scams, Tipping and Private Driver Standards"
    subtitle="What international, solo female, and senior travelers need to know about all-inclusive SUV quotes, avoiding Jaipur shopping traps, and customary tipping in India."
    breadcrumbLabel="Safety, Scams & Tipping"
    readTime="8 min read"
    editionLabel="Traveler Protection Guide"
    faqTitle="Frequently Asked Questions: Safety, Scams & Driver Quotes"
    faqs={safetyFaqs}
    sidebarCtaTitle="Travel With Zero Shopping Pressure"
    sidebarCtaText="Every Dune Explorer journey runs with vetted family-network chauffeurs, licensed city historians, and transparent all-in vehicle pricing."
    sidebarCtaButton="Request Safe Private Tour"
    whatsappMessage="Hello Dune Explorer, I have questions about private driver safety and touring standards in Rajasthan"
    whatsappLabel="Message Operations Desk"
    sidebarCards={[
      {
        title: 'Fleet & Vehicle Specs',
        desc: 'Compare luggage space and comfort in our Toyota Innova Crysta, Fortuner, and executive vans.',
        to: '/private-rajasthan-tour-driver-guide',
        linkText: 'Inspect Chauffeur Fleet',
      },
      {
        title: 'Transparent Daily Costs',
        desc: 'Understand the 15-20% transport budget share inside a luxury Rajasthan package.',
        to: '/luxury-rajasthan-tour-cost',
        linkText: 'See Cost Breakdown',
      },
    ]}
    relatedCards={[
      {
        to: '/private-rajasthan-tour-driver-guide',
        image: '/images/Jodhpur/pexels-mehul-2025855431-35644782.jpg',
        alt: 'Private Driver Rajasthan Fleet Guide',
        title: 'Private Rajasthan Chauffeur & Fleet Guide',
        tag: 'Vehicles & Guides',
        desc: 'Innova Crysta vs Fortuner specs and driver vs city historian roles.',
      },
      {
        to: '/golden-triangle-with-rajasthan-luxury-tour',
        image: '/images/experiences/heritage-palaces/jaipur-palace-grandeur.jpg',
        alt: 'Golden Triangle and Rajasthan Luxury Tour',
        title: 'Golden Triangle With Rajasthan Luxury Tour',
        tag: 'Private Route',
        desc: 'See how Delhi, Agra, Jaipur, and Udaipur connect safely door-to-door.',
      },
      {
        to: '/faq',
        image: '/images/home-hero.webp',
        alt: 'Dune Explorer Rajasthan FAQs',
        title: 'Complete Rajasthan Luxury Travel FAQs',
        tag: 'Booking & Visas',
        desc: 'Quick answers on deposits, e-Visas, custom pacing, and concierge help.',
      },
    ]}
  >
    <p className="guide-lead">
      Rajasthan is safe and deeply welcoming for couples, families, seniors, and solo female travelers when booked with a vetted private operator. Our{' '}
      <Link to="/private-rajasthan-tour-driver-guide">chauffeur quotes</Link> ($80-$150/day vehicle rate) include fuel, state permits, tolls, and driver lodging with zero commissioned shopping stops across{' '}
      <Link to="/destination/jaipur">Jaipur</Link>, <Link to="/destination/jodhpur">Jodhpur</Link>, and{' '}
      <Link to="/destination/udaipur">Udaipur</Link>. <Link to="/plan-journey">Plan a stress-free private tour</Link>.
    </p>

    <h2>How Dune Explorer eliminates tourist scams and driver markups</h2>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.2rem', margin: '1.5rem 0 2rem' }}>
      {scamProtections.map((item) => (
        <div
          key={item.title}
          className="guide-callout"
          style={{ margin: 0, borderLeftWidth: '3px', borderLeftColor: 'var(--color-gold)' }}
        >
          <h3 style={{ color: 'var(--color-oxblood)', marginTop: 0, marginBottom: '0.45rem', fontSize: '1.05rem', fontWeight: 700 }}>
            {item.title}
          </h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--color-text-deep)', margin: 0, lineHeight: 1.6 }}>{item.desc}</p>
        </div>
      ))}
    </div>

    <h2>Tipping guidelines for drivers, guides, and safari staff in Rajasthan</h2>
    <p>
      Tipping in India is always discretionary and appreciates attentive care. Keep smaller Indian Rupee notes (INR 200 and 500) ready for daily monument guides and palace porters:
    </p>
    <div className="guide-table-wrap">
      <table className="guide-table">
        <thead>
          <tr>
            <th scope="col">Role</th>
            <th scope="col">Customary Range (USD)</th>
            <th scope="col">Equivalent (INR)</th>
            <th scope="col">When to Tip</th>
          </tr>
        </thead>
        <tbody>
          {tippingRows.map((row) => (
            <tr key={row.role}>
              <td><strong>{row.role}</strong></td>
              <td>{row.usd}</td>
              <td>{row.inr}</td>
              <td>{row.timing}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <h2>Checklist before hiring any private car and driver in India</h2>
    <div className="guide-callout" style={{ borderLeftColor: 'var(--color-forest)' }}>
      <h4>5 Questions Every Guest Should Confirm Upfront</h4>
      <p>
        Before confirming any operator from Delhi or Rajasthan, verify: (1) commercial yellow-plate registration and passenger insurance, (2) interstate border taxes included for Delhi-Agra-Rajasthan crossings, (3) driver lodging covered separately by the agency, (4) clean daily bottled water and sealed AC vehicle hygiene, and (5) written{' '}
        <Link to="/payment-policy">booking &amp; cancellation protections</Link>. Read our guest{' '}
        <Link to="/stories">travel dispatches</Link> or <Link to="/contact">message our Jaipur desk</Link> anytime.
      </p>
    </div>
  </GuideShell>
);

export default RajasthanSafetyTippingGuide;
