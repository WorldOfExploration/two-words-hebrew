// Models, colours and the "shiny toy" material. Models come from art/ (see art/README there).
import * as T from '../lib/three.js';

export const LIB = {};                    // model name -> parts
const V3 = T.Vector3, tmp = new V3();

export async function loadModels(base, groups, tick) {
  await Promise.all(groups.map(async g => {
    const [ix, z] = await Promise.all([fetch(base + g + '.json').then(r => { if (!r.ok) throw new Error('no ' + g); return r.json(); }), fetch(base + g + '.bin').then(r => { if (!r.ok) throw new Error('no ' + g); return r.arrayBuffer(); })]);
    unpack(ix, await inflate(z)); tick && tick(g);
  }));
}
// the models are squeezed (art/sdf.py, pack): points, directions and corners as steps from the last value, in five long rows
function unpack(ix, b) {
  let nv = 0, nt = 0; for (const k in ix) for (const p of ix[k]) { nv += p.v; nt += p.t * 3; } let a = 0, n0 = nv * 6, c = nv * 11; const hi = nv * 3, ih = nt, z = x => (x >> 1) ^ -(x & 1);
  for (const name in ix) LIB[name] = ix[name].map(p => {
    const n = p.v, pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), ao = new Uint8Array(n), sh = new Uint8Array(n), idx = new Uint16Array(p.t * 3);
    for (let k = 0; k < 3; k++) { let q = 0, w = 0; const e = p.ex[k] / 4095, l = p.lo[k], r = n0 + k * n; for (let i = 0; i < n; i++, a++) { q += z(b[a] | b[a + hi] << 8); pos[i * 3 + k] = l + q * e; w = w + b[r + i] << 24 >> 24; nor[i * 3 + k] = w / 127; } }
    let s = 0, t = 0; for (let i = 0; i < n; i++) { s = s + b[n0 + 3 * n + i] & 255; ao[i] = Math.min(254, s * 2); t = t + b[n0 + 4 * n + i] & 255; sh[i] = t; } n0 += 5 * n;
    let top = -1, last = 0; for (let i = 0; i < idx.length; i++, c++) { const x = b[c] | b[c + ih] << 8; if (p.k) last += z(x); else { last = top + 1 - x; if (last > top) top = last; } idx[i] = last; }
    return {name: p.n, slot: p.s, col: p.c, r: p.r, m: p.m, x: p.x, n, t: p.t, pos, nor, ao, sh, idx, lo: p.lo, ex: p.ex};
  });
}
export async function inflate(buf) {
  const u = new Uint8Array(buf); if (u[0] !== 31 || u[1] !== 139) return u;                       // it came unsqueezed already
  if (typeof DecompressionStream === 'function') try { return new Uint8Array(await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()); } catch (e) { /* do it by hand */ }
  return gunzip(u);
}
// for phones that cannot unsqueeze by themselves (RFC 1951)
export function gunzip(u) {
  const size = u[u.length - 4] | u[u.length - 3] << 8 | u[u.length - 2] << 16 | u[u.length - 1] << 24, out = new Uint8Array(size >>> 0); let p = 10, o = 0, bit = 0, hold = 0; const need = n => { while (bit < n) { hold |= u[p++] << bit; bit += 8; } const v = hold & (1 << n) - 1; hold >>>= n; bit -= n; return v; };
  const table = L => { const cnt = new Uint16Array(16), off = new Uint16Array(16), sym = new Uint16Array(L.length); for (const l of L) cnt[l]++; cnt[0] = 0; for (let i = 1; i < 16; i++) off[i] = off[i - 1] + cnt[i - 1]; for (let i = 0; i < L.length; i++) if (L[i]) sym[off[L[i]]++] = i; return {cnt, sym}; };
  const read = t => { let code = 0, first = 0, at = 0; for (let l = 1; l < 16; l++) { code |= need(1); const c = t.cnt[l]; if (code - c < first) return t.sym[at + code - first]; at += c; first = first + c << 1; code <<= 1; } throw new Error('bad file'); };
  const LB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], LE = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0], DB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577], DE = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13];
  for (let end = 0; !end;) {
    end = need(1); const k = need(2); if (k === 0) { hold = bit = 0; const n = u[p] | u[p + 1] << 8; p += 4; out.set(u.subarray(p, p + n), o); p += n; o += n; continue; }
    let lt, dt; if (k === 1) { const L = new Uint8Array(288); L.fill(8, 0, 144); L.fill(9, 144, 256); L.fill(7, 256, 280); L.fill(8, 280); lt = table(L); dt = table(new Uint8Array(30).fill(5)); }
    else { const nl = need(5) + 257, nd = need(5) + 1, nc = need(4) + 4, C = new Uint8Array(19); for (let i = 0; i < nc; i++) C[[16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15][i]] = need(3); const ct = table(C), L = new Uint8Array(nl + nd); for (let i = 0; i < nl + nd;) { const s = read(ct); if (s < 16) L[i++] = s; else { const v = s === 16 ? L[i - 1] : 0; for (let r = s === 16 ? 3 + need(2) : s === 17 ? 3 + need(3) : 11 + need(7); r--;) L[i++] = v; } } lt = table(L.subarray(0, nl)); dt = table(L.subarray(nl)); }
    for (;;) { const s = read(lt); if (s < 256) out[o++] = s; else if (s === 256) break; else { const l = LB[s - 257] + need(LE[s - 257]), e = read(dt), d = DB[e] + need(DE[e]); for (let i = 0; i < l; i++, o++) out[o] = out[o - d]; } }
  }
  return out;
}

