import { useState } from 'react';
import type { Cuadro, Pregunta } from '@/data/tipos';
import { registrarMC, useEstado } from '@/lib/store';
import { Imagen } from './Imagen';
import { Rich } from './Rich';

export function Tabla({ c }: { c: Cuadro }) {
  return (
    <div className="cuadro">
      <h4>{c.titulo}</h4>
      <div className="cuadro__scroll">
        <table>
          <thead>
            <tr>{c.cols.map((h, i) => <th key={i}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {c.filas.map((f, i) => (
              <tr key={i}>{f.map((x, j) => (j === 0 ? <th key={j} scope="row">{x}</th> : <td key={j}>{x}</td>))}</tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function EtiquetaOrigen({ p }: { p: Pregunta }) {
  if (p.origen === 'final') return <span className="etq etq--final" title={p.fuente}>Pregunta real de final</span>;
  if (p.origen === 'ortiz') return <span className="etq etq--ortiz" title={p.fuente}>Consigna de Ortiz</span>;
  return <span className="etq etq--nueva">Pregunta generada</span>;
}

export function PreguntaMC({ p, onResp }: { p: Pregunta; onResp?: (ok: boolean) => void }) {
  const [elegida, setElegida] = useState<number | null>(null);
  const est = useEstado();
  const previa = est.mc[p.id];
  const resp = elegida !== null;
  return (
    <article className="preg">
      <header className="preg__cab">
        <EtiquetaOrigen p={p} />
        {p.fuente && <small>{p.fuente}</small>}
        {previa && !resp && <small className={previa.ok ? 'ok' : 'mal'}>{previa.ok ? '✓ la acertaste antes' : '✗ la erraste antes'}</small>}
      </header>
      {p.img && <Imagen img={p.img} ciega={!resp} chica />}
      <p className="preg__enun">{p.enunciado}</p>
      <ol className="preg__ops" type="A">
        {p.opciones!.map((o, i) => {
          const estado = !resp ? '' : i === p.correcta ? 'es-ok' : i === elegida ? 'es-mal' : 'es-off';
          return (
            <li key={i}>
              <button
                type="button"
                className={`op ${estado}`}
                disabled={resp}
                onClick={() => {
                  setElegida(i);
                  const ok = i === p.correcta;
                  registrarMC(p.id, ok, i);
                  onResp?.(ok);
                }}
              >
                <b>{'ABCDEF'[i]}</b> {o}
              </button>
            </li>
          );
        })}
      </ol>
      {resp && (
        <div className={`preg__explica ${elegida === p.correcta ? 'ok' : 'mal'}`}>
          <strong>{elegida === p.correcta ? '¡Correcto!' : `Correcta: ${'ABCDEF'[p.correcta!]}`}</strong> {p.explica}
        </div>
      )}
    </article>
  );
}

export function PreguntaDev({ p }: { p: Pregunta }) {
  const [ver, setVer] = useState(false);
  const [txt, setTxt] = useState('');
  return (
    <article className="preg preg--dev">
      <header className="preg__cab">
        <EtiquetaOrigen p={p} />
        {p.fuente && <small>{p.fuente}</small>}
      </header>
      {p.img && <Imagen img={p.img} ciega={!ver} chica />}
      <p className="preg__enun">{p.enunciado}</p>
      <textarea value={txt} onChange={(e) => setTxt(e.target.value)} placeholder="Escribí tu respuesta como en el examen (opcional)…" rows={3} />
      {!ver ? (
        <button type="button" className="btn" onClick={() => setVer(true)}>Ver respuesta modelo</button>
      ) : (
        <div className="preg__modelo">
          <h5>Respuesta modelo</h5>
          <Rich t={p.modelo ?? ''} />
        </div>
      )}
    </article>
  );
}

/** Bloque MACRO / MICRO / DX / CLAVE / TEORÍA de una enfermedad. */
export function Campo({ k, children }: { k: 'macro' | 'micro' | 'dx' | 'clave' | 'teoria' | 'examen'; children: React.ReactNode }) {
  const L = { macro: 'MACRO', micro: 'MICRO', dx: 'DIAGNÓSTICO', clave: 'CLAVE', teoria: 'TEORÍA', examen: 'ASÍ LO ESCRIBO' }[k];
  return (
    <div className={`campo campo--${k}`}>
      <span className="campo__k">{L}</span>
      <div className="campo__v">{children}</div>
    </div>
  );
}
