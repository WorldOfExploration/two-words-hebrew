// Sparkles, hearts, confetti, trails, flames, word bubbles, gems and letter coins.
import * as T from '../lib/three.js';
import {build, uni, bendy, toyMaterial, sceneryMaterial, LIB} from './toy.js';
import {heartPath, starPath} from './worlds.js';
import {RAINBOW} from './racer.js';
const V = T.Vector3, C = T.Color;

const KINDS = ['glow', 'star', 'hearts', 'flowers', 'notes', 'bubbles', 'snow', 'bit', 'ring', 'puff', 'spark', 'petal', 'butterfly', 'drop', 'dot', 'ray'];
export const KIND = Object.fromEntries(KINDS.map((k, i) => [k, i]));
function sheet() {
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); g.fillStyle = g.strokeStyle = '#fff'; g.lineCap = g.lineJoin = 'round';
  const at = (k, f) => { const i = KIND[k]; g.save(); g.translate((i % 4) * 128 + 64, (i >> 2) * 128 + 64); g.beginPath(); g.rect(-63, -63, 126, 126); g.clip(); f(); g.restore(); };
  const rad = (r, s) => { const q = g.createRadialGradient(0, 0, 0, 0, 0, r); s.forEach(([a, b]) => q.addColorStop(a, `rgba(255,255,255,${b})`)); g.fillStyle = q; g.fillRect(-64, -64, 128, 128); };
  at('glow', () => rad(62, [[0, 1], [.2, .75], [.5, .25], [1, 0]]));
  at('star', () => { starPath(g, 0, 3, 48, 23); g.lineWidth = 12; g.stroke(); g.fill(); });
  at('hearts', () => { heartPath(g, 0, 0, 42); g.fill(); });
  at('flowers', () => { for (let i = 0; i < 5; i++) { const a = i * 1.2566 - 1.57; g.beginPath(); g.arc(Math.cos(a) * 28, Math.sin(a) * 28, 22, 0, 7); g.fill(); } g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.arc(0, 0, 12, 0, 7); g.fill(); });
  at('notes', () => { g.lineWidth = 9; g.beginPath(); g.ellipse(-26, 34, 17, 13, -.4, 0, 7); g.fill(); g.beginPath(); g.ellipse(28, 24, 17, 13, -.4, 0, 7); g.fill(); g.beginPath(); g.moveTo(-12, 32); g.lineTo(-12, -34); g.lineTo(42, -46); g.lineTo(42, 22); g.stroke(); g.lineWidth = 16; g.beginPath(); g.moveTo(-10, -30); g.lineTo(40, -42); g.stroke(); });
  at('bubbles', () => { g.lineWidth = 5; g.globalAlpha = .9; g.beginPath(); g.arc(0, 0, 50, 0, 7); g.stroke(); g.globalAlpha = .18; g.fill(); g.globalAlpha = 1; g.lineWidth = 9; g.beginPath(); g.arc(0, 0, 35, 3.5, 4.5); g.stroke(); g.beginPath(); g.arc(22, 24, 5, 0, 7); g.fill(); });
  at('snow', () => { g.lineWidth = 7; for (let i = 0; i < 6; i++) { g.rotate(Math.PI / 3); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -50); g.moveTo(-14, -42); g.lineTo(0, -28); g.lineTo(14, -42); g.stroke(); } });
  at('bit', () => { g.beginPath(); g.roundRect(-30, -20, 60, 40, 8); g.fill(); });
  at('ring', () => { g.lineWidth = 8; g.beginPath(); g.arc(0, 0, 50, 0, 7); g.stroke(); });
  at('puff', () => rad(60, [[0, .85], [.45, .6], [.8, .14], [1, 0]]));
  at('spark', () => { for (const a of [0, Math.PI / 2]) { g.save(); g.rotate(a); g.beginPath(); g.moveTo(0, -60); g.quadraticCurveTo(5, -5, 11, 0); g.quadraticCurveTo(5, 5, 0, 60); g.quadraticCurveTo(-5, 5, -11, 0); g.quadraticCurveTo(-5, -5, 0, -60); g.fill(); g.restore(); } });
  at('petal', () => { g.beginPath(); g.moveTo(0, -46); g.bezierCurveTo(44, -22, 30, 38, 0, 46); g.bezierCurveTo(-30, 38, -44, -22, 0, -46); g.fill(); });
  at('butterfly', () => { for (const s of [1, -1]) { g.save(); g.scale(s, 1); g.beginPath(); g.ellipse(27, -16, 26, 20, -.6, 0, 7); g.fill(); g.beginPath(); g.ellipse(20, 20, 17, 14, .6, 0, 7); g.fill(); g.restore(); } g.beginPath(); g.ellipse(0, 2, 5, 30, 0, 0, 7); g.fill(); });
  at('drop', () => { g.beginPath(); g.moveTo(0, -50); g.bezierCurveTo(10, -20, 34, 0, 34, 20); g.arc(0, 20, 34, 0, Math.PI); g.bezierCurveTo(-34, 0, -10, -20, 0, -50); g.fill(); });
  at('dot', () => { g.beginPath(); g.arc(0, 0, 44, 0, 7); g.fill(); });
  at('ray', () => { const q = g.createLinearGradient(0, -62, 0, 62); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(.5, '#fff'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(-7, -62, 14, 124); });
  const t = new T.CanvasTexture(c); t.anisotropy = 2; return t;
}