const _c = new T.Color();
export const hex = h => { _c.set(h); const s = _c.getHex(T.SRGBColorSpace); return [s >> 16 & 255, s >> 8 & 255, s & 255]; };

// Join pieces into one mesh. list: [{m: model name, at: Matrix4, flip: mirror left-right, only/skip: slot filter, pal: own colours}]
// pal: slot -> '#hex' or {c, r, m, x, p} (colour, roughness, metal, finish, pattern weight). ao: extra darkness.
export function build(list, pal = {}, opt = {}) {
  const jobs = [];
  let nv = 0, ni = 0;
  for (const it of list) {
    const parts = LIB[it.m];
    if (!parts) { console.warn('no model ' + it.m); continue; }
    for (const p of parts) {
      if (it.only && !it.only.includes(p.slot)) continue;
      if (it.skip && it.skip.includes(p.slot)) continue;
      jobs.push([it, p, nv, ni]); nv += p.n; ni += p.t * 3;
    }
  }
  const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), idx = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni);
  for (const [it, p, a, b] of jobs) {
    const M = it.at, f = it.flip ? -1 : 1, e = M && M.elements;
    const nm = M && new T.Matrix3().getNormalMatrix(M).elements;
    for (let i = 0; i < p.n; i++) {
      let x = p.pos[i * 3] * f, y = p.pos[i * 3 + 1], z = p.pos[i * 3 + 2], u = p.nor[i * 3] * f, v = p.nor[i * 3 + 1], w = p.nor[i * 3 + 2];
      if (M) {
        const X = e[0] * x + e[4] * y + e[8] * z + e[12], Y = e[1] * x + e[5] * y + e[9] * z + e[13], Z = e[2] * x + e[6] * y + e[10] * z + e[14];
        const U = nm[0] * u + nm[3] * v + nm[6] * w, S = nm[1] * u + nm[4] * v + nm[7] * w, W = nm[2] * u + nm[5] * v + nm[8] * w, l = 1 / Math.hypot(U, S, W);
        x = X; y = Y; z = Z; u = U * l; v = S * l; w = W * l;
      }
      const k = (a + i) * 3;
      pos[k] = x; pos[k + 1] = y; pos[k + 2] = z; nor[k] = u; nor[k + 1] = v; nor[k + 2] = w;
    }
    const src = p.idx;
    if (f > 0) for (let i = 0; i < src.length; i++) idx[b + i] = src[i] + a;
    else for (let i = 0; i < src.length; i += 3) { idx[b + i] = src[i] + a; idx[b + i + 1] = src[i + 2] + a; idx[b + i + 2] = src[i + 1] + a; }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(pos, 3));
  g.setAttribute('normal', new T.BufferAttribute(nor, 3));
  g.setAttribute('tint', new T.BufferAttribute(new Uint8Array(nv * 4), 4, true));
  g.setAttribute('surf', new T.BufferAttribute(new Uint8Array(nv * 4), 4, true));
  g.setIndex(new T.BufferAttribute(idx, 1));
  g.userData.jobs = jobs;
  paint(g, pal, opt);
  g.computeBoundingSphere();
  return g;
}

