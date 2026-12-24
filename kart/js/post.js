// The camera's finishing touches: soft glow round bright things, richer colours, speed streaks.
import * as T from '../lib/three.js';
const VS = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const pass = (u, f) => new T.ShaderMaterial({uniforms: u, vertexShader: VS, fragmentShader: 'varying vec2 vUv;' + f, depthTest: false, depthWrite: false, toneMapped: false});

export class Post {
  constructor(r) {
    this.r = r; this.on = true; this.samples = 4; this.scale = 1; this.strength = .4; this.exposure = 1; this.speed = 0; this.flash = 0; this.fade = 0; this.sat = 1.10;
    this.cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.q = new T.Mesh(new T.PlaneGeometry(2, 2), null); this.q.frustumCulled = false; this.sc = new T.Scene(); this.sc.add(this.q);
    const t = () => ({value: null}), v = () => ({value: new T.Vector2()});
    this.mBright = pass({s: t(), px: v(), th: {value: .82}}, `uniform sampler2D s;uniform vec2 px;uniform float th;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i==0||i==2?-1.:1.,i<2?-1.:1.);vec3 k=min(texture2D(s,vUv+o*px).rgb,vec3(12.));c+=k/(1.+max(k.r,max(k.g,k.b))*.25);}c*=.25;float l=max(c.r,max(c.g,c.b));float q=clamp(l-th+.3,0.,.6);q=q*q/1.2;c*=max(q,l-th)/max(l,1e-4);gl_FragColor=vec4(c,1.);}`);
    this.mDown = pass({s: t(), px: v()}, 'uniform sampler2D s;uniform vec2 px;void main(){vec3 c=texture2D(s,vUv).rgb*4.;c+=texture2D(s,vUv+px).rgb+texture2D(s,vUv-px).rgb+texture2D(s,vUv+vec2(px.x,-px.y)).rgb+texture2D(s,vUv+vec2(-px.x,px.y)).rgb;gl_FragColor=vec4(c/8.,1.);}');
    this.mUp = pass({s: t(), b: t(), px: v(), k: {value: .7}}, 'uniform sampler2D s,b;uniform vec2 px;uniform float k;void main(){vec3 c=vec3(0.);c+=texture2D(s,vUv+vec2(-2.,0.)*px).rgb+texture2D(s,vUv+vec2(2.,0.)*px).rgb+texture2D(s,vUv+vec2(0.,2.)*px).rgb+texture2D(s,vUv+vec2(0.,-2.)*px).rgb;c+=2.*(texture2D(s,vUv+vec2(-1.,1.)*px).rgb+texture2D(s,vUv+vec2(1.,1.)*px).rgb+texture2D(s,vUv+vec2(1.,-1.)*px).rgb+texture2D(s,vUv+vec2(-1.,-1.)*px).rgb);gl_FragColor=vec4(texture2D(b,vUv).rgb+c/12.*k,1.);}');
    this.mOut = pass({s: t(), b: t(), k: {value: .4}, ex: {value: 1}, speed: {value: 0}, time: {value: 0}, asp: {value: 1}, flash: {value: 0}, fade: {value: 0}, sat: {value: 1.1}, cen: {value: new T.Vector2(.5, .52)}}, `uniform sampler2D s,b;uniform float k,ex,speed,time,asp,flash,fade,sat;uniform vec2 cen;
float h1(float n){return fract(sin(n*91.345)*47453.5453);}
vec3 tone(vec3 c){c*=ex;const float S=.76,D=.15;float x=min(c.r,min(c.g,c.b));float o=x<.08?x-6.25*x*x:.04;c-=o;float p=max(c.r,max(c.g,c.b));if(p<S)return c;float d=1.-S;float n=1.-d*d/(p+d-S);c*=n/p;float g=1.-1./(D*(p-n)+1.);return mix(c,vec3(n),g);}
void main(){vec2 d=vUv-cen;float r=length(d*vec2(asp,1.));vec3 c;
if(speed>.01){c=vec3(0.);float a=speed*.085*smoothstep(.12,.75,r);for(int i=0;i<7;i++)c+=texture2D(s,vUv-d*a*float(i)/7.).rgb;c/=7.;}else c=texture2D(s,vUv).rgb;
c+=texture2D(b,vUv).rgb*k;
if(speed>.01){float an=atan(d.y,d.x*asp)*16.;float i=floor(an);float n=h1(i+floor(time*14.)*7.3);float w=abs(fract(an)-.5);float st=step(.80,n)*smoothstep(.5,.05,w)*smoothstep(.34+.25*h1(i+3.1),.95,r);c=mix(c,vec3(1.4),st*speed*.55);}
c=tone(c);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);c=clamp(c,0.,1.);c=mix(c,c*c*(3.-2.*c),.16);
float vg=smoothstep(1.25,.35,length((vUv-.5)*vec2(min(asp,1.35),1.)*1.15));c*=mix(vec3(.80,.72,.88),vec3(1.),vg);
c=mix(c,vec3(1.,.98,.95),flash);c=mix(c,vec3(1.,.86,.95),fade);
c=mix(12.92*c,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c));c+=(h1(vUv.x*913.+vUv.y*411.+time)-.5)/255.;gl_FragColor=vec4(c,1.);}`);
    this.lv = []; this.most = 4;
  }
  // can this device draw into a bright-colour picture, and with how many smoothing samples? If not at all, draw without the finishing touches
  probe() {
    const gl = this.r.getContext(), can = n => { const t = new T.WebGLRenderTarget(16, 16, {type: T.HalfFloatType, samples: n}); let ok = false; try { while (gl.getError()) { /* old ones */ } this.r.setRenderTarget(t); ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE; this.r.clear(); this.r.setRenderTarget(null); ok = ok && !gl.getError(); } catch (e) { ok = false; } t.dispose(); return ok; };
    this.most = [4, 2, 0].find(can); if (this.most == null) { this.most = 0; this.on = false; } return this.most;
  }
  size(w, h, dpr) {
    this.w = w; this.h = h; this.dpr = dpr; const W = Math.max(2, Math.round(w * dpr * this.scale)), Hh = Math.max(2, Math.round(h * dpr * this.scale));
    if (this.main && this.main.width === W && this.main.height === Hh && this.main.samples === this.samples) return;
    this.free(); const o = {type: T.HalfFloatType, minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: false};
    this.main = new T.WebGLRenderTarget(W, Hh, Object.assign({}, o, {depthBuffer: true, samples: this.samples}));
    let a = W >> 1, b = Hh >> 1; for (let i = 0; i < 5 && (!i || a > 6 && b > 6); i++) { this.lv.push([new T.WebGLRenderTarget(a, b, o), new T.WebGLRenderTarget(a, b, o)]); a >>= 1; b >>= 1; }
  }
  free() { this.main && this.main.dispose(); for (const [a, b] of this.lv) { a.dispose(); b.dispose(); } this.lv = []; this.main = null; }
  blit(m, to) { this.q.material = m; this.r.setRenderTarget(to); this.r.render(this.sc, this.cam); }
  render(scene, cam, time) {
    const r = this.r;
    if (!this.on) { r.toneMapping = T.NeutralToneMapping; r.toneMappingExposure = this.exposure; r.setRenderTarget(null); r.render(scene, cam); return; }
    r.toneMapping = T.NoToneMapping; r.setRenderTarget(this.main); r.clear(); r.render(scene, cam);
    const L = this.lv, u = (m, o) => { for (const k in o) { const q = m.uniforms[k]; q.value && q.value.isVector2 ? q.value.set(...o[k]) : q.value = o[k]; } return m; }, au = r.autoClear; r.autoClear = false;
    this.blit(u(this.mBright, {s: this.main.texture, px: [.5 / this.main.width * 2, .5 / this.main.height * 2]}), L[0][0]);
    for (let i = 1; i < L.length; i++) this.blit(u(this.mDown, {s: L[i - 1][0].texture, px: [1 / L[i - 1][0].width, 1 / L[i - 1][0].height]}), L[i][0]);
    let last = L[L.length - 1][0];
    for (let i = L.length - 2; i >= 0; i--) { this.blit(u(this.mUp, {s: last.texture, b: L[i][0].texture, px: [.5 / last.width, .5 / last.height], k: .82}), L[i][1]); last = L[i][1]; }
    this.blit(u(this.mOut, {s: this.main.texture, b: last.texture, k: this.strength, ex: this.exposure, speed: this.speed, time: time % 100, asp: this.w / this.h, flash: this.flash, fade: this.fade, sat: this.sat}), null);
    r.autoClear = au;
  }
}
