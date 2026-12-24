import { Link } from 'react-router-dom';
import GuideShell from './GuideShell';

const routeOptions = [
  {
    option: 'Private Chauffeur SUV (Jaipur -> Ranthambore via Tonk / NH-552)',
    duration: 'Approx. 3 to 3.5 hours (approx. 170-180 km door-to-door)',
    schedule: 'Depart Jaipur 9:30 AM -> arrive Ranthambore lodge before lunch -> afternoon 2:30 PM safari',
    pros: 'Direct palace hotel lobby to safari tent doorstep; luggage handled once; stop freely en route.',
  },
  {
    option: 'Express Train (Jaipur JP / Delhi NDLS -> Sawai Madhopur SWM)',
    duration: 'Approx. 2 hours from Jaipur (or 4.5-5.5 hours from Delhi)',
    schedule: 'Fixed rail schedule + separate taxi/lodge transfer (20-30 min) from SWM junction',
    pros: 'Useful only if staying overnight in Delhi right before Ranthambore without a driver starting there.',
  },
];

const transitFaqs = [
  {
    q: 'How far is Ranthambore National Park from Jaipur by road?',
    a: 'Jaipur to Ranthambore (Sawai Madhopur) is roughly 170 to 180 km depending on your hotel location, taking about 3 to 3.5 hours by private air-conditioned Toyota Innova Crysta via Tonk.',
  },
  {
    q: 'Can you do an afternoon tiger safari the same day you drive from Jaipur?',
    a: 'Yes! Leaving Jaipur around 9:30 AM gets you settled into Aman-i-Khas, SUJAN Sher Bagh, or Oberoi Vanyavilas in time for lunch before the afternoon game drive (2:00 PM / 2:30 PM seasonal park entry).',
  },
  {
    q: 'How long does Agra Taj Mahal to Ranthambore take by car?',
    a: 'Driving from Agra to Ranthambore takes roughly 4.5 to 5 hours via Fatehpur Sikri and Karauli, making Agra -> Ranthambore -> Jaipur the cleanest clockwise Golden Triangle wildlife flow.',
  },
];

const JaipurToRanthambore = () => (
  <GuideShell
    routeKey="jaipur-to-ranthambore-travel-guide"
    heroImage="/images/Ranthambore/pexels-amitrai10-37715052.jpg"
    heroAlt="Jaipur to Ranthambore Tiger Safari Travel Guide"
    title="How to Get to Ranthambore from Jaipur & Delhi (Car vs Train Guide)"
    subtitle="Exact highway drive times, Jan Shatabdi train trade-offs, and how to sync afternoon and morning 4x4 safari shifts without missing a game drive."
    breadcrumbLabel="Jaipur to Ranthambore"
    readTime="6 min read"
    editionLabel="Safari Transit Guide"
    faqTitle="Ranthambore Transit & Scheduling FAQs"
    faqs={transitFaqs}
    sidebarCtaTitle="Book Private Transfers & Gypsy Permits"
    sidebarCtaText="Need core Zone 1-5 permits paired with a smooth Jaipur-Ranthambore SUV transfer? Our team aligns drives and game timings cleanly."
    sidebarCtaButton="Request Safari Itinerary"
    whatsappMessage="Hello Dune Explorer, I am planning travel from Jaipur or Agra to Ranthambore Tiger Reserve"
    whatsappLabel="Ask Safari Transit Help"
    sidebarCards={[
      {
        title: 'Full Ranthambore Safari Guide',
        desc: 'Compare Zones 1-10, Aman-i-Khas, SUJAN Sher Bagh, and Oberoi Vanyavilas.',
        to: '/luxury-ranthambore-tiger-safari',
        linkText: 'Read Safari Guide',
      },
      {
        title: 'Jawai vs Ranthambore',
        desc: 'Compare Bengal tigers near Jaipur with year-round leopards between Jodhpur & Udaipur.',
        to: '/jawai-leopard-safari-rajasthan',
        linkText: 'Compare Both Reserves',
      },
    ]}
    relatedCards={[
      {
        to: '/luxury-ranthambore-tiger-safari',
        image: '/images/Ranthambore/pexels-amitrai10-37715052.jpg',
        alt: 'Ranthambore Tiger Safari Lodges',
        title: 'Luxury Ranthambore Tiger Safari Guide',
        tag: 'Tiger Zones 1-10',
        desc: 'When to book private 4x4 Gypsies and top wilderness tented lodges.',
      },
      {
        to: '/destination/ranthambore',
        image: '/images/experiences/wildlife-safari/tiger-water-safari.jpg',
        alt: 'Ranthambore National Park Packages',
        title: 'Ranthambore Luxury Tour Overview',
        tag: 'Wildlife Hub',
        desc: 'Day-by-day jungle schedule combining Ranthambore Fort and Padam Talao.',
      },
      {
        to: '/golden-triangle-with-rajasthan-luxury-tour',
        image: '/images/experiences/heritage-palaces/jaipur-palace-grandeur.jpg',
        alt: 'Golden Triangle with Ranthambore',
        title: 'Golden Triangle + Ranthambore Tour',
        tag: 'Delhi · Agra · Jaipur',
        desc: 'See how Agra connects directly into Ranthambore and Jaipur in 7-12 days.',
      },
    ]}
  >
    <p className="guide-lead">
      Getting from <Link to="/destination/jaipur">Jaipur</Link> to <Link to="/destination/ranthambore">Ranthambore National Park</Link> (Sawai Madhopur) takes roughly <strong>3 to 3.5 hours by private Toyota Innova Crysta SUV</strong> (approx. 175 km), letting you depart Jaipur after breakfast and catch the afternoon tiger safari drive the very same day.
    </p>

    <h2>Comparing private chauffeur vs train from Jaipur or Delhi to Ranthambore</h2>
    <div className="guide-table-wrap">
      <table className="guide-table">
        <thead>
          <tr>
            <th scope="col">Transport Mode</th>
            <th scope="col">Typical Travel Time</th>
            <th scope="col">Safari Timing Fit</th>
            <th scope="col">Key Advantage</th>
          </tr>
        </thead>
        <tbody>
          {routeOptions.map((item) => (
            <tr key={item.option}>
              <td><strong>{item.option}</strong></td>
              <td>{item.duration}</td>
              <td>{item.schedule}</td>
              <td>{item.pros}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <h2>Recommended multi-stop Golden Triangle + Ranthambore flow</h2>
    <div className="guide-callout">
      <h4>Zero-Backtracking Route: Delhi &rarr; Agra &rarr; Ranthambore &rarr; Jaipur</h4>
      <p>
        Instead of driving from Delhi to Jaipur and doubling back, the cleanest sequence goes Delhi (2N) &rarr; Agra Taj Mahal (1N) &rarr; Ranthambore via Fatehpur Sikri (2N, 4.5h) &rarr; Jaipur (2-3N, 3.5h). Compare our full <Link to="/private-rajasthan-tour-driver-guide">private driver vs trains guide</Link> or combine both <Link to="/jawai-leopard-safari-rajasthan">Ranthambore and Jawai</Link> across our <Link to="/14-day-grand-rajasthan-luxury-itinerary">14-day grand route</Link>.
      </p>
    </div>
  </GuideShell>
);

export default JaipurToRanthambore;
