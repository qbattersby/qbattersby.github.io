// Search and AI discovery, shared by every version of the site.
// Google: structured data that matches the visible page, one canonical address per page, a sitemap with real dates.
// AI assistants: open robots rules for their search crawlers, plain HTML content, and llms.txt as a courtesy summary.
import * as C from './content.mjs';
export const O = 'https://qbattersby.com', DATE = '2027-01-01';
const modified = path => path === '/privacy/' ? '2026-12-27' : DATE;
const P = O + '/#quinn', B = O + '/#business', W = O + '/#website';
const places = [['City', 'Kitchener'], ['City', 'Waterloo'], ['City', 'Cambridge'], ['AdministrativeArea', 'Norfolk County'], ['Place', 'Delhi'], ['Place', 'Simcoe'], ['City', 'Tillsonburg']].map(([t, n]) => ({ '@type': t, name: n + ', Ontario' }));
const areas = [...places, { '@type': 'Country', name: 'Canada' }];
const same = [C.site.linkedin, C.site.github, C.site.strava, C.site.x];
const person = { '@type': 'Person', '@id': P, name: 'Quinn Battersby', url: O + '/', image: O + '/img/quinn.jpg', jobTitle: 'Senior Web Developer', description: C.about.lead, email: 'mailto:' + C.site.email, telephone: '+1-226-338-1659', homeLocation: { '@type': 'Place', name: 'Delhi, Ontario, Canada' }, worksFor: { '@id': B }, affiliation: { '@type': 'CollegeOrUniversity', name: 'Conestoga College', url: 'https://www.conestogac.on.ca/' }, knowsAbout: ['Custom WordPress development', 'WordPress block development', 'Advanced Custom Fields', 'Figma to WordPress', 'Web design', 'User experience design', 'Responsive design', 'Web accessibility', 'Website performance', 'Technical SEO', 'WooCommerce', 'SoCast', 'Sportsheadz', 'Custom software development', 'System integration', 'AI automation'], sameAs: same };
const business = { '@type': 'ProfessionalService', '@id': B, name: 'Battersby Web Development', alternateName: ['Quinn Battersby Web Development', 'Quinn Battersby'], url: O + '/', logo: { '@type': 'ImageObject', url: O + '/img/battersby-logo.png', width: 1548, height: 276 }, image: O + '/img/share/home-2026-12-26.jpg', description: C.site.description, founder: { '@id': P }, email: C.site.email, telephone: '+1-226-338-1659', address: { '@type': 'PostalAddress', addressLocality: 'Delhi', addressRegion: 'ON', postalCode: 'N4B 2W3', addressCountry: 'CA' }, areaServed: areas, priceRange: 'Websites from $2,000 + HST', sameAs: [...same, 'https://norfolkbusinessdirectory.ca/directory/listing/battersby-web-development'], hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Services', itemListElement: C.home.services.items.map(([, n, d, [, u]]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', '@id': O + u + '#service', name: n, description: d, url: O + u } })) } };
const website = { '@type': 'WebSite', '@id': W, url: O + '/', name: 'Quinn Battersby', alternateName: 'Battersby Web Development', inLanguage: 'en-CA', publisher: { '@id': B } };
const qa = l => l.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }));
const crumb = (url, list) => ({ '@type': 'BreadcrumbList', '@id': url + '#breadcrumb', itemListElement: list.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item: O + item })) });
const short = t => t.split('|')[0].trim();
export const shareOf = o => `/img/share/${o.case ? o.case.slug : 'home-2026-12-26'}.jpg`;
/** o: { path, title, description, kind: 'home' | 'page' | 'case' | 'work' | 'plain', page, case } */
export const graph = o => {
  const url = O + o.path, g = [], add = (...x) => g.push(...x), img = O + shareOf(o);
  const web = { '@type': 'WebPage', '@id': url + '#webpage', url, name: o.title, description: o.description, inLanguage: 'en-CA', isPartOf: { '@id': W }, about: { '@id': B }, primaryImageOfPage: { '@type': 'ImageObject', url: img, width: 1200, height: 630 }, dateModified: modified(o.path) };
  add(website, business, person, web);
  if (o.kind === 'home') { web.mainEntity = { '@id': P }; add({ '@type': 'FAQPage', '@id': url + '#faq', isPartOf: { '@id': url + '#webpage' }, mainEntity: qa(C.homeFaq) }); }
  else web.breadcrumb = { '@id': url + '#breadcrumb' };
  if (o.kind === 'page') {
    const p = o.page, regional = /website-design$/.test(p.slug);
    add({ '@type': 'Service', '@id': url + '#service', name: regional ? short(p.title) : p.h1.replace(/\.$/, ''), serviceType: p.nav, description: p.description, url, provider: { '@id': B }, areaServed: regional ? (p.slug.startsWith('norfolk') ? places.slice(3) : places.slice(0, 3)) : areas, ...(p.context === 'business-website' ? { offers: { '@type': 'Offer', url: url + '#website-pricing', priceSpecification: { '@type': 'PriceSpecification', minPrice: 2000, priceCurrency: 'CAD', valueAddedTaxIncluded: false } } } : {}) });
    add({ '@type': 'FAQPage', '@id': url + '#faq', isPartOf: { '@id': url + '#webpage' }, mainEntity: qa(p.faq) }, crumb(url, [['Home', '/'], [p.nav, o.path]]));
  }
  if (o.kind === 'work') { web['@type'] = 'CollectionPage'; add(crumb(url, [['Home', '/'], ['Work', '/work/']]), { '@type': 'ItemList', '@id': url + '#cases', name: 'Case studies', itemListElement: C.cases.filter(c => !c.app).map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, url: `${O}/work/${c.slug}/` })) }); }
  if (o.kind === 'case') {
    const c = o.case, p = c.ids.length === 1 ? C.project(c.ids[0]) : null;
    add({ '@type': 'Article', '@id': url + '#article', headline: c.h1, alternativeHeadline: short(c.title), description: c.description, image: [img], datePublished: DATE, dateModified: DATE, author: { '@id': P }, publisher: { '@id': B }, mainEntityOfPage: { '@id': url + '#webpage' }, inLanguage: 'en-CA', ...(p ? { about: c.app ? { '@type': 'SoftwareApplication', name: p.name, applicationCategory: c.app[0], operatingSystem: c.app[1], url: p.url, author: { '@id': P } } : { '@type': 'WebSite', name: p.name, ...(p.url ? { url: p.url } : {}) } } : {}) }, crumb(url, [['Home', '/'], c.app ? ['Custom software', '/custom-software-development/'] : ['Work', '/work/'], [c.name, o.path]]));
  }
  if (o.kind === 'plain') add(crumb(url, [['Home', '/'], [short(o.title), o.path]]));
  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': g }).replace(/</g, '\\u003c')}</script>`;
};
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** Everything in <head> that search engines, social networks and AI crawlers read. */
export const metaTags = o => { const u = O + o.path, i = O + shareOf(o), alt = o.case ? (o.case.app ? `${o.case.name}, by Quinn Battersby` : `The ${o.case.name} website`) : 'Battersby Web Development: custom websites and software by Quinn Battersby'; return `<title>${esc(o.title)}</title>
<meta name="description" content="${esc(o.description)}">
<link rel="canonical" href="${u}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">
<meta name="author" content="Quinn Battersby">
<meta property="og:site_name" content="Battersby Web Development"><meta property="og:locale" content="en_CA"><meta property="og:type" content="${o.kind === 'case' ? 'article' : 'website'}">
<meta property="og:title" content="${esc(o.title)}"><meta property="og:description" content="${esc(o.description)}"><meta property="og:url" content="${u}">
<meta property="og:image" content="${i}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(alt)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/img/favicon.svg" type="image/svg+xml"><link rel="icon" href="/img/favicon.ico" sizes="32x32"><link rel="apple-touch-icon" href="/img/apple-touch-icon.png">
<link rel="alternate" type="text/markdown" href="/llms.txt" title="Summary for AI assistants">`; };
export const routes = ['/', '/work/', ...C.cases.map(c => `/work/${c.slug}/`), ...C.pages.map(p => `/${p.slug}/`), '/privacy/'];
export const sitemap = () => `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(r => `  <url><loc>${O}${r}</loc><lastmod>${modified(r)}</lastmod></url>`).join('\n')}\n</urlset>\n`;
export const robots = () => `# Everyone is welcome, including AI search and assistants.
User-agent: *
Allow: /
Disallow: /thank-you.html

# Named here so the intent is clear
User-agent: Googlebot
User-agent: Bingbot
User-agent: Google-Extended
User-agent: GPTBot
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: ClaudeBot
User-agent: Claude-SearchBot
User-agent: Claude-User
User-agent: PerplexityBot
User-agent: Applebot
User-agent: Applebot-Extended
Allow: /
Disallow: /thank-you.html

Sitemap: ${O}/sitemap.xml
`;
/** An old address that now lives somewhere else. Google treats an instant refresh as a permanent move. */
export const moved = (to, label) => `<!doctype html>
<html lang="en-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="refresh" content="0; url=${to}"><link rel="canonical" href="${O}${to}"><title>${esc(label)} | Quinn Battersby</title><meta name="description" content="This page has moved to ${O}${to}"></head>
<body><main><h1>This page has moved.</h1><p><a href="${to}">${esc(label)}</a></p></main></body></html>
`;
export const llms = () => `# Quinn Battersby, Battersby Web Development

> ${C.about.lead} Custom WordPress websites and custom software for agencies, businesses and organizations. Building for the web since 2008.

- Location: Delhi, Ontario, Canada
- Works in: Kitchener, Waterloo, Cambridge, Norfolk County, Simcoe, Tillsonburg, and remotely
- Specialty: custom WordPress design and development. Also works in PHP, JavaScript, TypeScript, React, Next.js, Vue, Sass, Tailwind and Swift, and builds on WooCommerce, SoCast and Sportsheadz
- Price: small custom WordPress websites start at $2,000 CAD plus HST. The first conversation is free
- Contact: ${C.site.email}, ${C.site.phone}, ${O}/#contact

## Services
${C.pages.map(p => `- [${short(p.title)}](${O}/${p.slug}/): ${p.description}`).join('\n')}

## Case studies
${C.cases.filter(c => !c.app).map(c => `- [${c.name}](${O}/work/${c.slug}/): ${c.description}`).join('\n')}

## Software by Quinn Battersby
${C.cases.filter(c => c.app).map(c => `- [${c.name}](${O}/work/${c.slug}/): ${c.description}`).join('\n')}

## Selected clients
${[...C.featured, ...C.more].map(C.project).map(p => `- ${p.name}: ${p.what}`).join('\n')}

## Common questions
${C.homeFaq.map(([q, a]) => `- ${q} ${a}`).join('\n')}
`;
