import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useParams, useSearchParams } from 'react-router-dom';
import { TEMAS, temaPorId, enfPorId } from '@/data';
import type { Enf, Tema } from '@/data/tipos';
import { Mapa } from '@/components/Mapa';
import { Rich, Inline } from '@/components/Rich';
import { Imagen, PuntoOrigen } from '@/components/Imagen';
import { Campo, PreguntaDev, PreguntaMC, Tabla } from '@/components/Bloques';
import { DichoProfe, EtiquetaProfe } from '@/components/Profe';
import { marcarPaso, registrarLamina, TIPOS_ERROR, type TipoError } from '@/lib/store';

const PASOS = ['Mapa', 'Para entenderlo', 'Macro y micro', 'Práctica visual', 'Evaluación'];

export function TemaPage() {
  const { id } = useParams();
  const [sp, setSp] = useSearchParams();
  const t = temaPorId(id || '');
  const paso = Math.min(5, Math.max(1, Number(sp.get('paso')) || 1));
  useEffect(() => {
    if (t) marcarPaso(t.id, paso);
  }, [t, paso]);
  if (!t) return <div className="pag"><p>Tema no encontrado. <Link to="/eras">Volver al temario</Link></p></div>;
  const i = TEMAS.indexOf(t);
  const ant = TEMAS[i - 1], sig = TEMAS[i + 1];
  const ir = (p: number) => {
    setSp({ paso: String(p) });
    window.scrollTo({ top: 0 });
  };
  return (
    <div className="pag pag--ancha">
      <nav className="miga" aria-label="Ubicación">
        <Link to={`/era/${t.era}`}>ERA {t.era}</Link> › <span>{t.sistema}</span>
      </nav>
      <p className="kicker">Tema {t.num}</p>
      <h1>{t.titulo}</h1>
      <p className="tenue">{t.resumen}</p>
      <ol className="pasos" aria-label="Pasos del tema">
        {PASOS.map((p, k) => (
          <li key={p}>
            <button type="button" className={paso === k + 1 ? 'activo' : ''} onClick={() => ir(k + 1)} aria-current={paso === k + 1 ? 'step' : undefined}>
              <b>{k + 1}</b> {p}
            </button>
          </li>
        ))}
      </ol>

      {paso === 1 && <PasoMapa t={t} />}
      {paso === 2 && <PasoEntender t={t} />}
      {paso === 3 && <PasoLaminas t={t} />}
      {paso === 4 && <PasoPractica t={t} />}
      {paso === 5 && <PasoEvaluacion t={t} />}

      <div className="pie-tema">
        {paso > 1 ? <button type="button" className="btn" onClick={() => ir(paso - 1)}>← {PASOS[paso - 2]}</button> : ant ? <Link className="btn" to={`/tema/${ant.id}`}>← {ant.num} {ant.titulo}</Link> : <span />}
        {paso < 5 ? <button type="button" className="btn btn--pri" onClick={() => ir(paso + 1)}>{PASOS[paso]} →</button> : sig ? <Link className="btn btn--pri" to={`/tema/${sig.id}`}>Siguiente: {sig.num} {sig.titulo} →</Link> : <span />}
      </div>
    </div>
  );
}

