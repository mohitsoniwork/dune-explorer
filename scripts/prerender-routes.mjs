import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { PRERENDER_ROUTES, SEO_TITLE_MAX_LENGTH, formatSeoTitle } from '../src/data/routeMeta.js';
import { getSnapshotForRoute, generateLlmsTxt } from '../src/data/seoSnapshots.js';
import { getGuideMeta, buildAuthorSchema, formatGuideDate } from '../src/data/guideAuthors.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.resolve(__dirname, '../public');
const distDir = path.resolve(__dirname, '../dist');

const routes = PRERENDER_ROUTES.map((route) => {
  const safeTitle = formatSeoTitle(route.title);
  if (route.title.length > SEO_TITLE_MAX_LENGTH) {
    console.warn(
      `[prerender] Warning: title for "/${route.path}" exceeded ${SEO_TITLE_MAX_LENGTH} chars (${route.title.length}); formatted to "${safeTitle}" (${safeTitle.length})`
    );
  }
  return {
    ...route,
    title: safeTitle,
  };
});

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderTableHtml(table) {
  if (!table || !table.headers?.length || !table.rows?.length) return '';
  const headers = table.headers
    .map((h) => `<th scope="col" style="text-align:left;padding:0.65rem;border-bottom:2px solid #bb8760;">${escapeHtml(h)}</th>`)
    .join('');
  const bodyRows = table.rows
    .map((row) => {
      const cells = row
        .map((cell) => {
          const text = String(cell ?? '');
          if (text.startsWith('/') && !text.includes(' ')) {
            return `<td style="padding:0.65rem;border-bottom:1px solid #e2dbd0;"><a href="https://duneexplorer.com${escapeHtml(text)}">${escapeHtml(text)}</a></td>`;
          }
          return `<td style="padding:0.65rem;border-bottom:1px solid #e2dbd0;">${escapeHtml(text)}</td>`;
        })
        .join('');
      return `<tr>${cells}</tr>`;
    })
    .join('\n          ');

  return `
      <section style="margin-top:2rem;">
        <table style="width:100%;border-collapse:collapse;font-size:0.95rem;">
          <caption style="text-align:left;font-weight:bold;margin-bottom:0.5rem;">${escapeHtml(table.caption)}</caption>
          <thead>
            <tr>${headers}</tr>
          </thead>
          <tbody>
            ${bodyRows}
          </tbody>
        </table>
      </section>`;
}

function renderFaqsHtml(faqs) {
  if (!faqs || !faqs.length) return '';
  const items = faqs
    .map(
      (item) => `
        <article style="margin-bottom:1.25rem;">
          <h3 style="margin-bottom:0.35rem;font-size:1.05rem;">${escapeHtml(item.q)}</h3>
          <p style="margin:0;line-height:1.6;">${escapeHtml(item.a)}</p>
        </article>`
    )
    .join('');
  return `
      <section style="margin-top:2rem;">
        <h2>Frequently Asked Questions</h2>
        ${items}
      </section>`;
}

function renderSnapshotLinks(links) {
  if (!links || !links.length) return '';
  const items = links
    .map((l) => `<li><a href="https://duneexplorer.com${escapeHtml(l.to)}">${escapeHtml(l.label)}</a></li>`)
    .join('\n          ');
  return `
      <section style="margin-top:1.75rem;">
        <h2>Key Planning Links</h2>
        <ul style="line-height:1.8;">
          ${items}
        </ul>
      </section>`;
}

const baseTemplate = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');

