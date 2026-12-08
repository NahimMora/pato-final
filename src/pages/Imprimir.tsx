import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ERAS, imgUrl } from '@/data';
import type { Enf, Img, NodoMapa, Tema } from '@/data/tipos';
import { useState } from 'react';
import { Marcas, ORIGEN } from '@/components/Imagen';
import { dichoDe, NIVELES } from '@/data/profe';
import { Rich, Inline } from '@/components/Rich';

/* Apunte A4 por ERA. Orden por bloque: mapa → introducción breve → láminas (macro, micro, dx, clave) → cuadros.
   Al final: mapas de repaso rápido. Todo en A4 vertical y corrido, sin hojas nuevas por tema, para no desperdiciar papel. Prioridad: MACRO, MICRO, DIAGNÓSTICO. */

const PRIO: Record<string, number> = { repaso: 0, ortiz: 1, catedra: 2, externa: 3 };
/** Hasta 3 imágenes por patología: primero las de repasos, con macro y micro si existen. */
function elegirImgs(e: Enf): Img[] {
  const xs = e.imgs.filter((i) => i.tipo !== 'esquema').sort((a, b) => Number(!!b.profe) - Number(!!a.profe) || PRIO[a.origen] - PRIO[b.origen]);
  const out: Img[] = [];
  const macro = xs.find((i) => i.tipo === 'macro' || i.tipo === 'clinica');
  const micro = xs.find((i) => i.tipo === 'micro' || i.tipo === 'cito');
  if (macro) out.push(macro);
  if (micro) out.push(micro);
  for (const i of xs) if (out.length < 3 && !out.includes(i)) out.push(i);
  return out.slice(0, 3);
}

function corto(s?: string, max = 150) {
  if (!s) return '—';
  const p = s.split(/(?<=\.)\s/)[0];
  return p.length > max ? p.slice(0, max).replace(/\s\S*$/, '') + '…' : p;
}

function PMapa({ n, nivel = 0 }: { n: NodoMapa; nivel?: number }) {
  return (
    <div className={`pm n${nivel} t-${n.tono ?? 'base'}`}>
      <div className="pm__caja">
        <b className={n.enf ? 'pm__enf' : ''}>{n.label}</b>
        {n.nota && <span>{n.nota}</span>}
      </div>
      {n.hijos && <div className="pm__hijos">{n.hijos.map((h, i) => <PMapa key={i} n={h} nivel={nivel + 1} />)}</div>}
    </div>
  );
}

function PImg({ img }: { img: Img }) {
  const [asp, setAsp] = useState(4 / 3);
  return (
    <figure className="pf">
      <div className="pf__m">
        <span className="pf__l">
          <img src={imgUrl(img.src)} alt={img.pie} onLoad={(e) => setAsp(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight || 4 / 3)} />
          <Marcas img={img} aspecto={asp} />
        </span>
        <span className={`pf__o ${ORIGEN[img.origen].clase}`} title={ORIGEN[img.origen].label}><i /></span>
        <span className="pf__t">{img.tipo === 'clinica' ? 'CLÍNICA' : img.tipo.toUpperCase()}</span>
      </div>
      <figcaption>{img.pie} <small>· {img.ref}</small></figcaption>
    </figure>
  );
}

function PLamina({ e, n }: { e: Enf; n: string }) {
  const imgs = elegirImgs(e);
  const uno = imgs.length === 1;
  const d = dichoDe(e);
  const cab = <header className="pl__cab"><span className="pl__n">{n}</span><h4>{e.nombre}</h4>{d && <span className={`pl__prof n${d.nivel}`}>{NIVELES[d.nivel].t}</span>}<small>{e.organo}</small></header>;
  const figs = imgs.length > 0 && <div className={`pl__imgs c${imgs.length}`}>{imgs.map((i) => <PImg key={i.src} img={i} />)}</div>;
  const datos = (
      <dl className="pl__d">
        {d && (d.cita || d.pide) && <><dt className="k-profe">ORTIZ</dt><dd>{d.cita && <i>«{d.cita}» </i>}{d.pide}{d.ojo && <> <b>Ojo:</b> {d.ojo}</>}</dd></>}
        {e.macro && <><dt className="k-macro">MACRO</dt><dd>{e.macro}</dd></>}
        {e.micro && <><dt className="k-micro">MICRO</dt><dd>{e.micro}</dd></>}
        <dt className="k-dx">DX</dt><dd><b>{e.nombre}</b></dd>
        <dt className="k-clave">CLAVE</dt><dd>{e.clave}</dd>
        {e.teoria && <><dt className="k-teo">TEORÍA</dt><dd>{e.teoria}</dd></>}
      </dl>
  );
  /* Una imagen: imagen a la izquierda y texto al lado (lámina entera, no se parte).
     Varias: título + imágenes juntos en un bloque; el texto puede seguir en la hoja siguiente. */
  if (uno) return <article className="pl pl--1">{cab}<div className="pl__lado">{figs}{datos}</div></article>;
  return <article className="pl"><div className="pl__top">{cab}{figs}</div>{datos}</article>;
}

