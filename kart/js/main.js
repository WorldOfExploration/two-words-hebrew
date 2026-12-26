// Start, the way through the game, input, and how much detail this device can draw.
import * as T from '../lib/three.js';
import {loadModels, uni} from './toy.js';
import {loadWords, D, pickSet, word} from './words.js';
import {loadSound, wake, fx, say, music, pause as hold, hush, motor, volumes} from './sound.js';
import {save, load, put, cloud, flush, mark, joined, app} from './save.js';
import {Post} from './post.js';
import {Stage} from './stage.js';
import {Race, PRAISE} from './race.js';
import {HALF} from './track.js';
import {WORLDS} from './worlds.js';
import {SPEEDS} from './sim.js';
import {Garage, Show, giftFor, loadThumbs, thumbOf} from './garage.js';
import {ownKey, item, colorName, HAIRS} from './catalog.js';
import * as U from './ui.js';
const KIDS = !!(app && app.kids);          // opened inside Kids (save.js)
if (!CanvasRenderingContext2D.prototype.roundRect) CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) { this.moveTo(x + r, y); this.arcTo(x + w, y, x + w, y + h, r); this.arcTo(x + w, y + h, x, y + h, r); this.arcTo(x, y + h, x, y, r); this.arcTo(x, y, x + w, y, r); this.closePath(); };          // older phones
const $ = id => document.getElementById(id), test = new URLSearchParams(location.search).get('test') !== null;
let R, post, stage, race = null, garage, showUI, hud, last = 0, on = true, paused = false, W = 0, H = 0, mode = 'stage', plan = null, sets = [];

// ---------- detail: three steps, chosen by how fast this device really draws
const TIER = [{detail: .55, shadows: false, lod: .55, scale: .72, samples: 0, dpr: 1.25}, {detail: .8, shadows: true, lod: .8, scale: .9, samples: 2, dpr: 1.6}, {detail: 1, shadows: true, lod: 1, scale: 1, samples: 4, dpr: 2}];
const coarse = matchMedia('(pointer:coarse)').matches, phone = coarse && Math.min(screen.width, screen.height) < 600; let tier = phone ? 1 : 2, q = TIER[tier], ft = 16, slow = 0, quick = 0, fine = 1, limit = 23, was = null;
try { const t = +localStorage.getItem('words-on-wheels-tier'); if (localStorage.getItem('words-on-wheels-tier') !== null && t >= 0 && t < 3) tier = t; q = TIER[tier]; } catch (e) { /* private window */ }
function setTier(t) { tier = Math.max(0, Math.min(2, t)); q = TIER[tier]; fine = 1; try { localStorage.setItem('words-on-wheels-tier', tier); } catch (e) { /* private window */ } size(); if (race && race.world) race.world.lod = q.lod; }
function watch(ms) {
  if (test || document.hidden || ms > 200) return; ft += (ms - ft) * .04; if (ft > limit) { quick = 0; if (++slow > 45) { slow = 0; if (was && ft > 31 && ft < 35.5 && Math.abs(ft - was.ft) < 1.5) { limit = 42; const w = was; was = null; setTier(w.tier); fine = w.fine; size(); return; }          // the device itself keeps to 30 pictures a second (battery saver): less detail does not help
    was = {ft, tier, fine}; ft = 17; if (fine > .72) { fine -= .14; size(); } else if (tier > 0) setTier(tier - 1); } } else if (ft < 17.6) { slow = 0; if (fine < 1 && ++quick > 900) { quick = 0; fine = Math.min(1, fine + .14); size(); } } else slow = Math.max(0, slow - 1);
}
function size() {
  if (W !== innerWidth) px = lx = null;          // the screen is turned: a thumb that rests on it is somewhere else now, and has not slid
  W = innerWidth; H = innerHeight; const dpr = Math.min(q.dpr, devicePixelRatio || 1), most = coarse ? 2.3e6 : 3.8e6; post.samples = Math.min(q.samples, post.most); post.scale = q.scale * fine * Math.min(1, Math.sqrt(most / (W * H * dpr * dpr))); R.setPixelRatio(dpr); R.setSize(W, H, false); post.size(W, H, dpr); stage && stage.resize(W, H); race && race.resize(W, H); document.documentElement.style.setProperty('--vh', H + 'px'); const c = U.current(), side = W > H; if (c === 'garage' && garage.side) garage.place(); else if (c === 'home') fitHome(); else if (c === 'show') showUI.fit(); else if (c === 'pick' && side !== wasSide) goPick(); wasSide = side; if (paused && race) { race.camera(0, true); draw(); }                    // a paused race is drawn once more after turning the screen
}
let wasSide = innerWidth > innerHeight;
function fitHome() { const low = innerHeight < 561, wide = innerWidth > innerHeight; stage.free(0, !wide ? .20 : low ? .10 : .21, 1, !wide ? .70 : low ? .72 : .66); }

