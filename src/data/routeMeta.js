export const SEO_BRAND = 'Dune Explorer';
export const SEO_TITLE_MAX_LENGTH = 60;

/**
 * Ensures any SEO <title> (including future dynamic titles) stays <= maxLength
 * without cutting mid-word or leaving dangling punctuation.
 */
export function formatSeoTitle(rawTitle, maxLength = SEO_TITLE_MAX_LENGTH) {
  if (!rawTitle) return SEO_BRAND;

  const normalized = String(rawTitle).replace(/\s+/g, ' ').trim();
  if (normalized.length <= maxLength) {
    return normalized;
  }

  const brandSuffix = ` | ${SEO_BRAND}`;
  const pipeIndex = normalized.lastIndexOf('|');

  if (pipeIndex !== -1) {
    const suffix = normalized.slice(pipeIndex).trim();
    const budget = maxLength - suffix.length - 1;
    if (budget >= 20) {
      const head = truncateAtBoundary(normalized.slice(0, pipeIndex).trim(), budget);
      if (head) {
        return `${head} ${suffix}`;
      }
    }
  }

  if (normalized.endsWith(brandSuffix)) {
    const budget = maxLength - brandSuffix.length;
    if (budget >= 20) {
      const head = truncateAtBoundary(normalized.slice(0, -brandSuffix.length).trim(), budget);
      if (head) {
        return `${head}${brandSuffix}`;
      }
    }
  }

  return truncateAtBoundary(normalized, maxLength);
}

function truncateAtBoundary(text, maxLength) {
  if (text.length <= maxLength) return text;

  const slice = text.slice(0, maxLength);
  const lastSpace = slice.lastIndexOf(' ');
  const candidate = lastSpace > Math.floor(maxLength * 0.5) ? slice.slice(0, lastSpace) : slice;
  return candidate.replace(/[\s|,:;\-–—&]+$/g, '').trim();
}

