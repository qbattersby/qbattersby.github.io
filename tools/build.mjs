// Builds every page. All words live in content.mjs, all projects in projects.json. Run: npm run build
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { fileURLToPath } from 'node:url';
import * as C from './content.mjs'; import * as SEO from './seo.mjs';
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..') + '/';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const v = f => '/' + f + '?v=' + crypto.createHash('sha256').update(fs.readFileSync(R + f)).digest('hex').slice(0, 10);
const ext = u => /^https?:/.test(u) ? ' target="_blank" rel="noopener noreferrer"' : '';
const a = ([t, u], c = 'link', sr = '') => `<a class="${c}" href="${u}"${ext(u)}>${esc(t)}${sr ? `<span class="sr"> ${esc(sr)}</span>` : ''}</a>`;
const dims = f => { const b = fs.readFileSync(R + f), t = b.toString('ascii', 12, 16); if (t === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)]; if (t === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff]; const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1]; };
const im = (f, alt, eager) => { const p = `img/work/${f}.webp`, [w, h] = dims(p); return `<img src="${v(p)}" width="${w}" height="${h}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}>`; };
const shot = (p, sizes = '(max-width: 700px) 92vw, 600px') => `<img src="${v(`img/projects/${p.id}-600.webp`)}" srcset="${v(`img/projects/${p.id}-600.webp`)} 600w, ${v(`img/projects/${p.id}-1200.webp`)} 1200w" sizes="${sizes}" width="1200" height="675" alt="The ${esc(p.name)} website" loading="lazy" decoding="async">`;
const rich = s => esc(s).replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, (_, t, u) => `<a href="${u}"${ext(u)}>${t}</a>`);
const ps = l => (l || []).map(p => `<p>${rich(p)}</p>`).join('');
// A recording of a homepage, sitting on its own first frame. js/film.js adds the video and its button.
const film = (k, alt, eager) => { const p = `img/film/${k}.webp`, [w, h] = dims(p), s = f => v(`video/${f}.mp4`); return `<div class="film film--${k}" data-film data-src="${s(k)}"${fs.existsSync(R + `video/${k}-av1.mp4`) ? ` data-av1="${s(k + '-av1')}"` : ''}><img src="${v(p)}" width="${w}" height="${h}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}></div>`; };
const cta = (label, ctx, c = 'btn') => `<a class="${c}" href="#contact" data-enquiry-context="${ctx}">${esc(label)}</a>`;
const logo = fs.readFileSync(R + 'img/battersby-logo-blue.svg', 'utf8').trim().replace('fill="#2a5384"', 'fill="currentColor"');
const quote = (k, c = '') => { const q = C.quotes[k]; return `<figure class="quote ${c}"><blockquote><p>${esc(q.text)}</p></blockquote><figcaption><strong>${esc(q.name)}</strong><span>${esc(q.role)}</span>${q.note ? `<small>${esc(q.note)}</small>` : ''}</figcaption></figure>`; };
const art = (kind, label, extra = '') => { const m = `img/art/${kind}`, [w, h] = dims(m + '.webp'); return `<figure class="art art--${kind}" data-art="${kind}" role="img" aria-label="${esc(label)}">${`<picture>${fs.existsSync(R + m + '-tall.webp') ? `<source media="(max-width: 700px)" srcset="${v(m + '-tall.webp')}" width="${dims(m + '-tall.webp')[0]}" height="${dims(m + '-tall.webp')[1]}">` : ''}<img src="${v(m + '.webp')}" width="${w}" height="${h}" alt=""${kind === 'hero' ? ' fetchpriority="high"' : ' loading="lazy"'}></picture>`}<canvas aria-hidden="true"></canvas>${extra}</figure>`; };
const ICON = {"linkedin": "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z", "strava": "M15.387 17.944l-2.089-4.116h-3.065L15.387 24l5.15-10.172h-3.066m-7.008-5.599l2.836 5.598h4.172L10.463 0l-7 13.828h4.169", "x": "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z", "github": "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"};
const NAMES = { linkedin: 'LinkedIn', strava: 'Strava', x: 'X', github: 'GitHub' };
const social = l => `<ul class="social">${l.map(k => `<li><a href="${C.site[k]}"${ext('https:')} aria-label="Quinn on ${NAMES[k]}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[k]}"/></svg></a></li>`).join('')}</ul>`;
const pause = '<button class="motion" type="button" data-motion hidden>Pause motion</button>';

