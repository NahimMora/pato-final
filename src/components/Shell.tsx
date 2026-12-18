import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { BotonInstalar } from './InstalarApp';
import { useGuardadoOk, useEstado } from '@/lib/store';

const SECCIONES = [
  { to: '/', label: 'Hoy', icon: '◉', end: true },
  { to: '/ortiz', label: 'Ortiz', icon: '★' },
  { to: '/ortiz-18', label: 'Ortiz 18/12', icon: '✎' },
  { to: '/eras', label: 'ERA', icon: '▤' },
  { to: '/simulador', label: 'Láminas', icon: '◎' },
  { to: '/mapas', label: 'Mapas', icon: '⌘' },
  { to: '/repasos', label: 'Repasos', icon: '↻' },
];
const CLAVE_TEMA = 'pato-final:tema-visual';

export function Shell() {
  const loc = useLocation();
  useEstado(); // vuelve a leer el estado de guardado tras cada cambio
  const guardadoOk = useGuardadoOk();
  const [tema, setTema] = useState<'oscuro' | 'claro'>(() => (localStorage.getItem(CLAVE_TEMA) === 'claro' ? 'claro' : 'oscuro'));
  useEffect(() => {
    document.documentElement.dataset.tema = tema;
    localStorage.setItem(CLAVE_TEMA, tema);
  }, [tema]);
  useEffect(() => {
    if (!loc.hash) window.scrollTo({ top: 0 });
  }, [loc.pathname, loc.hash]);
  return (
    <div className="nx">
      <a className="saltar" href="#principal">Ir al contenido</a>
      <header className="nx-top">
        <div className="nx-top__in">
          <Link to="/" className="nx-marca">
            Pato <span>Final</span>
          </Link>
          <nav aria-label="Secciones">
            {SECCIONES.map((s) => (
              <NavLink key={s.to} to={s.to} end={s.end}>
                {s.label}
              </NavLink>
            ))}
          </nav>
          <BotonInstalar />
          <Link to="/buscar" className="nx-icono" aria-label="Buscar patología" title="Buscar">
            ⌕
          </Link>
          <button type="button" className="nx-icono" onClick={() => setTema(tema === 'oscuro' ? 'claro' : 'oscuro')} aria-label={tema === 'oscuro' ? 'Pasar a modo claro' : 'Pasar a modo oscuro'} title="Claro / oscuro">
            {tema === 'oscuro' ? '☀' : '☾'}
          </button>
        </div>
      </header>
      {!guardadoOk && <p role="alert" className="tarjeta" style={{ margin: 8 }}><b>Ojo: el navegador no deja guardar tu progreso</b> (modo privado o sin espacio). Lo que hagas se pierde al cerrar. Salí del modo privado, o descargá el progreso desde Repasos.</p>}
      <main id="principal">
        <Outlet />
      </main>
      <footer className="nx-pie">
        <nav aria-label="Secciones">
          {SECCIONES.map((s) => (
            <NavLink key={s.to} to={s.to} end={s.end}>
              <span className="nx-pie__i" aria-hidden>{s.icon}</span>
              {s.label}
            </NavLink>
          ))}
        </nav>
      </footer>
    </div>
  );
}
