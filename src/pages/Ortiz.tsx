import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ENFS, enfPorId, TEMAS, type EnfCtx } from '@/data';
import { dichoDe, NIVELES, prioridad, type Nivel } from '@/data/profe';
import { EXAMENES, type Caso } from '@/data/examenes';
import { Campo } from '@/components/Bloques';
import { Imagen } from '@/components/Imagen';
import { Rich } from '@/components/Rich';
import { DichoProfe } from '@/components/Profe';

const ORDEN: Nivel[] = [1, 2, 3, 0];

/** Puerta de entrada cuando hay poco tiempo: lo que la profe dijo que toma, en orden. */
export function Ortiz() {
  const [sp, setSp] = useSearchParams();
  const ver = sp.get('ver') === 'ex' ? 'ex' : sp.get('ver') === 'teo' ? 'teo' : (Number(sp.get('ver') ?? 1) as Nivel);
  const era = sp.get('era') || '';
  const set = (k: string, v: string) => { const n = new URLSearchParams(sp); if (v) n.set(k, v); else n.delete(k); setSp(n, { replace: true }); };
  const grupos = useMemo(() => {
    const g: Record<Nivel, EnfCtx[]> = { 0: [], 1: [], 2: [], 3: [] };
    for (const e of [...ENFS].sort((a, b) => prioridad(a) - prioridad(b))) {
      const d = dichoDe(e);
      if (d && (!era || String(e.tema.era) === era)) g[d.nivel].push(e);
    }
    return g;
  }, [era]);
  return (
    <div className="pag pag--ancha">
      <p className="kicker">Fuente principal</p>
      <h1>Lo que toma Ortiz</h1>
      <p className="tenue">Lo que dijo y mostró en sus clases y repasos, con sus palabras y el minuto. Si tenés poco tiempo: <b>Indispensable</b> → <b>Teoría (choice)</b> → <b>Sus exámenes</b> → <b>Entra</b>.</p>
      <p className="tenue">Son <b>dos instancias</b>: primero el <b>choice</b> (teoría de sus PowerPoints) y después el <b>desarrollo de imágenes</b>.</p>
      <div className="aviso aviso--oro">
        <b>Ojo:</b> casi todo lo dijo para los <b>parciales</b> de cada ERA (10 choice + casos con imágenes), no para el final. Lo único que reservó para el <b>final</b> son las <b>glomerulopatías</b>. De ERA 1 no hay audio: son las consignas impresas de su repaso.
      </div>
      <div className="chips" role="group" aria-label="Qué ver">
        {ORDEN.slice(0, 1).map((n) => <button key={n} type="button" className={`chip ${ver === n ? 'on' : ''}`} onClick={() => set('ver', String(n))}>{NIVELES[n].t} ({grupos[n].length})</button>)}
        <button type="button" className={`chip ${ver === 'teo' ? 'on' : ''}`} onClick={() => set('ver', 'teo')}>Teoría (choice)</button>
        <button type="button" className={`chip ${ver === 'ex' ? 'on' : ''}`} onClick={() => set('ver', 'ex')}>Sus exámenes ({EXAMENES.reduce((a, x) => a + x.casos.length, 0)} casos)</button>
        {ORDEN.slice(1).map((n) => <button key={n} type="button" className={`chip ${ver === n ? 'on' : ''}`} onClick={() => set('ver', String(n))}>{NIVELES[n].t} ({grupos[n].length})</button>)}
      </div>
      {ver === 'teo' ? <Teoria /> : ver === 'ex' ? (
        <>
          <p className="tenue">Consignas que mostró en pantalla. Respondé en papel antes de revelar. Las respuestas modelo las armó la app.</p>
          {EXAMENES.map((x) => (
            <section key={x.id}>
              <h2>{x.titulo}</h2>
              <p className="tenue chico">{x.fuente}</p>
              {x.casos.map((c) => <CasoExamen key={c.id} c={c} />)}
            </section>
          ))}
        </>
      ) : (
        <>
          <div className="filtros">
            <label>ERA
              <select value={era} onChange={(e) => set('era', e.target.value)}>
                <option value="">Todas</option>
                {[1, 2, 3].map((n) => <option key={n} value={n}>ERA {n}</option>)}
              </select>
            </label>
            <span className="tenue chico">{NIVELES[ver].d}</span>
            {ver !== 0 && <Link className="btn btn--chico" to={`/simulador?prof=${ver}${era ? `&era=${era}` : ''}`}>Practicar estas láminas</Link>}
          </div>
          {grupos[ver].length === 0 && <p className="tenue">No hay patologías en este nivel para esa ERA.</p>}
          {grupos[ver].map((e) => <Ficha key={e.id} e={e} />)}
        </>
      )}
    </div>
  );
}

