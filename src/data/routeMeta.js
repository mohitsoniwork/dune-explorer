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
    title: 'Luxury Rajasthan Tours & Tailored Holidays | Dune Explorer',
    description:
      'Bespoke luxury Rajasthan tours. Private palace stays, royal desert camps, and chauffeured itineraries curated for discerning travellers. Enquire today.',
  },
  {
    path: 'luxury-rajasthan-tour-packages-usa',
    title: 'Luxury Rajasthan Tours for US Travelers | Dune Explorer',
    description:
      'Bespoke luxury Rajasthan tour packages for American travelers. Private palace stays, chauffeured SUVs, non-stop flight advice, and transparent USD pricing.',
  },
  {
    path: 'luxury-rajasthan-tour-packages-uk',
    title: 'Luxury Rajasthan Tours from UK & Europe | Dune Explorer',
    description:
      'Compare luxury Rajasthan tour packages from Europe, with palace stays and private guides included. See what to expect and enquire today.',
  },
  {
    path: 'luxury-rajasthan-tour-packages-australia',
    title: 'Rajasthan Luxury Tours from Australia | Dune Explorer',
    description:
      'Curated luxury Rajasthan tour packages for Australian travelers. Palace hotel stays, private chauffeured SUVs, direct Sydney/Melbourne flight advice, and transparent pricing.',
  },
  {
    path: 'luxury-rajasthan-tour-packages-japan',
    title: 'Luxury Rajasthan Tours from Japan | Dune Explorer',
    description:
      'Curated luxury Rajasthan tour packages for travelers from Japan. Direct flights from Tokyo Haneda, 5-star palace hotels, private chauffeured SUVs, and bespoke care.',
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
    title: 'Luxury Jaisalmer Desert Camps Guide | Dune Explorer',
    description:
      'Compare the finest Thar Desert luxury camps, private dune glamping, and royal desert safaris in Jaisalmer by Dune Explorer.',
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
    title: 'Private Rajasthan Driver & Guide Review | Dune Explorer',
    description:
      'Everything you need to know about hiring a private chauffeur in Rajasthan. Luxury Toyota Crysta fleet, vetted drivers, and road etiquette.',
  },
  {
    path: 'guides',
    title: 'Luxury Rajasthan Travel Guides & Tips | Dune Explorer',
    description:
      'Expert Rajasthan luxury travel guides. Explore palace hotel itineraries, seasonal tour costs, desert glamping, and private chauffeur guidance by Dune Explorer.',
  },
  {
    path: 'destinations',
    title: 'Custom Golden Triangle & Rajasthan Stays | Dune Explorer',
    description:
      'Explore the royal cities of Jaipur, Udaipur, Jodhpur, Jaisalmer, and Ranthambore with bespoke private journeys by Dune Explorer.',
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
      'Our family has been showing visitors around Rajasthan for two decades. Discover the story of Dune Explorer: private palace stays, desert camps, and custom journeys.',
  },
  {
    path: 'contact',
    title: 'Contact Dune Explorer | Plan Your Royal Journey',
    description:
      'Get in touch with Dune Explorer to plan your dream Rajasthan journey. Email, call, WhatsApp, or send an inquiry — we respond within 24 hours.',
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
      'The story behind Dune Explorer — why we create journeys, not just holidays, across Rajasthan and India.',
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
      'Review our terms of service, booking policies, and luxury travel agreements for Dune Explorer journeys.',
  },
  {
    path: 'privacy-policy',
    title: 'Privacy Policy | Dune Explorer',
    description:
      'Understand how Dune Explorer protects and respects your personal information and travel booking details.',
  },
  {
    path: 'payment-policy',
    title: 'Booking & Payment Policy | Dune Explorer',
    description:
      'Transparent payment terms, deposit schedules, international wire transfer details, and cancellation policies.',
  },
  {
    path: 'styles/luxury',
    title: 'Ultra-Luxury Rajasthan Palace Journeys | Dune Explorer',
    description:
      'Experience the pinnacle of royal Indian hospitality with iconic palace hotels, private aviation, and white-glove chauffeur care.',
  },
  {
    path: 'styles/desert',
    title: 'Thar Desert Luxury Safaris & Glamping | Dune Explorer',
    description:
      'Private desert camps, starlit dune dinners, and camel expeditions in the royal sands of Jaisalmer.',
  },
  {
    path: 'styles/heritage',
    title: 'Heritage & Architectural Tours Rajasthan | Dune Explorer',
    description:
      'Explore UNESCO World Heritage forts, intricate havelis, and historic stepwells with licensed regional historians.',
  },
  {
    path: 'styles/village',
    title: 'Rural Rajasthan & Royal Village Stays | Dune Explorer',
    description:
      'Authentic village encounters, pastoral landscapes, and restored rural fort retreats across Rajasthan.',
  },
  {
    path: 'styles/local',
    title: 'Authentic Cultural Immersion & Artisans | Dune Explorer',
    description:
      'Meet master gem cutters, block printers, and royal culinary artisans on private behind-the-scenes walks.',
  },
  {
    path: 'styles/wildlife',
    title: 'Luxury Wildlife Safaris: Tigers & Leopards | Dune Explorer',
    description:
      'Private 4x4 game drives in Ranthambore and Jawai leopard country with senior wildlife naturalists.',
  },
  {
    path: 'experience/1',
    title: 'Royal Jaipur: Forts & Palaces Tour | Dune Explorer',
    description:
      'Discover the Pink City with private Amber Fort exploration, City Palace, and historic Johari Bazaar walks.',
  },
  {
    path: 'experience/2',
    title: 'Jaisalmer Desert Safari & Dunes | Dune Explorer',
    description:
      'Experience the thrill of the Golden Desert in Jaisalmer with luxury glamping and private sunset dune safaris.',
  },
  {
    path: 'experience/3',
    title: 'Udaipur Luxury Palaces & Wellness | Dune Explorer',
    description:
      'Experience royal living amidst the timeless beauty of Udaipur, Lake Pichola solar-boat cruises, and Taj Lake Palace.',
  },
  {
    path: 'experience/4',
    title: 'Desert Adventures & Thar Glamping | Dune Explorer',
    description:
      'Experience the magic of the Thar Desert with sunset camel safaris, luxury dunes glamping, and starlit camps.',
  },
  {
    path: 'experience/5',
    title: 'Wildlife & Safari: Tigers & Leopards | Dune Explorer',
    description:
      'Private 4x4 game drives in Ranthambore and Jawai leopard country with senior wildlife naturalists.',
  },
  {
    path: 'experience/6',
    title: 'Heritage & Palaces Tour Rajasthan | Dune Explorer',
    description:
      'Explore majestic forts, royal palaces, and historic shekhawati havelis across Rajasthan.',
  },
  {
    path: 'experience/7',
    title: 'Luxury Escapes & Palace Stays | Dune Explorer',
    description:
      'Handpicked heritage palaces, world-class luxury resorts, and white-glove chauffeur care with Dune Explorer.',
  },
  {
    path: 'destination/jaipur',
    title: 'Jaipur Luxury Tour: The Pink City | Dune Explorer',
    description:
      'Bespoke Jaipur travel itinerary, Rambagh Palace stays, private chauffeur transfers, and royal Amber Fort access.',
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
      'Historic Jodhpur travel itinerary, Umaid Bhawan Palace stays, Mehrangarh Fort VIP access, and private desert transfers.',
  },
  {
    path: 'destination/jaisalmer',
    title: 'Jaisalmer Luxury Tour: Golden Desert | Dune Explorer',
    description:
      'Private Jaisalmer travel itinerary, Suryagarh and luxury desert camp glamping, living golden fort walks, and private dune safaris.',
  },
  {
    path: 'destination/ranthambore',
    title: 'Ranthambore Luxury Tiger Safari Tour | Dune Explorer',
    description:
      'Exclusive Ranthambore wildlife safari itinerary, Suján Sher Bagh luxury tents, private 4x4 Gypsy game drives, and royal jungle forts.',
  },
  {
    path: 'destination/pushkar',
    title: 'Pushkar Luxury Tour: Sacred Oasis | Dune Explorer',
    description:
      'Serene Pushkar travel itinerary, luxury pool villas, private Vedic sunset aarti blessings, and sacred desert lake walks.',
  },
];

export const ROUTE_META = Object.fromEntries(
  PRERENDER_ROUTES.map((route) => [route.path, route])
);

export function getRouteMeta(routePath) {
  const cleanPath = String(routePath || '').replace(/^\/+|\/+$/g, '');
  return ROUTE_META[cleanPath] || null;
}
