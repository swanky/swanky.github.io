/* 一大群會翻轉的東西：金幣（6,340 枚，還有從手掌掉下來的那一道）與紙（128,515 張，手機畫得少一點）。
   每一個的位置都由進度直接算出來，往回捲也會照原路回去 */
import { seeded } from '../../universe/gl.js';
import { FS, VS } from '../../universe/glsl.js';
import { corners } from './quad.js';

const CAM = `uniform sampler2D uDep;uniform vec4 uView,uCamP;uniform vec2 uVp;uniform float uTime,uQ,uN;
#define sat(x) clamp(x,0.,1.)
/* 把中心 P、兩個方向 X、Y（以圖高為單位）放到畫面上 */
vec4 put(vec3 P,vec2 o){vec2 s=uCamP.xy+(P.xy-uVp)*uCamP.z,u=P.xy+s*(P.z-uCamP.w)+o*vec2(1./1.5,1.);vec2 c=(u-uView.xy)/uView.zw*2.;return vec4(c.x,-c.y,0.,1.);}
layout(location=7) in vec2 aK;vec2 corner(){return aK*2.-1.;}
void tumble(float a,float b,out vec3 X,out vec3 Y,out vec3 N){N=vec3(sin(a)*cos(b),sin(a)*sin(b),cos(a));X=normalize(cross(N,vec3(.13,.99,.05)));Y=cross(N,X);}
`;
const sorted = (n, seed) => { const R = seeded(seed), z = Float32Array.from({ length: n }, R).sort(), A = new Float32Array(n * 4); for (let i = 0; i < n; i++) { A[i * 4] = R(); A[i * 4 + 1] = R(); A[i * 4 + 2] = z[i]; A[i * 4 + 3] = R(); } return A; };

/* 一枚金幣的樣子：邊框、浮雕、反光；vIce＝1 是凍住的藍色 */
const COIN = () => FS(`in vec2 vP;in vec3 vX,vY,vN;in float vIce,vDim;void main(){float r=length(vP),w=fwidth(r);float al=1.-smoothstep(1.-w*1.4,1.,r);if(al<.01)discard;
 vec3 n=normalize(vN);if(n.z<0.)n=-n;float rim=smoothstep(.70,.80,r),em=smoothstep(.10,.0,abs(length(vP-vec2(0.,.06))-.34))*.5;vec2 q=vP/max(r,1e-3);vec3 m=normalize(n+(vX*q.x+vY*q.y)*(rim*.55-.18*smoothstep(.62,.72,r)*(1.-rim)+em*.5));
 float k=sat(dot(m,normalize(vec3(.55,.50,.66)))),b=sat(dot(m,normalize(vec3(-.7,.35,.6)))),sp=pow(sat(dot(m,normalize(vec3(.45,.40,.80)))),40.);
 vec3 rf=reflect(vec3(0.,0.,-1.),m);float env=smoothstep(.05,.9,rf.y*.6+rf.x*.35+.25)*.9+pow(sat(1.-abs(rf.y-.25)*3.),3.)*1.1,sky=sat(-rf.x*.8+.1);
 vec3 gold=vec3(1.,.50,.085)*(.045+.50*k+.62*env)+vec3(.10,.17,.42)*sky*.30*step(vDim,1.)+vec3(1.,.80,.42)*sp*2.6,cold=vec3(.10,.34,.95)*(.10+.42*k+.60*env)+vec3(.35,.70,1.)*sky*.25+vec3(.80,.95,1.)*sp*3.;
 vec3 c=mix(gold,cold,vIce)*(1.-.45*smoothstep(.66,.70,r)*(1.-rim))*vDim;o=vec4(c*al,al);}`);

