import { useSyncExternalStore } from 'react';

/* Progreso solo en este dispositivo (localStorage), exportable e importable. */
export type TipoError = 'nombre' | 'confundi' | 'organo' | 'macro' | 'micro' | 'teoria';
export const TIPOS_ERROR: { id: TipoError; label: string }[] = [
  { id: 'nombre', label: 'Olvidé el nombre' },
  { id: 'confundi', label: 'Confundí la patología' },
  { id: 'organo', label: 'No reconocí el órgano' },
  { id: 'macro', label: 'Describí mal la macro' },
  { id: 'micro', label: 'Describí mal la micro' },
  { id: 'teoria', label: 'No recordé un dato teórico' },
];

export interface ErrorLam { tipos: TipoError[]; veces: number; ultima: string; resuelto?: boolean }
export interface Estado {
  pasos: Record<string, number[]>;
  dias: Record<string, boolean>;
  errores: Record<string, ErrorLam>;
  lam: Record<string, { ok: number; mal: number; ultima: string }>;
  mc: Record<string, { ok: boolean; fecha: string; elegida?: number }>;
  notas: Record<string, string>;
  /** Exámenes a medio hacer: se retoman al volver. */
  sesiones: Record<string, Sesion>;
  /** Resultados de simulacros terminados (más reciente primero). */
  historial: Intento[];
}
export interface Sesion { respuestas: Record<string, number>; indice: number; fecha: string }
export interface Intento { clave: string; nombre: string; aciertos: number; total: number; fecha: string; ts: number }
const CLAVE = 'pato-final:v1';
const vacio = (): Estado => ({ pasos: {}, dias: {}, errores: {}, lam: {}, mc: {}, notas: {}, sesiones: {}, historial: [] });

function cargar(): Estado {
  try {
    return { ...vacio(), ...JSON.parse(localStorage.getItem(CLAVE) || '{}') };
  } catch {
    return vacio();
  }
}
let estado: Estado = cargar();
/** false si el navegador no deja escribir (modo privado, almacenamiento lleno o bloqueado). */
let guardadoOk = true;
const subs = new Set<() => void>();
function guardar(e: Estado) {
  estado = e;
  try {
    localStorage.setItem(CLAVE, JSON.stringify(e));
    guardadoOk = true;
  } catch {
    guardadoOk = false; // se mantiene en memoria y la app avisa
  }
  subs.forEach((f) => f());
}
function suscribir(f: () => void) {
  subs.add(f);
  return () => {
    subs.delete(f);
  };
}
export function useEstado(): Estado {
  return useSyncExternalStore(suscribir, () => estado);
}
export const getEstado = () => estado;
export const useGuardadoOk = () => useSyncExternalStore(suscribir, () => guardadoOk);
/** Fecha local (no UTC: de noche en Argentina UTC ya es el día siguiente). */
const hoy = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

/** Pide al navegador que no borre este almacenamiento si falta espacio, y sincroniza entre pestañas. */
export function protegerAlmacenamiento() {
  navigator.storage?.persist?.().catch(() => {});
  window.addEventListener('storage', (ev) => {
    if (ev.key !== CLAVE) return;
    estado = cargar();
    subs.forEach((f) => f());
  });
}
export function guardarSesion(clave: string, respuestas: Record<string, number>, indice: number) {
  guardar({ ...estado, sesiones: { ...estado.sesiones, [clave]: { respuestas, indice, fecha: hoy() } } });
}
export function borrarSesion(clave: string) {
  if (!estado.sesiones[clave]) return;
  const sesiones = { ...estado.sesiones };
  delete sesiones[clave];
  guardar({ ...estado, sesiones });
}
export function registrarIntento(clave: string, nombre: string, aciertos: number, total: number) {
  const intento: Intento = { clave, nombre, aciertos, total, fecha: hoy(), ts: Date.now() };
  guardar({ ...estado, historial: [intento, ...estado.historial].slice(0, 200) });
}

export function marcarPaso(tema: string, paso: number) {
  const p = new Set(estado.pasos[tema] || []);
  if (p.has(paso)) return;
  p.add(paso);
  guardar({ ...estado, pasos: { ...estado.pasos, [tema]: [...p].sort() } });
}
export function toggleDia(fecha: string) {
  guardar({ ...estado, dias: { ...estado.dias, [fecha]: !estado.dias[fecha] } });
}
export function registrarLamina(key: string, ok: boolean, tipos: TipoError[] = []) {
  const prev = estado.lam[key] || { ok: 0, mal: 0, ultima: '' };
  const lam = { ...estado.lam, [key]: { ok: prev.ok + (ok ? 1 : 0), mal: prev.mal + (ok ? 0 : 1), ultima: hoy() } };
  const errores = { ...estado.errores };
  if (!ok) {
    const e = errores[key];
    errores[key] = { tipos: [...new Set([...(e?.tipos || []), ...tipos])], veces: (e?.veces || 0) + 1, ultima: hoy() };
  } else if (errores[key]) {
    errores[key] = { ...errores[key], resuelto: true, ultima: hoy() };
  }
  guardar({ ...estado, lam, errores });
}
export function quitarError(key: string) {
  const errores = { ...estado.errores };
  delete errores[key];
  guardar({ ...estado, errores });
}
export function registrarMC(id: string, ok: boolean, elegida?: number) {
  guardar({ ...estado, mc: { ...estado.mc, [id]: { ok, fecha: hoy(), ...(elegida != null ? { elegida } : {}) } } });
}
export function guardarNota(fecha: string, txt: string) {
  guardar({ ...estado, notas: { ...estado.notas, [fecha]: txt } });
}
export function exportar(): string {
  return JSON.stringify({ app: 'pato-final', version: 1, fecha: new Date().toISOString(), estado }, null, 1);
}
export function importar(txt: string) {
  const d = JSON.parse(txt);
  if (d.app !== 'pato-final' || !d.estado) throw new Error('El archivo no es un progreso de Pato Final.');
  guardar({ ...vacio(), ...d.estado });
}
export function borrarTodo() {
  guardar(vacio());
}
