import json,rasterio,numpy as np,os,time
from concurrent.futures import ThreadPoolExecutor
os.makedirs('t22',exist_ok=True);W=json.load(open('want.json'));t0=time.time()
def g(k):
  o=f't22/{k}.npz'
  if os.path.exists(o) or time.time()-t0>100: return 0
  try:
    with rasterio.Env(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR',GDAL_HTTP_MAX_RETRY=2,GDAL_HTTP_TIMEOUT=20):
      with rasterio.open(f'https://s3.us-west-2.amazonaws.com/us-west-2.opendata.source.coop/earthgenome/sentinel2-temporal-mosaics/{k}_2022-01-01_2023-01-01/TCI.tif') as d:
        h,w=round(d.height/64),round(d.width/64);a=d.read(out_shape=(3,h,w));T=d.transform
        np.savez(o,a=a,b=[T.c,T.f,T.c+T.a*d.width,T.f+T.e*d.height]);return 1
  except Exception as e: return -1
with ThreadPoolExecutor(48) as p: r=list(p.map(g,W))
print(len(W),r.count(1),r.count(-1),r.count(0),round(time.time()-t0))
