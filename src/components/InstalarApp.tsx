import { useEffect, useRef, useState } from 'react';
import { descargarTodo, estadoDescarga, hayCacheDisponible, instalarNativo, plataforma, useInstalacion, type Plataforma } from '@/lib/instalar';

const PASOS: Record<Plataforma, { titulo: string; pasos: React.ReactNode[] }> = {
  'ios-safari': {
    titulo: 'iPad / iPhone con Safari',
    pasos: [
      <>Tocá el botón <b>Compartir</b> <span className="inst-ico" aria-hidden>⬆︎</span> (el cuadrado con la flecha hacia arriba). En iPad está <b>arriba a la derecha</b>, al lado de la barra de direcciones; en iPhone, abajo.</>,
      <>En el menú que se abre, bajá y tocá <b>«Agregar a pantalla de inicio»</b> <span className="inst-ico" aria-hidden>⊞</span>. Si no aparece, tocá <b>«Editar acciones»</b> al final de la lista y activalo.</>,
      <>Dejá el nombre <b>Pato Final</b> y tocá <b>«Agregar»</b> (arriba a la derecha).</>,
      <>Listo: abrila desde el ícono nuevo en la pantalla de inicio. Se abre a pantalla completa, sin la barra de Safari.</>,
    ],
  },
  'ios-otro': {
    titulo: 'iPad / iPhone con Chrome u otro navegador',
    pasos: [
      <>Tocá el botón <b>Compartir</b> <span className="inst-ico" aria-hidden>⬆︎</span> que está dentro de la barra de direcciones (arriba a la derecha).</>,
      <>Elegí <b>«Agregar a pantalla de inicio»</b> y confirmá con <b>«Agregar»</b>.</>,
      <>Si esa opción no aparece, copiá el link, abrilo en <b>Safari</b> y seguí los pasos de Safari.</>,
    ],
  },
  android: {
    titulo: 'Tablet o celular Android',
    pasos: [
      <>En <b>Chrome</b>: tocá el menú <span className="inst-ico" aria-hidden>⋮</span> (tres puntitos, arriba a la derecha).</>,
      <>Tocá <b>«Instalar app»</b> o <b>«Agregar a la pantalla principal»</b> y después <b>«Instalar»</b>.</>,
      <>En <b>Samsung Internet</b>: menú <span className="inst-ico" aria-hidden>≡</span> (abajo) → <b>«Añadir página a»</b> → <b>«Pantalla de inicio»</b>.</>,
      <>La app queda en el cajón de aplicaciones y en la pantalla de inicio como <b>Pato Final</b>.</>,
    ],
  },
  escritorio: {
    titulo: 'Computadora (Chrome / Edge)',
    pasos: [
      <>Hacé clic en el ícono de <b>instalar</b> <span className="inst-ico" aria-hidden>⊕</span> que aparece en el extremo derecho de la barra de direcciones.</>,
      <>O abrí el menú <span className="inst-ico" aria-hidden>⋮</span> → <b>«Transmitir, guardar y compartir»</b> → <b>«Instalar Pato Final»</b>.</>,
    ],
  },
};
const ORDEN: Plataforma[] = ['ios-safari', 'ios-otro', 'android', 'escritorio'];

function useAbrirInstalar() {
  const ref = useRef<HTMLDialogElement>(null);
  const { nativo, standalone } = useInstalacion();
  const abrir = async () => {
    if (nativo && (await instalarNativo())) return;
    ref.current?.showModal();
  };
  return { ref, abrir, nativo, standalone };
}