/** Teoría de sus PowerPoints, por tema. Riñón va abierto: las glomerulopatías son lo que reservó para el final. */
function Teoria() {
  const temas = TEMAS.filter((t) => t.entender.some((s) => s.power)).sort((a, b) => Number(b.id === 'renal') - Number(a.id === 'renal'));
  return (
    <>
      <p className="tenue">Teoría que está en sus PowerPoints, resumida. «Ojo» marca los errores de la diapositiva. Lo que falta de cada tema (por ejemplo, toda la ERA 1) está en «Para entenderlo».</p>
      {temas.map((t) => (
        <details key={t.id} className="lamina" open={t.id === 'renal'}>
          <summary><b>{t.num} {t.titulo}</b></summary>
          {t.entender.filter((s) => s.power).map((s) => <section key={s.titulo}><h3>{s.titulo}</h3><Rich t={s.texto} /></section>)}
          <div className="fila">
            <Link className="btn btn--pri" to={`/tema/${t.id}?paso=5`}>Practicar el choice</Link>
            <Link className="btn" to={`/tema/${t.id}?paso=2`}>Para entenderlo</Link>
          </div>
        </details>
      ))}
    </>
  );
}

function Ficha({ e }: { e: EnfCtx }) {
  const suyas = e.imgs.filter((i) => i.profe);
  const imgs = (suyas.length ? suyas : e.imgs).slice(0, 4);
  return (
    <article className="lamina" id={e.id}>
      <header>
        <h3>{e.nombre}</h3>
        <p className="tenue">ERA {e.tema.era} · {e.organo}</p>
      </header>
      <DichoProfe e={e} />
      {imgs.length > 0 && <div className={`lamina__imgs n${Math.min(imgs.length, 3)}`}>{imgs.map((i) => <Imagen key={i.src} img={i} />)}</div>}
      <div className="lamina__campos">
        {e.macro && <Campo k="macro">{e.macro}</Campo>}
        {e.micro && <Campo k="micro">{e.micro}</Campo>}
        <Campo k="clave">{e.clave}</Campo>
        {e.teoria && <Campo k="teoria">{e.teoria}</Campo>}
        {e.respuesta && <Campo k="examen"><i>{e.respuesta}</i></Campo>}
      </div>
      <p className="chico"><Link to={`/tema/${e.tema.id}?paso=3#${e.id}`}>Ver la lámina completa en {e.tema.num} {e.tema.titulo}</Link></p>
    </article>
  );
}

function CasoExamen({ c }: { c: Caso }) {
  const [ver, setVer] = useState(false);
  const imgs = (!c.imgAlRevelar || ver) && <div className={`lamina__imgs n${Math.min(c.imgs.length, 3)}`}>{c.imgs.map((i) => <Imagen key={i.src} img={i} ciega={!ver} />)}</div>;
  return (
    <article className="lamina">
      <header><h3>{c.titulo}</h3></header>
      <p>{c.enunciado}</p>
      {c.nota && <p className="tenue chico">{c.nota}</p>}
      {imgs}
      <ol className="caso">
        {c.preguntas.map((p) => <li key={p.q}><b>{p.q}</b>{ver && <p>{p.a}</p>}</li>)}
      </ol>
      <div className="fila">
        <button type="button" className="btn btn--pri" onClick={() => setVer(!ver)}>{ver ? 'Ocultar respuestas' : 'Revelar respuestas'}</button>
        {ver && c.enf.map((id) => enfPorId(id)).map((e) => e && <Link key={e.id} className="btn" to={`/tema/${e.tema.id}?paso=3#${e.id}`}>{e.nombre}</Link>)}
      </div>
    </article>
  );
}
