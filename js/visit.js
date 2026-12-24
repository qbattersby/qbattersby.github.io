// Moves between pages without starting over. The next page is fetched and laid over the lake while the sound,
// the water and the lighthouse carry on. Anything unusual falls back to an ordinary page load.
(() => {
  if (!window.fetch || !window.DOMParser || !Element.prototype.animate) return;
  const root = document.documentElement, reduce = matchMedia('(prefers-reduced-motion: reduce)'), pages = new Map(), spots = new Map();
  const sign = d => [...d.querySelectorAll('link[rel=stylesheet],script[defer]')].map(x => (x.getAttribute('href') || x.getAttribute('src')) + (x.dataset.sound || '')).sort().join();
  const tell = n => document.dispatchEvent(new CustomEvent(n)), newKey = () => Math.random().toString(36).slice(2), still = () => reduce.matches || root.classList.contains('is-still');
  let mine, at = location.pathname, key = history.state?.k || newKey(), trip = 0, tidy = null, moving = false, soft = false;
  const say = document.createElement('p'); say.className = 'sr'; say.setAttribute('role', 'status'); document.querySelector('.skip').after(say);
  history.replaceState({ ...history.state, k: key }, '');

  const get = path => {
    if (!pages.has(path)) pages.set(path, fetch(path, { credentials: 'same-origin' }).then(r => { if (!r.ok || r.redirected || !/html/.test(r.headers.get('content-type'))) throw 0; return r.text(); }).catch(e => { pages.delete(path); throw e; }));
    return pages.get(path);
  };
  const HEAD = 'title,meta[name]:not([name=viewport],[name=theme-color]),meta[property],link[rel=canonical],link[rel=alternate],script[type="application/ld+json"]';
  const local = a => { if (!a || a.target || a.hasAttribute('download')) return null; const u = new URL(a.href, location); return u.origin === location.origin && (u.pathname.endsWith('/') || u.pathname.endsWith('.html')) ? u : null; };

  // The project picture someone clicked travels to the top of its case study.
  const fly = (img, from, target) => {
    const to = target.getBoundingClientRect(); if (!from.width || from.bottom < 0 || from.top > innerHeight || to.top > innerHeight * 1.1 || !to.width) return null;
    const f = document.createElement('div'), s = from.width / to.width, cut = Math.max(0, to.height - from.height / s), pic = img.cloneNode(); f.className = 'fly'; pic.removeAttribute('loading'); pic.alt = '';
    f.style.cssText = `left:${to.left}px;top:${to.top}px;width:${to.width}px;height:${to.height}px`; f.append(pic); const own = target.querySelector('img'); if (own) { const o = own.cloneNode(); o.alt = ''; o.onload = () => o.decode().then(() => f.append(o), () => {}); } document.body.append(f); target.style.visibility = 'hidden';
    const a = f.animate([{ transform: `translate(${from.left - to.left}px,${from.top - to.top}px) scale(${s})`, clipPath: `inset(0 0 ${cut}px 0)` }, { transform: 'none', clipPath: 'inset(0 0 0 0)' }], { duration: 950, easing: 'cubic-bezier(.6,0,.12,1)', fill: 'both' });
    const land = () => { target.style.visibility = ''; }, end = a.finished.then(() => { land(); return f.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: 'both' }).finished; });
    return { end, drop: () => { land(); f.remove(); } };
  };

  const go = async (url, { push = true, y = 0, img = null, from = null } = {}) => {
    const n = ++trip, leave = () => { push ? location.assign(url.href) : location.reload(); }; let doc;
    const slow = setTimeout(() => root.classList.add('is-going'), 180);
    try { doc = new DOMParser().parseFromString(await get(url.pathname), 'text/html'); } catch { if (n === trip) leave(); return; } finally { clearTimeout(slow); root.classList.remove('is-going'); }
    if (n !== trip) return; const fresh = doc.getElementById('main'); if (!fresh || sign(doc) !== mine) return leave();
    tidy?.(); moving = true; const calm = still(), old = document.getElementById('main'), next = document.importNode(fresh, true), top = scrollY, was = [document.body.className, document.body.getAttribute('style') || ''];
    if (from && img) from = img.getBoundingClientRect();
    tell('page:leave');
    if (push) { if (!soft) { soft = true; history.scrollRestoration = 'manual'; } spots.set(key, top); key = newKey(); }
    document.head.querySelectorAll(HEAD).forEach(x => x.remove()); doc.head.querySelectorAll(HEAD).forEach(x => document.head.append(document.importNode(x, true)));
    if (push) history.pushState({ k: key }, '', url); at = url.pathname;
    document.body.className = doc.body.className; doc.body.hasAttribute('style') ? document.body.setAttribute('style', doc.body.getAttribute('style')) : document.body.removeAttribute('style');
    old.replaceWith(next); next.tabIndex = -1;
    const aim = () => { if (spot) scrollTo({ top: spot.getBoundingClientRect().top - next.getBoundingClientRect().top + next.offsetTop - 32, behavior: 'instant' }); };
    const spot = url.hash && push ? document.getElementById(decodeURIComponent(url.hash.slice(1))) : null; if (spot) y = spot.getBoundingClientRect().top + scrollY - 32;
    scrollTo({ top: y, behavior: 'instant' }); (spot && spot.matches('a,button,input') ? spot : next).focus({ preventScroll: true }); say.textContent = document.title.split('|')[0].trim();
    tell('page:enter');
    // Parts of the page change height as it arrives. Stay on the right spot until it settles or someone takes over.
    if (spot) { aim(); const hold = new ResizeObserver(aim), touch = ['wheel', 'touchstart', 'pointerdown', 'keydown'], drop = () => { hold.disconnect(); touch.forEach(k => removeEventListener(k, drop, true)); document.removeEventListener('page:leave', drop); }; hold.observe(next); touch.forEach(k => addEventListener(k, drop, { capture: true, passive: true })); document.addEventListener('page:leave', drop); setTimeout(drop, 4000); }
    let gone, flight, parts = [];
    const finish = () => { if (tidy !== finish) return; tidy = null; parts.forEach(a => a.cancel()); gone?.remove(); flight?.drop(); moving = false; tell('page:done'); };
    tidy = finish; if (calm) return finish();
    // The old page sinks out of sight as the new one rises from the water.
    gone = document.createElement('div'); gone.className = 'leaving ' + was[0]; gone.style.cssText = '--c:var(--blue);--ca:var(--sun);' + was[1]; gone.inert = true; gone.setAttribute('aria-hidden', 'true'); old.removeAttribute('id'); old.querySelectorAll('[id]').forEach(x => x.removeAttribute('id')); old.style.marginTop = -top + 'px'; gone.append(old); next.before(gone);
    const cover = from && next.querySelector('.cover__pic'); if (cover) flight = fly(img, from, cover);
    parts = [gone.animate([{ transform: 'none', opacity: 1 }, { transform: 'translate3d(0,-4vh,0) scale(.94)', opacity: 0 }], { duration: 620, easing: 'cubic-bezier(.45,0,.75,.35)', fill: 'both' }),
      next.animate([{ transform: 'translate3d(0,104vh,0)' }, { transform: 'none' }], { duration: 1050, delay: 120, easing: 'cubic-bezier(.16,.84,.24,1)', fill: 'backwards' })];
    Promise.allSettled([...parts.map(a => a.finished), flight?.end]).then(finish);
  };

  document.addEventListener('click', e => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest?.('a[href]'), u = local(a); if (!u) return;
    if (u.pathname === at) { if (!u.hash) { e.preventDefault(); scrollTo({ top: 0, behavior: still() ? 'auto' : 'smooth' }); } return; }
    e.preventDefault(); const img = a.closest('.card,.tile,.soft__one')?.querySelector('img'); go(u, { img, from: !!img });
  });
  // A page is usually fetched before the click lands.
  const early = e => { if (navigator.connection?.saveData) return; const u = local(e.target.closest?.('a[href]')); if (u && u.pathname !== at) get(u.pathname).catch(() => {}); };
  ['pointerover', 'focusin', 'touchstart'].forEach(n => document.addEventListener(n, early, { passive: true }));
  addEventListener('popstate', e => {
    const k = e.state?.k, u = new URL(location.href);
    if (u.pathname === at) { if (!k) { key = newKey(); history.replaceState({ k: key }, ''); } else { key = k; if (soft) scrollTo({ top: spots.get(k) || 0, behavior: 'instant' }); } return; }
    key = k || newKey(); go(u, { push: false, y: spots.get(key) || 0 });
  });
  addEventListener('scroll', () => { if (!moving) spots.set(key, scrollY); }, { passive: true });
  addEventListener('pagehide', () => { history.scrollRestoration = 'auto'; }); addEventListener('pageshow', () => { if (soft) history.scrollRestoration = 'manual'; });
  mine = sign(document); window.QBVisit = path => go(new URL(path, location));
})();
