/* 每一幕「現場發生什麼」。座標都是劇照上的比例（左上角 0,0，右下角 1,1）。
   鏡頭：l＝橫式 [進度, 中心x, 中心y, 放大]；p＝直式 [進度, 中心x, 圖高占畫面幾成, 往下移幾成] */
import { film, dust, code, ink } from './film.js';
import { coinFlock, paperFlock } from './flock.js';
import { clamp, mix, smooth } from '../../universe/gl.js';

const E = (a, b, q) => smooth(a, b, q), num = (n) => Math.round(n).toLocaleString('en-US');
/* 一次亮一下、閃兩下才穩：老燈泡 */
const strike = (k) => (k <= 0 ? 0 : k >= 1 ? 1 : k * (.55 + .45 * Math.sign(Math.sin(k * 26))));

/* ── 開場：封面那本裂開的大書。金線縫過的地方流著光，還沒縫的地方發紅 ── */
export const open = film({
  img: 'cover', src: '/assets/img/linkedin/cybersecurity-history.jpg', par: .016, hold: .3,
  l: [[0, .5, .42, 1.03], [.34, .48, .42, 1.10], [1, .405, .47, 1.62]],
  p: [[0, .68, .60], [.34, .62, .62], [.55, .42, .72], [1, .40, .84, -.10]],
  lib: `uniform float uHead;float seg(vec2 p,vec2 a,vec2 b,out float t){vec2 k=vec2(1.5,1.);p*=k;a*=k;b*=k;vec2 e=b-a;t=sat(dot(p-a,e)/dot(e,e));return length(p-a-e*t);}`,
  fx: `float t,r=seg(p,vec2(.155,.02),vec2(.42,.40),t),g=sat((c.r-c.b*1.3)*2.);float run=fract(uTime*.16);c+=c*g*smoothstep(.040,.012,r)*(.04+1.5*exp(-sq((t-run)*9.)));
   float s=seg(p,vec2(.42,.40),vec2(.285,.735),t),k=reds(c)*smoothstep(.10,.03,s),b=.5+.5*sin(uTime*2.1-t*5.);c+=c*k*(.3+1.2*b)*(.4+.9*smoothstep(.3,.7,uQ));c=mix(c,c*vec3(1.,.55,.58),exp(-s*17.)*.75*(.55+.45*b)*smoothstep(.3,.7,uQ));
   c*=1.-uHead*(uTall>.5?0.:.80*(1.-smoothstep(.16,.66,vUv.x)))-uHead*.12;`,
  set: (v) => ({ uHead: v.head ?? 0 }),
  dots: [dust(260), { n: 90, vs: `float k=fract(a.y+uTime*(.05+.07*a.w));vec2 m=mix(vec2(.42,.40),vec2(.285,.735),a.x);P=vec3(m+vec2((a.z-.5)*.10*k+.012*sin(uTime*2.+a.w*40.),-k*.22*a.w),.42+.3*a.z);S=mix(1.5,3.6,a.w)*(1.-k);C=vec3(1.,.16,.10)*(1.-k)*1.1*smoothstep(.35,.6,uQ);` }]
});

/* ── 主角登場：燈一盞一盞打在人身上；一點金光代表那句話，經過壞人時變紅 ── */
const WHO = [.156, .329, .498, .677, .846], HAND = [.151, .329, .498, .664, .783];
export const cast = film({
  img: 'k0', par: .012, hold: .12, dolly: [[0, 0], [1, .03]],
  l: [[0, .5, .44, 1.0], [.18, .5, .44, 1.03], [1, .5, .44, 1.03]],
  p: [[0, .5, .52, .07], [.16, .5, .52, .07], [.24, .16, .66, .03], [.35, .16, .66, .03], [.41, .33, .66, .03], [.50, .33, .66, .03], [.57, .498, .66, .03], [.66, .498, .66, .03], [.73, .677, .66, .03], [.82, .677, .66, .03], [.89, .846, .66, .03], [1, .846, .66, .03]],
  lib: `uniform float uL[5],uX[5],uRed;uniform vec3 uMsg;`,
  fx: `float l=.0;for(int i=0;i<5;i++){float w=.040+.062*p.y,k=smoothstep(w+.035,w-.005,abs(p.x-uX[i]));l+=k*uL[i];float m=smoothstep(w+.02,w-.03,abs(p.x-uX[i]))*(1.-p.y*.7);c+=vec3(1.,.80,.50)*m*uL[i]*.030*(.6+.8*fbm2(vec2(p.x*9.,p.y*5.-uTime*.12)+float(i)*7.));}
   c*=mix(.055,1.08,sat(l));vec2 m=(p-uMsg.xy)*vec2(1.5,1.);float r=dot(m,m);vec3 g=mix(vec3(1.,.74,.30),vec3(1.,.07,.10),uRed);c+=g*uMsg.z*(exp(-r*60000.)*7.+.00030/(r+.00030)*.55);`,
  set(v) {
    const q = v.q, at = [.20, .36, .52, .68, .84], dim = .26 * strike(E(.03, .12, q)), L = at.map((a, i) => { if (v.all) return 1; const on = strike(clamp((q - a + .015) / .035)), keep = i === 0 ? 1 : 1 - .72 * E(a + .145, a + .175, q); return Math.max(dim, on * (i === 4 ? 1 : keep)); });   /* all：拍靜態圖時五盞燈全開 */
    const hop = [[.20, 0], [.345, 0], [.37, 1], [.50, 1], [.53, 2], [.665, 2], [.70, 3], [.82, 3], [.86, 4]]; let i = 0; while (i < hop.length - 2 && q > hop[i + 1][0]) i++;
    const s = E(hop[i][0], hop[i + 1][0], q), a = HAND[hop[i][1]], b = HAND[hop[i + 1][1]], x = mix(a, b, s), arc = Math.sin(Math.PI * s) * .10 * (a !== b);
    return { uL: L, uX: WHO, uMsg: [x + .006 * Math.sin(v.t * 1.3), .435 - arc + .006 * Math.sin(v.t * 1.9), E(.22, .26, q)], uRed: E(.705, .735, q) };
  },
  dots: [dust(420)], look: () => ({ bloom: .24, vignette: .5 })
});

