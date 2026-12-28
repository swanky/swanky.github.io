/* 三個宇宙（/story/）：一顆鏡頭走完五幕——失焦、光、碼、鏈、成像。
   捲動位置換算成 s（第幾個停點），畫面上的一切都由 s 算出來，所以往回捲就是倒帶，不用記動畫狀態。
   不用外部函式庫。沒有 WebGL2、使用者關掉動態、顯示卡中斷，都會退回同一份內容的圖文版。
   說明與實測在 docs/story-2026-12/README.md（私有）。 */
{
  const $ = (q, r = document) => r.querySelector(q);
  const $$ = (q, r = document) => [...r.querySelectorAll(q)];
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const mix = (a, b, t) => a + (b - a) * t;
  const mixv = (a, b, t) => a.map((v, i) => mix(v, b[i], t));
  const smooth = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
  const smoother = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * x * (x * (x * 6 - 15) + 10); };

  const root = document.documentElement, data = document.currentScript.dataset;
  const track = $('#track'), stage = $('#stage'), canvas = $('#gl'), ring = $('#ring'), strip = $('#strip'), knurl = $('#knurl'), af = $('#af'), title = $('#title'), heldName = $('#held');
  const COARSE = matchMedia('(pointer: coarse)').matches;
  const off = new AbortController(), listen = (who, type, f, o) => who.addEventListener(type, f, { ...o, signal: off.signal });      // 改成圖文版時，一次拆掉全部操作
  let dead = !root.classList.contains('live');                 // 等太久時，頁首的計時器會先改成圖文版
  const nodes = $$('#plates > li').map((li, i) => ({
    i, li, kind: li.dataset.kind, act: li.id || null, focus: (li.dataset.focus || '.5 .5').split(' ').map(Number), photo: /photo|ball|trio|final/.test(li.dataset.kind),
    src: $$(':scope > img', li).map((im) => (COARSE && im.dataset.small) || im.getAttribute('src')), asp: ($('img', li)?.width || 3) / ($('img', li)?.height || 2), amb: [.02, .02, .03], tex: null, tw: $('img', li)?.width || 1, th: $('img', li)?.height || 1, edge: +(li.dataset.edge || .34), exit: (li.dataset.exit || '.5 .5').split(' ').map(Number)
  }));
  const LAST = nodes.length, stop = (kind) => nodes.find((n) => n.kind === kind).i + 1;      // 停點 0＝失焦，停點 i+1＝第 i 段
  const CODE = stop('code'), CHAIN = stop('chain'), FINAL = stop('final'), PHOTOS = CODE - 1;
  const SEG = nodes.map((n) => ({ code: 1.35, steps: 1.7, works: 1.1, proof: .9, chain: 1.5, deck: .9, final: 1.6 }[n.kind] || (n.i ? 1 : 1.8)));

  /* 對焦環上的刻度由段落產生 */
  strip.innerHTML = [['失焦', ''], ...nodes.map((n) => [n.li.dataset.label, $('h2', n.li)?.textContent || ''])].map(([t, h]) => `<li><button type="button" tabindex="-1" aria-label="${t === h ? t : `${t} ${h}`.trim()}">${t}</button></li>`).join('');
  const stops = $$('button', strip), links = $$('.bar nav a');

  const still = /[?&]still\b/.test(location.search) || (matchMedia('(prefers-reduced-motion: reduce)').matches && !/[?&]motion\b/.test(location.search));      // 系統關掉動態的人看圖文版，自己按「看動畫版」才播
  const gl = still ? null : canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: /[?&]low\b/.test(location.search) ? 'low-power' : 'high-performance' });
  function plain(why) {
    if (why) console.warn('改看圖文版', why);
    const now = window.__story, here = now?.at && scrollY > 40 ? (now.tail > .5 ? $('#work') : nodes[Math.round(now.s) - 1]?.li) : null;      // 留在原本看到的那一段
    dead = true; off.abort(); root.classList.remove('live', 'wide', 'warm', 'loaded', 'ready', 'tight', 'turning'); root.style.removeProperty('--sp'); track.removeAttribute('style'); title.removeAttribute('style'); $('.ghost')?.remove();
    for (const n of nodes) { n.li.removeAttribute('style'); $$('.steps > li', n.li).forEach((e) => e.removeAttribute('style')); }
    window.__story = { plain: true }; here?.scrollIntoView({ behavior: 'instant' });
  }
  window.storyPlain = () => plain('太久沒載好');
  if (gl && !dead) try { start(); } catch (e) { plain(e); } else plain();

  function start() {
    const TIER = COARSE ? .36 : 1, TAPS = COARSE ? 12 : 20;       // TIER：光點數量倍率，跑不動時會自動再降

    /* ================= 著色器 ================= */
    const HEAD = '#version 300 es\nprecision highp float;precision highp int;precision highp sampler2DArray;\n';
    const LENS = `uniform vec2 uTan,uRes;uniform float uPx,uTime,uFd,uA;uniform vec4 uText;uniform float uTextOn;
      float coc(float d){return min(uA*abs(1./d-1./uFd)*uRes.y,uPx*70.);}
      float quiet(vec2 nd,float amt){vec2 q=pow(abs(nd-uText.xy)/uText.zw,vec2(3.));return 1.-uTextOn*amt*(1.-smoothstep(.45,2.7,q.x+q.y));}`;
    const DISC_VS = HEAD + LENS + `
      layout(location=0) in vec4 aS;layout(location=1) in vec4 aG;
      uniform int uMode,uFa,uFb;
      uniform float uN,uArea,uGain,uRho,uSpread,uHalf,uTexH,uHp,uExt,uPull,uFront,uFill,uMix,uReach,uFace;
      uniform vec4 uRect,uHole;uniform vec3 uTravel,uPt[6],uE1,uE2,uArc;uniform mat4 uMa,uMb;uniform sampler2D uTex,uDist;
      out vec2 vP;out vec3 vCol;out float vR;out vec2 vCat;
      const vec3 GOLD=vec3(1.,.55,.10),WARM=vec3(1.,.84,.58),BLUE=vec3(.13,.40,1.),RED=vec3(1.,.055,.02),VIO=vec3(.40,.19,1.);
      const float WS[6]=float[6](2.9,.70,.58,.47,.37,.30),OS[6]=float[6](0.,.12,.55,1.,1.,1.);
      float h(float x){return fract(sin(x*127.1+3.7)*43758.5453);}
      vec2 mir(vec2 u){return clamp(mix(mix(u,-u*.34,step(u,vec2(0.))),1.-(u-1.)*.34,step(vec2(1.),u)),0.,1.);}
      float a,b,e,g;
      /* 同一群光點的四種隊形：0 排成字、1 一片資料的海、2 繞著分身的軌道、3 三道光流向肖像 */
      void form(int f,mat4 M,out vec3 P,out vec3 c,out float r,out float k){
        if(f==0){float back=step(.5,aG.z),q=smoothstep(0.,1.,(uFill-aG.w*.8)/.2);P=mix(uPt[4],(M*vec4(aG.xy,-aG.z*.13,1.)).xyz,q);
          c=mix(mix(GOLD,WARM,.14+.3*b),BLUE*.8,back);r=uHp*mix(1.,.72,back);k=q*mix(.86,.13,back)*(.6+.8*e)*(.84+.16*sin(uTime*1.7+a*40.));}
        else if(f==1){float x=(floor(aS.x*110.)/110.-.5)*19.,z=mod(floor(aS.y*80.)/80.*16.+uTravel.z,16.),w=.20*sin(x*.8+uTime*.55)*cos(z*.6-uTime*.3)+.10*sin(x*2.1-z+uTime*.4);
          P=(M*vec4(x,w,-z,1.)).xyz;c=mix(BLUE*.7,GOLD,smoothstep(-.12,.22,w));r=1.35;k=.75*smoothstep(0.,1.2,z)*(1.-smoothstep(11.,16.,z));}
        else if(f==2){int j=int(a*4.);float rad=(j==0?1.32:j==1?2.:j==2?2.72:3.5)+(e-.5)*.05,an=6.2832*aS.x+uTime*.11/rad,y=-.26;c=mix(VIO,vec3(.80,.55,1.),g*g);r=1.1;k=.46;
          if(b<.34){rad=mix(.9,4.8,e);y=(g-.5)*.9;k=.42;r=1.+2.4*pow(g,7.);}
          P=(M*vec4(rad*sin(an),y,rad*cos(an),1.)).xyz;vec3 C=(M*vec4(0.,0.,0.,1.)).xyz+vec3(0.,.46,0.);if(P.z<C.z)k*=smoothstep(.93,1.04,length(P.xy*C.z/P.z-C.xy)/max(uFace,.01));
          if(b>.80){float an2=6.2832*aS.x-uTime*.05,q=pow(aS.y,2.4);P=(M*vec4(0.,0.,0.,1.)).xyz+vec3(vec2(cos(an2),sin(an2))*uFace*(.95+.60*q)+vec2(0.,.46),(e-.5)*.3);c=textureLod(uTex,.5+vec2(cos(an2),-sin(an2))*.42,3.).rgb;k=(1.-.75*q)*.62;r=1.1+1.2*g;}}
        else{int j=int(a*3.);float t=fract(aS.z+uTime*.045),q=t*t*(3.-2.*t);vec2 s0=vec2(-1.3,(float(j)-1.)*.62+(e-.5)*.34),s1=uRect.xy+uRect.zw*vec2(aS.x-.5,aS.y-.5);
          P=vec3(vec2(mix(s0.x,s1.x,t),mix(s0.y,s1.y,q)+sin(t*7.+float(j)*2.)*.05*(1.-t))*uTan*3.,-3.);c=j==0?BLUE:j==1?GOLD:VIO;r=1.2+18.*pow(g,12.)*(1.-t);k=smoothstep(0.,.08,t)*(1.-smoothstep(.72,1.,t));}
      }
      void main(){
        a=aS.w;b=h(aS.w+aS.x);e=h(aS.y*1.7+aS.w);g=h(aS.x*3.1+aS.y);
        vec3 P=vec3(0.,0.,-3.),c;float r=0.,k=uGain,r0=1.3*uPx;gl_Position=vec4(2.,2.,2.,1.);
        if(uMode==0){                                          /* 照片對焦：E 是離焦程度，0 清楚、1 全散 */
          vec2 uv=mix(vec2(-uExt),vec2(1.+uExt),aS.xy),px=uRect.xy+uv*uRect.zw;if(px.x<-60.*uPx||px.y<-60.*uPx||px.x>uRes.x+60.*uPx||px.y>uRes.y+60.*uPx)return;
          vec2 o=max(abs(uv-.5)-.5,0.)*uRect.zw/uRes.y;float od=length(o),Ds=texture(uDist,clamp(uv,0.,1.)).r*1.5-.5+od*.5,E=clamp((Ds-uRho)/.4,0.,1.);
          float rc=1.5*pow(34.,E),f=1.8*uArea/(3.1416*rc*rc*uN),vis=1.-smoothstep(f*.8,f,aS.z);if(vis<=0.||E<=0.)return;
          P=vec3((px/uRes*2.-1.)*vec2(1.,-1.)*uTan*3.,-3.+(a-.5)*E*1.25);P.xy+=E*.05*vec2(sin(uTime*.31+a*40.),cos(uTime*.27+b*51.));
          float cov=min(1.,f)*3.1416*rc*rc*uN/uArea,lod=log2(max(1.,rc/uHp*uTexH));
          c=min(textureLod(uTex,mir(uv),lod).rgb,vec3(mix(1.,.6,E)))*mix(1.,.5,smoothstep(0.,.55,od));
          k*=vis/max(cov,.6)*mix(1.,.10+1.75*e*e*e,E);
          if(g<.045*E){c=GOLD*(.25+.9*b);k=uGain*vis*(.12+.42*e);}
          float th=mix(.5,.075,smoothstep(0.,.12,Ds));k*=smoothstep(th*.35,th,E);
          if(uPull>0.){int j=int(a*3.);float q=uPull*E*(.45+.55*b);P.xy=mix(P.xy,vec2(-1.25,(float(j)-1.)*.6+(e-.5)*.3)*uTan*3.,q*q);c=mix(c,(j==0?BLUE:j==1?GOLD:VIO)*(.3+.5*g),clamp(q*1.5,0.,.85));}
          r0=rc*mix(1.,.5+b,E)*uPx;float d=-P.z;if(d<.3)return;
          r0*=clamp(3./d,.35,2.6);r=length(vec2(r0,coc(d)));k*=pow(r0/r,2.)*smoothstep(.3,.9,d);
        }else if(uMode==1){                                    /* 光圈打開時，被推開的光點 */
          float an=6.2832*aS.x,R0=aS.y*1.2,t=(uHole.z/uReach-R0+.03)/mix(.22,.6,b);if(t<=0.||t>=1.)return;
          vec2 dir=vec2(cos(an),sin(an)),p0=uHole.xy+dir*R0*uReach,px=p0+dir*uReach*(t*.06+t*t*mix(.04,.62,e))+vec2(-dir.y,dir.x)*uReach*.05*(g-.5)*t;
          c=textureLod(uTex,mir((p0-uRect.xy)/uRect.zw),4.).rgb+.012;if(g<.10)c=GOLD*.8;
          r0=mix(1.4,58.,pow(e,5.))*(.35+1.3*t)*uPx;r=r0;k*=pow(1.5*uPx/r,1.1)*sin(3.1416*sqrt(t))*(2.+5.*b*b);
          P=vec3((px/uRes*2.-1.)*vec2(1.,-1.)*uTan*3.,-3.);
        }else if(uMode==2){                                    /* 浮塵：近的是大光斑，焦點上的是細亮點 */
          float L=9.,d=mod(aS.z*L-uTravel.z,L);if(d<.22||(d-uFd)*uHalf<0.)return;
          P=vec3((fract(aS.xy+uTravel.xy)-.5)*uTan*12.,-d);c=g<.5?vec3(.95,.90,.80):g<.78?GOLD:vec3(.35,.62,1.);
          r0*=.7+b*1.1;r=length(vec2(r0,coc(d)*.9));k*=pow(r0/r,1.3)*(.12+2.1*e*e*e)*smoothstep(.22,.8,d)*(1.-smoothstep(L*.7,L,d));if(d>uFd&&b<.45)return;
        }else if(uMode==3){                                    /* 2012 紅球：散開的紅點收成照片裡那顆球 */
          float z=1.-2.*aS.x,ph=6.2832*aS.y+uTime*.12,q=sqrt(1.-z*z);vec3 n=vec3(q*cos(ph),z,q*sin(ph));
          vec2 px=uRect.xy+vec2(.4875,.371)*uRect.zw+n.xy*vec2(1.,-1.)*vec2(.125,.1815)*uRect.zw*(1.+uSpread*(.25+3.4*a*a));
          float li=max(dot(n,normalize(vec3(-.55,.62,.56))),0.),sp=pow(max(dot(n,normalize(vec3(-.35,.45,.82))),0.),26.);
          c=mix(vec3(.16,.004,.004),vec3(1.,.055,.022),li)+vec3(1.,.72,.6)*sp*.8;r0*=(1.1+.6*b)*(1.+uSpread*9.*pow(e,4.));r=r0;k*=mix(.16,1.,smoothstep(-.12,.2,n.z))*pow(1.3*uPx/r,.8)*1.9;
          P=vec3((px/uRes*2.-1.)*vec2(1.,-1.)*uTan*3.,-3.);
        }else if(uMode==4){                                    /* 碼：雜訊穿過四道光圈 */
          float an=6.2832*aS.x,rd=sqrt(aS.y),u,W,O,t;vec2 raw=rd*vec2(cos(an),sin(an));vec3 ctr;
          if(a<.17&&uFront>2.5){                               /* 沒通過驗證的：變紅，繞回顯影重做 */
            float w=fract(aS.z+uTime*.07);
            if(w<.4){t=w/.4;ctr=mix(uPt[2],uPt[3],t);W=mix(WS[2],WS[3],t);O=.5;u=2.+t;c=mix(BLUE,RED*1.5,smoothstep(.88,1.,t));}
            else{t=(w-.4)/.6;ctr=mix(uPt[3],uPt[2],t)+uArc*sin(3.1416*t)*(.92+.2*b);W=.13;O=0.;u=2.5;c=RED;k*=1.25;}
            k*=smoothstep(2.5,3.3,uFront);r0*=1.05+.5*g;
          }else{
            float w=fract(aS.z+uTime*.032);u=w<.36?w/.36:1.+(w-.36)/.64*4.;int i=int(min(floor(u),4.));t=u-float(i);
            ctr=mix(uPt[i],uPt[i+1],t);float tt=i==0?smoothstep(0.,1.,pow(t,.75)):t;W=mix(WS[i],WS[i+1],tt);O=mix(OS[i],OS[i+1],t);
            c=i==0?textureLod(uTex,fract(aS.xy*7.3),4.).rgb*.9+.01:i==1?WARM*.5:i==2?BLUE:GOLD;
            float big=i==0?(1.-t)*42.*pow(g,9.):0.;r0*=1.+.6*b+big;k*=pow(1./(1.+big),1.15)*(i==0?.55+.9*e*e:1.);
            float du=abs(u-floor(u+.5));if(u>.8&&u<4.3)k*=1.+2.4*exp(-du*du*900.);
            k*=1.-smoothstep(uFront-.10,uFront+.02,u);
          }
          vec2 off=mix(raw,floor(raw*5.5+.5)/5.5,O)*W;off+=(1.-O)*(u<1.?.30*(1.-t):.03)*vec2(sin(uTime*.8+a*40.),cos(uTime*.7+b*51.));
          P=ctr+uE1*off.x+uE2*off.y;if(u>4.){P=mix(P,(uMa*vec4(aG.xy,0.,1.)).xyz,smoothstep(0.,1.,u-4.));k*=1.-smoothstep(4.82,5.,u);c=mix(GOLD,WARM,.4);}
          float d=-P.z;if(d<.3)return;r=length(vec2(r0,coc(d)));k*=pow(r0/r,1.35)*smoothstep(.3,1.1,d);
        }else{                                                 /* 字、海、軌道、三道光 */
          vec3 Pa,Pb,ca,cb;float ra,rb,ka,kb,q=smoothstep(0.,1.,uMix*1.55-a*.55);form(uFa,uMa,Pa,ca,ra,ka);
          if(q>0.){form(uFb,uMb,Pb,cb,rb,kb);float s=sin(3.1416*q);P=mix(Pa,Pb,q)+s*vec3(b-.5,e-.5,(g-.5)*.8)*1.1;c=mix(ca,cb,q);r0=mix(ra,rb,q)*uPx;k*=mix(ka,kb,q)*(1.+s*.6);}
          else{P=Pa;c=ca;r0=ra*uPx;k*=ka;}
          float d=-P.z;if(d<.3)return;r=length(vec2(r0,coc(d)));k*=pow(r0/r,1.35)*smoothstep(.3,1.,d);
        }
        vec2 nd=P.xy/(uTan*-P.z);r=min(r,uPx*96.);k*=quiet(nd,.86);if(k<=.0004)return;
        vec2 v=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;vP=v;vR=r;vCol=c*k;vCat=r>uPx*11.?-nd*min(dot(nd,nd),1.4)*.27:vec2(0.);
        gl_Position=vec4(nd+v*(r+1.5)*2./uRes,0.,1.);
      }`;
    const DISC_FS = HEAD + `in vec2 vP;in vec3 vCol;in float vR;in vec2 vCat;out vec4 o;
      void main(){vec2 p=vP*(vR+1.5);float d=length(p),a=clamp(vR+.5-d,0.,1.);
        if(vR>6.){float t=(d-vR*.93)/max(vR*.055,1.);a*=(.84+.5*exp(-t*t))*clamp(vR*1.06+.5-length(p-vCat*vR),0.,1.);}
        o=vec4(vCol*a,0.);}`;
    const FULL_VS = HEAD + 'out vec2 vUv;void main(){vUv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(vUv*2.-1.,0.,1.);}';
    /* 整個螢幕都是照片：照片本身完整、不裁切；空出來的地方用照片自己的倒影越推越糊接滿。
       換下一張時，從下一張的臉那一點打開光圈，邊緣像水一樣折射、散出稜鏡色。 */
    const PHOTO_FS = HEAD + LENS + `uniform sampler2D uTex,uTexB,uDist;uniform vec4 uRect,uRectB,uHole,uLook,uLookB;uniform float uRho,uHero,uSolo,uAmp,uFade,uFloor;in vec2 vUv;out vec4 o;
      vec2 mir(vec2 u,float s){return clamp(mix(mix(u,-u*s,step(u,vec2(0.))),1.-(u-1.)*s,step(vec2(1.),u)),0.,1.);}
      vec3 pic(sampler2D t,vec4 R,vec4 L,vec2 p,vec2 dir,float ca,float ro){                  /* L：模糊、明暗、貼圖寬、邊緣往外延伸多少 */
        vec2 uv=(p-R.xy)/R.zw,in0=step(vec2(3.),R.xy)*uRes.y*.05,in1=step(R.xy+R.zw,vec2(uRes.x,uFloor)-3.)*uRes.y*.05,ov=max(max(R.xy+in0-p,p-R.xy-R.zw+in1),0.);float od=length(ov)/uRes.y,r=L.x+uRes.y*(.012*smoothstep(0.,.05,od)+.068*smoothstep(.03,.14,od)+.09*smoothstep(.08,.42,od)),base=max(0.,log2(L.z/R.z)-.35),sh=mix(1.,.46,smoothstep(.03,.45,od))*L.y;
        if(r<.75&&ca<.6)return textureLod(t,mir(uv,L.w),base).rgb*sh;
        float lod=max(base,log2(max(1.,r/R.z*L.z*2.1/sqrt(float(TAPS)))));vec3 c=vec3(0.),w=vec3(0.);
        for(int i=0;i<TAPS;i++){float f=float(i),q=sqrt((f+.5)/float(TAPS)),a=f*2.39996+ro,k=fract(f*.61803+.13);
          vec3 s=textureLod(t,mir(uv+(vec2(cos(a),sin(a))*q*r+dir*ca*(k*2.-1.))/R.zw,L.w),lod).rgb,ww=ca>.6?max(vec3(.0),1.-abs(k-vec3(.12,.5,.88))/.42):vec3(1.);
          ww*=1.+4.*smoothstep(.5,1.,max(s.r,max(s.g,s.b)));c+=s*ww;w+=ww;}
        return c/max(w,vec3(1e-4))*sh;}
      void main(){vec2 p=vec2(vUv.x,1.-vUv.y)*uRes;float ro=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832,al=uFade;vec3 c;
        if(uHero>.5){vec2 uv=(p-uRect.xy)/uRect.zw,ov=max(abs(uv-.5)-.5,0.)*uRect.zw;float Ds=texture(uDist,clamp(uv,0.,1.)).r*1.5-.5+length(ov)/uRes.y*.5,E=clamp((Ds-uRho)/.4,0.,1.),th=mix(.5,.075,smoothstep(0.,.12,Ds));
          al*=max(1.-smoothstep(th*.35,th,E),.55*(1.-smoothstep(.18,.9,E)));if(al<=.002)discard;c=pic(uTex,uRect,vec4(uLook.x+(1.5*pow(34.,E)-1.5)*uPx,uLook.yzw),p,vec2(0.),0.,ro);}
        else if(uHole.z<=-900.)c=pic(uTex,uRect,uLook,p,vec2(0.),0.,ro);
        else{vec2 q=p-uHole.xy;float d=max(length(q),1.);vec2 dir=q/d;float an=atan(dir.y,dir.x),wob=.5*sin(an*3.+uTime*.7)+.3*sin(an*5.-uTime*.9+1.7)+.22*sin(an*9.+uTime*1.3),x=(d-uHole.z*(1.+.05*wob))/uHole.w+(1.-uAmp)*4.,m=smoothstep(-.30,.30,x),W=uHole.w;
          vec3 A=vec3(0.),B=vec3(0.);
          if(m>0.)A=pic(uTex,uRect,uLook+vec4(uPx*16.*exp(-max(x,0.)*2.2),0.,0.,0.),p-dir*W*1.15*exp(-max(x,0.)*1.7),dir,W*.34*exp(-max(x,0.)*2.1),ro);
          if(uSolo>.5){al*=m;c=A;if(al<=.002)discard;}
          else{if(m<1.)B=pic(uTexB,uRectB,uLookB+vec4(uPx*10.*exp(min(x,0.)*2.4),0.,0.,0.),p+dir*W*.75*exp(min(x,0.)*2.),dir,W*.26*exp(min(x,0.)*2.3),ro);c=mix(B,A,m);}
          c+=(c*1.1+vec3(.030,.020,.010))*exp(-x*x*9.)*uAmp;}
        c*=quiet(vUv*2.-1.,.70);o=vec4(c*al,al);}`.replaceAll('TAPS', TAPS);
    const QUAD_VS = HEAD + LENS + `uniform vec3 uC,uR,uU;uniform float uPad;out vec2 vUv;out vec2 vNd;
      void main(){vec2 v=(vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.)*(1.+uPad);vec3 P=uC+uR*v.x+uU*v.y;vUv=v;vec2 n=P.xy/uTan;vNd=n/max(-P.z,.05);gl_Position=vec4(n,0.,-P.z);if(-P.z<.05)gl_Position=vec4(2.,2.,2.,1.);}`;
    /* 鏡頭光圈：九片葉片、外圈的滾花與刻度，全部用算的，放多大都是清楚的 */
    const IRIS_FS = HEAD + LENS + `uniform float uOpen,uSoft,uDim,uHot,uBack;in vec2 vUv;in vec2 vNd;out vec4 o;
      void main(){float r=length(vUv),a=atan(vUv.y,vUv.x),fw=max(length(fwidth(vUv))*.75,uSoft);if(r>1.16+fw)discard;
        const float S=.69813;float op=uOpen,rot=(1.-op)*2.2,t=(a-acos(clamp(op/max(r,op+1e-4),-1.,1.))-rot)/S,i=ceil(t),f=i-t,ph=rot+S*i,d=r*cos(a-ph)-op;
        float hole=r*cos(a-rot-S*round((a-rot)/S))-op,blade=smoothstep(-fw,fw,hole)*(1.-smoothstep(.93-fw,.93+fw,r));
        float li=pow(max(.5+.5*cos(ph-2.2),0.),2.),grain=.94+.06*sin(d*150.+i*9.),thin=min(1.,.012/fw);
        vec3 metal=mix(vec3(.022,.024,.034),vec3(.36,.225,.088),li)*grain*(1.-.82*smoothstep(.35,1.,f))*(.55+.75*(1.-smoothstep(.3,1.,r)))+vec3(.005,.006,.010);
        float edge=exp(-pow(max(d,0.)/max(fw*1.6,.0065),2.))+.55*exp(-pow(max(hole,0.)/max(fw*1.7,.007),2.));
        vec3 c=metal*blade+vec3(1.,.62,.22)*edge*blade*(.10+.6*li)*thin;float al=blade;
        float rim=smoothstep(.93-fw,.93+fw,r)*(1.-smoothstep(1.06-fw,1.06+fw,r)),kn=smoothstep(1.06-fw,1.06+fw,r)*(1.-smoothstep(1.14-fw,1.14+fw,r));
        float tk=abs(fract(a/6.2832*72.)-.5),big=abs(fract(a/6.2832*12.)-.5),lt=pow(max(.5+.5*cos(a-2.1),0.),3.),l0=(r-.945)/max(fw,.004),l1=(r-1.052)/max(fw,.004),ln=exp(-l0*l0)+.8*exp(-l1*l1),hot=(r-.94)/.05;
        c+=rim*(vec3(.030,.028,.030)+vec3(.34,.22,.09)*lt*.5+vec3(1.,.66,.28)*ln*thin*(.12+.9*lt)+vec3(.9,.82,.66)*.55*(smoothstep(.40,.47,tk)*smoothstep(1.0,1.01,r)*.4+smoothstep(.478,.49,big)*smoothstep(.97,.98,r)));
        c+=kn*(vec3(.012)+vec3(.24,.19,.13)*(.14+.9*lt)*smoothstep(.12,.42,abs(fract(a/6.2832*120.)-.5)));
        al=max(al,max(rim,kn));c+=vec3(1.,.04,.015)*uHot*(exp(-hot*hot)*.9+edge*blade*.8);
        c=mix(c,c*vec3(.35,.35,.45),uBack);float qt=quiet(vNd,.7);o=vec4(c*uDim*qt,al*min(1.,uDim*1.6));}`;
    const FACE_FS = HEAD + LENS + `uniform sampler2D uTex;uniform float uBlur,uDim,uRound,uTexW,uSoft;in vec2 vUv;in vec2 vNd;out vec4 o;
      float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}
      float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){vec2 uv=vec2(vUv.x,-vUv.y)*.5+.5,fw=fwidth(uv);float a;
        if(uRound>.5){float r=length(vUv)+(ns(vUv*6.+uTime*.25)-.5)*.20*uSoft+(ns(vUv*23.)-.5)*.05*uSoft;a=1.-smoothstep(1.-.02-.22*uSoft,1.,r);}
        else{vec2 q=abs(vUv)*vec2(1.,1.5)-vec2(1.,1.5)+.085;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.085,s=max(fw.x*2.,uBlur*fw.x*2.);a=1.-smoothstep(-s,s*.6,d);}
        if(a<=.003)discard;vec3 c=vec3(0.);float lod=max(0.,log2(max(fw.x*uTexW,1e-3))-.4);
        if(uBlur<.8)c=textureLod(uTex,uv,lod).rgb;else{lod=max(lod,log2(max(1.,uBlur*fw.x*uTexW*.8)));for(int i=0;i<10;i++){float f=float(i);c+=textureLod(uTex,clamp(uv+vec2(cos(f*2.4),sin(f*2.4))*sqrt((f+.5)/10.)*uBlur*fw,.0,1.),lod).rgb*.1;}}
        a*=min(1.,uDim*2.);o=vec4(c*uDim*a,a);}`;
    /* 牌：一次畫 156 張，由遠到近 */
    const CARD_VS = HEAD + LENS + `layout(location=0) in vec4 aC;layout(location=1) in vec4 aR;layout(location=2) in vec4 aU;out vec2 vUv;out vec2 vNd;flat out vec3 vI;
      void main(){float bl=aR.w,w=length(aR.xyz)*uRes.y*.5/(uTan.y*-aC.z);vec2 v=(vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.)*(1.+vec2(1.,.667)*(bl+1.)/max(w,1.));vec3 P=aC.xyz+aR.xyz*v.x+aU.xyz*v.y;vUv=v;vI=vec3(aC.w,bl,aU.w);
        vec2 n=P.xy/uTan;vNd=n/max(-P.z,.05);gl_Position=-P.z<.3||aU.w<.004?vec4(2.,2.,2.,1.):vec4(n,0.,-P.z);}`;
    const CARD_FS = HEAD + LENS + `uniform sampler2DArray uCards;uniform float uCell;in vec2 vUv;in vec2 vNd;flat in vec3 vI;out vec4 o;
      void main(){vec2 uv=vec2(vUv.x,-vUv.y)*.5+.5,fw=fwidth(uv);vec2 q=abs(vUv)*vec2(1.,1.5)-vec2(1.,1.5)+.10;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.10,s=max(fw.x*1.6,vI.y*fw.x*1.9),a=1.-smoothstep(-s,s*.7,d);if(a<=.003)discard;
        float lod=max(0.,log2(max(max(fw.x,fw.y*.667)*uCell,1e-3))-.45);vec3 c;
        if(vI.y<.8)c=textureLod(uCards,vec3(uv,vI.x),lod).rgb;else{c=vec3(0.);lod=max(lod,log2(max(1.,vI.y*fw.x*uCell*.8)));for(int i=0;i<CT;i++){float f=float(i);c+=textureLod(uCards,vec3(clamp(uv+vec2(cos(f*2.4),sin(f*2.4))*sqrt((f+.5)/float(CT))*vI.y*fw,0.,1.),vI.x),lod).rgb/float(CT);}}
        c*=vI.z*quiet(vNd,.8);a*=min(1.,vI.z*4.);o=vec4(c*a,a);}`.replaceAll('CT', COARSE ? 6 : 10);
    const BG_FS = HEAD + `uniform vec3 uAmb;uniform vec2 uAt,uWide;in vec2 vUv;out vec4 o;
      void main(){vec2 p=(vUv-uAt)/uWide;o=vec4(vec3(.0022,.0026,.0044)+uAmb*exp(-dot(p,p)),1.);}`;
    const OUT_FS = HEAD + `uniform sampler2D uScene;uniform float uQ,uIn,uBloom;uniform vec2 uSeed;in vec2 vUv;out vec4 o;
      void main(){vec3 c=texture(uScene,vUv*uQ).rgb;
        if(uBloom>0.){vec3 b=vec3(0.);for(int i=0;i<4;i++){float s=float(i)*1.5708+.6;vec2 d=vec2(cos(s),sin(s));b+=textureLod(uScene,min((vUv+d*.006)*uQ,uQ),3.2).rgb*.5+textureLod(uScene,min((vUv+d*.020)*uQ,uQ),5.).rgb*.6;}c+=b*.25*uBloom;}
        c*=uIn;float m=max(c.r,max(c.g,c.b));if(m>1.)c=mix(c/m,vec3(1.),min(.55,(m-1.)*.22));
        vec3 s=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));
        o=vec4(s+(fract(sin(dot(gl_FragCoord.xy+uSeed,vec2(12.9898,78.233)))*43758.5453)-.5)/255.,1.);}`;

    const program = (vs, fs) => {
      const p = gl.createProgram();
      for (const [t, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const h = gl.createShader(t); gl.shaderSource(h, src); gl.compileShader(h); gl.attachShader(p, h); }
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) + gl.getAttachedShaders(p).map((h) => gl.getShaderInfoLog(h)).join('\n'));
      const u = {};
      for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const a = gl.getActiveUniform(p, i); u[a.name.replace('[0]', '')] = [gl.getUniformLocation(p, a.name), a.type, a.size]; }
      return {
        use(v) {
          gl.useProgram(p);
          for (const k in v) {                                  // 沒變的參數不重送
            const z = u[k]; if (!z) continue; const x = v[k], o = z[3];
            if (o !== undefined && (typeof x === 'number' ? o === x : x.every((y, i) => y === o[i]))) continue;
            z[3] = typeof x === 'number' ? x : [...x];
            switch (z[1]) { case gl.FLOAT: gl.uniform1f(z[0], x); break; case gl.FLOAT_VEC2: gl.uniform2fv(z[0], x); break; case gl.FLOAT_VEC3: gl.uniform3fv(z[0], x); break; case gl.FLOAT_VEC4: gl.uniform4fv(z[0], x); break; case gl.FLOAT_MAT4: gl.uniformMatrix4fv(z[0], false, x); break; default: gl.uniform1i(z[0], x); }
          }
        }
      };
    };
    const disc = program(DISC_VS, DISC_FS), photo = program(FULL_VS, PHOTO_FS), iris = program(QUAD_VS, IRIS_FS), face = program(QUAD_VS, FACE_FS), deck = program(CARD_VS, CARD_FS), back = program(FULL_VS, BG_FS), out = program(FULL_VS, OUT_FS);

    /* ================= 光點的種子：低差異序列，任何前 n 顆都分布均勻 ================= */
    let rng = 17152; const rand = () => ((rng = (rng * 16807) % 2147483647) / 2147483647);
    const sets = {};
    function makeSet(name, n, rank) {                            // rank：第三個數字放排名（照片對焦用）或亂數
      const d = new Float32Array(n * 4); for (let k = 0; k < n; k++) d.set([(.5 + k * .7548776662466927) % 1, (.5 + k * .5698402909980532) % 1, rank ? k / n : rand(), rand()], k * 4);
      const vao = gl.createVertexArray(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0); gl.vertexAttribDivisor(0, 1); gl.bindVertexArray(null); sets[name] = { vao, n };
    }
    makeSet('focus', Math.round(118000 * TIER), true); makeSet('spark', Math.round(3000 * Math.max(TIER, .45)), false); makeSet('dust', Math.round(1100 * Math.max(TIER, .5)), false);
    makeSet('ball', Math.round(12000 * Math.max(TIER, .45)), false); makeSet('flow', Math.round(15000 * Math.max(TIER, .42)), false); makeSet('group', Math.round(13000 * Math.max(TIER, .46)), false);
    const empty = gl.createVertexArray();

    /* 「碼」字拆成格點：光點照格子排，才像是被整理好的 */
    let grid = 110;
    function glyph() {
      const Z = 512, c = document.createElement('canvas'); c.width = c.height = Z; const x = c.getContext('2d', { willReadFrequently: true });
      x.font = `900 ${Z * .98}px "Noto Serif TC","PMingLiU",serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('碼', Z / 2, Z * .53);
      const px = x.getImageData(0, 0, Z, Z).data, want = sets.group.n * .34, inside = (g) => { const r = []; for (let j = 0; j < g; j++) for (let i = 0; i < g; i++) { const X = (i + .5) / g, Y = (j + .5) / g; if (px[(Math.floor(Y * Z) * Z + Math.floor(X * Z)) * 4 + 3] > 120) r.push([X - .5, .5 - Y]); } return r; };
      let g = 60, pts = inside(g); if (!pts.length) return; g = Math.round(g * Math.sqrt(want / pts.length)); pts = inside(g); grid = g;
      for (const name of ['group', 'flow']) {
        const n = sets[name].n, d = new Float32Array(n * 4), order = pts.map((_, i) => i).sort(() => rand() - .5);
        for (let k = 0; k < n; k++) { const p = pts[order[k % pts.length]]; d.set([p[0], p[1], k < pts.length ? 0 : 1, clamp((p[0] + .5) * .72 + rand() * .28)], k * 4); }
        gl.bindVertexArray(sets[name].vao); gl.bindBuffer(gl.ARRAY_BUFFER, sets[name].goal ||= gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW);
        gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 0, 0); gl.vertexAttribDivisor(1, 1); gl.bindVertexArray(null);
      }
    }

    /* ================= 貼圖 ================= */
    const params = (target, min, mag = gl.LINEAR) => { for (const [p, v] of [[gl.TEXTURE_MIN_FILTER, min], [gl.TEXTURE_MAG_FILTER, mag], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(target, p, v); };
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    const pix = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, pix); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([128, 128, 128, 255]));
    const dark = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, dark); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([2, 3, 5, 255]));      // 照片還沒到之前
    /* 人物範圍：幾段粗線的距離場。負值在人物身上，散成光點時只動外面，人物從頭到尾是完整的 */
    const body = (asp, segs, wave) => {
      const w = 192, h = 128, d = new Uint8Array(w * h);
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
        const X = (i + .5) / w * asp, Y = (j + .5) / h; let m = 9;
        for (const [x0, y0, x1, y1, r] of segs) { const t = clamp(((X - x0) * (x1 - x0) + (Y - y0) * (y1 - y0)) / ((x1 - x0) ** 2 + (y1 - y0) ** 2)); m = Math.min(m, Math.hypot(X - x0 - t * (x1 - x0), Y - y0 - t * (y1 - y0)) - r); }
        if (m > 0) m += smooth(0, .22, m) * wave * (Math.sin(X * 9 + Math.sin(Y * 7) * 1.7) + Math.sin(Y * 12.5 + X * 5.3));
        d[j * w + i] = Math.round(clamp((m + .5) / 1.5) * 255);
      }
      const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, w, h, 0, gl.RED, gl.UNSIGNED_BYTE, d); params(gl.TEXTURE_2D, gl.LINEAR); return t;
    };
    nodes[0].dist = body(1.5, [[.495, .319, 1.35, .74, .253], [.405, .42, .255, .74, .169], [.255, .74, .69, .791, .143], [.69, .791, 1.17, .825, .127]], .075);
    nodes[FINAL - 1].dist = body(1, [[.63, .15, .63, .32, .13], [.66, .55, .70, 1.05, .29], [.30, .25, .30, .42, .14], [.22, .58, .30, 1.05, .18]], .06);
    const load = (src) => { const c = new AbortController(), t = setTimeout(() => c.abort(), 15000); return fetch(src, { signal: c.signal }).then((r) => { if (!r.ok) throw new Error(r.status + ' ' + src); return r.blob(); }).finally(() => clearTimeout(t)); };
    const jobs = {}, ahead = (src) => { if (!jobs[src]) { jobs[src] = load(src).catch(() => load(src)); jobs[src].catch(() => {}); } return jobs[src]; };      // 沒載到就再試一次
    const bitmap = async (src) => { const b = await ahead(src); delete jobs[src]; return createImageBitmap(b); };
    const TRIO = { row: [1512, 500, [[0, 0, 500], [506, 0, 500], [1012, 0, 500]], [.335, .30]], tall: [1006, 1512, [[0, 0, 1006], [0, 1012, 500], [506, 1012, 500]], [.5, .668]], side: [1512, 1006, [[0, 0, 1006], [1012, 0, 500], [1012, 506, 500]], [.668, .5]] }; let shape = 'row';
    async function texture(src) {
      const list = await Promise.all((Array.isArray(src) ? src : [src]).map((x) => bitmap(x)));
      let img = list[0];
      if (list.length > 1) {                                     // 得獎三張拼成一張：一列、一大兩小直排、一大兩小橫排
        const [w, h, spots] = TRIO[shape], c = document.createElement('canvas'), x = c.getContext('2d'); c.width = w; c.height = h; x.fillStyle = '#07080c'; x.fillRect(0, 0, w, h); spots.forEach(([X, Y, Z], i) => x.drawImage(list[i], X, Y, Z, Z)); img = c;
      }
      const c = document.createElement('canvas'); c.width = c.height = 8; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, 8, 8);
      const px = x.getImageData(0, 0, 8, 8).data, amb = [0, 0, 0]; for (let i = 0; i < 256; i += 4) for (let j = 0; j < 3; j++) amb[j] += (px[i + j] / 255) ** 2.2 / 64;
      const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.SRGB8_ALPHA8, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D); params(gl.TEXTURE_2D, gl.LINEAR_MIPMAP_LINEAR);
      const r = { tex: t, tw: img.width, th: img.height, amb: amb.map((v) => v * .16) }; list.forEach((b) => b.close()); return r;
    }

    /* ================= 156 張牌 ================= */
    const CELL = COARSE ? [128, 192] : [192, 288], DECKS = ['uniform', 'clonex'], ORBIT = [[1.32, 18, 1], [2, 32, 0], [2.72, 46, 0], [3.5, 60, 1]];   // 半徑、張數、哪一套
    const cards = []; { const left = [0, 1].map((d) => Array.from({ length: 78 }, (_, i) => d * 78 + i).sort(() => rand() - .5)); for (const [r, n, d] of ORBIT) for (let i = 0; i < n; i++) cards.push({ r, a: i / n * 6.28319 + r, id: left[d].pop(), seed: rand(), up: rand() - .5, d: 9 }); }
    let sheet = null; const cardData = new Float32Array(156 * 12), cardBuf = gl.createBuffer(), cardVao = gl.createVertexArray();
    gl.bindVertexArray(cardVao); gl.bindBuffer(gl.ARRAY_BUFFER, cardBuf); gl.bufferData(gl.ARRAY_BUFFER, cardData.byteLength, gl.DYNAMIC_DRAW);
    for (let i = 0; i < 3; i++) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 48, i * 16); gl.vertexAttribDivisor(i, 1); } gl.bindVertexArray(null);
    async function loadCards() {
      const t = gl.createTexture(), [w, h] = CELL; gl.bindTexture(gl.TEXTURE_2D_ARRAY, t); gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 6, gl.SRGB8_ALPHA8, w, h, 156); params(gl.TEXTURE_2D_ARRAY, gl.LINEAR_MIPMAP_LINEAR);
      const c = document.createElement('canvas'), x = c.getContext('2d', { alpha: false, willReadFrequently: true }); c.width = w; c.height = h;
      for (let d = 0; d < 2; d++) {
        const all = await bitmap(`${data.cards}${DECKS[d]}${COARSE ? '-s' : ''}.webp`);
        for (let row = 0; row < 6; row++) {                      // 一次傳一列，不讓畫面停頓。先畫到小畫布再傳：Firefox 直接傳裁切過的圖會忽略裁切位置
          gl.bindTexture(gl.TEXTURE_2D_ARRAY, t); for (let i = 0; i < 13; i++) { x.drawImage(all, -i * w, -row * h); gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, d * 78 + row * 13 + i, w, h, 1, gl.RGBA, gl.UNSIGNED_BYTE, c); }
          await new Promise(requestAnimationFrame);
        }
        all.close();
      }
      gl.bindTexture(gl.TEXTURE_2D_ARRAY, t); gl.generateMipmap(gl.TEXTURE_2D_ARRAY); sheet = t;
    }

    /* ================= 版面：照片先放到最大，再看文字放哪 ================= */
    const TAN = Math.tan(18 * Math.PI / 180);
    let W, H, A, R, dpr, fw, fh, svh, wide, tan, fbo, sceneTex, sp, segPx, at, q = 1, bar;
    const probe = document.createElement('i'); probe.style.cssText = 'position:absolute;visibility:hidden;width:0;height:100vh;height:100svh'; stage.append(probe);
    const inside = (n, X, Y, wd, ht) => { const k = Math.min(wd / n.asp, ht); return [X + (wd - k * n.asp) / 2, Y + (ht - k) / 2, k * n.asp, k]; };
    function layout() {
      W = stage.clientWidth; H = stage.clientHeight; const small = svh = Math.min(H, probe.offsetHeight || H); still0 = 0; dpr = Math.min(devicePixelRatio || 1, 2); wide = W / small > 1.12; root.classList.toggle('wide', wide);
      canvas.width = fw = Math.round(W * dpr); canvas.height = fh = Math.round(H * dpr); tan = [TAN * W / H, TAN]; R = ring.offsetHeight; A = small - R; bar = $('.bar').offsetHeight;
      sp = wide ? 150 : 104; root.style.setProperty('--sp', sp + 'px');
      for (const n of nodes) n.li.style.transform = 'none';
      const o = stage.getBoundingClientRect(), range = document.createRange(), boxOf = (e) => { let b = e.getBoundingClientRect(); if (e.classList.contains('full')) { range.selectNodeContents(e); b = range.getBoundingClientRect(); } return { l: b.left - o.left, t: b.top - o.top, w: b.width, h: b.height }; };
      codeLayout(boxOf);
      for (const n of nodes) {
        const b = boxOf(n.li); n.v = -1; n.top = b.t; n.box = [(b.l + b.w / 2) / W * 2 - 1, 1 - (b.t + b.h / 2) / H * 2, (b.w / 2 + 30) / W * 2, (b.h / 2 + 26) / H * 2];
        if (!n.photo) continue;
        if (n.kind === 'trio') {
          const Y = wide ? bar * .6 : bar + 4, room = b.t - Y - 20; shape = wide ? 'row' : room / W > 1.2 ? 'tall' : 'side'; n.asp = TRIO[shape][0] / TRIO[shape][1]; n.exit = TRIO[shape][3]; n.rest = inside(n, 0, Y, W, room); if (n.tex && n.shape !== shape) prepare(n).catch(() => {});
        }
        else if (wide) { const h = Math.min(A, W / n.asp), w = h * n.asp; n.rest = [n.li.classList.contains('l') ? W - w : 0, (A - h) / 2, w, h]; }
        else { const room = b.t - 18 - bar, h = Math.min(room * 1.3, W / n.asp), w = h * n.asp; n.rest = [(W - w) / 2, bar + Math.max(0, room - h) * .5, w, h]; }
        const [x, y, w, h] = n.rest, k = Math.max(W / w, H / h) * 1.004, [eu, ev] = n.exit, cx = clamp(mix(x + eu * w, W / 2, wide ? .4 : 1) - eu * w * k, W - w * k, 0), cy = clamp(mix(y + ev * h, H * .42, wide ? .3 : 1) - ev * h * k, H - h * k, 0); n.cover = [cx, cy, w * k, h * k];
        n.eye = [x + n.focus[0] * w, y + n.focus[1] * h]; n.reach = Math.max(...[[0, 0], [W, 0], [0, H], [W, H]].map(([X, Y]) => Math.hypot(X - n.eye[0], Y - n.eye[1])));
      }
      if (sceneTex) gl.deleteTexture(sceneTex); fbo ||= gl.createFramebuffer(); sceneTex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, sceneTex); params(gl.TEXTURE_2D, gl.LINEAR_MIPMAP_LINEAR); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      const full = gl.getExtension('EXT_color_buffer_float'), half = gl.getExtension('EXT_color_buffer_half_float');
      let ok = false; for (const f of [full && gl.R11F_G11F_B10F, (full || half) && gl.RGBA16F, gl.RGBA8].filter(Boolean)) { gl.texImage2D(gl.TEXTURE_2D, 0, f, fw, fh, 0, f === gl.R11F_G11F_B10F ? gl.RGB : gl.RGBA, f === gl.RGBA8 ? gl.UNSIGNED_BYTE : gl.HALF_FLOAT, null); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, sceneTex, 0); if ((ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE)) break; }
      if (!ok) throw new Error('畫布建不起來');
      gl.generateMipmap(gl.TEXTURE_2D);
      segPx = SEG.map((v) => v * small * (wide ? 1 : .8)); at = [0]; for (const v of segPx) at.push(at.at(-1) + v); track.style.height = at.at(-1) + H + 'px';
    }
    async function prepare(n) { n.shape = shape; const old = n.tex; Object.assign(n, await texture(n.kind === 'trio' ? n.src : n.src[0])); if (old) gl.deleteTexture(old); }

    /* 碼：四道光圈擺在哪。先是正面一層一層往裡看，再轉到側面，看得到整條流程 */
    let code;
    const toView = (px, py, d) => [(px / W * 2 - 1) * tan[0] * d, (1 - py / H * 2) * tan[1] * d, -d];
    function codeLayout(boxOf) {
      const k = [1, .907, .82, .74]; let ringPx = k.map(() => W * .19); const dOf = (r) => H / 2 / (r * TAN);
      const items = $$('.steps > li', nodes[CODE].li), x = wide ? [.112, .268, .424, .578].map((v) => v * W) : k.map(() => W * .245), w = wide ? Math.min(W * .14, 380) : W * .5;
      const heights = (tight) => { root.classList.toggle('tight', tight); items.forEach((e) => { e.style.cssText = `--w:${w}px;left:0;top:0`; }); return items.map((e) => e.offsetHeight); };
      let hs = heights(false), y, tops, gs, gx, gy, sum = hs.reduce((a, b) => a + b);
      if (wide) { const tall = Math.max(...hs), top = bar * .4, big = Math.min(W * .152, (A - tall - 56 - top) / 2.4); ringPx = k.map((v) => v * big); y = k.map(() => top + big * 1.24); tops = k.map(() => A - tall - 16); gs = Math.min(A * .64, W * .34); gx = W * .825; gy = Math.max(y[0], bar * .75 + gs / 2); }
      else {                                                     // 空間夠：字在正下方；不夠：字移到光圈那一欄的底下；再不夠：說明只留後半句
        const top = bar + 10, room = A - 8 - top, big = Math.min(room * .25, W * .5), low = sum + 44 + big <= room; if (!low && sum + 30 > room) { hs = heights(true); sum = hs.reduce((a, b) => a + b); }
        gs = low ? big : Math.min(W * .34, room * .3); gx = low ? W * .5 : x[0]; gy = A - gs * .54 - 6; const gap = Math.min(H * .06, ((low ? room - gs - 14 : room) - sum) / 3); let yy = top; tops = hs.map((h) => { const v = yy; yy += h + gap; return v; });
        const r0 = ringPx[0] * .5, y0 = top + r0, y1 = A - gs * 1.08 - 14 - r0; y = low ? tops.map((v, i) => v + hs[i] / 2) : k.map((_, i) => mix(y0, y1, i / 3));
      }
      items.forEach((e, i) => { e.style.left = (wide ? clamp(x[i] - w / 2, 16, W) : W * .455) + 'px'; e.style.top = tops[i] + 'px'; });
      const gd = dOf(ringPx[2]);
      const side = ringPx.map((r, i) => toView(x[i], y[i], dOf(r)));
      code = { size: gs * 2 * TAN * gd / H, px: gs, side: { c: side, g: toView(gx, gy, gd) }, tilt: side.map((v) => 1.13 + (wide ? 1 : -1) * Math.atan2(v[wide ? 0 : 1], -v[2])), front: wide ? { x: .30, y: (A + bar * .4) / 2 / H, d: 3.95 } : { x: .5, y: (bar + (boxOf(nodes[CODE - 1].li).t - bar) * .52) / H, d: Math.max(3.4, 1.1 / (TAN * W / H) / .92) } };
    }

    /* ================= 捲動 ↔ 停點 ================= */
    const toS = (y) => { let i = 0; while (i < LAST - 1 && y >= at[i + 1]) i++; return i + smoother(.13, .87, clamp((y - at[i]) / segPx[i])); };
    const go = (i, how = 'smooth') => { release(); scrollTo({ top: track.offsetTop + at[clamp(i, 0, LAST)], behavior: how }); };
    let hunt = -1e9, s = 0, moved = -1e9, ptr = [0, 0], cur = [0, 0], shown = -1, locked = -1, linked = null, intro = 0, last = 0, busy = 0, rested = { k: 0, y: 0 }, aim = 0, sheetAt = 0, fd = 3, travel = 0, time = 0, spin = 0, spinV = 0, held = null, tierNow = 1, tail = 0, still0 = 0;
    const spans = [], text = { box: [0, 0, 1, 1], on: 0 };
    listen(window, 'scroll', () => { moved = performance.now(); }, { passive: true });
    listen(window, 'pointermove', (e) => { if (e.pointerType === 'mouse') ptr = [e.clientX / W * 2 - 1, 1 - e.clientY / H * 2]; }, { passive: true });
    // 模糊層只負責淡入淡出，頁面只保留一個主標題。
    const ghost = title.cloneNode(true);
    ghost.removeAttribute('id');
    ghost.classList.add('ghost');
    ghost.setAttribute('aria-hidden', 'true');
    const heading = ghost.querySelector('h1');
    const copy = document.createElement('div');
    copy.className = 'ghost-name';
    copy.textContent = heading.textContent;
    heading.replaceWith(copy);
    title.after(ghost);

    let afT = 0;
    const frameAt = (x, y, z, ms) => { af.style.cssText = `left:${x - z / 2}px;top:${y - z / 2}px;width:${z}px;height:${z}px`; af.classList.remove('on'); void af.offsetWidth; af.classList.add('on'); clearTimeout(afT); afT = setTimeout(() => af.classList.remove('on'), ms); };

    /* 畫面上的手勢：照片區點一下就對焦；牌環可以撥、可以點；手機左右滑換下一格 */
    const near = () => s > CHAIN - .5 && s < CHAIN + 1.6; let touch = null;
    listen(canvas, 'pointerdown', (e) => { if (e.isPrimary) touch = { x: e.clientX, y: e.clientY, px: e.clientX, far: 0, id: e.pointerId, t: e.timeStamp }; });
    listen(window, 'pointermove', (e) => { if (touch?.id !== e.pointerId) { if (!touch && e.pointerType === 'mouse' && near()) canvas.style.cursor = !held && pick(e.clientX, e.clientY) ? 'pointer' : 'grab'; else if (!touch) canvas.style.cursor = ''; return; } const dx = e.clientX - touch.px; touch.px = e.clientX; touch.far = Math.max(touch.far, Math.hypot(e.clientX - touch.x, e.clientY - touch.y)); if (near() && !held && touch.far > 6) { root.classList.add('turning'); spin += dx / W * 2.6; spinV = spinV * .6 + dx / W * 2.6 / Math.max(.008, (e.timeStamp - touch.t) / 1000) * .4; } touch.t = e.timeStamp; });
    listen(window, 'pointerup', (e) => { if (touch?.id !== e.pointerId) return; const { x, y, far } = touch, dx = e.clientX - x; touch = null; root.classList.remove('turning');
      if (near()) { if (far < 9) { if (held) release(); else { const c = pick(x, y); if (c) hold(c); } } return; }
      if (far < 9) { frameAt(x, y, 76, 620); hunt = performance.now(); } else if (e.pointerType !== 'mouse' && Math.abs(dx) > 60 && Math.abs(dx) > 1.6 * Math.abs(e.clientY - y)) go(Math.round(s) - Math.sign(dx)); });
    listen(window, 'pointercancel', (e) => { if (touch?.id === e.pointerId) { touch = null; root.classList.remove('turning'); } });

    /* 對焦環：可以直接拖，也可以點 */
    let drag = null;
    listen(ring, 'pointerdown', (e) => { if (e.isPrimary) drag = { x: e.clientX, y: scrollY, id: e.pointerId, far: 0 }; });
    listen(window, 'pointermove', (e) => { if (!drag || e.pointerId !== drag.id) return; const dx = e.clientX - drag.x; drag.far = Math.max(drag.far, Math.abs(dx)); if (drag.far > 5) { root.classList.add('turning'); const i = clamp(Math.floor(s), 0, LAST - 1); drag.x = e.clientX; drag.y = clamp(drag.y - dx * segPx[i] / sp, 0, track.offsetTop + at[LAST]); scrollTo({ top: drag.y, behavior: 'instant' }); } });
    for (const t of ['pointerup', 'pointercancel']) listen(window, t, (e) => { if (drag?.id === e.pointerId) { setTimeout(() => root.classList.remove('turning')); drag = null; } });
    stops.forEach((b, i) => listen(b, 'click', () => { if (!root.classList.contains('turning')) go(i); }));
    listen(window, 'keydown', (e) => { if (e.key === 'Escape') release(); const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (k && scrollY < track.offsetTop + at[LAST] + H * .5) { e.preventDefault(); go(Math.round(s) + k); } });
    listen($('#again'), 'click', () => go(0));
    links.forEach((a) => { const n = nodes.find((v) => '#' + v.act === a.hash); listen(a, 'click', (e) => { e.preventDefault(); history.replaceState(null, '', a.hash); if (n) go(n.i + 1); else { release(); $('#work').scrollIntoView({ behavior: 'smooth' }); } }); });

    /* 把一張牌拿到面前 */
    let names = null;
    function hold(c) { held = { c, t: 0, want: 1, big: null }; const id = Object.keys(names || {})[c.id % 78]; bitmapFace(c, id); }
    async function bitmapFace(c, id) {
      names ||= (await import(new URL(data.names, location.href).href)).CARDS; id ||= Object.keys(names)[c.id % 78]; if (held?.c !== c) return;
      heldName.textContent = `${names[id].nameZh}　${names[id].nameEn}・${c.id < 78 ? '制服版' : 'CloneX 版'}`; if (held.want) heldName.classList.add('on');
      try { const t = await texture(`${data.faces}${DECKS[c.id < 78 ? 0 : 1]}/${id}.jpg`); if (held?.c === c) held.big = t; else gl.deleteTexture(t.tex); } catch { /* 大圖沒載到就看小圖 */ }
    }
    function release() { if (held) { held.want = 0; heldName.classList.remove('on'); } }
    function pick(x, y) { if (!sheet) return; const o = stage.getBoundingClientRect(); x -= o.left; y -= o.top; return cards.filter((c) => c.px && Math.abs(x - c.px[0]) < c.px[2] && Math.abs(y - c.px[1]) < c.px[3]).sort((a, b) => a.d - b.d)[0]; }
    listen($('#draw'), 'click', () => { if (!sheet) return; spinV += 5.5; const c = cards[Math.floor(Math.random() * cards.length)]; if (held) release(); setTimeout(() => hold(c), 620); });

    /* ================= 每一格 ================= */
    const PX = () => dpr * q;                                    // 網頁上一個像素，等於現在畫幾個點
    const common = () => ({ uTan: tan, uRes: [Math.round(fw * q), Math.round(fh * q)], uPx: H / 900 * PX(), uTime: time, uFd: fd, uA: .2, uTex: 0, uDist: 1, uTexB: 2, uCards: 3, uText: text.box, uTextOn: text.on });
    const bind = (t, d, b) => { gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, d || pix); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, b || pix); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t || pix); };
    const add = () => gl.blendFunc(gl.ONE, gl.ONE), over = () => gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const dots = (set, n, u) => { if (n < 1) return; add(); disc.use({ ...common(), uN: n, uTravel: [travel * .012, 0, travel], ...u }); gl.bindVertexArray(sets[set].vao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, Math.min(sets[set].n, Math.ceil(n))); };
    const px4 = (r) => r.map((v) => v * PX());
    const sway = (r, k = 1) => [r[0] + cur[0] * -7 * k, r[1] + cur[1] * 5 * k, r[2], r[3]];
    const zoom = (r, c, k) => [c[0] + (r[0] - c[0]) * k, c[1] + (r[1] - c[1]) * k, r[2] * k, r[3] * k];
    const amb = (rgb, x = .5, y = .5, w = [.42, .5]) => { gl.disable(gl.BLEND); gl.bindVertexArray(empty); back.use({ uAmb: rgb, uAt: [x, y], uWide: w }); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.enable(gl.BLEND); };
    const flash = () => { const e = (performance.now() - hunt) / 1000; return e < 1.2 ? Math.exp(-5 * e) * Math.sin(15 * e) : 0; };   // 鎖焦時先衝過頭一點再收回

    /* 一張照片從光點裡對焦出來（開場與最後的肖像）；k：0 全散、1 清楚 */
    function focusIn(n, k, rect, u = {}) {
      const rho = mix(-.72, 1.75, k), P = PX(), hp = rect[3] / H * 900, ext = Math.max(rect[0], W - rect[0] - rect[2]) / rect[2] + .08, eh = Math.max(rect[1], H - rect[1] - rect[3]) / rect[3] + .08, ex = Math.max(ext, eh, .1);
      bind(n.tex, n.dist); gl.bindVertexArray(empty); over(); photo.use({ ...common(), uFloor: A * PX(), uRect: px4(rect), uLook: [0, 1, n.tw, n.edge], uRho: rho, uHero: k < 1 ? 1 : 0, uHole: [0, 0, -999, 1], uSolo: 0, uAmp: 0, uFade: 1, ...u }); gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (k >= 1) return; const area = hp * hp * n.asp * (1 + 2 * ex) ** 2, N = sets.focus.n * tierNow, r = 1.5 * 34 ** clamp((-.3 - rho) / .4);
      dots('focus', N * Math.min(1, 2.4 * area / (Math.PI * r * r * N)), { uMode: 0, uN: N, uRect: px4(rect), uExt: ex, uRho: rho, uTexH: n.th, uHp: hp, uArea: area, uGain: 1, ...u });
    }

    /* 光：照片鋪滿螢幕 → 放大到只剩這個畫面 → 從下一張的臉打開光圈穿過去 */
    function light() {
      const hero = nodes[0];
      if (s < 1) { amb(hero.amb.map((v) => v * smooth(.3, 1, s))); const e = hero.eye; focusIn(hero, smooth(.05, .985, s), sway(zoom(hero.rest, [mix(W / 2, e[0], .6), mix(H / 2, e[1], .6)], mix(1.42, 1, smooth(0, 1, s)))), {}); return dust(smooth(.1, .5, s) * (1 - smooth(.6, .96, s))); }
      const i = Math.min(PHOTOS, Math.floor(s)), m = s - i, a = nodes[i - 1], b = nodes[i], P = PX(), scene = !b.photo;
      const goal = scene ? [code.front.x * W, code.front.y * H] : b.eye, reach = scene ? Math.hypot(Math.max(goal[0], W - goal[0]), Math.max(goal[1], H - goal[1])) : b.reach;
      const o = clamp((m - .25) / .68), rad = reach * 1.22 * o ** 1.55, band = H * (.045 + .13 * smooth(0, .55, o)), amp = smooth(0, .1, o) * (1 - smooth(.93, 1, o)), big = mixv(a.rest, a.cover, smoother(0, .46, m));
      const gap = [big[0] + a.exit[0] * big[2], big[1] + a.exit[1] * big[3]], eye = mixv(gap, goal, smooth(.30, .80, m));                       // 從這張照片的空白處打開，一路移到下一張的臉
      const ra = sway(zoom(big, gap, 1 + .55 * clamp((m - .3) / .7) ** 1.4)), look = [(26 * smooth(.32, .95, m)) * H / 900 * P, 1, a.tw, a.edge], f = flash();
      if (scene && o > 0) codeScene(s - CODE, [eye[0] / W, eye[1] / H]);
      bind(a.tex || dark, null, b.tex || dark); gl.bindVertexArray(empty); scene ? over() : gl.disable(gl.BLEND);
      const rb = scene ? [0, 0, 1, 1] : sway(zoom(b.rest, b.eye, mix(.60, 1, 1 - (1 - m) ** 2.6))).map((v, k) => (k < 2 ? v + eye[k] - goal[k] : v));
      if (m <= 0) look[0] = Math.abs(f) * 11 * P;
      photo.use({ ...common(), uFloor: A * PX(), uRect: px4(m > 0 ? ra : zoom(ra, a.eye, 1 + f * .006)), uRectB: px4(rb), uLook: look, uLookB: [40 * (1 - smooth(.34, .97, m)) * H / 900 * P, 1, b.tw || 1, b.edge], uHole: m > 0 ? [eye[0] * P, eye[1] * P, rad * P, band * P] : [0, 0, -999, 1], uHero: 0, uSolo: scene ? 1 : 0, uAmp: amp, uFade: 1 });
      gl.drawArrays(gl.TRIANGLES, 0, 3); gl.enable(gl.BLEND);
      if (o > 0 && o < 1) dots('spark', sets.spark.n * tierNow, { uMode: 1, uHole: [eye[0] * P, eye[1] * P, rad * P, band * P], uReach: reach * P, uRect: px4(ra), uGain: 1.15 * amp });
      if (b.kind === 'ball' && m > .3) { bind(null); dots('ball', sets.ball.n * tierNow, { uMode: 3, uRect: px4(rb), uSpread: (1 - smooth(.42, .97, m)) ** 1.3, uGain: smooth(.3, .6, m) * (1 - smooth(.95, 1, m)) }); }
      dust(Math.sin(Math.PI * clamp(m * 1.05)) ** 1.5 * .9);
    }
    const dust = (k, half = 0) => { if (k > .01) { bind(null); dots('dust', sets.dust.n * tierNow, { uMode: 2, uGain: k, uHalf: half }); } };

    /* 碼：c 是離這一幕多遠（0 開場、1 四步、2 作品、3 實績、4 接到鏈） */
    function codeScene(c, spot) {
      const e = smoother(.02, .92, c), f = spot ? { ...code.front, x: spot[0], y: spot[1] } : code.front, turn = (a) => { const sn = Math.sin(a * e), cs = Math.cos(a * e); return wide ? [[cs, 0, sn], [0, 1, 0], [sn, 0, -cs]] : [[1, 0, 0], [0, cs, -sn], [0, -sn, -cs]]; }, away = 3.4 * (1 - smooth(-.72, 0, c));
      const [E1, E2, flow] = turn(1.22), axes = code.tilt.map(turn);
      const leave = smooth(1.04, 1.7, c), C = [0, 1, 2, 3].map((i) => { const p = mixv(toView(f.x * W, f.y * H, f.d + away + i * 2.15), code.side.c[i], e); return [p[0] - leave * (wide ? 5 : 2.4), p[1] + (wide ? 0 : leave * 2), p[2] + leave * 1.5]; });
      const G = mixv(toView(f.x * W, f.y * H, f.d + 11), code.side.g, e), L = mix(4.4, 3.1, e), P0 = C[0].map((v, k) => v - flow[k] * L), front = mix(1.02, 5.1, smooth(.10, .95, c)), arc = wide ? [0, -1.24, 0] : [-1.0, 0, 0];
      const see = smooth(-.98, -.5, c) * (1 - smooth(1.05, 1.6, c)), field = smooth(1.02, 1.75, c), next = smooth(3.06, 3.9, c);
      amb(mixv(mixv([.010, .016, .042], [.012, .014, .024], field), [.034, .015, .088], next), mix(f.x, .5, e), 1 - f.y, [.55, .7]);
      if (see > .01) {
        fd = mix(f.d + away, -code.side.c[1][2], e); const open = [.80, .70, .58, .50];
        over(); gl.bindVertexArray(empty);
        for (let i = 3; i >= 0; i--) { const d = -C[i][2], o = mix(i ? .2 : .66, open[i], smooth(i + .35, i + 1.05, front)), soft = Math.min(.04, .035 * Math.abs(1 / d - 1 / fd) * d) * (1 - e);
          for (const b of [1, 0]) { iris.use({ ...common(), uC: C[i].map((v, k) => v + axes[i][2][k] * b * .10), uR: axes[i][0], uU: axes[i][1], uPad: .17, uOpen: o, uSoft: soft, uDim: see * clamp(1.5 - d * .055, .35, 1), uBack: b, uHot: i === 2 && front > 3 ? smooth(3, 3.6, front) * (.55 + .45 * Math.sin(time * 2.4)) : 0 }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); } }
        bind(nodes[PHOTOS - 1].tex);
        dots('flow', sets.flow.n * tierNow, { uMode: 4, uPt: [P0, ...C, G].flat(), uE1: E1, uE2: E2, uArc: arc, uFront: front, uMa: code.size ? glyphAt(G) : 0, uGain: see * mix(.72, 1.05, smooth(.1, .5, e)), uA: mix(.11, .05, e) });
      }
      const h = c - (CHAIN - CODE);
      if (c > .4) { bind(nodes[CHAIN - 1].tex); const grow = 1 + 1.6 * field, morph = next > 0; fd = mix(fd, morph ? mix(5, 7, next) : 5, field);
        dots('group', sets.group.n * tierNow, { uMode: 5, uFa: morph ? 1 : 0, uFb: morph ? 2 : 1, uMa: morph ? sea() : glyphAt(mixv(G, [0, 0, G[2]], field), grow), uMb: morph ? orbitAt(h) : sea(), uMix: morph ? next : field, uFill: smooth(.42, 1, c), uPt: [P0, ...C, G].flat(), uFace: pfp(h), uHp: Math.min(1.9, .4 * code.px / grid / (H / 900)), uGain: 1.1, uA: .09, uTravel: [0, 0, time * .22 + c * 2.2] }); }
      if (h > -.8) chainScene(h, true); else dust((1 - see) * .5 + see * mix(.3, .10, e));
    }
    const glyphAt = (g, k = 1) => { const z = code.size * k, r = .16 * Math.sin(time * .35), c = Math.cos(r) * z, n = Math.sin(r) * z; return [c, 0, -n, 0, 0, z, 0, 0, n, 0, z, 0, ...g, 1]; };
    const sea = () => { const t = .10, c = Math.cos(t), n = Math.sin(t); return [1, 0, 0, 0, 0, c, n, 0, 0, -n, c, 0, cur[0] * -.2, -1.0, -.6, 1]; };

    /* 鏈：h 是離這一幕多遠（0 牌環、1 拿牌、2 收進肖像） */
    const orbit = (h) => { const t = smooth(0, 1, h), p = mix(wide ? .40 : .58, wide ? .31 : .50, t) + cur[1] * .05, r = -.12 + cur[0] * .02, k = H / 2 / TAN; let D = mix(7, 6.3, t), x = .20 * tan[0] * D, y = (R / H * .5 - .02) * TAN * D;
      if (!wide) { const room = mix(nodes[CHAIN - 1].top, nodes[CHAIN].top, t) - bar, face = Math.min(room * .40, W * .24); D = .78 * k / face; x = 0; y = (H / 2 - bar - room * .44) * D / k - LIFT; }
      return { cp: Math.cos(p), sp: Math.sin(p), cr: Math.cos(r), sr: Math.sin(r), D, x, y }; };
    const orbitAt = (h) => { const o = orbit(h); return [o.cr, o.sr, 0, 0, -o.sr * o.cp, o.cr * o.cp, o.sp, 0, o.sr * o.sp, -o.cr * o.sp, o.cp, 0, o.x, o.y, -o.D, 1]; };
    const LIFT = .46, pfp = (h) => .78 * smooth(-.55, 0, h) * (1 - smooth(1.05, 1.5, h));
    function some(from, n) { if (!sheet || n < 1) return; over(); gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D_ARRAY, sheet); gl.activeTexture(gl.TEXTURE0); gl.bindVertexArray(cardVao); gl.bindBuffer(gl.ARRAY_BUFFER, cardBuf); for (let i = 0; i < 3; i++) gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 48, from * 48 + i * 16); deck.use({ ...common(), uCell: CELL[0] }); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n); }
    function chainScene(h, nested) {
      const o = orbit(h), m = orbitAt(h), P = PX(), t = held ? smoother(0, 1, held.t) : 0, focus = mix(o.D * mix(.9, wide ? .68 : .78, smooth(.1, .9, h)), 2.5, t), k = H / 2 / TAN, show = smooth(-.55, -.02, h) * (1 - smooth(1.0, 1.45, h)), Ap = .075;
      if (!nested) { const e = 1 - smooth(1.05, 1.8, h); amb([.034 * e, .015 * e, .088 * e], .5 + (wide ? .1 : 0), wide ? .53 : .62, [.36, .5]); }
      fd = focus; const list = [], front = [];
      for (const c of cards) {
        const born = smooth(0, 1, (h + .80 - .42 * c.seed) / .42), gone = smooth(0, 1, (h - 1.02 - .32 * c.seed) / .42), z = born * (1 - gone) * smooth(0, 1.2, time - sheetAt); c.px = null; if (z < .004) continue;
        const r = c.r * (1 + 1.1 * (1 - born)) * (1 - .82 * gone), a = c.a + spin * 1.6 / Math.sqrt(c.r) + time * .075 / Math.sqrt(c.r) + (1 - born) * 1.5 + gone * 2.4, x = r * Math.sin(a), y = .05 * Math.sin(a * 5 + c.r) + (1 - z) * c.up * 1.4, zz = r * Math.cos(a);
        let p = [m[0] * x + m[4] * y + m[8] * zz + m[12], m[1] * x + m[5] * y + m[9] * zz + m[13], m[2] * x + m[6] * y + m[10] * zz + m[14]], yaw = -Math.sin(a) * .62, w = .172 * z, dim = clamp(1.62 - .125 * -p[2], .34, 1.12), roll = -.12;
        if (held?.c === c) { const D = 2.5, hh = Math.min((A - bar) * .80, W * (wide ? .36 : .62) * 1.5) / 2 * D / k, to = toView(wide ? W * .63 : W / 2, bar * .5 + A * .46, D); p = mixv(p, to, t); p[2] += Math.sin(t * Math.PI) * .5; yaw = mix(yaw, cur[0] * .16, t) + Math.sin(t * Math.PI) * 1.1; w = mix(w, hh / 1.5, t); dim = mix(dim, 1, t); roll *= 1 - t; held.at = [p, w]; }
        const d = -p[2]; if (d < .35) continue; c.d = d; const cy = Math.cos(yaw), sy = Math.sin(yaw), cr = Math.cos(roll), sr = Math.sin(roll), pw = w * k / d; c.px = d > 1 ? [W / 2 + p[0] / d * k, H / 2 - p[1] / d * k, pw, pw * 1.5] : null;
        (held?.c === c ? front : list).push([d, p, c.id, [w * cy * cr, w * cy * sr, w * sy], Math.min(46, Ap * Math.abs(1 / d - 1 / focus) * H) * P, [-w * 1.5 * sr, w * 1.5 * cr, 0], dim * (held?.c === c ? 1 : mix(1, .42, t)), c]);
      }
      list.sort((a, b) => b[0] - a[0]);
      const cut = list.findIndex((v) => v[0] < o.D), far = cut < 0 ? list.length : cut, near = list.length - far; list.push(...front);
      if (sheet && list.length) {
        list.forEach((v, i) => { cardData.set(v[1], i * 12); cardData[i * 12 + 3] = v[2]; cardData.set(v[3], i * 12 + 4); cardData[i * 12 + 7] = v[4]; cardData.set(v[5], i * 12 + 8); cardData[i * 12 + 11] = v[6]; });
        gl.bindBuffer(gl.ARRAY_BUFFER, cardBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, cardData, 0, list.length * 12);
      }
      some(0, far);
      const n = nodes[CHAIN - 1], z = pfp(h);
      if (n.tex && z > .01) { bind(n.tex); over(); gl.bindVertexArray(empty); const g = 1 + 1.5 * smooth(1.05, 1.5, h); face.use({ ...common(), uC: [m[12], m[13] + LIFT, m[14]], uR: [z * g, 0, 0], uU: [0, z * g, 0], uPad: 0, uBlur: Ap * Math.abs(1 / o.D - 1 / focus) * H * P * mix(.4, 1, t) + 26 * P * (1 - smooth(-.5, 0, h)), uDim: show * mix(1, .5, t), uRound: 1, uSoft: 1, uTexW: n.tw }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
      some(far, near); if (held) held.slot = front.length ? list.length - 1 : -1;
      dust(.32 * show, 0);
    }

    function heldCard() {
      if (!held?.at || held.slot < 0) return; const keep = text.on; text.on = 0; fd = 2.5; some(held.slot, 1);
      if (held.big && held.t > .97) { const [p, w] = held.at, yaw = cur[0] * .16; bind(held.big.tex); over(); gl.bindVertexArray(empty); face.use({ ...common(), uC: p, uR: [w * Math.cos(yaw), 0, w * Math.sin(yaw)], uU: [0, w * 1.5, 0], uPad: 0, uBlur: 0, uDim: 1, uRound: 0, uSoft: 0, uTexW: held.big.tw }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
      text.on = keep;
    }

    /* 成像：三個宇宙的光收成一張肖像 */
    function final(f) {
      const n = nodes[FINAL - 1], k = smooth(-.68, 0, f) ** 1.35, go3 = smooth(-.92, -.45, f); chainScene(f + (FINAL - CHAIN), false);
      bind(nodes[CHAIN - 1].tex); const at3 = [(n.eye[0] - n.rest[2] * .06) / W * 2 - 1, 1 - (n.eye[1] + n.rest[3] * .12) / H * 2, .34, .8];
      dots('group', sets.group.n * tierNow, { uMode: 5, uFa: 2, uFb: 3, uMa: orbitAt(f + (FINAL - CHAIN)), uMb: orbitAt(0), uMix: go3, uFace: pfp(f + (FINAL - CHAIN)), uFill: 1, uRect: at3, uGain: mix(wide ? 1.1 : .7, 0, smooth(-.35, -.02, f)), uFd: mix(fd, 3.4, go3), uA: .09 });
      if (!n.tex || f < -.72) return; fd = 3; const r = sway(zoom(n.rest, n.eye, mix(1.25, 1, k) + tail * .12)); focusIn(n, f >= -.001 ? 1 : k, r, { uLook: [50 * tail * H / 900 * PX(), 1 - .76 * tail, n.tw, n.edge], uFade: smooth(-.62, -.36, f), uGain: .62 * smooth(-.72, -.5, f) + .38 * smooth(-.4, -.1, f), uPull: 1 - smooth(-.52, -.06, f) });
    }

    function draw() {
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.viewport(0, 0, Math.round(fw * q), Math.round(fh * q)); fd = 3; let bloom = 0;
      if (s < CODE) { light(); bloom = smooth(CODE - .75, CODE, s) * .36; if (s < 1) bloom = 0; }
      else if (s < CHAIN) { codeScene(s - CODE); bloom = .36; }
      else if (s < FINAL - 1) { amb([.034, .015, .088], .5 + (wide ? .1 : 0), wide ? .53 : .62, [.36, .5]); chainScene(s - CHAIN, true); bind(nodes[CHAIN - 1].tex); dots('group', sets.group.n * tierNow, { uMode: 5, uFa: 2, uFb: 2, uMa: orbitAt(s - CHAIN), uMb: orbitAt(s - CHAIN), uMix: 0, uFace: pfp(s - CHAIN), uFill: 1, uGain: held ? mix(1.1, .5, held.t) : 1.1, uA: .09 }); bloom = .32; }
      else { final(s - FINAL); bloom = .32 * (1 - smooth(FINAL - .5, FINAL, s)); }
      heldCard();
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, fw, fh); gl.disable(gl.BLEND); gl.bindVertexArray(empty); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, sceneTex);
      if (bloom > .01) gl.generateMipmap(gl.TEXTURE_2D); else bloom = 0;
      out.use({ uScene: 0, uQ: q, uIn: intro, uBloom: bloom, uSeed: [Math.random() * 99, Math.random() * 99] }); gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    /* 文字與對焦環跟著 s 走 */
    function words(settled) {
      const o = 1 - smooth(.02, .24, s), g = smooth(.02, .14, s) * (1 - smooth(.16, .36, s)), z = `scale(${1 + s * .34})`, busyHand = held ? held.t : 0;
      for (const [e, v] of [[title, o], [ghost, g]]) { e.style.opacity = v; e.style.visibility = v > .01 ? 'visible' : 'hidden'; e.style.transform = z; }
      for (const n of nodes) { const v = (1 - smooth(.08, .30, Math.abs(s - n.i - 1))) * (n.kind === 'chain' || (n.kind === 'deck' && !wide) ? 1 - busyHand : 1) * (n.kind === 'final' ? 1 - smooth(0, .34, tail) : 1); if (v !== n.v) { n.v = v; n.li.style.opacity = v; n.li.style.visibility = v > .01 ? 'visible' : 'hidden'; n.li.style.transform = `translateY(${(s - n.i - 1) * -60}px)`; } }
      strip.style.transform = `translateX(${-(s + .5) * sp}px)`; knurl.style.transform = `translateX(${(-s * sp) % 13}px)`;
      const now = Math.round(s), n = nodes[now - 1]; text.on = n && n.kind !== 'steps' ? Math.max(0, n.v) : 0; if (n) text.box = n.box;
      const here = tail > .5 ? 'work' : nodes.slice(0, now).reverse().find((v) => v.act)?.act;
      if (now !== shown) { const [a, b] = [stops[shown], stops[now]]; if (a) { a.removeAttribute('aria-current'); a.tabIndex = -1; } if (b) { b.setAttribute('aria-current', 'step'); b.tabIndex = 0; } shown = now; }
      if (here !== linked) { linked = here; links.forEach((a) => (a.hash === '#' + here ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'))); }
      ring.style.transform = tail ? `translateY(${smooth(0, .4, tail) * 105}%)` : ''; ring.style.visibility = tail > .4 ? 'hidden' : '';
      if (settled && !tail && now !== locked) { locked = now; if (n?.photo) { hunt = performance.now(); if (n.kind !== 'trio') frameAt(n.eye[0], n.eye[1], clamp(n.rest[3] * .24, 70, 210), 1200); } } else if (!settled && Math.abs(s - now) > .2) locked = -1;
      if (held?.at && held.want) { const [p, w] = held.at, k = H / 2 / TAN / -p[2]; heldName.style.transform = `translate(${W / 2 + p[0] * k}px,${H / 2 - p[1] * k + w * 1.5 * k + 8}px) translateX(-50%)`; }
    }

    /* 量速度：只算畫面在動的時候；跑不動就先降畫質，停下來再回到最清楚 */
    let slow = 0, fast = 0, sum = 0, count = 0, first = 0, capped = false;
    function pace(ms, moving) {
      if (!moving || ms > 250) return; spans.push(ms); if (spans.length > 5000) spans.shift(); if (capped) return; sum += ms; count++;
      if (ms > 20.5) { slow++; fast = 0; } else { fast++; slow = Math.max(0, slow - .34); }
      if (slow > 14) {
        const avg = sum / count; slow = sum = count = 0; first ||= avg;
        if (q > .62) q = Math.max(.6, q - .1); else if (tierNow < .7 && avg > first * .93) { capped = true; q = tierNow = 1; }      // 降到底也沒變快，表示是系統鎖住格數（手機省電模式），畫質還回去
        else if (tierNow > .4) tierNow *= .8;
      }
      if (fast > 420 && q < 1) { fast = 0; q = Math.min(1, q + .05); }
    }

    /* 照片還沒到就停在前一張，到了自己接上；從選單跳很遠時只等目的地那張 */
    const miss = (k) => { const n = nodes[k - 1]; return n && !n.tex && (n.photo || n.kind === 'chain'); };
    function reach(to) {
      const up = to > s, last = up ? Math.ceil(to - .001) : Math.floor(to + .001), step = up ? 1 : -1;
      for (let k = Math.abs(to - s) > 4 ? last : up ? Math.ceil(s + .001) : Math.floor(s - .001); (last - k) * step >= 0; k += step) if (miss(k)) return up ? Math.min(to, k - .93) : Math.max(to, k + .93);
      return to;
    }
    let skip = false, ready = false;
    function tick(now) { if (dead) return; requestAnimationFrame(tick); try { frame(now); } catch (e) { plain(e); } }
    function frame(now) {
      const ms = now - last; last = now; if (document.hidden || !nodes[0].tex) return;
      if (dirty) { dirty = false; relayout(); }
      const dt = Math.min(.05, ms / 1000), y = clamp(scrollY - track.offsetTop, 0, at[LAST]), raw = aim = toS(y), idle = now - moved > 380 && !drag;
      if (idle) rested = { k: Math.round(raw), y };
      let want = idle ? rested.k : y > rested.y ? Math.max(raw, rested.k) : Math.min(raw, rested.k); const before = s;             // 停下來會自動對到最近的一張；再往同方向滑，不會先退回去
      if (!ready) want = reach(want);
      s += (want - s) * (1 - Math.exp(-dt * (idle ? 4.2 : 9))); if (Math.abs(want - s) < 4e-4) s = want;
      time += dt; travel += (s - before) * 3.2 + dt * .02; cur = cur.map((v, k) => v + (ptr[k] - v) * (1 - Math.exp(-dt * 3))); intro = Math.min(1, intro + dt * .9);
      if (!touch || !near()) { spin += spinV * dt; spinV *= Math.exp(-dt * 1.9); } else spinV *= Math.exp(-dt * 6);
      if (held) { if (!near()) release(); held.t = clamp(held.t + (held.want ? 1 : -1) * dt / .9); if (!held.want && held.t <= 0) { if (held.big) gl.deleteTexture(held.big.tex); held = null; } }
      const end = smooth(.08, .95, (scrollY - track.offsetTop - at[LAST]) / H), live = s > CODE - .9 && s < FINAL - .02, moving = Math.abs(s - before) > 6e-5 || end !== tail; tail = end; still0 = moving || tail < 1 ? 0 : still0 + 1;
      if (still0 > 2) return;                                   // 合作區停住後不再重畫，省電
      pace(ms, moving && busy > 6); busy = moving ? busy + 1 : 0;
      if (!moving && !live && now - moved > 3000 && (skip = !skip)) return;
      const keep = q; if (!moving && idle && !live) q = 1; draw(); q = keep; root.classList.add('ready'); words(idle && Math.abs(want - s) < .02);
    }

    function relayout() {                                        // 轉方向或改視窗大小：先記住看到哪，再重排
      if (Math.abs(stage.clientWidth - W) < 1 && Math.abs(stage.clientHeight - H) < 1 && Math.abs(Math.min(H, probe.offsetHeight || H) - svh) < 1) return;
      const past = scrollY - track.offsetTop - at[LAST], k = clamp(Math.round(s), 0, LAST); layout(); scrollTo({ top: track.offsetTop + (past > 1 ? at[LAST] + past : at[k]), behavior: 'instant' });
    }
    let dirty = false; listen(window, 'resize', () => { dirty = true; });
    listen(window, 'pageshow', (e) => { if (e.persisted) { still0 = 0; dirty = true; } });                       // 按上一頁回來
    listen(canvas, 'webglcontextlost', () => plain('顯示卡中斷'));

    window.__story = { get s() { return s; }, get tail() { return tail; }, get q() { return q; }, get tier() { return tierNow; }, get at() { return at; }, get held() { return held; }, get spin() { return spin; }, pick, get cards() { return !!sheet; }, LAST, CODE, CHAIN, FINAL, go, spans, hold: (i) => hold(cards[i]), info: () => { const e = gl.getExtension('WEBGL_debug_renderer_info'); return e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER); } };
    (async () => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      for (let k = 0; k < 400 && getComputedStyle(stage).position !== 'fixed'; k++) await wait(16);      // Safari 會在樣式表套用之前就跑到這裡，先量會量到兩萬多像素高
      if (dead) return; layout();
      const rest = nodes.filter((n) => n.photo || n.kind === 'chain'), first = rest.shift();
      const warm = (v) => { const z = s; s = v; draw(); s = z; if (root.classList.contains('ready')) draw(); still0 = 0; };      // 先偷畫一次，第一次滑到時才不會頓一下；畫完馬上補回訪客正在看的
      const from = nodes.find((n) => n.act && '#' + n.act === location.hash), spot = rest.indexOf(from);
      await Promise.all([prepare(first), spot < 0 ? 0 : prepare(rest.splice(spot, 1)[0])]); if (dead) return;
      if (from) { go(from.i + 1, 'instant'); s = aim = from.i + 1; }
      last = performance.now(); requestAnimationFrame(tick); warm(1);
      const turn = (n) => { const k = n.i + 1; return Math.abs(aim - s) > 4 ? Math.abs(k - aim) : k > s - .01 ? k - s : s - k + 3; };      // 接下來會看到的先載
      while (rest.length) {
        rest.sort((a, b) => turn(a) - turn(b)); rest.slice(0, 3).forEach((n) => n.src.forEach(ahead));
        const n = rest.shift(); await prepare(n); await wait(30); if (dead) return; warm(n.i + 1);
      }
      ready = true; await Promise.race([Promise.all([document.fonts.load('900 100px "Noto Serif TC"', '碼'), document.fonts.ready]).catch(() => {}), wait(5000)]); if (dead) return; glyph(); layout(); warm(CODE); warm(CODE + 1);
      root.classList.add('warm'); await wait(600); root.classList.remove('warm');                // 字型到齊後把每段文字先畫一次
      if (dead) return; await loadCards(); if (dead) return; sheetAt = near() ? time : -9; warm(CHAIN);
      for (let e; (e = gl.getError());) if (e === gl.OUT_OF_MEMORY) throw new Error('顯示記憶體不夠');
      root.classList.add('loaded');
    })().catch((e) => { if (!dead) plain(e); });
  }
}
