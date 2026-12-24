// The portrait in About. Quinn ducks below the edge in a shirt, peeks back over it, then springs up in a hoodie, and later
// goes back again. It runs only while it's on screen, stops with the "Pause motion" switch, and a click swaps it any time.
// People who ask for less movement get the shirt, and a click changes the picture without the jump.
(() => {
  const quiet = matchMedia('(prefers-reduced-motion: reduce)'), still = () => quiet.matches || document.documentElement.classList.contains('is-still');
  const say = (kind, by) => document.dispatchEvent(new CustomEvent('portrait', { detail: { kind, by } }));
  const at = (y, sx = 1, sy = 1, r = 0) => `translateY(${y}%) scale(${sx},${sy}) rotate(${r}deg)`, below = at(106);
  let current;
  const setup = box => {
    const [shirt, hoodie] = box.querySelectorAll('img'), btn = box.querySelector('button'); let up = shirt, busy = false, near = false, timer, turns = 0;
    const move = (el, frames, duration, easing = 'linear') => { const a = el.animate(frames, { duration, easing, fill: 'both' }); return a.finished.then(() => a, () => a); };
    const name = () => { btn.setAttribute('aria-label', up === shirt ? 'Swap my shirt for a hoodie' : 'Change back into my shirt'); };
    const place = () => [shirt, hoodie].forEach(i => { i.getAnimations().forEach(a => a.cancel()); i.style.visibility = i === up ? 'visible' : 'hidden'; });
    const later = ms => { clearTimeout(timer); if (near && !still() && !document.hidden) timer = setTimeout(() => swap(false), ms); };
    const swap = async asked => {
      if (busy) return; clearTimeout(timer); const from = up, to = up === shirt ? hoodie : shirt; busy = true;
      try { to.loading = 'eager'; await to.decode(); } catch { busy = false; return; }
      if (!still()) {
        const loud = asked || turns < 2; turns++;
        if (loud) say('duck');
        await move(from, [{ transform: at(0), easing: 'cubic-bezier(.3,0,.4,1)' }, { transform: at(0, .985, 1.035), offset: .32, easing: 'cubic-bezier(.6,0,.9,.5)' }, { transform: below }], 430);
        from.style.visibility = 'hidden'; to.style.visibility = 'visible';
        if (to === hoodie) {
          // Eyes first.
          await move(to, [{ transform: below, easing: 'cubic-bezier(.2,.7,.2,1)' }, { transform: at(54, 1, 1, -2.5), offset: .42 }, { transform: at(54, 1, 1, -2.5), offset: .58, easing: 'cubic-bezier(.5,0,.3,1)' }, { transform: at(54, 1, 1, 2.5), offset: .78 }, { transform: at(54, 1, 1, 2.5), offset: .9, easing: 'ease-in' }, { transform: at(61, 1.02, .98) }], 1500);
          if (loud) say('pop'); box.classList.add('is-pop');
          await move(to, [{ transform: at(61, 1.02, .98), easing: 'cubic-bezier(.15,.7,.3,1)' }, { transform: at(0, .97, 1.065), offset: .42, easing: 'ease-in-out' }, { transform: at(0, 1.02, .972), offset: .64, easing: 'ease-in-out' }, { transform: at(0, .995, 1.012), offset: .82, easing: 'ease-in-out' }, { transform: at(0) }], 820);
        } else {
          if (loud) say('rise');
          await move(to, [{ transform: below, easing: 'cubic-bezier(.2,.75,.25,1)' }, { transform: at(0, .992, 1.018), offset: .72, easing: 'ease-in-out' }, { transform: at(0) }], 820);
        }
        box.classList.remove('is-pop');
      }
      up = to; busy = false; place(); name(); later(up === hoodie ? 4200 : 5200);
    };
    btn.addEventListener('click', () => swap(true)); btn.hidden = false; name(); place();
    const io = new IntersectionObserver(([e]) => { near = e.isIntersecting; near ? later(1600) : clearTimeout(timer); }, { threshold: .55 }); io.observe(box);
    return { box, later, stop() { clearTimeout(timer); io.disconnect(); near = false; } };
  };
  const scan = () => { const box = document.querySelector('[data-portrait]'); if (current?.box === box) return; current?.stop(); current = box && Element.prototype.animate ? setup(box) : undefined; };
  addEventListener('motion', () => current?.later(900)); document.addEventListener('visibilitychange', () => current?.later(1600));
  document.addEventListener('page:done', scan); scan();
})();
