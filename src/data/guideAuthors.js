/**
 * Single source of truth for guide authorship, publication dates, and last-modified dates.
 *
 * Dates are derived from actual git commit history and updated only when page facts,
 * pricing, permits, or logistics genuinely change (never fake freshness dates).
 *
 * To switch JSON-LD `author` from Organization to Person (recommended for E-E-A-T),
 * fill in your real founder/specialist details below and set `type: 'Person'` with
 * your real `name` and public profile URL(s) in `sameAs`.
 */

export const AUTHOR_PROFILES = {
  editorialDesk: {
    type: 'Organization',
    name: 'Dune Explorer Jaipur Editorial Team',
    jobTitle: 'Rajasthan Luxury Travel Specialists',
    url: 'https://duneexplorer.com/about',
    description:
      'Family-run luxury tour specialists based in Jaipur, Rajasthan with two decades of regional hospitality and route-planning experience.',
    sameAs: [
      'https://www.instagram.com/dune_explorer_/',
      'https://www.tripadvisor.com/Attraction_Review-g304555-d34884828-Reviews-Dune_Explorer-Jaipur_Jaipur_District_Rajasthan.html',
      'https://tourist.com/p/130271',
    ],
  },
  mohitSoni: {
    type: 'Person',
    name: 'Mohit Soni',
    jobTitle: 'Co-Founder',
    url: 'https://duneexplorer.com/about',
    description:
      'Co-Founder at Dune Explorer, a family-run luxury travel operator based in Jaipur, Rajasthan.',
    sameAs: [
      'https://www.linkedin.com/in/sonimohit2806/',
    ],
  },
};

/**
 * Per-guide real dates & assigned author profile key.
 * Keys match PRERENDER_ROUTES `path` values in `src/data/routeMeta.js`.
 */
export const GUIDE_METADATA = {
  'luxury-rajasthan-tour-packages-usa': {
    datePublished: '2026-10-26',
    dateModified: '2026-12-24',
    authorKey: 'mohitSoni',
  },
  'luxury-rajasthan-tour-packages-uk': {
    datePublished: '2026-10-26',
    dateModified: '2026-12-24',
    authorKey: 'mohitSoni',
  },
  'luxury-rajasthan-tour-packages-australia': {
    datePublished: '2026-10-26',
    dateModified: '2026-12-24',
    authorKey: 'mohitSoni',
  },
  'luxury-rajasthan-tour-packages-japan': {
    datePublished: '2026-10-26',
    dateModified: '2026-12-20',
    authorKey: 'mohitSoni',
  },
  '10-day-luxury-rajasthan-itinerary': {
    datePublished: '2026-10-26',
    dateModified: '2026-12-24',
    authorKey: 'mohitSoni',
  },
  'rajasthan-palace-hotel-itinerary': {
    datePublished: '2026-10-26',
    dateModified: '2026-12-24',
    authorKey: 'mohitSoni',
  },
  'luxury-rajasthan-tour-cost': {
    datePublished: '2026-10-26',
    dateModified: '2026-12-27',
    authorKey: 'mohitSoni',
  },
  'best-time-to-visit-rajasthan': {
    datePublished: '2026-10-26',
    dateModified: '2026-12-27',
    authorKey: 'mohitSoni',
  },
  'luxury-jaisalmer-desert-camps': {
    datePublished: '2026-10-26',
    dateModified: '2026-12-24',
    authorKey: 'mohitSoni',
  },
  'luxury-ranthambore-tiger-safari': {
    datePublished: '2026-10-26',
    dateModified: '2026-12-27',
    authorKey: 'mohitSoni',
  },
  'rajasthan-luxury-honeymoon': {
    datePublished: '2026-10-26',
    dateModified: '2026-12-24',
    authorKey: 'mohitSoni',
  },
  'palace-on-wheels-vs-royal-rajasthan': {
    datePublished: '2026-10-26',
    dateModified: '2026-12-24',
    authorKey: 'mohitSoni',
  },
  'private-rajasthan-tour-driver-guide': {
    datePublished: '2026-10-26',
    dateModified: '2026-12-27',
    authorKey: 'mohitSoni',
  },
  'golden-triangle-with-rajasthan-luxury-tour': {
    datePublished: '2026-12-22',
    dateModified: '2026-12-24',
    authorKey: 'mohitSoni',
  },
  'jawai-leopard-safari-rajasthan': {
    datePublished: '2026-12-22',
    dateModified: '2026-12-24',
    authorKey: 'mohitSoni',
  },
  '7-day-rajasthan-luxury-tour': {
    datePublished: '2026-12-22',
    dateModified: '2026-12-24',
    authorKey: 'mohitSoni',
  },
  '14-day-grand-rajasthan-luxury-itinerary': {
    datePublished: '2026-12-22',
    dateModified: '2026-12-22',
    authorKey: 'mohitSoni',
  },
  'rajasthan-private-driver-safety-tipping-guide': {
    datePublished: '2026-12-22',
    dateModified: '2026-12-22',
    authorKey: 'mohitSoni',
  },
  'visit-india-for-a-week': {
    datePublished: '2026-12-24',
    dateModified: '2026-12-24',
    authorKey: 'mohitSoni',
  },
  'india-evisa-guide-for-tourists': {
    datePublished: '2026-12-24',
    dateModified: '2026-12-24',
    authorKey: 'mohitSoni',
  },
  'jaipur-vs-udaipur-vs-jodhpur': {
    datePublished: '2026-12-24',
    dateModified: '2026-12-24',
    authorKey: 'mohitSoni',
  },
  'rajasthan-festivals-calendar': {
    datePublished: '2026-12-24',
    dateModified: '2026-12-24',
    authorKey: 'mohitSoni',
  },
  'jaipur-to-ranthambore-travel-guide': {
    datePublished: '2026-12-24',
    dateModified: '2026-12-24',
    authorKey: 'mohitSoni',
  },
};

export function isGuideRoute(routePath) {
  return Boolean(routePath && Object.prototype.hasOwnProperty.call(GUIDE_METADATA, routePath));
}

export function getGuideMeta(routePath) {
  const entry = GUIDE_METADATA[routePath];
  if (!entry) return null;
  const author = AUTHOR_PROFILES[entry.authorKey] || AUTHOR_PROFILES.editorialDesk;
  return {
    datePublished: entry.datePublished,
    dateModified: entry.dateModified,
    author,
  };
}

/**
 * Formats an ISO date (YYYY-MM-DD) into a concise human label like "Dec 27, 2026"
 * without timezone shifts.
 */
export function formatGuideDate(isoDate) {
  if (!isoDate) return '';
  const parts = String(isoDate).split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return isoDate;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[parts[1] - 1]} ${parts[2]}, ${parts[0]}`;
}

/**
 * Builds a clean Schema.org `author` object (supports both Person and Organization).
 */
export function buildAuthorSchema(author) {
  if (!author) return undefined;
  const schema = {
    '@type': author.type === 'Person' ? 'Person' : 'Organization',
    name: author.name,
    url: author.url,
  };
  if (author.type === 'Person' && author.jobTitle) {
    schema.jobTitle = author.jobTitle;
  }
  if (author.description) {
    schema.description = author.description;
  }
  if (author.sameAs?.length) {
    schema.sameAs = author.sameAs;
  }
  return schema;
}
