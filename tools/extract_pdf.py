import fitz, glob, os
ROOT='C:/Claude/patologia'; OUT=ROOT+'/_extract/pdf'
os.makedirs(OUT,exist_ok=True)
fs=glob.glob(ROOT+'/**/*.pdf',recursive=True)+['C:/Claude/bolillero-semio/Itinerario_finales_Diciembre_2026.pdf']
for f in fs:
    if '_extract' in f: continue
    s=''.join(c if c.isalnum() else '_' for c in os.path.splitext(os.path.basename(f))[0])[:40]
    d=fitz.open(f); out=[]
    for i,p in enumerate(d,1):
        out.append(f'\n## P{i}\n'+p.get_text())
    open(f'{OUT}/{s}.md','w',encoding='utf-8').write('\n'.join(out))
    print(s,d.page_count,'pages',sum(len(x) for x in out),'chars')
