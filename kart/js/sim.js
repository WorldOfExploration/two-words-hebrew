// The race itself, without any drawing or sound: what happens when. race.js shows it, the tests run it on its own.
import {HALF, LANE} from './track.js';
import {others, letterSet, letterOk, first, letters} from './words.js';
export const LAPS = 2, FINISH = 2, START = -24, GATE_LANES = {2: [-4.2, 4.2], 3: [-LANE, 0, LANE]};
// v: metres a second. She keeps this speed the whole race long, also while a question is open and whenever she moves to the side: only the brake, a wrong picture and a
// pit stop slow her, a turbo makes her faster. step: metres between two gates. say: so many metres before its pictures a question opens. look: the seconds she has at
// least to look at it (one that opens late is driven a little slower, evenly from its first moment on). skill: how good each friend is at the words
export const SPEEDS = [{v: 25, words: 5, step: 186, say: 130, look: 5.1, skill: [.10, .20, .30, .42, .55]}, {v: 31, words: 6, step: 186, say: 144, look: 4.4, skill: [.20, .35, .48, .58, .66]}, {v: 37, words: 6, step: 186, say: 156, look: 4, skill: [.30, .45, .58, .68, .76]}];
export const SIDE = 24;                                                   // how fast she slides to the side, metres a second
export const RAMP = 1.16, RAMPLEN = 5.6;                                  // height and length of a jump
// how high the road is on the way up a jump
export const slope = (s, ramps) => { for (const r of ramps) if (s > r - RAMPLEN && s <= r) { const x = (s - r + RAMPLEN) / RAMPLEN; return RAMP * (x < .4 ? x * .68 : x < .7 ? .272 + (x - .4) * 1.4 : .692 + (x - .7) * 1.027); } return 0; };
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
// things to throw: she has one at the start and wins one with every right answer. Each is a word of the list (its picture, its Hebrew, its voice).
// t: seconds in the air (roll: it rolls along the road, lay: it lies on the road and waits, wide: how far to the side it catches, left: how many friends it can catch)
// what it does to a friend: stun = seconds he is held up, back = metres he falls back, the others = seconds of a funny look:
// whirl = spins round, flip = turns over in the air, up = is thrown into the air, small = shrinks, flat = squashed, jam = sits on his head, so he drives zigzag
export const THROW = {
  banana: {t: .5, lay: 8, wide: 2.4, left: 1, stun: 1.8, back: 2.5, whirl: 1.5, slide: 1}, watermelon: {roll: 3.6, left: 3, stun: 2, back: 1.5, flip: 1.1}, orange: {t: .5, n: 3, stun: 1.1, back: 1, whirl: 1.5}, apple: {t: .5, stun: 1.8, back: 2.5, up: 10}, strawberry: {t: .5, stun: 2.4, back: 2.5, jam: 3.4},
  grapes: {t: .55, lay: 4, wide: 20, left: 3, stun: 1.5, back: 1.5, whirl: 1.5}, lemon: {t: .5, stun: 2.8, back: 3, small: 4}, pear: {t: 1, stun: 2.4, back: 2.5, flat: 2.8}, balloon: {t: .55, stun: 3.3, back: 4}, cake: {t: .55, stun: 2, back: 2.5, whirl: 1.5}, star: {}
};
export const TOYS = Object.keys(THROW), LOOKS = ['whirl', 'flip', 'flat', 'small', 'jam'], BASKET = 2, BRAKE = .42;          // two more wait in the basket. With the brake held the kart still rolls at this part of its speed

// where the word gates stand: even steps, never on the start line, a jump or the last stretch
export function gatePlaces(L, ramps, step = 160) {
  const end = L * LAPS - 62, n = Math.floor((end - 128) / step), st = (end - 128) / n, out = [];
  for (let i = 0; i <= n; i++) { let s = 128 + i * st; for (let k = 0; k < 6; k++) { const f = ((s % L) + L) % L, r = ramps.find(r => f > r * L - 16 && f < r * L + 62); if (r != null) s = Math.floor(s / L) * L + (f - r * L < 20 ? r * L - 20 : r * L + 64); const g = ((s % L) + L) % L; if (g < 34) s += 34 - g; else if (g > L - 24) s -= g - (L - 24); } out.push(Math.min(s, end)); }
  return out;
}

