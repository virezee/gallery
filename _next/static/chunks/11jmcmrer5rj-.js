(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,84000,a=>{var b=a.i(43476),c=a.i(932),d=a.i(71645);let e=a=>a<.5?4*a**3:1-(2-2*a)**3/2;var f=a.i(89970);let g=(a,b)=>{let c=window.scrollY,d=document.documentElement.scrollHeight-window.innerHeight,e=b.getBoundingClientRect(),f=Math.max(1,e.width),g=Math.max(1,e.height),h=[...a.querySelectorAll("[data-slice]")],i=h.map(a=>a.getBoundingClientRect().top+c),j=h.map(a=>{let b=(a.querySelector("[data-pane]")??a).getBoundingClientRect();return[b.left,b.top+c,b.width,b.height]}),k=(j[0]?.[1]??g)-(i[0]??0);return{width:f,height:g,reach:Math.min(f,1.35*g),focus:[f/2,(k+54)/2],stops:i.map(a=>Math.min(d,a)),panes:j}};var h=a.i(90072),i=a.i(8560);let j={plain:0,coin:1,pouch:2,board:3,chipset:4,choke:5,coil:6,mesh:7,cone:8,arc:9},k=[0,0,0],l=([a,b,c])=>{let d=Math.sqrt(a*a+b*b+c*c);return[a/d,b/d,c/d]},m=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],n=(a,b,c=[0,1,0])=>{let d=l(b),e=l(m(c,d));return{at:a,u:e,v:m(d,e),n:d}},o=({at:a,u:b,v:c,n:d},e)=>{let f=Math.cos(e),g=Math.sin(e);return{at:a,u:[b[0]*f+c[0]*g,b[1]*f+c[1]*g,b[2]*f+c[2]*g],v:[c[0]*f-b[0]*g,c[1]*f-b[1]*g,c[2]*f-b[2]*g],n:d}},p=(a,b=0)=>o({at:a,u:[1,0,0],v:[0,1,0],n:[0,0,1]},b),q=({at:a,u:b,v:c,n:d},[e,f,g])=>({at:[a[0]+b[0]*e+c[0]*f+d[0]*g,a[1]+b[1]*e+c[1]*f+d[1]*g,a[2]+b[2]*e+c[2]*f+d[2]*g],u:b,v:c,n:d}),r=({at:a,u:b,v:c,n:d})=>({at:a,u:b,v:[-c[0],-c[1],-c[2]],n:[-d[0],-d[1],-d[2]]}),s=([a,b,c],[d,e,f],[g,h])=>{let i=Math.abs(a)-d/2+g,j=Math.abs(b)-e/2+g,k=Math.max(i,0),l=Math.max(j,0),m=Math.sqrt(k*k+l*l)+Math.min(Math.max(i,j),0)-g+h,n=Math.abs(c)-f/2+h,o=Math.max(m,0),p=Math.max(n,0);return Math.sqrt(o*o+p*p)+Math.min(Math.max(m,n),0)-h},t=(a,b,[c,d],e,f={})=>{let[g,h,i]=b,k=Math.min(c,g/2,h/2);return{seat:a,size:b,corner:k,edge:Math.min(d,k,i/2),wall:0,rho:e,kind:j.plain,trait:0,...f}},u=(a,b,c,d)=>t(a,b,[c,c],[d,d]),v=(a,b,c,d,e)=>t(a,b,[c,Math.min(.15,d/2)],[e,e],{wall:d}),w=(a,b,c,d,e)=>t(a,[2*b,2*b,c],[b,d],[e,e]),x=(a,b,[c,d],e,f=.3)=>{let g=b+c/2,h=Math.min(c,d)*f;return t(a,[2*g,2*g,d],[g,h],[e,e],{wall:c})},y=(a,b,c)=>a.slice(1).map((d,e)=>{var f;let g,h,i,j,l;return f=a[e]??k,h=Math.sqrt((g=[d[0]-f[0],d[1]-f[1],d[2]-f[2]])[0]**2+g[1]**2+g[2]**2),i=[(f[0]+d[0])/2,(f[1]+d[1])/2,(f[2]+d[2])/2],j=Math.abs(g[1])>.8*h?[0,0,1]:[0,1,0],l=[2*b,2*b,h+2*b],t(n(i,g,j),l,[b,b],[c,c])}),z=(a,b,c,d,e)=>.5*(2*b+(c-a)*e+(2*a-5*b+4*c-d)*e**2+(3*b-a-3*c+d)*e**3),A=(a,b=12)=>{let c=a.length-1,d=b=>a[Math.min(c,Math.max(0,b))]??k,e=[];for(let a=0;a<c;a+=1){let[c,f,g,h]=[d(a-1),d(a),d(a+1),d(a+2)];for(let a=0;a<b;a+=1){let d=a/b;e.push([z(c[0],f[0],g[0],h[0],d),z(c[1],f[1],g[1],h[1],d),z(c[2],f[2],g[2],h[2],d)])}}return e.push(d(c)),e},B=[1,-1],C=2*Math.PI,D=(a,b,c)=>Math.min(c,Math.max(b,a)),E=a=>{let b=a;return()=>(b=16807*b%0x7fffffff)/0x7fffffff},F=(a,b,c,d)=>t(a,b,[c,c],d),G=(a,b,c,d,e)=>t(a,[2*b,2*b,c],[b,d],e),H=(a,b,c,d)=>t(a,b,[.45,.35],d,{kind:j.arc,trait:c}),I=(a,b,c)=>t(a,b,[c,.06],[58,58],{kind:j.board}),J=(a,[b,c],d)=>t(q(a,[0,0,.55]),[b,c,1.1],[.11,.08],[64,64],{kind:j.chipset,trait:d}),K=(a,[b,c],d=!1)=>{let e=d?o(a,Math.PI/2):a,f=Math.min(c,.7),g=.27*b,h=(b-g)/2;return[u(q(e,[0,0,f/2+.04]),[.9*b,.9*c,.9*f],.05,150),...B.map(a=>F(q(e,[a*h,0,f/2+.04]),[g,c,f],.09,[208,244]))]},L=(a,b)=>[...B.map(c=>u(q(a,[c*b*.42,0,.07]),[.24*b,.78*b,.18],.06,220)),t(q(a,[0,0,.32*b+.1]),[b,b,.64*b],[.24,.16],[112,112],{kind:j.choke})],M=(a,b,[c,d],e,f=[])=>{let g=E(b),h=Math.floor(c/1.5),i=Math.floor(d/.92);return Array.from({length:h*i},(b,c)=>{let d=(c%h-(h-1)/2)*1.5,j=(Math.floor(c/h)-(i-1)/2)*.92,k=g()>.6?[1.08,.58]:[.84,.46];return g()<e&&f.every(([a,b,c,e])=>Math.abs(d-a)>c/2+.75||Math.abs(j-b)>e/2+.42)?K(q(a,[d,j,0]),k):[]}).flat()},N=(a,b,[c,d],e)=>{let f=E(b),g=(a,b)=>[D(a,-c/2,c/2),D(b,-d/2,d/2)];return Array.from({length:e},()=>{let b=2+Math.floor(5*f()),e=(f()-.5)*c,h=(f()-.5)*d,i=3+9*f(),j=1+3.4*f(),k=f()>.5?1:-1,l=f()>.5?1:-1,m=f()>.5,n=(a,b)=>m?g(e+b,h+a):g(e+a,h+b);return Array.from({length:b},(b,c)=>{let d,e=.36*c,f=e+l*j;return[...(d=[n(0,e),n(k*i,e),n(k*(i+j),f),n(k*(1.7*i+j),f)]).slice(1).flatMap((b,c)=>((a,[b,c],[d,e])=>{let f=Math.hypot(d-b,e-c);return f<.2?[]:[u(o(q(a,[(b+d)/2,(c+e)/2,.02]),Math.atan2(e-c,d-b)),[f+.12,.14,.1],.05,122)]})(a,d[c]??b,b)),...[d[0],d.at(-1)].flatMap(b=>b?[w(q(a,[b[0],b[1],.02]),.17,.14,.04,176)]:[])]}).flat()}).flat()},O=(a,[b,c],d,e)=>t(a,[b,c,.24],[d,.05],[160,160],{kind:j.mesh,trait:e}),P=[60.6,45.2,21.7],Q=[15.4,9.2,1],R=[17.8,-5.1,.4],S=[[4.6,-3.6,4.6,4.6],[-4.4,3,5.4,4.2],[-5.6,-5.2,2.4,2.4],[5.8,4.6,2.4,2.4],[0,7.6,6.8,2]],T=[[0,3,3.4,3.4],[0,-2.4,5,5]],U=a=>s(a,P,[20.5,8.6]),V=([a,b,c])=>{let[d,e,f]=Q,[g,h,i]=R,j=Math.abs(a)-d,k=Math.sqrt(j*j+(b-e)**2+(c-f)**2)-8.6,l=s([Math.abs(a)-g,c-i,b-h],[6.4,6.4,20.6],[3.2,1.6]),m=Math.max(2.6-Math.abs(k-l),0)/2.6;return Math.min(k,l)-m*m*2.6*.25},W=a=>n(a,[0,1,0],[0,0,1]),X=a=>`vec${a.length}(${a.map(a=>a.toFixed(4)).join(", ")})`,Y=Object.entries(j).map(([a,b])=>`const int ${a.toUpperCase()} = ${b};`).join("\n"),Z=`
precision highp float;
precision highp int;
precision highp sampler2D;
${Y}
uniform sampler2D uRamp;
uniform mat3 uBack;
uniform vec3 uLook;
uniform vec3 uGaze;
uniform vec3 uLamp;
uniform vec3 uNormal;
uniform vec3 uSide;
uniform vec3 uRise;
uniform float uDepth;
uniform float uWay;
uniform float uScale;
uniform float uRatio;
uniform float uPixel;
uniform vec2 uSize;
uniform vec2 uFocus;
uniform vec4 uPaneA;
uniform vec4 uPaneB;
float riseAt(float r, float radius) {
  float dome = radius * 0.68;
  float inner = 0.55 * (1.0 - (r / dome) * (r / dome));
  float outer = 0.34 * sin(3.14159265 * (r - dome) / (radius - dome));
  return r < dome ? inner : outer;
}
float liftAt(vec2 q, vec3 size, vec4 tone) {
  int kind = int(tone.z + 0.5);
  if (kind == MESH) return -dot(q, q) / (2.0 * tone.w);
  if (kind == CONE) return riseAt(length(q), size.x * 0.5);
  return 0.0;
}
`,$=`
vec4 shown(vec3 p) {
  vec3 v = (p - uLook) * uBack;
  vec2 px = uFocus + vec2(v.x, -v.y) * uScale;
  return vec4(px.x / uSize.x * 2.0 - 1.0, 1.0 - px.y / uSize.y * 2.0, -v.z / 90.0, 1.0);
}
`,_=`
in vec3 aAt;
in vec3 aU;
in vec3 aV;
in vec3 aSize;
in vec3 aShape;
in vec4 aTone;
out vec3 vSpot;
flat out vec3 vAxis;
flat out vec3 vSize;
flat out vec3 vShape;
flat out vec4 vTone;
`,aa=`
in vec3 vSpot;
flat in vec3 vAxis;
flat in vec3 vSize;
flat in vec3 vShape;
flat in vec4 vTone;
`,ab=`
out vec4 outColor;
float panelAt(vec2 q, vec2 size, float corner) {
  vec2 k = abs(q) - size * 0.5 + corner;
  return length(max(k, 0.0)) + min(max(k.x, k.y), 0.0) - corner;
}
float raisedAt(float outline, float z, float depth, float edge) {
  vec2 k = vec2(outline, abs(z) - depth * 0.5) + edge;
  return length(max(k, 0.0)) + min(max(k.x, k.y), 0.0) - edge;
}
vec3 toneAt(float rho) {
  return textureLod(uRamp, vec2((clamp(rho, 0.0, 255.0) + 0.5) / 256.0, 0.5), 0.0).rgb;
}
float calmAt(vec2 p, vec4 pane) {
  vec2 gap = abs(p - pane.xy - pane.zw * 0.5) - pane.zw * 0.5;
  return smoothstep(-24.0, 80.0, max(gap.x, gap.y));
}
vec3 seen(vec3 color) {
  vec2 px = vec2(gl_FragCoord.x, uSize.y * uRatio - gl_FragCoord.y) / uRatio;
  return color * (0.1 + 0.9 * min(calmAt(px, uPaneA), calmAt(px, uPaneB)));
}
float keptAt(vec3 p) {
  return (dot(uNormal, p) - uDepth) * uWay;
}
`,ac=`
const float TAU = 6.2831853;
const float ROLL = 0.38;
const float LAYER = 0.36;
const float HOLE = 0.25;
const float PITCH = 0.72;
const float RIM = 0.3;
float bandAt(float t, float low, float high, float soft) {
  return clamp((t - low) / soft + 0.5, 0.0, 1.0) * clamp((high - t) / soft + 0.5, 0.0, 1.0);
}
float melt(float a, float b, float gap) {
  return mix(a, b, clamp(gap / (uPixel * 1.5) + 0.5, 0.0, 1.0));
}
float diceAt(vec2 id) {
  return fract(sin(dot(id, vec2(12.9898, 78.233))) * 43758.5453);
}
float holeAt(vec2 q) {
  float tall = PITCH * 1.7320508;
  vec2 p = q - floor(q / vec2(PITCH, tall) + 0.5) * vec2(PITCH, tall);
  vec2 m = abs(p) - vec2(PITCH, tall) * 0.5;
  return sqrt(min(dot(p, p), dot(m, m)));
}
float wovenAt(vec2 q, float outline) {
  return min(HOLE - holeAt(q), -outline - RIM);
}
float plateAt(vec3 q, vec3 size, vec3 shape, vec4 tone) {
  float outline = panelAt(q.xy, size.xy, shape.x);
  if (shape.z > 0.0) outline = max(outline, -outline - shape.z);
  if (int(tone.z + 0.5) == MESH) outline = max(outline, wovenAt(q.xy, outline));
  return raisedAt(outline, q.z, size.z, shape.y);
}
vec3 bentBack(vec3 q, vec3 size, vec4 tone) {
  if (int(tone.z + 0.5) == ARC) {
    vec2 k = vec2(q.x, q.y + tone.w);
    return vec3(atan(k.x, k.y) * tone.w, length(k) - tone.w, q.z);
  }
  return vec3(q.xy, q.z - liftAt(q.xy, size, tone));
}
float wrapAt(float turn, float pitch) {
  float t = fract(turn);
  float soft = clamp(uPixel * 1.6 / pitch, 0.02, 0.5);
  float rho = 44.0;
  rho = mix(rho, 142.0, bandAt(t, 0.05, 0.46, soft));
  rho = mix(rho, 108.0, bandAt(t, 0.23, 0.28, soft));
  rho = mix(rho, 80.0, bandAt(t, 0.54, 0.95, soft));
  return mix(rho, 190.0, bandAt(t, 0.72, 0.77, soft));
}
float coinAt(vec3 q, float side, float lid) {
  float r = length(q.xy);
  float wound = wrapAt(r / ROLL - atan(q.y, q.x + 1e-6) / TAU, ROLL);
  wound = melt(22.0, wound, r - 0.5);
  float inside = melt(42.0, wound, min(lid - 0.56, side - 0.4));
  float can = 124.0 + 74.0 * exp(-max(side, lid) / 0.9);
  return melt(can, inside, min(side, lid) - 0.24);
}
float pouchAt(vec3 q, vec3 size, float lid) {
  float over = max(0.0, abs(q.x) - (size.x - size.y) * 0.5);
  float r = length(vec2(over, q.y));
  float wound = melt(30.0, wrapAt(r / LAYER, LAYER), r - 0.18);
  float inside = melt(46.0, wound, lid - 0.8);
  float can = 74.0 + 58.0 * exp(-max(size.y * 0.5 - r, lid) / 0.9);
  return melt(can, inside, min(size.y * 0.5 - r, lid) - 0.2);
}
float boardAt(vec3 q, vec3 size, float across) {
  vec2 cell = q.xy / 0.92;
  float r = length((fract(cell) - 0.5) * 0.92);
  float kept = step(0.55, diceAt(floor(cell)));
  float soft = uPixel * 1.5;
  float rho = mix(58.0, 152.0, kept * bandAt(r, 0.07, 0.17, soft));
  float layer = fract((q.z / size.z + 0.5) * 6.0);
  float copper = bandAt(layer, 0.34, 0.66, clamp(soft * 6.0 / size.z, 0.02, 0.6));
  return mix(rho, 58.0 + 96.0 * copper, across);
}
float chipsetAt(vec3 q, vec3 size, float pitch, float across) {
  float soft = uPixel * 1.5;
  vec2 spot = (fract(q.xy / pitch) - 0.5) * pitch;
  float inside = step(panelAt(q.xy, size.xy, 0.1), -0.2);
  float die = step(max(abs(q.x) / size.x, abs(q.y) / size.y), 0.31);
  float above = mix(64.0, 90.0, die);
  above = mix(above, 186.0, inside * bandAt(length(spot), -1.0, pitch * 0.3, soft));
  float c = q.z + size.z * 0.5;
  float through = 50.0;
  through = mix(through, 106.0, die * bandAt(c, 0.6, 0.86, soft));
  through = mix(through, 78.0, bandAt(c, 0.3, 0.52, soft));
  through = mix(through, 156.0, bandAt(c, 0.38, 0.43, soft));
  float ball = inside * bandAt(length(vec3(spot, c - 0.15)), -1.0, pitch * 0.34, soft);
  through = mix(through, mix(30.0, 236.0, ball), 1.0 - step(0.3, c));
  return mix(above, through, across);
}
float chokeAt(vec3 q, vec3 size, float across) {
  float soft = uPixel * 1.5;
  float r = length(q.xy);
  float ring = bandAt(r, size.x * 0.18, size.x * 0.42, soft);
  float tall = bandAt(abs(q.z), -1.0, size.z * 0.32, soft);
  float turns = bandAt(fract(r / 0.17), 0.12, 0.88, clamp(soft / 0.17, 0.02, 0.6));
  float rows = bandAt(fract(q.z / 0.17), 0.12, 0.88, clamp(soft / 0.17, 0.02, 0.6));
  float wire = mix(turns, turns * rows, across);
  return mix(112.0, mix(140.0, 222.0, wire), ring * mix(1.0, tall, across));
}
float coilAt(vec3 q, float side) {
  float soft = clamp(uPixel * 1.5 / 0.13, 0.02, 0.6);
  float rows = bandAt(fract(q.z / 0.13), 0.12, 0.88, soft);
  float turns = mix(1.0, bandAt(fract(side / 0.13), 0.12, 0.88, soft), step(0.03, side));
  return mix(128.0, 224.0, rows * turns);
}
float plainAt(vec3 q, vec3 size, float corner, vec2 rho, vec2 rim) {
  bool turned = corner > min(size.x, size.y) * 0.49;
  vec2 rest = max(size.xy * 0.5 - abs(q.xy), 0.0);
  vec3 gap = turned ? vec3(rim.x, 40.0, rim.y) : vec3(rest, rim.y);
  float least = min(gap.x, min(gap.y, gap.z));
  float most = max(gap.x, max(gap.y, gap.z));
  float middle = gap.x + gap.y + gap.z - least - most;
  float reach = clamp(min(size.x, min(size.y, size.z)) * 0.24, 0.12, 0.8);
  float heat = 0.65 * exp(-middle / reach) + 0.35 * exp(-least / (reach * 0.56));
  return mix(rho.x, rho.y, heat);
}
float rhoAt(vec3 q, vec3 size, vec3 shape, vec4 tone, float across) {
  int kind = int(tone.z + 0.5);
  float side = max(-panelAt(q.xy, size.xy, shape.x), 0.0);
  float lid = max(size.z * 0.5 - abs(q.z), 0.0);
  if (kind == COIN) return coinAt(q, side, lid);
  if (kind == POUCH) return pouchAt(q, size, lid);
  if (kind == BOARD) return boardAt(q, size, across);
  if (kind == CHIPSET) return chipsetAt(q, size, tone.w, across);
  if (kind == CHOKE) return chokeAt(q, size, across);
  if (kind == COIL) return coilAt(q, side);
  return plainAt(q, size, shape.x, tone.xy, vec2(side, lid));
}
`,ad=`
const float CASE_WALL = 1.3500;
const float BUD_WALL = 1.0000;
float caseAt(vec3 p) {
  vec3 size = ${X(P)};
  return raisedAt(panelAt(p.xy, size.xy, 20.5000), p.z, size.z, 8.6000);
}
float budAt(vec3 at) {
  vec3 p = vec3(abs(at.x), at.y, at.z);
  float ball = length(p - ${X(Q)}) - 8.6000;
  vec3 q = p - ${X(R)};
  float post = raisedAt(length(q.xz) - 3.2000, q.y, 20.6000, 1.6000);
  float blend = 2.6000;
  float mixed = max(blend - abs(ball - post), 0.0) / blend;
  return min(ball, post) - mixed * mixed * blend * 0.25;
}
float openAt(vec3 p) {
  if (p.y > -17.0) return abs(p.y - 5.6000) - 0.14;
  float mouth = panelAt(p.xz, vec2(8.8, 3.1), 1.4);
  float x = p.x - 12.6;
  float lane = x - (clamp(floor(x / 1.2), -3.0, 2.0) + 0.5) * 1.2;
  return min(mouth, length(vec2(lane, p.z - 1.2)) - 0.38);
}
`,ae=`${Z}${$}${_}
in vec4 aDir;
in vec4 aRim;
out vec3 vPlace;
out vec3 vNormal;
void bendOut(inout vec3 q, inout vec3 n) {
  int kind = int(aTone.z + 0.5);
  if (kind == ARC) {
    float angle = q.x / aTone.w;
    float c = cos(angle);
    float s = sin(angle);
    float r = aTone.w + q.y;
    q = vec3(r * s, r * c - aTone.w, q.z);
    n = vec3(n.x * c + n.y * s, n.y * c - n.x * s, n.z);
  } else if (kind == MESH || kind == CONE) {
    vec2 e = vec2(0.01, 0.0);
    float a = liftAt(q.xy + e.xy, aSize, aTone) - liftAt(q.xy - e.xy, aSize, aTone);
    float b = liftAt(q.xy + e.yx, aSize, aTone) - liftAt(q.xy - e.yx, aSize, aTone);
    n = vec3(n.xy - vec2(a, b) / 0.02 * n.z, n.z);
    q.z += liftAt(q.xy, aSize, aTone);
  }
}
void main() {
  vec3 axis = cross(aU, aV);
  float corner = aShape.x;
  float edge = aShape.y;
  float wall = aShape.z;
  vec2 hub = aDir.zw * (aSize.xy * 0.5 - corner);
  vec2 outer = hub + aDir.xy * (corner - edge + edge * max(aRim.x, 0.0));
  vec2 inner = hub + aDir.xy * (corner - wall + edge + edge * min(aRim.x, 0.0));
  if (wall <= 0.0) inner = vec2(0.0);
  float z = aRim.z * (aSize.z * 0.5 - edge) + edge * aRim.y;
  vec3 q = vec3(mix(outer, inner, aRim.w), z);
  vec3 n = vec3(aDir.xy * aRim.x, aRim.y);
  vSpot = q;
  bendOut(q, n);
  vAxis = axis;
  vSize = aSize;
  vShape = aShape;
  vTone = aTone;
  vPlace = aAt + aU * q.x + aV * q.y + axis * q.z;
  vNormal = aU * n.x + aV * n.y + axis * n.z;
  gl_Position = shown(vPlace);
}
`,af=`${Z}${$}${_}
in vec2 aCorner;
void main() {
  vec3 axis = cross(aU, aV);
  int kind = int(aTone.z + 0.5);
  vec3 reach = aSize * 0.5;
  if (kind == ARC) {
    reach.x *= 1.0 + aSize.y / (2.0 * aTone.w);
    reach.y += aSize.x * aSize.x / (8.0 * aTone.w);
  }
  if (kind == MESH) reach.z += dot(aSize.xy, aSize.xy) / (8.0 * aTone.w);
  if (kind == CONE) reach.z += 0.6;
  float away = uDepth - dot(uNormal, aAt);
  float thick = dot(abs(vec3(dot(aU, uNormal), dot(aV, uNormal), dot(axis, uNormal))), reach);
  float wide = dot(abs(vec3(dot(aU, uSide), dot(aV, uSide), dot(axis, uSide))), reach);
  float tall = dot(abs(vec3(dot(aU, uRise), dot(aV, uRise), dot(axis, uRise))), reach);
  float spare = uPixel * 2.0;
  vec3 step_ = uNormal * away + uSide * aCorner.x * (wide + spare) + uRise * aCorner.y * (tall + spare);
  vSpot = vec3(dot(step_, aU), dot(step_, aV), dot(step_, axis));
  vAxis = axis;
  vSize = aSize;
  vShape = aShape;
  vTone = aTone;
  gl_Position = abs(away) > thick ? vec4(2.0, 2.0, 2.0, 1.0) : shown(aAt + step_);
}
`,ag=`${Z}${$}
in vec3 position;
in vec3 normal;
in float aShell;
out vec3 vPlace;
out vec3 vNormal;
out float vShell;
void main() {
  vPlace = position;
  vNormal = normal;
  vShell = aShell;
  gl_Position = shown(position);
}
`,ah=`${Z}${$}
in vec2 aCorner;
out vec3 vPlace;
void main() {
  vPlace = uNormal * uDepth + (uSide * aCorner.x + uRise * aCorner.y) * 52.0;
  gl_Position = shown(vPlace);
}
`,ai=[ae,`${Z}${aa}${ab}${ac}
in vec3 vPlace;
in vec3 vNormal;
void main() {
  float kept = keptAt(vPlace);
  if (kept < 0.0) discard;
  float cover = 1.0;
  if (int(vTone.z + 0.5) == MESH) {
    float woven = wovenAt(vSpot.xy, panelAt(vSpot.xy, vSize.xy, vShape.x));
    cover = clamp(0.5 - woven / (uPixel * 1.4), 0.0, 1.0);
    if (cover <= 0.02) discard;
  }
  vec3 normal = normalize(vNormal);
  float facing = clamp(dot(normal, uGaze), 0.0, 1.0);
  float across = smoothstep(0.3, 0.8, 1.0 - abs(dot(normal, vAxis)));
  vec3 tone = toneAt(rhoAt(vSpot, vSize, vShape, vTone, across));
  tone *= 0.52 + 0.3 * (0.5 + 0.5 * dot(normal, uLamp)) + 0.24 * facing;
  tone = mix(tone, vec3(0.13, 0.25, 0.72), 0.7 * pow(1.0 - facing, 3.0));
  tone *= mix(0.42, 1.0, exp(-kept * 0.07));
  outColor = vec4(seen(tone), cover);
}
`],aj=[ae,`${Z}${aa}${ab}
in vec3 vPlace;
in vec3 vNormal;
void main() {
  float kept = keptAt(vPlace);
  if (kept < 0.0) discard;
  float facing = clamp(dot(normalize(vNormal), uGaze), 0.0, 1.0);
  float graze = pow(1.0 - facing, 2.0);
  vec3 tone = mix(toneAt(vTone.x + 6.0), toneAt(60.0), graze) * mix(0.5, 1.0, exp(-kept * 0.07));
  outColor = vec4(seen(tone), mix(0.22, 0.6, graze));
}
`],ak=[ag,`${Z}${ab}${ad}
in vec3 vPlace;
in vec3 vNormal;
in float vShell;
void main() {
  if (keptAt(vPlace) < 0.0) discard;
  float open = vShell > 0.5 ? clamp(openAt(vPlace) / uPixel + 0.5, 0.0, 1.0) : 1.0;
  float facing = max(abs(dot(normalize(vNormal), uGaze)), 0.06);
  float graze = pow(1.0 - facing, 2.0);
  vec3 tone = mix(toneAt(36.0), toneAt(56.0), graze);
  outColor = vec4(seen(tone), (1.0 - exp(-0.2 / facing)) * 0.8 * open);
}
`],al=[ag,`${Z}${ab}${ad}
in vec3 vPlace;
in vec3 vNormal;
in float vShell;
void main() {
  if (keptAt(vPlace) >= 0.0) discard;
  float open = vShell > 0.5 ? clamp(openAt(vPlace) / uPixel + 0.5, 0.0, 1.0) : 1.0;
  float facing = abs(dot(normalize(vNormal), uGaze));
  outColor = vec4(seen(toneAt(48.0)), 0.5 * pow(1.0 - facing, 3.0) * open);
}
`],am=[ah,`${Z}${ab}${ad}
in vec3 vPlace;
void main() {
  float hull = caseAt(vPlace);
  hull = max(max(hull, -hull - CASE_WALL), -openAt(vPlace));
  float pod = budAt(vPlace);
  pod = max(pod, -pod - BUD_WALL);
  float gap = min(hull, pod);
  float soft = max(fwidth(gap), uPixel * 0.2);
  float cover = clamp(0.5 - gap / soft, 0.0, 1.0);
  if (cover <= 0.0) discard;
  float line = 1.0 - smoothstep(0.0, 2.5, -gap / soft);
  outColor = vec4(seen(mix(toneAt(44.0), toneAt(66.0), line)), cover);
}
`],an=[af,`${Z}${aa}${ab}${ac}
void main() {
  vec3 q = bentBack(vSpot, vSize, vTone);
  float gap = plateAt(q, vSize, vShape, vTone);
  float soft = max(fwidth(gap), uPixel * 0.2);
  float cover = clamp(0.5 - gap / soft, 0.0, 1.0);
  if (cover <= 0.0) discard;
  float across = smoothstep(0.1, 0.45, 1.0 - abs(dot(vAxis, uNormal)));
  vec3 tone = toneAt(rhoAt(q, vSize, vShape, vTone, across)) * 1.1;
  float least = min(vSize.x, min(vSize.y, vSize.z)) / uPixel;
  float line = 1.0 - smoothstep(0.0, 2.5, -gap / soft);
  tone *= 1.0 - 0.42 * line * smoothstep(6.0, 16.0, least);
  outColor = vec4(seen(tone), cover);
}
`],ao=[{rho:0,tone:[0,0,0]},{rho:11,tone:[10,11,42]},{rho:20,tone:[23,25,90]},{rho:34,tone:[42,51,168]},{rho:50,tone:[47,91,214]},{rho:68,tone:[47,143,220]},{rho:90,tone:[53,189,185]},{rho:112,tone:[98,203,146]},{rho:138,tone:[180,204,104]},{rho:168,tone:[224,174,80]},{rho:200,tone:[219,123,58]},{rho:236,tone:[181,65,31]},{rho:255,tone:[142,42,24]}],ap=(a,b,c)=>a+(b-a)*c,aq={turn:2,round:1,side:1,ring:0},ar={turn:3,round:2,side:1,ring:0},as={turn:12,round:4,side:1,ring:0},at={turn:20,round:6,side:16,ring:8},au=[aq,ar,as,at],av=[[1,1],[-1,1],[-1,-1],[1,-1]],aw=a=>{let b=(({turn:a,side:b})=>av.flatMap(([c,d],e)=>{let[f,g]=av[(e+1)%4]??av[0],h=(e+1)*Math.PI/2;return[Array.from({length:a+1},(b,f)=>{let g=(e+f/a)*Math.PI/2;return[Math.cos(g),Math.sin(g),c,d]}),Array.from({length:b-1},(a,e)=>{let i=(e+1)/b;return[Math.cos(h),Math.sin(h),c+(f-c)*i,d+(g-d)*i]})].flat()}))(a),c=(({round:a,ring:b})=>{let c=b=>b/a*Math.PI/2,d=Array.from({length:a+1},(a,b)=>c(b)),e=Array.from({length:a+1},(b,d)=>c(a-d)),f=Array.from({length:b},(a,c)=>(c+1)/(b+1));return[...e.map(a=>[Math.cos(a),Math.sin(a),1,0]),...d.map(a=>[Math.cos(a),-Math.sin(a),-1,0]),...f.map(a=>[0,-1,-1,a]),...e.map(a=>[-Math.cos(a),-Math.sin(a),-1,1]),...d.map(a=>[-Math.cos(a),Math.sin(a),1,1]),...f.map(a=>[0,1,1,1-a])]})(a),d=b.length,e=c.length,f=Array.from({length:d*e},(a,b)=>{let c=Math.floor(b/e),f=b%e,g=(c+1)%d*e,h=(f+1)%e,[i,j,k,l]=[b,g+f,c*e+h,g+h];return[i,k,j,j,k,l]}).flat(),g=b.flatMap(a=>c.flatMap(()=>a)),i=b.flatMap(()=>c.flat()),j=new h.Kx;return j.setIndex(f),j.setAttribute("aDir",new h.ki(g,4)),j.setAttribute("aRim",new h.ki(i,4)),j},ax=a=>(a.setIndex([0,1,2,2,1,3]),a.setAttribute("aCorner",new h.ki([-1,-1,1,-1,-1,1,1,1],2)),a),ay=(a,b)=>{let c=(c,d,e)=>{let f=new Float32Array(b.length*d);for(let[a,c]of b.entries())f.set(e(c),a*d);a.setAttribute(c,new h.VZ(f,d))};return c("aAt",3,({seat:a})=>a.at),c("aU",3,({seat:a})=>a.u),c("aV",3,({seat:a})=>a.v),c("aSize",3,({size:a})=>a),c("aShape",3,({corner:a,edge:b,wall:c})=>[a,b,c]),c("aTone",4,({rho:a,kind:b,trait:c})=>[a[0],a[1],b,c]),a.instanceCount=b.length,a},az=(a,b,c)=>[a[0]+b[0]*c,a[1]+b[1]*c,a[2]+b[2]*c],aA=(a,[b,c,d])=>{let e=a([b+.01,c,d])-a([b-.01,c,d]),f=a([b,c+.01,d])-a([b,c-.01,d]),g=a([b,c,d+.01])-a([b,c,d-.01]),h=Math.max(1e-6,Math.sqrt(e*e+f*f+g*g));return[e/h,f/h,g/h]},aB=({field:a,from:b,to:c,rows:d,cols:e})=>{let f=[c[0]-b[0],c[1]-b[1],c[2]-b[2]],{u:g,v:h,n:i}=n(b,f,[0,0,1]);return Array.from({length:(d+1)*(e+1)},(c,j)=>{let k=Math.floor(j/(e+1))/d*3,l=j%(e+1)/e*Math.PI*2,m=az(b,f,Math.min(1,Math.max(0,k-1))),n=(Math.min(0,k-1)+Math.max(0,k-2))*Math.PI/2,[o,p,q]=[Math.cos(l)*Math.cos(n),Math.sin(l)*Math.cos(n),Math.sin(n)];return((a,b,c)=>{let d=0;for(let e=0;e<60;e+=1){let e=a(az(b,c,d));if(.001>Math.abs(e))break;d-=.9*e}return az(b,c,d)})(a,m,[g[0]*o+h[0]*p+i[0]*q,g[1]*o+h[1]*p+i[1]*q,g[2]*o+h[2]*p+i[2]*q])})},aC=a=>({field:V,from:[a*R[0],-12,R[2]],to:[a*Q[0],Q[1],Q[2]],rows:150,cols:64,shell:0}),aD=new h.cE(1,0,0),aE=(a,{layout:b,top:c},d)=>{let e=b.panes[Math.min(b.panes.length-1,d)];e&&a.set(e[0],e[1]-c,e[2],e[3])},aF={turn:[.08,-.45,.45],look:[0,0,0],span:88,normal:[0,0,1],cut:0,sweep:11.1},aG=[aF,{turn:[.2,-.4,.5],look:[-15,5,1],span:30,normal:[0,0,1],cut:.8,sweep:3.4},{turn:[-.1,-.5,-.4],look:[0,-8,0],span:44,normal:[0,0,1],cut:1.8,sweep:2.6},{turn:[0,-1.28,.15],look:[0,-8,0],span:48,normal:[0,1,0],cut:-8,sweep:5},{turn:[.1,.55,.45],look:[0,-17,1],span:32,normal:[0,0,1],cut:2.6,sweep:2.4},{turn:[.05,.3,Math.PI],look:[0,3,-6],span:62,normal:[0,0,1],cut:-7.4,sweep:1.8}],aH=(a,b,c)=>a+(b-a)*c,aI=(a,b,c)=>[aH(a[0],b[0],c),aH(a[1],b[1],c),aH(a[2],b[2],c)],aJ=1/34;var aK=a.i(73545),aL=a.i(68729);let aM=(0,d.createContext)(null);a.s(["ExplodedViewProvider",0,function(a){var k;let l,m,s,z,D,E=(0,c.c)(8),{children:P}=a,Q=(0,aL.f)(),R=(0,d.useRef)(null),[V,X]=(0,d.useState)(0),Y=(k=(0,aK.x)(!Q,.1),(D=(0,c.c)(2))[0]!==k?(z=a=>{if(a.metaKey||a.ctrlKey||a.shiftKey||a.altKey||0!==a.button)return;let{hash:b,href:c}=a.currentTarget,d=document.querySelector(""===b?"#top":b);d&&((a.preventDefault(),c!==window.location.href&&window.history.pushState(null,"",c),k.current)?k.current.scrollTo(d,{duration:1.4+.3*Math.abs(d.getBoundingClientRect().top)/window.innerHeight,easing:e}):d.scrollIntoView(),d.focus({preventScroll:!0}))},D[0]=k,D[1]=z):z=D[1],z);E[0]!==Q?(l={viewRef:R,reduce:Q,onPlace:X},E[0]=Q,E[1]=l):l=E[1],(a=>{let b,e,k,l,m=(0,c.c)(7),{viewRef:s,reduce:z,onPlace:D}=a,E=(0,d.useRef)(null);m[0]!==D||m[1]!==s?(b=()=>{let a,b,c,d,e,k,l=s.current,m=l?.querySelector("canvas");return E.current=l&&m?((a=(a=>{let b,c=(a=>{try{return new i.T({canvas:a,antialias:!0,powerPreference:"high-performance"})}catch{return null}})(a);if(!c)return null;c.sortObjects=!1;let d=((b=new h.U7((()=>{let a=new Uint8Array(1024);for(let b=0;b<256;b+=1){let c=Math.max(1,ao.findIndex(a=>a.rho>=b)),d=ao[c-1]??ao[0],e=ao[c]??ao[1],f=(b-d.rho)/(e.rho-d.rho),g=[ap(d.tone[0],e.tone[0],f),ap(d.tone[1],e.tone[1],f),ap(d.tone[2],e.tone[2],f),255];a.set(g,4*b)}return a})(),256,1,h.W1,h.Zi)).minFilter=h.VV,b.magFilter=h.VV,b.needsUpdate=!0,b),e={uRamp:{value:d},uBack:{value:new h.hm},uLook:{value:new h.cE},uGaze:{value:new h.cE(0,0,1)},uLamp:{value:new h.cE(0,0,1)},uNormal:{value:new h.cE(0,0,1)},uSide:{value:new h.cE(1,0,0)},uRise:{value:new h.cE(0,1,0)},uDepth:{value:0},uWay:{value:-1},uScale:{value:1},uRatio:{value:1},uPixel:{value:1},uSize:{value:new h.wq(1,1)},uFocus:{value:new h.wq},uPaneA:{value:new h.$h},uPaneB:{value:new h.$h}},f=(a=>{let b,c,d,e,f,g,i,k,l,m,{bodies:s,glass:z,cuts:D,skin:E,plane:P}=(l=(k=[...(c=q(b=p([0,-8,-4.85]),[0,0,.35]),d=r(q(b,[0,0,-.35])),e=A([[10.8,-6,-8],[14,-4,-7.4],[18,-4,-5.6],[21,-5,-4.4]]),[v(p([0,-7,0]),[57,25,15.2],11,.9,32),I(b,[21,19,.7],1),...N(c,62233,[19.4,17.4],26),...N(d,40961,[19.4,17.4],20),J(q(d,[4.6,-3.6,0]),[4.6,4.6],.42),J(q(d,[-4.4,3,0]),[5.4,4.2],.45),...L(q(d,[-5.6,-5.2,0]),2.4),...L(q(d,[5.8,4.6,0]),2.4),u(q(d,[0,7.6,.5]),[6.4,1.5,.9],.15,58),...Array.from({length:12},(a,b)=>u(q(d,[(b-5.5)*.48,7.6,.24]),[.18,2,.24],.06,198)),...M(d,53777,[19,17],.6,S),...M(c,74873,[19,17],.18),w(p([0,-6,-7.45]),12,.3,.1,104),...((a,[b,c])=>Array.from({length:Math.floor((c-b)/.54)+1},(c,d)=>x(a,b+.54*d,[.42,.42],194,.5)))(p([0,-6,-8]),[5.2,11.3]),G(p([0,-6,-8.05]),2.6,.8,.2,[160,230]),...y(e,.3,180)]),...(f=A([[-6,8.4,-5.4],[0,9.2,-4.4],[6,8.4,-5.4]]),[u(p([0,14,-7.2]),[6.4,4.8,2.6],.6,30),...B.map(a=>u(p([6.9*a,13.9,-7.2]),[7,6.4,4.2],1,46)),w(n([0,10.4,-7.4],[1,0,0]),.62,24.8,.2,200),F(p([0,9.6,-6.6]),[6.4,3.8,3.4],.5,[116,226]),u(p([0,5.2,-3.4]),[6.4,4.6,3],.5,62),...B.flatMap(a=>{var b;let c;return[x(n([9.6*a,10.4,-7.4],[1,0,0]),1.95,[.7,4.6],46),...(b=n([9.6*a,10.4,-7.4],[1,0,0]),y(Array.from({length:(c=Math.round(4.2/.46*14))+1},(a,d)=>{let e=d/14*C;return q(b,[1.08*Math.cos(e),1.08*Math.sin(e),(d/c-.5)*4.2]).at}),.16,212)),F(p([7.4*a,18.4,0]),[7,2.4,3.2],.4,[186,244]),F(p([7.4*a,3.2,5]),[5,2,2.4],.4,[186,244])]}),...y(f,.42,176)]),...(g=W([0,-19.5,0]),[...B.flatMap(a=>[F(p([7.3*a,-17.4,0]),[4.4,1.5,5.2],.3,[116,196]),F(p([0,-17.4,2.32*a]),[19,1.5,.56],.16,[116,196])]),v(g,[9.6,3.9,6.4],1.7,.4,186),u(p([0,-16.7,0]),[8.8,.7,3.1],.2,84),u(p([0,-18.8,0]),[6.9,4.2,.72],.2,56),...Array.from({length:8},(a,b)=>{let c=(b-3.5)*.82;return[...B.map(a=>u(p([c,-19,.4*a]),[.44,3.4,.18],.06,212)),...y([[c,-17,0],[c,-15.6,-.8],[c,-15.2,-4.4]],.16,190)]}).flat(),v(p([13.4,-17.4,1.2]),[7.2,4.4,3.6],1.4,.5,62),F(p([13.4,-17.4,.8]),[4.2,1.9,1.6],.25,[190,246]),v(p([13.4,-17.4,1.8]),[5.4,3,1.2],.7,.34,204),O(p([13.4,-17.4,2.7]),[6.3,3.5],1,60)]),...(i=A([[27,-7.6,0],[25.4,-13,.6],[20.6,-17.6,.8],[12,-20.4,.8],[6,-20.8,.4]]),[v(p([28,-2.4,0]),[3.6,10,4],1.6,.8,186),F(p([26.6,-2.4,0]),[.9,9,4],.3,[150,226]),...y(i,.42,172)]),...B.flatMap(a=>{var b;let c,d,e,f,g,h,i,k,l,m,s,v,z,C;return[(d=q(c=p([23.4*a,-8.6,-4.05]),[0,0,.35]),e=r(q(c,[0,0,-.35])),[H(p([17.8*a,13.2,-8.1],-.92*a),[8,3,1.8],15,[196,246]),H(p([18.6*a,-11.6,-8.1],a*(1.05-Math.PI)),[9.4,3,1.8],15,[196,246]),((a,[b,c,d])=>t(a,[b,c,d],[.42*c,.5],[126,126],{kind:j.pouch}))(W([4.7*a,-8,.1]),[8.4,5.8,16.6]),F(p([11.7*a,-3.6,1.2]),[3.9,8.6,3.4],.5,[142,226]),I(p([4.7*a,1.3,.2]),[6.2,1.8,.4],.3),u(p([6.2*a,.6,.55]),[1.6,1.6,.3],.1,196),u(p([3.2*a,.6,.55]),[1.6,1.6,.3],.1,196),...K(p([4.7*a,1.4,.4]),[1.08,.58]),I(c,[5.6,13,.7],.8),...N(d,91193+a,[5,12.2],9),...N(e,30269+a,[5,12.2],7),J(q(d,[0,3,0]),[3.4,3.4],.42),...L(q(d,[-1.25,-1.1,0]),2.1),...L(q(d,[1.25,-1.1,0]),2.1),...L(q(d,[0,-3.7,0]),2.3),...M(d,17389+a,[5,12],.9,T),...M(e,25943+a,[5,12],.72)]),[O(n([10.5*a,7.56,-5.18],[-4.8*a,-1.6,-6.05]),[4,7],2,8),O(n([17.8*a,2.2,3.62],[0,-.25,1]),[3.6,6],1.8,6),F(p([14.8*a,3.1,.6],.35*a),[4.2,2.2,3.6],.6,[178,242])],(g=r(q(f=n([15.9*a,10.2,-.2],[-3*a,-1.2,4.4]),[0,0,-3.55])),h=q(g,[0,0,.25]),i=o(f,-.5),k=(a,b,c)=>Array.from({length:c},(c,d)=>K(q(h,[a,b+.62*d,0]),[.86,.46])).flat(),l=(a,b,c)=>Array.from({length:c},(c,d)=>K(q(h,[a+.62*d,b,0]),[.86,.46],!0)).flat(),[t(f,[10.7,10.7,5.4],[5.35,.5],[124,198],{kind:j.coin}),...B.map(a=>x(q(f,[0,0,a*(2.7-.72)]),5.35,[.14,.16],168,.5)),w(q(f,[0,0,2.8]),2.2,.24,.06,98),((a,b,c=.12)=>t(a,b,[.4,c],[98,98]))(q(i,[2.9,0,2.79]),[3.2,2.1,.2],.06),...Array.from({length:12},(a,b)=>{let c=b*Math.PI/6,d=b%2==0?1.55:.85;return w(q(f,[d*Math.cos(c),d*Math.sin(c),2.94]),.2,.16,.05,214)}),...Array.from({length:6},(a,b)=>w(q(i,[2.7+b%3*.62,b<3?.42:-.42,2.91]),.18,.16,.05,214)),I(g,[9.2,8.2,.5],2.6),...N(h,48271+a,[7.4,6.4],9),J(q(h,[-1.2,0,0]),[4.2,4.2],.42),J(q(h,[3.2,-1,0]),[1.9,2.6],.38),...k(-4,-2.2,8),...k(1.75,-1.9,7),...k(3.2,.95,4),...l(-2.5,3.25,9),...l(-2.5,-3.3,9)]),(z=n([14.4*(b=a),9.6,2],[-3.4*b,-1.2,4.6]),[x((C=a=>q(z,[0,0,a]))(.95),5.3,[.34,.5],158),G(C(1.72),4.2,.46,.12,[142,206]),x(C(2.62),3.98,[.42,1.36],172),G(C(2.5),2.95,1.1,.12,[190,248]),w(C(3.25),2.95,.36,.08,178),x(C(3.36),4.7,[.86,.26],74),x(C(4.2),4.98,[.36,2.1],68),((a,[b,c])=>{let d=3.38+b/2;return t(a,[2*d,2*d,c],[d,.05],[220,220],{kind:j.coil,wall:b})})(C(3.35),[.4,1.56]),t(C(4.5),[9.56,9.56,.16],[4.78,.05],[94,94],{kind:j.cone}),x(C(5.3),4.85,[.7,.34],168),...Array.from({length:28},(a,b)=>{let c=b*Math.PI/14;return w(q(z,[4.85*Math.cos(c),4.85*Math.sin(c),5.52]),.17,.14,.05,226)}),O(C(6.1),[6.4,6.4],3.2,14)]),(s=p([m=17.8*a,-9.4,-.35]),v=A([[20.4*a,9.8,-4.2],[20*a,4.6,-3.2],[18.7*a,1.4,-1.7],[17*a,-4,-1.25],[16.9*a,-13,-1.2]]),[F(p([m,-2.6,.2]),[2.9,4.6,2.2],.5,[162,230]),I(p([m,-9.4,-.55]),[3.2,10,.4],.4),...N(s,69621+a,[2.8,9.2],4),...Array.from({length:8},(a,b)=>{let c=4-.78*b;return[...K(q(s,[-.76,c,0]),[.92,.5]),...b%4==3?[]:K(q(s,[.76,c,0]),[.84,.46])]}).flat(),J(q(s,[0,-3.3,0]),[2.5,2.1],.4),...y(v,.4,190),u(p([16.9*a,-13.2,-1.2]),[1.3,.8,.5],.2,214),u(p([19.5*a,-7,.3]),[.32,12,2.2],.12,122),...B.flatMap(a=>[F(p([m+1.35*a,-14.7,.4]),[2.1,2.2,4.6],.8,[180,240]),...y(A([[m+.9*a,-16.2,.4],[m+.9*a,-17.4,-.6],[m+1.3*a,-17.8,-3.4]]),.28,204)]),u(p([m,-13,.2]),[2.4,.8,1.8],.3,150),x(p([m,-12.9,1.45]),.56,[.58,.8],190)])].flat()})]).filter(({rho:a})=>a[0]>=50),m=k.filter(({rho:a})=>a[0]<50),{bodies:au.map(a=>ay(aw(a),l.filter(b=>((({kind:a})=>a===j.mesh||a===j.cone||a===j.arc)(b)?at:b.corner<.12?aq:b.corner<.6?ar:as)===a))),glass:ay(aw(as),m),cuts:ay(ax(new h.Kx),k),skin:(a=>{let b=[],c=[],d=[],e=[];for(let f of a){let a=d.length,g=f.cols+1;for(let a of aB(f))b.push(...a),c.push(...aA(f.field,a)),d.push(f.shell);for(let b=0;b<f.rows*g;b+=1){let c=a+b;b%g<f.cols&&e.push(c,c+1,c+g,c+1,c+g+1,c+g)}}let f=new h.ld;return f.setIndex(e),f.setAttribute("position",new h.ki(b,3)),f.setAttribute("normal",new h.ki(c,3)),f.setAttribute("aShell",new h.ki(d,1)),f})([{field:U,from:[-9,0,0],to:[9,0,0],rows:108,cols:108,shell:1},aC(1),aC(-1)]),plane:ax(new h.ld)}),Q=([b,c],d)=>new h.or({glslVersion:h.n,uniforms:a,vertexShader:b,fragmentShader:c,...d}),R={transparent:!0,depthWrite:!1},V={...R,depthTest:!1},X=Q(ai,{alphaToCoverage:!0}),Y=[...s.map(a=>new h.kE(a,X)),new h.kE(E,Q(ak,{...R,side:h.tw})),new h.kE(z,Q(aj,R)),new h.kE(E,Q(ak,R)),new h.kE(P,Q(am,V)),new h.kE(D,Q(an,V)),new h.kE(E,Q(al,{...V,blending:h.tq}))];for(let a of Y)a.frustumCulled=!1;return Y})(e),g=new h.P6;g.add(...f);let k=new h.VT,l=new h.FS,m=new h.nd;return{fit:(b,d)=>{let{width:f,height:g,focus:h}=b,i=(({width:a,height:b},c)=>{let d=a*b,e=window.devicePixelRatio,f=e<1.5?e*c:e;return Math.min(d*f*f>84e5?e:f,Math.sqrt(84e5/d))})(b,d);c.setSize(Math.round(f*i),Math.round(g*i),!1),e.uSize.value.set(f,g),e.uFocus.value.set(...h),e.uRatio.value=a.width/f},draw:a=>{let{layout:b,pose:d,at:f}=a,h=Math.floor(f),[i,j,n]=d.turn;m.makeRotationFromEuler(l.set(j,n,i,"ZXY"));let o=e.uBack.value.setFromMatrix4(m).transpose();e.uGaze.value.set(0,0,1).applyMatrix3(o),e.uLamp.value.set(-.45,.62,.64).normalize().applyMatrix3(o),e.uLook.value.set(...d.look),e.uScale.value=b.reach/d.span,e.uPixel.value=1/(e.uScale.value*e.uRatio.value),((a,{normal:b,depth:c})=>{let d=a.uNormal.value.set(...b),e=d.dot(a.uGaze.value),f=e>0?-1:1,g=Math.max(0,1-Math.abs(e)/.42),h=a.uSide.value.crossVectors(d,aD).normalize();a.uRise.value.crossVectors(d,h).multiplyScalar(-f),a.uWay.value=f,a.uDepth.value=c-f*g*g*46})(e,d),aE(e.uPaneA.value,a,h),aE(e.uPaneB.value,a,h+1),c.render(g,k)},dispose:()=>{for(let{geometry:a,material:b}of f)for(let c of(a.dispose(),[b].flat()))c.dispose();d.dispose(),c.dispose()}}})(m))||(l.dataset.plain=""),b={top:-1,at:0,near:0,time:2.62,debt:0,load:16,frames:0,boost:2,stale:!0,still:!1,painted:!1},c=g(l,m),d=()=>{a?.fit(c,b.boost),b.stale=!0},e=(e,f)=>{let g=(()=>{let a=window.scrollY;if(a===b.top)return!1;b.top=a,b.at=((a,b)=>{let c=a.findIndex(a=>a>b);if(0===c)return 0;if(c<0)return Math.max(0,a.length-1);let d=a[c-1]??0,e=a[c]??d+1;return c-1+(b-d)/(e-d)})(c.stops,a),l.style.setProperty("--at",b.at.toFixed(4));let d=Math.round(b.at);return d!==b.near&&(b.near=d,D(d)),!0})();a&&(b.painted&&(b.frames+=1,1!==b.boost&&!(b.frames<40)&&(b.load=.94*b.load+.06*Math.min(100,f),b.load>30))&&(b.boost=1,d()),b.painted=!1,b.debt+=Math.min(.1,f/1e3),(g||b.stale||!b.still&&!(b.debt<aJ))&&(b.still||(b.time+=b.debt),b.debt=0,(()=>{let{at:d,top:e,time:f,still:g}=b;a?.draw({layout:c,pose:((a,b)=>{let c=Math.min(aG.length-2,Math.max(0,Math.floor(a))),d=aG[c]??aF,e=aG[c+1]??aF,f=Math.min(1,Math.max(0,a-c)),g=f*f*(3-2*f),h=Math.asin(.98*Math.sin(.6*b))/Math.asin(.98),i=aI(d.turn,e.turn,g),[j,k,l]=aI(d.normal,e.normal,g),m=Math.hypot(j,k,l),n=Math.exp(aH(Math.log(d.span),Math.log(e.span),g));return{turn:[i[0]+.02*Math.sin(.19*b),i[1]+.09*Math.sin(.31*b),i[2]+.16*Math.sin(.23*b)],look:aI(d.look,e.look,g),span:n*(1+.22*Math.sin(Math.PI*f)),normal:[j/m,k/m,l/m],depth:aH(d.cut+d.sweep*h,e.cut+e.sweep*h,g)}})(g?Math.round(d):d,f),at:d,top:e}),b.painted=!0,b.stale=!1})()))},k=((a,b)=>{let c=0,d=!0,e=()=>{window.clearTimeout(c),d&&(c=window.setTimeout(b,160))},f=new ResizeObserver(e);for(let b of a)f.observe(b);return document.fonts.ready.then(e),()=>{d=!1,window.clearTimeout(c),f.disconnect()}})([l,m],()=>{c=g(l,m),b.top=-1,d()}),d(),f.f.ticker.add(e),{hold:a=>{b.still=a,b.stale=!0},leave:()=>{f.f.ticker.remove(e),k(),a?.dispose()}}):null,()=>{E.current?.leave(),E.current=null}},e=[s,D],m[0]=D,m[1]=s,m[2]=b,m[3]=e):(b=m[2],e=m[3]),(0,d.useEffect)(b,e),m[4]!==z?(k=()=>{E.current?.hold(z)},l=[z],m[4]=z,m[5]=k,m[6]=l):(k=m[5],l=m[6]),(0,d.useEffect)(k,l)})(l),E[2]!==V||E[3]!==Y?(m={at:V,viewRef:R,glide:Y},E[2]=V,E[3]=Y,E[4]=m):m=E[4];let Z=m;return E[5]!==P||E[6]!==Z?(s=(0,b.jsx)(aM,{value:Z,children:P}),E[5]=P,E[6]=Z,E[7]=s):s=E[7],s},"useExplodedView",0,()=>{let a=(0,d.use)(aM);if(!a)throw Error("useExplodedView must be used inside ExplodedViewProvider");return a}],84e3)},75409,a=>{var b=a.i(43476),c=a.i(932),d=a.i(22016),e=a.i(84e3),f=a.i(2258);a.s(["Header",0,function(){let a,g=(0,c.c)(2),{glide:h}=(0,e.useExplodedView)();return g[0]!==h?(a=(0,b.jsx)("header",{className:"pointer-events-none fixed inset-x-0 top-3.5 z-10 flex justify-center max-sm:top-2 sm:[@media(max-height:480px)]:top-0",children:(0,b.jsx)(d.default,{href:"/personal/exploded-view",onClick:h,className:`pointer-events-auto flex min-h-11 items-center rounded-full bg-[#000204]/72 px-4 text-xl font-bold hover:text-[#F4D67A] max-xl:text-[21px] max-sm:text-lg sm:[@media(max-height:480px)]:text-base ${f.K}`,children:f.Y})}),g[0]=h,g[1]=a):a=g[1],a}])},26915,a=>{var b=a.i(43476),c=a.i(932),d=a.i(84e3),e=a.i(2258);a.s(["Ruler",0,function(){let a,f,g,h,i=(0,c.c)(7),{at:j,glide:k}=(0,d.useExplodedView)();return i[0]===Symbol.for("react.memo_cache_sentinel")?(a=(0,b.jsx)("div",{"aria-hidden":"true",className:"absolute inset-x-0 top-0 h-(--tick) bg-[linear-gradient(90deg,#8FA0B5_1px,transparent_1px)] bg-size-[calc(100%/60)_100%] max-xl:bg-size-[calc(100%/48)_100%] max-sm:bg-size-[calc(100%/30)_100%] sm:[@media(max-height:480px)]:bg-size-[calc(100%/60)_100%]"}),f=(0,b.jsx)("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-x-0 top-0 h-(--pin) translate-x-[calc((var(--at)+0.5)/6*100%)] before:absolute before:inset-y-0 before:-left-px before:w-0.75 before:bg-[#F4D67A]"}),i[0]=a,i[1]=f):(a=i[0],f=i[1]),i[2]!==j||i[3]!==k?(g=e.F.map((a,c)=>{let{id:d,label:e,depth:f}=a;return(0,b.jsx)("li",{className:"min-w-0",children:(0,b.jsxs)("a",{href:`#${d}`,onClick:k,"aria-current":c===j?"location":void 0,className:"group flex h-full flex-col items-center justify-end gap-px pb-3.5 text-lg leading-[1.28] font-semibold transition-colors duration-250 hover:text-[#F4D67A] focus-visible:outline-3 focus-visible:-outline-offset-4 focus-visible:outline-[#F4D67A] aria-[current=location]:text-[#F4D67A] max-xl:pb-4 max-xl:text-[17px] max-sm:pb-3.25 max-sm:text-[13px] sm:[@media(max-height:480px)]:pb-1.25 sm:[@media(max-height:480px)]:text-sm",children:[(0,b.jsx)("span",{children:e}),(0,b.jsxs)("span",{className:"text-[14.5px] font-medium text-[#AEBBCB] tabular-nums transition-colors duration-250 group-hover:text-[#F4D67A] group-aria-[current=location]:text-[#F4D67A] max-sm:text-xs sm:[@media(max-height:480px)]:text-xs",children:[f," mm"]})]})},d)}),i[2]=j,i[3]=k,i[4]=g):g=i[4],i[5]!==g?(h=(0,b.jsxs)("nav",{"aria-label":"Slices",className:"fixed inset-x-0 bottom-0 z-10 h-(--bar) overflow-x-clip border-t border-[#56657A] bg-[#060A10]",children:[a,f,(0,b.jsx)("ul",{className:"absolute inset-0 grid grid-cols-6",children:g})]}),i[5]=g,i[6]=h):h=i[6],h}])},66901,a=>{var b=a.i(43476),c=a.i(932),d=a.i(84e3);a.s(["Scanner",0,function(a){let e,f,g=(0,c.c)(4),{children:h}=a,{viewRef:i}=(0,d.useExplodedView)();return g[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,b.jsx)("canvas",{role:"img","aria-label":"CT scan of AirPods Pro 2 inside their charging case",className:"pointer-events-none fixed inset-x-0 top-0 -z-10 h-lvh w-full group-data-plain/scanner:hidden"}),g[0]=e):e=g[0],g[1]!==h||g[2]!==i?(f=(0,b.jsxs)("div",{ref:i,className:"group/scanner relative isolate bg-[#000204] font-(family-name:--font-onest) text-[#F2F6FB] selection:bg-[#F4D67A] selection:text-[#000204] [--at:0] [--bar:92px] [--cell:8px] [--foot:112px] [--gap:13px] [--pane:306px] [--pin:26px] [--tick:12px] max-xl:[--bar:96px] max-xl:[--cell:10px] max-xl:[--foot:126px] max-xl:[--gap:16px] max-xl:[--pane:356px] max-sm:[--bar:78px] max-sm:[--cell:7px] max-sm:[--foot:94px] max-sm:[--gap:12px] max-sm:[--pane:346px] max-sm:[--pin:18px] max-sm:[--tick:9px] sm:[@media(max-height:480px)]:[--bar:56px] sm:[@media(max-height:480px)]:[--cell:3px] sm:[@media(max-height:480px)]:[--foot:60px] sm:[@media(max-height:480px)]:[--gap:5px] sm:[@media(max-height:480px)]:[--pane:172px] sm:[@media(max-height:480px)]:[--pin:14px] sm:[@media(max-height:480px)]:[--tick:7px]",children:[e,h]}),g[1]=h,g[2]=i,g[3]=f):f=g[3],f}])},2258,a=>{a.s(["F",0,[{id:"top",label:"Start",depth:"10.9",part:"",title:"I learn by looking inside"},{id:"about",label:"About",depth:"10.1",part:"One earbud: battery, driver, vent mesh",title:"I start from the hand"},{id:"shipped",label:"Shipped",depth:"9.1",part:"Charging case: boards around two cells",title:"What I shipped"},{id:"work",label:"Work",depth:"30.6",part:"Cells cut across, layer by layer",title:"Nine years in small spaces"},{id:"notes",label:"Notes",depth:"8.3",part:"Port and case speaker",title:"Said out loud"},{id:"contact",label:"Contact",depth:"18.3",part:"Hinge pin and the four magnets",title:"No screws here, so just write to me"}],"K",0,"focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#F4D67A]","Y",0,"Noor Castellan"])}]);})()