export class Sparks {
  constructor(n = 1400) {
    this.n = n; this.i = 0; this.t = 0; const g = this.geo = new T.BufferGeometry(), A = (k, s) => { const a = new T.BufferAttribute(new Float32Array(n * s), s); a.setUsage(T.DynamicDrawUsage); g.setAttribute(k, a); return a; };
    this.a = {position: A('position', 3), vel: A('vel', 4), life: A('life', 4), look: A('look', 4), col: A('col', 4)}; this.a.life.array.fill(-9);
    this.mat = new T.ShaderMaterial({transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, uniforms: {uTime: {value: 0}, uBend: uni.bend, px: {value: 700}, map: {value: sheet()}},
      vertexShader: `attribute vec4 vel,life,look,col;uniform float uTime,uBend,px;varying vec4 vC;varying vec3 vL;varying float vAdd;
void main(){float a=(uTime-life.x)/life.y;if(a<0.||a>1.){gl_Position=vec4(9.,9.,9.,1.);gl_PointSize=0.;return;}
float t=uTime-life.x;vec3 p=position+vel.xyz*(1.-exp(-t*life.w))/max(life.w,.001);p.y-=.5*vel.w*t*t;
vec4 mv=viewMatrix*vec4(p,1.);mv.y-=uBend*mv.z*mv.z;gl_Position=projectionMatrix*mv;
float s=look.x*(1.+look.w*a)*smoothstep(0.,.08,a);gl_PointSize=clamp(s*px/max(-mv.z,.3),0.,420.);
vC=vec4(col.rgb,min(1.,(1.-a)*2.2)*smoothstep(.8,3.2,-mv.z));float r=life.z+look.z*t;vL=vec3(cos(r),sin(r),look.y);vAdd=col.a;}`,
      fragmentShader: `uniform sampler2D map;varying vec4 vC;varying vec3 vL;varying float vAdd;void main(){vec2 p=gl_PointCoord-.5;p=mat2(vL.x,vL.y,-vL.y,vL.x)*p;if(abs(p.x)>.49||abs(p.y)>.49)discard;p+=.5;float k=floor(vL.z+.5);vec2 c=vec2(mod(k,4.),floor(k/4.));float a=texture2D(map,vec2((c.x+p.x)/4.,1.-(c.y+p.y)/4.)).a*vC.a;if(a<.01)discard;gl_FragColor=vec4(vC.rgb*a*(1.+vAdd*.9),a*(1.-vAdd));}`});
    this.o = new T.Points(g, this.mat); this.o.frustumCulled = false; this.o.renderOrder = 8; this.c = new C();
  }
  // o: p, v, life, size, col, kind, g (falls), add (0..1 shine), spin, grow, drag
  add(o) {
    const i = this.i = (this.i + 1) % this.n, a = this.a; this.c.set(o.col || '#fff');
    a.position.array.set([o.p.x, o.p.y, o.p.z], i * 3); a.vel.array.set([o.v ? o.v.x : 0, o.v ? o.v.y : 0, o.v ? o.v.z : 0, o.g || 0], i * 4); a.life.array.set([this.t + (o.wait || 0), o.life || 1, Math.random() * 6.28 * (o.turn ?? 1), o.drag ?? 1.2], i * 4);
    a.look.array.set([(o.size || .4), KIND[o.kind || 'glow'], (o.spin ?? 2) * (Math.random() - .5) * 2, o.grow || 0], i * 4); a.col.array.set([this.c.r, this.c.g, this.c.b, o.add ?? 0], i * 4); this.dirty = true;
  }
  burst(p, n, f) { const v = new V(); for (let i = 0; i < n; i++) { v.randomDirection(); this.add(Object.assign({p}, f(v, i))); } }
  update(t, h) { this.t = t; this.mat.uniforms.uTime.value = t; this.mat.uniforms.px.value = h; if (this.dirty) { for (const k in this.a) this.a[k].needsUpdate = true; this.dirty = false; } }
}