export class Sim {
  constructor({track, def, words, speed = 0, level = 1, rnd = Math.random, on = () => { }}) {
    Object.assign(this, {track, words, level, rnd, on}); this.L = track.len; this.sp = SPEEDS[speed]; this.easy = speed === 0; this.t = 0; this.state = 'grid'; this.end = this.L * LAPS + FINISH;
    this.me = {s: START, d: 0, vd: 0, v: 0, h: 0, vh: 0, boost: 0, slow: 0, magic: 0, brake: 0, spin: 0, touched: 9, drift: 0, star: 0}; this.me.super = 0; this.pitAt = []; this.pit = null; this.pits = 0; this.toy = null; this.toyT = 0; this.basket = []; this.bag = []; this.shots = []; this.road = []; this.up = null; this.hits = 0; this.tease = null; this.teaseT = 3; this.rush = 0; this.ansT = -9; this.input = {aim: null, dir: 0, brake: false}; this.meter = 0; this.ready = 0; this.streak = 0; this.gems = 0; this.right = this.asked = 0; this.per = new Map(); this.place = 6; this.best = 0;
    this.pads = []; this.ramps = []; for (let l = 0; l < LAPS; l++) { for (const [f, d] of def.pads) this.pads.push({s: (f + l) * this.L, d, on: 0}); for (const f of def.ramps) this.ramps.push((f + l) * this.L); } this.ramps.sort((a, b) => a - b);
    this.rivals = this.sp.skill.map((a, i) => ({i, a, gap: [5, 9, 13, 17, 21][i], goal: [6, 10, 14, 18, 22][i], s: START + [5, 9, 13, 17, 21][i], d: [-3.4, 3.4, -6.4, 6.4, -2.6][i], td: [-3.4, 3.4, -6.4, 6.4, -2.6][i], v: 0, h: 0, vh: 0, next: 1 + i * .5, hop: 0, steer: 0, stun: 0, whirl: 0, flip: 0, flat: 0, small: 0, jam: 0}));
    this.gates = gatePlaces(this.L, def.ramps, this.sp.step).map((s, i) => ({i, s, state: 0})); this.fill(); this.gemList = []; this.coins = []; this.layGems(); this.layJelly(); this.arm(0); { let x = 1 + words.reduce((a, w) => (a * 31 + w.id.charCodeAt(w.id.length - 1) + w.id.length) % 2147483000, 7 + speed); this.rnd2 = rnd === Math.random ? Math.random : () => (x = x * 48271 % 2147483647) / 2147483647; }          // toys and pit stops draw their own lots, so they never change the order of the questions
    // pit stops: two in every lap, a little after a word gate. Everything stands still, a word is asked without any hurry
    for (let l = 0; l < LAPS; l++) { const G = this.gates.filter(g => Math.floor(g.s / this.L) === l && g.s + 12 < this.end - 30); if (G.length) for (const f of [.3, .72]) { const s = G[Math.min(G.length - 1, Math.floor(G.length * f))].s + Math.max(12, Math.min(34, this.sp.step - this.sp.say - 8));          /* after the cheer for the gate, well before the next question */ if (!this.pitAt.includes(s)) this.pitAt.push(s); } } this.pitAt.sort((a, b) => a - b);
  }
  emit(k, o = {}) { this.on(k, o); }
  // the order of the questions: nearly every word comes twice (the pit stops ask too), and one gate asks for a side of the road, in a long race two: once left, once right
  fill() {
    const n = this.gates.length, W = this.words, order = []; for (let r = 0; order.length < n; r++) { const a = W.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(this.rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } if (order.length && a[0] === order[order.length - 1]) a.push(a.shift()); order.push(...a); }
    this.queue = order.map(w => ({w})); const sides = (n > 11 && !this.easy ? [3, 7] : [5]).filter(i => i < n - 1); sides.forEach((p, k) => this.queue.splice(p, 0, {side: (this.rnd() < .5) === !k ? 1 : -1}));
  }
  arm(i) {
    const g = this.gates[i]; if (!g) return; const q = this.queue.shift(), seen = q.w && this.per.get(q.w.id); g.word = q.w || null; g.side = q.side || 0; g.state = 1; g.help = q.help || 0;
    if (g.side) { g.lanes = GATE_LANES[2]; g.opts = ['gift', 'gift']; g.ok = g.side > 0 ? 1 : 0; return; }
    const n = q.help || (this.easy && !seen && i < 2) ? 2 : 3, lv = this.level === 2 && letterOk(g.word) ? 2 : this.level === 3 ? 3 : 1; g.level = lv; g.lanes = GATE_LANES[n]; g.ok = Math.floor(this.rnd() * n);
    const no = lv === 2 ? letterSet(g.word, n - 1, this.rnd, this.easy) : others(g.word, n - 1, this.words, this.rnd, this.easy || lv === 1), yes = lv === 2 ? first(g.word.he) : g.word; g.opts = []; for (let k = 0, j = 0; k < n; k++) g.opts.push(k === g.ok ? yes : no[j++]);
  }
  layGems() {                                                // lines of gems between the gates, and an arc over every jump
    const G = this.gates, pat = [k => 0, k => Math.sin(k * .7) * 4.6, k => 5.1, k => -5.1, k => (k - 3.5) * 1.5, k => (3.5 - k) * 1.5]; let id = 0;
    for (const r of this.ramps) for (let k = 0; k < 5; k++) this.gemList.push({id: id++, s: r + 7 + k * 3.6, d: 0, h: 2.6 + Math.sin((k + 1) / 6 * Math.PI) * 2.0});
    for (let i = -1; i < G.length; i++) { const a = i < 0 ? 24 : G[i].s + 66, b = i + 1 < G.length ? G[i + 1].s - 34 : this.end - 12; if (b - a < 22) continue; const f = pat[Math.floor(this.rnd() * pat.length)], m = 8, st = Math.min(5, (b - a) / m); for (let k = 0; k < m; k++) { const s = a + (b - a - st * (m - 1)) / 2 + k * st; if (this.ramps.some(r => s > r - 6 && s < r + 44)) continue; this.gemList.push({id: id++, s, d: f(k), h: 1.15}); } }
  }
  // jelly to bounce on: only where nothing else needs her attention
  layJelly() {
    this.jelly = []; let id = 5000; for (let k = 0; k < 60 && this.jelly.length < 6; k++) { const s = 60 + this.rnd() * (this.end - 140); if (this.gates.some(g => s > g.s - 52 && s < g.s + 26) || this.ramps.some(r => s > r - 34 && s < r + 48) || this.pads.some(p => Math.abs(p.s - s) < 16) || this.jelly.some(j => Math.abs(j.s - s) < 130)) continue; const d = [-4.6, 0, 4.6][Math.floor(this.rnd() * 3)]; this.jelly.push({i: this.jelly.length, s, d, on: -9}); this.gemList = this.gemList.filter(g => g.id >= 5000 || Math.abs(g.s - s) > 9); for (let q = 0; q < 4; q++) this.gemList.push({id: id++, s: s + 4 + q * 3, d, h: 2.2 + Math.sin((q + 1) / 5 * Math.PI) * 1.7}); }
  }
  go() { this.state = 'race'; this.t = 0; this.giveToy(); }
  boost(t, k = 1) { const m = this.me; m.boost = Math.max(m.boost, t); m.slow = 0; }
  useMagic() { if (!this.ready || this.state !== 'race') return false; this.ready = 0; this.meter = 0; this.me.magic = 5.5; this.me.slow = 0; for (const r of this.rivals) r.goal = Math.max(-34, r.goal - 7); this.emit('magic'); return true; }
  // the next thing for her basket: every kind comes once before one comes again, the banana peel very early. Never one whose word is asked in this
  // race (its picture must not be taken for an answer)
  giveToy() {
    const full = this.toy || this.up; if (full && this.basket.length >= BASKET) return; if (!this.bag.length) { const free = TOYS.filter(t => !this.words.some(w => w.en === t)), L = free.length ? free : TOYS.slice(); for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(this.rnd2() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } if (L.length > 1 && L[L.length - 1] === this.lastToy) L.unshift(L.pop()); const b = L.indexOf('banana'); if (!this.lastToy && b >= 0) { L.splice(b, 1); L.push('banana'); } this.bag = L; }
    const k = this.lastToy = this.bag.pop(); if (full) { this.basket.push(k); this.emit('basket', {n: this.basket.length}); } else this.hand(k);
  }
  hand(k) { this.toy = k; this.toyT = 3; this.emit('toy', {kind: k, more: this.basket.length}); }
  // she throws: at the friend in front of her. When nobody is there, she would not see the hit: so the thing goes up in her hand, the closest friend
  // behind her shoots past, and then it flies at him. Not near the finish (there only the answers count): there it goes at one close by
  useToy() {
    if (!this.toy || this.up || this.state !== 'race') return false; const k = this.toy, m = this.me, can = q => !q.stun && !(q.out > 0); this.toy = null; this.toyGap = .5;
    const r = k === 'star' || this.end - m.s < 380 || this.rivals.some(q => can(q) && this.ahead(q)) ? null : this.rivals.filter(q => can(q) && m.s - q.s < 60).sort((a, b) => b.s - a.s)[0]; if (!r) return this.launch(k);
    if (m.s - r.s > 12) r.d = this.side(); /* nobody sees him there */ r.bump = this.t + 1.5; this.tease = r; this.teaseT = 2.5; this.teaseMax = 6; this.rush = 2.4; this.up = {kind: k, rival: r, t: 2.4}; this.emit('up', this.up); return true;
  }
  ahead(q) { const m = this.me, a = q.s - m.s; return a > 0 && a < 95 && a + (q.v - m.v) * .6 > 2; }          // he is in front of her, and still will be when it gets there
  side() { const d = this.me.d; return clamp(d + (d > 0 ? -4.6 : 4.6), -6.8, 6.8); }          // where he passes her
  // it flies. With nobody near (and with the star) she becomes a shooting star
  launch(k) {
    const K = THROW[k], m = this.me, B = this.sp.v, can = q => !q.stun && !(q.out > 0), front = this.rivals.filter(q => can(q) && this.ahead(q)).sort((a, b) => a.s - b.s), near = this.rivals.filter(q => can(q) && Math.abs(q.s - m.s) < 45).sort((a, b) => Math.abs(a.s - m.s) - Math.abs(b.s - m.s)), all = front.length ? front : near, r = all[0], ahead = r && r.s > m.s;
    if (k === 'star' || !r) { const g = this.gate; if (g && g.state === 2) m.starLater = 1; else { m.star = 3.2; this.boost(3.2); } this.emit('throw', {kind: k, rival: null}); return true; }          // a shooting star never eats into her time to answer: with a question open it waits for the gate
    if (K.roll) this.road.push({kind: k, roll: ahead ? 1 : -1, s: m.s + (ahead ? 2.5 : -2.5), d: m.d, v: ahead ? Math.max(m.v, B) + 36 : m.v * .4, life: K.roll, left: K.left, hit: []});
    else if (K.lay) { const w = k === 'grapes', T = ahead ? K.t : .25; if (ahead) { r.td = r === this.tease ? r.td : r.d; r.next = Math.max(r.next, 1.6); } /* he looks at her and drives straight into it */ this.shots.push({kind: k, t: T, T, lay: {kind: k, s: ahead ? r.s + Math.min(r.v, m.v + 14) * (T + .22) + 5 : m.s - 2.5, d: w ? 0 : ahead ? r.td : r.d, v: 0, life: K.lay, wide: K.wide, left: K.left, hit: []}}); }          // it comes down on the road just in front of him, or just behind her
    else for (let i = 0; i < (K.n || 1); i++) { const q = all[i % Math.min(all.length, K.n || 1)]; this.shots.push({kind: k, r: q, t: K.t + i * .24, T: K.t}); if (ahead && this.end - m.s > 150) q.flee = K.t + i * .24 + .1; }
    this.emit('throw', {kind: k, rival: r}); return true;
  }
  // it got him
  hurt(r, k) {
    const K = THROW[k], dir = r.d > 0 ? -1 : 1; r.stun = Math.max(r.stun, K.stun); for (const f of LOOKS) if (K[f]) r[f] = K[f]; if (K.up && r.h <= .01) { r.vh = K.up; r.h = .02; } if (K.slide) { r.vd = dir * 8; r.td = clamp(r.d + dir * 6, -6.8, 6.8); r.next = 1.5; }
    r.goal = Math.max(-34, r.goal - K.back); this.hits++; this.gems += 3; this.emit('hit', {kind: k, rival: r});
  }
  // what flies comes down, what rolls looks for the next friend, what lies on the road waits a while
  things(dt) {
    for (const q of this.shots) if ((q.t -= dt) <= 0) { q.done = 1; if (q.lay) { this.road.push(q.lay); this.emit('lay', {thing: q.lay}); } else this.hurt(q.r, q.kind); }
    if (this.shots.length) this.shots = this.shots.filter(q => !q.done); if (!this.road.length) return;
    for (const q of this.road) {
      q.life -= dt; if (q.roll) { q.s += q.v * dt; let a = null; for (const r of this.rivals) if (!q.hit.includes(r) && !(r.out > 0) && (r.s - q.s) * q.roll > -1 && (!a || Math.abs(r.s - q.s) < Math.abs(a.s - q.s))) a = r; if (a) q.d += clamp(a.d - q.d, -24 * dt, 24 * dt); }
      for (const r of this.rivals) if (q.left > 0 && !(r.out > 0) && !q.hit.includes(r) && Math.abs(r.s - q.s) < (q.roll ? 2.8 : 1.7) && Math.abs(r.d - q.d) < (q.wide || 2.8) && r.h < 1.2) { q.hit.push(r); q.left--; this.hurt(r, q.kind); }
      if (q.left <= 0 || q.life <= 0) { q.done = 1; this.emit('gone', {thing: q}); }
    }
    this.road = this.road.filter(q => !q.done);
  }
  // She is first and has something to throw, but nobody to throw it at: then the closest friend shoots past her and drives in front of her
  // for a while. Never near the finish (there only the answers count) and never while a question is open (there it stays calm)
  cheeky(dt) {
    const m = this.me, q = this.tease, left = this.end - m.s; if (q) { if (q.s > m.s + 9) this.teaseT -= dt; this.teaseMax -= dt; if (this.teaseT <= 0 || this.teaseMax <= 0 || q.stun > 0 || q.out > 0 || left < 260) { this.tease = null; this.teaseT = 4; } return; }
    this.teaseT -= dt; const g = this.gate; if (g && g.state === 2 || !this.toy || this.toy === 'star' || this.teaseT > 0 || left < 420 || m.magic > 0 || m.super > 0 || m.star > 0 || this.rivals.some(r => r.s > m.s && r.s - m.s < 95)) return;
    const r = this.rivals.filter(r => !r.stun && !(r.out > 0) && m.s - r.s < 60).sort((a, b) => b.s - a.s)[0]; if (r) { this.tease = r; this.teaseT = 5.5; this.teaseMax = 14; this.toyT = Math.max(this.toyT, 2); /* he is worth a throw: it does not fly by itself before she can press */ this.emit('tease', {rival: r}); }
  }
  // the word of a pit stop: one she missed, else one she has met least; never the word of the gate that comes next
  startPit() {
    const next = this.gates.find(g => g.state === 1), W = this.words.filter(w => !(next && next.word === w)), sc = w => { const p = this.per.get(w.id) || {y: 0, n: 0}; return p.n * 10 - p.y + this.rnd2(); }, w = W.slice().sort((a, b) => sc(b) - sc(a))[0], no = others(w, 2, this.words, this.rnd2, true), ok = Math.floor(this.rnd2() * 3), opts = []; for (let k = 0, j = 0; k < 3; k++) opts.push(k === ok ? w : no[j++]);
    const q = this.pit = {word: w, opts, ok, n: ++this.pits}; this.state = 'pit'; this.emit('pit', q); if (this.pit === q && !q.shown) this.answerPit(-1);          /* nobody shows it (a test without a screen): drive on */
  }
  // right: she is super charged for 5 seconds, and whoever she touches bounces off the track. Wrong: nothing is lost, the word is marked for practice
  answerPit(i) {
    const q = this.pit; if (!q || this.state !== 'pit') return false; this.pit = null; this.state = 'race'; this.ansT = this.t; const ok = i === q.ok; if (i >= 0) { this.asked++; const p = this.per.get(q.word.id) || {y: 0, n: 0}; ok ? p.y++ : p.n++; this.per.set(q.word.id, p); if (ok) { this.right++; this.me.super = 5; this.me.slow = 0; this.boost(5); this.giveToy(); } }
    this.emit('pitDone', {ok, pick: i, word: q.word}); return ok;
  }
  get gate() { return this.gates.find(g => g.state && g.state < 3); }

