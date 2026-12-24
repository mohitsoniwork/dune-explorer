import { Link } from 'react-router-dom';
import GuideShell from './GuideShell';

const festivalRows = [
  {
    festival: 'Jaipur Literature Festival (JLF)',
    city: 'Jaipur',
    timing: 'Late January / Early February annually (confirm annual dates each autumn)',
    highlight: 'World literary thinkers, palace courtyard soirées, music sets; reserve Jaipur palaces 5-6 months ahead.',
  },
  {
    festival: 'Jaisalmer Desert Festival (Maru Mahotsav)',
    city: 'Jaisalmer',
    timing: 'February 18 to 20, 2027 (Magh Purnima full moon cycle)',
    highlight: 'Traditional camel polo, desert folk recitals, fire dancers, and clear cool desert camping nights.',
  },
  {
    festival: 'Royal Holi & Holika Dahan',
    city: 'Udaipur & Jaipur',
    timing: 'March 21-22, 2027 (Main Rangwali Holi on March 22, 2027)',
    highlight: 'Mewar Royal Palace Holika ceremonial procession in Udaipur plus private heritage-haveli organic color celebrations.',
  },
  {
    festival: 'Gangaur & Teej Spring/Monsoon Fairs',
    city: 'Jaipur & Udaipur',
    timing: 'Gangaur (Mar/Apr lunar) and Teej (July/Aug monsoon)',
    highlight: 'Decorated heritage processions celebrating royal heritage and rain-washed Aravalli lakes.',
  },
  {
    festival: 'Jodhpur RIFF (Rajasthan International Folk Festival)',
    city: 'Jodhpur',
    timing: 'Sharad Purnima full moon (October)',
    highlight: 'Sacred twilight folk concerts held directly inside sandstone Mehrangarh Fort.',
  },
  {
    festival: 'Diwali (Festival of Lights)',
    city: 'Jaipur, Udaipur & Pushkar',
    timing: 'Late October / November (lunar calendar)',
    highlight: 'Illuminated pink bazaars of Jaipur, floating lake diyas in Udaipur, and private palace courtyards.',
  },
  {
    festival: 'Pushkar Camel Fair (Pushkar Mela)',
    city: 'Pushkar',
    timing: 'November 17 to 24, 2026 (Kartik Purnima); expected November 6 to 14, 2027',
    highlight: 'Iconic livestock & cultural gathering around holy Pushkar Lake paired with private Aravalli pool villas.',
  },
];

const festivalFaqs = [
  {
    q: 'How far ahead do hotels fill up for Pushkar Camel Fair and Diwali?',
    a: 'Luxury heritage villas around Pushkar, flagship palaces in Jaipur and Udaipur during Diwali, and desert camps for the Jaisalmer Desert Festival sell out 5 to 7 months early because suites are limited.',
  },
  {
    q: 'Is Holi safe for international guests traveling in Rajasthan?',
    a: 'Public street Holi in city centers can be overly rowdy for visitors. Dune Explorer arranges private, vetted heritage courtyard celebrations using organic plant-based gulal, folk musicians, and chilled refreshments that stay completely safe for families and couples.',
  },
  {
    q: 'Why do Rajasthan festival dates shift each year?',
    a: 'Pushkar Camel Fair (Kartik Purnima), Jaisalmer Desert Festival (Magh Purnima), Diwali, and Holi follow the Hindu lunar calendar, shifting roughly 10 to 20 days forward or back each Gregorian year.',
  },
];

