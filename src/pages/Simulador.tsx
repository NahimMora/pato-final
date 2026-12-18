import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ERAS, LAMINAS, PREGUNTAS, TEMAS, enfPorId, norm, type Lamina } from '@/data';
import { dichoDe } from '@/data/profe';
import { TarjetaPractica, Leyenda } from './TemaPage';
import { Imagen } from '@/components/Imagen';
import { PreguntaMC } from '@/components/Bloques';
import { Mapa } from '@/components/Mapa';
import { quitarError, registrarIntento, registrarLamina, TIPOS_ERROR, useEstado, type TipoError } from '@/lib/store';

type Modo = 'ident' | 'nombre' | 'examen' | 'errores';
const MODOS: { id: Modo; t: string; d: string }[] = [
  { id: 'ident', t: 'Identificación', d: 'Imagen sin datos: órgano, patología, descripción y hallazgo clave.' },
  { id: 'nombre', t: 'Recuperar el nombre', d: 'Imagen, descripción o mapa incompleto: escribí solo el nombre exacto.' },
  { id: 'examen', t: 'Modo examen', d: 'Láminas mezcladas (las que se confunden, juntas) + multiple choice.' },
  { id: 'errores', t: 'Banco de errores', d: 'Las láminas que fallaste, por tipo de error.' },
];

function barajar<T>(a: T[]): T[] {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}
/** Mezcla, pero coloca juntas las láminas de patologías que se confunden entre sí. */
function mezclaConfundibles(ls: Lamina[]): Lamina[] {
  const pool = barajar(ls);
  const out: Lamina[] = [];
  const usados = new Set<string>();
  for (const l of pool) {
    if (usados.has(l.key)) continue;
    out.push(l); usados.add(l.key);
    const par = pool.find((x) => !usados.has(x.key) && (l.enf.confunde ?? []).includes(x.enf.id));
    if (par) { out.push(par); usados.add(par.key); }
  }
  return out;
}

/** Láminas de las patologías que la profe marcó hasta ese nivel; si mostró imágenes puntuales, solo esas. */
function enNivel(l: Lamina, max: number) {
  const n = dichoDe(l.enf)?.nivel;
  return !!n && n <= max && (!!l.img.profe || !l.enf.imgs.some((i) => i.profe));
}

