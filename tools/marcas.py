"""Inserta anotaciones (marcas) en las llamadas im('SRC', ...) de src/data/*.ts."""
import re, glob, json
M = {
 'R1b/s001_1': [dict(t='circ',x=68,y=70,r=13,txt='infarto en cuña')],
 'R1/s013_1': [dict(t='circ',x=40,y=38,r=9,txt='cuña pálida',ly=12)],
 'R1/s020_1': [dict(t='circ',x=63,y=50,r=12,txt='cristales de urato')],
 'R1/s041_1': [dict(t='circ',x=70,y=25,r=11,txt='hilos de sutura',ly=8), dict(t='circ',x=50,y=62,r=9,txt='célula gigante',ly=46)],
 'R1/s045_2': [dict(t='circ',x=83,y=30,r=6,txt='vacuolas de grasa',lx=78,ly=12)],
 'R1/s037_1': [dict(t='circ',x=30,y=48,r=12,txt='células de la IC'), dict(t='circ',x=86,y=55,r=9,txt='pulmón pardo')],
 'R1/s038_1': [dict(t='circ',x=45,y=55,r=13,txt='rojo + amarillo')],
 'R1/s044_2': [dict(t='circ',x=46,y=45,r=10,txt='tabique fibroso',ly=20), dict(t='circ',x=22,y=72,r=9,txt='nódulo',ly=53)],
 'R1/s010_1': [dict(t='circ',x=22,y=32,r=9,txt='infarto reblandecido',lx=40,ly=9)],
 'R1/s009_1': [dict(t='circ',x=33,y=22,r=11,txt='absceso',ly=6)],
 'R1b/s010_2': [dict(t='circ',x=55,y=75,r=12,txt='sombras de adipocitos',ly=52)],
 'R2/s061_1': [dict(t='circ',x=45,y=68,r=26,txt='nódulo amarillo oro',ly=44)],
 'R2/s061_3': [dict(t='circ',x=50,y=50,r=15,txt='células claras')],
 'R2/s046_3': [dict(t='circ',x=75,y=58,r=8,txt='anillo de sello',ly=36)],
 'R2/s053_1': [dict(t='circ',x=50,y=74,r=16,txt='back to back',ly=48)],
 'R2/s058_1': [dict(t='circ',x=40,y=45,r=12,txt='picadura de pulga',ly=14)],
 'R2/s035_1': [dict(t='circ',x=12,y=62,r=9,txt='perla córnea',lx=16,ly=44), dict(t='circ',x=37,y=88,r=9)],
 'R2/s059_2': [dict(t='circ',x=42,y=27,r=18,txt='pared hialina',ly=8)],
 'R2/s036_2': [dict(t='circ',x=30,y=30,r=10,txt='epitelio oncocítico',ly=47), dict(t='circ',x=63,y=55,r=9,txt='tejido linfoide',ly=88)],
 'R2/s032_4': [dict(t='circ',x=60,y=35,r=15,txt='eje conectivo',ly=12)],
 'VAL/s011_1c': [dict(t='circ',x=50,y=50,r=18,txt='boca de pescado',ly=18)],
 'R3/p02_5': [dict(t='circ',x=55,y=62,r=22,txt='glándula + estroma'), dict(t='txt',x=16,y=12,txt='músculo liso')],
 'R3/p03_2': [dict(t='circ',x=50,y=50,r=20,txt='back to back',ly=20)],
 'R3/p03_3': [dict(t='circ',x=45,y=40,r=18,txt='pared lisa',ly=14)],
 'R3/p04_1': [dict(t='circ',x=70,y=40,r=17,txt='papilas',ly=14)],
 'R3/p08_2': [dict(t='circ',x=50,y=25,r=10,txt='tabique con linfocitos',ly=8), dict(t='circ',x=75,y=82,r=10,txt='células claras',ly=66)],
 'R3/p09_2': [dict(t='circ',x=52,y=45,r=12,txt='papila',ly=24)],
 'R3/p12_5': [dict(t='circ',x=47,y=40,r=5,txt='estrella',ly=20), dict(t='circ',x=75,y=55,r=5)],
 'R3/p06_5': [dict(t='circ',x=50,y=25,r=11,txt='perla córnea',ly=6), dict(t='circ',x=85,y=50,r=9)],
 'R3/p05_2': [dict(t='txt',x=57,y=50,txt='adiposo'), dict(t='txt',x=84,y=24,txt='cartílago'), dict(t='txt',x=14,y=72,txt='tiroides')],
 'R3/p03_4': [dict(t='circ',x=50,y=60,r=22,txt='masa sólida',ly=30)],
}
def js(o): return json.dumps(o, ensure_ascii=False).replace('"t"','t').replace('"x"','x').replace('"y"','y').replace('"r"','r').replace('"txt"','txt').replace('"lx"','lx').replace('"ly"','ly').replace('"','\'')
n=0
for f in glob.glob('src/data/era*.ts'):
    s=open(f,encoding='utf-8').read()
    for src,ms in M.items():
        pat=re.compile(r"(im\('"+re.escape(src)+r"', '[a-z]+', '[^']*')(\)|, \{ )")
        def rep(m):
            global n; n+=1
            if 'marcas:' in s[m.end():m.end()+20]: return m.group(0)
            return m.group(1)+(f", {{ marcas: {js(ms)} }})" if m.group(2)==')' else f", {{ marcas: {js(ms)}, ")
        s=pat.sub(rep,s)
    open(f,'w',encoding='utf-8').write(s)
print('insertadas',n)