// ---- frame -------------------------------------------------------------------------------------
const head = o => { let m = o.noindex ? `<title>${esc(o.title)}</title>\n<meta name="robots" content="noindex,follow">\n<link rel="icon" href="/img/favicon.svg" type="image/svg+xml">` : SEO.metaTags(o); if (o.kind === 'home') m = m.replace('<meta name="twitter:card"', '<meta property="og:video" content="https://qbattersby.com/video/share-2026-12-26.mp4"><meta property="og:video:secure_url" content="https://qbattersby.com/video/share-2026-12-26.mp4"><meta property="og:video:type" content="video/mp4"><meta property="og:video:width" content="1200"><meta property="og:video:height" content="630">\n<meta name="twitter:site" content="@qbattersby">\n<meta name="twitter:card"'); return `<!doctype html>
<html lang="en-CA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
${m}
<meta name="theme-color" content="#0b1f3f">
<link rel="preload" href="/fonts/montserrat.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${v('css/style.css')}">
<script>document.documentElement.className='js'</script>
${o.noindex ? '' : SEO.graph(o)}
</head>`; };
const header = (at, ctx) => `<header class="top"><a class="logo" href="/"${at === '/' ? ' aria-current="page"' : ''}>${logo}</a>
<nav aria-label="Main">${C.nav.map(([t, u]) => `<a href="${u}"${at === u ? ' aria-current="true"' : ''}>${esc(t)}</a>`).join('')}${cta('Contact', ctx, 'btn btn--small')}</nav></header>`;
const menu = `<button class="burger" type="button" aria-expanded="false" aria-controls="menu" aria-label="Menu"><i></i><i></i></button>
<div class="foam" aria-hidden="true" hidden></div>
<div class="menu" id="menu" hidden><a class="logo logo--white" href="/">${logo}</a>
<nav aria-label="Menu"><ul>${C.nav.map(([t, u], i) => `<li style="--i:${i}"><a href="${u}" data-link><span>${esc(t)}</span></a></li>`).join('')}</ul></nav>
<div class="menu__end"><a class="btn btn--sun" href="#contact" data-link data-enquiry-context="generic">${esc(C.site.cta)}</a><p><a href="tel:${C.site.tel}">${C.site.phone}</a><br><a href="mailto:${C.site.email}">${C.site.email}</a></p>${social(['linkedin', 'x', 'strava', 'github'])}</div></div>`;
const form = (ctx, page) => `<noscript><p class="note">The contact form needs JavaScript for spam protection. <a href="mailto:${C.site.email}">Email Quinn directly</a>.</p></noscript>
<form id="contact-form" class="form" data-enquiry-form data-context="${ctx}" action="https://tools.battersby.ca/api/enquiry" method="POST" hidden>
<input type="hidden" name="enquiry_page" value="${SEO.O}${esc(page)}"><input type="hidden" name="enquiry_context" value="${esc(ctx)}">
<div class="hp" aria-hidden="true"><label for="c-bot">Leave this unchecked</label><input id="c-bot" type="checkbox" name="botcheck" tabindex="-1" autocomplete="off"></div>
<div class="f"><label for="c-name">Your name</label><input id="c-name" name="name" autocomplete="name" maxlength="160" required></div>
<div class="f"><label for="c-email">Email address</label><input id="c-email" name="email" type="email" autocomplete="email" maxlength="254" required></div>
<div class="f"><label for="c-type">I’m looking for <span>(optional)</span></label><select id="c-type" name="project_type"><option value="">Choose if you know</option>${C.form.services.map(s => `<option>${esc(s)}</option>`).join('')}</select></div>
<div class="f"><label for="c-budget">Budget <span>(optional)</span></label><select id="c-budget" name="budget_range"><option value="">Not sure yet</option>${C.form.budgets.map(s => `<option>${esc(s)}</option>`).join('')}</select></div>
<div class="f full"><label for="c-site">Current website <span>(optional)</span></label><input id="c-site" name="current_website" maxlength="1000" inputmode="url" autocomplete="url"></div>
<div class="f full"><label for="c-msg">What do you need?</label><textarea id="c-msg" name="message" maxlength="10000" rows="5" placeholder="${esc(C.form.placeholder)}" required></textarea></div>
<p class="note full" data-price-note hidden>${esc(C.form.priceNote)}</p>
<p class="status full" data-enquiry-status role="status" aria-live="polite" tabindex="-1"></p>
<div class="full send"><button class="btn" type="submit">Send message</button><p class="note">${esc(C.form.after)} <a href="/privacy/">Privacy</a></p></div>
<p class="full note verification">This site is protected by reCAPTCHA. Google’s ${a(['Privacy Policy', 'https://policies.google.com/privacy'], '')} and ${a(['Terms of Service', 'https://policies.google.com/terms'], '')} apply.</p>
</form>`;
const contact = (h, p, ctx, page) => `<section class="contact" id="contact" aria-labelledby="contact-h"><div class="contact__say"><h2 id="contact-h">${esc(h)}</h2><p class="lead">${esc(p)}</p><p class="contact__direct"><a href="mailto:${C.site.email}">${C.site.email}</a><br><a href="tel:${C.site.tel}">${C.site.phone}</a></p></div>${form(ctx, page)}</section>`;
const footer = `<footer class="foot"><div class="foot__in">
<div class="foot__who"><a class="logo logo--white" href="/" aria-label="Battersby Web Development, home">${logo.replace(' role="img" aria-label="Battersby Web Development"', ' aria-hidden="true"')}</a><p>Websites and custom software.<br>Delhi, Ontario.</p><p><a href="mailto:${C.site.email}">${C.site.email}</a><br><a href="tel:${C.site.tel}">${C.site.phone}</a></p>${social(['linkedin', 'x', 'strava', 'github'])}</div>
${[['Services', C.pages.slice(0, 4).map(p => [p.context === 'agency-development' ? 'WordPress for agencies' : p.context === 'business-website' ? 'Custom WordPress websites' : p.nav, `/${p.slug}/`])], ['Case studies', [...C.cases.filter(c => !c.app).map(c => [c.name, `/work/${c.slug}/`]), ['All of my work', '/work/']]], ['Where I work', C.pages.slice(4).map(p => [p.slug.startsWith('k') ? 'Kitchener–Waterloo & Cambridge' : 'Norfolk County & Tillsonburg', `/${p.slug}/`])]].map(([h, l]) => `<nav aria-label="${h}"><p class="foot__h">${h}</p><ul>${l.map(x => `<li>${a(x, '')}</li>`).join('')}</ul></nav>`).join('\n')}
</div><div class="foot__end"><p>&copy; 2026 Battersby Web Development. <a href="/privacy/">Privacy</a></p>${pause}<a href="#top">Back to top</a></div></footer>`;
const doc = (o, body) => `${head(o)}
<body id="top"${o.cls ? ` class="${o.cls}"` : ''}${o.style ? ` style="${o.style}"` : ''}>
<a class="skip" href="#main">Skip to content</a>
<canvas class="lake" data-lake aria-hidden="true"></canvas>
${menu}
${body}
${footer}
${['js/enquiry.js', 'js/site.js', 'js/menu.js', 'js/film.js', 'js/portrait.js', 'js/visitor.js', 'js/analytics.js', 'js/background.js', 'js/art-loader.js', 'js/visit.js'].map(f => `<script src="${v(f)}"${f === 'js/site.js' ? ` data-sound="${v('js/sound.js')}"` : ''} defer></script>`).join('\n')}
</body>
</html>
`;
const write = (route, html) => { const f = R + (route.endsWith('/') ? route + 'index.html' : route).replace(/^\//, ''); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); };

// ---- pieces ------------------------------------------------------------------------------------
const where = p => p.case || p.url;
const card = p => `<article class="card">${where(p) ? `<a class="card__pic" href="${where(p)}"${ext(where(p))} tabindex="-1" aria-hidden="true">${shot(p)}</a>` : `<div class="card__pic">${shot(p)}</div>`}
<div class="card__txt"><h3>${esc(p.name)}</h3><p>${esc(p.long || p.what + '.')}</p><p class="links">${p.case ? a(['Read the case study', p.case], 'link', `for ${p.name}`) : ''}${p.url ? a(['Visit the website', p.url], 'link link--quiet', `for ${p.name}`) : ''}</p></div></article>`;
const cards = ids => `<div class="cards">${ids.map(i => card(C.project(i))).join('\n')}</div>`;
const tile = p => `<li class="tile">${where(p) ? `<a href="${where(p)}"${ext(where(p))}>` : '<div>'}<span class="tile__pic">${shot(p, '(max-width: 700px) 92vw, 380px')}</span><strong>${esc(p.name)}</strong><span>${esc(p.what)}</span>${where(p) ? '</a>' : '</div>'}</li>`;
// Quinn's own software. The whole panel opens the case study; the film button and the outside link sit above it.
const soft = (ids, h = 'h3') => `<div class="soft">${ids.map(C.project).map(p => `<article class="soft__one" style="--b:${p.color};--k:${p.accent}"><div class="soft__txt"><p>${esc(p.credit)}</p><${h}><a href="${p.case}">${esc(p.name)}</a></${h}><p>${esc(p.long)}</p><p class="links"><span aria-hidden="true">Read the case study</span>${a(['See it live', p.url], '', `, ${p.name}`)}</p></div>${film(C.films[p.id], `The ${p.name} website`)}</article>`).join('')}</div>`;
const items = l => `<div class="items${l.length === 4 ? ' items--4' : ''}">${l.map(([h, p, k]) => `<div><h3>${esc(h)}</h3><p>${esc(p)}</p>${k ? `<p>${a(k)}</p>` : ''}</div>`).join('')}</div>`;
const faq = l => `<div class="faq">${l.map(([q, t, u]) => `<details><summary>${esc(q)}</summary><p>${esc(t)}${u ? ` ${a(u, '')}` : ''}</p></details>`).join('')}</div>`;
const split = (h, body, { id = '', c = '', sub = '' } = {}) => `<section class="split ${c}"${id ? ` id="${id}"` : ''}><div class="split__h"><h2>${esc(h)}</h2>${sub}</div><div class="split__b">${body}</div></section>`;
const proof = `<ul class="proof">${C.site.proof.map(x => `<li>${rich(x)}</li>`).join('')}</ul>`;
const big = l => l.map(x => `<span>${esc(x)}</span>`).join(' ');

// ---- homepage ----------------------------------------------------------------------------------
const H = C.home, rest = C.projects.filter(p => !C.featured.includes(p.id) && !C.software.includes(p.id));
const home = `<div class="sheet sheet--first">${header('/', 'generic')}
<main id="main">
<section class="hero hero--home"><div class="hero__say"><p class="hello">${esc(H.eyebrow)}</p><h1>${esc(H.h1)}</h1><p class="lead">${esc(C.site.intro)}</p><p class="acts">${cta(C.site.cta, 'generic')}<a class="btn btn--line" href="#work">See my work</a></p></div>
${art('hero', 'A website and its phone version, lifting apart into its photo, headline, menu and cards, then settling back together')}
${proof}</section>
<section class="work" id="work" aria-labelledby="work-h"><div class="intro"><h2 id="work-h">${esc(H.work.h)}</h2><p class="lead">${esc(H.work.p)}</p></div>${cards(C.featured)}<p class="acts acts--mid"><a class="btn btn--line" href="#more-work">See more of my work</a></p></section>
</div>
<section class="window window--edit" aria-labelledby="edit-h"><div class="window__say"><h2 class="giant" id="edit-h">${big(H.edit.h)}</h2></div>
${art('edit', 'The same website being edited: the headline is rewritten, the photo is swapped, a section moves, and the page refits itself to a phone')}
<div class="steps" role="group" aria-label="Jump to an edit" hidden>${['Rewrite the headline', 'Swap the photo', 'Move a section', 'Check the phone'].map((t, i) => `<button type="button" data-step="${i}">${t}</button>`).join('')}</div>
<div class="window__txt">${ps(H.edit.p)}<p>${a(H.edit.link, 'link link--light')}</p></div></section>
<div class="sheet">
<section class="said" aria-label="What people say">${quote('kaleigh', 'quote--big')}<div>${quote('anne')}${quote('noah')}${quote('sourov')}</div></section>
<section class="services" id="services" aria-labelledby="serv-h"><h2 id="serv-h">${esc(H.services.h)}</h2><div class="serv">${H.services.items.map(([k, h, p, l]) => `<article><p class="kicker">${esc(k)}</p><h3><a href="${l[1]}">${esc(h)}</a></h3><p>${esc(p)}</p></article>`).join('')}</div><p class="lead services__note">${esc(H.services.note)}</p></section>
</div>
<section class="window window--whirl" aria-labelledby="ag-h"><div class="window__say"><h2 class="giant" id="ag-h">${big(H.agency.h)}</h2></div>
${art('whirl', 'Swatches, typefaces, data, code, comments and people spin in a whirlwind, then settle into one finished website on three screens')}
<div class="window__txt">${ps(H.agency.p)}<p class="links">${H.agency.links.map(l => a(l, 'link link--light')).join('')}</p></div></section>
<div class="sheet">
<section class="more" id="more-work" aria-labelledby="more-h"><div class="intro"><h2 id="more-h">${esc(H.more.h)}</h2><p class="lead">${esc(H.more.p)}</p></div><ul class="tiles" data-more="9">${rest.map(tile).join('\n')}</ul><p class="acts acts--mid"><button class="btn btn--line" type="button" data-more-btn hidden>Show more projects</button></p></section>
<section class="near" aria-labelledby="near-h"><h2 id="near-h">${esc(H.local.h)}</h2><div>${H.local.items.map(([h, p, l]) => `<article><h3>${esc(h)}</h3><p>${esc(p)}</p><p>${a(l)}</p></article>`).join('')}</div></section>
<section class="how" aria-labelledby="how-h"><h2 id="how-h">${esc(C.processH)}</h2><ol>${C.process.map(([h, p]) => `<li><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join('')}</ol></section>
<section class="price" aria-labelledby="price-h"><h2 id="price-h">${esc(H.pricing.h)}</h2><div>${ps(H.pricing.p)}<p class="acts">${cta(C.site.cta, 'business-website')}${a(H.pricing.link)}</p><p class="note">${esc(H.pricing.note)}</p></div></section>
</div>
<section class="me" id="about" aria-labelledby="me-h"><div class="me__in"><div class="me__pic" data-portrait>${['quinn', 'quinn-hoodie'].map((n, i) => `<img src="${v(`img/${n}-1000.webp`)}" srcset="${[640, 1000, 1600].map(w => `${v(`img/${n}-${w}.webp`)} ${w}w`).join(', ')}" sizes="(max-width: 1000px) min(100vw, 560px), 720px" width="1000" height="${dims(`img/${n}-1000.webp`)[1]}" alt="${i ? '' : esc(C.about.photoAlt)}" loading="lazy" decoding="async">`).join('')}<button type="button" hidden></button></div>
<div class="me__txt"><h2 id="me-h">${esc(C.about.h)}</h2><p class="lead">${esc(C.about.lead)}</p>${ps(C.about.p)}${social(C.about.links.map(l => l[2]))}</div></div></section>
<div class="sheet sheet--last">
${contact(H.contact.h, H.contact.p, 'generic', '/')}
<section class="ask" aria-labelledby="ask-h"><h2 id="ask-h">Questions people ask</h2>${faq(C.homeFaq)}</section>
</main></div>`.replace('</main></div>', '</div>');
write('/', doc({ path: '/', kind: 'home', title: C.site.title, description: C.site.description, cls: 'home' }, home.replace('<main id="main">', '').replace('<div class="sheet sheet--first">', '<main id="main"><div class="sheet sheet--first">') + '\n</main>'));

// ---- service and regional pages ----------------------------------------------------------------
const sec = s => {
  if (s.quote && !s.h) return `<section class="alone">${quote(s.quote, 'quote--big')}</section>`;
  const tail = `${s.close ? `<p>${esc(s.close)}</p>` : ''}${s.link || s.after ? `<p>${a(s.link || s.after)}</p>` : ''}`;
  if (s.software) return `<section class="wide" id="${s.id}"><div class="intro"><h2>${esc(s.h)}</h2><p class="lead">${esc(s.p[0])}</p></div>${soft(s.software)}</section>`;
  if (s.tiles) return `<section class="wide" id="${s.id}"><div class="intro"><h2>${esc(s.h)}</h2></div><ul class="tiles">${s.tiles.map(i => tile(C.project(i))).join('\n')}</ul>${tail ? `<div class="wide__after">${tail}</div>` : ''}</section>`;
  if (s.projects) return `<section class="wide"${s.id ? ` id="${s.id}"` : ''}><div class="intro"><h2>${esc(s.h)}</h2>${s.p ? `<p class="lead">${esc(s.p[0])}</p>` : ''}</div>${cards(s.projects)}${tail ? `<div class="wide__after">${tail}</div>` : ''}</section>`;
  if (s.items && s.items.length > 3) return `<section class="wide"${s.id ? ` id="${s.id}"` : ''}><h2>${esc(s.h)}</h2>${ps(s.p)}${items(s.items)}${tail}</section>`;
  return split(s.h, `${ps(s.p)}${s.list ? `<ul class="ticks">${s.list.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}${s.items ? items(s.items) : ''}${s.image ? `<figure class="pic">${im('l-' + s.image[0], s.image[1])}</figure>` : ''}${tail}`, { id: s.id });
};
for (const p of C.pages) {
  const jump = p.sections.find(s => s.projects || s.software), agency = p.context === 'agency-development';
  const at = `<main id="main"><div class="sheet sheet--first">${header(p.context.includes('-') && !/county|waterloo/.test(p.context) ? '/#services' : '', p.context)}
<section class="hero hero--page"><div class="hero__say"><p class="hello">${esc(p.eyebrow)}</p><h1>${esc(p.h1)}</h1><p class="lead">${esc(p.intro)}</p><p class="acts">${cta(p.cta, p.context)}${jump ? `<a class="btn btn--line" href="#${jump.id || 'work'}">See my work</a>` : ''}</p><p class="note">${esc(p.note)}</p></div></section>`;
  const secs = p.sections.map(s => sec(s.projects && !s.id ? { ...s, id: 'work' } : s));
  const pictured = agency ? `</div><section class="window window--whirl window--page" aria-label="How it comes together">${art('whirl', 'Swatches, typefaces, data, code, comments and people spin in a whirlwind, then settle into one finished website on three screens')}</section><div class="sheet">` : p.context === 'business-website' ? `</div><section class="window window--edit window--page" aria-label="Editing a page">${art('edit', 'A website being edited: the headline is rewritten, the photo is swapped, a section moves, and the page refits itself to a phone')}</section><div class="sheet">` : '';
  write(`/${p.slug}/`, doc({ path: `/${p.slug}/`, kind: 'page', page: p, title: p.title, description: p.description, cls: 'page' }, `${at}
${pictured}${secs.join('\n')}
<section class="ask" aria-labelledby="ask-h"><h2 id="ask-h">Questions people ask</h2>${faq(p.faq)}</section>
${contact(p.close[0], p.close[1], p.context, `/${p.slug}/`)}
</div></main>`));
  if (p.was) write(`/${p.was}/`, SEO.moved(`/${p.slug}/`, 'WordPress development for agencies'));
}