  answer(g, pick) {
    g.state = 3; this.ansT = this.t; g.pick = pick; const ok = pick === g.ok, m = this.me; if (m.starLater) { m.starLater = 0; m.star = 3.2; this.boost(3.2); } this.asked++; if (ok) { this.right++; this.streak++; this.best = Math.max(this.best, this.streak); } else this.streak = 0;
    const D0 = 224 / this.gates.length; for (const r of this.rivals) r.goal = clamp(r.goal + D0 * (r.a - (ok ? 1 : 0)), -32, 14 + 62 * r.a);
    if (g.word) { const p = this.per.get(g.word.id) || {y: 0, n: 0}; ok ? p.y++ : p.n++; this.per.set(g.word.id, p); }
    if (ok) {
      this.boost(g.side ? 1.6 : 2.3); if (g.word) this.giveToy(); if (!this.ready && ++this.meter >= 3) { this.meter = 3; this.ready = 7.5; }
      if (g.side) { for (let k = 0; k < 10; k++) this.gemList.push({id: 1e4 + g.i * 20 + k, s: g.s + 14 + k * 4, d: m.d * (1 - k / 14) + Math.sin(k * 1.2) * 1.4, h: 1.15}); }
      else if (g.word) { const l = letters(g.word.he), st = Math.min(9, 60 / l.length); this.coins = l.map((c, k) => ({c, k, s: g.s + 17 + k * st, d: clamp(m.d + Math.sin(k * 1.1) * 1.3, -6.6, 6.6), n: l.length})); this.got = 0; this.emit('letters', {list: this.coins, word: g.word}); }
    } else { m.slow = 1.15; m.boost = 0; if (g.word) this.queue.splice(Math.min(2, this.queue.length), 0, {w: g.word, help: 1}); else this.queue.splice(Math.min(3, this.queue.length), 0, {side: this.rnd() < .5 ? 1 : -1}); }
    this.arm(g.i + 1); this.emit(ok ? 'right' : 'wrong', {gate: g, pick, streak: this.streak, ready: this.ready > 0 && this.meter === 3 && ok}); if (ok && this.ready === 7.5) this.emit('ready');
  }

