// Voice, music and effects. Everything starts inside the first tap (phones insist on that). No microphone anywhere.
import {save, app} from './save.js';
// the switch of Kids says "Quiet": this visit starts without music and effects (the racers' shouts belong to them), and the voice that says the words stays. Who moves one of the two sliders hears that one again. What is saved is not touched
const off = {music: !!(app && app.quiet), sfx: !!(app && app.quiet)}, loud = k => off[k] ? 0 : save.set[k];
import {D, word} from './words.js';
let base = '', ac = null, out, bus = {}, J = null, sfxBin = null, voiceBin = null, song = null, wanted = '', engine = null, wind = null, SH = null, shBin = null, yell = null, talkTill = 0, air = null, airK = ''; const cache = new Map(), songs = new Map(); let talk = Promise.resolve(), ticket = 0, live = null; const log = []; export const heard = log; const clipOf = k => D.say[k] ? D.say[k].k : word(k) ? word(k).k : k;          // a line, a word of the list, or a recording
const grab = (u, k) => fetch(base + u).then(r => { if (!r.ok) throw new Error('no ' + u); return r[k](); });          // an error page of the server is not a sound
export async function loadSound(b) { base = b; [J, sfxBin, voiceBin] = await Promise.all([grab('sfx.json', 'json'), grab('sfx.bin', 'arrayBuffer'), grab('voice.bin', 'arrayBuffer')]); try { [SH, shBin] = await Promise.all([grab('shouts.json', 'json'), grab('shouts.bin', 'arrayBuffer')]); } catch (e) { SH = null; /* the game is whole without the shouts */ } }
export const shouts = () => SH ? SH.lines : [], shoutLen = l => l.len || l.at[1] / 8500 + .1;          // the true seconds once the sound is unpacked, a careful guess before
const shClip = l => { const k = 'sh_' + l.id; if (!cache.has(k)) cache.set(k, decode(shBin.slice(l.at[0], l.at[0] + l.at[1])).then(b => { l.len = b.duration; return b; }).catch(() => null)); return cache.get(k); };
export function wake() {                                    // call inside a tap
  if (!ac) {
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return; try { ac = new C({latencyHint: 'interactive'}); } catch (e) { return; }
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* older phones */ }
    out = ac.createDynamicsCompressor(); out.threshold.value = -10; out.ratio.value = 6; out.attack.value = .004; out.release.value = .2; out.connect(ac.destination);
    for (const k of ['music', 'sfx', 'voice']) { bus[k] = ac.createGain(); bus[k].connect(out); } bus.duck = ac.createGain(); bus.duck.connect(bus.music); bus.soft = ac.createGain(); bus.soft.connect(bus.sfx); volumes();
    for (const k of ['tap', 'tab', 'pop', 'gem', 'right']) buffer(k); if (SH) setTimeout(() => SH.lines.forEach(shClip), 1500); if (wanted) { const w = wanted; wanted = ''; music(w); }
  }
  if (ac.state !== 'running' && !held) ac.resume().catch(() => { });
}
export const volumes = k => { if (k) off[k] = false; if (!ac) return; const t = ac.currentTime; bus.music.gain.setTargetAtTime(loud('music') * .85, t, .05); bus.sfx.gain.setTargetAtTime(loud('sfx'), t, .05); bus.voice.gain.setTargetAtTime(save.set.voice * 1.6, t, .05); };          // k: the slider that was moved
volumes.now = loud;          // what the slider shows
const decode = b => new Promise((ok, no) => { const p = ac.decodeAudioData(b, ok, no); p && p.catch && p.catch(no); });
function buffer(k) { if (!cache.has(k)) { const [o, n] = J.sfx[k]; cache.set(k, decode(sfxBin.slice(o, o + n)).catch(() => null)); } return cache.get(k); }
function clip(key) { if (!cache.has(key)) { const v = D.voice[key]; cache.set(key, v ? decode(voiceBin.slice(v[0], v[0] + v[1])).catch(() => null) : Promise.resolve(null)); } return cache.get(key); }

// effects: rate changes the pitch
export async function fx(k, vol = 1, rate = 1, wait = 0) { if (!ac || !J || !J.sfx[k] || loud('sfx') <= 0) return; const b = await buffer(k); if (!b) return; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; s.playbackRate.value = rate; g.gain.value = vol; s.connect(g); g.connect(bus.soft); s.start(ac.currentTime + wait); }

// spoken words, one after the other. say('x') stops what is being said; say('x', true) waits for it
export function say(keys, queue = false) {
  keys = [].concat(keys).map(clipOf).filter(k => k && D.voice[k]); if (keys.length) { quiet(); if (ac) talkTill = Math.max(talkTill, ac.currentTime + 1.2); } log.push(...keys); if (log.length > 60) log.splice(0, 20); if (!keys.length) return Promise.resolve(); if (!queue) { ticket++; if (live) { try { live.stop(); } catch (e) { /* ended */ } live = null; } talk = Promise.resolve(); }
  const my = ticket; return talk = talk.then(async () => { for (const k of keys) { if (my !== ticket || !ac || save.set.voice <= 0) return; const b = await clip(k); if (!b || my !== ticket) continue; talkTill = Math.max(talkTill, ac.currentTime + b.duration + .3); duck(b.duration); await new Promise(ok => { const s = ac.createBufferSource(); s.buffer = b; s.connect(bus.voice); s.onended = ok; live = s; s.start(); setTimeout(ok, b.duration * 1000 + 400); }); } });
}
export const hush = () => { quiet(); ticket++; if (live) { try { live.stop(); } catch (e) { /* ended */ } live = null; } };
export const warm = keys => { if (ac) keys.forEach(k => clip(clipOf(k))); };
// while the voice speaks, music and effects step back, so the Hebrew is always the clearest thing to hear
function duck(d) { const t = ac.currentTime; for (const [g, k] of [[bus.duck.gain, .30], [bus.soft.gain, .42]]) { g.cancelScheduledValues(t); g.setTargetAtTime(k, t, .04); g.setTargetAtTime(1, t + d + .06, .2); } }

