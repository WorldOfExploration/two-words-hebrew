// The three worlds: sky, light, land, water and everything that stands beside the road.
import * as T from '../lib/three.js';
import {LIB, build, sceneryMaterial, bendy, uni, mat4} from './toy.js';
import {skyMaterial} from './light.js';
import {Track, pieces, HALF} from './track.js';
const V = T.Vector3;

export function rand(seed) { let x = seed >>> 0 || 1; return () => { x = (Math.imul(x ^ x >>> 15, x | 1) ^ x + Math.imul(x ^ x >>> 7, x | 61)) >>> 0; x = (x + 0x6D2B79F5) >>> 0; let t = x; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const H = (a, b) => { let h = Math.imul(a, 374761393) + Math.imul(b, 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
export function noise(x, z) { const i = Math.floor(x), j = Math.floor(z), f = x - i, g = z - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return (H(i, j) * (1 - u) + H(i + 1, j) * u) * (1 - v) + (H(i, j + 1) * (1 - u) + H(i + 1, j + 1) * u) * v; }
const fbm = (x, z) => noise(x, z) * .6 + noise(x * 2.1 + 7, z * 2.1) * .28 + noise(x * 4.3, z * 4.3 + 5) * .12;
const ss = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const mix = (a, b, f) => a + (b - a) * f;
const dome = a => Math.pow(Math.max(0, Math.sin(a)), .72);

export const WORLDS = {
  beach: {
    he: 'חוֹף', tr: 'khof', en: 'Beach', say: 'beach', music: 'beach',
    track: {r: 158, y: 4.2, waves: [[2, 34, .5], [3, 21, 2.1], [5, 8, .8]], hills: [[2, 1.5, .4], [3, 1.2, 1.7]]},
    sky: {top: '#1f7dff', mid: '#69c0ff', low: '#ffeedd', under: '#7fd4e8', sun: '#fff0c4', sunDir: [-.50, .60, .52], sunK: 1, box: 1},
    fog: ['#d2efff', 110, 520], sun: ['#ffedc8', 3.0], hemi: ['#cfeaff', '#ffe6c2', 2.0], rim: '#fff3dc', glow: .05, exposure: 1.0, bloom: .32, cloud: ['#ffffff', '#b9d4f5'],
    ground: {hi: '#fff0c6', lo: '#ffdc98', wet: '#e3b878', grass: '#a4e46e'}, curb: ['#ff5c9c', '#ffffff'], shoulder: ['#ffe6b0', '#f9d594'],
    road: {a: '#f2a7c3', b: '#e88fb3', line: '#ffffff', deco: 'heart', gloss: .30},
    pads: [[.145, 0], [.355, -5.1], [.60, 5.1], [.86, 0]], ramps: [.475], tunnel: [.66, .735], arches: [['donutarch', .215], ['heartarch', .545], ['balloonarch', .905]]
  },
  forest: {
    he: 'יַעַר', tr: 'ya-ar', en: 'Forest', say: 'forest', music: 'forest',
    track: {r: 160, y: 4, waves: [[2, -26, 1.1], [3, 30, .3], [4, 12, 2.6]], hills: [[2, 2.6, .9], [3, 1.8, 2.2], [5, .7, 0]]},
    sky: {top: '#150f4a', mid: '#5a35b0', low: '#ff9ad2', under: '#5a3a8a', sun: '#fff3d6', sunDir: [.34, .40, .85], sunK: 1, stars: 1.4, moon: 1, box: .55},
    fog: ['#a675d8', 60, 380], sun: ['#c9c2ff', 2.0], hemi: ['#b49cff', '#7a8fd6', 1.7], rim: '#c8a8ff', glow: 1.25, exposure: 1.10, bloom: .75, cloud: ['#b08cf0', '#4a2f96'],
    ground: {hi: '#4fbf86', lo: '#2f8f74', wet: '#2a6f7a', grass: '#62d08a'}, curb: ['#7a5bff', '#ffd9f4'], shoulder: ['#4fbf86', '#37a07a'],
    road: {a: '#7a63c9', b: '#6a53b8', line: '#ffe9a8', deco: 'star', gloss: .42, spark: 1},
    pads: [[.12, 5.1], [.33, 0], [.64, -5.1], [.88, 0]], ramps: [.50], tunnel: [.71, .785], arches: [['heartarch', .20], ['stararch', .40], ['shroomgate', .28], ['shroomgate', .585], ['shroomgate', .60], ['balloonarch', .93]]
  },
  sky: {
    he: 'שָׁמַיִם', tr: 'sha-ma-yim', en: 'Sky', say: 'skyw', music: 'sky',
    track: {r: 165, y: 30, waves: [[2, 26, 2.2], [3, -24, .6], [5, 10, 1.4]], hills: [[2, 4.5, .2], [3, 3.2, 1.1], [4, 1.4, 2]]},
    sky: {top: '#6a78ff', mid: '#ff9fdc', low: '#fff1cf', under: '#ffd0ec', sun: '#fff0c0', sunDir: [.55, .34, -.76], sunK: 1.25, box: 1},
    fog: ['#ffd9ee', 110, 520], sun: ['#ffe8c4', 2.6], hemi: ['#fff0fc', '#ffc9ec', 2.35], rim: '#fff0ff', glow: .55, exposure: 1.0, bloom: .42, cloud: ['#fffafd', '#f3a9dd'],
    ground: null, curb: ['#ffd25c', '#ffffff'], shoulder: ['#ffffff', '#ffe9f7'],
    road: {a: '#c9b8ff', b: '#b9d8ff', line: '#ffffff', deco: 'both', gloss: .36, spark: .8, tiles: 1},
    pads: [[.16, -5.1], [.36, 0], [.58, 5.1], [.83, 0]], ramps: [.27, .70], tunnel: [.415, .485], arches: [['stararch', .205], ['heartarch', .625], ['balloonarch', .33], ['donutarch', .90]]
  }
};

function canvas(w, h, f) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; }
export function heartPath(g, x, y, s) { g.beginPath(); g.moveTo(x, y + s * .9); g.bezierCurveTo(x - s * 1.5, y - s * .1, x - s * .75, y - s * 1.15, x, y - s * .38); g.bezierCurveTo(x + s * .75, y - s * 1.15, x + s * 1.5, y - s * .1, x, y + s * .9); g.closePath(); }
export function starPath(g, x, y, R, r = R * .48, n = 5, a0 = -Math.PI / 2) { g.beginPath(); for (let i = 0; i < n * 2; i++) { const a = a0 + i * Math.PI / n, q = i & 1 ? r : R; g[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); }

function roadTexture(R, aniso) {
  const W = 1024, c = canvas(W, W, g => {
    const rn = rand(5);
    const gr = g.createLinearGradient(0, 0, W, 0); gr.addColorStop(0, R.b); gr.addColorStop(.12, R.a); gr.addColorStop(.88, R.a); gr.addColorStop(1, R.b); g.fillStyle = gr; g.fillRect(0, 0, W, W);
    if (R.tiles) { for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { g.fillStyle = (i + j) & 1 ? 'rgba(255,255,255,.17)' : 'rgba(255,180,240,.10)'; g.fillRect(i * 128, j * 128, 128, 128); g.strokeStyle = 'rgba(255,255,255,.30)'; g.lineWidth = 3; g.strokeRect(i * 128, j * 128, 128, 128); } }
    for (let i = 0; i < 5200; i++) { const x = rn() * W, y = rn() * W, s = .7 + rn() * 2.4; g.fillStyle = rn() < .5 ? `rgba(255,255,255,${.05 + rn() * .16})` : `rgba(60,20,90,${.03 + rn() * .08})`; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill(); }
    for (let i = 0; i < 26; i++) { const x = rn() * W, y = rn() * W, r = 60 + rn() * 120, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(255,255,255,${.05 + rn() * .06})`); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
    g.fillStyle = 'rgba(255,255,255,.20)';
    const deco = (x, y, k) => { if (R.deco === 'heart' || (R.deco === 'both' && k)) heartPath(g, x, y, 26); else starPath(g, x, y, 30); g.fill(); };
    deco(W * .5, W * .25, 0); deco(W * .185, W * .75, 1); deco(W * .815, W * .75, 1);
    g.fillStyle = R.line; g.globalAlpha = .92;
    for (const x of [.352, .648]) for (let j = 0; j < 2; j++) { g.beginPath(); g.roundRect(W * x - 9, W * (.10 + j * .5), 18, W * .27, 9); g.fill(); }
    g.globalAlpha = .85; g.fillRect(W * .022, 0, 10, W); g.fillRect(W * .978 - 10, 0, 10, W); g.globalAlpha = 1;
    for (const [x0, x1] of [[0, .05], [1, .95]]) { const q = g.createLinearGradient(W * x0, 0, W * x1, 0); q.addColorStop(0, 'rgba(70,20,80,.30)'); q.addColorStop(1, 'rgba(70,20,80,0)'); g.fillStyle = q; g.fillRect(0, 0, W, W); }
  });
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = aniso; return t;
}

function groundTexture(kind, aniso) {
  const c = canvas(512, 512, (g, W) => {
    const rn = rand(9); g.fillStyle = '#e9e9e9'; g.fillRect(0, 0, W, W);
    const wrap = (x, y, r, f) => { for (const a of [-W, 0, W]) for (const b of [-W, 0, W]) if (x + a > -r && x + a < W + r && y + b > -r && y + b < W + r) f(x + a, y + b); };
    for (let i = 0; i < 90; i++) { const x = rn() * W, y = rn() * W, r = 20 + rn() * 60, k = rn() < .5; wrap(x, y, r, (x, y) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, k ? 'rgba(255,255,255,.35)' : 'rgba(150,150,150,.22)'); q.addColorStop(1, k ? 'rgba(255,255,255,0)' : 'rgba(150,150,150,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); }); }
    if (kind === 'grass') for (let i = 0; i < 2600; i++) { const x = rn() * W, y = rn() * W, l = 6 + rn() * 12, a = -1.57 + (rn() - .5) * 1.1; g.strokeStyle = rn() < .55 ? `rgba(255,255,255,${.2 + rn() * .35})` : `rgba(90,110,100,${.12 + rn() * .2})`; g.lineWidth = 1.5 + rn() * 2; g.lineCap = 'round'; wrap(x, y, 16, (x, y) => { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l * .5 + 2, y + Math.sin(a) * l * .6, x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }); }
    else for (let i = 0; i < 7000; i++) { g.fillStyle = rn() < .5 ? `rgba(255,255,255,${.12 + rn() * .3})` : `rgba(150,110,70,${.06 + rn() * .15})`; g.beginPath(); g.arc(rn() * W, rn() * W, .6 + rn() * 1.5, 0, 7); g.fill(); }
  });
  const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = aniso; t.colorSpace = T.SRGBColorSpace; return t;
}

export class World {
  constructor(id, {renderer, detail = 1, shadows = true} = {}) {
    const D = this.def = WORLDS[id]; this.id = id; this.detail = detail;
    const S = this.scene = new T.Scene(), aniso = Math.min(8, renderer ? renderer.capabilities.getMaxAnisotropy() : 4);
    this.track = new Track(D.track);
    S.fog = new T.Fog(new T.Color(D.fog[0]), D.fog[1], D.fog[2]);
    this.sky = new T.Mesh(new T.SphereGeometry(900, 40, 24), skyMaterial(D.sky)); this.sky.frustumCulled = false; this.sky.renderOrder = -10; S.add(this.sky);
    const sun = this.sun = new T.DirectionalLight(D.sun[0], D.sun[1]); this.sunDir = new V(...D.sky.sunDir).normalize();
    if (id === 'forest') this.sunDir.y = Math.max(.75, this.sunDir.y), this.sunDir.normalize();
    sun.castShadow = shadows; sun.shadow.mapSize.set(detail > .6 ? 2048 : 1024, detail > .6 ? 2048 : 1024); Object.assign(sun.shadow.camera, {left: -34, right: 34, top: 34, bottom: -34, near: 1, far: 190}); sun.shadow.bias = -.0006; sun.shadow.normalBias = .05; sun.shadow.radius = 3;
    S.add(sun, sun.target, this.hemi = new T.HemisphereLight(D.hemi[0], D.hemi[1], D.hemi[2]));
    this.mat = sceneryMaterial({rim: D.rim, glow: D.glow, rimK: .30});
    this.moving = []; this.sets = []; this.tick = 0; this.lod = detail;
    this.land(aniso); this.road(aniso); this.plants(); this.air();
  }

  height(x, z) {               // the shape of the land
    const D = this.def, id = this.id, [d, i] = this.track.near(x, z, 2), y = this.track.p[i * 3 + 1], out = x * this.track.p[i * 3] + z * this.track.p[i * 3 + 2] > this.track.p[i * 3] ** 2 + this.track.p[i * 3 + 2] ** 2;
    let b;
    if (id === 'beach') { b = 2.4 + (fbm(x * .03, z * .03) - .4) * 3.2; const a = Math.atan2(x, z), hm = ss(.42, .62, noise(a * 2.2 + 9, 3)) * (out ? 1 : 0); b = mix(b, -6.5, ss(24, (out ? 70 : 62) + hm * 46, d)); b += hm * ss(17, 40, d) * ss(104, 62, d) * (9 + fbm(x * .04, z * .04) * 12); }
    else { b = y - 1 + (fbm(x * .022, z * .022) - .45) * 9 * ss(14, 50, d); b += out ? ss(34, 120, d) * 24 : 0; if (!out) b = mix(b, -5, ss(38, 74, d)); }
    return [mix(y - 1.25, b, ss(HALF + 6, HALF + 27, d)), d, out];
  }

  land(aniso) {
    const D = this.def, S = this.scene;
    if (!D.ground) { this.groundY = (x, z) => { const [, i] = this.track.near(x, z, 2); return this.track.p[i * 3 + 1]; }; this.cloudSea(); return; }
    const N = 150, R = 330, st = 2 * R / N, hs = new Float32Array((N + 1) * (N + 1)), g = new T.BufferGeometry(), pos = new Float32Array((N + 1) ** 2 * 3), uv = new Float32Array((N + 1) ** 2 * 2), tint = new Uint8Array((N + 1) ** 2 * 4), surf = new Uint8Array((N + 1) ** 2 * 4).fill(255), idx = [];
    const c = new T.Color(), hi = new T.Color(D.ground.hi), lo = new T.Color(D.ground.lo), wet = new T.Color(D.ground.wet), gr = new T.Color(D.ground.grass);
    for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) {
      const k = j * (N + 1) + i, x = -R + i * st, z = -R + j * st, [h, d, out] = this.height(x, z); hs[k] = h;
      pos.set([x, h, z], k * 3); uv.set([x / 9, z / 9], k * 2);
      const q = fbm(x * .05 + 3, z * .05); c.copy(lo).lerp(hi, ss(.25, .7, q));
      if (this.id === 'beach') { c.lerp(gr, Math.max(ss(.46, .62, fbm(x * .035 + 40, z * .035)) * ss(12, 17, d) * ss(1.2, 2.4, h), ss(4.4, 7.4, h) * ss(13, 20, d))); c.lerp(wet, ss(1.0, .1, h) * .7); }
      else c.lerp(gr, ss(.4, .7, fbm(x * .11, z * .11)) * .7);
      const s = c.getHex(T.SRGBColorSpace); tint.set([s >> 16 & 255, s >> 8 & 255, s & 255, 0], k * 4); surf[k * 4 + 2] = 0; surf[k * 4 + 3] = 0;
      if (i < N && j < N) idx.push(k, k + N + 1, k + 1, k + 1, k + N + 1, k + N + 2);
    }
    this.groundY = (x, z) => { const u = Math.max(0, Math.min(N - .001, (x + R) / st)), v = Math.max(0, Math.min(N - .001, (z + R) / st)), i = Math.floor(u), j = Math.floor(v), f = u - i, q = v - j, k = j * (N + 1) + i; return f + q < 1 ? hs[k] + (hs[k + 1] - hs[k]) * f + (hs[k + N + 1] - hs[k]) * q : hs[k + N + 2] + (hs[k + N + 1] - hs[k + N + 2]) * (1 - f) + (hs[k + 1] - hs[k + N + 2]) * (1 - q); };
    g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('uv', new T.BufferAttribute(uv, 2)); g.setAttribute('tint', new T.BufferAttribute(tint, 4, true)); g.setAttribute('surf', new T.BufferAttribute(surf, 4, true)); g.setIndex(idx); g.computeVertexNormals();
    const m = this.landMat = sceneryMaterial({rim: D.rim, glow: 0, rimK: .10}); m.map = groundTexture(this.id === 'beach' ? 'sand' : 'grass', aniso);
    // cut into tiles so that land behind the camera is skipped
    const Q = 6, by = Array.from({length: Q * Q}, () => []);
    for (let t = 0; t < idx.length; t += 3) { const k = idx[t]; by[Math.min(Q - 1, Math.floor((k / (N + 1) | 0) / N * Q)) * Q + Math.min(Q - 1, Math.floor(k % (N + 1) / N * Q))].push(idx[t], idx[t + 1], idx[t + 2]); }
    for (const ix of by) { const q = new T.BufferGeometry(); for (const k in g.attributes) q.setAttribute(k, g.attributes[k]); q.setIndex(ix); const b = new T.Box3(), v = new V(); for (let i = 0; i < ix.length; i += 5) b.expandByPoint(v.fromBufferAttribute(g.attributes.position, ix[i])); q.boundingSphere = b.getBoundingSphere(new T.Sphere()); q.boundingSphere.radius += 20; const me = new T.Mesh(q, m); me.receiveShadow = true; me.matrixAutoUpdate = false; S.add(me); }
    this.water(hs, N, R);
  }

  water(hs, N, R) {
    const D = this.def, half = new Uint16Array(hs.length); for (let i = 0; i < hs.length; i++) half[i] = T.DataUtils.toHalfFloat(hs[i]);
    const tex = new T.DataTexture(half, N + 1, N + 1, T.RedFormat, T.HalfFloatType); tex.minFilter = tex.magFilter = T.LinearFilter; tex.needsUpdate = true;
    const night = this.id === 'forest';
    const m = new T.ShaderMaterial({transparent: true, fog: true, uniforms: T.UniformsUtils.merge([T.UniformsLib.fog, {hm: {value: null}, R: {value: R}, deep: {value: new T.Color(night ? '#2a2f9a' : '#0a7fd6')}, shal: {value: new T.Color(night ? '#5fd0d8' : '#4fe3d6')}, skyC: {value: new T.Color(night ? '#c79bff' : '#c9f0ff')}, sunC: {value: new T.Color(D.sky.sun)}, sunDir: {value: new V(...D.sky.sunDir).normalize()}, spark: {value: night ? .8 : 1}}]),
      vertexShader: `varying vec3 vW;varying float vZ;uniform float uBend,uTime;
#include <fog_pars_vertex>
void main(){vec4 w=modelMatrix*vec4(position,1.);w.y+=sin(w.x*.12+uTime*1.1)*.08+cos(w.z*.1+uTime*.9)*.08;vW=w.xyz;vec4 mvPosition=viewMatrix*w;mvPosition.y-=uBend*mvPosition.z*mvPosition.z;gl_Position=projectionMatrix*mvPosition;
#include <fog_vertex>
}`,
      fragmentShader: `varying vec3 vW;uniform sampler2D hm;uniform float R,spark;uniform vec3 deep,shal,skyC,sunC,sunDir;
#include <common>
#include <fog_pars_fragment>
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 h=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1,0),vec2(127.1,311.7)),dot(i+vec2(0,1),vec2(127.1,311.7)),dot(i+1.,vec2(127.1,311.7))))*43758.5453);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}
void main(){vec2 u=(vW.xz+R)/(2.*R);float inside=step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.);float h=mix(-6.,texture2D(hm,u).r,inside);float dep=max(vW.y-h,0.);
vec2 p=vW.xz;float t=uTime;
vec2 g=vec2(n2(p*.35+vec2(t*.5,t*.2))-n2(p*.35+vec2(t*.5+.4,t*.2)),n2(p*.35+vec2(-t*.3,t*.4))-n2(p*.35+vec2(-t*.3,t*.4+.4)))*1.1+vec2(n2(p*1.3-t*.6)-.5,n2(p*1.3+t*.7+9.)-.5)*.35;
vec3 n=normalize(vec3(g.x,1.,g.y)),v=normalize(cameraPosition-vW);
float fr=pow(1.-max(dot(n,v),0.),3.);
vec3 c=mix(shal,deep,1.-exp(-dep*.42));c+=.10*sin(dep*3.-t*1.4)*exp(-dep*.9)*vec3(.6,1.,1.);
c=mix(c,skyC,fr*.62);
vec3 r=reflect(-v,n);float s=max(dot(r,sunDir),0.);c+=sunC*(pow(s,260.)*3.5+pow(s,24.)*.16)*spark;
float caus=n2(p*.9+vec2(t*.35,0.))*n2(p*.9-vec2(0.,t*.4)+5.);c+=smoothstep(.36,.62,caus)*exp(-dep*.35)*.22;
float w=n2(p*.7+t*.15)*.5+n2(p*1.9-t*.2)*.3;float foam=smoothstep(.55,.10,dep-w*.55)+smoothstep(.06,.0,abs(dep-1.05-.35*sin(t*.9)-w*.5))*.55*smoothstep(2.2,1.,dep);
c=mix(c,vec3(1.),clamp(foam,0.,1.)*.88);
gl_FragColor=vec4(c,mix(.80,1.,clamp(dep*.5+fr,0.,1.)));
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
}`});
    m.uniforms.hm.value = tex; m.uniforms.uBend = uni.bend; m.uniforms.uTime = uni.time;
    const g = new T.PlaneGeometry(1100, 1100, 72, 72); g.rotateX(-Math.PI / 2);
    const w = this.waterMesh = new T.Mesh(g, m); w.position.y = this.id === 'beach' ? 0 : -1.6; w.frustumCulled = false; w.renderOrder = 1; this.scene.add(w); this.seaY = w.position.y;
  }

  cloudSea() {
    const D = this.def, m = new T.ShaderMaterial({fog: true, uniforms: T.UniformsUtils.merge([T.UniformsLib.fog, {a: {value: new T.Color('#fff6fb')}, b: {value: new T.Color('#f7a6dc')}, sunDir: {value: new V(...D.sky.sunDir).normalize()}}]),
      vertexShader: `varying vec3 vW;uniform float uBend,uTime;
#include <fog_pars_vertex>
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 h=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1,0),vec2(127.1,311.7)),dot(i+vec2(0,1),vec2(127.1,311.7)),dot(i+1.,vec2(127.1,311.7))))*43758.5453);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}
void main(){vec4 w=modelMatrix*vec4(position,1.);w.y+=n2(w.xz*.035+uTime*.03)*9.+n2(w.xz*.09)*3.5;vW=w.xyz;vec4 mvPosition=viewMatrix*w;mvPosition.y-=uBend*mvPosition.z*mvPosition.z;gl_Position=projectionMatrix*mvPosition;
#include <fog_vertex>
}`,
      fragmentShader: `varying vec3 vW;uniform vec3 a,b,sunDir;
