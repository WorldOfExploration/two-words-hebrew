// Drivers and karts: the girl with all her clothes, her kart, her pet, and the animal friends who race with her.
import * as T from '../lib/three.js';
import {LIB, build, paint, toyMaterial, bendy, mat4} from './toy.js';
import {faceSheet, faceMesh, MOODS, shade} from './face.js';
import {heartPath, starPath} from './worlds.js';
export {START_LOOK} from './catalog.js';
const V = T.Vector3;
export const SIZE = 1.5;                                   // how big a kart is on the road
const SEAT = [0, .50, -.16], NECK = .50, HEAD = .82;
const WHEELS = [[.66, .30, .74, .30], [-.66, .30, .74, .30], [.70, .37, -.64, .37], [-.70, .37, -.64, .37]];
export const RAINBOW = ['#ff5c8d', '#ffa63d', '#ffe14d', '#5cd98a', '#4db8ff', '#a77bff'];

// ---------- patterns for paint and clothes
const pats = {};
export function pattern(kind) {
  if (kind === 'none' || !kind) return null;
  if (pats[kind]) return pats[kind];
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.fillStyle = '#fff';
  const spots = [[64, 64], [192, 192], [192, 64 - 0], [64, 192]], big = [[64, 64, 1], [192, 192, 1], [192, 64, .62], [64, 192, .62]];
  if (kind === 'hearts') for (const [x, y, k] of big) { heartPath(g, x, y, 36 * k); g.fill(); }
  if (kind === 'stars') for (const [x, y, k] of big) { starPath(g, x, y, 46 * k, 22 * k); g.lineJoin = 'round'; g.lineWidth = 8 * k; g.strokeStyle = '#fff'; g.fill(); g.stroke(); }
  if (kind === 'dots') for (const [x, y] of [[64, 64], [192, 192]]) { g.beginPath(); g.arc(x, y, 38, 0, 7); g.fill(); }
  if (kind === 'flowers') for (const [x, y, k] of big) { for (let i = 0; i < 5; i++) { const a = i * 1.2566 - 1.57; g.beginPath(); g.arc(x + Math.cos(a) * 25 * k, y + Math.sin(a) * 25 * k, 18 * k, 0, 7); g.fill(); } g.save(); g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.arc(x, y, 12 * k, 0, 7); g.fill(); g.restore(); }
  if (kind === 'stripes') for (let i = 0; i < 4; i++) g.fillRect(i * 64, 0, 30, 256);
  if (kind === 'rainbow') RAINBOW.forEach((h, i) => { g.fillStyle = h; g.fillRect(0, i * 256 / 6, 256, 256 / 6 + 1); });
  const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return pats[kind] = t;
}
function setPattern(mat, kind, col, scale) { const u = mat.userData.u, t = pattern(kind); u.uPat.value = t || blankT(); u.uPatCol.value.set(kind === 'rainbow' ? '#ffffff' : col); u.uPatScale.value = kind === 'rainbow' ? .8 : scale; }
let bt; const blankT = () => bt || (bt = new T.DataTexture(new Uint8Array([0, 0, 0, 0]), 1, 1), bt.needsUpdate = true, bt);

const SWING = {                                           // hanging hair: [piece, x, y, z, side]
  pigtails: [['tail', .355, .10, -.06, 1], ['tail', .355, .10, -.06, -1]], braids: [['tail', .35, -.13, -.05, 1], ['tail', .35, -.13, -.05, -1]], ponytail: [['tail', 0, .27, -.38, 1]], long: [['back', 0, 0, 0, 1]]
};
const mesh = (g, m, cast = true) => { const q = new T.Mesh(g, m); q.castShadow = cast; q.receiveShadow = true; return q; };
const kill = o => { if (!o) return; o.parent && o.parent.remove(o); o.traverse(q => q.geometry && q.geometry.dispose()); };

export function dollPalette(l) {
  const dp = l.dpat && l.dpat !== 'none' ? 1 : 0;
  return {skin: {c: l.skin, x: .25}, hair: {c: l.hairc, x: .12}, bow: l.bow, dress: {c: l.dressc, p: dp}, dress2: {c: l.dress2}, shoe: l.shoe || l.bow, sock: '#ffffff', frame: l.bow, lens: {c: shade(l.bow, .45)}, wing: l.wing1 || '#ffb3e6', wing2: l.wing2 || '#8fd8ff'};
}

