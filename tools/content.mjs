// Shared copy for every version of qbattersby.com, second edition. Facts were checked against the project
// repositories and live sites on December 23, 2026. Each design renders this its own way.
import fs from 'node:fs';
export const projects = JSON.parse(fs.readFileSync(new URL('./projects.json', import.meta.url)));
export const project = id => projects.find(p => p.id === id);
export const featured = ['rwdi', 'desch', 'wpl', 'amplify', 'denmech', 'xvc', 'delhiball', 'oscseeds'];
// Quinn's own software. It lives on the custom software page only, so the homepage and Work stay about websites.
export const software = ['racklight', 'forme', 'wattsordie', 'spellbook'];
export const more = ['vanderbloemen', 'riveron', 'monarch', 'encircle', 'siegelgale', 'newnithview'];

export const site = {
  name: 'Quinn Battersby', business: 'Battersby Web Development', email: 'quinn@battersby.ca', phone: '226-338-1659', tel: '+12263381659',
  linkedin: 'https://www.linkedin.com/in/quinnbattersby/', github: 'https://github.com/qbattersby', strava: 'https://www.strava.com/athletes/14067326', x: 'https://x.com/qbattersby',
  title: 'WordPress Developer & Web Designer in Ontario | Quinn Battersby',
  description: 'Custom WordPress websites and software by Quinn Battersby, a senior developer with an eye for design. Kitchener–Waterloo, Norfolk County and beyond.',
  intro: 'I’m a senior developer in Delhi, Ontario, with a serious eye for design. WordPress is my specialty. I also build on other platforms, and write custom software when a website isn’t enough.',
  cta: 'Tell me about your project', ctaFix: 'Tell me what needs fixing',
  proof: ['Building for the web since 2008', 'Technologist & instructor at Conestoga College', 'Co-founded [Goosechase](https://www.goosechase.com/)'],
};
export const nav = [['Work', '/#work'], ['Services', '/#services'], ['About me', '/#about']];

// ---- Homepage ----------------------------------------------------------------------------------
export const home = {
  eyebrow: 'Hello, I’m Quinn Battersby.', h1: 'I design and build websites.',
  work: { h: 'Selected work', p: 'These are complete websites, from content structure and custom blocks to integrations, animation, speed and accessibility. Each one is built so the people who run it can update it themselves and keep it looking the way it was designed.' },
  edit: { h: ['Edit anything.', 'It still looks right.'], p: ['Your team can rewrite the headline, swap the photo, move a section or start a new page. Type, spacing, cropping and the phone layout take care of themselves, because I built them to.', 'I have strong opinions about design, and I apply them on both sides of the login. The editing screens should be as clear and well designed as the pages visitors see.'], link: ['Custom WordPress websites', '/custom-wordpress-development/'] },
  agency: { h: ['A lot of moving parts.', 'One finished site.'], p: ['A launch pulls in design files, a content spreadsheet, a photo library, a CRM, an SEO consultant and feedback from everyone involved. I’ve taken hundreds of websites through it, many of them for agencies.', 'I sort out the structure early, say what will cause trouble, and turn all of it into a site your team is proud to present and your client can run.'], links: [['Development for agencies', '/agency-wordpress-development/'], ['How the system works', '/work/agency-wordpress-builds/']] },
  services: { h: 'What I do', items: [
    ['For businesses & organizations', 'Custom WordPress websites', 'Strategy, design, development and launch. You get a site that looks like nobody else’s and is easy to keep up to date.', ['Custom websites', '/custom-wordpress-development/']],
    ['For agencies & designers', 'Agency development', 'I join early, give useful feedback on the design, then build it with the polish it deserves and a CMS your client will like.', ['Agency development', '/agency-wordpress-development/']],
    ['Software & AI', 'Custom software', 'Tools that solve a daily problem, save hours or connect systems that don’t talk to each other. I’ll help you work out what’s worth building.', ['Custom software', '/custom-software-development/']],
    ['For sites you already have', 'WordPress support', 'Repairs, updates, speed, accessibility and better editing, including on sites I didn’t build.', ['WordPress support', '/wordpress-maintenance-support/']],
  ], note: 'WordPress is my niche, and it’s one part of what I do. I build online stores, web apps, Mac software, plugins, maps, calculators, booking systems and the integrations that connect them. I work mostly in PHP and JavaScript, along with TypeScript, React, Next.js, Vue, HTML, CSS, Sass and Tailwind. I also build Mac and iPhone software in Swift, and websites on hosted platforms like SoCast and Sportsheadz. If you don’t know what your project should be built with, ask me.' },
  local: { h: 'Close to home', items: [
    ['Kitchener–Waterloo & Cambridge', 'Waterloo Public Library, DESCH, Denaeyer Mechanical, Ontario Seed Company, Elmira District Community Living, New Nithview, TCM Homes, Student Transportation Services of Waterloo Region and many more.', ['Web design in Kitchener–Waterloo', '/kitchener-waterloo-website-design/']],
    ['Norfolk County & Tillsonburg', 'Delhi Minor Baseball, Simcoe Xtreme Volleyball, Heritage Hatchery and JerPro Construction. I live here, so I’m easy to find.', ['Web design in Norfolk County', '/norfolk-county-website-design/']],
  ] },
  pricing: { h: 'What a website costs', p: ['A small custom WordPress website starts at $2,000 + HST. More page layouts, an online store or a lot of content to move will cost more.', 'Agency development, software and work on existing sites are priced separately. You get a price before I start.'], note: 'The first conversation is free.', link: ['What goes into the price', '/custom-wordpress-development/#website-pricing'] },
  more: { h: 'More of my work', p: 'Websites and tools for manufacturers, consultancies, technology companies, radio stations, seed companies and community organizations.' },
  contact: { h: 'Get in touch', p: 'Send me a few sentences about what you need. If I’m not the right person for it, I’ll tell you.' },
};
export const about = {
  h: 'About me',
  lead: 'I’m Quinn: senior web developer, entrepreneur, husband and father of three in Delhi, Ontario.',
  p: [
    'I’ve been building for the web since 2008. I co-founded [Goosechase](https://www.goosechase.com/), and I’m a technologist and instructor at Conestoga College. I care about good design, and I’ll keep working on a layout, a form or an editing screen until it’s easy to use and looks right.',
    'Family comes first. After that it’s a long bike ride, a motorcycle rip on a Norfolk County back road, something good on the stove, or an evening with a glass of dry red. I love technology, I like making things with my hands, and I take a perfect cup of coffee more seriously than I should.',
  ],
  links: [['LinkedIn', 'https://www.linkedin.com/in/quinnbattersby/', 'linkedin'], ['Strava', 'https://www.strava.com/athletes/14067326', 'strava'], ['X', 'https://x.com/qbattersby', 'x']],
  photoAlt: 'Quinn Battersby, smiling, in a blue-grey shirt',
};

export const quotes = {
  kaleigh: { text: 'I have been extremely fortunate to work with Quinn for over 6 years as our freelance developer. Unlike some developers, Quinn has an eye for design. When I’m working with Quinn, I always have total confidence that we’ll find the best solutions and deliver exceptional work no matter the complexity of the project.', name: 'Kaleigh Bulford', role: 'Digital Marketing Director & Head of Marketing, Stryve Marketing' },
  sourov: { text: 'Our team at Stryve loves working with Quinn! Quinn is knowledgeable, responsive, and energetic. We highly recommend him for web development!', name: 'Sourov De', role: 'Managing Partner, Stryve Marketing' },
  noah: { text: 'Quinn did a great job implementing the design that I was looking for in my site. I now have an effective tool to communicate with clients, prospects and people looking for general tax and accounting information on the internet.', name: 'Noah Jensen', role: 'Partner and strategic business advisor, CBM Chartered Professional Accountants LLP' },
  anne: { text: 'Quinn has done extraordinary work for us over the years. He is attentive to detail, extremely responsive, and generally one step ahead of the rest of us when it comes to figuring out our move forward strategies. He is an absolute joy to work with and I cannot recommend him highly enough.', name: 'Anne Marie Heinrichs', role: 'COO, Comhla LLC' },
};

export const form = {
  intro: 'Tell me what you need. A few sentences are enough.',
  services: ['A new website or redesign', 'Agency development', 'WordPress fixes or maintenance', 'Custom software or a business tool', 'AI automation or integrations', 'Something else'],
  budgets: ['Under $2,000 / a smaller fix', '$2,000–$5,000', '$5,000–$10,000', '$10,000+'],
  placeholder: 'What would you like built, fixed or improved? Include a deadline if you have one.',
  priceNote: 'New websites start at $2,000 + HST.', after: 'I read these myself and reply by email. Your message arrives with the pages you’ve looked at here, so I know what you’re interested in.',
};

