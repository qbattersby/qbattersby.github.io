// One renderer draws every graphic, only while it can be seen, and copies each frame into the page.
import { makeRenderer, fonts } from './kit.js';
import { hero, edit, whirl } from './scenes.js';
const make = { hero, edit, whirl }, reduce = matchMedia('(prefers-reduced-motion: reduce)');
export async function start(figs) {
  await fonts(); await new Promise(r => setTimeout(r, 16)); let k; try { k = makeRenderer(); } catch { return; }
  const { r, env } = k, item = el => ({ el, kind: el.dataset.art, cv: el.querySelector('canvas'), t: 0, on: false, play: !reduce.matches, m: { x: 0, y: 0 } }), items = figs.map(item), kept = {};
  // Building a scene is split into steps so the page never freezes, and shaders compile before the first frame.
  const rest = () => new Promise(r => setTimeout(r, 16)); let queue = Promise.resolve();
  const piece = async g => { for (;;) { const t = performance.now(); let x; do { x = g.next(); if (x.done) return x.value; } while (performance.now() - t < 4); await rest(); } };
  const build = it => { if (it.started) return; it.started = true; queue = queue.then(async () => { await rest(); let s = kept[it.kind]; if (!s) { s = await piece(make[it.kind](env)); await rest(); s.resize(800, 600); s.update(0, it.m, r); try { await r.compileAsync(s.scene, s.camera); } catch {} kept[it.kind] = s; await rest(); } it.ctx = it.cv.getContext('2d'); it.s = s; it.dirty = true; kick(); }); };
  const frame = it => { const b = it.cv.getBoundingClientRect(), f = it.el.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, innerWidth < 700 ? 1.75 : 2) * (it.q || 1), w = Math.round(b.width * dpr), h = Math.round(b.height * dpr); if (!w || !h) return; if (it.w !== w || it.h !== h) { it.w = it.cv.width = w; it.h = it.cv.height = h; it.s.resize(f.width, f.height); it.s.camera.setViewOffset(f.width, f.height, b.left - f.left, b.top - f.top, b.width, b.height); } if (r.domElement.width < w || r.domElement.height < h) r.setSize(Math.max(w, r.domElement.width), Math.max(h, r.domElement.height), false); it.s.update(it.t, it.m, r); r.setRenderTarget(null); r.setViewport(0, 0, w, h); r.setScissor(0, 0, w, h); r.setScissorTest(true); r.clear(); r.render(it.s.scene, it.s.camera); it.ctx.clearRect(0, 0, w, h); it.ctx.drawImage(r.domElement, 0, r.domElement.height - h, w, h, 0, 0, w, h); if (!it.shown) { it.shown = true; it.el.classList.add('is-live'); } it.el.dispatchEvent(new CustomEvent('art:frame', { detail: { t: it.t, marks: it.s.marks, duration: it.s.duration } })); };
  let raf = 0, last = 0, slow = 0; const loop = n => { raf = 0; const dt = Math.min(.05, Math.max(0, (n - last) / 1000)); if (last && n - last > 30 && n - last < 200) slow++; else slow = Math.max(0, slow - .5); last = n; let any = false; for (const it of items) if (it.on && it.s) { if (slow > 40 && (it.q || 1) > .6 && it.t % it.s.duration < .12) { it.q = (it.q || 1) * .8; slow = 0; } if (it.play || it.dirty) { frame(it); if (it.play) it.t += dt; it.dirty = false; } any = any || it.play; } if (any && !document.hidden) raf = requestAnimationFrame(loop); else last = 0; };
  const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
  r.setSize(16, 16, false); const io = new IntersectionObserver(es => { es.forEach(e => { const it = items.find(i => i.cv === e.target); it.on = e.isIntersecting; it.dirty = true; }); kick(); }, { rootMargin: '0px' });
  const near = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && build(items.find(i => i.cv === e.target))), { rootMargin: '700px' });
  const watch = it => { io.observe(it.cv); near.observe(it.cv);
    it.el.addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; const b = it.el.getBoundingClientRect(); it.m.x = (e.clientX - b.left) / b.width * 2 - 1; it.m.y = (e.clientY - b.top) / b.height * 2 - 1; }); it.el.addEventListener('pointerleave', () => { it.m.x = it.m.y = 0; });
    it.el.addEventListener('art:seek', e => { it.t = e.detail; it.dirty = true; kick(); }); }; items.forEach(watch);
  // Another page has arrived: let go of the graphics that left and pick up the new ones. Finished scenes are kept and reused.
  const playing = () => !reduce.matches && !document.documentElement.classList.contains('is-still');
  const scan = () => { for (let i = items.length; i--;) if (!items[i].cv.isConnected) { io.unobserve(items[i].cv); near.unobserve(items[i].cv); items.splice(i, 1); } document.querySelectorAll('[data-art]').forEach(el => { if (items.some(i => i.el === el)) return; const it = item(el); it.play = playing(); items.push(it); watch(it); }); };
  const all = v => { items.forEach(i => { i.play = v; }); kick(); }; all(!reduce.matches && !document.documentElement.classList.contains('is-still')); addEventListener('motion', e => all(e.detail));
  addEventListener('resize', () => { items.forEach(i => { i.dirty = true; }); kick(); }); document.addEventListener('visibilitychange', () => document.hidden || kick());
  window.__art = { items, frame }; window.QBArt = { scan }; scan();
}
const figs = [...document.querySelectorAll('[data-art]')]; start(figs);
