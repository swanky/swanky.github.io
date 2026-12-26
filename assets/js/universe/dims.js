/* 空間維度兩幕：點 → 線 → 面 → 體 → 四維超立方體 → 無限延伸的晶格；以及穿過這個房間的四維球 */
import { FULL_VS, clamp, mix, smooth } from './gl.js';
import { FS, VS, DOT_FS } from './glsl.js';

/* 每一條邊是一個實例：起點格子（4 維整數）＋往哪個方向走。長度 uE.xyzw 從 0 長到 1，就是「掃出一個新方向」 */
const PROJ = `uniform vec4 uE,uR4;uniform mat3 uR3;uniform vec3 uAt;uniform float uFoc,uAsp,uW,uGrid,uCell;
vec3 to3(vec4 p){float c=cos(uR4.x),s=sin(uR4.x);p.xw=vec2(c*p.x-s*p.w,s*p.x+c*p.w);c=cos(uR4.y);s=sin(uR4.y);p.yw=vec2(c*p.y-s*p.w,s*p.y+c*p.w);c=cos(uR4.z);s=sin(uR4.z);p.zw=vec2(c*p.z-s*p.w,s*p.z+c*p.w);return p.xyz*uW/max(uW-p.w,.35);}
vec3 cam(vec4 p,vec3 o){return uR3*(to3(p)+o*uCell)+uAt;}
`;
const EDGE_VS = VS(PROJ + `layout(location=0) in vec4 a;layout(location=1) in vec4 b;layout(location=2) in vec3 cel;uniform float uPx,uGrow,uTime,uGain;uniform vec3 uKx,uKy,uKz,uKw;out vec4 vC;out vec3 vP;out float vL;
void main(){int d=int(b.x+.5);vec4 A=a,B=a;B[d]+=1.;vec4 c=uGrid>.5?vec4(1.):uE;float ghost=b.y;
 // 殘影：往新方向掃的時候，留下一格一格的曝光
 vec4 s=(A*2.-1.)*c,e=(B*2.-1.)*c;if(ghost>=0.){int g=int(b.z+.5);float t=mix(-1.,1.,ghost)*c[g];s[g]=t;e[g]=t;}
 vec3 P=cam(s,cel),Q=cam(e,cel);float near=-.06;vC=vec4(0.);vP=vec3(0.);vL=1.;gl_Position=vec4(2.,2.,0.,1.);if(P.z>near&&Q.z>near)return;if(P.z>near)P=mix(Q,P,(Q.z-near)/(Q.z-P.z));if(Q.z>near)Q=mix(P,Q,(P.z-near)/(P.z-Q.z));
 vec2 p=P.xy/-P.z*uFoc,q=Q.xy/-Q.z*uFoc,D=q-p;float L=length(D);if(L<1e-5&&ghost<0.){D=vec2(1.,0.);L=1e-5;}vec2 u=D/max(L,1e-5),n=vec2(-u.y,u.x);float m=.5*(-P.z-Q.z),w=(uGrid>.5?.040:.075)/m*uFoc+.006;
 vec2 k=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;float along=k.x*.5+.5;vec2 o=mix(p,q,along)+u*k.x*w+n*k.y*w;gl_Position=vec4(o/vec2(uAsp,1.),0.,1.);
 float zz=mix(-P.z,-Q.z,along);vP=vec3(dot(o-p,u)/w,k.y,(uGrid>.5?.040:.075)/zz*uFoc/w);vL=L/w;
 vec3 col=d==0?uKx:d==1?uKy:d==2?uKz:uKw;float len=c[d],age=1.;if(uGrid>.5){float R=length(cel);age=R<.5?1.:smoothstep(R*.9-.9,R*.9+.4,uGrow*10.);}
 float fog=exp(-max(zz-2.2,0.)*(uGrid>.5?.155:.05));if(uGrid>.5)fog*=smoothstep(.10,1.1,zz)*(1.-smoothstep(17.,24.,zz));vC=vec4(col*uGain*age*fog*(ghost>=0.?.085*sin(3.14*ghost)*step(.02,c[int(b.z+.5)]):smoothstep(0.,.02,len+.02*step(float(d),.5))),1.);}`);
