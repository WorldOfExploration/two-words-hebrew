// The words: what to ask, which pictures may stand together, letters, and drawing the pictures.
export const D = {}; let pics, icons; const by = new Map(), never = new Set(), alike = new Set();
const pair = (a, b) => a < b ? a + '|' + b : b + '|' + a;
export async function loadWords(base) {
  const img = u => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('no picture ' + u)); i.src = base + u; });
  Object.assign(D, await fetch(base + 'words.json').then(r => { if (!r.ok) throw new Error('no words'); return r.json(); })); index(); [pics, icons] = await Promise.all([img('pics.webp'), img('icons.webp')]); D.pics = pics; D.iconPic = icons; return D;
}
export function index() { by.clear(); never.clear(); alike.clear(); D.words.forEach((w, i) => { w.i = i; by.set(w.id, w); }); D.never.forEach(([a, b]) => never.add(pair(a, b))); D.alike.forEach(([a, b]) => alike.add(pair(a, b))); }
export const word = id => by.get(id), topic = id => D.topics.find(t => t.id === id);
export const wordsOf = t => t === 'mix' ? D.words : D.words.filter(w => w.t === t);
export const clash = (a, b) => never.has(pair(a.id, b.id)), soundAlike = (a, b) => alike.has(pair(a.id, b.id));

// letters of a word without nikud, spaces and marks; the final letters keep their shape
export const letters = he => [...he.normalize('NFD').replace(/[\u0591-\u05c7]/g, '')].filter(c => c >= '\u05d0' && c <= '\u05ea');
// the first letter as it looks in the word: the dot inside and the dot of shin stay, the vowels go
export function first(he) { const m = he.normalize('NFD').match(/^([\u05d0-\u05ea])([\u0591-\u05c7]*)/); if (!m) return ''; return m[1] + [...m[2]].filter(c => (c === '\u05bc' && 'בכפ'.includes(m[1])) || c === '\u05c1' || c === '\u05c2').join(''); }
const SAME = ['אעה', 'טת', 'כק', 'חכ', 'סש', 'בו', 'צס', 'זס', 'דט', 'גכ', 'יא'];          // letters that can sound the same (or nearly) are never offered together
export const letterClash = (a, b) => a[0] === b[0] || SAME.some(s => s.includes(a[0]) && s.includes(b[0]));
export const letterOk = w => { const l = first(w.he); return l && !/^[\u05d0-\u05ea][\u0591-\u05c7]*['\u05f3]/.test(w.he.normalize('NFD')); };

const shuffle = (a, r) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// the words of one race: words marked for practice first, then a few new ones, then old friends
export function pickSet(t, n, st, r = Math.random, maxNew = 3) {
  const own = wordsOf(t), all = shuffle(own.length ? own : wordsOf('animals'), r), s = w => st[w.id], prac = all.filter(w => s(w) && s(w).p), fresh = all.filter(w => !s(w) || !s(w).y), old = all.filter(w => s(w) && s(w).y && !s(w).p).sort((a, b) => s(a).y - s(b).y || s(a).t - s(b).t);
  const out = prac.slice(0, Math.ceil(n / 2)); for (const w of fresh) if (out.length < n && out.filter(x => fresh.includes(x)).length < Math.max(maxNew, n - old.length - prac.length)) out.push(w);
  for (const w of [...old, ...prac, ...fresh]) if (out.length < n && !out.includes(w)) out.push(w);
  return shuffle(out, r);
}
// other pictures for a gate: never two that could both be right or look the same; at easy, never two that sound alike
export function others(w, k, set, r = Math.random, easy = true) {
  const out = [], ok = x => x !== w && !out.includes(x) && (x.t !== 'colors' || w.t === 'colors') && !clash(w, x) && !out.some(o => clash(o, x)) && !(easy && soundAlike(w, x)); if (w.t === 'numbers' || w.t === 'colors') { for (const x of shuffle(wordsOf(w.t), r)) if (out.length < k && ok(x)) out.push(x); return out; }          // red next to a tomato would be two right answers
  const pools = [shuffle(set, r), shuffle(wordsOf(w.t), r), shuffle(D.words, r)]; if (r() < .35) pools.unshift(pools[1].slice(0, 2)); for (const p of pools) for (const x of p) if (out.length < k && ok(x)) out.push(x); return out;
}
const LOOK = ['דר', 'בכ', 'וזני', 'החת', 'סמ', 'גנ', 'עצ', 'כפ'], looks = (a, b) => LOOK.some(s => s.includes(a[0]) && s.includes(b[0]));          // letters that look alike: not at easy
export function letterSet(w, k, r = Math.random, easy = true) { const a = first(w.he), out = [], no = (x, y) => letterClash(x, y) || (easy && looks(x, y)); for (const c of shuffle([...'אבגדהוזחטילמנסעפצקרשת'], r)) if (out.length < k && !no(a, c) && !out.some(o => no(o, c))) out.push(c === 'ב' || c === 'פ' ? c + '\u05bc' : c === 'ש' ? c + '\u05c1' : c); return out; }

// ---------- drawing
export function drawWord(g, w, x, y, S) { const c = D.cell, i = w.i; g.drawImage(pics, i % D.cols * c, Math.floor(i / D.cols) * c, c, c, x, y, S, S); }
export function wordRect(w) { const c = D.cell; return [pics, w.i % D.cols * c, Math.floor(w.i / D.cols) * c, c]; }
export function pic(w, S = 96) { const c = document.createElement('canvas'), k = Math.min(2, window.devicePixelRatio || 1); c.width = c.height = Math.round(S * k); drawWord(c.getContext('2d'), w, 0, 0, c.width); c.className = 'pic'; return c; }
export function icon(name, cls = '') { const i = D.icons.indexOf(name), n = D.icols, rows = Math.ceil(D.icons.length / n), e = document.createElement('i'); e.className = 'ic ' + cls; e.style.backgroundPosition = `${i % n / (n - 1) * 100}% ${Math.floor(i / n) / (rows - 1) * 100}%`; e.style.backgroundSize = `${n * 100}% ${rows * 100}%`; return e; }
