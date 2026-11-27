import fitz,os,hashlib,sys
ROOT='C:/Claude/patologia'
import glob
for f,tag in [(g,'A'+g.split('ERA ')[1][0]) for g in sorted(glob.glob(ROOT+'/APUNTES CATEDRA/*.pdf'))]:
    d=fitz.open(f); out=f'{ROOT}/_extract/{tag}'; os.makedirs(out,exist_ok=True); seen=set(); n=0
    for i,p in enumerate(d,1):
        for k,img in enumerate(p.get_images(full=True),1):
            try: pix=d.extract_image(img[0])
            except Exception: continue
            b=pix['image']; h=hashlib.md5(b).hexdigest()
            if h in seen or len(b)<7000 or pix['width']<150: continue
            seen.add(h); n+=1
            open(f'{out}/p{i:03d}_{k}.{pix["ext"]}','wb').write(b)
    print(tag,n,flush=True)
