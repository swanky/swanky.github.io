/* 各幕共用的 GLSL 片段。寫法都避開規格沒定義的情況（pow 不餵負數、smoothstep 換成 ss） */
import { HEAD } from './gl.js';

/* smoothstep 上下界寫反時，規格沒有定義結果，不同顯示卡會不一樣；換成自己的，兩個方向都算得出來 */
const SS = 'float ss(float a,float b,float x){float t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}\n', safe = (s) => s.replaceAll('smoothstep(', 'ss(');
/* 讓 Windows 的編譯器快很多：迴圈從一個永遠是 0 的參數開始，它就不會把每一圈攤開；3D 雜訊只有一層，直接指定層級，迴圈裡才不用算梯度 */
const quick = (s) => s.replace(/for\(int (\w)=0;/g, 'for(int $1=uZ;').replace(/for\(float (\w)=0\.;/g, 'for(float $1=float(uZ);').replaceAll('texture(uN3,', 'N3(');
export const VS = (body) => HEAD + SS + safe(body);

export const LIB = `
#define PI 3.14159265
#define TAU 6.2831853
#define sat(x) clamp(x,0.,1.)
uniform vec2 uRes,uPtr;uniform float uTime,uA,uAsp;uniform sampler3D uN3;uniform int uZ;
vec4 N3(vec3 p){return textureLod(uN3,p,0.);}
#define NORMAL(F,P,H) vec3(0.);for(int k=uZ;k<4;k++){vec3 e=.5773*(2.*vec3(float((k+3)>>1&1),float(k>>1&1),float(k&1))-1.);nn+=e*F(P+e*H);}
float h11(float x){x=fract(x*.1031);x*=x+33.33;x*=x+x;return fract(x);}
float h12(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float h13(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
vec3 h32(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yxz+33.33);return fract((q.xxy+q.yzz)*q.zyx);}
vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
float sq(float x){return x*x;}
/* 交錯梯度雜訊：打散階梯紋，看起來像底片顆粒而不是雪花 */
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h12(i),h12(i+vec2(1,0)),f.x),mix(h12(i+vec2(0,1)),h12(i+vec2(1,1)),f.x),f.y);}
float fbm2(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}
/* 帶導數的 3D 雜訊（表面法線用，貼圖版取導數會有階梯） */
vec4 nd3(vec3 x){vec3 i=floor(x),w=fract(x),u=w*w*w*(w*(w*6.-15.)+10.),du=30.*w*w*(w*(w-2.)+1.);
  float a=h13(i),b=h13(i+vec3(1,0,0)),c=h13(i+vec3(0,1,0)),d=h13(i+vec3(1,1,0)),e=h13(i+vec3(0,0,1)),f=h13(i+vec3(1,0,1)),g=h13(i+vec3(0,1,1)),h=h13(i+vec3(1));
  float k1=b-a,k2=c-a,k3=e-a,k4=a-b-c+d,k5=a-c-e+g,k6=a-b-e+f,k7=-a+b+c-d+e-f-g+h;
  return vec4(-1.+2.*(a+k1*u.x+k2*u.y+k3*u.z+k4*u.x*u.y+k5*u.y*u.z+k6*u.z*u.x+k7*u.x*u.y*u.z),2.*du*vec3(k1+k4*u.y+k6*u.z+k7*u.y*u.z,k2+k5*u.z+k4*u.x+k7*u.z*u.x,k3+k6*u.x+k5*u.y+k7*u.x*u.y));}
/* 黑體顏色（線性光，亮度約 1）：溫度愈高愈藍 */
vec3 kelvin(float T){vec3 l=vec3(.610,.549,.465),b=pow(vec3(.55)/l,vec3(5.))/(exp(14.388/(l*T*1e-3))-1.);return b/max(b.g,1e-9);}
/* 銀河與星點底圖（程式畫的，備用） */
vec3 starDust(vec3 d,float dens){vec3 c=vec3(0.);for(int k=0;k<3;k++){float s=90.*pow(1.9,float(k));vec3 p=d*s,i=floor(p),f=fract(p)-.5;vec3 r=h33(i+float(k)*31.);if(r.x<dens){float m=pow(r.y,9.)*3.5+.10,q=length(f-(r.zxy-.5)*.5);c+=m*mix(vec3(1.,.72,.45),vec3(.62,.78,1.),r.z)*exp(-q*q*(190.-40.*float(k)));}}return c;}
`;

export const FS = (body, extra = '') => HEAD + SS + quick(safe(LIB + extra + 'in vec2 vUv;out vec4 o;\n' + body));

/* 光點：頂點著色器算位置與大小，片段著色器畫成柔邊圓點；大的點是鏡頭散景，有亮邊 */
export const DOT_FS = VS(`in vec4 vC;in float vS;out vec4 o;void main(){vec2 p=gl_PointCoord*2.-1.;float d=dot(p,p);if(d>1.)discard;
  float g=exp(-d*4.5)*(1.-d),disc=(1.-smoothstep(.80,1.,d))*(.62+.55*smoothstep(.45,.9,d));o=vec4(vC.rgb*mix(g*1.35,disc*.5,smoothstep(9.,22.,vS)),0.);}`);
