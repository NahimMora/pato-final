import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Imagen } from '@/components/Imagen';
import { Inline, Rich } from '@/components/Rich';
import { borrarSesion, getEstado, guardarSesion, registrarIntento, registrarMC, useEstado } from '@/lib/store';
import {
  BANCO_ORTIZ, CHOICES_ORTIZ, ERAS_ORTIZ, IMAGENES_ORTIZ, META_PROMOCION,
  MODELOS_ORTIZ, MODELO_IMAGENES, REPASO_ORTIZ, TITULO_ORTIZ, type ChoiceOrtiz,
} from '@/data/ortiz18';
import { temaPorId, type EnfCtx } from '@/data';
import { DICHOS } from '@/data/profe';
import { DEFINITIVO, TITULO_DEFINITIVO } from '@/data/definitivo';
import { Definitivo } from './Definitivo';
import { MisErrores } from './MisErrores';

type Vista = 'inicio' | 'repaso' | 'laminas' | 'desarrollo' | 'definitivo' | 'errores' | `era-${number}` | `modelo-${number}`;
const dichoDe = (enf: EnfCtx) => DICHOS.find((d) => d.enf === enf.id);
const mamaOrtiz = temaPorId('mama');

function Ficha({ enf }: { enf: EnfCtx }) {
  const dicho = dichoDe(enf);
  const datos = [
    ['Definición y tipo de lesión', enf.origen],
    ['Característica distintiva', enf.clave],
    ['Macroscopía', enf.macro],
    ['Microscopía', enf.micro],
    [dicho?.pide || dicho?.cita ? 'Dato destacado por Ortiz' : 'Dato de examen',
      dicho?.pide ?? dicho?.cita ?? enf.teoria ?? enf.respuesta],
  ];
  return <div className="rich">
    <p><strong>{enf.nombre}</strong></p>
    {datos.map(([label, valor]) => <p key={label}><b>{label}.</b> <Inline t={valor ?? 'Sin descripción en la ficha de origen.'} /></p>)}
    {dicho && <p className="tenue">{dicho.fuente}</p>}
    <Link to={`/tema/${enf.tema.id}`}>Ver ficha y teoría del tema</Link>
  </div>;
}

function Choice({ preguntas, simulacro, clave, nombre }: { preguntas: ChoiceOrtiz[]; simulacro: boolean; clave: string; nombre: string }) {
  const previa = getEstado().sesiones[clave];
  const [respuestas, setRespuestasRaw] = useState<Record<string, number>>(previa?.respuestas ?? {});
  const [finalizado, setFinalizado] = useState(false);
  const [indice, setIndiceRaw] = useState(Math.min(previa?.indice ?? 0, preguntas.length - 1));
  const setRespuestas = (r: Record<string, number>) => {
    setRespuestasRaw(r);
    guardarSesion(clave, r, indice);
    for (const q of preguntas) if (r[q.id] != null && r[q.id] !== respuestas[q.id]) registrarMC(q.id, r[q.id] === q.correcta, r[q.id]);
  };
  const setIndice = (i: number) => { setIndiceRaw(i); guardarSesion(clave, respuestas, i); };
  const actual = preguntas[indice];
  if (!actual) return <p>Banco en preparación.</p>;
  const total = Object.keys(respuestas).length;
  const aciertos = preguntas.filter((p) => respuestas[p.id] === p.correcta).length;
  function finalizar() {
    for (const p of preguntas) registrarMC(p.id, respuestas[p.id] === p.correcta, respuestas[p.id]);
    registrarIntento(clave, nombre, aciertos, preguntas.length);
    borrarSesion(clave);
    setFinalizado(true);
  }
  if (finalizado) return <>
    <h3>{aciertos}/{preguntas.length}{simulacro && (aciertos >= META_PROMOCION ? ' · Promocionaste' : ' · Debajo del umbral de promoción')}</h3>
    <button className="btn" onClick={() => { setIndiceRaw(0); setRespuestasRaw({}); setFinalizado(false); }}>Reintentar</button>
    <ol>
      {preguntas.map((p) => <li key={p.id} className="rich">
        <details open={respuestas[p.id] !== p.correcta}>
          <summary>{respuestas[p.id] === p.correcta ? 'Correcta' : 'Error'} · {p.enunciado}</summary>
          <p>Tu respuesta: {p.opciones[respuestas[p.id]]}. <b>Correcta: {p.opciones[p.correcta]}.</b></p>
          <p>{p.explica}</p>
          <p className="tenue">{p.fuente} · <Link to={`/tema/${p.tema.id}`}>{p.tema.titulo}</Link></p>
        </details>
      </li>)}
    </ol>
  </>;
  return <section className="rich">
    <p aria-live="polite">Pregunta {indice + 1} de {preguntas.length} · {total} respondidas</p>
    <fieldset key={actual.id}>
      <legend>{actual.enunciado}</legend>
      {actual.recordada && <p className="tenue">Recordada del lunes 14/12 · reconstrucción</p>}
      {actual.opciones.map((opcion, i) => {
        const respondida = respuestas[actual.id] != null;
        const marca = !respondida ? '' : i === actual.correcta ? '✓ ' : i === respuestas[actual.id] ? '✗ ' : '';
        const fondo = !respondida ? undefined : i === actual.correcta ? 'var(--verde-f)' : i === respuestas[actual.id] ? 'var(--rosa-f)' : undefined;
        return <label key={opcion} style={{ display: 'block', padding: '0.35rem', borderRadius: 8, background: fondo }}>
          <input type="radio" name={actual.id} checked={respuestas[actual.id] === i} disabled={respondida}
            onChange={() => setRespuestas({ ...respuestas, [actual.id]: i })} /> {marca}{opcion}
        </label>;
      })}
      {respuestas[actual.id] != null && <div className={`preg__explica ${respuestas[actual.id] === actual.correcta ? 'ok' : 'mal'}`}>
        <strong>{respuestas[actual.id] === actual.correcta ? '¡Correcta!' : `Era: ${actual.opciones[actual.correcta]}.`}</strong> {actual.explica}
        <p className="tenue">{actual.fuente}</p>
      </div>}
    </fieldset>
    <div className="fila">
      <button className="btn" disabled={!indice} onClick={() => setIndice(indice - 1)}>Anterior</button>
      <button className="btn" disabled={indice === preguntas.length - 1} onClick={() => setIndice(indice + 1)}>Siguiente</button>
      <button className="btn" disabled={total === preguntas.length} onClick={() => setIndice(preguntas.findIndex((p) => respuestas[p.id] == null))}>Ir a pendiente</button>
      <button className="btn" disabled={total !== preguntas.length} onClick={finalizar}>Finalizar y corregir</button>
    </div>
  </section>;
}

