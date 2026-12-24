// The fictional website that every graphic is about, at three sizes. Same parts, different arrangement.
import { T, C, mat, Slab, Face, Picture, Lake, rect, type, bars, FONT } from './kit.js';
export const COPY = { a: ['A day by', 'the lake.'], b: ['Stay for', 'the sunset.'] };
const SMALL = [['Sand, clay bluffs and a lighthouse', 'you can climb on weekends.'], ['Bring a blanket. The best seats', 'are on the west side of the pier.']];
export const headline = (g, w, h, lines, size, fill = C.ink) => lines.forEach((l, i) => type(g, l, .02, size * (.86 + i * .98), size, 750, fill, -.045));
export const under = (g, size, k = 0, s = .148, a = 1) => SMALL[k].forEach((l, i) => type(g, l, .03, size * 2.36 + i * s * 1.5, s, 500, `rgba(70,92,124,${a})`, -.01));
/** One set of lake pictures per graphic: live daylight, live sunset, and a still night. */
export const lakes = ({ sunset = false } = {}) => { const L = { day: new Lake(.12), night: new Lake(1.72, { w: 640, live: false }), dusk: new Lake(1, sunset ? {} : { w: 640, live: false }) }; L.tick = (r, t) => { L.day.tick(r, t); L.dusk.tick(r, t); L.night.tick(r, t); }; return L; };
const cards = [['Trails', '14 km along the bluffs', 'day', [.12, .47, .30]], ['Beaches', 'Swimming, June to September', 'dusk', [.80, .24, .46]], ['Events', 'Supper by the light, Saturdays', 'night', [.33, .60, .42]]];
const wave = (g, x, y, s, c) => { g.strokeStyle = c; g.lineWidth = s * .13; g.lineCap = 'round'; g.beginPath(); for (let k = 0; k < 2; k++) { const q = y + s * (.36 + k * .3); g.moveTo(x, q); g.bezierCurveTo(x + s * .25, q - s * .24, x + s * .32, q - s * .24, x + s * .5, q); g.bezierCurveTo(x + s * .68, q + s * .24, x + s * .75, q + s * .24, x + s, q); } g.stroke(); };
const sheet = o => mat('#ffffff', { roughness: .62, clearcoat: .15, ...o });
const slab = (w, h, d, m, r, draw, o) => { const g = new T.Group(), s = new Slab(w, h, d, m, r); g.add(s); g.slab = s; if (draw) { g.face = new Face(w, h, draw, { z: d + .006, ...o }); g.add(g.face); } g.W = w; g.H = h; return g; };
export const card = (L, i, w, h, wide) => { const [n, line, m, view] = cards[i], ph = wide ? h - .12 : h * .60, pw = wide ? h * 1.25 : w - .12, g = slab(w, h, .045, sheet(), .045, c => { if (wide) { type(c, n, pw + .2, h * .47, .175, 700); type(c, line.split(',')[0], pw + .2, h * .76, .096, 500, '#5b7090', -.005); } else { type(c, n, .1, h * .60 + .29, w < 1.5 ? .155 : .2, 700); if (w > 1.5) type(c, line, .1, h * .60 + .46, .118, 500, '#5b7090', -.005); } }, { ppu: 190 }); const q = new Picture(L[m], pw, ph, { view }); q.position.set(wide ? -w / 2 + .06 + pw / 2 : 0, wide ? 0 : h / 2 - .06 - ph / 2, .058); g.add(q); return g; };
export const button = (w = 1.3, h = .38, s = 'Plan a visit') => slab(w, h, .06, mat('#1d4f7f', { roughness: .5 }), .04, g => type(g, s, w / 2, h * .63, h * .39, 650, '#fff', -.01, 'center'), { ppu: 190 });
export const nav = (w, h, phone) => slab(w, h, .03, sheet(), .03, g => { wave(g, .12, h * .26, h * .46, '#1d4f7f'); type(g, 'Lakeshore', .14 + h * .62, h * .64, h * .4, 750); if (phone) { rect(g, w - .38, h * .39, .24, .028, .014, C.ink); rect(g, w - .38, h * .57, .24, .028, .014, C.ink); } else ['Visit', 'Trails', 'Events'].forEach((t, i) => type(g, t, w - 2.1 + i * .7, h * .61, h * .29, 600, '#3d5475', -.01)); }, { ppu: 190 });
export const words = (w, h, lines, size, lead = true) => { const g = new T.Group(); g.face = new Face(w, h, (c) => { headline(c, w, h, lines, size); if (lead) under(c, size, 0, w < 3 ? .125 : .148); }, { ppu: 200 }); g.add(g.face); g.W = w; g.H = h; return g; };
export const photo = (lake, w, h, view) => { const g = new T.Group(), b = new Slab(w, h, .045, sheet(), .035); g.add(b); g.slab = b; g.pic = new Picture(lake, w, h, { view, r: .035 }); g.pic.position.z = .055; g.add(g.pic); g.W = w; g.H = h; return g; };
const bodyM = () => mat('#fbfdff', { roughness: .6, clearcoat: .1 });
// Building is written as a generator: it stops after each part so the page can carry on drawing in between.
/** kind: desk 8.4 x 5.5, tablet 4 x 5.3, phone 2.15 x 4.4. Returns a group whose .parts know where home is. */
export function* page(kind, { L, frame = true, rim = '#d5dfeb' } = {}) {
  const g = new T.Group(), P = []; g.parts = P; g.kind = kind;
  const put = (name, o, x, y, z = .02) => { o.position.set(x, y, z); o.home = o.position.clone(); o.name = name; g.add(o); P.push(o); g[name] = o; return o; };
  const base = (w, h, d, r, rim, e = .09) => { const b = new Slab(w, h, d, mat(rim, { roughness: .32, metalness: .35 }), r); b.position.z = -d; g.add(b); const i = new Slab(w - e, h - e, .03, bodyM(), Math.max(.05, r - e / 2)); i.position.z = -.024; g.add(i); g.base = b; g.inset = e; g.W = w; g.H = h; };
  if (kind === 'desk') {
    if (frame) { base(8.4, 5.6, .16, .13, rim); const bar = new Face(8.2, .34, (c, w, h) => { [0, 1, 2].forEach(i => { c.beginPath(); c.arc(.17 + i * .16, h / 2, .044, 0, 7); c.fillStyle = '#c3cfdd'; c.fill(); }); rect(c, 2.7, .075, 2.8, .19, .095, '#edf2f8'); rect(c, 0, h - .008, w, .008, 0, '#e3eaf2'); }, { ppu: 120, z: .012 }); bar.position.y = 2.56; g.add(bar); g.bar = bar; } yield;
    put('nav', nav(7.8, .46), 0, 2.08); yield; put('words', words(3.5, 1.95, COPY.a, .62), -2.1, .82, .03); yield; put('button', button(), -3.2, -.42, .03); yield; put('photo', photo(L.day, 4.05, 2.8, [.36, .5, 1]), 1.85, .33);
    yield; for (const i of [0, 1, 2]) { put('card' + i, card(L, i, 2.5, 1.36), -2.65 + i * 2.65, -1.93); yield; }
  } else if (kind === 'tablet') {
    if (frame) base(4.2, 5.5, .16, .2, rim, .14);
    put('nav', nav(3.78, .4), 0, 2.36); yield; put('photo', photo(L.day, 3.76, 1.85, [.40, .5, 1]), 0, 1.14); yield; put('words', words(2.45, 1.4, COPY.a, .44), -.62, -.58, .03); yield; put('button', button(1.12, .34), 1.3, -.94, .03); yield; for (const i of [0, 1, 2]) { put('card' + i, card(L, i, 1.18, 1.02), -1.29 + i * 1.29, -1.98); yield; }
  } else {
    if (frame) base(2.25, 4.6, .17, .26, '#1b2a42', .12);
    put('nav', nav(1.92, .32, true), 0, 1.95); yield; put('photo', photo(L.day, 1.94, 1.5, [.30, .5, 1]), 0, .98); yield; put('words', words(1.86, .92, COPY.a, .37, false), .02, -.32, .03); yield; put('button', button(1.9, .33), 0, -.86, .03); yield; for (const i of [0, 1]) { put('card' + i, card(L, i, 1.9, .54, true), 0, -1.38 - i * .6); yield; }
  }
  g.traverse(o => { if (o instanceof Slab) o.castShadow = true; });
  return g;
}
export { rect, type, bars, FONT };
