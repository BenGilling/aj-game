import{$ as p,A as lt,B,C as z,D as i,E as a,F as o,G as s,H as c,I as l,J as u,K as d,L as f,M as e,N as m,O as h,P as g,Q as _,R as v,S as y,T as b,U as x,V as S,W as C,X,Y,Z,_ as D,a as ee,at as O,b as te,c as ne,d as re,et as N,f as ie,g as ae,h as oe,i as A,it as j,j as M,k,l as se,m as ce,n as le,nt as ue,o as de,p as et,q as P,r as tt,rt as F,s as nt,t as I,tt as rt,u as it,v as at,w,x as ot,y as st,z as ct}from"./index-BoF0nFcH.js";var t=new URL(`forest-BGgwLOxd.glb`,import.meta.url).href,n=new URL(`heath-CJ2YhB4A.glb`,import.meta.url).href,r=new URL(`pool-CQR4Aeto.glb`,import.meta.url).href,ut={value:0},dt={value:new j(0,-10,0)},R=({haze:e,sky:t,thick:n,exposure:r},i)=>`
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
`,V=`
  float speck(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float patchy(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(speck(i), speck(i + vec2(1, 0)), f.x), mix(speck(i + vec2(0, 1)), speck(i + vec2(1, 1)), f.x), f.y);
  }
`,en=.185;function H(e,t,{spacing:n,across:r,millimetres:i},a,o){let[s,c]=t.size,l=i.length/r,u=t.water??-100,d=(e,t)=>i[Math.min(l-1,Math.max(0,t))*r+Math.min(r-1,Math.max(0,e))]/1e3,f=(e,t)=>{let r=Math.floor(e/n),i=Math.floor(t/n),a=e/n-r,o=t/n-i,[s,c,l,u]=[d(r,i),d(r+1,i),d(r,i+1),d(r+1,i+1)];return a+o<1?s+(c-s)*a+(l-s)*o:u+(l-u)*(1-a)+(c-u)*(1-o)};return{name:e,layout:t,solids:a,mood:o,wide:s,deep:c,spacing:n,across:r,down:l,water:u,groundAt:f,footing:e=>Math.max(e,u-en),depthAt:(e,t)=>Math.max(0,u-f(e,t)),lightArea:{low:-2,wide:s+4,deep:c+4},...function(e,t){let n=new j(...t).normalize(),r=R(e,n);return{paint:({uniforms:t={},shared:n=``,vertex:i,fragment:a,clearAir:o,small:s,...c})=>new N({...c,uniforms:{time:ut,visitor:dt,...t},vertexShader:`
      attribute vec4 light;
      uniform float time;
      uniform vec3 visitor;
      varying vec3 vSpot;
      ${n}
      ${V}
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
      ${V}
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
  }`,far:W(.88,.58),thick:[.0165,1.8],exposure:2.1,shade:new B(.4,.37,.42),sunlit:new B(1.18,.9,.62),shafts:`vec3(0.50, 0.35, 0.19)`,motes:{colour:`vec3(0.95, 0.85, 0.28)`,glow:1,size:.075,blinks:!0},grass:{root:`vec3(0.052, 0.082, 0.020)`,tip:`vec3(0.135, 0.165, 0.046)`,straw:`vec3(0.230, 0.180, 0.080)`,strawy:.75,longRoot:`vec3(0.085, 0.100, 0.026)`,longTip:`vec3(0.360, 0.270, 0.095)`},moss:`vec3(1.0)`,earth:`vec3(1.0)`,litter:`vec3(1.0)`,wet:.42,pool:null},pool:{haze:`
  vec3 hazeTowards(vec3 way) {
    float sunny = 0.5 + 0.5 * dot(normalize(way.xz + 1e-5), normalize(SUN.xz));
    return mix(vec3(0.230, 0.300, 0.300), vec3(0.62, 0.60, 0.46), smoothstep(0.45, 1.0, sunny));
  }`,sky:`
  vec3 skyTowards(vec3 way) {
    vec3 sky = mix(hazeTowards(way), vec3(0.260, 0.370, 0.450), smoothstep(0.05, 0.8, way.y));
    float near = max(dot(way, SUN), 0.0);
    return sky + vec3(1.0, 0.88, 0.62) * (0.35 * pow(near, 10.0) + 0.9 * pow(near, 260.0));
  }`,far:W(.94,.66),thick:[.02,1.55],exposure:1.95,shade:new B(.5,.56,.56),sunlit:new B(1.12,1.04,.86),shafts:`vec3(0.44, 0.42, 0.32)`,motes:{colour:`vec3(0.90, 0.92, 0.80)`,glow:.35,size:.035,blinks:!1},grass:{root:`vec3(0.040, 0.085, 0.026)`,tip:`vec3(0.120, 0.205, 0.060)`,straw:`vec3(0.180, 0.190, 0.080)`,strawy:.25,longRoot:`vec3(0.045, 0.090, 0.030)`,longTip:`vec3(0.200, 0.265, 0.095)`},moss:`vec3(0.86, 1.12, 0.92)`,earth:`vec3(1.75, 1.75, 1.72)`,litter:`vec3(1.18, 1.02, 0.86)`,wet:.95,pool:{shallow:`vec3(0.150, 0.330, 0.270)`,deep:`vec3(0.012, 0.115, 0.110)`}},heath:{haze:`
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
  }`,thick:[.0085,1.6],exposure:1.9,shade:new B(.62,.64,.72),sunlit:new B(1.3,1.12,.88),shafts:null,motes:{colour:`vec3(1.0, 0.92, 0.72)`,glow:.32,size:.03,blinks:!1},grass:{root:`vec3(0.070, 0.078, 0.026)`,tip:`vec3(0.215, 0.205, 0.075)`,straw:`vec3(0.340, 0.250, 0.110)`,strawy:.95,longRoot:`vec3(0.100, 0.095, 0.034)`,longTip:`vec3(0.420, 0.300, 0.125)`},moss:`vec3(1.10, 1.0, 0.86)`,earth:`vec3(2.35, 1.90, 1.38)`,litter:`vec3(1.05, 0.98, 0.92)`,wet:.45,pool:{shallow:`vec3(0.085, 0.060, 0.030)`,deep:`vec3(0.020, 0.018, 0.014)`}}},tn={woods:{url:t,way:`Back to the forest`,shape:()=>Promise.all([I(()=>import(`./layout-CDTF5fhq.js`),[],import.meta.url),I(()=>import(`./heights-B7D2fv9F.js`),[],import.meta.url),I(()=>import(`./solids-b4SSFQTq.js`),[],import.meta.url)])},pool:{url:r,way:`Follow the stream`,shape:()=>Promise.all([I(()=>import(`./layout-Df8olcDc.js`),[],import.meta.url),I(()=>import(`./heights-C0GksM-z.js`),[],import.meta.url),I(()=>import(`./solids-Dxnr664B.js`),[],import.meta.url)])},heath:{url:n,way:`Climb to the heath`,shape:()=>Promise.all([I(()=>import(`./layout-C0CvmR0K.js`),[],import.meta.url),I(()=>import(`./heights-Dg5eWXQK.js`),[],import.meta.url),I(()=>import(`./solids-BDJIPuhe.js`),[],import.meta.url)])}};async function nn(e){let[t,n,r]=await tn[e].shape();return H(e,t.default,n.default,r.default,G[e])}var rn=.36,K=1.1,an=.22,q=.75,J=.34,T=.85,on=1,sn=.55,cn=.27,ln=.13,un=2.2,dn=.42,er=.16,tr=[-.35,.45],nr=1.6,rr=.42,ir=.3,ar=.012,or=e=>e.boughs.map(([e,t,n,r,i,a,o])=>{let s=Math.hypot(n-e,r-t);return{x:e,z:t,y1:i,y2:a,half:o,long:s,way:new j((n-e)/s,0,(r-t)/s)}});function sr({solids:e,groundAt:t}){let n=or(e);function r(t){return e.climbing.find(({x:e,z:n,top:r,crown:i})=>i&&Math.abs(t.y-r)<.12&&Math.hypot(t.x-e,t.z-n)<.75)??null}function i(e,n){let r=Math.max(0,(n-t(e.x,e.z))/.2),i=Math.min(e.girth.length-2,Math.floor(r));return e.girth[i]+(e.girth[i+1]-e.girth[i])*Math.min(1,r-i)}let a=null,o=0,s=0,c=0,l=0,u=!1,d=1,f={position:new j,facing:0,pitch:0},p=null,m=(e,t,n)=>{let r=i(e,n)-ar;return{position:new j(e.x+Math.cos(t)*r,n,e.z+Math.sin(t)*r),facing:Math.atan2(-Math.cos(t),-Math.sin(t))}},h=e=>e.boughs.map(e=>({...n[e],turn:Math.atan2(n[e].way.z,n[e].way.x)})),g=()=>!a||p?null:h(a).find(({turn:e,y1:t})=>Math.abs(A(e-o))<1.7000000000000002&&s-t>tr[0]&&s-t<tr[1])??null,_=e=>{v(new j(e.x+e.way.x*rr,e.y1+(e.y2-e.y1)*rr/e.long,e.z+e.way.z*rr),Math.atan2(e.way.x,e.way.z),0,`stand`)},v=(e,t,n,r)=>{p={to:e,facing:t,time:0,pitch:n,then:r}};return{climbing:()=>a!==null,tryHold(n,i,p,h,g){let _=r(n);if(_){let[e,t]=[n.x-_.x,n.z-_.z];if((c=Math.hypot(e,t)>ir&&p.x*e+p.z*t>.6*Math.hypot(e,t)?c+g:0)<an)return!1;a=_,c=l=0,d=1,o=Math.atan2(t,e),s=_.top-.32,f={position:n.clone(),facing:i,pitch:0};let r=m(_,o,s);return v(r.position,r.facing,-Math.PI/2,`hold`),!0}let y=null;for(let t of e.climbing){let[e,r]=[t.x-n.x,t.z-n.z],i=Math.hypot(e,r),a=(p.x*e+p.z*r)/(i||1);i-t.radius<rn&&n.y<t.top-.05+(t.crown?0:.3)&&a>q&&(y=t)}return c=y?c+g*(h?1:2):0,!y||c<an?!1:(a=y,c=l=d=0,f={position:n.clone(),facing:i,pitch:0},o=Math.atan2(n.z-y.z,n.x-y.x),s=Math.max(n.y+.16,t(n.x,n.z)+J),u=!1,!0)},label:()=>g()?`Step on the branch`:null,press:()=>u=!0,canClimbFrom:({x:n,y:r,z:i})=>e.climbing.some(e=>Math.hypot(e.x-n,e.z-i)-e.radius<K&&r<t(n,i)+J),inCrown:e=>r(e)!==null,update(e,n,r,c){let y=a;if(p){p.time+=c/dn;let e=Math.min(1,p.time),t=e*e*(3-2*e),n=f.position.clone().lerp(p.to,t);n.y+=er*Math.sin(Math.PI*e);let r=f.facing+A(p.facing-f.facing)*t,i={position:n,facing:r,pitch:f.pitch+(p.pitch-f.pitch)*t,speed:1.2};if(e<1)return{hold:i,letGo:null};let o=p;return p=null,o.then===`hold`?{hold:i,letGo:null}:(a=null,{hold:i,letGo:{position:n,facing:r,leap:!1}})}let b=t(y.x+Math.cos(o)*(y.radius+.3),y.z+Math.sin(o)*(y.radius+.3)),x=e>0?e*T:e*on,S=y.crown?y.top-.05:y.top+.12,C={up:s,angle:o};s=Math.min(S,Math.max(b+J,s+x*c)),o-=n*sn*c/i(y,s);for(let e of h(y)){let t=e.y1-2*e.half,n=Math.asin(Math.min(1,(e.half+ln)/(y.radius+.05))),r=A(o-e.turn);if(Math.abs(r)>=n||s+cn<t||s-cn>e.y1)continue;let i=r+(r<0?-1:1)*un*c;o=e.turn+i,s<e.y1&&(s=Math.min(s,C.up))}if(!y.crown&&e>0&&s>=S-.001){let e=A(o-h(y)[0].turn);Math.abs(e)>nr&&(o-=Math.sign(e)*un*c)}let X=Math.hypot(s-C.up,A(o-C.angle)*y.radius)/(c||1);l+=((s<C.up-1e-5?-X:X)-l)*(1-Math.exp(-18*c)),d=Math.min(1,d+c/.28);let Y=d*d*(3-2*d),Z=m(y,o,s),D={position:f.position.clone().lerp(Z.position,Y),facing:f.facing+A(Z.facing-f.facing)*Y,pitch:-Math.PI/2*Y,speed:l},ee=Math.atan2(Math.cos(o),Math.sin(o));if(r){a=null;let e=y.radius+.3;return{hold:D,letGo:{position:new j(y.x+Math.cos(o)*e,s-.1,y.z+Math.sin(o)*e),facing:ee,leap:!0}}}if(d===1){f={position:D.position.clone(),facing:D.facing,pitch:D.pitch};let n=g();if(n&&(u||!y.crown&&e>0&&s>=n.y1))_(n);else if(y.crown&&e>0&&s>=S-.001)v(new j(y.x+Math.cos(o)*.12,y.top,y.z+Math.sin(o)*.12),D.facing,0,`stand`);else if(e<0&&s<=b+J+.001){let e=y.radius+.31,[n,r]=[y.x+Math.cos(o)*e,y.z+Math.sin(o)*e];v(new j(n,t(n,r),r),D.facing,0,`stand`)}}return u=!1,{hold:D,letGo:null}}}}var cr=.09,lr=.34,ur=5,dr=.1,ei=.02;function ti({solids:e}){let t=or(e);return(n,r)=>{for(let[i,{x:a,z:o,y1:s,y2:c,long:l,way:u}]of t.entries()){let[t,d]=[n.x-a,n.z-o],f=t*u.x+d*u.z,p=t*u.z-d*u.x;if(f<-.3||f>l+.2||Math.abs(p)>lr||Math.abs(n.y-(s+(c-s)*f/l))>cr)continue;let m=r.dot(u);!e.lying.includes(i)&&(m>0&&f>l-dr||m<0&&f<ei)&&(m=0);let h=Math.max(-1,Math.min(1,-p*ur));return new j(u.x*m+u.z*h,0,u.z*m-u.x*h).clampLength(0,1)}return null}}var L=1,ni=12,ri=7;function ii(e,{across:t,down:n,spacing:r,groundAt:i,footing:a}){let o=new Float32Array(t*n*3);for(let e=0;e<n;e++)for(let n=0;n<t;n++)o.set([n*r,a(i(n*r,e*r)),e*r],(e*t+n)*3);let s=[];for(let e=0;e<n-1;e++)for(let n=0;n<t-1;n++){let r=e*t+n;s.push(r,r+t,r+1,r+1,r+t,r+t+1)}e.createCollider(z.ColliderDesc.trimesh(o,new Uint32Array(s),z.TriMeshFlags.FIX_INTERNAL_EDGES))}function ai(e,[t,n,r,i,a,o,s]){let[c,l,u]=[r-t,o-a,i-n],d=Math.hypot(c,l,u),f=new X().setFromEuler(new S(-Math.asin(l/d),Math.atan2(c,u),0,`YXZ`)),p=new j(0,1,0).applyQuaternion(f);e.createCollider(z.ColliderDesc.cuboid(s*.8,s,d/2).setTranslation((t+r)/2-p.x*s,(a+o)/2-p.y*s,(n+i)/2-p.z*s).setRotation(f))}var oi=256,si=.75;function ci({lightArea:e,mood:t},n,r){let i=r.image,a=Math.round(oi*i.height/i.width),o=document.createElement(`canvas`);[o.width,o.height]=[oi,a];let s=o.getContext(`2d`,{willReadFrequently:!0});s.drawImage(i,0,0,oi,a);let c=s.getImageData(0,0,oi,a).data,l=new Set;n.traverse(e=>e instanceof d&&l.add(e.material));let u=t.shade.clone(),f=new B,p=e=>l.forEach(t=>t.color?.copy(e)),m=(t,n)=>{let r=Math.min(255,Math.max(0,Math.floor((t-e.low)/e.wide*oi))),i=Math.min(a-1,Math.max(0,Math.floor((1-(n-e.low)/e.deep)*a))),o=c[(i*oi+r)*4]/255;return o*o*4},h=(e,n,r)=>r.lerpColors(t.shade,t.sunlit,Math.min(1,m(e,n)/si));return{colourAt:h,lightAt:m,update(e,t,n){h(e,t,f),u.lerp(f,1-Math.exp(-5*n)),p(u)},clear:()=>p(new B(1,1,1))}}var li=.6,ui=.35,di=.21,ea=1.45,ta=1.7,na=.25;function ra({name:e,groundAt:t},n,r,i){let a=new c,o=new B,s=0,l=ce(e).filter(({id:e})=>!re(e)).map((e,r)=>{let o=n(e.id),{at:[s,c],top:l}=e;return o.position.set(s,l??t(s,c)+.004,c),o.rotation.y=r*2.4,i(s,c,o.material.color).multiplyScalar(ea),a.add(o),{find:e,thing:o}});return{parts:a,within(e,t){let n=null,r=li;for(let t of l){let{x:i,y:a,z:o}=t.thing.position,s=Math.hypot(i-e.x,o-e.z);s>=r||Math.abs(a-e.y)>ui||(n=t,r=s)}if(!n)return null;let{x:i,z:a}=n.thing.position,{along:o}=n.find,s=r>.05?Math.atan2(i-e.x,a-e.z):t;return o!==void 0&&(s=Math.abs(A(s-o))<Math.PI/2?o:o+Math.PI),{find:n.find,x:i-di*Math.sin(s),z:a-di*Math.cos(s),facing:s}},pickUp(e){let[{thing:t}]=l.splice(l.findIndex(t=>t.find===e),1);a.remove(t),r.take(t),s=0,it(e.id)},update(e,t){r.holding()&&(s+=t,r.shrink(1-Math.max(0,s-ta)/na),r.tint(i(e.x,e.z,o).multiplyScalar(ea)),s>1.95&&r.empty())}}}var ia=m?9:11,aa=m?26:62,oa=5;function sa({across:e,down:t,spacing:n},r){let i=new Float32Array(e*t),{position:a,light:o}=r.geometry.attributes,s=new u().position;for(let c=0;c<a.count;c++){s.fromBufferAttribute(a,c).applyMatrix4(r.matrixWorld);let[l,u]=[Math.round(s.x/n),Math.round(s.z/n)];l>=0&&u>=0&&l<e&&u<t&&(i[u*e+l]=o.getX(c))}return(t,r)=>i[Math.round(r/n)*e+Math.round(t/n)]}var ca=({layout:e})=>(t,n)=>{let[r,i,a,o]=e.longGrass;return Math.min(1,Math.max(0,(1.08-Math.hypot((t-r)/a,(n-i)/o))/.18))};function la(e){let t=e;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var ua=.2,da=.7,eo=.9,to=.34,no=1.2;function ro({groundAt:e},t,n){let{x:r,z:i,facing:a}=t,o={x:-Math.sin(a),z:-Math.cos(a)},s={x:o.z,z:-o.x},c=(e,t=0)=>({x:r+o.x*e+s.x*t,z:i+o.z*e+s.z*t}),l=e(r,i),u=io(n,c(0,eo/2)),[d,f]=[c(2.9,1.2),c(.3)];return{gate:t,leaf:u,scratch:{...c(to),facing:a},near:e=>Math.hypot(c(to).x-e.x,c(to).z-e.z)<no&&Math.abs(e.y-l)<.6,doorway:w({leaf:u,glow:()=>{},x:r,z:i,aside:c(.75),arriveAt:c(1.9),eye:new j(d.x,Math.max(l,e(d.x,d.z))+.9,d.z),subject:new j(f.x,l+.4,f.z),floorAt:e,outwards:a+Math.PI})}}function io(e,{x:t,z:n}){let r=new c;return r.position.set(t,0,n),e.matrix.premultiply(new s().makeTranslation(-t,0,-n)),e.frustumCulled=!1,r.add(e),r}var E=`varying vec2 vPlace;
varying vec4 vLight;
`,Q=`spot = (modelMatrix * vec4(position, 1.0)).xyz;
vPlace = vec2(uv.x, 1.0 / spread - uv.y) * spread;
vLight = light;
`,ao=`vLight.rgb * vLight.rgb * 4.0`;function oo(e,t,n,r){let{paint:i}=e,a=`const float spread = ${n.toFixed(1)};
`,o=e=>i({uniforms:{picture:{value:e}},shared:`${E}uniform sampler2D picture;`,vertex:a+Q,fragment:`colour = texture2D(picture, vPlace).rgb * ${ao};`}),s=(e,t)=>i({uniforms:{picture:{value:e}},shared:`${E}uniform sampler2D picture;`,vertex:a+Q,fragment:`
      colour = texture2D(picture, vPlace).rgb;
      float edge = colour.g - texture2D(picture, vPlace + vec2(0.0016, -0.0028)).g;
      colour *= clamp(1.0 + edge * ${t.toFixed(1)}, 0.55, 1.6);
      colour *= ${ao};`});switch(t){case`oak`:return s(r.oak,4.5);case`birch`:return s(r.birch,.8);case`pine`:return s(r.pine,3.5);case`beech`:return s(r.beech,1.6);case`stone`:return o(r.stone);case`litter`:return o(r.litter);case`plain`:return i({shared:E,vertex:a+Q,fragment:`colour = ${ao};`});case`leaves`:return so(e,r.leaves,a);case`fresh`:return so(e,r.fresh,a);case`ground`:return co(e,r,a);case`water`:return lo(e,a);case`pool`:return uo(e,a);default:throw Error(`There is no forest surface called ${t}.`)}}function so({paint:e},t,n){return e({side:2,small:!0,alphaToCoverage:!0,uniforms:{picture:{value:t}},shared:`${E}uniform sampler2D picture;`,vertex:`${n}${Q}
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
      colour = leaf.rgb * ${ao};`})}function co({paint:e,mood:t},n,r){return e({uniforms:{litter:{value:n.litter},moss:{value:n.moss},earth:{value:n.earth},glow:{value:n.light}},shared:`${E}uniform sampler2D litter, moss, earth, glow;`,vertex:r+Q,fragment:`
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
      colour *= lit * lit * 4.0;`})}function lo({paint:e},t){return e({transparent:!0,depthWrite:!1,shared:E,vertex:t+Q,fragment:`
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
      vec3 lit = ${ao};
      vec3 seen = farTowards(normalize(bounced * vec3(1.0, 1.4, 1.0))) * (0.22 + 0.75 * min(lit.g * 1.6, 1.0));
      vec3 deep = vec3(0.034, 0.030, 0.017) * (0.35 + lit);
      colour = mix(deep, seen, glancing);
      solid = mix(0.50, 0.97, glancing);`})}function uo({paint:e,mood:t},n){let{shallow:r,deep:i}=t.pool;return e({transparent:!0,depthWrite:!1,uniforms:{rings:{value:es}},shared:`${E}uniform vec4 rings[${es.length}];`,vertex:n+Q,fragment:`
      vec2 spot = vSpot.xz;
      float slow = time * 0.16;
      float here = patchy(spot * 1.7 + slow) + 0.5 * patchy(spot * 4.1 - slow * 2.0);
      float east = patchy((spot + vec2(0.1, 0.0)) * 1.7 + slow) + 0.5 * patchy((spot + vec2(0.1, 0.0)) * 4.1 - slow * 2.0);
      float south = patchy((spot + vec2(0.0, 0.1)) * 1.7 + slow) + 0.5 * patchy((spot + vec2(0.0, 0.1)) * 4.1 - slow * 2.0);
      vec2 tilt = vec2(here - east, here - south) * 0.075;
      // Rings spreading from fish and paws. Each is x, z, seconds since it began, and how strong it is.
      for (int i = 0; i < ${es.length}; i++) {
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
      vec3 lit = ${ao};
      float under = vLight.a * 2.0;
      float murk = 1.0 - exp(-under * 2.1 / max(0.35, -way.y));
      vec3 body = mix(${r}, ${i}, smoothstep(0.15, 1.2, under)) * (0.30 + lit * 0.9);
      vec3 seen = farTowards(normalize(bounced * vec3(1.0, 1.25, 1.0))) * (0.40 + 0.60 * min(lit.g * 1.3, 1.0));
      colour = mix(body, seen, glancing);
      solid = clamp(max(murk * 0.86, glancing) * smoothstep(0.0, 0.03, under + 0.012), 0.0, 1.0);`})}var es=Array.from({length:8},()=>new O(0,0,100,0)),ts=0;function ns(e,t,n){es[ts].set(e,t,0,n),ts=(ts+1)%es.length}var rs=.35,is=.55,as=.72,os=.3,ss=.1,cs=[.75,-.75,1.3,-1.3,.2,-.2],ls=.14,us={potters:.75,flees:2.7,hop:.004,hops:7,leap:.008,leaps:9.5,rocks:0,alert:-.55,shade:[.034,.05]},ds={...us,potters:.55,hop:.022,hops:3.5,alert:-.12},ec={potters:.9,flees:2.6,hop:0,hops:0,leap:0,leaps:0,rocks:0,alert:-.16,shade:[.018,.05],darts:!0},tc={rabbit:{potters:.5,flees:3.1,hop:.03,hops:2.4,leap:.085,leaps:3.4,rocks:.22,alert:-.16,shade:[.06,.11]},squirrel:{potters:.6,flees:3.2,hop:.026,hops:2.8,leap:.07,leaps:3.8,rocks:.24,alert:-.22,shade:[.045,.11]},stoat:{potters:.7,flees:3.3,hop:.018,hops:3.2,leap:.055,leaps:4.4,rocks:.28,alert:-.3,shade:[.032,.13]},weasel:{potters:.8,flees:3.4,hop:.013,hops:4,leap:.042,leaps:5.2,rocks:.28,alert:-.32,shade:[.024,.09]},"common-frog":{potters:.42,flees:2.3,hop:.05,hops:1.8,leap:.13,leaps:2.6,rocks:.35,alert:-.14,shade:[.03,.036]},"common-lizard":ec,"palmate-newt":{...ec,potters:.2,flees:1.9,shade:[.012,.035],darts:!1},hedgehog:{potters:.34,flees:1.7,hop:.004,hops:4,leap:.01,leaps:7,rocks:.05,alert:-.18,shade:[.065,.1]},"water-vole":{...us,potters:.5,flees:2.5,alert:-.3,shade:[.05,.09]},moorhen:{...ds,potters:.4,hop:.006,hops:4.5,shade:[.055,.09]},"slow-worm":{...ec,potters:.16,flees:1.3,alert:0,shade:[.02,.15],darts:!1},"great-crested-newt":{...ec,potters:.2,flees:1.8,shade:[.02,.07],darts:!1},"pygmy-shrew":{...us,potters:.85,hop:.002,hops:11,shade:[.02,.035]},"brown-hare":{potters:.45,flees:3.6,hop:.03,hops:1.9,leap:.12,leaps:3,rocks:.24,alert:-.1,shade:[.075,.15]},"grass-snake":{...ec,potters:.3,flees:1.9,alert:0,shade:[.045,.26],darts:!1},"natterjack-toad":{...us,potters:.28,flees:1.6,hop:.002,hops:5,leap:.004,leaps:8,alert:-.12,shade:[.03,.036]},nightjar:{...ds,potters:.12,hop:.004,hops:2,alert:0,shade:[.05,.1]},"sand-lizard":{...ec,shade:[.024,.07]}},nc=({id:e,kind:t})=>tc[e]??(t===`bird`?ds:us),rc=[{sees:2.4,nervous:1.35,reacts:.3,busy:[2.6,4.6]},{sees:2.9,nervous:1.5,reacts:.24,busy:[2.3,4]},{sees:3.4,nervous:1.6,reacts:.19,busy:[2,3.3]},{sees:3.9,nervous:1.8,reacts:.145,busy:[1.6,2.8]}],ic=[1,1.7],ac=3,oc=.6,sc=1.5,cc=.2,lc=.55,uc=.5,dc=2,el=4.2,tl=1.9,nl=(e,[t,n])=>t+(n-t)*e(),$=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n;function rl(e,t,n,r,i=Math.random){let a=rc[e.hard-1],o=e.kind===`moth`,s=nc(e),c=(()=>{let e=new j;for(let n=0;n<12;n++){let[n,a]=[i()*Math.PI*2,Math.sqrt(i())];if(e.set(t[0]+Math.cos(n)*a*t[2],0,t[1]+Math.sin(n)*a*t[3]),r(e.x,e.z))break}return e.y=n(e.x,e.z),e})(),l=c.clone(),u=new j,d=i()*10,f=nl(i,a.busy),p=i()*1.5,m=0,[h,g]=[i()*Math.PI*2,k(e)],_=e=>{b.mood=e,m=0},v=()=>o?.24+.1*Math.sin(d*1.7)+.05*Math.sin(d*4.3):0,y=a=>{let{position:u}=b;if(o){l.set(c.x+.3*Math.sin(d*.9),0,c.z+.3*Math.sin(d*.62+1));let[e,t]=[l.x-u.x,l.z-u.z];u.x+=e*(1-Math.exp(-3*a)),u.z+=t*(1-Math.exp(-3*a));let r=n(u.x,u.z)+(b.looking?v():v()*.55);u.y+=(r-u.y)*(1-Math.exp(-4*a)),Math.hypot(e,t)>.02&&(b.facing=$(b.facing,Math.atan2(e,t),1-Math.exp(-4*a)));return}if(b.looking){b.pitch+=(s.alert-b.pitch)*(1-Math.exp(-12*a));return}let[f,m]=[l.x-u.x,l.z-u.z],h=Math.hypot(f,m);if(p-=a,h<.03){let n=e.kind===`bird`?.45*Math.max(0,Math.sin(d*5))**3*1.6:s.darts?0:.1+.05*Math.sin(d*16);if(b.pitch+=(n-b.pitch)*(1-Math.exp(-18*a)),p<0){p=.8+i()*1.8;let[e,n]=[i()*Math.PI*2,t[2]?.15+i()*.35:0],[a,o]=[c.x+Math.cos(e)*n,c.z+Math.sin(e)*n];r(a,o)&&l.set(a,0,o)}return}b.facing=$(b.facing,Math.atan2(f,m),1-Math.exp(-14*a));let g=Math.min(h,s.potters*(s.darts?Math.max(0,Math.sign(Math.sin(d*5)))*1.6:1)*a);u.x+=f/h*g,u.z+=m/h*g,b.pitch*=Math.exp(-10*a),u.y=n(u.x,u.z)+s.hop*Math.abs(Math.sin(d*Math.PI*s.hops))},b={species:e,mood:g?`arriving`:`calm`,position:c.clone(),facing:h,pitch:0,looking:!1,alarm:0,flying:g,size:1,reacts:a.reacts,update(e,t){d+=t,m+=t;let{position:l,mood:p}=b;if(p===`arriving`){let e=Math.min(1,m/2.6),t=(1-e)**2;l.set(c.x-Math.sin(h)*5*t,c.y+v()*e+3.4*t,c.z-Math.cos(h)*5*t),b.facing=h,b.flying=o||e<1,e===1&&_(`calm`);return}if(p===`fleeing`){if(g){b.flying=!0;let e=o?2.2:3.6;l.addScaledVector(u,e*t),l.y+=(o?1.5:2.3)*Math.min(1,.4+m*1.5)*t,b.pitch+=(-.45-b.pitch)*(1-Math.exp(-8*t)),b.facing=$(b.facing,Math.atan2(u.x,u.z),1-Math.exp(-12*t)),l.y>n(l.x,l.z)+el&&_(`gone`);return}let e=Math.atan2(u.x,u.z)+.5*Math.sin(m*7);b.facing=$(b.facing,e,1-Math.exp(-20*t));for(let e of[0,.7,-.7,1.4,-1.4]){let[i,a]=[l.x+Math.sin(b.facing+e)*s.flees*t,l.z+Math.cos(b.facing+e)*s.flees*t];if(r(i,a)){l.set(i,n(i,a)+s.leap*Math.abs(Math.sin(m*Math.PI*s.leaps)),a);break}}b.pitch=-s.rocks*Math.sin(m*2*Math.PI*s.leaps),b.size=Math.min(1,Math.max(0,(dc-m)/.25)),m>dc&&_(`gone`);return}if(p===`caught`){m>tl&&b.bolt(e.position);return}if(p===`gone`)return;(f-=t)<0&&(b.looking=!b.looking,f=nl(i,b.looking?ic:a.busy));let x=Math.hypot(e.position.x-l.x,e.position.z-l.z),S=Math.max(0,1-x/(a.sees*(e.loud>1?sc:1))),C=a.nervous*e.loud*S**.7*(b.looking?ac:oc)*(e.hidden?uc:1);b.alarm=Math.max(0,b.alarm+(C-(C<cc?cc:0))*t),b.alarm>=1?b.bolt(e.position):b.alarm>lc&&!o?(b.mood=`wary`,b.pitch+=(-.25-b.pitch)*(1-Math.exp(-14*t)),b.facing=$(b.facing,Math.atan2(e.position.x-l.x,e.position.z-l.z),1-Math.exp(-8*t))):(b.mood=`calm`,y(t))},bolt(e){u.set(b.position.x-e.x,0,b.position.z-e.z),u.lengthSq()<1e-4&&u.set(Math.sin(b.facing),0,Math.cos(b.facing)),u.normalize(),b.alarm=1,b.looking=!1,_(`fleeing`)},catch(){b.alarm=0,b.looking=!1,b.pitch=0,_(`caught`)}};return b}var il=.035,al=.42,ol=.05,sl=[2.2,4.4],cl=[2.4,3.6],ll=.16,ul=2.6,dl=1.1,eu=1.9,tu=1.5,nu=.2,ru=.8;function iu(e,t,{water:n,depthAt:r},i,a){let o=rc[e.hard-1],s=()=>{let e=new j(t[0],0,t[1]);for(let n=0;n<16;n++){let[n,r]=[a()*Math.PI*2,Math.sqrt(a())];if(e.set(t[0]+Math.cos(n)*r*t[2],0,t[1]+Math.sin(n)*r*t[3]),i(e.x,e.z))break}return e},c=(e,t)=>n-Math.max(il,Math.min(al,r(e,t)-ol)),l=s(),u=new j,d=a()*10,f=1+a()*sl[1],p=0,m=1,h=s();h.y=c(h.x,h.z);let g={species:e,mood:`calm`,position:h,facing:a()*6,pitch:0,looking:!0,alarm:0,flying:!1,size:0,reacts:o.reacts,wiggle:0,update(r,_){d+=_,p+=_;let{mood:v}=g;if(v===`gone`)return;if(v===`caught`){g.wiggle=.5*Math.sin(d*9)*Math.max(0,Math.sin(d*2.6)),g.pitch=0,p>eu&&g.bolt(r.position);return}if(v===`fleeing`){g.facing=$(g.facing,Math.atan2(u.x,u.z)+.4*Math.sin(p*8),1-Math.exp(-14*_)),g.wiggle=.5*Math.sin(d*30);let[e,n]=[h.x+Math.sin(g.facing)*ul*_,h.z+Math.cos(g.facing)*ul*_];i(e,n)?[h.x,h.z]=[e,n]:u.set(t[0]-h.x+a()-.5,0,t[1]-h.z+a()-.5).normalize(),h.y+=(c(h.x,h.z)-h.y)*(1-Math.exp(-6*_)),g.size=Math.min(g.size,Math.max(0,(dl-p)/.4)),p>dl&&(g.mood=`gone`);return}g.size=Math.min(1,g.size+_/.8),(f-=_)<0&&(g.looking=!g.looking,f=g.looking?nl(a,sl):nl(a,cl)*(1.15-.12*e.hard),g.looking||ns(h.x,h.z,.35));let y=Math.hypot(r.position.x-h.x,r.position.z-h.z),b=Math.max(0,1-y/(o.sees*ru*(r.loud>1?tu:1))),x=o.nervous*r.loud*b**.7*(g.looking?.9:.6);if(g.alarm=Math.max(0,g.alarm+(x-(x<nu?nu:0))*_),g.alarm>=1)return g.bolt(r.position);let[S,C]=[l.x-h.x,l.z-h.z];if(Math.hypot(S,C)<.08)l.copy(s());else{g.facing=$(g.facing,Math.atan2(S,C),1-Math.exp(-2.2*_));let e=ll*(g.looking?1:.35)*_,[t,n]=[h.x+Math.sin(g.facing)*e,h.z+Math.cos(g.facing)*e];i(t,n)?[h.x,h.z]=[t,n]:(l.copy(s()),g.facing=$(g.facing,Math.atan2(l.x-h.x,l.z-h.z),1-Math.exp(-5*_)))}g.wiggle=.22*Math.sin(d*(g.looking?7:4.5)),m+=(Number(g.looking)-m)*(1-Math.exp(-2.6*_));let X=n-il+(c(h.x,h.z)-n+il)*m;g.pitch=Math.max(-.4,Math.min(.4,(h.y-X)*4)),h.y=X},bolt(e){g.mood===`caught`&&h.set(e.x+Math.sin(g.facing)*.3,n,e.z+Math.cos(g.facing)*.3),i(h.x,h.z)||(h.copy(s()).y=n),u.set(h.x-e.x,0,h.z-e.z).normalize(),g.alarm=1,g.looking=!0,g.mood=`fleeing`,p=0,ns(h.x,h.z,1)},catch(){g.alarm=0,g.looking=!1,g.mood=`caught`,p=0,ns(h.x,h.z,1)}};return g}var au=[8,4,2,1],ou=[9,22],su=4.5,cu=.075,lu=.16,uu=7.5,[du,ed,td]=[`#fff3d6`,`#f0a63c`,`#e2452f`].map(e=>new B(e)),nd=1.45;function rd(e,t,n,r,i=Math.random){let{layout:a,solids:o,groundAt:s,water:l}=e,u=h.filter(({area:t})=>t===e.name),p=new c,m=[],g=[],[y,b]=[function(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`);t.beginPath(),t.arc(32,32,25,0,Math.PI*2),t.fillStyle=`#fff`,t.fill(),t.lineWidth=7,t.strokeStyle=`rgb(30 22 14 / 55%)`,t.stroke();let n=new f(e);return n.colorSpace=_,n}(),new v(1,20).rotateX(-Math.PI/2)];a.about.forEach(({many:e},t)=>{for(let n=0;n<e;n++)g.push({group:t,time:n*1.5})});let x=(e,t)=>o.trunks.every(([n,r,i])=>Math.hypot(n-e,r-t)>i+lu)&&o.boxes.every(([n,r,i,a])=>e<n-lu||e>i+lu||t<r-lu||t>a+lu),S=(t,n)=>e.depthAt(t,n)>cu&&x(t,n),C=(e,t)=>e>1.2&&t>1.2&&e<a.size[0]-1.2&&t<a.size[1]-1.2&&x(e,t)&&(s(e,t)>l||X(e,t)>l),X=(e,n)=>{let r=s(e,n),i=t.castRay(new z.Ray({x:e,y:r+.6,z:n},{x:0,y:-1,z:0}),1,!0,z.QueryFilterFlags.EXCLUDE_KINEMATIC);return i?Math.max(r,r+.6-i.timeOfImpact):r},Y=e=>{let{kinds:t}=a.about[e],n=u.filter(e=>t.includes(e.kind)&&(e.hard===1||!m.some(({creature:t})=>t.species===e))),r=i()*n.reduce((e,{hard:t})=>e+au[t-1],0);return n.find(({hard:e})=>(r-=au[e-1])<0)??n[0]},Z=(t,r)=>{let o=Y(t);if(!o)return!1;let s=a.wildlife[o.id],c=s[Math.floor(i()*s.length)],l=o.kind===`fish`,u=l?iu(o,c,e,S,i):rl(o,c,X,C,i),{position:f}=u;if(Math.hypot(f.x-r.position.x,f.z-r.position.z)<su||!(l?S:C)(f.x,f.z))return!1;let h=n(o.id),g=new ue(new F({map:y,transparent:!0,depthTest:!1,depthWrite:!1})),_=new d(b,new P({color:`#000`,transparent:!0,opacity:.3,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return p.add(h.model,g,_),m.push({creature:u,looks:h,marker:g,shade:_,beat:i()*6,group:t}),!0},D=e=>{p.remove(e.looks.model,e.marker,e.shade);for(let t of[e.looks.model.children[0],e.marker,e.shade])t.material.dispose();m.splice(m.indexOf(e),1),g.push({group:e.group,time:ou[0]+i()*(ou[1]-ou[0])})},ee=(e,t,n)=>{let{creature:i,looks:a,marker:o,shade:s}=e,{position:c,facing:u,pitch:d,size:f,flying:p,species:m,alarm:h,mood:g}=i,_=m.kind===`moth`,v=m.kind===`fish`;a.model.position.copy(c),a.model.rotation.set(d,u,0,`YXZ`),a.model.scale.setScalar(Math.max(.001,f));let y=p||g===`fleeing`;k(m)&&(e.beat+=n*(_?y?46:14:60),a.open(y&&g!==`caught`),a.flap(g===`caught`?.9:_?.35+.75*Math.sin(e.beat):.15+.85*Math.sin(e.beat))),v&&a.bend(i.wiggle??0),r(c.x,c.z,a.tint).multiplyScalar(nd);let b=v?c.y:X(c.x,c.z);s.visible=!v;let x=c.y-b;s.position.set(c.x,b+.004,c.z);let[S,C]=nc(m).shade;s.scale.set(S,1,C).multiplyScalar(f*(1+x)),s.rotation.y=u,s.material.opacity=.34*Math.max(0,1-x/1.2);let Y=Math.hypot(c.x-t.position.x,c.z-t.position.z),Z=g===`calm`||g===`wary`?Math.min(1,Math.max(0,(uu-Y)/1.5)):0;o.visible=Z>0,o.position.set(c.x,v?l+.22:c.y+(_?.16:.25),c.z),o.scale.setScalar(.045+.05*h+(i.looking&&!v?.022:0)),o.material.opacity=Z*(v&&i.looking?.3:.92),h<.5?o.material.color.lerpColors(du,ed,h*2):o.material.color.lerpColors(ed,td,h*2-1)};return{parts:p,creatures:()=>m.map(({creature:e})=>e),floor:X,update(e,t){for(let n of[...g])n.time-=t,n.time>0||(Z(n.group,e)?g.splice(g.indexOf(n),1):n.time=.5);for(let n of[...m])n.creature.update(e,t),n.creature.mood===`gone`?D(n):ee(n,e,t)}}}var id=1.7,ad=1,od=4.6,sd=.2,cd=.2,ld=.2,ud=2,dd=.45,ef={still:.25,low:.04,creep:.32,walk:2.6,run:6},tf={};async function nf(e,t){let n=await new g().setMeshoptDecoder(M).loadAsync(t),r=n.parser.json.textures,i=await n.parser.getDependencies(`texture`),a=Object.fromEntries(await Promise.all(r.map(async({name:e},t)=>{let n=i[t],r=e!==`leaves`&&e!==`fresh`&&e!==`light`,a=n.image;return m&&r&&a.width>1024&&(n.image=await createImageBitmap(a,{resizeWidth:1024,resizeHeight:1024,resizeQuality:`high`}),a.close()),n.wrapS=n.wrapT=r?Z:ct,n.colorSpace=e===`light`?``:_,n.anisotropy=e===`light`?1:r?8:2,n.needsUpdate=!0,[e,n]}))),o={...tf,...a};e.name===`woods`&&Object.assign(tf,a,{light:void 0}),n.scene.updateMatrixWorld(!0);let s=[];n.scene.traverse(e=>e instanceof d&&!(m&&e.name.startsWith(`extra`))&&s.push(e));let c=new Map;for(let t of s){let{name:n,userData:r}=t.material;c.has(n)||c.set(n,oo(e,n,r.spread,o)),t.geometry.setAttribute(`light`,t.geometry.attributes.color),t.geometry.deleteAttribute(`color`),t.material=c.get(n),t.matrixAutoUpdate=!1,(n===`leaves`||n===`fresh`)&&(t.renderOrder=.5)}return{parts:s,ground:(e=>s.find(t=>t.name===e))(`ground`),leaves:Object.fromEntries(s.filter(({name:e})=>e===`door`||e.startsWith(`gate`)).map(e=>[e.name,e])),pictures:o}}function rf({paint:e}){let t=new d(new rt(60,48,24),e({side:1,depthWrite:!1,clearAir:!0,vertex:`spot = position + cameraPosition;`,fragment:`colour = farTowards(normalize(vSpot - cameraPosition));`}));return t.frustumCulled=!1,t.renderOrder=1,t}function af({layout:e,groundAt:t,footing:n,wide:r,deep:i,paint:a},{colour:s,glow:c,size:u,blinks:d}){let f=la(5),p=m?90:160,h=[],g=[],[_,v,y,b]=e.glade;for(let e=0;e<p;e++){let a=e%3==0,o=f()*Math.PI*2,s=Math.sqrt(f())*1.2,c=a?_+Math.cos(o)*y*s:2+f()*(r-4),l=a?v+Math.sin(o)*b*s:2+f()*(i-4);h.push(c,n(t(c,l))+.35+f()*1.3,l),g.push(f()*100,.6+f()*.8)}let x=new l;x.setAttribute(`position`,new o(new Float32Array(h),3)),x.setAttribute(`uv`,new o(new Float32Array(g),2));let S=new Y(x,a({transparent:!0,depthWrite:!1,blending:2,clearAir:!0,shared:`varying float vGlow;`,vertex:`
      float t = time * uv.y + uv.x;
      spot = position + vec3(0.7 * sin(t * 0.31) + 0.25 * sin(t * 0.83), 0.22 * sin(t * 0.47) + 0.08 * sin(t * 1.3), 0.7 * cos(t * 0.27) + 0.25 * cos(t * 0.71));
      vGlow = ${d?`smoothstep(0.15, 0.9, sin(t * 0.9))`:`(0.6 + 0.4 * sin(t * 2.1)) * ${c.toFixed(2)}`};
      gl_PointSize = projectionMatrix[1][1] * ${u.toFixed(3)} * pixels / max(0.4, distance(spot, cameraPosition));`,uniforms:{pixels:{value:500}},fragment:`
      float out_ = length(gl_PointCoord - 0.5) * 2.0;
      float glow = (0.35 * pow(max(0.0, 1.0 - out_), 2.0) + 1.6 * smoothstep(0.22, 0.08, out_)) * vGlow;
      colour = ${s} * glow;
      solid = min(1.0, glow);`})),C=S.material;return C.vertexShader=`uniform float pixels;
${C.vertexShader}`,S.onBeforeRender=e=>{C.uniforms.pixels.value=e.domElement.height/2},S.frustumCulled=!1,S}var of=m?10:24,sf=2.6,cf=.55,lf=8;function uf({layout:e,groundAt:t,wide:n,deep:r,paint:i},a,s){let[c,u,f]=e.sun.from,p=new j(c,u*e.sun.steeper,f).normalize(),m=la(23),h=[];for(let e=0;e<6e3&&h.length<of;e++){let[e,t]=[2+m()*(n-4),2+m()*(r-4)];s(e,t)>cf&&h.every(([n,r])=>Math.hypot(e-n,t-r)>sf)&&h.push([e,t])}let g=[],_=[],v=[],y=[];for(let[e,n]of h){let r=g.length/3,[i,a]=[.35+m()*.75,m()];for(let[r,o]of[[-1,0],[1,0],[-1,1],[1,1]])g.push(e,t(e,n),n),_.push(r,o),v.push(i,a);y.push(...[0,1,2,1,3,2].map(e=>r+e))}let b=new l;b.setAttribute(`position`,new o(new Float32Array(g),3)),b.setAttribute(`uv`,new o(new Float32Array(_),2)),b.setAttribute(`habit`,new o(new Float32Array(v),2)),b.setIndex(y);let x=`vec3(${p.toArray().map(e=>e.toFixed(4)).join(`, `)})`,S=i({side:2,transparent:!0,depthWrite:!1,blending:2,clearAir:!0,shared:`varying vec2 vPlace;
varying float vStrength;
varying float vLuck;`,vertex:`
      // Always turned to face the camera, but only about the way the light travels.
      vec3 middle = position + ${x} * uv.y * ${lf.toFixed(1)};
      vec3 side = normalize(cross(${x}, cameraPosition - middle));
      spot = middle + side * uv.x * habit.x * (1.0 - 0.35 * uv.y);
      vPlace = uv;
      vLuck = habit.y;
      float far = distance(cameraPosition, middle);
      // Strongest when looking towards the sun, and gone before the camera walks into one.
      float facing = 0.5 + 0.5 * dot(normalize(middle - cameraPosition), ${x});
      vStrength = (0.25 + 1.0 * facing * facing) * smoothstep(1.2, 4.0, far) * (1.0 - smoothstep(20.0, 30.0, far))
        * (0.75 + 0.25 * sin(time * 0.35 + habit.y * 40.0));`,fragment:`
      float edge = 1.0 - abs(vPlace.x);
      float streaks = 0.55 + 0.45 * patchy(vec2(vPlace.x * 4.0 + vLuck * 90.0, time * 0.06));
      float glow = edge * edge * (3.0 - 2.0 * edge) * streaks * smoothstep(0.0, 0.12, vPlace.y) * (1.0 - smoothstep(0.35, 1.0, vPlace.y));
      colour = ${a};
      solid = glow * vStrength * 0.34;`});S.vertexShader=`attribute vec2 habit;
${S.vertexShader}`;let C=new d(b,S);return C.frustumCulled=!1,C.renderOrder=2,C}function df({layout:e},{position:t,matrixWorld:n}){let[r,i,a]=[1/0,0,0];for(let n of e.flowing)for(let e=1;e<n.length;e++){let[[o,s],[c,l]]=[n[e-1],n[e]],[u,d]=[c-o,l-s],f=Math.min(1,Math.max(0,((t.x-o)*u+(t.z-s)*d)/(u*u+d*d))),[p,m]=[o+u*f-t.x,s+d*f-t.z];Math.hypot(p,m)<r&&([r,i,a]=[Math.hypot(p,m),p,m])}let[o,,s]=n.elements;return{far:r,side:r>.01?(i*o+a*s)/r:0}}var ep=.13,tp=.05,np=.16;function rp({groundAt:e,footing:t}){let n=(n,r)=>t(e(n,r)),r=0,i=0,a=0;return{reset:()=>r=i=a=0,update(e,t,o,s,c){let l=o===null?1/0:e.y-o,u=s&&l<np,d=u&&Math.abs(o-n(e.x,e.z))<.02,[f,p]=[Math.sin(t),Math.cos(t)],m=(t,r)=>n(e.x+f*t+p*r,e.z+p*t-f*r),h={sink:u?l:0,pitch:d?Math.atan2(m(-.13,0)-m(ep,0),2*ep):0,roll:d?Math.atan2(m(0,tp)-m(0,-.05),2*tp):0},g=1-Math.exp(-14*c);return r+=(h.sink-r)*(u?1-Math.exp(-30*c):g),i+=(h.pitch-i)*g,a+=(h.roll-a)*g,{sink:r,pitch:i,roll:a}}}}var ip=3.3,ap=.7,op=.7,sp=1.6,cp=.55,lp=.03,up={distance:2.1,curtains:!1},dp=2.4,em=.32,tm=e?`If you spot something on the ground, stand by it and press F. There are hints`:`If you spot something on the ground, stand by it and tap Pick up. There are hints`,nm=13,rm={woods:`Back to the forest`,pool:`Follow the stream`,heath:`Climb to the heath`},im={middle:`#fff3d6`,edge:`#d9a45b`},am=.9;async function om(e,t){let{renderer:n,cat:r,controls:s,sounds:c}=t,d=await nn(e),{layout:f,groundAt:h,mood:g}=d,[_,v,b,S]=await Promise.all([te(),nf(d,tn[e].url),a(e),se(e)]),{world:Y}=_;(function(e,t){let{solids:n,layout:r,wide:i,deep:a}=t;ii(e,t);for(let[t,i,a,o=ri]of[...n.trunks,...r.door?.roots??[]])e.createCollider(z.ColliderDesc.cylinder((o+1)/2,a).setTranslation(t,(o-1)/2,i));for(let[t,r,i,a,o]of n.stones){let n=[];for(let e=0;e<12;e++){let[s,c]=[Math.cos(e*Math.PI/6),Math.sin(e*Math.PI/6)];n.push(t+s*i,o-1,r+c*a,t+s*i,o-.12,r+c*a,t+s*i*.72,o,r+c*a*.72)}e.createCollider(z.ColliderDesc.convexHull(new Float32Array(n)))}for(let t of[...n.boughs,...n.ramps])ai(e,t);for(let[t,r,i,a,o,s]of n.boxes)e.createCollider(z.ColliderDesc.cuboid((i-t)/2,(s-o)/2,(a-r)/2).setTranslation((t+i)/2,(o+s)/2,(r+a)/2));for(let[t,n,r,o]of[[i/2,L/2,i/2,L/2],[i/2,a-L/2,i/2,L/2],[L/2,a/2,L/2,a/2],[i-L/2,a/2,L/2,a/2]])e.createCollider(z.ColliderDesc.cuboid(r,ni/2,o).setTranslation(t,ni/2-1,n).setCollisionGroups(ae))})(Y,d),Y.step();let Z=function(e,t,n){let{groundAt:r,wide:i,deep:a,lightArea:s,paint:c,solids:d,mood:{grass:f}}=e,p=(e,t)=>d.boxes.some(([n,r,i,a])=>e>n-.05&&e<i+.05&&t>r-.05&&t<a+.05),h=ca(e),g=sa(e,t),_=la(11),v=function(e){let t=[],n=[],r=[];for(let i=0;i<ia;i++){let i=e()*Math.PI*2,[a,o]=[(e()-.5)*.15,(e()-.5)*.15],[s,c]=[Math.cos(i),Math.sin(i)],l=.6+.4*e(),u=.02+.1*e(),d=.0018+.0016*e(),f=e(),p=t.length/3;for(let[e,r]of[[0,1],[.5,.8],[1,0]]){let i=u*e*e;for(let u of r?[-1,1]:[0])t.push(a+s*d*r*u-c*i,l*e*(1-.12*e),o+c*d*r*u+s*i),n.push(f,e)}r.push(...[0,1,2,1,3,2,2,3,4].map(e=>p+e))}let i=new l;return i.setAttribute(`position`,new o(new Float32Array(t),3)),i.setAttribute(`uv`,new o(new Float32Array(n),2)),i.setIndex(r),i}(_),y=c({side:2,small:!0,uniforms:{glow:{value:n}},shared:`varying vec3 vBlade;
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
      spot.y -= up * smoothstep(${m?`7.0, 12.0`:`13.0, 21.0`}, distance(cameraPosition, root.xyz));
      vec2 place = vec2((root.x - ${s.low.toFixed(1)}) / ${s.wide.toFixed(1)}, 1.0 - (root.z - ${s.low.toFixed(1)}) / ${s.deep.toFixed(1)});
      vec3 lit = textureLod(glow, place, 1.0).rgb;
      lit = lit * lit * 4.0;
      float tall = instanceKind.x, tone = instanceKind.y;
      vec3 green = mix(${f.root}, ${f.tip}, uv.y);
      // Heath grass is part straw, in drifts, and each blade differs a little.
      float straw = smoothstep(0.35, 0.80, patchy(root.xz * 0.8) * 0.7 + uv.x * 0.45);
      green = mix(green, ${f.straw} * (0.45 + 0.75 * uv.y), straw * ${f.strawy.toFixed(2)}) * (0.75 + 0.5 * uv.x);
      vec3 gold = mix(${f.longRoot}, ${f.longTip}, uv.y);
      // Darker near the roots, where the blades shade each other.
      vBlade = mix(green, gold, tall) * tone * (0.45 + 0.75 * uv.y) * (lit * 1.25 + 0.02);`,fragment:`colour = vBlade;`});y.vertexShader=`attribute vec2 instanceKind;
${y.vertexShader}`;let b=[],S=new u;for(let e=0;e<i;e+=oa)for(let t=0;t<a;t+=oa){let n=[],i=[];for(let a=0;a<25*aa;a++){let a=e+_()*oa,o=t+_()*oa,[s,c,l,u]=[_(),_(),_(),_()],d=g(a,o);if(d<.25||s>d*1.05||p(a,o))continue;let f=h(a,o),m=(.055+.065*l)*(1+.5*d)*(1-f)+(.34+.2*l)*f;S.position.set(a,r(a,o)-.01,o),S.rotation.y=c*Math.PI*2,S.scale.set(1+f*.9,m,1+f*.9),S.updateMatrix(),n.push(S.matrix.clone()),i.push(f*(.65+.35*u),.75+.5*u)}if(!n.length)continue;let a=v.clone();a.setAttribute(`instanceKind`,new x(new Float32Array(i),2));let o=new C(a,y,n.length);n.forEach((e,t)=>o.setMatrixAt(t,e)),o.computeBoundingSphere(),b.push(o)}return{parts:b,part(e,t,n){dt.value.set(e,t,n)}}}(d,v.ground,v.pictures.light),O=new p,re=Object.values(v.leaves);O.add(rf(d),...v.parts.filter(e=>!re.includes(e)),...Z.parts),g.motes&&O.add(af(d,g.motes));let N=f.door&&sm(d,f.door,v.leaves.door),A=f.gates.filter(({to:e})=>v.leaves[`gate-${e}`]).map(e=>ro(d,e,v.leaves[`gate-${e.to}`]));N&&O.add(N.leaf,N.light.parts),O.add(...A.map(({leaf:e})=>e));let M=new Map(A.map(({gate:e,doorway:t})=>[e.to,t]));N&&M.set(`home`,N.doorway);let k=N?`home`:A[0].gate.to,ue=N?.aside??A[0].scratch,P=at(Y,{x:ue.x,z:ue.z,y:h(ue.x,ue.z)+.05}),F=ne(Y,P.collider,P.pose(1).position,n.domElement,up),I=ci(d,r.model,v.pictures.light);g.shafts&&O.add(uf(d,g.shafts,I.lightAt));let rt=rp(d),it=ti(d),w=function(e,t,n,r,a,o){let s=ca(e),c=rd(e,t,r,a,o),l=null,u=null,d=0,f=null,p=new z.Ball(.12),m=function(e,t){let n=0,r=!1,i=new j,a=new j,o=new X,s=new z.Ball(ls);return{start(n,o){a.copy(n).y+=ss;let c=0;for(let r of cs){let a=new j(Math.sin(o+r),os/as,Math.cos(o+r)),l={x:n.x,y:n.y+.2,z:n.z},u=e.castShape(l,{x:0,y:0,z:0,w:1},a,s,0,as,!0,void 0,void 0,t)?.time_of_impact??as;u<=c+.02||(c=u,i.set(l.x,l.y-.1,l.z).addScaledVector(a,u))}r=c>.3},stop(){r=!1},film(e,t){if((n=Math.min(1,Math.max(0,n+(r?t/rs:-t/is))))===0)return;let s=n*n*(3-2*n);o.copy(e.quaternion);let c=e.position.clone();e.position.copy(i),e.lookAt(a),e.quaternion.slerpQuaternions(o,e.quaternion.clone(),s),e.position.lerpVectors(c,i,s),e.position.y+=.35*Math.sin(Math.PI*s)}}}(t,n),h=(e,t)=>Math.atan2(t.x-e.x,t.z-e.z),g=(e,r)=>{let i={x:e.x,y:e.y+.3,z:e.z},a={x:r.x-e.x,y:0,z:r.z-e.z};return!t.castShape(i,{x:0,y:0,z:0,w:1},a,p,0,1,!0,void 0,void 0,n)};return{parts:c.parts,creatures:c.creatures,film:m.film,label:()=>l&&!u&&d<=0?`Pounce`:null,press(t){if(!l||u||d>0)return;let n=h(t,l.position),r=Math.max(0,Math.hypot(l.position.x-t.x,l.position.z-t.z)-sd),i=Math.max(cd,r/od),a=new j(t.x+Math.sin(n)*r,0,t.z+Math.cos(n)*r);a.y=c.floor(a.x,a.z),l.species.kind===`fish`&&(a.y=Math.max(e.footing(e.groundAt(a.x,a.z)),a.y)),u={from:t.clone(),to:a,facing:n,time:0,long:i,prey:l,won:r/od<l.reacts*(l.looking&&l.species.kind!==`fish`?.8:1)},l=null},busy:()=>u!==null||d>0,update(t,n,r,a){let{speed:o,low:p,free:_}=r,v={position:t,loud:u?0:p?o>.1?ef.creep:ef.low:o>2.2?ef.run:o>.1?ef.walk*Math.min(1,o/1.8):ef.still,hidden:p&&s(t.x,t.z)>.5};if(c.update(v,a),d=Math.max(0,d-a),f&&((f.mood!==`caught`||d<.1)&&m.stop(),f.mood===`caught`?(f.position.set(t.x+Math.sin(n)*.27,Math.max(t.y+.004,f.species.kind===`fish`?e.water+.03:-100),t.z+Math.cos(n)*.27),f.facing=n+2.2):f=null),u){let{from:t,to:r,long:o,won:s}=u,c=u.prey,l=u.time;u.time+=a;let p=Math.min(1,u.time/o);!s&&l<c.reacts&&u.time>=c.reacts&&c.mood!==`fleeing`&&c.bolt(t);let h=t.clone().lerp(r,p);h.y+=ld*Math.sin(Math.PI*p);let g={position:h,facing:n+Math.atan2(Math.sin(u.facing-n),Math.cos(u.facing-n))*Math.min(1,p*4),height:.4*Math.sin(Math.PI*p),movement:{speed:0,rise:3*Math.cos(Math.PI*p),grounded:!1}};if(p<1)return{flying:g,landed:null};u=null;let _=e.depthAt(r.x,r.z)>.02;if(_&&ns(r.x,r.z,1),s&&c.mood!==`fleeing`&&c.mood!==`gone`){c.catch(),f=c,d=ud,m.start(new j(r.x+Math.sin(n)*.2,r.y,r.z+Math.cos(n)*.2),n);let{species:e}=c,t=i(e.id),{name:a,colour:o}=lt(e);nt({title:e.name,tag:a,colour:o,words:t?`New in your collection! See it on the TV in the lounge.`:c.species.kind===`fish`?`Caught again, and back it goes.`:`Caught again, and off it goes.`})}else c.mood!==`gone`&&c.mood!==`fleeing`&&c.bolt(t),d=dd;return{flying:null,landed:{...g,position:r},splash:_}}if(l=null,!_||d>0)return{flying:null,landed:null};let y=id;for(let e of c.creatures()){if(e.mood!==`calm`&&e.mood!==`wary`||e.species.kind===`fish`&&e.looking)continue;let r=Math.hypot(e.position.x-t.x,e.position.z-t.z),i=h(t,e.position)-n;r>y||!(Math.abs(Math.atan2(Math.sin(i),Math.cos(i)))<ad)||Math.abs(e.position.y-t.y)>.8||!g(t,e.position)||(y=r,l=e)}return{flying:null,landed:null}}}}(d,Y,P.collider,b,I.colourAt),ct=ra(d,S,r.mouth,I.colourAt),B=ce(e).length;O.add(w.parts,ct.parts);let R=()=>M.get(k),V=0,en=!1,H=null,U=1/0,W=sr(d),G=null,rn=new j,K=null,an=(e,n,r,i)=>({activity:`scratch`,label:n,...r,lasts:i,then(){let{position:n,facing:r}=P.pose(1);k=e,t.prepare(e),R().leave(n,r)}}),q=tt({offerAt(t,n){if(W.inCrown(t))return{activity:`nap`,label:`Have a nap`,x:t.x,z:t.z,facing:n};if(N?.near(t))return an(`home`,`Go home`,N.scratch,1.5);let r=A.find(e=>e.near(t));return r?an(r.gate.to,e===`woods`?rm[r.gate.to]:`Back to the forest`,r.scratch,.9):null},closeEnough:({activity:e,x:t,z:n},r)=>e===`nap`||e===`take`&&Math.hypot(t-r.x,n-r.z)<.12}),J=D,T=0,on=()=>{if(G)return;if(w.busy())return s.takeJump(),T=0,P.step(new j,!1);let e=s.takeJump();e&&q.stop();let{position:t,facing:n}=P.pose(1),r=q.steer(t);if(r)return P.step(r.direction,!1,r.facing);if(K){if(!P.movement().grounded)return P.step(K,!1,void 0,dp);K=null}let i=F.direction(s.forward(),s.side()),{grounded:a}=P.movement();if(W.tryHold(t,n,i,a,.016666666666666666)){q.stop();return}let o=a&&i.length()===0&&function(e,t,n,r){let i=y(e,t,n);return i!==null&&n.y-i<ua?null:new j(Math.sin(r)*da,0,Math.cos(r)*da)}(Y,P.collider,t,n)||a&&it(t,i)||i,c=s.creep();T=o.length()>.8&&!c?T+st:0;let l=c?ap:T>op?ip:D;J=l<J?l:Math.min(l,J+sp*st);let u=t.y<d.water-lp?cp:1;P.step(o,e,void 0,J*u)};Object.values(v.pictures).forEach(e=>n.initTexture(e)),await n.compileAsync(O,F.camera);let sn=e=>{let t=W.update(s.forward(),s.side(),s.takeJump(),e),{letGo:n}=t;G=n?null:t.hold,n&&(P.place(n.position,n.facing),T=0,n.leap&&(K=new j(Math.sin(n.facing),0,Math.cos(n.facing)),P.step(K,!0,n.facing,dp)))};return{scene:O,view:F,arrive(e){le(O,r),k=M.has(e)?e:k,R().arrive(),rt.reset(),V=0,s.allowCreep(!0)},label:()=>R().busy()?null:W.climbing()?W.label():w.label()??(w.busy()?null:q.label()),press(){W.climbing()?W.press():R().busy()||w.busy()||(w.label()?(q.stop(),w.press(P.pose(1).position)):q.press())},pickUp(){let{position:e,facing:t}=P.pose(1);if(W.climbing()||R().busy()||w.busy()||r.mouth.holding()||!P.movement().grounded||q.now()?.activity===`take`)return;let n=ct.within(e,t);H=n?.find??null;let{x:i,z:a}=n??e;q.begin({activity:`take`,label:``,x:i,z:a,facing:n?.facing??t})},update(n){ut.value=(ut.value+n)%3600,function(e){for(let t of es)t.z=Math.min(100,t.z+e)}(n),N?.light.update(n);let i=null;for(let e of M.values())i=e.update(n)??i;W.climbing()&&sn(n);let a=P.pose(_.update(n,on)),o=!i&&!G&&s.creep()&&P.movement().grounded;V=Math.abs(V-Number(o))<.01?Number(o):V+(Number(o)-V)*(1-Math.exp(-7*n));let l=!i&&!G&&P.movement().grounded&&!q.now(),{flying:u,landed:f,splash:p}=w.update(a.position,a.facing,{speed:P.movement().speed,low:o,free:l},n);f&&P.place(f.position,f.facing);let{position:m,facing:h}=i??G??u??f??a,g=i?.movement??u?.movement??(G?{speed:G.speed,rise:0,grounded:!0}:{...P.movement(),low:V}),[v,b]=i?[0,0]:[s.forward(),s.side()];i&&s.takeJump();let x=G?null:i?m.y:y(Y,P.collider,m),{sink:S,pitch:C,roll:X}=rt.update(m,h,x,g.grounded,n),D=G?G.pitch:C;r.model.position.copy(m).y-=S,r.model.rotation.set(D,h,X,`YXZ`);let O=x!==null&&d.groundAt(m.x,m.z)<x-.02&&x<d.water;r.shadow.update(r.model.position,h,O?null:x,{pitch:D,roll:X}),i?.through||I.update(m.x,m.z,n),Z.part(m.x,m.y,m.z),i||q.update(m,h,g.grounded&&!G,v!==0||b!==0,n);let te=G?{activity:`cling`}:i?void 0:q.now(),ne=r.motion.update(g,i||G?0:u?u.height:ot(Y,P.collider),n,te);if(ne.taken&&H){ct.pickUp(H);let{name:t,colour:n}=oe(H),r=ie(e);nt({title:H.name,tag:t,colour:n,words:r===B?`That's all ${r}! See them ${et[e]}.`:`${r} of ${B} found. It's waiting ${et[e]}.`}),H=null,U=1/0}ct.update(m,n),!i&&W.canClimbFrom(m)&&ee(`climb`),(U-=n)<0&&(nt({title:`${B} things are hidden here`,words:`${tm} ${et[e]}.`,lasts:9}),U=1/0),p&&c.splash(1),ne.scratches&&c.scratch(),i?.creaks&&c.creak(),c.update({position:m,steps:ne.steps,landing:ne.landing,purring:ne.napping,car:{near:0,side:0},floor:`soft`,water:df(d,F.camera)},n),i?.out&&(P.place(m.clone(),h),F.startBehind(m,h),ee(e===`woods`?`hunt`:`fish`),!en&&!ie(e)&&(U=nm),en=!0),F.closeIn(V),rn.copy(r.model.position),G&&(F.stayBehind(h,n),rn.x-=Math.sin(h)*em,rn.z-=Math.cos(h)*em),F.update(rn,G?0:v,G?0:b,n),w.film(F.camera,n);for(let e of M.values())e.film(F.camera,n);i?.through&&(I.clear(),r.mouth.empty(),U=1/0,de(),s.allowCreep(!1),t.leave(k))}}}function sm({groundAt:e},{x:t,z:n,wide:r,top:i,lowTop:a,slopeFrom:o},s){let c={x:t+1.15,z:n+1},l=e(t,n),u=io(s,{x:t,z:n-r/2+.004}),d=b({wide:r,top:i,lowTop:a,slopeFrom:o},im,0);d.parts.position.set(t-.013,l,n-r/2);let f={x:t+.3,z:n+r/2-.17,facing:-Math.PI/2};return{aside:c,leaf:u,light:d,scratch:f,near:({x:e,y:n,z:r})=>e>t+.1&&n<l+.3&&Math.hypot(f.x-e,f.z-r)<am,doorway:w({leaf:u,glow:d.glow,x:t,z:n,aside:c,arriveAt:{x:t+2.6,z:n+.45},eye:new j(t+2.9,l+.85,n+1.5),subject:new j(t+.5,l+.42,n+.1),floorAt:e})}}export{om as createOutdoors};