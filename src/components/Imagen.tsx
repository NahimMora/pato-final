import { useEffect, useState } from 'react';
import type { Img, Origen } from '@/data/tipos';
import { imgUrl } from '@/data';

export const ORIGEN: Record<Origen, { label: string; corto: string; clase: string }> = {
  repaso: { label: 'Repaso de la Dra. Ortiz (máxima prioridad)', corto: 'Repaso Ortiz', clase: 'o-rojo' },
  ortiz: { label: 'PowerPoint de la Dra. Ortiz', corto: 'Clase Ortiz', clase: 'o-violeta' },
  catedra: { label: 'Apunte de la cátedra / libro', corto: 'Cátedra', clase: 'o-azul' },
  externa: { label: 'Imagen externa', corto: 'Externa', clase: 'o-gris' },
};

export function PuntoOrigen({ origen, conTexto }: { origen: Origen; conTexto?: boolean }) {
  const o = ORIGEN[origen];
  return (
    <span className={`origen ${o.clase}`} title={o.label}>
      <i aria-hidden />
      {conTexto && o.corto}
    </span>
  );
}

const TIPO: Record<string, string> = { macro: 'MACRO', micro: 'MICRO', cito: 'CITO', clinica: 'CLÍNICA', esquema: 'ESQUEMA' };

export function Marcas({ img, aspecto }: { img: Img; aspecto: number }) {
  if (!img.marcas?.length) return null;
  const H = 100 / aspecto;
  const Y = (y: number) => (y * H) / 100;
  return (
    <svg className="marcas" viewBox={`0 0 100 ${H}`} preserveAspectRatio="none" aria-hidden>
      {img.marcas.map((m, i) => {
        if (m.t === 'circ')
          return (
            <g key={i}>
              <circle cx={m.x} cy={Y(m.y)} r={m.r} />
              {m.txt && <text x={m.lx ?? m.x} y={Y(m.ly ?? m.y - (m.r * aspecto) - 2)}>{m.txt}</text>}
            </g>
          );
        if (m.t === 'rect')
          return (
            <g key={i}>
              <rect x={m.x} y={Y(m.y)} width={m.w} height={Y(m.h)} />
              {m.txt && <text x={m.lx ?? m.x + m.w / 2} y={Y(m.ly ?? m.y - 2)}>{m.txt}</text>}
            </g>
          );
        if (m.t === 'flecha') {
          const x2 = m.x + m.dx, y2 = Y(m.y + m.dy);
          return (
            <g key={i}>
              <line x1={m.x} y1={Y(m.y)} x2={x2} y2={y2} />
              <circle className="punta" cx={x2} cy={y2} r={1.2} />
              {m.txt && <text x={m.x} y={Y(m.y) - 1.5}>{m.txt}</text>}
            </g>
          );
        }
        return <text key={i} x={m.x} y={Y(m.y)}>{m.txt}</text>;
      })}
    </svg>
  );
}

interface Props {
  img: Img;
  /** Oculta pie y diagnóstico (práctica). */
  ciega?: boolean;
  /** Oculta anotaciones. */
  sinMarcas?: boolean;
  chica?: boolean;
}

export function Imagen({ img, ciega, sinMarcas, chica }: Props) {
  const [abierta, setAbierta] = useState(false);
  const [aspecto, setAspecto] = useState(4 / 3);
  useEffect(() => {
    if (!abierta) return;
    const f = (e: KeyboardEvent) => e.key === 'Escape' && setAbierta(false);
    window.addEventListener('keydown', f);
    return () => window.removeEventListener('keydown', f);
  }, [abierta]);
  return (
    <figure className={`fig ${chica ? 'fig--chica' : ''}`}>
      <button type="button" className="fig__marco" onClick={() => setAbierta(true)} aria-label="Ampliar imagen">
        <span className="fig__lienzo">
          <img
            src={imgUrl(img.src)}
            alt={ciega ? 'Imagen para identificar' : img.pie}
            loading="lazy"
            onLoad={(e) => setAspecto(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight || 4 / 3)}
          />
          {!sinMarcas && !ciega && <Marcas img={img} aspecto={aspecto} />}
        </span>
        <span className="fig__tipo">{TIPO[img.tipo]}</span>
        <PuntoOrigen origen={img.origen} />
      </button>
      {!ciega && (
        <figcaption>
          {img.pie}
          <small>{img.ref}</small>
        </figcaption>
      )}
      {abierta && (
        <div className="visor" role="dialog" aria-modal onClick={() => setAbierta(false)}>
          <div className="visor__in" onClick={(e) => e.stopPropagation()}>
            <div className="visor__img">
              <img src={imgUrl(img.src)} alt={ciega ? 'Imagen para identificar' : img.pie} />
              {!sinMarcas && !ciega && <Marcas img={img} aspecto={aspecto} />}
            </div>
            {!ciega && <p>{img.pie} · <small>{img.ref}</small></p>}
            <button type="button" className="btn btn--chico" onClick={() => setAbierta(false)}>Cerrar</button>
          </div>
        </div>
      )}
    </figure>
  );
}
