// The road: a closed smooth loop. Everything that drives lives in road terms: s = metres along, d = metres to the right.
import * as T from '../lib/three.js';
const V = T.Vector3;
export const HALF = 8.6;                    // half the road's width
export const LANE = 5.1;                    // the side lanes sit this far from the middle

export class Track {
  constructor(def) {
    const N = 2048, P = [];
    for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2; let r = def.r; for (const [n, k, ph] of def.waves) r += k * Math.cos(n * a + ph); let y = def.y || 0; for (const [n, k, ph] of def.hills) y += k * Math.sin(n * a + ph); P.push(new V(Math.sin(a) * r * (def.sx || 1), y, Math.cos(a) * r * (def.sz || 1))); }
    let len = 0; const cum = [0];
    for (let i = 0; i < N; i++) { len += P[i].distanceTo(P[(i + 1) % N]); cum.push(len); }
    this.n = Math.round(len / 2); this.len = len; this.ds = len / this.n;
    const n = this.n;
    this.p = new Float32Array(n * 3); this.t = new Float32Array(n * 3); this.r = new Float32Array(n * 3); this.u = new Float32Array(n * 3); this.k = new Float32Array(n);
    let j = 0;
    for (let i = 0; i < n; i++) { const s = i * this.ds; while (cum[j + 1] < s) j++; const f = (s - cum[j]) / (cum[j + 1] - cum[j]), a = P[j % N], b = P[(j + 1) % N]; this.p.set([a.x + (b.x - a.x) * f, a.y + (b.y - a.y) * f, a.z + (b.z - a.z) * f], i * 3); }
    const g = (A, i, o) => { i = ((i % n) + n) % n; return o.set(A[i * 3], A[i * 3 + 1], A[i * 3 + 2]); };
    const a = new V(), b = new V(), t = new V(), up = new V(0, 1, 0), r = new V(), u = new V();
    const head = new Float32Array(n);
    for (let i = 0; i < n; i++) { g(this.p, i - 1, a); g(this.p, i + 1, b); t.subVectors(b, a).normalize(); this.t.set([t.x, t.y, t.z], i * 3); head[i] = Math.atan2(t.x, t.z); }
    const raw = new Float32Array(n);
    for (let i = 0; i < n; i++) { let q = head[(i + 1) % n] - head[(i - 1 + n) % n]; q = Math.atan2(Math.sin(q), Math.cos(q)); raw[i] = -q / (2 * this.ds); }   // > 0: the road turns right
    for (let i = 0; i < n; i++) { let q = 0, w = 0; for (let m = -6; m <= 6; m++) { const c = 7 - Math.abs(m); q += raw[(i + m + n) % n] * c; w += c; } this.k[i] = q / w; }
    for (let i = 0; i < n; i++) {
      g(this.t, i, t); r.crossVectors(t, up).normalize();
      const bank = Math.max(-.085, Math.min(.085, this.k[i] * 5));
      u.crossVectors(r, t).normalize();
      r.multiplyScalar(Math.cos(bank)).addScaledVector(u, -Math.sin(bank)).normalize(); u.crossVectors(r, t).normalize();
      this.r.set([r.x, r.y, r.z], i * 3); this.u.set([u.x, u.y, u.z], i * 3);
    }
    this.start = 0;
  }
  wrap(s) { s %= this.len; return s < 0 ? s + this.len : s; }
  // the place on the road at (s, d, h); fills o = {p, t, r, u, k}
  at(s, d = 0, h = 0, o = {p: new V(), t: new V(), r: new V(), u: new V(), k: 0}) {
    s = this.wrap(s) / this.ds; const i = Math.floor(s) % this.n, j = (i + 1) % this.n, f = s - Math.floor(s), g = 1 - f;
    const L = (A, v) => v.set(A[i * 3] * g + A[j * 3] * f, A[i * 3 + 1] * g + A[j * 3 + 1] * f, A[i * 3 + 2] * g + A[j * 3 + 2] * f);
    L(this.p, o.p); L(this.t, o.t).normalize(); L(this.r, o.r).normalize(); L(this.u, o.u).normalize(); o.k = this.k[i] * g + this.k[j] * f;
    o.p.addScaledVector(o.r, d).addScaledVector(o.u, h);
    return o;
  }
  // nearest road point to (x, z): returns [distance, sample index]
  near(x, z, step = 1) { let b = 1e9, k = 0; for (let i = 0; i < this.n; i += step) { const dx = this.p[i * 3] - x, dz = this.p[i * 3 + 2] - z, q = dx * dx + dz * dz; if (q < b) { b = q; k = i; } } return [Math.sqrt(b), k]; }

  // a strip along the road; cols: [{d, h, c?: colour or fn(i), v?: texture place across}]
  strip(cols, {tile = 17.2, close = true} = {}) {
    const n = this.n, m = cols.length, pos = new Float32Array((n + 1) * m * 3), nor = new Float32Array((n + 1) * m * 3), uv = new Float32Array((n + 1) * m * 2), tint = new Uint8Array((n + 1) * m * 4), surf = new Uint8Array((n + 1) * m * 4), idx = [];
    const reps = Math.round(this.len / tile), a = new V(), b = new V(), c = new T.Color();
    for (let i = 0; i <= n; i++) {
      const q = i % n;
      for (let j = 0; j < m; j++) {
        const C = cols[j], k = (i * m + j), hh = typeof C.h === 'function' ? C.h(q) : C.h;
        for (let e = 0; e < 3; e++) pos[k * 3 + e] = this.p[q * 3 + e] + this.r[q * 3 + e] * C.d + (C.flat ? (e === 1 ? hh : 0) : this.u[q * 3 + e] * hh);
        uv[k * 2] = C.v ?? (C.d / (2 * HALF) + .5); uv[k * 2 + 1] = i / n * reps;
        if (C.c) { c.set(typeof C.c === 'function' ? C.c(q) : C.c); const h = c.getHex(T.SRGBColorSpace); tint.set([h >> 16 & 255, h >> 8 & 255, h & 255, 0], k * 4); } else tint.set([255, 255, 255, 0], k * 4);
        surf.set([C.ao ?? 255, 200, C.glow ?? 0, 0], k * 4);
        const n1 = cols[Math.min(m - 1, j + 1)], n0 = cols[Math.max(0, j - 1)];
        a.set(this.r[q * 3], this.r[q * 3 + 1], this.r[q * 3 + 2]).multiplyScalar(n1.d - n0.d); const h1 = typeof n1.h === 'function' ? n1.h(q) : n1.h, h0 = typeof n0.h === 'function' ? n0.h(q) : n0.h; a.x += this.u[q * 3] * (h1 - h0); a.y += this.u[q * 3 + 1] * (h1 - h0); a.z += this.u[q * 3 + 2] * (h1 - h0);
        b.set(this.t[q * 3], this.t[q * 3 + 1], this.t[q * 3 + 2]); a.cross(b).normalize(); nor[k * 3] = a.x; nor[k * 3 + 1] = a.y; nor[k * 3 + 2] = a.z;
        if (i < n && j < m - 1) { const p = k, r = k + m; idx.push(p, p + 1, r, p + 1, r + 1, r); }
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('normal', new T.BufferAttribute(nor, 3)); g.setAttribute('uv', new T.BufferAttribute(uv, 2)); g.setAttribute('tint', new T.BufferAttribute(tint, 4, true)); g.setAttribute('surf', new T.BufferAttribute(surf, 4, true));
    g.setIndex(idx);
    return g;
  }
}

// cut a closed strip into pieces, so that far pieces need not be drawn
export function pieces(g, parts, mat, opts = {}) {
  const grp = new T.Group(), ix = g.index.array, per = Math.ceil(ix.length / 6 / parts) * 6;
  for (let i = 0; i < parts; i++) {
    const a = ix.slice(i * per, (i + 1) * per); if (!a.length) continue;
    const q = new T.BufferGeometry(); for (const k in g.attributes) q.setAttribute(k, g.attributes[k]); q.setIndex(new T.BufferAttribute(a instanceof Uint32Array ? a : Uint32Array.from(a), 1));
    const b = new T.Box3(), v = new V(), p = g.attributes.position; for (let j = 0; j < a.length; j += 7) b.expandByPoint(v.fromBufferAttribute(p, a[j]));
    q.boundingSphere = b.getBoundingSphere(new T.Sphere()); q.boundingSphere.radius += opts.pad ?? 14;
    const m = new T.Mesh(q, mat); m.receiveShadow = true; m.castShadow = !!opts.cast; m.matrixAutoUpdate = false; grp.add(m);
  }
  return grp;
}
