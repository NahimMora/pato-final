import sys, os, glob, hashlib, re, shutil
from pptx import Presentation
from pptx.enum.shapes import MSO_SHAPE_TYPE
ROOT='C:/Claude/patologia'; OUT=ROOT+'/_extract'
def slug(s): return ''.join(c if c.isalnum() else '_' for c in os.path.splitext(os.path.basename(s))[0]).strip('_')[:40]
def texts(shapes):
    out=[]
    for sh in shapes:
        if sh.shape_type==MSO_SHAPE_TYPE.GROUP: out+=texts(sh.shapes)
        elif sh.has_text_frame:
            t=sh.text_frame.text.strip()
            if t: out.append(t)
        elif getattr(sh,'has_table',False) and sh.has_table:
            for r in sh.table.rows: out.append(' | '.join(c.text for c in r.cells))
    return out
files=[f for f in sorted(glob.glob(ROOT+'/PDF PROFESORA ORTIZ/*.pptx')) if not f.endswith('ERA1.pptx')]
for f in files:
    s=slug(f); d=OUT+'/'+s
    if os.path.isdir(d): shutil.rmtree(d)
    os.makedirs(d)
    prs=Presentation(f); md=[]; seen={}
    for i,sl in enumerate(prs.slides,1):
        md.append(f'\n## S{i}')
        md+=texts(sl.shapes)
        if sl.has_notes_slide:
            n=sl.notes_slide.notes_text_frame.text.strip()
            if n: md.append('NOTAS: '+n)
        rels=sl.part.rels; k=0
        for rid in dict.fromkeys(re.findall(r'r:(?:embed|link)="(\w+)"',sl._element.xml)):
            r=rels.get(rid) if hasattr(rels,'get') else rels[rid]
            if r is None or 'image' not in r.reltype or r.is_external: continue
            b=r.target_part.blob
            if len(b)<6000: continue
            ext=r.target_part.partname.rsplit('.',1)[-1].lower()
            h=hashlib.md5(b).hexdigest()[:12]; k+=1
            if h in seen: md.append(f'[IMG dup {seen[h]}]'); continue
            name=f's{i:03d}_{k}.{ext}'; seen[h]=name
            open(d+'/'+name,'wb').write(b); md.append(f'[IMG {name}]')
    open(d+'/_text.md','w',encoding='utf-8').write(f'# {os.path.basename(f)}\n'+'\n'.join(md))
    print(s,len(prs.slides),'slides',len(seen),'imgs',flush=True)