/* ── 1834：塔一座看一座，照樣擺出木臂；被買通以後，後面每一座都跟著錯 ── */
const ARM = [45, 90, 135, 225, 270, 315], TW = [[117.5, 240, 41], [264.5, 306, 25], [363.5, 329, 15.5], [433, 321, 10.5], [553, 359, 8.5]], sym = (n) => { const h = (k) => { const x = Math.sin(n * 91.7 + k * 47.3) * 9731.7; return x - Math.floor(x); }; return [Math.floor(h(1) * 4) * 45, ARM[Math.floor(h(2) * 6)], ARM[Math.floor(h(3) * 6)]].map((d) => d * Math.PI / 180); };
export const tower = film({
  img: 'k1', par: .020, hold: .15, top: -.022,
  l: [[0, .50, .36, 1.02], [.20, .50, .36, 1.05], [.29, .24, .310, 2.16], [.48, .24, .310, 2.20], [.70, .24, .312, 2.26], [.765, .50, .53, 1.04], [.81, .50, .53, 1.04], [.855, .50, .36, 1.02], [.885, .50, .36, 1.02], [.94, .24, .310, 2.16], [1, .24, .310, 2.16]],
  edge: [[0, 1], [.20, 1], [.29, .472], [.70, .472], [.765, 1], [.885, 1], [.94, .472], [1, .472]],
  p: [[0, .635, .55, .045], [.20, .635, .55, .045], [.29, .20, .88], [.70, .20, .94], [.765, .70, .62, .02], [.81, .70, .62, .02], [.855, .67, .60, .045], [.885, .67, .60, .045], [.94, .20, .90], [1, .20, .90]],
  lib: `uniform vec4 uT[5],uS[5];uniform float uEvil;float sg(vec2 p,vec2 a,vec2 b){vec2 e=b-a;return length(p-a-e*sat(dot(p-a,e)/dot(e,e)));}vec2 dir(float a){return vec2(cos(a),-sin(a));}`,
  fx: `vec2 w=p*vec2(1536.,1024.),s=(p-vec2(.0658,.1582))*vec2(1.5,1.);float sr=dot(s,s);c+=vec3(1.,.50,.16)*(.0016/(sr+.0016))*(.62+.06*sin(uTime*1.7));
   if(d<.10){float cl=fbm2(vec2(p.x*7.-uTime*.012,p.y*26.));c*=1.+(cl-.5)*.34*smoothstep(.27,.17,p.y);}
   for(int i=0;i<5;i++){vec4 T=uT[i],S=uS[i];vec2 o=T.xy,a=dir(S.x);if(length(w-o)>T.z*2.4)continue;vec2 A=o+a*T.z,B=o-a*T.z;float e=min(sg(w,A,B),min(sg(w,A,A+dir(S.x+S.y)*T.z*.62),sg(w,B,B+dir(S.x+S.z)*T.z*.62))),th=.055*T.z+.55,aa=max(.7,uView.z*1536./uRes.x);
    float k=smoothstep(th+aa,th-aa*.3,e),glow=exp(-e/(T.z*.16+1.2));float red=step(1.,S.w),hit=fract(S.w);vec3 wood=mix(vec3(.030,.012,.014),vec3(.20,.085,.075),T.w);
    c=mix(c,c*vec3(1.,.18,.20),glow*red*.85);c+=vec3(1.,.70,.28)*hit*glow*.34*(1.-red);c=mix(c,mix(wood,vec3(1.05,.0,.02)*(1.+hit),red),k);}
   vec2 h=(p-vec2(.6002,.0762))/vec2(.0745,.0405);float ring=smoothstep(1.25,.95,length(h))*smoothstep(.04,.20,max(c.r,c.g)-c.b*.5)*step(p.y,.1055)*step(d,.80);
   c=mix(c,toRed(c,1.)*1.9,ring*uEvil);c+=vec3(1.,.03,.06)*uEvil*exp(-dot(h,h)*1.1)*.12;
   float co=box(p,vec4(.722,.588,.779,.756),.006)*sat((c.r-c.b*3.6)*2.5);c+=c*co*(.6+2.2*pow(.5+.5*sin(uTime*3.+p.x*260.+p.y*190.),8.));`,
  set(v) {
    const { q, t } = v, err = [0, 1, 2, 3, 4].map((i) => E(.925 + i * .014, .930 + i * .014, q));
    const S = TW.map(([, , R], i) => { const T = t / 2.1 + 40 - i * .24, n = Math.floor(T), f = clamp((T - n) / .20), e = f * f * (3 - 2 * f), a = sym(n - 1), b = sym(n), m = a.map((x, k) => { let d = b[k] - x; if (k === 0 && Math.abs(d) > Math.PI / 2) d -= Math.sign(d) * Math.PI; return x + d * e; }), hit = clamp(1 - (T - n) * 1.7) * .98; return err[i] > .5 ? [...sym(77).map((x, k) => x + .02 * Math.sin(t * 5 + k)), 1 + Math.max(.25, .95 * (1 - clamp((q - .930 - i * .014) / .02)))] : [...m, hit * E(.24, .32, q)]; });
    return { uT: TW.flatMap(([x, y, R], i) => [x, y + R * .12, R, i / 4 * .8]), uS: S.flat(), uEvil: E(.835, .875, q) };
  },
  dots: [dust(300, '1.,.70,.38', 1.5)], look: () => ({ bloom: .24 })
});