// ---------- the girl
export class Doll {
  constructor(look, pose = 'sit') {
    this.g = new T.Group(); this.mat = toyMaterial({env: .9}); this.sheet = faceSheet();
    this.faceMat = bendy(new T.MeshStandardMaterial({map: this.sheet.tex, transparent: true, roughness: .42, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, envMapIntensity: .6}));
    this.head = new T.Group(); this.head.position.y = NECK; this.g.add(this.head);
    this.face = mesh(faceMesh(LIB, this.sheet), this.faceMat, false); this.face.position.y = HEAD - NECK; this.head.add(this.face);
    this.arms = [new T.Group(), new T.Group()]; this.arms.forEach(a => this.g.add(a)); this.wings = [];
    this.sw = []; this.pose = pose; this.blink = 1; this.mood = 'open'; this.armPose = [[-1.32, -.62, 0], [-1.32, .62, 0]]; this.wear(look);
  }
  wear(l) {
    const o = this.look || {}, pal = dollPalette(l), ch = (...k) => k.some(x => JSON.stringify(o[x]) !== JSON.stringify(l[x])), first = !this.look;
    this.look = JSON.parse(JSON.stringify(l));
    if (first || ch('hair', 'hat', 'glasses')) {
      kill(this.hm); this.sw.forEach(s => kill(s.n)); this.sw = [];
      const at = mat4(0, HEAD - NECK, 0), full = ['helmet', 'strawberry', 'sun'].includes(l.hat), L = [{m: 'head', at}];
      L.push({m: full ? 'hair_under' : 'hair_' + l.hair, at});
      if (l.hat && l.hat !== 'none') { const k = l.hair === 'curly' && !full ? 1.24 : 1; L.push({m: 'hat_' + l.hat, at: mat4(0, HEAD - NECK + (k > 1 ? -.02 : 0), k > 1 ? -.03 : 0, 0, k)}); }
      if (l.glasses && l.glasses !== 'none') L.push({m: 'glasses_' + l.glasses, at});
      this.head.add(this.hm = mesh(build(L, pal), this.mat));
      for (const [n, x, y, z, s] of SWING[l.hair] || []) { const p = new T.Group(); p.position.set(x * s, y + HEAD - NECK, z); p.add(mesh(build([{m: `hair_${l.hair}_${n}`, flip: s < 0}], pal), this.mat)); this.head.add(p); this.sw.push({n: p, x: 0, z: 0, vx: 0, vz: 0, s, k: n === 'back' ? .35 : 1}); }
    }
    if (first || ch('dress') || this.pose !== this.was) { kill(this.tm); this.g.add(this.tm = mesh(build([{m: 'top_' + l.dress}, {m: (this.pose === 'sit' ? 'seat_' : 'low_') + l.dress}], pal), this.mat)); this.was = this.pose; }
    if (first) this.arms.forEach((a, i) => { a.position.set(i ? -.205 : .205, .36, 0); a.add(mesh(build([{m: 'arm', flip: !!i}], pal), this.mat)); });
    if (first || ch('wings')) { this.wings.forEach(kill); this.wings = []; if (l.wings && l.wings !== 'none') for (const s of [1, -1]) { const p = new T.Group(); p.position.set(.035 * s, .30, -.155); p.add(mesh(build([{m: 'wings_' + l.wings, flip: s < 0}], pal), this.mat)); this.g.add(p); this.wings.push(p); } }
    for (const m of [this.hm, this.tm, ...this.sw.map(s => s.n.children[0]), ...this.arms.map(a => a.children[0]), ...this.wings.map(w => w.children[0])]) paint(m.geometry, pal);
    setPattern(this.mat, l.dpat, l.dress2, 3.1);
    if (first || ch('eye', 'hairc', 'freckles', 'skin')) this.sheet.draw({eye: l.eye, lash: true, brow: Array.isArray(l.hairc) ? shade(l.hairc[0], -.45) : shade(l.hairc, -.35), freckles: l.freckles});
    this.sheet.mood(MOODS[this.mood]);
  }
  setPose(p) { if (p !== this.pose) { this.pose = p; this.wear(this.look); } }
  setMood(m) { if (m !== this.mood) { this.mood = m; this.sheet.mood(MOODS[m]); } }
  // st: turn (-1..1), ax (pushed back / forward), ay (bounce), joy (arms up 0..1), wave
  move(t, dt, st = {}) {
    const turn = st.turn || 0, joy = st.joy || 0, k = 1 - Math.exp(-dt * 9), e = this.e || (this.e = {turn: 0, joy: 0, ax: 0});
    e.turn += (turn - e.turn) * k; e.joy += (joy - e.joy) * k; e.ax += ((st.ax || 0) - e.ax) * k;
    const br = Math.sin(t * 2.4) * .012;
    this.head.rotation.set(-e.joy * .22 - e.ax * .10 + br + (st.nod || 0), -e.turn * .34 + (st.look || 0), e.turn * .10 + Math.sin(t * 1.3) * .015 + (st.tilt || 0));
    if (this.pose === 'sit') { const w = Math.sin(t * 13) * .16 * e.joy; [0, 1].forEach(i => { const s = i ? -1 : 1, up = e.joy; this.arms[i].rotation.set(-1.32 - up * 1.35 + e.turn * s * .22, (-.62 * (1 - up)) * s, (.12 * up + w) * s, 'YXZ'); this.arms[i].scale.setScalar(1.12); }); }
    else { const w = st.wave ? Math.sin(t * 9) * .35 : 0; this.arms[0].rotation.set(-.08 - e.joy * .3, 0, .36 + e.joy * 2.3 + br * 2); this.arms[1].rotation.set(-.08 - e.joy * .3, 0, st.wave ? -2.55 + w : -.36 - e.joy * 2.3 - br * 2); this.arms.forEach(a => a.scale.setScalar(1.05)); this.g.position.y = this.y0 + Math.abs(Math.sin(t * 6.5)) * .10 * e.joy; }
    for (const s of this.sw) {                       // hair springs
      const tx = Math.max(-.7, Math.min(1.1, (st.wind || 0) * .75 * s.k + e.ax * .25 + (st.ay || 0) * .3)), tz = Math.max(-.7, Math.min(.7, e.turn * .42 * s.k + (st.sway || 0)));
      s.vx += ((tx - s.x) * 60 - s.vx * 7) * dt; s.vz += ((tz - s.z) * 60 - s.vz * 6) * dt; s.x += s.vx * dt; s.z += s.vz * dt;
      s.n.rotation.set(s.x + Math.sin(t * 9 + s.s) * .05 * (st.wind || 0), 0, s.z + s.s * .10 * (st.wind || 0) * s.k);
    }
    const f = this.look.wings === 'bee' ? 38 : 7 + (st.wind || 0) * 5; this.wings.forEach((w, i) => { w.rotation.y = (i ? -1 : 1) * (.42 + Math.sin(t * f) * (this.look.wings === 'bee' ? .22 : .30)); });
    this.blink -= dt; if (this.mood === 'open') { if (this.blink < 0) { this.sheet.mood(1); if (this.blink < -.11) { this.blink = 1.6 + Math.random() * 3; this.sheet.mood(0); } } }
  }
  y0 = 0;
}

