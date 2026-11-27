import { LAMINAS, PREGUNTAS, imgUrl, temaPorId } from '@/data';
import type { NodoMapa } from '@/data/tipos';
import { DIAS, fechaCorta, type Dia } from './cronograma';
import { getEstado, TIPOS_ERROR } from './store';

export const PROMPT =
  'Evaluame sobre los contenidos de esta ficha de Patología. Priorizá el reconocimiento de imágenes, la recuperación del nombre exacto de las patologías y la descripción macro y micro. Realizá una pregunta por vez, esperá mi respuesta y corregime brevemente. Alterná imágenes, preguntas a desarrollar y multiple choice. Al finalizar, indicame qué enfermedades confundo, qué nombres olvido y qué conceptos necesito reforzar.';

function aplanar(n: NodoMapa, pre = ''): string[] {
  const l = `${pre}- ${n.label}${n.nota ? `: ${n.nota}` : ''}`;
  return [l, ...(n.hijos ?? []).flatMap((h) => aplanar(h, pre + '  '))];
}

export function fechasDeRepaso(d: Dia) {
  return DIAS.filter((x) => x.repasa.includes(d.fecha)).map((x) => x.fecha);
}

export function laminasDelDia(d: Dia) {
  return LAMINAS.filter((l) => d.temas.includes(l.enf.tema.id));
}

/** Texto de la ficha (sin imágenes). Las respuestas de las preguntas van al final, separadas. */
export function textoFicha(d: Dia): string {
  const temas = d.temas.map((id) => temaPorId(id)).filter(Boolean) as NonNullable<ReturnType<typeof temaPorId>>[];
  const est = getEstado();
  const rep = fechasDeRepaso(d);
  const L: string[] = [];
  L.push(`FICHA DE PATOLOGÍA — ${fechaCorta(d.fecha)}: ${d.titulo}`);
  L.push(`Fecha de estudio: ${fechaCorta(d.fecha)} · Fecha(s) de repaso: ${rep.length ? rep.map(fechaCorta).join(', ') : 'segunda vuelta (09–13/12)'}`);
  L.push('');
  L.push('INSTRUCCIONES PARA EL EVALUADOR');
  L.push(PROMPT);
  L.push('');
  if (!temas.length) {
    L.push(`Actividad del día: ${d.titulo}. ${(d.tareas ?? []).join(' ')}`);
  }
  for (const t of temas) {
    L.push(`════ TEMA ${t.num}: ${t.titulo.toUpperCase()} ════`);
    L.push('Mapa (nombres y clasificación):');
    L.push(...aplanar(t.mapa));
    if (t.enfs.length) {
      L.push('');
      L.push('Patologías (diagnóstico · macro · micro · clave):');
      for (const e of t.enfs) {
        L.push(`* ${e.nombre} [${e.organo}]`);
        if (e.macro) L.push(`  MACRO: ${e.macro}`);
        if (e.micro) L.push(`  MICRO: ${e.micro}`);
        L.push(`  CLAVE: ${e.clave}`);
        if (e.teoria) L.push(`  TEORÍA: ${e.teoria}`);
      }
      const lams = laminasDelDia({ ...d, temas: [t.id] });
      L.push('');
      L.push(`Láminas de este tema (${lams.length}): ${lams.map((l) => `${l.enf.nombre} (${l.img.tipo}, ${l.img.ref})`).join('; ')}`);
    }
    if (t.ojo?.length) {
      L.push('Indicaciones de la profe / finales: ' + t.ojo.join(' | '));
    }
    L.push('');
  }
  const pregs = PREGUNTAS.filter((p) => d.temas.includes(p.tema.id));
  if (pregs.length) {
    L.push('PREGUNTAS DE EXAMEN (sin respuesta):');
    pregs.forEach((p, i) => {
      const o = p.origen === 'final' ? ' [real de final]' : p.origen === 'ortiz' ? ' [consigna de Ortiz]' : '';
      L.push(`${i + 1}. ${p.enunciado}${o}`);
      p.opciones?.forEach((op, j) => L.push(`   ${'ABCDEF'[j]}) ${op}`));
    });
    L.push('');
  }
  const errs = Object.entries(est.errores).filter(([k, e]) => !e.resuelto && d.temas.includes(LAMINAS.find((l) => l.key === k)?.enf.tema.id ?? ''));
  L.push('ERRORES COMETIDOS:');
  if (errs.length)
    errs.forEach(([k, e]) => {
      const l = LAMINAS.find((x) => x.key === k)!;
      L.push(`- ${l.enf.nombre}: ${e.tipos.map((t) => TIPOS_ERROR.find((x) => x.id === t)?.label).join(', ')} (${e.veces}×)`);
    });
  else L.push('- (sin errores registrados en la plataforma)');
  if (est.notas[d.fecha]) L.push('Notas propias: ' + est.notas[d.fecha]);
  if (pregs.length) {
    L.push('');
    L.push('──── SOLUCIONES (para el evaluador; no leer antes) ────');
    pregs.forEach((p, i) => L.push(`${i + 1}. ${p.tipo === 'mc' ? `${'ABCDEF'[p.correcta!]}) ${p.explica}` : p.modelo}`));
  }
  return L.join('\n');
}

async function aDataUrl(url: string): Promise<string> {
  const r = await fetch(url);
  const b = await r.blob();
  return await new Promise((ok) => {
    const fr = new FileReader();
    fr.onload = () => ok(String(fr.result));
    fr.readAsDataURL(b);
  });
}

/** Dos HTML autónomos: láminas numeradas SIN respuestas y hoja de soluciones. */
export async function htmlLaminas(d: Dia): Promise<{ preguntas: string; soluciones: string }> {
  const lams = laminasDelDia(d);
  const base = (t: string, body: string) =>
    `<!doctype html><html lang="es"><meta charset="utf-8"><title>${t}</title><style>body{font:15px system-ui;margin:24px;color:#17213a}figure{break-inside:avoid;margin:0 0 22px}img{max-width:100%;max-height:520px;border-radius:8px}h1{color:#2c65b5}b{color:#c0436d}</style><body><h1>${t}</h1>${body}</body></html>`;
  const figs: string[] = [];
  for (let i = 0; i < lams.length; i++) {
    const src = await aDataUrl(imgUrl(lams[i].img.src));
    figs.push(`<figure><b>Lámina ${i + 1}</b> (${lams[i].img.tipo === 'micro' ? 'microscopía' : lams[i].img.tipo === 'macro' ? 'macroscopía' : lams[i].img.tipo})<br><img src="${src}" alt="Lámina ${i + 1}"></figure>`);
  }
  const sol = lams.map((l, i) => `<p><b>${i + 1}.</b> ${l.enf.nombre} — ${l.img.pie}. <i>Clave:</i> ${l.enf.clave} <small>(${l.img.ref})</small></p>`).join('');
  return {
    preguntas: base(`Láminas ${fechaCorta(d.fecha)} — ${d.titulo} (sin respuestas)`, `<p>${PROMPT}</p>${figs.join('')}`),
    soluciones: base(`Soluciones de las láminas ${fechaCorta(d.fecha)}`, sol),
  };
}

export function descargar(nombre: string, contenido: string, tipo = 'text/plain') {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([contenido], { type: `${tipo};charset=utf-8` }));
  a.download = nombre;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