// ---- Service and regional pages ----------------------------------------------------------------
export const pages = [
  {
    slug: 'agency-wordpress-development', was: 'figma-to-wordpress', nav: 'For agencies', context: 'agency-development', cta: site.cta,
    title: 'Figma to WordPress Developer for Agencies | Quinn Battersby',
    description: 'Senior WordPress developer for agencies in Kitchener–Waterloo and beyond. Figma designs built as fast, accessible, easy-to-edit WordPress sites.',
    eyebrow: 'For agencies, designers and in-house teams', h1: 'Custom WordPress development, from your designs.',
    intro: 'I’m Quinn Battersby, a senior developer who cares about design as much as your designers do. I turn your work into a site that feels finished everywhere, and a CMS your team and your client will like using.',
    note: 'I’ve spent years working with agencies in Kitchener–Waterloo and across North America. I can work under your agency’s name or deal with your client directly.',
    sections: [
      { h: 'What I look after', items: [
        ['Technical direction', 'Hosting, theme architecture, content structure, plugins and integrations. I make those calls early and explain them in plain language, so there are no surprises late in the project.'],
        ['Early design feedback', 'Show me the concepts before they’re final. I’ll tell you what’s easy, what’s expensive, and where a small change would make the whole thing better.'],
        ['The screens nobody drew', 'Sometimes there’s a desktop design and a deadline. I work out the tablet and phone layouts, the hover states, the empty states and the error messages in the same spirit.'],
        ['Custom blocks and features', 'Sections, post types, filters, feeds and editing tools made for this client, with only the plugins the site needs.'],
        ['Motion and small details', 'Scroll sequences, transitions, carousels and hover effects that suit the brand, with a calmer version for people who ask for less movement.'],
        ['Speed, accessibility and search', 'I’ve built for Oracle and Syngenta, and smaller clients get the same standard: light pages, keyboard access, clear structure, and data Google can read.'],
      ] },
      { h: 'One design becomes a system', p: ['I go through the design looking for what repeats, what only looks different, and what will break when the headline is twice as long. Then I build a set of sections and patterns that can be combined into pages nobody has thought of yet, and still look like your work.', 'Your account managers, your SEO person and your client all edit the same site. They can change what they need to. I take care of the nuance underneath.'], link: ['See how the system works', '/work/agency-wordpress-builds/'] },
      { h: 'Selected agency work', projects: ['rwdi', 'desch', 'wpl', 'amplify', 'riveron', 'monarch'], after: ['See more of my work', '/#work'] },
      { quote: 'kaleigh' },
      { id: 'estimate', h: 'What to send for an estimate', p: ['A design and a budget are enough to start. If you already know how you’d like it built, tell me that too.'], list: ['The design, finished or in progress, in whatever format you use.', 'The budget, even if it’s a range.', 'Your ideal setup: hosting, CMS and programming language.', 'The timeline.'], close: 'If the setup is undecided, I’ll recommend one. I’ll ask about anything else I need.' },
    ],
    faq: [
      ['Will you sign an NDA?', 'Yes. I can also leave the project out of my portfolio.'],
      ['Can you join a project that’s already started?', 'Yes. Send me the design, where things stand and the part you need help with.'],
      ['Does the design need to be finished?', 'No. I’d rather see it early, while changes are still easy. I can give you a range from a draft and a firm price once it’s approved.'],
      ['What if we only have desktop designs?', 'That’s common. I can work out the tablet and phone layouts from the desktop design and check the important ones with your designer.'],
      ['Do you use Gutenberg or ACF?', 'Both, often together. RWDI’s pages are built from ACF sections. DESCH and Amplify Care use custom blocks in the WordPress editor. I choose based on who will be editing.'],
      ['Do you only build in WordPress?', 'No. It’s my specialty, but I also build custom front ends, web apps, online stores and integrations, and I work on hosted platforms. Tell me what your client uses or would like to use.'],
      ['How do you price it?', 'By unique layout, not by page. Interactions, integrations and content to move add to it.'],
    ],
    close: ['Have a design ready to build?', 'Send it over. I’ll tell you what it takes to build and where I think it could be even better.'],
  },
  {
    slug: 'custom-wordpress-development', nav: 'Custom websites', context: 'business-website', cta: site.cta,
    title: 'Custom WordPress Development & Design | Quinn Battersby',
    description: 'Custom WordPress website design and development by Quinn Battersby in Delhi, Ontario. Distinctive, fast and easy to edit, from $2,000 + HST.',
    eyebrow: 'For businesses and organizations', h1: 'Custom WordPress website design and development',
    intro: 'I’m Quinn Battersby. I design and build WordPress websites that look like they belong to you, work beautifully on a phone, and don’t need me every time something changes.',
    note: 'New websites start at $2,000 + HST.',
    sections: [
      { h: 'A whole website, or help with the build', items: [
        ['I need a website', 'I handle the strategy, the design and the build. You see a page list and a price first. Send me your current site and tell me what isn’t working.'],
        ['I have a design or an agency', 'I’ll work directly with your designer and build what they’ve drawn, with a second pair of eyes on the details.', ['Development for agencies', '/agency-wordpress-development/']],
      ] },
      { id: 'the-build', h: 'What goes into it', items: [
        ['Design that fits', 'Layout, type and colour chosen for your business. I start with who’s visiting and what they came to do.'],
        ['Editing you’ll enjoy', 'Custom blocks with plain names. Change the words, the photos or the order of a page, and it keeps its shape.'],
        ['Features made for you', 'Bookings, directories, product finders, event feeds, job listings, or whatever you’re doing by hand today.'],
        ['Connections', 'Forms, newsletters, payment, calendars, maps and the systems you already use.'],
        ['Fast and accessible', 'Light pages, sensible images, keyboard access and readable contrast, checked on real screen sizes. If you need a formal audit, tell me before I quote.'],
        ['Ready for Google and AI search', 'Clear pages, descriptive headings and structured data. If the site replaces an old one, I redirect the old addresses.'],
      ] },
      { h: 'Recent work', p: ['Websites for a mechanical contractor, a seed company, two sports clubs, a school and a fundraising campaign.'], projects: ['denmech', 'oscseeds', 'delhiball', 'xvc', 'smsschool', 'newnithview'], after: ['See more of my work', '/#more-work'] },
      { quote: 'noah' },
      { id: 'website-pricing', h: 'What a website costs', p: ['A small custom WordPress website starts at $2,000 + HST. More page layouts, an online store or content to move cost more. The price lists recurring costs such as hosting and paid plugins, and you get it before I start.'], list: ['List the pages you need, and which ones look different from the others.', 'Tell me what copy, photos and branding are ready.', 'Mention anything visitors do besides read and get in touch, such as booking or paying.'] },
    ],
    faq: [
      ['When is a custom build worth it?', 'A ready-made theme can be fine for a simple site if its layouts already work for you. A custom build makes sense when you want to look like yourself, publish certain things often, or connect the site to your other systems.'],
      ['Will I be able to update it myself?', 'Yes. You can edit text, photos and pages, and I’ll show you how before we finish. A new feature or a big layout change may still need a developer.'],
      ['Can you build on something other than WordPress?', 'Yes. WordPress is what I recommend most often, but I also build on hosted platforms and write custom sites and applications. I’ll suggest what suits the job.'],
      ['What has an ongoing cost?', 'Hosting, your domain and some plugins have yearly costs. I list those in the quote.'],
      ['Do I need a rebuild, or can you improve what I have?', 'Send me the site and tell me what’s wrong. If most of it still works, fixing it may be enough.'],
    ],
    close: ['Tell me what your site needs to do', 'Send me your current site, what you’d change and your deadline.'],
  },
  {
    slug: 'wordpress-maintenance-support', nav: 'WordPress support', context: 'wordpress-support', cta: site.ctaFix,
    title: 'WordPress Maintenance & Support | Quinn Battersby',
    description: 'I fix and maintain WordPress sites: broken forms, updates, slow pages and editing problems. Small jobs are fine. Based in Ontario.',
    eyebrow: 'Fixes, updates and care', h1: 'WordPress maintenance and support',
    intro: 'Broken form, stuck update, slow page, or an editor nobody understands. I fix WordPress sites, including ones I didn’t build.',
    note: 'Send me the address and the problem. I’ll tell you the cost before I start.',
    sections: [
      { id: 'support', h: 'Two ways to get help', items: [
        ['One-off fixes', 'Send me the site and the problem. I’ll tell you what’s involved and the cost before I start.'],
        ['Monthly care', 'I update WordPress and its plugins, check the site afterward and confirm the backups are working. The monthly price depends on the site. Changes beyond that are quoted separately.'],
      ] },
      { h: 'What people usually send me', items: [
        ['Something’s broken', 'Broken layouts, forms that don’t send, menus that don’t open.'],
        ['Updates', 'I back up the site, update WordPress and its plugins, then check that everything still works.'],
        ['It’s slow', 'I find out whether it’s the images, the plugins or the hosting, and fix that.'],
        ['It’s hard to edit', 'I fix confusing fields and rebuild the parts your staff avoid.'],
        ['Accessibility problems', 'Headings, contrast, forms, focus and keyboard use. A formal audit is a separate job.'],
        ['It’s almost ready to launch', 'Phone layouts, redirects, titles and the last list of fixes.'],
      ] },
      { quote: 'anne' },
      { h: 'Repair or rebuild?', p: ['One fault, one dated section or one awkward editing screen can usually be fixed without replacing the site.', 'If every fix turns up another problem, I’ll tell you and price a rebuild beside the repair.'], link: ['What a rebuild involves', '/custom-wordpress-development/'] },
    ],
    faq: [
      ['Can you work on a site you didn’t build?', 'Yes. Send me the address and what you’re seeing, along with anything you know about the theme and hosting.'],
      ['Can I bring you one small problem?', 'Yes. Some small problems have big causes, so I may need to look before I can give you a price.'],
      ['What access will you need?', 'Possibly WordPress, hosting or the code. Don’t send passwords through the form. We’ll sort out access separately.'],
      ['Will you need to take the site offline?', 'I test on a copy first when your hosting allows it, and I’ll tell you in advance if there will be downtime.'],
    ],
    close: ['What’s wrong with it?', 'Send the address, the problem and any deadline. If it’s urgent, call 226-338-1659.'],
  },
  {
    slug: 'custom-software-development', nav: 'Custom software', context: 'custom-software', cta: site.cta,
    title: 'Custom Software & AI Automation in Ontario | Quinn Battersby',
    description: 'Custom software, integrations and practical AI by Quinn Battersby in Ontario. Help with scope, approach, build and security, from an 18-year developer.',
    eyebrow: 'Custom software, integrations and AI', h1: 'Custom software for everyday business problems.',
    intro: 'I’ve spent more than 18 years building custom systems, for small businesses and for organizations as large as Oracle and Syngenta. If something slows your team down every day, I can help you work out whether software or AI would fix it, then plan, build and look after it.',
    note: 'The first conversation is free. You don’t need a spec.',
    sections: [
      { h: 'Start with the problem', p: ['You might have a spreadsheet that runs the whole company, a job that takes someone every Friday, or two systems that need a person in the middle. You might just have an idea and no clue what it would take.', 'Tell me what happens now and where it goes wrong. I’ll ask questions, work out what’s worth building, and tell you if an off-the-shelf product would do the job for less.'] },
      { id: 'my-software', h: 'Software I’ve built', p: ['Two Mac apps, a WordPress theme and a cycling widget. Each one started with something I wanted to fix in my own day.'], software: ['racklight', 'forme', 'wattsordie', 'spellbook'] },
      { h: 'How I can help', items: [
        ['Work out the scope', 'We decide what the first version has to do, what can wait, and what it should cost.'],
        ['Choose the approach', 'Web app, integration, plugin, automation or AI. I pick the simplest thing that will hold up, and explain the trade-offs.'],
        ['Design it', 'Internal tools deserve good design too. People use them all day, and a clear screen saves more time than a clever feature.'],
        ['Build and test', 'You see working software early and often, tested with your own examples and your own awkward cases.'],
        ['Keep it secure', 'Access, permissions, backups, logging and where your data lives, all settled before launch.'],
        ['Look after it', 'Training, documentation, monitoring and changes as your business changes.'],
      ] },
      { h: 'The kind of thing I build', items: [
        ['Tools that replace a spreadsheet', 'Scheduling, orders, approvals, inventory and requests, with one place to see what’s late.'],
        ['Systems that talk to each other', 'Orders into accounting. Website enquiries into the CRM. Job postings and events straight onto the site.'],
        ['Calculators, finders and maps', 'A rewards calculator for western Canadian growers in Syngenta’s partner program. A map that tells families which ball club to join.'],
        ['Customer portals and stores', 'Repeat ordering for retailers, accounts, bookings and payments.'],
        ['Practical AI', 'Sorting requests, summarizing long documents, drafting replies and answering questions from your own files, with a person approving anything that matters.'],
        ['New products', 'If you have an idea for one, we build the smallest useful version first. I co-founded Goosechase, so I know that road.'],
      ] },
      { h: 'A map that helps parents and organizations find a player’s home centre', p: ['In Southern Counties baseball, a player’s address decides which association they register with. The borders aren’t always where people expect.', 'Type an address, pick a division, and the map shows the home centre. It checks about 131,000 address points across Norfolk, Haldimand, Oxford and Elgin counties, the town boundaries and the distance rule. When an address is too close to call, it says so and sends it to a registrar.'], image: ['finder', 'The home centre finder, with a form on the left and a map of clubs from Tillsonburg to Caledonia on the right'], link: ['Try the home centre finder', 'https://scba-home-centre.pages.dev/'] },
      { h: 'Where AI fits, and where it doesn’t', p: ['AI is very good at reading, sorting and writing a first draft. It’s a poor choice for anything that has to be exactly right every time, and ordinary code does that job better.', 'Most useful tools are a mix. We decide what can be sent to an AI service, who can see it and which steps a person signs off, before any of it gets built.'] },
      { h: 'Cost', p: ['It depends on who uses it, what it connects to and how much data it holds. For anything sizeable we can start with a small planning step, so you have a scope and a price before you commit to the rest. The quote covers code ownership, hosting, AI usage costs and who maintains it.'] },
    ],
    faq: [
      ['I’m not technical. Is that a problem?', 'No. You know the problem better than anyone. Turning it into software is my job.'],
      ['Can you connect the software I already use?', 'Often, yes. It depends on what each system allows. Tell me what you use and what should happen between them.'],
      ['Does it need AI?', 'Often it doesn’t. If a simple rule or a clearer screen will do it, I’ll say so.'],
      ['What happens to our data?', 'We decide where it lives, who can see it and what can leave your systems before I build anything.'],
      ['Can you take over something that already exists?', 'Usually. I’ll look at the code first and tell you honestly whether to keep it.'],
    ],
    close: ['What would you like to fix or build?', 'Describe it and how you do it now. Leave out passwords and private client records.'],
  },
  {
    slug: 'kitchener-waterloo-website-design', nav: 'Kitchener–Waterloo', context: 'kitchener-waterloo', cta: site.cta,
    title: 'Kitchener–Waterloo Web Design & WordPress | Quinn Battersby',
    description: 'WordPress design and development in Kitchener, Waterloo and Cambridge. Work includes Waterloo Public Library, DESCH and Denaeyer Mechanical.',
    eyebrow: 'Kitchener, Waterloo and Cambridge', h1: 'Website design for Kitchener–Waterloo businesses.',
    intro: 'I’m Quinn Battersby. I design and build websites for businesses and organizations in Kitchener, Waterloo and Cambridge, and I’m the developer behind a lot of local agency work.',
    note: 'Small custom sites start at $2,000 + HST. Bigger sites and online stores cost more.',
    sections: [
      { id: 'regional-work', h: 'Local projects', projects: ['wpl', 'desch', 'denmech', 'oscseeds', 'edcl', 'newnithview', 'tcmh', 'rtpark'] },
      { id: 'more-local-work', h: 'More work around Waterloo Region and Guelph', tiles: ['stswr', 'smsschool', 'encircle', 'walterfedy', 'stryve', 'wildfire', 'trimach', 'digitaled', 'comcor', 'cjiq', 'ckwr', 'q2radio', 'axonify', 'rwdi', 'grand101'], after: ['See all of my work', '/work/'] },
      { h: 'Two ways to work with me', items: [
        ['You run a business or organization', 'I take it from first conversation to launch, and set it up so your staff can run it.', ['Custom websites', '/custom-wordpress-development/']],
        ['You run an agency', 'Bring me in early. I’ll help shape the build, then deliver a site your account managers and client can use.', ['Development for agencies', '/agency-wordpress-development/']],
      ] },
      { quote: 'sourov' },
    ],
    faq: [
      ['Do you build online stores?', 'Yes, in WooCommerce. Ontario Seed Company, which has a shop in Waterloo, is one of them.'],
      ['Can we meet in person?', 'Yes. I’m based in Delhi and work with clients in Kitchener–Waterloo. We can meet there or work remotely.'],
      ['Do I need a designer first?', 'No. If you have one, I’ll work with them. If you don’t, I can take it from a blank page.'],
      ['What does $2,000 cover?', 'A small site with a few page layouts. More layouts, content to move or systems to connect cost more.'],
      ['Can you improve the site we have?', 'Yes. Send me the address and tell me what’s wrong.'],
    ],
    close: ['Tell me about your project', 'What you need, and when you need it.'],
  },
  {
    slug: 'norfolk-county-website-design', nav: 'Norfolk County', context: 'norfolk-county', cta: site.cta,
    title: 'Norfolk County Web Designer in Delhi, ON | Quinn Battersby',
    description: 'Web designer and WordPress developer in Delhi, Ontario. Websites for businesses and clubs in Simcoe, Port Dover, Waterford and Tillsonburg.',
    eyebrow: 'Based in Delhi, Ontario', h1: 'Website design for Norfolk County businesses.',
    intro: 'I’m Quinn, a web designer and developer in Delhi. I’ve built sites for global companies, and I bring the same standard to the businesses and clubs down the road.',
    note: 'Custom websites start at $2,000 + HST.',
    sections: [
      { id: 'design-work', h: 'Local projects', projects: ['delhiball', 'xvc', 'heritagehatchery', 'jerpro'] },
      { h: 'What I can do for you', items: [
        ['A new website', 'I design it, build it and show you how to run it. You supply photos and check the facts.', ['Custom websites', '/custom-wordpress-development/']],
        ['Help with the one you have', 'Fixes, updates and changes, even if somebody else built it.', ['WordPress support', '/wordpress-maintenance-support/']],
      ] },
      { h: 'What to expect', p: ['I start with what visitors need first: what you do, where you are and how to reach you. That should be easy to find on a phone.', 'The quote lists the pages and features you’re paying for. If you ask for something new partway through, I’ll tell you the cost before I add it. You see the site before it goes live, tell me what to change, and learn how to edit it.'] },
      { id: 'nearby-communities', h: 'Where I work', p: ['Delhi, Simcoe, Port Dover, Waterford, Port Rowan and the rest of Norfolk County, plus Tillsonburg in Oxford County.'] },
    ],
    faq: [
      ['What should I have ready before we talk?', 'A link to your current site if you have one, and a rough idea of what you want. Photos and a logo help. You don’t need a finished plan.'],
      ['How much will it cost?', 'Custom WordPress websites start at $2,000 + HST. The price depends on the pages, features and anything that has to move from an old site.'],
      ['Will I be able to update it myself?', 'Yes. I build it so everyday changes don’t depend on me.'],
      ['Will a new website put me first on Google?', 'No one can promise that. I can build a site Google can read, with clear pages about what you do. Your Google Business Profile, reviews and competition matter too.'],
    ],
    close: ['Tell me about your business', 'And what bothers you about the current site. Or call 226-338-1659.'],
  },
];

