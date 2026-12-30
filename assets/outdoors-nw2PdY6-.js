import{$ as l,A as dt,B as en,C as tn,D as i,E as a,F as o,G as s,H as c,I as e,J as u,K as d,L as f,M as p,N as m,O as h,P as g,Q as _,R as v,S as y,T as b,U as x,V,W as C,X,Y,Z,_ as D,a as O,at as k,b as A,c as ee,ct as j,d as te,et as M,f as ne,g as re,h as ie,i as N,it as ae,j as P,k as oe,l as se,lt as F,m as ce,n as le,nt as I,o as ue,ot as de,p as et,q as tt,r as nt,rt,s as it,st as at,t as L,tt as ot,u as st,v as ct,w as lt,x as R,y as ut,z}from"./index-Clh5SUcr.js";var t=new URL(`forest-BGgwLOxd.glb`,import.meta.url).href,n=new URL(`chalk-Dy2gtCXN.glb`,import.meta.url).href,r=new URL(`hammer-DhLxwjJc.glb`,import.meta.url).href,B=new URL(`heath-B_ISgb_h.glb`,import.meta.url).href,nn=new URL(`pool-BXQ5k69k.glb`,import.meta.url).href,rn={value:0},an={value:new j(0,-10,0)},S=({haze:e,sky:t,thick:n,exposure:r},i)=>`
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
`,H=`
  float speck(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float patchy(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(speck(i), speck(i + vec2(1, 0)), f.x), mix(speck(i + vec2(0, 1)), speck(i + vec2(1, 1)), f.x), f.y);
  }
`,U=.185;function W(e,t,{spacing:n,across:r,millimetres:i},a,o){let[s,c]=t.size,l=i.length/r,u=t.water??-100,d=(e,t)=>i[Math.min(l-1,Math.max(0,t))*r+Math.min(r-1,Math.max(0,e))]/1e3,f=(e,t)=>{let r=Math.floor(e/n),i=Math.floor(t/n),a=e/n-r,o=t/n-i,[s,c,l,u]=[d(r,i),d(r+1,i),d(r,i+1),d(r+1,i+1)];return a+o<1?s+(c-s)*a+(l-s)*o:u+(l-u)*(1-a)+(c-u)*(1-o)};return{name:e,layout:t,solids:a,mood:o,wide:s,deep:c,spacing:n,across:r,down:l,water:u,groundAt:f,footing:e=>Math.max(e,u-U),depthAt:(e,t)=>Math.max(0,u-f(e,t)),lightArea:{low:-2,wide:s+4,deep:c+4},...function(e,t){let n=new j(...t).normalize(),r=S(e,n);return{paint:({uniforms:t={},shared:n=``,vertex:i,fragment:a,clearAir:o,small:s,...c})=>new ae({...c,uniforms:{time:rn,visitor:an,...t},vertexShader:`
      attribute vec4 light;
      uniform float time;
      uniform vec3 visitor;
      varying vec3 vSpot;
      ${n}
      ${H}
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
      ${H}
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
      }`}),sun:n}}(o,t.sun.from)}}var on=`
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
      float trunk = (1.0 - smoothstep(thick, thick + soft, gap)) * step(0.38, luck) * (1.0 - smoothstep(TRUNKS, up));
      // Leaves overhead, ragged at their lower edge, and undergrowth at the foot. Whole turns keep the seam hidden.
      vec2 spot = vec2(turn * many * 0.5, up * many * 0.09);
      float rag = patchy(spot * vec2(1.0, 1.6) + 40.0 * float(row)) * 0.55 + patchy(spot * vec2(3.0, 5.0)) * 0.30 + patchy(spot * vec2(9.0, 15.0)) * 0.15;
      float leafy = smoothstep(0.50, 0.60, rag + 1.7 * (up - mix(0.20, 0.44, near))) * CANOPY;
      float bushy = smoothstep(0.46, 0.56, rag + 6.0 * (mix(0.040, 0.085, near) - up));
      float solid = max(trunk * step(-0.2, up), max(leafy, bushy));
      seen = mix(seen, haze * mix(DARK_FAR, DARK_NEAR, near), solid * mix(0.50, 0.80, near));
    }
    return seen;
  }
`,G=(e,t,n=!1)=>on.replace(`DARK_FAR`,e.toFixed(2)).replace(`DARK_NEAR`,t.toFixed(2)).replace(`TRUNKS`,n?`0.14, 0.34`:`0.30, 0.55`).replace(`CANOPY`,n?`(1.0 - smoothstep(0.26, 0.40, up + 0.14 * rag))`:`1.0`),sn=(e,t)=>`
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
      float field = patchy(vec2(turn * many * 0.10, up * many * 0.55 + seed));
      vec3 green = mix(${e}, ${t}, smoothstep(0.52, 0.66, field));
      seen = mix(seen, mix(haze * 0.92, green, 0.10 + 0.62 * near), hill);
    }
    return seen;
  }`,K={woods:{haze:`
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
  }`,far:G(.88,.58),thick:[.0165,1.8],exposure:2.1,shade:new C(.4,.37,.42),sunlit:new C(1.18,.9,.62),shafts:`vec3(0.50, 0.35, 0.19)`,motes:{colour:`vec3(0.95, 0.85, 0.28)`,glow:1,size:.075,blinks:!0},grass:{root:`vec3(0.052, 0.082, 0.020)`,tip:`vec3(0.135, 0.165, 0.046)`,straw:`vec3(0.230, 0.180, 0.080)`,strawy:.75,longRoot:`vec3(0.085, 0.100, 0.026)`,longTip:`vec3(0.360, 0.270, 0.095)`},moss:`vec3(1.0)`,earth:`vec3(1.0)`,litter:`vec3(1.0)`,wet:.42,pool:null},pool:{haze:`
  vec3 hazeTowards(vec3 way) {
    float sunny = 0.5 + 0.5 * dot(normalize(way.xz + 1e-5), normalize(SUN.xz));
    return mix(vec3(0.230, 0.300, 0.300), vec3(0.62, 0.60, 0.46), smoothstep(0.45, 1.0, sunny));
  }`,sky:`
  vec3 skyTowards(vec3 way) {
    vec3 sky = mix(hazeTowards(way), vec3(0.260, 0.370, 0.450), smoothstep(0.05, 0.8, way.y));
    float near = max(dot(way, SUN), 0.0);
    return sky + vec3(1.0, 0.88, 0.62) * (0.35 * pow(near, 10.0) + 0.9 * pow(near, 260.0));
  }`,far:G(.94,.66),thick:[.02,1.55],exposure:1.95,shade:new C(.5,.56,.56),sunlit:new C(1.12,1.04,.86),shafts:`vec3(0.44, 0.42, 0.32)`,motes:{colour:`vec3(0.90, 0.92, 0.80)`,glow:.35,size:.035,blinks:!1},grass:{root:`vec3(0.040, 0.085, 0.026)`,tip:`vec3(0.120, 0.205, 0.060)`,straw:`vec3(0.180, 0.190, 0.080)`,strawy:.25,longRoot:`vec3(0.045, 0.090, 0.030)`,longTip:`vec3(0.200, 0.265, 0.095)`},moss:`vec3(0.86, 1.12, 0.92)`,earth:`vec3(1.75, 1.75, 1.72)`,litter:`vec3(1.18, 1.02, 0.86)`,wet:.95,pool:{shallow:`vec3(0.150, 0.330, 0.270)`,deep:`vec3(0.012, 0.115, 0.110)`}},heath:{haze:`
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
  }`,far:sn(`vec3(0.045, 0.075, 0.030)`,`vec3(0.190, 0.200, 0.075)`),thick:[.0085,1.6],exposure:1.9,shade:new C(.62,.64,.72),sunlit:new C(1.3,1.12,.88),shafts:null,motes:{colour:`vec3(1.0, 0.92, 0.72)`,glow:.32,size:.03,blinks:!1},grass:{root:`vec3(0.070, 0.078, 0.026)`,tip:`vec3(0.215, 0.205, 0.075)`,straw:`vec3(0.340, 0.250, 0.110)`,strawy:.95,longRoot:`vec3(0.100, 0.095, 0.034)`,longTip:`vec3(0.420, 0.300, 0.125)`},moss:`vec3(1.10, 1.0, 0.86)`,earth:`vec3(2.35, 1.90, 1.38)`,litter:`vec3(1.05, 0.98, 0.92)`,wet:.45,pool:{shallow:`vec3(0.085, 0.060, 0.030)`,deep:`vec3(0.020, 0.018, 0.014)`}},chalk:{haze:`
  vec3 hazeTowards(vec3 way) {
    float sunny = 0.5 + 0.5 * dot(normalize(way.xz + 1e-5), normalize(SUN.xz));
    return mix(vec3(0.360, 0.500, 0.640), vec3(0.560, 0.640, 0.700), smoothstep(0.50, 1.0, sunny));
  }`,sky:`
  vec3 skyTowards(vec3 way) {
    vec3 sky = mix(hazeTowards(way), vec3(0.085, 0.260, 0.620), smoothstep(-0.02, 0.60, way.y));
    float near = max(dot(way, SUN), 0.0);
    sky += vec3(1.0, 0.95, 0.82) * (0.18 * pow(near, 16.0) + 2.6 * pow(near, 700.0));
    // Big white summer clouds with soft grey undersides.
    if (way.y > 0.03) {
      vec2 spot = way.xz / (way.y + 0.16) * 0.95 + vec2(time * 0.005, 4.0);
      float puffs = patchy(spot) * 0.55 + patchy(spot * 2.2 + 7.0) * 0.27 + patchy(spot * 4.9 + 3.0) * 0.18;
      float cloud = smoothstep(0.50, 0.66, puffs) * smoothstep(0.03, 0.18, way.y);
      vec3 lit = mix(vec3(0.60, 0.65, 0.73), vec3(1.10, 1.08, 1.03), smoothstep(0.48, 0.85, puffs));
      sky = mix(sky, lit, cloud * 0.88);
    }
    return sky;
  }`,far:sn(`vec3(0.040, 0.085, 0.034)`,`vec3(0.200, 0.245, 0.080)`),thick:[.0075,1.6],exposure:1.75,shade:new C(.66,.7,.76),sunlit:new C(1.26,1.2,1.08),shafts:null,motes:{colour:`vec3(1.0, 0.98, 0.90)`,glow:.3,size:.028,blinks:!1},grass:{root:`vec3(0.058, 0.088, 0.024)`,tip:`vec3(0.185, 0.225, 0.070)`,straw:`vec3(0.300, 0.260, 0.120)`,strawy:.5,longRoot:`vec3(0.080, 0.105, 0.032)`,longTip:`vec3(0.340, 0.300, 0.120)`},moss:`vec3(1.10, 1.14, 0.82)`,earth:`vec3(2.65, 2.80, 3.05)`,litter:`vec3(0.95, 1.05, 0.72)`,wet:.6,pool:{shallow:`vec3(0.120, 0.230, 0.170)`,deep:`vec3(0.020, 0.085, 0.080)`}},hammer:{haze:`
  vec3 hazeTowards(vec3 way) {
    float moonlit = 0.5 + 0.5 * dot(normalize(way.xz + 1e-5), normalize(SUN.xz));
    return mix(vec3(0.060, 0.100, 0.170), vec3(0.200, 0.290, 0.420), smoothstep(0.45, 1.0, moonlit));
  }`,sky:`
  vec3 skyTowards(vec3 way) {
    vec3 sky = mix(hazeTowards(way), vec3(0.018, 0.036, 0.098), smoothstep(0.02, 0.65, way.y));
    float near = max(dot(way, SUN), 0.0);
    if (way.y > 0.02) {
      // Stars, one to a square of the sky at most, some of them twinkling.
      vec2 spot = way.xz / (way.y + 0.35) * 34.0;
      vec2 cell = floor(spot);
      float luck = speck(cell);
      vec2 middle = 0.2 + 0.6 * vec2(speck(cell + 17.0), speck(cell + 43.0));
      float size = mix(0.030, 0.085, speck(cell + 71.0) * speck(cell + 29.0));
      float star = smoothstep(size + 0.035, size * 0.3, distance(fract(spot), middle)) * step(0.62, luck);
      sky += vec3(0.80, 0.88, 1.0) * star * (0.55 + 0.35 * sin(time * (1.0 + 2.0 * luck) + luck * 90.0)) * smoothstep(0.16, 0.42, way.y) * (1.0 - smoothstep(0.90, 0.985, near));
    }
    // The moon, with its grey seas, and a soft glow round it.
    sky += vec3(0.42, 0.55, 0.78) * (0.22 * pow(near, 12.0) + 0.40 * pow(near, 160.0));
    vec3 across = normalize(cross(vec3(0.0, 1.0, 0.0), SUN));
    vec2 face = vec2(dot(way, across), dot(way, cross(SUN, across))) / 0.042;
    float disc = (1.0 - smoothstep(0.96, 1.02, length(face))) * step(0.0, dot(way, SUN));
    float seas = smoothstep(0.46, 0.66, patchy(face * 1.5 + 5.0) * 0.7 + patchy(face * 4.0 + 2.0) * 0.3);
    return mix(sky, vec3(0.98, 0.98, 0.92) * (1.0 - 0.30 * seas) * (1.0 - 0.18 * dot(face, face)), disc);
  }`,far:G(.8,.42,!0),thick:[.017,1.7],exposure:2,shade:new C(.36,.44,.58),sunlit:new C(.78,.92,1.14),shafts:`vec3(0.150, 0.210, 0.310)`,motes:{colour:`vec3(0.62, 1.0, 0.30)`,glow:1,size:.06,blinks:!0},grass:{root:`vec3(0.036, 0.066, 0.034)`,tip:`vec3(0.105, 0.165, 0.080)`,straw:`vec3(0.160, 0.175, 0.105)`,strawy:.35,longRoot:`vec3(0.045, 0.078, 0.040)`,longTip:`vec3(0.200, 0.250, 0.140)`},moss:`vec3(0.88, 1.08, 1.02)`,earth:`vec3(1.35, 1.38, 1.45)`,litter:`vec3(1.05, 1.0, 0.98)`,wet:.6,pool:{shallow:`vec3(0.050, 0.110, 0.130)`,deep:`vec3(0.008, 0.026, 0.050)`}}},cn={woods:{url:t,way:`Back to the forest`,back:`Back to the forest`,shape:()=>Promise.all([L(()=>import(`./layout-CDTF5fhq.js`),[],import.meta.url),L(()=>import(`./heights-B7D2fv9F.js`),[],import.meta.url),L(()=>import(`./solids-b4SSFQTq.js`),[],import.meta.url)])},pool:{url:nn,way:`Follow the stream`,back:`Back to the spring pool`,shape:()=>Promise.all([L(()=>import(`./layout-BTIrpwV4.js`),[],import.meta.url),L(()=>import(`./heights-C0GksM-z.js`),[],import.meta.url),L(()=>import(`./solids-BAX40-f4.js`),[],import.meta.url)])},heath:{url:B,way:`Climb to the heath`,back:`Back to the heath`,shape:()=>Promise.all([L(()=>import(`./layout-D_I2QaVU.js`),[],import.meta.url),L(()=>import(`./heights-Dg5eWXQK.js`),[],import.meta.url),L(()=>import(`./solids-iYuD4xzf.js`),[],import.meta.url)])},chalk:{url:n,way:`Down to the chalk hill`,back:`Back to the chalk hill`,shape:()=>Promise.all([L(()=>import(`./layout-B4ApDZRR.js`),[],import.meta.url),L(()=>import(`./heights-GsmtXYu4.js`),[],import.meta.url),L(()=>import(`./solids-CC8_qVXy.js`),[],import.meta.url)])},hammer:{url:r,way:`Down to the moonlit pond`,back:`Back to the moonlit pond`,shape:()=>Promise.all([L(()=>import(`./layout-DMIthkTU.js`),[],import.meta.url),L(()=>import(`./heights-BUBO6VeW.js`),[],import.meta.url),L(()=>import(`./solids-D4w99nbB.js`),[],import.meta.url)])}};async function ln(e){let[t,n,r]=await cn[e].shape();return W(e,t.default,n.default,r.default,K[e])}var un=.36,q=1.1,dn=.22,er=.75,tr=.34,nr=.85,rr=1,ir=.55,ar=.27,or=.13,sr=2.2,cr=.42,lr=.16,ur=[-.35,.45],dr=1.6,ei=.42,ti=.3,ni=.012,ri=e=>e.boughs.map(([e,t,n,r,i,a,o])=>{let s=Math.hypot(n-e,r-t);return{x:e,z:t,y1:i,y2:a,half:o,long:s,way:new j((n-e)/s,0,(r-t)/s)}});function ii({solids:e,groundAt:t}){let n=ri(e);function r(t){return e.climbing.find(({x:e,z:n,top:r,crown:i})=>i&&Math.abs(t.y-r)<.12&&Math.hypot(t.x-e,t.z-n)<.75)??null}function i(e,n){let r=Math.max(0,(n-t(e.x,e.z))/.2),i=Math.min(e.girth.length-2,Math.floor(r));return e.girth[i]+(e.girth[i+1]-e.girth[i])*Math.min(1,r-i)}let a=null,o=0,s=0,c=0,l=0,u=!1,d=1,f={position:new j,facing:0,pitch:0},p=null,m=(e,t,n)=>{let r=i(e,n)-ni;return{position:new j(e.x+Math.cos(t)*r,n,e.z+Math.sin(t)*r),facing:Math.atan2(-Math.cos(t),-Math.sin(t))}},h=e=>e.boughs.map(e=>({...n[e],turn:Math.atan2(n[e].way.z,n[e].way.x)})),g=()=>!a||p?null:h(a).find(({turn:e,y1:t})=>Math.abs(N(e-o))<1.7000000000000002&&s-t>ur[0]&&s-t<ur[1])??null,_=e=>{v(new j(e.x+e.way.x*ei,e.y1+(e.y2-e.y1)*ei/e.long,e.z+e.way.z*ei),Math.atan2(e.way.x,e.way.z),0,`stand`)},v=(e,t,n,r)=>{p={to:e,facing:t,time:0,pitch:n,then:r}};return{climbing:()=>a!==null,tryHold(n,i,p,h,g){let _=r(n);if(_){let[e,t]=[n.x-_.x,n.z-_.z];if((c=Math.hypot(e,t)>ti&&p.x*e+p.z*t>.6*Math.hypot(e,t)?c+g:0)<dn)return!1;a=_,c=l=0,d=1,o=Math.atan2(t,e),s=_.top-.32,f={position:n.clone(),facing:i,pitch:0};let r=m(_,o,s);return v(r.position,r.facing,-Math.PI/2,`hold`),!0}let y=null;for(let t of e.climbing){let[e,r]=[t.x-n.x,t.z-n.z],i=Math.hypot(e,r),a=(p.x*e+p.z*r)/(i||1);i-t.radius<un&&n.y<t.top-.05+(t.crown?0:.3)&&a>er&&(y=t)}return c=y?c+g*(h?1:2):0,!y||c<dn?!1:(a=y,c=l=d=0,f={position:n.clone(),facing:i,pitch:0},o=Math.atan2(n.z-y.z,n.x-y.x),s=Math.max(n.y+.16,t(n.x,n.z)+tr),u=!1,!0)},label:()=>g()?`Step on the branch`:null,press:()=>u=!0,canClimbFrom:({x:n,y:r,z:i})=>e.climbing.some(e=>Math.hypot(e.x-n,e.z-i)-e.radius<q&&r<t(n,i)+tr),inCrown:e=>r(e)!==null,update(e,n,r,c){let y=a;if(p){p.time+=c/cr;let e=Math.min(1,p.time),t=e*e*(3-2*e),n=f.position.clone().lerp(p.to,t);n.y+=lr*Math.sin(Math.PI*e);let r=f.facing+N(p.facing-f.facing)*t,i={position:n,facing:r,pitch:f.pitch+(p.pitch-f.pitch)*t,speed:1.2};if(e<1)return{hold:i,letGo:null};let o=p;return p=null,o.then===`hold`?{hold:i,letGo:null}:(a=null,{hold:i,letGo:{position:n,facing:r,leap:!1}})}let b=t(y.x+Math.cos(o)*(y.radius+.3),y.z+Math.sin(o)*(y.radius+.3)),x=e>0?e*nr:e*rr,V=y.crown?y.top-.05:y.top+.12,C={up:s,angle:o};s=Math.min(V,Math.max(b+tr,s+x*c)),o-=n*ir*c/i(y,s);for(let e of h(y)){let t=e.y1-2*e.half,n=Math.asin(Math.min(1,(e.half+or)/(y.radius+.05))),r=N(o-e.turn);if(Math.abs(r)>=n||s+ar<t||s-ar>e.y1)continue;let i=r+(r<0?-1:1)*sr*c;o=e.turn+i,s<e.y1&&(s=Math.min(s,C.up))}if(!y.crown&&e>0&&s>=V-.001){let e=N(o-h(y)[0].turn);Math.abs(e)>dr&&(o-=Math.sign(e)*sr*c)}let X=Math.hypot(s-C.up,N(o-C.angle)*y.radius)/(c||1);l+=((s<C.up-1e-5?-X:X)-l)*(1-Math.exp(-18*c)),d=Math.min(1,d+c/.28);let Y=d*d*(3-2*d),Z=m(y,o,s),D={position:f.position.clone().lerp(Z.position,Y),facing:f.facing+N(Z.facing-f.facing)*Y,pitch:-Math.PI/2*Y,speed:l},O=Math.atan2(Math.cos(o),Math.sin(o));if(r){a=null;let e=y.radius+.3;return{hold:D,letGo:{position:new j(y.x+Math.cos(o)*e,s-.1,y.z+Math.sin(o)*e),facing:O,leap:!0}}}if(d===1){f={position:D.position.clone(),facing:D.facing,pitch:D.pitch};let n=g();if(n&&(u||!y.crown&&e>0&&s>=n.y1))_(n);else if(y.crown&&e>0&&s>=V-.001)v(new j(y.x+Math.cos(o)*.12,y.top,y.z+Math.sin(o)*.12),D.facing,0,`stand`);else if(e<0&&s<=b+tr+.001){let e=y.radius+.31,[n,r]=[y.x+Math.cos(o)*e,y.z+Math.sin(o)*e];v(new j(n,t(n,r),r),D.facing,0,`stand`)}}return u=!1,{hold:D,letGo:null}}}}var ai=.09,oi=.34,si=5,ci=.1,li=.02;function ui({solids:e}){let t=ri(e);return(n,r)=>{for(let[i,{x:a,z:o,y1:s,y2:c,long:l,way:u}]of t.entries()){let[t,d]=[n.x-a,n.z-o],f=t*u.x+d*u.z,p=t*u.z-d*u.x;if(f<-.3||f>l+.2||Math.abs(p)>oi||Math.abs(n.y-(s+(c-s)*f/l))>ai)continue;let m=r.dot(u);!e.lying.includes(i)&&(m>0&&f>l-ci||m<0&&f<li)&&(m=0);let h=Math.max(-1,Math.min(1,-p*si));return new j(u.x*m+u.z*h,0,u.z*m-u.x*h).clampLength(0,1)}return null}}var J=1,di=12,ea=7;function ta(e,{across:t,down:n,spacing:r,groundAt:i,footing:a}){let o=new Float32Array(t*n*3);for(let e=0;e<n;e++)for(let n=0;n<t;n++)o.set([n*r,a(i(n*r,e*r)),e*r],(e*t+n)*3);let s=[];for(let e=0;e<n-1;e++)for(let n=0;n<t-1;n++){let r=e*t+n;s.push(r,r+t,r+1,r+1,r+t,r+t+1)}e.createCollider(A.ColliderDesc.trimesh(o,new Uint32Array(s),A.TriMeshFlags.FIX_INTERNAL_EDGES))}function na(e,[t,n,r,i,a,o,c]){let[l,u,d]=[r-t,o-a,i-n],f=Math.hypot(l,u,d),p=new M().setFromEuler(new s(-Math.asin(u/f),Math.atan2(l,d),0,`YXZ`)),m=new j(0,1,0).applyQuaternion(p);e.createCollider(A.ColliderDesc.cuboid(c*.8,c,f/2).setTranslation((t+r)/2-m.x*c,(a+o)/2-m.y*c,(n+i)/2-m.z*c).setRotation(p))}var ra=256,ia=.75,aa=new C(1,1,1);function oa({lightArea:e,mood:t},{model:n,collar:r,outfit:i},a){let o=a.image,s=Math.round(ra*o.height/o.width),c=document.createElement(`canvas`);[c.width,c.height]=[ra,s];let l=c.getContext(`2d`,{willReadFrequently:!0});l.drawImage(o,0,0,ra,s);let u=l.getImageData(0,0,ra,s).data,d=new Set;n.traverse(e=>e instanceof X&&d.add(e.material));let f=t.shade.clone(),p=new C,m=e=>{d.forEach(({color:t,userData:n})=>t?.copy(e).multiply(n.own??aa)),r.tint(e),i.tint(e)},h=(t,n)=>{let r=Math.min(255,Math.max(0,Math.floor((t-e.low)/e.wide*ra))),i=Math.min(s-1,Math.max(0,Math.floor((1-(n-e.low)/e.deep)*s))),a=u[(i*ra+r)*4]/255;return a*a*4},g=(e,n,r)=>r.lerpColors(t.shade,t.sunlit,Math.min(1,h(e,n)/ia));return{colourAt:g,lightAt:h,update(e,t,n){g(e,t,p),f.lerp(p,1-Math.exp(-5*n)),m(f)},clear:()=>m(aa)}}var sa=.6,ca=.35,la=.21,ua=1.45,da=1.7,eo=.25;function to({name:e,groundAt:t},n,r,i){let o=new d,s=new C,c=0,l=h(e).filter(({id:e})=>!a(e)).map((e,r)=>{let a=n(e.id),{at:[s,c],top:l}=e;return a.position.set(s,l??t(s,c)+.004,c),a.rotation.y=r*2.4,i(s,c,a.material.color).multiplyScalar(ua),o.add(a),{find:e,thing:a}});return{parts:o,within(e,t){let n=null,r=sa;for(let t of l){let{x:i,y:a,z:o}=t.thing.position,s=Math.hypot(i-e.x,o-e.z);s>=r||Math.abs(a-e.y)>ca||(n=t,r=s)}if(!n)return null;let{x:i,z:a}=n.thing.position,{along:o}=n.find,s=r>.05?Math.atan2(i-e.x,a-e.z):t;return o!==void 0&&(s=Math.abs(N(s-o))<Math.PI/2?o:o+Math.PI),{find:n.find,x:i-la*Math.sin(s),z:a-la*Math.cos(s),facing:s}},pickUp(e){let[{thing:t}]=l.splice(l.findIndex(t=>t.find===e),1);o.remove(t),r.take(t),c=0,b(e.id)},update(e,t){r.holding()&&(c+=t,r.shrink(1-Math.max(0,c-da)/eo),r.tint(i(e.x,e.z,s).multiplyScalar(ua)),c>1.95&&r.empty())}}}var no=f?9:11,ro=f?26:62,io=5;function ao({across:e,down:t,spacing:n},r){let i=new Float32Array(e*t),{position:a,light:o}=r.geometry.attributes,s=new _().position;for(let c=0;c<a.count;c++){s.fromBufferAttribute(a,c).applyMatrix4(r.matrixWorld);let[l,u]=[Math.round(s.x/n),Math.round(s.z/n)];l>=0&&u>=0&&l<e&&u<t&&(i[u*e+l]=o.getX(c))}return(t,r)=>i[Math.round(r/n)*e+Math.round(t/n)]}var oo=({layout:e})=>(t,n)=>{let[r,i,a,o]=e.longGrass;return Math.min(1,Math.max(0,(1.08-Math.hypot((t-r)/a,(n-i)/o))/.18))};function so(e){let t=e;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var co=.2,lo=.7,uo=.9,es=.34,ts=1.2;function ns({groundAt:e},t,n){let{x:r,z:i,facing:a}=t,o={x:-Math.sin(a),z:-Math.cos(a)},s={x:o.z,z:-o.x},c=(e,t=0)=>({x:r+o.x*e+s.x*t,z:i+o.z*e+s.z*t}),l=e(r,i),u=rs(n,c(0,uo/2)),[d,f]=[c(2.9,1.2),c(.3)];return{gate:t,leaf:u,scratch:{...c(es),facing:a},near:e=>Math.hypot(c(es).x-e.x,c(es).z-e.z)<ts&&Math.abs(e.y-l)<.6,doorway:R({leaf:u,glow:()=>{},x:r,z:i,aside:c(.75),arriveAt:c(1.9),eye:new j(d.x,Math.max(l,e(d.x,d.z))+.9,d.z),subject:new j(f.x,l+.4,f.z),floorAt:e,outwards:a+Math.PI})}}function rs(e,{x:t,z:n}){let r=new d;return r.position.set(t,0,n),e.matrix.premultiply(new Y().makeTranslation(-t,0,-n)),e.frustumCulled=!1,r.add(e),r}var T={potters:.75,flees:2.7,hop:.004,hops:7,leap:.008,leaps:9.5,rocks:0,alert:-.55,shade:[.034,.05]},is={...T,potters:.55,hop:.022,hops:3.5,alert:-.12},w={potters:.9,flees:2.6,hop:0,hops:0,leap:0,leaps:0,rocks:0,alert:-.16,shade:[.018,.05],darts:!0},as={rabbit:{potters:.5,flees:3.1,hop:.03,hops:2.4,leap:.085,leaps:3.4,rocks:.22,alert:-.16,shade:[.06,.11]},squirrel:{potters:.6,flees:3.2,hop:.026,hops:2.8,leap:.07,leaps:3.8,rocks:.24,alert:-.22,shade:[.045,.11]},stoat:{potters:.7,flees:3.3,hop:.018,hops:3.2,leap:.055,leaps:4.4,rocks:.28,alert:-.3,shade:[.032,.13]},weasel:{potters:.8,flees:3.4,hop:.013,hops:4,leap:.042,leaps:5.2,rocks:.28,alert:-.32,shade:[.024,.09]},"common-frog":{potters:.42,flees:2.3,hop:.05,hops:1.8,leap:.13,leaps:2.6,rocks:.35,alert:-.14,shade:[.03,.036]},"common-lizard":w,"palmate-newt":{...w,potters:.2,flees:1.9,shade:[.012,.035],darts:!1},hedgehog:{potters:.34,flees:1.7,hop:.004,hops:4,leap:.01,leaps:7,rocks:.05,alert:-.18,shade:[.065,.1]},"water-vole":{...T,potters:.5,flees:2.5,alert:-.3,shade:[.05,.09]},moorhen:{...is,potters:.4,hop:.006,hops:4.5,shade:[.055,.09]},"slow-worm":{...w,potters:.16,flees:1.3,alert:0,shade:[.02,.15],darts:!1},"great-crested-newt":{...w,potters:.2,flees:1.8,shade:[.02,.07],darts:!1},"pygmy-shrew":{...T,potters:.85,hop:.002,hops:11,shade:[.02,.035]},"brown-hare":{potters:.45,flees:3.6,hop:.03,hops:1.9,leap:.12,leaps:3,rocks:.24,alert:-.1,shade:[.075,.15]},"grass-snake":{...w,potters:.3,flees:1.9,alert:0,shade:[.045,.26],darts:!1},"smooth-snake":{...w,potters:.24,flees:1.8,alert:0,shade:[.042,.23],darts:!1},"fox-cub":{potters:.5,flees:3.5,hop:.006,hops:3.4,leap:.05,leaps:3.6,rocks:.14,alert:-.1,shade:[.06,.16]},"otter-cub":{potters:.45,flees:3.2,hop:.01,hops:2.8,leap:.05,leaps:3.2,rocks:.2,alert:-.18,shade:[.06,.18]},"water-shrew":{...T,potters:.8,hop:.002,hops:10,shade:[.026,.045]},"natterjack-toad":{...T,potters:.28,flees:1.6,hop:.002,hops:5,leap:.004,leaps:8,alert:-.12,shade:[.03,.036]},nightjar:{...is,potters:.12,hop:.004,hops:2,alert:0,shade:[.05,.1]},"sand-lizard":{...w,shade:[.024,.07]},"common-shrew":{...T,potters:.8,hop:.002,hops:10,shade:[.022,.04]},mole:{...T,potters:.22,flees:1.5,hop:.002,hops:6,leap:.003,leaps:9,alert:-.2,shade:[.045,.08]},polecat:{potters:.6,flees:3.3,hop:.018,hops:3,leap:.055,leaps:4,rocks:.26,alert:-.24,shade:[.045,.19]},adder:{...w,potters:.22,flees:1.8,alert:0,shade:[.045,.21],darts:!1},kestrel:{...is,potters:.35,shade:[.045,.1]},"tawny-owl":{...is,potters:.25,hop:.014,hops:2.4,alert:-.08,shade:[.06,.075]},"barn-owl":{...is,potters:.25,hop:.014,hops:2.4,alert:-.08,shade:[.055,.07]},"badger-cub":{potters:.42,flees:2.9,hop:.006,hops:3.2,leap:.03,leaps:3.6,rocks:.12,alert:-.1,shade:[.065,.16]},"pine-marten":{potters:.65,flees:3.5,hop:.02,hops:3,leap:.065,leaps:3.8,rocks:.26,alert:-.22,shade:[.045,.19]},"yellow-necked-mouse":{...T,flees:2.9,shade:[.036,.055]},"brown-long-eared-bat":{...T,potters:.12,hop:.002,hops:5,alert:-.2,shade:[.032,.045]},"common-toad":{...T,potters:.24,flees:1.5,hop:.002,hops:4.5,leap:.004,leaps:7.5,alert:-.12,shade:[.034,.04]},"smooth-newt":{...w,potters:.2,flees:1.9,shade:[.014,.045],darts:!1}},os=({id:e,kind:t})=>as[e]??(t===`bird`?is:T),E=`varying vec2 vPlace;
varying vec4 vLight;
`,Q=`spot = (modelMatrix * vec4(position, 1.0)).xyz;
vPlace = vec2(uv.x, 1.0 / spread - uv.y) * spread;
vLight = light;
`,ss=`vLight.rgb * vLight.rgb * 4.0`;function cs(e,t,n,r){let{paint:i}=e,a=`const float spread = ${n.toFixed(1)};
`,o=e=>i({uniforms:{picture:{value:e}},shared:`${E}uniform sampler2D picture;`,vertex:a+Q,fragment:`colour = texture2D(picture, vPlace).rgb * ${ss};`}),s=(e,t)=>i({uniforms:{picture:{value:e}},shared:`${E}uniform sampler2D picture;`,vertex:a+Q,fragment:`
      colour = texture2D(picture, vPlace).rgb;
      float edge = colour.g - texture2D(picture, vPlace + vec2(0.0016, -0.0028)).g;
      colour *= clamp(1.0 + edge * ${t.toFixed(1)}, 0.55, 1.6);
      colour *= ${ss};`});switch(t){case`oak`:return s(r.oak,4.5);case`birch`:return s(r.birch,.8);case`pine`:return s(r.pine,3.5);case`beech`:return s(r.beech,1.6);case`stone`:return o(r.stone);case`litter`:return o(r.litter);case`plain`:return i({shared:E,vertex:a+Q,fragment:`colour = ${ss};`});case`leaves`:return ls(e,r.leaves,a);case`fresh`:return ls(e,r.fresh,a);case`ground`:return us(e,r,a);case`water`:return ds(e,a);case`pool`:return ec(e,a);default:throw Error(`There is no forest surface called ${t}.`)}}function ls({paint:e},t,n){return e({side:2,small:!0,alphaToCoverage:!0,uniforms:{picture:{value:t}},shared:`${E}uniform sampler2D picture;`,vertex:`${n}${Q}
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
      colour = leaf.rgb * ${ss};`})}function us({paint:e,mood:t},n,r){return e({uniforms:{litter:{value:n.litter},moss:{value:n.moss},earth:{value:n.earth},glow:{value:n.light}},shared:`${E}uniform sampler2D litter, moss, earth, glow;`,vertex:r+Q,fragment:`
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
      colour *= lit * lit * 4.0;`})}function ds({paint:e},t){return e({transparent:!0,depthWrite:!1,shared:E,vertex:t+Q,fragment:`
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
      vec3 lit = ${ss};
      vec3 seen = farTowards(normalize(bounced * vec3(1.0, 1.4, 1.0))) * (0.22 + 0.75 * min(lit.g * 1.6, 1.0));
      vec3 deep = vec3(0.034, 0.030, 0.017) * (0.35 + lit);
      colour = mix(deep, seen, glancing);
      solid = mix(0.50, 0.97, glancing);`})}function ec({paint:e,mood:t},n){let{shallow:r,deep:i}=t.pool;return e({transparent:!0,depthWrite:!1,uniforms:{rings:{value:tc}},shared:`${E}uniform vec4 rings[${tc.length}];`,vertex:n+Q,fragment:`
      vec2 spot = vSpot.xz;
      float slow = time * 0.16;
      float here = patchy(spot * 1.7 + slow) + 0.5 * patchy(spot * 4.1 - slow * 2.0);
      float east = patchy((spot + vec2(0.1, 0.0)) * 1.7 + slow) + 0.5 * patchy((spot + vec2(0.1, 0.0)) * 4.1 - slow * 2.0);
      float south = patchy((spot + vec2(0.0, 0.1)) * 1.7 + slow) + 0.5 * patchy((spot + vec2(0.0, 0.1)) * 4.1 - slow * 2.0);
      vec2 tilt = vec2(here - east, here - south) * 0.075;
      // Rings spreading from fish and paws. Each is x, z, seconds since it began, and how strong it is.
      for (int i = 0; i < ${tc.length}; i++) {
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
      vec3 lit = ${ss};
      float under = vLight.a * 2.0;
      float murk = 1.0 - exp(-under * 2.1 / max(0.35, -way.y));
      vec3 body = mix(${r}, ${i}, smoothstep(0.15, 1.2, under)) * (0.30 + lit * 0.9);
      vec3 seen = farTowards(normalize(bounced * vec3(1.0, 1.25, 1.0))) * (0.40 + 0.60 * min(lit.g * 1.3, 1.0));
      colour = mix(body, seen, glancing);
      solid = clamp(max(murk * 0.86, glancing) * smoothstep(0.0, 0.03, under + 0.012), 0.0, 1.0);`})}var tc=Array.from({length:8},()=>new F(0,0,100,0)),nc=0;function rc(e,t,n){tc[nc].set(e,t,0,n),nc=(nc+1)%tc.length}var ic=.35,ac=.55,oc=.72,sc=.3,cc=.1,lc=[.75,-.75,1.3,-1.3,.2,-.2],uc=.14,dc=[{sees:2.4,nervous:1.35,reacts:.3,busy:[2.6,4.6]},{sees:2.9,nervous:1.5,reacts:.24,busy:[2.3,4]},{sees:3.4,nervous:1.6,reacts:.19,busy:[2,3.3]},{sees:3.9,nervous:1.8,reacts:.145,busy:[1.6,2.8]}],el=[1,1.7],tl=3,nl=.6,rl=1.5,il=.2,al=.55,ol=.5,sl=2,cl=4.2,ll=1.9,ul=(e,[t,n])=>t+(n-t)*e(),$=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n;function dl(e,t,n,r,i=Math.random){let a=dc[e.hard-1],o=e.kind===`moth`,s=os(e),c=(()=>{let e=new j;for(let n=0;n<12;n++){let[n,a]=[i()*Math.PI*2,Math.sqrt(i())];if(e.set(t[0]+Math.cos(n)*a*t[2],0,t[1]+Math.sin(n)*a*t[3]),r(e.x,e.z))break}return e.y=n(e.x,e.z),e})(),l=c.clone(),u=new j,d=i()*10,f=ul(i,a.busy),p=i()*1.5,h=0,[g,_]=[i()*Math.PI*2,m(e)],v=e=>{x.mood=e,h=0},y=()=>o?.24+.1*Math.sin(d*1.7)+.05*Math.sin(d*4.3):0,b=a=>{let{position:u}=x;if(o){l.set(c.x+.3*Math.sin(d*.9),0,c.z+.3*Math.sin(d*.62+1));let[e,t]=[l.x-u.x,l.z-u.z];u.x+=e*(1-Math.exp(-3*a)),u.z+=t*(1-Math.exp(-3*a));let r=n(u.x,u.z)+(x.looking?y():y()*.55);u.y+=(r-u.y)*(1-Math.exp(-4*a)),Math.hypot(e,t)>.02&&(x.facing=$(x.facing,Math.atan2(e,t),1-Math.exp(-4*a)));return}if(x.looking){x.pitch+=(s.alert-x.pitch)*(1-Math.exp(-12*a));return}let[f,m]=[l.x-u.x,l.z-u.z],h=Math.hypot(f,m);if(p-=a,h<.03){let n=e.kind===`bird`?.45*Math.max(0,Math.sin(d*5))**3*1.6:s.darts?0:.1+.05*Math.sin(d*16);if(x.pitch+=(n-x.pitch)*(1-Math.exp(-18*a)),p<0){p=.8+i()*1.8;let[e,n]=[i()*Math.PI*2,t[2]?.15+i()*.35:0],[a,o]=[c.x+Math.cos(e)*n,c.z+Math.sin(e)*n];r(a,o)&&l.set(a,0,o)}return}x.facing=$(x.facing,Math.atan2(f,m),1-Math.exp(-14*a));let g=Math.min(h,s.potters*(s.darts?Math.max(0,Math.sign(Math.sin(d*5)))*1.6:1)*a);u.x+=f/h*g,u.z+=m/h*g,x.pitch*=Math.exp(-10*a),u.y=n(u.x,u.z)+s.hop*Math.abs(Math.sin(d*Math.PI*s.hops))},x={species:e,mood:_?`arriving`:`calm`,position:c.clone(),facing:g,pitch:0,looking:!1,alarm:0,flying:_,size:1,reacts:a.reacts,update(e,t){d+=t,h+=t;let{position:l,mood:p}=x;if(p===`arriving`){let e=Math.min(1,h/2.6),t=(1-e)**2;l.set(c.x-Math.sin(g)*5*t,c.y+y()*e+3.4*t,c.z-Math.cos(g)*5*t),x.facing=g,x.flying=o||e<1,e===1&&v(`calm`);return}if(p===`fleeing`){if(_){x.flying=!0;let e=o?2.2:3.6;l.addScaledVector(u,e*t),l.y+=(o?1.5:2.3)*Math.min(1,.4+h*1.5)*t,x.pitch+=(-.45-x.pitch)*(1-Math.exp(-8*t)),x.facing=$(x.facing,Math.atan2(u.x,u.z),1-Math.exp(-12*t)),l.y>n(l.x,l.z)+cl&&v(`gone`);return}let e=Math.atan2(u.x,u.z)+.5*Math.sin(h*7);x.facing=$(x.facing,e,1-Math.exp(-20*t));for(let e of[0,.7,-.7,1.4,-1.4]){let[i,a]=[l.x+Math.sin(x.facing+e)*s.flees*t,l.z+Math.cos(x.facing+e)*s.flees*t];if(r(i,a)){l.set(i,n(i,a)+s.leap*Math.abs(Math.sin(h*Math.PI*s.leaps)),a);break}}x.pitch=-s.rocks*Math.sin(h*2*Math.PI*s.leaps),x.size=Math.min(1,Math.max(0,(sl-h)/.25)),h>sl&&v(`gone`);return}if(p===`caught`){h>ll&&x.bolt(e.position);return}if(p===`gone`)return;(f-=t)<0&&(x.looking=!x.looking,f=ul(i,x.looking?el:a.busy));let m=Math.hypot(e.position.x-l.x,e.position.z-l.z),V=Math.max(0,1-m/(a.sees*(e.loud>1?rl:1))),C=a.nervous*e.loud*V**.7*(x.looking?tl:nl)*(e.hidden?ol:1);x.alarm=Math.max(0,x.alarm+(C-(C<il?il:0))*t),x.alarm>=1?x.bolt(e.position):x.alarm>al&&!o?(x.mood=`wary`,x.pitch+=(-.25-x.pitch)*(1-Math.exp(-14*t)),x.facing=$(x.facing,Math.atan2(e.position.x-l.x,e.position.z-l.z),1-Math.exp(-8*t))):(x.mood=`calm`,b(t))},bolt(e){u.set(x.position.x-e.x,0,x.position.z-e.z),u.lengthSq()<1e-4&&u.set(Math.sin(x.facing),0,Math.cos(x.facing)),u.normalize(),x.alarm=1,x.looking=!1,v(`fleeing`)},catch(){x.alarm=0,x.looking=!1,x.pitch=0,v(`caught`)}};return x}var eu=.035,tu=.42,nu=.05,ru=[2.2,4.4],iu=[2.4,3.6],au=.16,ou=2.6,su=1.1,cu=1.9,lu=1.5,uu=.2,du=.8;function ed(e,t,{water:n,depthAt:r},i,a){let o=dc[e.hard-1],s=()=>{let e=new j(t[0],0,t[1]);for(let n=0;n<16;n++){let[n,r]=[a()*Math.PI*2,Math.sqrt(a())];if(e.set(t[0]+Math.cos(n)*r*t[2],0,t[1]+Math.sin(n)*r*t[3]),i(e.x,e.z))break}return e},c=(e,t)=>n-Math.max(eu,Math.min(tu,r(e,t)-nu)),l=s(),u=new j,d=a()*10,f=1+a()*ru[1],p=0,m=1,h=s();h.y=c(h.x,h.z);let g={species:e,mood:`calm`,position:h,facing:a()*6,pitch:0,looking:!0,alarm:0,flying:!1,size:0,reacts:o.reacts,wiggle:0,update(r,_){d+=_,p+=_;let{mood:v}=g;if(v===`gone`)return;if(v===`caught`){g.wiggle=.5*Math.sin(d*9)*Math.max(0,Math.sin(d*2.6)),g.pitch=0,p>cu&&g.bolt(r.position);return}if(v===`fleeing`){g.facing=$(g.facing,Math.atan2(u.x,u.z)+.4*Math.sin(p*8),1-Math.exp(-14*_)),g.wiggle=.5*Math.sin(d*30);let[e,n]=[h.x+Math.sin(g.facing)*ou*_,h.z+Math.cos(g.facing)*ou*_];i(e,n)?[h.x,h.z]=[e,n]:u.set(t[0]-h.x+a()-.5,0,t[1]-h.z+a()-.5).normalize(),h.y+=(c(h.x,h.z)-h.y)*(1-Math.exp(-6*_)),g.size=Math.min(g.size,Math.max(0,(su-p)/.4)),p>su&&(g.mood=`gone`);return}g.size=Math.min(1,g.size+_/.8),(f-=_)<0&&(g.looking=!g.looking,f=g.looking?ul(a,ru):ul(a,iu)*(1.15-.12*e.hard),g.looking||rc(h.x,h.z,.35));let y=Math.hypot(r.position.x-h.x,r.position.z-h.z),b=Math.max(0,1-y/(o.sees*du*(r.loud>1?lu:1))),x=o.nervous*r.loud*b**.7*(g.looking?.9:.6);if(g.alarm=Math.max(0,g.alarm+(x-(x<uu?uu:0))*_),g.alarm>=1)return g.bolt(r.position);let[V,C]=[l.x-h.x,l.z-h.z];if(Math.hypot(V,C)<.08)l.copy(s());else{g.facing=$(g.facing,Math.atan2(V,C),1-Math.exp(-2.2*_));let e=au*(g.looking?1:.35)*_,[t,n]=[h.x+Math.sin(g.facing)*e,h.z+Math.cos(g.facing)*e];i(t,n)?[h.x,h.z]=[t,n]:(l.copy(s()),g.facing=$(g.facing,Math.atan2(l.x-h.x,l.z-h.z),1-Math.exp(-5*_)))}g.wiggle=.22*Math.sin(d*(g.looking?7:4.5)),m+=(Number(g.looking)-m)*(1-Math.exp(-2.6*_));let X=n-eu+(c(h.x,h.z)-n+eu)*m;g.pitch=Math.max(-.4,Math.min(.4,(h.y-X)*4)),h.y=X},bolt(e){g.mood===`caught`&&h.set(e.x+Math.sin(g.facing)*.3,n,e.z+Math.cos(g.facing)*.3),i(h.x,h.z)||(h.copy(s()).y=n),u.set(h.x-e.x,0,h.z-e.z).normalize(),g.alarm=1,g.looking=!0,g.mood=`fleeing`,p=0,rc(h.x,h.z,1)},catch(){g.alarm=0,g.looking=!1,g.mood=`caught`,p=0,rc(h.x,h.z,1)}};return g}var td=[8,4,2,1],nd=[9,22],rd=4.5,id=1.2,ad=.35,od=2.2,sd=2,cd=[45,90],ld=7.5,ud=4,dd=.6,ef=.075,tf=.16,nf=7.5,[rf,af,of]=[`#fff3d6`,`#f0a63c`,`#e2452f`].map(e=>new C(e)),sf=1.45;function cf(e,t,n,r,i=Math.random){let{layout:a,solids:o,groundAt:s,water:l}=e,u=p.filter(({area:t})=>t===e.name),f=new d,h=[],g=[],[_,v]=[function(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`);t.beginPath(),t.arc(32,32,25,0,Math.PI*2),t.fillStyle=`#fff`,t.fill(),t.lineWidth=7,t.strokeStyle=`rgb(30 22 14 / 55%)`,t.stroke();let n=new V(e);return n.colorSpace=I,n}(),new c(1,20).rotateX(-Math.PI/2)];a.about.forEach(({many:e},t)=>{for(let n=0;n<e;n++)g.push({group:t,time:n*1.5})});let y=(e,t)=>o.trunks.every(([n,r,i])=>Math.hypot(n-e,r-t)>i+tf)&&o.boxes.every(([n,r,i,a])=>e<n-tf||e>i+tf||t<r-tf||t>a+tf),b=(t,n)=>e.depthAt(t,n)>ef&&y(t,n),x=(e,t)=>e>1.2&&t>1.2&&e<a.size[0]-1.2&&t<a.size[1]-1.2&&y(e,t)&&(s(e,t)>l||C(e,t)>l),C=(e,n)=>{let r=s(e,n),i=t.castRay(new A.Ray({x:e,y:r+.6,z:n},{x:0,y:-1,z:0}),1,!0,A.QueryFilterFlags.EXCLUDE_KINEMATIC);return i?Math.max(r,r+.6-i.timeOfImpact):r},Y=e=>{let{kinds:t}=a.about[e],n=u.filter(e=>t.includes(e.kind)&&(e.hard===1||!(h.some(({creature:t})=>t.species===e)||g.some(({next:t})=>t===e)))),r=({id:e,hard:t})=>td[t-1]*(P(e)?1:sd),o=i()*n.reduce((e,t)=>e+r(t),0);return n.find(e=>(o-=r(e))<0)??n[0]},D=(t,r)=>{let o=t.next??=Y(t.group);if(!o)return!1;let s=a.wildlife[o.id],c=r.loud<=ad,l=c&&s.find(([e,t,n])=>{let i=Math.hypot(e-r.position.x,t-r.position.z);return i<3.4000000000000004&&(n>0||i>id)}),[u,d,p,m]=l||s[Math.floor(i()*s.length)],g=l&&p>0?[u,d,Math.max(p,od),Math.max(m,od)]:[u,d,p,m],y=o.kind===`fish`,V=y?ed(o,g,e,b,i):dl(o,g,C,x,i),{position:D}=V;if(Math.hypot(D.x-r.position.x,D.z-r.position.z)<(c?id:rd)||!(y?b:x)(D.x,D.z))return!1;let O=n(o.id),k=new de(new at({map:_,transparent:!0,depthTest:!1,depthWrite:!1})),A=new X(v,new Z({color:`#000`,transparent:!0,opacity:.3,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return f.add(O.model,k,A),h.push({creature:V,looks:O,marker:k,shade:A,beat:i()*6,age:0,stays:cd[0]+i()*(cd[1]-cd[0]),group:t.group}),!0},O=e=>{f.remove(e.looks.model,e.marker,e.shade);for(let t of[e.looks.model.children[0],e.marker,e.shade])t.material.dispose();h.splice(h.indexOf(e),1),g.push({group:e.group,time:nd[0]+i()*(nd[1]-nd[0])})},k=(e,t,n)=>{let{creature:i,looks:a,marker:o,shade:s}=e,{position:c,facing:u,pitch:d,size:f,flying:p,species:h,alarm:g,mood:_}=i,v=h.kind===`moth`,y=h.kind===`fish`;a.model.position.copy(c),a.model.rotation.set(d,u,0,`YXZ`);let b=y||m(h)?1:Math.min(1,e.age/dd);a.model.scale.setScalar(Math.max(.001,f*b));let x=p||_===`fleeing`;m(h)&&(e.beat+=n*(v?x?46:14:60),a.open(x&&_!==`caught`),a.flap(_===`caught`?.9:v?.35+.75*Math.sin(e.beat):.15+.85*Math.sin(e.beat))),y&&a.bend(i.wiggle??0),r(c.x,c.z,a.tint).multiplyScalar(sf);let V=y?c.y:C(c.x,c.z);s.visible=!y;let X=c.y-V;s.position.set(c.x,V+.004,c.z);let[Y,Z]=os(h).shade;s.scale.set(Y,1,Z).multiplyScalar(f*b*(1+X)),s.rotation.y=u,s.material.opacity=.34*Math.max(0,1-X/1.2);let D=Math.hypot(c.x-t.position.x,c.z-t.position.z),O=_===`calm`||_===`wary`?Math.min(1,Math.max(0,(nf-D)/1.5)):0;o.visible=O>0,o.position.set(c.x,y?l+.22:c.y+(v?.16:.25),c.z),o.scale.setScalar(.045+.05*g+(i.looking&&!y?.022:0)),o.material.opacity=O*(y&&i.looking?.3:.92),g<.5?o.material.color.lerpColors(rf,af,g*2):o.material.color.lerpColors(af,of,g*2-1)};return{parts:f,creatures:()=>h.map(({creature:e})=>e),floor:C,update(e,t){for(let n of[...g])n.time-=t,n.time>0||(D(n,e)?g.splice(g.indexOf(n),1):n.time=.5);for(let n of[...h]){let{creature:r}=n;if(n.age+=t,n.age>n.stays&&r.mood===`calm`){let t=Math.hypot(r.position.x-e.position.x,r.position.z-e.position.z);(t>ld||t>ud&&n.age>2*n.stays&&r.alarm===0)&&r.bolt(e.position)}r.update(e,t),r.mood===`gone`?O(n):k(n,e,t)}}}}var lf=1.7,uf=1,df=4.6,ep=.2,tp=.27,np=.15,rp=.2,ip=.2,ap=2,op=.45,sp={still:.25,low:.04,creep:.32,walk:2.6,run:6},cp={};async function lp(e,t){let n=await new v().setMeshoptDecoder(lt).loadAsync(t),r=n.parser.json.textures,i=await n.parser.getDependencies(`texture`),a=Object.fromEntries(await Promise.all(r.map(async({name:e},t)=>{let n=i[t],r=e!==`leaves`&&e!==`fresh`&&e!==`light`,a=n.image;return f&&r&&a.width>1024&&(n.image=await createImageBitmap(a,{resizeWidth:1024,resizeHeight:1024,resizeQuality:`high`}),a.close()),n.wrapS=n.wrapT=r?ot:x,n.colorSpace=e===`light`?``:I,n.anisotropy=e===`light`?1:r?8:2,n.needsUpdate=!0,[e,n]}))),o={...cp,...a};e.name===`woods`&&Object.assign(cp,a,{light:void 0}),n.scene.updateMatrixWorld(!0);let s=[];n.scene.traverse(e=>e instanceof X&&!(f&&e.name.startsWith(`extra`))&&s.push(e));let c=new Map;for(let t of s){let{name:n,userData:r}=t.material;c.has(n)||c.set(n,cs(e,n,r.spread,o)),t.geometry.setAttribute(`light`,t.geometry.attributes.color),t.geometry.deleteAttribute(`color`),t.material=c.get(n),t.matrixAutoUpdate=!1,(n===`leaves`||n===`fresh`)&&(t.renderOrder=.5)}return{parts:s,ground:(e=>s.find(t=>t.name===e))(`ground`),leaves:Object.fromEntries(s.filter(({name:e})=>e===`door`||e.startsWith(`gate`)).map(e=>[e.name,e])),pictures:o}}function up({paint:e}){let t=new X(new k(60,48,24),e({side:1,depthWrite:!1,clearAir:!0,vertex:`spot = position + cameraPosition;`,fragment:`colour = farTowards(normalize(vSpot - cameraPosition));`}));return t.frustumCulled=!1,t.renderOrder=1,t}function dp({layout:e,groundAt:t,footing:n,wide:r,deep:i,paint:a},{colour:o,glow:s,size:c,blinks:u}){let d=so(5),p=f?90:160,m=[],h=[],[g,_,v,y]=e.glade;for(let e=0;e<p;e++){let a=e%3==0,o=d()*Math.PI*2,s=Math.sqrt(d())*1.2,c=a?g+Math.cos(o)*v*s:2+d()*(r-4),l=a?_+Math.sin(o)*y*s:2+d()*(i-4);m.push(c,n(t(c,l))+.35+d()*1.3,l),h.push(d()*100,.6+d()*.8)}let b=new en;b.setAttribute(`position`,new z(new Float32Array(m),3)),b.setAttribute(`uv`,new z(new Float32Array(h),2));let x=new l(b,a({transparent:!0,depthWrite:!1,blending:2,clearAir:!0,shared:`varying float vGlow;`,vertex:`
      float t = time * uv.y + uv.x;
      spot = position + vec3(0.7 * sin(t * 0.31) + 0.25 * sin(t * 0.83), 0.22 * sin(t * 0.47) + 0.08 * sin(t * 1.3), 0.7 * cos(t * 0.27) + 0.25 * cos(t * 0.71));
      vGlow = ${u?`smoothstep(0.15, 0.9, sin(t * 0.9))`:`(0.6 + 0.4 * sin(t * 2.1)) * ${s.toFixed(2)}`};
      gl_PointSize = projectionMatrix[1][1] * ${c.toFixed(3)} * pixels / max(0.4, distance(spot, cameraPosition));`,uniforms:{pixels:{value:500}},fragment:`
      float out_ = length(gl_PointCoord - 0.5) * 2.0;
      float glow = (0.35 * pow(max(0.0, 1.0 - out_), 2.0) + 1.6 * smoothstep(0.22, 0.08, out_)) * vGlow;
      colour = ${o} * glow;
      solid = min(1.0, glow);`})),V=x.material;return V.vertexShader=`uniform float pixels;
${V.vertexShader}`,x.onBeforeRender=e=>{V.uniforms.pixels.value=e.domElement.height/2},x.frustumCulled=!1,x}var em=f?10:24,tm=2.6,nm=.55,rm=8;function im({layout:e,groundAt:t,wide:n,deep:r,paint:i},a,o){let[s,c,l]=e.sun.from,u=new j(s,c*e.sun.steeper,l).normalize(),d=so(23),f=[];for(let e=0;e<6e3&&f.length<em;e++){let[e,t]=[2+d()*(n-4),2+d()*(r-4)];o(e,t)>nm&&f.every(([n,r])=>Math.hypot(e-n,t-r)>tm)&&f.push([e,t])}let p=[],m=[],h=[],g=[];for(let[e,n]of f){let r=p.length/3,[i,a]=[.35+d()*.75,d()];for(let[r,o]of[[-1,0],[1,0],[-1,1],[1,1]])p.push(e,t(e,n),n),m.push(r,o),h.push(i,a);g.push(...[0,1,2,1,3,2].map(e=>r+e))}let _=new en;_.setAttribute(`position`,new z(new Float32Array(p),3)),_.setAttribute(`uv`,new z(new Float32Array(m),2)),_.setAttribute(`habit`,new z(new Float32Array(h),2)),_.setIndex(g);let v=`vec3(${u.toArray().map(e=>e.toFixed(4)).join(`, `)})`,y=i({side:2,transparent:!0,depthWrite:!1,blending:2,clearAir:!0,shared:`varying vec2 vPlace;
varying float vStrength;
varying float vLuck;`,vertex:`
      // Always turned to face the camera, but only about the way the light travels.
      vec3 middle = position + ${v} * uv.y * ${rm.toFixed(1)};
      vec3 side = normalize(cross(${v}, cameraPosition - middle));
      spot = middle + side * uv.x * habit.x * (1.0 - 0.35 * uv.y);
      vPlace = uv;
      vLuck = habit.y;
      float far = distance(cameraPosition, middle);
      // Strongest when looking towards the sun, and gone before the camera walks into one.
      float facing = 0.5 + 0.5 * dot(normalize(middle - cameraPosition), ${v});
      vStrength = (0.25 + 1.0 * facing * facing) * smoothstep(1.2, 4.0, far) * (1.0 - smoothstep(20.0, 30.0, far))
        * (0.75 + 0.25 * sin(time * 0.35 + habit.y * 40.0));`,fragment:`
      float edge = 1.0 - abs(vPlace.x);
      float streaks = 0.55 + 0.45 * patchy(vec2(vPlace.x * 4.0 + vLuck * 90.0, time * 0.06));
      float glow = edge * edge * (3.0 - 2.0 * edge) * streaks * smoothstep(0.0, 0.12, vPlace.y) * (1.0 - smoothstep(0.35, 1.0, vPlace.y));
      colour = ${a};
      solid = glow * vStrength * 0.34;`});y.vertexShader=`attribute vec2 habit;
${y.vertexShader}`;let b=new X(_,y);return b.frustumCulled=!1,b.renderOrder=2,b}function am({layout:e},{position:t,matrixWorld:n}){let[r,i,a]=[1/0,0,0];for(let n of e.flowing)for(let e=1;e<n.length;e++){let[[o,s],[c,l]]=[n[e-1],n[e]],[u,d]=[c-o,l-s],f=Math.min(1,Math.max(0,((t.x-o)*u+(t.z-s)*d)/(u*u+d*d))),[p,m]=[o+u*f-t.x,s+d*f-t.z];Math.hypot(p,m)<r&&([r,i,a]=[Math.hypot(p,m),p,m])}let[o,,s]=n.elements;return{far:r,side:r>.01?(i*o+a*s)/r:0}}var om=.13,sm=.05,cm=.16;function lm({groundAt:e,footing:t}){let n=(n,r)=>t(e(n,r)),r=0,i=0,a=0;return{reset:()=>r=i=a=0,update(e,t,o,s,c){let l=o===null?1/0:e.y-o,u=s&&l<cm,d=u&&Math.abs(o-n(e.x,e.z))<.02,[f,p]=[Math.sin(t),Math.cos(t)],m=(t,r)=>n(e.x+f*t+p*r,e.z+p*t-f*r),h={sink:u?l:0,pitch:d?Math.atan2(m(-.13,0)-m(om,0),2*om):0,roll:d?Math.atan2(m(0,sm)-m(0,-.05),2*sm):0},g=1-Math.exp(-14*c);return r+=(h.sink-r)*(u?1-Math.exp(-30*c):g),i+=(h.pitch-i)*g,a+=(h.roll-a)*g,{sink:r,pitch:i,roll:a}}}}var um=3.3,dm=.7,eh=.7,th=1.6,nh=.55,rh=.03,ih={distance:2.1,curtains:!1},ah=2.4,oh=.32,sh=e?`If you spot something on the ground, stand by it and press F. There are hints`:`If you spot something on the ground, stand by it and tap Pick up. There are hints`,ch=13,lh={middle:`#fff3d6`,edge:`#d9a45b`},uh=.9;async function dh(e,t){let{renderer:n,cat:r,controls:a,sounds:s}=t,c=await ln(e),{layout:l,groundAt:d,mood:p}=c,[m,v,y,b]=await Promise.all([D(),lp(c,cn[e].url),tn(e),ne(e)]),{world:x}=m;(function(e,t){let{solids:n,layout:r,wide:i,deep:a}=t;ta(e,t);for(let[t,i,a,o=ea]of[...n.trunks,...r.door?.roots??[]])e.createCollider(A.ColliderDesc.cylinder((o+1)/2,a).setTranslation(t,(o-1)/2,i));for(let[t,r,i,a,o]of n.stones){let n=[];for(let e=0;e<12;e++){let[s,c]=[Math.cos(e*Math.PI/6),Math.sin(e*Math.PI/6)];n.push(t+s*i,o-1,r+c*a,t+s*i,o-.12,r+c*a,t+s*i*.72,o,r+c*a*.72)}e.createCollider(A.ColliderDesc.convexHull(new Float32Array(n)))}for(let t of[...n.boughs,...n.ramps])na(e,t);for(let[t,r,i,a,o,s]of n.boxes)e.createCollider(A.ColliderDesc.cuboid((i-t)/2,(s-o)/2,(a-r)/2).setTranslation((t+i)/2,(o+s)/2,(r+a)/2));for(let[t,n,r,o]of[[i/2,J/2,i/2,J/2],[i/2,a-J/2,i/2,J/2],[J/2,a/2,J/2,a/2],[i-J/2,a/2,J/2,a/2]])e.createCollider(A.ColliderDesc.cuboid(r,di/2,o).setTranslation(t,di/2-1,n).setCollisionGroups(et))})(x,c),x.step();let V=function(e,t,n){let{groundAt:r,wide:i,deep:a,lightArea:o,paint:s,solids:c,mood:{grass:l}}=e,d=(e,t)=>c.boxes.some(([n,r,i,a])=>e>n-.05&&e<i+.05&&t>r-.05&&t<a+.05),p=oo(e),m=ao(e,t),h=so(11),g=function(e){let t=[],n=[],r=[];for(let i=0;i<no;i++){let i=e()*Math.PI*2,[a,o]=[(e()-.5)*.15,(e()-.5)*.15],[s,c]=[Math.cos(i),Math.sin(i)],l=.6+.4*e(),u=.02+.1*e(),d=.0018+.0016*e(),f=e(),p=t.length/3;for(let[e,r]of[[0,1],[.5,.8],[1,0]]){let i=u*e*e;for(let u of r?[-1,1]:[0])t.push(a+s*d*r*u-c*i,l*e*(1-.12*e),o+c*d*r*u+s*i),n.push(f,e)}r.push(...[0,1,2,1,3,2,2,3,4].map(e=>p+e))}let i=new en;return i.setAttribute(`position`,new z(new Float32Array(t),3)),i.setAttribute(`uv`,new z(new Float32Array(n),2)),i.setIndex(r),i}(h),v=s({side:2,small:!0,uniforms:{glow:{value:n}},shared:`varying vec3 vBlade;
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
      spot.y -= up * smoothstep(${f?`7.0, 12.0`:`13.0, 21.0`}, distance(cameraPosition, root.xyz));
      vec2 place = vec2((root.x - ${o.low.toFixed(1)}) / ${o.wide.toFixed(1)}, 1.0 - (root.z - ${o.low.toFixed(1)}) / ${o.deep.toFixed(1)});
      vec3 lit = textureLod(glow, place, 1.0).rgb;
      lit = lit * lit * 4.0;
      float tall = instanceKind.x, tone = instanceKind.y;
      vec3 green = mix(${l.root}, ${l.tip}, uv.y);
      // Heath grass is part straw, in drifts, and each blade differs a little.
      float straw = smoothstep(0.35, 0.80, patchy(root.xz * 0.8) * 0.7 + uv.x * 0.45);
      green = mix(green, ${l.straw} * (0.45 + 0.75 * uv.y), straw * ${l.strawy.toFixed(2)}) * (0.75 + 0.5 * uv.x);
      vec3 gold = mix(${l.longRoot}, ${l.longTip}, uv.y);
      // Darker near the roots, where the blades shade each other.
      vBlade = mix(green, gold, tall) * tone * (0.45 + 0.75 * uv.y) * (lit * 1.25 + 0.02);`,fragment:`colour = vBlade;`});v.vertexShader=`attribute vec2 instanceKind;
${v.vertexShader}`;let y=[],b=new _;for(let e=0;e<i;e+=io)for(let t=0;t<a;t+=io){let n=[],i=[];for(let a=0;a<25*ro;a++){let a=e+h()*io,o=t+h()*io,[s,c,l,u]=[h(),h(),h(),h()],f=m(a,o);if(f<.25||s>f*1.05||d(a,o))continue;let g=p(a,o),_=(.055+.065*l)*(1+.5*f)*(1-g)+(.34+.2*l)*g;b.position.set(a,r(a,o)-.01,o),b.rotation.y=c*Math.PI*2,b.scale.set(1+g*.9,_,1+g*.9),b.updateMatrix(),n.push(b.matrix.clone()),i.push(g*(.65+.35*u),.75+.5*u)}if(!n.length)continue;let a=g.clone();a.setAttribute(`instanceKind`,new tt(new Float32Array(i),2));let o=new u(a,v,n.length);n.forEach((e,t)=>o.setMatrixAt(t,e)),o.computeBoundingSphere(),y.push(o)}return{parts:y,part(e,t,n){an.value.set(e,t,n)}}}(c,v.ground,v.pictures.light),C=new rt,X=Object.values(v.leaves);C.add(up(c),...v.parts.filter(e=>!X.includes(e)),...V.parts),p.motes&&C.add(dp(c,p.motes));let Y=l.door&&eg(c,l.door,v.leaves.door),Z=l.gates.filter(({to:e})=>v.leaves[`gate-${e}`]).map(e=>ns(c,e,v.leaves[`gate-${e.to}`]));Y&&C.add(Y.leaf,Y.light.parts),C.add(...Z.map(({leaf:e})=>e));let k=new Map(Z.map(({gate:e,doorway:t})=>[e.to,t]));Y&&k.set(`home`,Y.doorway);let N=Y?`home`:Z[0].gate.to,ae=Y?.aside??Z[0].scratch,P=ie(x,{x:ae.x,z:ae.z,y:d(ae.x,ae.z)+.05}),F=te(x,P.collider,P.pose(1).position,n.domElement,ih),I=oa(c,r,v.pictures.light);p.shafts&&C.add(im(c,p.shafts,I.lightAt));let de=lm(c),at=ui(c),L=function(e,t,n,r,i,a){let s=oo(e),c=cf(e,t,r,i,a),l=null,u=null,d=0,f=null,p=new A.Ball(.12),m=function(e,t){let n=0,r=!1,i=new j,a=new j,o=new M,s=new A.Ball(uc);return{start(n,o){a.copy(n).y+=cc;let c=0;for(let r of lc){let a=new j(Math.sin(o+r),sc/oc,Math.cos(o+r)),l={x:n.x,y:n.y+.2,z:n.z},u=e.castShape(l,{x:0,y:0,z:0,w:1},a,s,0,oc,!0,void 0,void 0,t)?.time_of_impact??oc;u<=c+.02||(c=u,i.set(l.x,l.y-.1,l.z).addScaledVector(a,u))}r=c>.3},stop(){r=!1},film(e,t){if((n=Math.min(1,Math.max(0,n+(r?t/ic:-t/ac))))===0)return;let s=n*n*(3-2*n);o.copy(e.quaternion);let c=e.position.clone();e.position.copy(i),e.lookAt(a),e.quaternion.slerpQuaternions(o,e.quaternion.clone(),s),e.position.lerpVectors(c,i,s),e.position.y+=.35*Math.sin(Math.PI*s)}}}(t,n),h=(e,t)=>Math.atan2(t.x-e.x,t.z-e.z),_=(e,r)=>{let i={x:e.x,y:e.y+.3,z:e.z},a={x:r.x-e.x,y:0,z:r.z-e.z};return!t.castShape(i,{x:0,y:0,z:0,w:1},a,p,0,1,!0,void 0,void 0,n)};return{parts:c.parts,creatures:c.creatures,film:m.film,label:()=>l&&!u&&d<=0?`Pounce`:null,press(t){if(!l||u||d>0)return;let n=h(t,l.position),r=Math.max(0,Math.hypot(l.position.x-t.x,l.position.z-t.z)-ep),i=Math.max(rp,r/df),a=new j(t.x+Math.sin(n)*r,0,t.z+Math.cos(n)*r);a.y=c.floor(a.x,a.z),l.species.kind===`fish`&&(a.y=Math.max(e.footing(e.groundAt(a.x,a.z)),a.y)),u={from:t.clone(),to:a,facing:n,time:0,long:i,prey:l,won:r/df<l.reacts*(l.looking&&l.species.kind!==`fish`?.8:1)},l=null},busy:()=>u!==null||d>0,update(t,n,r,i){let{speed:a,low:p,free:v}=r,y={position:t,loud:u?0:p?a>.1?sp.creep:sp.low:a>2.2?sp.run:a>.1?sp.walk*Math.min(1,a/1.8):sp.still,hidden:p&&s(t.x,t.z)>.5};if(c.update(y,i),d=Math.max(0,d-i),f){if((f.mood!==`caught`||d<.1)&&m.stop(),f.mood!==`caught`)f=null;else{let r=tp+Math.max(0,os(f.species).shade[1]-.12)*(f.species.kind===`furry`?2:0),[i,a]=[t.x+Math.sin(n)*r,t.z+Math.cos(n)*r],o=Math.min(t.y+np,Math.max(t.y-np,c.floor(i,a)));f.position.set(i,f.species.kind===`fish`?Math.max(t.y+.004,e.water+.03):o+.004,a),f.facing=n+2.2}}if(u){let{from:t,to:r,long:a,won:s}=u,c=u.prey,l=u.time;u.time+=i;let p=Math.min(1,u.time/a);!s&&l<c.reacts&&u.time>=c.reacts&&c.mood!==`fleeing`&&c.bolt(t);let h=t.clone().lerp(r,p);h.y+=ip*Math.sin(Math.PI*p);let _={position:h,facing:n+Math.atan2(Math.sin(u.facing-n),Math.cos(u.facing-n))*Math.min(1,p*4),height:.4*Math.sin(Math.PI*p),movement:{speed:0,rise:3*Math.cos(Math.PI*p),grounded:!1}};if(p<1)return{flying:_,landed:null};u=null;let v=e.depthAt(r.x,r.z)>.02;if(v&&rc(r.x,r.z,1),s&&c.mood!==`fleeing`&&c.mood!==`gone`){c.catch(),f=c,d=ap,m.start(new j(r.x+Math.sin(n)*.2,r.y,r.z+Math.cos(n)*.2),n);let{species:e}=c,t=dt(e.id),{name:i,colour:a,points:s}=o(e);st({title:e.name,tag:`${i}, ${g(s)}`,colour:a,words:t?`New in your collection! See it on the TV in the lounge.`:it(e.kind)}),t&&ee(),ue()}else c.mood!==`gone`&&c.mood!==`fleeing`&&c.bolt(t),d=op;return{flying:null,landed:{..._,position:r},splash:v}}if(l=null,!v||d>0)return{flying:null,landed:null};let b=lf;for(let e of c.creatures()){if(e.mood!==`calm`&&e.mood!==`wary`||e.species.kind===`fish`&&e.looking)continue;let r=Math.hypot(e.position.x-t.x,e.position.z-t.z),i=h(t,e.position)-n;r>b||!(Math.abs(Math.atan2(Math.sin(i),Math.cos(i)))<uf)||Math.abs(e.position.y-t.y)>.8||!_(t,e.position)||(b=r,l=e)}return{flying:null,landed:null}}}}(c,x,P.collider,y,I.colourAt),ot=to(c,b,r.mouth,I.colourAt),lt=h(e).length;C.add(L.parts,ot.parts);let R=()=>k.get(N),B=0,nn=!1,S=null,H=1/0,U=ii(c),W=null,on=new j,G=null,sn=(e,n,r,i)=>({activity:`scratch`,label:n,...r,lasts:i,then(){let{position:n,facing:r}=P.pose(1);N=e,t.prepare(e),R().leave(n,r)}}),K=nt({offerAt(t,n){if(U.inCrown(t))return{activity:`nap`,label:`Have a nap`,x:t.x,z:t.z,facing:n};if(Y?.near(t))return sn(`home`,`Go home`,Y.scratch,1.5);let r=Z.find(e=>e.near(t));return r?sn(r.gate.to,cn[r.gate.to][r===Z[0]&&e!==`woods`?`back`:`way`],r.scratch,.9):null},closeEnough:({activity:e,x:t,z:n},r)=>e===`nap`||e===`take`&&Math.hypot(t-r.x,n-r.z)<.12}),un=ce,q=0,dn=()=>{if(W)return;if(L.busy())return a.takeJump(),q=0,P.step(new j,!1);let e=a.takeJump();e&&K.stop();let{position:t,facing:n}=P.pose(1),r=K.steer(t);if(r)return P.step(r.direction,!1,r.facing);if(G){if(!P.movement().grounded)return P.step(G,!1,void 0,ah);G=null}let i=F.direction(a.forward(),a.side()),{grounded:o}=P.movement();if(U.tryHold(t,n,i,o,.016666666666666666)){K.stop();return}let s=o&&i.length()===0&&function(e,t,n,r){let i=ut(e,t,n);return i!==null&&n.y-i<co?null:new j(Math.sin(r)*lo,0,Math.cos(r)*lo)}(x,P.collider,t,n)||o&&at(t,i)||i,l=a.creep();q=s.length()>.8&&!l?q+re:0;let u=l?dm:q>eh?um:ce;un=u<un?u:Math.min(u,un+th*re);let d=t.y<c.water-rh?nh:1;P.step(s,e,void 0,un*d)};Object.values(v.pictures).forEach(e=>n.initTexture(e)),await n.compileAsync(C,F.camera);let er=e=>{let t=U.update(a.forward(),a.side(),a.takeJump(),e),{letGo:n}=t;W=n?null:t.hold,n&&(P.place(n.position,n.facing),q=0,n.leap&&(G=new j(Math.sin(n.facing),0,Math.cos(n.facing)),P.step(G,!0,n.facing,ah)))};return{scene:C,view:F,arrive(e){le(C,r),N=k.has(e)?e:N,R().arrive(),de.reset(),B=0,a.allowCreep(!0)},label:()=>R().busy()?null:U.climbing()?U.label():L.label()??(L.busy()?null:K.label()),press(){U.climbing()?U.press():R().busy()||L.busy()||(L.label()?(K.stop(),L.press(P.pose(1).position)):K.press())},pickUp(){let{position:e,facing:t}=P.pose(1);if(U.climbing()||R().busy()||L.busy()||r.mouth.holding()||!P.movement().grounded||K.now()?.activity===`take`)return;let n=ot.within(e,t);S=n?.find??null;let{x:i,z:a}=n??e;K.begin({activity:`take`,label:``,x:i,z:a,facing:n?.facing??t})},update(n){rn.value=(rn.value+n)%3600,function(e){for(let t of tc)t.z=Math.min(100,t.z+e)}(n),Y?.light.update(n);let o=null;for(let e of k.values())o=e.update(n)??o;U.climbing()&&er(n);let l=P.pose(m.update(n,dn)),u=!o&&!W&&a.creep()&&P.movement().grounded;B=Math.abs(B-Number(u))<.01?Number(u):B+(Number(u)-B)*(1-Math.exp(-7*n));let d=!o&&!W&&P.movement().grounded&&!K.now(),{flying:f,landed:p,splash:h}=L.update(l.position,l.facing,{speed:P.movement().speed,low:u,free:d},n);p&&P.place(p.position,p.facing);let{position:g,facing:_}=o??W??f??p??l,v=o?.movement??f?.movement??(W?{speed:W.speed,rise:0,grounded:!0}:{...P.movement(),low:B}),[y,b]=o?[0,0]:[a.forward(),a.side()];o&&a.takeJump();let C=W?null:o?g.y:ut(x,P.collider,g),{sink:X,pitch:Z,roll:D}=de.update(g,_,C,v.grounded,n),A=W?W.pitch:Z;r.model.position.copy(g).y-=X,r.model.rotation.set(A,_,D,`YXZ`);let j=C!==null&&c.groundAt(g.x,g.z)<C-.02&&C<c.water;r.shadow.update(r.model.position,_,j?null:C,{pitch:A,roll:D}),o?.through||I.update(g.x,g.z,n),V.part(g.x,g.y,g.z),o||K.update(g,_,v.grounded&&!W,y!==0||b!==0,n);let te=W?{activity:`cling`}:o?void 0:K.now(),M=r.motion.update(v,o||W?0:f?f.height:ct(x,P.collider),n,te);if(r.outfit.update({...v,resting:te?.activity===`nap`},n),M.taken&&S){ot.pickUp(S);let{name:t,colour:n}=oe(S),r=i(e);st({title:S.name,tag:t,colour:n,words:r===lt?`That's all ${r} from here! See them on the bedroom TV.`:`${r} of ${lt} found here. See it on the bedroom TV.`}),ee(),S=null,H=1/0}ot.update(g,n),!o&&U.canClimbFrom(g)&&O(`climb`),(H-=n)<0&&(st({title:`${lt} things are hidden here`,words:`${sh} on the bedroom TV.`,lasts:9}),H=1/0),h&&s.splash(1),M.scratches&&s.scratch(),o?.creaks&&s.creak(),s.update({position:g,steps:M.steps,landing:M.landing,purring:M.napping,car:{near:0,side:0},floor:`soft`,water:am(c,F.camera)},n),o?.out&&(P.place(g.clone(),_),F.startBehind(g,_),O(e===`woods`?`hunt`:`fish`),!nn&&!i(e)&&(H=ch),nn=!0),F.closeIn(B),on.copy(r.model.position),W&&(F.stayBehind(_,n),on.x-=Math.sin(_)*oh,on.z-=Math.cos(_)*oh),F.update(on,W?0:y,W?0:b,n),L.film(F.camera,n);for(let e of k.values())e.film(F.camera,n);o?.through&&(I.clear(),r.mouth.empty(),H=1/0,se(),a.allowCreep(!1),t.leave(N))}}}function eg({groundAt:e},{x:t,z:n,wide:r,top:i,lowTop:a,slopeFrom:o},s){let c={x:t+1.15,z:n+1},l=e(t,n),u=rs(s,{x:t,z:n-r/2+.004}),d=y({wide:r,top:i,lowTop:a,slopeFrom:o},lh,0);d.parts.position.set(t-.013,l,n-r/2);let f={x:t+.3,z:n+r/2-.17,facing:-Math.PI/2};return{aside:c,leaf:u,light:d,scratch:f,near:({x:e,y:n,z:r})=>e>t+.1&&n<l+.3&&Math.hypot(f.x-e,f.z-r)<uh,doorway:R({leaf:u,glow:d.glow,x:t,z:n,aside:c,arriveAt:{x:t+2.6,z:n+.45},eye:new j(t+2.9,l+.85,n+1.5),subject:new j(t+.5,l+.42,n+.1),floorAt:e})}}export{dh as createOutdoors};