function PasoMapa({ t }: { t: Tema }) {
  return (
    <>
      {t.ojo && (
        <div className="aviso aviso--rosa">
          <b>Lo que marcó la profe / los finales</b>
          <ul>{t.ojo.map((o) => <li key={o}><Inline t={o} /></li>)}</ul>
        </div>
      )}
      <Mapa mapa={t.mapa} titulo="Mapa del tema" />
      {t.enfs.length > 0 && (
        <>
          <h2>Cada nombre con su pista</h2>
          <ul className="pistas">
            {t.enfs.map((e) => (
              <li key={e.id}>
                <Link to={`?paso=3#${e.id}`}><b>{e.nombre}</b></Link> <EtiquetaProfe e={e} />
                <span>{e.origen}</span>
                <span className="pistas__clave">🔑 {e.clave}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}

function PasoEntender({ t }: { t: Tema }) {
  const [k, setK] = useState(0);
  const s = t.entender[k];
  return (
    <section className="diapos">
      <div className="diapo">
        {s.img && <div className="diapo__img"><Imagen img={s.img} /></div>}
        <div className="diapo__txt">
          <p className="kicker">{k + 1} / {t.entender.length}{s.power && ' · Teoría del PowerPoint de Ortiz'}</p>
          <h2>{s.titulo}</h2>
          <Rich t={s.texto} />
        </div>
      </div>
      <div className="diapos__nav">
        <button type="button" className="btn" disabled={k === 0} onClick={() => setK(k - 1)}>← Anterior</button>
        <span className="puntos">{t.entender.map((_, j) => <button type="button" key={j} className={j === k ? 'on' : ''} onClick={() => setK(j)} aria-label={`Diapositiva ${j + 1}`} />)}</span>
        <button type="button" className="btn" disabled={k === t.entender.length - 1} onClick={() => setK(k + 1)}>Siguiente →</button>
      </div>
    </section>
  );
}

export function Lamina({ e, sinMarcas, soloRepaso }: { e: Enf; sinMarcas?: boolean; soloRepaso?: boolean }) {
  const imgs = soloRepaso ? e.imgs.filter((i) => i.origen === 'repaso') : e.imgs;
  const confunde = (e.confunde ?? []).map((c) => enfPorId(c)).filter(Boolean);
  return (
    <article className="lamina" id={e.id}>
      <header>
        <h3>{e.nombre}</h3>
        <p className="tenue">{e.origen} · <i>{e.organo}</i></p>
      </header>
      <DichoProfe e={e} />
      {imgs.length > 0 ? (
        <div className={`lamina__imgs n${Math.min(imgs.length, 3)}`}>
          {imgs.map((im) => <Imagen key={im.src + im.pie} img={im} sinMarcas={sinMarcas} />)}
        </div>
      ) : (
        <p className="tenue chico">{soloRepaso ? 'Sin imágenes de los repasos para esta patología.' : 'Sin imagen en el material: estudiala por la descripción.'}</p>
      )}
      <div className="lamina__campos">
        {e.macro && <Campo k="macro">{e.macro}</Campo>}
        {e.micro && <Campo k="micro">{e.micro}</Campo>}
        <Campo k="dx"><b>{e.nombre}</b></Campo>
        <Campo k="clave">{e.clave}</Campo>
        {e.teoria && <Campo k="teoria">{e.teoria}</Campo>}
        {e.respuesta && <Campo k="examen"><i>{e.respuesta}</i></Campo>}
        {imgs.some((i) => i.seVe) && (
          <div className="sevee">
            <b>En estas imágenes se ve:</b>
            <ul>{imgs.filter((i) => i.seVe).map((i) => <li key={i.src}>{i.seVe}</li>)}</ul>
          </div>
        )}
        {confunde.length > 0 && (
          <p className="chico">
            <b>No confundir con:</b>{' '}
            {confunde.map((c, j) => (
              <span key={c!.id}>{j > 0 && ' · '}<Link to={`/tema/${c!.tema.id}?paso=3#${c!.id}`}>{c!.nombre}</Link></span>
            ))}
          </p>
        )}
      </div>
    </article>
  );
}

function PasoLaminas({ t }: { t: Tema }) {
  const [sinMarcas, setSinMarcas] = useState(false);
  const [soloRepaso, setSoloRepaso] = useState(false);
  const loc = useLocation();
  useEffect(() => {
    if (loc.hash) setTimeout(() => document.getElementById(decodeURIComponent(loc.hash.slice(1)))?.scrollIntoView({ behavior: 'smooth' }), 80);
  }, [loc.hash]);
  if (t.enfs.length === 0)
    return (
      <>
        <p className="tenue">Este tema es de teoría (sin láminas). Repasalo en «Para entenderlo» y practicá en «Evaluación».</p>
        {t.cuadros?.map((c) => <Tabla key={c.titulo} c={c} />)}
      </>
    );
  return (
    <>
      <div className="controles">
        <label className="interruptor"><input type="checkbox" checked={sinMarcas} onChange={(e) => setSinMarcas(e.target.checked)} /><span>Ocultar anotaciones</span></label>
        <label className="interruptor"><input type="checkbox" checked={soloRepaso} onChange={(e) => setSoloRepaso(e.target.checked)} /><span>Solo imágenes de repasos <PuntoOrigen origen="repaso" /></span></label>
        <Leyenda />
      </div>
      <nav className="indice-lam" aria-label="Patologías del tema">
        {t.enfs.map((e) => <a key={e.id} href={`#${e.id}`} onClick={(ev) => { ev.preventDefault(); document.getElementById(e.id)?.scrollIntoView({ behavior: 'smooth' }); }}>{e.nombre}</a>)}
      </nav>
      {t.enfs.map((e) => <Lamina key={e.id} e={e} sinMarcas={sinMarcas} soloRepaso={soloRepaso} />)}
      {t.cuadros && t.cuadros.length > 0 && (
        <section>
          <h2>Cuadros comparativos</h2>
          {t.cuadros.map((c) => <Tabla key={c.titulo} c={c} />)}
        </section>
      )}
    </>
  );
}

export function Leyenda() {
  return (
    <p className="leyenda">
      <PuntoOrigen origen="repaso" conTexto /> <PuntoOrigen origen="ortiz" conTexto /> <PuntoOrigen origen="catedra" conTexto /> <PuntoOrigen origen="externa" conTexto />
    </p>
  );
}

/** Práctica: imagen sin datos → intento → revelar → autoevaluación. */
export function TarjetaPractica({ e, img, lamKey, modo = 'ident', onSig }: { e: Enf; img: import('@/data/tipos').Img; lamKey: string; modo?: 'ident' | 'nombre'; onSig?: () => void }) {
  const [ver, setVer] = useState(false);
  const [tipos, setTipos] = useState<TipoError[]>([]);
  const [hecho, setHecho] = useState<null | boolean>(null);
  useEffect(() => { setVer(false); setTipos([]); setHecho(null); }, [lamKey]);
  const responder = (ok: boolean) => {
    registrarLamina(lamKey, ok, tipos);
    setHecho(ok);
  };
  return (
    <article className="practica">
      <Imagen img={img} ciega={!ver} />
      {!ver ? (
        <div className="practica__preg">
          {modo === 'nombre' ? (
            <p><b>Decí el nombre EXACTO de la patología.</b> {img.tipo === 'macro' ? '(Macro)' : img.tipo === 'micro' ? '(Micro)' : ''}</p>
          ) : (
            <ol>
              <li>¿Qué órgano / tejido es?</li>
              <li>¿Qué patología es? (nombre exacto)</li>
              <li>Describí la {img.tipo === 'micro' || img.tipo === 'cito' ? 'micro' : 'macro'} como en el examen.</li>
              <li>¿Qué hallazgo te permite identificarla?</li>
            </ol>
          )}
          <button type="button" className="btn btn--pri" onClick={() => setVer(true)}>Revelar respuesta</button>
        </div>
      ) : (
        <div className="practica__resp">
          <p className="practica__dx">{e.nombre}</p>
          <p><EtiquetaProfe e={e} /></p>
          <p className="chico tenue">{e.organo} · {img.pie}</p>
          {modo === 'ident' && (
            <>
              {img.tipo !== 'micro' && e.macro && <Campo k="macro">{e.macro}</Campo>}
              {(img.tipo === 'micro' || img.tipo === 'cito') && e.micro && <Campo k="micro">{e.micro}</Campo>}
            </>
          )}
          <Campo k="clave">{e.clave}</Campo>
          {img.seVe && <p className="chico"><b>En esta imagen:</b> {img.seVe}</p>}
          {hecho === null ? (
            <div className="autoeval">
              <p><b>¿Cómo te fue?</b></p>
              <div className="fila">
                <button type="button" className="btn btn--ok" onClick={() => responder(true)}>✓ La saqué completa</button>
              </div>
              <p className="chico">Si fallaste, marcá en qué y guardala en el banco de errores:</p>
              <div className="chips">
                {TIPOS_ERROR.map((te) => (
                  <button type="button" key={te.id} className={`chip ${tipos.includes(te.id) ? 'on' : ''}`} onClick={() => setTipos((p) => (p.includes(te.id) ? p.filter((x) => x !== te.id) : [...p, te.id]))}>
                    {te.label}
                  </button>
                ))}
              </div>
              <button type="button" className="btn btn--mal" disabled={tipos.length === 0} onClick={() => responder(false)}>✗ Guardar error</button>
            </div>
          ) : (
            <div className="fila">
              <span className={hecho ? 'ok' : 'mal'}>{hecho ? 'Registrado como acierto.' : 'Guardada en el banco de errores.'}</span>
              {onSig && <button type="button" className="btn btn--pri" onClick={onSig}>Siguiente →</button>}
            </div>
          )}
        </div>
      )}
    </article>
  );
}

function PasoPractica({ t }: { t: Tema }) {
  const lista = useMemo(
    () => t.enfs.flatMap((e) => e.imgs.filter((i) => i.tipo !== 'esquema').map((img) => ({ e, img, key: `${e.id}|${img.src}` }))).sort(() => Math.random() - 0.5),
    [t],
  );
  const [k, setK] = useState(0);
  if (lista.length === 0) return <p className="tenue">Este tema no tiene láminas para practicar. Pasá a la evaluación.</p>;
  const it = lista[k % lista.length];
  return (
    <>
      <p className="tenue">Lámina {(k % lista.length) + 1} de {lista.length}. Intentá responder en voz alta o por escrito antes de revelar.</p>
      <TarjetaPractica e={it.e} img={it.img} lamKey={it.key} onSig={() => setK(k + 1)} />
      <div className="fila"><button type="button" className="btn" onClick={() => setK(k + 1)}>Saltar →</button><Link className="btn" to={`/simulador?tema=${t.id}`}>Abrir en el simulador</Link></div>
    </>
  );
}

function PasoEvaluacion({ t }: { t: Tema }) {
  const mc = t.preguntas.filter((p) => p.tipo === 'mc');
  const dev = t.preguntas.filter((p) => p.tipo === 'dev');
  return (
    <>
      <p className="tenue">Las etiquetas indican si es una <b>pregunta real de final</b>, una <b>consigna de Ortiz</b> o una <b>pregunta generada</b>. Que haya salido antes no garantiza que vuelva a salir.</p>
      {mc.length > 0 && <h2>Multiple choice</h2>}
      {mc.map((p) => <PreguntaMC key={p.id} p={p} />)}
      {dev.length > 0 && <h2>Para desarrollar</h2>}
      {dev.map((p) => <PreguntaDev key={p.id} p={p} />)}
    </>
  );
}
