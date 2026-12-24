// Remembers this visitor's own path through the site, in their browser. It leaves the browser only if they send
// the enquiry form, when it goes with their message. Nothing here holds a name, an email address or a message.
(function () {
  'use strict';
  if (['qbattersby.com', 'www.qbattersby.com'].indexOf(window.location.hostname.toLowerCase()) === -1) return;

  var KEY = 'qbVisitor', DAY = 86400000, PAGES = 40;
  var now = Date.now(), visitor = null, page = null, shown = 0;
  // Browsers can ask sites not to track. Then nothing is stored.
  if (window.navigator.globalPrivacyControl || window.navigator.doNotTrack === '1') {
    try { window.localStorage.removeItem(KEY); } catch (error) { /* Storage is off. */ }
    return;
  }
  try { visitor = JSON.parse(window.localStorage.getItem(KEY)); } catch (error) { visitor = null; }
  if (!visitor || !Array.isArray(visitor.pages) || now - visitor.last > 90 * DAY) visitor = { first: now, last: 0, visits: 0, pages: [] };

  function save() {
    visitor.last = Date.now();
    try { window.localStorage.setItem(KEY, JSON.stringify(visitor)); } catch (error) { /* Storage is off or full. */ }
  }

  // A visit ends after 30 minutes away. The first source is kept, and so is the one that brought them back.
  if (now - visitor.last > 30 * 60000) {
    var source = 'typed the address or unknown', query = new URLSearchParams(window.location.search);
    try {
      var from = document.referrer ? new URL(document.referrer).hostname : '';
      if (from && from !== window.location.hostname) source = from;
    } catch (error) { /* An unreadable referrer counts as unknown. */ }
    var campaign = ['utm_source', 'utm_medium', 'utm_campaign'].map(function (name) { return (query.get(name) || '').slice(0, 60); }).filter(Boolean).join(' / ');
    if (campaign) source += ' (campaign: ' + campaign + ')';
    visitor.visits += 1;
    visitor.source = visitor.source || source;
    visitor.latest = source;
  }

  // Time counts only while the page is on screen.
  function pauseClock() {
    if (page && shown) page[1] += Math.round((Date.now() - shown) / 1000);
    shown = 0;
    save();
  }
  function startClock() { if (document.visibilityState !== 'hidden' && !shown) shown = Date.now(); }
  function enter() {
    pauseClock();
    page = [window.location.pathname, 0, visitor.visits];
    visitor.pages.push(page);
    visitor.pages = visitor.pages.slice(-PAGES);
    startClock();
    save();
  }

  function time(seconds) { return seconds < 60 ? seconds + 's' : Math.floor(seconds / 60) + 'm ' + (seconds % 60) + 's'; }
  function date(value) { return new Date(value).toLocaleDateString('en-CA', { year: 'numeric', month: 'short', day: 'numeric' }); }

  function reference() {
    if (!visitor.reference) {
      var letters = 'ABCDEFGHJKMNPQRSTVWXYZ23456789', random = window.crypto.getRandomValues(new Uint8Array(8));
      visitor.reference = 'QB-' + Array.prototype.map.call(random, function (n) { return letters[n % letters.length]; }).join('');
    }
    return visitor.reference;
  }

  window.QBVisitor = {
    // What arrives with an enquiry, in the order it reads best in an email.
    details: function () {
      pauseClock();
      startClock();
      var zone = '';
      try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (error) { /* Not available. */ }
      var visit = 0;
      return {
        reference: reference(),
        found_you_through: visitor.source,
        came_back_through: visitor.visits > 1 ? visitor.latest : undefined,
        first_visit: date(visitor.first),
        number_of_visits: visitor.visits,
        time_on_site: time(visitor.pages.reduce(function (sum, item) { return sum + item[1]; }, 0)),
        pages_viewed: visitor.pages.map(function (item) {
          var start = item[2] !== visit ? (visit = item[2], 'Visit ' + visit + ': ') : '';
          return start + item[0] + ' (' + time(item[1]) + ')';
        }).join('\n'),
        device: (window.innerWidth < 700 ? 'Phone' : window.innerWidth < 1100 ? 'Tablet or small window' : 'Computer') + (zone ? ', ' + zone : '')
      };
    },
    // After an enquiry is confirmed, Google Analytics gets the reference and nothing else.
    // The email carries the same reference, so only Quinn can match the two.
    sent: function () {
      visitor.sent = Date.now();
      save();
      link();
    }
  };

  function tell() { window.dataLayer.push(arguments); }
  function link() {
    window.dataLayer = window.dataLayer || [];
    tell('set', { user_id: reference() });
  }
  if (visitor.sent) link();

  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') pauseClock(); else startClock(); });
  window.addEventListener('pagehide', pauseClock);
  document.addEventListener('page:enter', enter);
  enter();
}());
