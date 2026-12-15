import { Link } from 'react-router-dom';
import { ENFS, ERAS, LAMINAS, temaPorId } from '@/data';
import { dichoDe } from '@/data/profe';
import { DIAS, diaActual, fechaCorta, fechaLarga, hoyISO, repasosDe } from '@/lib/cronograma';
import { toggleDia, useEstado } from '@/lib/store';
import { TarjetaInstalar } from '@/components/InstalarApp';

export function Inicio() {
  const est = useEstado();
  const hoy = hoyISO();
  const dia = diaActual(hoy);
  const esHoy = dia.fecha === hoy;
  const faltan = Math.ceil((new Date('2026-12-14T09:00').getTime() - Date.now()) / 864e5);
  const errores = Object.values(est.errores).filter((e) => !e.resuelto).length;
  const atrasados = DIAS.filter((d) => d.fecha < hoy && d.vuelta === 1 && !est.dias[d.fecha]);
  const repasos = repasosDe(dia.fecha);
  return (
    <div className="pag">
      <Link to="/ortiz-18" className="tarjeta tarjeta--rosa primero">
        <strong>ORTIZ — Examen del viernes 18/12</strong>
        <p>Choices, repaso imprescindible y práctica de dos imágenes.</p>
      </Link>
      <Link to="/ortiz" className="tarjeta tarjeta--rosa primero">
        <span className="kicker">★ Primero esto</span>
        <h2>Lo que toma Ortiz</h2>
        <p>Lo que dijo que entra «sí o sí», con sus palabras, la imagen que muestra y sus exámenes anteriores.</p>
        <small>{ENFS.filter((e) => dichoDe(e)?.nivel === 1).length} indispensables</small>
      </Link>
      <section className="hoy">
        <p className="kicker">{esHoy ? 'Hoy' : 'Próximo día'} · {fechaLarga(dia.fecha)}</p>
        <h1>{dia.titulo}</h1>
        <p className="tenue">
          {faltan > 0 ? <><b className="cuenta">{faltan} días</b> para el 14/12 (posible final; el otro es el 17/12).</> : 'Semana de final.'}
        </p>
        {dia.temas.length > 0 && (
          <ol className="hoy__temas">
            {dia.temas.map((id) => {
              const t = temaPorId(id);
              if (!t) return <li key={id} className="tenue">{id} (en preparación)</li>;
              const pasos = est.pasos[id]?.length ?? 0;
              return (
                <li key={id}>
                  <Link to={`/tema/${id}`}>
                    <span className="num">{t.num}</span>
                    <span>{t.titulo}</span>
                    <span className="avance" aria-label={`${pasos} de 5 pasos`}>{'●'.repeat(pasos)}{'○'.repeat(5 - pasos)}</span>
                  </Link>
                </li>
              );
            })}
          </ol>
        )}
        {dia.tareas && <ul className="hoy__tareas">{dia.tareas.map((t) => <li key={t}>{t}</li>)}</ul>}
        {repasos.length > 0 && (
          <div className="aviso aviso--azul">
            <b>Repaso espaciado (25 min):</b> {repasos.map((r) => `${fechaCorta(r.fecha)} · ${r.titulo}`).join(' / ')} —{' '}
            <Link to={`/repasos#d-${repasos[0].fecha}`}>abrir ficha</Link>
          </div>
        )}
        <div className="fila">
          <label className="interruptor">
            <input type="checkbox" checked={!!est.dias[dia.fecha]} onChange={() => toggleDia(dia.fecha)} />
            <span>Marcar el día como estudiado</span>
          </label>
        </div>
        {atrasados.length > 0 && (
          <p className="aviso aviso--oro">
            Días sin marcar: {atrasados.map((d) => fechaCorta(d.fecha)).join(', ')}. <Link to="/repasos">Ver cronograma</Link>
          </p>
        )}
      </section>

      <TarjetaInstalar />

      <section className="inicio-grid">
        {ERAS.map((e) => (
          <Link key={e.n} to={`/era/${e.n}`} className={`tarjeta era-${e.n}`}>
            <span className="kicker">ERA {e.n}</span>
            <h2>{e.titulo}</h2>
            <p>{e.sub}</p>
            <small>{e.temas.length} temas · {e.temas.reduce((a, t) => a + t.enfs.length, 0)} patologías</small>
          </Link>
        ))}
        <Link to="/simulador" className="tarjeta tarjeta--rosa">
          <span className="kicker">Práctica</span>
          <h2>Simulador de láminas</h2>
          <p>Identificación, recuperación del nombre y modo examen.</p>
          <small>{LAMINAS.length} láminas</small>
        </Link>
        <Link to="/mapas" className="tarjeta">
          <span className="kicker">Para memorizar</span>
          <h2>Mapas y apuntes PDF</h2>
          <p>Mapas con nombres ocultables y los tres apuntes imprimibles.</p>
        </Link>
        <Link to="/repasos" className="tarjeta">
          <span className="kicker">Seguimiento</span>
          <h2>Repasos y errores</h2>
          <p>Cronograma, fichas para ChatGPT y banco de errores.</p>
          <small>{errores > 0 ? `${errores} láminas en el banco de errores` : 'Sin errores pendientes'}</small>
        </Link>
      </section>
    </div>
  );
}
