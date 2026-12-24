// Sky light for shiny things: a small painted sky is turned into a soft reflection map.
import * as T from '../lib/three.js';

export function skyMaterial(p) {
  return new T.ShaderMaterial({side: T.BackSide, depthWrite: false, fog: false, defines: {NO_BEND: 1},
    uniforms: {top: {value: new T.Color(p.top)}, mid: {value: new T.Color(p.mid)}, low: {value: new T.Color(p.low)}, under: {value: new T.Color(p.under || p.low)}, sun: {value: new T.Color(p.sun)}, sunDir: {value: new T.Vector3(...p.sunDir).normalize()}, sunK: {value: p.sunK ?? 1}, stars: {value: p.stars || 0}, uT: {value: 0}, moon: {value: p.moon || 0}},
    vertexShader: 'varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
    fragmentShader: `varying vec3 vD;uniform vec3 top,mid,low,under,sun,sunDir;uniform float sunK,stars,uT,moon;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){vec3 d=normalize(vD);float y=d.y;
vec3 c=y>0.?mix(mix(low,mid,smoothstep(0.,.22,y)),top,smoothstep(.12,.75,y)):mix(low,under,smoothstep(0.,.25,-y));
float s=max(dot(d,sunDir),0.);
if(moon<.5){c+=sun*sunK*(pow(s,900.)*6.+pow(s,60.)*.35+pow(s,7.)*.22);}
else{float r=acos(clamp(dot(d,sunDir),-1.,1.));float disc=1.-smoothstep(.085,.09,r);c=mix(c,sun*1.5,disc);c+=sun*(.35*exp(-r*7.)+.16*exp(-r*2.4))*sunK;}
if(stars>0.&&y>0.){vec2 q=vec2(atan(d.z,d.x)*22.,y*34.);vec2 i=floor(q);float n=h(i);vec2 f=fract(q)-.5;f-=vec2(h(i+3.)-.5,h(i+9.)-.5)*.7;float tw=.6+.4*sin(uT*(1.+n*3.)+n*40.);c+=stars*step(.62,n)*smoothstep(.13,.0,length(f))*tw*smoothstep(.02,.25,y)*vec3(1.,.95,1.);}
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});
}

export function makeEnv(renderer, p) {
  const sc = new T.Scene(), m = skyMaterial(Object.assign({}, p, {stars: 0}));
  sc.add(new T.Mesh(new T.SphereGeometry(10, 32, 24), m));
  // big soft boxes give the paint its long highlights
  const soft = (x, y, z, w, h, k) => { const b = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({color: new T.Color(k, k, k), side: T.DoubleSide})); b.position.set(x, y, z); b.lookAt(0, 0, 0); sc.add(b); };
  soft(-5, 6, 3, 5, 2.2, 3.2 * (p.box ?? 1)); soft(5.5, 5, -3, 2.2, 5, 2.4 * (p.box ?? 1)); soft(0, 7.5, -1, 4, 1.2, 2.6 * (p.box ?? 1));
  const g = new T.PMREMGenerator(renderer), was = renderer.toneMapping;
  renderer.toneMapping = T.NoToneMapping;
  const rt = g.fromScene(sc, .035, .1, 30);
  renderer.toneMapping = was; g.dispose();
  sc.traverse(o => { o.geometry && o.geometry.dispose(); o.material && o.material.dispose(); });
  rt.texture.free = () => rt.dispose(); return rt.texture;
}
