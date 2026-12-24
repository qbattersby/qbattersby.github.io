// Homepage recordings. A still picture is on the page from the start; the film loads only when it's about to be seen,
// pauses when it leaves the screen, and has its own play and pause button. People who ask for less movement get the still.
(() => {
  const quiet = matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection && navigator.connection.saveData);
  const held = () => document.documentElement.classList.contains('is-still'), all = new Set();
  const seen = new IntersectionObserver(es => es.forEach(e => { const f = e.target.film; if (!f) return; f.near = e.isIntersecting; f.sync(); }), { threshold: .15 });
  const add = box => {
    if (box.film) return; const v = document.createElement('video'), b = document.createElement('button');
    v.muted = v.defaultMuted = v.loop = v.playsInline = true; v.preload = 'none'; v.disablePictureInPicture = true; v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1;
    [['av1', 'video/mp4; codecs="av01.0.05M.08"'], ['src', 'video/mp4']].forEach(([k, t]) => { if (!box.dataset[k]) return; const s = document.createElement('source'); s.src = box.dataset[k]; s.type = t; v.append(s); });
    b.type = 'button'; b.className = 'film__btn'; b.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z"/><path d="M8 4.500v15l12-7.500z"/></svg><span></span>';
    const label = () => { const on = !v.paused; box.classList.toggle('is-playing', on); b.lastChild.textContent = on ? 'Pause video' : 'Play video'; };
    const film = box.film = { near: false, want: !quiet && !held(), sync() { if (film.near && film.want) v.play().catch(() => label()); else v.pause(); } };
    v.addEventListener('playing', () => box.classList.add('is-ready')); ['play', 'pause', 'playing'].forEach(n => v.addEventListener(n, label));
    b.addEventListener('click', () => { film.want = v.paused; film.near = true; film.sync(); });
    box.append(v, b); label(); all.add(box); seen.observe(box);
  };
  const scan = () => { all.forEach(b => { if (!b.isConnected) { seen.unobserve(b); b.querySelector('video').pause(); all.delete(b); } }); document.querySelectorAll('[data-film]').forEach(add); };
  addEventListener('motion', e => all.forEach(b => { b.film.want = e.detail && !quiet; b.film.sync(); }));
  document.addEventListener('page:done', scan); scan();
})();
