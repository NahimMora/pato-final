import { Link, useParams } from 'react-router-dom';
import { ERAS } from '@/data';
import { Mapa } from '@/components/Mapa';
import { useEstado } from '@/lib/store';

export function ErasPage() {
  return (
    <div className="pag">
      <p className="kicker">Temario</p>
      <h1>Las tres ERA</h1>
      {ERAS.map((e) => (
        <ListaEra key={e.n} n={e.n} />
      ))}
    </div>
  );
}

function ListaEra({ n }: { n: number }) {
  const e = ERAS.find((x) => x.n === n)!;
  const est = useEstado();
  let sistema = '';
  return (
    <section className="era-lista">
      <h2>
        <Link to={`/era/${e.n}`}>ERA {e.n} · {e.sub}</Link>
      </h2>
      {e.temas.length === 0 && <p className="tenue">En preparación.</p>}
      <ol className="temas">
        {e.temas.map((t) => {
          const cab = t.sistema !== sistema ? (sistema = t.sistema) : null;
          const pasos = est.pasos[t.id]?.length ?? 0;
          return (
            <li key={t.id}>
              {cab && <h3 className="temas__sis">{cab}</h3>}
              <Link to={`/tema/${t.id}`} className="temas__item">
                <span className="num">{t.num}</span>
                <span className="temas__t">
                  {t.titulo}
                  {t.sinOrtiz && <small className="etq etq--nueva">sin material de Ortiz</small>}
                </span>
                <span className="avance" aria-label={`${pasos} de 5 pasos`}>{'●'.repeat(pasos)}{'○'.repeat(5 - pasos)}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export function EraPage() {
  const { n } = useParams();
  const e = ERAS.find((x) => String(x.n) === n);
  if (!e) return <div className="pag"><p>ERA no encontrada.</p></div>;
  return (
    <div className="pag pag--ancha">
      <p className="kicker">ERA {e.n}</p>
      <h1>{e.titulo}</h1>
      <p className="tenue">{e.sub}</p>
      <Mapa mapa={e.mapa} titulo="Mapa general" enlaces={false} />
      <ListaEra n={e.n} />
    </div>
  );
}
