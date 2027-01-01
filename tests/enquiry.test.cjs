const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const script = fs.readFileSync(path.join(__dirname, '../js/enquiry.js'), 'utf8');
const endpoint = 'https://tools.battersby.ca/api/enquiry';
const siteKey = '6LfAmlIuAAAAAEMYBxW-iPk4FldTRtpbYnEw0UWK';
const settle = () => new Promise(setImmediate);

function harness({ hostname = 'qbattersby.com', origin = 'https://' + hostname, valid = true, fetchResponse, referrer = '', formContext, storage = new Map(), load, execute } = {}) {
  const listeners = {};
  const documentListeners = {};
  const requests = [];
  const scripts = [];
  const executions = [];
  const navigations = [];
  const timers = new Map();
  let nextTimer = 1;
  const status = {
    textContent: '', dataset: {},
    focus() { this.focused = true; },
    append(link, suffix) { this.link = link; this.textContent += link.textContent + suffix; }
  };
  const button = { textContent: 'Send message', disabled: false };
  const fields = {
    name: 'Test person', email: 'person@example.com', message: 'Private project notes',
    enquiry_page: 'https://qbattersby.com/agency-wordpress-development/', enquiry_context: 'generic',
    project_type: 'A website', budget_range: '', current_website: ''
  };
  const attributes = {};
  const selectListeners = {};
  const select = { value: '', dataset: {}, addEventListener: (name, handler) => { selectListeners[name] = handler; } };
  const priceNote = { hidden: true };
  const botcheck = { checked: false };
  const parts = { '[name="botcheck"]': botcheck, '[type="submit"]': button, '[data-enquiry-status]': status, '[name="project_type"]': select, '[data-price-note]': priceNote };
  const form = {
    isConnected: true, hidden: true,
    dataset: formContext ? { context: formContext } : {},
    reportValidity: () => valid,
    querySelector: (selector) => parts[selector] || null,
    setAttribute: (name, value) => { attributes[name] = value; },
    addEventListener: (name, handler) => { listeners[name] = handler; }
  };
  const window = {
    location: { origin, hostname, pathname: '/agency-wordpress-development/', assign: (url) => navigations.push(url) },
    sessionStorage: { getItem: (key) => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, value) },
    dataLayer: [],
    AbortController,
    URLSearchParams,
    FormData: class { constructor() { return new Map(Object.entries(fields)); } },
    fetch: async (...args) => {
      requests.push(args);
      return fetchResponse ? fetchResponse(...args) : { ok: true, json: async () => ({ success: true }) };
    },
    setTimeout: (callback, delay) => { const id = nextTimer++; timers.set(id, { callback, delay }); return id; },
    clearTimeout: (id) => timers.delete(id)
  };
  const document = {
    referrer,
    createElement: (name) => ({ tagName: name, remove() { this.removed = true; } }),
    head: {
      appendChild(node) {
        scripts.push(node);
        const ready = () => {
          window.grecaptcha = {
            ready: (callback) => callback(),
            execute(key, options) {
              executions.push([key, options.action]);
              return execute ? execute(executions.length) : Promise.resolve('mock-token-' + executions.length);
            }
          };
          node.onload();
        };
        if (load) load(node, ready, scripts.length);
        else ready();
      }
    },
    querySelectorAll: () => [form],
    addEventListener: (name, handler) => { documentListeners[name] = handler; }
  };
  vm.runInNewContext(script, { window, document, URL });
  return {
    window, requests, navigations, status, button, fields, attributes, select, priceNote, botcheck, storage, scripts, executions, form,
    choose: (value) => { select.value = value; selectListeners.change(); },
    type: () => listeners.input(),
    submit: () => listeners.submit({ preventDefault() {} }),
    context: (value) => documentListeners.click({ target: { closest: () => ({ getAttribute: () => value }) } }),
    runTimers: (delay) => [...timers.entries()].forEach(([id, timer]) => {
      if (delay === undefined || timer.delay === delay) {
        timers.delete(id);
        timer.callback();
      }
    }),
    timerCount: (delay) => [...timers.values()].filter((timer) => timer.delay === delay).length
  };
}