// a ribbon that follows the kart in a turbo
export class Ribbon {
  constructor(n = 34) {
    this.n = n; this.pts = []; const g = new T.BufferGeometry(); this.pos = new T.BufferAttribute(new Float32Array(n * 2 * 3), 3); this.uv = new T.BufferAttribute(new Float32Array(n * 2 * 2), 2); g.setAttribute('position', this.pos); g.setAttribute('uv', this.uv);
    const ix = []; for (let i = 0; i < n - 1; i++) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); g.setIndex(ix);
    const c = document.createElement('canvas'); c.width = 4; c.height = 96; const q = c.getContext('2d'); RAINBOW.forEach((h, i) => { q.fillStyle = h; q.fillRect(0, i * 16, 4, 16); }); this.tex = new T.CanvasTexture(c); this.tex.colorSpace = T.SRGBColorSpace;
    this.mat = new T.ShaderMaterial({transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: {uBend: uni.bend, uTime: uni.time, map: {value: this.tex}, k: {value: 0}, col: {value: new C('#fff')}, mono: {value: 0}},
      vertexShader: 'varying vec2 vUv;uniform float uBend;void main(){vUv=uv;vec4 mv=viewMatrix*vec4(position,1.);mv.y-=uBend*mv.z*mv.z;gl_Position=projectionMatrix*mv;}',
      fragmentShader: 'varying vec2 vUv;uniform sampler2D map;uniform float k,uTime,mono;uniform vec3 col;void main(){float a=smoothstep(1.,.0,vUv.x)*k;a*=smoothstep(0.,.08,vUv.y)*smoothstep(1.,.92,vUv.y);vec3 c=mix(texture2D(map,vec2(.5,vUv.y)).rgb,col,mono);c+=.35*pow(.5+.5*sin(vUv.x*26.-uTime*18.),6.);gl_FragColor=vec4(c*1.25,a*.86);}'});
    this.o = new T.Mesh(g, this.mat); this.o.frustumCulled = false; this.o.renderOrder = 4;
  }
  update(p, r, on, dt) {
    const u = this.mat.uniforms.k; u.value += ((on ? 1 : 0) - u.value) * Math.min(1, dt * (on ? 12 : 3)); this.o.visible = u.value > .01; if (!this.o.visible) { this.pts.length = 0; return; }
    this.pts.unshift([p.x, p.y, p.z, r.x, r.y, r.z]); if (this.pts.length > this.n) this.pts.length = this.n;
    for (let i = 0; i < this.n; i++) { const q = this.pts[Math.min(i, this.pts.length - 1)], w = 1.05 * (1 - i / this.n * .35); this.pos.setXYZ(i * 2, q[0] - q[3] * w, q[1] + .05, q[2] - q[5] * w); this.pos.setXYZ(i * 2 + 1, q[0] + q[3] * w, q[1] + .05, q[2] + q[5] * w); this.uv.setXY(i * 2, i / (this.n - 1), 0); this.uv.setXY(i * 2 + 1, i / (this.n - 1), 1); }
    this.pos.needsUpdate = this.uv.needsUpdate = true;
  }
}

