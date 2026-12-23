# Quinn Battersby — qbattersby.com

A static marketing and portfolio website built with Foundation, SCSS and vanilla JavaScript. Production is hosted on GitHub Pages at [qbattersby.com](https://qbattersby.com/); the Racklight preview is [qbattersby.test](https://qbattersby.test/).

Local development, publication and Google measurement are separate stages. A GitHub push does not configure Analytics events or request Google reindexing.

## Content and routes

Seven canonical pages serve distinct purposes:

| Route | Purpose |
| --- | --- |
| `/` | Quinn, the business/agency offer, selected work, process and enquiries |
| `/kitchener-waterloo-website-design/` | Waterloo Region services and relevant projects |
| `/norfolk-county-website-design/` | Delhi-based services across Norfolk County and nearby Tillsonburg |
| `/custom-wordpress-development/` | Complete websites, development scope, editing and handoff |
| `/figma-to-wordpress/` | Development for agencies, designers and internal teams |
| `/wordpress-maintenance-support/` | Scoped fixes, maintenance and improvements to existing sites |
| `/custom-software-development/` | Custom business tools, AI automation, integrations and SaaS development |

The copy is first person, separates design-and-development work from development-only credit, and explains scope before price commitments. New websites start at $2,000 + HST; custom software, automation, agency work and existing-site improvements are quoted separately. Regional pages consolidate the earlier town pages instead of repeating city-name variations. Tillsonburg is in Oxford County, near Norfolk County.

Seven old routes remain as static redirect documents:

| Old route | Destination |
| --- | --- |
| `/kitchener-web-developer/` | `/kitchener-waterloo-website-design/` |
| `/waterloo-web-developer/` | `/kitchener-waterloo-website-design/` |
| `/cambridge-web-developer/` | `/kitchener-waterloo-website-design/` |
| `/norfolk-county-web-developer/` | `/norfolk-county-website-design/` |
| `/simcoe-web-developer/` | `/norfolk-county-website-design/` |
| `/delhi-web-developer/` | `/norfolk-county-website-design/` |
| `/tillsonburg-web-developer/` | `/norfolk-county-website-design/#nearby-communities` |

These use **zero-delay HTML meta refresh**, destination canonicals and visible fallback links because this is GitHub Pages hosting. They are **not HTTP 301 responses**. The sitemap lists only the seven canonical pages. Keep old routes available when publishing; if hosting later supports server redirects, replace the documents with real permanent redirects. `thank-you.html` and `404.html` are excluded from indexing.

## Portfolio and presentation

The established design is the baseline: the large opening introduction and floating
megaphone, blue-and-white palette, original typography, animated screen below the
intro, lightning, button treatments and blue testimonial. Copy and usability
improvements should build on that theme. Use plain, professional labels such as Services, Service areas and About me.
Keep first-person copy factual; avoid slogans and repeated assurances about working
directly with Quinn. The About section should reflect the original biography.
Substantial visual redesigns or changes
to the main layout need explicit direction. Do not add decorative diagonal arrows.
The October 6 restoration retains the new copy, SEO consolidation, portfolio work
and enquiry safeguards within that original visual structure.

The homepage has 51 projects. Tiago Jorge Creative + Design (custom WordPress) carries development credit. The other December additions carry design and development credit: OSC Seeds, Pacific Northwest Seeds and Sweet Dreams on Baptiste Lake (custom WordPress); Grand 101.1 FM, CJIQ 88.3 FM and FM 98.5 CKWR (SoCast); Delhi Minor Baseball (Sportsheadz); and Q2 Radio (custom PHP). The October refresh added ten projects, with Amplify Care and Digital Ed already present. New Nithview, Heritage Hatchery, Sunshine Montessori School and Wildfire Cuisine also carry design and development credit. Other projects retain their stated roles.

- Screenshots fill a consistent 16:9 card, with details on hover, keyboard focus or touch. There is no browser-window frame or added letterboxing.
- RWDI, Siegel+Gale and Waterloo Public Library have replacement captures. Euna, Axonify and OXIO preserve earlier builds.
- OPRG was unavailable during the audit. Daggerwing, Do Change Right and Bonfire led to replacement/merger sites. These and the three archived builds above retain images without visit buttons.
- DESCH uses the Pantheon launch-preview capture and links to `https://deschnorthamerica.com/`.
- The main gallery shuffles once per load and reveals six projects at a time. Homepage highlights independently choose one design-and-development project and two development projects from nine curated examples. The selection stays fixed while reading. All nine examples remain in the source and visible without JavaScript. The custom WordPress service page features Waterloo Public Library, DESCH North America and RWDI.
- The workspace illustration animates code, the design preview and review. The lightning treatment animates subtly. Reduced motion presents a finished still view; workspace animation pauses outside the viewport or when the document is hidden.
- Shared responsive headings, navigation, native FAQ disclosures and footer spacing live in the current SCSS. Each main footer has a contact button that opens the existing labelled dialog.
- Homepage testimonials include Sourov De, Kaleigh Bulford, Noah Jensen and Anne Marie Heinrichs. Kaleigh and Noah use excerpts. At Quinn’s request, Kaleigh’s duration advances from six years in 2024 using the existing experience counter with a 2018 start year; the remaining wording preserves her quote, without omission markers. Kaleigh’s attribution includes her role and links to Stryve Marketing without an excerpt/date note. The starting quote varies, with Previous/Next controls and no autoplay. All quotes remain available without JavaScript. Preserve the supplied attribution when editing.
- Experience is calculated as the current calendar year minus 2008 by `js/experience.js`. Visible counters use `data-experience-start` and `data-experience-template`; their source text and metadata use timeless “since 2008” wording. No start-day anniversary is assumed.
- The homepage leads with website design and development, with the custom WordPress specialty in supporting copy, metadata and service content. Ongoing support is optional and arranged separately. Portfolio items without a working destination omit the visit button and archive label.

## Custom software services — October 8

The October 8 update introduces custom business tools and AI automation alongside the
website services. The main website headline and established design remain in place.
A full-width homepage card links to `/custom-software-development/`, with supporting
mentions in the introduction, About, FAQs, regional pages and shared footer.

The service page describes client support and operations work, potential AI uses,
integrations and SaaS development. It makes no claims about unnamed clients,
measured outcomes or vendor partnerships. Software scope, running costs and optional
support are separate from the website starting price. The shared enquiry form now
includes custom software/SaaS and AI automation/integration options. The fixed
`custom-software` enquiry context is supported by both intent and confirmed-lead
tracking; private form fields are still excluded from analytics. Page metadata,
linked service schema and the sitemap include the new route.

The draft was reviewed locally and approved for publication on October 8. No Google
account changes were needed for this update.

Verified locally on October 8: the stylesheet build and 21 enquiry/measurement tests
passed, as did syntax checks for the two changed scripts. All seven pages passed
metadata, JSON-LD, unique-ID, internal-link/fragment, asset-hash and sitemap checks.
Browser review covered the homepage addition and new service page on desktop and
390px mobile layouts, the new enquiry choices, keyboard FAQ disclosure and local
submission guard. The local form test sent no message.

## Local development and checks

Use Node.js 18 or later. Install the locked dependencies with `npm ci` when needed. Edit HTML and the SCSS sources, then build the generated CSS:

```sh
npm run build
node --test tests/*.test.cjs
node --check js/enquiry.js
node --check js/site.js
node --check js/analytics.js
node --check js/homepage-studio.js
node --check js/portfolio-load-more.js
node --check js/project-highlights.js
node --check js/testimonials.js
node --check js/experience.js
```

`scss/app.scss` imports `_custom.scss`, `_homepage-studio.scss`, `_site-content.scss` and `_testimonials.scss`. Do not hand-edit `css/app.css` or its source map. After a build or JavaScript edit, update affected HTML asset `?v=` values to the first ten characters of the file's SHA-256 digest. Shared contact controls, footer and form markup is repeated in the seven main static HTML files; update all instances together.

Racklight serves the local site independently of the build. `npm start` also invokes the legacy TinyPNG image task before starting BrowserSync; use `npm run build` for normal style work. Existing Foundation/Sass deprecation warnings are separate from build failures.

Review desktop, laptop and narrow mobile layouts in a real browser. Check the contact dialog, keyboard navigation, FAQ disclosures, portfolio shuffle/load-more/overlays, reduced motion and old-route destinations. Do not send a real enquiry as a routine visual test.

Verified locally on October 6: the build, 32 automated enquiry/measurement, experience and rotation tests,
JavaScript syntax and Git whitespace checks passed. The six canonical pages passed
metadata, JSON-LD, ID, internal-link/fragment and asset checks. Chrome review covered
the six pages on laptop and mobile layouts, additional homepage widths from 320px
to 2560px, native FAQ keyboard operation, the contact dialog and local submission
guard, portfolio loading/touch overlays, utility pages and all seven redirects.
The homepage remains visible with JavaScript disabled and presents a finished
workspace with reduced motion. The final homepage load had no failed asset requests
or console errors and loaded no production trackers. No live enquiry email was sent.
Production Analytics verification is recorded below; actual inbox delivery remains
a separate check with a deliberately authorized enquiry.

## Enquiries and measurement

`js/enquiry.js` submits the existing form to Web3Forms. It validates input, prevents duplicate pending submissions, bounds the request to 15 seconds and retains entered text if success cannot be confirmed. A `generate_lead` data-layer event is emitted **only after an HTTP-success response with `success: true`**, before navigating to the thank-you page. Visiting or refreshing that page does not create another lead.

`js/site.js` records `contact_intent` separately for opening the form or clicking email/phone links. Neither event sends names, email addresses, message text or other form fields to analytics. Enquiry contexts come from a fixed allowlist.

The normal HTML POST remains as a fallback when JavaScript is unavailable; it does **not** provide the measured JavaScript confirmation event. With JavaScript active, non-production hosts block submission and display a local-preview notice. Keep JavaScript enabled when testing that guard.

`js/analytics.js` loads the existing GTM container (`GTM-T897BK`) and existing homepage Mixpanel setup only on `qbattersby.com` and `www.qbattersby.com`. Local review does not load those trackers.

**GTM version 6, “GA4 enquiry and contact tracking,” was published on October 6, 2026.** It loads measurement ID `G-V7YEP14JCS` in the existing GA4 property `399039551`, with a Google tag on Initialization – All Pages. The two legacy Universal Analytics tags are paused. One GA4 event tag matches only `^(contact_intent|generate_lead)$`, using the built-in Event variable and two version-2 data-layer variables for `contact_method` and `enquiry_context`.

GA4 has event-scoped **Contact method** and **Enquiry context** custom dimensions. Only `generate_lead` is marked as an enquiry key event, counted once per event, with no default monetary value. Form opens and email/phone clicks indicate intent; they do not prove a message was sent or a call connected. Existing default purchase configuration was left unchanged.

Verification: Tag Assistant confirmed one event tag firing for each form-open/email/phone click. Google accepted all three contact methods with HTTP 204. A controlled browser test intercepted Web3Forms and simulated its success response, confirmed one `generate_lead` request with the expected parameters and key-event flag, and intercepted that analytics request before collection. No test email or synthetic lead was delivered. Failed simulated submissions produced no lead. After publishing, an uncached normal load sent one GA4 page view, no legacy Universal Analytics script, and a form-open event accepted with HTTP 204. The 20 enquiry/measurement tests passed.

GA4 Realtime also displayed the contact-intent events, with no synthetic lead in its key-event table. An October 6 Analytics annotation records the tracking launch. New custom dimensions and standard reports may need 24–48 hours to populate. Earlier zero key-event totals are not evidence of zero enquiries; historical leads cannot be reconstructed from this setup. Ad blockers can prevent collection, including the owner's AdGuard configuration.

Two native GA dashboards already exist under **Reports → Custom dashboards**:

- [Quinn | Business overview](https://analytics.google.com/analytics/web/#/a12843625p399039551/reports/builder/16054933199)
- [Quinn | Local & AI discovery](https://analytics.google.com/analytics/web/#/a12843625p399039551/reports/builder/16054975630)

The Business overview now includes **Contact clicks | form, email and phone** (contact-intent event count by contact method) and **Confirmed enquiries | service and location** (generate-lead key events by enquiry context), alongside traffic, landing pages and conversion-rate cards. The context describes the clicked call to action, not the visitor's physical location. Use Analytics acquisition reports to examine enquiry sources; use Search Console for search impressions, clicks and queries.

## Social share images

The October 15 artwork uses the approved blue website/business-tools composition
with **battersby.ca** in the image. That address redirects to qbattersby.com; canonical
URLs and site hosting remain unchanged.

- `img/social-share-2026-10-15.jpg`: 1200 × 630 JPEG for Open Graph and business schema.
- `img/social-share-x-2026-10-15.jpg`: 1200 × 600 JPEG for X large-image cards.
- Both use optimized JPEG encoding at quality 86 with full chroma resolution for
  text, and are about 123 KiB each. All seven canonical pages reference these
  versioned filenames, with image dimensions/type and descriptive image alt text.
- Previous image assets remain available for older cached references. Newly fetched
  metadata points to the new files; platforms may keep older previews until they
  refresh the page. No email, message or social post was sent to test the change.

The approved image was edited with the built-in image generation tool to replace
only `qbattersby.com` with `battersby.ca`, preserving the composition and other copy.
The edit brief is in `docs/social-share-image-prompt.txt`. Resizing and compression
use the existing Sharp dependency. Inspect both exports before replacing them;
keep the headline, name and URL clear of the crop boundaries.

### Animated share companion

`video/social-studio-v2.mp4` is a twelve-second silent reveal using the established
blue theme and Montserrat type. An empty desk gains a monitor, code editor, keyboard
and business-tool switches. The headline arrives line by line. The screen opens the
actual portfolio homepage, scrolls through twelve project thumbnails, then settles
on a four-project view. **battersby.ca** arrives last, followed by a readable hold
and a fade back to the opening background. The business-tool panel is illustrative.

The export is 1200 × 630, 30 fps, H.264/yuv420p with no audio and MP4 fast start,
about 1.5 MiB. All seven canonical pages advertise its HTTPS URL through `og:video`
and the video type/dimension properties. Existing `og:image` and X large-image cards
remain intact. [Apple Messages supports downloadable Open Graph videos](https://developer.apple.com/documentation/technotes/tn3156-create-rich-previews-for-messages);
other clients can choose a still image. Playback and autoplay depend on the client.
No third-party sharing result has been claimed as verified.

The local-only review page at `/social-preview/` is ignored by Git and must not be
published to GitHub Pages. Its local copy provides native controls, **Replay reveal**
and **View finished frame**. Reduced motion suppresses autoplay, and
`img/social-studio-poster-v2.jpg` supplies its poster. Only the animation, supporting
assets and sharing metadata belong on the live site.

The source is `scripts/render-social-studio.cjs`. Its input assets are in
`img/social-studio/`; the background was edited with the built-in image-generation
tool, and both portfolio screenshots were captured from the local site in Chrome.
The brief and source notes are in `docs/social-studio-motion.md`. Static Montserrat
fonts from Google Fonts and their OFL license are in `scripts/fonts/`.

Rendering requires Node, Sharp (already in this project), `@napi-rs/canvas` 0.1.100,
ffmpeg on PATH and macOS Menlo. The local build uses Canvas from the bundled Codex
runtime without adding a website dependency:

```sh
NODE_PATH=/Users/qbattersby/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules node scripts/render-social-studio.cjs
```

Use `--stills` for inspection frames and the poster without encoding video.
Inspection frames go into the system temporary directory. Rendering does not publish
anything. Publish the MP4 with its metadata, and use a new versioned filename when
replacing the video so cached share cards can discover the new asset.

## Search and AI discovery

Useful page content, project roles and contact links are present in the initial HTML. Canonicals, metadata and the linked Person/business/website/page/service schema describe the visible content. `robots.txt` allows crawling and points to the sitemap. Do not invent reviews, outcomes, offices or location-specific projects.

No `llms.txt`, special AI schema or crawler-specific copy has been added. Google's [AI guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) says `llms.txt` does not affect Google visibility or ranking. Search access and model-training permissions are separate decisions; crawler permissions have not been changed. Helpful, accurate content and crawlability remain the priorities, without ranking promises.

## Publication and Google follow-up

1. Review the final local pages, route consolidation and Git diff; build and run the checks above.
2. Publish the approved files, including redirect documents and sitemap. Confirm live URLs, assets, canonicals and redirect destinations.
3. Tracking was published and verified on October 6 as described above. Actual form-to-inbox delivery still requires a deliberately authorized enquiry; the browser success test used an intercepted response.
4. Check the Search Console property, submit the updated sitemap and inspect the seven canonical URLs. Monitor consolidation/indexing rather than assuming immediate ranking changes.
5. Use the dashboards and Canadian Search Console data to assess qualified traffic and confirmed enquiries. Compare trends only after measurement is working; record the launch and tracking-change dates.

Google tracking configuration, test enquiries and Search Console submissions are not performed automatically by a GitHub Pages deployment.
