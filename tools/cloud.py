import numpy as np,os,mgrs,math,json,cv2
from PIL import Image
from land import mask
Image.MAX_IMAGE_PIXELS=None
n=256*64//4;big=np.zeros((n,n,4),np.uint8);R='/tmp/eg/raw/cache/6/'
for a in os.listdir(R):
  if a.isdigit():
    for f in os.listdir(R+a):
      if f.endswith('.png') and not f.startswith('.'):
        b=int(f[:-4]);big[b*64:b*64+64,int(a)*64:int(a)*64+64]=np.asarray(Image.open(R+a+'/'+f).convert('RGBA').resize((64,64),Image.BOX))
bm=np.asarray(Image.open('/home/user/circuitguessr/images/earth.webp').convert('RGB'))
def bmerc(x0,y0,w,h,n):
  v=(np.arange(y0,y0+h)+.5)/n;lat=np.degrees(np.arctan(np.sinh(np.pi*(1-2*v))));u=(np.arange(x0,x0+w)+.5)/n
  mx,my=np.meshgrid((u*4096-.5).astype(np.float32),((90-lat)/180*2048-.5).astype(np.float32))
  return cv2.remap(bm,mx,my,cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
if __name__=='__main__':
  B=bmerc(0,0,n,n,n);M=mask(0,0,n,n,n);S=big[...,:3].min(2).astype(int);W=(S>105)&(S-B.min(2).astype(int)>55)&(big[...,3]>200)&M
  Y=lambda la:int((1-math.asinh(math.tan(math.radians(la)))/math.pi)/2*n);W[:Y(72)]=0;W[Y(-56):]=0
  print('white share',W.sum()/M[Y(72):Y(-56)].sum());m=mgrs.MGRS();c={}
  for y,x in zip(*np.nonzero(W)):
    if (x+y)%2: continue
    k=m.toMGRS(math.degrees(math.atan(math.sinh(math.pi*(1-2*(y+.5)/n)))),(x+.5)/n*360-180,MGRSPrecision=0);c[k]=c.get(k,0)+1
  k=[a for a,v in c.items() if v>=12];print(len(c),len(k));json.dump(sorted(set(k)|set(json.load(open('gaps.json')))),open('want.json','w'))
