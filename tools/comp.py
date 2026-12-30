import numpy as np,os,math,json,cv2,sys,glob,time
from PIL import Image
from land import mask
from cloud import bmerc
cv2.setNumThreads(1);N=65536;BL=2048;MG=256;R='/tmp/eg/raw/cache/8/';OUT='/tmp/eg/out';C=20037508.342789244
T=[]
for f in glob.glob('t22/*.npz'):
  b=np.load(f)['b'];T.append((f,(b[0]+C)/(2*C)*N,(C-b[1])/(2*C)*N,(b[2]+C)/(2*C)*N,(C-b[3])/(2*C)*N))
U=[]
for f in json.load(open('/tmp/eg/urban.geojson'))['features']:
  g=f['geometry']
  for p in ([g['coordinates']] if g['type']=='Polygon' else g['coordinates']):
    q=np.array(p[0],float)[:,:2];q=np.stack([(q[:,0]+180)/360,(1-np.arcsinh(np.tan(np.radians(np.clip(q[:,1],-85,85))))/math.pi)/2],1)*N;U.append((q.min(0),q.max(0),q))
def towns(X,Y,s):
  from PIL import ImageDraw
  im=Image.new('L',(s,s));d=ImageDraw.Draw(im)
  for lo,hi,q in U:
    if hi[0]<X or lo[0]>X+s or hi[1]<Y or lo[1]>Y+s: continue
    d.polygon([tuple(p) for p in q-[X,Y]],fill=255)
  return cv2.GaussianBlur(np.asarray(im).astype(np.float32)/255,(0,0),1.6)
