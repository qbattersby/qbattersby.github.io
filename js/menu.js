// The menu on phones. A wave washes up over the page and leaves the lake filling the screen, with the links on it.
// It sits outside the part of the page that changes, so it can drain away while the next page arrives.
(() => {
  const b = document.querySelector('.burger'), m = document.getElementById('menu'); if (!b || !m) return;
  const root = document.documentElement, lake = document.querySelector('[data-lake]'), foam = m.previousElementSibling, reduce = matchMedia('(prefers-reduced-motion: reduce)'), wide = matchMedia('(min-width: 701px)');
  const calm = () => reduce.matches || root.classList.contains('is-still') || !m.animate; let open = false, runs = [], last = scrollY;
  // The outline of the water at one moment: a wavy top edge, then straight down to the bottom corners.
  const water = (y, lean, swell) => { const p = []; for (let i = 0; i <= 18; i++) { const x = i / 18; p.push(`${(x * 100).toFixed(1)}% ${(y + Math.sin(x * 6.6 + lean) * swell + Math.sin(x * 11 - lean * 1.4) * swell * .35).toFixed(2)}%`); } return `polygon(${p.join()},100% 112%,0% 112%)`; };
  const tide = (up, turn, swell) => Array.from({ length: 13 }, (_, i) => { const k = i / 12, e = up ? 1 - (1 - k) ** 3 : k * k * (3 - 2 * k), y = up ? 108 - 118 * e : -10 + 118 * e; return { clipPath: water(y, turn + k * 3.4, swell * Math.sin(Math.PI * (.12 + .76 * k))) }; });
  const settle = () => { runs.forEach(a => a.cancel()); runs = []; foam.hidden = true; root.classList.toggle('menu-full', open); if (!open) { m.hidden = true; root.classList.remove('menu-up'); document.dispatchEvent(new CustomEvent('menu', { detail: 'gone' })); } };
  // Which page this is, and which kind of enquiry it starts, come from the page's own header.
  const sync = () => { const from = [...document.querySelectorAll('.top nav a')], to = [...m.querySelectorAll('[data-link]')]; to.forEach((x, i) => { const s = from[i]; if (!s) return; s.hasAttribute('aria-current') ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current'); if (s.dataset.enquiryContext) x.dataset.enquiryContext = s.dataset.enquiryContext; }); };
  const set = (v, { focus = true, now = false } = {}) => {
    if (v === open) return; open = v; runs.forEach(a => a.cancel()); runs = []; root.classList.remove('menu-full');
    if (v) { sync(); m.hidden = false; m.scrollTop = 0; root.classList.add('menu-up'); void m.offsetWidth; }
    root.classList.toggle('menu-open', v); b.classList.remove('is-away'); b.setAttribute('aria-expanded', v); b.setAttribute('aria-label', v ? 'Close menu' : 'Menu');
    document.querySelectorAll('.skip,.sound,#main,.foot').forEach(x => { x.inert = v; }); if (focus) b.focus({ preventScroll: true });
    document.dispatchEvent(new CustomEvent('menu', { detail: v ? 'open' : 'close' }));
    if (now || calm()) return settle();
    foam.hidden = false; const o = { duration: v ? 880 : 620, fill: 'both' }, main = tide(v, 0, 5);
    runs = [m.animate(main, { ...o, delay: v ? 90 : 0 }), lake.animate(main, { ...o, delay: v ? 90 : 0 }), foam.animate(tide(v, 1.5, 6.5), { ...o, delay: v ? 0 : 80 })];
    const mine = runs; Promise.all(mine.map(a => a.finished)).then(() => mine === runs && settle(), () => {});
  };
  b.addEventListener('click', () => set(!open));
  // Close first, so the page underneath can move, then let the link do its usual job.
  m.addEventListener('click', e => { const a = e.target.closest('a'); if (a && !a.target && !/^(mailto|tel):/.test(a.getAttribute('href'))) set(false, { focus: false }); });
  document.addEventListener('keydown', e => { if (open && e.key === 'Escape') { e.preventDefault(); set(false); } });
  document.addEventListener('page:leave', () => set(false, { focus: false }));
  document.addEventListener('page:enter', () => b.classList.remove('is-away'));
  wide.addEventListener('change', () => set(false, { focus: false, now: true }));
  // Out of the way while reading down the page, back as soon as someone scrolls up.
  addEventListener('scroll', () => { if (open) return; const y = Math.max(0, scrollY); if (Math.abs(y - last) < 6) return; b.classList.toggle('is-away', y > last && y > 40 && b !== document.activeElement); b.classList.toggle('is-over', y > 60); last = y; }, { passive: true });
})();
