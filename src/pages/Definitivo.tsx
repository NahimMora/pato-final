import { useState } from 'react';
import { Imagen } from '@/components/Imagen';
import { Inline, Rich } from '@/components/Rich';
import { borrarSesion, getEstado, guardarSesion, registrarIntento, registrarMC } from '@/lib/store';
import { DEFINITIVO, TITULO_DEFINITIVO } from '@/data/definitivo';

const CLAVE = 'definitivo';

/** Las tres etapas respecto de la membrana basal. */
function EsquemaBasal() {
  const etapas = [
    { titulo: 'Displasia leve', nota: 'atipia en 1/3', atipicas: 1, rota: false },
    { titulo: 'In situ', nota: 'todo el espesor, basal sana', atipicas: 3, rota: false },
    { titulo: 'Invasor', nota: 'rompe la basal', atipicas: 3, rota: true },
  ];
  return <svg viewBox="0 0 330 150" style={{ width: '100%', maxWidth: 560, display: 'block' }} role="img"
    aria-label="Displasia leve: atipia en el tercio inferior. In situ: atipia en todo el espesor con membrana basal intacta. Invasor: las células atraviesan la membrana basal.">
    {etapas.map((e, i) => <g key={e.titulo} transform={`translate(${i * 112},0)`}>
      {[0, 1, 2].flatMap((fila) => [0, 1, 2, 3].map((col) => <g key={`${fila}-${col}`}>
        <rect x={col * 25 + 1} y={20 + fila * 22} width={23} height={20} rx={4} fill="none" stroke="currentColor" opacity={0.45} />
        <circle cx={col * 25 + 12} cy={30 + fila * 22} r={fila >= 3 - e.atipicas ? 7 : 3}
          fill={fila >= 3 - e.atipicas ? 'var(--mal)' : 'currentColor'} />
      </g>))}
      <path d={e.rota ? 'M0 88 H34 M68 88 H100' : 'M0 88 H100'} stroke="var(--ok)" strokeWidth={4} />
      {e.rota && [[42, 90], [54, 101], [47, 112], [63, 111]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={6} fill="var(--mal)" />)}
      <text x={50} y={132} textAnchor="middle" fontSize={11} fontWeight={700} fill="currentColor">{e.titulo}</text>
      <text x={50} y={145} textAnchor="middle" fontSize={8} fill="currentColor">{e.nota}</text>
    </g>)}
    <text x={0} y={12} fontSize={9} fill="var(--ok)">Línea verde = membrana basal</text>
  </svg>;
}

export function Definitivo() {
  const previa = getEstado().sesiones[CLAVE];
  const [respuestas, setRespuestas] = useState<Record<string, number>>(previa?.respuestas ?? {});
  const [indice, setIndiceRaw] = useState(Math.min(previa?.indice ?? 0, DEFINITIVO.length - 1));
  const setIndice = (i: number) => { setIndiceRaw(i); guardarSesion(CLAVE, respuestas, i); };
  const p = DEFINITIVO[indice];
  const elegida = respuestas[p.id];
  const respondida = elegida != null;
  const total = Object.keys(respuestas).length;
  const aciertos = DEFINITIVO.filter((q) => respuestas[q.id] === q.correcta).length;
  const fallada = DEFINITIVO.findIndex((q) => respuestas[q.id] != null && respuestas[q.id] !== q.correcta);

  function responder(i: number) {
    if (respondida) return;
    const nuevas = { ...respuestas, [p.id]: i };
    setRespuestas(nuevas);
    registrarMC(p.id, i === p.correcta, i);
    guardarSesion(CLAVE, nuevas, indice);
    if (Object.keys(nuevas).length === DEFINITIVO.length)
      registrarIntento(CLAVE, TITULO_DEFINITIVO, DEFINITIVO.filter((q) => nuevas[q.id] === q.correcta).length, DEFINITIVO.length);
  }

  return <section className="rich">
    <p aria-live="polite">Pregunta {indice + 1} de {DEFINITIVO.length} · {aciertos}/{total} correctas</p>
    <progress max={DEFINITIVO.length} value={total} style={{ width: '100%' }} />
    <article className="preg">
      <div className="preg__cab"><small>{p.bloque}</small></div>
      <p className="preg__enun">{p.enunciado}</p>
      <ul className="preg__ops">
        {p.opciones.map((o, i) => <li key={o}>
          <button type="button" className={`btn ${respondida && i === p.correcta ? 'btn--ok' : respondida && i === elegida ? 'btn--mal' : ''}`}
            style={{ width: '100%', textAlign: 'left', whiteSpace: 'normal' }} aria-disabled={respondida} onClick={() => responder(i)}>
            {respondida && i === p.correcta ? '✓ ' : respondida && i === elegida ? '✗ ' : ''}{o}
          </button>
        </li>)}
      </ul>
      {respondida && <>
        <div className={`preg__explica ${elegida === p.correcta ? 'ok' : 'mal'}`}>
          <strong>{elegida === p.correcta ? '¡Bien!' : `Era: ${p.opciones[p.correcta]}.`}</strong>
          <Rich t={p.explica} />
        </div>
        <p><b>Por qué no las otras:</b> <Inline t={p.otras} /></p>
        {p.ojo && <div className="preg__modelo"><h5>Ojo</h5><Rich t={p.ojo} /></div>}
        {p.esquema && <EsquemaBasal />}
        {p.img && <Imagen key={p.id} img={p.img} />}
      </>}
    </article>
    <div className="fila">
      <button type="button" className="btn" disabled={!indice} onClick={() => setIndice(indice - 1)}>Anterior</button>
      <button type="button" className="btn btn--pri" disabled={indice === DEFINITIVO.length - 1} onClick={() => setIndice(indice + 1)}>Siguiente →</button>
      <button type="button" className="btn" disabled={fallada < 0} onClick={() => setIndice(fallada)}>Ir a la primera fallada</button>
      <button type="button" className="btn" disabled={!total} onClick={() => { setRespuestas({}); setIndiceRaw(0); borrarSesion(CLAVE); }}>Empezar de nuevo</button>
    </div>
  </section>;
}
