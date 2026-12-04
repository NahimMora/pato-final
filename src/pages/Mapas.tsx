import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ERAS } from '@/data';
import { Mapa } from '@/components/Mapa';
import { pdfNombre, pdfUrl } from '@/lib/pdf';

export function Mapas() {
  const [era, setEra] = useState(1);
  const e = ERAS.find((x) => x.n === era)!;
  return (
    <div className="pag pag--ancha">
      <p className="kicker">Para memorizar</p>
      <h1>Mapas y apuntes PDF</h1>

      <section className="pdfs">
        <h2>Apuntes imprimibles (A4)</h2>
        <p className="tenue chico">Un apunte por ERA, en A4 corrido (sin hojas en blanco): descargalo e imprimilo desde el archivo. Incluye índice, mapa general y, por bloque, mapa → introducción breve → láminas con macro, micro y diagnóstico → cuadros. Al final, mapas de repaso rápido.</p>
        <div className="inicio-grid">
          {ERAS.map((x) => (
            <div key={x.n} className={`tarjeta era-${x.n}`}>
              <span className="kicker">PDF</span>
              <h3>Patología — {x.titulo}</h3>
              <div className="fila">
                <a className="btn btn--pri" href={pdfUrl(x.n)} download={pdfNombre(x.n)}>Descargar PDF</a>
                <a className="btn" href={pdfUrl(x.n)} target="_blank" rel="noreferrer">Abrir</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <h2>Mapas conceptuales</h2>
      <p className="tenue chico">Activá «Ocultar nombres» y tratá de decir cada patología antes de tocarla.</p>
      <div className="chips">
        {ERAS.map((x) => <button key={x.n} type="button" className={`chip ${era === x.n ? 'on' : ''}`} onClick={() => setEra(x.n)}>ERA {x.n}</button>)}
      </div>
      <Mapa mapa={e.mapa} titulo={`Mapa general · ERA ${e.n}`} enlaces={false} />
      {e.temas.map((t) => (
        <div key={t.id} className="mapa-bloque">
          <Mapa mapa={t.mapa} titulo={`${t.num} ${t.titulo}`} />
          <Link className="chico" to={`/tema/${t.id}`}>Ir al tema →</Link>
        </div>
      ))}
    </div>
  );
}