// ---- case studies ------------------------------------------------------------------------------
// Every number is drawn: 36 blocks are 36 little blocks, 132 pages are 132 pages.
const MARK = {
  block: [22, 16, i => ['M0 0h22v16H0zM0 5h22', 'M0 0h22v16H0zM11 0v16', 'M0 0h22v16H0zM4 6h8M4 10h11', 'M0 0h22v16H0zM7.3 0v16M14.6 0v16'][i * 7 % 4]],
  page: [14, 19, () => 'M0 0h9.5L14 4.5V19H0zM3.4 8.5h7M3.4 12h7M3.4 15.3h4.4'],
  sheet: [14, 19, i => 'M0 0h14v19H0z' + (i % 3 ? 'M3 3.4h8v6.4H3zM3 13h8M3 15.8h5' : 'M3 4h8M3 7.4h8M3 10.8h8M3 14.2h5')],
  head: [30, 17, i => ['M0 0h30v17H0zM4 7h11M4 11h7', 'M0 0h30v17H0zM17 0v17M4 7h8', 'M0 0h30v17H0zM9 8.5h12', 'M0 0h30v17H0zM0 11h30M4 5.5h10', 'M0 0h30v17H0zM18 4h8v9h-8zM4 8h9', 'M0 0h30v17H0z'][i % 6]],
  check: [17, 17, () => 'M0 0h17v17H0zM4 8.8l3.3 3.4L13.2 5.4'],
  dot: [12, 12, () => 'M6 0a6 6 0 1 1 0 12a6 6 0 1 1 0-12z'],
  pin: [13, 17, () => 'M6.5 17C2.5 11.6 0 9 0 6.2a6.5 6.2 0 0 1 13 0C13 9 10.500 11.600 6.500 17zM6.500 4.300a2 2 0 1 1 0 4a2 2 0 1 1 0-4z'],
  seed: [7, 9, () => 'M3.5 0C6 2.700 7 4.400 7 5.900A3.500 3.100 0 0 1 0 5.900C0 4.400 1 2.700 3.500 0z'],
};
const field = (n, kind) => {
  const [w, h, d] = MARK[kind], gx = w * .42, gy = h * .42, cols = n * (w + gx) < 230 ? n : Math.min(n, Math.max(1, Math.round(Math.sqrt(n * 3.6 * (h + gy) / (w + gx))))), rows = Math.ceil(n / cols), W = cols * (w + gx) - gx, H = rows * (h + gy) - gy;
  const marks = Array.from({ length: n }, (_, i) => `<path transform="translate(${+(i % cols * (w + gx)).toFixed(1)} ${+(Math.floor(i / cols) * (h + gy)).toFixed(1)})" d="${d(i)}"/>`).join('');
  return `<svg class="mark mark--${kind}" style="--w:${Math.min(100, Math.round(W / 3.4))}%" viewBox="-1 -1 ${+(W + 2).toFixed(1)} ${+(H + 2).toFixed(1)}" aria-hidden="true">${n > 200 ? `<path d="${Array.from({ length: n }, (_, i) => `M${+(i % cols * (w + gx) + w / 2).toFixed(1)} ${+(Math.floor(i / cols) * (h + gy) + h / 2).toFixed(1)}h0`).join('')}"/>` : marks}</svg>`.replace('mark--' + kind, `mark--${kind}${n > 200 ? ' mark--many' : ''}`);
};
const draw = ([n, , kind]) => {
  if (kind === 'map') { const [w, h] = dims('img/work/dmba-lights.webp'); return `<img class="lights" src="${v('img/work/dmba-lights.webp')}" width="${w}" height="${h}" alt="Map of address points across Norfolk, Haldimand, Oxford and Elgin counties, with Delhi marked in orange" loading="lazy" decoding="async">`; }
  if (kind === 'from') return `<div class="fromto" aria-hidden="true"><i>${'<b></b>'.repeat(11)}</i><i>${['Programs', 'Schedules', 'Parent Information', 'About'].map(t => `<b>${t}</b>`).join('')}</i></div>`;
  return field(+n.replace(/\D/g, ''), kind);
};
const stats = l => `<dl class="stats stats--${l.length}">${l.map(x => `<div class="stat stat--${x[2]}"><dt>${esc(x[1])}</dt><dd>${esc(x[0])}</dd>${`<dd class="stat__art">${draw(x)}</dd>`}</div>`).join('')}</dl>`;
const bars = s => `<figure class="bars">${s.bars.map(([t, a, b, u]) => `<div><p>${esc(t)}</p>${[['Before', a], ['After', b]].map(([k, n]) => `<div class="bar bar--${k.toLowerCase()}"><span>${k}</span><i style="--v:${Math.max(n / a * 100, .6)}%"></i><strong>${n}${u ? ' ' + u : ''}</strong></div>`).join('')}</div>`).join('')}<figcaption>${esc(s.barsNote)}</figcaption></figure>`;
const figs = s => !s.images ? '' : `<figure class="shots shots--${s.film ? 'phone' : s.layout || (s.images.length > 1 ? 'pair' : 'one')}"><div>${s.film ? film(...s.film) : ''}${s.images.map(([f, t]) => { const [w, h] = dims(`img/work/${f}.webp`); return im(f, t).replace('<img ', `<img style="--r:${(w / h).toFixed(3)}" `); }).join('')}</div>${s.caption ? `<figcaption>${esc(s.caption)}</figcaption>` : ''}</figure>`;
for (const c of C.cases) {
  const nx = C.cases.find(x => x.slug === c.next), ctx = c.app ? 'custom-software' : c.group === 'own' ? 'business-website' : 'agency-development', close = c.close || ['Have something like this in mind?', 'Send me a few sentences and a link to what you have now.'];
  const body = c.sections.map(s => `<section class="cs${s.images ? ' cs--pic' : ''}"><div class="cs__h"><h2>${esc(s.h)}</h2></div><div class="cs__b">${ps(s.p)}${s.link ? `<p>${a(s.link)}</p>` : ''}</div>${s.items ? items(s.items) : ''}${s.table ? `<div class="two">${[s.table.left, s.table.right].map(([h, l]) => `<div><h3>${esc(h)}</h3><ul>${l.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div>` : ''}${s.projects ? cards(s.projects) : ''}${figs(s)}${s.bars ? bars(s) : ''}${s.stats ? stats(s.stats) : ''}${s.quote ? quote(s.quote, 'quote--big') : ''}</section>`).join('\n');
  write(`/work/${c.slug}/`, doc({ path: `/work/${c.slug}/`, kind: 'case', case: c, title: c.title, description: c.description, cls: c.app ? 'case case--app' : 'case', style: `--c:${c.color};--ca:${c.accent}` }, `<main id="main"><div class="sheet sheet--first">${header(c.app ? '/#services' : '/#work', ctx)}
<section class="cover"><div class="cover__say"><p class="hello">${esc(c.name)}</p><h1>${esc(c.h1)}</h1><p class="lead">${esc(c.lead)}</p></div>${c.group === 'system' ? art('whirl', 'Swatches, typefaces, data, code, comments and people spin in a whirlwind, then settle into one finished website on three screens') : `<figure class="cover__pic">${C.films[c.ids[0]] ? film(C.films[c.ids[0]], c.hero[1], true) : im(c.hero[0], c.hero[1], true)}</figure>`}</section>
<dl class="facts">${c.facts.map(([k, t, u]) => `<div><dt>${esc(k)}</dt><dd>${u ? `<a href="${u}"${ext(u)}>${esc(t)}</a>` : esc(t)}</dd></div>`).join('')}</dl>
${body}
${contact(close[0], close[1], ctx, `/work/${c.slug}/`)}
<nav class="next" aria-label="Next case study"><a href="/work/${nx.slug}/"><span>Next</span><strong>${esc(nx.name)}</strong></a></nav>
</div></main>`));
}

// ---- all work, privacy, thanks, not found, feeds for machines ----------------------------------
write('/work/', doc({ path: '/work/', kind: 'work', title: 'Websites and Case Studies | Quinn Battersby', description: 'Case studies and websites by Quinn Battersby: RWDI, DESCH, Waterloo Public Library, Amplify Care, Denaeyer Mechanical, Delhi Minor Baseball and many more.', cls: 'page' }, `<main id="main"><div class="sheet sheet--first">${header('/#work', 'generic')}
<section class="hero hero--page"><div class="hero__say"><h1>${esc(H.work.h)}</h1><p class="lead">${esc(H.work.p)}</p></div></section><h2 class="sr">Case studies</h2>${cards(C.featured)}
<section class="more" id="more-work" aria-labelledby="more-h"><div class="intro"><h2 id="more-h">${esc(H.more.h)}</h2><p class="lead">${esc(H.more.p)}</p></div><ul class="tiles">${rest.map(tile).join('\n')}</ul></section>
${contact(H.contact.h, H.contact.p, 'generic', '/work/')}</div></main>`));
const plain = (o, h, inner) => doc(o, `<main id="main"><div class="sheet sheet--first">${header('', 'generic')}<section class="hero hero--page"><div class="hero__say"><h1>${esc(h)}</h1>${inner}</div></section></div></main>`);
write('/privacy/', plain({ path: '/privacy/', kind: 'plain', title: C.privacy.title, description: C.privacy.description, cls: 'page' }, C.privacy.h1, ps(C.privacy.p)).replaceAll('href="#contact"', 'href="/#contact"'));
write('/thank-you.html', plain({ noindex: 1, title: 'Thank you | Quinn Battersby', cls: 'page' }, C.thanks.h1, `<p class="lead">${esc(C.thanks.p)}</p><p class="acts"><a class="btn btn--line" href="/#work">See my work</a></p>`).replaceAll('href="#contact"', 'href="/#contact"'));
write('/404.html', plain({ noindex: 1, title: 'Page not found | Quinn Battersby', cls: 'page' }, C.notFound.h1, `<p class="lead">${esc(C.notFound.p)}</p><p class="acts"><a class="btn" href="/">Go to the homepage</a></p>`).replaceAll('href="#contact"', 'href="/#contact"'));
write('/sitemap.xml', SEO.sitemap()); write('/robots.txt', SEO.robots()); write('/llms.txt', SEO.llms());
console.log('built', SEO.routes.length + 2, 'pages');