// (Re)colour a joined mesh. Cheap: only two small arrays change.
export function paint(g, pal, opt = {}) {
  const t = g.attributes.tint, s = g.attributes.surf;
  for (const [it, p, a] of g.userData.jobs) {
    const P = Object.assign({}, pal, it.pal);
    let q = P[p.slot];
    if (q == null) q = p.col || '#ff00ff';
    if (typeof q === 'string') q = {c: q};
    const list = Array.isArray(q.c) ? q.c.map(hex) : [hex(q.c || p.col)];                 // several colours: blended along the piece (rainbow hair, manes)
    const R = Math.round((q.r ?? p.r) * 255), Me = Math.round((q.m ?? p.m) * 255), Fx = Math.round((q.x ?? p.x) * 255), Pt = Math.round((q.p ?? 0) * 255);
    const ax = q.ax ?? 1, n = list.length, dim = p.slot === 'skin' ? 125 : 0;                   // skin never goes quite dark in the folds
    for (let i = 0; i < p.n; i++) {
      const k = (a + i) * 4, sh = p.sh[i] / 127.5;
      let c = list[0];
      if (n > 1) {
        let f = (ax === 1 ? 1 - (p.pos[i * 3 + 1] - p.lo[1]) / p.ex[1] : (p.pos[i * 3 + ax] - p.lo[ax]) / p.ex[ax]) * n - .5;
        const i0 = Math.max(0, Math.min(n - 1, Math.floor(f))), i1 = Math.min(n - 1, i0 + 1);
        f = q.hard ? 0 : Math.max(0, Math.min(1, (f - i0 - .25) * 2));
        const A = list[i0], B = list[i1];
        c = [A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f, A[2] + (B[2] - A[2]) * f];
      }
      t.array[k] = Math.min(255, c[0] * sh); t.array[k + 1] = Math.min(255, c[1] * sh); t.array[k + 2] = Math.min(255, c[2] * sh); t.array[k + 3] = Pt;
      s.array[k] = Math.max(dim, p.ao[i]); s.array[k + 1] = R; s.array[k + 2] = Me; s.array[k + 3] = Fx;
    }
  }
  t.needsUpdate = s.needsUpdate = true;
  return g;
}

export const uni = {time: {value: 0}, bend: {value: 0}, sunView: {value: new V3(0, 1, 0)}};

// ---------- the world bends away gently, like a small planet
export const BEND = 'mvPosition.y -= uBend * mvPosition.z * mvPosition.z;';
{
  const C = T.ShaderChunk;
  C.project_vertex = C.project_vertex.replace('gl_Position = projectionMatrix * mvPosition;', '#ifndef NO_BEND\n ' + BEND + '\n#endif\n gl_Position = projectionMatrix * mvPosition;');
  C.common = C.common + '\nuniform float uBend;\nuniform float uTime;\n';
}
// every material needs the two shared numbers
export function bendy(m, more) {
  const old = m.onBeforeCompile;
  m.onBeforeCompile = (s, r) => { s.uniforms.uBend = uni.bend; s.uniforms.uTime = uni.time; old && old.call(m, s, r); more && more(s); };
  return m;
}

