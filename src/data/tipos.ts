/* Modelo de contenido. Todo (tema, simulador, PDF, fichas) se genera desde estos datos. */

/** Procedencia de la imagen → indicador de color. */
export type Origen = 'repaso' | 'ortiz' | 'catedra' | 'externa';

export type TipoImg = 'macro' | 'micro' | 'cito' | 'clinica' | 'esquema';

/** Anotación sobre la imagen, en % del ancho/alto. */
export type Marca =
  | { t: 'circ'; x: number; y: number; r: number; txt?: string; lx?: number; ly?: number }
  | { t: 'flecha'; x: number; y: number; dx: number; dy: number; txt?: string }
  | { t: 'rect'; x: number; y: number; w: number; h: number; txt?: string; lx?: number; ly?: number }
  | { t: 'txt'; x: number; y: number; txt: string };

export interface Img {
  /** Ruta relativa a public/img sin extensión final de origen: ej. 'R1/s011_1' */
  src: string;
  tipo: TipoImg;
  /** Qué muestra (pie). Puede revelar el diagnóstico: en práctica se oculta. */
  pie: string;
  origen: Origen;
  /** Archivo + diapositiva / página. */
  ref: string;
  marcas?: Marca[];
  /** La profe la mostró como imagen de examen (lo completa profe.ts). */
  profe?: boolean;
  /** Recorte para mostrar solo una parte de una imagen compuesta (en %). */
  recorte?: { x: number; y: number; w: number; h: number };
  /** Lo que realmente se ve en ESTA imagen (si difiere de lo general). */
  seVe?: string;
}

export interface Enf {
  id: string;
  nombre: string;
  /** Otros nombres que se aceptan al responder. */
  alias?: string[];
  /** De dónde sale / qué es (una línea, para mapas). */
  origen: string;
  macro?: string;
  micro?: string;
  /** Hallazgo que permite reconocerla. */
  clave: string;
  /** Clasificación, etiología o dato de examen. */
  teoria?: string;
  /** Respuesta modelo breve, como se escribe en el examen. */
  respuesta?: string;
  imgs: Img[];
  /** ids de enfermedades con las que se confunde. */
  confunde?: string[];
  /** Órgano para el modo identificación. */
  organo: string;
}

export interface Slide {
  titulo: string;
  /** Texto con **negrita**; párrafos separados por \n\n; viñetas con "- ". */
  texto: string;
  img?: Img;
  /** Teoría de los PowerPoints de Ortiz para el choice (la suma power.ts). */
  power?: boolean;
}

export interface NodoMapa {
  label: string;
  nota?: string;
  /** Si apunta a una enfermedad, el label es el nombre a recordar (se puede ocultar). */
  enf?: string;
  tono?: 'azul' | 'rosa' | 'lila' | 'verde' | 'oro' | 'gris';
  hijos?: NodoMapa[];
}

export interface Cuadro {
  titulo: string;
  cols: string[];
  filas: string[][];
}

export type OrigenPregunta = 'final' | 'ortiz' | 'nueva';

export interface Pregunta {
  id: string;
  tipo: 'mc' | 'dev';
  origen: OrigenPregunta;
  /** Ej.: «Final de Patología (recopilación) · preg. 13». */
  fuente?: string;
  enunciado: string;
  opciones?: string[];
  correcta?: number;
  explica: string;
  /** Respuesta modelo (preguntas a desarrollar). */
  modelo?: string;
  img?: Img;
}

export interface Tema {
  id: string;
  era: 1 | 2 | 3;
  num: string;
  titulo: string;
  /** Grupo/sistema dentro de la ERA. */
  sistema: string;
  resumen: string;
  /** Indicaciones de la profe / prioridades. */
  ojo?: string[];
  mapa: NodoMapa;
  entender: Slide[];
  enfs: Enf[];
  cuadros?: Cuadro[];
  preguntas: Pregunta[];
  /** Tema sin material de Ortiz (desarrollado con el apunte). */
  sinOrtiz?: boolean;
}

export interface Era {
  n: 1 | 2 | 3;
  titulo: string;
  sub: string;
  mapa: NodoMapa;
  temas: Tema[];
}