export function flames() {                               // two jets behind the kart, in kart space
  const g = new T.CylinderGeometry(.02, .10, 1, 14, 8, true); g.translate(0, .5, 0); g.rotateX(-Math.PI / 2);
  const m = new T.ShaderMaterial({transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, uniforms: {uTime: uni.time, uBend: uni.bend, k: {value: 0}, a: {value: new C('#fff2a8')}, b: {value: new C('#ff5fb8')}},
    vertexShader: 'varying float vY;varying float vA;uniform float uTime,uBend,k;void main(){vec3 p=position;vY=-p.z;p.z*=k*(1.+.18*sin(uTime*47.+p.x*9.));p.xy*=1.+.7*sin(vY*3.1);p.xy*=.7+k*.5;vA=k;vec4 mv=modelViewMatrix*vec4(p,1.);mv.y-=uBend*mv.z*mv.z;gl_Position=projectionMatrix*mv;}',
    fragmentShader: 'varying float vY;varying float vA;uniform vec3 a,b;uniform float uTime;void main(){float f=(1.-vY)*(.75+.25*sin(vY*22.-uTime*50.));gl_FragColor=vec4(mix(a,b,smoothstep(.05,.7,vY))*f*2.*min(1.,vA*1.5),1.);}'});
  const o = new T.Group(); for (const s of [1, -1]) { const q = new T.Mesh(g, m); q.position.set(.31 * s, .33, -1.24); q.renderOrder = 6; o.add(q); } o.userData.k = m.uniforms.k; o.userData.m = m; return o;
}

// ---------- word bubbles
const bubbleGeo = new T.SphereGeometry(1, 40, 28), quad = new T.PlaneGeometry(1, 1);
const bubbleMat = () => new T.ShaderMaterial({transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, uniforms: {uTime: uni.time, uBend: uni.bend, tint: {value: new C('#ff9fe0')}, hot: {value: 0}, k: {value: 1}, seed: {value: 0}},
  vertexShader: 'varying vec3 vN,vP;uniform float uTime,uBend,seed;void main(){vec3 p=position;p*=1.+.022*sin(uTime*3.+position.y*4.+seed)+.018*sin(uTime*4.3+position.x*5.+seed*2.);vec4 mv=modelViewMatrix*vec4(p,1.);vN=normalMatrix*normal;vP=mv.xyz;mv.y-=uBend*mv.z*mv.z;gl_Position=projectionMatrix*mv;}',
  fragmentShader: `varying vec3 vN,vP;uniform vec3 tint;uniform float uTime,hot,k,seed;void main(){vec3 n=normalize(vN),v=normalize(-vP);float f=1.-abs(dot(n,v));float r=pow(f,2.6);
vec3 irr=.5+.5*cos(6.2831*(vec3(0.,.33,.67)+f*1.15+n.y*.35+uTime*.08+seed));vec3 c=mix(tint,irr,.45)*(.25+r*1.5);
vec3 l=normalize(vec3(-.45,.75,.5));float s=pow(max(dot(reflect(-l,n),v),0.),42.)*1.6+pow(max(dot(reflect(-normalize(vec3(.6,-.5,.6)),n),v),0.),24.)*.45;
float a=.10+r*.62;c+=s;c+=vec3(1.,.93,.55)*hot*(.25+r*1.5);gl_FragColor=vec4(c*k*(.55+a*.6),clamp(a*k+s*.4,0.,1.)*.85);}`});
const picMat = tex => bendy(new T.MeshBasicMaterial({map: tex, transparent: true, depthWrite: false, fog: false}));