#include <common>
#include <fog_pars_fragment>
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 h=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1,0),vec2(127.1,311.7)),dot(i+vec2(0,1),vec2(127.1,311.7)),dot(i+1.,vec2(127.1,311.7))))*43758.5453);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}
float F(vec2 p){return n2(p*.035+uTime*.03)*9.+n2(p*.09)*3.5+n2(p*.22+uTime*.05)*1.3+n2(p*.5)*.6;}
void main(){vec2 p=vW.xz;float h=F(p),hx=F(p+vec2(1.6,0.)),hz=F(p+vec2(0.,1.6));vec3 n=normalize(vec3(h-hx,1.6,h-hz));float l=clamp(dot(n,sunDir)*.6+.45,0.,1.);float k=clamp((h-3.)/9.,0.,1.);
vec3 c=mix(b,a,clamp(k*.75+l*.55,0.,1.));c+=vec3(1.,.8,.5)*pow(max(dot(n,sunDir),0.),6.)*.25;gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
}`});
    m.uniforms.uBend = uni.bend; m.uniforms.uTime = uni.time;
    const g = new T.PlaneGeometry(1200, 1200, 110, 110); g.rotateX(-Math.PI / 2); const me = new T.Mesh(g, m); me.position.y = 2; me.frustumCulled = false; this.scene.add(me);
  }

  road(aniso) {
    const D = this.def, tr = this.track, S = this.scene, W = HALF, seg = [];
    for (let i = 0; i <= 8; i++) seg.push({d: -W + i * W / 4, h: .02});
    const m = this.roadMat = new T.MeshLambertMaterial({map: roadTexture(D.road, aniso)});
    const lowC = new T.Color(D.sky.low), u = {uSky: {value: lowC}, uGloss: {value: D.road.gloss}, uSpark: {value: D.road.spark || 0}};
    bendy(m, s => { Object.assign(s.uniforms, u);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uSky;uniform float uGloss,uSpark;varying vec3 vWp;float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}')
        .replace('#include <opaque_fragment>', `float nv=saturate(dot(normalize(vNormal),normalize(vViewPosition)));outgoingLight=mix(outgoingLight,uSky*1.05,pow(1.-nv,5.)*uGloss*1.9);