/* ── 1903：躲在高處的人按著電報鍵，台上的機器跟著打出 Rats（·−· ·− − ···） ── */
/* 一格一格打出來的字：紅色是形狀，綠色記著它是第幾格打的 */
const TAPE = ink(1024, 320, (x, w) => { const L = [['R', '.-.'], ['a', '.-'], ['t', '-'], ['s', '...']], T = 36; let n = 0; x.clearRect(0, 0, w, 320); x.lineCap = 'round'; const u = 31, x0 = 50; for (const [ch, m] of L) { const a = n; for (const c of m) { const d = c === '-' ? 3 : 1; x.strokeStyle = `rgb(255,${Math.round((n + 1) / T * 255)},0)`; x.lineWidth = 20; x.beginPath(); x.moveTo(x0 + n * u + 8, 70); x.lineTo(x0 + (n + d) * u - 8.01, 70); x.stroke(); n += d + 1; } x.fillStyle = `rgb(255,${Math.round(n / T * 255)},0)`; x.font = '700 150px Georgia, "Times New Roman", serif'; x.textAlign = 'center'; x.fillText(ch, x0 + (a + n - 1) / 2 * u, 250); n += 2; } });
const RATS = code('.-. .- - ...'), beat = (t) => { const s = (t * 7.5) % RATS.uBitN; return RATS.uBits[Math.floor(s)]; };
export const magic = film({
  img: 'k1b', par: .020, hold: .35,
  l: [[0, .62, .44, 1.14], [.22, .62, .44, 1.14], [.30, .425, .30, 1.80], [.48, .425, .31, 1.84], [.56, .41, .59, 1.94], [.73, .41, .59, 2.0], [.80, .60, .47, 1.03], [1, .60, .468, 1.0]],
  edge: [[0, 1], [.22, 1], [.30, .705], [.48, .705], [.56, .668], [.73, .668], [.80, 1], [1, 1]],
  p: [[0, .70, .62], [.22, .70, .62], [.30, .50, .74], [.48, .50, .76], [.56, .52, .84, -.10], [.73, .52, .86, -.10], [.80, .555, .575, .02], [1, .555, .57, .02]],
  lib: `uniform float uKey,uGo,uTyped;uniform sampler2D uInk;`, also: [TAPE], bind: (g, a) => g.bind(2, a[0].tex),
  fx: `float k=uKey*uGo,r=reds(c);c*=1.-r*.80*(1.-k);c+=c*r*k*1.1;
   c+=vec3(1.,.10,.10)*lamp(p,d,n,vec3(.535,.44,.58),.20)*k*.75*c;c+=vec3(1.,.12,.10)*lamp(p,d,n,vec3(.655,.755,.86),.13)*k*.9*(c+.006);
   if(k>.01){vec2 a=vec2(.478,.505),b=vec2(.602,.505);c+=vec3(1.,.16,.18)*(bolt(p,a,vec2(.50,.44),.5,1.)+bolt(p,b,vec2(.585,.43),.5,2.)+bolt(p,a,b+vec2(0.,-.02),.34,3.)*.8)*k*1.1*step(d,.62);c+=vec3(1.,.2,.2)*bolt(p,vec2(.598,.79),vec2(.683,.787),.30,5.)*k*1.6;}
   vec2 k2=(p-vec2(.331,.235))/vec2(.345,.1617);if(uGo>.01&&k2.x>0.&&k2.x<1.&&k2.y>0.&&k2.y<1.){vec4 w=texture(uInk,k2),b=textureLod(uInk,k2,3.6);float on=smoothstep(w.g/max(w.r,.01)-.004,w.g/max(w.r,.01)+.004,uTyped),g=smoothstep(b.g/max(b.r,.02)-.01,b.g/max(b.r,.02)+.03,uTyped)*b.r;float bx=smoothstep(0.,.16,k2.x)*smoothstep(1.,.84,k2.x)*smoothstep(0.,.30,k2.y)*smoothstep(1.,.70,k2.y);c*=1.-uGo*(.62*bx+.25*b.r);c=mix(c,mix(vec3(.95,.24,.22),vec3(2.6,.52,.44),on),w.a*uGo*mix(.78,1.,on));c+=vec3(1.,.05,.07)*g*uGo*.50;}
   float lampy=oval(p,vec2(.49,.055),vec2(.10,.09))+oval(p,vec2(.725,.47),vec2(.05,.07));c*=1.+lampy*.16*(vn(vec2(uTime*7.,p.x*3.))-.4);`,
  set: (v) => { const go = E(.745, .80, v.q); return { uInk: 2, uKey: beat(v.t), uGo: go, uTyped: ((v.t * 7.5) % RATS.uBitN + .5) / 36 }; },
  dots: [dust(300), { n: 70, vs: `float k=fract(a.y+uTime*(.5+.6*a.w)),g=(a.x-.5);P=vec3(vec2(.54,.50)+vec2(g*.20*k,-.13*k*(1.-k)*3.*a.z+.10*k*k),.62);S=(1.-k)*3.4;C=vec3(1.,.30,.16)*(1.-k)*2.*uGo*step(.45,uKey);`, lib: 'uniform float uGo,uKey;' }]
});

