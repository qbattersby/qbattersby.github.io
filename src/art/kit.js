// The parts every graphic is built from: slabs, painted faces and a live picture of the Lake Erie shore.
import * as T from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import qb from './qb.json';
import { LAKE } from './lake.glsl.js';
export { T };
export const C = { ink: '#0c2347', navy: '#12325f', blue: '#2a5384', sky: '#5f93cf', pale: '#a9c8ea', ice: '#dfeaf7', white: '#ffffff', sand: '#e9d5b7', sun: '#ffb45e', ember: '#ef7d4a', field: '#6f8f63', dusk: '#3b6ea8' };
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const seg = (t, a, b) => clamp((t - a) / (b - a));
export const io = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
export const out = t => 1 - Math.pow(1 - t, 4);
export const back = t => { const c = 1.35; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
export const rnd = s => { let x = s; return () => (x = (x * 16807) % 2147483647) / 2147483647; };

// ---- renderer and light ------------------------------------------------------------------------
export function makeRenderer() {
  const r = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  r.outputColorSpace = T.SRGBColorSpace; r.toneMapping = T.NoToneMapping;
  r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.localClippingEnabled = true; r.setClearColor(0, 0);
  const pm = new T.PMREMGenerator(r), env = pm.fromScene(new RoomEnvironment(), .05).texture; pm.dispose();
  return { r, env };
}
export function light(scene, env, { dark = false, size = 9 } = {}) {
  scene.environment = env; scene.environmentIntensity = .34;
  const key = new T.DirectionalLight('#fff3e2', dark ? 2.0 : 2.0); key.position.set(-6, 9, 13); key.castShadow = true;
  Object.assign(key.shadow, { bias: -.0004, normalBias: .025, radius: 7, intensity: dark ? .42 : .34 }); key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -size, right: size, top: size, bottom: -size, near: 1, far: 40 }); key.shadow.camera.updateProjectionMatrix();
  const rim = new T.DirectionalLight('#7db4ff', dark ? .7 : .3); rim.position.set(9, -3, 5);
  scene.add(key, rim, new T.HemisphereLight('#eef5ff', '#7a97c2', dark ? .78 : .95)); return key;
}
const mats = new Map();
export const mat = (color, o = {}) => { const k = color + JSON.stringify(o); if (!mats.has(k)) mats.set(k, new T.MeshPhysicalMaterial({ color, roughness: .46, metalness: 0, clearcoat: .35, clearcoatRoughness: .4, ...o })); return mats.get(k); };

// ---- slabs that can change size without stretching their corners -------------------------------
const rr = (w, h, r) => { const s = new T.Shape(), x = -w / 2, y = -h / 2; r = Math.min(r, w / 2, h / 2); s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2); s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5); return s; };
const cut = new Map(); // slabs of the same thickness and corner start from one shape, worked out once
export class Slab extends T.Mesh {
  constructor(w, h, d = .12, material = mat(C.white), r = .1) {
    const b = Math.min(.035, d * .35), key = d + '/' + r; let g = cut.get(key);
    if (!g) { g = new T.ExtrudeGeometry(rr(4, 4, r), { depth: d - b * 2, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: 3, curveSegments: 7 }); g.translate(0, 0, b); cut.set(key, g); }
    super(new T.BufferGeometry().copy(g), material); this.base = g.attributes.position.array.slice(); this.d = d; this.castShadow = this.receiveShadow = true; this.size(w, h);
  }
  size(w, h) { if (w === this.w && h === this.h) return this; this.w = w; this.h = h; const p = this.geometry.attributes.position, a = p.array, b = this.base, dx = w / 2 - 2, dy = h / 2 - 2; for (let i = 0; i < a.length; i += 3) { a[i] = b[i] + Math.sign(b[i]) * dx; a[i + 1] = b[i + 1] + Math.sign(b[i + 1]) * dy; } p.needsUpdate = true; this.geometry.computeBoundingSphere(); return this; }
}
// ---- faces painted on a canvas -----------------------------------------------------------------
export const FONT = 'Montserrat, Avenir, Helvetica, Arial, sans-serif';
export class Face extends T.Mesh {
  constructor(w, h, draw, { ppu = 150, lit = true, z = .004 } = {}) {
    const c = document.createElement('canvas'); c.width = Math.round(w * ppu); c.height = Math.round(h * ppu);
    const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 8;
    const M = lit ? T.MeshStandardMaterial : T.MeshBasicMaterial;
    super(new T.PlaneGeometry(w, h), new M({ map: tx, transparent: true, ...(lit ? { roughness: 1, envMapIntensity: .3 } : {}), polygonOffset: true, polygonOffsetFactor: -2, depthWrite: false }));
    this.cv = c; this.ppu = ppu; this.W = w; this.H = h; this.receiveShadow = lit; this.position.z = z; this.paint(draw);
  }
  paint(draw) { const g = this.cv.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, this.cv.width, this.cv.height); g.scale(this.ppu, this.ppu); draw(g, this.W, this.H); this.material.map.needsUpdate = true; return this; }
}
export const rect = (g, x, y, w, h, r, fill) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = fill; g.fill(); };
export const type = (g, s, x, y, size, weight = 700, fill = C.ink, track = -.03, align = 'left') => { g.font = `${weight} ${size}px ${FONT}`; g.letterSpacing = `${track * size}px`; g.textAlign = align; g.textBaseline = 'alphabetic'; g.fillStyle = fill; g.fillText(s, x, y); };
export const bars = (g, x, y, w, n, gap = .15, h = .055, fill = '#b9c9de') => { for (let i = 0; i < n; i++) rect(g, x, y + i * gap, w * (i === n - 1 ? .62 : 1 - (i % 2) * .08), h, h / 2, fill); };
export const qbMark = (g, x, y, h, box = C.blue) => { const s = h / 276; g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = box; g.fill(new Path2D(qb.mark)); g.restore(); };

