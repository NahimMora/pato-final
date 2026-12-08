import type { Enf, Era, Img, Pregunta, Tema } from './tipos';
import { ERA1 } from './era1';
import { ERA2 } from './era2';
import { ERA3 } from './era3';
import { ordenarTema } from './profe';
import { sumarPower } from './power';

/** Dentro de cada tema, primero lo que toma la profe. */
export const ERAS: Era[] = [ERA1, ERA2, ERA3].map((e) => ({ ...e, temas: e.temas.map((t) => sumarPower(ordenarTema(t))) }));
export const TEMAS: Tema[] = ERAS.flatMap((e) => e.temas);
export const temaPorId = (id: string) => TEMAS.find((t) => t.id === id);

export interface EnfCtx extends Enf { tema: Tema }
export const ENFS: EnfCtx[] = TEMAS.flatMap((t) => t.enfs.map((e) => ({ ...e, tema: t })));
const mapaEnf = new Map(ENFS.map((e) => [e.id, e]));
export const enfPorId = (id: string) => mapaEnf.get(id);

export interface PregCtx extends Pregunta { tema: Tema }
export const PREGUNTAS: PregCtx[] = TEMAS.flatMap((t) => t.preguntas.map((p) => ({ ...p, tema: t })));

/** Una lámina = una imagen de una enfermedad (para el simulador). */
export interface Lamina { key: string; img: Img; enf: EnfCtx }
export const LAMINAS: Lamina[] = ENFS.flatMap((e) =>
  e.imgs.filter((i) => i.tipo !== 'esquema').map((img) => ({ key: `${e.id}|${img.src}`, img, enf: e })),
);

export function imgUrl(src: string) {
  return `img/${src}.webp`;
}

/** Normaliza para comparar respuestas escritas. */
export function norm(s: string) {
  return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
}