// Recordings of each homepage scrolling. The still under each one is its first frame.
export const films = { rwdi: 'rwdi', desch: 'desch', wpl: 'wpl', amplify: 'amp', denmech: 'den', delhiball: 'dmba', oscseeds: 'osc', xvc: 'xvc', racklight: 'racklight', forme: 'forme', wattsordie: 'wod', spellbook: 'spellbook' };
// ---- Case studies ------------------------------------------------------------------------------
// A section can hold: p, items [name, text], images, stats, table, quote, link, projects.
const own = ['Services', 'Strategy, design, development, content, testing and training'];
const agencyServices = ['Services', 'Technical direction, theme architecture, custom blocks, responsive layouts, motion, integrations, accessibility'];
export const cases = [
  {
    slug: 'rwdi', name: 'RWDI', ids: ['rwdi'], color: '#0b2c55', accent: '#4fa3ff', group: 'agency',
    title: 'RWDI: WordPress website case study | Quinn Battersby',
    description: 'How I built RWDI’s WordPress site: 36 flexible blocks, an animated homepage, regional content and a custom map of its offices and project countries.',
    h1: 'A global engineering firm on one flexible system',
    lead: 'RWDI is a climate and performance engineering firm that works around the world. I built its full WordPress site, including the animated homepage, sector and project pages, insights, regional content, the office map and the blocks its marketing team uses to build new pages.',
    facts: [agencyServices, ['Platform', 'Custom WordPress theme'], ['Edited by', 'RWDI’s marketing team, agency staff and outside specialists'], ['Live site', 'rwdi.com', 'https://rwdi.com/']],
    hero: ['rwdi-1', 'The RWDI homepage, with four tall photo panels beside the headline Let’s solve big problems, together'],
    sections: [
      { h: 'The homepage', p: ['As visitors scroll, four panels open in turn to explain who RWDI is, what it does, how it works and what it achieves. The page then moves sideways through the office map, sectors, a featured project, a client quote and recent articles.', 'I built separate touch controls for tablets, so the page responds naturally to a quick swipe, a slow drag or a change of direction. On phones, the same content becomes a standard vertical page.'], film: ['rwdi-m', 'The RWDI homepage scrolling on a phone'], images: [['rwdi-2', 'The homepage panels opening as the page scrolls'], ['rwdi-3', 'The sectors section of the homepage']], caption: 'The homepage on a phone, the opening panels and the sectors section' },
      { h: 'A custom map of projects and offices', p: ['The map shades every country where RWDI has project experience and marks each office. Offices that are close together share a numbered marker, which zooms in when it’s selected. Choosing an office opens a card with its photo, address, phone number and directions.', 'I styled Google Maps to match RWDI’s brand and connected it to WordPress. When an editor saves an office address, the site finds its position and adds it to the map. A text directory gives keyboard and screen reader users the same details.'], images: [['rwdi-map', 'RWDI’s world map, with project countries shaded in charcoal and numbered markers for its offices'], ['rwdi-office', 'The map with a card open for the Dubai office, showing a photo, address and phone number']], caption: 'Project countries and offices, and the details for one office' },
      { h: 'Content for each region', p: ['The site groups countries into nine regions. When it knows a visitor’s region, it can feature a local project, list nearby work and offices first, and adjust the wording for North America or the rest of the world.', 'If there isn’t a close match, the site looks to a wider region or a related topic, so the section always has something relevant to show. Editors can also choose the projects themselves.'] },
      { h: '36 blocks for building pages', p: ['Every page is assembled from the same library of 36 blocks, including photo stories, timelines, project carousels, sector explorers and team profiles. Colour and spacing options come from the brand, so new pages match the rest of the site.'], items: [
        ['Related content', 'Projects, services, sectors and articles share topics, so related work appears automatically.'],
        ['Search and filters', 'Visitors can filter project and article archives. Searching for a person finds their profile and the articles they’ve written.'],
        ['Office enquiries', 'Each office has its own form, connected to Microsoft Dynamics.'],
        ['Accessibility', 'Menus, tabs and pop-ups work with a keyboard, videos link to transcripts, and animation is reduced for people who ask for less movement.'],
      ], stats: [['36', 'blocks for building pages', 'block'], ['9', 'content regions', 'dot'], ['32', 'offices on the map', 'pin'], ['6', 'page header styles', 'head']] },
    ],
    next: 'desch-north-america',
  },

  {
    slug: 'desch-north-america', name: 'DESCH North America', ids: ['desch'], color: '#16255c', accent: '#4c7dff', group: 'agency',
    title: 'DESCH North America: WordPress case study | Quinn Battersby',
    description: 'A connected product catalogue for DESCH North America in WordPress, with product comparisons, repair stories, downloads and 27 custom blocks.',
    h1: 'A connected product catalogue for heavy industry',
    lead: 'DESCH makes clutches, brakes and gear drives for industrial machinery. I built its WordPress site, including a searchable product catalogue, industry pages, repair stories, downloads, trade show listings and the blocks its team uses to build pages.',
    facts: [agencyServices, ['Platform', 'Custom WordPress theme'], ['Edited by', 'DESCH, its agency and outside specialists'], ['Live site', 'deschnorthamerica.com', 'https://deschnorthamerica.com/']],
    hero: ['desch-1', 'The DESCH homepage, headed Smart Drive Solutions, over a photo of a technician'],
    sections: [
      { h: 'Comparing products', p: ['A gearbox can come in a lot of versions. Each one opens in its own window with previous and next, so you can compare them without going back and forth. Swipe on a phone, use the keyboard on a desktop, and close it to land exactly where you were.', 'Editors build what’s inside each window from ordinary blocks, so a new version doesn’t need a developer.'], images: [['desch-2', 'The DESCH product catalogue, with filters for category, industry and keyword']], caption: 'The catalogue, filtered by category, industry or keyword' },
      { h: 'Related products, stories and downloads', p: ['A visitor might start with an industry, a broken part or a datasheet. Products, repair stories, industries and downloads are linked underneath, so each page can suggest the next one. Related repair stories are ranked by how much they share: category, industry, then topic.', 'Site search understands priorities too. Products come first, then categories, downloads and stories.'] },
      { h: 'Trade shows', p: ['Add a trade show once. The site lists it, links to directions and promotes the next one in the bar across the top of every page. When the show ends, the site removes it and promotes the next one.'] },
      { h: 'Menus, tabs and timelines', p: ['Product categories expand as you point at them. The company timeline can be dragged. Tabs slide, and become a dropdown when there isn’t room. Motion is reduced for people who’ve asked their device for less movement.'], images: [['desch-3', 'Product categories on the DESCH homepage']], caption: 'Product categories' },
      { h: 'Blocks and patterns for the marketing team', p: ['There are 27 custom blocks and 68 ready-made patterns, all in DESCH’s own type, colour and spacing. An editor picks a pattern, replaces the words and has a finished section. Previews behave like the real page, including the carousels.'], stats: [['27', 'custom blocks', 'block'], ['68', 'ready-made patterns', 'block'], ['5', 'connected content types', 'dot'], ['3', 'filtered libraries', 'head']] },
    ],
    next: 'waterloo-public-library',
  },
  {
    slug: 'waterloo-public-library', name: 'Waterloo Public Library', ids: ['wpl'], color: '#04534e', accent: '#c6d92f', group: 'agency',
    title: 'Waterloo Public Library: WordPress case study | Quinn Battersby',
    description: 'How the Waterloo Public Library website pulls books, covers, events and registration status from the library’s own systems into WordPress.',
    h1: 'A library website that stays up to date',
    lead: 'Waterloo Public Library’s website covers its collections, programs, locations, services and news. I built it in WordPress and connected it to the library’s catalogue and events systems, so staff don’t have to enter the same information twice.',
    facts: [agencyServices, ['Connected to', 'Sierra, Vega, Syndetics and Communico'], ['Edited by', 'Library staff'], ['Live site', 'wpl.ca', 'https://www.wpl.ca/']],
    hero: ['wpl-1', 'The Waterloo Public Library homepage promoting winter programs and events'],
    sections: [
      { h: 'New titles from the catalogue', p: ['Staff paste in a catalogue search, such as new fiction or picture books about snow. The site runs it against the library’s system, collects the titles and covers, and turns them into a carousel. When the collection changes, the carousel updates.', 'Visitors can switch between adults, kids, and movies and music, and every cover leads to the right page in the catalogue.'], images: [['wpl-2', 'New Items, a row of book covers with filters for adults, kids, and movies and music']], caption: 'New items, straight from the catalogue' },
      { h: 'Live program availability', p: ['Events come live from the library’s calendar. Each card works out whether it’s drop-in, needs registration or has a waitlist, and cancelled events drop off the page.', 'When staff add an event list, the choices for age and type are filled in from the events system, so they can’t pick something that doesn’t exist.'], images: [['wpl-3', 'Upcoming events on the homepage, each with its date and type']], caption: 'Programs and events on the homepage' },
      { h: 'One search for books and pages', p: ['The same search box appears in the header, the menu and the mobile menu. Visitors can switch it between the library catalogue and the website.'] },
      { h: 'Easy for library staff to update', p: ['Holiday closures go up in seconds in a bar across every page. Visitors who dismiss it don’t see it again for a month. Staff build pages from 28 blocks in the library’s own colours, with patterns and spacing built in.', 'Staff cards can include pronouns and a favourite book, linked to the catalogue so you can borrow it.'], stats: [['28', 'blocks for building pages', 'block'], ['10', 'live or automatic feeds', 'dot'], ['4', 'library systems connected', 'head']] },
    ],
    next: 'amplify-care',
  },
  {
    slug: 'amplify-care', name: 'Amplify Care', ids: ['amplify'], color: '#00324d', accent: '#5cc24a', group: 'agency',
    title: 'Amplify Care: WordPress case study | Quinn Battersby',
    description: 'How I built Amplify Care’s full WordPress site on one system: 21 custom blocks, nine page headers, a filterable tool directory, resources, teams and events.',
    h1: 'One system behind a full health care website',
    lead: 'Amplify Care is a not-for-profit that helps primary care teams use digital tools. I built its full WordPress site on one system of blocks, headers and shared content that covers its solutions, services, medical record tools, resources, people, partnerships, careers and events.',
    facts: [agencyServices, ['Platform', 'Custom WordPress theme'], ['Edited by', 'Amplify Care’s marketing and events teams'], ['Live site', 'amplifycare.com', 'https://www.amplifycare.com/']],
    hero: ['amp-1', 'The Amplify Care homepage: We amplify clinical workflows'],
    sections: [
      { h: 'Nine headers, one family', p: ['Each header uses the same three things: a deep navy field, a rounded photo and a ring that runs behind it. The ring changes colour to show where you are. Green is for solutions, teal is for services, and yellow is for the organization itself.', 'Small decisions hold it together: where the ring disappears behind the photo, how a long title breaks, how much room the text gets, and what moves when the screen narrows. A two-word title and a three-line title both look like they were designed that way.'], images: [['amp-h-about', 'The About page header, with a yellow ring behind a photo of three colleagues'], ['amp-h-emr', 'The EMR Tools header, with a green ring behind a photo of a doctor at a laptop'], ['amp-h-heal', 'The HEAL header, with a teal ring and a photo of a smiling doctor'], ['amp-h-partnerships', 'The Our Partnerships header, with a yellow ring'], ['amp-h-shield', 'The Shield training header, with a three-line title and a green ring'], ['amp-h-integrated', 'The Integrated Care header, with a teal ring']], caption: 'Six of the headers, from the organization, solutions and services areas', layout: 'grid' },
      { h: 'The same care on every page', p: ['The site has more than 80 pages, plus articles, staff profiles and a tool directory. Buttons, cards, type and spacing come from one design system, so every area has its own character and still belongs to Amplify Care.'] },
      { h: '21 blocks for building pages', p: ['The team builds pages from custom blocks for team profiles, history timelines, statistics, testimonials, tabs, carousels, video and events. Fields appear only when they’re needed, and editors see a preview as they work.', 'They can also manage the large navigation menus, page footers, featured articles and notices without a developer.'], images: [['amp-2', 'Statistics and a testimonial on the Amplify Care homepage']], caption: 'Statistics and testimonial blocks on the homepage' },
      { h: 'A directory of tools for clinicians', p: ['Clinicians can filter 35 tools by medical condition, tool type and the electronic medical record system their practice uses. Articles, case studies and publications have their own filters for solutions, services and keywords.'], images: [['amp-tools', 'The medical record tools directory, with filters above a grid of tool cards']], caption: 'The tool directory and its filters' },
      { h: 'Content entered once, used across the site', p: ['Solutions and services are shared topics that connect articles, webinars and podcasts. Each staff member has one record, which supplies their profile, the team pages and their speaker details for an event. When someone changes roles, the team updates it in one place.'] },
      { h: 'Events and recordings', p: ['The same system runs Amplify Care’s webinars. Each event page moves from registration to an on-demand recording when the event ends, and recordings can require a short form. I also built podcast pages and a transcript importer, so the team can publish both formats with the same editing tools.'], stats: [['21', 'custom blocks', 'block'], ['35', 'tools in the directory', 'dot'], ['14', 'page patterns', 'page'], ['9', 'page headers', 'head']] },
    ],
    next: 'denaeyer-mechanical',
  },

  {
    slug: 'denaeyer-mechanical', name: 'Denaeyer Mechanical', ids: ['denmech'], color: '#06213d', accent: '#ffd22e', group: 'own',
    title: 'Denaeyer Mechanical: website design case study | Quinn Battersby',
    description: 'Website design and development for a Cambridge, Ontario HVAC company: service pages, a portfolio, interactive illustrations and a reviews plugin.',
    h1: 'A full website for a family mechanical company',
    lead: 'Denaeyer Mechanical has provided heating, cooling, refrigeration and ductwork around Cambridge since 1988. I designed and built its full website, with pages for each service, a portfolio, careers, customer feedback and quote requests.',
    facts: [['Services', 'Strategy, design, development, illustration, motion, search'], ['Platform', 'Custom WordPress theme'], ['Where', 'Cambridge, Ontario'], ['Live site', 'denmech.ca', 'https://www.denmech.ca/']],
    hero: ['den-1', 'The Denaeyer homepage: Comfort builds communities, with ribbons of light flowing over a photo of a service truck'],
    sections: [
      { h: 'Services organized by building', p: ['Homeowners, condominium managers and commercial clients need different things from a mechanical contractor. Each has a page with the relevant services, photos and next steps, and a separate page covers custom ductwork and sheet metal.', 'Quote requests, customer feedback and job applications each have their own form. Phone numbers stay easy to find for urgent repairs.'] },
      { h: 'An animated homepage', p: ['Ribbons of blue and gold light move across a photo of the company’s trucks to suggest cool and warm air. I programmed the animation for this site and gave phones their own version.', 'The photo always loads first. The animation pauses when it’s off the screen, and people who prefer less motion get a still version that looks just as finished.'] },
      { h: 'Interactive building illustrations', p: ['Three cutaway drawings show the systems Denaeyer installs and maintains in a home, a condominium and a commercial building. Visitors choose the building closest to theirs, see its heating and cooling routes light up, and continue to the matching service page.'], images: [['den-2', 'A line drawing of a house cut open to show its furnace and pipes'], ['den-3', 'The commercial and industrial building, with rooftop units and boilers']], caption: 'The home and commercial buildings' },
      { h: 'A custom Google reviews plugin', p: ['I wrote a WordPress plugin that collects the company’s Google reviews once a week and stores them on the site. Reviews load with the rest of the page and stay visible if Google is unavailable.'], images: [['den-4', 'Google reviews on the Denaeyer homepage']], caption: 'Google reviews, collected weekly' },
      { h: 'Search, speed and editing', items: [
        ['Search', 'Services, projects and business details are described to Google in structured data.'],
        ['Speed', 'Photos are resized for every screen, the font is served from the site, and videos load only when someone presses play.'],
        ['Editing', 'The company can change text, photos, layouts, header, footer and animation settings in the WordPress editor.'],
        ['Forms', 'Résumés and other uploads stay private and need a staff login to open.'],
      ], stats: [['28', 'page patterns', 'block'], ['15', 'pages', 'page'], ['9', 'custom blocks', 'head'], ['3', 'interactive buildings', 'dot']] },
    ],
    next: 'delhi-minor-baseball',
  },
  {
    slug: 'delhi-minor-baseball', name: 'Delhi Minor Baseball', ids: ['delhiball'], color: '#062b51', accent: '#f57a3c', group: 'own',
    title: 'Delhi Minor Baseball: website case study | Quinn Battersby',
    description: 'Delhi Minor Baseball’s website, rebuilt from the ground up: a clear, accessible Sportsheadz design, a regional club finder and a volunteer guide.',
    h1: 'A local ball club’s website, rebuilt from the ground up',
    lead: 'I rebuilt Delhi Minor Baseball’s website from the ground up, starting with a crest and some photos. I wanted a small-town club to have a site that’s clear, accessible, beautiful and finished to a standard you’d expect from a much bigger organization.',
    facts: [own, ['Platform', 'Sportsheadz, with a custom design and front end'], ['Launched', 'December 2026'], ['Live site', 'delhiminorball.com', 'https://delhiminorball.com/']],
    hero: ['l-delhiball', 'The new Delhi Minor Baseball homepage, headed Your season starts here'],
    sections: [
      { h: 'Start with the parents', p: ['The old site had eleven menu categories, and on a phone the first screen was a tryout poster. I read every page, then looked at how other associations in Ontario and the United States handle the same questions.', 'Nearly everything came down to two people: a parent signing up for the first time, and a parent who needs one answer right now. Either of them should get there in three taps or fewer.'], images: [['dmba-before', 'The old homepage on a desktop'], ['dmba-before-menu', 'The old menu on a phone, with eleven categories']], caption: 'Before' },
      { h: 'A design with dirt on it', p: ['I explored three directions and took the chosen one through 21 rounds. The navy and orange come from the uniform and the stitching comes from the ball. Eleven categories became four, with registration always in reach.', 'Fees, refunds, birth years, equipment and financial aid now live on one Parent Information page with its own contents list.'], images: [['l-dmbaparent', 'The Parent Information page with a contents list beside the answers']], caption: 'Parent Information' },
      { h: 'New on top, familiar underneath', p: ['The club already ran on Sportsheadz, which looks after teams, schedules, scores and sign-ups. Moving would have cost the volunteers a season of relearning, so I designed and built a new front end that reads from the same place.'], items: [
        ['Scores', 'The latest finals appear on the homepage and clear themselves when they get old.'],
        ['Registration', 'Open or close it once, and every page that mentions it follows.'],
        ['Team pages', 'Schedule first, then record and standings, with steps to add games to a phone’s calendar.'],
        ['Birth-year picker', 'Parents choose a year and see the division, taken from the table the club maintains.'],
        ['Search', 'It understands the words parents use, such as “cost” or “jerseys”.'],
        ['News and sponsors', 'Cards and carousels build themselves from what the club publishes.'],
      ] },
      { h: 'Clear, accessible and finished', p: ['Type is large, contrast is strong, and buttons are easy to hit with a thumb. I built it with keyboards and screen readers in mind, and the moving banner can be paused.', 'I went over spacing, photo crops, icons, empty schedules and off-season messages the same way I would for a national company. Families use these pages all year, and they deserve that care.'] },
      { h: 'Finding a player’s home centre', p: ['A child’s address decides which club they play for, and the lines aren’t obvious. I built a map that works it out for the whole Southern Counties region, using about 131,000 address points, the town boundaries and the distance rule. When it’s too close to call, it says so. A registrar has the final word.'], images: [['l-finder', 'The home centre finder with a map of clubs across the region']], link: ['Try the finder', 'https://scba-home-centre.pages.dev/'], caption: 'The home centre finder' },
      { h: 'Handing it over', p: ['Volunteers change every year, so the instructions had to be as good as the site. I wrote a guide around the jobs they do: 25 searchable tasks, a page to practise on without saving, a printable copy, and a way to put any section back if something goes wrong.'], images: [['dmba-guide', 'The volunteer guide, headed What do you need to update, with numbered steps']], caption: 'The volunteer guide', stats: [['131,000', 'address points in the club finder. Each light here stands for 25 of them.', 'map'], ['11 to 4', 'main menu categories, before and after', 'from'], ['25', 'tasks in the volunteer guide', 'check'], ['26', 'pages tested on phone and desktop', 'page']] },
    ],
    next: 'osc-seeds',
  },
  {
    slug: 'osc-seeds', name: 'Ontario Seed Company', ids: ['oscseeds'], color: '#0c4a30', accent: '#ffd25e', group: 'own',
    title: 'Ontario Seed Company: WooCommerce case study | Quinn Battersby',
    description: 'A WooCommerce store for Ontario Seed Company (OSC Seeds): back-end performance issues fixed, faster checkout, refined product pages and tools for busy season.',
    h1: 'An online seed store built for busy season',
    lead: 'Ontario Seed Company has been in business for more than 135 years and sells across Canada as OSC Seeds. I fixed the performance issues its back end was struggling with, then rebuilt the store’s theme and refined everything around it, from product pages and checkout to the way staff print and ship orders.',
    facts: [['Services', 'Strategy, design, development, performance, order workflows, support'], ['Platform', 'WordPress and WooCommerce, with a custom theme'], ['Edited by', 'The company’s store and marketing staff'], ['Live site', 'oscseeds.com', 'https://www.oscseeds.com/']],
    hero: ['osc-1', 'The Ontario Seed Company homepage, with a photo of a flower garden below the store navigation'],
    sections: [
      { h: 'First, fix the back end', p: ['When I started, the back end was struggling with performance issues. Queued work wasn’t finishing and database queries were failing while staff were running a busy store.', 'I found the causes and fixed them before touching the design. Scheduled jobs used to wait for someone to visit the site. Now the server runs them on time, and the store warns an administrator if they stop.'] },
      { h: 'Several ways to shop', p: ['Home gardeners can browse by category, search, or shop straight from the pages of the 132-page seed catalogue. Repeat customers can use a quick order form and enter product codes. Retailers have their own form for restocking seed racks.', 'I also built a growing zone finder, so gardeners can check their climate before they buy.'], images: [['osc-catalogue', 'The digital seed catalogue, with a page selector and product search'], ['osc-zone', 'The growing zone finder, with Delhi, Ontario entered as the location']], caption: 'The shoppable catalogue and the growing zone finder' },
      { h: 'Refined at every step', p: ['Much of this project is in details customers won’t notice, because shopping is easier. I redesigned the parts people use most and kept adjusting them until they felt effortless.'], images: [['osc-product', 'A product page for pole bean seeds, with a size selector, quantity control and Add to cart button'], ['osc-categories', 'Vegetable seed categories shown as a grid of photo cards']], caption: 'A product page and the vegetable categories', items: [
        ['Product pages', 'A clearer choice of pack sizes, better photo controls and a purchase flow designed for phones.'],
        ['Product categories', 'Photo cards that are easy to scan, two across on a phone and four across on a desktop.'],
        ['Growing zone finder', 'More than 13,000 places in English and French, filtered by province. Sharing your location is optional.'],
        ['Cart', 'Changes save by themselves, and a removed item can be put back with one click.'],
        ['Checkout', 'Consistent fields, errors shown beside the problem, and a clear step for pickup in Waterloo.'],
        ['Quick order', 'Tidy cards and product codes for customers who already know what they want.'],
      ] },
      { h: 'Faster orders and checkout', p: ['I found and removed work the store was repeating during an order. Adding ten products through the quick order form now recalculates the cart once, where it used to happen ten times. Switching between delivery and pickup sends one request where it used to send two.', 'In local tests, quick order processing dropped from 141 to 16 milliseconds, and checkout updates took about half the time. I also tuned caching so product pages load quickly while carts, prices and stock stay current.'], bars: [['Quick order, ten products', 141, 16, 'ms'], ['Database queries for pack sizes, 25 products', 100, 0, '']], barsNote: 'Before and after, measured on a local copy of the store' },
      { h: 'Order processing for staff', p: ['Large batches of invoices and packing slips now print as one ordered PDF. The store prepares them in small groups, shows its progress and can retry a group that fails. I tested it with 500 sample orders at a time.'], items: [
        ['Shipping', 'If one shipping service can’t return a price, customers still see the others and the problem is logged for staff.'],
        ['Order checks', 'Orders with a zero balance are held for review before they’re packed.'],
        ['Gift cards and memberships', 'Gift cards can be scheduled, printed and refunded. Gifted memberships keep the buyer’s and recipient’s details separate.'],
        ['Performance dashboard', 'A private report shows slow requests, errors and payment problems, so issues can be traced during busy periods.'],
      ] },
      { h: 'A cleaner foundation', p: ['I replaced an older parent and child theme with one custom theme, and removed 22 outdated WooCommerce template overrides that made updates harder. Automated accessibility checks across five page types went from 250 issues to none.'], stats: [['912', 'products in the digital catalogue', 'seed'], ['500', 'sample orders in one print test', 'seed'], ['132', 'catalogue pages customers can shop from', 'sheet']] },
    ],
    next: 'simcoe-xtreme-volleyball',
  },
  {
    slug: 'simcoe-xtreme-volleyball', name: 'Simcoe Xtreme Volleyball Club', ids: ['xvc'], color: '#0a43c4', accent: '#ffe11f', group: 'own',
    title: 'Simcoe Xtreme Volleyball Club: case study | Quinn Battersby',
    description: 'Brand direction, website design and WordPress development for a Norfolk County volleyball club, from five first concepts to a site its volunteers can run.',
    h1: 'A new look and website for a volleyball club',
    lead: 'Simcoe Xtreme Volleyball Club teaches indoor and beach volleyball to young players across Norfolk County. Starting from its logo, documents and photos, I developed the club’s visual style and built a ten-page WordPress site for families, players, coaches and sponsors.',
    facts: [own, ['Platform', 'Custom WordPress theme'], ['Status', 'Launching soon']],
    hero: ['l-xvc', 'The XVC homepage: Bring your game, with a photo of a match showing through a large blue X'],
    sections: [
      { h: 'Five homepage concepts', p: ['I looked at how nearby clubs explain themselves and sorted what we had by who needs it: a new family, a current player, a sponsor. Then I put five different homepages in front of the board. Each took a different approach to photography, type and layout, which gave the board clear options to compare.'], images: [['xvc-board-1', 'Concept one, Court Lights'], ['xvc-board-2', 'Concept two, The Rally'], ['xvc-board-3', 'Concept three, X Factor, which the board chose'], ['xvc-board-4', 'Concept four, Club Journal'], ['xvc-board-5', 'Concept five, Two Courts']], caption: 'The five concepts. The people in them are illustrations, not club members.', layout: 'row' },
      { h: 'A design based on the logo', p: ['The board picked the third one, where the X from the logo holds the photos. It crops a wide match shot on a desktop and turns into a tall one on a phone. Royal blue, court yellow and near-black do the rest, with bold condensed type.'], images: [['f-xvc', 'The full XVC homepage'], ['m-xvc', 'The homepage on a phone']], caption: 'As built', layout: 'pair' },
      { h: 'Programs, registration and tournaments', p: ['Smashball, house league, competitive and beach each have a clear way in. Families get registration, schedules and forms in one place. A birth-year table helps parents find the right division.'], items: [
        ['One registration notice', 'Edit it once and it changes on every page.'],
        ['Tournaments', 'The schedule is set up to read from the club’s Google Calendar, so a date is typed once.'],
        ['Sponsors', 'Logos take turns in the footer. Swap a logo and its link stays put, which WordPress doesn’t do by itself.'],
        ['Sharing', 'Links posted to social media come with a short club film.'],
      ], images: [['l-xvcreg', 'The registration page'], ['l-xvcspons', 'The sponsors page']], caption: 'Registration and sponsors' },
      { h: 'Editing for volunteers', p: ['There are 36 ready-made sections with plain names, and nearly all of it is ordinary WordPress. The settings use plain language, so new volunteers can learn them quickly.', 'I tested it on a desktop, a phone and a very narrow phone, in Chrome and in the browser engine iPhones use.'], stats: [['36', 'ready-made sections', 'block'], ['10', 'pages', 'page'], ['5', 'homepage concepts', 'head']] },
    ],
    next: 'agency-wordpress-builds',
  },
  {
    slug: 'agency-wordpress-builds', name: 'How I build for agencies', ids: ['rwdi', 'desch', 'wpl', 'amplify'], color: '#101a2c', accent: '#7fb0ff', group: 'system',
    title: 'Agency designs, built as WordPress systems | Quinn Battersby',
    description: 'How I turn an agency’s design into a WordPress system that account managers, marketers and clients can all use without losing the polish.',
    h1: 'A design system your whole team can use',
    lead: 'I’ve helped launch hundreds of sites, many of them with agencies. This is how I turn a design into something account managers, marketers and clients can keep building with, long after launch day.',
    facts: [['Services', 'Technical direction, design feedback, responsive design, development, integrations, launch'], ['Works with', 'Whatever your designers use'], ['Edited by', 'Your account team, the client’s staff, SEO specialists, copywriters and translators'], ['Platform', 'Custom WordPress themes']],
    hero: ['rwdi-1', 'The RWDI homepage'],
    sections: [
      { h: 'I take the design apart first', p: ['Before I write any code I go through the file looking for the pieces: what repeats, what only looks different, and what will break when the headline is twice as long. Ten drawn pages usually turn out to be one family of sections in different orders.', 'I name them, give them rules, and build them as sections and patterns that fit together in any combination. Your team can make a page nobody ever drew and it will still have the rhythm, the type and the restraint of the original.', 'I do this with an opinion. If something will feel cramped on a phone or slow to use, I’ll say so while it’s still easy to change.'] },
      { h: 'Your team edits. I handle the nuance.', p: ['I sit down with the agency and the client to find out who will be editing and what they need to change. The answer is usually “nearly everything”, and that’s fine. The fiddly part is mine: it should just work, however they use it.'], table: { left: ['Yours to change', ['Words, photos, video and links', 'Which sections are on a page, and their order', 'New pages, from a pattern or from scratch', 'Backgrounds, spacing and layouts, from the brand’s own set', 'What each feed shows, by topic or by hand', 'Menus, footers, banners and calls to action']], right: ['Looked after for you', ['Type that scales and lines that break well', 'How every section rearranges on a phone or tablet', 'Cropping, alignment and spacing between sections', 'Hover, focus, motion and reduced motion', 'Image sizes, loading and page speed', 'Headings, labels and the data search engines read']] } },
      { h: 'What’s in a build', p: ['Every project is different, but most of them include some of each.'], items: [
        ['Custom blocks', 'Designed for the client’s content, with accurate previews in the editor.'],
        ['Content types that connect', 'Projects, products, people, events and resources, linked so related items find each other.'],
        ['Outside services', 'CRMs, event calendars, library catalogues, hiring systems, maps, video, newsletters and analytics.'],
        ['Motion and micro-interactions', 'Scroll sequences, menus, carousels and small responses that make a site feel considered.'],
        ['Speed', 'Images sized for each screen, scripts loaded only where they’re used, fonts served locally.'],
        ['Accessibility and SEO', 'Keyboard access, focus, contrast, clean headings, structured data and redirects.'],
      ] },
      { h: 'Who ends up in the editor', p: ['Rarely one person. The agency often looks after the site under contract after launch, so account managers and marketers are in there every week. The client’s own staff publish news and update people. An SEO specialist adjusts titles, a copywriter reworks a service page, a translator adds French.', 'They have different skills and different amounts of patience. I build for all of them, and I care whether it’s pleasant to use.'] },
      { h: 'See it at work', projects: ['rwdi', 'desch', 'wpl', 'amplify'] },
      { h: 'What this means for your team', p: ['Account managers can put a campaign page together the day they need it. Designers can open the site a year later and still recognize it. The client feels at home in the CMS, and you get fewer small requests.'], quote: 'kaleigh' },
    ],
    close: ['Custom development, from your designs', 'Send me the file. I’ll tell you what I see in it, what it takes to build, and where it could go further.'],
    next: 'rwdi',
  },
  // ---- Quinn's own software
  {
    slug: 'racklight', name: 'Racklight', ids: ['racklight'], color: '#2a1408', accent: '#ffb84d', group: 'software', app: ['DeveloperApplication', 'macOS 13 or later'],
    title: 'Racklight: local web development for Mac | Quinn Battersby',
    description: 'Racklight is a Mac app for local web development by Quinn Battersby: a fast web server on your own computer, with PHP, databases, email and logs built in.',
    h1: 'A complete web server on your Mac',
    lead: 'Racklight is software for local web development. It runs a real web server on your own computer, so you can build and test a site in conditions that match where it will go live. It’s fast, it’s beautiful, and every tool you’d reach for is already in it.',
    facts: [['Services', 'Product design, Mac development, website and launch film'], ['Platform', 'Native Mac app for Apple silicon'], ['Status', 'In daily use, not released yet'], ['Take a look', 'Racklight’s website', 'https://tools.battersby.ca/racklight/']],
    hero: ['l-racklight', 'The Racklight website, with three server units lit by a rising sun'],
    sections: [
      { h: 'Your whole server room, in one window', p: ['A web developer looks after a lot of sites at once. Each one can need its own version of PHP, its own database and a safe place to send test email. The usual fix is a virtual machine or a set of containers, which take up memory and time.', 'Racklight runs everything directly on the Mac. Press two keys, type the first letters of a client’s name, and the site opens in the browser. It started as an open-source project, which I redesigned and developed into the app you see here.'], images: [['rk-cards', 'Racklight’s Sites screen, with a picture of each site’s homepage'], ['rk-jump', 'Typing two letters in Racklight to find a site']], caption: 'The sites in these pictures are made up.' },
      { h: 'What’s in it', items: [
        ['PHP for each site', 'Any version from 7.4 to 8.5, so an older client site and a new one run side by side.'],
        ['Databases', 'Browse and edit tables, write queries, and see how the tables connect. It opens MySQL, PostgreSQL, MongoDB and SQLite.'],
        ['Email', 'Password resets, receipts and contact forms sent with PHP arrive in one inbox on the Mac.'],
        ['Logs', 'Errors and requests as they happen, for one site or all of them.'],
        ['Backups', 'A WordPress site and its database saved as one file, ready to restore as a new site.'],
        ['Phone testing', 'Scan a code to open a site on a real phone.'],
      ], images: [['rk-query', 'A database query and its results in Racklight'], ['rk-mail', 'An order email in Racklight’s inbox']], caption: 'The database and the inbox' },
      { h: 'Built for AI coding agents', p: ['Claude Code, Codex and other AI coding agents can use Racklight while they work. They can find out why a site won’t load, change its PHP version or read the last email it sent.', 'I set the limits first. It stays off until I turn it on, and only programs on the same Mac can connect. Through Racklight, an agent can’t delete, publish or share a site, or read a database password. I’d plan AI for your business the same way.'], link: ['Custom software and AI', '/custom-software-development/'] },
      { h: 'Speed', p: ['I use it all day, so waiting isn’t an option. I measured these on an M3 Max with made-up sites.'], items: [
        ['67 milliseconds', 'To load the homepage of a new WordPress site.'],
        ['276 milliseconds', 'To open the window with 44 sites in it, at most.'],
        ['1.6 milliseconds', 'To save one cell in a table with 10,000 rows loaded.'],
      ] },
    ],
    close: ['Need an app of your own?', 'Tell me what it should do and who would use it. A rough idea is enough.'],
    next: 'forme',
  },
  {
    slug: 'forme', name: 'Forme', ids: ['forme'], color: '#14283e', accent: '#a9c8ee', group: 'software', app: ['DeveloperApplication', 'WordPress 7.1 or later'],
    title: 'Forme: a WordPress starter theme | Quinn Battersby',
    description: 'Forme is a WordPress starter theme by Quinn Battersby. Developers set the design once, and clients build pages from blocks that are easy to edit.',
    h1: 'A WordPress theme that’s ready for the design',
    lead: 'Every custom site needs the same groundwork: menus that work with a keyboard, readable type, forms, and an editor people like using. In Forme that part is done and tested, so more of the budget goes into your design and the features only you need.',
    facts: [['Services', 'Theme, block library and editor design'], ['Platform', 'WordPress, with Sage and ACF Pro'], ['Used for', 'My own client projects'], ['Take a look', 'The live demo', 'https://tools.battersby.ca/forme/']],
    hero: ['l-forme', 'The Forme homepage: Client sites, built from blocks anyone can edit'],
    sections: [
      { h: 'Easy for the people who run the site', p: ['Heroes, tabs, carousels, a team directory, comparison tables, forms: the blocks a business site needs are already there. Someone on your team picks a finished layout, replaces the words and pictures, and publishes.', 'The phone number, address and opening hours are entered once and update everywhere they appear.'], images: [['fm-editor', 'Editing a page in Forme, with ready-made layouts beside it']], caption: 'Adding a section in the WordPress editor' },
      { h: 'One file changes the brand', p: ['Colours, typefaces, spacing and corners come from a single file. Change it, and the same blocks belong to a different business.'], images: [['fm-club', 'The same block styled for a bike shop'], ['fm-winery', 'The same block styled for a winery'], ['fm-riders', 'The same block styled for a riding club']], caption: 'The same block for a bike shop, a winery and a riding club', layout: 'row' },
      { h: 'A small, fast page', p: ['I measured the demo’s homepage on December 23, 2026, with no caching plugin. An automated accessibility check found no errors at phone and desktop sizes. Each client site still gets checked by hand.'], items: [
        ['10 KB of styles', 'Compressed. A page only loads the styles for the blocks on it.'],
        ['20 KB of scripts', 'Compressed. Less than 2 KB of that is Forme’s own.'],
        ['No outside requests', 'Fonts come from the site itself, and there are no trackers.'],
        ['No layout shift', 'Nothing jumps around while the page loads.'],
      ] },
      { h: 'Tested on a whole shop', p: ['I made up a bike shop called Norfolk Cycle and built all of it with Forme: bikes, fittings, service prices, events and a journal. It shows how the blocks work with real amounts of content.'], link: ['Visit Norfolk Cycle', 'https://tools.battersby.ca/forme/norfolk-cycle/'], images: [['fm-shop', 'The Norfolk Cycle homepage'], ['fm-fit', 'The bike fitting page']], caption: 'Two pages from the example shop' },
    ],
    close: ['Planning a WordPress site?', 'Send me the design, or tell me what the business needs. I’ll tell you how I’d build it.'],
    next: 'watts-or-die',
  },
  {
    slug: 'watts-or-die', name: 'Watts or Die', ids: ['wattsordie'], color: '#0c0e0c', accent: '#b6ff00', group: 'software', app: ['HealthApplication', 'iOS, Garmin fēnix 6 Pro'],
    title: 'Watts or Die: iPhone and Garmin app | Quinn Battersby',
    description: 'Watts or Die is a cycling widget for iPhone and a Garmin watch face by Quinn Battersby. It reads sleep, training, races and weather, then makes one call.',
    h1: 'How hard should I ride today?',
    lead: 'My sleep is in one app, my rides are in another, and the next race and the weather are somewhere else. Watts or Die reads all of them and gives me one answer, on my iPhone and on my watch.',
    facts: [['Services', 'Product design, server, iPhone widget, watch face and website'], ['Runs on', 'iPhone and Garmin fēnix 6 Pro'], ['Status', 'A private project'], ['Take a look', 'Try the demo', 'https://tools.battersby.ca/watts-or-die/']],
    hero: ['l-wattsordie', 'The Watts or Die website, with a sprinting cyclist and a Garmin watch that says Send it'],
    sections: [
      { h: 'Four sources, one answer', p: ['A private server applies the same training rules to each day’s data. The phone and the watch both read that result, so they give the same answer.'], items: [
        ['WHOOP', 'After a short night or a low recovery score, a hard session becomes an easy spin or a day off.'],
        ['Garmin', 'Past rides put the last effort in context, and gym sessions count too.'],
        ['Zwift', 'If I’ve signed up for a race, the race comes first.'],
        ['Open-Meteo', 'The forecast finds a dry window before dark, and the watch shows where the wind is coming from.'],
      ] },
      { h: 'Readable in a second', p: ['There are 19 calls, from a rest day to race day, in words short enough to read while moving. The watch puts the call right under the time. The phone explains it, with sleep, recovery, recent training and what’s next.', 'It comes in 14 colours, so it can match the bike kit.'], images: [['wd-send', 'The iPhone widget and Garmin watch face, both saying Send it'], ['wd-race', 'The widget and watch face on race day'], ['wd-easy', 'The widget and watch face saying Cafe pace after a heavy week']], caption: 'Fresh legs, race day and a heavy week, with sample data', layout: 'row' },
      { h: 'The same idea at work', p: ['Swap sleep and races for orders, stock and deliveries, and this is a tool a business would use every morning. It reads several systems, applies your rules, and puts one clear answer on a device people already carry.'], link: ['Custom software for your business', '/custom-software-development/'] },
    ],
    close: ['What would you like to see at a glance?', 'Tell me which systems you check every day, and what you’re trying to decide.'],
    next: 'spellbook',
  },
  {
    slug: 'spellbook', name: 'Spellbook', ids: ['spellbook'], color: '#0b0820', accent: '#8fdcff', group: 'software', app: ['DeveloperApplication', 'macOS'],
    title: 'Spellbook: an AI prompt library for Mac | Quinn Battersby',
    description: 'Spellbook is a free Mac app by Quinn Battersby: a spellbook of prompts for wrangling AI coding agents. Search it, copy one, and add your own.',
    h1: 'A spellbook for all your AI prompt bullshit',
    lead: 'Your agent has gone feral. Open the book, find the right spell and wrangle it. If the code smells like pennies, you may need to boof the cache.',
    facts: [['Services', 'Product design, Mac development, sound and website'], ['Platform', 'Native Mac app for Apple silicon, built in Rust'], ['Status', 'Free to download'], ['Take a look', 'Spellbook’s website', 'https://tools.battersby.ca/spellbook/']],
    hero: ['l-spellbook', 'The Spellbook website, with a grinning skull in mirrored sunglasses above a city at night'],
    sections: [
      { h: 'Find your spell', p: ['The book opens with 46 prompts for specific coding problems, plus eight longer skills for the big jobs. Smell Like Pennies sniffs out magic numbers, copied code and tangled flags. Boof the Cache works out which cache is lying to you.', 'Copy one, paste it into whichever AI tool is misbehaving, and carry on. Spellbook never runs a prompt or touches your code.'], images: [['sb-swarm', 'Swarm, one of the eight skills in Spellbook']], caption: 'Eight skills, each with a prompt and full instructions' },
      { h: 'What’s in the book', items: [
        ['Search', 'Two keys open the whole library. No candles required.'],
        ['Write your own', 'Save that one instruction you keep typing. Each new spell gets its own creature, because even a CSS poltergeist deserves a face.'],
        ['Practise', 'Try a spell on a made-up mess before you point it at a real one, then check your answer.'],
        ['Read the instructions', 'Open a skill as a formatted page before you use it, or copy the original.'],
        ['Stay private', 'Your prompts and bookmarks stay on your Mac. You don’t need an account.'],
        ['Use another computer', 'A lighter version runs in any browser, with no connection.'],
      ], images: [['sb-owl', 'A card called The CSS Poltergeist, with an owl drawn by the app'], ['sb-pennies', 'A card called Smell Like Pennies, with the skull']], caption: 'A card I wrote, and one that came with the app' },
      { h: 'Whose idea was it?', p: ['The eight skills and 36 of the prompts come from a collection by Kit Langton. I added ten more prompts, the practice problems and the answer checks, then designed and built the app around them with Rune, a toolkit for native apps.'], link: ['Kit Langton’s collection', 'https://skills.kitlangton.com/'] },
      { h: 'The same idea at work', p: ['If your team uses AI, the best instructions are probably scattered through old chats. I can build one place to keep the ones you’ve tested, so everyone starts from the same good version.', 'It doesn’t have to be plain. People come back to tools they enjoy using.'], link: ['Custom software and AI', '/custom-software-development/'], images: [['sb-reader', 'The Simplify skill, open as a formatted page in Spellbook']], caption: 'Reading a skill in full' },
    ],
    close: ['What does your team keep retyping?', 'Tell me which AI tools you use and what you use them for.'],
    next: 'racklight',
  },
];