test('invalid input does not submit or create a lead', async () => {
  const h = harness({ valid: false });
  await h.submit();
  assert.equal(h.scripts.length, 0);
  assert.equal(h.requests.length, 0);
  assert.equal(h.window.dataLayer.length, 0);
  assert.equal(h.button.disabled, false);
});

test('every non-production hostname blocks network submission and leads', async () => {
  for (const hostname of ['qbattersby.test', 'localhost', '127.0.0.1', 'preview.qbattersby.com', 'qbattersby.com.example.org']) {
    const h = harness({ hostname });
    await h.submit();
    assert.equal(h.scripts.length, 0);
    assert.equal(h.requests.length, 0, hostname);
    assert.equal(h.window.dataLayer.length, 0, hostname);
    assert.match(h.status.textContent, /local preview.*not been sent/);
    assert.equal(h.button.disabled, false);
  }
});

test('HTTP and non-standard preview ports cannot submit a real request', async () => {
  for (const origin of ['http://qbattersby.com', 'https://qbattersby.com:8443']) {
    const h = harness({ origin });
    await h.submit();
    assert.equal(h.scripts.length, 0);
    assert.equal(h.requests.length, 0);
    assert.equal(h.window.dataLayer.length, 0);
  }
});

test('a checked honeypot never contacts the service', async () => {
  const h = harness();
  h.botcheck.checked = true;
  await h.submit();
  assert.equal(h.scripts.length, 0);
  assert.equal(h.requests.length, 0);
  assert.equal(h.window.dataLayer.length, 0);
});

test('loading begins on valid submit only and a blocked script can be retried', async () => {
  const h = harness({ load(script, ready, attempt) {
    if (attempt === 1) script.onerror(new Error('Blocked'));
    else ready();
  } });
  h.type();
  h.context('generic');
  assert.deepEqual(h.scripts, []);
  const original = { ...h.fields };
  await h.submit();
  assert.equal(h.requests.length, 0);
  assert.equal(h.scripts[0].removed, true);
  assert.equal(h.status.focused, true);
  assert.match(h.status.textContent, /spam check.*try again.*email/);
  assert.equal(h.status.link.href, 'mailto:quinn@battersby.ca');
  assert.equal(h.button.disabled, false);
  assert.deepEqual(h.fields, original);
  assert.deepEqual(h.window.dataLayer.map(event => event.event), ['contact_intent']);
  await h.submit();
  assert.equal(h.scripts.length, 2);
  assert.equal(h.executions.length, 1);
  assert.equal(h.requests.length, 1);
});

test('a missing, blank, rejected or invalid token never submits or records a lead', async () => {
  for (const result of [undefined, '   ', false, new Error('Unavailable')]) {
    const h = harness({ execute: () => result instanceof Error ? Promise.reject(result) : Promise.resolve(result) });
    await h.submit();
    assert.equal(h.requests.length, 0);
    assert.equal(h.window.dataLayer.length, 0);
    assert.equal(h.status.dataset.state, 'error');
    assert.equal(h.button.disabled, false);
    assert.equal(h.timerCount(10000), 0);
  }
});

test('verification timeouts keep drafts and late script loads or tokens cannot submit', async () => {
  for (const step of ['load', 'execute']) {
    let release;
    const h = harness({
      load(script, ready, attempt) {
        if (step === 'load' && attempt === 1) release = ready;
        else ready();
      },
      execute(attempt) {
        if (step === 'execute' && attempt === 1) return new Promise(resolve => { release = resolve; });
        return Promise.resolve('fresh');
      }
    });
    const first = h.submit();
    await settle();
    assert.equal(h.button.disabled, true);
    h.runTimers(10000);
    await first;
    assert.equal(h.requests.length, 0);
    assert.equal(h.button.disabled, false);
    assert.equal(h.status.link.href, 'mailto:quinn@battersby.ca');
    assert.equal(h.fields.message, 'Private project notes');
    await h.submit();
    release('stale');
    await settle();
    assert.equal(h.requests.length, 1);
    assert.equal(h.requests[0][1].body.get('g-recaptcha-response'), 'fresh');
    assert.equal(h.window.dataLayer.length, 1);
  }
});

