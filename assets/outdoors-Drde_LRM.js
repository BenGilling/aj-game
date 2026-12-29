import{$ as o,A as ut,B as dt,C as en,D as i,E as a,F as e,G as s,H as c,I as l,J as u,K as d,L as f,M as p,N as m,O as h,P as g,Q as _,R as v,S as y,T as b,U as x,V,W as C,X,Y,Z,_ as D,a as ee,at as O,b as k,c as te,ct as A,d as ne,et as j,f as re,g as M,h as ie,i as N,it as P,j as ae,k as oe,l as se,m as ce,n as le,nt,o as de,ot as F,p as et,q as tt,r as ue,rt as I,s as rt,st as L,t as R,tt as it,u as at,v as ot,w,x as st,y as ct,z as lt}from"./index-U5XG4UEp.js";var t=new URL(`forest-BGgwLOxd.glb`,import.meta.url).href,n=new URL(`heath-CJ2YhB4A.glb`,import.meta.url).href,r=new URL(`pool-CQR4Aeto.glb`,import.meta.url).href,tn={value:0},nn={value:new L(0,-10,0)},B=({haze:e,sky:t,thick:n,exposure:r},i)=>`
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
`,S=`
  float speck(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float patchy(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(speck(i), speck(i + vec2(1, 0)), f.x), mix(speck(i + vec2(0, 1)), speck(i + vec2(1, 1)), f.x), f.y);
  }
`,rn=.185;function H(e,t,{spacing:n,across:r,millimetres:i},a,o){let[s,c]=t.size,l=i.length/r,u=t.water??-100,d=(e,t)=>i[Math.min(l-1,Math.max(0,t))*r+Math.min(r-1,Math.max(0,e))]/1e3,f=(e,t)=>{let r=Math.floor(e/n),i=Math.floor(t/n),a=e/n-r,o=t/n-i,[s,c,l,u]=[d(r,i),d(r+1,i),d(r,i+1),d(r+1,i+1)];return a+o<1?s+(c-s)*a+(l-s)*o:u+(l-u)*(1-a)+(c-u)*(1-o)};return{name:e,layout:t,solids:a,mood:o,wide:s,deep:c,spacing:n,across:r,down:l,water:u,groundAt:f,footing:e=>Math.max(e,u-rn),depthAt:(e,t)=>Math.max(0,u-f(e,t)),lightArea:{low:-2,wide:s+4,deep:c+4},...function(e,t){let n=new L(...t).normalize(),r=B(e,n);return{paint:({uniforms:t={},shared:n=``,vertex:i,fragment:a,clearAir:o,small:s,...c})=>new I({...c,uniforms:{time:tn,visitor:nn,...t},vertexShader:`
      attribute vec4 light;
      uniform float time;
      uniform vec3 visitor;
      varying vec3 vSpot;
      ${n}
      ${S}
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
      ${S}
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
      }`}),sun:n}}(o,t.sun.from)}}var U=`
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
`,W=(e,t)=>U.replace(`DARK_FAR`,e.toFixed(2)).replace(`DARK_NEAR`,t.toFixed(2)),G={woods:{haze:`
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
  }`,far:W(.88,.58),thick:[.0165,1.8],exposure:2.1,shade:new x(.4,.37,.42),sunlit:new x(1.18,.9,.62),shafts:`vec3(0.50, 0.35, 0.19)`,motes:{colour:`vec3(0.95, 0.85, 0.28)`,glow:1,size:.075,blinks:!0},grass:{root:`vec3(0.052, 0.082, 0.020)`,tip:`vec3(0.135, 0.165, 0.046)`,straw:`vec3(0.230, 0.180, 0.080)`,strawy:.75,longRoot:`vec3(0.085, 0.100, 0.026)`,longTip:`vec3(0.360, 0.270, 0.095)`},moss:`vec3(1.0)`,earth:`vec3(1.0)`,litter:`vec3(1.0)`,wet:.42,pool:null},pool:{haze:`
  vec3 hazeTowards(vec3 way) {
    float sunny = 0.5 + 0.5 * dot(normalize(way.xz + 1e-5), normalize(SUN.xz));
    return mix(vec3(0.230, 0.300, 0.300), vec3(0.62, 0.60, 0.46), smoothstep(0.45, 1.0, sunny));
  }`,sky:`
  vec3 skyTowards(vec3 way) {
    vec3 sky = mix(hazeTowards(way), vec3(0.260, 0.370, 0.450), smoothstep(0.05, 0.8, way.y));
    float near = max(dot(way, SUN), 0.0);
    return sky + vec3(1.0, 0.88, 0.62) * (0.35 * pow(near, 10.0) + 0.9 * pow(near, 260.0));
  }`,far:W(.94,.66),thick:[.02,1.55],exposure:1.95,shade:new x(.5,.56,.56),sunlit:new x(1.12,1.04,.86),shafts:`vec3(0.44, 0.42, 0.32)`,motes:{colour:`vec3(0.90, 0.92, 0.80)`,glow:.35,size:.035,blinks:!1},grass:{root:`vec3(0.040, 0.085, 0.026)`,tip:`vec3(0.120, 0.205, 0.060)`,straw:`vec3(0.180, 0.190, 0.080)`,strawy:.25,longRoot:`vec3(0.045, 0.090, 0.030)`,longTip:`vec3(0.200, 0.265, 0.095)`},moss:`vec3(0.86, 1.12, 0.92)`,earth:`vec3(1.75, 1.75, 1.72)`,litter:`vec3(1.18, 1.02, 0.86)`,wet:.95,pool:{shallow:`vec3(0.150, 0.330, 0.270)`,deep:`vec3(0.012, 0.115, 0.110)`}},heath:{haze:`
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
  }`,thick:[.0085,1.6],exposure:1.9,shade:new x(.62,.64,.72),sunlit:new x(1.3,1.12,.88),shafts:null,motes:{colour:`vec3(1.0, 0.92, 0.72)`,glow:.32,size:.03,blinks:!1},grass:{root:`vec3(0.070, 0.078, 0.026)`,tip:`vec3(0.215, 0.205, 0.075)`,straw:`vec3(0.340, 0.250, 0.110)`,strawy:.95,longRoot:`vec3(0.100, 0.095, 0.034)`,longTip:`vec3(0.420, 0.300, 0.125)`},moss:`vec3(1.10, 1.0, 0.86)`,earth:`vec3(2.35, 1.90, 1.38)`,litter:`vec3(1.05, 0.98, 0.92)`,wet:.45,pool:{shallow:`vec3(0.085, 0.060, 0.030)`,deep:`vec3(0.020, 0.018, 0.014)`}}},an={woods:{url:t,way:`Back to the forest`,shape:()=>Promise.all([R(()=>import(`./layout-CDTF5fhq.js`),[],import.meta.url),R(()=>import(`./heights-B7D2fv9F.js`),[],import.meta.url),R(()=>import(`./solids-b4SSFQTq.js`),[],import.meta.url)])},pool:{url:r,way:`Follow the stream`,shape:()=>Promise.all([R(()=>import(`./layout-Df8olcDc.js`),[],import.meta.url),R(()=>import(`./heights-C0GksM-z.js`),[],import.meta.url),R(()=>import(`./solids-Dxnr664B.js`),[],import.meta.url)])},heath:{url:n,way:`Climb to the heath`,shape:()=>Promise.all([R(()=>import(`./layout-C0CvmR0K.js`),[],import.meta.url),R(()=>import(`./heights-Dg5eWXQK.js`),[],import.meta.url),R(()=>import(`./solids-BDJIPuhe.js`),[],import.meta.url)])}};async function on(e){let[t,n,r]=await an[e].shape();return H(e,t.default,n.default,r.default,G[e])}var sn=.36,K=1.1,cn=.22,q=.75,J=.34,T=.85,ln=1,un=.55,dn=.27,er=.13,tr=2.2,nr=.42,rr=.16,ir=[-.35,.45],ar=1.6,or=.42,sr=.3,cr=.012,lr=e=>e.boughs.map(([e,t,n,r,i,a,o])=>{let s=Math.hypot(n-e,r-t);return{x:e,z:t,y1:i,y2:a,half:o,long:s,way:new L((n-e)/s,0,(r-t)/s)}});function ur({solids:e,groundAt:t}){let n=lr(e);function r(t){return e.climbing.find(({x:e,z:n,top:r,crown:i})=>i&&Math.abs(t.y-r)<.12&&Math.hypot(t.x-e,t.z-n)<.75)??null}function i(e,n){let r=Math.max(0,(n-t(e.x,e.z))/.2),i=Math.min(e.girth.length-2,Math.floor(r));return e.girth[i]+(e.girth[i+1]-e.girth[i])*Math.min(1,r-i)}let a=null,o=0,s=0,c=0,l=0,u=!1,d=1,f={position:new L,facing:0,pitch:0},p=null,m=(e,t,n)=>{let r=i(e,n)-cr;return{position:new L(e.x+Math.cos(t)*r,n,e.z+Math.sin(t)*r),facing:Math.atan2(-Math.cos(t),-Math.sin(t))}},h=e=>e.boughs.map(e=>({...n[e],turn:Math.atan2(n[e].way.z,n[e].way.x)})),g=()=>!a||p?null:h(a).find(({turn:e,y1:t})=>Math.abs(N(e-o))<1.7000000000000002&&s-t>ir[0]&&s-t<ir[1])??null,_=e=>{v(new L(e.x+e.way.x*or,e.y1+(e.y2-e.y1)*or/e.long,e.z+e.way.z*or),Math.atan2(e.way.x,e.way.z),0,`stand`)},v=(e,t,n,r)=>{p={to:e,facing:t,time:0,pitch:n,then:r}};return{climbing:()=>a!==null,tryHold(n,i,p,h,g){let _=r(n);if(_){let[e,t]=[n.x-_.x,n.z-_.z];if((c=Math.hypot(e,t)>sr&&p.x*e+p.z*t>.6*Math.hypot(e,t)?c+g:0)<cn)return!1;a=_,c=l=0,d=1,o=Math.atan2(t,e),s=_.top-.32,f={position:n.clone(),facing:i,pitch:0};let r=m(_,o,s);return v(r.position,r.facing,-Math.PI/2,`hold`),!0}let y=null;for(let t of e.climbing){let[e,r]=[t.x-n.x,t.z-n.z],i=Math.hypot(e,r),a=(p.x*e+p.z*r)/(i||1);i-t.radius<sn&&n.y<t.top-.05+(t.crown?0:.3)&&a>q&&(y=t)}return c=y?c+g*(h?1:2):0,!y||c<cn?!1:(a=y,c=l=d=0,f={position:n.clone(),facing:i,pitch:0},o=Math.atan2(n.z-y.z,n.x-y.x),s=Math.max(n.y+.16,t(n.x,n.z)+J),u=!1,!0)},label:()=>g()?`Step on the branch`:null,press:()=>u=!0,canClimbFrom:({x:n,y:r,z:i})=>e.climbing.some(e=>Math.hypot(e.x-n,e.z-i)-e.radius<K&&r<t(n,i)+J),inCrown:e=>r(e)!==null,update(e,n,r,c){let y=a;if(p){p.time+=c/nr;let e=Math.min(1,p.time),t=e*e*(3-2*e),n=f.position.clone().lerp(p.to,t);n.y+=rr*Math.sin(Math.PI*e);let r=f.facing+N(p.facing-f.facing)*t,i={position:n,facing:r,pitch:f.pitch+(p.pitch-f.pitch)*t,speed:1.2};if(e<1)return{hold:i,letGo:null};let o=p;return p=null,o.then===`hold`?{hold:i,letGo:null}:(a=null,{hold:i,letGo:{position:n,facing:r,leap:!1}})}let b=t(y.x+Math.cos(o)*(y.radius+.3),y.z+Math.sin(o)*(y.radius+.3)),x=e>0?e*T:e*ln,V=y.crown?y.top-.05:y.top+.12,C={up:s,angle:o};s=Math.min(V,Math.max(b+J,s+x*c)),o-=n*un*c/i(y,s);for(let e of h(y)){let t=e.y1-2*e.half,n=Math.asin(Math.min(1,(e.half+er)/(y.radius+.05))),r=N(o-e.turn);if(Math.abs(r)>=n||s+dn<t||s-dn>e.y1)continue;let i=r+(r<0?-1:1)*tr*c;o=e.turn+i,s<e.y1&&(s=Math.min(s,C.up))}if(!y.crown&&e>0&&s>=V-.001){let e=N(o-h(y)[0].turn);Math.abs(e)>ar&&(o-=Math.sign(e)*tr*c)}let X=Math.hypot(s-C.up,N(o-C.angle)*y.radius)/(c||1);l+=((s<C.up-1e-5?-X:X)-l)*(1-Math.exp(-18*c)),d=Math.min(1,d+c/.28);let Y=d*d*(3-2*d),Z=m(y,o,s),D={position:f.position.clone().lerp(Z.position,Y),facing:f.facing+N(Z.facing-f.facing)*Y,pitch:-Math.PI/2*Y,speed:l},ee=Math.atan2(Math.cos(o),Math.sin(o));if(r){a=null;let e=y.radius+.3;return{hold:D,letGo:{position:new L(y.x+Math.cos(o)*e,s-.1,y.z+Math.sin(o)*e),facing:ee,leap:!0}}}if(d===1){f={position:D.position.clone(),facing:D.facing,pitch:D.pitch};let n=g();if(n&&(u||!y.crown&&e>0&&s>=n.y1))_(n);else if(y.crown&&e>0&&s>=V-.001)v(new L(y.x+Math.cos(o)*.12,y.top,y.z+Math.sin(o)*.12),D.facing,0,`stand`);else if(e<0&&s<=b+J+.001){let e=y.radius+.31,[n,r]=[y.x+Math.cos(o)*e,y.z+Math.sin(o)*e];v(new L(n,t(n,r),r),D.facing,0,`stand`)}}return u=!1,{hold:D,letGo:null}}}}var dr=.09,ei=.34,ti=5,ni=.1,ri=.02;function ii({solids:e}){let t=lr(e);return(n,r)=>{for(let[i,{x:a,z:o,y1:s,y2:c,long:l,way:u}]of t.entries()){let[t,d]=[n.x-a,n.z-o],f=t*u.x+d*u.z,p=t*u.z-d*u.x;if(f<-.3||f>l+.2||Math.abs(p)>ei||Math.abs(n.y-(s+(c-s)*f/l))>dr)continue;let m=r.dot(u);!e.lying.includes(i)&&(m>0&&f>l-ni||m<0&&f<ri)&&(m=0);let h=Math.max(-1,Math.min(1,-p*ti));return new L(u.x*m+u.z*h,0,u.z*m-u.x*h).clampLength(0,1)}return null}}var z=1,ai=12,oi=7;function si(e,{across:t,down:n,spacing:r,groundAt:i,footing:a}){let o=new Float32Array(t*n*3);for(let e=0;e<n;e++)for(let n=0;n<t;n++)o.set([n*r,a(i(n*r,e*r)),e*r],(e*t+n)*3);let s=[];for(let e=0;e<n-1;e++)for(let n=0;n<t-1;n++){let r=e*t+n;s.push(r,r+t,r+1,r+1,r+t,r+t+1)}e.createCollider(k.ColliderDesc.trimesh(o,new Uint32Array(s),k.TriMeshFlags.FIX_INTERNAL_EDGES))}function ci(e,[t,n,r,i,a,s,c]){let[l,u,d]=[r-t,s-a,i-n],f=Math.hypot(l,u,d),p=new o().setFromEuler(new C(-Math.asin(u/f),Math.atan2(l,d),0,`YXZ`)),m=new L(0,1,0).applyQuaternion(p);e.createCollider(k.ColliderDesc.cuboid(c*.8,c,f/2).setTranslation((t+r)/2-m.x*c,(a+s)/2-m.y*c,(n+i)/2-m.z*c).setRotation(p))}var li=256,ui=.75;function di({lightArea:e,mood:t},{model:n,collar:r,outfit:i},a){let o=a.image,s=Math.round(li*o.height/o.width),c=document.createElement(`canvas`);[c.width,c.height]=[li,s];let l=c.getContext(`2d`,{willReadFrequently:!0});l.drawImage(o,0,0,li,s);let u=l.getImageData(0,0,li,s).data,d=new Set;n.traverse(e=>e instanceof Y&&d.add(e.material));let f=t.shade.clone(),p=new x,m=e=>{d.forEach(t=>t.color?.copy(e)),r.tint(e),i.tint(e)},h=(t,n)=>{let r=Math.min(255,Math.max(0,Math.floor((t-e.low)/e.wide*li))),i=Math.min(s-1,Math.max(0,Math.floor((1-(n-e.low)/e.deep)*s))),a=u[(i*li+r)*4]/255;return a*a*4},g=(e,n,r)=>r.lerpColors(t.shade,t.sunlit,Math.min(1,h(e,n)/ui));return{colourAt:g,lightAt:h,update(e,t,n){g(e,t,p),f.lerp(p,1-Math.exp(-5*n)),m(f)},clear:()=>m(new x(1,1,1))}}var ea=.6,ta=.35,na=.21,ra=1.45,ia=1.7,aa=.25;function oa({name:e,groundAt:t},n,r,i){let o=new s,c=new x,l=0,u=oe(e).filter(({id:e})=>!a(e)).map((e,r)=>{let a=n(e.id),{at:[s,c],top:l}=e;return a.position.set(s,l??t(s,c)+.004,c),a.rotation.y=r*2.4,i(s,c,a.material.color).multiplyScalar(ra),o.add(a),{find:e,thing:a}});return{parts:o,within(e,t){let n=null,r=ea;for(let t of u){let{x:i,y:a,z:o}=t.thing.position,s=Math.hypot(i-e.x,o-e.z);s>=r||Math.abs(a-e.y)>ta||(n=t,r=s)}if(!n)return null;let{x:i,z:a}=n.thing.position,{along:o}=n.find,s=r>.05?Math.atan2(i-e.x,a-e.z):t;return o!==void 0&&(s=Math.abs(N(s-o))<Math.PI/2?o:o+Math.PI),{find:n.find,x:i-na*Math.sin(s),z:a-na*Math.cos(s),facing:s}},pickUp(e){let[{thing:t}]=u.splice(u.findIndex(t=>t.find===e),1);o.remove(t),r.take(t),l=0,b(e.id)},update(e,t){r.holding()&&(l+=t,r.shrink(1-Math.max(0,l-ia)/aa),r.tint(i(e.x,e.z,c).multiplyScalar(ra)),l>1.95&&r.empty())}}}var sa=l?9:11,ca=l?26:62,la=5;function ua({across:e,down:t,spacing:n},r){let i=new Float32Array(e*t),{position:a,light:o}=r.geometry.attributes,s=new Z().position;for(let c=0;c<a.count;c++){s.fromBufferAttribute(a,c).applyMatrix4(r.matrixWorld);let[l,u]=[Math.round(s.x/n),Math.round(s.z/n)];l>=0&&u>=0&&l<e&&u<t&&(i[u*e+l]=o.getX(c))}return(t,r)=>i[Math.round(r/n)*e+Math.round(t/n)]}var da=({layout:e})=>(t,n)=>{let[r,i,a,o]=e.longGrass;return Math.min(1,Math.max(0,(1.08-Math.hypot((t-r)/a,(n-i)/o))/.18))};function eo(e){let t=e;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var to=.2,no=.7,ro=.9,io=.34,ao=1.2;function oo({groundAt:e},t,n){let{x:r,z:i,facing:a}=t,o={x:-Math.sin(a),z:-Math.cos(a)},s={x:o.z,z:-o.x},c=(e,t=0)=>({x:r+o.x*e+s.x*t,z:i+o.z*e+s.z*t}),l=e(r,i),u=so(n,c(0,ro/2)),[d,f]=[c(2.9,1.2),c(.3)];return{gate:t,leaf:u,scratch:{...c(io),facing:a},near:e=>Math.hypot(c(io).x-e.x,c(io).z-e.z)<ao&&Math.abs(e.y-l)<.6,doorway:st({leaf:u,glow:()=>{},x:r,z:i,aside:c(.75),arriveAt:c(1.9),eye:new L(d.x,Math.max(l,e(d.x,d.z))+.9,d.z),subject:new L(f.x,l+.4,f.z),floorAt:e,outwards:a+Math.PI})}}function so(e,{x:t,z:n}){let r=new s;return r.position.set(t,0,n),e.matrix.premultiply(new u().makeTranslation(-t,0,-n)),e.frustumCulled=!1,r.add(e),r}var E=`varying vec2 vPlace;
varying vec4 vLight;
`,Q=`spot = (modelMatrix * vec4(position, 1.0)).xyz;
vPlace = vec2(uv.x, 1.0 / spread - uv.y) * spread;
vLight = light;
`,co=`vLight.rgb * vLight.rgb * 4.0`;function lo(e,t,n,r){let{paint:i}=e,a=`const float spread = ${n.toFixed(1)};
`,o=e=>i({uniforms:{picture:{value:e}},shared:`${E}uniform sampler2D picture;`,vertex:a+Q,fragment:`colour = texture2D(picture, vPlace).rgb * ${co};`}),s=(e,t)=>i({uniforms:{picture:{value:e}},shared:`${E}uniform sampler2D picture;`,vertex:a+Q,fragment:`
      colour = texture2D(picture, vPlace).rgb;
      float edge = colour.g - texture2D(picture, vPlace + vec2(0.0016, -0.0028)).g;
      colour *= clamp(1.0 + edge * ${t.toFixed(1)}, 0.55, 1.6);
      colour *= ${co};`});switch(t){case`oak`:return s(r.oak,4.5);case`birch`:return s(r.birch,.8);case`pine`:return s(r.pine,3.5);case`beech`:return s(r.beech,1.6);case`stone`:return o(r.stone);case`litter`:return o(r.litter);case`plain`:return i({shared:E,vertex:a+Q,fragment:`colour = ${co};`});case`leaves`:return uo(e,r.leaves,a);case`fresh`:return uo(e,r.fresh,a);case`ground`:return es(e,r,a);case`water`:return ts(e,a);case`pool`:return ns(e,a);default:throw Error(`There is no forest surface called ${t}.`)}}function uo({paint:e},t,n){return e({side:2,small:!0,alphaToCoverage:!0,uniforms:{picture:{value:t}},shared:`${E}uniform sampler2D picture;`,vertex:`${n}${Q}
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
      colour = leaf.rgb * ${co};`})}function es({paint:e,mood:t},n,r){return e({uniforms:{litter:{value:n.litter},moss:{value:n.moss},earth:{value:n.earth},glow:{value:n.light}},shared:`${E}uniform sampler2D litter, moss, earth, glow;`,vertex:r+Q,fragment:`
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
      colour *= lit * lit * 4.0;`})}function ts({paint:e},t){return e({transparent:!0,depthWrite:!1,shared:E,vertex:t+Q,fragment:`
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
      vec3 lit = ${co};
      vec3 seen = farTowards(normalize(bounced * vec3(1.0, 1.4, 1.0))) * (0.22 + 0.75 * min(lit.g * 1.6, 1.0));
      vec3 deep = vec3(0.034, 0.030, 0.017) * (0.35 + lit);
      colour = mix(deep, seen, glancing);
      solid = mix(0.50, 0.97, glancing);`})}function ns({paint:e,mood:t},n){let{shallow:r,deep:i}=t.pool;return e({transparent:!0,depthWrite:!1,uniforms:{rings:{value:rs}},shared:`${E}uniform vec4 rings[${rs.length}];`,vertex:n+Q,fragment:`
      vec2 spot = vSpot.xz;
      float slow = time * 0.16;
      float here = patchy(spot * 1.7 + slow) + 0.5 * patchy(spot * 4.1 - slow * 2.0);
      float east = patchy((spot + vec2(0.1, 0.0)) * 1.7 + slow) + 0.5 * patchy((spot + vec2(0.1, 0.0)) * 4.1 - slow * 2.0);
      float south = patchy((spot + vec2(0.0, 0.1)) * 1.7 + slow) + 0.5 * patchy((spot + vec2(0.0, 0.1)) * 4.1 - slow * 2.0);
      vec2 tilt = vec2(here - east, here - south) * 0.075;
      // Rings spreading from fish and paws. Each is x, z, seconds since it began, and how strong it is.
      for (int i = 0; i < ${rs.length}; i++) {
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
      vec3 lit = ${co};
      float under = vLight.a * 2.0;
      float murk = 1.0 - exp(-under * 2.1 / max(0.35, -way.y));
      vec3 body = mix(${r}, ${i}, smoothstep(0.15, 1.2, under)) * (0.30 + lit * 0.9);
      vec3 seen = farTowards(normalize(bounced * vec3(1.0, 1.25, 1.0))) * (0.40 + 0.60 * min(lit.g * 1.3, 1.0));
      colour = mix(body, seen, glancing);
      solid = clamp(max(murk * 0.86, glancing) * smoothstep(0.0, 0.03, under + 0.012), 0.0, 1.0);`})}var rs=Array.from({length:8},()=>new A(0,0,100,0)),is=0;function as(e,t,n){rs[is].set(e,t,0,n),is=(is+1)%rs.length}var os=.35,ss=.55,cs=.72,ls=.3,us=.1,ds=[.75,-.75,1.3,-1.3,.2,-.2],ec=.14,tc={potters:.75,flees:2.7,hop:.004,hops:7,leap:.008,leaps:9.5,rocks:0,alert:-.55,shade:[.034,.05]},nc={...tc,potters:.55,hop:.022,hops:3.5,alert:-.12},rc={potters:.9,flees:2.6,hop:0,hops:0,leap:0,leaps:0,rocks:0,alert:-.16,shade:[.018,.05],darts:!0},ic={rabbit:{potters:.5,flees:3.1,hop:.03,hops:2.4,leap:.085,leaps:3.4,rocks:.22,alert:-.16,shade:[.06,.11]},squirrel:{potters:.6,flees:3.2,hop:.026,hops:2.8,leap:.07,leaps:3.8,rocks:.24,alert:-.22,shade:[.045,.11]},stoat:{potters:.7,flees:3.3,hop:.018,hops:3.2,leap:.055,leaps:4.4,rocks:.28,alert:-.3,shade:[.032,.13]},weasel:{potters:.8,flees:3.4,hop:.013,hops:4,leap:.042,leaps:5.2,rocks:.28,alert:-.32,shade:[.024,.09]},"common-frog":{potters:.42,flees:2.3,hop:.05,hops:1.8,leap:.13,leaps:2.6,rocks:.35,alert:-.14,shade:[.03,.036]},"common-lizard":rc,"palmate-newt":{...rc,potters:.2,flees:1.9,shade:[.012,.035],darts:!1},hedgehog:{potters:.34,flees:1.7,hop:.004,hops:4,leap:.01,leaps:7,rocks:.05,alert:-.18,shade:[.065,.1]},"water-vole":{...tc,potters:.5,flees:2.5,alert:-.3,shade:[.05,.09]},moorhen:{...nc,potters:.4,hop:.006,hops:4.5,shade:[.055,.09]},"slow-worm":{...rc,potters:.16,flees:1.3,alert:0,shade:[.02,.15],darts:!1},"great-crested-newt":{...rc,potters:.2,flees:1.8,shade:[.02,.07],darts:!1},"pygmy-shrew":{...tc,potters:.85,hop:.002,hops:11,shade:[.02,.035]},"brown-hare":{potters:.45,flees:3.6,hop:.03,hops:1.9,leap:.12,leaps:3,rocks:.24,alert:-.1,shade:[.075,.15]},"grass-snake":{...rc,potters:.3,flees:1.9,alert:0,shade:[.045,.26],darts:!1},"natterjack-toad":{...tc,potters:.28,flees:1.6,hop:.002,hops:5,leap:.004,leaps:8,alert:-.12,shade:[.03,.036]},nightjar:{...nc,potters:.12,hop:.004,hops:2,alert:0,shade:[.05,.1]},"sand-lizard":{...rc,shade:[.024,.07]}},ac=({id:e,kind:t})=>ic[e]??(t===`bird`?nc:tc),oc=[{sees:2.4,nervous:1.35,reacts:.3,busy:[2.6,4.6]},{sees:2.9,nervous:1.5,reacts:.24,busy:[2.3,4]},{sees:3.4,nervous:1.6,reacts:.19,busy:[2,3.3]},{sees:3.9,nervous:1.8,reacts:.145,busy:[1.6,2.8]}],sc=[1,1.7],cc=3,lc=.6,uc=1.5,dc=.2,el=.55,tl=.5,nl=2,rl=4.2,il=1.9,al=(e,[t,n])=>t+(n-t)*e(),$=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n;function ol(e,t,n,r,i=Math.random){let a=oc[e.hard-1],o=e.kind===`moth`,s=ac(e),c=(()=>{let e=new L;for(let n=0;n<12;n++){let[n,a]=[i()*Math.PI*2,Math.sqrt(i())];if(e.set(t[0]+Math.cos(n)*a*t[2],0,t[1]+Math.sin(n)*a*t[3]),r(e.x,e.z))break}return e.y=n(e.x,e.z),e})(),l=c.clone(),u=new L,d=i()*10,f=al(i,a.busy),p=i()*1.5,h=0,[g,_]=[i()*Math.PI*2,m(e)],v=e=>{x.mood=e,h=0},y=()=>o?.24+.1*Math.sin(d*1.7)+.05*Math.sin(d*4.3):0,b=a=>{let{position:u}=x;if(o){l.set(c.x+.3*Math.sin(d*.9),0,c.z+.3*Math.sin(d*.62+1));let[e,t]=[l.x-u.x,l.z-u.z];u.x+=e*(1-Math.exp(-3*a)),u.z+=t*(1-Math.exp(-3*a));let r=n(u.x,u.z)+(x.looking?y():y()*.55);u.y+=(r-u.y)*(1-Math.exp(-4*a)),Math.hypot(e,t)>.02&&(x.facing=$(x.facing,Math.atan2(e,t),1-Math.exp(-4*a)));return}if(x.looking){x.pitch+=(s.alert-x.pitch)*(1-Math.exp(-12*a));return}let[f,m]=[l.x-u.x,l.z-u.z],h=Math.hypot(f,m);if(p-=a,h<.03){let n=e.kind===`bird`?.45*Math.max(0,Math.sin(d*5))**3*1.6:s.darts?0:.1+.05*Math.sin(d*16);if(x.pitch+=(n-x.pitch)*(1-Math.exp(-18*a)),p<0){p=.8+i()*1.8;let[e,n]=[i()*Math.PI*2,t[2]?.15+i()*.35:0],[a,o]=[c.x+Math.cos(e)*n,c.z+Math.sin(e)*n];r(a,o)&&l.set(a,0,o)}return}x.facing=$(x.facing,Math.atan2(f,m),1-Math.exp(-14*a));let g=Math.min(h,s.potters*(s.darts?Math.max(0,Math.sign(Math.sin(d*5)))*1.6:1)*a);u.x+=f/h*g,u.z+=m/h*g,x.pitch*=Math.exp(-10*a),u.y=n(u.x,u.z)+s.hop*Math.abs(Math.sin(d*Math.PI*s.hops))},x={species:e,mood:_?`arriving`:`calm`,position:c.clone(),facing:g,pitch:0,looking:!1,alarm:0,flying:_,size:1,reacts:a.reacts,update(e,t){d+=t,h+=t;let{position:l,mood:p}=x;if(p===`arriving`){let e=Math.min(1,h/2.6),t=(1-e)**2;l.set(c.x-Math.sin(g)*5*t,c.y+y()*e+3.4*t,c.z-Math.cos(g)*5*t),x.facing=g,x.flying=o||e<1,e===1&&v(`calm`);return}if(p===`fleeing`){if(_){x.flying=!0;let e=o?2.2:3.6;l.addScaledVector(u,e*t),l.y+=(o?1.5:2.3)*Math.min(1,.4+h*1.5)*t,x.pitch+=(-.45-x.pitch)*(1-Math.exp(-8*t)),x.facing=$(x.facing,Math.atan2(u.x,u.z),1-Math.exp(-12*t)),l.y>n(l.x,l.z)+rl&&v(`gone`);return}let e=Math.atan2(u.x,u.z)+.5*Math.sin(h*7);x.facing=$(x.facing,e,1-Math.exp(-20*t));for(let e of[0,.7,-.7,1.4,-1.4]){let[i,a]=[l.x+Math.sin(x.facing+e)*s.flees*t,l.z+Math.cos(x.facing+e)*s.flees*t];if(r(i,a)){l.set(i,n(i,a)+s.leap*Math.abs(Math.sin(h*Math.PI*s.leaps)),a);break}}x.pitch=-s.rocks*Math.sin(h*2*Math.PI*s.leaps),x.size=Math.min(1,Math.max(0,(nl-h)/.25)),h>nl&&v(`gone`);return}if(p===`caught`){h>il&&x.bolt(e.position);return}if(p===`gone`)return;(f-=t)<0&&(x.looking=!x.looking,f=al(i,x.looking?sc:a.busy));let m=Math.hypot(e.position.x-l.x,e.position.z-l.z),V=Math.max(0,1-m/(a.sees*(e.loud>1?uc:1))),C=a.nervous*e.loud*V**.7*(x.looking?cc:lc)*(e.hidden?tl:1);x.alarm=Math.max(0,x.alarm+(C-(C<dc?dc:0))*t),x.alarm>=1?x.bolt(e.position):x.alarm>el&&!o?(x.mood=`wary`,x.pitch+=(-.25-x.pitch)*(1-Math.exp(-14*t)),x.facing=$(x.facing,Math.atan2(e.position.x-l.x,e.position.z-l.z),1-Math.exp(-8*t))):(x.mood=`calm`,b(t))},bolt(e){u.set(x.position.x-e.x,0,x.position.z-e.z),u.lengthSq()<1e-4&&u.set(Math.sin(x.facing),0,Math.cos(x.facing)),u.normalize(),x.alarm=1,x.looking=!1,v(`fleeing`)},catch(){x.alarm=0,x.looking=!1,x.pitch=0,v(`caught`)}};return x}var sl=.035,cl=.42,ll=.05,ul=[2.2,4.4],dl=[2.4,3.6],eu=.16,tu=2.6,nu=1.1,ru=1.9,iu=1.5,au=.2,ou=.8;function su(e,t,{water:n,depthAt:r},i,a){let o=oc[e.hard-1],s=()=>{let e=new L(t[0],0,t[1]);for(let n=0;n<16;n++){let[n,r]=[a()*Math.PI*2,Math.sqrt(a())];if(e.set(t[0]+Math.cos(n)*r*t[2],0,t[1]+Math.sin(n)*r*t[3]),i(e.x,e.z))break}return e},c=(e,t)=>n-Math.max(sl,Math.min(cl,r(e,t)-ll)),l=s(),u=new L,d=a()*10,f=1+a()*ul[1],p=0,m=1,h=s();h.y=c(h.x,h.z);let g={species:e,mood:`calm`,position:h,facing:a()*6,pitch:0,looking:!0,alarm:0,flying:!1,size:0,reacts:o.reacts,wiggle:0,update(r,_){d+=_,p+=_;let{mood:v}=g;if(v===`gone`)return;if(v===`caught`){g.wiggle=.5*Math.sin(d*9)*Math.max(0,Math.sin(d*2.6)),g.pitch=0,p>ru&&g.bolt(r.position);return}if(v===`fleeing`){g.facing=$(g.facing,Math.atan2(u.x,u.z)+.4*Math.sin(p*8),1-Math.exp(-14*_)),g.wiggle=.5*Math.sin(d*30);let[e,n]=[h.x+Math.sin(g.facing)*tu*_,h.z+Math.cos(g.facing)*tu*_];i(e,n)?[h.x,h.z]=[e,n]:u.set(t[0]-h.x+a()-.5,0,t[1]-h.z+a()-.5).normalize(),h.y+=(c(h.x,h.z)-h.y)*(1-Math.exp(-6*_)),g.size=Math.min(g.size,Math.max(0,(nu-p)/.4)),p>nu&&(g.mood=`gone`);return}g.size=Math.min(1,g.size+_/.8),(f-=_)<0&&(g.looking=!g.looking,f=g.looking?al(a,ul):al(a,dl)*(1.15-.12*e.hard),g.looking||as(h.x,h.z,.35));let y=Math.hypot(r.position.x-h.x,r.position.z-h.z),b=Math.max(0,1-y/(o.sees*ou*(r.loud>1?iu:1))),x=o.nervous*r.loud*b**.7*(g.looking?.9:.6);if(g.alarm=Math.max(0,g.alarm+(x-(x<au?au:0))*_),g.alarm>=1)return g.bolt(r.position);let[V,C]=[l.x-h.x,l.z-h.z];if(Math.hypot(V,C)<.08)l.copy(s());else{g.facing=$(g.facing,Math.atan2(V,C),1-Math.exp(-2.2*_));let e=eu*(g.looking?1:.35)*_,[t,n]=[h.x+Math.sin(g.facing)*e,h.z+Math.cos(g.facing)*e];i(t,n)?[h.x,h.z]=[t,n]:(l.copy(s()),g.facing=$(g.facing,Math.atan2(l.x-h.x,l.z-h.z),1-Math.exp(-5*_)))}g.wiggle=.22*Math.sin(d*(g.looking?7:4.5)),m+=(Number(g.looking)-m)*(1-Math.exp(-2.6*_));let X=n-sl+(c(h.x,h.z)-n+sl)*m;g.pitch=Math.max(-.4,Math.min(.4,(h.y-X)*4)),h.y=X},bolt(e){g.mood===`caught`&&h.set(e.x+Math.sin(g.facing)*.3,n,e.z+Math.cos(g.facing)*.3),i(h.x,h.z)||(h.copy(s()).y=n),u.set(h.x-e.x,0,h.z-e.z).normalize(),g.alarm=1,g.looking=!0,g.mood=`fleeing`,p=0,as(h.x,h.z,1)},catch(){g.alarm=0,g.looking=!1,g.mood=`caught`,p=0,as(h.x,h.z,1)}};return g}var cu=[8,4,2,1],lu=[9,22],uu=4.5,du=.075,ed=.16,td=7.5,[nd,rd,id]=[`#fff3d6`,`#f0a63c`,`#e2452f`].map(e=>new x(e)),ad=1.45;function od(e,t,n,r,i=Math.random){let{layout:a,solids:o,groundAt:c,water:l}=e,u=p.filter(({area:t})=>t===e.name),d=new s,f=[],h=[],[g,_]=[function(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`);t.beginPath(),t.arc(32,32,25,0,Math.PI*2),t.fillStyle=`#fff`,t.fill(),t.lineWidth=7,t.strokeStyle=`rgb(30 22 14 / 55%)`,t.stroke();let n=new dt(e);return n.colorSpace=it,n}(),new V(1,20).rotateX(-Math.PI/2)];a.about.forEach(({many:e},t)=>{for(let n=0;n<e;n++)h.push({group:t,time:n*1.5})});let v=(e,t)=>o.trunks.every(([n,r,i])=>Math.hypot(n-e,r-t)>i+ed)&&o.boxes.every(([n,r,i,a])=>e<n-ed||e>i+ed||t<r-ed||t>a+ed),y=(t,n)=>e.depthAt(t,n)>du&&v(t,n),b=(e,t)=>e>1.2&&t>1.2&&e<a.size[0]-1.2&&t<a.size[1]-1.2&&v(e,t)&&(c(e,t)>l||x(e,t)>l),x=(e,n)=>{let r=c(e,n),i=t.castRay(new k.Ray({x:e,y:r+.6,z:n},{x:0,y:-1,z:0}),1,!0,k.QueryFilterFlags.EXCLUDE_KINEMATIC);return i?Math.max(r,r+.6-i.timeOfImpact):r},C=e=>{let{kinds:t}=a.about[e],n=u.filter(e=>t.includes(e.kind)&&(e.hard===1||!f.some(({creature:t})=>t.species===e))),r=i()*n.reduce((e,{hard:t})=>e+cu[t-1],0);return n.find(({hard:e})=>(r-=cu[e-1])<0)??n[0]},Z=(t,r)=>{let o=C(t);if(!o)return!1;let s=a.wildlife[o.id],c=s[Math.floor(i()*s.length)],l=o.kind===`fish`,u=l?su(o,c,e,y,i):ol(o,c,x,b,i),{position:p}=u;if(Math.hypot(p.x-r.position.x,p.z-r.position.z)<uu||!(l?y:b)(p.x,p.z))return!1;let m=n(o.id),h=new O(new F({map:g,transparent:!0,depthTest:!1,depthWrite:!1})),v=new Y(_,new X({color:`#000`,transparent:!0,opacity:.3,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return d.add(m.model,h,v),f.push({creature:u,looks:m,marker:h,shade:v,beat:i()*6,group:t}),!0},D=e=>{d.remove(e.looks.model,e.marker,e.shade);for(let t of[e.looks.model.children[0],e.marker,e.shade])t.material.dispose();f.splice(f.indexOf(e),1),h.push({group:e.group,time:lu[0]+i()*(lu[1]-lu[0])})},ee=(e,t,n)=>{let{creature:i,looks:a,marker:o,shade:s}=e,{position:c,facing:u,pitch:d,size:f,flying:p,species:h,alarm:g,mood:_}=i,v=h.kind===`moth`,y=h.kind===`fish`;a.model.position.copy(c),a.model.rotation.set(d,u,0,`YXZ`),a.model.scale.setScalar(Math.max(.001,f));let b=p||_===`fleeing`;m(h)&&(e.beat+=n*(v?b?46:14:60),a.open(b&&_!==`caught`),a.flap(_===`caught`?.9:v?.35+.75*Math.sin(e.beat):.15+.85*Math.sin(e.beat))),y&&a.bend(i.wiggle??0),r(c.x,c.z,a.tint).multiplyScalar(ad);let V=y?c.y:x(c.x,c.z);s.visible=!y;let C=c.y-V;s.position.set(c.x,V+.004,c.z);let[X,Y]=ac(h).shade;s.scale.set(X,1,Y).multiplyScalar(f*(1+C)),s.rotation.y=u,s.material.opacity=.34*Math.max(0,1-C/1.2);let Z=Math.hypot(c.x-t.position.x,c.z-t.position.z),D=_===`calm`||_===`wary`?Math.min(1,Math.max(0,(td-Z)/1.5)):0;o.visible=D>0,o.position.set(c.x,y?l+.22:c.y+(v?.16:.25),c.z),o.scale.setScalar(.045+.05*g+(i.looking&&!y?.022:0)),o.material.opacity=D*(y&&i.looking?.3:.92),g<.5?o.material.color.lerpColors(nd,rd,g*2):o.material.color.lerpColors(rd,id,g*2-1)};return{parts:d,creatures:()=>f.map(({creature:e})=>e),floor:x,update(e,t){for(let n of[...h])n.time-=t,n.time>0||(Z(n.group,e)?h.splice(h.indexOf(n),1):n.time=.5);for(let n of[...f])n.creature.update(e,t),n.creature.mood===`gone`?D(n):ee(n,e,t)}}}var sd=1.7,cd=1,ld=4.6,ud=.2,dd=.2,ef=.2,tf=2,nf=.45,rf={still:.25,low:.04,creep:.32,walk:2.6,run:6},af={};async function of(e,t){let n=await new f().setMeshoptDecoder(w).loadAsync(t),r=n.parser.json.textures,i=await n.parser.getDependencies(`texture`),a=Object.fromEntries(await Promise.all(r.map(async({name:e},t)=>{let n=i[t],r=e!==`leaves`&&e!==`fresh`&&e!==`light`,a=n.image;return l&&r&&a.width>1024&&(n.image=await createImageBitmap(a,{resizeWidth:1024,resizeHeight:1024,resizeQuality:`high`}),a.close()),n.wrapS=n.wrapT=r?j:c,n.colorSpace=e===`light`?``:it,n.anisotropy=e===`light`?1:r?8:2,n.needsUpdate=!0,[e,n]}))),o={...af,...a};e.name===`woods`&&Object.assign(af,a,{light:void 0}),n.scene.updateMatrixWorld(!0);let s=[];n.scene.traverse(e=>e instanceof Y&&!(l&&e.name.startsWith(`extra`))&&s.push(e));let u=new Map;for(let t of s){let{name:n,userData:r}=t.material;u.has(n)||u.set(n,lo(e,n,r.spread,o)),t.geometry.setAttribute(`light`,t.geometry.attributes.color),t.geometry.deleteAttribute(`color`),t.material=u.get(n),t.matrixAutoUpdate=!1,(n===`leaves`||n===`fresh`)&&(t.renderOrder=.5)}return{parts:s,ground:(e=>s.find(t=>t.name===e))(`ground`),leaves:Object.fromEntries(s.filter(({name:e})=>e===`door`||e.startsWith(`gate`)).map(e=>[e.name,e])),pictures:o}}function sf({paint:e}){let t=new Y(new P(60,48,24),e({side:1,depthWrite:!1,clearAir:!0,vertex:`spot = position + cameraPosition;`,fragment:`colour = farTowards(normalize(vSpot - cameraPosition));`}));return t.frustumCulled=!1,t.renderOrder=1,t}function cf({layout:e,groundAt:t,footing:n,wide:r,deep:i,paint:a},{colour:o,glow:s,size:c,blinks:u}){let d=eo(5),f=l?90:160,p=[],m=[],[h,g,y,b]=e.glade;for(let e=0;e<f;e++){let a=e%3==0,o=d()*Math.PI*2,s=Math.sqrt(d())*1.2,c=a?h+Math.cos(o)*y*s:2+d()*(r-4),l=a?g+Math.sin(o)*b*s:2+d()*(i-4);p.push(c,n(t(c,l))+.35+d()*1.3,l),m.push(d()*100,.6+d()*.8)}let x=new lt;x.setAttribute(`position`,new v(new Float32Array(p),3)),x.setAttribute(`uv`,new v(new Float32Array(m),2));let V=new _(x,a({transparent:!0,depthWrite:!1,blending:2,clearAir:!0,shared:`varying float vGlow;`,vertex:`
      float t = time * uv.y + uv.x;
      spot = position + vec3(0.7 * sin(t * 0.31) + 0.25 * sin(t * 0.83), 0.22 * sin(t * 0.47) + 0.08 * sin(t * 1.3), 0.7 * cos(t * 0.27) + 0.25 * cos(t * 0.71));
      vGlow = ${u?`smoothstep(0.15, 0.9, sin(t * 0.9))`:`(0.6 + 0.4 * sin(t * 2.1)) * ${s.toFixed(2)}`};
      gl_PointSize = projectionMatrix[1][1] * ${c.toFixed(3)} * pixels / max(0.4, distance(spot, cameraPosition));`,uniforms:{pixels:{value:500}},fragment:`
      float out_ = length(gl_PointCoord - 0.5) * 2.0;
      float glow = (0.35 * pow(max(0.0, 1.0 - out_), 2.0) + 1.6 * smoothstep(0.22, 0.08, out_)) * vGlow;
      colour = ${o} * glow;
      solid = min(1.0, glow);`})),C=V.material;return C.vertexShader=`uniform float pixels;
${C.vertexShader}`,V.onBeforeRender=e=>{C.uniforms.pixels.value=e.domElement.height/2},V.frustumCulled=!1,V}var lf=l?10:24,uf=2.6,df=.55,ep=8;function tp({layout:e,groundAt:t,wide:n,deep:r,paint:i},a,o){let[s,c,l]=e.sun.from,u=new L(s,c*e.sun.steeper,l).normalize(),d=eo(23),f=[];for(let e=0;e<6e3&&f.length<lf;e++){let[e,t]=[2+d()*(n-4),2+d()*(r-4)];o(e,t)>df&&f.every(([n,r])=>Math.hypot(e-n,t-r)>uf)&&f.push([e,t])}let p=[],m=[],h=[],g=[];for(let[e,n]of f){let r=p.length/3,[i,a]=[.35+d()*.75,d()];for(let[r,o]of[[-1,0],[1,0],[-1,1],[1,1]])p.push(e,t(e,n),n),m.push(r,o),h.push(i,a);g.push(...[0,1,2,1,3,2].map(e=>r+e))}let _=new lt;_.setAttribute(`position`,new v(new Float32Array(p),3)),_.setAttribute(`uv`,new v(new Float32Array(m),2)),_.setAttribute(`habit`,new v(new Float32Array(h),2)),_.setIndex(g);let y=`vec3(${u.toArray().map(e=>e.toFixed(4)).join(`, `)})`,b=i({side:2,transparent:!0,depthWrite:!1,blending:2,clearAir:!0,shared:`varying vec2 vPlace;
varying float vStrength;
varying float vLuck;`,vertex:`
      // Always turned to face the camera, but only about the way the light travels.
      vec3 middle = position + ${y} * uv.y * ${ep.toFixed(1)};
      vec3 side = normalize(cross(${y}, cameraPosition - middle));
      spot = middle + side * uv.x * habit.x * (1.0 - 0.35 * uv.y);
      vPlace = uv;
      vLuck = habit.y;
      float far = distance(cameraPosition, middle);
      // Strongest when looking towards the sun, and gone before the camera walks into one.
      float facing = 0.5 + 0.5 * dot(normalize(middle - cameraPosition), ${y});
      vStrength = (0.25 + 1.0 * facing * facing) * smoothstep(1.2, 4.0, far) * (1.0 - smoothstep(20.0, 30.0, far))
        * (0.75 + 0.25 * sin(time * 0.35 + habit.y * 40.0));`,fragment:`
      float edge = 1.0 - abs(vPlace.x);
      float streaks = 0.55 + 0.45 * patchy(vec2(vPlace.x * 4.0 + vLuck * 90.0, time * 0.06));
      float glow = edge * edge * (3.0 - 2.0 * edge) * streaks * smoothstep(0.0, 0.12, vPlace.y) * (1.0 - smoothstep(0.35, 1.0, vPlace.y));
      colour = ${a};
      solid = glow * vStrength * 0.34;`});b.vertexShader=`attribute vec2 habit;
${b.vertexShader}`;let x=new Y(_,b);return x.frustumCulled=!1,x.renderOrder=2,x}function np({layout:e},{position:t,matrixWorld:n}){let[r,i,a]=[1/0,0,0];for(let n of e.flowing)for(let e=1;e<n.length;e++){let[[o,s],[c,l]]=[n[e-1],n[e]],[u,d]=[c-o,l-s],f=Math.min(1,Math.max(0,((t.x-o)*u+(t.z-s)*d)/(u*u+d*d))),[p,m]=[o+u*f-t.x,s+d*f-t.z];Math.hypot(p,m)<r&&([r,i,a]=[Math.hypot(p,m),p,m])}let[o,,s]=n.elements;return{far:r,side:r>.01?(i*o+a*s)/r:0}}var rp=.13,ip=.05,ap=.16;function op({groundAt:e,footing:t}){let n=(n,r)=>t(e(n,r)),r=0,i=0,a=0;return{reset:()=>r=i=a=0,update(e,t,o,s,c){let l=o===null?1/0:e.y-o,u=s&&l<ap,d=u&&Math.abs(o-n(e.x,e.z))<.02,[f,p]=[Math.sin(t),Math.cos(t)],m=(t,r)=>n(e.x+f*t+p*r,e.z+p*t-f*r),h={sink:u?l:0,pitch:d?Math.atan2(m(-.13,0)-m(rp,0),2*rp):0,roll:d?Math.atan2(m(0,ip)-m(0,-.05),2*ip):0},g=1-Math.exp(-14*c);return r+=(h.sink-r)*(u?1-Math.exp(-30*c):g),i+=(h.pitch-i)*g,a+=(h.roll-a)*g,{sink:r,pitch:i,roll:a}}}}var sp=3.3,cp=.7,lp=.7,up=1.6,dp=.55,em=.03,tm={distance:2.1,curtains:!1},nm=2.4,rm=.32,im=e?`If you spot something on the ground, stand by it and press F. There are hints`:`If you spot something on the ground, stand by it and tap Pick up. There are hints`,am=13,om={woods:`Back to the forest`,pool:`Follow the stream`,heath:`Climb to the heath`},sm={middle:`#fff3d6`,edge:`#d9a45b`},cm=.9;async function lm(e,t){let{renderer:n,cat:r,controls:a,sounds:s}=t,c=await on(e),{layout:u,groundAt:f,mood:p}=c,[m,_,y,b]=await Promise.all([D(),of(c,an[e].url),en(e),re(e)]),{world:x}=m;(function(e,t){let{solids:n,layout:r,wide:i,deep:a}=t;si(e,t);for(let[t,i,a,o=oi]of[...n.trunks,...r.door?.roots??[]])e.createCollider(k.ColliderDesc.cylinder((o+1)/2,a).setTranslation(t,(o-1)/2,i));for(let[t,r,i,a,o]of n.stones){let n=[];for(let e=0;e<12;e++){let[s,c]=[Math.cos(e*Math.PI/6),Math.sin(e*Math.PI/6)];n.push(t+s*i,o-1,r+c*a,t+s*i,o-.12,r+c*a,t+s*i*.72,o,r+c*a*.72)}e.createCollider(k.ColliderDesc.convexHull(new Float32Array(n)))}for(let t of[...n.boughs,...n.ramps])ci(e,t);for(let[t,r,i,a,o,s]of n.boxes)e.createCollider(k.ColliderDesc.cuboid((i-t)/2,(s-o)/2,(a-r)/2).setTranslation((t+i)/2,(o+s)/2,(r+a)/2));for(let[t,n,r,o]of[[i/2,z/2,i/2,z/2],[i/2,a-z/2,i/2,z/2],[z/2,a/2,z/2,a/2],[i-z/2,a/2,z/2,a/2]])e.createCollider(k.ColliderDesc.cuboid(r,ai/2,o).setTranslation(t,ai/2-1,n).setCollisionGroups(et))})(x,c),x.step();let V=function(e,t,n){let{groundAt:r,wide:i,deep:a,lightArea:o,paint:s,solids:c,mood:{grass:u}}=e,f=(e,t)=>c.boxes.some(([n,r,i,a])=>e>n-.05&&e<i+.05&&t>r-.05&&t<a+.05),p=da(e),m=ua(e,t),h=eo(11),g=function(e){let t=[],n=[],r=[];for(let i=0;i<sa;i++){let i=e()*Math.PI*2,[a,o]=[(e()-.5)*.15,(e()-.5)*.15],[s,c]=[Math.cos(i),Math.sin(i)],l=.6+.4*e(),u=.02+.1*e(),d=.0018+.0016*e(),f=e(),p=t.length/3;for(let[e,r]of[[0,1],[.5,.8],[1,0]]){let i=u*e*e;for(let u of r?[-1,1]:[0])t.push(a+s*d*r*u-c*i,l*e*(1-.12*e),o+c*d*r*u+s*i),n.push(f,e)}r.push(...[0,1,2,1,3,2,2,3,4].map(e=>p+e))}let i=new lt;return i.setAttribute(`position`,new v(new Float32Array(t),3)),i.setAttribute(`uv`,new v(new Float32Array(n),2)),i.setIndex(r),i}(h),_=s({side:2,small:!0,uniforms:{glow:{value:n}},shared:`varying vec3 vBlade;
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
      spot.y -= up * smoothstep(${l?`7.0, 12.0`:`13.0, 21.0`}, distance(cameraPosition, root.xyz));
      vec2 place = vec2((root.x - ${o.low.toFixed(1)}) / ${o.wide.toFixed(1)}, 1.0 - (root.z - ${o.low.toFixed(1)}) / ${o.deep.toFixed(1)});
      vec3 lit = textureLod(glow, place, 1.0).rgb;
      lit = lit * lit * 4.0;
      float tall = instanceKind.x, tone = instanceKind.y;
      vec3 green = mix(${u.root}, ${u.tip}, uv.y);
      // Heath grass is part straw, in drifts, and each blade differs a little.
      float straw = smoothstep(0.35, 0.80, patchy(root.xz * 0.8) * 0.7 + uv.x * 0.45);
      green = mix(green, ${u.straw} * (0.45 + 0.75 * uv.y), straw * ${u.strawy.toFixed(2)}) * (0.75 + 0.5 * uv.x);
      vec3 gold = mix(${u.longRoot}, ${u.longTip}, uv.y);
      // Darker near the roots, where the blades shade each other.
      vBlade = mix(green, gold, tall) * tone * (0.45 + 0.75 * uv.y) * (lit * 1.25 + 0.02);`,fragment:`colour = vBlade;`});_.vertexShader=`attribute vec2 instanceKind;
${_.vertexShader}`;let y=[],b=new Z;for(let e=0;e<i;e+=la)for(let t=0;t<a;t+=la){let n=[],i=[];for(let a=0;a<25*ca;a++){let a=e+h()*la,o=t+h()*la,[s,c,l,u]=[h(),h(),h(),h()],d=m(a,o);if(d<.25||s>d*1.05||f(a,o))continue;let g=p(a,o),_=(.055+.065*l)*(1+.5*d)*(1-g)+(.34+.2*l)*g;b.position.set(a,r(a,o)-.01,o),b.rotation.y=c*Math.PI*2,b.scale.set(1+g*.9,_,1+g*.9),b.updateMatrix(),n.push(b.matrix.clone()),i.push(g*(.65+.35*u),.75+.5*u)}if(!n.length)continue;let a=g.clone();a.setAttribute(`instanceKind`,new d(new Float32Array(i),2));let o=new tt(a,_,n.length);n.forEach((e,t)=>o.setMatrixAt(t,e)),o.computeBoundingSphere(),y.push(o)}return{parts:y,part(e,t,n){nn.value.set(e,t,n)}}}(c,_.ground,_.pictures.light),C=new nt,X=Object.values(_.leaves);C.add(sf(c),..._.parts.filter(e=>!X.includes(e)),...V.parts),p.motes&&C.add(cf(c,p.motes));let Y=u.door&&um(c,u.door,_.leaves.door),O=u.gates.filter(({to:e})=>_.leaves[`gate-${e}`]).map(e=>oo(c,e,_.leaves[`gate-${e.to}`]));Y&&C.add(Y.leaf,Y.light.parts),C.add(...O.map(({leaf:e})=>e));let A=new Map(O.map(({gate:e,doorway:t})=>[e.to,t]));Y&&A.set(`home`,Y.doorway);let j=Y?`home`:O[0].gate.to,N=Y?.aside??O[0].scratch,P=ie(x,{x:N.x,z:N.z,y:f(N.x,N.z)+.05}),F=ne(x,P.collider,P.pose(1).position,n.domElement,tm),I=di(c,r,_.pictures.light);p.shafts&&C.add(tp(c,p.shafts,I.lightAt));let R=op(c),it=ii(c),w=function(e,t,n,r,i,a){let s=da(e),c=od(e,t,r,i,a),l=null,u=null,d=0,f=null,p=new k.Ball(.12),m=function(e,t){let n=0,r=!1,i=new L,a=new L,s=new o,c=new k.Ball(ec);return{start(n,o){a.copy(n).y+=us;let s=0;for(let r of ds){let a=new L(Math.sin(o+r),ls/cs,Math.cos(o+r)),l={x:n.x,y:n.y+.2,z:n.z},u=e.castShape(l,{x:0,y:0,z:0,w:1},a,c,0,cs,!0,void 0,void 0,t)?.time_of_impact??cs;u<=s+.02||(s=u,i.set(l.x,l.y-.1,l.z).addScaledVector(a,u))}r=s>.3},stop(){r=!1},film(e,t){if((n=Math.min(1,Math.max(0,n+(r?t/os:-t/ss))))===0)return;let o=n*n*(3-2*n);s.copy(e.quaternion);let c=e.position.clone();e.position.copy(i),e.lookAt(a),e.quaternion.slerpQuaternions(s,e.quaternion.clone(),o),e.position.lerpVectors(c,i,o),e.position.y+=.35*Math.sin(Math.PI*o)}}}(t,n),h=(e,t)=>Math.atan2(t.x-e.x,t.z-e.z),_=(e,r)=>{let i={x:e.x,y:e.y+.3,z:e.z},a={x:r.x-e.x,y:0,z:r.z-e.z};return!t.castShape(i,{x:0,y:0,z:0,w:1},a,p,0,1,!0,void 0,void 0,n)};return{parts:c.parts,creatures:c.creatures,film:m.film,label:()=>l&&!u&&d<=0?`Pounce`:null,press(t){if(!l||u||d>0)return;let n=h(t,l.position),r=Math.max(0,Math.hypot(l.position.x-t.x,l.position.z-t.z)-ud),i=Math.max(dd,r/ld),a=new L(t.x+Math.sin(n)*r,0,t.z+Math.cos(n)*r);a.y=c.floor(a.x,a.z),l.species.kind===`fish`&&(a.y=Math.max(e.footing(e.groundAt(a.x,a.z)),a.y)),u={from:t.clone(),to:a,facing:n,time:0,long:i,prey:l,won:r/ld<l.reacts*(l.looking&&l.species.kind!==`fish`?.8:1)},l=null},busy:()=>u!==null||d>0,update(t,n,r,i){let{speed:a,low:o,free:p}=r,v={position:t,loud:u?0:o?a>.1?rf.creep:rf.low:a>2.2?rf.run:a>.1?rf.walk*Math.min(1,a/1.8):rf.still,hidden:o&&s(t.x,t.z)>.5};if(c.update(v,i),d=Math.max(0,d-i),f&&((f.mood!==`caught`||d<.1)&&m.stop(),f.mood===`caught`?(f.position.set(t.x+Math.sin(n)*.27,Math.max(t.y+.004,f.species.kind===`fish`?e.water+.03:-100),t.z+Math.cos(n)*.27),f.facing=n+2.2):f=null),u){let{from:t,to:r,long:a,won:o}=u,s=u.prey,c=u.time;u.time+=i;let l=Math.min(1,u.time/a);!o&&c<s.reacts&&u.time>=s.reacts&&s.mood!==`fleeing`&&s.bolt(t);let p=t.clone().lerp(r,l);p.y+=ef*Math.sin(Math.PI*l);let h={position:p,facing:n+Math.atan2(Math.sin(u.facing-n),Math.cos(u.facing-n))*Math.min(1,l*4),height:.4*Math.sin(Math.PI*l),movement:{speed:0,rise:3*Math.cos(Math.PI*l),grounded:!1}};if(l<1)return{flying:h,landed:null};u=null;let _=e.depthAt(r.x,r.z)>.02;if(_&&as(r.x,r.z,1),o&&s.mood!==`fleeing`&&s.mood!==`gone`){s.catch(),f=s,d=tf,m.start(new L(r.x+Math.sin(n)*.2,r.y,r.z+Math.cos(n)*.2),n);let{species:e}=s,t=ae(e.id),{name:i,colour:a}=g(e);at({title:e.name,tag:i,colour:a,words:t?`New in your collection! See it on the TV in the lounge.`:rt(e.kind)}),t&&te(),de()}else s.mood!==`gone`&&s.mood!==`fleeing`&&s.bolt(t),d=nf;return{flying:null,landed:{...h,position:r},splash:_}}if(l=null,!p||d>0)return{flying:null,landed:null};let y=sd;for(let e of c.creatures()){if(e.mood!==`calm`&&e.mood!==`wary`||e.species.kind===`fish`&&e.looking)continue;let r=Math.hypot(e.position.x-t.x,e.position.z-t.z),i=h(t,e.position)-n;r>y||!(Math.abs(Math.atan2(Math.sin(i),Math.cos(i)))<cd)||Math.abs(e.position.y-t.y)>.8||!_(t,e.position)||(y=r,l=e)}return{flying:null,landed:null}}}}(c,x,P.collider,y,I.colourAt),st=oa(c,b,r.mouth,I.colourAt),dt=oe(e).length;C.add(w.parts,st.parts);let B=()=>A.get(j),S=0,rn=!1,H=null,U=1/0,W=ur(c),G=null,sn=new L,K=null,cn=(e,n,r,i)=>({activity:`scratch`,label:n,...r,lasts:i,then(){let{position:n,facing:r}=P.pose(1);j=e,t.prepare(e),B().leave(n,r)}}),q=ue({offerAt(t,n){if(W.inCrown(t))return{activity:`nap`,label:`Have a nap`,x:t.x,z:t.z,facing:n};if(Y?.near(t))return cn(`home`,`Go home`,Y.scratch,1.5);let r=O.find(e=>e.near(t));return r?cn(r.gate.to,e===`woods`?om[r.gate.to]:`Back to the forest`,r.scratch,.9):null},closeEnough:({activity:e,x:t,z:n},r)=>e===`nap`||e===`take`&&Math.hypot(t-r.x,n-r.z)<.12}),J=ce,T=0,ln=()=>{if(G)return;if(w.busy())return a.takeJump(),T=0,P.step(new L,!1);let e=a.takeJump();e&&q.stop();let{position:t,facing:n}=P.pose(1),r=q.steer(t);if(r)return P.step(r.direction,!1,r.facing);if(K){if(!P.movement().grounded)return P.step(K,!1,void 0,nm);K=null}let i=F.direction(a.forward(),a.side()),{grounded:o}=P.movement();if(W.tryHold(t,n,i,o,.016666666666666666)){q.stop();return}let s=o&&i.length()===0&&function(e,t,n,r){let i=ct(e,t,n);return i!==null&&n.y-i<to?null:new L(Math.sin(r)*no,0,Math.cos(r)*no)}(x,P.collider,t,n)||o&&it(t,i)||i,l=a.creep();T=s.length()>.8&&!l?T+M:0;let u=l?cp:T>lp?sp:ce;J=u<J?u:Math.min(u,J+up*M);let d=t.y<c.water-em?dp:1;P.step(s,e,void 0,J*d)};Object.values(_.pictures).forEach(e=>n.initTexture(e)),await n.compileAsync(C,F.camera);let un=e=>{let t=W.update(a.forward(),a.side(),a.takeJump(),e),{letGo:n}=t;G=n?null:t.hold,n&&(P.place(n.position,n.facing),T=0,n.leap&&(K=new L(Math.sin(n.facing),0,Math.cos(n.facing)),P.step(K,!0,n.facing,nm)))};return{scene:C,view:F,arrive(e){le(C,r),j=A.has(e)?e:j,B().arrive(),R.reset(),S=0,a.allowCreep(!0)},label:()=>B().busy()?null:W.climbing()?W.label():w.label()??(w.busy()?null:q.label()),press(){W.climbing()?W.press():B().busy()||w.busy()||(w.label()?(q.stop(),w.press(P.pose(1).position)):q.press())},pickUp(){let{position:e,facing:t}=P.pose(1);if(W.climbing()||B().busy()||w.busy()||r.mouth.holding()||!P.movement().grounded||q.now()?.activity===`take`)return;let n=st.within(e,t);H=n?.find??null;let{x:i,z:a}=n??e;q.begin({activity:`take`,label:``,x:i,z:a,facing:n?.facing??t})},update(n){tn.value=(tn.value+n)%3600,function(e){for(let t of rs)t.z=Math.min(100,t.z+e)}(n),Y?.light.update(n);let o=null;for(let e of A.values())o=e.update(n)??o;W.climbing()&&un(n);let l=P.pose(m.update(n,ln)),u=!o&&!G&&a.creep()&&P.movement().grounded;S=Math.abs(S-Number(u))<.01?Number(u):S+(Number(u)-S)*(1-Math.exp(-7*n));let d=!o&&!G&&P.movement().grounded&&!q.now(),{flying:f,landed:p,splash:g}=w.update(l.position,l.facing,{speed:P.movement().speed,low:u,free:d},n);p&&P.place(p.position,p.facing);let{position:_,facing:v}=o??G??f??p??l,y=o?.movement??f?.movement??(G?{speed:G.speed,rise:0,grounded:!0}:{...P.movement(),low:S}),[b,C]=o?[0,0]:[a.forward(),a.side()];o&&a.takeJump();let X=G?null:o?_.y:ct(x,P.collider,_),{sink:Z,pitch:D,roll:O}=R.update(_,v,X,y.grounded,n),k=G?G.pitch:D;r.model.position.copy(_).y-=Z,r.model.rotation.set(k,v,O,`YXZ`);let ne=X!==null&&c.groundAt(_.x,_.z)<X-.02&&X<c.water;r.shadow.update(r.model.position,v,ne?null:X,{pitch:k,roll:O}),o?.through||I.update(_.x,_.z,n),V.part(_.x,_.y,_.z),o||q.update(_,v,y.grounded&&!G,b!==0||C!==0,n);let re=G?{activity:`cling`}:o?void 0:q.now(),M=r.motion.update(y,o||G?0:f?f.height:ot(x,P.collider),n,re);if(r.outfit.update({...y,resting:re?.activity===`nap`},n),M.taken&&H){st.pickUp(H);let{name:t,colour:n}=ut(H),r=i(e);at({title:H.name,tag:t,colour:n,words:r===dt?`That's all ${r}! See them ${h[e]}.`:`${r} of ${dt} found. It's waiting ${h[e]}.`}),te(),H=null,U=1/0}st.update(_,n),!o&&W.canClimbFrom(_)&&ee(`climb`),(U-=n)<0&&(at({title:`${dt} things are hidden here`,words:`${im} ${h[e]}.`,lasts:9}),U=1/0),g&&s.splash(1),M.scratches&&s.scratch(),o?.creaks&&s.creak(),s.update({position:_,steps:M.steps,landing:M.landing,purring:M.napping,car:{near:0,side:0},floor:`soft`,water:np(c,F.camera)},n),o?.out&&(P.place(_.clone(),v),F.startBehind(_,v),ee(e===`woods`?`hunt`:`fish`),!rn&&!i(e)&&(U=am),rn=!0),F.closeIn(S),sn.copy(r.model.position),G&&(F.stayBehind(v,n),sn.x-=Math.sin(v)*rm,sn.z-=Math.cos(v)*rm),F.update(sn,G?0:b,G?0:C,n),w.film(F.camera,n);for(let e of A.values())e.film(F.camera,n);o?.through&&(I.clear(),r.mouth.empty(),U=1/0,se(),a.allowCreep(!1),t.leave(j))}}}function um({groundAt:e},{x:t,z:n,wide:r,top:i,lowTop:a,slopeFrom:o},s){let c={x:t+1.15,z:n+1},l=e(t,n),u=so(s,{x:t,z:n-r/2+.004}),d=y({wide:r,top:i,lowTop:a,slopeFrom:o},sm,0);d.parts.position.set(t-.013,l,n-r/2);let f={x:t+.3,z:n+r/2-.17,facing:-Math.PI/2};return{aside:c,leaf:u,light:d,scratch:f,near:({x:e,y:n,z:r})=>e>t+.1&&n<l+.3&&Math.hypot(f.x-e,f.z-r)<cm,doorway:st({leaf:u,glow:d.glow,x:t,z:n,aside:c,arriveAt:{x:t+2.6,z:n+.45},eye:new L(t+2.9,l+.85,n+1.5),subject:new L(t+.5,l+.42,n+.1),floorAt:e})}}export{lm as createOutdoors};