/* ── 1984：螢幕裡是同一個房間，一層套一層。外面那層乾乾淨淨，越往裡走，光環越紅 ── */
const SCR = { x: 570 / 1536, y: 480 / 1024, w: 485 / 1536, h: 300 / 1024 }, CROP = 1.5 / (485 / 300), s0 = SCR.w, FX = SCR.x / (1 - s0), FY = (SCR.y - (1 - CROP) / 2 * s0) / (1 - s0);
const dive = (q) => E(.30, .46, q) * .5 + E(.46, .86, q) * 1.5;
export const mirror = film({
  img: 'k3', par: .012, hold: .45, dolly: [[0, 0], [1, 0]],
  l: [[0, .55, .5, 1], [1, .55, .5, 1]], p: [[0, .6, .6], [1, .6, .6]],
  view(q, tall, asp) { const n = dive(q), k = s0 ** n, vh = tall ? Math.min(1 / .62, 1.464 / asp) : (asp >= 1.5 ? 1.5 / asp : 1) * .97, vw = tall ? asp / 1.5 * vh : asp >= 1.5 ? .97 : asp / 1.5 * .97, x0 = tall ? Math.min(.66, .988 - vw / 2) : clamp(.5 + .0 * n, vw / 2, 1 - vw / 2), y0 = tall ? vh / 2 : vh / 2 + .037; return [FX + (x0 - FX) * k, FY + (y0 - FY) * k, vw * k, vh * k, k]; },
  lib: `uniform float uDive;const vec4 SC=vec4(${SCR.x},${SCR.y},${SCR.w},${SCR.h});const float CR=${CROP};`,
  fx: `vec2 a=p;float lv=0.;vec2 q0=vec2(.5);for(int i=0;i<6;i++){vec2 q=(a-SC.xy)/SC.zw;if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)break;if(a.x>.6543&&a.x<.694&&a.y<.4942&&dot(pic(a,0.),vec3(.34))>.13)break;q0=q;a=vec2(q.x,(q.y-.5)*CR+.5);lv+=1.;}
   if(lv>.5){float l=max(0.,log2(uView.z*1536./uRes.x)+lv*1.663);c=pic(a,l);}
   float deep=lv+uDive,bad=smoothstep(.85,1.9,deep);
   vec2 h=(a-vec2(.8125,.066))/vec2(.082,.050);float ring=smoothstep(1.25,.95,length(h))*smoothstep(.05,.20,c.r-c.b*.4)*step(a.y,.112);c=mix(c,toRed(c,1.)*1.9,ring*bad);c+=vec3(1.,.03,.06)*bad*exp(-dot(h,h)*.8)*.13;
   vec2 w=(a-vec2(.5805,.2005))*vec2(1536.,1024.);if(abs(w.x)<112.&&abs(w.y)<44.){float ll=max(0.,log2(uView.z*1536./uRes.x)+lv*1.663),px=max(.8,uView.z*1536./uRes.x*pow(3.167,lv));vec3 wn=mix(pic(vec2(a.x,.1595),ll),pic(vec2(a.x,.2420),ll),smoothstep(.1595,.2420,a.y));float in1=smoothstep(112.,96.,abs(w.x))*smoothstep(42.,37.,abs(w.y));c=mix(c,wn,in1);}
   float eye=oval(a,vec2(.795,.289),vec2(.016,.018))+oval(a,vec2(.855,.289),vec2(.016,.018));c=mix(c,toRed(c,1.)*1.5,eye*bad*step(.12,c.r-c.b));
   if(lv>.5){vec2 e=q0*2.-1.;float near=sat(1.-(lv-1.)*.55);c*=mix(1.,(1.-.32*dot(e*e,e*e))*(.90+.10*sin(q0.y*SC.w/uView.w*uRes.y*1.25)),near*.8);c+=vec3(.010,.016,.030)*near;}
   c*=1.+.05*sin(uTime*9.)*sin(uTime*23.)*step(.5,lv);`,
  set: (v) => ({ uDive: dive(v.q) }), dots: [], look: () => ({ bloom: .24, ca: .018 })
});

/* ── 1988：終端機從遠到近，一台接一台變紅；最後有人把網路線拔掉 ── */
export const worm = film({
  img: 'k4', par: .022, hold: .5,
  l: [[0, .60, .42, 1.12], [.22, .60, .42, 1.12], [.30, .24, .36, 1.36], [.46, .26, .36, 1.42], [.54, .84, .32, 1.62], [.70, .84, .33, 1.66], [.78, .78, .52, 1.45], [1, .74, .50, 1.36]],
  p: [[0, .60, .62], [.22, .60, .62], [.30, .22, .70], [.46, .24, .72], [.54, .84, .80, -.02], [.70, .86, .82, -.02], [.78, .86, .86, -.14], [1, .80, .78, -.10]],
  lib: `uniform float uWave,uCut;`,
  fx: `float scr=reds(c)*box(p,vec4(.690,.160,.952,.385),.006),x=(p.x-.70)/.25,hit=smoothstep(x-.03,x+.03,uWave*1.10-.03),fl=exp(-sq((uWave*1.10-.03-x-.05)*13.))*step(.001,uWave)*step(uWave,.999);
   float l=c.r;vec3 gr=vec3(l*.16,l*.80,l*.34)*(.85+.15*sin(p.y*1024.*2.2));c=mix(c,mix(gr,c*(1.15+.25*sin(uTime*7.+x*20.)*sin(uTime*3.1)),hit),scr);c+=vec3(1.,.06,.05)*scr*fl*1.6;
   vec3 spill=mix(vec3(.10,.50,.20)*.5,vec3(1.,.08,.07),uWave);c+=c*spill*lamp(p,d,n,vec3(.90,.27,.50),.22)*1.0*(1.-scr);c+=spill*.022*exp(-sq((p.x-.85)*5.)-sq((p.y-.3)*5.))*step(d,.5);
   float z=step(p.x,.37)*step(d,.32),warm=sat((c.r-c.b*1.15)*3.)*z*smoothstep(.46,.40,p.y)*step(.13,p.y);vec2 ce=floor(p*vec2(52.,40.));float on=step(h12(ce),.10+1.1*smoothstep(.24,.50,uQ));c=mix(c,c*vec3(.30,.36,.62),warm*(1.-on));c+=c*warm*on*.9;
   float bl=blues(c)*box(p,vec4(.855,.53,.985,.66),.02);c*=1.-bl*.8*(1.-uCut);float fz=uCut*(.55+.45*step(.42,vn(vec2(uTime*17.,2.))));c+=vec3(.35,.60,1.)*bolt(p,vec2(.893,.592),vec2(.957,.592),.55,1.)*fz*2.6+vec3(.35,.60,1.)*bolt(p,vec2(.893,.592),vec2(.950,.57),.8,7.)*fz*1.4;c+=vec3(.30,.55,1.)*lamp(p,d,n,vec3(.925,.59,.70),.16)*fz*.85*(c+.04);`,
  set: (v) => ({ uWave: E(.46, .74, v.q), uCut: E(.775, .80, v.q) }),
  dots: [dust(160, '.62,.74,1.', .8), { n: 80, lib: 'uniform float uCut;', vs: `float k=fract(a.y+uTime*(.7+.8*a.w));vec2 g=vec2(-.25-a.x*.7,(a.z-.62)*1.2);P=vec3(vec2(.925,.592)+g*k*.14+vec2(0.,.13*k*k),.95);S=(1.-k)*3.;C=vec3(.45,.70,1.)*(1.-k)*2.2*uCut*step(.35,fract(floor(uTime*3.)*.37+a.w));` }]
});

