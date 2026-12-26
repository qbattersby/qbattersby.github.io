// The 3D graphics load only when one is about to be seen. Until then a still picture stands in.
// On phones they also wait for the first scroll or tap, so the page is ready to use straight away.
(() => {
  let figs = document.querySelectorAll('[data-art]'); const c = navigator.connection; if (!window.WebGL2RenderingContext || matchMedia('(prefers-reduced-motion: reduce)').matches || (c && c.saveData)) return;
  const src = document.currentScript.src.replace(/art-loader.*/, 'art.js') + '?v=b09e630349'; let done = false;
  const load = () => { if (done) return; done = true; io.disconnect(); const s = document.createElement('script'); s.src = src; s.async = true; document.head.append(s); };
  const io = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) 'requestIdleCallback' in window ? requestIdleCallback(load, { timeout: 1500 }) : setTimeout(load, 300); }, { rootMargin: '900px' });
  const watch = () => figs.forEach(f => io.observe(f)), small = matchMedia('(max-width: 900px), (pointer: coarse)').matches;
  document.addEventListener('page:done', () => { if (done) return void window.QBArt?.scan(); io.disconnect(); figs = document.querySelectorAll('[data-art]'); figs.forEach(f => io.observe(f)); });
  if (!small) return void addEventListener('load', watch);
  const first = () => { ['scroll', 'pointerdown', 'keydown'].forEach(n => removeEventListener(n, first)); watch(); }; ['scroll', 'pointerdown', 'keydown'].forEach(n => addEventListener(n, first, { passive: true }));
})();
