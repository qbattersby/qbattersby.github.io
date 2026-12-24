import { T, C, mat, Slab, Face, Picture, rect, type, bars, light, clamp, lerp, seg, io, out, back, rnd, FONT } from './kit.js';
import { page, headline, under, lakes, COPY } from './page.js';
const cam = (fov, z, y = 0) => { const c = new T.PerspectiveCamera(fov, 1, .5, 80); c.position.set(0, y, z); c.lookAt(0, 0, 0); return c; };
const fit = (c, w, h, W, H, max = 1e9) => { c.aspect = w / h; const t = Math.tan(c.fov * Math.PI / 360); c.dist = Math.min(max, Math.max(H / 2 / t, W / 2 / t / c.aspect)); c.updateProjectionMatrix(); };
const pointer = (nm, color) => { const g = new T.Group(), s = new T.Shape(); s.moveTo(0, 0); s.lineTo(.02, -.5); s.lineTo(.14, -.39); s.lineTo(.22, -.57); s.lineTo(.31, -.53); s.lineTo(.23, -.35); s.lineTo(.38, -.34); s.closePath(); const m = new T.Mesh(new T.ExtrudeGeometry(s, { depth: .03, bevelEnabled: true, bevelSize: .014, bevelThickness: .01, bevelSegments: 3 }), mat(color, { roughness: .35 })); m.castShadow = true; g.add(m); if (nm) { const w = .3 + nm.length * .125, b = new Slab(w, .34, .04, mat(color, { roughness: .35 }), .06); b.position.set(.34 + w / 2, -.72, 0); g.add(b); const f = new Face(w, .34, c => type(c, nm, w / 2, .228, .185, 700, '#fff', -.01, 'center'), { ppu: 170, lit: false }); f.position.set(.34 + w / 2, -.72, .05); g.add(f); } return g; };