function Desarrollo() {
  const [revelado, setRevelado] = useState(false);
  const [respuestas, setRespuestas] = useState(['', '']);
  return <section>
    {MODELO_IMAGENES.map(({ key, img, enf }, i) => <article className="tarjeta" key={key}>
      <h3>Imagen {i + 1}</h3>
      <Imagen img={img} ciega={!revelado} />
      <label>Tu desarrollo
        <textarea rows={5} style={{ width: '100%' }} value={respuestas[i]} readOnly={revelado}
          onChange={(e) => setRespuestas(respuestas.map((r, j) => i === j ? e.target.value : r))} />
      </label>
      {revelado && <Ficha enf={enf} />}
    </article>)}
    <button className="btn" disabled={respuestas.some((r) => !r.trim())}
      onClick={() => { if (revelado) setRespuestas(['', '']); setRevelado(!revelado); }}>
      {revelado ? 'Reiniciar' : 'Finalizar y revelar respuestas'}
    </button>
  </section>;
}

export function Ortiz18() {
  const [vista, setVista] = useState<Vista>('inicio');
  const { mc, sesiones, historial } = useEstado();
  const estadoDe = (clave: string) => {
    const s = sesiones[clave], u = historial.find((h) => h.clave === clave);
    return [s && `en curso: ${Object.keys(s.respuestas).length} respondidas`, u && `último: ${u.aciertos}/${u.total}`].filter(Boolean).join(' · ');
  };
  const preguntas = vista.startsWith('era-')
    ? BANCO_ORTIZ.filter((p) => p.tema.era === Number(vista.slice(4)))
    : (MODELOS_ORTIZ[Number(vista.slice(7)) - 1] ?? []).flatMap((id) => {
      const pregunta = CHOICES_ORTIZ.get(id);
      return pregunta ? [pregunta] : [];
    });
  return <div className="pag">
    <h1>{TITULO_ORTIZ}</h1>
    {vista !== 'inicio' && <button className="btn" onClick={() => setVista('inicio')}>Volver al examen Ortiz</button>}
    {vista === 'inicio' && <>
      <p>Viernes 18 de diciembre de 2026, por la mañana. Objetivo de práctica: 12/20 para promocionar.</p>
      <details className="rich">
        <summary>Qué se confirmó del lunes 14/12</summary>
        <p>Según tu compañera, fueron 20 choices textuales y se promocionaba con 12. Estimó 15 accesibles y 5 difíciles, unas cuatro de mama y tres de genital femenino. Si no se promocionaba, seguían dos imágenes para desarrollar.</p>
        <p>Recordó displasias CIN 2, CIN 3 y HSIL, metástasis prostáticas a columna y núcleos en ojos de Anita la Huerfanita. Los ítems marcados como recordados reconstruyen esos tres contenidos. También mencionó tuberculosis, linfomas y frecuencia de tumores cutáneos, con detalles insuficientes para recuperar los enunciados.</p>
        <p>En el audio se reconoce «leiomioma» al hablar de la segunda instancia. La otra imagen y los choices concretos de mama quedaron sin identificar.</p>
        <small>Fuente: audios de WhatsApp del 15/12, 14:46:11–14:46:13.</small>
      </details>
      <div className="inicio-grid">
        <button className="tarjeta" onClick={() => setVista('definitivo')}>
          <strong>{TITULO_DEFINITIVO}</strong><p>{DEFINITIVO.length} choices · cada respuesta justificada, con imágenes</p>
          <small>{estadoDe('definitivo')}</small>
        </button>
        {MODELOS_ORTIZ.map((ids, i) => <button key={i} className="tarjeta" disabled={!ids.length} onClick={() => setVista(`modelo-${i + 1}`)}>
          <strong>Simulacro Ortiz {i + 1}</strong><p>20 choices textuales · 15 accesibles y 5 difíciles</p>
          <small>{estadoDe(`ortiz18:modelo-${i + 1}`)}</small>
        </button>)}
        {ERAS_ORTIZ.map((era) => {
          const items = BANCO_ORTIZ.filter((p) => p.tema.era === era);
          return <button key={era} className={`tarjeta era-${era}`} onClick={() => setVista(`era-${era}`)}>
            <strong>Banco ERA {era}</strong><p>{items.filter((p) => mc[p.id]).length}/{items.length} practicadas</p>
            <small>{estadoDe(`ortiz18:era-${era}`)}</small>
          </button>;
        })}
        <button className="tarjeta" onClick={() => setVista('errores')}><strong>Mis errores para ChatGPT</strong><p>Todas las que fallaste, con texto listo para copiar</p></button>
        <button className="tarjeta" onClick={() => setVista('repaso')}>Lo que tengo que saber sí o sí para promocionar</button>
        <button className="tarjeta" onClick={() => setVista('laminas')}>Imágenes prioritarias de Ortiz</button>
        <button className="tarjeta" onClick={() => setVista('desarrollo')}>Simulacro de dos imágenes</button>
      </div>
      {historial.length > 0 && <details className="rich" open>
        <summary>Mis resultados ({historial.length})</summary>
        <ul>{historial.slice(0, 15).map((h) => <li key={h.ts}>{h.fecha} · {h.nombre}: <b>{h.aciertos}/{h.total}</b></li>)}</ul>
        <small>Se guardan en este dispositivo. Para pasarlos a otro, descargá el progreso desde Repasos.</small>
      </details>}
    </>}
    {preguntas.length > 0 && <>
      <h2>{vista.startsWith('modelo-') ? 'Simulacro Ortiz ' + vista.slice(7) : 'Banco ERA ' + vista.slice(4)}</h2>
      <Choice key={vista} preguntas={preguntas} simulacro={vista.startsWith('modelo-')} clave={`ortiz18:${vista}`} nombre={vista.startsWith('modelo-') ? 'Simulacro Ortiz ' + vista.slice(7) : 'Banco ERA ' + vista.slice(4)} />
    </>}
    {vista === 'errores' && <><h2>Mis errores para ChatGPT</h2><MisErrores /></>}
    {vista === 'definitivo' && <><h2>{TITULO_DEFINITIVO}</h2><Definitivo /></>}
    {vista === 'repaso' && <section>
      <h2>Lo que tengo que saber sí o sí para promocionar</h2>
      {ERAS_ORTIZ.map((era) => <section key={era}><h3>ERA {era}</h3>
        {REPASO_ORTIZ.filter(({ enf }) => enf.tema.era === era).map(({ enf, dicho }) =>
          <details className="tarjeta" key={enf.id}><summary>{enf.nombre} · {dicho?.nivel === 1 ? 'Prioridad 1' : dicho?.nivel === 2 ? 'Prioridad 2' : 'Refuerzo'}</summary>
            <Ficha enf={enf} />
          </details>)}
        {era === 3 && mamaOrtiz?.entender.filter((s) => s.power).map((s) =>
          <details className="tarjeta" key={s.titulo}><summary>{s.titulo} · PowerPoint de Ortiz</summary>
            <Rich t={s.texto} />
          </details>)}
      </section>)}
    </section>}
    {vista === 'laminas' && <section>
      <h2>Imágenes prioritarias de Ortiz</h2>
      <div className="inicio-grid">{IMAGENES_ORTIZ.map(({ key, img, enf }, i) =>
        <article key={key} className="tarjeta"><Imagen img={img} ciega chica />
          <details><summary>Revelar ficha de la imagen {i + 1}</summary><Ficha enf={enf} /><small>{img.ref}</small></details>
        </article>)}</div>
    </section>}
    {vista === 'desarrollo' && <><h2>Simulacro de dos imágenes</h2><Desarrollo /></>}
  </div>;
}