export const processH = 'How to get started';
export const process = [
  ['Tell me what’s going on', 'What the business does, what isn’t working and what you’d love to have. The first conversation is free.'],
  ['See the plan and the price', 'You get a page list or a scope, what I need from you, and what it costs, before I start.'],
  ['Watch it take shape', 'You see it early and tell me what you think. I test it on real screens with your real content.'],
  ['Launch it, then run it', 'I handle the launch and show your team how to use it. I’m around afterward if you need me.'],
];
export const homeFaq = [
  ['Can you do the design as well as the development?', 'Yes. I can take a project from a blank page to launch, or work from designs your team already has. Either way, you get my eye on it.'],
  ['Can I update the website myself?', 'Yes. You can edit text, photos and pages, and I’ll show you how before we finish.'],
  ['Do you work with agencies?', 'Yes, a lot. I join early, help shape the build, and deliver a site your team and your client can edit.', ['Development for agencies', '/agency-wordpress-development/']],
  ['Do you only work in WordPress?', 'No. WordPress is my specialty, but I also build online stores, web apps, Mac software, maps, calculators and integrations. I work in PHP, JavaScript, TypeScript, React, Vue and Swift, among others, and on hosted platforms such as SoCast and Sportsheadz.'],
  ['Can you build software as well as websites?', 'Yes. I build internal tools, integrations, customer portals, apps and practical AI, and I can help you decide what’s worth building.', ['Custom software', '/custom-software-development/']],
  ['Can you help with my existing WordPress site?', 'Yes. Send me the address and tell me what’s wrong.', ['WordPress support', '/wordpress-maintenance-support/']],
  ['What do you need from me to estimate a project?', 'A few sentences, a link to your current site, and your deadline and budget if you have them.'],
  ['Can we meet in person?', 'Yes. I’m based in Delhi, Ontario, and work with clients in Norfolk County, Kitchener–Waterloo and remotely.'],
];
export const privacy = {
  slug: 'privacy', title: 'Privacy | Quinn Battersby', description: 'What happens to your information when you visit this site or contact Quinn Battersby through this website.', h1: 'Privacy',
  p: ['I use the details you send through this site or Battersby Tools to reply to your enquiry. The Tools form asks only for your message and email address. My server saves your enquiry before Nightmail emails it to me, so I can recover it if delivery fails. The live server keeps a copy for 30 days after delivery. Older copies can remain in encrypted backups until they expire.',
    'When you submit an enquiry, this site and Battersby Tools use Google reCAPTCHA to check for spam. Google sets a cookie for this check. Google’s [Privacy Policy](https://policies.google.com/privacy) and [Terms of Service](https://policies.google.com/terms) apply. You can also email me directly at quinn@battersby.ca.',
    'This site keeps a short history in your browser: which pages you’ve opened here, for how long, and which site sent you. If you send me a message, that history comes with it, along with your type of device, your time zone and a reference code. It helps me understand what you need. If you don’t write to me, it stays in your browser. It starts over after 90 days away, and it isn’t kept at all if your browser asks sites not to track you.',
    'I use Google Analytics to understand how the site is used. If you send me a message, Analytics also receives your reference code, so I can match your visits to our conversation. I don’t send it your name or your message.',
    'To ask about your information or have it deleted, email quinn@battersby.ca.'],
};
export const thanks = { h1: 'Thanks for getting in touch.', p: 'I have your message and will reply by email. If it’s urgent, call 226-338-1659.' };
export const notFound = { h1: 'Page not found', p: 'There’s nothing at that address.' };
