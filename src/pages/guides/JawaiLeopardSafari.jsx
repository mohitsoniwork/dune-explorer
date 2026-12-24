import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import GuideShell from './GuideShell';

const comparisonRows = [
  {
    factor: 'Primary Wildlife Focus',
    jawai: 'Free-roaming Indian leopards across granite hills & shepherds',
    ranthambore: 'Royal Bengal tigers around ancient fortress ruins & lakes',
  },
  {
    factor: 'Open Season',
    jawai: 'Open year-round (prime Oct - Apr; cool winter nights)',
    ranthambore: 'Open Oct 1 to June 30 (closed Jul - Sep monsoon)',
  },
  {
    factor: 'Permit Structure',
    jawai: 'Private 4x4 camps operate inside community grazing hills (no rigid lottery)',
    ranthambore: 'Strict Forest Dept Zones 1-10; core Zones 1-5 sell out 90-120 days ahead',
  },
  {
    factor: 'Best Geography Fit',
    jawai: 'Sits directly between Jodhpur (2.5h) and Udaipur (2.5h via Ranakpur)',
    ranthambore: 'Sits between Agra (4.5h) and Jaipur (3.5h) on Golden Triangle routes',
  },
  {
    factor: 'Flagship Luxury Camps',
    jawai: 'SUJAN Jawai ($1,200 - $2,200+/night), Bera Safari Lodge, Jawai Leopard Camp',
    ranthambore: 'Aman-i-Khas ($1,400+), SUJAN Sher Bagh ($1,150+), Oberoi Vanyavilas ($950+)',
  },
];

const jawaiLodges = [
  {
    name: 'SUJAN Jawai',
    location: 'Jawai Bandh (Pali District)',
    tag: 'Relais & Chateaux Luxury Leopard Camp',
    price: '$1,200 - $2,200+ / night',
    desc: 'Ten luxury canvas tented suites and private royal family suites set against billion-year-old granite boulders, featuring twice-daily custom 4x4 leopard drives, Rabari shepherd walks, and organic camp cuisine.',
    highlights: ['All-inclusive private 4x4 drives', 'Relais & Chateaux dining', 'Heated tented suites', 'Community conservation walks'],
  },
  {
    name: 'Bera & Rawla Narlai Country Estates',
    location: 'Jawai & Aravalli Foothills',
    tag: 'Boutique Heritage Hunting Lodges',
    price: '$260 - $580 / night',
    desc: 'Ancestral Rajput estates near Ranakpur Jain Temple offering dusk leopard tracking in granite caves paired with candlelit 1,000-lamp stepwell dining in the countryside.',
    highlights: ['Stepwell candlelit dinner', 'Close to Ranakpur marble temple', 'Boutique heritage character', 'Evening leopard hill drives'],
  },
];

const jawaiFaqs = [
  {
    q: 'Should I choose Jawai or Ranthambore on a 10-day Rajasthan tour?',
    a: 'Choose Ranthambore if your priority is spotting Bengal tigers and your route runs from Delhi/Agra into Jaipur. Choose Jawai if you want uncrowded leopard sightings, dramatic granite landscapes, and zero long detours between Jodhpur and Udaipur.',
  },
  {
    q: 'Can you see both leopards in Jawai and tigers in Ranthambore in one trip?',
    a: 'Yes. On our 14-day grand Rajasthan tour package, guests spend 2 nights in Ranthambore after Agra for Bengal tigers and 2 nights in Jawai between Jodhpur and Udaipur for leopards.',
  },
  {
    q: 'Are leopards in Jawai safe around luxury camps and local villages?',
    a: 'Yes. For generations, the Rabari pastoralists and Jawai leopards have shared these granite caves with remarkable peaceful coexistence. All game drives run in vetted 4x4 vehicles with expert local trackers.',
  },
  {
    q: 'Is Jawai open during summer and monsoon months when Ranthambore closes?',
    a: 'Yes. While Ranthambore National Park closes from July 1 to September 30 for monsoon, Jawai stays open year-round outside core forest-gate closures, making it ideal for August or September luxury escapes.',
  },
];