const NOISE = `
float h13(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
`;

let blankTex;
export const blank = () => blankTex || (blankTex = (() => { const t = new T.DataTexture(new Uint8Array([0, 0, 0, 0]), 1, 1); t.needsUpdate = true; return t; })());

// The toy material: paint with a clear coat and glitter, soft skin, cloth, rubber, chrome: all chosen per point.
export function toyMaterial(o = {}) {
  const M = o.coat === false ? new T.MeshStandardMaterial({color: 0xffffff}) : new T.MeshPhysicalMaterial({color: 0xffffff, clearcoat: 1, clearcoatRoughness: .06});
  const u = {uPat: {value: blank()}, uPatScale: {value: 2.2}, uPatCol: {value: new T.Color('#fff')}, uGlitter: {value: 0}, uPearl: {value: 0}, uFlash: {value: 0}, uRim: {value: new T.Color(.55, .62, .8)}, uGlow: {value: 0}};
  M.userData.u = u;
  if (o.skinning) M.skinning = true;
  M.envMapIntensity = o.env ?? 1;
  bendy(M, s => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 tint;attribute vec4 surf;varying vec4 vTint;varying vec4 vSurf;varying vec3 vObj;varying vec3 vObjN;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvTint=vec4(tint.rgb*(tint.rgb*(tint.rgb*.305306011+.682171111)+.012522878),tint.a);vSurf=surf;vObj=position;vObjN=normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec4 vTint;varying vec4 vSurf;varying vec3 vObj;varying vec3 vObjN;
uniform sampler2D uPat;uniform float uPatScale;uniform vec3 uPatCol;uniform float uGlitter,uPearl,uFlash,uGlow;uniform vec3 uRim;${NOISE}`)
      .replace('#include <color_fragment>', `vec3 base=vTint.rgb;
vec3 vdir=normalize(vViewPosition);
float paintK=step(.9,vSurf.w);
if(vTint.a>.02){vec3 w=pow(abs(vObjN),vec3(5.));w/=w.x+w.y+w.z;vec3 q=vObj*uPatScale;
 vec4 pt=texture2D(uPat,q.zy)*w.x+texture2D(uPat,q.xz)*w.y+texture2D(uPat,q.xy)*w.z;base=mix(base,pt.rgb*uPatCol,smoothstep(.25,.75,pt.a)*vTint.a);}
if(uPearl>0.&&vTint.a>.02){float fr=dot(normalize(vNormal),vdir);vec3 hue=.5+.5*cos(6.2831*(vec3(0.,.33,.67)+fr*.9+vObj.y*.35+vObj.z*.25));base=mix(base,hue*.85+.12,uPearl*vTint.a*.75);}
diffuseColor.rgb*=base;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=max(.04,vSurf.y);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vSurf.z;')
      .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n#ifdef USE_CLEARCOAT\nmaterial.clearcoat=paintK;\n#endif')
      .replace('#include <aomap_fragment>', `float occ=vSurf.x;vec3 occC=pow(vec3(max(occ,.02)),1.-.55*diffuseColor.rgb);
reflectedLight.indirectDiffuse*=occC;reflectedLight.indirectSpecular*=occ;reflectedLight.directDiffuse*=mix(vec3(1.),occC,.6);reflectedLight.directSpecular*=occ;
float ndv=saturate(dot(normal,vdir));
float skinK=step(.2,vSurf.w)*step(vSurf.w,.3),clothK=step(.4,vSurf.w)*step(vSurf.w,.6);
float rimF=pow(1.-ndv,3.2)*(.35+.65*saturate(normal.y*.5+.5));
totalEmissiveRadiance+=uRim*rimF*occ*(.35+clothK*.35)*(.4+diffuseColor.rgb);
totalEmissiveRadiance+=skinK*diffuseColor.rgb*vec3(.20,.05,.03)*(1.-ndv)*occ;
if(vSurf.w>.06&&vSurf.w<.2){float an=atan(vObj.x,vObj.z-.02)*9.;float j=fract(sin(floor(an)*12.9898)*43758.5453),jj=fract(an);float b=vObjN.y-.60+.16*(j-.5)*smoothstep(0.,.25,jj)*smoothstep(1.,.75,jj);b=exp(-b*b*95.);totalEmissiveRadiance+=(diffuseColor.rgb*1.15+.035)*b*occ*.62;}
if(uGlitter>0.&&vTint.a>.02){vec3 gp=vObj*150.;vec3 gi=floor(gp);vec3 r=h33(gi)*2.-1.;float g=pow(saturate(dot(normalize(r+normal*.6),vdir)),26.)*step(.55,h13(gi+7.));totalEmissiveRadiance+=(base*.5+.5)*g*uGlitter*2.2*vTint.a;}
totalEmissiveRadiance+=vec3(1.,.95,.8)*uFlash*(.25+.75*rimF)+diffuseColor.rgb*uGlow;`);
  });
  M.customProgramCacheKey = () => 'toy' + (o.coat === false ? 0 : 1);
  return M;
}

