"""Copia a public/img solo las imágenes referenciadas en src/data/*.ts (webp, máx. 1400 px)."""
import re, glob, os, sys
from PIL import Image
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EX=ROOT+'/_extract'
ALIAS={'R1':'REPASO___1º_ERA_PATOLOGIA_2026','R1b':'REPASO_1RA_ERA','R2':'REPASO_2_ERA','R3':'PATO_REPASO_ERA3',
 'GOTA':'3_GOTA','IC':'Insuf_cardiaca','IAM':'CARDIOPATI_isquemica_IAM','EX2':'EXAMEN_2ERA','VAL':'valvulo','NEO':'NEOPLASIA_2026',
 'DIG':'DIGESTIVO','REN':'RIN_ON','FEM':'PATOLOGIA_FEMENINA','MAM':'PATOLOGIA_MAMARIA','MAS':'MASCULINO','PIEL':'PIEL',
 'LIN':'LINFOMAS','TIR':'Patologias_tiroides_y_paratiroides','OSE':'Patologias_oseas','A1':'A1','A2':'A2','A3':'A3'}
refs=set()
for f in glob.glob(ROOT+'/src/data/*.ts'):
    refs|=set(re.findall(r"im\('([A-Za-z0-9]+/[sp]\d+_\d+[a-z]?)'",open(f,encoding='utf-8').read()))
miss=[];n=0
for r in sorted(refs):
    a,file=r.split('/')
    out=f'{ROOT}/public/img/{a}/{file}.webp'
    if os.path.exists(out): continue
    c=glob.glob(f'{EX}/{ALIAS[a]}/{file}.*')
    c=[x for x in c if not x.endswith(('.wmf','.emf','.md'))]
    if not c: miss.append(r); continue
    os.makedirs(os.path.dirname(out),exist_ok=True)
    im=Image.open(c[0])
    if im.mode in ('P','LA','RGBA','CMYK','I;16','L'):
        im=im.convert('RGBA'); bg=Image.new('RGB',im.size,'white'); bg.paste(im,mask=im.split()[-1]); im=bg
    else: im=im.convert('RGB')
    im.thumbnail((1400,1400)); im.save(out,'WEBP',quality=80); n+=1
usados={os.path.normcase(os.path.normpath(f'{ROOT}/public/img/{r}.webp')) for r in refs}
borrados=0
for f in glob.glob(ROOT+'/public/img/*/*.webp'):
    if os.path.normcase(os.path.normpath(f)) not in usados: os.remove(f); borrados+=1
print(f'{len(refs)} refs, {borrados} sin uso borradas, {n} nuevas, faltan: {miss}')