function Dialogo({ refDialogo }: { refDialogo: React.RefObject<HTMLDialogElement> }) {
  const [plat] = useState(plataforma);
  const otras = ORDEN.filter((p) => p !== plat);
  const actual = PASOS[plat];
  return (
    <dialog ref={refDialogo} className="inst-dlg" onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
      <div className="inst-dlg__in">
        <div className="inst-dlg__cab">
          <img src="icon-192.png" alt="" width={56} height={56} />
          <div>
            <p className="kicker">Instalar como app</p>
            <h2>Pato Final en tu pantalla de inicio</h2>
          </div>
        </div>
        <p className="tenue chico">Es gratis, no pasa por ninguna tienda y no ocupa casi espacio. Se abre a pantalla completa y funciona <b>sin internet</b> con lo que ya abriste.</p>
        <h3 className="inst-dlg__sub">{actual.titulo} <span className="inst-tuyo">tu dispositivo</span></h3>
        <ol className="inst-pasos">
          {actual.pasos.map((p, i) => <li key={i}>{p}</li>)}
        </ol>
        <div className="aviso aviso--azul chico">
          <b>Para estudiar sin conexión:</b> después de instalarla, tocá <b>«Descargar todo»</b> en la pantalla de inicio (con wifi). Baja todas las láminas y los 3 PDF (~40 MB) y queda todo guardado en el dispositivo.
        </div>
        <details className="inst-otros">
          <summary>¿Usás otro dispositivo?</summary>
          {otras.map((p) => (
            <div key={p}>
              <h4>{PASOS[p].titulo}</h4>
              <ol className="inst-pasos inst-pasos--chico">
                {PASOS[p].pasos.map((x, i) => <li key={i}>{x}</li>)}
              </ol>
            </div>
          ))}
        </details>
        <form method="dialog" className="fila">
          <button className="btn btn--pri">Entendido</button>
        </form>
      </div>
    </dialog>
  );
}

/** Botón chico de la barra superior. Se oculta si ya se abrió como app. */
export function BotonInstalar() {
  const { ref, abrir, standalone } = useAbrirInstalar();
  if (standalone) return null;
  return (
    <>
      <button type="button" className="inst-btn" onClick={abrir} title="Instalar como app">
        <span aria-hidden>⤓</span> Instalar app
      </button>
      <Dialogo refDialogo={ref} />
    </>
  );
}

/** Botón para bajar todas las imágenes y PDF a la caché del dispositivo. */
function DescargarTodo() {
  const [est, setEst] = useState<{ listas: number; total: number } | null>(null);
  const [prog, setProg] = useState<number | null>(null);
  const [fallas, setFallas] = useState(0);
  const disponible = hayCacheDisponible() && location.hostname !== 'localhost';
  useEffect(() => { if (disponible) estadoDescarga().then(setEst); }, [disponible]);
  if (!disponible || !est) return null;
  const completo = est.listas >= est.total;
  const bajar = async () => {
    setProg(0);
    const r = await descargarTodo((h, t) => setProg(Math.round((h / t) * 100)));
    setFallas(r.fallas);
    setProg(null);
    setEst(await estadoDescarga());
  };
  return (
    <div className="inst-desc">
      {prog !== null ? (
        <>
          <div className="inst-barra"><i style={{ width: `${prog}%` }} /></div>
          <span className="chico tenue">Descargando… {prog}% · no cierres la app</span>
        </>
      ) : completo ? (
        <span className="chico inst-ok">✓ Todo descargado: funciona sin internet ({est.total} archivos)</span>
      ) : (
        <>
          <button type="button" className="btn" onClick={bajar}>⤓ Descargar todo para usar sin internet</button>
          <span className="chico tenue">
            {est.listas > 0 ? `${est.listas} de ${est.total} ya guardados · ` : ''}~40 MB, conviene con wifi
            {fallas > 0 && ` · ${fallas} fallaron, tocá de nuevo`}
          </span>
        </>
      )}
    </div>
  );
}

/** Tarjeta destacada en Inicio. */
export function TarjetaInstalar() {
  const { ref, abrir, nativo, standalone } = useAbrirInstalar();
  return (
    <section className="inst-tarjeta">
      <img src="icon-192.png" alt="" width={52} height={52} />
      <div>
        <h2>{standalone ? 'Sin internet' : 'Instalala como app'}</h2>
        <p className="tenue chico">
          {standalone ? 'Guardá todas las láminas y PDF en este dispositivo.' : 'Ícono en la pantalla de inicio, pantalla completa y uso sin internet.'}
        </p>
      </div>
      {!standalone && (
        <button type="button" className="btn btn--pri" onClick={abrir}>
          {nativo ? 'Instalar' : 'Ver cómo'}
        </button>
      )}
      <DescargarTodo />
      {!standalone && <Dialogo refDialogo={ref} />}
    </section>
  );
}