export function Simulador() {
  const [sp, setSp] = useSearchParams();
  const modo = (sp.get('modo') as Modo) || 'ident';
  const era = sp.get('era') || 'todas';
  const sistema = sp.get('sis') || '';
  const temaId = sp.get('tema') || '';
  const soloRepaso = sp.get('rep') === '1';
  const prof = Number(sp.get('prof')) || 0;
  const set = (k: string, v: string) => { const n = new URLSearchParams(sp); if (v) n.set(k, v); else n.delete(k); if (k === 'era') { n.delete('sis'); n.delete('tema'); } setSp(n, { replace: true }); };

  const filtradas = useMemo(
    () => LAMINAS.filter((l) => (era === 'todas' || String(l.enf.tema.era) === era) && (!sistema || l.enf.tema.sistema === sistema) && (!temaId || l.enf.tema.id === temaId) && (!soloRepaso || l.img.origen === 'repaso') && (!prof || enNivel(l, prof))),
    [era, sistema, temaId, soloRepaso, prof],
  );
  const sistemas = [...new Set(TEMAS.filter((t) => era === 'todas' || String(t.era) === era).map((t) => t.sistema))];
  const temaSel = TEMAS.find((t) => t.id === temaId);

  return (
    <div className="pag pag--ancha">
      <p className="kicker">Simulador</p>
      <h1>Láminas</h1>
      <div className="modos" role="tablist">
        {MODOS.map((m) => (
          <button key={m.id} type="button" role="tab" aria-selected={modo === m.id} className={modo === m.id ? 'on' : ''} onClick={() => set('modo', m.id)}>
            <b>{m.t}</b><small>{m.d}</small>
          </button>
        ))}
      </div>
      {modo !== 'errores' && (
        <div className="filtros">
          <label>ERA
            <select value={era} onChange={(e) => set('era', e.target.value)}>
              <option value="todas">Todas</option>
              {ERAS.map((e) => <option key={e.n} value={e.n}>ERA {e.n}</option>)}
            </select>
          </label>
          <label>Sistema
            <select value={sistema} onChange={(e) => set('sis', e.target.value)}>
              <option value="">Todos</option>
              {sistemas.map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
          <label>Lo que toma Ortiz
            <select value={prof || ''} onChange={(e) => set('prof', e.target.value)}>
              <option value="">Todo</option>
              <option value="1">Solo indispensable</option>
              <option value="2">Indispensable + entra</option>
              <option value="3">+ lo de su repaso</option>
            </select>
          </label>
          {temaSel && <span className="chip on">Tema: {temaSel.titulo} <button type="button" onClick={() => set('tema', '')} aria-label="Quitar filtro de tema">×</button></span>}
          <label className="interruptor"><input type="checkbox" checked={soloRepaso} onChange={(e) => set('rep', e.target.checked ? '1' : '')} /><span>Solo imágenes de los repasos de Ortiz</span></label>
          <span className="tenue chico">{filtradas.length} láminas</span>
        </div>
      )}
      <Leyenda />
      {modo === 'ident' && <ModoIdent ls={filtradas} />}
      {modo === 'nombre' && <ModoNombre ls={filtradas} />}
      {modo === 'examen' && <ModoExamen ls={filtradas} era={era} />}
      {modo === 'errores' && <BancoErrores />}
    </div>
  );
}

function ModoIdent({ ls }: { ls: Lamina[] }) {
  const orden = useMemo(() => barajar(ls), [ls]);
  const [k, setK] = useState(0);
  if (!orden.length) return <p className="tenue">No hay láminas con ese filtro.</p>;
  const l = orden[k % orden.length];
  return (
    <>
      <p className="tenue">Lámina {(k % orden.length) + 1} de {orden.length}</p>
      <TarjetaPractica e={l.enf} img={l.img} lamKey={l.key} onSig={() => setK(k + 1)} />
      <button type="button" className="btn" onClick={() => setK(k + 1)}>Saltar →</button>
    </>
  );
}

function acierta(resp: string, nombre: string, alias: string[] = []) {
  const r = norm(resp);
  if (r.length < 4) return false;
  return [nombre, ...alias].some((n) => {
    const x = norm(n.replace(/\(.*?\)/g, ''));
    return x === r || x.includes(r) || r.includes(x);
  });
}

function ModoNombre({ ls }: { ls: Lamina[] }) {
  const [sub, setSub] = useState<'img' | 'desc' | 'mapa'>('img');
  const orden = useMemo(() => barajar(ls), [ls]);
  const enfs = useMemo(() => barajar([...new Map(ls.map((l) => [l.enf.id, l.enf])).values()].filter((e) => e.micro || e.macro)), [ls]);
  const temas = useMemo(() => barajar([...new Map(ls.map((l) => [l.enf.tema.id, l.enf.tema])).values()]), [ls]);
  const [k, setK] = useState(0);
  const [resp, setResp] = useState('');
  const [ver, setVer] = useState<null | boolean>(null);
  const sig = () => { setK(k + 1); setResp(''); setVer(null); };
  if (!orden.length) return <p className="tenue">No hay láminas con ese filtro.</p>;

  let objetivo: { nombre: string; alias?: string[]; key: string; id: string } | null = null;
  let estimulo: React.ReactNode = null;
  if (sub === 'img') {
    const l = orden[k % orden.length];
    objetivo = { nombre: l.enf.nombre, alias: l.enf.alias, key: l.key, id: l.enf.id };
    estimulo = <Imagen img={l.img} ciega={ver === null} />;
  } else if (sub === 'desc') {
    const e = enfs[k % enfs.length];
    const l = ls.find((x) => x.enf.id === e.id)!;
    objetivo = { nombre: e.nombre, alias: e.alias, key: l.key, id: e.id };
    const usarMicro = e.micro && (k % 2 === 0 || !e.macro);
    estimulo = (
      <div className="desc-ciega">
        <span className="campo__k">{usarMicro ? 'MICRO' : 'MACRO'}</span>
        <p>{usarMicro ? e.micro : e.macro}</p>
        <p className="chico tenue">Órgano: {e.organo}</p>
      </div>
    );
  }
  return (
    <>
      <div className="sub-modos">
        {(['img', 'desc', 'mapa'] as const).map((s) => (
          <button key={s} type="button" className={`chip ${sub === s ? 'on' : ''}`} onClick={() => { setSub(s); setK(0); setResp(''); setVer(null); }}>
            {s === 'img' ? 'Desde la imagen' : s === 'desc' ? 'Desde la descripción' : 'Mapa incompleto'}
          </button>
        ))}
      </div>
      {sub === 'mapa' ? (
        temas.length ? (
          <>
            <p className="tenue">Recorré el mapa e intentá decir cada nombre oculto antes de tocarlo.</p>
            <Mapa key={temas[k % temas.length].id} mapa={temas[k % temas.length].mapa} titulo={temas[k % temas.length].titulo} enlaces={false} />
            <button type="button" className="btn btn--pri" onClick={() => setK(k + 1)}>Otro mapa →</button>
          </>
        ) : null
      ) : (
        objetivo && (
          <article className="practica">
            {estimulo}
            <form className="nombre-form" onSubmit={(e) => { e.preventDefault(); const ok = acierta(resp, objetivo!.nombre, objetivo!.alias); setVer(ok); registrarLamina(objetivo!.key, ok, ok ? [] : ['nombre']); }}>
              <label htmlFor="resp-nombre"><b>Nombre exacto de la patología</b></label>
              <input id="resp-nombre" value={resp} onChange={(e) => setResp(e.target.value)} disabled={ver !== null} autoComplete="off" placeholder="Ej.: leiomioma" />
              {ver === null ? (
                <div className="fila"><button className="btn btn--pri" type="submit">Comprobar</button><button type="button" className="btn" onClick={() => { setVer(false); registrarLamina(objetivo!.key, false, ['nombre']); }}>No me acuerdo</button></div>
              ) : (
                <div className={`preg__explica ${ver ? 'ok' : 'mal'}`}>
                  <strong>{ver ? '¡Bien!' : 'Era:'}</strong> {objetivo.nombre}
                  {!ver && <p className="chico">Guardada en el banco de errores como «Olvidé el nombre». Si en realidad lo sabías con otras palabras, podés quitarla desde el banco.</p>}
                  <div className="fila"><button type="button" className="btn btn--pri" onClick={sig}>Siguiente →</button></div>
                </div>
              )}
            </form>
          </article>
        )
      )}
    </>
  );
}

function ModoExamen({ ls, era }: { ls: Lamina[]; era: string }) {
  const [n, setN] = useState(15);
  const [ronda, setRonda] = useState(0);
  const items = useMemo(() => {
    const lams = mezclaConfundibles(ls).slice(0, n);
    const pregs = barajar(PREGUNTAS.filter((p) => p.tipo === 'mc' && (era === 'todas' || String(p.tema.era) === era))).slice(0, Math.ceil(n / 3));
    const out: ({ t: 'lam'; l: Lamina } | { t: 'mc'; p: (typeof PREGUNTAS)[number] })[] = [];
    lams.forEach((l, i) => { out.push({ t: 'lam', l }); if (i % 3 === 2 && pregs.length) out.push({ t: 'mc', p: pregs.shift()! }); });
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ls, n, era, ronda]);
  const [k, setK] = useState(0);
  const [ok, setOk] = useState(0);
  if (!items.length) return <p className="tenue">No hay láminas con ese filtro.</p>;
  if (k >= items.length)
    return (
      <div className="tarjeta">
        <GuardarIntento aciertos={ok} total={items.filter((x) => x.t === 'mc').length} />
        <h2>Simulacro terminado</h2>
        <p>Multiple choice correctas: {ok}. Las láminas falladas quedaron en el banco de errores.</p>
        <div className="fila"><button type="button" className="btn btn--pri" onClick={() => { setK(0); setOk(0); setRonda(ronda + 1); }}>Otro simulacro</button><Link className="btn" to="/simulador?modo=errores">Ver errores</Link></div>
      </div>
    );
  const it = items[k];
  return (
    <>
      <div className="fila">
        <label>Cantidad de láminas <select value={n} onChange={(e) => { setN(Number(e.target.value)); setK(0); }}>{[10, 15, 25, 40].map((x) => <option key={x}>{x}</option>)}</select></label>
        <span className="tenue">Ítem {k + 1} de {items.length}</span>
      </div>
      <progress max={items.length} value={k} />
      {it.t === 'lam' ? (
        <TarjetaPractica e={it.l.enf} img={it.l.img} lamKey={it.l.key} onSig={() => setK(k + 1)} />
      ) : (
        <>
          <PreguntaMC key={it.p.id} p={it.p} onResp={(b) => b && setOk(ok + 1)} />
          <button type="button" className="btn btn--pri" onClick={() => setK(k + 1)}>Siguiente →</button>
        </>
      )}
    </>
  );
}

/** Guarda una sola vez el resultado del simulacro mixto al terminarlo. */
function GuardarIntento({ aciertos, total }: { aciertos: number; total: number }) {
  useEffect(() => { if (total) registrarIntento('laminas:examen', 'Simulacro de láminas (choice intercalados)', aciertos, total); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

function BancoErrores() {
  const est = useEstado();
  const [filtro, setFiltro] = useState<TipoError | ''>('');
  const [practicar, setPracticar] = useState(false);
  const [k, setK] = useState(0);
  const lista = Object.entries(est.errores)
    .filter(([, e]) => !e.resuelto && (!filtro || e.tipos.includes(filtro)))
    .map(([key, e]) => ({ key, e, lam: LAMINAS.find((l) => l.key === key) }))
    .filter((x) => x.lam)
    .sort((a, b) => b.e.veces - a.e.veces);
  const resueltos = Object.values(est.errores).filter((e) => e.resuelto).length;
  return (
    <>
      <div className="chips">
        <button type="button" className={`chip ${!filtro ? 'on' : ''}`} onClick={() => setFiltro('')}>Todos ({Object.values(est.errores).filter((e) => !e.resuelto).length})</button>
        {TIPOS_ERROR.map((t) => {
          const c = Object.values(est.errores).filter((e) => !e.resuelto && e.tipos.includes(t.id)).length;
          return <button key={t.id} type="button" className={`chip ${filtro === t.id ? 'on' : ''}`} onClick={() => setFiltro(t.id)}>{t.label} ({c})</button>;
        })}
      </div>
      {resueltos > 0 && <p className="tenue chico">{resueltos} errores ya corregidos (los acertaste después).</p>}
      {lista.length === 0 ? (
        <p className="tenue">No hay errores pendientes{filtro ? ' de este tipo' : ''}. Cuando falles una lámina en la práctica, aparece acá.</p>
      ) : practicar ? (
        <>
          <p className="tenue">Repaso de errores: {(k % lista.length) + 1} de {lista.length}</p>
          <TarjetaPractica e={lista[k % lista.length].lam!.enf} img={lista[k % lista.length].lam!.img} lamKey={lista[k % lista.length].key} onSig={() => setK(k + 1)} />
          <button type="button" className="btn" onClick={() => setPracticar(false)}>Ver lista</button>
        </>
      ) : (
        <>
          <button type="button" className="btn btn--pri" onClick={() => { setK(0); setPracticar(true); }}>Practicar estos {lista.length} errores</button>
          <ul className="errores">
            {lista.map(({ key, e, lam }) => {
              const enf = enfPorId(lam!.enf.id)!;
              return (
                <li key={key}>
                  <Imagen img={lam!.img} chica />
                  <div>
                    <b>{enf.nombre}</b>
                    <p className="chico">{e.tipos.map((t) => TIPOS_ERROR.find((x) => x.id === t)?.label).join(' · ')} — {e.veces} {e.veces === 1 ? 'vez' : 'veces'} (última: {e.ultima})</p>
                    <div className="fila">
                      <Link className="btn btn--chico" to={`/tema/${enf.tema.id}?paso=3#${enf.id}`}>Ver lámina</Link>
                      <button type="button" className="btn btn--chico" onClick={() => quitarError(key)}>Quitar</button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </>
  );
}
