// What the game remembers: gems, clothes, words, settings. Kept on this device; a private copy goes with the account when the page can.
import {START_LOOK, ITEMS} from './catalog.js';
// inside the Hebrew app (Games, Words on Wheels, or the Star Map of Kids) the page stands in a frame, and the app hands it one object: {key, kids, quiet, cloud(), ready(), failed(), again(), home(), won(n), close()}. Alone it is null
export const app = (() => { try { const f = window.frameElement; return f && f.__kart || null; } catch (e) { return null; } })();
// app.kids: opened inside Kids. Nothing to type in there, nothing that erases the garage or opens a window of the page around the app, no text for grown-ups, and the way back is the Star Map.
// (The scripts that need it read it from app themselves: a browser that knows no import map may still hold this file from the version before, and a new name asked from it would stop the game)
const KEY = app ? app.key : 'words-on-wheels', NEW = () => ({v: 1, born: 0, gems: 40, spent: 0, look: Object.assign({}, START_LOOK), own: {}, words: {}, races: 0, wins: 0, shows: 0, photos: 0, set: {speed: 0, level: 1, tr: true, en: true, music: .55, sfx: .9, voice: 1}, last: {world: 'beach', topic: 'animals'}, seen: {}, at: 0, lookAt: 0, setAt: 0});
export const save = NEW();                              // always this one object: the open screens keep parts of it (look, set, last)
const isObj = o => o && typeof o === 'object' && !Array.isArray(o), num = (x, d, lo = 0, hi = 1e7) => Number.isFinite(x) ? Math.min(hi, Math.max(lo, x)) : d;