/* ── 2010：儀表板一直是綠的，玻璃後面的機器卻在發抖、裂開 ── */
const hz = (q) => (q < .715 ? 1064 : q < .745 ? mix(1064, 1410, E(.715, .745, q)) : q < .765 ? 1410 : q < .785 ? mix(1410, 2, E(.765, .785, q)) : q < .80 ? 2 : mix(2, 1064, E(.80, .815, q)));
export const panel = film({
  img: 'k6', par: .022, hold: .55, live: (q) => num(hz(q)),
  l: [[0, .62, .46, 1.10], [.22, .62, .46, 1.12], [.30, .74, .44, 1.42], [.44, .74, .44, 1.44], [.52, .52, .24, 1.66], [.84, .50, .24, 1.84], [.91, .58, .44, 1.14], [1, .58, .46, 1.08]],
  p: [[0, .76, .62], [.22, .76, .62], [.30, .78, .74], [.44, .78, .76], [.52, .50, .92], [.84, .48, 1.0], [.91, .66, .66], [1, .64, .64]],
  edge: [[0, 1], [.44, 1], [.52, .704], [.84, .704], [.91, 1], [1, 1]],
  also: [(env) => env.g.image(env.url('k6-c.webp'))], bind: (g, a) => g.bind(2, a[0].tex),
  lib: `uniform float uBad,uRush;uniform sampler2D uCrack;const vec4 CK=vec4(.31250,0.,.45312,.46875);
#define WARP 1
vec2 warp(vec2 p,float d){float g=box(p,vec4(.305,.03,.99,.462),.006)*step(d,.30)*step(.0005,uBad);float m=1.-smoothstep(.10,.07,abs(p.x-.535))*step(.10,p.y);p.x+=g*m*uBad*(.0017*sin(uTime*71.+p.y*40.)+.0012*sin(uTime*113.+p.x*90.));return p;}`,
  fx: `float win=box(p,vec4(.305,.03,.99,.462),.004)*step(d,.34);vec2 ck=(p-CK.xy)/CK.zw;if(uBad>.0005&&ck.x>0.&&ck.x<1.&&ck.y>0.&&ck.y<1.){float h=vn(p*vec2(13.,17.))*.62;c+=texture(uCrack,ck).rgb*smoothstep(h,h+.38,uBad);}float r=reds(c)*win;c+=c*r*uBad*(.8+.8*sin(uTime*13.+p.x*30.)*sin(uTime*5.));c+=vec3(1.,.05,.06)*win*uBad*.030*(1.+.6*sin(uTime*6.));
   float metal=win*smoothstep(.02,.2,c.b)*(1.-box(p,vec4(.44,.07,.62,.47),.015));c+=metal*vec3(.35,.55,1.)*.10*uRush*pow(.5+.5*sin(p.x*620.+uTime*(40.+120.*uBad)),3.);
   float gn=sat((c.g-max(c.r,c.b)*1.05)*3.)*step(.49,p.y)*step(p.x,.64);c+=c*gn*(.45+.10*sin(uTime*2.));
   vec2 m=(p-vec2(.5135,.5125))/vec2(.0770,.0850);if(m.x>0.&&m.x<1.&&m.y>0.&&m.y<1.&&gn>.1){float y=.5+.26*sin(m.x*25.+uTime*5.),e=abs(m.y-y);c+=vec3(.45,1.,.55)*exp(-e*e*900.)*1.3;}
   c+=vec3(1.,.06,.07)*lamp(p,d,n,vec3(.62,.22,.25),.20)*uBad*.20*step(.35,d)*(c+.02)*2.;
   float st=box(p,vec4(.79,.455,.835,.50),.01);c+=vec3(.8,.85,1.)*st*.05*fbm2(vec2(p.x*120.,p.y*90.+uTime*.9));`,
  set: (v) => ({ uCrack: 2, uBad: E(.66, .76, v.q), uRush: E(.50, .60, v.q) }),
  dots: [dust(120, '.70,.80,1.', .7), { n: 200, lib: 'uniform float uBad;', vs: `float k=fract(a.y+uTime*(.6+.9*a.w));float side=step(.5,a.x);vec2 o=mix(vec2(.385,.23),vec2(.705,.24),side);vec2 g=vec2(a.z-.5,a.w-.75);P=vec3(o+g*vec2(.34,.42)*k+vec2(0.,.34*k*k),.20);S=(1.-k)*(1.5+2.6*a.z);C=vec3(1.,.34,.14)*(1.-k)*2.*uBad*step(P.y,.455);` }]
});