// ---------- the picture loop
function loop(now) {
  if (!on) return; requestAnimationFrame(loop); const ms = Math.max(0, Math.min(250, now - last)); last = now;          /* never a step back: an older browser can give a time from before a long wait, and a step of minus two seconds throws the camera out of the picture */ if (paused && mode === 'race') return; watch(ms); step(Math.min(.05, ms / 1000)); draw();
}
function step(dt) { if (mode === 'race' && race) race.frame(dt); else stage.frame(dt); }
// a pit stop: the question window. In the tests kart.pitPick answers for her (by default the right picture)
function pitStop(q) { const r = race, done = i => { U.over('quiz', false); if (race === r && r.sim) r.sim.answerPit(i); }; if (test && window.kart && window.kart.pitPick !== 'show') { const f = window.kart.pitPick; return done(f ? f(q) : q.ok); } U.pit(q, save.set.level, done); }
function draw() { if (mode === 'race' && race) race.draw(); else stage.draw(); }

// ---------- the way through the game
function goHome() { closeRace(); mode = 'stage'; plan = null; stage.night = 0; stage.walk = false; stage.view('home'); fitHome(); U.over('stop', false); U.home({race: goPick, garage: () => garage.open(), show: () => showUI.start(), album: goAlbum, settings: openSettings, out: app && (() => app.close())}); U.show('home'); music('home'); app && app.home(); }
function goPick() { stage.view('home'); stage.free(0, .1, 1, .6); U.pick({back: goHome, go: goMeet}); U.show('pick'); }
function goAlbum() { U.album({back: goHome}); U.show('album'); }
function openSettings() { U.settings({close: () => { U.over('set', false); if (paused) hold(true); }, wiped: () => { U.over('set', false); stage.wear(save.look, true); goHome(); }}); U.over('set', true); }
// something came in from the account, another tab or another device: show what is true now. A race, its end and a gift go on
function fresh() { const c = U.current(), set = !!document.querySelector('.set.on,.sure.on'); if (mode === 'stage') { if (c === 'home' || c === 'pick') { stage.wear(save.look); c === 'home' ? goHome() : goPick(); } else if (c === 'garage') garage.fresh(); } if (set) openSettings(); }
let run = 0;
async function goMeet() {
  const my = ++run, words = pickSet(save.last.topic, SPEEDS[save.set.speed].words, save.words); plan = {words, world: WORLDS[save.last.world] ? save.last.world : 'beach', speed: save.set.speed, level: save.set.level}; let wants = false; const ready = prepare(plan, my);
  let b = () => { }; const start = async () => { if (wants) return; wants = true; b = U.toastWait(); try { await ready; } catch (e) { b(); console.error(e); U.toast('Something went wrong. Please try again.'); goHome(); return; } b(); if (my !== run) return; begin(); }; U.meet(words, {back: () => { b(); run++; closeRace(); goPick(); }, go: start}); U.show('meet'); if (!test) await 0; return ready;
}
// one world is built at a time; a race that nobody waits for any more is not built, or thrown away once it is whole
let busy = Promise.resolve(), making = 0, atOnce = 0;
function prepare(p, my) { const job = busy.then(() => make(p, my)); busy = job.catch(() => { }); return job; }
async function make(p, my) { atOnce = Math.max(atOnce, ++making); try { await new Promise(r => setTimeout(r, 350)); if (my !== run) return; closeRace(); const r = new Race({renderer: R, post, look: Object.assign({}, save.look), worldId: p.world, words: p.words, speed: p.speed, level: p.level, q, done: res => raceDone(res, p), tell: (k, o) => { if (k === 'right' || k === 'wrong' || k === 'lap') bank(); else if (k === 'finish') bank(o); }}); r.resize(W, H); await r.load(); if (my !== run) { r.dispose(); return; } race = r; } finally { making--; } }
// the kart drives by itself; the pedal (or arrow down) slows it for as long as it is held
const brake = v => { if (race && race.sim) { race.sim.input.brake = !!v && !paused && race.phase === 'race'; hud && hud.braking(race.sim.input.brake); } if (!v && hud) hud.feet.clear(); };
function begin() {
  hud = new U.Hud({face: stage.face(), pause: () => stopRace(true), honk: () => { if (race.phase === 'race') race.sim.honk(); }, magic: () => { if (race.phase === 'race') race.sim.useMagic(); }, toy: () => { if (race.phase === 'race' && !paused) race.sim.useToy(); }, brake, slide: (e, x0) => take(e, x0), repeat: () => race.repeat(), lane: i => lane(i)}); race.hud = hud; race.onPit = pitStop; sticky = null; mode = 'race'; paused = false; size(); U.show('race'); last = performance.now(); post.fade = 0; race.start();
}
function closeRace() { if (race) { bank(); const r = race; race = null; if (mode === 'race') mode = 'stage'; r.dispose(); } motor(false); uni.bend.value = .0006; paused = false; }
function stopRace(v) { if (mode !== 'race' || !race || race.phase === 'end') return; if (v && paused) return; paused = v; brake(false); if (v) { bank(); hush(); hold(true); U.stop({go: () => stopRace(false), home: () => { hold(false); U.over('stop', false); run++; goHome(); }, settings: () => { hold(false); openSettings(); }}); U.over('stop', true); } else { hold(false); U.over('stop', false); last = performance.now(); } }
// everything won on the road is hers at once: after every answer, at a pause, at the finish, and when the page goes away
function bank(end) {
  const r = race; if (!r || !r.sim) return; const S = r.sim, t = Date.now(); r.paid = r.paid || {gems: 0, per: {}, had: new Set(Object.keys(save.words).filter(k => save.words[k].y))}; save.gems += S.gems - r.paid.gems; r.paid.gems = S.gems;
  for (const [id, q] of S.per) { const was = r.paid.per[id] || {y: 0, n: 0}; if (q.y === was.y && q.n === was.n) continue; const w = save.words[id] || (save.words[id] = {y: 0, n: 0, p: 0, t: 0}); w.y += q.y - was.y; w.n += q.n - was.n; w.p = q.n ? 1 : 0; w.t = t; r.paid.per[id] = {y: q.y, n: q.n}; } if (end) { save.races++; if (end.place === 1) save.wins++; app && app.won(S.right); } put(!!end);
}
function raceDone(res, p) { bank(); const had = race && race.paid ? race.paid.had : new Set(), fresh = [...res.per].some(([id, r]) => r.y && !had.has(id)); U.end(res, p.words, {gift: goGift}); U.show('end'); if (race) race.shiftT = W > H ? [H < 561 ? .30 : .0, H < 561 ? 0 : .16] : [0, .14]; if (fresh) { fx('slap', .7); say('sticker', true); } }
function goGift() {
  const g = giftFor(), done = what => { if (what === 'wear') { closeRace(); mode = 'stage'; if (app && app.home()) return; garage.open(tabOf(g[0])); stage.confetti(1.5); } else if (what === 'again') { closeRace(); mode = 'stage'; stage.view('home'); if (app && app.home()) return; goMeet(); say('again'); } else after(); }; let prize;
  if (!g) { save.gems += 60; put(); prize = {view: () => U.el('div', {cls: 'prize'}, U.chip('gem', '+60')), say: null}; }
  else { const [f, id] = g, i = item(f, id) || Object.assign({}, colorName('rainbow'), {he: 'שֵׂעָר צִבְעוֹנִי', tr: 'se-AR tziv-o-NI', en: 'colorful hair', say: 'hair'}); save.own[ownKey(f, id)] = 1; put(true); prize = {say: i.say, wear: () => { save.look[f] = id; mark('lookAt'); put(); stage.wear(save.look, true); }, view: () => U.el('div', {cls: 'prize'}, f === 'hairc' ? U.el('i', {cls: 'th', style: `background:linear-gradient(180deg,${[].concat(id).join(',')})`}) : thumbOf(f, id), U.el('div', {cls: 'title lit', style: 'font-size:44px'}, U.he(i.he), U.el('small', {lang: 'en'}, i.en)))}; }
  U.gift(prize, {next: done}); U.show('gift');
}
const tabOf = f => ({hair: 'hair', hairc: 'hair', hat: 'hat', glasses: 'face', dress: 'dress', dpat: 'dress', wings: 'wings', kart: 'kart', finish: 'kart', pat: 'paint', wheel: 'wheel', pet: 'pet', trail: 'trail', horn: 'horn'}[f] || 'dress');
function after() { closeRace(); goHome(); }