export const PRERENDER_ROUTES = [
  {
    path: '',
    title: 'Luxury Rajasthan Tours & India Packages | Dune Explorer',
    description:
      'Bespoke Rajasthan tours & private India tours curated in Jaipur. 5-star palace hotels, Jaisalmer desert camps, and private chauffeured SUVs.',
  },
  {
    path: 'luxury-rajasthan-tour-packages-usa',
    title: 'Rajasthan Tours from USA: Private Luxury | Dune Explorer',
    description:
      'Private Rajasthan tours from the USA with direct JFK/SFO flight tips, 5-star palaces, chauffeured SUVs & transparent USD pricing without US markup.',
  },
  {
    path: 'luxury-rajasthan-tour-packages-uk',
    title: 'Rajasthan Tours from UK: Private Luxury | Dune Explorer',
    description:
      'Compare luxury Rajasthan tours from the UK with London Heathrow flights, e-Visa guidance, palace hotels, private SUVs & GBP/USD rates—no UK agency markup.',
  },
  {
    path: 'luxury-rajasthan-tour-packages-australia',
    title: 'Rajasthan Tours from Australia | Dune Explorer',
    description:
      'Private Rajasthan tours from Australia with Sydney & Melbourne flights, e-Visa guide, AUD & USD pricing, and 5-star palace stays tailored from Jaipur.',
  },
  {
    path: 'luxury-rajasthan-tour-packages-japan',
    title: 'Luxury Rajasthan Tours from Japan | Dune Explorer',
    description:
      'Luxury Rajasthan tours from Japan featuring Haneda flight guidance, 5-star palace hotels, private chauffeured SUVs, and dedicated Jaipur planning support.',
  },
  {
    path: '10-day-luxury-rajasthan-itinerary',
    title: '10-Day Luxury Rajasthan Itinerary | Dune Explorer',
    description:
      'The ultimate 10-day luxury Rajasthan itinerary. Delhi, Agra Taj Mahal, Jaipur, Jodhpur, and Udaipur with premier palace stays and private chauffeur.',
  },
  {
    path: 'rajasthan-palace-hotel-itinerary',
    title: 'Best Palace Hotels in Rajasthan | Dune Explorer',
    description:
      'Experience living royalty at Taj Lake Palace, Rambagh Palace, and Umaid Bhawan. Complete palace hotel route guide by Dune Explorer.',
  },
  {
    path: 'luxury-rajasthan-tour-cost',
    title: 'Luxury Rajasthan Tour Cost Per Person | Dune Explorer',
    description:
      'Transparent breakdown of luxury Rajasthan tour costs. Palace hotel pricing, private chauffeur costs, and seasonal budget planning by Dune Explorer.',
  },
  {
    path: 'best-time-to-visit-rajasthan',
    title: 'Best Time to Visit Rajasthan by Month | Dune Explorer',
    description:
      'Find the best month for a luxury Rajasthan trip, with weather, festivals and hotel price tips. Check the calendar and pick your dates.',
  },
  {
    path: 'luxury-jaisalmer-desert-camps',
    title: 'Luxury Desert Camp Jaisalmer: Sam & Khuri | Dune Explorer',
    description:
      'Which Jaisalmer desert camp is best? Compare quiet Bherwa & Khuri glamping vs Sam Dunes: The Serai, Suryagarh, heated tents & starlit dinners.',
  },
  {
    path: 'luxury-ranthambore-tiger-safari',
    title: 'Luxury Ranthambore Tiger Safari Guide | Dune Explorer',
    description:
      'Private 4x4 Gypsy game drives, expert naturalists, and luxury wilderness tented lodges at Aman-i-Khás and Oberoi Vanyavilas in Ranthambore.',
  },
  {
    path: 'rajasthan-luxury-honeymoon',
    title: 'Luxury Rajasthan Honeymoon Itinerary | Dune Explorer',
    description:
      'Candlelit Lake Pichola boat dining, desert sunset champagne in Jaisalmer, and palace suites. Tailored luxury honeymoons by Dune Explorer.',
  },
  {
    path: 'palace-on-wheels-vs-royal-rajasthan',
    title: 'Palace on Wheels vs Royal Rajasthan | Dune Explorer',
    description:
      'Compare India premier luxury heritage trains: routes, presidential suites, onboard dining, and included excursions by Dune Explorer.',
  },
  {
    path: 'private-rajasthan-tour-driver-guide',
    title: 'Private Driver & Guide vs Trains Rajasthan | Dune Explorer',
    description:
      'Compare hiring a private Rajasthan driver ($85-$145/day Toyota Crysta) vs taking trains: flexible routing, zero shopping scams, and included tolls.',
  },
  {
    path: 'guides',
    title: 'Rajasthan Travel Guide & Trip Planning Hub | Dune Explorer',
    description:
      'Complete Rajasthan travel guide hub: 7 to 14-day India tour itineraries, tour costs, best visiting months, palace hotels, desert camps & safaris.',
  },
  {
    path: 'destinations',
    title: 'Places to Visit in Rajasthan: Royal Cities | Dune Explorer',
    description:
      'Discover the top places to visit in Rajasthan across Jaipur, Udaipur, Jodhpur, Jaisalmer, Ranthambore, and Pushkar on custom private tours.',
  },
  {
    path: 'experiences',
    title: 'Private Desert Safari & Luxury Experiences | Dune Explorer',
    description:
      'Discover curated royal experiences: Lake Pichola private cruises, Thar Desert glamping, hot air balloon flights, and heritage palace dining.',
  },
  {
    path: 'gallery',
    title: 'Royal Rajasthan Photo Gallery | Dune Explorer',
    description:
      'Explore our visual gallery of Rajasthan: majestic forts, luxury palace hotels, Thar Desert dunes, and tiger safaris across Jaipur, Udaipur, and Jaisalmer.',
  },
  {
    path: 'about',
    title: 'About Dune Explorer | Rajasthan Travel Specialists',
    description:
      'Family-run Jaipur luxury tour operator with 20+ years across Rajasthan. Private palace stays, Thar Desert camps, and vetted chauffeurs. Request a quote.',
  },
  {
    path: 'contact',
    title: 'Contact Dune Explorer | Plan Your Royal Journey',
    description:
      'Get in touch with Dune Explorer to plan your dream Rajasthan journey. Email, call, WhatsApp, or send an inquiry; we respond within 24 hours.',
  },
  {
    path: 'faq',
    title: 'Luxury Rajasthan Travel FAQs | Dune Explorer',
    description:
      'Answers to essential questions about luxury travel in Rajasthan: visas, best times to visit, palace hotel bookings, and chauffeur standards.',
  },
  {
    path: 'stories',
    title: 'Rajasthan Travel Stories & Journals | Dune Explorer',
    description:
      'Read field journals, bespoke client memories, and travel dispatches from our Jaipur specialists exploring Rajasthan palaces, dunes, and wildlife reserves.',
  },
  {
    path: 'plan-journey',
    title: 'Custom Rajasthan Itinerary & Driver | Dune Explorer',
    description:
      'Design your bespoke luxury Rajasthan itinerary. Tell us your preferences and our experts will craft the perfect private tour with a dedicated driver and guide.',
  },
  {
    path: 'terms-and-conditions',
    title: 'Terms & Conditions | Dune Explorer',
    description:
      'Read Dune Explorer terms and conditions covering private tour bookings, chauffeured transport responsibilities, hotel allocations, and travel insurance.',
  },
  {
    path: 'privacy-policy',
    title: 'Privacy Policy | Dune Explorer',
    description:
      'Learn how Dune Explorer handles traveler inquiry details, custom itinerary data protection, cookies, and privacy requests under Indian and global norms.',
  },
  {
    path: 'payment-policy',
    title: 'Booking & Payment Policy | Dune Explorer',
    description:
      'Review Dune Explorer booking deposits, international wire and card terms, palace hotel cancellation timelines, and refund policies for Rajasthan journeys.',
  },
  {
    path: 'styles/luxury',
    title: 'Ultra-Luxury Palace Concierge Rajasthan | Dune Explorer',
    description:
      'Experience private palace concierge journeys across Rajasthan featuring Taj and Oberoi suites, VIP monument entry, and white-glove chauffeur care.',
  },
  {
    path: 'styles/desert',
    title: 'Thar Desert Luxury Safaris & Glamping | Dune Explorer',
    description:
      'Discover private Thar Desert luxury camp journeys in Jaisalmer with canvas tent suites, isolated sand dunes, camel treks, and bespoke cultural dining.',
  },
  {
    path: 'styles/heritage',
    title: 'Heritage & Architectural Tours Rajasthan | Dune Explorer',
    description:
      'Explore UNESCO World Heritage hill forts, royal cenotaphs, carved sandstone havelis, and medieval stepwells across Rajasthan with architectural scholars.',
  },
  {
    path: 'styles/village',
    title: 'Rural Rajasthan & Royal Village Stays | Dune Explorer',
    description:
      'Experience rural Rajasthan at restored thikana fort retreats, Bisnoi potter villages, and tranquil Aravalli estates curated for unhurried slow travel.',
  },
  {
    path: 'styles/local',
    title: 'Authentic Cultural Immersion & Artisans | Dune Explorer',
    description:
      'Go beyond tourist routes to meet Bagru block printers, Jaipur gem artisans, brass craftsmen, and heritage home cooks on private immersive Rajasthan walks.',
  },
  {
    path: 'styles/wildlife',
    title: 'Luxury Wildlife Safaris: Tigers & Leopards | Dune Explorer',
    description:
      'Explore Rajasthan wildlife travel styles: Ranthambore Bengal tigers, Jawai leopards, boutique jungle lodges, and bespoke multi-reserve private circuits.',
  },
  {
    path: 'experience/royal-jaipur-forts-palaces',
    title: 'Royal Jaipur: Forts & Palaces Tour | Dune Explorer',
    description:
      'Explore a curated 3-day Royal Jaipur tour covering Amber Fort, City Palace, Jantar Mantar, heritage palace stays, and licensed historian-led bazaar walks.',
  },
  {
    path: 'experience/jaisalmer-desert-safari',
    title: '2-Day Jaisalmer Desert Safari & Camel Trek | Dune Explorer',
    description:
      'Book a 2-day Jaisalmer desert safari with private sunset camel treks, quiet Thar dunes, folk music by bonfire, and guided Golden Fort walks.',
  },
  {
    path: 'experience/udaipur-luxury-wellness',
    title: 'Udaipur Luxury Palaces & Wellness | Dune Explorer',
    description:
      'Spend 4 days in Udaipur with Taj Lake Palace or Oberoi Udaivilas stays, sunset Lake Pichola boat charters, City Palace tours, and Aravalli spa retreats.',
  },
  {
    path: 'experience/thar-desert-adventures',
    title: 'Desert Adventures & Thar Glamping | Dune Explorer',
    description:
      'Curated 3 to 5-day Thar Desert adventures across Jaisalmer dunes with luxury canvas suites, folk evenings under the stars, and private 4x4 safaris.',
  },
  {
    path: 'experience/ranthambore-wildlife-safari',
    title: 'Wildlife & Safari: Tigers & Leopards | Dune Explorer',
    description:
      'Private 4x4 tiger and leopard safaris in Ranthambore and Jawai with senior naturalists, tented luxury lodges at Sher Bagh or Sujan, and private transfers.',
  },
  {
    path: 'experience/rajasthan-heritage-palaces',
    title: 'Heritage & Palaces Tour Rajasthan | Dune Explorer',
    description:
      'Spend 5 to 7 days exploring Rajasthan hilltop forts, Shekhawati painted havelis, royal palaces, and boutique heritage estates with a private chauffeur.',
  },
  {
    path: 'experience/rajasthan-luxury-escapes',
    title: 'Luxury Escapes & Palace Stays | Dune Explorer',
    description:
      'Designed 4 to 6-day Rajasthan luxury escapes combining Taj and Oberoi palace suites, private wellness rituals, champagne cruises, and chauffeur service.',
  },
  {
    path: 'destination/jaipur',
    title: 'Jaipur Luxury Tour: The Pink City | Dune Explorer',
    description:
      'Private Jaipur luxury tours featuring Rambagh Palace & Oberoi Rajvilas stays, Amber Fort priority access, artisan walks, and chauffeured SUVs. Plan today.',
  },
  {
    path: 'destination/udaipur',
    title: 'Udaipur Luxury Tour: City of Lakes | Dune Explorer',
    description:
      'Romantic Udaipur travel itinerary, Taj Lake Palace stays, private champagne Lake Pichola cruises, and luxury chauffeur transfers.',
  },
  {
    path: 'destination/jodhpur',
    title: 'Jodhpur Luxury Tour: The Blue City | Dune Explorer',
    description:
      'Private Jodhpur luxury itineraries covering Umaid Bhawan Palace & RAAS stays, Mehrangarh Fort tours, Bishnoi village drives, and desert transfers.',
  },
  {
    path: 'destination/jaisalmer',
    title: 'Jaisalmer Tour Package & Golden Fort Guide | Dune Explorer',
    description:
      'Explore Jaisalmer Golden Fort, Patwon Ki Haveli, and Gadisar Lake on a private tour package, or compare serene Bherwa and Khuri luxury desert stays.',
  },
  {
    path: 'destination/ranthambore',
    title: 'Ranthambore Luxury Tiger Safari Tour | Dune Explorer',
    description:
      'Exclusive Ranthambore wildlife safari itinerary, Suján Sher Bagh luxury tents, private 4x4 Gypsy game drives, and royal jungle forts.',
  },
  {
    path: 'destination/pushkar',
    title: 'Pushkar Tour Package & Camel Fair Dates | Dune Explorer',
    description:
      'Serene Pushkar tour package with luxury pool villas, 2026-2027 Pushkar Camel Fair Kartik Purnima dates, private sunset aarti blessings, and rose valley walks.',
  },
  {
    path: 'golden-triangle-with-rajasthan-luxury-tour',
    title: 'Golden Triangle & Rajasthan Luxury Tour | Dune Explorer',
    description:
      'Private Golden Triangle tour packages linking Delhi, Agra Taj Mahal, Jaipur, and Udaipur with palace hotels and a Toyota Innova Crysta chauffeur.',
  },
  {
    path: 'jawai-leopard-safari-rajasthan',
    title: 'Jawai Leopard Safari vs Ranthambore | Dune Explorer',
    description:
      'Compare Jawai leopard safaris and Ranthambore tiger safaris in Rajasthan: SUJAN Jawai camps, open-year sightings, best routes, and private 4x4 rates.',
  },
  {
    path: '7-day-rajasthan-luxury-tour',
    title: '7-Day Luxury Rajasthan Tour Package | Dune Explorer',
    description:
      'A 7-day luxury Rajasthan tour package covering Jaipur, Jodhpur, and Udaipur or Jaisalmer by private chauffeur SUV, palace hotels, and custom quote.',
  },
  {
    path: '14-day-grand-rajasthan-luxury-itinerary',
    title: '14-Day Grand Rajasthan Tour Package | Dune Explorer',
    description:
      'The complete 14-day luxury Rajasthan tour package covering Delhi, Agra, Ranthambore, Jaipur, Jodhpur, Jaisalmer desert camps, Jawai, and Udaipur.',
  },
  {
    path: 'rajasthan-private-driver-safety-tipping-guide',
    title: 'Rajasthan Safety, Tipping & Driver FAQ | Dune Explorer',
    description:
      'Honest guide to Rajasthan travel safety, solo female & senior comfort, avoiding Jaipur shopping scams, tipping private drivers, and all-in car quotes.',
  },
  {
    path: 'visit-india-for-a-week',
    title: 'Visit India for a Week: 7-Day Luxury Tours | Dune Explorer',
    description:
      'Plan how to visit India for a week with private 7-day India tours covering Delhi, Agra Taj Mahal, Jaipur, Udaipur, and Ranthambore tiger safaris.',
  },
  {
    path: 'india-evisa-guide-for-tourists',
    title: 'India e-Visa Guide for USA, UK & Australia | Dune Explorer',
    description:
      'Step-by-step India tourist e-Visa guide for US, UK, Australian, and EU travelers: official fees, 30-day vs 5-year options, airports & common mistakes.',
  },
  {
    path: 'jaipur-vs-udaipur-vs-jodhpur',
    title: 'Jaipur vs Udaipur vs Jodhpur: Which City? | Dune Explorer',
    description:
      'Compare Jaipur, Udaipur, and Jodhpur for first-time Rajasthan tours: palaces, lakes, desert forts, days needed, and the ideal 7 to 10-day pairing.',
  },
  {
    path: 'rajasthan-festivals-calendar',
    title: 'Rajasthan Festivals Calendar 2026 & 2027 | Dune Explorer',
    description:
      'Official 2026-2027 dates for Pushkar Camel Fair, Jaisalmer Desert Festival, Jaipur Literature Festival, Diwali & Royal Holi on luxury India tours.',
  },
  {
    path: 'jaipur-to-ranthambore-travel-guide',
    title: 'Jaipur to Ranthambore Guide: Car vs Train | Dune Explorer',
    description:
      'How to travel from Jaipur or Delhi to Ranthambore Tiger Reserve: 3.5-hour private SUV vs train to Sawai Madhopur, luggage tips & safari timings.',
  },
];

export const ROUTE_META = Object.fromEntries(
  PRERENDER_ROUTES.map((route) => [route.path, route])
);

export function getRouteMeta(routePath) {
  const cleanPath = String(routePath || '').replace(/^\/+|\/+$/g, '');
  return ROUTE_META[cleanPath] || null;
}