/* ── 2020：封條沒拆過，人卻在箱子裡；整條街每一戶，都收到同一種箱子 ── */
export const parcel = film({
  img: 'k7', par: .024, hold: .5,
  l: [[0, .62, .46, 1.06], [.22, .62, .46, 1.08], [.30, .80, .44, 1.40], [.46, .80, .44, 1.44], [.54, .44, .40, 1.34], [.70, .44, .42, 1.38], [.79, .62, .56, 1.90], [.88, .62, .56, 1.96], [.96, .42, .48, 1.12], [1, .42, .48, 1.10]],
  p: [[0, .62, .62], [.22, .62, .62], [.30, .82, .70], [.46, .82, .72], [.54, .44, .66], [.70, .46, .70], [.79, .61, 1.02, -.26], [.88, .61, 1.04, -.27], [.96, .36, .66], [1, .34, .66]],
  edge: [[0, 1], [.46, 1], [.54, .768], [.70, .768], [.79, 1], [1, 1]],
  lib: `uniform float uGlow,uAll;
/* 箱縫：上緣是蓋子的下邊，下緣是箱子的上邊（劇照上的像素） */
const vec2 UP[6]=vec2[6](vec2(755.,627.),vec2(812.4,577.2),vec2(920.,562.),vec2(960.,558.6),vec2(1002.,557.),vec2(1098.,556.)),DN[5]=vec2[5](vec2(755.,627.),vec2(816.4,596.6),vec2(920.,604.8),vec2(963.,609.6),vec2(1099.,582.));
float gapOf(vec2 p,float aa){vec2 w=p*vec2(1536.,1024.);if(w.x<754.||w.x>1100.)return 0.;float a=627.,b=627.;for(int i=0;i<5;i++)if(w.x>=UP[i].x)a=mix(UP[i].y,UP[i+1].y,sat((w.x-UP[i].x)/(UP[i+1].x-UP[i].x)));for(int i=0;i<4;i++)if(w.x>=DN[i].x)b=mix(DN[i].y,DN[i+1].y,sat((w.x-DN[i].x)/(DN[i+1].x-DN[i].x)));
 return smoothstep(a-aa,a+aa,w.y)*(1.-smoothstep(b-aa,b+aa,w.y))*(1.-smoothstep(-aa,aa,w.x-1098.+(w.y-556.)*.64));}`,
  fx: `float in0=gapOf(p,1.3)*step(.30,d),r=reds(c)*in0,br=.72+.28*sin(uTime*1.7),rim=gapOf(p,9.)*(1.-in0)*step(.30,d);c*=1.-in0*.972*(1.-uGlow);c=mix(c,vec3(dot(c,vec3(.34,.42,.24)))*vec3(1.35,.92,.60)*.8,sat(reds(c)*2.5)*rim*(1.-uGlow));c+=c*r*uGlow*1.5*br;
   float ey=in0*sat((c.b-c.r*.9)*4.);c+=c*ey*uGlow*1.6;
   c+=vec3(1.,.10,.09)*lamp(p,d,n,vec3(.585,.555,.78),.17)*uGlow*br*.85*(c+.02)*(1.-in0);
   vec2 B[5];B[0]=vec2(.058,.570);B[1]=vec2(.066,.598);B[2]=vec2(.188,.517);B[3]=vec2(.182,.527);B[4]=vec2(.243,.498);for(int i=0;i<5;i++){vec2 e=(p-B[i])*vec2(1.5,1.)/mix(1.,.55,float(i)*.25);float k=smoothstep(float(i)*.16,float(i)*.16+.14,uAll);c+=vec3(1.,.05,.07)*k*(.00042/(dot(e,e)+.00042))*br*.9*step(d,.55);}
   float lan=oval(p,vec2(.610,.225),vec2(.050,.10));c*=1.+lan*.16*(vn(vec2(uTime*6.,1.))-.4);vec2 h=(p-vec2(.427,.082))/vec2(.075,.05);c+=vec3(1.,.66,.22)*exp(-dot(h,h)*1.4)*.05*(1.+.3*sin(uTime*1.3));`,
  set: (v) => ({ uGlow: E(.72, .82, v.q), uAll: E(.89, 1, v.q) }),
  dots: [{ n: 900, vs: `float z=a.z*1.25,v=(.035+.055*z)*(.8+.4*a.w),y=fract(a.y+uTime*v);P=vec3(fract(a.x+.018*sin(uTime*(.4+a.w)+a.y*30.)+uTime*.008)*1.2-.1,y*1.1-.05,z);S=mix(1.3,7.5,z*z*.64)*(.6+.8*a.w);C=vec3(.86,.93,1.)*mix(.55,.20,sat(z-.5))*(1.-smoothstep(.62,.78,P.x)*step(z,1.)*.9);` }], look: () => ({ bloom: .24 })
});