export class Bubble {
  constructor(i) {
    this.g = new T.Group(); this.cv = document.createElement('canvas'); this.cv.width = this.cv.height = 256; this.tex = new T.CanvasTexture(this.cv); this.tex.colorSpace = T.SRGBColorSpace; this.tex.anisotropy = 4;
    this.pic = new T.Mesh(quad, picMat(this.tex)); this.pic.renderOrder = 6; this.ball = new T.Mesh(bubbleGeo, bubbleMat()); this.ball.renderOrder = 7; this.ball.material.uniforms.seed.value = i * 1.7;
    const rc = document.createElement('canvas'); rc.width = rc.height = 128; const g = rc.getContext('2d'); g.translate(64, 64); const q = g.createRadialGradient(0, 0, 10, 0, 0, 62); q.addColorStop(0, 'rgba(255,255,255,.55)'); q.addColorStop(.62, 'rgba(255,255,255,.28)'); q.addColorStop(.72, 'rgba(255,255,255,1)'); q.addColorStop(.84, 'rgba(255,255,255,.95)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(-64, -64, 128, 128);
    this.ring = new T.Mesh(quad, bendy(new T.MeshBasicMaterial({map: new T.CanvasTexture(rc), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5}))); this.ring.renderOrder = 3;
    this.g.add(this.pic, this.ball, this.ring); this.g.visible = false; this.i = i; this.R = 2.15; this.pop = 0;
  }
  // put it over the road; paint(ctx) draws what is inside
  set(track, s, d, draw, col) {
    const g = this.cv.getContext('2d'); g.clearRect(0, 0, 256, 256); draw(g, 256); this.tex.needsUpdate = true; this.s = s; this.d = d; this.pop = 0; this.born = 0; this.hot = 0; this.g.visible = true; this.col = col;
    const o = track.at(s, d); this.base = o.p.clone(); this.up = o.u.clone(); this.ball.material.uniforms.tint.value.set(col); this.ring.material.color.set(col); this.ring.position.copy(o.p).addScaledVector(o.u, .09); this.ring.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(o.r, o.t, o.u)); this.ring.scale.setScalar(4.3);
  }
  update(t, dt, cam) {
    if (!this.g.visible) return; this.born = Math.min(1, this.born + dt * 2.6); const e = this.born, k = e < 1 ? 1 - Math.pow(1 - e, 3) * Math.cos(e * 9) : 1, y = 2.65 + Math.sin(t * 2.2 + this.i * 1.9) * .22;
    const p = this.pop; if (p > 0) { this.pop += dt * 3.9; if (this.pop >= 2) { this.g.visible = false; return; } }
    const grow = p > 0 ? 1 + (p - 1) * .9 : 1; this.ball.position.copy(this.base).addScaledVector(this.up, y); this.ball.scale.setScalar(this.R * k * grow); this.ball.material.uniforms.k.value = p > 0 ? 2 - p : 1; this.ball.material.uniforms.hot.value += (this.hot - this.ball.material.uniforms.hot.value) * Math.min(1, dt * 8);
    this.pic.position.copy(this.ball.position); this.pic.quaternion.copy(cam.quaternion); this.pic.scale.setScalar(this.R * 1.48 * k * (p > 0 ? 1 + (p - 1) * .6 : 1 + Math.sin(t * 3 + this.i) * .025)); this.pic.material.opacity = p > 0 ? Math.max(0, 1 - p * .95) : 1; this.ring.material.opacity = (p > 0 ? 2 - p : .8 + .2 * Math.sin(t * 5)) * (.75 + this.hot * .25); this.ring.scale.setScalar(4.3 + this.hot * .8 * (.5 + .5 * Math.sin(t * 9)));
  }
}

