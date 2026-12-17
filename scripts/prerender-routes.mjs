import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { PRERENDER_ROUTES, SEO_TITLE_MAX_LENGTH, formatSeoTitle } from '../src/data/routeMeta.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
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

const baseTemplate = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');

for (const r of routes) {
  const url = r.path ? `https://duneexplorer.com/${r.path}` : 'https://duneexplorer.com/';
  
  let html = baseTemplate;

  // Replace title
  html = html.replace(/<title>.*?<\/title>/i, `<title>${r.title}</title>`);
  
  // Replace meta descriptions & og
  html = html.replace(/<meta name="description" content=".*?" \/>/i, `<meta name="description" content="${r.description}" />`);
  html = html.replace(/<meta property="og:title" content=".*?" \/>/i, `<meta property="og:title" content="${r.title}" />`);
  html = html.replace(/<meta property="og:description" content=".*?" \/>/i, `<meta property="og:description" content="${r.description}" />`);
  html = html.replace(/<meta name="twitter:title" content=".*?" \/>/i, `<meta name="twitter:title" content="${r.title}" />`);
  html = html.replace(/<meta name="twitter:description" content=".*?" \/>/i, `<meta name="twitter:description" content="${r.description}" />`);

  // Update canonical and og:url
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

  // Inject BreadcrumbList & Specific Schema.org JSON-LD for sub-routes
  if (r.path) {
    const cleanTitle = r.title.split('|')[0].trim();
    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://duneexplorer.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": cleanTitle,
          "item": url
        }
      ]
    };

    let pageSchema = null;
    if (r.path === 'faq') {
      pageSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What is included in a luxury Rajasthan tour package?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Our bespoke packages include luxury palace hotel accommodation (Taj Lake Palace, Rambagh Palace, etc.), private chauffeured luxury AC vehicles (Toyota Innova Crysta), government-licensed heritage historians and guides, monument fast-track entry, and 24/7 dedicated concierge assistance."
            }
          },
          {
            "@type": "Question",
            "name": "When is the best time to visit Rajasthan?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The prime season for luxury travel in Rajasthan is between October and March, offering warm sunny days and cool pleasant evenings perfect for fort exploration and desert safaris."
            }
          }
        ]
      };
    } else if (r.path.includes('itinerary') || r.path.includes('packages') || r.path.includes('safari') || r.path.includes('camps') || r.path.includes('honeymoon')) {
      pageSchema = {
        "@context": "https://schema.org",
        "@type": "TouristTrip",
        "name": cleanTitle,
        "description": r.description,
        "touristType": ["Luxury Travelers", "Couples", "Honeymooners", "Cultural Explorers"],
        "provider": {
          "@type": "TravelAgency",
          "name": "Dune Explorer",
          "url": "https://duneexplorer.com"
        }
      };
    } else {
      pageSchema = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": cleanTitle,
        "description": r.description,
        "author": {
          "@type": "Organization",
          "name": "Dune Explorer Specialists",
          "url": "https://duneexplorer.com"
        },
        "publisher": {
          "@type": "Organization",
          "name": "Dune Explorer",
          "logo": {
            "@type": "ImageObject",
            "url": "https://duneexplorer.com/logo.png"
          }
        },
        "mainEntityOfPage": url
      };
    }

    const subpageSchemas = `\n    <script type="application/ld+json">\n    ${JSON.stringify(breadcrumbSchema, null, 2)}\n    </script>\n    <script type="application/ld+json">\n    ${JSON.stringify(pageSchema, null, 2)}\n    </script>\n  </head>`;
    html = html.replace('</head>', subpageSchemas);
  }

  // Generate crawlable internal links mesh for Googlebot
  const internalLinks = routes
    .filter((route) => route.path !== r.path)
    .map((route) => {
      const linkUrl = route.path ? `https://duneexplorer.com/${route.path}` : 'https://duneexplorer.com/';
      const cleanTitle = route.title.split('|')[0].trim();
      return `<li><a href="${linkUrl}">${cleanTitle}</a></li>`;
    })
    .join('\n          ');

  const shellContent = `
    <header style="padding: 1.5rem; background: #171410; color: #FFFDF0;">
      <a href="https://duneexplorer.com/" style="color: #D9A441; font-size: 1.5rem; text-decoration: none; font-weight: bold;">Dune Explorer</a>
      <nav style="margin-top: 0.5rem; display: flex; gap: 1rem; flex-wrap: wrap;">
        <a href="https://duneexplorer.com/" style="color: #FFFDF0; text-decoration: none;">Home</a>
        <a href="https://duneexplorer.com/destinations" style="color: #FFFDF0; text-decoration: none;">Destinations</a>
        <a href="https://duneexplorer.com/experiences" style="color: #FFFDF0; text-decoration: none;">Experiences</a>
        <a href="https://duneexplorer.com/guides" style="color: #FFFDF0; text-decoration: none;">Travel Guides</a>
        <a href="https://duneexplorer.com/about" style="color: #FFFDF0; text-decoration: none;">About Us</a>
        <a href="https://duneexplorer.com/contact" style="color: #FFFDF0; text-decoration: none;">Contact</a>
        <a href="https://duneexplorer.com/plan-journey" style="color: #D9A441; text-decoration: none; font-weight: bold;">Plan Journey</a>
      </nav>
    </header>
    <main style="max-width: 960px; margin: 2rem auto; padding: 0 1.5rem; font-family: sans-serif; color: #3C3A33;">
      <h1 style="color: #1A1A1A;">${r.title}</h1>
      <p style="font-size: 1.1rem; line-height: 1.6;">${r.description}</p>
      <section style="margin-top: 2.5rem; border-top: 1px solid #e2dbd0; padding-top: 1.5rem;">
        <h2 style="color: #1A1A1A; font-size: 1.3rem;">Explore All Rajasthan Luxury Travel Guides &amp; Itineraries</h2>
        <ul style="line-height: 2; margin-top: 1rem;">
          ${internalLinks}
        </ul>
      </section>
    </main>
    <footer style="padding: 2rem 1.5rem; background: #171410; color: #D9A441; text-align: center; margin-top: 3rem;">
      <p>&copy; 2026 Dune Explorer. Luxury Rajasthan Tours &amp; Tailored Holidays.</p>
    </footer>`;

  // Inject semantic crawlable shell inside #root for search engine bots
  html = html.replace('<div id="root"></div>', `<div id="root">${shellContent}</div>`);

  if (!r.path) {
    // Write root index.html
    fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf-8');
    console.log(`[prerender] Updated root index.html with crawlable shell and canonical: ${url}`);
  } else {
    // Write flat HTML file (e.g. dist/destinations.html) so Apache serves /destinations without DirectorySlash 301 redirect
    const targetFile = path.join(distDir, `${r.path}.html`);
    const targetDir = path.dirname(targetFile);
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }
    fs.writeFileSync(targetFile, html, 'utf-8');
    console.log(`[prerender] Generated static HTML shell with crawlable internal links: ${r.path}.html`);
  }
}

console.log(`\n[prerender] Successfully generated static crawlable HTML shells for all ${routes.length} routes.`);