def low(v,w,s):  # blurred average of v where w, worked out at 1/8 size
  h,k=w.shape;d=(k//8,h//8);a=cv2.resize(w,d,interpolation=cv2.INTER_AREA);b=cv2.resize(v*w[...,None],d,interpolation=cv2.INTER_AREA)
  g=lambda q:cv2.GaussianBlur(q,(0,0),s/8,borderType=cv2.BORDER_REPLICATE);W=g(a);V=g(b)/np.maximum(W,1e-4)[...,None]
  return cv2.resize(V,(k,h),interpolation=cv2.INTER_LINEAR),cv2.resize(W,(k,h),interpolation=cv2.INTER_LINEAR)
st=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def block(x0,y0,size=BL):
  s=size+2*MG;X=x0-MG;Y=y0-MG;L=mask(X,Y,s,s,N)
  if not L.any(): return None
  S=np.zeros((s,s,3),np.uint8);A=np.zeros((s,s),bool)
  def put(rgb,al,px,py):
    a,b=max(0,px),max(0,py);c,d=min(s,px+al.shape[1]),min(s,py+al.shape[0])
    if a>=c or b>=d: return
    q=al[b-py:d-py,a-px:c-px];S[b:d,a:c][q]=rgb[b-py:d-py,a-px:c-px][q];A[b:d,a:c]|=q
  for a in range(X//256,(X+s-1)//256+1):
    for b in range(max(0,Y//256),(Y+s-1)//256+1):
      f=f'{R}{a%256}/{b}.png'
      if os.path.exists(f):
        i=np.asarray(Image.open(f).convert('RGBA'));put(i[...,:3],i[...,3]>0,a*256-X,b*256-Y)
  for f,l,t,r,bt in T:
    if r<X or l>X+s or bt<Y or t>Y+s: continue
    a=np.load(f)['a'].transpose(1,2,0);w,h=round(r-l),round(bt-t)
    if a.shape[:2]!=(h,w): a=cv2.resize(a,(w,h),interpolation=cv2.INTER_AREA)
    al=a.max(2)>0;px,py=round(l)-X,round(t)-Y;u,v=max(0,px),max(0,py);c,d=min(s,px+w),min(s,py+h)
    if u>=c or v>=d: continue
    o=A[v:d,u:c];n=al[v-py:d-py,u-px:c-px];wo=cv2.GaussianBlur(S[v:d,u:c].min(2).astype(np.float32),(0,0),9);wn=cv2.GaussianBlur(a[v-py:d-py,u-px:c-px].min(2).astype(np.float32),(0,0),6)
    use=n&(~o|(wo>wn+18));S[v:d,u:c][use]=a[v-py:d-py,u-px:c-px][use];o|=n
  B=np.clip(bmerc(X,Y,s,s,N),0,255).astype(np.float32)
  Lf=L.astype(np.float32);k=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(25,25));inner=cv2.erode(Lf,k);outer=1-cv2.dilate(Lf,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(45,45)))
  S=S.astype(np.float32);S=255*(S/255)**.72
  ok=(A&L).astype(np.float32);ok=cv2.erode(ok,np.ones((3,3))) if False else ok
  Bl,wi=low(B,inner,40);Bl2,_=low(B,Lf,40);q=st(.02,.12,wi)[...,None];Bl=Bl*q+Bl2*(1-q)
  Sl,wv=low(S,ok,40);lum=lambda v:v@np.array([.3,.59,.11],np.float32)
  gain=np.clip((Bl+12)/(Sl+12),.45,2.2);g1=(lum(Bl)+12)/(lum(Sl)+12);gain=.6*gain+.4*np.clip(g1,.45,2.2)[...,None]
  gain=gain*q+(1-q)
  # white where NASA's cloud-free picture isn't: cloud or winter snow, so use NASA's there
  sm=cv2.GaussianBlur(S.min(2)*ok,(0,0),10)/np.maximum(cv2.GaussianBlur(ok,(0,0),10),1e-3);bm=cv2.GaussianBlur(B.min(2),(0,0),10)
  Sm=S.mean(2);g=lambda q:cv2.GaussianBlur(q,(0,0),10);dev=np.sqrt(np.maximum(g(Sm*Sm)-g(Sm)**2,0))
  cl=st(28,62,sm-bm)*st(98,140,sm)*(1-st(105,140,lum(Bl)))*(1-st(34,52,dev));cl=cv2.GaussianBlur(cl,(0,0),8)
  good=cv2.GaussianBlur(ok,(0,0),1)*0+ok;dist=cv2.distanceTransform(((~A)&L).astype(np.uint8)^1,cv2.DIST_L2,3);fe=st(0,14,dist);we=(ok*fe*(1-cl))[...,None]
  D=S*gain;Dl,_=low(np.clip(D,0,255),ok,40);D=Dl+1.3*(D-Dl)
  # towns and cities: greyer and lighter, so they stand out from the fields
  tw=towns(X,Y,s)[...,None]*.62;gy=lum(D)[...,None]*np.array([1.06,1,.93],np.float32);D=D*(1-tw)+(gy*.8+D*.2+np.clip(150-lum(Dl),14,62)[...,None]*.75)*tw
  land=np.clip(D,0,255)*we+np.where(L[...,None],(B*inner[...,None]+Bl*(1-inner[...,None])),0)*(1-we)
  sea,ws=low(B,outer,26);sb,wb=low(B,outer,90);w=st(.02,.25,ws)[...,None];v=st(.002,.03,wb)[...,None];sea=sea*w+(sb*v+np.array([46,94,146],np.float32)*(1-v))*(1-w)
  flat=np.array([44,94,150],np.float32);sea=sea*.35+flat*.65
  far=cv2.distanceTransform((~L).astype(np.uint8),cv2.DIST_L2,3);w=st(50,190,far)[...,None];sea=sea*(1-w)+B*w
  e=cv2.GaussianBlur(Lf,(0,0),.6)[...,None]
  # carry land colour a little past the coast so the edge blends cleanly
  o=np.where(L[...,None],land,sea);o=np.clip(o,0,255)
  return o[MG:-MG,MG:-MG].astype(np.uint8),cv2.dilate(Lf,k)[MG:-MG,MG:-MG]>0

def job(a):
  bx,by=a;x0,y0=bx*BL,by*BL;r=block(x0,y0)
  if r is None: return []
  im,near=r;done=[]
  im[:, :]=im
  for lv,f in((7,1),(6,2),(5,4)):
    q=im if f==1 else cv2.resize(im,(BL//f,BL//f),interpolation=cv2.INTER_AREA);m=near if f==1 else cv2.resize(near.astype(np.uint8),(BL//f,BL//f),interpolation=cv2.INTER_AREA if 0 else cv2.INTER_NEAREST)>0
    n=BL//f//512
    for i in range(n):
      for j in range(n):
        if not m[j*512:j*512+512,i*512:i*512+512].any(): continue
        X,Yy=x0//f//512+i,y0//f//512+j
        # keep to the parts of the world with places in them
        lat=lambda v:math.degrees(math.atan(math.sinh(math.pi*(1-2*v))))
        if lat((Yy+1)/2**lv)>71.5 or lat(Yy/2**lv)<-55.5: continue
        os.makedirs(f'{OUT}/{lv}/{X}',exist_ok=True);Image.fromarray(q[j*512:j*512+512,i*512:i*512+512]).save(f'{OUT}/{lv}/{X}/{Yy}.webp',quality=52,method=4);done.append((lv,X,Yy))
  return done
if __name__=='__main__':
  from multiprocessing import Pool
  Yv=lambda la:(1-math.asinh(math.tan(math.radians(la)))/math.pi)/2*32
  todo=[(x,y) for y in range(int(Yv(71.5)),int(Yv(-55.5))+1) for x in range(32)];t=time.time()
  with Pool(4,maxtasksperchild=8) as p:
    for k,d in enumerate(p.imap_unordered(job,todo)): print(k,len(todo),len(d),round(time.time()-t),flush=True)
  have={(int(f.split('/')[-2]),int(f.split('/')[-1][:-5])) for f in glob.glob(OUT+'/5/*/*.webp')}
  for X,Y in {(a//2,b//2) for a,b in have}:
    # parts with no sharper tile come from NASA's picture
    o=Image.fromarray(np.clip(bmerc(X*1024,Y*1024,1024,1024,16384),0,255).astype(np.uint8))
    for i in(0,1):
      for j in(0,1):
        if (X*2+i,Y*2+j) in have: o.paste(Image.open(f'{OUT}/5/{X*2+i}/{Y*2+j}.webp'),(i*512,j*512))
    os.makedirs(f'{OUT}/4/{X}',exist_ok=True);o.resize((512,512),Image.BOX).save(f'{OUT}/4/{X}/{Y}.webp',quality=55,method=4)
  print('ALL DONE')
