import{Xt as e,Zt as t,vt as n}from"./index-hrGnvnGC.js";import{C as r,D as i,T as a,b as o,d as s,h as c,j as l,m as u,p as d,x as f}from"./three.module-CPMlwEp0.js";var p=`
varying vec2 point;
void main() {
  point = uv - vec2(.5);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
}
`,m=`
uniform float t;
uniform float phase;
uniform float fade;
varying vec2 point;
void main() {
  float r = length(point * vec2(1.0,1.24));
  float core = exp(-r*r*81.);
  float halo = exp(-r*r*19.) * .42;
  float boundary = 1. - smoothstep(.28,.48,r + .012*sin(point.x*22. + t*.8 + phase));
  vec3 color = mix(vec3(.96,.47,.13),vec3(1.,.89,.58),core);
  gl_FragColor = vec4(color, min(1.,core+halo) * boundary * fade);
}
`;function h(e,t,n){let r=new o(1,1),i=new f,s=new l,u=new l,d=new l,h=new Map,g;function _(t){let n=new Set(h.keys());for(let i of t){n.delete(i.id);let t=h.get(i.id);if(t){t.entry=i;continue}let o=new a({vertexShader:p,fragmentShader:m,transparent:!0,depthWrite:!1,uniforms:{t:{value:0},phase:{value:h.size*1.81},fade:{value:.85}}}),s=new c(r,o);s.visible=!1,e.add(s),h.set(i.id,{entry:i,mesh:s})}for(let t of n){let n=h.get(t);e.remove(n.mesh),n.mesh.material.dispose(),h.delete(t)}}return{set:_,update:function(e,r,a,o,c){i.setFromRotationMatrix(e.matrixWorld),u.setFromMatrixPosition(e.matrixWorld);let l,f,p=1/0,m=1/0,_=0,v=0,y=a?0:r/1e3;for(let{entry:n,mesh:r}of h.values()){o(n,r.position);let a=r.material.uniforms.phase.value;r.position[c]+=Math.sin(y*.91+a)*.075;let h=r.position.distanceTo(u);if(s.copy(r.position).project(e),d.copy(r.position).applyMatrix4(e.matrixWorldInverse),r.visible=d.z<-.15&&h<46&&Math.abs(s.x)<1.12&&Math.abs(s.y)<1.12&&Math.abs(s.z)<1,!r.visible){h<1.25&&h<p&&(l=n,p=h);continue}r.quaternion.copy(i);let g=.42+Math.max(0,1-h/20)*.16;r.scale.set(g,g,1),r.updateMatrixWorld(),r.material.uniforms.fade.value=Math.max(.3,1-h/58),r.material.uniforms.t.value=y,h<m&&(f=n,m=h,d.set(g/2,0,0).applyQuaternion(i).add(r.position).project(e),_=Math.abs(d.x-s.x)*t.clientWidth,v=(s.x+1)*t.clientWidth/2),h<18&&h<p&&Math.abs(s.x)<.83&&Math.abs(s.y)<.89&&(l=n,p=h)}t.dataset.memoryVisible=String(!!f),t.dataset.memoryId=f?.id??``,t.dataset.memoryWidth=_.toFixed(1),t.dataset.memoryX=v.toFixed(1),g!==l&&(g=l,n(l))},hasLights:()=>h.size>0,dispose(){_([]),r.dispose()}}}async function g(e,t){if(e.id===`portal-draft-preview`)return;let a=e.community?(await n(e.target))?.id:e.target.imageId;if(!a||t.aborted)return;let o=await fetch(`https://graph.mapillary.com/${a}?fields=id,is_pano,computed_rotation,thumb_original_url,thumb_2048_url,thumb_1024_url,creator`,{headers:{Authorization:`OAuth MLY|40668037566175164|9209885877e706cd187b2676c6accadf`},signal:t});if(!o.ok)throw Error(`Portal panorama unavailable`);let c=await o.json(),l=c.computed_rotation,u=c.thumb_original_url||c.thumb_2048_url||c.thumb_1024_url;if(!c.is_pano||!l||l.length!==3||!l.every(Number.isFinite)||!u)return;let d=await fetch(u,{signal:t});if(!d.ok)throw Error(`Portal panorama image unavailable`);let f=URL.createObjectURL(await d.blob());try{let e=await new i().loadAsync(f);if(t.aborted){e.dispose();return}return e.wrapS=r,e.minFilter=s,e.generateMipmaps=!1,{texture:e,rotation:l,id:a,creator:c.creator?.username}}finally{URL.revokeObjectURL(f)}}function _(e){let t=new l().fromArray(e),n=t.length();return n>0?new u().makeRotationAxis(t.normalize(),n):new u}function v(e,t,n=0){let r=t*Math.PI/180,i=n*Math.PI/180,a=new l(Math.sin(r)*Math.cos(i),Math.cos(r)*Math.cos(i),Math.sin(i)).transformDirection(_(e));return[((.5+Math.atan2(a.x,a.z)/(2*Math.PI))%1+1)%1,.5+Math.asin(Math.max(-1,Math.min(1,a.y)))/Math.PI]}function y(n,r,i=!1){let a=_(r),o=(((n.spawned?t(n.target.imageId):e(n.target)?.anchor.bearing)??n.anchor.bearing)-n.anchor.bearing)*Math.PI/180;return a.multiply(new u().makeRotationZ(-o)),i&&a.multiply(new u().set(1,0,0,0,0,0,-1,0,0,1,0,0,0,0,0,1)),new d().setFromMatrix4(a)}var b={top:.78,foot:-.9,halfWidth:.5};function x(){return new o(1.9,1.9).translate(0,.35,0)}var S=`
varying vec2 apertureUv;
varying vec3 apertureWorld;
void main() {
  apertureUv = position.xy * 2.0;
  vec4 world = modelMatrix * vec4(position, 1.0);
  apertureWorld = world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`,C=`
uniform float time;
uniform float seed;
uniform float opening;
uniform float focus;
uniform float echo;
uniform vec3 auraTint;
uniform vec3 sparkTint;
// 1 while drawing the bloom source: only emitted light, never the destination street.
uniform float glowOnly;
uniform float hasPreview;
uniform float worldPreview;
uniform sampler2D preview;
uniform vec3 viewerOrigin;
uniform mat3 panoramaFromWorld;
varying vec2 apertureUv;
varying vec3 apertureWorld;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7)) + seed) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), u.x), mix(hash(i + vec2(0., 1.)), hash(i + 1.), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0., a = .5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + 11.7; a *= .5; }
  return v;
}

// psrdnoise 2D, Copyright (c) 2021 Stefan Gustavson and Ian McEwan, MIT license (see THIRD_PARTY_NOTICES.md)
// (https://github.com/stegu/psrdnoise). Tiling removed. Gradients rotate with alpha, so the
// pattern flows in place instead of sliding: the edge and flames move without visible drift.
float psrdnoise(vec2 x, float alpha, out vec2 gradient) {
  vec2 uv = vec2(x.x + x.y * .5, x.y);
  vec2 i0 = floor(uv);
  vec2 f0 = fract(uv);
  float cmp = step(f0.y, f0.x);
  vec2 o1 = vec2(cmp, 1. - cmp);
  vec2 i1 = i0 + o1;
  vec2 i2 = i0 + vec2(1.);
  vec2 v0 = vec2(i0.x - i0.y * .5, i0.y);
  vec2 v1 = vec2(v0.x + o1.x - o1.y * .5, v0.y + o1.y);
  vec2 v2 = vec2(v0.x + .5, v0.y + 1.);
  vec2 x0 = x - v0;
  vec2 x1 = x - v1;
  vec2 x2 = x - v2;
  vec3 iu = vec3(i0.x, i1.x, i2.x);
  vec3 iv = vec3(i0.y, i1.y, i2.y);
  vec3 hashed = mod(iu, 289.);
  hashed = mod((hashed * 51. + 2.) * hashed + iv, 289.);
  hashed = mod((hashed * 34. + 10.) * hashed, 289.);
  vec3 psi = hashed * .07482 + alpha;
  vec3 gx = cos(psi);
  vec3 gy = sin(psi);
  vec2 g0 = vec2(gx.x, gy.x);
  vec2 g1 = vec2(gx.y, gy.y);
  vec2 g2 = vec2(gx.z, gy.z);
  vec3 w = max(.8 - vec3(dot(x0, x0), dot(x1, x1), dot(x2, x2)), 0.);
  vec3 w2 = w * w;
  vec3 w4 = w2 * w2;
  vec3 gdotx = vec3(dot(g0, x0), dot(g1, x1), dot(g2, x2));
  vec3 dw = -8. * w2 * w * gdotx;
  gradient = 10.9 * (w4.x * g0 + dw.x * x0 + w4.y * g1 + dw.y * x1 + w4.z * g2 + dw.z * x2);
  return 10.9 * dot(w4, gdotx);
}

// Two octaves of flow noise; the second is advected along the first's gradient (Perlin & Neyret).
float flowNoise(vec2 p, float t) {
  vec2 g;
  float n = psrdnoise(p, t, g);
  vec2 h;
  n += .5 * psrdnoise(p * 2.03 + .13 * g, t * 1.7, h);
  return n;
}

// Per-portal character from the seed: width, lean, crown, shoulders and how the edge breathes.
float trait(float k) { return fract(sin(seed * 12.9898 + k * 78.233) * 43758.5453); }

// A tear, not a ring: an asymmetric vertical slit, broad where it meets the ground and drawn to a
// point above, with ragged fabric-like edges. Each side of the tear frays differently.
float tearX(float y) {
  // The tear's spine wanders a little, so the opening never reads as a symmetric shape.
  return mix(-.06, .06, trait(3.)) * (y + .9) + .035 * sin(y * mix(2.4, 4.2, trait(12.)) + seed);
}
float rift(vec2 p) {
  float width = mix(.27, .38, trait(1.));
  float centre = -.03;
  float half_ = mix(.84, .9, trait(6.));
  float t = (p.y - centre) / half_;
  // Broad, grounded foot; pointed crown. Exponents per portal give each tear its own silhouette.
  // The foot is broad and rounded; above the waist the tear narrows to a frayed point.
  float profile = t < 0. ? pow(max(0., 1. - pow(-t, mix(2.6, 4.2, trait(2.)))), .5)
                         : pow(max(0., 1. - t), mix(.8, 1.15, trait(4.))) * (1. + .25 * sin(t * 3.14159));
  float x = p.x - tearX(p.y);
  float side = x < 0. ? 0. : 1.;
  // Fraying: fine, high-frequency tatters plus slower folds that stir as the walker comes close.
  float tatter = (noise(vec2(p.y * mix(30., 46., trait(7.)), side * 9. + seed)) - .5) * .075
               + (noise(vec2(p.y * 95., side * 5. + seed * 1.7)) - .5) * .028;
  float fold = .022 * (1. + .8 * focus) * flowNoise(vec2(p.y * 2.2 + side * 4., seed + side), time * .35);
  float w = width * profile * (1. + fold * 3.) + tatter * sqrt(profile);
  float d = abs(x) - w;
  // Outside the vertical extent the tear is closed.
  d = max(d, (abs(t) - 1.) * half_ * .6);
  return max(d, -(p.y + .90));
}

vec3 sampleDestination(vec3 ray) {
  vec2 pano = vec2(fract(.5 + atan(ray.x, ray.z) / 6.2831853), clamp(.5 - asin(clamp(ray.y, -1., 1.)) / 3.1415926, .001, .999));
  return texture2D(preview, pano).rgb;
}

void main() {
  float open = max(.001, opening);
  // The tear opens from its spine outwards: width grows first, height follows.
  vec2 p = apertureUv / vec2(open, sqrt(open));
  p.y += .90 * (1. / sqrt(open) - 1.);
  if (p.y < -1.16 || p.y > 2.42 || abs(p.x) > 1.85) discard;
  float d = rift(p);
  float aa = max(.0015, fwidth(d));
  float glowAmount = .7 + .5 * focus;
  vec3 light = mix(auraTint, vec3(1., .97, .9), .62);

  float inside = 1. - smoothstep(-aa, aa, d);
  vec3 color = vec3(0.);
  float alpha = 0.;
  vec3 emitted = vec3(0.);
  if (inside > 0.) {
    // The other street, seen with the walker's own perspective. Near the lip the view bends a little,
    // like looking past the edge of a torn page, and falls into shade.
    float lip = exp(d * 34.);
    vec2 bend = vec2(sign(p.x - tearX(p.y)), 0.) * lip * .05;
    vec3 ray;
    if (worldPreview > .5) ray = normalize(normalize(panoramaFromWorld * (apertureWorld - viewerOrigin)) + vec3(bend.x, 0., 0.) * .5);
    else ray = normalize(vec3(p.x - bend.x, -p.y, 1.1));
    vec3 far = hasPreview > .5 ? sampleDestination(ray) : vec3(.05, .06, .07) + .05 * fbm(p * 3. + time * .1);
    far *= 1. - .5 * lip;
    far += light * pow(lip, 4.) * .35 * glowAmount;
    color = far;
    alpha = inside;
  }

  float outside = max(d, 0.);
  // The torn lip: a hairline of light on the very edge, then a thin fold of shadow on the street side,
  // as if the street were a sheet peeled back.
  float seam = (1. - smoothstep(0., aa * 1.6 + .004, abs(d))) * (.85 + .15 * sin(time * 1.7 + p.y * 11.));
  float fold = exp(-outside / (aa * 3. + .012)) * (1. - inside) * .55;
  // Threads: a few fibres reach out from the edge, each its own length, drifting slightly.
  float row = floor(p.y * 70.);
  float fibre = hash(vec2(row, sign(p.x - tearX(p.y)) + 3.));
  float reach = .015 + .1 * pow(fibre, 3.);
  float lineY = fract(p.y * 70.) - .5 + .15 * sin(time * .8 + row);
  float threads = step(.6, fibre) * (1. - smoothstep(0., reach, outside)) * step(.0005, outside)
                * (1. - smoothstep(.1, .32, abs(lineY))) * smoothstep(-.95, -.7, p.y);
  float halo = exp(-outside * 12.) * .3;
  float border = (1. - smoothstep(1.24, 1.84, abs(apertureUv.x)))
    * (1. - smoothstep(1.42, 2.37, apertureUv.y)) * smoothstep(-1.16, -.94, apertureUv.y);
  float glow = clamp((halo + threads * .8) * glowAmount * border * (1. - inside), 0., 1.);

  color = mix(color, vec3(0.), fold);
  color = mix(color, light, glow);
  color = mix(color, vec3(1.), clamp(seam * glowAmount, 0., 1.));
  alpha = max(alpha, clamp(max(max(glow, fold), seam * glowAmount), 0., 1.));
  emitted += light * glow + vec3(1.) * clamp(seam * glowAmount, 0., 1.) * .8;

  // A handful of motes lifting off the edge; most of the life comes from the particle system.
  float motes = 0.;
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float life = fract(time * (.05 + .02 * hash(vec2(fi, 2.))) + hash(vec2(fi, 7.)));
    float y = -.8 + 1.5 * hash(vec2(fi, 9.));
    vec2 spot = vec2(tearX(y) + (hash(vec2(fi, 3.)) > .5 ? 1. : -1.) * (.3 + life * .25), y + life * .5);
    motes += (1. - smoothstep(.003, .009, length(p - spot))) * sin(life * 3.14159);
  }
  motes *= (1. - inside) * glowAmount * border;
  color = mix(color, light, clamp(motes, 0., 1.));
  alpha = max(alpha, clamp(motes, 0., 1.));
  emitted += light * clamp(motes, 0., 1.);

  alpha *= smoothstep(0., .25, opening);
  if (alpha < .01) discard;
  if (glowOnly > .5) {
    gl_FragColor = vec4(emitted * smoothstep(0., .25, opening), 1.);
    return;
  }
  gl_FragColor = vec4(color, alpha);
}
`;function w(e){return new a({vertexShader:S,fragmentShader:C,transparent:!0,depthWrite:!1,depthTest:!1,extensions:{derivatives:!0},uniforms:{auraTint:{value:new l(1,.68,.26)},sparkTint:{value:new l(1,.92,.67)},time:{value:0},seed:{value:e},opening:{value:1},focus:{value:0},echo:{value:0},glowOnly:{value:0},parallax:{value:0},hasPreview:{value:0},preview:{value:null},worldPreview:{value:0},viewerOrigin:{value:new l},panoramaFromWorld:{value:new d}}})}var T=`
uniform vec3 auraTint;
uniform float time;
uniform float opening;
uniform float focus;
varying vec2 apertureUv;
void main() {
  vec2 p = apertureUv;
  float r = length(p * vec2(1., 1.15));
  float pulse = .88 + .12 * sin(time * 1.4);
  float pool = exp(-r * r * 5.5) * (.62 + .3 * focus) * pulse;
  float ring = exp(-abs(r - .42 - .05 * sin(time * .7)) * 40.) * .18;
  float a = (pool + ring) * smoothstep(0., 1., opening);
  if (a < .005) discard;
  gl_FragColor = vec4(auraTint * a, a);
}
`;function E(e){let t=new o(1,1),n=new a({vertexShader:S,fragmentShader:T,transparent:!0,depthWrite:!1,depthTest:!1,blending:2,uniforms:{auraTint:e.uniforms.auraTint,time:e.uniforms.time,opening:e.uniforms.opening,focus:e.uniforms.focus}}),r=new c(t,n);return r.rotation.x=-Math.PI/2,r.position.y=b.foot/2+.004,r.scale.set(1.25,2.6,1),r.renderOrder=0,{mesh:r,dispose(){t.dispose(),n.dispose()}}}function D(){let e=0,t=0;return{reset(t){e=t},update(n,r,i,a){let o=i?1:Math.min(1,(r-e)/1100),s=o>=1?1:1+2.2*(o-1)**3+1.2*(o-1)**2;return t+=(+!!a-t)*(i?1:.08),n.uniforms.opening.value=Math.max(0,s),n.uniforms.focus.value=t,o<1||Math.abs(+!!a-t)>.01}}}export{b as a,g as c,D as i,h as l,w as n,y as o,E as r,v as s,x as t};