test('navigation away during verification discards the token', async () => {
  let finish;
  const h = harness({ execute: () => new Promise(resolve => { finish = resolve; }) });
  const first = h.submit();
  await settle();
  h.form.isConnected = false;
  finish('late');
  await first;
  assert.equal(h.requests.length, 0);
  assert.equal(h.window.dataLayer.length, 0);
  assert.equal(h.navigations.length, 0);
});

test('verification refusals and outages show a direct email option and retry with a fresh token', async () => {
  for (const [status, text] of [[403, /spam check/], [429, /wait 15 minutes/], [503, /temporarily unavailable/]]) {
    let attempt = 0;
    const h = harness({ fetchResponse: async () => ++attempt === 1
      ? { ok: false, status }
      : { ok: true, json: async () => ({ success: true }) } });
    const original = { ...h.fields };
    await h.submit();
    assert.match(h.status.textContent, text);
    assert.equal(h.status.link.href, 'mailto:quinn@battersby.ca');
    assert.equal(h.status.focused, true);
    assert.equal(h.button.disabled, false);
    assert.deepEqual(h.fields, original);
    assert.equal(h.window.dataLayer.length, 0);
    await h.submit();
    assert.deepEqual(h.requests.map(([, request]) => request.body.get('g-recaptcha-response')),
      ['mock-token-1', 'mock-token-2']);
    assert.equal(h.window.dataLayer.length, 1);
    assert.equal(h.scripts.length, 1);
  }
});

test('the browser posts URL-encoded form data and sends only safe analytics fields', async () => {
  const h = harness({ hostname: 'www.qbattersby.com' });
  h.context('business-website');
  assert.equal(h.form.hidden, false);
  assert.equal(h.scripts.length, 0);
  await h.submit();
  assert.equal(h.scripts.length, 1);
  assert.equal(h.scripts[0].src, 'https://www.google.com/recaptcha/api.js?render=' + siteKey);
  assert.equal(h.scripts[0].referrerPolicy, 'strict-origin');
  assert.deepEqual(h.executions, [[siteKey, 'portfolio_enquiry']]);
  assert.equal(h.requests.length, 1);
  assert.equal(h.requests[0][0], endpoint);
  const request = h.requests[0][1];
  assert.equal(request.method, 'POST');
  assert.equal(request.headers.Accept, 'application/json');
  assert.deepEqual(Object.keys(request.headers), ['Accept']);
  assert(request.body instanceof URLSearchParams);
  assert.equal(request.credentials, 'omit');
  assert.equal(request.referrerPolicy, 'strict-origin');
  assert.equal(request.redirect, 'error');
  const payload = Object.fromEntries(request.body);
  assert.deepEqual(payload, { ...h.fields, enquiry_context: 'business-website', 'g-recaptcha-response': 'mock-token-1' });
  assert.equal(h.attributes['aria-busy'], 'false');
  assert.equal(h.window.dataLayer.length, 1);
  assert.doesNotMatch(JSON.stringify(h.window.dataLayer), /mock-token|Private project notes|person@example/);
  const lead = h.window.dataLayer[0];
  assert.equal(lead.event, 'generate_lead');
  assert.equal(lead.contact_method, 'form');
  assert.equal(lead.enquiry_context, 'business-website');
  assert.deepEqual(Object.keys(lead).sort(), ['contact_method', 'enquiry_context', 'event', 'eventCallback', 'eventTimeout'].sort());
  assert.equal(h.button.disabled, true);
  lead.eventCallback();
  h.runTimers();
  assert.deepEqual(h.navigations, ['/thank-you.html']);
  await h.submit();
  assert.equal(h.requests.length, 1);
});

test('unknown or missing enquiry context cannot leak into analytics', async () => {
  for (const context of ['person@example.com?project=private', null]) {
    const h = harness();
    h.context(context);
    await h.submit();
    assert.equal(h.window.dataLayer[0].enquiry_context, 'generic');
    h.runTimers();
    assert.deepEqual(h.navigations, ['/thank-you.html']);
  }
});

