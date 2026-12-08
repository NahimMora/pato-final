import type { Enf } from '@/data/tipos';
import { dichoDe, NIVELES } from '@/data/profe';

export function EtiquetaProfe({ e }: { e: Enf }) {
  const d = dichoDe(e);
  return d ? <span className={`prof prof--${d.nivel}`} title={NIVELES[d.nivel].d}>{NIVELES[d.nivel].t}</span> : null;
}

/** Qué dijo la profe de esta patología, con sus palabras, qué mostró y qué pide. */
export function DichoProfe({ e }: { e: Enf }) {
  const d = dichoDe(e);
  if (!d) return null;
  return (
    <div className={`dicho dicho--${d.nivel}`}>
      <p className="dicho__cab"><EtiquetaProfe e={e} /> <small>{d.fuente}</small></p>
      {d.cita && <blockquote>«{d.cita}»</blockquote>}
      {d.muestra && <p><b>Muestra:</b> {d.muestra}</p>}
      {d.pide && <p><b>Tenés que decir:</b> {d.pide}</p>}
      {d.ojo && <p><b>Ojo:</b> {d.ojo}</p>}
    </div>
  );
}