// Scenery: cheaper light, colours and soft shadows baked in, leaves sway (surf.w = how much).
export function sceneryMaterial(o = {}) {
  const M = new T.MeshLambertMaterial({color: 0xffffff, side: o.side ?? T.FrontSide});
  const u = {uRim: {value: new T.Color(o.rim ?? '#ffffff')}, uRimK: {value: o.rimK ?? .25}, uGlow: {value: o.glow ?? 0}};
  M.userData.u = u;
  bendy(M, s => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 tint;attribute vec4 surf;varying vec4 vTint;varying vec4 vSurf;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
vTint=vec4(tint.rgb*(tint.rgb*(tint.rgb*.305306011+.682171111)+.012522878),tint.a);vSurf=surf;
#ifdef USE_INSTANCING
vec3 ip=vec3(instanceMatrix[3][0],instanceMatrix[3][1],instanceMatrix[3][2]);
#else
vec3 ip=vec3(0.);
#endif
float sw=surf.w*max(transformed.y,0.);
transformed.x+=sin(uTime*1.7+ip.x*.31+ip.z*.17+position.y*.5)*sw*.05;transformed.z+=cos(uTime*1.3+ip.z*.27+position.x*.4)*sw*.035;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vTint;varying vec4 vSurf;uniform vec3 uRim;uniform float uRimK,uGlow;')
      .replace('#include <color_fragment>', '#ifdef USE_COLOR\ndiffuseColor.rgb*=mix(vTint.rgb,vTint.rgb*vColor,vTint.a);\n#else\ndiffuseColor.rgb*=vTint.rgb;\n#endif')
      .replace('#include <aomap_fragment>', `vec3 occC=pow(vec3(max(vSurf.x,.03)),1.-.55*diffuseColor.rgb);reflectedLight.indirectDiffuse*=occC;reflectedLight.directDiffuse*=mix(vec3(1.),occC,.7);
float ndv=saturate(dot(normalize(vNormal),normalize(vViewPosition)));
totalEmissiveRadiance+=uRim*uRimK*pow(1.-ndv,3.)*vSurf.x*(diffuseColor.rgb+.15)+diffuseColor.rgb*(uGlow*vSurf.z*1.5);`);
  });
  M.customProgramCacheKey = () => 'scenery';
  return M;
}

export const mat4 = (x = 0, y = 0, z = 0, ry = 0, s = 1, rx = 0, rz = 0) => new T.Matrix4().compose(new V3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz, 'YXZ')), new V3(s, s, s));
