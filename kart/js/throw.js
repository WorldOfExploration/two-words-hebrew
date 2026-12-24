// Everything that flies, rolls or lies on the road because she threw it. sim.js decides what happens (THROW there), this shows it.
import * as T from '../lib/three.js';
import {build, toyMaterial, mat4} from './toy.js';
import {slope} from './sim.js';
const V = T.Vector3, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), ease = x => x * x * (3 - 2 * x);
const MODEL = {banana: 'peel', watermelon: 'melon'}, BIG = {banana: 1.25, watermelon: 1.2, pear: 1.35, orange: .95};          // how big each one is; a friend's kart is about two metres wide
// what splashes when it hits, the word that pops up, and the sounds: [name, loudness, pitch, wait]
export const JUICE = {banana: ['#ffe14d', '#fff6c8'], watermelon: ['#ff3b57', '#ff8fa0', '#3fae5a'], orange: ['#ff9212', '#ffd08a'], apple: ['#ff2f3f', '#fff0d8'], strawberry: ['#ff2b4e', '#ff8fa8'], grapes: ['#8b45e0', '#c9a0ff'], lemon: ['#ffe21f', '#fffbd0'], pear: ['#c3e04a', '#f4ffd0'], balloon: ['#ff5f9a', '#ffd23f', '#5fc8ff'], cake: ['#fff4e0', '#ff9fc8', '#ffe9a8', '#ff5f9a']};
export const BAM = {banana: 'SLIP!', watermelon: 'STRIKE!', orange: 'BONK!', apple: 'BOING!', strawberry: 'SPLAT!', grapes: 'WHOOPS!', lemon: 'SOUR!', pear: 'SQUISH!', balloon: 'UP!', cake: 'SPLAT!'};
export const NOISE = {banana: [['swish', .9, 1.2], ['skid', .6], ['dizzy', .6, 1, .15]], watermelon: [['bump', 1, .7], ['boing', .7, .7, .1]], orange: [['pop', 1, .9], ['boing', .5, 1.4]], apple: [['boing', 1], ['jump', .6]], strawberry: [['slap', 1], ['splash', .6, 1.3]], grapes: [['bubble', .9], ['pop', .7, 1.5, .08], ['pop', .6, 1.8, .16], ['skid', .5]], lemon: [['gasp', .9, 1.7], ['swish', .6, 1.6]], pear: [['land', 1, .7], ['slap', .8, .7], ['boing', .6, .5, .1]], balloon: [['boing', .9], ['bubble', .8]], cake: [['slap', 1], ['dizzy', .6, 1, .1]]};