// a picture with a white sticker edge
export function sticker(g, img, sx, sy, sw, S, pad = 20) {
  const c = document.createElement('canvas'); c.width = c.height = S; const q = c.getContext('2d'); q.drawImage(img, sx, sy, sw, sw, pad, pad, S - 2 * pad, S - 2 * pad);
  const w = document.createElement('canvas'); w.width = w.height = S; const h = w.getContext('2d'); h.drawImage(c, 0, 0); h.globalCompositeOperation = 'source-in'; h.fillStyle = '#fff'; h.fillRect(0, 0, S, S);
  g.save(); g.shadowColor = 'rgba(70,20,110,.35)'; g.shadowBlur = 8; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; g.drawImage(w, Math.cos(a) * 7, Math.sin(a) * 7); g.shadowColor = 'transparent'; } g.restore(); g.drawImage(c, 0, 0);
}

// ---------- gems and letter coins: many copies, turning by themselves
function turning(m, h = .0) { const old = m.onBeforeCompile; m.onBeforeCompile = (s, r) => { old.call(m, s, r); s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
#ifdef USE_INSTANCING
{float a=uTime*2.6+instanceMatrix[3][0]*.5+instanceMatrix[3][2]*.5;float c=cos(a),n=sin(a);transformed.xz=mat2(c,n,-n,c)*transformed.xz;transformed.y+=sin(uTime*3.+instanceMatrix[3][0])*.10;}
#endif`).replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
#ifdef USE_INSTANCING
{float a=uTime*2.6+instanceMatrix[3][0]*.5+instanceMatrix[3][2]*.5;float c=cos(a),n=sin(a);objectNormal.xz=mat2(c,n,-n,c)*objectNormal.xz;}
#endif`); if (h) s.fragmentShader = s.fragmentShader.replace('diffuseColor.rgb*=base;', 'diffuseColor.rgb*=base;\n#ifdef USE_COLOR\ndiffuseColor.rgb*=vColor;\n#endif'); }; const key = m.customProgramCacheKey; m.customProgramCacheKey = () => key() + 'turn' + h; return m; }
export class Gems {
  constructor(max = 90) {
    this.max = max; this.mat = turning(toyMaterial({env: 1.5}), 1); this.mat.userData.u.uGlow.value = .35; this.mat.userData.u.uRim.value.set('#ffffff');
    this.o = new T.InstancedMesh(build([{m: 'gem'}], {var: {c: '#ffffff', x: 1, r: .05}}), this.mat, max); this.o.frustumCulled = false; this.o.castShadow = true; this.list = []; this.M = new T.Matrix4(); this.z = new T.Matrix4().makeScale(0, 0, 0); for (let i = 0; i < max; i++) { this.o.setMatrixAt(i, this.z); this.o.setColorAt(i, new C('#fff')); }
  }
  put(track, s, d, h = 1.15, col = '#ff6fc0') { let i = this.list.findIndex(g => !g || g.dead); if (i < 0) { if (this.list.length >= this.max) return; i = this.list.length; } const o = track.at(s, d, h); this.list[i] = {s, d, h, p: o.p.clone(), dead: false}; this.o.setMatrixAt(i, this.M.makeScale(1.35, 1.35, 1.35).setPosition(o.p)); this.o.setColorAt(i, new C(col)); this.o.instanceMatrix.needsUpdate = true; this.o.instanceColor.needsUpdate = true; this.list[i].col = col; return this.list[i]; }
  take(g) { const i = this.list.indexOf(g); g.dead = true; this.o.setMatrixAt(i, this.z); this.o.instanceMatrix.needsUpdate = true; }
  move(g, p) { g.p.copy(p); const i = this.list.indexOf(g); this.o.setMatrixAt(i, this.M.makeScale(1.35, 1.35, 1.35).setPosition(p)); this.o.instanceMatrix.needsUpdate = true; }
  clear() { this.list.forEach(g => g && !g.dead && this.take(g)); this.list = []; }
}

export class Coins {                                    // golden coins, each with one Hebrew letter
  constructor(max = 12) {
    this.max = max; this.o = new T.Group(); const mat = toyMaterial({env: 1.3}); mat.userData.u.uGlow.value = .18; const g = build([{m: 'coin'}], {var: {c: '#ffc21f', r: .22, m: .18, x: 1}}); this.list = [];
    for (let i = 0; i < max; i++) { const q = new T.Group(), c = document.createElement('canvas'); c.width = c.height = 128; const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; const me = new T.Mesh(g, mat); me.castShadow = true; q.add(me); for (const s of [1, -1]) { const f = new T.Mesh(quad, bendy(new T.MeshBasicMaterial({map: tx, transparent: true, polygonOffset: true, polygonOffsetFactor: -2}))); f.position.z = .075 * s; f.rotation.y = s < 0 ? Math.PI : 0; f.scale.setScalar(1.02); q.add(f); } q.visible = false; q.scale.setScalar(1.65); this.o.add(q); this.list.push({q, c, tx, dead: true}); }
  }
  put(track, s, d, letter, i) { const it = this.list[i]; if (!it) return; const g = it.c.getContext('2d'); g.clearRect(0, 0, 128, 128); g.font = '700 92px Fredoka, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = '#fff6d0'; g.strokeText(letter, 64, 70); g.fillStyle = '#8a3a9a'; g.fillText(letter, 64, 70); it.tx.needsUpdate = true; const o = track.at(s, d, 1.75); Object.assign(it, {s, d, letter, dead: false, i, p: o.p.clone()}); it.q.position.copy(o.p); it.f = Math.atan2(-o.t.x, -o.t.z); it.q.visible = true; return it; }
  update(t) { for (const it of this.list) if (!it.dead) { it.q.rotation.y = it.f + Math.sin(t * 2.4 + it.i * .7) * .55; it.q.position.y = it.p.y + Math.sin(t * 3 + it.i * .8) * .14; } }
  take(it) { it.dead = true; it.q.visible = false; }
  clear() { this.list.forEach(i => this.take(i)); }
}

// glowing arrows on the road
export function pad(track, s, d) {
  const g = new T.PlaneGeometry(4.6, 6.4, 6, 8), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const o = track.at(s + P.getY(i), d + P.getX(i), .10); P.setXYZ(i, o.p.x, o.p.y, o.p.z); }
  const m = new T.ShaderMaterial({transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6, uniforms: {uTime: uni.time, uBend: uni.bend}, vertexShader: 'varying vec2 vUv;uniform float uBend;void main(){vUv=uv;vec4 mv=viewMatrix*vec4(position,1.);mv.y-=uBend*mv.z*mv.z;gl_Position=projectionMatrix*mv;}',
    fragmentShader: `varying vec2 vUv;uniform float uTime;void main(){vec2 p=vUv;float e=smoothstep(0.,.05,p.x)*smoothstep(1.,.95,p.x)*smoothstep(0.,.03,p.y)*smoothstep(1.,.97,p.y);float y=fract(p.y*3.-uTime*2.2+abs(p.x-.5)*1.5);float a=smoothstep(.0,.06,y)*smoothstep(.55,.49,y);vec3 c=mix(vec3(1.,.10,.52),vec3(.30,.32,1.),p.y);c=mix(c*.80,vec3(1.,.74,.10)*1.15,a);float rim=1.-smoothstep(.0,.07,min(min(p.x,1.-p.x),min(p.y,1.-p.y)*1.4));c=mix(c,vec3(1.,.95,1.),rim*.85);gl_FragColor=vec4(c,e*.94);}`});
  const o = new T.Mesh(g, m); o.renderOrder = 2; o.frustumCulled = false; return o;
}
