// The driver's face: drawn with a brush on a small canvas, four moods on one sheet (open, blink, happy, wow).
import * as T from '../lib/three.js';
export const MOODS = {open: 0, blink: 1, happy: 2, wow: 3};
const S = 512, TAU = Math.PI * 2;

export function shade(h, k) {              // k<0 darker, k>0 lighter
  const n = parseInt(h.slice(1), 16), f = v => Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k);
  return '#' + [n >> 16 & 255, n >> 8 & 255, n & 255].map(v => f(v).toString(16).padStart(2, '0')).join('');
}

function eye(c, x, y, w, h, side, o, mood) {
  c.save(); c.translate(x, y); c.scale(side, 1);          // side: 1 = outer corner to the right
  c.lineCap = 'round'; c.lineJoin = 'round';
  const lash = '#2b1a2e';
  if (mood === 1 || mood === 2) {
    const up = mood === 2 ? -1 : 1;
    c.strokeStyle = lash; c.lineWidth = 11;
    c.beginPath(); c.moveTo(-w * .95, up > 0 ? 0 : h * .22); c.quadraticCurveTo(0, up > 0 ? h * .42 : -h * .62, w * .98, up > 0 ? -2 : h * .2); c.stroke();
    if (o.lash) { c.lineWidth = 7; for (const [a, b, d, e] of up > 0 ? [[.78, .10, 1.22, .2], [.50, .19, .82, .42]] : [[.95, .16, 1.32, .02], [.76, -.06, 1.12, -.26]]) { c.beginPath(); c.moveTo(w * a, h * b); c.lineTo(w * d, h * e); c.stroke(); } }
    c.restore(); return;
  }
  const k = mood === 3 ? 1.1 : 1; w *= k; h *= k;
  c.save(); c.beginPath(); c.ellipse(0, 0, w, h, 0, 0, TAU); c.fillStyle = '#fff'; c.fill(); c.clip();
  const sh = c.createLinearGradient(0, -h, 0, -h * .1); sh.addColorStop(0, 'rgba(120,90,150,.55)'); sh.addColorStop(1, 'rgba(120,90,150,0)'); c.fillStyle = sh; c.fillRect(-w, -h, 2 * w, h);
  const ix = -w * .10, iy = h * .06, iw = w * .80, ih = h * .84;
  const g = c.createLinearGradient(0, iy - ih, 0, iy + ih); g.addColorStop(0, shade(o.eye, -.62)); g.addColorStop(.45, o.eye); g.addColorStop(1, shade(o.eye, .55));
  c.beginPath(); c.ellipse(ix, iy, iw, ih, 0, 0, TAU); c.fillStyle = g; c.fill(); c.lineWidth = 5; c.strokeStyle = shade(o.eye, -.6); c.stroke();
  c.beginPath(); c.ellipse(ix, iy - ih * .02, iw * .46, ih * .50, 0, 0, TAU); c.fillStyle = '#1b1024'; c.fill();
  c.beginPath(); c.ellipse(ix, iy + ih * .66, iw * .52, ih * .20, 0, 0, TAU); c.fillStyle = 'rgba(255,255,255,.34)'; c.fill();
  c.restore();
  c.fillStyle = '#fff'; c.beginPath(); c.ellipse(ix - side * iw * .32, iy - ih * .42, iw * .30, ih * .24, 0, 0, TAU); c.fill();
  c.beginPath(); c.ellipse(ix + side * iw * .34, iy + ih * .30, iw * .14, ih * .11, 0, 0, TAU); c.fill();
  c.strokeStyle = lash; c.lineWidth = 13; c.beginPath(); c.moveTo(-w * 1.0, -h * .32); c.bezierCurveTo(-w * .62, -h * 1.12, w * .50, -h * 1.16, w * 1.05, -h * .22); c.stroke();
  if (o.lash) { c.lineWidth = 8; for (const [a, b, d, e] of [[1.02, -.30, 1.42, -.52], [.90, -.58, 1.24, -.88], [.66, -.84, .90, -1.16]]) { c.beginPath(); c.moveTo(w * a, h * b); c.quadraticCurveTo(w * (a + d) / 2 + 3, h * (b + e) / 2 + 5, w * d, h * e); c.stroke(); } }
  c.lineWidth = 4; c.strokeStyle = 'rgba(60,30,50,.45)'; c.beginPath(); c.moveTo(-w * .55, h * .92); c.quadraticCurveTo(0, h * 1.07, w * .62, h * .86); c.stroke();
  c.restore();
}

