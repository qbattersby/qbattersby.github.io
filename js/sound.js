// Sound for the site. On unless someone has turned it off, as soon as the browser allows it. Everything is made in the browser: there are no recordings.
// Waves and wind sit underneath, quiet notes follow the part of the page you are reading, and small sounds mark what moves.
(() => {
  // One chord for each part of the page, low to high, in Hz.
  const n = (...k) => k.map(x => 440 * 2 ** ((x - 69) / 12));
  const CHORDS = { open: n(50, 57, 62, 66, 69, 76), work: n(47, 54, 62, 66, 69, 73), edit: n(43, 55, 62, 66, 69, 74), whirl: n(45, 52, 62, 64, 69, 71), talk: n(43, 50, 59, 62, 69, 74), me: n(50, 57, 64, 66, 69, 78) };

  // Raw noise for the waves, the wind and the echo of the room. It is a lot of numbers, so it is written as a
  // generator and worked out in short turns while the page carries on.
  function* prepare(ac, seed = 7) {
    let s = seed; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, X = 4096, turn = 6000;
    const fill = function* (sec, rate, pink) {
      const N = rate * sec | 0, buf = ac.createBuffer(1, N, rate), d = buf.getChannelData(0), t = new Float32Array(N + X); let a = 0, b = 0, c = 0;
      for (let i = 0; i < N + X; i++) { const w = rnd() * 2 - 1; if (pink) { a = .997 * a + w * .03; b = .96 * b + w * .06; c = .7 * c + w * .2; t[i] = (a + b + c) * .9; } else t[i] = w; if (i % turn === 0) yield; }
      d.set(t.subarray(0, N)); for (let i = 0; i < X; i++) d[i] = t[i] * (i / X) + t[N + i] * (1 - i / X); yield; return buf;
    };
    const soft = yield* fill(9, 16000, true), white = yield* fill(3, ac.sampleRate, false), ir = ac.createBuffer(2, ac.sampleRate * 3.2 | 0, ac.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); let lp = 0; for (let i = 0; i < d.length; i++) { const k = i / d.length; lp += ((rnd() * 2 - 1) - lp) * (.5 - k * .42); d[i] = lp * (1 - k) ** 3.2; if (i % turn === 0) yield; } }
    return { soft, white, ir };
  }
  const drain = g => { let x; do x = g.next(); while (!x.done); return x.value; };
  const inTurns = async g => { for (;;) { const t = performance.now(); let x; do { x = g.next(); if (x.done) return x.value; } while (performance.now() - t < 5); await new Promise(r => setTimeout(r, 0)); } };

  function build(ac, seed = 7, raw, small) {
    let s = seed; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, now = () => ac.currentTime;
    const G = (v, to) => { const g = ac.createGain(); g.gain.value = v; if (to) g.connect(to); return g; };
    const F = (type, f, to, q = .7) => { const b = ac.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; b.connect(to); return b; };
    const limit = ac.createDynamicsCompressor(); limit.threshold.value = -14; limit.ratio.value = 6; limit.attack.value = .004; limit.release.value = .25; limit.connect(ac.destination);
    // A phone's speaker has no bass, so the sound is brightened there to be heard.
    let out = limit; if (small) { const up = G(1.25, limit), sh = F('highshelf', 650, up); sh.gain.value = 8; out = F('highpass', 130, sh); }
    const master = G(0, out);
    const { soft, white, ir } = raw || drain(prepare(ac, seed));
    // a small, dark room
    const room = ac.createConvolver(); room.buffer = ir; const wet = G(.5, master); room.connect(wet);
    // waves: two layers that swell at different speeds, with a little hiss at the top of each swell
    const loop = (buf, to, rate = 1) => { const x = ac.createBufferSource(); x.buffer = buf; x.loop = true; x.playbackRate.value = rate; x.connect(to); x.start(0, rnd() * 2); return x; };
    const sway = (param, base, depth, hz) => { param.value = base; const o = ac.createOscillator(), g = G(depth); o.frequency.value = hz; o.connect(g); g.connect(param); o.start(); };
    const lake = G(.5, master);
    [[520, .16, .1, .083, 1], [900, .09, .07, .119, .8]].forEach(([f, base, d, hz, r]) => { const g = G(base, lake); sway(g.gain, base, d, hz); const lp = F('lowpass', f, g); sway(lp.frequency, f, f * .4, hz); loop(soft, lp, r); });
    { const g = G(.007, lake); sway(g.gain, .007, .006, .083); loop(white, F('bandpass', 3400, g, .5)); }
    const wind = G(.02, lake), wf = F('bandpass', 420, wind, 1.6); sway(wf.frequency, 420, 160, .05); loop(soft, wf, .6);
    // a quiet pad that moves between chords
    const padLow = F('lowpass', 620, G(.5, master)), padSend = G(.5, room); padLow.connect(padSend);
    const voices = Array.from({ length: 4 }, (_, i) => { const g = G([.05, .04, .032, .026][i], padLow); sway(g.gain, g.gain.value, g.gain.value * .35, .04 + i * .017); return [-4, 4].map(c => { const o = ac.createOscillator(); o.type = i < 2 ? 'triangle' : 'sine'; o.detune.value = c; o.frequency.value = CHORDS.open[i]; o.connect(g); o.start(); return o; }); });
    let chord = CHORDS.open;
    const mood = (k, t = now()) => { if (!CHORDS[k] || CHORDS[k] === chord) return; chord = CHORDS[k]; voices.forEach((v, i) => v.forEach(o => o.frequency.setTargetAtTime(chord[i], t + i * .18, .7))); };
    // a soft felt note
    const note = (f, t = now(), vol = .09, pan = 0) => { const p = ac.createStereoPanner ? ac.createStereoPanner() : G(1); if (p.pan) p.pan.value = pan; p.connect(master); p.connect(room); [[1, 1, 2.6], [2.001, .26, 1.3], [3.01, .07, .5]].forEach(([m, v, len]) => { const o = ac.createOscillator(), g = G(0, p); o.frequency.value = f * m; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol * v, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g); o.start(t); o.stop(t + len + .05); }); };
    let next = 0; const notes = until => { if (next < now()) next = now() + 1.2; while (next < until) { const i = 2 + (rnd() * 4 | 0), f = chord[Math.min(i, 5)] * (rnd() < .3 ? 2 : 1); note(f, next, .035 + rnd() * .03, rnd() * 1.2 - .6); if (rnd() < .35) note(chord[2 + (rnd() * 3 | 0)], next + .32 + rnd() * .3, .03, rnd() * 1.2 - .6); next += 3.2 + rnd() * 4.8; } };
    // short sounds for touch and movement
    const brush = (t, len, from, to, vol, q = .9) => { const x = ac.createBufferSource(), g = G(0, master), f = F('bandpass', from, g, q); g.connect(G(.25, room)); x.buffer = white; f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + len * .35); g.gain.linearRampToValueAtTime(0, t + len); x.connect(f); x.start(t, rnd() * 1.5); x.stop(t + len + .02); };
    const tap = (t, f, vol, len = .06) => { const o = ac.createOscillator(), g = G(0, master); o.frequency.setValueAtTime(f * 1.6, t); o.frequency.exponentialRampToValueAtTime(f, t + .02); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .002); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g); o.start(t); o.stop(t + len + .02); };
    const fx = {
      press: (t = now()) => { tap(t, 420, .11); tap(t + .045, 640, .05, .05); },
      key: (t = now()) => { tap(t, 900 + rnd() * 500, .028, .03); brush(t, .025, 3200, 2400, .035); },
      lift: (t = now()) => { brush(t, 1.5, 300, 1500, .05); note(chord[3], t + .5, .04); },
      settle: (t = now()) => { brush(t, 1.1, 1300, 280, .045); tap(t + 1.05, 150, .13, .16); note(chord[2], t + 1.05, .05); },
      slide: (t = now()) => { brush(t, .7, 500, 1700, .055); tap(t + .66, 190, .1, .12); },
      flick: (t = now(), v = 1) => { brush(t, .09 + rnd() * .08, 1500 + rnd() * 1800, 700 + rnd() * 600, .05 * v, 1.4); if (rnd() < .3) tap(t, 500 + rnd() * 700, .025 * v, .04); },
      place: (t = now()) => { tap(t, 210 + rnd() * 120, .1, .09); brush(t, .05, 2200, 900, .04); },
      done: (t = now()) => { tap(t, 130, .14, .25); [2, 3, 4, 5].forEach((i, k) => note(chord[i], t + k * .11, .055, k * .3 - .45)); },
    };
    // the whirlwind: gusts that circle the listener, rising in pitch as everything spins faster
    let vortex; const swirl = (level, speed, t = now()) => {
      if (!vortex) { if (level < .01) return; const out = G(0, master); out.connect(G(.3, room)); const spin = ac.createOscillator(); spin.frequency.value = .3; spin.start(); const arms = [[1, 1], [-1, 1.7]].map(([side, k]) => { const pan = ac.createStereoPanner ? ac.createStereoPanner() : G(1), near = G(.6, pan), f = F('bandpass', 400 * k, near, 1.5); pan.connect(out); const w = G(side * .85), n = G(side * .3); spin.connect(w); spin.connect(n); if (pan.pan) w.connect(pan.pan); n.connect(near.gain); loop(soft, f, 1.3); loop(white, F('bandpass', 1500 * k, G(.05, f), .8)); return [f, k]; }); const low = F('lowpass', 150, G(.5, out)); loop(soft, low, .7); vortex = { out, spin, arms }; }
      vortex.out.gain.setTargetAtTime(level * .62, t, .16); vortex.spin.frequency.setTargetAtTime(.28 + speed * .85, t, .3); vortex.arms.forEach(([f, k]) => f.frequency.setTargetAtTime((330 + speed * 820) * k, t, .3));
    };
    // one page to the next: a wave draws back, then washes in, with two notes on top of it
    fx.turn = (t = now()) => { brush(t, .75, 900, 320, .05, .6); brush(t + .32, 1.7, 260, 1250, .085, .55); note(chord[3], t + .42, .05, -.35); note(chord[5], t + .68, .045, .35); };
    fx.menu = (up, t = now()) => { up ? brush(t, 1, 280, 1350, .09, .6) : brush(t, .65, 1150, 330, .065, .6); note(chord[up ? 4 : 3], t + (up ? .45 : .1), .045, up ? .25 : -.25); };
    const ear = ac.createAnalyser ? ac.createAnalyser() : null; if (ear) limit.connect(ear);
    const loud = () => { if (!ear) return 0; const d = new Float32Array(ear.fftSize); ear.getFloatTimeDomainData(d); return Math.sqrt(d.reduce((x, y) => x + y * y, 0) / d.length); };
    const fade = (v, sec, t = now()) => { master.gain.cancelScheduledValues(t); master.gain.setTargetAtTime(v, t, sec / 3); };
    return { fade, mood, notes, fx, swirl, loud };
  }
  window.QBSound = { build };
  if (!window.AudioContext) return;

  const LEVEL = .85; let ac, S, timer = 0, on = false;
  const beat = () => { if (!S) return; if (ac.state === 'running') S.notes(ac.currentTime + 1.5); else if (ac.state === 'interrupted') mend(); };
  // which part of the page is in the middle of the screen
  const parts = [['.hero', 'open'], ['.cover', 'open'], ['.work', 'work'], ['.cs', 'work'], ['.window--edit', 'edit'], ['.window--whirl', 'whirl'], ['.said,.services,.split,.wide', 'talk'], ['.more,.how,.price', 'work'], ['.me', 'me'], ['.contact', 'open'], ['.stats', 'edit']], mid = new WeakMap();
  const seen = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && on && S && S.mood(mid.get(e.target))), { rootMargin: '-48% 0px -48% 0px' });
  // sounds that belong to a graphic, at a moment on its own clock
  const CUES = { hero: [[1.8, 'lift'], [9.4, 'settle']], whirl: [...[6.9, 7.25, 7.5, 7.7, 7.95, 8.2, 8.45, 8.75].map(x => [x, 'place']), [9.4, 'done'], [17.2, 'lift']] }, prev = new WeakMap();
  const ramp = (u, a, b) => { const k = Math.min(1, Math.max(0, (u - a) / (b - a))); return k * k * (3 - 2 * k); }; let hush = 0, flick = 0;
  const cue = e => { if (!on || !S) return; const f = e.target, k = f.dataset.art, { t, duration: d, marks: m } = e.detail, u = t % d, p = prev.get(f) ?? u; prev.set(f, u);
    if (k === 'whirl' && u !== p) { const level = ramp(u, .1, 1.8) * (1 - ramp(u, 6.2, 9)); S.swirl(level, ramp(u, 1, 6)); clearTimeout(hush); hush = setTimeout(() => S.swirl(0, 0), 260); if (level > .2 && u > flick || u < flick - 1) { S.fx.flick(undefined, level); flick = u + .09 + Math.random() * .26; } }
    if (u < p || u - p > .4) return; const hit = x => p < x && u >= x; (CUES[k] || []).forEach(([x, n]) => hit(x) && S.fx[n]());
    if (k === 'edit' && m) { if (u > 1 && u < 4 && (u * 9 | 0) !== (p * 9 | 0) && (u * 9 | 0) % 7) S.fx.key(); if (hit(m[1] + 2.0) || hit(m[2] + 1.4)) S.fx.slide(); if (hit(m[3] + .5)) S.fx.lift(); } };
  document.addEventListener('portrait', e => { if (!on || !S) return; const k = e.detail.kind; if (k === 'duck') S.fx.flick(undefined, 1.2); else if (k === 'pop') { S.fx.press(); S.fx.slide(); } else S.fx.settle(); });
  document.addEventListener('art:frame', cue, true);
  // The sound carries on from page to page. Only the parts it listens for change.
  document.addEventListener('page:leave', () => { if (on && S) { S.swirl(0, 0); S.fx.turn(); } });
  document.addEventListener('page:enter', () => { if (!S) return; seen.disconnect(); parts.forEach(([q, k]) => document.querySelectorAll(q).forEach(x => { mid.set(x, k); if (timer) seen.observe(x); })); });
  document.addEventListener('pointerdown', e => on && S && e.target.closest?.('a,button,summary,select') && S.fx.press());
  document.addEventListener('keydown', e => on && S && !e.repeat && (e.key === 'Enter' || e.key === ' ') && e.target.closest?.('a,button,summary') && S.fx.press());
  // A phone can cut the sound off: a call, another app, the screen locking. Pick it up again, or ask for a tap if that is refused.
  let mending = 0;
  const cut = () => on && timer && !document.hidden && ac.state !== 'running';
  const mend = () => { if (!cut()) return; clearTimeout(mending); mending = setTimeout(() => { if (!cut()) return; ac.resume().catch(() => {}); mending = setTimeout(() => cut() && dispatchEvent(new Event('qb-asleep')), 900); }, 150); };
  document.addEventListener('visibilitychange', () => { if (!ac || !on) return; if (document.hidden) return ac.suspend(); ac.resume().catch(() => {}); mend(); });
  document.addEventListener('menu', e => on && S && e.detail !== 'gone' && S.fx.menu(e.detail === 'open'));
  // The soundtrack is only put together once the browser lets it play, so a quiet visit costs nothing.
  let raw;
  const begin = async () => {
    if (!on || ac.state !== 'running') return; dispatchEvent(new Event('qb-sound'));
    if (!S) { const seed = 1 + Math.random() * 1e6 | 0, got = await (raw ||= inTurns(prepare(ac, seed))); if (!on || S) return; S = build(ac, seed, got, matchMedia('(pointer: coarse) and (max-width: 900px)').matches); parts.forEach(([q, k]) => document.querySelectorAll(q).forEach(x => { mid.set(x, k); })); }
    if (timer) return; S.fade(LEVEL, 2.4); timer = setInterval(beat, 700); parts.forEach(([q]) => document.querySelectorAll(q).forEach(x => { seen.unobserve(x); seen.observe(x); }));
  };
  window.QBSound.set = v => {
    on = v; clearInterval(timer); timer = 0;
    if (v) {
      return Promise.race([window.QBSound.wake(), new Promise(r => setTimeout(r, 350))]).then(begin);
    } else if (S) { S.fade(0, .7); S.swirl(0, 0); setTimeout(() => on || ac.suspend(), 900); }
  };
  window.QBSound.state = () => ac?.state;
  // called straight from a click, so the browser counts it as one
  window.QBSound.wake = () => { if (!ac) { ac = window.QBAudio ||= new AudioContext(); ac.onstatechange = () => { begin(); mend(); }; } return ac.state === 'running' ? Promise.resolve() : ac.resume(); };
  window.QBSound.level = () => S?.loud();
})();
