import base64,json,os,sys
src=sys.argv[1];o=[];c=0
for lv in range(4,8):
  n=2**lv;b=bytearray(n*n//8)
  for X in os.listdir(f'{src}/{lv}') if os.path.isdir(f'{src}/{lv}') else []:
    for f in os.listdir(f'{src}/{lv}/{X}'):
      k=int(f[:-5])*n+int(X);b[k>>3]|=1<<(k&7);c+=1
  o.append(base64.b64encode(bytes(b)).decode())
json.dump(o,open(src+'/index.json','w'),separators=(',',':'));print(c,os.path.getsize(src+'/index.json'))