if(uSpark>0.){vec2 q=vWp.xz*3.2;vec2 i=floor(q);float n=hh(i);vec2 f=fract(q)-.5;outgoingLight+=uSpark*step(.93,n)*smoothstep(.16,.0,length(f))*(.5+.5*sin(uTime*(2.+n*5.)+n*60.))*vec3(1.,.95,1.)*1.6;}
#include <opaque_fragment>`);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp=(modelMatrix*vec4(position,1.)).xyz;'); });
    S.add(pieces(tr.strip(seg), 16, m));
    const n = tr.n, [s0, s1] = D.shoulder, sky = !D.ground;
    const kt = new T.CanvasTexture(canvas(8, 128, g => { g.fillStyle = D.curb[0]; g.fillRect(0, 0, 8, 64); g.fillStyle = D.curb[1]; g.fillRect(0, 64, 8, 64); })); kt.colorSpace = T.SRGBColorSpace; kt.wrapT = T.RepeatWrapping; kt.anisotropy = aniso;
    const km = bendy(new T.MeshLambertMaterial({map: kt, emissive: 0xffffff, emissiveMap: kt, emissiveIntensity: .10}));
    const L = s => [{d: s * (W - .06), h: .02}, {d: s * (W + .12), h: .34}, {d: s * (W + .78), h: .34}, {d: s * (W + 1.0), h: -.06}];
    const E = s => sky ? [{d: s * (W + .9), h: -.05, c: s0}, {d: s * (W + 2.4), h: -.5, c: s0}, {d: s * (W + 2.2), h: -2.2, c: s1}, {d: s * W * .5, h: -3.2, c: '#f0b6e0'}] : [{d: s * (W + .9), h: -.05, c: s0}, {d: s * (W + 3.4), h: -.32, c: s0}, {d: s * (W + 7.6), h: -1.7, c: s1}];
    const ord = a => a[0].d < a[a.length - 1].d ? a : a.slice().reverse();
    for (const s of [-1, 1]) { S.add(pieces(tr.strip(ord(L(s)), {tile: 4.6}), 12, km)); const g = tr.strip(E(s)); if (s > 0 !== true) { const a = g.index.array; for (let i = 0; i < a.length; i += 3) { const t = a[i]; a[i] = a[i + 1]; a[i + 1] = t; } const N = g.attributes.normal.array; for (let i = 0; i < N.length; i++) N[i] = -N[i]; } S.add(pieces(g, 12, this.mat)); }
    this.startLine(aniso);
  }

  startLine(aniso) {
    const tr = this.track, S = this.scene, o = tr.at(0);
    const chk = new T.CanvasTexture(canvas(512, 96, (g, w, h) => { for (let i = 0; i < 16; i++) for (let j = 0; j < 3; j++) { g.fillStyle = (i + j) & 1 ? '#ffffff' : '#ff5fa2'; g.fillRect(i * 32, j * 32, 32, 32); } })); chk.colorSpace = T.SRGBColorSpace; chk.anisotropy = aniso;
    const g = new T.PlaneGeometry(HALF * 2, 3.2, 8, 1), m = bendy(new T.MeshLambertMaterial({map: chk, polygonOffset: true, polygonOffsetFactor: -3})), q = new T.Mesh(g, m); this.place(q, 0, 0, .06); q.rotateX(-Math.PI / 2); q.receiveShadow = true; S.add(q);
    // the big start gate
    const gate = new T.Group(); this.place(gate, 2, 0, 0); S.add(gate); this.startGate = gate;
    const pg = build([{m: 'gatepost', at: mat4(HALF + 2.3, -.4, 0)}, {m: 'gatepost', at: mat4(-HALF - 2.3, -.4, 0)}], {var: {c: this.def.curb[0]}}); const pm = new T.Mesh(pg, this.mat); pm.castShadow = true; gate.add(pm);
    this.banner = new T.CanvasTexture(canvas(1024, 192, () => { })); this.banner.colorSpace = T.SRGBColorSpace; this.banner.anisotropy = aniso;
    const bw = (HALF + 2.3) * 2, bg = new T.PlaneGeometry(bw, 3.5, 24, 1), P = bg.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i) / bw * 2; P.setY(i, P.getY(i) + .9 * (1 - x * x)); P.setZ(i, .35 * Math.sin(x * 3)); } bg.computeVertexNormals();
    const bm = bendy(new T.MeshLambertMaterial({map: this.banner, emissive: 0xffffff, emissiveMap: this.banner, emissiveIntensity: .35}));
    const f = new T.Mesh(bg, bm); f.position.y = 7.0; f.rotation.y = Math.PI; f.castShadow = true; gate.add(f);
    const back = f.clone(); back.rotation.set(0, 0, 0); back.position.z = .05; gate.add(back); this.drawBanner();
  }

  drawBanner(text = 'מִלִּים עַל גַּלְגַּלִּים') {
    const c = this.banner.image, g = c.getContext('2d'), W = c.width, h = c.height, D = this.def;
    const q = g.createLinearGradient(0, 0, W, 0); [['0', D.curb[0]], ['.5', '#ff8fd0'], ['1', '#8f6bff']].forEach(([a, b]) => q.addColorStop(+a, b)); g.fillStyle = q; g.fillRect(0, 0, W, h);
    g.fillStyle = 'rgba(255,255,255,.25)'; for (let i = 0; i < 26; i++) { const x = (i * 97) % W, y = 18 + (i * 53) % (h - 30); i & 1 ? starPath(g, x, y, 13) : heartPath(g, x, y, 11); g.fill(); }
    g.fillStyle = '#fff'; g.fillRect(0, 0, W, 10); g.fillRect(0, h - 10, W, 10);
    g.font = '700 104px Fredoka, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'rtl'; g.lineJoin = 'round'; g.lineWidth = 18; g.strokeStyle = 'rgba(110,30,130,.55)'; g.strokeText(text, W / 2, h / 2 + 2); g.fillStyle = '#fff'; g.fillText(text, W / 2, h / 2 + 2);
    this.banner.needsUpdate = true;
  }

  // put an object on the road at (s, d, h), looking along it
  place(o, s, d, h = 0, turn = 0) { const q = this.track.at(s, d, h), m = new T.Matrix4().makeBasis(q.r.clone().negate(), q.u, q.t); o.position.copy(q.p); o.quaternion.setFromRotationMatrix(m); if (turn) o.rotateY(turn); return o; }

  // many copies of one model: near ones in full, far ones with the simple model, unseen ones not at all (cull picks)
  copies(name, list, {cast = true, mat = this.mat, pal, far = 1e9, always = false, flip = false} = {}) {
    if (!list.length) return []; const P = Object.assign({var: list[0].c ? {c: '#ffffff', p: 1} : {p: 1}}, pal), n = list.length, g = build([{m: name, flip}], P), g2 = !always && LIB[name + '~'] ? build([{m: name + '~', flip}], P) : null, B = g.boundingSphere, r0 = B.radius + B.center.length();
    g.computeBoundingBox(); const top = g.boundingBox.max.y, q = new T.Quaternion(), e = new T.Euler(), M = new T.Matrix4(), c = new T.Color(), p = new V(), v = new V();
    const mk = (geo, sh) => { const me = new T.InstancedMesh(geo, mat, n); me.name = name; me.setColorAt(0, c.set('#fff')); me.castShadow = sh; me.receiveShadow = geo === g; me.frustumCulled = false; me.matrixAutoUpdate = false; if (!always) { me.instanceMatrix.setUsage(T.DynamicDrawUsage); me.instanceColor.setUsage(T.DynamicDrawUsage); } this.scene.add(me); return me; };
    const S = {n, m: new Float32Array(n * 16), c: new Float32Array(n * 3), x: new Float32Array(n), z: new Float32Array(n), r: new Float32Array(n), h: new Float32Array(n), cast, far, near: Math.max(15, Math.min(72, r0 * 7)), hi: mk(g, cast), lo: g2 && mk(g2, false), key: -1};
    list.forEach((it, i) => { const s = it.s || 1; q.setFromEuler(e.set(it.rx || 0, it.ry || 0, it.rz || 0, 'YXZ')); M.compose(p.set(it.x, it.y, it.z), q, v.set(s, s * (it.sy || 1), s)).toArray(S.m, i * 16); c.set(it.c || '#ffffff').toArray(S.c, i * 3); S.x[i] = it.x; S.z[i] = it.z; S.r[i] = r0 * s; S.h[i] = top * s; });
    if (always) { S.hi.instanceMatrix.array.set(S.m); S.hi.instanceColor.array.set(S.c); } else this.sets.push(S);
    return [S.hi];
  }

  cull(cam) {
    const e = cam.matrixWorld.elements, px = e[12], pz = e[14], l = 1 / (Math.hypot(e[8], e[10]) || 1), fx = -e[8] * l, fz = -e[10] * l, tan = Math.tan(cam.fov * Math.PI / 360) * cam.aspect * 1.12 + .06, sec = Math.sqrt(1 + tan * tan), bend = Math.max(uni.bend.value, 1e-5), K = this.lod;
    for (const S of this.sets) {
      const {hi, lo, m, c} = S, A = hi.instanceMatrix.array, C = hi.instanceColor.array, A2 = lo && lo.instanceMatrix.array, C2 = lo && lo.instanceColor.array, near = (S.near * K) ** 2, far = (S.far * Math.min(1, .55 + .45 * K)) ** 2; let a = 0, b = 0, key = 7;
      for (let i = 0; i < S.n; i++) {
        const dx = S.x[i] - px, dz = S.z[i] - pz, r = S.r[i], f = dx * fx + dz * fz, D = dx * dx + dz * dz;
        if (D > far || D * bend > S.h[i] + 16) continue;
        if ((f < -r || Math.abs(dx * fz - dz * fx) > Math.max(f, 0) * tan + r * sec) && !(S.cast && D < 900)) continue;
        if (!lo || D < near) { A.set(m.subarray(i * 16, i * 16 + 16), a * 16); C[a * 3] = c[i * 3]; C[a * 3 + 1] = c[i * 3 + 1]; C[a * 3 + 2] = c[i * 3 + 2]; a++; key = Math.imul(key, 31) + i * 2 | 0; }
        else { A2.set(m.subarray(i * 16, i * 16 + 16), b * 16); C2[b * 3] = c[i * 3]; C2[b * 3 + 1] = c[i * 3 + 1]; C2[b * 3 + 2] = c[i * 3 + 2]; b++; key = Math.imul(key, 31) + i * 2 + 1 | 0; }
      }
      if (key === S.key) continue; S.key = key;
      for (const [me, k] of lo ? [[hi, a], [lo, b]] : [[hi, a]]) { me.count = k; me.visible = k > 0; if (!k) continue; for (const [at, w] of [[me.instanceMatrix, 16], [me.instanceColor, 3]]) { at.clearUpdateRanges(); at.addUpdateRange(0, k * w); at.needsUpdate = true; } }
    }
  }

  scatter(seed, n, {d = [13, 30], side = 0, s = [.9, 1.2], cols, sink = .1, y, min = 6, face = false, zone, tilt = 0, water = false, big = 1.4} = {}) {
    const rn = rand(seed), tr = this.track, out = []; this.used = this.used || [];
    n = Math.round(n * (n > 60 ? Math.max(.4, this.detail) : 1));
    for (let t = 0; t < n * 14 && out.length < n; t++) {
      const at = (zone ? zone[0] + rn() * (zone[1] - zone[0]) : rn()) * tr.len, sd = side || (rn() < .5 ? -1 : 1), off = d[0] + rn() ** 1.4 * (d[1] - d[0]), o = tr.at(at, 0), x = o.p.x + o.r.x * off * sd, z = o.p.z + o.r.z * off * sd;
      if (tr.near(x, z, 3)[0] < d[0] - 1) continue;
      if (this.def.tunnel && at / tr.len > this.def.tunnel[0] - .012 && at / tr.len < this.def.tunnel[1] + .012 && off < 22) continue;
      if (min > 1 && (at < 34 || at > tr.len - 26) && off < 24) continue;                    // room for the stands at the start
      if (min > 0 && this.used.some(u => (u[0] - x) ** 2 + (u[1] - z) ** 2 < (min + u[2]) ** 2 * .25)) continue;
      const gy = this.groundY(x, z); if (this.seaY != null && !water && gy < this.seaY + .35) continue; if (water && gy > this.seaY - 1.2) continue;
      if (min > 0) this.used.push([x, z, min]);
      out.push({x, y: (water ? this.seaY : y ?? gy) - sink, z, s: (s[0] + rn() * (s[1] - s[0])) * (d[0] > 40 ? 1 : big), ry: face ? Math.atan2(-o.r.x * sd, -o.r.z * sd) + (rn() - .5) * .5 : rn() * 6.28, rx: (rn() - .5) * tilt, rz: (rn() - .5) * tilt, c: cols && cols[Math.floor(rn() * cols.length)]});
    }
    return out;
  }

  float(mesh, f) { this.moving.push([mesh, f]); return mesh; }
  single(name, at, pal, opt = {}) { const m = new T.Mesh(build([{m: name}], Object.assign({}, pal)), opt.mat || this.mat); m.position.set(at.x, at.y, at.z); m.rotation.y = at.ry || 0; m.scale.setScalar(at.s || 1); m.castShadow = opt.cast ?? true; m.receiveShadow = true; this.scene.add(m); return m; }

  plants() {
    const P5 = ['#ff6fae', '#ffd23f', '#5fc8ff', '#a98bff', '#7be08a', '#ff9a5c'], id = this.id, tr = this.track, L = tr.len;
    // stands with a happy crowd at the start
    const st = []; for (const [s, sd] of [[14, 1], [14, -1], [-13, 1], [-13, -1]]) { const o = tr.at(s, sd * (HALF + 8.6)); st.push({x: o.p.x, y: o.p.y - 1.1, z: o.p.z, ry: Math.atan2(-o.r.x * sd, -o.r.z * sd), c: P5[(s + 20 + sd) % 3 | 0], s: 1.25, sd, k: 0}); }
    this.copies('stand', st, {cast: false});
    this.crowd = this.makeCrowd(st);
    if (id === 'beach') {
      this.copies('palm', this.scatter(1, 34, {d: [14, 30], s: [.85, 1.2], min: 8, tilt: .08})); this.copies('palm2', this.scatter(2, 26, {d: [14, 32], s: [.85, 1.25], min: 8, tilt: .08})); this.copies('palmpink', this.scatter(3, 18, {d: [14.5, 28], s: [.9, 1.2], min: 8}));
      this.copies('icecream', this.scatter(4, 12, {d: [16, 25], s: [1.0, 1.8], min: 13, tilt: .22})); this.copies('icecream2', this.scatter(5, 11, {d: [15, 24], s: [.9, 1.6], min: 12, tilt: .3}));
      this.copies('popsicle', this.scatter(6, 18, {d: [14, 23], s: [1, 1.6], min: 8, face: true, tilt: .25, cols: ['#ff6fae', '#a98bff', '#ff9a5c', '#7be08a']}));
      this.copies('umbrella', this.scatter(7, 36, {d: [14, 30], s: [.9, 1.1], min: 6, cols: P5})); this.copies('hut', this.scatter(8, 18, {d: [17, 26], s: [1.05, 1.3], min: 9, face: true, cols: ['#ff6fae', '#5fc8ff', '#ffb84d', '#8f7bff', '#4fd0a8']}));
      this.copies('beachball', this.scatter(9, 20, {d: [12.5, 24], min: 4.5, s: [.8, 1.2], sink: 0})); this.copies('sandcastle', this.scatter(10, 11, {d: [15, 25], min: 8, face: true, s: [.8, 1.15], cols: P5})); this.copies('ringfloat', this.scatter(11, 14, {d: [13, 23], min: 5, face: true, cols: P5}));
      this.copies('starfish', this.scatter(12, 60, {d: [11.5, 26], min: 0, s: [.7, 1.3], sink: .02, cols: ['#ff9a5c', '#ff7fb0', '#ffc94d', '#a98bff']}), {cast: false, far: 62}); this.copies('seashell', this.scatter(13, 60, {d: [11.5, 26], min: 0, s: [.7, 1.2], sink: .04, cols: ['#ffc2dc', '#fff0d8', '#c9b8ff']}), {cast: false, far: 62});
      this.copies('bush', this.scatter(14, 74, {d: [12.4, 36], min: 2.6, s: [.8, 1.5], cols: ['#ff5f9a', '#ffd23f', '#ffffff', '#ff8f5c', '#c08bff']})); this.copies('rocks', this.scatter(15, 26, {d: [26, 48], min: 4, s: [1, 2.4]}), {cast: false});
      this.copies('grass', this.scatter(16, 520, {d: [11.4, 30], min: 0, s: [.9, 1.7], sink: .02, cols: ['#8fe07a', '#6fd08a', '#b8e86a']}), {cast: false, far: 95}); this.copies('daisy', this.scatter(19, 90, {d: [11.4, 26], min: 0, s: [.9, 1.5], cols: ['#ffffff', '#ff9fd0', '#fff0a8', '#ffb36b']}), {cast: false, far: 95});
      this.copies('candytree', this.scatter(22, 22, {d: [24, 58], side: 1, s: [1.2, 2.0], min: 9, cols: ['#ff9fd0', '#ffc2e0', '#c2a8ff', '#a8e4ff', '#ffe59a']})); this.copies('tulip', this.scatter(23, 60, {d: [16, 48], side: 1, s: [.9, 1.7], min: 3, cols: ['#ff77b5', '#ffd24d', '#b98bff', '#ff8f5c', '#ffffff']}), {far: 130});
      this.row('gumdrop', 5.2, HALF + 2.0, ['#ff6fae', '#ffd23f', '#5fc8ff', '#a98bff', '#7be08a'], .95);
      const boats = this.scatter(17, 9, {d: [70, 120], min: 20, s: [1.5, 2.6], water: true, sink: -.1, cols: P5, side: 1}).concat(this.scatter(18, 3, {d: [70, 100], min: 20, s: [1.2, 1.6], water: true, cols: P5, side: -1}));
      for (const b of boats) { const m = this.single('sailboat', b, {var: b.c}, {cast: false}), y = m.position.y, r = b.x; this.float(m, t => { m.position.y = y + Math.sin(t * .9 + r) * .25; m.rotation.z = Math.sin(t * .8 + r) * .06; }); }
      const fl = this.single('flamingo', {x: 6, y: -.6, z: -8, s: 4.6, ry: .6}, {}, {cast: false}); this.float(fl, t => { fl.position.y = -.6 + Math.sin(t * .7) * .4; fl.rotation.z = Math.sin(t * .6) * .04; fl.rotation.y = .6 + Math.sin(t * .1) * .5; });
      const lh = tr.at(L * .30, HALF + 40); this.single('lighthouse', {x: lh.p.x, y: Math.max(this.groundY(lh.p.x, lh.p.z), -.8) - .2, z: lh.p.z, s: 2.6}, {var: '#ff5a7e'}, {cast: false});
      this.horizon(['#8fd6b0', '#9fdcc0', '#7fcabb', '#a8dcc4'], 14, [3.2, 5.2], -58);
    } else if (id === 'forest') {
      this.copies('ftree1', this.scatter(1, 44, {d: [16, 40], s: [1, 1.6], min: 9, cols: ['#a27bff', '#7a63e8', '#5f8fe8', '#4fb8c8']})); this.copies('ftree2', this.scatter(2, 44, {d: [16, 40], s: [1, 1.7], min: 9, cols: ['#ff8fd0', '#e87ad8', '#ff9fb0', '#c97bff']}));
      this.copies('ftree1', this.scatter(21, 80, {d: [46, 120], s: [2.2, 4.2], min: 9, side: 1, cols: ['#6a55c8', '#8a5fd0', '#4f7fc0', '#b866c8']}), {cast: false});
      this.copies('shroom3', this.scatter(3, 18, {d: [17, 30], s: [.9, 1.4], min: 11, cols: ['#ff5f9f', '#a77bff', '#4fd0e0', '#ff8f5c']})); this.copies('shroom', this.scatter(4, 46, {d: [13.4, 28], s: [.7, 1.2], min: 5, cols: ['#ff5f9f', '#b07bff', '#4fd0e0', '#ffb04d']})); this.copies('shroom2', this.scatter(5, 60, {d: [12.2, 25], s: [.45, 1], min: 3.2, cols: ['#ff6fae', '#b07bff', '#5fe0e8', '#ffb04d']}));
      this.copies('tulip', this.scatter(6, 60, {d: [12.4, 26], s: [.8, 1.6], min: 3.2, cols: ['#ff77b5', '#ffd24d', '#b98bff', '#7fd8ff', '#ff8f7a']})); this.copies('daisy', this.scatter(7, 170, {d: [11.4, 26], s: [.9, 1.8], min: 0, cols: ['#ffffff', '#ffc2e6', '#d6c2ff', '#fff0a8']}), {cast: false, far: 95});
      this.copies('crystals', this.scatter(8, 34, {d: [13.2, 28], s: [.8, 1.6], min: 5, cols: ['#6fd8ff', '#ff8fe0', '#a0ffd8', '#c0a0ff']})); this.copies('lantern', this.lamps(20, HALF + 2.0, 0, 1.45)); this.copies('fern', this.scatter(9, 110, {d: [11.8, 28], s: [.8, 1.7], min: 0, cols: ['#4fd09a', '#3fb8a0', '#7ae08a']}), {cast: false, far: 95});
      this.copies('grass', this.scatter(10, 760, {d: [11.2, 28], s: [1, 2], min: 0, sink: .02, cols: ['#5fe09a', '#4fc8a8', '#8ff08a']}), {cast: false, far: 95}); this.copies('stump', this.scatter(11, 14, {d: [13, 25], s: [.8, 1.2], min: 5}));
      this.copies('shroomhouse', this.scatter(12, 12, {d: [19, 27], s: [.95, 1.25], min: 15, face: true, cols: ['#ff5f8f', '#a77bff', '#ffa04d', '#4fc8e0']}));
      this.horizon(['#6a4fb0', '#7a5cc0', '#5c479f', '#8a66c4'], 20, [4.6, 8.5], -52);
      this.single('castle', {x: 0, y: -2.6, z: 0, s: 2.7, ry: 2.4}, {var: '#9a7bff'}, {cast: false}); this.single('island', {x: 0, y: -2.4, z: 0, s: 5.6}, {}, {cast: false});
    } else {
      const under = [], put = (list, k = 1, dy = -1.4) => { for (const o of list) under.push({x: o.x, y: o.y + dy - 1.05 * k, z: o.z, s: k * (.9 + Math.abs(o.x * 7 % 1) * .3), ry: o.ry}); return list.map(o => Object.assign(o, {y: o.y + dy})); };
      const isl = [], onIsle = (seed, n, o, k) => { const l = this.scatter(seed, n, Object.assign({sink: 0}, o)).map(q => Object.assign(q, {y: q.y - 2.4 + Math.sin(q.x) * 1.6})); for (const q of l) isl.push({x: q.x, y: q.y - .5 * k, z: q.z, s: k, ry: q.ry}); return l; };
      this.copies('candytree', put(this.scatter(1, 70, {d: [15, 32], s: [1, 1.6], min: 7, cols: ['#ff9fd0', '#ffc2e0', '#c2a8ff', '#a8dcff', '#fff0a8']}), 2.0)); this.copies('lollipop', put(this.scatter(2, 36, {d: [14, 23], s: [1, 1.4], min: 6, face: true, cols: ['#ff5fa0', '#a07bff', '#4fc0ff', '#ffb03f', '#6fd87a']}), 1.3));
      this.copies('cane', put(this.scatter(3, 28, {d: [14, 21], s: [1, 1.4], min: 6, cols: ['#ff4f7f', '#a07bff', '#4fc0ff']}), 1.1)); this.copies('gift', put(this.scatter(4, 32, {d: [13.4, 22], s: [.8, 1.3], min: 5, cols: ['#7ad0ff', '#ffd24d', '#a8e88a', '#c2a8ff']}), 1.3)); this.copies('balloons', put(this.scatter(5, 24, {d: [14, 25], s: [1, 1.4], min: 6}), 1.0));
      this.copies('heartlamp', this.lamps(15, HALF + 1.8, 0, 1.4)); this.copies('starlamp', this.lamps(15, HALF + 1.8, .5, 1.4));
      const cs = onIsle(7, 8, {d: [44, 84], s: [1.1, 1.6], min: 30, face: true, cols: ['#ff86bf', '#8f9bff', '#ffb35c', '#7ad0c8']}, 5.6); this.copies('castle', cs, {cast: false}); this.copies('island', isl, {cast: false});
      this.single('castle', {x: 0, y: 24, z: 0, s: 3.6, ry: .4}, {var: '#ff7ab8'}, {cast: false}); this.single('island', {x: 0, y: 22.5, z: 0, s: 9}, {}, {cast: false});
      const edge = [], rn = rand(4), stp = 2.7; for (let s = 0; s < L; s += stp) for (const sd of [-1, 1]) { const o = tr.at(s + rn() * 1.2, sd * (HALF + 2.6 + rn() * .5), -.80); edge.push({x: o.p.x, y: o.p.y, z: o.p.z, s: 1.2 + rn() * .6, ry: rn() * 6, c: '#ffffff'}); }
      this.copies('puff', edge, {cast: false}); this.copies('puff', under.map(o => Object.assign(o, {s: o.s * 1.5})), {cast: false});
      for (const f of [.12, .56, .78]) { const o = tr.at(L * f); this.single('rainbow', {x: o.p.x, y: o.p.y - 2, z: o.p.z, ry: Math.atan2(o.t.x, o.t.z), s: 1.05}, {}, {cast: false}); }
    }
    this.pieces();
    this.signs();
  }

  horizon(cols, n, [a, b], y) {
    const rn = rand(12), l = [], m = sceneryMaterial({rim: this.def.sky.low, rimK: .35, glow: .3}); m.fog = false; m.defines = {NO_BEND: 1}; m.customProgramCacheKey = () => 'far';
    for (let i = 0; i < n; i++) { const an = (i + rn() * .7) / n * 6.283, r = 430 + rn() * 90, s = a + rn() * (b - a); l.push({x: Math.sin(an) * r, y, z: Math.cos(an) * r, s, ry: rn() * 6, c: cols[Math.floor(rn() * cols.length)]}); }
    this.copies('hill', l, {cast: false, mat: m, always: true})[0].receiveShadow = false;
  }

  // the big things over the road: arches and the tunnel
  pieces() {
    const D = this.def, tr = this.track, L = tr.len, cols = {donutarch: '#ff8cc6', heartarch: '#ff6fb4', stararch: '#ffcf3f'};
    for (const [m, f] of D.arches || []) {
      if (m === 'shroomgate') { const c = ['#ff5f9f', '#a77bff', '#4fd0e0'][Math.floor(f * 100) % 3]; this.copies('shroom3', [-1, 1].map((sd, i) => { const o = tr.at(L * f + i * 7, sd * 14.2); return {x: o.p.x, y: o.p.y - 1.4, z: o.p.z, s: 2.7 + i * .35, ry: i * 2, rz: 0, c, k: 0}; })); continue; }
      const g = new T.Group(); this.place(g, L * f, 0, 0); g.updateMatrixWorld(); const e = new T.Euler().setFromQuaternion(g.quaternion, 'YXZ'); this.single(m, {x: g.position.x, y: g.position.y, z: g.position.z, ry: e.y}, {var: {c: cols[m] || '#ffffff'}});
    }
    if (D.tunnel) this.tunnel(L * D.tunnel[0], L * D.tunnel[1]);
  }

  tunnel(s0, s1) {
    const id = this.id, tr = this.track, S = this.scene, kind = {beach: 0, forest: 1, sky: 2}[id];
    const arch = (R, H, seg, dy = -.6) => { const g = new T.BufferGeometry(), m = Math.round((s1 - s0) / 2), pos = [], uv = [], ix = []; for (let i = 0; i <= m; i++) { const s = s0 + (s1 - s0) * i / m, o = tr.at(s); for (let j = 0; j <= seg; j++) { const a = Math.PI * j / seg, d = -Math.cos(a) * R, h = dy + dome(a) * H; pos.push(o.p.x + o.r.x * d + o.u.x * h, o.p.y + o.r.y * d + o.u.y * h, o.p.z + o.r.z * d + o.u.z * h); uv.push(j / seg, s - s0); if (i < m && j < seg) { const k = i * (seg + 1) + j; ix.push(k, k + seg + 1, k + 1, k + 1, k + seg + 1, k + seg + 2); } } } g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); g.computeBoundingSphere(); g.boundingSphere.radius += 12; return g; };
    const u = {uTime: uni.time, uBend: uni.bend, kind: {value: kind}, glass: {value: 0}}, vs = 'varying vec2 vU;varying vec3 vN,vP;uniform float uBend;void main(){vU=uv;vN=normalMatrix*normal;vec4 mv=modelViewMatrix*vec4(position,1.);vP=mv.xyz;mv.y-=uBend*mv.z*mv.z;gl_Position=projectionMatrix*mv;}';
    const fs = `varying vec2 vU;varying vec3 vN,vP;uniform float uTime,kind,glass;
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
void main(){float x=vU.x*34.,z=vU.y;vec3 n=normalize(vN),v=normalize(-vP);float fr=pow(1.-abs(dot(n,v)),3.);vec3 c;float a=1.;
if(glass>.5){float s=smoothstep(.93,1.,sin(x*.9+z*.25))*.35;c=vec3(.75,1.,1.)*(fr*.9+s);a=clamp(fr*.55+s*.6+.05,0.,.7);}
else if(kind<.5){float h=sin(vU.x*3.1416);float t=uTime;float ca=n2(vec2(x*.35+t*.4,z*.35))*n2(vec2(x*.35-4.,z*.35-t*.5));c=mix(vec3(.02,.20,.52),vec3(.10,.72,.92),h*.9+.05)*1.05;c+=smoothstep(.30,.58,ca)*vec3(.35,.75,.75)*(.35+h);float ray=smoothstep(.55,.95,n2(vec2(x*.5+z*.06,t*.25)))*h;c+=ray*vec3(.18,.35,.35);vec2 q=vec2(x*.8,z*.4-t*1.1);vec2 i=floor(q);float r=h2(i);vec2 f=fract(q)-.5;c+=step(.86,r)*smoothstep(.10,.06,abs(length(f)-.22))*.6;}
else if(kind<1.5){float w=n2(vec2(x*.30,z*.22))+.5*n2(vec2(x*.8,z*.6));c=mix(vec3(.10,.05,.26),vec3(.26,.14,.50),w*.8);float ve=abs(n2(vec2(x*.22+3.,z*.18))-.5);c+=smoothstep(.035,.0,ve)*mix(vec3(.2,1.,.9),vec3(1.,.45,.9),n2(vec2(z*.05,x*.1)))*1.5*(.7+.3*sin(uTime*2.+z*.3));vec2 q=vec2(x*1.1,z*.7);vec2 i=floor(q);float r=h2(i);vec2 f=fract(q)-.5-(vec2(h2(i+5.),h2(i+9.))-.5)*.6;c+=step(.70,r)*smoothstep(.13,.0,length(f))*(.5+.5*sin(uTime*(1.+r*4.)+r*50.))*vec3(1.6,1.5,1.1);}
else{float k=fract(z*.045-uTime*.35+abs(vU.x-.5)*.5)*6.;vec3 A[6];A[0]=vec3(1.,.36,.55);A[1]=vec3(1.,.65,.24);A[2]=vec3(1.,.88,.30);A[3]=vec3(.36,.85,.54);A[4]=vec3(.30,.72,1.);A[5]=vec3(.65,.48,1.);int i0=int(floor(k));int i1=i0>4?0:i0+1;vec3 p=A[0],q=A[0];for(int i=0;i<6;i++){if(i==i0)p=A[i];if(i==i1)q=A[i];}c=mix(p,q,smoothstep(.72,1.,fract(k)))*1.12;vec2 g=vec2(x*.9,z*.55);vec2 i=floor(g);float r=h2(i);vec2 f=fract(g)-.5;c+=step(.80,r)*smoothstep(.20,.0,length(f))*(.5+.5*sin(uTime*5.+r*50.))*1.3;}
gl_FragColor=vec4(c,a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`;
    const wall = new T.Mesh(arch(id === 'beach' ? 14.6 : 11.4, id === 'beach' ? 12.4 : 10.4, 22), new T.ShaderMaterial({uniforms: u, vertexShader: vs, fragmentShader: fs, side: T.DoubleSide})); wall.castShadow = true; S.add(wall);
    if (id === 'beach') { const gl = new T.Mesh(arch(11.0, 9.8, 22), new T.ShaderMaterial({uniforms: Object.assign({}, u, {glass: {value: 1}}), vertexShader: vs, fragmentShader: fs, side: T.DoubleSide, transparent: true, depthWrite: false})); gl.renderOrder = 4; S.add(gl); }
    // ribs, and a thick frame at both ends
    const rib = (R, H, w, n = 26) => { const c = new T.CatmullRomCurve3(Array.from({length: n + 1}, (_, j) => { const a = Math.PI * j / n; return new V(-Math.cos(a) * R, -.6 + dome(a) * H, 0); })); return new T.TubeGeometry(c, 40, w, 8); };
    const col = {beach: ['#ff8cc6', '#ffffff'], forest: ['#8f6bff', '#ffd9f4'], sky: ['#ffd25c', '#ffffff']}[id], put = (g, s, c, e = .25) => { const m = new T.Mesh(g, bendy(new T.MeshLambertMaterial({color: c, emissive: c, emissiveIntensity: e}))); this.place(m, s, 0, 0); m.castShadow = false; S.add(m); };
    const r1 = rib(11.0, 9.8, .24), r2 = rib(id === 'beach' ? 12.8 : 11.6, id === 'beach' ? 11.2 : 10.4, id === 'beach' ? 2.0 : 1.15); let i = 0; if (id !== 'forest') for (let s = s0 + 7; s < s1 - 4; s += 7) put(r1, s, col[i++ & 1]);
    put(r2, s0, col[0], .15); put(r2, s1, col[0], .15);
    if (id === 'forest') { const cr = [], sh = [], rn = rand(8); for (let s = s0 + 3; s < s1 - 2; s += 3.4) for (const sd of [-1, 1]) { const o = tr.at(s + rn() * 2, sd * (9.9 + rn() * .5)); (rn() < .6 ? cr : sh).push({x: o.p.x, y: o.p.y - .5, z: o.p.z, s: 1 + rn() * .8, ry: rn() * 6, rz: sd * -.35 * 0, c: ['#6fd8ff', '#ff8fe0', '#a0ffd8', '#ffb04d'][Math.floor(rn() * 4)], k: 0}); } this.copies('crystals', cr, {cast: false}); this.copies('shroom2', sh, {cast: false}); }
    if (id === 'beach') {
      const N = 30, rn = rand(6), g = build([{m: 'fish'}], {var: {c: '#ffffff', p: 1}}), me = new T.InstancedMesh(g, this.mat, N), F = Array.from({length: N}, () => ({s: rn() * (s1 - s0 - 8), a: .22 + rn() * 2.7, v: 2 + rn() * 4, k: 1 + rn() * 1.1, r: rn() * 6, dir: rn() < .5 ? 1 : -1})), c = new T.Color(); F.forEach((f, i) => me.setColorAt(i, c.set(['#ff9a3d', '#ff6fae', '#ffd23f', '#a98bff', '#7be08a', '#ff5f6e'][i % 6]))); me.frustumCulled = false; S.add(me);
      const M = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), mid = tr.at((s0 + s1) / 2).p.clone(), sc = new V();
      this.moving.push([me, t => { me.visible = this.focus ? this.focus.distanceToSquared(mid) < 140 * 140 : true; if (!me.visible) return; F.forEach((f, i) => { const len = s1 - s0 - 8, s = s0 + 4 + ((f.s + t * f.v * f.dir) % len + len) % len, a = f.a + Math.sin(t * .8 + f.r) * .12, o = tr.at(s), d = -Math.cos(a) * 12.5, h = -.6 + dome(a) * 10.9; o.p.addScaledVector(o.r, d).addScaledVector(o.u, h); q.setFromEuler(e.set(0, Math.atan2(o.t.x * f.dir, o.t.z * f.dir) + Math.sin(t * 7 + f.r) * .22, 0, 'YXZ')); me.setMatrixAt(i, M.compose(o.p, q, sc.setScalar(f.k))); }); me.instanceMatrix.needsUpdate = true; }]);
    }
  }

  // small things in a row along both edges
  row(name, every, off, cols, s = 1) { const tr = this.track, out = [], T0 = this.def.tunnel || [2, 2]; let i = 0; for (let q = 6; q < tr.len - 4; q += every, i++) { const f = q / tr.len; if (f > T0[0] - .004 && f < T0[1] + .004) continue; for (const sd of [-1, 1]) { const o = tr.at(q, sd * off, -.34); out.push({x: o.p.x, y: o.p.y, z: o.p.z, s, ry: 0, c: cols[(i + (sd > 0 ? 2 : 0)) % cols.length]}); } } this.copies(name, out, {cast: false}); }

  // lamps on both sides, every so often
  lamps(every, off, shift = 0, size = 1) { const tr = this.track, out = [], n = Math.floor(tr.len / (every * 2)); for (let i = 0; i < n; i++) { const sd = i & 1 ? 1 : -1, s = (i + shift) * every * 2; if (s < 30 || s > tr.len - 26) continue; const o = tr.at(s, sd * off); out.push({x: o.p.x, y: o.p.y - .5, z: o.p.z, ry: Math.atan2(-o.r.x * sd, -o.r.z * sd) - Math.PI / 2, s: size, c: ['#ffe9a0', '#ffc2e6', '#c2e8ff'][i % 3]}); } return out; }

  // arrow signs on the outside of the sharper bends
  signs() { const tr = this.track, out = []; let last = -99; for (let i = 0; i < tr.n; i += 3) { const k = tr.k[i], s = i * tr.ds; if (Math.abs(k) > .0135 && s - last > 13 && s > 40 && s < tr.len - 30) { last = s; const sd = k > 0 ? -1 : 1, o = tr.at(s, sd * (HALF + 2.6)); out.push({x: o.p.x, y: o.p.y - .45, z: o.p.z, s: 1.35, ry: Math.atan2(-o.t.x, -o.t.z) + (k > 0 ? -.35 : .35), flip: k < 0}); } }
    // the arrow points to +x, which is to the right for a driver who comes towards the board
    const L = out.filter(o => !o.flip), R = out.filter(o => o.flip); this.copies('arrow', L); this.copies('arrow', R, {flip: true}); }

  makeCrowd(stands) {
    const kinds = ['cat', 'bunny', 'panda', 'duck', 'penguin', 'bear', 'frog', 'pony'], rn = rand(77), all = [];
    if (!LIB.pet_cat) return null;
    stands.forEach((st, j) => { for (let row = 0; row < 3; row++) for (let i = 0; i < 6; i++) { const lx = (-4.1 + i * 1.64 + (rn() - .5) * .4) * 1.25, lz = (-row * 1.45 + .1) * 1.25, y = st.y + (.7 + row * .84) * 1.25, c = Math.cos(st.ry), s = Math.sin(st.ry); all.push({k: kinds[Math.floor(rn() * kinds.length)], x: st.x + lx * c + lz * s, y, z: st.z - lx * s + lz * c, ry: st.ry + (rn() - .5) * .5, ph: rn() * 6.28, sp: 5 + rn() * 4, s: 1.42 + rn() * .35}); } });
    const out = [];
    for (const k of kinds) { const L = all.filter(a => a.k === k); if (!L.length) continue; const me = new T.InstancedMesh(build([{m: LIB['pet_' + k + '~'] ? 'pet_' + k + '~' : 'pet_' + k}], {}), this.mat, L.length); me.frustumCulled = false; me.castShadow = false; this.scene.add(me); out.push([me, L]); }
    const M = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), sc = new V(), p = new V();
    const upd = (t, joy = 1) => { for (const [me, L] of out) { L.forEach((a, i) => { const j = Math.abs(Math.sin(t * a.sp * .6 + a.ph)) * .38 * joy; me.setMatrixAt(i, M.compose(p.set(a.x, a.y + j, a.z), q.setFromEuler(e.set(0, a.ry + Math.sin(t * 2 + a.ph) * .25, Math.sin(t * a.sp * .3 + a.ph) * .12)), sc.set(a.s, a.s * (1 + (j - .15) * .25), a.s))); }); me.instanceMatrix.needsUpdate = true; } };
    upd(0); const at = new V(stands[0].x, 0, stands[0].z);
    return {show: v => out.forEach(([m]) => m.visible = v), upd, at};
  }

  air() {
    const id = this.id, rn = rand(31), D = this.def, cl = new T.ShaderMaterial({uniforms: {a: {value: new T.Color(D.cloud[0])}, b: {value: new T.Color(D.cloud[1])}, sun: {value: new V(...D.sky.sunDir).normalize()}, sc: {value: new T.Color(D.sky.sun)}},
      vertexShader: 'varying vec3 vN,vW;varying float vH;void main(){vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal);vW=p.xyz;vH=position.y;gl_Position=projectionMatrix*viewMatrix*p;}',
      fragmentShader: `varying vec3 vN,vW;varying float vH;uniform vec3 a,b,sun,sc;void main(){vec3 n=normalize(vN),v=normalize(cameraPosition-vW);float l=dot(n,sun)*.5+.5;float k=smoothstep(.18,.80,l*.62+n.y*.24+.12);vec3 c=mix(b,a*1.08,k);float r=pow(1.-max(dot(n,v),0.),2.2);c+=r*.16;c+=sc*pow(max(dot(-v,sun),0.),6.)*r*.7;gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});
    const list = [], n = id === 'sky' ? 40 : id === 'beach' ? 26 : 14;
    for (let i = 0; i < n; i++) { const a = i / n * 6.283 + rn() * .3, R = 330 + rn() * 260, y = (id === 'sky' ? -20 + rn() * 170 : id === 'forest' ? 95 + rn() * 100 : 70 + rn() * 150); list.push({x: Math.sin(a) * R, z: Math.cos(a) * R, y, s: 7 + rn() * 10, ry: a + Math.PI + (rn() - .5), k: i % 3}); }
    this.clouds = new T.Group(); this.scene.add(this.clouds);
    ['cloud1', 'cloud2', 'cloud3'].forEach((m, j) => { const L = list.filter(o => o.k === j); const q = this.copies(m, L.map(o => Object.assign({}, o, {k: 0, c: '#fff'})), {cast: false, mat: cl, always: true}); q && q.forEach(o => { o.frustumCulled = false; this.clouds.add(o); }); });
    const bc = [['#ff6fae'], ['#8f7bff'], ['#4fc0ff'], ['#ffb03f'], ['#6fd87a']];
    if (id !== 'forest') bc.forEach(([c], i) => { const a = i * 1.26 + .4, r = i % 2 ? 95 : 235, m = this.single('hotair', {x: Math.sin(a) * r, y: (id === 'sky' ? 52 : 34) + i * 6, z: Math.cos(a) * r, s: 2.4 + (i % 3) * .6}, {var: c}, {cast: false}), y = m.position.y; this.float(m, t => { m.position.y = y + Math.sin(t * .35 + i * 2) * 3; m.rotation.y = t * .1 + i; }); });
    // floating specks: fireflies, bubbles, sparkles
    const N = Math.round((id === 'forest' ? 420 : id === 'sky' ? 260 : 70) * this.detail), p = new Float32Array(N * 3), q = new Float32Array(N * 4); for (let i = 0; i < N; i++) { p.set([rn() * 90, rn() * 26, rn() * 90], i * 3); q.set([rn(), rn(), rn(), rn()], i * 4); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('q', new T.BufferAttribute(q, 4));
    const cols = {forest: ['#fff3a0', '#a0ffe0'], beach: ['#ffffff', '#fff0c0'], sky: ['#ffffff', '#ffd0f0']}[id];
    const m = this.specks = new T.ShaderMaterial({transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: {uTime: uni.time, uBend: uni.bend, cam: {value: new V()}, a: {value: new T.Color(cols[0])}, b: {value: new T.Color(cols[1])}, px: {value: 600}, k: {value: id === 'forest' ? 1.5 : .55}},
      vertexShader: `attribute vec4 q;uniform float uTime,uBend,px;uniform vec3 cam;varying vec4 vQ;varying float vA;void main(){vec3 p=position;p.x+=sin(uTime*.35+q.x*30.)*3.;p.y+=sin(uTime*(.3+q.y*.5)+q.z*20.)*1.6+uTime*(.15+q.w*.3);p.z+=cos(uTime*.3+q.y*30.)*3.;vec3 o=cam+vec3(-45.,-7.,-45.);p=mod(p-o,vec3(90.,26.,90.))+o;vec4 mv=viewMatrix*vec4(p,1.);mv.y-=uBend*mv.z*mv.z;gl_Position=projectionMatrix*mv;float d=-mv.z;gl_PointSize=clamp((.10+q.w*.16)*px/d,1.,26.);vA=smoothstep(45.,30.,d)*smoothstep(1.5,5.,d);vQ=q;}`,
      fragmentShader: `varying vec4 vQ;varying float vA;uniform vec3 a,b;uniform float uTime,k;void main(){float r=length(gl_PointCoord-.5)*2.;float g=exp(-r*r*4.)-.02;float tw=.45+.55*sin(uTime*(1.5+vQ.x*3.)+vQ.y*40.);gl_FragColor=vec4(mix(a,b,step(.5,vQ.z))*max(g,0.)*tw*vA*k,1.);}`});
    const pts = new T.Points(g, m); pts.frustumCulled = false; pts.renderOrder = 5; this.scene.add(pts);
  }

  update(t, dt, focus, cam) {
    this.focus = focus; for (const [, f] of this.moving) f(t); if (!(this.tick++ % 3)) this.cull(cam);
    this.sky.position.copy(cam.position); this.sky.material.uniforms.uT.value = t; this.specks.uniforms.cam.value.copy(cam.position); this.clouds.rotation.y = t * .002;
    const s = this.sun, k = 68 / 2048; // move the shadow box in whole steps, so shadows do not shimmer
    s.target.position.copy(focus); s.position.copy(focus).addScaledVector(this.sunDir, 90); s.target.updateMatrixWorld();
    if (this.crowd) { const near = focus.distanceToSquared(this.crowd.at) < 130 * 130; this.crowd.show(near); if (near) this.crowd.upd(t, this.joy ?? 1); }
  }
  dispose() { const seen = new Set(); this.scene.traverse(o => { if (o.geometry && !seen.has(o.geometry)) { seen.add(o.geometry); o.geometry.dispose(); } const m = o.material; if (m && !m.userData.keep && !seen.has(m)) { seen.add(m); m.map && m.map.dispose(); for (const k in m.uniforms || {}) { const v = m.uniforms[k].value; v && v.isTexture && v.dispose(); } m.dispose(); } if (o.isInstancedMesh) o.dispose(); }); this.sun.shadow.map && this.sun.shadow.map.dispose(); }
}
