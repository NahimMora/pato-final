/* Exámenes de la Dra. Ortiz que mostró en pantalla durante los repasos.
   Las consignas son de ella; las respuestas modelo las armó la app. */
import type { Img } from './tipos';
import { im } from './im';

export interface Caso {
  id: string;
  titulo: string;
  enunciado: string;
  nota?: string;
  enf: string[];
  imgs: Img[];
  /** La imagen trae la respuesta escrita: se muestra recién al revelar. */
  imgAlRevelar?: boolean;
  preguntas: { q: string; a: string }[];
}
export interface Examen { id: string; titulo: string; fuente: string; casos: Caso[] }

const SIN_LEER = 'En la grabación no se llegan a leer las preguntas de este caso: la consigna de abajo es la habitual.';

export const EXAMENES: Examen[] = [
  {
    id: 'ex3', titulo: 'Examen de 3.ª ERA (año anterior)', fuente: 'Repaso ERA 3 (nov. 2026) · min 25:30–31:00',
    casos: [
      {
        id: 'ex3-1', titulo: 'Caso 1', enunciado: 'Mujer de 34 años. Se muestra el PAP y después la biopsia.', enf: ['pap', 'displasia-cervical'],
        imgs: [im('R3/p02_1', 'cito', 'PAP con coilocitos: LSIL'), im('R3/p01_4', 'micro', 'Biopsia: normal → LSIL → HSIL')],
        preguntas: [
          { q: 'Diagnóstico usando los 2 sistemas de clasificación para lesiones precursoras de CA.', a: 'Con coilocitos: LSIL (Bethesda) = CIN 1 (displasia leve). Si fuera de alto grado: HSIL = CIN 2 / CIN 3.' },
          { q: 'Características CITOLÓGICAS y a qué se deben los cambios.', a: 'Coilocitos: célula escamosa con halo claro perinuclear, núcleo agrandado, irregular e hipercromático, a veces binucleada. Se deben al efecto citopático del HPV.' },
          { q: 'Factores de riesgo.', a: 'Infección persistente por HPV de alto riesgo (16 y 18), inicio sexual temprano, múltiples parejas, tabaquismo, inmunosupresión (HIV).' },
          { q: 'Evolución natural y qué haría con la paciente.', a: 'La mayoría de las LSIL regresa; una parte persiste o progresa a HSIL y después a carcinoma invasor. Conducta: test de HPV, colposcopia y biopsia. LSIL → seguimiento; HSIL → tratamiento excisional (conización).' },
          { q: 'Biopsia: características HISTOLÓGICAS.', a: 'LSIL: atipia en el tercio inferior y coilocitos arriba. HSIL: pérdida de maduración, núcleos hipercromáticos y mitosis en dos tercios o en todo el espesor, con membrana basal intacta.' },
        ],
      },
      {
        id: 'ex3-2', titulo: 'Caso 2', enunciado: 'Hombre de 40 años con masa en la región inguinal y sensación de pesadez. HCG elevada.', nota: SIN_LEER, enf: ['seminoma'],
        imgs: [im('R3/p08_1', 'macro', 'Seminoma'), im('R3/p08_2', 'micro', 'Seminoma')],
        preguntas: [{ q: 'Diagnóstico, macro y micro.', a: 'Seminoma. Macro: masa sólida, homogénea, blanquecina, lobulada, sin hemorragia ni necrosis. Micro: células grandes de citoplasma claro y nucléolo prominente, en nidos separados por tabiques fibrosos con linfocitos. La HCG puede subir por los sincitiotrofoblastos; la AFP es normal.' }],
      },
      {
        id: 'ex3-3', titulo: 'Caso 3', enunciado: 'Hombre de 28 años con adenopatías cervicales, fiebre, sudoración nocturna y pérdida de peso. Se biopsia un ganglio.', nota: SIN_LEER, enf: ['linfoma-hodgkin'],
        imgs: [im('R3/p12_1', 'micro', 'Hodgkin, esclerosis nodular (menor aumento)'), im('R3/p12_2', 'micro', 'Célula lacunar (mayor aumento)')],
        preguntas: [{ q: 'Diagnóstico, micro a menor y mayor aumento, inmunohistoquímica.', a: 'Linfoma de Hodgkin, esclerosis nodular. Menor aumento: nódulos separados por bandas de colágeno. Mayor aumento: células lacunares (variante de Reed-Sternberg) en un fondo de linfocitos, eosinófilos, neutrófilos e histiocitos. IHQ: CD15 + y CD30 +.' }],
      },
      {
        id: 'ex3-4', titulo: 'Caso 4', enunciado: 'Varón de 8 años con masa mandibular derecha de crecimiento muy rápido.', nota: SIN_LEER, enf: ['burkitt'],
        imgs: [im('R3/p12_3', 'clinica', 'Masa mandibular'), im('R3/p12_5', 'micro', 'Cielo estrellado')],
        preguntas: [{ q: 'Diagnóstico y micro.', a: 'Linfoma de Burkitt endémico. Micro en «cielo estrellado»: linfocitos B monótonos de tamaño mediano (el cielo) y macrófagos con cuerpos tingibles (las estrellas), con muchas mitosis. EBV y translocación de c-MYC, t(8;14).' }],
      },
      {
        id: 'ex3-5', titulo: 'Caso 5', enunciado: 'Hombre de 65 años con 2 lesiones similares, en la mejilla y en la planta del pie.', enf: ['melanoma'],
        imgs: [im('R3/p11_1', 'macro', 'Melanoma facial'), im('R3/p11_2', 'macro', 'Melanoma acral'), im('R3/p11_3', 'micro', 'Melanoma')],
        preguntas: [
          { q: 'Diagnóstico y estirpe celular.', a: 'Melanoma; estirpe melanocítica (melanocitos, derivados de la cresta neural).' },
          { q: 'Micro a menor aumento.', a: 'Proliferación asimétrica de melanocitos en nidos y aislados, que asciende por la epidermis (pagetoide) e invade la dermis sin madurar.' },
          { q: 'Micro a mayor aumento, nombrando las células características.', a: 'Melanocitos atípicos grandes, de núcleo irregular y nucléolo eosinófilo prominente, con mitosis y melanina en el citoplasma; melanófagos en la dermis.' },
          { q: 'Factor de riesgo más importante.', a: 'Exposición a la radiación ultravioleta (sol), sobre todo en piel clara. El acral no se relaciona con el sol.' },
          { q: 'Nombre los 3 subtipos.', a: 'Los clásicos son cuatro: extensión superficial, nodular, lentigo maligno y lentiginoso acral. Nombrá al menos tres e incluí los del caso: lentigo maligno (cara) y acral (planta).' },
        ],
      },
    ],
  },
  {
    id: 'ex2', titulo: '1.º examen de 2.ª ERA (año anterior)', fuente: 'Repaso ERA 2 (ago. 2026) · min 50:26–53:30',
    casos: [
      {
        id: 'ex2-1', titulo: 'Caso 1', enunciado: 'Pieza quirúrgica de vía aérea con un tumor, y su micro.', enf: ['ca-pulmon'],
        imgs: [im('EX2/s002_1', 'macro', 'Tumor central de pulmón'), im('EX2/s003_1', 'micro', 'Carcinoma epidermoide (panorámica)')],
        preguntas: [
          { q: 'Diagnóstico de la patología.', a: 'Carcinoma epidermoide (escamoso) de pulmón: es un tumor CENTRAL.' },
          { q: 'Descripción macroscópica y microscópica.', a: 'Macro: tumor sólido, circunscripto, homogéneo, blanco-grisáceo, junto a la bifurcación de los bronquios; se mete entre los cartílagos y comprime el bronquio. Micro: nidos y cordones de células escamosas atípicas que infiltran, con PERLAS CÓRNEAS.' },
          { q: 'Algoritmo diagnóstico.', a: 'Clínica → Rx y TAC de tórax → como es central, BRONCOSCOPÍA con cepillado y biopsia → anatomía patológica. Si fuera periférico: punción transtorácica. No alcanza con decir «biopsia».' },
        ],
      },
      {
        id: 'ex2-2', titulo: 'Caso 2', enunciado: 'Dos macros de estómago, cada una con una lesión ulcerada distinta. Describilas de memoria: la lámina trae el cuadro con las respuestas y aparece al revelar.', enf: ['ulcera-peptica', 'adenocarcinoma-gastrico'], imgAlRevelar: true,
        imgs: [im('R2/s045_1', 'macro', 'Úlcera péptica vs. cáncer ulcerado')],
        preguntas: [
          { q: 'Descripción macroscópica de las 2 lesiones.', a: 'Péptica: ≤ 2 cm, bordes netos en sacabocado, fondo limpio y liso, pliegues convergentes. Cáncer: ≥ 2,5 cm, bordes irregulares, fondo mamelonado y sangrante, pliegues atróficos.' },
          { q: 'Diagnóstico de cada una, causas / etiología, factores de riesgo y localización.', a: 'Úlcera péptica: H. pylori, AINE, tabaco. Adenocarcinoma gástrico ulcerado: gastritis crónica atrófica con metaplasia intestinal, H. pylori, dieta (nitritos, ahumados), tabaco. Las dos en la región antropilórica.' },
          { q: 'Descripción histológica de la úlcera.', a: 'Falta la mucosa. Desde la luz: exudado fibrinoleucocitario y restos necróticos → inflamación → tejido de granulación (vasos nuevos y fibroblastos) → fibrosis.' },
        ],
      },
      {
        id: 'ex2-3', titulo: 'Caso 3', enunciado: 'Lesión de esófago (macro y micro) y, aparte, otra micro.', enf: ['cancer-esofago', 'barrett'],
        imgs: [im('R2/s042_1', 'macro', 'Adenocarcinoma de esófago (macro y micro)'), im('R2/s039_2', 'micro', 'Esófago de Barrett')],
        preguntas: [
          { q: 'Diagnóstico de la patología.', a: 'Adenocarcinoma de esófago (tercio inferior).' },
          { q: 'Descripción macroscópica y microscópica.', a: 'Macro: esófago distal con lesión ulcerada, irregular, infiltrante, con hemorragia. Micro: neoluces glandulares de distinto tamaño, revestidas por células atípicas, back to back, con secreción mucoide.' },
          { q: '¿Cómo se relaciona esta imagen con la lesión?', a: 'Es un esófago de Barrett: metaplasia del epitelio escamoso a cilíndrico con células caliciformes, por reflujo crónico. Es la lesión precursora: metaplasia → displasia → adenocarcinoma.' },
        ],
      },
    ],
  },
];
