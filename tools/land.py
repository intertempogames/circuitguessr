# land rings in web-mercator 0..1, from the full Natural Earth 10m shapes
import json,numpy as np,math
t=json.load(open('/tmp/atl/package/countries-10m.json'));s,tr=t['transform']['scale'],t['transform']['translate']
arcs=[np.cumsum(np.array(a,float),0)*s+tr for a in t['arcs']]
ring=lambda r:np.concatenate([(arcs[i] if i>=0 else arcs[~i][::-1])[(0 if k==0 else 1):] for k,i in enumerate(r)])
out=[]
for g in t['objects']['countries']['geometries']:
  ps=[g['arcs']] if g['type']=='Polygon' else g.get('arcs',[])
  for p in ps:
    r=ring(p[0]);lat=np.clip(r[:,1],-85,85);out.append(np.stack([(r[:,0]+180)/360,(1-np.arcsinh(np.tan(np.radians(lat)))/math.pi)/2],1))
RINGS=[(r.min(0),r.max(0),r) for r in out]
def mask(x0,y0,w,h,n):
  from PIL import Image,ImageDraw
  im=Image.new('L',(w,h));d=ImageDraw.Draw(im)
  for lo,hi,r in RINGS:
    if hi[0]*n<x0 or lo[0]*n>x0+w or hi[1]*n<y0 or lo[1]*n>y0+h: continue
    q=r*n-[x0,y0];d.polygon([tuple(p) for p in q],fill=255,outline=255)
  return np.asarray(im)>0
