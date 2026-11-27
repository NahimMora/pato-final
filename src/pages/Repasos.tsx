import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { temaPorId } from '@/data';
import { DIAS, fechaCorta, hoyISO, type Dia } from '@/lib/cronograma';
import { descargar, fechasDeRepaso, htmlLaminas, textoFicha } from '@/lib/ficha';
import { borrarTodo, exportar, guardarNota, importar, toggleDia, useEstado } from '@/lib/store';

export function Repasos() {
  const est = useEstado();
  const hoy = hoyISO();
  const pendientesRep = DIAS.filter((d) => d.fecha <= hoy && d.repasa.length && !est.dias[d.fecha]);
  const errores = Object.values(est.errores).filter((e) => !e.resuelto).length;
  return (
    <div className="pag">
      <p className="kicker">Seguimiento</p>
      <h1>Repasos y errores</h1>
      <div className="inicio-grid">
        <Link to="/simulador?modo=errores" className="tarjeta tarjeta--rosa">
          <span className="kicker">Banco de errores</span>
          <h2>{errores} pendientes</h2>
          <p>Volvé a ver las láminas que fallaste.</p>
        </Link>
        <div className="tarjeta">
          <span className="kicker">Repasos espaciados</span>
          <h2>{pendientesRep.length ? `${pendientesRep.length} sin marcar` : 'Al día'}</h2>
          <p>Cada día indica qué fechas repasar (25 min). Abrí la ficha y copiala para ChatGPT.</p>
        </div>
      </div>

      <h2>Cronograma de Patología</h2>
      <p className="tenue chico">Según tu itinerario de finales. Planificado para rendir el 14/12; si es el 17/12, usá 15 y 16 para simulacro y errores. Nada se marca solo: tildá cada día cuando lo termines.</p>
      {[1, 2].map((v) => (
        <section key={v}>
          <h3>{v === 1 ? 'Primera vuelta (26/11 – 08/12) · 2 h/día' : 'Segunda vuelta (09/12 – 17/12) · recuperar y corregir'}</h3>
          <ol className="crono">
            {DIAS.filter((d) => d.vuelta === v).map((d) => <DiaFila key={d.fecha} d={d} hoy={hoy} />)}
          </ol>
        </section>
      ))}

      <Progreso />
    </div>
  );
}

function DiaFila({ d, hoy }: { d: Dia; hoy: string }) {
  const est = useEstado();
  const [abierta, setAbierta] = useState(false);
  const [msg, setMsg] = useState('');
  const [cargando, setCargando] = useState(false);
  const rep = fechasDeRepaso(d);
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(textoFicha(d));
      setMsg('Copiada. Pegala en ChatGPT.');
    } catch {
      setMsg('No se pudo copiar: usá «Descargar ficha».');
    }
  };
  return (
    <li id={`d-${d.fecha}`} className={`crono__dia ${d.fecha === hoy ? 'hoy' : ''} ${est.dias[d.fecha] ? 'hecho' : ''} ${d.final ? 'final' : ''}`}>
      <div className="crono__cab">
        <label className="check">
          <input type="checkbox" checked={!!est.dias[d.fecha]} onChange={() => toggleDia(d.fecha)} aria-label={`Marcar ${fechaCorta(d.fecha)} como estudiado`} />
        </label>
        <span className="crono__f">{fechaCorta(d.fecha)}</span>
        <div className="crono__t">
          <b>{d.titulo}</b>
          <small>
            {d.temas.map((id) => temaPorId(id)).filter(Boolean).map((t, i) => <span key={t!.id}>{i > 0 && ' · '}<Link to={`/tema/${t!.id}`}>{t!.num} {t!.titulo}</Link></span>)}
            {d.repasa.length > 0 && <span className="crono__rep"> ↻ repasar: {d.repasa.map(fechaCorta).join(' y ')}</span>}
          </small>
        </div>
        <button type="button" className="btn btn--chico" onClick={() => setAbierta(!abierta)} aria-expanded={abierta}>Ficha</button>
      </div>
      {abierta && (
        <div className="ficha">
          <p className="chico">
            Estudio: <b>{fechaCorta(d.fecha)}</b> · Repaso: <b>{rep.length ? rep.map(fechaCorta).join(', ') : 'segunda vuelta'}</b>
            {d.tareas && <> · {d.tareas.join(' ')}</>}
          </p>
          <label className="chico" htmlFor={`nota-${d.fecha}`}>Errores o dudas de este día (se agregan a la ficha):</label>
          <textarea id={`nota-${d.fecha}`} rows={2} defaultValue={est.notas[d.fecha] ?? ''} onBlur={(e) => guardarNota(d.fecha, e.target.value)} />
          <div className="fila">
            <button type="button" className="btn btn--pri" onClick={copiar}>Copiar para ChatGPT</button>
            <button type="button" className="btn" onClick={() => descargar(`ficha-pato-${d.fecha}.txt`, textoFicha(d))}>Descargar ficha</button>
            {d.temas.length > 0 && (
              <button
                type="button"
                className="btn"
                disabled={cargando}
                onClick={async () => {
                  setCargando(true);
                  try {
                    const h = await htmlLaminas(d);
                    descargar(`laminas-${d.fecha}-SIN-respuestas.html`, h.preguntas, 'text/html');
                    descargar(`laminas-${d.fecha}-SOLUCIONES.html`, h.soluciones, 'text/html');
                  } finally {
                    setCargando(false);
                  }
                }}
              >
                {cargando ? 'Preparando…' : 'Descargar láminas + soluciones'}
              </button>
            )}
          </div>
          {msg && <p className="chico ok">{msg}</p>}
          <details>
            <summary>Ver el texto de la ficha</summary>
            <pre className="ficha__pre">{textoFicha(d)}</pre>
          </details>
        </div>
      )}
    </li>
  );
}

function Progreso() {
  const ref = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState('');
  return (
    <section className="progreso">
      <h2>Progreso en este dispositivo</h2>
      <p className="tenue chico">Se guarda solo en este navegador. Para pasarlo a otro dispositivo, exportalo e importalo allá.</p>
      <div className="fila">
        <button type="button" className="btn" onClick={() => descargar(`pato-progreso-${hoyISO()}.json`, exportar(), 'application/json')}>Exportar progreso</button>
        <button type="button" className="btn" onClick={() => ref.current?.click()}>Importar progreso</button>
        <input
          ref={ref}
          type="file"
          accept="application/json,.json"
          hidden
          onChange={async (e) => {
            const f = e.target.files?.[0];
            if (!f) return;
            try {
              importar(await f.text());
              setMsg('Progreso importado.');
            } catch (er) {
              setMsg(String((er as Error).message));
            }
          }}
        />
        <button type="button" className="btn btn--mal" onClick={() => { if (confirmarBorrado()) borrarTodo(); }}>Borrar progreso</button>
      </div>
      {msg && <p className="chico">{msg}</p>}
    </section>
  );
}
function confirmarBorrado() {
  // Doble clic intencional en lugar de un diálogo bloqueante.
  const k = 'pato-final:borrar';
  const t = Number(sessionStorage.getItem(k) || 0);
  if (Date.now() - t < 4000) {
    sessionStorage.removeItem(k);
    return true;
  }
  sessionStorage.setItem(k, String(Date.now()));
  alertaSuave('Tocá «Borrar progreso» otra vez en los próximos 4 segundos para confirmar.');
  return false;
}
function alertaSuave(t: string) {
  const d = document.createElement('div');
  d.className = 'toast';
  d.textContent = t;
  document.body.appendChild(d);
  setTimeout(() => d.remove(), 4000);
}
