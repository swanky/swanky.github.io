/* 兩幕地球：2003 年蠕蟲十分鐘傳遍全世界；2017 年一家公司的燈一盞盞熄滅，只剩迦納。
   地表是 NASA 衛星影像，太陽的位置照那一天、那個時刻算 */
import { FULL_VS, seeded, clamp, mix, smooth } from '../../universe/gl.js';
import { FS, VS, DOT_FS } from '../../universe/glsl.js';
import { track } from './film.js';
import { corners } from './quad.js';

const rad = (d) => d * Math.PI / 180, norm = (v) => { const l = Math.hypot(...v); return v.map((x) => x / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const place = (lat, lon) => { const a = rad(lat), o = rad(lon); return [Math.cos(a) * Math.cos(o), Math.sin(a), -Math.cos(a) * Math.sin(o)]; };
/* 看向球心的相機：緯度、經度、距離（地球半徑）、歪一點 */
const view = (lat, lon, dist, roll = 0) => { const o = place(lat, lon), b = o, r0 = norm(cross([0, 1, 0], b)), u0 = cross(b, r0), c = Math.cos(roll), s = Math.sin(roll), r = r0.map((x, i) => x * c + u0[i] * s), u = u0.map((x, i) => x * c - r0[i] * s); return { ro: o.map((x) => x * dist), cam: [...r, ...u, ...b] }; };

const GLOBE = FS(`uniform sampler2D uSky,uDay,uNight,uCloud;uniform vec3 uRo,uSun;uniform mat3 uCam;uniform float uFoc,uLod,uDark,uHot,uFog;uniform vec2 uOff;
vec2 sph(vec3 o,vec3 d,float r){float b=dot(o,d),h=b*b-dot(o,o)+r*r;return h<0.?vec2(1e9,-1e9):vec2(-b-sqrt(h),-b+sqrt(h));}
void main(){vec2 p=(vUv*2.-1.)*vec2(uAsp,1.)-uOff;vec3 rd=uCam*normalize(vec3(p/uFoc,-1.)),ro=uRo;vec2 e=sph(ro,rd,1.);vec3 c=vec3(0.);
 if(e.x>1e8||e.x<0.){vec3 d=rd;d.yz*=rot(.4);c=textureLod(uSky,vec2(.5-atan(d.z,d.x)/TAU,.5-asin(clamp(d.y,-1.,1.))/PI),.5).rgb*vec3(.55,.75,1.3)*.20;}
 else{vec3 N=ro+rd*e.x;float lon=atan(-N.z,N.x),lat=asin(clamp(N.y,-1.,1.)),mu=dot(N,uSun),fw=max(uLod+log2(max(e.x,.02)),0.);vec2 u=vec2(lon/TAU+.5,.5-lat/PI);
  vec3 day=textureLod(uDay,u,fw).rgb,ni=textureLod(uNight,u,fw).rgb;float cl=smoothstep(.10,.95,textureLod(uCloud,u+vec2(uTime*.00003,0.),max(fw-1.,0.)).r),land=smoothstep(.02,.10,day.r-.55*day.b+.03);cl*=uFog;
  float lit=smoothstep(-.05,.25,mu)*max(mu,0.);vec3 tr=exp(-vec3(.045,.100,.245)/max(mu+.09,.05));
  c=pow(day,vec3(1.05))*lit*tr*3.2;vec3 h=normalize(uSun-rd);c+=vec3(1.,.82,.6)*pow(sat(dot(N,h)),90.)*(1.-land)*.5*step(0.,mu)*tr;c=mix(c,vec3(.95)*(lit*tr*1.7+.0015),cl*.9);
  vec3 L=max(ni-vec3(.035,.032,.060),0.);float il=dot(L,vec3(.4,.4,.2)),dk=smoothstep(.08,-.10,mu);c+=dk*(vec3(1.,.60,.24)*pow(il,1.45)*3.4*(1.-uHot)+ni*vec3(.10,.16,.34)*.55+vec3(.010,.016,.040)*cl);
  // 示意的深色地球：陸地畫成細點
  if(uDark>.001){vec2 g=vec2(lon*cos(floor(lat*57.2958/1.5)*1.5/57.2958),lat)*57.2958/1.5,f=fract(g)-.5;float dt=smoothstep(.30,.20,length(f)),v=sat(dot(N,-rd));vec3 k=mix(vec3(.0035,.0065,.018),vec3(.010,.022,.060),land)+land*dt*vec3(.040,.085,.20)*(.3+.7*v);c=mix(c,k,uDark);}
  float fr=pow(1.-sat(dot(N,-rd)),3.);c+=vec3(.16,.36,1.)*fr*mix(smoothstep(-.35,.5,mu)*1.1+.06,.16,uDark)+vec3(1.,.04,.05)*fr*uHot*.35;}
 // 大氣外圈
 float b=dot(ro,rd),m=sqrt(max(dot(ro,ro)-b*b,0.))-1.;if(m>0.&&b<0.){vec3 q=normalize(ro-rd*b);float s=smoothstep(-.45,.5,dot(q,uSun));c+=vec3(.18,.42,1.)*exp(-m*42.)*mix(.10+1.0*s,.20,uDark)+vec3(1.,.05,.06)*exp(-m*30.)*uHot*.32;}
 o=vec4(c,1.);}`);

const PROJ = `uniform vec3 uRo;uniform mat3 uCam;uniform float uFoc,uAsp,uPx,uTime;uniform vec2 uOff;
vec4 put(vec3 P){vec3 d=(P-uRo)*uCam;return vec4((d.xy/-d.z*uFoc+uOff)/vec2(uAsp,1.),0.,1.);}
float front(vec3 P){return dot(normalize(P),normalize(uRo-P));}
`;
/* 地上的點：a＝位置、b＝第幾個中招 */
const HOST = VS(PROJ + `layout(location=0) in vec3 a;layout(location=1) in float b;uniform float uCount,uShow;out vec4 vC;out float vS;
void main(){float f=front(a*1.002);if(f<.02){gl_Position=vec4(2.,2.,0.,1.);return;}gl_Position=put(a*1.003);float hit=step(b,uCount),age=hit>.5?log2(max(uCount,1.)/max(b,1.)):0.,fl=hit*exp(-age*2.2);
 float S=mix(1.15,1.55,hit)+fl*2.2;gl_PointSize=S*uPx*2.1;vS=1.;vC=vec4(mix(vec3(.10,.22,.55)*.34*uShow,mix(vec3(1.,.012,.022)*.46,vec3(1.,.20,.12)*1.5,fl),hit)*smoothstep(.02,.22,f),1.);}`);
/* 從中招的電腦連到下一台的弧線 */
const ARC = VS(PROJ + `layout(location=0) in vec3 a;layout(location=1) in vec3 b;layout(location=2) in float i;layout(location=7) in float aT;uniform float uCount;out vec3 vC;
void main(){float t=aT,ag=log2(max(uCount,1.)/i),on=step(i,uCount)*(1.-smoothstep(.55,1.5,ag)),head=smoothstep(0.,.45,ag)*1.05;if(on<=0.){gl_Position=vec4(2.,2.,0.,1.);vC=vec3(0.);return;}
 float w=acos(clamp(dot(a,b),-1.,1.)),s=max(sin(w),.02);vec3 P=normalize((a*sin((1.-t)*w)+b*sin(t*w))/s)*(1.004+sin(t*3.14159)*min(w*.16,.30));gl_Position=put(P);float f=front(P);vC=vec3(1.,.10,.09)*on*step(t,head)*(.10+.9*pow(t,2.))*smoothstep(-.05,.12,f+step(1.03,length(P))*.06)*.62;}`);
const ARC_FS = VS('in vec3 vC;out vec4 o;void main(){o=vec4(vC,0.);}');

const N = 75000, count = (q) => (q < .46 ? 1 : Math.min(N, Math.max(1, N / (1 + (N - 1) * Math.exp(-33.6 * (q - .46))))));
export const slammer = {
  cost: .8, live: (q) => Math.round(count(q)).toLocaleString('en-US'),
  async build(env) {
    const { g } = env, { gl } = g, [p, host, arc, sky, day, night, cloud, px] = await Promise.all([g.program('地球', FULL_VS, GLOBE), g.program('電腦', HOST, DOT_FS), g.program('弧線', ARC, ARC_FS), ...['sky', 'day', 'night', 'cloud'].map((k) => env.tex(k)),
      fetch(env.base + '/assets/img/universe/earth-night.webp').then((r) => r.blob()).then((b) => createImageBitmap(b, { resizeWidth: 1024, resizeHeight: 512 })).then((b) => { const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(b, 0, 0); return x.getImageData(0, 0, 1024, 512).data; })]);
    // 照夜景的亮度撒 75,000 個點：越亮的地方，電腦越多
    const cdf = new Float64Array(1024 * 512); let s = 0; for (let y = 0; y < 512; y++) { const w = Math.cos((.5 - (y + .5) / 512) * Math.PI); for (let x = 0; x < 1024; x++) { const i = y * 1024 + x, l = Math.max(0, (px[i * 4] * .5 + px[i * 4 + 1] * .5 - 34) / 221); s += Math.pow(l, 1.35) * w; cdf[i] = s; } }
    const R = seeded(2003), A = new Float32Array(N * 4); for (let k = 0; k < N; k++) { const z = R() * s; let a = 0, b = cdf.length - 1; while (a < b) { const m = (a + b) >> 1; if (cdf[m] < z) a = m + 1; else b = m; } A.set(place((.5 - (Math.floor(a / 1024) + R()) / 512) * 180, ((a % 1024 + R()) / 1024 - .5) * 360), k * 4); A[k * 4 + 3] = k + 1; if (k % 9000 === 0) await g.rest(); }
    const m = g.mesh(A, 4, [[0, 3, 0], [1, 1, 3]]), n = env.low ? 1400 : 3600, B = new Float32Array(n * 7); for (let k = 0; k < n; k++) { const c = k + 1, pa = Math.floor(R() * c); B.set(A.subarray(pa * 4, pa * 4 + 3), k * 7); B.set(A.subarray(c * 4, c * 4 + 3), k * 7 + 3); B[k * 7 + 6] = c + 1; }
    const am = corners(g, g.mesh(B, 7, [[0, 3, 0, 1], [1, 3, 3, 1], [2, 1, 6, 1]]), Array.from({ length: 24 }, (_, k) => k / 23), 1), sun = place(-19.2, 101);      // 2003-01-25 05:30 UTC
    const L = [[0, 18, 128, 3.2], [.22, 20, 122, 2.75], [.42, 24, 112, 2.65], [.60, 34, 36, 2.75], [.82, 34, -62, 2.85], [1, 30, -96, 3.0]];
    return {
      draw(v) {
        const { base, asp, q, t } = v, tall = asp < 1, [la, lo, d] = track(L, q), C = view(la + v.ptr[1] * 5, lo - v.ptr[0] * 8 - t * .25, d * (tall ? 1.28 : 1), .14), foc = 2.1, off = tall ? [0, .40] : [.52, 0], hot = smooth(.70, .94, q), nn = q < .44 ? 0 : count(q), show = smooth(.05, .25, q) * (1 - .6 * hot);
        [sky, day, night, cloud].forEach((x, i) => g.bind(i, x.tex)); const u = { ...base, uRo: C.ro, uCam: C.cam, uFoc: foc, uOff: off };
        p.use({ ...u, uSky: 0, uDay: 1, uNight: 2, uCloud: 3, uSun: sun, uLod: Math.log2(4096 / 6.283 / (foc * v.h / 2)), uDark: 0, uHot: hot, uFog: .8 }); g.tri(); g.add();
        arc.use({ ...u, uCount: nn }); gl.bindVertexArray(am.vao); gl.drawArraysInstanced(gl.LINE_STRIP, 0, 24, am.count); host.use({ ...u, uPx: v.px * (tall ? 1.1 : 1), uCount: nn, uShow: show }); m.points(); g.solid();
        return { bloom: mix(.30, .42, hot), spread: .85, exposure: 1.1, vignette: .6, ca: .02 };
      }, free() { m.free(); am.free(); }
    };
  }
};

/* ── 2017：一盞燈代表一台「認得所有員工帳號」的伺服器。迦納、奈及利亞、倫敦以外的位置是示意 ── */
const CITY = `55.7,12.6 56.2,10.2 57,9.9 51.9,4.5 53.5,9.9 51.2,4.4 49.5,.1 43.3,5.4 41.4,2.2 39.5,-.3 36.1,-5.4 38.7,-9.1 44.4,8.9 45.4,12.3 40.8,14.3 37.9,23.6 41,29 36.8,34.6 46.5,30.7 59.9,30.3 60.2,24.9 59.3,18 57.7,12 54.4,18.6 59.9,10.7 53.4,-3 51.5,0 55.9,-3.2 53.3,-6.2 48.9,2.3 52.5,13.4 48.2,16.4 50.1,14.4 52.2,21 47.5,19 31.2,29.9 31.3,32.3 33.6,-7.6 35.8,-5.8 14.7,-17.4 5.3,-4 5.6,-.2 6.5,3.4 4,9.7 -4.8,11.9 -8.8,13.2 -33.9,18.4 -29.9,31 -26.2,28 -4,39.7 -6.8,39.3 11.6,43.1 21.5,39.2 25,55.1 26.2,50.6 24.9,67 19,72.8 13.1,80.3 6.9,79.9 22.6,88.4 22.3,91.8 16.8,96.2 13.1,100.9 1.3,103.8 3,101.4 -6.1,106.9 -7.2,112.7 10.8,106.7 20.9,106.7 14.6,121 22.6,120.3 25.1,121.7 22.3,114.2 22.5,114.1 31.2,121.5 29.9,121.6 36.1,120.4 39,117.7 35.1,129 37.5,126.6 35.4,139.6 34.7,135.5 43.1,131.9 -33.9,151.2 -37.8,144.9 -32,115.8 -36.8,174.8 40.7,-74 39.3,-76.6 36.9,-76.3 32.1,-81.1 25.8,-80.2 29.8,-95.4 30,-90.1 35.2,-80.8 41.9,-87.6 33.7,-118.3 37.8,-122.3 47.6,-122.3 49.3,-123.1 45.5,-73.6 44.6,-63.6 43.7,-79.4 19.2,-96.1 19.4,-99.1 17.9,-102.2 9.4,-79.9 9,-79.5 10.4,-75.5 10.6,-66.9 18.5,-66.1 18,-76.8 -2.2,-79.9 -12,-77.1 -33,-71.6 -33.4,-70.7 -34.6,-58.4 -34.9,-56.2 -23.9,-46.3 -23.5,-46.6 -22.9,-43.2 -12.9,-38.5 -8,-34.9 -3.7,-38.5 -3.1,-60`.split(' ').map((s) => s.split(',').map(Number)), GH = CITY.findIndex(([a, b]) => a === 5.6 && b === -.2);
const lit = (q) => (q < .54 ? 150 : Math.max(1, Math.round(150 - 149 * smooth(.54, .675, q)))), acc = [5.6, -.2], lag = [6.5, 3.4], ldn = [51.5, -.1];
const LAMP = VS(PROJ + `layout(location=0) in vec3 a;layout(location=1) in float b;uniform float uLit,uOn,uBack;uniform vec3 uHome;out vec4 vC;out float vS;
void main(){float f=front(a*1.002);if(f<-.02){gl_Position=vec4(2.,2.,0.,1.);return;}gl_Position=put(a*1.004);float k=smoothstep(b-.6,b+.6,uLit),last=step(b,1.5),re=smoothstep(0.,.10,uBack*3.3-acos(clamp(dot(a,uHome),-1.,1.)));k=max(k,re);float die=(1.-k)*smoothstep(b+6.,b+1.,uLit)*step(.5,uLit);
 float only=last*(1.-smoothstep(2.,30.,uLit))*(1.-uBack);float S=(2.6+2.8*k*mix(1.,2.3,last))*(1.+.10*sin(uTime*2.+b))*(1.+only*(1.6+.5*sin(uTime*2.4)));gl_PointSize=S*uPx*3.;vS=1.;vC=vec4((vec3(1.,.62,.20)*k*mix(1.9,3.4,last)+vec3(1.,.05,.07)*die*1.1+vec3(.05,.08,.16)*(1.-k))*uOn*smoothstep(-.02,.2,f),1.);}`);
const TRIP = VS(PROJ + `layout(location=0) in vec3 a;layout(location=1) in float b;uniform float uGo;out vec4 vC;out float vS;void main(){float f=front(a),h=exp(-sq2((b-uGo)*60.)),on=step(b,uGo);if(f<-.05||on<.5){gl_Position=vec4(2.,2.,0.,1.);return;}gl_Position=put(a);gl_PointSize=(2.4+9.*h)*uPx*2.;vS=1.;vC=vec4(vec3(1.,.72,.30)*(.55+3.5*h),1.);}`.replace('sq2((b-uGo)*60.)', '(b-uGo)*(b-uGo)*3600.'));
export const dark = {
  cost: .8, live: (q) => String(lit(q)),
  async build(env) {
    const { g } = env, [p, lamp, trip, sky, day, night, cloud] = await Promise.all([g.program('地球', FULL_VS, GLOBE), g.program('燈', LAMP, DOT_FS), g.program('飛行', TRIP, DOT_FS), ...['sky', 'day', 'night', 'cloud'].map((k) => env.tex(k))]);
    const R = seeded(2017), P = CITY.map((c, i) => (i === GH ? null : c)).filter(Boolean); while (P.length < 149) { const c = CITY[Math.floor(R() * CITY.length)]; P.push([c[0] + (R() - .5) * 5, c[1] + (R() - .5) * 5]); } P.length = 149; for (let i = 148; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [P[i], P[j]] = [P[j], P[i]]; }
    const A = new Float32Array(150 * 4); [acc, ...P].forEach((c, i) => { A.set(place(...c), i * 4); A[i * 4 + 3] = i + 1; }); const m = g.mesh(A, 4, [[0, 3, 0], [1, 1, 3]]);
    const pts = []; [[acc, lag, .012, .18], [lag, ldn, .10, .82]].forEach(([a, b, up, share], k) => { const x = place(...a), y = place(...b), w = Math.acos(x[0] * y[0] + x[1] * y[1] + x[2] * y[2]), n = k ? 260 : 50, t0 = k ? .18 : 0; for (let i = 0; i <= n; i++) { const t = i / n, s = Math.sin(w), v = norm(x.map((z, j) => (z * Math.sin((1 - t) * w) + y[j] * Math.sin(t * w)) / s)); pts.push(...v.map((z) => z * (1.004 + Math.sin(t * Math.PI) * up)), t0 + t * share); } });
    const tm = g.mesh(new Float32Array(pts), 4, [[0, 3, 0], [1, 1, 3]]), sun = place(23.3, -14), home = place(...ldn);      // 2017-06-27 午後
    const L = [[0, 46, 14, 2.8], [.18, 49, 12, 2.4], [.34, 47, 12, 2.3], [.50, 26, 14, 3.0], [.68, 18, 8, 3.0], [.78, 8, 1, 2.1], [.86, 12, 2, 2.1], [.95, 32, 1, 2.3], [1, 34, 4, 2.95]];
    return {
      draw(v) {
        const { base, asp, q, t } = v, tall = asp < 1, [la, lo, d] = track(L, q), C = view(la + v.ptr[1] * 4, lo - v.ptr[0] * 7 + Math.sin(t * .11) * 2, d * (tall ? 1.25 : 1), .05), foc = 2.1, off = tall ? [0, .40] : [.52, .02], dk = smooth(.36, .50, q), go = clamp((q - .845) / .11);
        [sky, day, night, cloud].forEach((x, i) => g.bind(i, x.tex)); const u = { ...base, uRo: C.ro, uCam: C.cam, uFoc: foc, uOff: off, uPx: v.px * (tall ? 1.1 : 1) };
        p.use({ ...u, uSky: 0, uDay: 1, uNight: 2, uCloud: 3, uSun: sun, uLod: Math.log2(4096 / 6.283 / (foc * v.h / 2)), uDark: dk, uHot: 0, uFog: .22 }); g.tri(); g.add();
        lamp.use({ ...u, uLit: lit(q), uOn: smooth(.40, .50, q), uBack: smooth(.955, 1, q), uHome: home }); m.points(); if (go > 0) { trip.use({ ...u, uGo: go * 1.02 }); tm.points(); } g.solid();
        return { bloom: mix(.28, .62, dk), spread: .85, exposure: mix(1.05, 1.15, dk), vignette: .6, ca: .02 };
      }, free() { m.free(); tm.free(); }
    };
  }
};
