import { HashRouter, Route, Routes } from 'react-router-dom';
import { Shell } from './components/Shell';
import { Inicio } from './pages/Inicio';
import { EraPage, ErasPage } from './pages/EraPage';
import { TemaPage } from './pages/TemaPage';
import { Simulador } from './pages/Simulador';
import { Mapas } from './pages/Mapas';
import { Repasos } from './pages/Repasos';
import { Ortiz } from './pages/Ortiz';
import { Ortiz18 } from './pages/Ortiz18';
import { Buscar } from './pages/Buscar';
import { Imprimir } from './pages/Imprimir';

export function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/imprimir/:era" element={<Imprimir />} />
        <Route element={<Shell />}>
          <Route index element={<Inicio />} />
          <Route path="ortiz" element={<Ortiz />} />
          <Route path="ortiz-18" element={<Ortiz18 />} />
          <Route path="eras" element={<ErasPage />} />
          <Route path="era/:n" element={<EraPage />} />
          <Route path="tema/:id" element={<TemaPage />} />
          <Route path="simulador" element={<Simulador />} />
          <Route path="mapas" element={<Mapas />} />
          <Route path="repasos" element={<Repasos />} />
          <Route path="buscar" element={<Buscar />} />
          <Route path="*" element={<div className="pag"><p>Página no encontrada.</p></div>} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