// 1. Opening graphic: a page and its phone lift apart into layers, straight toward you, and settle back -
export function* hero(env) {
  const scene = new T.Scene(), camera = cam(24, 22), root = new T.Group(), L = lakes(); scene.add(root); light(scene, env, { size: 8 });
  const d = yield* page('desk', { L, rim: '#1b2a42' }), p = yield* page('phone', { L }); root.add(d, p);
  const soft = (g, w, h, a) => { const f = new Face(w * 1.5, h * 1.5, (c, W, H) => { c.filter = 'none'; const q = c.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(11,31,63,${a})`); q.addColorStop(.45, `rgba(11,31,63,${a * .5})`); q.addColorStop(1, 'rgba(11,31,63,0)'); c.translate(W / 2, H / 2); c.scale(W / 2, H / 2); c.fillStyle = q; c.fillRect(-1, -1, 2, 2); }, { ppu: 24, lit: false }); f.position.set(.25, -.75, -.5); f.renderOrder = -1; g.add(f); return f; }; soft(d, 8.4, 5.6, .42); soft(p, 2.25, 4.6, .5);
  // How far each layer rises. Nothing travels sideways, so nothing can leave the frame on a small screen.
  const rise = { photo: .75, card0: 1.05, card1: 1.3, card2: 1.55, nav: 1.5, words: 1.85, button: 2.5 }, order = { nav: 0, words: 1, button: 2, photo: 3, card0: 4, card1: 5, card2: 6 };
  const P = [...d.parts.map(o => ({ o, k: 1, a: 0 })), ...p.parts.map(o => ({ o, k: .52, a: .35 }))]; let mx = 0, my = 0;
  return { scene, camera, duration: 16, still: 0,
    resize(w, h) { fit(camera, w, h, 9.9, 7.5); },
    update(t, m, r) {
      const u = t % 16; mx += ((m?.x || 0) - mx) * .06; my += ((m?.y || 0) - my) * .06; L.tick(r, t);
      const open = io(seg(u, 1.8, 5)) * (1 - io(seg(u, 8.2, 11.4)));
      root.rotation.set(.13 + Math.sin(t * .393) * .012 + my * .07 + open * .10, -.36 + Math.sin(t * .393 + .6) * .02 + mx * .12 - open * .20, .03 - open * .015); root.position.set(-.05 + open * .15, .1, open * -2.6);
      P.forEach(({ o, k, a }) => { const n = order[o.name], q = io(seg(u, 1.8 + a + n * .14, 4.0 + a + n * .14)) * (1 - io(seg(u, 8.2 + (6 - n) * .12, 10.4 + (6 - n) * .12))); o.position.set(o.home.x, o.home.y, o.home.z + q * rise[o.name] * k); });
      d.position.set(-.45, .3, 0); p.position.set(3.55, -.95, 1.25 + open * 1.0);
      camera.position.set(mx * .4, .15 - my * .3, camera.dist); camera.lookAt(0, 0, 0);
    } };
}

// 2. Editing: the same page rewritten, re-pictured, reordered and refitted -------------------------
export const EDIT = [0, 4.6, 8.8, 13, 18.6]; // words, picture, order, phone, end
export function* edit(env) {
  const scene = new T.Scene(), camera = cam(24, 22), root = new T.Group(), L = lakes({ sunset: true }); scene.add(root); light(scene, env, { dark: true, size: 8 });
  const d = yield* page('desk', { L }); root.add(d); const pic = d.photo.pic, second = new T.Group(), dusk = new Picture(L.dusk, pic.w, pic.h, { view: [.66, .5, 1], r: .035 }); second.add(dusk); second.position.copy(pic.position); d.photo.add(second);
  const you = pointer('You', '#1f6fc4'); root.add(you);
  // outline that follows whatever is being edited
  const oc = new T.Group(), edges = [0, 1, 2, 3].map(() => { const m = new T.Mesh(new T.BoxGeometry(1, 1, .03), new T.MeshBasicMaterial({ color: '#4c9bff', transparent: true })); oc.add(m); return m; }), knobs = [0, 1, 2, 3].map(() => { const m = new T.Mesh(new T.BoxGeometry(.09, .09, .03), new T.MeshBasicMaterial({ color: '#ffffff', transparent: true })); oc.add(m); return m; }); root.add(oc);
  const outline = (x, y, z, w, h, a) => { oc.position.set(x, y, z); oc.visible = a > .01; const k = .022; [[0, h / 2, w + k, k], [0, -h / 2, w + k, k], [-w / 2, 0, k, h], [w / 2, 0, k, h]].forEach(([px, py, sx, sy], i) => { edges[i].position.set(px, py, 0); edges[i].scale.set(sx, sy, 1); edges[i].material.opacity = a; }); [[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(([sx, sy], i) => { knobs[i].position.set(sx * w / 2, sy * h / 2, .02); knobs[i].material.opacity = a; }); };
  // choices offered while swapping the photo
  const tray = new T.Group(), tb = new Slab(4.5, 1.16, .06, mat('#ffffff', { roughness: .6, clearcoat: .15 }), .06); tray.add(tb); const thumbs = [L.day, L.dusk, L.night].map((f, i) => { const g = new T.Group(); g.add(new Picture(f, 1.36, .96, { view: [i ? .5 : .4, .5, 1], r: .03 })); g.position.set(-1.45 + i * 1.45, 0, .08); tray.add(g); return g; }); root.add(tray);
  // phone arrangement of the same parts, inside the narrowed frame
  const PH = { nav: [0, 2.16, .52, 1], words: [.06, -.36, .76], button: [-.76, -1.16, .92], photo: [0, 1.42], card0: [0, -2.08, .92], card1: [0, -3.3, .92], card2: [0, -4.7, .92] };
  yield; const phoneNav = (yield* page('phone', { L, frame: false })).nav; yield; phoneNav.scale.setScalar(1.38); d.add(phoneNav);
  let last = '', soft = 0; const text = (a, b, caret, size) => { const key = a + '|' + b + caret + size + soft.toFixed(2); if (key === last) return; last = key; d.words.face.paint((g, w, h) => { headline(g, w, h, [a, b], size); if (caret) { g.font = `750 ${size}px ${FONT}`; g.letterSpacing = -.045 * size + 'px'; const s = b || a, y = b ? 1 : 0; rect(g, g.measureText(s).width + .05, size * (.14 + y * .98), .045, size * .84, .02, '#4c9bff'); } under(g, .62, soft < .5 ? 0 : 1, .148, Math.abs(soft * 2 - 1)); }); };
  const go = (t, a, b, from, to) => { const k = io(seg(t, a, b)); return [lerp(from[0], to[0], k), lerp(from[1], to[1], k)]; };
  return { scene, camera, duration: EDIT[4], still: 0, marks: EDIT,
    resize(w, h) { fit(camera, w, h, 9.2, 7.1); },
    update(t, m, r) {
      L.tick(r, t); const [t0, t1, t2, t3, tE] = EDIT, u = t % tE, mx = m?.x || 0, my = m?.y || 0; root.rotation.set(.13 + my * .05 + Math.sin(t * .4) * .012, -.2 + Math.sin(t * .27) * .05 + mx * .1, 0);
      // words
      const A = COPY.a.join('\n'), B = COPY.b.join('\n'); let s = A; if (u > 1 && u < 1.9) s = A.slice(0, Math.round(A.length * (1 - seg(u, 1, 1.9)))); else if (u >= 1.9 && u < tE - 1) s = B.slice(0, Math.max(0, Math.round(B.length * seg(u, 2, 3.6)))); else if (u >= tE - 1) s = B; const back0 = seg(u, tE - .7, tE - .1); if (back0 > .5) s = A; const [l1, l2 = ''] = s.split('\n'); d.words.face.material.opacity = 1 - Math.sin(back0 * Math.PI); soft = back0 > .5 ? 0 : seg(u, 3.3, 4.1); text(l1, l2, u > .8 && u < 4.2 && (u % .9 < .55 || (u > 1 && u < 3.7)), .62);
      // photo
      const sw = io(seg(u, t1 + 1.9, t1 + 2.8)) - io(seg(u, tE - .9, tE - .1)), ph = io(seg(u, t3 + .5, t3 + 1.8)) - io(seg(u, tE - 1.1, tE - .1)); const W = lerp(4.05, 2.76, ph), H = lerp(2.8, 1.6, ph); pic.size(W, H); dusk.size(W, H); d.photo.slab.size(W, H); pic.material.uniforms.shade.value = sw; pic.visible = sw < .99; second.visible = sw > .01; second.position.z = lerp(1.7, .057, sw); second.scale.setScalar(lerp(.34, 1, sw)); second.position.y = lerp(-1.5, 0, sw);
      // order of the three cards: the last one comes to the front
      const or = io(seg(u, t2 + 1.1, t2 + 2.5)) - io(seg(u, tE - .8, tE - .1)), xs = [-2.65, 0, 2.65], slot = [[0, 1], [1, 2], [2, 0]];
      const pz = (n, i) => Math.sin(or * Math.PI) * (i === 2 ? 1.1 : .12);
      // phone
      const fw = lerp(8.4, 3.02, ph), fh = lerp(5.6, 5.9, ph); d.base.size(fw, fh); d.children.find(c => c !== d.base && c instanceof Slab).size(fw - d.inset, fh - d.inset); d.bar.material.opacity = 1 - seg(ph, 0, .3); d.bar.visible = ph < .3;
      const at = (n, x, y, sc = 1, z = 0, op) => { const o = d[n], q = PH[n]; o.position.set(lerp(x, q[0], ph), lerp(y, q[1], ph), o.home.z + z + Math.sin(ph * Math.PI) * .5); o.scale.setScalar(lerp(sc, q[2] || 1, ph)); };
      at('nav', 0, 2.08); d.nav.visible = ph < .5; d.nav.scale.x = lerp(1, .34, seg(ph, 0, .5)); phoneNav.visible = ph >= .5; phoneNav.position.set(0, lerp(2.08, 2.52, ph), .03); at('words', -2.1, .82); at('button', -3.2, -.42); at('photo', 1.85, .33);
      slot.forEach(([a, b], i) => { const x = lerp(xs[a], xs[b], or); at('card' + i, x, -1.93, 1, pz(0, i)); const o = d['card' + i]; if (ph > 0) { const row = or > .5 ? b : a, y = -2.02 - row * .02; o.position.y = lerp(-1.93, y, ph); o.position.x = lerp(x, row === 0 ? 0 : (row === 1 ? 5.2 : 8), ph); const vis = row === 0 ? 1 : 1 - seg(ph, .1, .55); o.scale.setScalar(Math.max(.001, lerp(1, .98, ph) * vis)); o.visible = vis > .01; } else o.visible = true; });
      d.position.y = lerp(0, .02, ph); root.scale.setScalar(lerp(1, 1.03, ph));
      // pointer and outline
      const q = [[-.2, -3], [-1.2, .35], [2.9, -.2]]; let c, z = 1.3, a = 0, box = null;
      if (u < t1) { c = go(u, .1, .8, [1.4, -3.2], [-.2, .3]); a = seg(u, .75, .95) * (1 - seg(u, 4.1, 4.4)); box = [-2.1, .98, 3.62, 1.74]; }
      else if (u < t2) { const e = u - t1; c = e < 1.1 ? go(e, .1, .8, [-.2, .3], [2.2, -.1]) : go(e, 1.1, 1.7, [2.2, -.1], [1.78, -1.32]); if (e > 2.9) c = go(e, 3.2, 4.1, [1.78, -1.32], [3.1, -1.9]); a = seg(e, .75, .95) * (1 - seg(e, 3.4, 3.8)); box = [1.85, .33, 4.17, 2.92]; }
      else if (u < t3) { const e = u - t2, k = io(seg(e, 1.1, 2.5)); c = [lerp(3.1, -2.2, k), -1.9 - Math.sin(k * Math.PI) * .2]; z = 1.3 + Math.sin(k * Math.PI) * .9; a = seg(e, .4, .7) * (1 - seg(e, 3, 3.4)); box = [lerp(2.65, -2.65, k), -1.93, 2.62, 1.48]; if (e > 3.1) c = go(e, 3.1, 4.1, [-2.2, -1.9], [4.3, .2]); }
      else { const e = u - t3; c = e < 1.9 ? [lerp(4.3, 1.62, io(seg(e, .5, 1.8))), .2] : go(e, 3.6, 5.2, [1.62, .2], [1.4, -3.2]); }
      you.position.set(c[0], c[1], z); if (box) outline(box[0], box[1], z - .75 + (u > t2 ? .15 : 0), box[2], box[3], a); else outline(0, 0, 0, 1, 1, 0);
      const e = u - t1, tr = out(seg(e, .95, 1.4)) * (1 - seg(e, 2.2, 2.6)); tray.visible = tr > .01; tray.position.set(1.9, -1.4 - (1 - tr) * .5, 1.05); tray.scale.setScalar(Math.max(.01, tr)); thumbs[1].scale.setScalar(1 + .12 * seg(e, 1.5, 1.8));
      camera.position.set(mx * .3, .1, camera.dist); camera.lookAt(0, 0, 0);
    } };
}

// 3. The whirlwind: everything a website is made from, and everyone it takes, becoming one finished site -
const bits = [
  ...['#1d4f7f', '#0c2347', '#c98a4b', '#5d7358', '#7fa9cf', '#dccbb0'].map(c => [.62, .78, .06, g => { rect(g, 0, 0, .62, .78, .03, '#fff'); rect(g, .04, .04, .54, .53, .015, c); type(g, c.slice(1).toUpperCase(), .07, .69, .095, 600, '#5a7095', 0); }]),
  ...[['Aa', 800], ['&', 800], ['g', 600], ['Rr', 700], ['?', 800]].map(([s, w], i) => [.8, .8, .1, g => { rect(g, 0, 0, .8, .8, .035, i % 2 ? '#12325f' : '#fff'); type(g, s, .4, .57, .5, w, i % 2 ? '#fff' : C.ink, -.04, 'center'); }]),
  ...['name, email, phone', 'Trail 4, 6.2 km, open', 'Sat 14 Aug, 7:30 pm', '1,284 products', 'N0E 1M0, 42.58, -80.44', 'Members, dues, forms'].map(s => [2.15, .34, .05, g => { rect(g, 0, 0, 2.15, .34, .025, '#f2f6fb'); rect(g, .1, .11, .12, .12, .02, '#7fa9cf'); type(g, s, .32, .225, .15, 600, '#2b4a77', 0); }]),
  ...[['<header>', '#8ec1ff'], ['grid-area: photo', '#ffc98a'], ['wp_insert_post()', '#a5e0b9'], ['@container', '#8ec1ff'], ['aria-label', '#ffc98a'], ['clamp(2rem, 6cqi, 5rem)', '#a5e0b9']].map(([s, c]) => { const w = .4 + s.length * .115; return [w, .38, .06, g => { rect(g, 0, 0, w, .38, .03, '#0e2546'); g.font = '600 .165px ui-monospace, Menlo, monospace'; g.fillStyle = c; g.letterSpacing = '0px'; g.fillText(s, .17, .245); }]; }),
  ...['Can this be bigger?', 'Love this one', 'New photos Friday', 'French version?', 'Approved', 'Works on my phone?'].map((s, i) => { const w = .42 + s.length * .115; return [w, .46, .07, g => { rect(g, 0, 0, w, .46, .05, i % 2 ? '#f1e3cd' : '#fff'); type(g, s, .2, .29, .185, 600, C.ink, -.01); }]; }),
  ...[0, 1, 2, 3].map(i => [1.35, .98, .06, g => { rect(g, 0, 0, 1.35, .98, .03, '#fff'); rect(g, .1, .1, 1.15, .36, .015, '#e3ebf4'); bars(g, .1, .55, 1.1, 3, .12, .045); g.strokeStyle = '#8aa9d0'; g.lineWidth = .012; g.beginPath(); g.moveTo(.1, .1); g.lineTo(1.25, .46); g.moveTo(1.25, .1); g.lineTo(.1, .46); g.stroke(); }]),
];
const team = [['Designer', '#b8673a'], ['Copywriter', '#4a7a68'], ['SEO', '#7d6a3c'], ['Client', '#2f74b8'], ['Account manager', '#8a4a5e'], ['Developer', '#1b3a66']];
export const WHIRL = 19;
export function* whirl(env) {
  const scene = new T.Scene(), camera = cam(27, 24), root = new T.Group(), L = lakes(); scene.add(root); light(scene, env, { dark: true, size: 10 });
  const d = yield* page('desk', { L }), tb = yield* page('tablet', { L }), p = yield* page('phone', { L }), site = new T.Group(); site.add(d, tb, p); root.add(site); d.position.set(0, .55, -.6); tb.position.set(-4.5, -1.2, 1); tb.scale.setScalar(.72); p.position.set(4.4, -1.2, 1.6); p.scale.setScalar(.8); [d, tb, p].forEach(x => x.at = x.position.clone());
  const all = [d, tb, p].flatMap((g, gi) => g.parts.map((o, i) => ({ o, g, gi, i }))), r = rnd(23);
  const flyers = [], shared = []; for (const [w, h, dp, draw] of bits) { const f = new Face(w, h, draw, { ppu: 120 }); shared.push({ w, h, dp, map: f.material.map }); yield; } // painted cards, and photographs of the lake
  const prints = [['day', [.12, .47, .3]], ['dusk', [.78, .42, .5]], ['night', [.33, .6, .42]], ['day', [.36, .5, .9]], ['dusk', [.3, .55, .5]]].map(([m, view]) => ({ lake: L[m], view }));
  for (let i = 0; i < 118; i++) { if (i % 6 === 0) yield; const b = shared[i % shared.length], pr = i % 6 === 2 && prints[(i / 6 | 0) % prints.length], m = pr ? new T.Group() : new T.Mesh(new T.PlaneGeometry(b.w, b.h), new T.MeshStandardMaterial({ map: b.map, transparent: true, alphaTest: .4, roughness: .6, side: T.DoubleSide })); if (pr) { const q = new Picture(pr.lake, 1.2, .8, { view: pr.view, r: .02 }); q.material.side = T.DoubleSide; m.add(q); } else m.castShadow = i % 3 === 0; root.add(m); const y = r(); flyers.push({ m, y0: y * 8.2 - 4.4, rad: .9 + y * 4.3 + r() * 1.6, a: r() * 6.283, sp: .85 + (1 - y) * 1.35 + r() * .3, tilt: (r() - .5) * 1.1, sp2: r() * 6.28, s: .6 + r() * .42, part: all[Math.floor(r() * all.length)], late: r() }); }
  scene.fog = new T.Fog('#0b1f3f', 20, 32);
  yield; const wind = Array.from({ length: 26 }, (_, i) => { const f = i / 25, m = new T.Mesh(new T.TorusGeometry(1, .006 + r() * .007, 5, 90, 1.1 + r() * 2.6), new T.MeshBasicMaterial({ color: i % 6 ? '#8db9ee' : '#ffb977', transparent: true, opacity: 0, depthWrite: false, fog: true })); m.rotation.x = Math.PI / 2; root.add(m); return { m, f, a: r() * 6.283, s: 1.2 + r() * .9 }; });
  yield; const crew = []; for (const [i, [n, c]] of team.entries()) { const g = pointer(n, c); g.scale.setScalar(1.12); root.add(g); crew.push({ g, a: i / 6 * 6.283, y: -2.6 + i * 1.05, r: 4.1 + (i % 3) * .6 }); yield; }
  const spots = [[-3.1, 3.1], [2.6, 3.35], [4.9, 1.7], [-5.6, 1.6], [-1.2, -3.1], [2.1, -2.9]], v = new T.Vector3();
  return { scene, camera, duration: WHIRL, still: 12.4,
    resize(w, h) { fit(camera, w, h, 13.4, 8.6); this.narrow = w / h < 1; if (this.narrow) fit(camera, w, h, 8.6, 9.5); scene.fog.near = camera.dist - .5; scene.fog.far = camera.dist + 8.5; },
    update(t, m, r) {
      const u = t % WHIRL; L.tick(r, t); const mx = m?.x || 0, my = m?.y || 0, form = seg(u, 5.2, 8.6), away = io(seg(u, WHIRL - 2, WHIRL - .3)), hold = seg(u, 8.2, 9.5) * (1 - away);
      root.rotation.set(.1 + my * .06, mx * .12 + Math.sin(t * .25) * .04, 0); const spin = t * .9 + 2.2 * io(seg(u, 3, 6)); const N = this.narrow;
      if (N) { d.position.set(0, 1.35, -.6); d.scale.setScalar(.92); tb.position.set(-2.1, -2.15, .8); p.position.set(2.05, -2.05, 1.4); } else { d.position.copy(d.at); d.scale.setScalar(1); tb.position.copy(tb.at); p.position.copy(p.at); }
      [d, tb, p].forEach((g, i) => { const k = back(seg(u, 5 + i * .35, 6.5 + i * .35)) * (1 - io(seg(u, WHIRL - 1.7 + i * .1, WHIRL - .7 + i * .1))); const kk = Math.max(.001, k); g.children.forEach(c => { if (!g.parts.includes(c)) { c.scale.set(1, 1, 1); c.visible = k > .01; } }); g.scale.multiplyScalar(1); g.rotation.set((1 - clamp(k)) * -1.3, [0, .26, -.24][i] + (1 - clamp(k)) * 1.6, 0); g.scale.setScalar((N ? [.92, .7, .8] : [1, .72, .8])[i] * kk); g.position.y += Math.sin(t * .6 + i * 1.7) * .05; g.visible = k > .004; });
      all.forEach(({ o, gi, i }) => { const k = back(seg(u, 6.2 + gi * .3 + i * .16, 7.5 + gi * .3 + i * .16)), q = 1 - k; o.position.set(o.home.x + q * Math.cos(i * 2 + gi) * 3, o.home.y + q * Math.sin(i * 2 + gi) * 2.4, o.home.z + q * 3.2 + (.1 + .07 * Math.sin(t * .9 + i)) * clamp(k)); o.rotation.set(q * 1.2, q * -1.5, q * .6); o.scale.setScalar(Math.max(.001, clamp(k * 1.2))); });
      scene.updateMatrixWorld();
      flyers.forEach((f, i) => { const inn = out(seg(u, i * .008, 1.4 + i * .008)), pull = io(seg(u, 5 + f.late * 2, 6.7 + f.late * 2)), rise = ((f.y0 + 4.4 + t * .22) % 8.2) - 4.4, fr = (rise + 4.4) / 8.2, rad = (.35 + Math.pow(fr, 1.35) * 5.6 + (f.rad % .9)) * lerp(1.6, 1, inn) * (N ? .66 : 1), a = f.a + spin * f.sp * (.62 + 1.1 / rad); const x = Math.cos(a) * rad + Math.sin(rise * .8 + t * .7) * .35, y = rise * .92 + Math.sin(a) * .25, z = Math.sin(a) * rad * .8; f.part.o.getWorldPosition(v); root.worldToLocal(v); f.m.position.set(lerp(x, v.x, pull), lerp(y, v.y, pull), lerp(z, v.z + .3, pull)); const s = f.s * inn * (1 - io(seg(pull, .72, 1))) * (N ? .8 : 1); f.m.visible = s > .04; f.m.scale.setScalar(Math.max(.001, s)); f.m.rotation.set(Math.sin(t * .7 + f.sp2) * .35 * (1 - pull), (-Math.cos(a) * .75) * (1 - pull), (f.tilt * .5 + Math.cos(a) * .22) * (1 - pull) + Math.sin(t * .5 + f.sp2) * .12); });
      const gust = seg(u, .2, 1.6) * (1 - io(seg(u, 5.4, 7.6))); wind.forEach((w, i) => { const y = w.f * 8 - 4.2, R = (.5 + Math.pow(w.f, 1.35) * 5.8) * (N ? .66 : 1) * lerp(1, .5, 1 - gust); w.m.position.set(Math.sin(y * .8 + t * .7) * .35, y * .92 + Math.sin(t + i) * .1, 0); w.m.scale.set(R, R * .82, R); w.m.rotation.set(Math.PI / 2 + .07 * Math.sin(i), .05 * Math.cos(i * 2), -(w.a + spin * w.s)); w.m.material.opacity = .5 * gust; w.m.visible = gust > .01; });
      crew.forEach((c, i) => { const inn = out(seg(u, .3 + i * .12, 1.5 + i * .12)), h = io(seg(u, 6.6 + i * .12, 8.4 + i * .12)), a = c.a + spin * .55, rr = c.r * (N ? .62 : 1), s = spots[i], leave = io(seg(u, 11.2 + i * .1, 12.2 + i * .1)); c.g.position.set(lerp(Math.cos(a) * rr, s[0] * (N ? .55 : 1), h) + Math.sin(t * .9 + i) * .12, lerp(c.y + Math.sin(t + i) * .3, s[1] * (N ? (s[1] > 0 ? 1.22 : .92) : 1), h) + Math.cos(t * .8 + i) * .1, lerp(Math.sin(a) * 2.4 + 1.8, 2.3, h)); c.g.scale.setScalar(Math.max(.001, 1.12 * inn * (1 - leave) * (N ? .8 : 1))); c.g.visible = inn > .01 && leave < .99; });
      camera.position.set(mx * .5, .3 + hold * .1, camera.dist * lerp(1.04, .97, hold)); camera.lookAt(0, .05, 0);
    } };
}
