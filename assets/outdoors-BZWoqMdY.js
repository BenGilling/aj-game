import{$ as m,A,B as ut,C as dt,D as i,E as a,F as o,G as s,H as c,I as l,J as u,K as d,L as f,M as p,N as e,O as h,P as g,Q as _,R as v,S as y,T as b,U as x,V as S,W as C,X,Y,Z,_ as D,a as ee,at as O,b as te,c as ne,d as re,et as ie,f as ae,g as oe,h as k,i as R,it as se,j,k as ce,l as le,m as ue,n as de,nt as et,o as tt,ot as M,p as nt,q,r as rt,rt as it,s as at,t as P,tt as F,u as ot,v as I,w,x as st,y as ct,z as lt}from"./index-CvwDQejn.js";var t=new URL(`forest-BGgwLOxd.glb`,import.meta.url).href,n=new URL(`heath-CJ2YhB4A.glb`,import.meta.url).href,r=new URL(`pool-CQR4Aeto.glb`,import.meta.url).href,en={value:0},tn={value:new O(0,-10,0)},z=({haze:e,sky:t,thick:n,exposure:r},i)=>`
  const vec3 SUN = vec3(${i.toArray().map(e=>e.toFixed(4)).join(`, `)});
  ${e}
  ${t}
  // The haze between the camera and a spot, and how thick it is.
  vec4 airTo(vec3 spot) {
    vec3 way = spot - cameraPosition;
    float far = length(way);
    float thick = 1.0 - exp(-pow(far * ${n[0].toFixed(4)}, ${n[1].toFixed(2)}));
    return vec4(hazeTowards(way / far), thick);
  }
  // Rolls off the brightest parts gently, as a camera would.
  vec3 developed(vec3 colour) {
    colour *= ${r.toFixed(2)};
    return colour * (1.0 + colour * 0.12) / (1.0 + colour * 0.55);
  }
`,B=`
  float speck(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float patchy(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(speck(i), speck(i + vec2(1, 0)), f.x), mix(speck(i + vec2(0, 1)), speck(i + vec2(1, 1)), f.x), f.y);
  }
`,nn=.185;function V(e,t,{spacing:n,across:r,millimetres:i},a,o){let[s,c]=t.size,l=i.length/r,u=t.water??-100,d=(e,t)=>i[Math.min(l-1,Math.max(0,t))*r+Math.min(r-1,Math.max(0,e))]/1e3,f=(e,t)=>{let r=Math.floor(e/n),i=Math.floor(t/n),a=e/n-r,o=t/n-i,[s,c,l,u]=[d(r,i),d(r+1,i),d(r,i+1),d(r+1,i+1)];return a+o<1?s+(c-s)*a+(l-s)*o:u+(l-u)*(1-a)+(c-u)*(1-o)};return{name:e,layout:t,solids:a,mood:o,wide:s,deep:c,spacing:n,across:r,down:l,water:u,groundAt:f,footing:e=>Math.max(e,u-nn),depthAt:(e,t)=>Math.max(0,u-f(e,t)),lightArea:{low:-2,wide:s+4,deep:c+4},...function(e,t){let n=new O(...t).normalize(),r=z(e,n);return{paint:({uniforms:t={},shared:n=``,vertex:i,fragment:a,clearAir:o,small:s,...c})=>new F({...c,uniforms:{time:en,visitor:tn,...t},vertexShader:`
      attribute vec4 light;
      uniform float time;
      uniform vec3 visitor;
      varying vec3 vSpot;
      ${n}
      ${B}
      ${s?`${r}
varying vec4 vHaze;`:``}
      void main() {
        vec3 spot;
        ${i}
        vSpot = spot;
        ${s?`vHaze = airTo(spot);`:``}
        gl_Position = projectionMatrix * viewMatrix * vec4(spot, 1.0);
      }`,fragmentShader:`
      uniform float time;
      uniform vec3 visitor;
      varying vec3 vSpot;
      ${n}
      ${B}
      ${r}
      ${e.far}
      ${s?`varying vec4 vHaze;`:``}
      void main() {
        vec3 colour;
        float solid = 1.0;
        ${a}
        ${o?``:`vec4 air = ${s?`vHaze`:`airTo(vSpot)`};
        colour = mix(colour, air.rgb, air.a);`}
        gl_FragColor = vec4(developed(colour), solid);
        #include <colorspace_fragment>
      }`}),sun:n}}(o,t.sun.from)}}var H=`
  vec3 farTowards(vec3 way) {
    vec3 seen = skyTowards(way);
    vec3 haze = hazeTowards(way);
    float turn = atan(way.z, way.x) / 6.2831853 + 0.5;
    float up = way.y / max(length(way.xz), 0.001);
    for (int row = 0; row < 4; row++) {
      float near = float(row) / 3.0;
      float many = mix(210.0, 84.0, near);
      float along = turn * many;
      float tree = floor(along);
      float luck = speck(vec2(tree, float(row) * 7.0 + 3.0));
      float thick = mix(0.03, 0.15, luck * luck) * (1.0 + 0.5 * smoothstep(0.12, 0.0, up));
      float lean = (speck(vec2(tree, 9.0 + float(row))) - 0.5) * 0.35;
      float gap = abs(fract(along) - 0.5 - lean * up - (speck(vec2(tree, 21.0)) - 0.5) * 0.62);
      float soft = fwidth(up) * many * 0.16 + 0.01;
      float trunk = (1.0 - smoothstep(thick, thick + soft, gap)) * step(0.38, luck) * (1.0 - smoothstep(0.30, 0.55, up));
      // Leaves overhead, ragged at their lower edge, and undergrowth at the foot. Whole turns keep the seam hidden.
      vec2 spot = vec2(turn * many * 0.5, up * many * 0.09);
      float rag = patchy(spot * vec2(1.0, 1.6) + 40.0 * float(row)) * 0.55 + patchy(spot * vec2(3.0, 5.0)) * 0.30 + patchy(spot * vec2(9.0, 15.0)) * 0.15;
      float leafy = smoothstep(0.50, 0.60, rag + 1.7 * (up - mix(0.20, 0.44, near)));
      float bushy = smoothstep(0.46, 0.56, rag + 6.0 * (mix(0.040, 0.085, near) - up));
      float solid = max(trunk * step(-0.2, up), max(leafy, bushy));
      seen = mix(seen, haze * mix(DARK_FAR, DARK_NEAR, near), solid * mix(0.50, 0.80, near));
    }
    return seen;
  }
`,U=(e,t)=>H.replace(`DARK_FAR`,e.toFixed(2)).replace(`DARK_NEAR`,t.toFixed(2)),W={woods:{haze:`
  vec3 hazeTowards(vec3 way) {
    float sunny = 0.5 + 0.5 * dot(normalize(way.xz + 1e-5), normalize(SUN.xz));
    vec3 cool = vec3(0.115, 0.135, 0.205);
    vec3 warm = vec3(0.82, 0.47, 0.24);
    return mix(cool, mix(vec3(0.36, 0.24, 0.25), warm, smoothstep(0.72, 1.0, sunny)), smoothstep(0.35, 0.95, sunny));
  }`,sky:`
  vec3 skyTowards(vec3 way) {
    vec3 sky = mix(hazeTowards(way), vec3(0.075, 0.12, 0.27), smoothstep(0.02, 0.75, way.y));
    float near = max(dot(way, SUN), 0.0);
    return sky + vec3(1.0, 0.62, 0.30) * (0.55 * pow(near, 14.0) + 1.6 * pow(near, 350.0));
  }`,far:U(.88,.58),thick:[.0165,1.8],exposure:2.1,shade:new S(.4,.37,.42),sunlit:new S(1.18,.9,.62),shafts:`vec3(0.50, 0.35, 0.19)`,motes:{colour:`vec3(0.95, 0.85, 0.28)`,glow:1,size:.075,blinks:!0},grass:{root:`vec3(0.052, 0.082, 0.020)`,tip:`vec3(0.135, 0.165, 0.046)`,straw:`vec3(0.230, 0.180, 0.080)`,strawy:.75,longRoot:`vec3(0.085, 0.100, 0.026)`,longTip:`vec3(0.360, 0.270, 0.095)`},moss:`vec3(1.0)`,earth:`vec3(1.0)`,litter:`vec3(1.0)`,wet:.42,pool:null},pool:{haze:`
  vec3 hazeTowards(vec3 way) {
    float sunny = 0.5 + 0.5 * dot(normalize(way.xz + 1e-5), normalize(SUN.xz));
    return mix(vec3(0.230, 0.300, 0.300), vec3(0.62, 0.60, 0.46), smoothstep(0.45, 1.0, sunny));
  }`,sky:`
  vec3 skyTowards(vec3 way) {
    vec3 sky = mix(hazeTowards(way), vec3(0.260, 0.370, 0.450), smoothstep(0.05, 0.8, way.y));
    float near = max(dot(way, SUN), 0.0);
    return sky + vec3(1.0, 0.88, 0.62) * (0.35 * pow(near, 10.0) + 0.9 * pow(near, 260.0));
  }`,far:U(.94,.66),thick:[.02,1.55],exposure:1.95,shade:new S(.5,.56,.56),sunlit:new S(1.12,1.04,.86),shafts:`vec3(0.44, 0.42, 0.32)`,motes:{colour:`vec3(0.90, 0.92, 0.80)`,glow:.35,size:.035,blinks:!1},grass:{root:`vec3(0.040, 0.085, 0.026)`,tip:`vec3(0.120, 0.205, 0.060)`,straw:`vec3(0.180, 0.190, 0.080)`,strawy:.25,longRoot:`vec3(0.045, 0.090, 0.030)`,longTip:`vec3(0.200, 0.265, 0.095)`},moss:`vec3(0.86, 1.12, 0.92)`,earth:`vec3(1.75, 1.75, 1.72)`,litter:`vec3(1.18, 1.02, 0.86)`,wet:.95,pool:{shallow:`vec3(0.150, 0.330, 0.270)`,deep:`vec3(0.012, 0.115, 0.110)`}},heath:{haze:`
  vec3 hazeTowards(vec3 way) {
    float sunny = 0.5 + 0.5 * dot(normalize(way.xz + 1e-5), normalize(SUN.xz));
    return mix(vec3(0.300, 0.390, 0.520), vec3(0.86, 0.68, 0.46), smoothstep(0.50, 1.0, sunny));
  }`,sky:`
  vec3 skyTowards(vec3 way) {
    vec3 sky = mix(hazeTowards(way), vec3(0.075, 0.200, 0.480), smoothstep(-0.02, 0.62, way.y));
    float near = max(dot(way, SUN), 0.0);
    sky += vec3(1.0, 0.78, 0.48) * (0.35 * pow(near, 12.0) + 2.2 * pow(near, 500.0));
    // Fair-weather clouds, flatter towards the horizon.
    if (way.y > 0.03) {
      vec2 spot = way.xz / (way.y + 0.14) * 1.15 + vec2(time * 0.004, 0.0);
      float puffs = patchy(spot) * 0.55 + patchy(spot * 2.3 + 7.0) * 0.27 + patchy(spot * 5.1 + 3.0) * 0.18;
      float cloud = smoothstep(0.52, 0.76, puffs) * smoothstep(0.03, 0.20, way.y);
      vec3 lit = mix(vec3(0.52, 0.53, 0.60), vec3(1.05, 0.90, 0.74), smoothstep(0.50, 0.95, puffs + 0.25 * near));
      sky = mix(sky, lit, cloud * 0.80);
    }
    return sky;
  }`,far:`
  // Ridge behind ridge of wooded hills, getting bluer the further off they are.
  vec3 farTowards(vec3 way) {
    vec3 seen = skyTowards(way);
    vec3 haze = hazeTowards(way);
    float turn = atan(way.z, way.x) / 6.2831853 + 0.5;
    float up = way.y / max(length(way.xz), 0.001);
    float round_ = turn * 6.2831853;
    for (int row = 0; row < 5; row++) {
      float near = float(row) / 4.0;
      float seed = float(row) * 2.7;
      // Built from whole turns, so the two ends meet.
      float ridge = 0.45 * sin(round_ * 3.0 + seed) + 0.30 * sin(round_ * 7.0 + seed * 3.1) + 0.16 * sin(round_ * 17.0 + seed * 5.3);
      float many = mix(1500.0, 420.0, near);
      float tops = patchy(vec2(turn * many, seed)) * mix(0.0012, 0.0065, near);
      float top = mix(0.034, -0.045, near) + ridge * mix(0.010, 0.016, near) + tops;
      float soft = fwidth(up) + 0.0004;
      float hill = 1.0 - smoothstep(top - soft, top + soft, up);
      // A patchwork of fields and woods on the nearer slopes.
      float fields = patchy(vec2(turn * many * 0.10, up * many * 0.55 + seed));
      vec3 green = mix(vec3(0.045, 0.075, 0.030), vec3(0.190, 0.200, 0.075), smoothstep(0.52, 0.66, fields));
      seen = mix(seen, mix(haze * 0.92, green, 0.10 + 0.62 * near), hill);
    }
    return seen;
  }`,thick:[.0085,1.6],exposure:1.9,shade:new S(.62,.64,.72),sunlit:new S(1.3,1.12,.88),shafts:null,motes:{colour:`vec3(1.0, 0.92, 0.72)`,glow:.32,size:.03,blinks:!1},grass:{root:`vec3(0.070, 0.078, 0.026)`,tip:`vec3(0.215, 0.205, 0.075)`,straw:`vec3(0.340, 0.250, 0.110)`,strawy:.95,longRoot:`vec3(0.100, 0.095, 0.034)`,longTip:`vec3(0.420, 0.300, 0.125)`},moss:`vec3(1.10, 1.0, 0.86)`,earth:`vec3(2.35, 1.90, 1.38)`,litter:`vec3(1.05, 0.98, 0.92)`,wet:.45,pool:{shallow:`vec3(0.085, 0.060, 0.030)`,deep:`vec3(0.020, 0.018, 0.014)`}}},rn={woods:{url:t,way:`Back to the forest`,shape:()=>Promise.all([P(()=>import(`./layout-CDTF5fhq.js`),[],import.meta.url),P(()=>import(`./heights-B7D2fv9F.js`),[],import.meta.url),P(()=>import(`./solids-b4SSFQTq.js`),[],import.meta.url)])},pool:{url:r,way:`Follow the stream`,shape:()=>Promise.all([P(()=>import(`./layout-Df8olcDc.js`),[],import.meta.url),P(()=>import(`./heights-C0GksM-z.js`),[],import.meta.url),P(()=>import(`./solids-Dxnr664B.js`),[],import.meta.url)])},heath:{url:n,way:`Climb to the heath`,shape:()=>Promise.all([P(()=>import(`./layout-C0CvmR0K.js`),[],import.meta.url),P(()=>import(`./heights-Dg5eWXQK.js`),[],import.meta.url),P(()=>import(`./solids-BDJIPuhe.js`),[],import.meta.url)])}};async function an(e){let[t,n,r]=await rn[e].shape();return V(e,t.default,n.default,r.default,W[e])}var on=.36,G=1.1,sn=.22,K=.75,N=.34,J=.85,cn=1,ln=.55,un=.27,dn=.13,er=2.2,tr=.42,nr=.16,rr=[-.35,.45],ir=1.6,ar=.42,or=.3,sr=.012,cr=e=>e.boughs.map(([e,t,n,r,i,a,o])=>{let s=Math.hypot(n-e,r-t);return{x:e,z:t,y1:i,y2:a,half:o,long:s,way:new O((n-e)/s,0,(r-t)/s)}});function lr({solids:e,groundAt:t}){let n=cr(e);function r(t){return e.climbing.find(({x:e,z:n,top:r,crown:i})=>i&&Math.abs(t.y-r)<.12&&Math.hypot(t.x-e,t.z-n)<.75)??null}function i(e,n){let r=Math.max(0,(n-t(e.x,e.z))/.2),i=Math.min(e.girth.length-2,Math.floor(r));return e.girth[i]+(e.girth[i+1]-e.girth[i])*Math.min(1,r-i)}let a=null,o=0,s=0,c=0,l=0,u=!1,d=1,f={position:new O,facing:0,pitch:0},p=null,m=(e,t,n)=>{let r=i(e,n)-sr;return{position:new O(e.x+Math.cos(t)*r,n,e.z+Math.sin(t)*r),facing:Math.atan2(-Math.cos(t),-Math.sin(t))}},h=e=>e.boughs.map(e=>({...n[e],turn:Math.atan2(n[e].way.z,n[e].way.x)})),g=()=>!a||p?null:h(a).find(({turn:e,y1:t})=>Math.abs(R(e-o))<1.7000000000000002&&s-t>rr[0]&&s-t<rr[1])??null,_=e=>{v(new O(e.x+e.way.x*ar,e.y1+(e.y2-e.y1)*ar/e.long,e.z+e.way.z*ar),Math.atan2(e.way.x,e.way.z),0,`stand`)},v=(e,t,n,r)=>{p={to:e,facing:t,time:0,pitch:n,then:r}};return{climbing:()=>a!==null,tryHold(n,i,p,h,g){let _=r(n);if(_){let[e,t]=[n.x-_.x,n.z-_.z];if((c=Math.hypot(e,t)>or&&p.x*e+p.z*t>.6*Math.hypot(e,t)?c+g:0)<sn)return!1;a=_,c=l=0,d=1,o=Math.atan2(t,e),s=_.top-.32,f={position:n.clone(),facing:i,pitch:0};let r=m(_,o,s);return v(r.position,r.facing,-Math.PI/2,`hold`),!0}let y=null;for(let t of e.climbing){let[e,r]=[t.x-n.x,t.z-n.z],i=Math.hypot(e,r),a=(p.x*e+p.z*r)/(i||1);i-t.radius<on&&n.y<t.top-.05+(t.crown?0:.3)&&a>K&&(y=t)}return c=y?c+g*(h?1:2):0,!y||c<sn?!1:(a=y,c=l=d=0,f={position:n.clone(),facing:i,pitch:0},o=Math.atan2(n.z-y.z,n.x-y.x),s=Math.max(n.y+.16,t(n.x,n.z)+N),u=!1,!0)},label:()=>g()?`Step on the branch`:null,press:()=>u=!0,canClimbFrom:({x:n,y:r,z:i})=>e.climbing.some(e=>Math.hypot(e.x-n,e.z-i)-e.radius<G&&r<t(n,i)+N),inCrown:e=>r(e)!==null,update(e,n,r,c){let y=a;if(p){p.time+=c/tr;let e=Math.min(1,p.time),t=e*e*(3-2*e),n=f.position.clone().lerp(p.to,t);n.y+=nr*Math.sin(Math.PI*e);let r=f.facing+R(p.facing-f.facing)*t,i={position:n,facing:r,pitch:f.pitch+(p.pitch-f.pitch)*t,speed:1.2};if(e<1)return{hold:i,letGo:null};let o=p;return p=null,o.then===`hold`?{hold:i,letGo:null}:(a=null,{hold:i,letGo:{position:n,facing:r,leap:!1}})}let b=t(y.x+Math.cos(o)*(y.radius+.3),y.z+Math.sin(o)*(y.radius+.3)),x=e>0?e*J:e*cn,S=y.crown?y.top-.05:y.top+.12,C={up:s,angle:o};s=Math.min(S,Math.max(b+N,s+x*c)),o-=n*ln*c/i(y,s);for(let e of h(y)){let t=e.y1-2*e.half,n=Math.asin(Math.min(1,(e.half+dn)/(y.radius+.05))),r=R(o-e.turn);if(Math.abs(r)>=n||s+un<t||s-un>e.y1)continue;let i=r+(r<0?-1:1)*er*c;o=e.turn+i,s<e.y1&&(s=Math.min(s,C.up))}if(!y.crown&&e>0&&s>=S-.001){let e=R(o-h(y)[0].turn);Math.abs(e)>ir&&(o-=Math.sign(e)*er*c)}let X=Math.hypot(s-C.up,R(o-C.angle)*y.radius)/(c||1);l+=((s<C.up-1e-5?-X:X)-l)*(1-Math.exp(-18*c)),d=Math.min(1,d+c/.28);let Y=d*d*(3-2*d),Z=m(y,o,s),D={position:f.position.clone().lerp(Z.position,Y),facing:f.facing+R(Z.facing-f.facing)*Y,pitch:-Math.PI/2*Y,speed:l},ee=Math.atan2(Math.cos(o),Math.sin(o));if(r){a=null;let e=y.radius+.3;return{hold:D,letGo:{position:new O(y.x+Math.cos(o)*e,s-.1,y.z+Math.sin(o)*e),facing:ee,leap:!0}}}if(d===1){f={position:D.position.clone(),facing:D.facing,pitch:D.pitch};let n=g();if(n&&(u||!y.crown&&e>0&&s>=n.y1))_(n);else if(y.crown&&e>0&&s>=S-.001)v(new O(y.x+Math.cos(o)*.12,y.top,y.z+Math.sin(o)*.12),D.facing,0,`stand`);else if(e<0&&s<=b+N+.001){let e=y.radius+.31,[n,r]=[y.x+Math.cos(o)*e,y.z+Math.sin(o)*e];v(new O(n,t(n,r),r),D.facing,0,`stand`)}}return u=!1,{hold:D,letGo:null}}}}var ur=.09,dr=.34,ei=5,ti=.1,ni=.02;function ri({solids:e}){let t=cr(e);return(n,r)=>{for(let[i,{x:a,z:o,y1:s,y2:c,long:l,way:u}]of t.entries()){let[t,d]=[n.x-a,n.z-o],f=t*u.x+d*u.z,p=t*u.z-d*u.x;if(f<-.3||f>l+.2||Math.abs(p)>dr||Math.abs(n.y-(s+(c-s)*f/l))>ur)continue;let m=r.dot(u);!e.lying.includes(i)&&(m>0&&f>l-ti||m<0&&f<ni)&&(m=0);let h=Math.max(-1,Math.min(1,-p*ei));return new O(u.x*m+u.z*h,0,u.z*m-u.x*h).clampLength(0,1)}return null}}var T=1,ii=12,ai=7;function oi(e,{across:t,down:n,spacing:r,groundAt:i,footing:a}){let o=new Float32Array(t*n*3);for(let e=0;e<n;e++)for(let n=0;n<t;n++)o.set([n*r,a(i(n*r,e*r)),e*r],(e*t+n)*3);let s=[];for(let e=0;e<n-1;e++)for(let n=0;n<t-1;n++){let r=e*t+n;s.push(r,r+t,r+1,r+1,r+t,r+t+1)}e.createCollider(I.ColliderDesc.trimesh(o,new Uint32Array(s),I.TriMeshFlags.FIX_INTERNAL_EDGES))}function si(e,[t,n,r,i,a,o,s]){let[l,u,d]=[r-t,o-a,i-n],f=Math.hypot(l,u,d),p=new Z().setFromEuler(new c(-Math.asin(u/f),Math.atan2(l,d),0,`YXZ`)),m=new O(0,1,0).applyQuaternion(p);e.createCollider(I.ColliderDesc.cuboid(s*.8,s,f/2).setTranslation((t+r)/2-m.x*s,(a+o)/2-m.y*s,(n+i)/2-m.z*s).setRotation(p))}var L=256,ci=.75;function li({lightArea:e,mood:t},n,r,i){let a=i.image,o=Math.round(L*a.height/a.width),s=document.createElement(`canvas`);[s.width,s.height]=[L,o];let c=s.getContext(`2d`,{willReadFrequently:!0});c.drawImage(a,0,0,L,o);let l=c.getImageData(0,0,L,o).data,u=new Set;n.traverse(e=>e instanceof q&&u.add(e.material));let d=t.shade.clone(),f=new S,p=e=>{u.forEach(t=>t.color?.copy(e)),r.tint(e)},m=(t,n)=>{let r=Math.min(255,Math.max(0,Math.floor((t-e.low)/e.wide*L))),i=Math.min(o-1,Math.max(0,Math.floor((1-(n-e.low)/e.deep)*o))),a=l[(i*L+r)*4]/255;return a*a*4},h=(e,n,r)=>r.lerpColors(t.shade,t.sunlit,Math.min(1,m(e,n)/ci));return{colourAt:h,lightAt:m,update(e,t,n){h(e,t,f),d.lerp(f,1-Math.exp(-5*n)),p(d)},clear:()=>p(new S(1,1,1))}}var ui=.6,di=.35,ea=.21,ta=1.45,na=1.7,ra=.25;function ia({name:e,groundAt:t},n,r,a){let o=new x,s=new S,c=0,l=i(e).filter(({id:e})=>!w(e)).map((e,r)=>{let i=n(e.id),{at:[s,c],top:l}=e;return i.position.set(s,l??t(s,c)+.004,c),i.rotation.y=r*2.4,a(s,c,i.material.color).multiplyScalar(ta),o.add(i),{find:e,thing:i}});return{parts:o,within(e,t){let n=null,r=ui;for(let t of l){let{x:i,y:a,z:o}=t.thing.position,s=Math.hypot(i-e.x,o-e.z);s>=r||Math.abs(a-e.y)>di||(n=t,r=s)}if(!n)return null;let{x:i,z:a}=n.thing.position,{along:o}=n.find,s=r>.05?Math.atan2(i-e.x,a-e.z):t;return o!==void 0&&(s=Math.abs(R(s-o))<Math.PI/2?o:o+Math.PI),{find:n.find,x:i-ea*Math.sin(s),z:a-ea*Math.cos(s),facing:s}},pickUp(e){let[{thing:t}]=l.splice(l.findIndex(t=>t.find===e),1);o.remove(t),r.take(t),c=0,dt(e.id)},update(e,t){r.holding()&&(c+=t,r.shrink(1-Math.max(0,c-na)/ra),r.tint(a(e.x,e.z,s).multiplyScalar(ta)),c>1.95&&r.empty())}}}var aa=g?9:11,oa=g?26:62,sa=5;function ca({across:e,down:t,spacing:n},r){let i=new Float32Array(e*t),{position:a,light:o}=r.geometry.attributes,s=new Y().position;for(let c=0;c<a.count;c++){s.fromBufferAttribute(a,c).applyMatrix4(r.matrixWorld);let[l,u]=[Math.round(s.x/n),Math.round(s.z/n)];l>=0&&u>=0&&l<e&&u<t&&(i[u*e+l]=o.getX(c))}return(t,r)=>i[Math.round(r/n)*e+Math.round(t/n)]}var la=({layout:e})=>(t,n)=>{let[r,i,a,o]=e.longGrass;return Math.min(1,Math.max(0,(1.08-Math.hypot((t-r)/a,(n-i)/o))/.18))};function ua(e){let t=e;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var da=.2,eo=.7,to=.9,no=.34,ro=1.2;function io({groundAt:e},t,n){let{x:r,z:i,facing:a}=t,o={x:-Math.sin(a),z:-Math.cos(a)},s={x:o.z,z:-o.x},c=(e,t=0)=>({x:r+o.x*e+s.x*t,z:i+o.z*e+s.z*t}),l=e(r,i),u=ao(n,c(0,to/2)),[d,f]=[c(2.9,1.2),c(.3)];return{gate:t,leaf:u,scratch:{...c(no),facing:a},near:e=>Math.hypot(c(no).x-e.x,c(no).z-e.z)<ro&&Math.abs(e.y-l)<.6,doorway:ct({leaf:u,glow:()=>{},x:r,z:i,aside:c(.75),arriveAt:c(1.9),eye:new O(d.x,Math.max(l,e(d.x,d.z))+.9,d.z),subject:new O(f.x,l+.4,f.z),floorAt:e,outwards:a+Math.PI})}}function ao(e,{x:t,z:n}){let r=new x;return r.position.set(t,0,n),e.matrix.premultiply(new d().makeTranslation(-t,0,-n)),e.frustumCulled=!1,r.add(e),r}var E=`varying vec2 vPlace;
varying vec4 vLight;
`,Q=`spot = (modelMatrix * vec4(position, 1.0)).xyz;
vPlace = vec2(uv.x, 1.0 / spread - uv.y) * spread;
vLight = light;
`,oo=`vLight.rgb * vLight.rgb * 4.0`;function so(e,t,n,r){let{paint:i}=e,a=`const float spread = ${n.toFixed(1)};
`,o=e=>i({uniforms:{picture:{value:e}},shared:`${E}uniform sampler2D picture;`,vertex:a+Q,fragment:`colour = texture2D(picture, vPlace).rgb * ${oo};`}),s=(e,t)=>i({uniforms:{picture:{value:e}},shared:`${E}uniform sampler2D picture;`,vertex:a+Q,fragment:`
      colour = texture2D(picture, vPlace).rgb;
      float edge = colour.g - texture2D(picture, vPlace + vec2(0.0016, -0.0028)).g;
      colour *= clamp(1.0 + edge * ${t.toFixed(1)}, 0.55, 1.6);
      colour *= ${oo};`});switch(t){case`oak`:return s(r.oak,4.5);case`birch`:return s(r.birch,.8);case`pine`:return s(r.pine,3.5);case`beech`:return s(r.beech,1.6);case`stone`:return o(r.stone);case`litter`:return o(r.litter);case`plain`:return i({shared:E,vertex:a+Q,fragment:`colour = ${oo};`});case`leaves`:return co(e,r.leaves,a);case`fresh`:return co(e,r.fresh,a);case`ground`:return lo(e,r,a);case`water`:return uo(e,a);case`pool`:return es(e,a);default:throw Error(`There is no forest surface called ${t}.`)}}function co({paint:e},t,n){return e({side:2,small:!0,alphaToCoverage:!0,uniforms:{picture:{value:t}},shared:`${E}uniform sampler2D picture;`,vertex:`${n}${Q}
      float gust = 0.6 + 0.4 * sin(time * 0.41 + spot.x * 0.09) * sin(time * 0.27 + spot.z * 0.07);
      float loose = light.a * gust;
      spot += loose * vec3(
        0.050 * sin(time * 1.3 + spot.x * 0.6 + spot.y * 0.3) + 0.014 * sin(time * 4.1 + spot.z * 5.0),
        0.016 * sin(time * 3.7 + spot.x * 4.0),
        0.040 * sin(time * 1.1 + spot.z * 0.7) + 0.014 * sin(time * 4.6 + spot.x * 5.0));
      // Low plants lean out of AJ's way.
      vec2 away = spot.xz - visitor.xz;
      float close = (1.0 - smoothstep(0.10, 0.55, length(away))) * step(abs(spot.y - visitor.y - 0.45), 0.75);
      spot.xz += normalize(away + 0.001) * close * min(1.0, light.a * 2.5) * 0.30;`,fragment:`
      vec4 leaf = texture2D(picture, vPlace, -0.4);
      if (leaf.a < 0.06) discard;
      // Far away, small gaps blur into the leaves, so thicken them to keep trees full.
      vec2 wide = fwidth(vPlace) * vec2(textureSize(picture, 0));
      float smaller = max(0.0, log2(max(wide.x, wide.y)));
      float edge = leaf.a * (1.0 + 0.22 * smaller);
      solid = clamp((edge - 0.45) / max(fwidth(edge), 0.0001) + 0.5, 0.0, 1.0);
      // Leaves right in front of the camera thin out, so a bush never hides AJ.
      solid *= smoothstep(0.8, 1.9, distance(vSpot, cameraPosition));
      // So do any between the camera and AJ.
      vec3 aj = visitor + vec3(0.0, 0.18, 0.0) - cameraPosition;
      vec3 here = vSpot - cameraPosition;
      float along = dot(here, aj) / dot(aj, aj);
      float beside = length(here - aj * along);
      solid *= 1.0 - 0.88 * (1.0 - smoothstep(0.16, 0.42, beside)) * step(0.0, along) * (1.0 - smoothstep(0.86, 1.0, along));
      if (solid < 0.02) discard;
      colour = leaf.rgb * ${oo};`})}function lo({paint:e,mood:t},n,r){return e({uniforms:{litter:{value:n.litter},moss:{value:n.moss},earth:{value:n.earth},glow:{value:n.light}},shared:`${E}uniform sampler2D litter, moss, earth, glow;`,vertex:r+Q,fragment:`
      vec2 spot = vSpot.xz;
      vec4 cover = vLight / max(dot(vLight, vec4(1.0)), 0.001);
      // Two sizes laid over each other, so the pattern never shows.
      float patches = smoothstep(0.35, 0.65, patchy(spot * 0.45));
      vec3 fallen = mix(texture2D(litter, spot / 1.6).rgb, texture2D(litter, mat2(0.8, 0.6, -0.6, 0.8) * spot / 1.8).rgb, patches);
      vec3 green = mix(texture2D(moss, spot).rgb, texture2D(moss, mat2(0.6, 0.8, -0.8, 0.6) * spot / 1.35).rgb, patches);
      vec3 soil = texture2D(earth, spot / 1.7).rgb;
      // Fallen leaves lie on top of the soil and grass, so edges look scattered and not blurred.
      float bright = dot(fallen, vec3(3.0));
      float grassy = smoothstep(0.30, 0.70, cover.x + 0.22 * (patchy(spot * 9.0) - 0.5) - 0.20 * (bright - 0.35));
      float bare = smoothstep(0.25, 0.75, cover.z + cover.w + 0.35 * (patchy(spot * 6.0) - 0.5) - 0.25 * (bright - 0.35));
      colour = mix(mix(fallen * ${t.litter}, green * ${t.moss}, grassy), soil * ${t.earth}, bare);
      colour *= mix(1.0, ${t.wet.toFixed(2)}, cover.w); // wet mud is darker
      vec3 lit = texture2D(glow, vPlace).rgb;
      colour *= lit * lit * 4.0;`})}function uo({paint:e},t){return e({transparent:!0,depthWrite:!1,shared:E,vertex:t+Q,fragment:`
      // vPlace runs across the stream, then along it.
      vec2 flow = vec2(vPlace.x * 2.6, vPlace.y * 1.5);
      float a = patchy(flow + vec2(0.0, time * 0.75)) + 0.5 * patchy(flow * 2.3 + vec2(time * 0.2, time * 1.3));
      float b = patchy(flow + vec2(0.35, time * 0.75)) + 0.5 * patchy(flow * 2.3 + vec2(0.35 + time * 0.2, time * 1.3));
      float c = patchy(flow + vec2(0.0, 0.35 + time * 0.75)) + 0.5 * patchy(flow * 2.3 + vec2(time * 0.2, 0.35 + time * 1.3));
      vec3 up = normalize(vec3((a - b) * 0.11, 1.0, (a - c) * 0.11));
      vec3 way = normalize(vSpot - cameraPosition);
      vec3 bounced = reflect(way, up);
      bounced.y = abs(bounced.y);
      float glancing = 0.04 + 0.72 * pow(1.0 - max(dot(-way, up), 0.0), 4.0);
      vec3 lit = ${oo};
      vec3 seen = farTowards(normalize(bounced * vec3(1.0, 1.4, 1.0))) * (0.22 + 0.75 * min(lit.g * 1.6, 1.0));
      vec3 deep = vec3(0.034, 0.030, 0.017) * (0.35 + lit);
      colour = mix(deep, seen, glancing);
      solid = mix(0.50, 0.97, glancing);`})}function es({paint:e,mood:t},n){let{shallow:r,deep:i}=t.pool;return e({transparent:!0,depthWrite:!1,uniforms:{rings:{value:ts}},shared:`${E}uniform vec4 rings[${ts.length}];`,vertex:n+Q,fragment:`
      vec2 spot = vSpot.xz;
      float slow = time * 0.16;
      float here = patchy(spot * 1.7 + slow) + 0.5 * patchy(spot * 4.1 - slow * 2.0);
      float east = patchy((spot + vec2(0.1, 0.0)) * 1.7 + slow) + 0.5 * patchy((spot + vec2(0.1, 0.0)) * 4.1 - slow * 2.0);
      float south = patchy((spot + vec2(0.0, 0.1)) * 1.7 + slow) + 0.5 * patchy((spot + vec2(0.0, 0.1)) * 4.1 - slow * 2.0);
      vec2 tilt = vec2(here - east, here - south) * 0.075;
      // Rings spreading from fish and paws. Each is x, z, seconds since it began, and how strong it is.
      for (int i = 0; i < ${ts.length}; i++) {
        vec2 out_ = spot - rings[i].xy;
        float far = length(out_) + 0.001;
        float age = rings[i].z;
        float wave = sin((far - age * 0.42) * 46.0) * smoothstep(0.16, 0.0, abs(far - age * 0.42)) * exp(-age * 1.5);
        tilt += out_ / far * wave * rings[i].w * 0.30;
      }
      vec3 up = normalize(vec3(tilt.x, 1.0, tilt.y));
      vec3 way = normalize(vSpot - cameraPosition);
      vec3 bounced = reflect(way, up);
      bounced.y = abs(bounced.y);
      float glancing = 0.03 + 0.80 * pow(1.0 - max(dot(-way, up), 0.0), 4.2);
      vec3 lit = ${oo};
      float under = vLight.a * 2.0;
      float murk = 1.0 - exp(-under * 2.1 / max(0.35, -way.y));
      vec3 body = mix(${r}, ${i}, smoothstep(0.15, 1.2, under)) * (0.30 + lit * 0.9);
      vec3 seen = farTowards(normalize(bounced * vec3(1.0, 1.25, 1.0))) * (0.40 + 0.60 * min(lit.g * 1.3, 1.0));
      colour = mix(body, seen, glancing);
      solid = clamp(max(murk * 0.86, glancing) * smoothstep(0.0, 0.03, under + 0.012), 0.0, 1.0);`})}var ts=Array.from({length:8},()=>new M(0,0,100,0)),ns=0;function rs(e,t,n){ts[ns].set(e,t,0,n),ns=(ns+1)%ts.length}var is=.35,as=.55,os=.72,ss=.3,cs=.1,ls=[.75,-.75,1.3,-1.3,.2,-.2],us=.14,ds={potters:.75,flees:2.7,hop:.004,hops:7,leap:.008,leaps:9.5,rocks:0,alert:-.55,shade:[.034,.05]},ec={...ds,potters:.55,hop:.022,hops:3.5,alert:-.12},tc={potters:.9,flees:2.6,hop:0,hops:0,leap:0,leaps:0,rocks:0,alert:-.16,shade:[.018,.05],darts:!0},nc={rabbit:{potters:.5,flees:3.1,hop:.03,hops:2.4,leap:.085,leaps:3.4,rocks:.22,alert:-.16,shade:[.06,.11]},squirrel:{potters:.6,flees:3.2,hop:.026,hops:2.8,leap:.07,leaps:3.8,rocks:.24,alert:-.22,shade:[.045,.11]},stoat:{potters:.7,flees:3.3,hop:.018,hops:3.2,leap:.055,leaps:4.4,rocks:.28,alert:-.3,shade:[.032,.13]},weasel:{potters:.8,flees:3.4,hop:.013,hops:4,leap:.042,leaps:5.2,rocks:.28,alert:-.32,shade:[.024,.09]},"common-frog":{potters:.42,flees:2.3,hop:.05,hops:1.8,leap:.13,leaps:2.6,rocks:.35,alert:-.14,shade:[.03,.036]},"common-lizard":tc,"palmate-newt":{...tc,potters:.2,flees:1.9,shade:[.012,.035],darts:!1},hedgehog:{potters:.34,flees:1.7,hop:.004,hops:4,leap:.01,leaps:7,rocks:.05,alert:-.18,shade:[.065,.1]},"water-vole":{...ds,potters:.5,flees:2.5,alert:-.3,shade:[.05,.09]},moorhen:{...ec,potters:.4,hop:.006,hops:4.5,shade:[.055,.09]},"slow-worm":{...tc,potters:.16,flees:1.3,alert:0,shade:[.02,.15],darts:!1},"great-crested-newt":{...tc,potters:.2,flees:1.8,shade:[.02,.07],darts:!1},"pygmy-shrew":{...ds,potters:.85,hop:.002,hops:11,shade:[.02,.035]},"brown-hare":{potters:.45,flees:3.6,hop:.03,hops:1.9,leap:.12,leaps:3,rocks:.24,alert:-.1,shade:[.075,.15]},"grass-snake":{...tc,potters:.3,flees:1.9,alert:0,shade:[.045,.26],darts:!1},"natterjack-toad":{...ds,potters:.28,flees:1.6,hop:.002,hops:5,leap:.004,leaps:8,alert:-.12,shade:[.03,.036]},nightjar:{...ec,potters:.12,hop:.004,hops:2,alert:0,shade:[.05,.1]},"sand-lizard":{...tc,shade:[.024,.07]}},rc=({id:e,kind:t})=>nc[e]??(t===`bird`?ec:ds),ic=[{sees:2.4,nervous:1.35,reacts:.3,busy:[2.6,4.6]},{sees:2.9,nervous:1.5,reacts:.24,busy:[2.3,4]},{sees:3.4,nervous:1.6,reacts:.19,busy:[2,3.3]},{sees:3.9,nervous:1.8,reacts:.145,busy:[1.6,2.8]}],ac=[1,1.7],oc=3,sc=.6,cc=1.5,lc=.2,uc=.55,dc=.5,el=2,tl=4.2,nl=1.9,rl=(e,[t,n])=>t+(n-t)*e(),$=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n;function il(e,t,n,r,i=Math.random){let a=ic[e.hard-1],o=e.kind===`moth`,s=rc(e),c=(()=>{let e=new O;for(let n=0;n<12;n++){let[n,a]=[i()*Math.PI*2,Math.sqrt(i())];if(e.set(t[0]+Math.cos(n)*a*t[2],0,t[1]+Math.sin(n)*a*t[3]),r(e.x,e.z))break}return e.y=n(e.x,e.z),e})(),l=c.clone(),u=new O,d=i()*10,f=rl(i,a.busy),p=i()*1.5,m=0,[h,g]=[i()*Math.PI*2,j(e)],_=e=>{b.mood=e,m=0},v=()=>o?.24+.1*Math.sin(d*1.7)+.05*Math.sin(d*4.3):0,y=a=>{let{position:u}=b;if(o){l.set(c.x+.3*Math.sin(d*.9),0,c.z+.3*Math.sin(d*.62+1));let[e,t]=[l.x-u.x,l.z-u.z];u.x+=e*(1-Math.exp(-3*a)),u.z+=t*(1-Math.exp(-3*a));let r=n(u.x,u.z)+(b.looking?v():v()*.55);u.y+=(r-u.y)*(1-Math.exp(-4*a)),Math.hypot(e,t)>.02&&(b.facing=$(b.facing,Math.atan2(e,t),1-Math.exp(-4*a)));return}if(b.looking){b.pitch+=(s.alert-b.pitch)*(1-Math.exp(-12*a));return}let[f,m]=[l.x-u.x,l.z-u.z],h=Math.hypot(f,m);if(p-=a,h<.03){let n=e.kind===`bird`?.45*Math.max(0,Math.sin(d*5))**3*1.6:s.darts?0:.1+.05*Math.sin(d*16);if(b.pitch+=(n-b.pitch)*(1-Math.exp(-18*a)),p<0){p=.8+i()*1.8;let[e,n]=[i()*Math.PI*2,t[2]?.15+i()*.35:0],[a,o]=[c.x+Math.cos(e)*n,c.z+Math.sin(e)*n];r(a,o)&&l.set(a,0,o)}return}b.facing=$(b.facing,Math.atan2(f,m),1-Math.exp(-14*a));let g=Math.min(h,s.potters*(s.darts?Math.max(0,Math.sign(Math.sin(d*5)))*1.6:1)*a);u.x+=f/h*g,u.z+=m/h*g,b.pitch*=Math.exp(-10*a),u.y=n(u.x,u.z)+s.hop*Math.abs(Math.sin(d*Math.PI*s.hops))},b={species:e,mood:g?`arriving`:`calm`,position:c.clone(),facing:h,pitch:0,looking:!1,alarm:0,flying:g,size:1,reacts:a.reacts,update(e,t){d+=t,m+=t;let{position:l,mood:p}=b;if(p===`arriving`){let e=Math.min(1,m/2.6),t=(1-e)**2;l.set(c.x-Math.sin(h)*5*t,c.y+v()*e+3.4*t,c.z-Math.cos(h)*5*t),b.facing=h,b.flying=o||e<1,e===1&&_(`calm`);return}if(p===`fleeing`){if(g){b.flying=!0;let e=o?2.2:3.6;l.addScaledVector(u,e*t),l.y+=(o?1.5:2.3)*Math.min(1,.4+m*1.5)*t,b.pitch+=(-.45-b.pitch)*(1-Math.exp(-8*t)),b.facing=$(b.facing,Math.atan2(u.x,u.z),1-Math.exp(-12*t)),l.y>n(l.x,l.z)+tl&&_(`gone`);return}let e=Math.atan2(u.x,u.z)+.5*Math.sin(m*7);b.facing=$(b.facing,e,1-Math.exp(-20*t));for(let e of[0,.7,-.7,1.4,-1.4]){let[i,a]=[l.x+Math.sin(b.facing+e)*s.flees*t,l.z+Math.cos(b.facing+e)*s.flees*t];if(r(i,a)){l.set(i,n(i,a)+s.leap*Math.abs(Math.sin(m*Math.PI*s.leaps)),a);break}}b.pitch=-s.rocks*Math.sin(m*2*Math.PI*s.leaps),b.size=Math.min(1,Math.max(0,(el-m)/.25)),m>el&&_(`gone`);return}if(p===`caught`){m>nl&&b.bolt(e.position);return}if(p===`gone`)return;(f-=t)<0&&(b.looking=!b.looking,f=rl(i,b.looking?ac:a.busy));let x=Math.hypot(e.position.x-l.x,e.position.z-l.z),S=Math.max(0,1-x/(a.sees*(e.loud>1?cc:1))),C=a.nervous*e.loud*S**.7*(b.looking?oc:sc)*(e.hidden?dc:1);b.alarm=Math.max(0,b.alarm+(C-(C<lc?lc:0))*t),b.alarm>=1?b.bolt(e.position):b.alarm>uc&&!o?(b.mood=`wary`,b.pitch+=(-.25-b.pitch)*(1-Math.exp(-14*t)),b.facing=$(b.facing,Math.atan2(e.position.x-l.x,e.position.z-l.z),1-Math.exp(-8*t))):(b.mood=`calm`,y(t))},bolt(e){u.set(b.position.x-e.x,0,b.position.z-e.z),u.lengthSq()<1e-4&&u.set(Math.sin(b.facing),0,Math.cos(b.facing)),u.normalize(),b.alarm=1,b.looking=!1,_(`fleeing`)},catch(){b.alarm=0,b.looking=!1,b.pitch=0,_(`caught`)}};return b}var al=.035,ol=.42,sl=.05,cl=[2.2,4.4],ll=[2.4,3.6],ul=.16,dl=2.6,eu=1.1,tu=1.9,nu=1.5,ru=.2,iu=.8;function au(e,t,{water:n,depthAt:r},i,a){let o=ic[e.hard-1],s=()=>{let e=new O(t[0],0,t[1]);for(let n=0;n<16;n++){let[n,r]=[a()*Math.PI*2,Math.sqrt(a())];if(e.set(t[0]+Math.cos(n)*r*t[2],0,t[1]+Math.sin(n)*r*t[3]),i(e.x,e.z))break}return e},c=(e,t)=>n-Math.max(al,Math.min(ol,r(e,t)-sl)),l=s(),u=new O,d=a()*10,f=1+a()*cl[1],p=0,m=1,h=s();h.y=c(h.x,h.z);let g={species:e,mood:`calm`,position:h,facing:a()*6,pitch:0,looking:!0,alarm:0,flying:!1,size:0,reacts:o.reacts,wiggle:0,update(r,_){d+=_,p+=_;let{mood:v}=g;if(v===`gone`)return;if(v===`caught`){g.wiggle=.5*Math.sin(d*9)*Math.max(0,Math.sin(d*2.6)),g.pitch=0,p>tu&&g.bolt(r.position);return}if(v===`fleeing`){g.facing=$(g.facing,Math.atan2(u.x,u.z)+.4*Math.sin(p*8),1-Math.exp(-14*_)),g.wiggle=.5*Math.sin(d*30);let[e,n]=[h.x+Math.sin(g.facing)*dl*_,h.z+Math.cos(g.facing)*dl*_];i(e,n)?[h.x,h.z]=[e,n]:u.set(t[0]-h.x+a()-.5,0,t[1]-h.z+a()-.5).normalize(),h.y+=(c(h.x,h.z)-h.y)*(1-Math.exp(-6*_)),g.size=Math.min(g.size,Math.max(0,(eu-p)/.4)),p>eu&&(g.mood=`gone`);return}g.size=Math.min(1,g.size+_/.8),(f-=_)<0&&(g.looking=!g.looking,f=g.looking?rl(a,cl):rl(a,ll)*(1.15-.12*e.hard),g.looking||rs(h.x,h.z,.35));let y=Math.hypot(r.position.x-h.x,r.position.z-h.z),b=Math.max(0,1-y/(o.sees*iu*(r.loud>1?nu:1))),x=o.nervous*r.loud*b**.7*(g.looking?.9:.6);if(g.alarm=Math.max(0,g.alarm+(x-(x<ru?ru:0))*_),g.alarm>=1)return g.bolt(r.position);let[S,C]=[l.x-h.x,l.z-h.z];if(Math.hypot(S,C)<.08)l.copy(s());else{g.facing=$(g.facing,Math.atan2(S,C),1-Math.exp(-2.2*_));let e=ul*(g.looking?1:.35)*_,[t,n]=[h.x+Math.sin(g.facing)*e,h.z+Math.cos(g.facing)*e];i(t,n)?[h.x,h.z]=[t,n]:(l.copy(s()),g.facing=$(g.facing,Math.atan2(l.x-h.x,l.z-h.z),1-Math.exp(-5*_)))}g.wiggle=.22*Math.sin(d*(g.looking?7:4.5)),m+=(Number(g.looking)-m)*(1-Math.exp(-2.6*_));let X=n-al+(c(h.x,h.z)-n+al)*m;g.pitch=Math.max(-.4,Math.min(.4,(h.y-X)*4)),h.y=X},bolt(e){g.mood===`caught`&&h.set(e.x+Math.sin(g.facing)*.3,n,e.z+Math.cos(g.facing)*.3),i(h.x,h.z)||(h.copy(s()).y=n),u.set(h.x-e.x,0,h.z-e.z).normalize(),g.alarm=1,g.looking=!0,g.mood=`fleeing`,p=0,rs(h.x,h.z,1)},catch(){g.alarm=0,g.looking=!1,g.mood=`caught`,p=0,rs(h.x,h.z,1)}};return g}var ou=[8,4,2,1],su=[9,22],cu=4.5,lu=.075,uu=.16,du=7.5,[ed,td,nd]=[`#fff3d6`,`#f0a63c`,`#e2452f`].map(e=>new S(e)),rd=1.45;function id(e,t,n,r,i=Math.random){let{layout:a,solids:o,groundAt:s,water:c}=e,l=A.filter(({area:t})=>t===e.name),d=new x,f=[],p=[],[h,g]=[function(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`);t.beginPath(),t.arc(32,32,25,0,Math.PI*2),t.fillStyle=`#fff`,t.fill(),t.lineWidth=7,t.strokeStyle=`rgb(30 22 14 / 55%)`,t.stroke();let n=new v(e);return n.colorSpace=m,n}(),new lt(1,20).rotateX(-Math.PI/2)];a.about.forEach(({many:e},t)=>{for(let n=0;n<e;n++)p.push({group:t,time:n*1.5})});let _=(e,t)=>o.trunks.every(([n,r,i])=>Math.hypot(n-e,r-t)>i+uu)&&o.boxes.every(([n,r,i,a])=>e<n-uu||e>i+uu||t<r-uu||t>a+uu),y=(t,n)=>e.depthAt(t,n)>lu&&_(t,n),b=(e,t)=>e>1.2&&t>1.2&&e<a.size[0]-1.2&&t<a.size[1]-1.2&&_(e,t)&&(s(e,t)>c||S(e,t)>c),S=(e,n)=>{let r=s(e,n),i=t.castRay(new I.Ray({x:e,y:r+.6,z:n},{x:0,y:-1,z:0}),1,!0,I.QueryFilterFlags.EXCLUDE_KINEMATIC);return i?Math.max(r,r+.6-i.timeOfImpact):r},C=e=>{let{kinds:t}=a.about[e],n=l.filter(e=>t.includes(e.kind)&&(e.hard===1||!f.some(({creature:t})=>t.species===e))),r=i()*n.reduce((e,{hard:t})=>e+ou[t-1],0);return n.find(({hard:e})=>(r-=ou[e-1])<0)??n[0]},X=(t,r)=>{let o=C(t);if(!o)return!1;let s=a.wildlife[o.id],c=s[Math.floor(i()*s.length)],l=o.kind===`fish`,p=l?au(o,c,e,y,i):il(o,c,S,b,i),{position:m}=p;if(Math.hypot(m.x-r.position.x,m.z-r.position.z)<cu||!(l?y:b)(m.x,m.z))return!1;let _=n(o.id),v=new it(new se({map:h,transparent:!0,depthTest:!1,depthWrite:!1})),x=new q(g,new u({color:`#000`,transparent:!0,opacity:.3,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return d.add(_.model,v,x),f.push({creature:p,looks:_,marker:v,shade:x,beat:i()*6,group:t}),!0},Y=e=>{d.remove(e.looks.model,e.marker,e.shade);for(let t of[e.looks.model.children[0],e.marker,e.shade])t.material.dispose();f.splice(f.indexOf(e),1),p.push({group:e.group,time:su[0]+i()*(su[1]-su[0])})},Z=(e,t,n)=>{let{creature:i,looks:a,marker:o,shade:s}=e,{position:l,facing:u,pitch:d,size:f,flying:p,species:m,alarm:h,mood:g}=i,_=m.kind===`moth`,v=m.kind===`fish`;a.model.position.copy(l),a.model.rotation.set(d,u,0,`YXZ`),a.model.scale.setScalar(Math.max(.001,f));let y=p||g===`fleeing`;j(m)&&(e.beat+=n*(_?y?46:14:60),a.open(y&&g!==`caught`),a.flap(g===`caught`?.9:_?.35+.75*Math.sin(e.beat):.15+.85*Math.sin(e.beat))),v&&a.bend(i.wiggle??0),r(l.x,l.z,a.tint).multiplyScalar(rd);let b=v?l.y:S(l.x,l.z);s.visible=!v;let x=l.y-b;s.position.set(l.x,b+.004,l.z);let[C,X]=rc(m).shade;s.scale.set(C,1,X).multiplyScalar(f*(1+x)),s.rotation.y=u,s.material.opacity=.34*Math.max(0,1-x/1.2);let Y=Math.hypot(l.x-t.position.x,l.z-t.position.z),Z=g===`calm`||g===`wary`?Math.min(1,Math.max(0,(du-Y)/1.5)):0;o.visible=Z>0,o.position.set(l.x,v?c+.22:l.y+(_?.16:.25),l.z),o.scale.setScalar(.045+.05*h+(i.looking&&!v?.022:0)),o.material.opacity=Z*(v&&i.looking?.3:.92),h<.5?o.material.color.lerpColors(ed,td,h*2):o.material.color.lerpColors(td,nd,h*2-1)};return{parts:d,creatures:()=>f.map(({creature:e})=>e),floor:S,update(e,t){for(let n of[...p])n.time-=t,n.time>0||(X(n.group,e)?p.splice(p.indexOf(n),1):n.time=.5);for(let n of[...f])n.creature.update(e,t),n.creature.mood===`gone`?Y(n):Z(n,e,t)}}}var ad=1.7,od=1,sd=4.6,cd=.2,ld=.2,ud=.2,dd=2,ef=.45,tf={still:.25,low:.04,creep:.32,walk:2.6,run:6},nf={};async function rf(e,t){let n=await new o().setMeshoptDecoder(y).loadAsync(t),r=n.parser.json.textures,i=await n.parser.getDependencies(`texture`),a=Object.fromEntries(await Promise.all(r.map(async({name:e},t)=>{let n=i[t],r=e!==`leaves`&&e!==`fresh`&&e!==`light`,a=n.image;return g&&r&&a.width>1024&&(n.image=await createImageBitmap(a,{resizeWidth:1024,resizeHeight:1024,resizeQuality:`high`}),a.close()),n.wrapS=n.wrapT=r?_:ut,n.colorSpace=e===`light`?``:m,n.anisotropy=e===`light`?1:r?8:2,n.needsUpdate=!0,[e,n]}))),s={...nf,...a};e.name===`woods`&&Object.assign(nf,a,{light:void 0}),n.scene.updateMatrixWorld(!0);let c=[];n.scene.traverse(e=>e instanceof q&&!(g&&e.name.startsWith(`extra`))&&c.push(e));let l=new Map;for(let t of c){let{name:n,userData:r}=t.material;l.has(n)||l.set(n,so(e,n,r.spread,s)),t.geometry.setAttribute(`light`,t.geometry.attributes.color),t.geometry.deleteAttribute(`color`),t.material=l.get(n),t.matrixAutoUpdate=!1,(n===`leaves`||n===`fresh`)&&(t.renderOrder=.5)}return{parts:c,ground:(e=>c.find(t=>t.name===e))(`ground`),leaves:Object.fromEntries(c.filter(({name:e})=>e===`door`||e.startsWith(`gate`)).map(e=>[e.name,e])),pictures:s}}function af({paint:e}){let t=new q(new et(60,48,24),e({side:1,depthWrite:!1,clearAir:!0,vertex:`spot = position + cameraPosition;`,fragment:`colour = farTowards(normalize(vSpot - cameraPosition));`}));return t.frustumCulled=!1,t.renderOrder=1,t}function of({layout:e,groundAt:t,footing:n,wide:r,deep:i,paint:a},{colour:o,glow:s,size:c,blinks:u}){let d=ua(5),p=g?90:160,m=[],h=[],[_,v,y,b]=e.glade;for(let e=0;e<p;e++){let a=e%3==0,o=d()*Math.PI*2,s=Math.sqrt(d())*1.2,c=a?_+Math.cos(o)*y*s:2+d()*(r-4),l=a?v+Math.sin(o)*b*s:2+d()*(i-4);m.push(c,n(t(c,l))+.35+d()*1.3,l),h.push(d()*100,.6+d()*.8)}let x=new f;x.setAttribute(`position`,new l(new Float32Array(m),3)),x.setAttribute(`uv`,new l(new Float32Array(h),2));let S=new X(x,a({transparent:!0,depthWrite:!1,blending:2,clearAir:!0,shared:`varying float vGlow;`,vertex:`
      float t = time * uv.y + uv.x;
      spot = position + vec3(0.7 * sin(t * 0.31) + 0.25 * sin(t * 0.83), 0.22 * sin(t * 0.47) + 0.08 * sin(t * 1.3), 0.7 * cos(t * 0.27) + 0.25 * cos(t * 0.71));
      vGlow = ${u?`smoothstep(0.15, 0.9, sin(t * 0.9))`:`(0.6 + 0.4 * sin(t * 2.1)) * ${s.toFixed(2)}`};
      gl_PointSize = projectionMatrix[1][1] * ${c.toFixed(3)} * pixels / max(0.4, distance(spot, cameraPosition));`,uniforms:{pixels:{value:500}},fragment:`
      float out_ = length(gl_PointCoord - 0.5) * 2.0;
      float glow = (0.35 * pow(max(0.0, 1.0 - out_), 2.0) + 1.6 * smoothstep(0.22, 0.08, out_)) * vGlow;
      colour = ${o} * glow;
      solid = min(1.0, glow);`})),C=S.material;return C.vertexShader=`uniform float pixels;
${C.vertexShader}`,S.onBeforeRender=e=>{C.uniforms.pixels.value=e.domElement.height/2},S.frustumCulled=!1,S}var sf=g?10:24,cf=2.6,lf=.55,uf=8;function df({layout:e,groundAt:t,wide:n,deep:r,paint:i},a,o){let[s,c,u]=e.sun.from,d=new O(s,c*e.sun.steeper,u).normalize(),p=ua(23),m=[];for(let e=0;e<6e3&&m.length<sf;e++){let[e,t]=[2+p()*(n-4),2+p()*(r-4)];o(e,t)>lf&&m.every(([n,r])=>Math.hypot(e-n,t-r)>cf)&&m.push([e,t])}let h=[],g=[],_=[],v=[];for(let[e,n]of m){let r=h.length/3,[i,a]=[.35+p()*.75,p()];for(let[r,o]of[[-1,0],[1,0],[-1,1],[1,1]])h.push(e,t(e,n),n),g.push(r,o),_.push(i,a);v.push(...[0,1,2,1,3,2].map(e=>r+e))}let y=new f;y.setAttribute(`position`,new l(new Float32Array(h),3)),y.setAttribute(`uv`,new l(new Float32Array(g),2)),y.setAttribute(`habit`,new l(new Float32Array(_),2)),y.setIndex(v);let b=`vec3(${d.toArray().map(e=>e.toFixed(4)).join(`, `)})`,x=i({side:2,transparent:!0,depthWrite:!1,blending:2,clearAir:!0,shared:`varying vec2 vPlace;
varying float vStrength;
varying float vLuck;`,vertex:`
      // Always turned to face the camera, but only about the way the light travels.
      vec3 middle = position + ${b} * uv.y * ${uf.toFixed(1)};
      vec3 side = normalize(cross(${b}, cameraPosition - middle));
      spot = middle + side * uv.x * habit.x * (1.0 - 0.35 * uv.y);
      vPlace = uv;
      vLuck = habit.y;
      float far = distance(cameraPosition, middle);
      // Strongest when looking towards the sun, and gone before the camera walks into one.
      float facing = 0.5 + 0.5 * dot(normalize(middle - cameraPosition), ${b});
      vStrength = (0.25 + 1.0 * facing * facing) * smoothstep(1.2, 4.0, far) * (1.0 - smoothstep(20.0, 30.0, far))
        * (0.75 + 0.25 * sin(time * 0.35 + habit.y * 40.0));`,fragment:`
      float edge = 1.0 - abs(vPlace.x);
      float streaks = 0.55 + 0.45 * patchy(vec2(vPlace.x * 4.0 + vLuck * 90.0, time * 0.06));
      float glow = edge * edge * (3.0 - 2.0 * edge) * streaks * smoothstep(0.0, 0.12, vPlace.y) * (1.0 - smoothstep(0.35, 1.0, vPlace.y));
      colour = ${a};
      solid = glow * vStrength * 0.34;`});x.vertexShader=`attribute vec2 habit;
${x.vertexShader}`;let S=new q(y,x);return S.frustumCulled=!1,S.renderOrder=2,S}function ep({layout:e},{position:t,matrixWorld:n}){let[r,i,a]=[1/0,0,0];for(let n of e.flowing)for(let e=1;e<n.length;e++){let[[o,s],[c,l]]=[n[e-1],n[e]],[u,d]=[c-o,l-s],f=Math.min(1,Math.max(0,((t.x-o)*u+(t.z-s)*d)/(u*u+d*d))),[p,m]=[o+u*f-t.x,s+d*f-t.z];Math.hypot(p,m)<r&&([r,i,a]=[Math.hypot(p,m),p,m])}let[o,,s]=n.elements;return{far:r,side:r>.01?(i*o+a*s)/r:0}}var tp=.13,np=.05,rp=.16;function ip({groundAt:e,footing:t}){let n=(n,r)=>t(e(n,r)),r=0,i=0,a=0;return{reset:()=>r=i=a=0,update(e,t,o,s,c){let l=o===null?1/0:e.y-o,u=s&&l<rp,d=u&&Math.abs(o-n(e.x,e.z))<.02,[f,p]=[Math.sin(t),Math.cos(t)],m=(t,r)=>n(e.x+f*t+p*r,e.z+p*t-f*r),h={sink:u?l:0,pitch:d?Math.atan2(m(-.13,0)-m(tp,0),2*tp):0,roll:d?Math.atan2(m(0,np)-m(0,-.05),2*np):0},g=1-Math.exp(-14*c);return r+=(h.sink-r)*(u?1-Math.exp(-30*c):g),i+=(h.pitch-i)*g,a+=(h.roll-a)*g,{sink:r,pitch:i,roll:a}}}}var ap=3.3,op=.7,sp=.7,cp=1.6,lp=.55,up=.03,dp={distance:2.1,curtains:!1},em=2.4,tm=.32,nm=e?`If you spot something on the ground, stand by it and press F. There are hints`:`If you spot something on the ground, stand by it and tap Pick up. There are hints`,rm=13,im={woods:`Back to the forest`,pool:`Follow the stream`,heath:`Climb to the heath`},am={middle:`#fff3d6`,edge:`#d9a45b`},om=.9;async function sm(e,t){let{renderer:n,cat:r,controls:o,sounds:c}=t,u=await an(e),{layout:d,groundAt:m,mood:_}=u,[v,y,x,S]=await Promise.all([k(),rf(u,rn[e].url),st(e),ot(e)]),{world:X}=v;(function(e,t){let{solids:n,layout:r,wide:i,deep:a}=t;oi(e,t);for(let[t,i,a,o=ai]of[...n.trunks,...r.door?.roots??[]])e.createCollider(I.ColliderDesc.cylinder((o+1)/2,a).setTranslation(t,(o-1)/2,i));for(let[t,r,i,a,o]of n.stones){let n=[];for(let e=0;e<12;e++){let[s,c]=[Math.cos(e*Math.PI/6),Math.sin(e*Math.PI/6)];n.push(t+s*i,o-1,r+c*a,t+s*i,o-.12,r+c*a,t+s*i*.72,o,r+c*a*.72)}e.createCollider(I.ColliderDesc.convexHull(new Float32Array(n)))}for(let t of[...n.boughs,...n.ramps])si(e,t);for(let[t,r,i,a,o,s]of n.boxes)e.createCollider(I.ColliderDesc.cuboid((i-t)/2,(s-o)/2,(a-r)/2).setTranslation((t+i)/2,(o+s)/2,(r+a)/2));for(let[t,n,r,o]of[[i/2,T/2,i/2,T/2],[i/2,a-T/2,i/2,T/2],[T/2,a/2,T/2,a/2],[i-T/2,a/2,T/2,a/2]])e.createCollider(I.ColliderDesc.cuboid(r,ii/2,o).setTranslation(t,ii/2-1,n).setCollisionGroups(re))})(X,u),X.step();let te=function(e,t,n){let{groundAt:r,wide:i,deep:a,lightArea:o,paint:c,solids:u,mood:{grass:d}}=e,p=(e,t)=>u.boxes.some(([n,r,i,a])=>e>n-.05&&e<i+.05&&t>r-.05&&t<a+.05),m=la(e),h=ca(e,t),_=ua(11),v=function(e){let t=[],n=[],r=[];for(let i=0;i<aa;i++){let i=e()*Math.PI*2,[a,o]=[(e()-.5)*.15,(e()-.5)*.15],[s,c]=[Math.cos(i),Math.sin(i)],l=.6+.4*e(),u=.02+.1*e(),d=.0018+.0016*e(),f=e(),p=t.length/3;for(let[e,r]of[[0,1],[.5,.8],[1,0]]){let i=u*e*e;for(let u of r?[-1,1]:[0])t.push(a+s*d*r*u-c*i,l*e*(1-.12*e),o+c*d*r*u+s*i),n.push(f,e)}r.push(...[0,1,2,1,3,2,2,3,4].map(e=>p+e))}let i=new f;return i.setAttribute(`position`,new l(new Float32Array(t),3)),i.setAttribute(`uv`,new l(new Float32Array(n),2)),i.setIndex(r),i}(_),y=c({side:2,small:!0,uniforms:{glow:{value:n}},shared:`varying vec3 vBlade;
uniform sampler2D glow;`,vertex:`
      vec4 root = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
      spot = (instanceMatrix * vec4(position, 1.0)).xyz;
      float up = spot.y - root.y;
      float free = uv.y * uv.y;
      float gust = 0.55 + 0.45 * sin(time * 0.5 + root.x * 0.35) * sin(time * 0.33 + root.z * 0.3);
      spot.xz += up * free * gust * vec2(0.24 * sin(time * 1.5 + root.x * 0.9 + root.z * 0.4), 0.16 * sin(time * 1.9 + root.z * 1.1));
      // Lean away from AJ.
      vec2 away = root.xz - visitor.xz;
      float near = (1.0 - smoothstep(0.08, 0.42, length(away))) * step(abs(visitor.y - root.y), 0.4);
      spot.xz += normalize(away + 0.001) * near * up * 0.9;
      spot.y -= near * up * 0.55;
      // Shrink into the ground far off, where blades would only flicker.
      spot.y -= up * smoothstep(${g?`7.0, 12.0`:`13.0, 21.0`}, distance(cameraPosition, root.xyz));
      vec2 place = vec2((root.x - ${o.low.toFixed(1)}) / ${o.wide.toFixed(1)}, 1.0 - (root.z - ${o.low.toFixed(1)}) / ${o.deep.toFixed(1)});
      vec3 lit = textureLod(glow, place, 1.0).rgb;
      lit = lit * lit * 4.0;
      float tall = instanceKind.x, tone = instanceKind.y;
      vec3 green = mix(${d.root}, ${d.tip}, uv.y);
      // Heath grass is part straw, in drifts, and each blade differs a little.
      float straw = smoothstep(0.35, 0.80, patchy(root.xz * 0.8) * 0.7 + uv.x * 0.45);
      green = mix(green, ${d.straw} * (0.45 + 0.75 * uv.y), straw * ${d.strawy.toFixed(2)}) * (0.75 + 0.5 * uv.x);
      vec3 gold = mix(${d.longRoot}, ${d.longTip}, uv.y);
      // Darker near the roots, where the blades shade each other.
      vBlade = mix(green, gold, tall) * tone * (0.45 + 0.75 * uv.y) * (lit * 1.25 + 0.02);`,fragment:`colour = vBlade;`});y.vertexShader=`attribute vec2 instanceKind;
${y.vertexShader}`;let b=[],x=new Y;for(let e=0;e<i;e+=sa)for(let t=0;t<a;t+=sa){let n=[],i=[];for(let a=0;a<25*oa;a++){let a=e+_()*sa,o=t+_()*sa,[s,c,l,u]=[_(),_(),_(),_()],d=h(a,o);if(d<.25||s>d*1.05||p(a,o))continue;let f=m(a,o),g=(.055+.065*l)*(1+.5*d)*(1-f)+(.34+.2*l)*f;x.position.set(a,r(a,o)-.01,o),x.rotation.y=c*Math.PI*2,x.scale.set(1+f*.9,g,1+f*.9),x.updateMatrix(),n.push(x.matrix.clone()),i.push(f*(.65+.35*u),.75+.5*u)}if(!n.length)continue;let a=v.clone();a.setAttribute(`instanceKind`,new C(new Float32Array(i),2));let o=new s(a,y,n.length);n.forEach((e,t)=>o.setMatrixAt(t,e)),o.computeBoundingSphere(),b.push(o)}return{parts:b,part(e,t,n){tn.value.set(e,t,n)}}}(u,y.ground,y.pictures.light),R=new ie,se=Object.values(y.leaves);R.add(af(u),...y.parts.filter(e=>!se.includes(e)),...te.parts),_.motes&&R.add(of(u,_.motes));let j=d.door&&cm(u,d.door,y.leaves.door),et=d.gates.filter(({to:e})=>y.leaves[`gate-${e}`]).map(e=>io(u,e,y.leaves[`gate-${e.to}`]));j&&R.add(j.leaf,j.light.parts),R.add(...et.map(({leaf:e})=>e));let M=new Map(et.map(({gate:e,doorway:t})=>[e.to,t]));j&&M.set(`home`,j.doorway);let q=j?`home`:et[0].gate.to,it=j?.aside??et[0].scratch,P=nt(X,{x:it.x,z:it.z,y:m(it.x,it.z)+.05}),F=le(X,P.collider,P.pose(1).position,n.domElement,dp),w=li(u,r.model,r.collar,y.pictures.light);_.shafts&&R.add(df(u,_.shafts,w.lightAt));let ct=ip(u),lt=ri(u),A=function(e,t,n,r,i,a){let o=la(e),s=id(e,t,r,i,a),c=null,l=null,u=0,d=null,f=new I.Ball(.12),m=function(e,t){let n=0,r=!1,i=new O,a=new O,o=new Z,s=new I.Ball(us);return{start(n,o){a.copy(n).y+=cs;let c=0;for(let r of ls){let a=new O(Math.sin(o+r),ss/os,Math.cos(o+r)),l={x:n.x,y:n.y+.2,z:n.z},u=e.castShape(l,{x:0,y:0,z:0,w:1},a,s,0,os,!0,void 0,void 0,t)?.time_of_impact??os;u<=c+.02||(c=u,i.set(l.x,l.y-.1,l.z).addScaledVector(a,u))}r=c>.3},stop(){r=!1},film(e,t){if((n=Math.min(1,Math.max(0,n+(r?t/is:-t/as))))===0)return;let s=n*n*(3-2*n);o.copy(e.quaternion);let c=e.position.clone();e.position.copy(i),e.lookAt(a),e.quaternion.slerpQuaternions(o,e.quaternion.clone(),s),e.position.lerpVectors(c,i,s),e.position.y+=.35*Math.sin(Math.PI*s)}}}(t,n),h=(e,t)=>Math.atan2(t.x-e.x,t.z-e.z),g=(e,r)=>{let i={x:e.x,y:e.y+.3,z:e.z},a={x:r.x-e.x,y:0,z:r.z-e.z};return!t.castShape(i,{x:0,y:0,z:0,w:1},a,f,0,1,!0,void 0,void 0,n)};return{parts:s.parts,creatures:s.creatures,film:m.film,label:()=>c&&!l&&u<=0?`Pounce`:null,press(t){if(!c||l||u>0)return;let n=h(t,c.position),r=Math.max(0,Math.hypot(c.position.x-t.x,c.position.z-t.z)-cd),i=Math.max(ld,r/sd),a=new O(t.x+Math.sin(n)*r,0,t.z+Math.cos(n)*r);a.y=s.floor(a.x,a.z),c.species.kind===`fish`&&(a.y=Math.max(e.footing(e.groundAt(a.x,a.z)),a.y)),l={from:t.clone(),to:a,facing:n,time:0,long:i,prey:c,won:r/sd<c.reacts*(c.looking&&c.species.kind!==`fish`?.8:1)},c=null},busy:()=>l!==null||u>0,update(t,n,r,i){let{speed:a,low:f,free:_}=r,v={position:t,loud:l?0:f?a>.1?tf.creep:tf.low:a>2.2?tf.run:a>.1?tf.walk*Math.min(1,a/1.8):tf.still,hidden:f&&o(t.x,t.z)>.5};if(s.update(v,i),u=Math.max(0,u-i),d&&((d.mood!==`caught`||u<.1)&&m.stop(),d.mood===`caught`?(d.position.set(t.x+Math.sin(n)*.27,Math.max(t.y+.004,d.species.kind===`fish`?e.water+.03:-100),t.z+Math.cos(n)*.27),d.facing=n+2.2):d=null),l){let{from:t,to:r,long:a,won:o}=l,s=l.prey,c=l.time;l.time+=i;let f=Math.min(1,l.time/a);!o&&c<s.reacts&&l.time>=s.reacts&&s.mood!==`fleeing`&&s.bolt(t);let h=t.clone().lerp(r,f);h.y+=ud*Math.sin(Math.PI*f);let g={position:h,facing:n+Math.atan2(Math.sin(l.facing-n),Math.cos(l.facing-n))*Math.min(1,f*4),height:.4*Math.sin(Math.PI*f),movement:{speed:0,rise:3*Math.cos(Math.PI*f),grounded:!1}};if(f<1)return{flying:g,landed:null};l=null;let _=e.depthAt(r.x,r.z)>.02;if(_&&rs(r.x,r.z,1),o&&s.mood!==`fleeing`&&s.mood!==`gone`){s.catch(),d=s,u=dd,m.start(new O(r.x+Math.sin(n)*.2,r.y,r.z+Math.cos(n)*.2),n);let{species:e}=s,t=ce(e.id),{name:i,colour:a}=p(e);ne({title:e.name,tag:i,colour:a,words:t?`New in your collection! See it on the TV in the lounge.`:s.species.kind===`fish`?`Caught again, and back it goes.`:`Caught again, and off it goes.`}),t&&tt()}else s.mood!==`gone`&&s.mood!==`fleeing`&&s.bolt(t),u=ef;return{flying:null,landed:{...g,position:r},splash:_}}if(c=null,!_||u>0)return{flying:null,landed:null};let y=ad;for(let e of s.creatures()){if(e.mood!==`calm`&&e.mood!==`wary`||e.species.kind===`fish`&&e.looking)continue;let r=Math.hypot(e.position.x-t.x,e.position.z-t.z),i=h(t,e.position)-n;r>y||!(Math.abs(Math.atan2(Math.sin(i),Math.cos(i)))<od)||Math.abs(e.position.y-t.y)>.8||!g(t,e.position)||(y=r,c=e)}return{flying:null,landed:null}}}}(u,X,P.collider,x,w.colourAt),ut=ia(u,S,r.mouth,w.colourAt),dt=i(e).length;R.add(A.parts,ut.parts);let z=()=>M.get(q),B=0,nn=!1,V=null,H=1/0,U=lr(u),W=null,on=new O,G=null,sn=(e,n,r,i)=>({activity:`scratch`,label:n,...r,lasts:i,then(){let{position:n,facing:r}=P.pose(1);q=e,t.prepare(e),z().leave(n,r)}}),K=rt({offerAt(t,n){if(U.inCrown(t))return{activity:`nap`,label:`Have a nap`,x:t.x,z:t.z,facing:n};if(j?.near(t))return sn(`home`,`Go home`,j.scratch,1.5);let r=et.find(e=>e.near(t));return r?sn(r.gate.to,e===`woods`?im[r.gate.to]:`Back to the forest`,r.scratch,.9):null},closeEnough:({activity:e,x:t,z:n},r)=>e===`nap`||e===`take`&&Math.hypot(t-r.x,n-r.z)<.12}),N=ae,J=0,cn=()=>{if(W)return;if(A.busy())return o.takeJump(),J=0,P.step(new O,!1);let e=o.takeJump();e&&K.stop();let{position:t,facing:n}=P.pose(1),r=K.steer(t);if(r)return P.step(r.direction,!1,r.facing);if(G){if(!P.movement().grounded)return P.step(G,!1,void 0,em);G=null}let i=F.direction(o.forward(),o.side()),{grounded:a}=P.movement();if(U.tryHold(t,n,i,a,.016666666666666666)){K.stop();return}let s=a&&i.length()===0&&function(e,t,n,r){let i=D(e,t,n);return i!==null&&n.y-i<da?null:new O(Math.sin(r)*eo,0,Math.cos(r)*eo)}(X,P.collider,t,n)||a&&lt(t,i)||i,c=o.creep();J=s.length()>.8&&!c?J+ue:0;let l=c?op:J>sp?ap:ae;N=l<N?l:Math.min(l,N+cp*ue);let d=t.y<u.water-up?lp:1;P.step(s,e,void 0,N*d)};Object.values(y.pictures).forEach(e=>n.initTexture(e)),await n.compileAsync(R,F.camera);let ln=e=>{let t=U.update(o.forward(),o.side(),o.takeJump(),e),{letGo:n}=t;W=n?null:t.hold,n&&(P.place(n.position,n.facing),J=0,n.leap&&(G=new O(Math.sin(n.facing),0,Math.cos(n.facing)),P.step(G,!0,n.facing,em)))};return{scene:R,view:F,arrive(e){de(R,r),q=M.has(e)?e:q,z().arrive(),ct.reset(),B=0,o.allowCreep(!0)},label:()=>z().busy()?null:U.climbing()?U.label():A.label()??(A.busy()?null:K.label()),press(){U.climbing()?U.press():z().busy()||A.busy()||(A.label()?(K.stop(),A.press(P.pose(1).position)):K.press())},pickUp(){let{position:e,facing:t}=P.pose(1);if(U.climbing()||z().busy()||A.busy()||r.mouth.holding()||!P.movement().grounded||K.now()?.activity===`take`)return;let n=ut.within(e,t);V=n?.find??null;let{x:i,z:a}=n??e;K.begin({activity:`take`,label:``,x:i,z:a,facing:n?.facing??t})},update(n){en.value=(en.value+n)%3600,function(e){for(let t of ts)t.z=Math.min(100,t.z+e)}(n),j?.light.update(n);let i=null;for(let e of M.values())i=e.update(n)??i;U.climbing()&&ln(n);let s=P.pose(v.update(n,cn)),l=!i&&!W&&o.creep()&&P.movement().grounded;B=Math.abs(B-Number(l))<.01?Number(l):B+(Number(l)-B)*(1-Math.exp(-7*n));let d=!i&&!W&&P.movement().grounded&&!K.now(),{flying:f,landed:p,splash:m}=A.update(s.position,s.facing,{speed:P.movement().speed,low:l,free:d},n);p&&P.place(p.position,p.facing);let{position:g,facing:_}=i??W??f??p??s,y=i?.movement??f?.movement??(W?{speed:W.speed,rise:0,grounded:!0}:{...P.movement(),low:B}),[x,S]=i?[0,0]:[o.forward(),o.side()];i&&o.takeJump();let C=W?null:i?g.y:D(X,P.collider,g),{sink:Y,pitch:Z,roll:O}=ct.update(g,_,C,y.grounded,n),re=W?W.pitch:Z;r.model.position.copy(g).y-=Y,r.model.rotation.set(re,_,O,`YXZ`);let ie=C!==null&&u.groundAt(g.x,g.z)<C-.02&&C<u.water;r.shadow.update(r.model.position,_,ie?null:C,{pitch:re,roll:O}),i?.through||w.update(g.x,g.z,n),te.part(g.x,g.y,g.z),i||K.update(g,_,y.grounded&&!W,x!==0||S!==0,n);let ae=W?{activity:`cling`}:i?void 0:K.now(),k=r.motion.update(y,i||W?0:f?f.height:oe(X,P.collider),n,ae);if(k.taken&&V){ut.pickUp(V);let{name:t,colour:n}=h(V),r=b(e);ne({title:V.name,tag:t,colour:n,words:r===dt?`That's all ${r}! See them ${a[e]}.`:`${r} of ${dt} found. It's waiting ${a[e]}.`}),tt(),V=null,H=1/0}ut.update(g,n),!i&&U.canClimbFrom(g)&&ee(`climb`),(H-=n)<0&&(ne({title:`${dt} things are hidden here`,words:`${nm} ${a[e]}.`,lasts:9}),H=1/0),m&&c.splash(1),k.scratches&&c.scratch(),i?.creaks&&c.creak(),c.update({position:g,steps:k.steps,landing:k.landing,purring:k.napping,car:{near:0,side:0},floor:`soft`,water:ep(u,F.camera)},n),i?.out&&(P.place(g.clone(),_),F.startBehind(g,_),ee(e===`woods`?`hunt`:`fish`),!nn&&!b(e)&&(H=rm),nn=!0),F.closeIn(B),on.copy(r.model.position),W&&(F.stayBehind(_,n),on.x-=Math.sin(_)*tm,on.z-=Math.cos(_)*tm),F.update(on,W?0:x,W?0:S,n),A.film(F.camera,n);for(let e of M.values())e.film(F.camera,n);i?.through&&(w.clear(),r.mouth.empty(),H=1/0,at(),o.allowCreep(!1),t.leave(q))}}}function cm({groundAt:e},{x:t,z:n,wide:r,top:i,lowTop:a,slopeFrom:o},s){let c={x:t+1.15,z:n+1},l=e(t,n),u=ao(s,{x:t,z:n-r/2+.004}),d=te({wide:r,top:i,lowTop:a,slopeFrom:o},am,0);d.parts.position.set(t-.013,l,n-r/2);let f={x:t+.3,z:n+r/2-.17,facing:-Math.PI/2};return{aside:c,leaf:u,light:d,scratch:f,near:({x:e,y:n,z:r})=>e>t+.1&&n<l+.3&&Math.hypot(f.x-e,f.z-r)<om,doorway:ct({leaf:u,glow:d.glow,x:t,z:n,aside:c,arriveAt:{x:t+2.6,z:n+.45},eye:new O(t+2.9,l+.85,n+1.5),subject:new O(t+.5,l+.42,n+.1),floorAt:e})}}export{sm as createOutdoors};