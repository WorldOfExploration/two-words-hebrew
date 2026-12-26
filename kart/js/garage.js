// The dressing room, winning new things, and the fashion show. The pictures of the things are in assets/items.webp.
import {yellBox, el, he, btn, chip, centre, screen, show, over, toast, quiz, thumb, current, cap, picW, settle} from './ui.js';
import {TABS, ITEMS, PALETTE, HAIRS, SKINS, EYES, colorName, item, price, ownKey, has, everything, threeColours} from './catalog.js';
import {D, icon, pic, wordsOf, others, word} from './words.js';
import {fx, say, music, shout, shouts} from './sound.js';
import {save, put, pay, mark, app} from './save.js';
const KIDS = !!(app && app.kids);          // opened inside Kids (save.js)
export const THUMBS = {cols: 1, rows: 1};
export async function loadThumbs(base) { try { Object.assign(THUMBS, await fetch(base + 'items.json').then(r => r.json())); } catch (e) { /* names are enough */ } }
const ROW = {dressc: 'dress', dress2: '2nd colour', bow: 'ribbon', paint: 'car', paint2: '2nd colour', rim: 'wheels', hairc: 'hair', eye: 'eyes', skin: 'skin'};          // what a row of colour dots is for
const small = t => el('small', {lang: 'en'}, t), same = (a, b) => JSON.stringify(a) === JSON.stringify(b), pickOne = a => a[Math.floor(Math.random() * a.length)];
const css = c => Array.isArray(c) ? `background:linear-gradient(180deg,${c.join(',')})` : `background:${c}`;
export const thumbOf = (f, id) => thumb((f === 'dpat' ? 'pat' : f) + '_' + id, THUMBS);