const EDGE_FS = VS(`in vec4 vC;in vec3 vP;in float vL;uniform float uTime;out vec4 o;void main(){float x=clamp(vP.x,0.,vL),d=length(vec2(vP.x-x,vP.y));float core=exp(-d*d*150.),tube=exp(-d*d*26.)*.40,glow=exp(-d*4.6)*.13*(1.-smoothstep(.75,1.,d));
 float run=.75+.5*pow(.5+.5*sin(vP.x*.55-uTime*2.2),10.);o=vec4(vC.rgb*(tube*run+glow)+(vC.rgb*.85+dot(vC.rgb,vec3(.33))*.42)*core*run*1.15,0.);}`);
/* 面：像很薄的彩色玻璃，斜看比較亮 */
const FACE_VS = VS(PROJ + `layout(location=0) in vec4 a;layout(location=1) in vec4 b;out vec3 vC;out vec2 vQ;uniform vec3 uKx,uKy,uKz,uKw;uniform float uGain;
void main(){int d=int(b.x+.5),e=int(b.y+.5);vec2 k=vec2(gl_VertexID&1,gl_VertexID>>1);vec4 p=a*2.-1.;p[d]=k.x*2.-1.;p[e]=k.y*2.-1.;p*=uE;vec3 O=vec3(0.),P=cam(p,O);vec4 pd=p,pe=p;pd[d]+=.02;pe[e]+=.02;vec3 n=cross(cam(pd,O)-P,cam(pe,O)-P);float f=1.-abs(dot(normalize(n+1e-9),normalize(P)));
 gl_Position=P.z>-.05?vec4(2.,2.,0.,1.):vec4(P.xy*uFoc/vec2(uAsp,1.),0.,-P.z);vec3 A=d==0?uKx:d==1?uKy:uKz,B=e==1?uKy:e==2?uKz:uKw;vC=(A+B)*.5*(.030+.11*pow(f,3.))*uE[d]*uE[e]*uGain;vQ=k*2.-1.;}`);
const FACE_FS = VS(`in vec3 vC;in vec2 vQ;out vec4 o;void main(){float e=max(abs(vQ.x),abs(vQ.y));o=vec4(vC*(.45+.9*pow(e,6.)+.25*smoothstep(-.2,.0,-abs(vQ.x+vQ.y*.6-.3))),0.);}`);
const NODE_VS = VS(PROJ + `layout(location=0) in vec4 a;layout(location=2) in vec3 cel;uniform float uPx,uGrow,uGain,uTime;out vec4 vC;out float vS;
void main(){vec4 c=uGrid>.5?vec4(1.):uE;vec3 P=cam((a*2.-1.)*c,cel);if(P.z>-.08){gl_Position=vec4(2.,2.,0.,1.);gl_PointSize=1.;return;}gl_Position=vec4(P.xy/-P.z*uFoc/vec2(uAsp,1.),0.,1.);float age=1.;if(uGrid>.5){float R=length(cel);age=R<.5?1.:smoothstep(R*.9-.9,R*.9+.4,uGrow*10.);}
 float s=(uGrid>.5?38.:70.)*uPx/-P.z;gl_PointSize=clamp(s,2.,160.*uPx);vS=1.;vC=vec4(vec3(1.,.93,.82)*uGain*age*exp(-max(-P.z-2.2,0.)*(uGrid>.5?.155:.05))*(uGrid>.5?1.-smoothstep(17.,24.,-P.z):1.),1.);}`);
const NODE_FS = VS(`in vec4 vC;out vec4 o;void main(){vec2 p=gl_PointCoord*2.-1.;float d=dot(p,p);if(d>1.)discard;float f=exp(-d*70.)*2.2+exp(-d*9.)*.16*(1.-d);vec2 q=abs(p);f+=(exp(-q.y*60.)*exp(-q.x*5.)+exp(-q.x*60.)*exp(-q.y*5.))*.35*(1.-d);o=vec4(vC.rgb*f,0.);}`);
const ROOM = FS(`uniform sampler2D uSky;uniform float uDeep,uYaw;uniform vec3 uTint;
void main(){vec2 p=(vUv*2.-1.)*vec2(uAsp,1.);vec3 d=normalize(vec3(p,-1.7));d.xy*=rot(.5);d.yz*=rot(-.9);d.xz*=rot(uYaw+2.2);vec3 c=textureLod(uSky,vec2(.5-atan(d.z,d.x)/TAU,.5-asin(clamp(d.y,-1.,1.))/PI),1.5).rgb*vec3(.55,.72,1.35)*.30+starDust(d,.06)*.55;
 float n=texture(uN3,vec3(p*.33,uTime*.012)).r,m=texture(uN3,vec3(p*.8+3.,uTime*.02)).g;c+=uTint*smoothstep(.45,.85,n)*smoothstep(.3,.8,m)*.10*exp(-dot(p,p)*.45);o=vec4(c*(1.-.6*uDeep),1.);}`);