function platePic(name) {
  const c = document.createElement('canvas'); c.width = 384; c.height = 140; const g = c.getContext('2d');
  g.fillStyle = '#fffdf6'; g.beginPath(); g.roundRect(4, 4, 376, 132, 30); g.fill(); g.lineWidth = 9; g.strokeStyle = '#ff6fae'; g.stroke();
  if (!name) { ['#ff6fae', '#ffc53d', '#a77bff'].forEach((c, i) => { g.fillStyle = c; i === 1 ? starPath(g, 192, 72, 46, 23) : heartPath(g, 84 + i * 108, 70, 34); g.fill(); }); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; }
  const he = /[\u0590-\u05ff]/.test(name); g.direction = he ? 'rtl' : 'ltr'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#5a2a82'; let s = 86; do { g.font = `700 ${s}px Fredoka, sans-serif`; s -= 4; } while (g.measureText(name).width > 330 && s > 24); g.fillText(name, 192, 76);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
}

let shadowTex; const shadowT = () => shadowTex || (shadowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), q = g.createRadialGradient(64, 64, 8, 64, 64, 62); q.addColorStop(0, 'rgba(40,10,70,.62)'); q.addColorStop(.55, 'rgba(40,10,70,.34)'); q.addColorStop(1, 'rgba(40,10,70,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); return new T.CanvasTexture(c); })());

const wE = new T.Euler(), wM = new T.Matrix4(), wP = new V(), wQ = new T.Quaternion(), wS = new V(), far = n => LIB[n + '~'] ? n + '~' : n;
class Base {
  constructor() {
    this.root = new T.Group(); this.root.scale.setScalar(SIZE); this.tilt = new T.Group(); this.root.add(this.tilt); this.spin = 0; this.s = {roll: 0, pitch: 0, y: 0, vy: 0, sq: 0, vsq: 0, steer: 0};
    const m = bendy(new T.MeshBasicMaterial({map: shadowT(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4})); this.blob = new T.Mesh(new T.PlaneGeometry(2.3, 3.2, 2, 3), m); this.blob.rotation.x = -Math.PI / 2; this.blob.position.y = .045; this.blob.renderOrder = 2; this.root.add(this.blob);
  }
  addWheels(name, pal, mat) {                                // four wheels, one drawing step
    if (this.wh) { kill(this.wh); this.wh.dispose(); } const w = this.wh = new T.InstancedMesh(build([{m: name}], pal), mat, 4); w.castShadow = w.receiveShadow = true; w.frustumCulled = false; this.tilt.add(w); this.turnWheels(0);
  }
  turnWheels(steer) { WHEELS.forEach(([x, y, z, r], i) => { const L = x < 0; wE.set(this.spin * (i < 2 ? 1.23 : 1) * (L ? -1 : 1), (L ? Math.PI : 0) + (i < 2 ? -steer * .42 : 0), 0, 'YXZ'); this.wh.setMatrixAt(i, wM.compose(wP.set(x, y, z), wQ.setFromEuler(wE), wS.setScalar(r / .35))); }); this.wh.instanceMatrix.needsUpdate = true; }
  // st: v speed, steer -1..1, air height, drift -1..1, boost 0..1, bump
  drive(t, dt, st) {
    const s = this.s, k = 1 - Math.exp(-dt * 8); s.steer += ((st.steer || 0) - s.steer) * k; this.spin += (st.v || 0) * dt / (.35 * SIZE);
    const roll = -s.steer * .075 - (st.drift || 0) * .06, pitch = -(st.boost || 0) * .085 + (st.brake || 0) * .05 + (st.pitch || 0); s.roll += (roll - s.roll) * k; s.pitch += (pitch - s.pitch) * k;
    s.vsq += ((-s.sq) * 210 - s.vsq * 13) * dt; s.sq += s.vsq * dt;
    const buzz = Math.sin(t * 43 + this.root.id) * .006 * Math.min(1, (st.v || 0) / 20 + .3);
    this.tilt.rotation.set(s.pitch, (st.yaw || 0), s.roll); this.tilt.position.y = buzz + (st.boost || 0) * .03; this.tilt.scale.set(1 - s.sq * .5, 1 + s.sq, 1 - s.sq * .5);
    this.wh && this.turnWheels(s.steer);
    this.blob.material.opacity = Math.max(.15, 1 - (st.air || 0) * .22); this.blob.position.y = .045 - (st.air || 0) / SIZE; this.blob.scale.setScalar(1 + (st.air || 0) * .06);
  }
  squash(k) { this.s.vsq -= k; }
}

export class Hero extends Base {
  constructor(look) {
    super(); this.mat = toyMaterial({env: 1.15}); this.doll = new Doll(look, 'sit'); this.doll.g.position.set(...SEAT); this.tilt.add(this.doll.g); this.wear(look);
  }
  kartPalette(l) { const p = l.pat && l.pat !== 'none' ? 1 : 0, f = l.finish, q = p || (f && f !== 'gloss') ? 1 : 0; return {paint: {c: l.paint, p: q}, paint2: {c: l.paint2}, rim: l.rim, seat: l.seat || l.rim, tire: '#4a4560'}; }
  wear(l) {
    const o = this.look || {}, ch = (...k) => k.some(x => JSON.stringify(o[x]) !== JSON.stringify(l[x])), first = !this.look, pal = this.kartPalette(l);
    this.look = JSON.parse(JSON.stringify(l));
    if (first || ch('kart')) { kill(this.body); kill(this.tail); this.tail = null; this.tilt.add(this.body = mesh(build([{m: 'kart_' + l.kart}], pal), this.mat)); const T_ = {cat: ['kart_cat_tail', .62, -1.0], uni: ['kart_uni_tail', .66, -.98]}[l.kart]; if (T_) { this.tail = new T.Group(); this.tail.position.set(0, T_[1], T_[2]); this.tail.add(mesh(build([{m: T_[0]}], pal), this.mat)); this.tilt.add(this.tail); } }
    if (first || ch('wheel')) this.addWheels('wheel_' + l.wheel, pal, this.mat);
    for (const m of [this.body, this.tail && this.tail.children[0], this.wh]) m && paint(m.geometry, pal);
    setPattern(this.mat, l.pat, l.paint2, 1.55); const u = this.mat.userData.u; u.uGlitter.value = l.finish === 'glitter' ? 1 : 0; u.uPearl.value = l.finish === 'pearl' ? 1 : 0;
    if (first || ch('pet')) { kill(this.pet); this.pet = null; if (l.pet && l.pet !== 'none') { this.pet = new T.Group(); this.pet.position.set(0, .70, -.86); this.pet.rotation.y = Math.PI; this.pet.scale.setScalar(.60); this.pet.add(mesh(build([{m: 'pet_' + l.pet}], {}), this.petMat || (this.petMat = toyMaterial({coat: false, env: .7})))); this.tilt.add(this.pet); } }
    if (first || ch('name')) { if (this.plate) { this.plate.material.map.dispose(); kill(this.plate); this.plate = null; } { this.plate = new T.Mesh(new T.PlaneGeometry(.46, .168), bendy(new T.MeshStandardMaterial({map: platePic(l.name), transparent: true, roughness: .35}))); this.plate.position.set(0, .345, -1.182); this.plate.rotation.y = Math.PI; this.tilt.add(this.plate); } }
    this.doll.wear(l);
  }
  drive(t, dt, st) {
    super.drive(t, dt, st); const s = this.s;
    this.doll.move(t, dt, {turn: s.steer, joy: st.joy, ax: st.boost || 0, wind: Math.min(1.3, (st.v || 0) / 30 + (st.boost || 0) * .5), ay: st.air ? .8 : 0, look: st.look, nod: st.nod});
    if (this.tail) { this.tail.rotation.z = Math.sin(t * 5) * .22 - s.steer * .3; this.tail.rotation.x = Math.sin(t * 3.4) * .08 + (st.boost || 0) * .25; }
    if (this.pet) { const j = Math.abs(Math.sin(t * 5.2)); this.pet.position.y = .70 + j * (.02 + (st.joy || 0) * .10); this.pet.rotation.z = s.steer * .22 + Math.sin(t * 2.6) * .05; this.pet.rotation.y = Math.PI + Math.sin(t * .9) * .28; this.pet.scale.set(.60, .60 * (1 + (.5 - j) * .05), .60); }
  }
  dispose() { this.root.traverse(o => { o.geometry && o.geometry.dispose(); }); }
}

export const RIVALS = [
  {id: 'lion', kart: 'star', paint: '#ff9a2e', paint2: '#ffe14d', rim: '#ffe14d', top: '#4d8bff', scarf: '#ff4f5e', fur: '#ffc65a'},
  {id: 'frog', kart: 'car', paint: '#ffd23f', paint2: '#ffffff', rim: '#4fc96a', top: '#ff7ab8', scarf: '#ffffff', fur: '#62cf56'},
  {id: 'elephant', kart: 'bug', paint: '#5fc8ff', paint2: '#4b3fa8', rim: '#ffffff', top: '#ffd23f', scarf: '#ff6fae', fur: '#8fb4e8'},
  {id: 'fox', kart: 'cat', paint: '#8f6bff', paint2: '#ffc2e6', rim: '#ff9ad2', top: '#35c9b8', scarf: '#ffd23f', fur: '#ff7a33'},
  {id: 'panda', kart: 'car', paint: '#3fcf9a', paint2: '#fff3c9', rim: '#ff6f7f', top: '#ff5f7f', scarf: '#5fc8ff', fur: '#3a3148'}
];
let rivalMat;
export class Rival extends Base {
  constructor(r) {
    super(); this.id = r.id; if (!rivalMat) { rivalMat = toyMaterial({env: .9}); rivalMat.userData.keep = true; } const m = rivalMat, pal = {paint: r.paint, paint2: r.paint2, rim: r.rim, rim2: '#ffffff', seat: r.rim, tire: '#4a4560', dress: r.top, dress2: r.scarf, scarf: r.scarf, fur: null};
    const Y = SEAT[1], Z = SEAT[2], arm = {fur: {c: r.fur}};
    this.tilt.add(this.body = mesh(build([{m: far('lo_' + r.kart)}, {m: far('rival_top'), at: mat4(0, Y, Z)}, {m: far('rival_arm'), at: mat4(.205, Y + .36, Z, -.62, 1.12, -1.32), pal: arm}, {m: far('rival_arm'), at: mat4(-.205, Y + .36, Z, .62, 1.12, -1.32), flip: true, pal: arm}], pal), m));
    this.head = new T.Group(); this.head.position.set(0, Y + NECK, Z); this.head.add(mesh(build([{m: far('ahead_' + r.id), at: mat4(0, HEAD - NECK, 0, 0, 1.06)}], {}), m)); this.tilt.add(this.head);
    this.addWheels(far('lo_wheel'), pal, m); this.ph = r.id.length * 1.7;
  }
  drive(t, dt, st) { super.drive(t, dt, st); const s = this.s; this.head.rotation.set(Math.sin(t * 2.2 + this.ph) * .03 - (st.joy || 0) * .2, -s.steer * .3 + (st.look || 0) + Math.sin(t * .8 + this.ph) * .12, s.steer * .1 + Math.sin(t * 3 + this.ph) * .03 + (st.joy || 0) * Math.sin(t * 9) * .15); }
}
