# 從既有插畫切出單一人物：SAM（點選要的和不要的）定範圍，ISNet 補毛邊，輸出去背 PNG
# 要加新姿勢才用得到；已經切好的在 fig/。用法：python cutout.py 名字 [名字…]，定義寫在 figs.json
# 座標都是原圖的像素。src＝assets/img/ 底下的圖、box＝裁切範圍、pos／neg＝要的和不要的點、sub／iso／add＝多邊形：去掉／直接信 ISNet／補上
# 模型放在環境變數 SE_COVER_MODELS 指的資料夾，下載網址在 README.md
import sys, os, json, numpy as np, onnxruntime as ort, cv2
from PIL import Image
H=os.path.dirname(os.path.abspath(__file__)); M=os.environ['SE_COVER_MODELS']; ROOT=os.path.join(H,'../../assets/img/')
so=ort.SessionOptions(); so.intra_op_num_threads=6; P=['CPUExecutionProvider']
isn=ort.InferenceSession(M+'/isnet-general-use.onnx',so,providers=P); enc=ort.InferenceSession(M+'/sam_vit_b_01ec64.encoder.onnx',so,providers=P); dec=ort.InferenceSession(M+'/sam_vit_b_01ec64.decoder.quant.onnx',so,providers=P)
def isnet(a):
    b=cv2.resize(a,(1024,1024),interpolation=cv2.INTER_AREA if max(a.shape[:2])>1024 else cv2.INTER_CUBIC).astype(np.float32); b=b/max(b.max(),1e-6)-.5
    p=isn.run(None,{isn.get_inputs()[0].name:b.transpose(2,0,1)[None].astype(np.float32)})[0][0,0]; p=(p-p.min())/(p.max()-p.min()+1e-6)
    return cv2.resize(p,(a.shape[1],a.shape[0]),interpolation=cv2.INTER_CUBIC).clip(0,1)
def sam(a,pos,neg,box=None):
    h,w=a.shape[:2]; k=1024/max(h,w); nh,nw=int(round(h*k)),int(round(w*k)); im=cv2.resize(a,(nw,nh),interpolation=cv2.INTER_CUBIC).astype(np.float32)
    e=enc.run(None,{'input_image':im})[0]; pts=[*pos,*neg]; lab=[1]*len(pos)+[0]*len(neg)
    if box: pts+= [box[:2],box[2:]]; lab+=[2,3]
    else: pts+=[(0,0)]; lab+=[-1]
    mi=np.zeros((1,1,256,256),np.float32); has=np.zeros(1,np.float32); out=None
    for _ in range(3):   # 用上一輪的結果再修兩次，邊緣比較準
        m,iou,low=dec.run(None,{'image_embeddings':e,'point_coords':(np.array(pts,np.float32)*k)[None],'point_labels':np.array(lab,np.float32)[None],'mask_input':mi,'has_mask_input':has,'orig_im_size':np.array([nh,nw],np.float32)})
        mi=low[:,:1].astype(np.float32); has=np.ones(1,np.float32)
    full=cv2.resize(low[0,0],(1024,1024),interpolation=cv2.INTER_CUBIC)[:nh,:nw]   # 低解析遮罩含補邊，先放回 1024 見方再裁
    return cv2.resize(full,(w,h),interpolation=cv2.INTER_CUBIC), float(iou[0,0])
def el(r): return cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1))
def poly(shape,pts):
    m=np.zeros(shape,np.uint8); cv2.fillPoly(m,[np.array(pts,np.int32)],255); return m>0
def cut(d):
    src=np.asarray(Image.open(ROOT+d['src']).convert('RGB')); x0,y0,x1,y1=d['box']; a=src[y0:y1,x0:x1].copy(); off=np.array([x0,y0])
    rel=lambda L:[(x-x0,y-y0) for x,y in L]
    lo,iou=sam(a,rel(d['pos']),rel(d.get('neg',[])),d.get('b') and [d['b'][0]-x0,d['b'][1]-y0,d['b'][2]-x0,d['b'][3]-y0]); hard=lo>0
    for q in d.get('add',[]): hard|=poly(hard.shape,rel(q))
    for q in d.get('sub',[]): hard&=~poly(hard.shape,rel(q))
    iso=isnet(a)
    for q in d.get('iso',[]): hard|=(iso>.5)&poly(hard.shape,rel(q))   # 旁邊只有素底的地方，直接信 ISNet
    for q in d.get('sub',[]): hard&=~poly(hard.shape,rel(q))
    n,lb,st,_=cv2.connectedComponentsWithStats(hard.astype(np.uint8),connectivity=8); keep=np.zeros_like(hard)      # 去掉零星小塊
    for i in range(1,n):
        if st[i,cv2.CC_STAT_AREA]>=d.get('min',900): keep|=lb==i
    n,lb,st,_=cv2.connectedComponentsWithStats((~keep).astype(np.uint8),connectivity=4)                         # 補小洞
    for i in range(1,n):
        if st[i,cv2.CC_STAT_AREA]<d.get('hole',500): keep|=lb==i
    hard=keep; inn=cv2.erode(hard.astype(np.uint8),el(4))>0; out=cv2.dilate(hard.astype(np.uint8),el(4))>0
    soft=cv2.GaussianBlur(cv2.dilate(hard.astype(np.float32),el(1)),(0,0),1.1)
    w=inn.astype(np.float32); rel_i=cv2.GaussianBlur(iso*w,(0,0),7)/(cv2.GaussianBlur(w,(0,0),7)+1e-4)                 # 附近的 ISNet 可不可信
    iso2=np.clip((iso-.12)/.7,0,1); band=np.where(rel_i>.85,np.minimum(iso2,soft),cv2.GaussianBlur(hard.astype(np.float32),(0,0),1.0))
    al=np.where(inn,1,np.where(out,band,0)).astype(np.float32)
    for q in d.get('sub',[]): al[poly(al.shape,rel(q))]=0
    f=a.astype(np.float32); c=(al>.97).astype(np.float32)[...,None]; est=cv2.GaussianBlur(f*c,(0,0),3)/(cv2.GaussianBlur(np.repeat(c,3,2),(0,0),3)+1e-4); f=np.where(al[...,None]<.97,np.where(cv2.GaussianBlur(np.repeat(c,3,2),(0,0),3)>.02,est,f),f)
    ys,xs=np.where(al>.02); yy0,yy1,xx0,xx1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
    rgba=np.dstack([f.clip(0,255),al*255]).astype(np.uint8)[yy0:yy1,xx0:xx1]
    return Image.fromarray(rgba,'RGBA'),(int(x0+xx0),int(y0+yy0)),iou
if __name__=='__main__':
    D=json.load(open(H+'/figs.json',encoding='utf8'))
    for k in sys.argv[1:] or sys.exit('要給名字：'+' '.join(D)):
        im,o,iou=cut(D[k]); im.save(f'{H}/fig/{k}.webp',quality=95,alpha_quality=100,method=6); print(k,im.size,'at',o,'iou %.3f'%iou,flush=True)
