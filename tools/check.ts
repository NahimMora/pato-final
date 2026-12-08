import { ERAS, ENFS, PREGUNTAS, TEMAS, LAMINAS } from '../src/data';
import type { NodoMapa } from '../src/data/tipos';
import { DICHOS } from '../src/data/profe';
import { EXAMENES } from '../src/data/examenes';
import { CLAVES_POWER } from '../src/data/power';
import { existsSync } from 'node:fs';
const err: string[] = [];
const ids = new Set<string>();
for (const e of ENFS) { if (ids.has(e.id)) err.push('enf duplicada ' + e.id); ids.add(e.id); }
for (const e of ENFS) for (const c of e.confunde ?? []) if (!ids.has(c)) err.push(`${e.id}: confunde inexistente ${c}`);
const walk = (n: NodoMapa, w: string) => { if (n.enf && !ids.has(n.enf)) err.push(`${w}: mapa enf inexistente ${n.enf}`); n.hijos?.forEach((h) => walk(h, w)); };
for (const e of ERAS) { walk(e.mapa, 'ERA' + e.n); e.temas.forEach((t) => walk(t.mapa, t.id)); }
const pids = new Set<string>();
for (const p of PREGUNTAS) {
  if (pids.has(p.id)) err.push('preg duplicada ' + p.id); pids.add(p.id);
  if (p.tipo === 'mc' && (p.correcta == null || p.correcta >= (p.opciones?.length ?? 0))) err.push('correcta fuera de rango ' + p.id);
  if (p.tipo === 'dev' && !p.modelo) err.push('sin modelo ' + p.id);
}
const imgs = [...TEMAS.flatMap((t) => [...t.enfs.flatMap((e) => e.imgs), ...t.entender.flatMap((s) => (s.img ? [s.img] : [])), ...t.preguntas.flatMap((p) => (p.img ? [p.img] : []))])];
for (const i of imgs) if (!existsSync(`public/img/${i.src}.webp`)) err.push('falta imagen ' + i.src);
for (const d of DICHOS) {
  const e = ENFS.find((x) => x.id === d.enf);
  if (!e) err.push('profe: enf inexistente ' + d.enf);
  for (const s of d.imgs ?? []) if (!e?.imgs.some((i) => i.src === s)) err.push(`profe: ${d.enf} no tiene la imagen ${s}`);
}
if (new Set(DICHOS.map((d) => d.enf)).size !== DICHOS.length) err.push('profe: enf repetida');
for (const c of EXAMENES.flatMap((x) => x.casos)) {
  for (const id of c.enf) if (!ids.has(id)) err.push(`${c.id}: enf inexistente ${id}`);
  for (const i of c.imgs) if (!existsSync(`public/img/${i.src}.webp`)) err.push('falta imagen ' + i.src);
}
const tids = new Set(TEMAS.map((t) => t.id));
for (const k of CLAVES_POWER) if (!tids.has(k)) err.push('power: tema inexistente ' + k);
import { DIAS } from '../src/lib/cronograma';
for (const d of DIAS) for (const t of d.temas) if (!tids.has(t)) err.push(`cronograma ${d.fecha}: tema inexistente ${t}`);
const porOrigen = imgs.reduce((a, i) => ((a[i.origen] = (a[i.origen] || 0) + 1), a), {} as Record<string, number>);
console.log(`${TEMAS.length} temas · ${ENFS.length} patologías · ${LAMINAS.length} láminas · ${PREGUNTAS.length} preguntas (${PREGUNTAS.filter((p) => p.origen === 'final').length} reales de final, ${PREGUNTAS.filter((p) => p.origen === 'ortiz').length} de Ortiz)`);
console.log('imágenes por origen', porOrigen);
console.log(err.length ? 'ERRORES:\n' + err.join('\n') : 'OK sin errores');
process.exit(err.length ? 1 : 0);
