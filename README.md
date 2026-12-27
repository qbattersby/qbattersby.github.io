# Quinn Battersby, qbattersby.com

A static website hosted on GitHub Pages. Pushing `master` publishes it.

## Making changes

- Words: `tools/content.mjs`. Projects: `tools/projects.json`. Page structure: `tools/build.mjs`. Styles: `css/style.css`.
- Search data, sitemap, robots.txt and llms.txt: `tools/seo.mjs`. Change `DATE` there when the content changes.
- 3D graphics: `src/art/`. Background: `src/background.js`.

Never edit the generated HTML. Run `npm install` once with Node.js 20 or later, then:

```sh
npm run build    # rebuild every page
npm run art      # rebuild the graphics, then every page
npm run images   # remake project pictures after editing tools/pictures.json
npm test
```

The share picture and video come from `tools/share/card.html`. Run `node tools/share/render.cjs still` or `video` (needs Playwright and ffmpeg), then save them under a new name so apps fetch the new version.

The still pictures in `img/art/` stand in for the graphics before they load, without JavaScript, and for visitors who prefer reduced motion. Remake them if a scene changes.

## How it behaves

- `tools/build.mjs` and `js/enquiry.js` send enquiries to `https://tools.battersby.ca/api/enquiry`. The service saves each message before confirming receipt, then sends it through Nightmail. It retains undelivered enquiries for recovery and keeps delivered server copies for 30 days.
- With JavaScript, only the two public HTTPS origins submit. The browser requests JSON and records a lead only after confirmed acceptance. Without JavaScript the native form posts the same fields and the service redirects to the thank-you page. Test local builds with `node --test tests/enquiry.test.cjs`, which uses no network.
- `js/portrait.js` swaps the two portraits in About. Both are cut to the same canvas with the eyes in the same place, so a new photo needs lining up too.
- `js/visitor.js` keeps a visitor's own page history in their browser. It is sent only with an enquiry. Google Analytics gets the reference code that is in the email, never a name.
- `js/analytics.js` loads Tag Manager only on the live domain.
- The graphics load when one is about to be seen, run only while visible, and stop with Pause motion in the footer.
- `/figma-to-wordpress/` moved to `/agency-wordpress-development/`. That page and seven older town pages remain as HTML redirects, because GitHub Pages has no server redirects. Keep them.
- `img/social-share-2026-10-15.jpg`, `img/social-share-x-2026-10-15.jpg` and `video/social-studio-v2.mp4` are the previous share artwork. Links shared before this version still load them.
