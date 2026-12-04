import { ERAS, imgUrl } from '@/data';
import { pdfUrl } from './pdf';
import { useSyncExternalStore } from 'react';

// Evento que Chrome/Edge/Samsung Internet disparan cuando la página se puede instalar.
type EventoInstalar = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }> };

let diferido: EventoInstalar | null = null;
let instalada = false;
const subs = new Set<() => void>();
const avisar = () => subs.forEach((f) => f());

export function escucharInstalacion() {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    diferido = e as EventoInstalar;
    avisar();
  });
  window.addEventListener('appinstalled', () => {
    diferido = null;
    instalada = true;
    avisar();
  });
}

export function esStandalone() {
  return instalada || window.matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true;
}

export type Plataforma = 'ios-safari' | 'ios-otro' | 'android' | 'escritorio';
export function plataforma(): Plataforma {
  const ua = navigator.userAgent;
  // iPadOS se presenta como Mac: se distingue por la pantalla táctil.
  const ios = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (ios) return /CriOS|FxiOS|EdgiOS|OPiOS/.test(ua) ? 'ios-otro' : 'ios-safari';
  if (/Android/.test(ua)) return 'android';
  return 'escritorio';
}

/** Abre el diálogo nativo de instalación si el navegador lo ofrece. Devuelve false si no hay. */
export async function instalarNativo(): Promise<boolean> {
  if (!diferido) return false;
  const e = diferido;
  diferido = null;
  avisar();
  await e.prompt();
  await e.userChoice.catch(() => null);
  return true;
}

export function useInstalacion() {
  const nativo = useSyncExternalStore(
    (f) => (subs.add(f), () => subs.delete(f)),
    () => diferido !== null,
  );
  const standalone = useSyncExternalStore(
    (f) => (subs.add(f), () => subs.delete(f)),
    esStandalone,
  );
  return { nativo, standalone };
}

// ---- Descarga completa para usar sin internet ----

export const CACHE = 'pato-v3'; // debe coincidir con VERSION en public/sw.js

/** Todas las URLs de contenido: imágenes de todas las láminas/diapositivas y los 3 PDF. */
export function urlsContenido(): string[] {
  const srcs = new Set<string>();
  const re = /"([A-Za-z0-9]+\/[sp]\d+_\d+[a-z]?)"/g;
  for (const m of JSON.stringify(ERAS).matchAll(re)) srcs.add(m[1]);
  const urls = [...srcs].map(imgUrl);
  for (const n of [1, 2, 3]) urls.push(pdfUrl(n));
  return urls.map((u) => new URL(u, location.href.split('#')[0]).href);
}

export function hayCacheDisponible() {
  return 'caches' in window && 'serviceWorker' in navigator;
}

/** Cuántas URLs de contenido ya están guardadas. */
export async function estadoDescarga() {
  const urls = urlsContenido();
  if (!hayCacheDisponible()) return { total: urls.length, listas: 0 };
  const c = await caches.open(CACHE);
  let listas = 0;
  for (const u of urls) if (await c.match(u)) listas++;
  return { total: urls.length, listas };
}

/** Descarga y guarda todo el contenido (de a 6 en paralelo). */
export async function descargarTodo(progreso: (hechas: number, total: number) => void) {
  const urls = urlsContenido();
  const c = await caches.open(CACHE);
  // También el código de la app (JS/CSS con hash) que está cargado ahora.
  const recursos = performance.getEntriesByType('resource').map((r) => r.name).filter((u) => /\/assets\//.test(u));
  await Promise.all(recursos.map(async (u) => { if (!(await c.match(u))) await c.add(u).catch(() => {}); }));
  await c.add(new URL('index.html', location.href.split('#')[0]).href).catch(() => {});
  let hechas = 0, fallas = 0, i = 0;
  const trabajar = async () => {
    while (i < urls.length) {
      const u = urls[i++];
      if (!(await c.match(u))) {
        try {
          const r = await fetch(u, { cache: 'no-cache' });
          if (r.ok) await c.put(u, r); else fallas++;
        } catch { fallas++; }
      }
      progreso(++hechas, urls.length);
    }
  };
  await Promise.all(Array.from({ length: 6 }, trabajar));
  return { total: urls.length, fallas };
}
