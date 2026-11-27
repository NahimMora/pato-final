import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { NodoMapa } from '@/data/tipos';
import { enfPorId } from '@/data';

function Nombre({ n, ocultar }: { n: NodoMapa; ocultar: boolean }) {
  const [visto, setVisto] = useState(false);
  if (n.enf && ocultar && !visto)
    return (
      <button type="button" className="mapa__oculto" onClick={() => setVisto(true)} title="Tocá para ver el nombre">
        ¿ … ?
      </button>
    );
  return <span className="mapa__label">{n.label}</span>;
}

function Nodo({ n, ocultar, nivel, enlaces }: { n: NodoMapa; ocultar: boolean; nivel: number; enlaces: boolean }) {
  const enf = n.enf ? enfPorId(n.enf) : undefined;
  return (
    <div className={`mapa__nodo n${nivel} t-${n.tono ?? 'base'} ${n.enf ? 'es-enf' : ''}`}>
      <div className="mapa__caja">
        <Nombre n={n} ocultar={ocultar} />
        {n.nota && <span className="mapa__nota">{n.nota}</span>}
        {enf && enlaces && (!ocultar) && (
          <Link className="mapa__ir" to={`/tema/${enf.tema.id}?paso=3#${enf.id}`} aria-label={`Ver lámina: ${enf.nombre}`}>
            lámina →
          </Link>
        )}
      </div>
      {n.hijos && n.hijos.length > 0 && (
        <div className="mapa__hijos">
          {n.hijos.map((h, i) => (
            <Nodo key={i} n={h} ocultar={ocultar} nivel={nivel + 1} enlaces={enlaces} />
          ))}
        </div>
      )}
    </div>
  );
}

/** Mapa conceptual jerárquico. Con «ocultar nombres», los nodos que son enfermedades se esconden hasta tocarlos. */
export function Mapa({ mapa, titulo, enlaces = true, conControl = true }: { mapa: NodoMapa; titulo?: string; enlaces?: boolean; conControl?: boolean }) {
  const [ocultar, setOcultar] = useState(false);
  const [ronda, setRonda] = useState(0);
  return (
    <section className="mapa">
      {(titulo || conControl) && (
        <div className="mapa__barra">
          {titulo && <h3>{titulo}</h3>}
          {conControl && (
            <label className="interruptor">
              <input
                type="checkbox"
                checked={ocultar}
                onChange={(e) => {
                  setOcultar(e.target.checked);
                  setRonda((r) => r + 1);
                }}
              />
              <span>Ocultar nombres</span>
            </label>
          )}
        </div>
      )}
      <div className="mapa__raiz" key={ronda}>
        <Nodo n={mapa} ocultar={ocultar} nivel={0} enlaces={enlaces} />
      </div>
    </section>
  );
}