// ---------- a photo of the stage
async function photo() {
  fx('click', .9); say('photo'); stage.draw(); post.flash = .8; let url = ''; try { url = $('c').toDataURL('image/jpeg', .9); } catch (e) { return; } const img = new Image(); await new Promise(r => { img.onload = r; img.onerror = r; img.src = url; }); const w = img.width, h = img.height, S = Math.min(w, h), c = document.createElement('canvas'); c.width = 900; c.height = 1040; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.beginPath(); g.roundRect(0, 0, 900, 1040, 46); g.fill();
  const ox = stage.off[0] * w, oy = stage.off[1] * h, sx = Math.max(0, Math.min(w - S, w / 2 - ox - S / 2)), sy = Math.max(0, Math.min(h - S, h / 2 - oy - S / 2)); g.save(); g.beginPath(); g.roundRect(36, 36, 828, 828, 30); g.clip(); g.drawImage(img, sx, sy, S, S, 36, 36, 828, 828); g.restore(); g.font = '700 74px Fredoka, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#e23c8a'; g.fillText(save.look.name || 'מִלִּים עַל גַּלְגַּלִּים', 450, 955); save.photos++; put();
  const down = !KIDS && window.claude && claude.use ? await Promise.race([claude.use('downloads'), new Promise(r => setTimeout(() => r(null), 1500))]).catch(() => null) : null; U.photo(c, down && (async () => { const b = await new Promise(r => c.toBlob(r, 'image/jpeg', .92)); try { await down.save({filename: 'words-on-wheels.jpg', data: b}); fx('right'); } catch (e) { if (e && e.code !== 'declined') U.toast('The photo could not be saved here.'); } }));
}