  step(dt) {
    const m = this.me, B = this.sp.v; if (this.state === 'grid' || this.state === 'pit') { return; } this.t += dt;
    const over = this.state === 'over', g = over ? null : this.gate, dist = g ? g.s - m.s : 1e9;
    // speed
    m.boost = Math.max(0, m.boost - dt); m.slow = Math.max(0, m.slow - dt); m.touched += dt; if (m.magic > 0) { m.magic = Math.max(0, m.magic - dt); if (!m.magic) this.emit('magicEnd'); } if (this.ready > 0 && !over) { const was = this.ready; this.ready = Math.max(0, this.ready - dt); if (was > 0 && this.ready === 0) { this.ready = 1; this.useMagic(); } }
    if (this.pitAt.length && m.s >= this.pitAt[0] && !over && !(g && g.state === 2) && m.h <= .01 && !m.magic && this.t - this.ansT > .68) { this.pitAt.shift(); this.startPit(); if (this.state === 'pit') return; } const open = g && g.state === 2; if (m.super > 0) { m.super = Math.max(0, m.super - dt * (open ? .4 : 1)); m.boost = Math.max(m.boost, m.super); if (!m.super) this.emit('superEnd'); }          /* the 5 seconds run slowly while a question is open (there the kart is held back anyway) */
    if (m.star > 0) m.star = Math.max(0, m.star - dt); if (!over) this.cheeky(dt); if (this.toy && !over && !open && (this.toyT -= dt) <= 0 && !(this.tease && this.tease.s < m.s + 9)) this.useToy(); if (!this.toy && !this.up && this.basket.length && !over && (this.toyGap -= dt) <= 0) this.hand(this.basket.shift());
    if (this.up) { const u = this.up, r = u.rival; u.t -= dt; if (over) this.up = null; else if (r.s > m.s + 7 || u.t <= 0 || r.stun > 0 || r.out > 0) { this.up = null; this.launch(u.kind); } } this.rush = Math.max(0, this.rush - dt); this.things(dt);
    let want = over ? B * .55 : B; if (m.magic > 0 || m.super > 0) want = B * 1.6; else if (m.boost > 0) want = B * 1.52; else if (m.slow > 0) want = B * .5; if (g && dist > 0 && (g.state === 2 || dist < this.sp.say)) want = Math.min(want, B * (g.pace || 1));          // no turbo while a question is open, and nothing that holds her back either
    // the kart always drives by itself. The brake makes it slow while it is held (more time to look and to listen), it never stops
    const bk = this.input.brake && !over; if (bk) want = Math.min(want, B * (open ? BRAKE * .8 : BRAKE)); if (bk && !m.held) this.emit('brake'); m.held = bk; m.brake += ((bk ? 1 : 0) - m.brake) * Math.min(1, dt * 12);
    m.v += clamp(want - m.v, -(bk ? 48 : m.slow > 0 ? 34 : 18) * dt, (m.boost > 0 || m.magic > 0 ? 30 : 20) * dt);          /* a turbo ends softly */ const s0 = m.s; m.s += m.v * dt;
    // sideways: towards the finger (a short tap counts too: the kart goes on to that spot), or while a key is held. What she chooses always
    // wins; only when she does not steer at all does the nearest picture pull gently, so that one is always hit
    const I = this.input, lim = HALF - 1.55; let td = m.d, by = 0; if (I.dir) { m.goal = null; td = m.d + I.dir * 3; by = 2; } else if (I.aim != null) { m.goal = td = I.aim; by = 1; } else if (m.goal != null) { td = m.goal; by = 1; if (Math.abs(td - m.d) < .25) m.goal = null; } if (by) m.touched = 0;
    if (g && g.state === 2 && dist > 0) { const near = x => g.lanes.reduce((b, l, i) => Math.abs(l - x) < Math.abs(g.lanes[b] - x) ? i : b, 0); if (by && this.t - g.at > .2) { if (by === 2 || g.aim0 == null || Math.abs(td - g.aim0) > 1.2) g.steered = true; g.go = near(by === 2 ? m.d + I.dir * 2.6 : td); } else if (!by) g.go = g.steered ? near(m.d) : null; if (dist < 27) { const f = clamp((27 - dist) / 17, 0, 1); if (by === 1) td += (g.lanes[near(td)] - td) * f; else if (!by) td += (g.lanes[near(m.d + m.vd * .12)] - td) * f; } }
    if (over) td = 0; td = clamp(td, -lim, lim);
    // the move itself is quick, and just as quick with the brake held. The kart never waits in front of the pictures for it: when she chooses late it darts over, so fast that it is there in time
    const far = g && g.state === 2 && dist > 0 && g.go != null ? g.lanes[g.go] - m.d : 0, T = Math.max(.07, (dist - .6) / Math.max(m.v, 4)); if (Math.abs(far) > .5 && T < Math.abs(far) / SIDE + .22) m.vd += (clamp(far / T * 1.15, -80, 80) - m.vd) * Math.min(1, dt * 40);
    else { m.vd += clamp((td - m.d) * 120 - m.vd * 20, -420, 420) * dt; m.vd = clamp(m.vd, -SIDE, SIDE); } m.d = clamp(m.d + m.vd * dt, -lim, lim); if (Math.abs(m.d) >= lim) m.vd *= .5;
    // a drift: a fast slide to the side. When it ends she gets a kick of speed (not while a question is open: there she needs her time)
    if (Math.abs(m.vd) > 7 && m.h <= .01 && !over && m.v > 8) { if (!m.drift) this.emit('drift', {dir: Math.sign(m.vd)}); m.drift += dt; m.driftDir = Math.sign(m.vd); } else if (m.drift) { const t = m.drift; m.drift = 0; if (t > .22) { const free = !(g && g.state === 2); if (free) this.boost(Math.min(1.5, .55 + t)); this.emit('driftEnd', {t, boost: free}); } }
    // jumps
    for (const r of this.ramps) if (s0 < r && m.s >= r && m.h <= .01) { m.vh = 7.6; m.h = RAMP; this.emit('jump'); } if (m.h > 0 || m.vh > 0) { m.vh -= (m.magic > 0 ? 11 : 16.5) * dt; m.h += m.vh * dt; if (m.h <= 0) { m.h = m.vh = 0; this.emit('land'); this.boost(.5); } }
    for (const j of this.jelly) if (s0 < j.s && m.s >= j.s && Math.abs(m.d - j.d) < 2.1 && m.h < .9) { j.on = this.t; m.vh = 7.4; m.h = Math.max(m.h, .5); this.emit('bounce', {jelly: j}); }
    // glowing arrows
    if (!over) for (const p of this.pads) if (s0 < p.s + 2.6 && m.s >= p.s - 2.6 && Math.abs(m.d - p.d) < 2.7 && m.h < .5 && this.t - p.on > 2) { p.on = this.t; this.boost(1.0); this.emit('pad'); }
    // the word gate: show, say, say again, answer. After an answer she has a moment to see which picture was right; a question that opens later
    // because of that is driven a little slower, evenly from its first moment, so she always has her seconds to look
    if (g) { const say = this.sp.say; if (g.state === 1 && dist < say && (this.t - this.ansT > .7 || dist < say * .7)) { g.state = 2; g.pace = Math.min(1, (dist - Math.max(0, m.v - B) ** 2 / 36) / B / this.sp.look); g.at = this.t; g.aim0 = this.input.aim ?? m.goal; this.emit('ask', {gate: g}); } if (g.state === 2 && !g.twice && dist < say * .46) { g.twice = 1; this.emit('again', {gate: g}); } if (dist <= .6) { let k = 0; g.lanes.forEach((l, i) => { if (Math.abs(l - m.d) < Math.abs(g.lanes[k] - m.d)) k = i; }); this.answer(g, g.go != null && m.touched < .3 ? g.go : k); } /* the picture she is heading for counts, even when the kart is not quite there */ }
    // gems and letters
    const R = m.magic > 0 ? 9 : 2.1; for (const q of this.gemList) if (!q.got && q.s < m.s + (m.magic > 0 ? 9 : 1.4) && q.s > m.s - 2.4 && Math.abs(q.d - m.d) < R && (m.magic > 0 || Math.abs(q.h - .9 - m.h) < 2.2)) { q.got = 1; this.gems++; this.emit('gem', {gem: q}); }
    for (const c of this.coins) if (!c.got && !c.miss) { if (c.s < m.s + 1.6) { if (Math.abs(c.d - m.d) < 2.9 + (m.magic > 0 ? 5 : 0)) { c.got = 1; this.got++; this.emit('letter', {coin: c, last: this.got === c.n}); } else if (c.s < m.s - 2) { c.miss = 1; this.emit('lost', {coin: c}); } } }
    this.friends(dt, B, over); const p = 1 + this.rivals.filter(r => r.s > m.s).length; if (!over && p !== this.place) { const up = p < this.place; this.place = p; this.emit('place', {place: p, up}); }
    if (!over && m.s >= this.end) { this.state = 'over'; m.boost = 0; if (m.magic > 0) { m.magic = 0; this.emit('magicEnd'); } this.ready = 0; this.emit('finish', {place: this.place, t: this.t}); } const lap = Math.floor((m.s - FINISH) / this.L); if (!over && lap !== this.lap && m.s > FINISH) { this.lap = lap; if (lap > 0 && lap < LAPS) this.emit('lap', {lap}); }
  }
  // the five friends: each keeps the distance that the answers so far have earned
  friends(dt, B, over) {
    const m = this.me, last = this.end - m.s < 70; for (const r of this.rivals) {
      // held up: he nearly stops. A small, a flat or a jammed friend rolls on more slowly, so that she sees him for a while. When she is slow herself
      // (brake, question) all of this is slower than she is: whoever has to fall back can always do so. Flee: something flies at him from behind; until
      // it gets him he does not let her past, so that she sees it
      const gap = r.s - m.s, fast = r === this.tease && this.rush > 0, odd = r.small > 0 || r.flat > 0 || r.jam > 0, want = over ? B * .6 : r.stun > 0 ? Math.min(B * (odd ? .55 : .3), m.v * (odd ? .8 : .7)) : fast ? clamp(m.v + clamp((15 - gap) * 2.4, -B * .5, B * 1.5), B * .34, B * 3.4) : r === this.tease ? clamp(m.v + clamp((22 - gap) * .9, -B * .5, B * .62), B * .34, B * 1.8) : clamp(m.v + clamp((r.goal - gap) * (last ? 1.5 : .8), -B * .55, B * .55), Math.min(B * .34, m.v * .5), B * 1.42), flee = r.flee > 0 && gap > 0 && !(r.stun > 0) ? m.v + clamp((6 - gap) * 4, -B, B) : 0; r.flee = Math.max(0, (r.flee || 0) - dt); if (r === this.tease && gap < 3) r.td = this.side();          /* he passes at her side */ if (r.stun > 0) r.stun = Math.max(0, r.stun - dt); if (r.whirl > 0) r.whirl = Math.max(0, r.whirl - dt); if (r.flip > 0) r.flip = Math.max(0, r.flip - dt); if (r.flat > 0) r.flat = Math.max(0, r.flat - dt); if (r.small > 0) r.small = Math.max(0, r.small - dt); if (r.jam > 0) r.jam = Math.max(0, r.jam - dt); if (r.jam > 0) r.td = Math.sin(this.t * 5.5 + r.i) * 6.4; if (r.out > 0) { r.out = Math.max(0, r.out - dt); if (!r.out) { r.d = clamp(-r.outDir * 3, -6, 6); r.vd = 0; } } r.v += clamp(Math.max(want, flee) - r.v, -(fast ? 80 : 26) * dt, (fast || flee > want ? 110 : r === this.tease ? 34 : 17) * dt); const s0 = r.s; r.s += r.v * dt; r.gap = r.s - m.s;
      r.next -= dt; const g = this.gate; if (r.next < 0) { r.next = 1.6 + this.rnd() * 2.6; r.td = clamp(r.td + (this.rnd() - .5) * 9, -6.8, 6.8); } if (g && Math.abs(g.s - r.s) < 16 && g.lanes) { const free = g.lanes.length === 3 ? [-7.2, -2.55, 2.55, 7.2] : [-7.2, 0, 7.2]; r.td = free.reduce((a, b) => Math.abs(b - r.d) < Math.abs(a - r.d) ? b : a); }
      let push = 0; const near = (s, d, k) => { const a = Math.abs(s - r.s); if (a < 5.2 && Math.abs(d - r.d) < 2.9) push += (r.d >= d ? 1 : -1) * k * (1 - a / 5.2) * (3.1 - Math.abs(d - r.d)); }; near(m.s, m.d, 9); if (gap < -1.5 && gap > -12 && Math.abs(r.d - m.d) < 3.6) push += (r.d >= m.d ? 1 : -1) * 5 * (r.d >= m.d === m.d > 3.4 ? -1 : 1);                 // nobody drives between her and the camera
      for (const o of this.rivals) if (o !== r) near(o.s, o.d, 5);
      const vd = clamp((r.td - r.d) * 1.8 + push, -8, 8); r.vd = (r.vd || 0) + (vd - (r.vd || 0)) * Math.min(1, dt * 6); r.d = clamp(r.d + r.vd * dt, -7.1, 7.1); r.steer = r.vd / 7;
      for (const p of this.ramps) if (s0 < p && r.s >= p && r.h <= .01) { r.vh = 7; r.h = RAMP; } if (r.hop > 0) { r.hop = 0; if (r.h <= .01) { r.vh = 5.4; r.h = .02; } } if (r.h > 0) { r.vh -= 16.5 * dt; r.h += r.vh * dt; if (r.h <= 0) r.h = r.vh = 0; }
      if (m.super > 0 && !r.out && Math.abs(gap) < 4.2 && Math.abs(r.d - m.d) < 3.3 && !over) { r.out = 2.6; r.outDir = r.d >= m.d ? 1 : -1; r.stun = 2.6; r.bump = this.t + 2; r.goal = Math.max(-34, r.goal - 5); this.hits++; this.gems += 5; this.emit('out', {rival: r}); }          // super charged: he bounces right off the track and comes back behind her
      else if (!r.out && Math.abs(gap) < 2.6 && Math.abs(r.d - m.d) < 2.0 && m.h < .6 && this.t - (r.bump || -9) > 1.4 && !over) { r.bump = this.t; const sd = r.d >= m.d ? 1 : -1, big = m.star > 0 || m.magic > 0; r.vd += sd * (big ? 16 : 12); m.vd -= sd * 1.5; r.whirl = big ? 1.5 : 1.0; r.hop = 1; if (big) { r.stun = 1.8; r.goal = Math.max(-34, r.goal - 3); this.hits++; this.gems += 3; } else this.gems++; if (!(g && g.state === 2)) this.boost(.4); this.emit('bump', {rival: r, big}); }          // a crash sends the friend spinning, and never slows her
    }
  }
  honk() { for (const r of this.rivals) if (Math.abs(r.s - this.me.s) < 34) r.hop = 1; this.emit('honk'); }
  // for the picture of who is where: 0..1 along the whole race
  get order() { return [{me: true, s: this.me.s}, ...this.rivals.map(r => ({i: r.i, s: r.s}))].sort((a, b) => b.s - a.s); }
}