// anything odd in a stored copy falls back to the fresh value, so an old or broken copy can never stop the game
export function clean(o) {
  const n = NEW(); if (!isObj(o)) return n;
  n.gems = Math.round(num(o.gems, n.gems)); n.spent = Math.round(num(o.spent, 0)); for (const k of ['races', 'wins', 'shows', 'photos', 'at', 'born', 'lookAt', 'setAt']) n[k] = num(o[k], 0, 0, 1e15);
  if (isObj(o.look)) for (const k in n.look) { const a = n.look[k], b = o.look[k]; if (typeof b === typeof a || (Array.isArray(b) && b.length > 1 && b.length < 9 && b.every(x => /^#[0-9a-f]{6}$/i.test(x)) && /c$/.test(k))) n.look[k] = typeof b === 'string' ? b.slice(0, 24) : b; }
  for (const k in ITEMS) if (!ITEMS[k].some(i => i.id === n.look[k])) n.look[k] = START_LOOK[k]; for (const k in n.look) if (typeof START_LOOK[k] === 'string' && START_LOOK[k][0] === '#' && typeof n.look[k] === 'string' && !/^#[0-9a-f]{6}$/i.test(n.look[k])) n.look[k] = START_LOOK[k];
  if (isObj(o.own)) for (const k in o.own) if (o.own[k] && k.length < 40) n.own[k] = 1;
  if (isObj(o.words)) for (const k in o.words) { const w = o.words[k]; if (isObj(w) && k.length < 12) n.words[k] = {y: num(w.y, 0, 0, 9999), n: num(w.n, 0, 0, 9999), p: w.p ? 1 : 0, t: num(w.t, 0, 0, 1e15)}; }
  if (isObj(o.set)) for (const k in n.set) if (typeof o.set[k] === typeof n.set[k]) n.set[k] = typeof n.set[k] === 'number' ? num(o.set[k], n.set[k], 0, 1) : o.set[k];
  if (isObj(o.set)) { n.set.speed = [0, 1, 2].includes(o.set.speed) ? o.set.speed : 0; n.set.level = [1, 2, 3].includes(o.set.level) ? o.set.level : 1; }
  if (isObj(o.last)) for (const k in n.last) if (typeof o.last[k] === 'string') n.last[k] = o.last[k].slice(0, 20);
  if (isObj(o.seen)) for (const k in o.seen) if (k.length < 30) n.seen[k] = 1;
  return n;
}
// two copies (this device, the account): what the fuller copy holds is kept (gems won on both while apart are not added up), and a brand-new copy never wins over one that was played with
export function merge(a, b) {
  a = clean(a); b = clean(b); if (a.born !== b.born) return a.born > b.born ? a : b;          // after "start all over" only the new life counts
  const [x, y] = a.at >= b.at ? [a, b] : [b, a], m = clean(x); m.spent = Math.max(x.spent, y.spent); m.gems = Math.max(0, Math.max(x.gems + x.spent, y.gems + y.spent) - m.spent);
  if (y.lookAt > x.lookAt) { m.look = y.look; m.lookAt = y.lookAt; } if (y.setAt > x.setAt) { m.set = y.set; m.setAt = y.setAt; }
  Object.assign(m.own, y.own); Object.assign(m.seen, y.seen); for (const k of ['races', 'wins', 'shows', 'photos']) m[k] = Math.max(x[k], y[k]);
  for (const k in y.words) { const p = m.words[k], q = y.words[k]; m.words[k] = p ? {y: Math.max(p.y, q.y), n: Math.max(p.n, q.n), p: p.t >= q.t ? p.p : q.p, t: Math.max(p.t, q.t)} : q; }
  return m;
}

// ---------- the two stores. Another tab and another device write there as well, so nothing is ever written over: a copy that somebody else has put there is joined first
let mine = null, wrote = '', dev, acc, doc = null, known = null, sent = '', timer = 0, fails = 0, turn = 0, went = 0, tell = () => { };          // mine, wrote: what this page has put on the device; known, sent: what it knows to be in the account
const copy = o => JSON.parse(JSON.stringify(o)), same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const text = o => JSON.stringify(Object.assign({}, o, {at: 0}), (k, v) => isObj(v) ? Object.fromEntries(Object.keys(v).sort().map(i => [i, v[i]])) : v);          // what is in a copy, whenever it was saved
const small = (o = save) => copy({look: o.look, set: o.set, last: o.last, lookAt: o.lookAt, setAt: o.setAt, at: o.at});          // her choices, as the device (dev) and the account (acc) hold them, as far as this page knows
function take(m) { for (const k in m) { const a = save[k], b = m[k]; if (isObj(a) && isObj(b)) { for (const i in a) if (!(i in b)) delete a[i]; Object.assign(a, b); } else save[k] = b; } }
// joins a copy that somebody else wrote. The newer look, settings and last place count, but what she has changed here since (was) stays hers. True when this page learned something new
function join(o, was) {
  const b = clean(o), old = text(save), m = copy(merge(save, b)); if (b.born === save.born) for (const [k, t] of [['look', 'lookAt'], ['set', 'setAt'], ['last', 'at']]) if (b[t] > was[t]) { m[k] = copy(b[k]); for (const i in save[k]) if (!same(save[k][i], was[k][i]) && !same(save[k][i], b[k][i])) { m[k][i] = save[k][i]; if (t !== 'at') m[t] = Date.now(); } }
  take(m); return text(save) !== old;
}
// a garage brought in by hand (the code of "Move my progress"): two garages become one, also when one of them was started all over once
const bring = o => { o = clean(o); o.born = save.born = Math.max(o.born, save.born); join(o, dev); };
export const joined = f => { tell = f; };                // f is called when something came in from another tab or device
// a garage that came with "Move my progress" lies next to the save and is joined at the next start
export function load() {
  try { const t = localStorage.getItem(KEY); if (t) { take(clean(JSON.parse(t))); mine = t; wrote = text(save); } } catch (e) { /* private window: play without it */ } dev = acc = small();
  try { const t = localStorage.getItem(KEY + '-in'); if (t) { [].concat(JSON.parse(t)).forEach(bring); store(); if (wrote === text(save)) localStorage.removeItem(KEY + '-in'); dev = acc = small(); } } catch (e) { /* nothing came along */ } return save;
}
function store() {
  let t = null, news = false; try { t = localStorage.getItem(KEY); } catch (e) { /* blocked */ } if (t && t !== mine) { try { const o = JSON.parse(t); news = join(o, dev); wrote = text(clean(o)); mine = t; } catch (e) { /* a broken copy: ours is written */ } }
  if (!t || t !== mine || text(save) !== wrote) { save.at = Date.now(); t = JSON.stringify(save); try { localStorage.setItem(KEY, t); mine = t; wrote = text(save); } catch (e) { /* full or blocked */ } } dev = small(); if (news) tell();
}
if (typeof addEventListener === 'function') addEventListener('storage', e => { if (e.key !== KEY || !e.newValue || e.newValue === mine || !dev) return; let news = false; try { const o = JSON.parse(e.newValue); news = join(o, dev); wrote = text(clean(o)); mine = e.newValue; dev = small(clean(o)); } catch (x) { return; } if (news) tell(); });
export function put(now) { store(); if (!doc) return; if (now) push(); else if (!timer) timer = setTimeout(push, Math.max(4000, went + 12000 - Date.now()), 0); }
// inside Claude the save is also kept in the player's own private place, so it is there on another device. In the app the door sends it (it outlives this page); alone it is done here, in the same way:
// look first, and when another device has played on, hand over that copy (newer) instead of writing
const door = d => { let own = null, n = 0, q = Promise.resolve(); return {get: () => d.get(), set(o, seen) { const k = ++n; return q = q.catch(() => { }).then(async () => { if (k !== n) return; const s = await d.get(); if (s.metadata && s.metadata.fromCache) throw new Error('an old answer'); const at = s.exists ? +(s.data() || {}).at || 0 : null; if (at !== null && at !== seen && at !== own) throw Object.assign(new Error('newer'), {newer: s.data()}); await d.set(o); own = o.at; }); }}; };
// at 0: nothing was ever done here, so there is nothing to send
async function push(again) {
  clearTimeout(timer); timer = 0; const t = text(save), d = doc; if (!d || !save.at || t === sent) return; const my = ++turn, was = small(), o = copy(save); went = Date.now();
  try { await d.set(o, known); fails = 0; if (my === turn) { sent = t; known = o.at; acc = was; } }
  catch (e) { if (e && e.newer) { if (my !== turn) return; const b = clean(e.newer), news = join(b, acc); known = +e.newer.at || 0; sent = text(b); acc = small(b); store(); if (news) tell(); if (!(again > 2)) return push((again || 0) + 1); } if (++fails < 6 && !timer) timer = setTimeout(push, 4000 * 2 ** fails, 0); }
}
const wait = ms => new Promise(r => setTimeout(r, ms));
// nothing is written before the stored copy has really been read (an answer from a cache does not count)
export async function cloud() {
  try {
    let ref = null; if (app) ref = await app.cloud();          // in the app every player has a place of their own, and the app knows where
    else { if (!window.claude || !claude.use) return; const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]); if (!db || !user) return; const id = await user.id(); if (id) ref = door(db.doc('data/users/' + id + '/save')); }
    if (!ref) return; let s = null; for (let i = 0; i < 5; i++) { const q = await ref.get(); if (!(q.metadata && q.metadata.fromCache)) { s = q; break; } await wait(2000 * (i + 1)); } if (!s) return;
    let news = false; if (s.exists) { const o = s.data() || {}, b = clean(o); news = join(b, acc); known = +o.at || 0; sent = text(b); acc = small(b); } doc = ref; if (save.at) { store(); push(); } if (news) tell();
  } catch (e) { doc = null; }
}
export const flush = () => { push(); };                   // the page goes away: what is still new is sent now
export function reset() { const n = NEW(); n.born = Date.now(); take(n); dev = acc = small(); put(true); }
export const pay = n => { save.gems -= n; save.spent += n; }, mark = k => { save[k] = Date.now(); };          // mark: when she last changed her look (lookAt) or the settings (setAt)