// ---------- steering: the kart goes where the finger is; a tap on a picture goes to that picture
let sticky = null, held = null, take = null, px = 0, lx = 0;          // px: where the finger on the road was when she chose. lx: where it is now
// A finger that comes down means a place: left third of the screen = left lane. From there on its slide counts, not its place: about 70 dots are one lane, wherever the
// thumb rests, and past the edge of the road nothing is added up, so that it turns back at once
const EDGE = HALF - 1.5, slid = (from, dx) => Math.max(-EDGE, Math.min(EDGE, from + dx * EDGE / Math.max(88, Math.min(120, W * .25))));
function lane(i) { if (!race || race.phase !== 'race') return; const g = race.sim.gate; if (!g || !g.lanes || g.lanes[i] == null || g.state !== 2) return; if (!sticky || sticky.g !== g || sticky.d !== g.lanes[i]) fx('tab', .5); sticky = {g, d: g.lanes[i]}; px = lx; /* the thumb that rests on the road takes nothing back: only a real slide does */ held = null; race.sim.input.aim = sticky.d; hud.aim(i); hud.unhint(); }
const map = x => Math.max(-1, Math.min(1, (x / W - .5) * 2 * 1.12)) * EDGE;
function bind() {
  const c = $('c'), fingers = new Map(), steers = (i, x) => { id = i; px = lx = x; }; let id = null;          // fingers: every finger on the road and where it is. id: the one that steers
  c.addEventListener('pointerdown', e => { wake(); e.preventDefault(); if (e.button > 0) return; fingers.set(e.pointerId, e.clientX); const k = mode === 'race' && race.phase === 'race' ? race.pick(e.clientX, e.clientY, W, H) : -1; if (id != null && e.pointerId !== id) { if (k >= 0) lane(k); return; }          // a second finger does not disturb the first, but the picture it touches counts
    steers(e.pointerId, e.clientX); try { c.setPointerCapture(id); } catch (x) { /* gone */ } if (mode !== 'race') return; if (race.phase !== 'race') return; if (k >= 0) return lane(k); sticky = null; held = map(e.clientX); race.sim.input.aim = held; hud.unhint(); });
  c.addEventListener('pointermove', e => { if (fingers.has(e.pointerId)) fingers.set(e.pointerId, e.clientX); if (e.pointerId !== id) return; const was = lx ?? e.clientX; lx = e.clientX; px ??= lx; if (mode === 'race') { if (race.phase !== 'race') return; if (sticky && Math.abs(lx - px) < 24) return; held = sticky ? slid(sticky.d, lx - px) : slid(held ?? race.sim.me.d, lx - was); sticky = null; race.sim.input.aim = held; hud.unhint(); glow(); } else { stage.drag(e.clientX - px); px = e.clientX; } }); 
  // a finger that came down on the brake and slides away to a side wants to go to that side: it lets the brake go and steers (only when no other finger does)
  take = (e, x0) => { if (id != null || mode !== 'race' || !race || race.phase !== 'race') return false; fingers.set(e.pointerId, e.clientX); steers(e.pointerId, e.clientX); try { c.setPointerCapture(id); } catch (x) { /* gone */ } sticky = null; held = slid(race.sim.me.d, e.clientX - x0); race.sim.input.aim = held; hud.unhint(); return true; };
  // the finger that steers goes up: the other thumb, if it lies on the road, steers from now on
  const up = e => { fingers.delete(e.pointerId); if (e.pointerId !== id) return; id = null; held = null; const o = [...fingers].pop(); if (o) { steers(...o); if (mode === 'race' && race && race.phase === 'race' && !sticky) { held = map(o[1]); race.sim.input.aim = held; } return; } if (mode === 'race' && race && !sticky) race.sim.input.aim = null; }; c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up); const none = e => { if (e.touches.length) return; const i = id; fingers.clear(); if (i != null) up({pointerId: i}); }; for (const k of ['touchend', 'touchcancel']) addEventListener(k, none, {capture: true, passive: true});          // no finger is on the screen any more: nothing steers, whatever the phone forgot to tell
  const low = e => e.key && e.key.length === 1 ? e.key.toLowerCase() : e.key;          // the shift key changes nothing: a pedal pressed as s and let go as S is let go
  const keys = {}; const dir = () => { if (race && race.sim) race.sim.input.dir = (keys.r ? 1 : 0) - (keys.l ? 1 : 0); }; addEventListener('keydown', e => { if (e.target && e.target.tagName === 'INPUT') return; const k = low(e); if (mode !== 'race' || !race) return; if (paused) { if (k === 'Escape' && !e.repeat && !document.querySelector('.set.on')) stopRace(false); return; } wake(); if (k === 'x' && !e.repeat && race.phase === 'race') race.sim.useToy(); if ((k === 'ArrowDown' || k === 's') && !e.repeat) brake(true); if (k === 'ArrowLeft' || k === 'a') { keys.l = 1; sticky = null; race.sim.input.aim = null; hud.unhint(); } else if (k === 'ArrowRight' || k === 'd') { keys.r = 1; sticky = null; race.sim.input.aim = null; hud.unhint(); } else if ('123'.includes(k)) lane(+k - 1); else if (k === ' ') { if (race.phase === 'race') race.sim.useMagic(); } else if (k === 'h') { if (race.phase === 'race') race.sim.honk(); } else if (k === 'r') race.repeat(); else if (k === 'Escape' || k === 'p') { if (!e.repeat) stopRace(!paused); } else return; e.preventDefault(); dir(); });
  addEventListener('keyup', e => { const k = low(e); if (k === 'ArrowDown' || k === 's') brake(false); if (k === 'ArrowLeft' || k === 'a') keys.l = 0; if (k === 'ArrowRight' || k === 'd') keys.r = 0; dir(); }); addEventListener('blur', () => { brake(false); keys.l = keys.r = 0; dir(); });
  addEventListener('resize', size); addEventListener('orientationchange', () => setTimeout(size, 250)); document.addEventListener('visibilitychange', () => { if (document.hidden) { bank(); flush(); if (mode === 'race' && race && race.phase !== 'end') stopRace(true); hold(true); } else { last = performance.now(); if (!paused) hold(false); } }); addEventListener('pagehide', () => { bank(); flush(); }); for (const e of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) addEventListener(e, wake, {capture: true, passive: true});          // on a touch screen the sound may only start when the finger comes up
  addEventListener('pointerup', () => { if (U.current() === 'home') setTimeout(() => { if (U.current() === 'home') { say('hello'); stage.wave = 2; } }, 250); }, {once: true}); document.addEventListener('gesturestart', e => { const c = document.documentElement.classList; if (!c.contains('far') || c.contains('racing')) e.preventDefault(); }); /* Safari's own two fingers: the same rule as in style.css (html.far) */ document.addEventListener('contextmenu', e => { if (e.target.tagName !== 'INPUT') e.preventDefault(); });
  // a phone may take the 3D picture away (often while the page is in the background): everything won is saved, so simply start again
  c.addEventListener('webglcontextlost', e => { e.preventDefault(); on = false; put(true); hush(); hold(true); U.lost(anew); }); c.addEventListener('webglcontextrestored', anew);
}
const anew = () => app && app.again ? app.again() : location.reload();          // in the app the app opens the game again: then its way back is there while the game loads
// lights the picture the kart is heading for; lets go of a tapped lane once the gate is behind
function glow() { if (!race || !hud) return; const g = race.sim.gate; if (sticky && (sticky.g.state === 3 || g !== sticky.g)) { sticky = null; race.sim.input.aim = held; } if (g && g.state === 2 && g.go != null) hud.aim(g.go); }          // the picture that is lit is exactly the one that counts
setInterval(glow, 90);

