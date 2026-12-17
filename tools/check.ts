import { ERAS, ENFS, PREGUNTAS, TEMAS, LAMINAS } from '../src/data';
import type { NodoMapa } from '../src/data/tipos';
import { DICHOS } from '../src/data/profe';
import { EXAMENES } from '../src/data/examenes';
import { CLAVES_POWER } from '../src/data/power';
import { existsSync } from 'node:fs';
import {
  BANCO_ORTIZ, CHOICES_ORTIZ, ERAS_ORTIZ, IMAGENES_ORTIZ, MODELO_IMAGENES, MODELOS_ORTIZ, resolverReferencia,
} from '../src/data/ortiz18';
import { norm } from '../src/data';
import { DEFINITIVO } from '../src/data/definitivo';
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
const enunciados = new Set(PREGUNTAS.map((p) => norm(p.enunciado)));
for (const p of BANCO_ORTIZ) {
  if (pids.has(p.id) || !p.id.startsWith(`ortiz18-${p.tema.era}-`)) err.push(`Ortiz: ID inválido o repetido ${p.id}`);
  pids.add(p.id);
  if (enunciados.has(norm(p.enunciado))) err.push(`Ortiz: enunciado repetido ${p.id}`);
  enunciados.add(norm(p.enunciado));
  if (!p.referencia || resolverReferencia(p.referencia)?.fuente !== p.fuente) err.push(`Ortiz: referencia inválida ${p.id}`);
  if (p.tipo !== 'mc' || 'img' in p || !p.enunciado.trim() || !p.explica.trim()
    || p.opciones.length !== 4 || p.opciones.some((o) => !o?.trim())
    || new Set(p.opciones.map(norm)).size !== 4 || !Number.isInteger(p.correcta)
    || p.correcta < 0 || p.correcta >= p.opciones.length) err.push(`Ortiz: choice inválido ${p.id}`);
}
if (BANCO_ORTIZ.length !== 120) err.push('Ortiz: deben ser 120 choices nuevos');
for (const era of ERAS_ORTIZ) {
  const preguntas = BANCO_ORTIZ.filter((p) => p.tema.era === era);
  if (preguntas.length !== 40 || preguntas.filter((p) => p.dificultad === 'accesible').length !== 30
    || preguntas.filter((p) => p.dificultad === 'difícil').length !== 10) err.push(`Ortiz: distribución incorrecta en ERA ${era}`);
}
if (MODELOS_ORTIZ.length !== 3) err.push('Ortiz: deben ser tres modelos');
MODELOS_ORTIZ.forEach((modelo, i) => {
  const preguntas = modelo.flatMap((id) => {
    const p = CHOICES_ORTIZ.get(id);
    if (!p || p.tipo !== 'mc' || ('img' in p && p.img) || !p.fuente || !p.opciones[p.correcta]) {
      err.push(`Ortiz ${i + 1}: choice inválido ${id}`);
      return [];
    }
    return [p];
  });
  const temas = preguntas.map((p) => p.tema.id);
  if (new Set(modelo).size !== 20 || preguntas.length !== 20
    || preguntas.filter((p) => p.dificultad === 'accesible').length !== 15
    || preguntas.filter((p) => p.dificultad === 'difícil').length !== 5
    || new Set(preguntas.map((p) => p.tema.era)).size !== 3
    || temas.filter((t) => t === 'mama').length < 4
    || temas.filter((t) => ['cuello', 'utero', 'ovario'].includes(t)).length < 2
    || !preguntas.some((p) => p.recordada)
    || !preguntas.some((p) => !p.referencia)) err.push(`Ortiz ${i + 1}: composición incorrecta`);
  for (const otro of MODELOS_ORTIZ.slice(0, i)) {
    if (modelo.filter((id) => otro.includes(id)).length > 5) err.push(`Ortiz ${i + 1}: demasiado solapamiento entre modelos`);
  }
});
if (MODELO_IMAGENES.length !== 2 || new Set(MODELO_IMAGENES.map((l) => l.enf.id)).size !== 2) err.push('Ortiz: simulacro de dos imágenes inválido');
for (const { img } of IMAGENES_ORTIZ) if (!existsSync(`public/img/${img.src}.webp`)) err.push('Ortiz: falta imagen ' + img.src);
for (const p of DEFINITIVO) {
  if (p.opciones.length !== 4 || new Set(p.opciones.map(norm)).size !== 4 || !p.opciones[p.correcta] || !p.explica || !p.otras) err.push(`Definitivo: choice inválido ${p.id}`);
  if (p.img && !existsSync(`public/img/${p.img.src}.webp`)) err.push('Definitivo: falta imagen ' + p.img.src);
}
if (new Set(DEFINITIVO.map((p) => norm(p.enunciado))).size !== DEFINITIVO.length) err.push('Definitivo: enunciado repetido');
console.log(`Definitivo: ${DEFINITIVO.length} choices explicados`);
console.log(`Ortiz 18/12: ${BANCO_ORTIZ.length} choices nuevos, ${MODELOS_ORTIZ.length} modelos y ${IMAGENES_ORTIZ.length} láminas de práctica`);
console.log(`${TEMAS.length} temas · ${ENFS.length} patologías · ${LAMINAS.length} láminas · ${PREGUNTAS.length} preguntas (${PREGUNTAS.filter((p) => p.origen === 'final').length} reales de final, ${PREGUNTAS.filter((p) => p.origen === 'ortiz').length} de Ortiz)`);
console.log('imágenes por origen', porOrigen);
console.log(err.length ? 'ERRORES:\n' + err.join('\n') : 'OK sin errores');
process.exit(err.length ? 1 : 0);