const KX = [1, .50, .08], KY = [.07, .30, 1], KZ = [.04, .86, .62], KW = [1, .09, .44];
const dims = {
  cost: 1.1,
  async build(env) {
    const { g, low } = env, { gl } = g;
    const [edge, face, node, room, sky] = await Promise.all([g.program('邊', EDGE_VS, EDGE_FS), g.program('面', FACE_VS, FACE_FS), g.program('頂點', NODE_VS, NODE_FS), g.program('房間', FULL_VS, ROOM), env.tex('sky')]);
    const corners = [...Array(16).keys()].map((i) => [i & 1, (i >> 1) & 1, (i >> 2) & 1, (i >> 3) & 1]), one = [], ghosts = [], faces = [], grid = [], dots = [];
    for (const c of corners) for (let d = 0; d < 4; d++) if (!c[d]) { one.push(...c, d, -1, 0, 0); for (let g2 = d + 1; g2 < 4; g2++) if (!c[g2]) for (let k = 1; k < 12; k++) ghosts.push(...c, d, k / 12, g2, 0); }
    for (const c of corners) for (let d = 0; d < 4; d++) for (let e = d + 1; e < 4; e++) if (!c[d] && !c[e]) faces.push(...c, d, e, 0, 0);
    const R = low ? 2 : 3, Z = low ? 5 : 8, inner = corners.flatMap((c) => [0, 1, 2, 3].filter((d) => !c[d] && (d === 3 || !c[3] || !(c[0] + c[1] + c[2]))).map((d) => [...c, d, -1, 0, 0]));
    for (let x = -R; x <= R; x++) for (let y = -R; y <= R; y++) for (let z = -Z; z <= 2; z++) { inner.forEach((e) => grid.push(...e, x, y, z)); corners.forEach((c) => { if (!c[3] || !(c[0] + c[1] + c[2])) dots.push(...c, x, y, z); }); }
    const L = [[0, 4, 0, 1], [1, 4, 4, 1]], M = (a) => g.mesh(new Float32Array(a), 8, L), mOne = M(one), mGhost = M(ghosts), mFace = M(faces), mGrid = g.mesh(new Float32Array(grid), 11, [[0, 4, 0, 1], [1, 4, 4, 1], [2, 3, 8, 1]]), mDot = g.mesh(new Float32Array(dots), 7, [[0, 4, 0], [2, 3, 4]]), mCorner = g.mesh(new Float32Array(corners.flat()), 4, [[0, 4, 0]]);
    return {
      draw(v) {
        const { base, asp, q, t } = v, tall = asp < 1, E = [smooth(.06, .15, q), smooth(.19, .29, q), smooth(.33, .44, q), smooth(.50, .62, q)], lat = smooth(.74, .80, q), dive = smooth(.78, 1, q), four = E[3], calm = smooth(.70, .79, q), turn = (k) => { const a = t * k, n = Math.round(a / (2 * Math.PI)) * 2 * Math.PI; return mix(a, n, calm) * four; }, W4 = 3.1 + .5 * calm * Math.sin(t * .5);
        const free = .62 * E[2] + t * .10 * E[2], yaw = mix(free, .30 + .10 * Math.sin(t * .13) + Math.round((free - .3) / (Math.PI / 2)) * Math.PI / 2, calm) + v.ptr[0] * .5 * E[1], pit = mix(.42 * E[2], .16 + .06 * Math.sin(t * .17), calm) + v.ptr[1] * .35 * E[1], cy = Math.cos(yaw), sy = Math.sin(yaw), cx = Math.cos(pit), sx = Math.sin(pit);
        const u = { uE: E, uR4: [turn(.23), turn(.136), turn(.29), 0], uR3: [cy, sx * sy, -cx * sy, 0, cx, sx, sy, -sx * cy, cx * cy], uAt: [tall ? 0 : mix(asp * .42, 0, lat) * (1 - lat), tall ? .55 * (1 - lat) : 0, mix(mix(-3.3, -4.35, four) * (tall ? 1.36 : 1), 6.2, dive)], uFoc: 1.55, uAsp: asp, uW: W4, uGrid: 0, uCell: 2 * W4 / (W4 - 1), uKx: KX, uKy: KY, uKz: KZ, uKw: KW, uPx: v.px, uTime: t };
        g.bind(0, sky.tex); room.use({ ...base, uSky: 0, uDeep: lat, uYaw: t * .01 + q * .5, uTint: four > .5 ? [.5, .12, .4] : [.10, .22, .60] }); g.tri(); g.add();
        const a = 1 - lat * .999 > .01 ? 1 - lat : 0;
        if (a > 0) { face.use({ ...u, uGain: a * 1.2 }); mFace.quads(); edge.use({ ...u, uGain: a * .85 }); mGhost.quads(); edge.use({ uGain: a * 1.25 }); mOne.quads(); node.use({ ...u, uGain: a * mix(2.4, .55, smooth(.05, .5, q)) }); mCorner.points(); }
        if (lat > 0) { const w = { ...u, uGrid: 1, uGrow: smooth(.74, .92, q) }; edge.use({ ...w, uGain: lat * 1.0 }); mGrid.quads(); node.use({ ...w, uGain: lat * 1.1 }); mDot.points(); }
        g.solid(); return { bloom: .62, spread: .9, streak: .08, exposure: 1.0, vignette: .8, ca: .012 };
      }, free() { [mOne, mGhost, mFace, mGrid, mDot, mCorner].forEach((m) => m.free()); }
    };
  }
};

