import type { Img, Origen, TipoImg } from './tipos';

/** Fuentes de imágenes: alias → procedencia y nombre del archivo original. */
export const FUENTES: Record<string, { origen: Origen; nombre: string; unidad: 'diap.' | 'pág.' }> = {
  R1: { origen: 'repaso', nombre: 'REPASO - 1º ERA PATOLOGIA 2026 (Ortiz)', unidad: 'diap.' },
  R1b: { origen: 'repaso', nombre: 'REPASO 1RA ERA (Ortiz)', unidad: 'diap.' },
  R2: { origen: 'repaso', nombre: 'REPASO 2 ERA (Ortiz)', unidad: 'diap.' },
  R3: { origen: 'repaso', nombre: 'PATO - REPASO (Ortiz, ERA 3)', unidad: 'pág.' },
  GOTA: { origen: 'ortiz', nombre: '3-GOTA (Ortiz)', unidad: 'diap.' },
  IC: { origen: 'ortiz', nombre: 'Insuf cardiaca (Ortiz)', unidad: 'diap.' },
  IAM: { origen: 'ortiz', nombre: 'CARDIOPATI isquemica IAM (Ortiz)', unidad: 'diap.' },
  EX2: { origen: 'ortiz', nombre: '1.º Examen 2.ª ERA (Ortiz, año anterior)', unidad: 'diap.' },
  VAL: { origen: 'ortiz', nombre: 'valvulo (Ortiz)', unidad: 'diap.' },
  NEO: { origen: 'ortiz', nombre: 'NEOPLASIA 2026 (Ortiz)', unidad: 'diap.' },
  DIG: { origen: 'ortiz', nombre: 'DIGESTIVO (Ortiz)', unidad: 'diap.' },
  REN: { origen: 'ortiz', nombre: 'RIÑON (Ortiz)', unidad: 'diap.' },
  FEM: { origen: 'ortiz', nombre: 'PATOLOGIA FEMENINA (Ortiz)', unidad: 'diap.' },
  MAM: { origen: 'ortiz', nombre: 'PATOLOGIA MAMARIA (Ortiz)', unidad: 'diap.' },
  MAS: { origen: 'ortiz', nombre: 'MASCULINO (Ortiz)', unidad: 'diap.' },
  PIEL: { origen: 'ortiz', nombre: 'PIEL (Ortiz)', unidad: 'diap.' },
  LIN: { origen: 'ortiz', nombre: 'LINFOMAS (Ortiz)', unidad: 'diap.' },
  TIR: { origen: 'ortiz', nombre: 'Patologias tiroides y paratiroides (Ortiz)', unidad: 'diap.' },
  OSE: { origen: 'ortiz', nombre: 'Patologias oseas (Ortiz)', unidad: 'diap.' },
  A1: { origen: 'catedra', nombre: 'Apunte ERA 1 (cátedra)', unidad: 'pág.' },
  A2: { origen: 'catedra', nombre: 'Apunte ERA 2 (cátedra)', unidad: 'pág.' },
  A3: { origen: 'catedra', nombre: 'Apunte ERA 3 (cátedra)', unidad: 'pág.' },
};

/** 'R1/s011_2' → «REPASO… · diap. 11» */
export function refDe(src: string): string {
  const [alias, file] = src.split('/');
  const f = FUENTES[alias];
  const n = Number((file.match(/^[sp](\d+)/) || [])[1]);
  return f ? `${f.nombre} · ${f.unidad} ${n}` : src;
}

export function im(src: string, tipo: TipoImg, pie: string, extra: Partial<Img> = {}): Img {
  const alias = src.split('/')[0];
  return { src, tipo, pie, origen: FUENTES[alias]?.origen ?? 'externa', ref: refDe(src), ...extra };
}
