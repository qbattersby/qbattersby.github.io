// The background: depth lines from a lake chart, drifting slowly, lit as a lighthouse beam passes over.
// The lake bed is a handful of sine waves, so its slope is known exactly at every point. That keeps each line
// the same width and smooth at any resolution, and makes a frame cheap enough to draw at the screen's full speed.
(() => {
  const c = document.querySelector('[data-lake]'); if (!c) return;
  const begin = () => {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection && navigator.connection.saveData);
    const gl = c.getContext('webgl', { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance' }); if (!gl) return;
    const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}', fs = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 r,m,o;uniform float s,k,z;uniform vec4 a;uniform vec2 w;uniform vec3 l;
void main(){
  vec2 q=gl_FragCoord.xy/r.y,p=vec2(q.x,q.y-s)*1.55+vec2(1.7,.4);
  vec2 u=p.yx*vec2(2.1,1.7)+w,c=cos(u)*vec2(2.1,1.7)*.24,x=p+.24*sin(u),g;
  vec4 A=vec4(dot(x,vec2(2.6,1.0)),dot(x,vec2(-1.3,3.1)),dot(x,vec2(4.4,-2.9)),dot(x,vec2(2.7,5.9)))+a;
  vec4 S=sin(A)*vec4(.29,.28,.20,.12),C=cos(A)*vec4(.29,.28,.20,.12);
  float f=S.x+S.y+S.z+S.w;
  g=vec2(dot(C,vec4(2.6,-1.3,4.4,2.7)),dot(C,vec4(1.0,3.1,-2.9,5.9)));
  g=(g+c.yx*g.yx)*1.55;
  vec2 d=q-m;float near=exp(-dot(d,d)*7.)*k;f+=.085*near;g-=d*near*1.19;
  float G=length(g)*10./r.y,e=f*10.,flat_=smoothstep(.0,.012*z,G*z*z);
  vec2 e2=abs(fract(vec2(e,e*.25)-.5)-.5)/max(G*vec2(1.,.25),1e-5);
  float fine=1.-smoothstep(z*.5-.55,z*.5+.75,e2.x),bold=1.-smoothstep(z*.85-.55,z*.85+.75,e2.y);
  float depth=smoothstep(-.75,.85,f-s*.03);
  vec3 col=mix(vec3(.027,.078,.168),vec3(.106,.243,.412),depth*.9);
  vec2 v=q-o;float D=length(v),side=dot(v,l.xy)/D,beam=smoothstep(.955,1.,side)*exp(-D*.5),core=smoothstep(.992,1.,side)*exp(-D*.75);
  col+=vec3(.20,.18,.12)*(beam*.30+core*.16)+vec3(.02,.045,.08)*near;
  col+=(fine*.075+bold*.13)*flat_*vec3(.58,.80,1.)*(1.+2.4*beam+1.0*near);
  col+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)*.0085;
  gl_FragColor=vec4(col,1.);
}`;
    const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; }, pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.bindAttribLocation(pr, 0, 'p'); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return; gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const U = {}; ['r', 'm', 'o', 's', 'k', 'z', 'a', 'w', 'l'].forEach(n => { U[n] = gl.getUniformLocation(pr, n); });
    const small = innerWidth < 900, sheets = () => document.querySelectorAll('.sheet'); let scale = Math.min(devicePixelRatio || 1, small ? 1.5 : 2), w = 0, h = 0, vw = 1, vh = 1, covers = [];
    let raf = 0, last = 0, t = 40, mx = .5, my = .5, tx = .5, ty = .5, k = 0, tk = 0, sy = scrollY, busy = 0, seen = 0, paused = false, away = false, sweep = 0, trip = 0;
    // Most of the screen usually sits behind a white sheet, so only the strips either side of it are drawn.
    const measure = () => { covers = away ? [] : [...sheets()].map(x => { const b = x.getBoundingClientRect(); return [b.top + scrollY, b.bottom + scrollY, b.left, b.right]; }); };
    const size = () => { vw = c.clientWidth; vh = c.clientHeight; const W = Math.round(vw * scale), H = Math.round(vh * scale); if (W !== w || H !== h) { w = c.width = W; h = c.height = H; gl.viewport(0, 0, w, h); gl.uniform2f(U.r, w, h); gl.uniform2f(U.o, w / h * 1.03, 1.08); gl.uniform1f(U.z, scale); } measure(); };
    const draw = () => {
      gl.uniform2f(U.m, mx * w / h, my); gl.uniform1f(U.s, sy / vh * .16); gl.uniform1f(U.k, k); gl.uniform4f(U.a, t * .046, -t * .038, t * .031 + 2, 4 - t * .052); gl.uniform2f(U.w, t * .029 + 1, 3 - t * .024); const an = -2.36 + Math.sin(t * .17) * .95 + sweep; gl.uniform3f(U.l, Math.cos(an), Math.sin(an), 0);
      const y = scrollY, pad = vh * .6, hid = covers.find(b => b[0] < y - pad && b[1] > y + vh + pad);
      if (!hid) { gl.disable(gl.SCISSOR_TEST); gl.drawArrays(gl.TRIANGLES, 0, 3); return; }
      const L = Math.ceil((hid[2] + 2) * scale), R = Math.floor((hid[3] - 2) * scale); gl.enable(gl.SCISSOR_TEST); if (L > 0) { gl.scissor(0, 0, L, h); gl.drawArrays(gl.TRIANGLES, 0, 3); } if (R < w) { gl.scissor(R, 0, w - R, h); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    };
    const loop = n => {
      raf = requestAnimationFrame(loop); const ms = last ? n - last : 16.7, dt = Math.min(.05, ms / 1000), ease = v => 1 - Math.exp(-dt * v); last = n;
      // a slower computer gets a lighter picture, once
      if (++seen > 180 && scale > 1 && ms < 250) { busy = Math.max(0, busy + (ms > 24 ? 1 : -.35)); if (busy > 45) { scale = Math.max(1, scale * .7); busy = 0; seen = 0; size(); } }
      t += dt; if (trip > 0) { trip = Math.max(0, trip - dt / 2.1); const q = 1 - trip; sweep = 6.28318 * q * q * (3 - 2 * q); } sy += (scrollY - sy) * ease(trip > 0 ? 3 : 11); mx += (tx - mx) * ease(5); my += (ty - my) * ease(5); k += (tk - k) * ease(3); draw();
    };
    const run = () => { cancelAnimationFrame(raf); last = 0; if (!still && !paused && !document.hidden) raf = requestAnimationFrame(loop); };
    size(); draw(); c.classList.add('is-on'); if (gl.getError()) return;
    // Changing pages: the water glides to its new place and the lighthouse makes one full turn.
    // The phone menu shows the whole lake, so all of it is drawn until the menu has gone.
    document.addEventListener('menu', e => { away = e.detail !== 'gone'; measure(); if (still || paused) draw(); });
    document.addEventListener('page:leave', () => { away = true; covers = []; if (!still && !paused) trip = 1; });
    document.addEventListener('page:enter', () => { const far = vh * 2.2; sy = Math.max(scrollY - far, Math.min(scrollY + far, sy)); if (still || paused) { sy = scrollY; draw(); } });
    document.addEventListener('page:done', () => { away = false; measure(); });
    let rz = 0; new ResizeObserver(() => { cancelAnimationFrame(rz); rz = requestAnimationFrame(() => { size(); draw(); }); }).observe(document.body); addEventListener('resize', () => { size(); draw(); });
    if (still) return void addEventListener('scroll', () => requestAnimationFrame(() => { sy = scrollY; draw(); }), { passive: true });
    addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; tx = e.clientX / vw; ty = 1 - e.clientY / vh; tk = 1; }, { passive: true }); document.documentElement.addEventListener('pointerleave', () => { tk = 0; });
    document.addEventListener('visibilitychange', run); addEventListener('motion', e => { paused = !e.detail; run(); }); paused = document.documentElement.classList.contains('is-still'); run();
  };
  const soon = () => 'requestIdleCallback' in window ? requestIdleCallback(begin, { timeout: 1200 }) : setTimeout(begin, 200);
  document.readyState === 'complete' ? soon() : addEventListener('load', soon);
})();
