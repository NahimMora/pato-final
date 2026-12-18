import { useMemo, useRef, useState } from 'react';
import { PREGUNTAS } from '@/data';
import { CHOICES_ORTIZ, BANCO_ORTIZ } from '@/data/ortiz18';
import { DEFINITIVO } from '@/data/definitivo';
import { useEstado } from '@/lib/store';

interface Item { id: string; enunciado: string; opciones: string[]; correcta: number; explica?: string; fuente?: string }

const TODAS = new Map<string, Item>();
for (const p of PREGUNTAS) if (p.tipo === 'mc' && p.opciones && p.correcta != null) TODAS.set(p.id, p as Item);
for (const p of [...BANCO_ORTIZ, ...CHOICES_ORTIZ.values()]) TODAS.set(p.id, p);
for (const p of DEFINITIVO) TODAS.set(p.id, p);

const INTRO = 'Soy estudiante de Patología y estoy preparando el final. Me equivoqué en estas preguntas de choice. Para cada una explicame por qué la correcta es esa, por qué mi respuesta estaba mal y qué dato conviene memorizar. Al final, hacé un resumen de los temas en los que más fallo y 5 preguntas nuevas para practicarlos.\n\n';

export function MisErrores() {
  const { mc } = useEstado();
  const [copiado, setCopiado] = useState(false);
  const area = useRef<HTMLTextAreaElement>(null);
  const errores = useMemo(() => Object.entries(mc).filter(([, v]) => !v.ok).flatMap(([id, v]) => {
    const p = TODAS.get(id);
    return p ? [{ p, v }] : [];
  }).sort((a, b) => b.v.fecha.localeCompare(a.v.fecha)), [mc]);

  const texto = INTRO + errores.map(({ p, v }, i) => {
    const letra = (n: number) => 'ABCDEF'[n];
    return [
      `${i + 1}. ${p.enunciado}`,
      ...p.opciones.map((o, j) => `   ${letra(j)}) ${o}`),
      `Mi respuesta: ${v.elegida != null ? `${letra(v.elegida)}) ${p.opciones[v.elegida]}` : '(no quedó registrada)'}`,
      `Correcta: ${letra(p.correcta)}) ${p.opciones[p.correcta]}`,
      p.explica ? `Explicación de la app: ${p.explica}` : '',
    ].filter(Boolean).join('\n');
  }).join('\n\n');

  async function copiar() {
    try { await navigator.clipboard.writeText(texto); } catch { area.current?.select(); document.execCommand('copy'); }
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2500);
  }

  if (!errores.length) return <p className="rich">Todavía no tenés errores guardados. Cuando falles un choice, aparece acá. Si la acertás después, sale de la lista.</p>;
  return <section className="rich">
    <p><b>{errores.length}</b> preguntas falladas. Si la acertás más adelante, se sacan solas de la lista.</p>
    <div className="fila">
      <button type="button" className="btn btn--pri" onClick={copiar}>{copiado ? '¡Copiado!' : 'Copiar todo para ChatGPT'}</button>
    </div>
    <textarea ref={area} readOnly value={texto} rows={16} style={{ width: '100%' }} onFocus={(e) => e.currentTarget.select()} aria-label="Texto de los errores para copiar" />
  </section>;
}