// ---- the lake, drawn once per mood and shared by every picture that shows it --------------------
const quad = new T.PlaneGeometry(2, 2), flat = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), small = () => innerWidth < 700;
export class Lake {
  constructor(mood = 0, { w = small() ? 720 : 1200, live = true } = {}) {
    const h = Math.round(w / 1.6); this.live = live; this.last = -1; this.target = new T.WebGLRenderTarget(w, h, { depthBuffer: false });
    this.m = new T.ShaderMaterial({ vertexShader: 'void main(){gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: LAKE.replace(/precision highp float;/, ''), uniforms: { r: { value: new T.Vector2(w, h) }, t: { value: 0 }, mood: { value: mood }, det: { value: small() ? 0 : 1 } }, depthTest: false, depthWrite: false });
    this.scene = new T.Scene(); const q = new T.Mesh(quad, this.m); q.frustumCulled = false; this.scene.add(q); this.texture = this.target.texture;
  }
  // Water moves slowly, so it is drawn at half the rate of everything else.
  tick(r, t) { if (this.last >= 0 && (!this.live || Math.abs(t - this.last) < .03)) return; this.last = t; this.m.uniforms.t.value = t + 20; r.setRenderTarget(this.target); r.render(this.scene, flat); r.setRenderTarget(null); }
}
/** A picture cropped like a well-behaved image: always filled, never stretched. `view` is the part of the lake it shows: centre x, centre y, width. */
export class Picture extends T.Mesh {
  constructor(lake, w, h, { view = [.5, .5, 1], r = .03 } = {}) {
    super(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({ transparent: true, uniforms: { map: { value: lake.texture }, box: { value: new T.Vector4() }, size: { value: new T.Vector2() }, rad: { value: r }, a: { value: 1 }, shade: { value: 0 } },
      vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'varying vec2 v;uniform sampler2D map;uniform vec4 box;uniform vec2 size;uniform float rad,a,shade;void main(){vec2 q=abs(v-.5)*size-size*.5+rad;float d=length(max(q,0.))-rad,e=fwidth(d);vec3 c=texture2D(map,box.xy+v*box.zw).rgb;c*=1.-shade*.35;gl_FragColor=vec4(c,a*(1.-smoothstep(-e,e*.2,d)));}' }));
    this.view = view; this.size(w, h);
  }
  size(w, h) { this.w = w; this.h = h; const [cx, cy, z] = this.view, u = this.material.uniforms; let bw = z, bh = z * 1.6 * h / w; if (bh > 1) { bw /= bh; bh = 1; } u.box.value.set(clamp(cx - bw / 2, 0, 1 - bw), clamp(cy - bh / 2, 0, 1 - bh), bw, bh); u.size.value.set(w, h); this.scale.set(w, h, 1); return this; }
}
export const fonts = () => Promise.all([500, 600, 700, 800].map(w => document.fonts.load(`${w} 40px Montserrat`))).catch(() => {});