for (const r of routes) {
  const url = r.path ? `https://duneexplorer.com/${r.path}` : 'https://duneexplorer.com/';
  const snapshot = getSnapshotForRoute(r.path);
  let html = baseTemplate;

  // Replace title & social metadata
  html = html.replace(/<title>.*?<\/title>/i, `<title>${escapeHtml(r.title)}</title>`);
  html = html.replace(/<meta name="description" content=".*?" \/>/i, `<meta name="description" content="${escapeHtml(r.description)}" />`);
  html = html.replace(/<meta property="og:title" content=".*?" \/>/i, `<meta property="og:title" content="${escapeHtml(r.title)}" />`);
  html = html.replace(/<meta property="og:description" content=".*?" \/>/i, `<meta property="og:description" content="${escapeHtml(r.description)}" />`);
  html = html.replace(/<meta name="twitter:title" content=".*?" \/>/i, `<meta name="twitter:title" content="${escapeHtml(r.title)}" />`);
  html = html.replace(/<meta name="twitter:description" content=".*?" \/>/i, `<meta name="twitter:description" content="${escapeHtml(r.description)}" />`);

  if (html.includes('<link rel="canonical"')) {
    html = html.replace(/<link rel="canonical" href=".*?" \/>/i, `<link rel="canonical" href="${url}" />`);
  } else {
    html = html.replace('</head>', `\n    <link rel="canonical" href="${url}" />\n  </head>`);
  }

  if (html.includes('<meta property="og:url"')) {
    html = html.replace(/<meta property="og:url" content=".*?" \/>/i, `<meta property="og:url" content="${url}" />`);
  } else {
    html = html.replace('</head>', `\n    <meta property="og:url" content="${url}" />\n  </head>`);
  }

  // Keep WebSite site-name schema on the homepage only per Google guidelines
  if (r.path) {
    html = html.replace(/\s*<!-- JSON-LD: WebSite \(Site Name for Google Search\) -->\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/i, '');
  }

  // Structured JSON-LD schemas
  const schemasToInject = [];
  const cleanTitle = (snapshot?.h1 || r.title.split('|')[0]).trim();

  if (r.path) {
    schemasToInject.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://duneexplorer.com/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: cleanTitle,
          item: url,
        },
      ],
    });

    const travelAgencyProvider = {
      '@type': 'TravelAgency',
      '@id': 'https://duneexplorer.com/#travel-agency',
      name: 'Dune Explorer',
      url: 'https://duneexplorer.com',
      logo: 'https://duneexplorer.com/logo.png',
      image: 'https://duneexplorer.com/og-image.jpg',
      telephone: '+919950620566',
      email: 'info@duneexplorer.com',
      priceRange: '$$$',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Khatipura',
        addressLocality: 'Jaipur',
        addressRegion: 'Rajasthan',
        postalCode: '302012',
        addressCountry: 'IN',
      },
    };

    if (snapshot?.offerRange) {
      schemasToInject.push({
        '@context': 'https://schema.org',
        '@type': 'TouristTrip',
        name: snapshot.offerRange.name || cleanTitle,
        description: r.description,
        touristType: ['Luxury Travelers', 'International Guests', 'Couples'],
        provider: travelAgencyProvider,
        offers: {
          '@type': 'AggregateOffer',
          priceCurrency: snapshot.offerRange.priceCurrency,
          lowPrice: snapshot.offerRange.lowPrice,
          highPrice: snapshot.offerRange.highPrice,
          url,
        },
      });
    } else if (
      r.path.includes('itinerary') ||
      r.path.includes('packages') ||
      r.path.includes('safari') ||
      r.path.includes('camps') ||
      r.path.includes('honeymoon') ||
      r.path.includes('luxury-tour') ||
      r.path.startsWith('destination/') ||
      r.path.startsWith('experience/')
    ) {
      schemasToInject.push({
        '@context': 'https://schema.org',
        '@type': 'TouristTrip',
        name: cleanTitle,
        description: r.description,
        touristType: ['Luxury Travelers', 'Couples', 'Honeymooners', 'Cultural Explorers'],
        provider: travelAgencyProvider,
      });
    }

    const guideMeta = getGuideMeta(r.path);
    if (guideMeta) {
      schemasToInject.push({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: cleanTitle,
        description: r.description,
        datePublished: guideMeta.datePublished,
        dateModified: guideMeta.dateModified,
        author: buildAuthorSchema(guideMeta.author),
        publisher: {
          '@type': 'Organization',
          name: 'Dune Explorer',
          url: 'https://duneexplorer.com',
          logo: {
            '@type': 'ImageObject',
            url: 'https://duneexplorer.com/logo.png',
          },
        },
        mainEntityOfPage: url,
      });
    } else if (
      !r.path.startsWith('destination/') &&
      !r.path.startsWith('experience/') &&
      !snapshot?.offerRange
    ) {
      schemasToInject.push({
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: cleanTitle,
        description: r.description,
        url,
      });
    }
  }

  if (snapshot?.faqs?.length) {
    schemasToInject.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: snapshot.faqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    });
  }

  if (schemasToInject.length) {
    const schemaScripts = schemasToInject
      .map((s) => `\n    <script type="application/ld+json">\n    ${JSON.stringify(s, null, 2)}\n    </script>`)
      .join('');
    html = html.replace('</head>', `${schemaScripts}\n  </head>`);
  }

  // Generate semantic SSR HTML inside #root for bots & AI search engines (GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot, Bingbot, Googlebot)
  const internalLinks = routes
    .filter((route) => route.path !== r.path)
    .map((route) => {
      const linkUrl = route.path ? `https://duneexplorer.com/${route.path}` : 'https://duneexplorer.com/';
      const label = route.title.split('|')[0].trim();
      return `<li><a href="${linkUrl}">${escapeHtml(label)}</a></li>`;
    })
    .join('\n          ');

  const h1Text = snapshot?.h1 || r.title.split('|')[0].trim();
  const leadText = snapshot?.lead || r.description;
  const guideMetaForHtml = getGuideMeta(r.path);
  const bylineHtml = guideMetaForHtml
    ? `\n      <p style="font-size:0.9rem;color:#5e5446;margin:0.5rem 0 1rem;">By <a href="${escapeHtml(guideMetaForHtml.author.url)}">${escapeHtml(guideMetaForHtml.author.name)}</a> &middot; Published ${escapeHtml(formatGuideDate(guideMetaForHtml.datePublished))} &middot; Updated ${escapeHtml(formatGuideDate(guideMetaForHtml.dateModified))}</p>`
    : '';
  const tableHtml = renderTableHtml(snapshot?.table);
  const linksHtml = renderSnapshotLinks(snapshot?.links);
  const faqsHtml = renderFaqsHtml(snapshot?.faqs);

  const shellContent = `
    <header style="padding: 1.5rem; background: #171410; color: #FFFDF0;">
      <a href="https://duneexplorer.com/" style="color: #D9A441; font-size: 1.5rem; text-decoration: none; font-weight: bold;">Dune Explorer</a>
      <nav aria-label="Primary" style="margin-top: 0.5rem; display: flex; gap: 1rem; flex-wrap: wrap;">
        <a href="https://duneexplorer.com/" style="color: #FFFDF0; text-decoration: none;">Home</a>
        <a href="https://duneexplorer.com/destinations" style="color: #FFFDF0; text-decoration: none;">Destinations</a>
        <a href="https://duneexplorer.com/experiences" style="color: #FFFDF0; text-decoration: none;">Experiences</a>
        <a href="https://duneexplorer.com/guides" style="color: #FFFDF0; text-decoration: none;">Travel Guides</a>
        <a href="https://duneexplorer.com/stories" style="color: #FFFDF0; text-decoration: none;">Stories</a>
        <a href="https://duneexplorer.com/about" style="color: #FFFDF0; text-decoration: none;">About Us</a>
        <a href="https://duneexplorer.com/faq" style="color: #FFFDF0; text-decoration: none;">FAQ</a>
        <a href="https://duneexplorer.com/contact" style="color: #FFFDF0; text-decoration: none;">Contact</a>
        <a href="https://duneexplorer.com/plan-journey" style="color: #D9A441; text-decoration: none; font-weight: bold;">Plan Journey</a>
      </nav>
    </header>
    <main style="max-width: 960px; margin: 2rem auto; padding: 0 1.5rem; font-family: sans-serif; color: #3C3A33;">
      <h1 style="color: #1A1A1A;">${escapeHtml(h1Text)}</h1>${bylineHtml}
      <p style="font-size: 1.1rem; line-height: 1.65;">${escapeHtml(leadText)}</p>
      <figure style="margin: 1.25rem 0;">
        <img src="/images/home-hero.webp" alt="${escapeHtml(h1Text)} — Dune Explorer Rajasthan" width="1500" height="1000" fetchpriority="high" style="max-width: 100%; height: auto; border-radius: 8px; display: block;" />
      </figure>${tableHtml}${linksHtml}${faqsHtml}
      <section style="margin-top: 2.5rem; border-top: 1px solid #e2dbd0; padding-top: 1.5rem;">
        <h2 style="color: #1A1A1A; font-size: 1.3rem;">Explore All Rajasthan Luxury Travel Guides and Itineraries</h2>
        <ul style="line-height: 2; margin-top: 1rem;">
          ${internalLinks}
        </ul>
      </section>
    </main>
    <footer style="padding: 2rem 1.5rem; background: #171410; color: #D9A441; text-align: center; margin-top: 3rem;">
      <p>&copy; 2026 Dune Explorer. Luxury Rajasthan Tours &amp; Tailored Holidays.</p>
    </footer>`;

  html = html.replace('<div id="root"></div>', `<div id="root">${shellContent}</div>`);

  if (!r.path) {
    fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf-8');
    console.log(`[prerender] Updated root index.html with rich SSR shell and canonical: ${url}`);
  } else {
    const targetFile = path.join(distDir, `${r.path}.html`);
    const targetDir = path.dirname(targetFile);
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }
    fs.writeFileSync(targetFile, html, 'utf-8');
    console.log(`[prerender] Generated rich static HTML shell: ${r.path}.html`);
  }
}

// Keep llms.txt synced from verified data & route constants
const llmsContent = generateLlmsTxt(routes);
fs.writeFileSync(path.join(publicDir, 'llms.txt'), llmsContent, 'utf-8');
fs.writeFileSync(path.join(distDir, 'llms.txt'), llmsContent, 'utf-8');
console.log(`[prerender] Updated public/llms.txt and dist/llms.txt from single-source brand data.`);
console.log(`\n[prerender] Successfully generated static crawlable HTML shells for all ${routes.length} routes.`);
