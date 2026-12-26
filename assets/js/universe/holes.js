/* 兩個黑洞互繞、合併，時空漣漪往外傳。光線在強重力旁邊會轉彎，所以看得到盤子的背面 */
import { FULL_VS, clamp, mix, smooth } from './gl.js';
import { FS } from './glsl.js';

const HOLES = FS(`uniform sampler2D uSky;uniform vec3 uB1,uB2,uRo;uniform vec4 uS;uniform vec2 uOff;uniform mat3 uCam;uniform float uFoc,uWave,uPh,uSep,uBurst,uSteps;
/* uS：兩個黑洞的史瓦西半徑、合併進度、漣漪強度 */
vec3 sky(vec3 d){d.xy*=rot(.62);d.yz*=rot(-.55);d.xz*=rot(uTime*.004+.55);vec3 c=textureLod(uSky,vec2(.5-atan(d.z,d.x)/TAU,.5-asin(clamp(d.y,-1.,1.))/PI),.6).rgb;float g=dot(c,vec3(.3,.5,.2));return mix(vec3(g),c,.85)*mix(vec3(.60,.80,1.7),vec3(1.05,.88,.95),smoothstep(.02,.45,g))*.85+starDust(d,.07)*1.1;}
/* 吸積盤：愈裡面愈熱、轉得愈快；朝我們轉來的那側比較亮 */
vec4 disc(vec3 P,vec3 v,float rs,float spin,vec3 cool,vec3 hot,float R1){float r=length(P.xz)/rs;if(r<2.1||r>R1)return vec4(0.);float a=atan(P.z,P.x),w=spin*uTime*6.5*pow(r,-1.5);
 float lr=log(r)*3.;vec2 c1=vec2(cos(a-w),sin(a-w));float n=texture(uN3,vec3(c1*.55*(.5+.14*r),lr*.55)).r,n2=texture(uN3,vec3(c1*1.5*(.5+.14*r),lr*1.9+.3)).a,st=.5+.5*sin(lr*9.+n*9.);
 float den=smoothstep(2.1,2.9,r)*(1.-smoothstep(R1*.45,R1,r))*(.28+1.25*smoothstep(.34,.72,n))*(.55+.75*n2)*(.70+.45*st);vec3 vel=normalize(vec3(-P.z,0.,P.x))*spin*min(.62,.95/sqrt(r));float dop=1./max(1.-dot(vel,-v),.2);dop=pow(min(dop,1.9),2.);
 float heat=pow(2.6/r,1.35);vec3 k=mix(cool,hot,sat(heat*.9*dop*.65));k=mix(k,vec3(1.,.95,.88),smoothstep(1.1,2.9,heat*dop)*.8);return vec4(k*den*dop*(.26+1.5*heat*heat),sat(den*1.15));}
void main(){vec2 p=(vUv*2.-1.)*vec2(uAsp,1.)-uOff;vec3 rd=uCam*normalize(vec3(p/uFoc,-1.)),ro=uRo;
 vec3 P=ro,v=rd;vec3 c=vec3(0.);float T=1.;float r0=length(ro);
 // 先直走到黑洞附近再開始算彎曲
 {float b=dot(ro,rd),h=b*b-dot(ro,ro)+196.;if(h>0.)P+=rd*max(-b-sqrt(h),0.);}
 P+=v*.25*ign(gl_FragCoord.xy);bool dead=false;
 for(float i=0.;i<uSteps;i++){vec3 a=P-uB1,b=P-uB2;float la=length(a),lb=length(b);if(la<uS.x*1.01||(uS.y>0.&&lb<uS.y*1.01)){dead=true;break;}
  float dt=clamp(.16*min(la-uS.x*.55,uS.y>0.?lb-uS.y*.55:99.),.018,.75);vec3 ca=cross(a,v),cb=cross(b,v);vec3 g=-1.5*uS.x*dot(ca,ca)*a/pow(la,5.)-1.5*uS.y*dot(cb,cb)*b/max(pow(lb,5.),1e-4);
  vec3 v2=normalize(v+g*dt),N=P+v2*dt;
  // 穿過各自的盤面
  if(P.y*N.y<0.){float f=P.y/(P.y-N.y);vec3 X=mix(P,N,f);vec4 d=vec4(0.);vec3 x1=X-uB1,x2=X-uB2;float R1=mix(clamp(uSep*.40/uS.x,3.,7.5),11.,uS.z),R2=clamp(uSep*.40/max(uS.y,.01),3.,7.5);
   d=disc(x1,v2,uS.x,1.,vec3(1.,.20,.030),vec3(1.,.66,.26),R1);if(uS.y>0.){vec4 e=disc(x2,v2,uS.y,1.,vec3(.045,.13,1.),vec3(.36,.66,1.),R2);d.rgb+=e.rgb;d.a=max(d.a,e.a);}
   // 外面那一圈共同的氣體，被兩個黑洞攪出旋臂
   float r=length(X.xz),ang=atan(X.z,X.x);if(r>uSep*.55&&r<15.){float sp=ang-uPh+log(r/max(uSep,.5))*2.1,arm=pow(.5+.5*cos(2.*sp),3.),n=texture(uN3,vec3(X.xz*.085*rot(-uTime*.10),.4)).r,n2=texture(uN3,vec3(X.xz*.24*rot(-uTime*.16),.7)).a;float e=smoothstep(uSep*.55,uSep*.85+.6,r)*(1.-smoothstep(6.,14.5,r))*(.10+1.*arm)*smoothstep(.30,.72,n)*(.5+n2)*(1.-uS.z*.55);
    float wv=sin(2.*ang-uWave+r*1.15);e*=1.+.55*wv*uS.w;d.rgb+=mix(vec3(.75,.10,.22),vec3(1.,.42,.12),smoothstep(12.,3.,r))*e*.55;d.a=max(d.a,e*.35);}
   c+=T*d.rgb;T*=1.-d.a*.86;}
  // 貼著事件視界外緣的光
  c+=T*(vec3(1.,.52,.18)*.010/(.02+sq(la/uS.x-1.5)*9.)*uS.x+vec3(.25,.5,1.)*.010/(.02+sq(lb/max(uS.y,.01)-1.5)*9.)*uS.y)*dt*.05;
  P=N;v=v2;if(dot(P,v)>0.&&dot(P,P)>196.)break;if(T<.02)break;}
 if(!dead){
  // 漣漪：合併時最強，一圈一圈往外推，背後的星星跟著擠一下、拉一下
  vec2 s=p/uFoc;float R=length(s)*r0,ph=atan(s.y,s.x);float wv=sin(R*2.1-uWave*1.6+2.*ph)*exp(-R*.07)*smoothstep(1.2,3.,R)*uS.w;v=normalize(v+uCam*vec3(s*wv*.10,0.)/max(length(s),.05)*.6);vec3 k=sky(v);k*=1.+wv*.9;c+=T*(k+vec3(.10,.24,.9)*max(wv,0.)*max(wv,0.)*.16*exp(-R*.10));}
 vec2 s=p;c+=vec3(1.,.90,.78)*uBurst*(exp(-dot(s,s)*7.)*4.+exp(-length(s)*3.)*.6);o=vec4(min(c,vec3(40.)),1.);}`);

