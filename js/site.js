(() => {
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

  // Someone reached for a way to get in touch. Counted on the live site only. Only the page labels below
  // are ever recorded, never an address, a phone number or anything a visitor wrote.
  const live = ['qbattersby.com', 'www.qbattersby.com'].includes(window.location.hostname);
  const labels = ['generic', 'business-website', 'agency-development', 'wordpress-support', 'figma-development', 'kitchener-waterloo', 'norfolk-county', 'custom-software'];
  document.addEventListener('click', e => {
    const t = live && e.target.closest?.('[data-enquiry-context], a[href^="mailto:"], a[href^="tel:"]'); if (!t) return;
    const h = t.getAttribute('href') || '', label = t.getAttribute('data-enquiry-context');
    (window.dataLayer = window.dataLayer || []).push({ event: 'contact_intent', contact_method: h.startsWith('mailto:') ? 'email' : h.startsWith('tel:') ? 'phone' : 'form', enquiry_context: labels.includes(label) ? label : 'generic' });
  });
  // Going to the form puts the cursor in it.
  document.addEventListener('click', e => { const t = e.target.closest?.('a[href="#contact"]'), n = document.getElementById('c-name'); if (t && n) setTimeout(() => n.focus({ preventScroll: true }), 50); });
  // More projects, nine at a time.
  const more = () => { const list = document.querySelector('[data-more]'), btn = document.querySelector('[data-more-btn]');
  if (list && btn) { const step = +list.dataset.more, all = [...list.children]; let n = step; const show = () => { all.forEach((x, i) => { x.hidden = i >= n; }); btn.hidden = n >= all.length; }; show(); btn.addEventListener('click', () => { const first = all[n]; n += step; show(); (first?.querySelector('a') || first)?.focus?.(); }); } };
  // One switch for everything that moves.
  const b = document.querySelector('[data-motion]'), reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; let on = !reduce && localStorage.getItem('motion') !== 'off';
  const set = v => { on = v; document.documentElement.classList.toggle('is-still', !v); if (b) b.textContent = v ? 'Pause motion' : 'Play motion'; dispatchEvent(new CustomEvent('motion', { detail: v })); };
  if (b && !reduce) { b.hidden = false; b.addEventListener('click', () => { set(!on); try { localStorage.setItem('motion', on ? 'on' : 'off'); } catch {} }); } addEventListener('load', () => on || set(false));
  // The editing demonstration: each button jumps to that edit.
  const editing = () => { const fig = document.querySelector('.window--edit [data-art="edit"]'), steps = document.querySelector('.steps');
  if (fig && steps) { let marks; fig.addEventListener('art:frame', e => { if (!marks) { marks = e.detail.marks; steps.hidden = false; } const u = e.detail.t % e.detail.duration; let i = 0; while (i < 3 && u >= marks[i + 1]) i++; steps.style.setProperty('--p', (u - marks[i]) / (marks[i + 1] - marks[i])); [...steps.children].forEach((c, k) => { if (c.getAttribute('aria-pressed') !== String(k === i)) c.setAttribute('aria-pressed', k === i); }); }); steps.addEventListener('click', e => { const s = e.target.closest('[data-step]'); if (s && marks) fig.dispatchEvent(new CustomEvent('art:seek', { detail: marks[+s.dataset.step] + .05 })); }); } };
  const page = () => { more(); editing(); }; page(); document.addEventListener('page:enter', page);
  // Sound is on unless someone turns it off. It tries to play as soon as the page opens. Some browsers allow that,
  // most want a click, tap or key press on each fresh page first. Until then the button asks for one, and any will do.
  const src = document.querySelector('script[data-sound]')?.dataset.sound;
  if (window.AudioContext && src) {
    const KEY = 'qb-sound', btn = document.createElement('button'), touch = matchMedia('(pointer: coarse)').matches; let want = !reduce, ready, asked = false;
    try { const said = localStorage.getItem(KEY); if (said) { want = said === 'on'; asked = want; } } catch {}
    // An iPhone in Silent mode mutes web pages. Someone who pressed the sound button wants to hear it anyway, so then it plays
    // like music does. Sound that only started because the page was tapped still respects Silent mode.
    const session = loud => { const s = navigator.audioSession, t = loud ? 'playback' : 'auto'; try { if (s && s.type !== t) s.type = t; } catch {} };
    // Opened inside the tap itself, because a phone will not allow it a moment later.
    const prime = () => { session(asked); const c = window.QBAudio ||= new AudioContext(); if (c.state === 'running') return; window.QBSound?.wake ? window.QBSound.wake() : c.resume().catch(() => {}); };
    btn.type = 'button'; btn.className = 'sound'; btn.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M3.500 9.200v5.600h3.700l5 4.200V5l-5 4.200z" fill="currentColor"/><path d="M16 9.300l5 5.400M21 9.300l-5 5.400" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15.500 9a4.300 4.300 0 0 1 0 6M18.300 6.400a8 8 0 0 1 0 11.200" fill="none" stroke="currentColor" stroke-width="2"/></svg><i aria-hidden="true"><b></b><b></b><b></b><b></b></i><span></span>';
    const show = v => { if (btn.dataset.state === v) return; btn.dataset.state = v; btn.setAttribute('aria-pressed', v === 'on'); btn.lastChild.textContent = v === 'wait' ? (touch ? 'Tap for sound' : 'Click for sound') : 'Sound'; btn.title = v === 'on' ? 'Turn sound off' : 'Turn sound on'; };
    const load = () => ready ||= new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });
    const kinds = ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'], listen = v => kinds.forEach(k => window[v ? 'addEventListener' : 'removeEventListener'](k, first, { capture: true, passive: true }));
    // Asks with a tenth of a second of silence. Waking the audio system is slow, so that waits until the answer is yes.
    const allowed = () => new Audio('data:audio/wav;base64,UklGRkYDAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YSIDAACA' + 'gICA'.repeat(267)).play().then(() => true, () => false);
    const arrive = async () => { try { await load(); } catch { ready = null; return; } if (await allowed()) start(); };
    const running = () => window.QBSound?.state?.() === 'running';
    const start = async () => { if (!want) return; try { await load(); if (!want) return; await window.QBSound.set(true); if (!want) return; if (!running()) show('wait'); } catch { ready = null; show('wait'); } };
    const first = e => { if (e.target.closest?.('.sound') || (e.pointerType && e.pointerType !== 'mouse' && e.type !== 'click')) return; prime(); start(); };
    btn.addEventListener('click', () => { want = btn.dataset.state !== 'on'; try { localStorage.setItem(KEY, want ? 'on' : 'off'); } catch {} asked = want; if (want) { prime(); start(); } else { listen(false); show('off'); window.QBSound?.set(false); setTimeout(() => want || session(false), 1000); } });
    addEventListener('qb-asleep', () => { if (want) { show('wait'); listen(true); } });
    addEventListener('qb-sound', () => { if (want) { listen(false); show('on'); } });
    show(want ? 'wait' : 'off'); document.querySelector('.skip').after(btn);
    if (want) { listen(true); document.readyState === 'complete' ? arrive() : addEventListener('load', arrive); }
  }
})();