// ---------- start
const failed = e => { console.error(e); const m = $('bootmsg'); if (m) m.textContent = /webgl/i.test(String(e && e.message)) ? 'This device cannot show 3D pictures. Please try a newer phone or computer.' : 'The game could not be loaded. Check the connection and try again.'; app && app.failed(); };
async function boot() {
  const bar = $('bar'); let n = 0; const tick = () => { bar.style.width = Math.min(100, 6 + ++n * 13) + '%'; };
  try {
    if (getComputedStyle(document.documentElement).getPropertyValue('--whole').trim() !== '1') throw new Error('no style sheet'); load(); R = new T.WebGLRenderer({canvas: $('c'), antialias: false, powerPreference: 'high-performance', stencil: false}); if (!R.capabilities.isWebGL2) throw new Error('no webgl2'); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.info.autoReset = false; post = new Post(R); post.probe(); tick();
    await Promise.all([loadWords('assets/').then(tick), loadSound('assets/').then(tick), loadThumbs('assets/'), loadModels('assets/', ['people', 'karts', 'animals', 'world', 'fruit'], tick), Promise.all(['500', '600', '700'].map(w => document.fonts.load(w + ' 40px Fredoka', 'אבA'))).catch(() => { })]);
  } catch (e) { return failed(e); }
  uni.bend.value = .0006; size(); stage = new Stage(R, post, save.look, q); stage.resize(W, H); garage = new Garage(stage, {back: goHome, photo}); showUI = new Show(stage, {back: goHome, photo}); bind(); goHome(); stage.frame(.016); try { await R.compileAsync(stage.scene, stage.cam); } catch (e) { /* the first picture does it */ } stage.draw(); bar.style.width = '100%'; $('boot').classList.add('off'); setTimeout(() => $('boot').remove(), 700); app && app.ready({kids: KIDS && U.KIDS && Garage.KIDS && getComputedStyle(document.documentElement).getPropertyValue('--kids').trim() === '1' && !(app.quiet && !volumes.now) /* a browser may have kept one of them from before they knew Kids (or, with the switch on "Quiet", a sound.js that does not know the switch): then the app does not let the race in */, idle: () => mode !== 'race', stop: () => { bank(); flush(); hush(); hold(true); }}); stage.wave = 3; last = performance.now(); requestAnimationFrame(loop);
  joined(fresh); cloud(); if (test) window.kart = {get race() { return race; }, get mode() { return mode; }, stage, save: () => save, U, garage, showUI, lane, step, draw, stop: () => { on = false; }, go: () => { on = true; last = performance.now(); requestAnimationFrame(loop); }, D, R, post, goPick, goMeet, begin, goHome, goGift, raceDone, get plan() { return plan; }, PRAISE, get atOnce() { return atOnce; }};
}
document.documentElement.dataset.run = '1'; boot().catch(failed);          // run: every script has come and works here (index.html looks for it)
