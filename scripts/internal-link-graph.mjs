#!/usr/bin/env node
// Usage: SITE=https://duneexplorer.com node scripts/internal-link-graph.mjs > seo/internal-link-graph.before.json
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, sep } from 'node:path';

const ROOTS = ['src'];
const EXT = /\.(mdx?|[jt]sx?)$/;
const CHROME = /(Navbar|Footer|StickyMobileCta|ScrollToTop|FloatingWhatsApp|SkipLink)\.[jt]sx?$/i;
const MONEY = /^\/(plan-journey|destinations|experiences|contact|destination\/(?!\[)[^/]+|experience\/(?!\[)[^/]+|styles\/(?!\[)[^/]+)$/;
const SITE = (process.env.SITE ?? 'https://duneexplorer.com').replace(/\/+$/, '');

const walk = (dir, out = []) => {
  let names;
  try {
    names = readdirSync(dir);
  } catch {
    return out;
  }
  for (const n of names) {
    if (n === 'node_modules' || n.startsWith('.')) continue;
    const p = join(dir, n);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (EXT.test(n)) out.push(p);
  }
  return out;
};

const norm = (p) => (p.length > 1 ? p.replace(/\/+$/, '') : p);

const GUIDE_SLUGS = {
  'src/pages/guides/AustraliaPackages.jsx': '/luxury-rajasthan-tour-packages-australia',
  'src/pages/guides/BestTimeToVisit.jsx': '/best-time-to-visit-rajasthan',
  'src/pages/guides/DesertCamps.jsx': '/luxury-jaisalmer-desert-camps',
  'src/pages/guides/HoneymoonTour.jsx': '/rajasthan-luxury-honeymoon',
  'src/pages/guides/JapanPackages.jsx': '/luxury-rajasthan-tour-packages-japan',
  'src/pages/guides/LuxuryTourCost.jsx': '/luxury-rajasthan-tour-cost',
  'src/pages/guides/LuxuryTrains.jsx': '/palace-on-wheels-vs-royal-rajasthan',
  'src/pages/guides/PalaceHotels.jsx': '/rajasthan-palace-hotel-itinerary',
  'src/pages/guides/PrivateDriverGuide.jsx': '/private-rajasthan-tour-driver-guide',
  'src/pages/guides/TenDayItinerary.jsx': '/10-day-luxury-rajasthan-itinerary',
  'src/pages/guides/TigerSafari.jsx': '/luxury-ranthambore-tiger-safari',
  'src/pages/guides/UkPackages.jsx': '/luxury-rajasthan-tour-packages-uk',
  'src/pages/guides/UsPackages.jsx': '/luxury-rajasthan-tour-packages-usa',
  'src/pages/guides/GoldenTriangleRajasthan.jsx': '/golden-triangle-with-rajasthan-luxury-tour',
  'src/pages/guides/JawaiLeopardSafari.jsx': '/jawai-leopard-safari-rajasthan',
  'src/pages/guides/SevenDayItinerary.jsx': '/7-day-rajasthan-luxury-tour',
  'src/pages/guides/FourteenDayItinerary.jsx': '/14-day-grand-rajasthan-luxury-itinerary',
  'src/pages/guides/RajasthanSafetyTippingGuide.jsx': '/rajasthan-private-driver-safety-tipping-guide',
  'src/pages/guides/VisitIndiaOneWeek.jsx': '/visit-india-for-a-week',
  'src/pages/guides/IndiaEvisaGuide.jsx': '/india-evisa-guide-for-tourists',
  'src/pages/guides/CityComparisonGuide.jsx': '/jaipur-vs-udaipur-vs-jodhpur',
  'src/pages/guides/RajasthanFestivalsCalendar.jsx': '/rajasthan-festivals-calendar',
  'src/pages/guides/JaipurToRanthambore.jsx': '/jaipur-to-ranthambore-travel-guide',
};

const PAGE_SLUGS = {
  'src/pages/Home.jsx': '/',
  'src/pages/About.jsx': '/about',
  'src/pages/Contact.jsx': '/contact',
  'src/pages/Destinations.jsx': '/destinations',
  'src/pages/Experiences.jsx': '/experiences',
  'src/pages/Faq.jsx': '/faq',
  'src/pages/Gallery.jsx': '/gallery',
  'src/pages/GuidesHub.jsx': '/guides',
  'src/pages/PaymentPolicy.jsx': '/payment-policy',
  'src/pages/PlanJourney.jsx': '/plan-journey',
  'src/pages/PrivacyPolicy.jsx': '/privacy-policy',
  'src/pages/Stories.jsx': '/stories',
  'src/pages/TermsAndConditions.jsx': '/terms-and-conditions',
  'src/pages/DestinationDetail.jsx': '/destination/[id]',
  'src/pages/ExperienceDetail.jsx': '/experience/[slug]',
  'src/pages/StyleDetail.jsx': '/styles/[styleId]',
};

function routeOf(file) {
  const f = file.split(sep).join('/');
  return GUIDE_SLUGS[f] || PAGE_SLUGS[f] || null;
}

const KNOWN_ROUTES = [
  ...Object.values(GUIDE_SLUGS),
  ...Object.values(PAGE_SLUGS).filter((r) => !r.includes('[')),
  '/destination/jaipur',
  '/destination/udaipur',
  '/destination/jodhpur',
  '/destination/jaisalmer',
  '/destination/ranthambore',
  '/destination/pushkar',
  '/experience/royal-jaipur-forts-palaces',
  '/experience/jaisalmer-desert-safari',
  '/experience/udaipur-luxury-wellness',
  '/experience/thar-desert-adventures',
  '/experience/ranthambore-wildlife-safari',
  '/experience/rajasthan-heritage-palaces',
  '/experience/rajasthan-luxury-escapes',
  '/styles/luxury',
  '/styles/desert',
  '/styles/heritage',
  '/styles/village',
  '/styles/local',
  '/styles/wildlife',
];

const pages = new Map();
const inbound = new Map();
const sitewide = new Set();

for (const file of walk(ROOTS[0])) {
  const f = file.split(sep).join('/');
  let text = readFileSync(file, 'utf8');
  if (SITE) text = text.split(SITE).join('');

  const links = new Set();
  for (const re of [
    /to=\{?\s*["'`](\/[^"'`#?\s]*)/g,
    /href=\{?\s*["'`](\/[^"'`#?\s]*)/g,
    /path:\s*["'`](\/[^"'`#?\s]*)/g,
    /slug:\s*["'`]([a-z0-9-]+)["'`]/g,
  ]) {
    for (const m of text.matchAll(re)) {
      if (m[1].includes('${')) continue;
      const val = m[1].startsWith('/') ? norm(m[1]) : `/${m[1]}`;
      links.add(val);
    }
  }

  if (CHROME.test(f)) {
    links.forEach((l) => sitewide.add(l));
    continue;
  }

  const route = routeOf(file);
  if (!route) continue;
  pages.set(route, f);
  for (const l of links) {
    if (l !== route) {
      if (!inbound.has(l)) inbound.set(l, new Set());
      inbound.get(l).add(route);
    }
  }
}

for (const r of KNOWN_ROUTES) {
  if (!pages.has(r)) pages.set(r, 'dynamic-route');
}

const rows = [...pages.entries()]
  .map(([route, file]) => ({
    route,
    file,
    contextualInbound: inbound.get(route)?.size ?? 0,
    linkedFrom: [...(inbound.get(route) ?? [])].sort(),
    inNavOrFooter: sitewide.has(route),
    money: MONEY.test(route),
  }))
  .sort((a, b) => a.contextualInbound - b.contextualInbound);

console.log(
  JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      orphanMoneyPages: rows.filter((r) => r.money && r.contextualInbound < 3).map((r) => r.route),
      underlinkedMoneyPages: rows
        .filter((r) => r.money && r.contextualInbound >= 3 && r.contextualInbound < 10)
        .map((r) => r.route),
      pages: rows,
    },
    null,
    2
  )
);