const RajasthanFestivalsCalendar = () => (
  <GuideShell
    routeKey="rajasthan-festivals-calendar"
    heroImage="/images/Pushkar/pexels-open-borders-36795132.jpg"
    heroAlt="Rajasthan Festivals Calendar Pushkar Fair and Desert Festival"
    title="Rajasthan Festivals Calendar (2026 & 2027): Pushkar Fair, Holi & Desert Fairs"
    subtitle="Official lunar festival windows across Jaipur, Pushkar, Jaisalmer, Jodhpur, and Udaipur, plus how to experience celebrations privately."
    breadcrumbLabel="Festivals Calendar"
    readTime="7 min read"
    editionLabel="2026 / 2027 Calendar"
    faqTitle="Questions About Planning Around Rajasthan Festivals"
    faqs={festivalFaqs}
    sidebarCtaTitle="Book Festival Suites Early"
    sidebarCtaText="Targeting Pushkar Fair, Diwali, or Royal Holi? Lock down rare suites at Rambagh, Taj Lake Palace, or Pushkar pool villas 5-7 months ahead."
    sidebarCtaButton="Check Festival Availability"
    whatsappMessage="Hello Dune Explorer, I want to align my Rajasthan tour with upcoming festivals in 2026 or 2027"
    whatsappLabel="Ask About Festival Dates"
    sidebarCards={[
      {
        title: 'Monthly Weather Calendar',
        desc: 'Check daytime highs and desert night lows before choosing your festival.',
        to: '/best-time-to-visit-rajasthan',
        linkText: 'See Month-by-Month Guide',
      },
      {
        title: 'Pushkar Sacred Oasis',
        desc: 'Private sunrise temple walks, rose valleys, and pool villa stays in Pushkar.',
        to: '/destination/pushkar',
        linkText: 'Explore Pushkar Tours',
      },
    ]}
    relatedCards={[
      {
        to: '/best-time-to-visit-rajasthan',
        image: '/images/jodhpur-fort.webp',
        alt: 'Best Time to Visit Rajasthan',
        title: 'Best Time to Visit Rajasthan by Month',
        tag: 'Weather & Rates',
        desc: 'Compare peak winter, Ranthambore April waterholes, and monsoon Udaipur.',
      },
      {
        to: '/luxury-jaisalmer-desert-camps',
        image: '/images/jaisalmer-dunes.jpg',
        alt: 'Jaisalmer Desert Camps',
        title: 'Luxury Desert Camp in Jaisalmer',
        tag: 'Thar Desert',
        desc: 'Quiet private dunes in Bherwa and Khuri paired with stargazing dinners.',
      },
      {
        to: '/10-day-luxury-rajasthan-itinerary',
        image: '/images/jaipur/DSC_5623-01.jpeg',
        alt: '10-Day Rajasthan Itinerary',
        title: '10-Day Classic Rajasthan Itinerary',
        tag: 'Flagship Route',
        desc: 'Connect Jaipur, Pushkar, Jodhpur, Jaisalmer dunes, and Udaipur smoothly.',
      },
    ]}
  >
    <p className="guide-lead">
      Timing your <Link to="/10-day-luxury-rajasthan-itinerary">Rajasthan tour</Link> around a major royal celebration transforms fort visits into living history, highlighted by the <Link to="/destination/pushkar">Pushkar Camel Fair</Link> (November 17 to 24, 2026), Jaisalmer Desert Festival (February 18 to 20, 2027), and Udaipur Royal Holi (March 22, 2027). Check the <Link to="/best-time-to-visit-rajasthan">monthly weather guide</Link> alongside our festival table below.
    </p>

    <h2>Key Rajasthan Festivals &amp; Official 2026-2027 Timing</h2>
    <div className="guide-table-wrap">
      <table className="guide-table">
        <thead>
          <tr>
            <th scope="col">Festival</th>
            <th scope="col">Primary City</th>
            <th scope="col">2026 / 2027 Dates</th>
            <th scope="col">Travel &amp; Luxury Curating Tip</th>
          </tr>
        </thead>
        <tbody>
          {festivalRows.map((row) => (
            <tr key={row.festival}>
              <td><strong>{row.festival}</strong></td>
              <td>{row.city}</td>
              <td>{row.timing}</td>
              <td>{row.highlight}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <h2>How Dune Explorer Handles Festival Crowds Privately</h2>
    <div className="guide-callout">
      <h4>Authentic Cultural Immersion Without Crowd Fatigue</h4>
      <p>
        We schedule Pushkar Camel Fair visits at dawn when soft mist sits over <Link to="/destination/pushkar">Pushkar Lake</Link>, retreat you to tranquil Aravalli villa resorts by afternoon, and host private heritage courtyard Holi evenings with vetted hospitality hosts. View real scenes in our <Link to="/gallery">Rajasthan photo gallery</Link> or ask any custom planning question in our <Link to="/faq">travel FAQ</Link>.
      </p>
    </div>
  </GuideShell>
);

export default RajasthanFestivalsCalendar;