/* ── 2026 年 5 月：電報鍵打出來的點和線飛向機器人，半路變成聽得懂的話；它信了，眼睛變紅，金庫就開了 ── */
const SEND = code('... . -. -..'), tick = (t) => SEND.uBits[Math.floor((t * 7.5) % SEND.uBitN)];
export const robot = film({
  img: 'k8', par: .020, hold: .5,
  l: [[0, .50, .42, 1.04], [.20, .50, .42, 1.06], [.28, .56, .40, 1.34], [.44, .57, .40, 1.40], [.52, .61, .38, 1.44], [.63, .63, .37, 1.52], [.70, .74, .34, 1.95], [.81, .745, .34, 2.05], [.90, .50, .46, 1.08], [1, .50, .47, 1.03]],
  p: [[0, .66, .62], [.20, .66, .62], [.28, .50, .74], [.44, .51, .76], [.52, .62, .78], [.63, .64, .80], [.70, .725, 1.0, -.05], [.81, .725, 1.03, -.06], [.90, .78, .66], [1, .78, .64]],
  lib: `uniform float uBits[40],uBitN,uTrain,uGo,uPlain,uKey,uEye,uPay,uF[4];
/* 從電報鍵到耳朵的一道弧：t＝走了幾成，回傳離弧線多遠 */
float arc(vec2 p,out float t){vec2 k=vec2(1.5,1.),a=vec2(.476,.466)*k,e=vec2(.676,.372)*k-a;float L=length(e);e/=L;vec2 q=p*k-a;t=dot(q,e)/L;return dot(q,vec2(e.y,-e.x))+.018*sin(3.1416*sat(t));}`,
  fx: `vec2 a=(p-vec2(.372,.27))/vec2(.085,.22),m=(p-vec2(.53,.42))/vec2(.13,.36),r=(p-vec2(.735,.36))/vec2(.13,.32),z=(p-vec2(.90,.36))/vec2(.13,.55);
   c*=mix(.10,1.06,sat(uF[0]*exp(-dot(a,a))*1.3+uF[1]*exp(-dot(m,m))*1.3+uF[2]*exp(-dot(r,r))*1.3+uF[3]*exp(-dot(z,z))*1.3));
   vec2 e1=(p-vec2(.693,.356))/vec2(.021,.018),e2=(p-vec2(.741,.327))/vec2(.021,.018),er=(p-vec2(.803,.312))/vec2(.026,.062);float ey=smoothstep(1.5,.9,length(e1))+smoothstep(1.5,.9,length(e2))+smoothstep(1.3,.9,length(er)),rr=reds(c)*sat(ey),l=max(c.r,max(c.g,c.b));
   c=mix(c,mix(l*vec3(.22,.62,1.05),c*1.5,uEye),rr);vec3 eg=mix(vec3(.06,.26,.55)*.5,vec3(1.,.03,.05),uEye);c+=eg*(exp(-dot(e1,e1)*.7)+exp(-dot(e2,e2)*.7)+.5*exp(-dot(er,er)*.9))*.55*uF[2];c+=eg*lamp(p,d,n,vec3(.70,.37,.92),.16)*uF[2]*.5*(c+.01);
   float go=sat((c.r-c.b*1.7)*2.)*smoothstep(.860,.915,p.x)*smoothstep(.36,.42,p.y)*step(.42,d);c*=1.-max(go*.72,smoothstep(.885,.915,p.x)*smoothstep(.49,.53,p.y)*.93)*(1.-uPay);c+=c*go*uPay*(.15+2.6*pow(.5+.5*sin(p.y*34.-uTime*7.+p.x*90.),12.));float va=sat((c.r-c.b*1.6)*2.)*(1.-step(.42,d));c+=c*va*uPay*(.15+1.6*pow(.5+.5*sin(uTime*2.+p.x*210.+p.y*160.),10.));
   c+=vec3(1.,.66,.22)*lamp(p,d,n,vec3(.93,.50,.95),.24)*uPay*.5*(c+.006);
   vec2 w=u-(uCamP.xy+(u-uVp)*uCamP.z)*(.80-uCamP.w);float t,h=arc(w,t),on=0.;if(t>0.&&t<1.02){float b=(uTrain-t)*21.,f=fract(b);int i=int(mod(floor(b),uBitN)),j=int(mod(floor(b)+1.,uBitN));on=mix(uBits[i],uBits[j],smoothstep(.86,1.,f));float pl=uPlain*smoothstep(.30,.62,t);on=mix(on,.72+.28*sin(t*60.-uTime*9.),pl);on*=step(t,uGo)*smoothstep(1.02,.90,t)*smoothstep(0.,.02,t);}
   c=mix(c,vec3(2.3,.30,.26),on*smoothstep(.0052,.0030,abs(h)));c+=vec3(1.,.04,.06)*on*(.55*exp(-h*h*2600.)+.16*exp(-abs(h)*26.));
   c+=vec3(1.,.10,.09)*lamp(p,d,n,vec3(.484,.455,.86),.13)*uKey*step(.001,uGo)*1.1*(c+.012);`,
  set(v) {
    const q = v.q, k = tick(v.t), a = E(.20, .27, q), b = E(.46, .53, q), c = E(.64, .70, q), d = E(.83, .90, q), on = (x) => mix(.16, 1, x);
    return { ...SEND, uTrain: v.t * 7.5 / 21, uGo: E(.25, .36, q) * 1.04 * (1 - E(.80, .84, q)), uPlain: E(.50, .58, q), uKey: k, uEye: E(.655, .715, q), uPay: E(.84, .92, q), uF: [on(1 - a + d), on(1 - .98 * c + .83 * d), on(Math.max(1 - a, b)), on(Math.max(1 - a, d))] };
  },
  dots: [dust(220), { n: 320, lib: 'uniform float uPay;', vs: `float k=fract(a.y+uTime*(.34+.30*a.w));P=vec3(vec2(.932,.445)+vec2((a.x-.5)*(.025+.085*k)+.012*k,.60*k*k+.05*k),.97);S=(1.5+3.4*a.z*a.z)*smoothstep(0.,.10,k);C=vec3(1.,.70,.22)*(.35+1.7*pow(.5+.5*sin(uTime*8.+a.w*60.),6.))*uPay*(1.-.5*k);` }],
  look: () => ({ bloom: .24 })
});

/* ── 2026 年 10 月：面試的主管只是一張面具；金幣一枚一百萬美元，從螢幕裡飛走，一部分在半路凍住 ── */
export const coins = film({
  img: 'k9', par: .020, hold: .5, also: [coinFlock],
  live: (q, k) => (k === 'usd' ? (63.4 * E(.22, .36, q)).toFixed(1) : num(6340 * E(.40, .56, q))),
  l: [[0, .62, .42, 1.06], [.18, .62, .42, 1.08], [.26, .66, .42, 1.18], [.60, .60, .44, 1.06], [.80, .60, .44, 1.06], [.90, .76, .38, 1.62], [1, .77, .40, 1.72]],
  p: [[0, .66, .62], [.18, .66, .62], [.28, .66, .58], [.78, .62, .58], [.90, .78, .74], [1, .78, .78]],
  lib: `uniform float uOut,uIce,uMask;`,
  fx: `float sc=oval(p,vec2(.724,.42),vec2(.14,.25));float pr=.75+.25*sin(uTime*3.);c+=vec3(1.,.62,.20)*sc*uOut*(.03+.05*pr);c+=vec3(1.,.70,.28)*lamp(p,d,n,vec3(.70,.42,.72),.30)*uOut*.55*(c+.01);c+=vec3(.30,.60,1.)*lamp(p,d,n,vec3(.25,.28,.95),.40)*uIce*.60*(c+.01);
   float us=reds(c)*box(p,vec4(.715,.735,.835,.83),.02);c+=c*us*(1.2+1.2*sin(uTime*2.4));c+=vec3(1.,.03,.05)*exp(-dot((p-vec2(.765,.785))*vec2(1.5,1.),(p-vec2(.765,.785))*vec2(1.5,1.))*220.)*.10;
   float mk=box(p,vec4(.690,.245,.782,.45),.014)*step(.25,d);vec2 e1=(p-vec2(.716,.343))/vec2(.010,.008),e2=(p-vec2(.752,.337))/vec2(.010,.008);c+=vec3(1.,.04,.05)*(exp(-dot(e1,e1))+exp(-dot(e2,e2)))*uMask*2.2*mk;c*=1.-.42*uMask*(1.-box(p,vec4(.60,.06,1.,.86),.10));c+=c*reds(c)*uMask*.8;`,
  set: (v) => ({ uOut: E(.20, .28, v.q) * (1 - E(.60, .72, v.q)), uIce: E(.58, .68, v.q) * (1 - .8 * E(.82, .92, v.q)), uMask: E(.84, .93, v.q), uFly: clamp((v.q - .20) / .62), uFade: 1 - E(.80, .88, v.q) }),
  after: (v, o) => o.also[0].draw(v, o), dots: [dust(160)], look: () => ({ bloom: .28 })
});