test('software enquiries retain their service context without exposing project details', async () => {
  const h = harness();
  h.context('custom-software');
  h.fields.project_type = 'Custom software or a business tool';
  await h.submit();
  assert.equal(h.window.dataLayer.length, 1);
  const lead = h.window.dataLayer[0];
  assert.equal(lead.enquiry_context, 'custom-software');
  assert.equal(lead.event, 'generate_lead');
  assert.doesNotMatch(JSON.stringify(lead), /Private project notes|person@example|Custom software/);
});

test('pending requests disable submission and prevent duplicate requests', async () => {
  let release;
  const response = new Promise((resolve) => { release = resolve; });
  const h = harness({ fetchResponse: () => response });
  const first = h.submit();
  assert.equal(h.button.disabled, true);
  assert.equal(h.attributes['aria-busy'], 'true');
  await h.submit();
  await settle();
  assert.equal(h.executions.length, 1);
  assert.equal(h.requests.length, 1);
  release({ ok: true, json: async () => ({ success: true }) });
  await first;
  assert.equal(h.window.dataLayer.length, 1);
});

test('HTTP errors, unsuccessful results, malformed JSON and network errors preserve input for retry', async () => {
  const failures = [
    async () => ({ ok: false, json: async () => ({ success: true }) }),
    async () => ({ ok: true, json: async () => ({ success: false }) }),
    async () => ({ ok: true, json: async () => ({ success: 'true' }) }),
    async () => ({ ok: true, json: async () => { throw new SyntaxError('Bad JSON'); } }),
    async () => { throw new Error('Offline'); }
  ];
  for (const failure of failures) {
    let attempts = 0;
    const h = harness({ fetchResponse: () => ++attempts === 1 ? failure() : { ok: true, json: async () => ({ success: true }) } });
    const original = { ...h.fields };
    await h.submit();
    assert.match(h.status.textContent, /couldn’t confirm/);
    assert.equal(h.status.link.href, 'mailto:quinn@battersby.ca');
    assert.equal(h.button.disabled, false);
    assert.equal(h.button.textContent, 'Send message');
    assert.equal(h.attributes['aria-busy'], 'false');
    assert.deepEqual(h.fields, original);
    assert.equal(h.window.dataLayer.length, 0);
    assert.equal(h.navigations.length, 0);
    await h.submit();
    assert.equal(h.requests.length, 2);
    assert.equal(h.scripts.length, 1);
    assert.equal(h.requests[1][1].body.get('g-recaptcha-response'), 'mock-token-2');
    assert.equal(h.window.dataLayer.length, 1);
  }
});

test('a broken analytics integration does not prevent confirmed-success navigation', async () => {
  const h = harness();
  h.window.dataLayer.push = () => { throw new Error('Blocked analytics'); };
  await h.submit();
  assert.deepEqual(h.navigations, ['/thank-you.html']);
  assert.equal(h.status.dataset.state, 'success');
});

test('a 15-second timeout aborts a stalled request and permits a fresh retry', async () => {
  let attempts = 0;
  const h = harness({ fetchResponse: (url, options) => {
    if (++attempts > 1) return { ok: true, json: async () => ({ success: true }) };
    return new Promise((resolve, reject) => {
      options.signal.addEventListener('abort', () => reject(new Error('Aborted')));
    });
  } });
  const original = { ...h.fields };
  const submission = h.submit();
  await settle();
  assert.equal(h.timerCount(15000), 1);
  assert.equal(h.button.disabled, true);
  h.runTimers(15000);
  await submission;
  assert.equal(h.requests[0][1].signal.aborted, true);
  assert.equal(h.button.disabled, false);
  assert.equal(h.attributes['aria-busy'], 'false');
  assert.match(h.status.textContent, /couldn’t confirm.*try again.*email/);
  assert.deepEqual(h.fields, original);
  assert.equal(h.window.dataLayer.length, 0);
  assert.equal(h.navigations.length, 0);
  await h.submit();
  assert.equal(h.requests.length, 2);
  assert.equal(h.requests[1][1].signal.aborted, false);
  assert.equal(h.window.dataLayer.length, 1);
  assert.equal(h.timerCount(15000), 0);
});