// a funny shout of a racer or the crowd. The taught word always wins: any say() stops it at once, and it never starts while the voice speaks
function quiet() { if (yell) { const y = yell; yell = null; try { y.s.stop(); } catch (e) { /* ended */ } y.ok(); } }
export const talking = () => !!ac && ac.currentTime < talkTill;
export function shout(l, vol = .55) {
  if (!ac || !SH || off.sfx || save.set.voice <= 0 || yell || talking() || held) return null; let ok; const done = new Promise(r => { ok = r; }), me = yell = {s: null, ok};
  shClip(l).then(b => { if (yell !== me) return; if (!b || talking()) { yell = null; return ok(); } const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; g.gain.value = vol; s.connect(g); g.connect(bus.voice); me.s = s; s.onended = () => { if (yell === me) yell = null; ok(); }; duck(b.duration); s.start(); setTimeout(() => { if (yell === me) yell = null; ok(); }, b.duration * 1000 + 400); }); return done;
}
// a quiet loop of the place under the music (waves, birds, wind, a crowd). It steps back with the effects when the Hebrew is spoken
const AMB = {beach: 'beach', forest: 'forest', sky: 'sky', show: 'crowd'};
async function amb(k) {
  if (airK === k) return; airK = k; const old = air; air = null; if (old) { old.g.gain.setTargetAtTime(0, ac.currentTime, .2); setTimeout(() => { try { old.stop(); } catch (e) { /* ended */ } }, 900); } if (!k || !J.amb || !J.amb[k]) return;
  try { const key = 'amb_' + k; if (!cache.has(key)) cache.set(key, grab(key + '.mp3', 'arrayBuffer').then(decode).catch(() => null)); const b = await cache.get(key); if (airK !== k || !b) return; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; s.loop = true; s.loopStart = .05; s.loopEnd = .05 + J.amb[k]; s.g = g; g.gain.value = 0; s.connect(g); g.connect(bus.soft); s.start(0, .05); g.gain.setTargetAtTime(.16, ac.currentTime, .4); air = s; } catch (e) { /* no background sound */ }
}

// music: the file holds a little more than one loop, so any window of one loop length is seamless
export async function music(k, rate = 1) {
  if (wanted === k) { if (song) song.playbackRate.setTargetAtTime(rate, ac.currentTime, .3); return; } wanted = k; if (!ac || !J) return; const old = song; song = null; if (old) { old.g.gain.setTargetAtTime(0, ac.currentTime, .18); setTimeout(() => { try { old.stop(); } catch (e) { /* ended */ } }, 900); } amb(AMB[k] || ''); if (!k) return;
  try { if (!songs.has(k)) { if (songs.size > 2) songs.delete(songs.keys().next().value); songs.set(k, grab('music_' + k + '.mp3', 'arrayBuffer').then(decode)); } const b = await songs.get(k); if (wanted !== k || !b) return; const s = ac.createBufferSource(), g = ac.createGain(), L = J.music[k]; s.buffer = b; s.loop = true; s.loopStart = .06; s.loopEnd = .06 + L; s.g = g; g.gain.value = 0; s.connect(g); g.connect(bus.duck); s.start(0, .06); s.playbackRate.value = rate; g.gain.setTargetAtTime(1, ac.currentTime, .12); song = s; } catch (e) { songs.delete(k); }
}
export const musicRate = r => { if (song && ac) song.playbackRate.setTargetAtTime(r, ac.currentTime, .25); };

// the motor and the wind while racing
async function loop(k) { const b = await buffer(k); if (!b) return null; const s = ac.createBufferSource(), g = ac.createGain(), f = ac.createBiquadFilter(), L = J.sfx[k][2]; s.buffer = b; s.loop = true; s.loopStart = .05; s.loopEnd = .05 + L; f.type = 'lowpass'; f.frequency.value = 900; g.gain.value = 0; s.connect(f); f.connect(g); g.connect(bus.sfx); s.start(0, .05); return {s, g, f}; }
export async function motor(on) { if (!ac) return; if (on && !engine) { engine = {}; const [a, b] = await Promise.all([loop('engine'), loop('wind')]); if (!engine) { [a, b].forEach(x => x && x.s.stop()); return; } engine = a; wind = b; } else if (!on && engine) { const a = engine, b = wind; engine = wind = null; [a, b].forEach(x => { if (x && x.g) { x.g.gain.setTargetAtTime(0, ac.currentTime, .1); setTimeout(() => { try { x.s.stop(); } catch (e) { /* ended */ } }, 700); } }); } }
export function rev(v, boost) { if (!engine || !engine.g) return; const t = ac.currentTime; engine.s.playbackRate.setTargetAtTime(.62 + v * .038 + boost * .22, t, .08); engine.f.frequency.setTargetAtTime(500 + v * 26 + boost * 900, t, .1); engine.g.gain.setTargetAtTime(.10 + boost * .05, t, .1); if (wind) { wind.g.gain.setTargetAtTime(Math.min(.22, v * .0035 + boost * .12), t, .15); wind.f.frequency.setTargetAtTime(700 + v * 40 + boost * 1500, t, .15); } }
let held = false; export function pause(on) { held = on; if (ac) on ? ac.suspend().catch(() => { }) : ac.resume().catch(() => { }); }
export const ready = () => !!ac && ac.state === 'running';