const JawaiLeopardSafari = () => (
  <GuideShell
    routeKey="jawai-leopard-safari-rajasthan"
    heroImage="/images/experiences/wildlife-safari/ranthambore-bengal-tiger.jpg"
    heroAlt="Jawai Leopard Safari and Ranthambore Tiger Reserve Rajasthan"
    title="Jawai Leopard Safari vs Ranthambore: Which Rajasthan Safari Fits Your Route?"
    subtitle="Comparing free-roaming granite-hill leopards at SUJAN Jawai with Bengal tiger reserves at Ranthambore: seasons, luxury camps, and driving logistics."
    breadcrumbLabel="Jawai vs Ranthambore"
    readTime="8 min read"
    editionLabel="Wildlife & Safari Guide"
    faqTitle="Frequently Asked Questions: Jawai vs Ranthambore"
    faqs={jawaiFaqs}
    sidebarCtaTitle="Add Jawai or Ranthambore to Your Route"
    sidebarCtaText="Unsure which safari reserve fits your travel month and cities? Tell us your dates and we will map park permits and camp availability."
    sidebarCtaButton="Plan Wildlife Safari"
    whatsappMessage="Hello Dune Explorer, I would like advice on Jawai leopard safari vs Ranthambore tiger safari"
    whatsappLabel="Ask Wildlife Specialist"
    sidebarCards={[
      {
        title: 'Ranthambore Tiger Guide',
        desc: 'Deep dive into Zones 1-10, Aman-i-Khas, Sher Bagh, and 90-day Gypsy rules.',
        to: '/luxury-ranthambore-tiger-safari',
        linkText: 'View Ranthambore Guide',
      },
      {
        title: 'Udaipur Luxury Extensions',
        desc: 'Jawai connects directly to Lake Pichola in just 2.5 hours via Ranakpur.',
        to: '/destination/udaipur',
        linkText: 'Explore Udaipur Stays',
      },
    ]}
    relatedCards={[
      {
        to: '/luxury-ranthambore-tiger-safari',
        image: '/images/Ranthambore/pexels-amitrai10-37715052.jpg',
        alt: 'Ranthambore Tiger Safari Guide',
        title: 'Luxury Ranthambore Tiger Safari Guide',
        tag: 'Bengal Tigers',
        desc: 'Zones 1-5 permit windows, private 4x4 Gypsies, and Aman-i-Khas reviews.',
      },
      {
        to: '/experience/ranthambore-wildlife-safari',
        image: '/images/experiences/wildlife-safari/tiger-water-safari.jpg',
        alt: 'Rajasthan Wildlife and Safari Experiences',
        title: 'Curated Wildlife & Safari Packages',
        tag: 'Private Drives',
        desc: 'Explore bespoke multi-reserve Rajasthan tiger and leopard circuits.',
      },
      {
        to: '/14-day-grand-rajasthan-luxury-itinerary',
        image: '/images/Udaipur/pexels-kushal-verma-123877130-9952977.jpg',
        alt: '14-Day Grand Rajasthan Luxury Tour',
        title: '14-Day Grand Rajasthan Tour Package',
        tag: 'Both Reserves',
        desc: 'Combine both Ranthambore tigers and Jawai leopards in one two-week circuit.',
      },
    ]}
  >
    <p className="guide-lead">
      Choose a <Link to="/styles/wildlife">Jawai leopard safari</Link> between{' '}
      <Link to="/destination/jodhpur">Jodhpur</Link> and <Link to="/destination/udaipur">Udaipur</Link> for uncrowded granite-hill leopard drives open year-round without park lottery limits. Choose{' '}
      <Link to="/luxury-ranthambore-tiger-safari">Ranthambore</Link> near <Link to="/destination/jaipur">Jaipur</Link> from October to June for Bengal tigers in Zones 1-5.{' '}
      <Link to="/plan-journey">Plan your custom safari circuit</Link>.
    </p>

    <h2>Jawai vs Ranthambore: Side-by-side comparison for luxury travelers</h2>
    <div className="guide-table-wrap">
      <table className="guide-table">
        <thead>
          <tr>
            <th scope="col">Planning Factor</th>
            <th scope="col">Jawai Leopard Hills</th>
            <th scope="col">Ranthambore Tiger Reserve</th>
          </tr>
        </thead>
        <tbody>
          {comparisonRows.map((row) => (
            <tr key={row.factor}>
              <td><strong>{row.factor}</strong></td>
              <td>{row.jawai}</td>
              <td>{row.ranthambore}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <h2>Top luxury camps in Jawai and the Aravalli countryside</h2>
    <div className="property-reviews-list">
      {jawaiLodges.map((lodge) => (
        <div key={lodge.name} className="property-card">
          <div className="property-card-body">
            <div className="property-top">
              <h3 className="property-name">{lodge.name}</h3>
              <span className="property-location">
                <MapPin size={14} style={{ verticalAlign: 'middle', marginRight: 3 }} />
                {lodge.location}
              </span>
            </div>
            <div className="property-price-hint">
              {lodge.tag} · <span style={{ color: 'var(--color-sand)' }}>{lodge.price}</span>
            </div>
            <p style={{ fontSize: '0.94rem', color: 'var(--color-text-deep)', lineHeight: 1.65 }}>
              {lodge.desc}
            </p>
            <div className="property-features-pills">
              {lodge.highlights.map((h) => (
                <span key={h} className="prop-pill">
                  {h}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>

    <h2>How Jawai fits cleanly into a classic Rajasthan tour</h2>
    <div className="guide-callout" style={{ borderLeftColor: 'var(--color-forest)' }}>
      <h4>Zero Backtracking Between Jodhpur and Udaipur</h4>
      <p>
        Driving from Jodhpur to Udaipur normally takes 5 hours. Splitting the journey with 2 nights at Jawai lets you track leopards across dramatic granite outcrops, visit the 1,444-pillar Ranakpur Jain Temple, and pair rural countryside tranquility with our{' '}
        <Link to="/destination/ranthambore">Ranthambore wildlife guides</Link> or{' '}
        <Link to="/rajasthan-luxury-honeymoon">honeymoon palace retreats</Link>.
      </p>
    </div>
  </GuideShell>
);

export default JawaiLeopardSafari;