export function drawFace(c, o, mood) {
  c.clearRect(0, 0, S, S);
  const X = a => (a + 64) / 128 * S, Y = b => (1 - (b + 52) / 102) * S;
  // cheeks
  for (const s of [-1, 1]) { const x = X(34 * s), y = Y(-21), g = c.createRadialGradient(x, y, 2, x, y, 46); g.addColorStop(0, o.blush || 'rgba(255,92,120,.55)'); g.addColorStop(1, 'rgba(255,110,130,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, 46, 0, TAU); c.fill(); }
  if (o.freckles) { c.fillStyle = 'rgba(150,80,50,.55)'; for (const s of [-1, 1]) for (const [a, b] of [[26, -16], [32, -14], [38, -17], [29, -20], [36, -21]]) { c.beginPath(); c.arc(X(a * s), Y(b), 3.6, 0, TAU); c.fill(); } }
  for (const s of [-1, 1]) eye(c, X(21.5 * s), Y(-3.5), 35, 53, s, o, mood);
  // brows
  c.strokeStyle = o.brow || '#6b4226'; c.lineWidth = 9; c.lineCap = 'round';
  for (const s of [-1, 1]) { const u = mood === 3 ? 5 : mood === 2 ? 3 : 0; c.beginPath(); c.moveTo(X(12 * s), Y(15.5 + u)); c.quadraticCurveTo(X(21 * s), Y(20 + u), X(32 * s), Y(14.5 + u)); c.stroke(); }
  // mouth
  const mx = X(0), my = Y(-27);
  c.lineWidth = 8; c.strokeStyle = '#a8324f';
  if (mood === 2) {
    const lips = () => { c.beginPath(); c.moveTo(mx - 40, my - 10); c.quadraticCurveTo(mx, my - 2, mx + 40, my - 10); c.bezierCurveTo(mx + 34, my + 42, mx - 34, my + 42, mx - 40, my - 10); c.closePath(); };
    lips(); c.fillStyle = '#8d1f3d'; c.fill();
    c.save(); c.clip(); c.fillStyle = '#ff7d92'; c.beginPath(); c.ellipse(mx, my + 34, 25, 17, 0, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.fillRect(mx - 34, my - 12, 68, 14); c.restore(); lips(); c.lineWidth = 6; c.lineJoin = 'round'; c.stroke();
  } else if (mood === 3) {
    c.beginPath(); c.ellipse(mx, my + 5, 17, 21, 0, 0, TAU); c.fillStyle = '#8d1f3d'; c.fill(); c.lineWidth = 6; c.stroke();
    c.fillStyle = '#ff7d92'; c.beginPath(); c.ellipse(mx, my + 15, 10, 8, 0, 0, TAU); c.fill();
  } else {
    c.beginPath(); c.moveTo(mx - 31, my - 7); c.quadraticCurveTo(mx, my + 25, mx + 31, my - 7); c.stroke();
    c.lineWidth = 6; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(mx + 31 * s - 5 * s, my - 12); c.quadraticCurveTo(mx + 34 * s, my - 8, mx + 36 * s, my - 13); c.stroke(); }
  }
}

export function faceSheet() {
  const cv = document.createElement('canvas'); cv.width = cv.height = S * 2;
  const tex = new T.CanvasTexture(cv); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 4; tex.repeat.set(.5, .5);
  const one = document.createElement('canvas'); one.width = one.height = S;
  const c = one.getContext('2d'), g = cv.getContext('2d');
  return {tex, draw(o) { g.clearRect(0, 0, 2 * S, 2 * S); for (let m = 0; m < 4; m++) { drawFace(c, o, m); g.drawImage(one, (m & 1) * S, (m >> 1) * S); } tex.needsUpdate = true; },
    mood(m) { tex.offset.set((m & 1) * .5, m >> 1 ? 0 : .5); }};
}

// the sheet of points on the front of the head, with the drawing laid over it
export function faceMesh(LIB, sheet) {
  const p = LIB.face[0], n = Math.round(Math.sqrt(p.n)), g = new T.BufferGeometry(), uv = new Float32Array(p.n * 2);
  for (let i = 0; i < p.n; i++) { uv[i * 2] = (i % n) / (n - 1) * .996 + .002; uv[i * 2 + 1] = Math.floor(i / n) / (n - 1) * .996 + .002; }
  g.setAttribute('position', new T.BufferAttribute(p.pos, 3)); g.setAttribute('normal', new T.BufferAttribute(p.nor, 3)); g.setAttribute('uv', new T.BufferAttribute(uv, 2)); g.setIndex(new T.BufferAttribute(p.idx, 1));
  return g;
}