/* ── 2026 年全年：一個漏洞一張紙。滿天的紙落完，才看得見桌子後面的那個人 ── */
export const paper = film({
  img: 'k10', par: .024, hold: .35, cost: .7, also: [paperFlock], live: (q) => num(128515 * E(.24, .36, q)),
  l: [[0, .56, .44, 1.04], [.20, .56, .44, 1.06], [.42, .52, .42, 1.02], [.62, .56, .44, 1.06], [.72, .64, .36, 1.34], [.82, .66, .40, 1.42], [.92, .76, .62, 1.86], [1, .78, .63, 2.05]],
  p: [[0, .74, .62], [.20, .74, .62], [.42, .68, .60], [.62, .70, .62], [.72, .66, .76], [.82, .70, .80], [.92, .78, 1.02, -.28], [1, .78, 1.10, -.33]],
  lib: `uniform float uSnow;`,
  fx: `vec2 r=(p-vec2(.655,.27))*vec2(1.5,1.);float k=.55+.45*sin(uTime*2.2),s=smoothstep(.62,.70,uQ);float g=.0016/(dot(r,r)+.0016);c=mix(c,c*vec3(1.25,.20,.24)+vec3(.05,0.,.004),g*k*(.25+.70*s));c+=c*reds(c)*box(p,vec4(.60,.20,.71,.33),.02)*(.4+1.2*s*k);
   vec2 l=(p-vec2(.665,.60))*vec2(1.5,1.);c+=vec3(1.,.66,.26)*lamp(p,d,n,vec3(.665,.625,.66),.16)*.55*(c+.01)*(1.+.06*sin(uTime*8.3));c*=1.-.30*uSnow;c+=vec3(.20,.30,.62)*uSnow*.10;`,
  set: (v) => ({ uSnow: E(.22, .44, v.q) * (1 - E(.58, .72, v.q)) }),
  after: (v, o) => o.also[0].draw(v, o), dots: [dust(140, '1.,.80,.50', .8)], look: () => ({ bloom: .20, vignette: .6 })
});

/* ── 天快亮了：城裡的小藍光自己在補，金線還在走 ── */
export const dawn = film({
  img: 'k11', par: .020, hold: .5,
  l: [[0, .50, .47, 1.02], [.20, .50, .47, 1.05], [.28, .52, .48, 1.16], [.48, .54, .48, 1.12], [.56, .62, .66, 1.70], [.72, .60, .68, 1.74], [.84, .56, .50, 1.10], [1, .55, .50, 1.04]],
  p: [[0, .22, .66], [.20, .22, .66], [.28, .56, .62], [.48, .58, .62], [.56, .60, .96, -.28], [.72, .58, .98, -.29], [.84, .58, .66], [1, .58, .62]],
  lib: `uniform float uSun;
#define WARP 1
vec2 warp(vec2 p,float d){float b=oval(p,vec2(.50,.56),vec2(.30,.36))*smoothstep(.30,.45,d)*(1.-smoothstep(.70,.80,p.y));p.y+=b*.0022*sin(uTime*1.25);return p;}`,
  fx: `float w=(1.-smoothstep(.34,.42,d))*(1.-smoothstep(.29,.44,p.x)),hz=exp(-abs(p.y-.285)*mix(34.,11.,uSun));c*=1.+w*uSun*.55;c+=w*(vec3(1.,.36,.08)*hz*mix(.05,.42,uSun)+vec3(.50,.22,.20)*.13*uSun*smoothstep(.34,.0,p.y))*mix(1.,.45,smoothstep(.275,.34,p.y));
   vec2 s=(p-vec2(.115,mix(.315,.272,uSun)))*vec2(1.5,1.);float sr=dot(s,s);c+=w*vec3(1.,.72,.36)*uSun*(exp(-sr*11000.)*5.+.0009/(sr+.0009)*.55)*smoothstep(.30,.285,p.y);
   float city=w*smoothstep(.22,.55,c.b-c.r*.6)*step(.30,p.y);vec2 ce=floor(p*vec2(38.,34.));c+=c*city*(.5+3.*pow(.5+.5*sin(uTime*(1.+2.*h12(ce))+h12(ce+3.)*6.28),12.));
   float beam=max(0.,1.-abs((p.y-.30)-(p.x-.11)*.52)*2.6)*smoothstep(.05,.5,p.x)*(.6+.6*fbm2(vec2(p.x*6.-uTime*.05,p.y*9.)));c+=vec3(1.,.62,.26)*beam*uSun*.045;c+=vec3(1.,.60,.26)*lamp(p,d,n,vec3(.02,.24,.70),.62)*uSun*.80*c;c*=mix(.86,1.02,uSun);
   float go=sat((c.r-c.b*1.7)*2.)*box(p,vec4(.565,.70,.715,.83),.02),t=fract(uTime*.17);c+=c*go*(.3+5.*exp(-sq(((p.x-.575)/.13-t)*7.)));
   float ey=sat((c.b-c.r*1.2)*3.)*(box(p,vec4(.425,.69,.475,.745),.01)+box(p,vec4(.68,.635,.73,.69),.01)),bl=step(.04,fract(uTime*.23))*step(.03,fract(uTime*.31+.4));c*=1.-ey*.85*(1.-bl);c+=c*ey*.7*bl;`,
  set: (v) => ({ uSun: mix(.06, 1, E(.50, .98, v.q)) }),
  dots: [dust(320, '1.,.78,.48', 1.2)], look: (v) => ({ bloom: mix(.20, .30, E(.5, 1, v.q)) })
});
