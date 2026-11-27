import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ENFS, TEMAS, norm } from '@/data';

export function Buscar() {
  const [q, setQ] = useState('');
  const r = useMemo(() => {
    const n = norm(q);
    if (n.length < 2) return null;
    const enfs = ENFS.filter((e) => norm([e.nombre, ...(e.alias ?? []), e.organo, e.clave, e.origen].join(' ')).includes(n));
    const temas = TEMAS.filter((t) => norm(t.titulo + ' ' + t.resumen).includes(n));
    return { enfs, temas };
  }, [q]);
  return (
    <div className="pag">
      <p className="kicker">Buscador</p>
      <h1>Buscar patología</h1>
      <input className="buscador" type="search" autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ej.: leiomioma, coilocitos, nuez moscada, Gleason…" aria-label="Buscar" />
      {r && (
        <>
          {r.enfs.length === 0 && r.temas.length === 0 && <p className="tenue">Sin resultados.</p>}
          <ul className="resultados">
            {r.enfs.map((e) => (
              <li key={e.id}>
                <Link to={`/tema/${e.tema.id}?paso=3#${e.id}`}>
                  <b>{e.nombre}</b>
                  <small>ERA {e.tema.era} · {e.tema.titulo} · {e.organo}</small>
                  <span className="chico">🔑 {e.clave}</span>
                </Link>
              </li>
            ))}
            {r.temas.map((t) => (
              <li key={t.id}>
                <Link to={`/tema/${t.id}`}>
                  <b>Tema {t.num}: {t.titulo}</b>
                  <small>ERA {t.era} · {t.sistema}</small>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