test('a response arriving after timeout cannot record a lead or interrupt a retry', async () => {
  let releaseOld;
  let releaseRetry;
  let attempts = 0;
  const h = harness({ fetchResponse: () => new Promise((resolve) => {
    if (++attempts === 1) releaseOld = resolve;
    else releaseRetry = resolve;
  }) });
  const first = h.submit();
  await settle();
  h.runTimers(15000);
  await first;
  const retry = h.submit();
  releaseOld({ ok: true, json: async () => ({ success: true }) });
  await new Promise(setImmediate);
  assert.equal(h.window.dataLayer.length, 0);
  assert.equal(h.navigations.length, 0);
  assert.equal(h.button.disabled, true);
  assert.equal(h.status.dataset.state, 'pending');
  releaseRetry({ ok: true, json: async () => ({ success: true }) });
  await retry;
  assert.equal(h.window.dataLayer.length, 1);
});

test('a stalled response body is bounded and its late success is ignored', async () => {
  let releaseBody;
  const h = harness({ fetchResponse: async () => ({
    ok: true,
    json: () => new Promise((resolve) => { releaseBody = resolve; })
  }) });
  const submission = h.submit();
  await new Promise(setImmediate);
  h.runTimers(15000);
  await submission;
  assert.equal(h.button.disabled, false);
  assert.equal(h.requests[0][1].signal.aborted, true);
  releaseBody({ success: true });
  await new Promise(setImmediate);
  assert.equal(h.window.dataLayer.length, 0);
  assert.equal(h.navigations.length, 0);
  assert.equal(h.status.dataset.state, 'error');
});

test('timeout recovery still works when AbortController is unavailable', async () => {
  const h = harness({ fetchResponse: () => new Promise(() => {}) });
  h.window.AbortController = undefined;
  const submission = h.submit();
  await settle();
  h.runTimers(15000);
  await submission;
  assert.equal(h.button.disabled, false);
  assert.equal(h.status.dataset.state, 'error');
  assert.equal(h.window.dataLayer.length, 0);
});

test('the message says which page and context it came from, and carries the visit history', async () => {
  const h = harness();
  let sent = 0;
  h.window.QBVisitor = { details: () => ({ reference: 'QB-TESTTEST', found_you_through: 'www.google.com', pages_viewed: 'Visit 1: / (12s)' }), sent: () => { sent += 1; } };
  h.context('figma-development');
  await h.submit();
  const payload = Object.fromEntries(h.requests[0][1].body);
  assert.equal(payload.enquiry_page, 'https://qbattersby.com/agency-wordpress-development/');
  assert.equal(payload.enquiry_context, 'figma-development');
  assert.equal(payload.found_you_through, 'www.google.com');
  assert.equal(payload.reference, 'QB-TESTTEST');
  assert.equal(payload.subject, undefined);
  assert.equal(payload.from_name, undefined);
  assert.equal(payload.project_type, 'A website');
  assert.equal(sent, 1);
});

test('a failed message never links the visitor to an enquiry', async () => {
  const h = harness({ fetchResponse: async () => ({ ok: false, json: async () => ({ success: false }) }) });
  let sent = 0;
  h.window.QBVisitor = { details: () => ({}), sent: () => { sent += 1; } };
  await h.submit();
  assert.equal(sent, 0);
});

test('starting the form is counted once, without what was typed', () => {
  const h = harness();
  h.type();
  h.type();
  assert.deepEqual(JSON.parse(JSON.stringify(h.window.dataLayer)), [{ event: 'contact_intent', contact_method: 'form_started', enquiry_context: 'generic' }]);
  const local = harness({ hostname: 'qb-current.test' });
  local.type();
  assert.equal(local.window.dataLayer.length, 0);
});

test('the service follows the button until the visitor picks one', () => {
  const h = harness();
  h.context('business-website');
  assert.equal(h.select.value, 'A new website or redesign');
  assert.equal(h.priceNote.hidden, false);
  h.context('custom-software');
  assert.equal(h.select.value, 'Custom software or a business tool');
  assert.equal(h.priceNote.hidden, true);
  h.choose('Something else');
  h.context('business-website');
  assert.equal(h.select.value, 'Something else');
});