function PTema({ t }: { t: Tema }) {
  let k = 0;
  return (
    <section className="pt" id={`t-${t.id}`}>
      <header className="pt__cab">
        <span className="pt__num">{t.num}</span>
        <div><p className="pt__sis">ERA {t.era} · {t.sistema}</p><h2>{t.titulo}</h2></div>
      </header>
      <div className="pt__mapa"><PMapa n={t.mapa} /></div>
      {t.ojo && <div className="p-ojo"><b>Ojo (profe / finales):</b> {t.ojo.map((o, i) => <span key={i}>{i > 0 && ' · '}<Inline t={o} /></span>)}</div>}
      <div className="p-intro">
        <h3>Para entenderlo</h3>
        <Rich t={t.entender[0].texto} />
      </div>
      {t.entender.slice(1).filter((s) => t.sinOrtiz || s.power).map((s) => <div key={s.titulo} className="p-intro"><h3>{s.power && 'Teoría para el choice · '}{s.titulo}</h3><Rich t={s.texto} /></div>)}
      {t.enfs.map((e) => <PLamina key={e.id} e={e} n={`${t.num}.${++k}`} />)}
      {t.cuadros?.map((c) => (
        <div key={c.titulo} className="p-cuadro">
          <h4>{c.titulo}</h4>
          <table>
            <thead><tr>{c.cols.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
            <tbody>{c.filas.map((f, i) => <tr key={i}>{f.map((x, j) => <td key={j}>{x}</td>)}</tr>)}</tbody>
          </table>
        </div>
      ))}
    </section>
  );
}

export function Imprimir() {
  const { era } = useParams();
  const e = ERAS.find((x) => String(x.n) === era);
  useEffect(() => {
    document.documentElement.dataset.tema = 'impreso';
    document.title = e ? `Patologia_ERA${e.n}` : 'Apunte';
    return () => { document.documentElement.dataset.tema = localStorage.getItem('pato-final:tema-visual') === 'claro' ? 'claro' : 'oscuro'; };
  }, [e]);
  if (!e) return <p>ERA no encontrada.</p>;
  return (
    <div className="pr">
      <section className="pr-portada">
        <p className="pr-kicker">Apunte para el final · Dra. Ortiz</p>
        <h1>Patología — {e.titulo}</h1>
        <p className="pr-sub">{e.sub}</p>
        <div className="pr-como">
          <b>Cómo responder una lámina:</b> 1) <b>Macro</b>: órgano, localización, forma, color, superficie, bordes, única o múltiple, lo que se ve. 2) <b>Diagnóstico presuntivo</b>. 3) <b>Micro</b>: arquitectura, células, atipias, núcleo, citoplasma, necrosis, fibrosis, infiltrado, estructuras características. No inventes tamaños ni consistencias que la imagen no muestra.
        </div>
        <p className="pr-leyenda">
          {(['repaso', 'ortiz', 'catedra', 'externa'] as const).map((o) => <span key={o} className={`pf__o ${ORIGEN[o].clase}`}><i />{ORIGEN[o].label}</span>)}
        </p>
        <h3>Índice</h3>
        <ol className="pr-indice">
          {e.temas.map((t) => <li key={t.id}><span>{t.num}</span> {t.titulo} <small>({t.enfs.length ? `${t.enfs.length} láminas` : 'teoría'})</small></li>)}
          <li><span>★</span> Mapas de repaso rápido</li>
        </ol>
      </section>
      <section className="pr-general">
        <h2>Mapa general · ERA {e.n}</h2>
        <PMapa n={e.mapa} />
      </section>
      {e.temas.map((t) => <PTema key={t.id} t={t} />)}
      <section className="pr-repaso">
        <h2>★ Mapas de repaso rápido · ERA {e.n}</h2>
        <p className="pr-sub">Recorré mentalmente cada patología: nombre → macro → micro → dato distintivo.</p>
        {e.temas.filter((t) => t.enfs.length).map((t) => (
          <div key={t.id} className="rr">
            <h3>{t.num} {t.titulo}</h3>
            <table>
              <thead><tr><th>Patología</th><th>Macro</th><th>Micro</th><th>Dato distintivo</th></tr></thead>
              <tbody>
                {t.enfs.map((x) => (
                  <tr key={x.id}><th>{x.nombre}</th><td>{corto(x.macro)}</td><td>{corto(x.micro)}</td><td>{x.clave}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </section>
    </div>
  );
}