export async function coinFlock(env) {
  const { g } = env, N = 6340, ICE = 2850;
  const p = await g.program('金幣', VS(CAM + `layout(location=0) in vec4 a;layout(location=1) in float b;uniform float uFly,uFade;out vec2 vP;out vec3 vX,vY,vN;out float vIce,vDim;
vec3 road(float k){vec3 a=vec3(.715,.40,.42),b=vec3(.60,.18,.16),c=vec3(.40,.15,.14),d=vec3(.20,.20,.80),e=vec3(-.34,.10,1.25);a=mix(a,b,k);b=mix(b,c,k);c=mix(c,d,k);d=mix(d,e,k);a=mix(a,b,k);b=mix(b,c,k);c=mix(c,d,k);a=mix(a,b,k);b=mix(b,c,k);return mix(a,b,k);}
void main(){float born=.03+.46*a.x,s=(uFly-born)/(.36+.16*a.y),will=step(b,${(ICE / N).toFixed(5)}),stop=.30+.46*a.w,k=will>.5?min(s,stop):s,ice=will*smoothstep(stop,stop+.10,s);
 if(s<=0.||k>=1.||(will>.5&&uFade<=.001)){gl_Position=vec4(2.,2.,0.,1.);return;}
 vec3 P=road(k);float r=mix(.010,.23,pow(sat(k*1.35),.9))*pow(fract(a.y*7.13),.75),f=a.w*6.2832*3.+k*5.+a.z*3.;P+=vec3(cos(f)*r/1.05,sin(f)*r*.95,(a.z-.5)*mix(.02,.62,smoothstep(.55,1.,k)));P.xy+=.004*vec2(sin(uTime*.7+a.x*30.),cos(uTime*.6+a.y*30.))*ice;
 float S=.0068*(.75+.5*a.y)*(.55+1.0*sat(P.z))*smoothstep(0.,.10,k)*(will>.5?uFade:1.);
 float spin=a.x*40.+k*34.*(.4+a.w)+.9*sin(uTime*1.3+a.y*20.)*(1.-ice);tumble(spin,a.w*6.28+k*6.,vX,vY,vN);vP=corner();vIce=ice;vDim=1.;
 float oc=P.z>1.?1.:step(textureLod(uDep,clamp(P.xy,.001,.999),0.).r,P.z+.02);gl_Position=oc<.5?vec4(2.,2.,0.,1.):put(P,(vX.xy*vP.x+vY.xy*vP.y)*S);}`),
  COIN());
  const A = sorted(N, 21), D = new Float32Array(N * 5), R = seeded(77), ids = Array.from({ length: N }, (_, i) => i); for (let i = N - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
  for (let i = 0; i < N; i++) { D.set(A.subarray(i * 4, i * 4 + 4), i * 5); D[i * 5 + 4] = (ids[i] + .5) / N; }
  const m = corners(g, g.mesh(D, 5, [[0, 4, 0, 1], [1, 1, 4, 1]]));
  return { count: N, ice: ICE, draw(v, { cam, my }) { g.over(); p.use({ ...v.base, ...cam, uDep: 1, uTime: v.t, uQ: v.q, ...my }); m.quads(); g.solid(); }, free() { m.free(); } };
}

export async function paperFlock(env) {
  const { g } = env, N = env.low ? 26000 : 128515;
  const p = await g.program('紙', VS(CAM + `layout(location=0) in vec4 a;uniform float uSnow,uTall;out vec2 vP;out vec3 vN,vL;out float vFar;
void main(){float id=float(gl_InstanceID)/uN,show=uSnow*1.02+.0045-fract(id*977.7+a.x);if(show<=0.){gl_Position=vec4(2.,2.,0.,1.);return;}
 float z=a.z,near=pow(z,70.),v=(.05+.05*a.w)*(.5+z*.5+near*1.6),y=fract(a.y+uTime*v),x=fract(a.x+.03*sin(uTime*(.5+a.w)+a.y*40.)*(.3+near)+uTime*.012*(a.w-.35));
 vec3 P=vec3(uView.xy+(vec2(x,y*1.06-.03)-.5)*uView.zw,mix(.18,1.3,z*z));vec2 w=(P.xy-vec2(.735,.66))*vec2(1.5,1.);float wl=length(w);P.xy+=w/max(wl,1e-3)*(sqrt(wl*wl+.022)-wl)*vec2(1./1.5,1.);float S=(.00080+.0010*z*z+.0030*pow(z,16.)+.019*near)*uView.w*smoothstep(0.,.02,show);
 vec3 X,Y;tumble(a.x*40.+uTime*(.7+1.6*a.w),a.y*40.+uTime*.5,X,Y,vN);vP=corner();vec2 o=(X.xy*vP.x*.72+Y.xy*vP.y)*S;
 vec2 l=(P.xy-vec2(.665,.64))*vec2(1.5,1.);vL=vec3(1.,.60,.24)*.020/(dot(l,l)+.020)*(1.-near);vFar=z;
 float oc=P.z>1.?1.:step(textureLod(uDep,clamp(P.xy,.001,.999),0.).r,P.z+.02);gl_Position=oc<.5?vec4(2.,2.,0.,1.):put(P,o);}`),
  FS(`in vec2 vP;in vec3 vN,vL;in float vFar;void main(){vec3 n=vN;if(n.z<0.)n=-n;float k=.30+.70*pow(n.z,.8),b=sat(dot(n,normalize(vec3(-.5,.6,.5))));
 vec3 c=mix(vec3(.030,.055,.17),mix(vec3(.11,.17,.40),vec3(.60,.67,.88),pow(vFar,40.)),vFar*vFar)*(k*.45+b*.70)+vL*.75*(.3+.7*n.z)*(.3+.7*vFar);float w=fwidth(vP.y);if(w<.12){float y=(vP.y*.5+.5)*13.,ln=step(.62,fract(y))*step(1.,y)*step(y,12.)*step(abs(vP.x),.74)*step(vP.x,-.74+1.5*fract(floor(y)*.377+.35));c*=1.-.30*ln*smoothstep(.12,.05,w);}o=vec4(c,1.);}`));
  const m = corners(g, g.mesh(sorted(N, 5), 4, [[0, 4, 0, 1]]));
  return { count: N, draw(v, { cam, my }) { g.solid(); p.use({ ...v.base, ...cam, uDep: 1, uTime: v.t, uQ: v.q, uN: N, uTall: v.asp < 1 ? 1 : 0, ...my }); m.quads(); }, free() { m.free(); } };
}