export class Garage {
  constructor(stage, o) { this.st = stage; this.o = o; this.tab = 'dress'; }
  open(tab) { if (tab) this.tab = tab; this.look = JSON.parse(JSON.stringify(save.look)); this.mine = new Set(); this.st.night = 0; this.st.walk = false; this.draw(); show('garage'); this.st.view(TABS.find(t => t.id === this.tab).cam); this.place(); music('home'); }
  place() { const r = this.side.getBoundingClientRect(), W = innerWidth, H = innerHeight; if (W > H) this.st.free(0, .14, Math.max(.3, r.left / W), 1); else this.st.free(0, 58 / H + .03, 1, r.top / H); }
  // another copy was joined in while the room is open: what she has not touched here follows it
  fresh() { for (const k in this.look) if (!this.mine.has(k)) this.look[k] = save.look[k]; this.st.wear(this.look, true); if (!document.activeElement || document.activeElement.tagName !== 'INPUT') this.draw(); }
  // things she is only trying on go back when she leaves. Only what she has touched in this room is written (mine)
  keep() { const l = this.look, s = save.look, was = JSON.stringify(s); for (const k of this.mine) if (has(save.own, k, l[k])) s[k] = l[k]; if (JSON.stringify(s) !== was) { mark('lookAt'); put(); } }
  leave() { this.keep(); this.st.wear(save.look); this.o.back(); }
  draw() {
    const s = screen('garage'); this.gem = chip('gem', save.gems); const T = TABS.find(t => t.id === this.tab);
    const tabs = el('div', {cls: 'tabs', role: 'tablist'}, TABS.map(t => el('button', {type: 'button', role: 'tab', 'aria-selected': t.id === this.tab, 'aria-label': t.en, cls: t.id === this.tab ? 'on' : '', on: () => { this.tab = t.id; fx('tab', .7); t.say && say(t.say); this.st.view(t.cam); this.draw(); }}, icon(t.icon), he(t.he), small(t.en)))), shelf = el('div', {cls: 'panel shelf scroll'}, T.rows.map(r => this.row(...r)));
    this.side = el('div', {cls: 'side'}, this.buyBar(), tabs, shelf); s.append(el('div', {cls: 'top'}, btn({icon: 'home', round: 1, cls: 'round white', en: 'Home', fx: 'back', on: () => this.leave()}), this.gem, el('div', {style: 'display:flex;gap:8px'}, btn({icon: 'dice', round: 1, cls: 'round gold', en: 'Surprise look', word: 'mix', on: () => this.surprise()}), btn({icon: 'camera', round: 1, cls: 'round blue', en: 'Photo', quiet: 1, on: () => this.o.photo()}))), this.side); const on = tabs.querySelector('.on'); setTimeout(() => { centre(tabs, on); shelf.querySelectorAll('.line').forEach(l => centre(l, l.querySelector('.on'))); shelf.scrollTop = this.top || 0; this.place(); }, 20); shelf.addEventListener('scroll', () => { this.top = shelf.scrollTop; });
  }
  // what is worn but not won yet
  wanted() { const out = []; for (const k in this.look) if (!has(save.own, k, this.look[k])) out.push(k); return out; }
  buyBar() { const k = this.wanted().find(k => k === this.last) || this.wanted()[0]; if (!k) return null; const p = price(k, this.look[k]); return el('div', {cls: 'btns'}, btn({icon: 'gem', he: 'אֲנִי רוֹצָה!', en: `Win it for ${p} gems`, cls: 'green pulse', on: () => this.buy(k)})); }
  row(f, kind) {
    const L = this.look; if (kind === 'items') return el('div', {cls: 'line'}, ITEMS[f].map(i => { const mine = has(save.own, f, i.id); return el('button', {type: 'button', cls: 'it' + (L[f] === i.id ? ' on' : '') + (mine ? '' : ' lk'), 'aria-label': i.en + (mine ? '' : `, ${i.gems} gems`), 'aria-pressed': L[f] === i.id, on: () => { if (i.say) say(i.say); this.set(f, i.id, f === 'kart' || f === 'dress' || f === 'hair'); if (f === 'horn') fx('horn_' + i.id, .9); }}, thumbOf(f, i.id), mine ? null : el('span', {cls: 'pr'}, icon('gem'), i.gems + ' gems'), he(i.he), small(i.en)); }));
    if (kind === 'col' || kind === 'hair' || kind === 'eye') { const list = kind === 'hair' ? HAIRS : kind === 'eye' ? EYES : PALETTE; return el('div', {cls: 'line'}, cap(ROW[f]), list.map(([c, n]) => { const mine = has(save.own, f, c), q = colorName(n); return el('button', {type: 'button', cls: 'sw' + (same(L[f], c) ? ' on' : ''), style: css(c), 'aria-label': q.en + (mine ? '' : `, ${price(f, c)} gems`), on: () => { say(q.say); fx('spray', .8); this.set(f, c); this.word(q); }}, mine ? cap(q.en) : el('span', {cls: 'pr'}, icon('gem'), price(f, c) + ' gems')); })); }
    if (kind === 'skin') return el('div', {cls: 'line'}, cap(ROW[f]), SKINS.map((c, i) => el('button', {type: 'button', cls: 'sw' + (L[f] === c ? ' on' : ''), style: css(c), 'aria-label': 'Skin ' + (i + 1), on: () => { fx('tab', .7); this.set(f, c); }}, cap(['light', 'fair', 'peach', 'tan', 'honey', 'brown', 'deep'][i] || 'skin'))));
    if (kind === 'dots') return el('div', {cls: 'line'}, [[false, 'בְּלִי נְמָשִׁים', 'No freckles'], [true, 'נְמָשִׁים', 'Freckles']].map(([v, h, e]) => el('button', {type: 'button', cls: 'it' + (L[f] === v ? ' on' : ''), style: 'width:auto;padding:8px 14px', on: () => { fx('tab', .7); this.set(f, v); }}, he(h), small(e))));
    if (kind === 'name') { if (KIDS) return null; const i = el('input', {type: 'text', maxlength: 10, value: L.name, placeholder: 'הַשֵּׁם שֶׁלִּי', 'aria-label': 'Name on the car', autocomplete: 'off', autocapitalize: 'words', enterkeyhint: 'done', dir: 'auto'}); i.addEventListener('input', () => { this.mine.add('name'); this.look.name = i.value.replace(/[^\p{L}\p{M}\p{N} '\-]/gu, '').trim().slice(0, 10); this.st.wear(this.look); this.keep(); }); i.addEventListener('keydown', e => { if (e.key === 'Enter') i.blur(); }); return el('div', {cls: 'name'}, el('span', {cls: 'pw'}, icon('pencil'), cap('name')), i); } return null;
  }
  word(q) { if (!q.he) return; const s = this.side.parentNode; s.querySelectorAll('.say').forEach(e => e.remove()); const x = el('div', {cls: 'say'}, he(q.he, 'b'), save.set.tr ? small(q.tr) : null, q.en ? cap(q.en) : null); s.append(x); setTimeout(() => x.remove(), 1500); }
  set(f, v, big) { this.mine.add(f); this.look[f] = v; this.last = f; const i = item(f, v); fx(i ? 'swish' : 'spray', .6); if (f === 'pet' && v !== 'none') fx(['cat', 'dog', 'duck', 'monkey'].includes(v) ? 'pet_' + v : ['frog', 'elephant', 'fox'].includes(v) ? 'r_' + v : 'pet_small', .6, 1, .15); this.st.wear(this.look, big); this.keep(); this.draw(); if (i) this.word(i); }
  surprise() { fx('ready', .8); say('surprise'); const L = this.look, was = Object.assign({}, L), own = (f, a) => pickOne(a.filter(x => has(save.own, f, x))); for (const f in ITEMS) if (!['horn'].includes(f)) L[f] = own(f, ITEMS[f].map(i => i.id)); for (const f of ['paint', 'paint2', 'dressc', 'dress2', 'rim', 'bow']) L[f] = pickOne(PALETTE.slice(0, 13))[0]; if (L.paint2 === L.paint) L.paint2 = '#ffffff'; if (L.dress2 === L.dressc) L.dress2 = '#ffffff'; L.hairc = own('hairc', HAIRS.map(h => h[0])); for (const k in L) if (!same(L[k], was[k])) this.mine.add(k); this.st.wear(L, true); this.st.confetti(.6); this.keep(); this.draw(); }
  buy(f) {
    const v = this.look[f], p = price(f, v); if (save.gems < p) { fx('back'); toast(`${p - save.gems} more gems to go. Race to win them!`); return; }
    const pool = [...wordsOf('animals'), ...wordsOf('sweets'), ...wordsOf('colors'), ...wordsOf('me')], seen = pool.filter(w => (save.words[w.id] || {}).y), w = pickOne(seen.length > 5 ? seen : pool), o3 = others(w, 2, pool, Math.random, true), opts = [w, ...o3].sort(() => Math.random() - .5);
    quiz(w, opts, x => picW(x, 120), {done: ok => { over('quiz', false); if (!ok) return; pay(p); save.own[ownKey(f, v)] = 1; put(); this.keep(); fx('unlock'); fx('tada', .8, 1, .25); const i = item(f, v); say(['mazal'].concat(i && i.say ? [i.say] : [])); this.st.wear(this.look, true); this.st.confetti(1.6); this.draw(); }}); over('quiz', true);
  }
}

// something she does not have yet, for the gift after a race; cheaper things come first
export function giftFor() { const left = everything().filter(([f, id]) => !save.own[ownKey(f, id)]).sort((a, b) => price(...a) - price(...b)); if (!left.length) return null; return left[Math.floor(Math.random() ** 1.5 * Math.min(left.length, 14))]; }

// ---------- the fashion show: hear it, find it, wear it
const SHOW = [{f: 'dress', say: 'dress', he: 'שִׂמְלָה', tr: 'sim-LA', w: 'p012', then: 'dressc'}, {f: 'hat', say: 'hat', he: 'כּוֹבַע', tr: 'KO-va', w: 'c099', then: 'bow'}, {f: 'glasses', say: 'glasses', he: 'מִשְׁקָפַיִם', tr: 'mish-ka-FA-yim', w: 'p020'}, {f: 'hairc', say: 'hair', he: 'שֵׂעָר', tr: 'se-AR'}, {f: 'wings', say: 'wing', he: 'כָּנָף', tr: 'ka-NAF'}];
Garage.KIDS = KIDS;          // main.js asks for it
export class Show {
  constructor(stage, o) { this.st = stage; this.o = o; }
  start() {
    this.look = Object.assign({}, save.look, {hat: 'none', glasses: 'none', wings: 'none'}); this.stars = []; this.st.night = .85; this.st.walk = false; this.st.view('show'); this.st.wear(this.look); music('show'); this.steps = this.plan(); this.n = -1; this.next(); show('show');
  }
  // eight questions: what to put on (by its picture), then in which colour
  plan() {
    const col = no => threeColours(no);
    const things = ['c096', 'c097', 'c098', 'c099', 'p012', 'p013', 'p020'].map(word), pickThing = id => { const w = word(id), o = things.filter(x => x !== w && !(id === 'p020' && x.id === 'c097') && !(id === 'c098' && x.id === 'p013')).sort(() => Math.random() - .5).slice(0, 2); return {w, opts: [w, ...o].sort(() => Math.random() - .5)}; }; const f = (f, l) => pickOne(ITEMS[f].filter(i => i.id !== 'none' && !(l || []).includes(i.id))).id;
    const dress = f('dress', ['jeans']), hat = f('hat', ['helmet']), gl = f('glasses'), c1 = col(), c2 = col(c1.a[1]), c3 = col(), wing = pickOne(['butterfly', 'bee']);
    return [{kind: 'thing', ...pickThing('p012'), wear: {dress}}, {kind: 'col', ...c1, wear: {dressc: c1.a[0], dress2: '#ffffff'}}, {kind: 'thing', ...pickThing('c099'), wear: {hat}}, {kind: 'col', ...c2, wear: {bow: c2.a[0]}, he: 'צֶבַע'}, {kind: 'thing', ...pickThing('p020'), wear: {glasses: gl}}, {kind: 'hair', ...c3, wear: {hairc: c3.a[0]}}, {kind: 'wing', w: word(wing === 'bee' ? 'v054' : 'v058'), wear: {wings: wing}}];
  }
  next() {
    this.n++; settle(); const q = this.steps[this.n], s = screen('show'); if (!q) return this.finale(); const steps = el('div', {cls: 'steps'}, this.steps.map((x, i) => icon('star', i < this.stars.length ? (this.stars[i] ? '' : 'no') : 'no')), cap('stars')); let miss = 0, shut = false;
    const isCol = q.kind === 'col' || q.kind === 'hair', cn = isCol && colorName(q.a[1]), H = isCol ? cn : {he: q.w.he, tr: q.w.tr}, keys = isCol ? [q.kind === 'hair' ? 'hair' : 'color', cn.say] : [q.w.k]; if (q.kind === 'wing') { const o = others(q.w, 2, wordsOf('animals'), Math.random, true); q.opts = [q.w, ...o].sort(() => Math.random() - .5); } const opts = isCol ? q.opts : q.opts;
    const good = x => isCol ? x === q.a : x === q.w, ch = opts.map(x => el('button', {type: 'button', cls: 'ch', 'aria-label': 'Choice', style: isCol ? `background:${x[0]}` : null, on: () => { if (shut) return; const b = ch[opts.indexOf(x)]; if (good(x)) { shut = true; b.classList.add('yes'); this.stars.push(!miss); fx('right'); fx('swish', .6); fx('clap_short', .5, 1, .2); Object.assign(this.look, q.wear); this.st.wear(this.look, true); this.st.confetti(.5); say(isCol ? [cn.say, pickOne(['pretty', 'great', 'wow'])] : [q.w.k, pickOne(['pretty', 'great', 'wow', 'neat'])]); setTimeout(() => { if (current() === 'show') this.next(); }, 1700); } else { miss++; b.classList.add('no'); fx('wrong', .6); say(['almost'].concat(keys)); ch[opts.findIndex(good)].classList.add('see'); } }}, isCol ? cap(colorName(x[1]).en) : picW(x, 120)));
    const both = q.kind === 'hair' ? [he('שֵׂעָר', 'small'), he(cn.he, 'b')] : q.kind === 'col' ? [he('צֶבַע', 'small'), he(cn.he, 'b')] : [he(H.he, 'b')]; s.append(el('div', {cls: 'top'}, btn({icon: 'home', round: 1, cls: 'round white', en: 'Home', fx: 'back', on: () => this.quit()}), steps, el('div', {style: 'width:58px'})), el('div', {cls: 'low'}, el('div', {cls: 'panel'}, el('div', {cls: 'ask-row', style: 'display:flex;gap:12px;align-items:center'}, btn({icon: 'sound', round: 1, cls: 'round blue', en: 'Hear it again', word: 'hear', quiet: 1, on: () => say(keys)}), el('div', {cls: 'title', style: 'font-size:40px'}, both, save.set.tr ? small(H.tr) : null)), el('div', {cls: 'choices'}, ch)))); show('show'); setTimeout(() => { this.fit(); if (current() === 'show') say(this.n === 0 ? ['fashion', ...keys] : keys); }, this.n === 0 ? 500 : 60);
  }
  fit() { const p = document.querySelector('.show .panel'); if (!p) return this.st.free(0, .08, 1, .74); const r = p.getBoundingClientRect(); if (innerWidth > innerHeight && innerHeight < 561) this.st.free(.1, .02, .9, r.top / innerHeight + .1); else this.st.free(0, .10, 1, r.top / innerHeight); }
  // down the runway: flashes, applause, and the clothes she may keep as a look when they are hers
  finale() {
    const s = screen('show'), n = this.stars.filter(Boolean).length, gems = 12 + n * 4; save.gems += gems; save.shows++; put(); app && app.won(n); this.st.view('walk'); this.st.walk = true; this.st.free(0, .08, 1, .74); this.st.confetti(6); fx('roll', .6); fx('win', .9, 1, .55); fx('cheer_big', .8, 1, .85); say(['well']); setTimeout(() => { const L = shouts().filter(l => l.when === 'show'), l = L[Math.floor(Math.random() * L.length)]; if (!l || current() !== 'show') return; const p = shout(l, .45); if (!p) return; const box = yellBox(l); box.style.cssText = 'left:50%;top:36%'; s.append(box); p.then(() => box.remove()); }, 2300); let k = 0; const fl = setInterval(() => { if (current() !== 'show' || k++ > 7) return clearInterval(fl); this.st.post.flash = .5; fx('click', .6); this.st.girl.setMood(k % 2 ? 'happy' : 'open'); }, 620);
    s.append(el('div', {cls: 'top'}, el('div', {cls: 'steps'}, this.stars.map(x => icon('star', x ? '' : 'no')), cap('stars')), chip('gem', '+' + gems)), el('div', {cls: 'low'}, el('div', {cls: 'title lit', style: 'font-size:46px'}, he('כָּל הַכָּבוֹד!'), small('Well done!')), el('div', {cls: 'btns'}, btn({icon: 'camera', he: 'תְּמוּנָה', en: 'Photo', cls: 'blue', quiet: 1, on: () => this.o.photo()}), btn({icon: 'runway', he: 'עוֹד פַּעַם', en: 'Again', cls: 'gold', on: () => this.start()}), btn({icon: 'home', he: 'הַבַּיְתָה', en: 'Home', cls: 'white', fx: 'back', on: () => this.quit()})))); show('show');
  }
  quit() { this.st.walk = false; this.st.night = 0; this.st.girl.g.rotation.z = 0; this.st.wear(save.look); this.o.back(); }
}
