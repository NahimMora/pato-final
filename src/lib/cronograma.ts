/* Cronograma de Patología según el «Itinerario de finales – Diciembre 2026».
   2 h/día en la primera vuelta (25 min de repaso incluidos). Planificado para rendir el 14/12. */
export interface Dia {
  fecha: string; // YYYY-MM-DD
  vuelta: 1 | 2;
  titulo: string;
  /** Texto literal del itinerario. */
  itinerario: string;
  temas: string[];
  /** Fechas cuyo contenido se repasa ese día. */
  repasa: string[];
  tareas?: string[];
  final?: boolean;
}

export const DIAS: Dia[] = [
  { fecha: '2026-11-26', vuelta: 1, titulo: 'Lesión celular y necrosis', itinerario: 'ERA 1: lesión celular, necrosis', temas: ['injuria', 'necrosis'], repasa: [] },
  { fecha: '2026-11-27', vuelta: 1, titulo: 'Gangrena y adaptaciones · inflamación y TBC', itinerario: 'ERA 1: gangrena y adaptaciones', temas: ['gangrena', 'inflamacion', 'tbc'], repasa: [], tareas: ['Adaptaciones: repasá el cuadro del tema 1.1.'] },
  { fecha: '2026-11-28', vuelta: 1, titulo: 'Acumulaciones: lípidos y pigmentos', itinerario: 'ERA 1: acumulaciones', temas: ['lipidos', 'pigmentos'], repasa: [] },
  { fecha: '2026-11-29', vuelta: 1, titulo: 'Alteraciones metabólicas: gota y diabetes', itinerario: 'ERA 1: alteraciones metabólicas', temas: ['gota', 'diabetes'], repasa: [] },
  { fecha: '2026-11-30', vuelta: 1, titulo: 'Completar ERA 1: IC, hemodinámicos y complementarios', itinerario: 'ERA 1: completar pendientes', temas: ['ic', 'hemodinamicos', 'complementos1'], repasa: ['2026-11-26'] },
  { fecha: '2026-12-01', vuelta: 1, titulo: 'ERA 2 · bloque 1: Neoplasias', itinerario: 'ERA 2: bloque 1', temas: ['neoplasias'], repasa: ['2026-11-27'] },
  { fecha: '2026-12-02', vuelta: 1, titulo: 'ERA 2 · bloque 2: Cardiovascular y valvulopatías', itinerario: 'ERA 2: bloque 2', temas: ['cardiovascular', 'valvulopatias'], repasa: ['2026-11-28', '2026-11-29'], tareas: ['Control de avance: ERA 1 cerrada.'] },
  { fecha: '2026-12-03', vuelta: 1, titulo: 'ERA 2 · bloque 3: Digestivo', itinerario: 'ERA 2: bloque 3', temas: ['digestivo'], repasa: ['2026-11-30'] },
  { fecha: '2026-12-04', vuelta: 1, titulo: 'ERA 2 · bloque 4: Renal y pendientes', itinerario: 'ERA 2: completar pendientes', temas: ['renal', 'respiratorio'], repasa: ['2026-12-01'] },
  { fecha: '2026-12-05', vuelta: 1, titulo: 'ERA 3: genital femenino y mama', itinerario: 'ERA 3: genital femenino', temas: ['cuello', 'utero', 'ovario', 'mama'], repasa: ['2026-12-02'] },
  { fecha: '2026-12-06', vuelta: 1, titulo: 'ERA 3: genital masculino', itinerario: 'ERA 3: genital masculino', temas: ['pene', 'prostata', 'testiculo'], repasa: ['2026-12-03', '2026-12-04'], tareas: ['Control de avance: 7/10 preguntas sin mirar.'] },
  { fecha: '2026-12-07', vuelta: 1, titulo: 'ERA 3: piel, linfomas y tiroides', itinerario: 'ERA 3: piel, linfomas y tiroides', temas: ['piel', 'linfomas', 'tiroides'], repasa: ['2026-12-05'] },
  { fecha: '2026-12-08', vuelta: 1, titulo: 'Completar ERA 3', itinerario: 'ERA 3: completar pendientes', temas: ['complementos3'], repasa: ['2026-12-06'], tareas: ['Primero: ★ Ortiz → Indispensable (todas las ERA).', 'Primera vuelta completa.'] },
  { fecha: '2026-12-09', vuelta: 2, titulo: 'ERA 1: macro y micro', itinerario: 'ERA 1: macro/micro', temas: [], repasa: ['2026-12-07'], tareas: ['Primero: ★ Ortiz → ERA 1 (Indispensable y Entra).', 'Simulador → ERA 1, modo identificación.', 'Banco de errores.'] },
  { fecha: '2026-12-10', vuelta: 2, titulo: 'ERA 2: lesiones y láminas', itinerario: 'ERA 2: lesiones y láminas', temas: [], repasa: ['2026-12-08'], tareas: ['Primero: ★ Ortiz → ERA 2 (Indispensable y Entra) + su examen de ERA 2.', 'Simulador → ERA 2, modo identificación.', 'Mapas de ERA 2 con nombres ocultos.'] },
  { fecha: '2026-12-11', vuelta: 2, titulo: 'ERA 3: práctica de láminas', itinerario: 'ERA 3: láminas', temas: [], repasa: [], tareas: ['Primero: ★ Ortiz → ERA 3 (Indispensable y Entra) + su examen de ERA 3.', 'Simulador → ERA 3.', 'Banco de errores.'] },
  { fecha: '2026-12-12', vuelta: 2, titulo: 'Macro y micro sin mirar las respuestas', itinerario: 'Macro y micro sin mirar', temas: [], repasa: [], tareas: ['Primero: simulador → «Solo indispensable», sin mirar.', 'Simulador → modo nombre (todas las ERA).', 'Escribí 5 descripciones completas en papel.'] },
  { fecha: '2026-12-13', vuelta: 2, titulo: 'Simulacro general', itinerario: 'Simulacro general', temas: [], repasa: [], tareas: ['Primero: glomerulopatías (dijo que las pregunta en el final).', 'Simulador → modo examen, todas las ERA.', 'Preguntas mezcladas.'] },
  { fecha: '2026-12-14', vuelta: 2, titulo: 'Posible final o repaso', itinerario: 'FINAL si se confirma / repaso', temas: [], repasa: [], tareas: ['Sin contenido nuevo.', 'Mapas de repaso rápido.'], final: true },
  { fecha: '2026-12-15', vuelta: 2, titulo: 'Simulacro si todavía no rendí', itinerario: 'Simulacro si queda pendiente', temas: [], repasa: [], tareas: ['Banco de errores.'] },
  { fecha: '2026-12-16', vuelta: 2, titulo: 'Repaso completo si todavía no rendí', itinerario: 'Repaso completo si queda pendiente', temas: [], repasa: [], tareas: ['Banco de errores.', 'Mapas de repaso rápido.'] },
  { fecha: '2026-12-17', vuelta: 2, titulo: 'Posible final', itinerario: 'POSIBLE FINAL PATO', temas: [], repasa: [], tareas: ['Repaso breve antes de rendir.'], final: true },
];

export function hoyISO(d = new Date()) {
  const z = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
}
export function fechaCorta(iso: string) {
  const [, m, d] = iso.split('-');
  return `${d}/${m}`;
}
export function fechaLarga(iso: string) {
  return new Date(iso + 'T12:00').toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' });
}
export const diaDe = (iso: string) => DIAS.find((d) => d.fecha === iso);
/** Día del cronograma para hoy (o el próximo). */
export function diaActual(iso = hoyISO()) {
  return DIAS.find((d) => d.fecha === iso) ?? DIAS.find((d) => d.fecha > iso) ?? DIAS[DIAS.length - 1];
}
/** Días cuyo contenido se repasa en la fecha dada. */
export function repasosDe(iso: string) {
  return (diaDe(iso)?.repasa ?? []).map((f) => diaDe(f)!).filter(Boolean);
}