test('a form on the page uses its own context', async () => {
  const h = harness({ formContext: 'wordpress-support' });
  h.context('generic');
  assert.equal(h.select.value, 'WordPress fixes or maintenance');
  await h.submit();
  assert.equal(h.window.dataLayer[0].enquiry_context, 'wordpress-support');
});

test('optional visitor tracking cannot block delivery or the receipt', async () => {
  const h = harness();
  function blocked() { throw new Error('Visitor storage unavailable'); }
  h.window.QBVisitor = { details: blocked, sent: blocked };
  h.window.dataLayer = { push: blocked };
  h.type();
  await h.submit();
  assert.equal(h.requests.length, 1);
  assert.equal(h.status.dataset.state, 'success');
  assert.deepEqual(h.navigations, ['/thank-you.html']);
});

test('form values survive URL encoding without leaking legacy provider fields', async () => {
  const h = harness();
  Object.assign(h.fields, {
    name: '  Bea D’Arcy  ', email: '  person+site@example.com ', message: '  A&B + 2% = café\nSecond line  ',
    current_website: 'https://example.org/a?b=c&d=e', budget_range: '$5,000–$10,000',
    access_key: 'obsolete', subject: 'obsolete', from_name: 'obsolete', redirect: 'https://example.org'
  });
  h.window.QBVisitor = {
    details: () => ({ came_back_through: undefined, number_of_visits: 2, device: 'Phone' }),
    sent() {}
  };
  await h.submit();
  const request = new Request(endpoint, h.requests[0][1]);
  assert.match(request.headers.get('Content-Type'), /^application\/x-www-form-urlencoded/i);
  const data = Object.fromEntries(new URLSearchParams(await request.text()));
  assert.equal(data.name, h.fields.name.trim());
  assert.equal(data.message, h.fields.message.trim());
  assert.equal(data.email, h.fields.email.trim());
  assert.equal(data.current_website, h.fields.current_website);
  assert.equal(data.budget_range, h.fields.budget_range);
  assert.equal(data.number_of_visits, '2');
  assert.equal(data.device, 'Phone');
  for (const field of ['access_key', 'subject', 'from_name', 'redirect', 'came_back_through']) {
    assert.equal(data[field], undefined, field);
  }
});

test('every published form has an email fallback, privacy link and canonical source and context', async () => {
  const { routes, O } = await import('../tools/seo.mjs');
  const pages = routes.filter(route => route !== '/privacy/');
  assert.equal(pages.length, 21);
  const privacy = fs.readFileSync(path.join(__dirname, '../privacy/index.html'), 'utf8');
  assert.match(privacy, /Google reCAPTCHA/);
  for (const policy of ['privacy', 'terms']) {
    assert.ok(privacy.includes('href="https://policies.google.com/' + policy + '"'));
  }
  for (const route of pages) {
    const html = fs.readFileSync(path.join(__dirname, '..', route, 'index.html'), 'utf8');
    const forms = html.match(/<form\b[^>]*data-enquiry-form[^>]*>[\s\S]*?<\/form>/g);
    assert.equal(forms?.length, 1, route);
    const form = forms[0];
    assert.ok(form.includes('action="' + endpoint + '" method="POST"'), route);
    assert.match(form, /^<form[^>]* hidden>/, route);
    assert.match(html, /<noscript>[^]*?href="mailto:quinn@battersby.ca"[^]*?<\/noscript>/, route);
    assert.ok(form.includes('href="/privacy/"'), route);
    assert.doesNotMatch(html, /protected by reCAPTCHA|policies\.google\.com/, route);
    assert.doesNotMatch(html, /recaptcha\/api\.js/, route);
    assert.ok(form.includes('name="enquiry_page" value="' + O + route + '"'), route);
    const context = form.match(/data-context="([^"]+)"/)[1];
    assert.ok(form.includes('name="enquiry_context" value="' + context + '"'), route);
    assert.doesNotMatch(form, /name="(?:access_key|subject|from_name|redirect)"/, route);
    for (const field of ['name', 'email', 'message', 'project_type', 'budget_range', 'current_website', 'botcheck']) {
      assert.ok(form.includes('name="' + field + '"'), route + ' ' + field);
    }
  }
});