export class Thrown {
  constructor(world) { this.w = world; this.mat = toyMaterial({env: 1}); this.geo = {}; this.free = {}; this.live = new Map(); this.bits = []; this.hats = []; this.p = new V(); this.held = {k: '', t: -9, p: new V()}; }
  shape(k) {
    if (!this.geo[k]) this.geo[k] = k === 'marbles' ? build([...Array(26)].map((_, i) => ({m: 'grape', at: mat4(-7 + i * 2.39 % 14, 0, -2.3 + i * 1.73 % 4.6, 0, .8 + i % 3 * .16)}))) : build([{m: MODEL[k] || k}]);          // the grapes roll all over the road
    return this.geo[k];
  }
  get(k) { const l = this.free[k] || (this.free[k] = []); let m = l.pop(); if (!m) { m = {k, o: new T.Group(), q: new T.Mesh(this.shape(k), this.mat)}; m.q.castShadow = true; m.q.frustumCulled = false; m.o.add(m.q); this.w.scene.add(m.o); } m.o.visible = true; m.o.scale.setScalar(1); m.o.quaternion.identity(); m.q.rotation.set(0, 0, 0); m.turn = Math.random() * 6.28; m.t = 0; return m; }
  put(m) { m.o.visible = false; this.free[m.k].push(m); }
  // one of each is drawn once while the race is being built, so that no throw makes the picture stand still
  warm(kinds) { const l = [...kinds, 'marbles', 'slice'].map(k => this.get(k)); l.forEach((m, i) => { this.w.place(m.o, 12 + i, (i % 3 - 1) * 2, .5); }); return () => l.forEach(m => this.put(m)); }
  // a piece that flies off: k model, p where, v how fast
  kick(k, p, v, life = .9, size = 1, spin = 12) { const m = this.get(k); m.o.position.copy(p); this.bits.push({m, v, life, size, w: new V().randomDirection().multiplyScalar(spin)}); }
  update(t, dt, S, rv, from) {
    const W = this.w, L = this.live, p = this.p, H = this.held; for (const m of L.values()) m.seen = false; const take = (q, k) => { let m = L.get(q); if (!m) { m = this.get(k); if (H.k === k && t - H.t < .12) m.from = H.p.clone(); else { m.from = from.clone(); m.from.y += 1.3; } L.set(q, m); } m.seen = true; m.t += dt; return m; }, up = s => slope(s, S.ramps);          // up: on a jump things lie on its boards
    // she holds it up over her head until a friend has come past her
    if (S.up) { const m = take(S.up, S.up.kind), a = Math.min(1, m.t * 5); m.o.position.copy(from); m.o.position.y += 1.3 + 2.1 * ease(a) + Math.sin(m.t * 9) * .12; m.o.scale.setScalar((BIG[S.up.kind] || 1.12) * (.5 + .55 * a)); m.q.rotation.set(Math.sin(m.t * 7) * .25, m.turn + m.t * 5, 0); H.k = S.up.kind; H.t = t; H.p.copy(m.o.position); }
    for (const q of S.shots) {
      const m = take(q, q.kind), k = q.kind, f = clamp(1 - q.t / q.T, 0, 1); m.o.visible = q.t <= q.T; if (!m.o.visible) { m.from.copy(from); m.from.y += 1.3; continue; }
      if (q.r) { p.copy(rv[q.r.i].root.position); p.y += 1.5; } else p.copy(W.track.at(q.lay.s, q.lay.d, .05).p); const far = m.from.distanceTo(p), big = (BIG[k] || 1.12) * (.5 + .5 * Math.min(1, f * 4)) * (1 + Math.min(1, far / 90) * .5);
      if (k === 'pear') { const g = clamp((f - .42) / .58, 0, 1); m.o.position.lerpVectors(m.from, p, Math.min(1, f * 2.4)); m.o.position.y += g > 0 ? 15 * (1 - g * g) : 15 * Math.sin(f / .42 * Math.PI / 2); m.q.rotation.set(0, m.turn + t * 2, 0); }          // up and away, and then straight down on him
      else { m.o.position.lerpVectors(m.from, p, f); m.o.position.y += Math.sin(f * Math.PI) * (2.4 + far * .05); if (k === 'banana') m.q.rotation.set((1 - f) * 1.3, m.turn + f * 13, 0); else m.q.rotation.set(f * 8, m.turn + f * 4, 0); }
      m.o.scale.setScalar(big);
    }
    for (const q of S.road) {
      const m = take(q, q.kind === 'grapes' ? 'marbles' : q.kind), a = Math.min(1, m.t * 4), end = Math.min(1, q.life * 3);
      if (q.roll) { const R = 1.06 * BIG.watermelon; W.place(m.o, q.s, q.d, up(q.s) + R + Math.abs(Math.sin(m.t * 11)) * .35); m.q.rotation.x += q.v * dt / R; m.o.scale.setScalar(BIG.watermelon * (.5 + .5 * a)); }
      else if (q.kind === 'grapes') { W.place(m.o, q.s, 0, up(q.s) + .03); const e = .25 + .75 * ease(a); m.o.scale.set(e, end, e); m.o.position.y += Math.abs(Math.sin(a * 9)) * .5 * (1 - a); }
      else { W.place(m.o, q.s, q.d, up(q.s) + .03, m.turn); m.o.scale.set(BIG.banana * end, BIG.banana * end * (1 - Math.sin(a * Math.PI) * .45), BIG.banana * end); }          // it lands softly and wobbles
    }
    for (const [q, m] of L) if (!m.seen) { L.delete(q); this.put(m); }
    this.bits = this.bits.filter(b => { b.m.t += dt; if (b.m.t >= b.life) { this.put(b.m); return false; } b.v.y -= 21 * dt; b.m.o.position.addScaledVector(b.v, dt); b.m.q.rotation.x += b.w.x * dt; b.m.q.rotation.y += b.w.y * dt; b.m.q.rotation.z += b.w.z * dt; b.m.o.scale.setScalar(b.size * (1 - (b.m.t / b.life) ** 4)); return true; });
  }
  // the strawberry that sits on his head
  hat(i, r, left) { let h = this.hats[i]; if (!(left > 0)) { if (h) h.visible = false; return; } if (!h) { h = this.hats[i] = new T.Mesh(this.shape('strawberry'), this.mat); r.head.add(h); } h.visible = true; const k = clamp(Math.min(3.4 - left, left) * 6, 0, 1); h.scale.setScalar(.46 * k * (1 + Math.sin(left * 16) * .06)); h.position.set(0, .86, .04); h.rotation.set(-.12, 0, Math.sin(left * 9) * .22); }
}