/* ── 四維球穿過我們的空間：憑空出現一個點，長成一顆球，再縮回去。每個瞬間都是同一顆球的一個截面 ── */
const ORB = FS(`uniform sampler2D uSky;uniform float uQ,uShift,uLift;
vec3 sky(vec3 d,float l){d.xy*=rot(.35);d.yz*=rot(.42);d.xz*=rot(uTime*.01-.35);return min(textureLod(uSky,vec2(.5-atan(d.z,d.x)/TAU,.5-asin(clamp(d.y,-1.,1.))/PI),l).rgb,vec3(1.))*vec3(.62,.80,1.4);}
/* 肥皂膜那樣的薄膜干涉色 */
vec3 film(float c,float th){vec3 ph=TAU*2.*1.35*th*sqrt(1.-(1.-c*c)/1.82)/vec3(.650,.532,.450);return .5-.5*cos(ph);}
const float FY=-1.02;
vec3 ground(vec3 ro,vec3 rd,float R){float t=(FY-ro.y)/min(rd.y,-.004);if(t>60.)return vec3(0.);vec3 P=ro+rd*t;float r=length(P.xz),px=t*.0022;
 // 地上的圈：同一顆球在別的時刻量到的大小
 vec3 c=vec3(0.);for(int i=1;i<7;i++){float w=-1.+float(i)/3.5,s=sqrt(max(1.-w*w,0.));float d=abs(r-s);c+=vec3(.10,.30,1.)*exp(-d*d/(px*px*9.+.00002))*.16;}
 float d=abs(r-R);c+=vec3(1.,.62,.20)*(exp(-d*d/(px*px*14.+.00006))*.9+exp(-d*9.)*.16)*step(.001,R);
 vec2 gr=abs(fract(P.xz*1.25+.5)-.5)/(px*3.2+.002);c+=vec3(.10,.22,.60)*(exp(-gr.x*gr.x*.35)+exp(-gr.y*gr.y*.35))*.22*exp(-r*.42);
 return min(c,vec3(3.))*exp(-t*.16);}
void main(){vec2 p=(vUv*2.-1.)*vec2(uAsp,1.)-vec2(uShift,uLift);vec3 ro=vec3(0.,.30,5.2),rd=normalize(vec3(p.x/2.2,p.y/2.2-.075,-1.));rd.xz*=rot(uPtr.x*.12);ro.xz*=rot(uPtr.x*.12);
 float w=uQ*2.4-1.2,R=sqrt(max(1.-w*w,0.));vec3 c=sky(rd,.5)*.55+starDust(rd,.06)*.8;
 if(rd.y<0.){vec3 f=ground(ro,rd,R);float t=min((FY-ro.y)/min(rd.y,-.004),200.);vec3 P=ro+rd*t,r=reflect(rd,vec3(0.,1.,0.));vec2 n=vec2(vn(P.xz*3.+uTime*.05),vn(P.zx*3.-uTime*.04))-.5;r.xz+=n*.02;r=normalize(r);vec3 rf=sky(r,2.)*.5;float b=dot(P,r),h=b*b-dot(P,P)+R*R;if(b<0.&&h>0.&&R>.01){vec3 Q=P+r*(-b-sqrt(h)),N=Q/R;float nv=sat(-dot(N,r));rf=film(nv,.28+.22*Q.y/R+.06*fbm2(Q.xy*3.))*pow(1.-nv,1.4)*1.0+vec3(.10,.22,.7)*.12;}
  float F=.06+.70*pow(1.-abs(rd.y),6.);c=mix(vec3(.0025,.0035,.009),rf,sat(F*.95+.10))+f;}
 float b=dot(ro,rd),h=b*b-dot(ro,ro)+R*R;
 if(h>0.&&R>.004){float s=sqrt(h);vec3 A=ro+rd*(-b-s),B=ro+rd*(-b+s),N=A/R,M=B/R;float nv=sat(dot(-rd,N));
  float t1=.20+.26*(N.y*.5+.5)+.16*texture(uN3,N*.32+vec3(0.,-uTime*.02,0.)).r+.07*texture(uN3,N*.9+uTime*.015).a,t2=.20+.26*(M.y*.5+.5)+.16*texture(uN3,M*.32+vec3(0.,-uTime*.02,0.)).r;
  float F1=.035+.965*pow(1.-nv,4.2);vec3 r1=reflect(rd,N),r2=reflect(rd,-M);vec3 k1=film(nv,t1),k2=film(nv,t2);
  vec3 env1=sky(r1,1.5)*2.2+vec3(1.,.9,.8)*smoothstep(.90,.96,dot(r1,normalize(vec3(-.5,.75,.4))))*2.6+vec3(1.,.42,.12)*pow(sat(dot(r1,normalize(vec3(-.9,-.15,.2)))),10.)*1.6+vec3(.12,.35,1.)*pow(sat(dot(r1,normalize(vec3(.95,.0,.15)))),8.)*1.6+.05;
  vec3 env2=sky(r2,2.)*1.6+vec3(.12,.35,1.)*pow(sat(dot(r2,normalize(vec3(-.8,.2,-.4)))),8.)*.8+.03;
  vec3 back=c;c=back*(1.-F1*.7)*(.86+.14*k1);c+=k1*env1*(F1*1.5+.10)+k2*env2*(F1*.8+.05);c+=k1*pow(1.-nv,2.6)*.38+vec3(.35,.6,1.)*pow(1.-nv,7.)*.8;}
 float m=length(cross(ro,rd));float on=smoothstep(0.,.35,R);c+=vec3(.20,.42,1.)*exp(-abs(m-R)*7.)*.10*on;c+=mix(vec3(1.),vec3(.5,.7,1.),.4)*exp(-m*m*900.)*4.*(1.-smoothstep(0.,.20,R))*step(abs(w),1.04);c+=vec3(.5,.7,1.)*exp(-m*9.)*.35*(1.-smoothstep(0.,.35,R))*step(abs(w),1.06);
 o=vec4(c,1.);}`);
const orb = {
  cost: .9,
  async build(env) {
    const { g } = env, [p, sky] = await Promise.all([g.program('四維球', FULL_VS, ORB), env.tex('sky')]);
    return { draw(v) { g.bind(0, sky.tex); const tall = v.asp < 1; p.use({ ...v.base, uSky: 0, uQ: smooth(.10, .90, v.q) * .72 + clamp((v.q - .10) / .80) * .28, uShift: tall ? 0 : Math.min(v.asp * .26, .5), uLift: tall ? .22 : .02 }); g.tri(); return { bloom: .5, spread: .85, streak: .10, vignette: .8, ca: .02 }; }, free() {} };
  }
};
export { dims, orb };