const holes = {
  cost: .62,
  async build(env) {
    const { g, low } = env, [p, sky] = await Promise.all([g.program('黑洞', FULL_VS, HOLES), env.tex('sky')]); let ph = 0, wave = 0;
    return {
      draw(v) {
        const { base, asp, q, t } = v, tall = asp < 1, merge = smooth(.70, .78, q), sep = mix(8.6, 1.5, clamp((q - .05) / .68) ** 1.35) * (1 - merge), w = .55 * Math.pow(Math.max(sep, 1.4) / 8.6, -1.5) * .62;
        // 靠得愈近繞得愈快；相位用累積的，捲動時才不會亂跳
        if (v.steps !== undefined || !v.dt) { ph = t * .34 + q * 9; wave = t * 2.4; } else { ph += v.dt * Math.min(w, 3.4); wave += v.dt * 3.2; }
        const x = Math.cos(ph) * sep * .5, z = Math.sin(ph) * sep * .5, m1 = mix(.86, 1.28, merge), m2 = mix(.74, 0, merge);
        const dist = mix(17.5, 12.5, smooth(.1, .85, q)) * (tall ? 1.45 : 1), el = mix(.30, .17, smooth(.2, .8, q)) - v.ptr[1] * .12, az = .5 + q * .9 + v.ptr[0] * .25 + t * .01, ro = [Math.sin(az) * Math.cos(el) * dist, Math.sin(el) * dist, Math.cos(az) * Math.cos(el) * dist];
        const f = ro.map((n) => n / dist), len = Math.hypot(f[2], f[0]), r = [f[2] / len, 0, -f[0] / len], u = [f[1] * r[2], f[2] * r[0] - f[0] * r[2], -f[1] * r[0]], roll = .16, cr = Math.cos(roll), sr = Math.sin(roll), R = r.map((n, i) => n * cr + u[i] * sr), U = u.map((n, i) => n * cr - r[i] * sr);
        const burst = smooth(.70, .765, q) * (1 - smooth(.765, .86, q)); g.bind(0, sky.tex);
        p.use({ ...base, uSky: 0, uB1: [x, 0, z], uB2: [-x, 0, -z], uRo: ro, uS: [m1, m2 < .05 ? 0 : m2, merge, mix(.10, 1, smooth(.45, .80, q)) * (1 - .35 * smooth(.9, 1, q))], uOff: tall ? [0, .30] : [Math.min(asp * .20, .38), .04], uCam: [...R, ...U, ...f], uFoc: 1.9, uWave: wave, uPh: ph, uSep: Math.max(sep, .1), uBurst: burst * .7, uSteps: low ? 90 : 150 }); g.tri();
        return { bloom: .52, spread: .88, streak: .22, exposure: 1.0, vignette: .75, ca: .03 };
      }, free() {}
    };
  }
};
export { holes };
