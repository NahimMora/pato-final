/* Lo que la Dra. Ortiz dijo y mostró: FUENTE PRINCIPAL de prioridad de la app.
   Sale de las grabaciones de clases y repasos (transcripción automática, revisada contra la pantalla) y de las fotos de su repaso de ERA 1.
   El orden de esta lista es el orden de estudio dentro de cada nivel. */
import type { Enf, Img, Tema } from './tipos';

/** 1 = dijo «sí o sí» / «siempre» · 2 = dijo que entra o lo pone · 3 = está en su repaso · 0 = dijo que no lo ponía. */
export type Nivel = 0 | 1 | 2 | 3;
export interface Dicho {
  enf: string;
  nivel: Nivel;
  /** Palabras de la profe (o consigna impresa). */
  cita?: string;
  fuente: string;
  /** Qué tenía en pantalla. */
  muestra?: string;
  /** Qué hay que contestar. */
  pide?: string;
  /** Contradicciones o errores a tener en cuenta. */
  ojo?: string;
  /** Imágenes que muestra ella: van primero. */
  imgs?: string[];
}

export const NIVELES: Record<Nivel, { t: string; d: string }> = {
  1: { t: 'Indispensable', d: 'Dijo «sí o sí», «siempre» o equivalente. Empezá por acá.' },
  2: { t: 'Entra', d: 'Dijo que lo pone, que entra, o ya salió en un examen suyo.' },
  3: { t: 'Está en su repaso', d: 'Lo mostró o lo dejó en su repaso, sin decir que es fijo.' },
  0: { t: 'Dijo que no', d: 'Lo descartó para el parcial de esa ERA. Dejalo para lo último: en el final podría cambiar.' },
};

const R3 = (m: string) => `Repaso ERA 3 (nov. 2026) · min ${m}`;
const R2 = (m: string) => `Repaso ERA 2 (ago. 2026) · min ${m}`;
const RE = (m: string) => `Clase de riñón · min ${m}`;
const DI = (m: string) => `Clase de digestivo · ${m}`;
const P1 = (p: string) => `Repaso ERA 1 (consigna impresa) · PDF de fotos, pág. ${p}`;
const CAP = 'Capturas del repaso ERA 3 (sin audio)';
const MAMA = 'Si tuviera que elegir dentro de todo, tomaría el cáncer de cuello de útero y el cáncer de mama.';
const NECROSIS = '¿Cómo definirías a la NECROSIS? ¿Cómo se clasifica? ¿Lográs identificar cada una?… (macro y micro) explicando el porqué.';
const ADAPT = 'Describir cada uno de los fenómenos adaptativos.';

export const DICHOS: Dicho[] = [
  /* ── ERA 3 ── */
  { enf: 'displasia-cervical', nivel: 1, cita: 'Esta imagen va sí o sí… Esta pregunta va a estar en todos los exámenes, porque la tienen que saber sí o sí.', fuente: R3('22:24–24:24'), muestra: 'La histología normal → LSIL → HSIL. En el examen la recorta y saca la parte normal: quedan LSIL, HSIL y HSIL / carcinoma in situ.', pide: 'LSIL = CIN 1 (tercio inferior). HSIL = CIN 2 (dos tercios) y CIN 3 (todo el espesor = carcinoma in situ; no atraviesa la membrana basal). Dar los dos sistemas de clasificación.', imgs: ['R3/p01_4'] },
  { enf: 'pap', nivel: 1, cita: 'Una imagen de PAP va a ser… esto sería un L-SIL porque tiene coilocitos.', fuente: R3('24:24–25:06 y 34:21'), muestra: 'Citología con coilocitos; puede dejar la normal al lado de la patológica.', pide: 'Coilocitos = LSIL = efecto del HPV. Citología en un caso y biopsia en el siguiente. Screening: test de HPV de alto riesgo, PAP, colposcopia, biopsia.', imgs: ['R3/p02_1', 'R3/p02_2'] },
  { enf: 'ca-cervix', nivel: 1, cita: 'Cáncer de cuello de útero es algo que lo tienen que saber sí o sí.', fuente: R3('7:27, 35:44 y 52:23'), muestra: 'Microinvasión («esta imagen está buena») y carcinoma epidermoide.', pide: 'HPV 16 y 18, evolución LSIL → HSIL → invasor, perlas córneas.' },
  { enf: 'melanoma', nivel: 1, cita: 'El melanoma entra de una.', fuente: R3('27:29 y 30:49'), muestra: 'Caso del examen anterior: dos lesiones similares, en la mejilla y en la planta del pie.', pide: 'Diagnóstico y estirpe celular, micro a menor y a mayor aumento, factor de riesgo más importante, subtipos. Al microscopio, el nucléolo en «cherry».', imgs: ['R3/p11_1', 'R3/p11_2', 'R3/p11_3'] },
  { enf: 'linfoma-hodgkin', nivel: 1, cita: 'Este también lo voy a tomar.', fuente: R3('27:13 y 30:01'), muestra: 'Caso del examen anterior: hombre de 28 años con adenopatías cervicales, fiebre, sudoración nocturna y pérdida de peso.', pide: 'Esclerosis nodular: bandas de colágeno + célula lacunar. Inmunohistoquímica: CD15 y CD30.', imgs: ['R3/p12_1', 'R3/p12_2'] },
  { enf: 'condiloma', nivel: 2, cita: 'No es una verruga, es un condiloma… En la micro no se olviden de los coilocitos.', fuente: R3('8:21–12:00'), muestra: 'Vulva (macro) en una pregunta y la micro en coliflor en la siguiente.', pide: 'Hiperqueratosis, acantosis, hipergranulosis, papilomatosis, coilocitos. HPV 6 y 11 (bajo riesgo).', imgs: ['R3/p01_1', 'R3/p01_2'] },
  { enf: 'ca-inflamatorio', nivel: 2, cita: MAMA, fuente: R3('52:23'), pide: 'Piel de naranja: diferenciar mastitis aguda, carcinoma inflamatorio y Paget.', ojo: 'Habló de «cáncer de mama» en general; no señaló una lámina.' },
  { enf: 'paget-mama', nivel: 2, cita: MAMA, fuente: R3('52:23'), ojo: 'Habló de «cáncer de mama» en general; no señaló una lámina.' },
  { enf: 'ca-endometrioide', nivel: 2, fuente: R3('36:22–38:39'), muestra: 'Macro polipoide e infiltrante y micro glandular.', pide: 'Macro: polipoide, infiltrante, FRIABLE. Micro: glándulas back to back.', imgs: ['R3/p03_1', 'R3/p03_2'] },
  { enf: 'adenomiosis', nivel: 2, cita: 'Me parece re fácil este tema… Esa va a ser la micro. Esa va a ser la macro.', fuente: R3('39:51–41:41'), muestra: 'Glándulas endometriales dentro del miometrio.', ojo: 'Ella la llama «endometriosis». Escribí los dos nombres: adenomiosis (endometriosis del miometrio).', imgs: ['R3/p02_4', 'R3/p02_5'] },
  { enf: 'cistoadenoma', nivel: 2, fuente: R3('41:56–45:43'), muestra: 'Las tres macros de ovario juntas, sin micro.', pide: 'Liso = cistoadenoma; papilas = borderline; masa sólida = cistoadenocarcinoma. Seroso: epitelio tubárico. Mucinoso: endocervical.', imgs: ['R3/p03_3'] },
  { enf: 'borderline', nivel: 2, fuente: R3('41:56–45:43'), muestra: 'Las tres macros de ovario juntas, sin micro.', pide: 'Reconocerlo por las papilas.', imgs: ['R3/p04_1'] },
  { enf: 'cistoadenocarcinoma', nivel: 2, fuente: R3('41:56–45:43'), muestra: 'Las tres macros de ovario juntas, sin micro.', pide: 'Reconocerlo por la masa sólida.', imgs: ['R3/p03_4'] },
  { enf: 'teratoma-ovario', nivel: 2, cita: 'La histología del teratoma es lo que vos encuentres adentro.', fuente: R3('45:43–47:45'), muestra: 'Macro con sebo y pelos y micro con varios tejidos.', pide: 'En la micro, enumerar los tejidos que encontrás.', imgs: ['R3/p05_1', 'R3/p05_2'] },
  { enf: 'seminoma', nivel: 2, fuente: 'Examen ERA 3 del año anterior (mostrado en el repaso) · caso 2', muestra: 'Hombre de 40 años, masa inguinal, pesadez y HCG elevada.', imgs: ['R3/p08_1', 'R3/p08_2'] },
  { enf: 'burkitt', nivel: 2, fuente: 'Examen ERA 3 del año anterior (mostrado en el repaso) · caso 4', muestra: 'Varón de 8 años con masa mandibular de crecimiento muy rápido.', pide: 'Cielo estrellado.', imgs: ['R3/p12_3', 'R3/p12_5'] },
  { enf: 'leiomioma', nivel: 2, cita: 'Así que podría poner un leiomioma también… Esta imagen siempre les digo que me gusta.', fuente: R3('7:41, 38:39 y 49:39'), muestra: 'Útero con leiomiomas y micro. Después copia las dos imágenes para armar el examen.', pide: 'Macro: lesión nodular, bien circunscripta, sólida, blanquecina, de aspecto arremolinado. Micro: haces de músculo liso SIN atipia.', imgs: ['R3/p04_2', 'R3/p04_3'] },
  { enf: 'adenoca-prostata', nivel: 3, fuente: CAP },
  { enf: 'hbp', nivel: 3, fuente: CAP },
  { enf: 'ca-pene', nivel: 3, fuente: CAP },
  { enf: 'bowen', nivel: 3, fuente: CAP },
  { enf: 'teratoma-testicular', nivel: 3, fuente: CAP },
  { enf: 'nevo', nivel: 3, fuente: CAP },
  { enf: 'verruga', nivel: 3, fuente: CAP },

  /* ── ERA 2 ── */
  { enf: 'leiomiosarcoma', nivel: 0, cita: 'Leiomiosarcoma lo tomé el año pasado, ahora no lo vamos a tomar.', fuente: R3('39:45') },
  { enf: 'glomerulonefritis', nivel: 1, cita: 'Lo pregunto en un final, no en la ERA… En el final sí preguntaría uno por lo menos.', fuente: RE('38:40 y 56:00–56:50'), muestra: 'Cuadro nefrótico vs. nefrítico y las más frecuentes.', pide: 'Nefrótico: proteinuria > 3,5 g, hipoalbuminemia, edema, lipiduria. Nefrítico: hematuria, HTA, edema leve. Las que nombra: diabética, amiloidosis (rojo Congo), postestreptocócica, cambios mínimos, focal y segmentaria.', ojo: 'Es lo único que dijo que reserva para el FINAL. En un momento asocia la postestreptocócica al nefrótico; después la ubica bien: da síndrome NEFRÍTICO.' },
  { enf: 'ulcera-peptica', nivel: 1, cita: 'Lo que es úlcera péptica siempre entra. Estas dos imágenes las tomo siempre. Siempre, siempre, siempre, siempre.', fuente: R2('33:50–34:32'), muestra: 'Cuadro y macros: úlcera péptica vs. cáncer ulcerado.', pide: 'Diferenciar las dos macros. La micro va como teoría: sin mucosa → exudado fibrinoleucocitario y restos necróticos → tejido de granulación → fibrosis.', imgs: ['R2/s045_1'] },
  { enf: 'carcinoma-epidermoide-neo', nivel: 1, cita: 'No acepto que no hablen de las perlas córneas… Si lo describen y no me ponen las perlas córneas, considero que está mal.', fuente: R2('26:32–27:40'), muestra: 'Micro con perlas córneas y macro de la lengua.', pide: 'Macro: nódulo duro en la lengua, se puede ulcerar, dificulta hablar. Micro: nidos y cordones + PERLAS CÓRNEAS. HPV 16: «pregunta de examen siempre».', imgs: ['R2/s035_1', 'R2/s034_2'] },
  { enf: 'adenocarcinoma-gastrico', nivel: 1, cita: 'Este es súper importante y lo toman todos los docentes, no solamente yo.', fuente: R2('38:50–42:13'), muestra: 'Linitis plástica (macro) y células en anillo de sello (micro).', pide: 'Intestinal: glándulas back to back, el más frecuente. Difuso: anillo de sello (PAS +) y estómago en bota de cuero, sin lesión exofítica. Metástasis en ovario = tumor de Krukenberg («pregunta de examen»).', ojo: 'Si aparece sola la micro back to back, aclaró: «va a ser de estómago», no de colon.', imgs: ['R2/s047_1', 'R2/s046_3', 'R2/s048_1'] },
  { enf: 'ca-renal', nivel: 1, cita: 'El tipo de cáncer que les va a tocar en el examen, que es el que yo siempre muestro, es el carcinoma de células claras.', fuente: RE('58:30–1:04:10'), muestra: 'Macro amarillo oro y dos micros (panorámica y mayor aumento).', pide: 'Macro: sólida, circunscripta, seudocápsula, AMARILLO ORO, tabiques blancos, quistes hemorrágicos. Micro: nidos de células claras + red vascular en red de gallinero. Tabaco. Tríada: masa, dolor, hematuria.', ojo: 'Papilar, cromófobo y conductos colectores: dijo que no los pone.', imgs: ['R2/s061_1', 'R2/s061_2', 'R2/s061_3'] },
  { enf: 'hidronefrosis', nivel: 1, cita: 'Esta es la macro que pongo en el examen siempre.', fuente: RE('6:26–7:10 y 13:30'), muestra: 'Riñón con el sistema pielocalicial dilatado.', pide: 'Dilatación de pelvis y cálices, múltiples cavidades, atrofia de corteza y médula. Causa más común: litiasis.', imgs: ['R2/s055_1'] },
  { enf: 'iam', nivel: 1, cita: 'Es lo más importante: en la macroscopía, cómo se ve un infarto reciente, en evolución y un infarto antiguo. Entonces esto entra en el examen.', fuente: R2('10:13–13:00'), muestra: 'Las tres macros y las tres micros (día 1, 3–4, 7–10).', pide: 'Día 1: fibras onduladas, edema. Días 3–4: «ciudad fantasma» sin núcleos, lleno de neutrófilos. Días 7–10: macrófagos.', ojo: 'Las imágenes de complicaciones del infarto las descartó.', imgs: ['R2/s018_1', 'R2/s019_1', 'R2/s020_1', 'R2/s021_1'] },
  { enf: 'aterosclerosis', nivel: 1, cita: 'Esta imagen siempre la pongo… Esto también siempre lo tomo y es pregunta de examen siempre: cuando se complica la placa, ¿cómo se puede complicar?', fuente: R2('7:31–9:45'), muestra: 'Aorta con placas ulceradas y con trombos, y micro con cristales de colesterol.', pide: 'Decir que está en la ÍNTIMA: cubierta fibrosa, macrófagos espumosos, linfocitos, cristales de colesterol en aguja, células gigantes. Complicaciones: rotura, hemorragia intraplaca, ateroembolia, aneurisma.', ojo: 'Las estrías grasas las descartó.', imgs: ['IAM/s011_1', 'IAM/s012_2c'] },
  { enf: 'fiebre-reumatica', nivel: 1, cita: 'Fiebre reumática entra sí o sí.', fuente: R2('13:22–14:50'), muestra: 'Verrugas en la línea de cierre y nódulo de Aschoff.', pide: 'Describir las verrugas, la válvula y el nódulo de Aschoff: macrófagos = células oruga de Anitschkow; multinucleada = célula de Aschoff.', imgs: ['R2/s022_2'] },
  { enf: 'estenosis-mitral', nivel: 1, cita: 'Es muy frecuente. Esta es la imagen que ponemos en los exámenes, de la estenosis en boca de pescado.', fuente: R2('13:30 y 21:00–23:00'), muestra: 'Válvula mitral en boca de pescado.', pide: 'Segunda valvulopatía más frecuente; causa más frecuente: fiebre reumática.', ojo: 'La calcificación del anillo mitral la descartó: no es tan común.', imgs: ['VAL/s011_1c', 'R2/s029_1'] },
  { enf: 'papiloma', nivel: 1, cita: 'Papiloma entra sí o sí… siempre preguntamos el número del HPV que produce el papiloma a nivel oral.', fuente: R2('24:40–26:00'), muestra: 'Papiloma escamoso oral, macro y micro.', pide: 'HPV 6 y 11 (no oncogénicos). Micro: hiperparaqueratosis, acantosis, papilomatosis, coilocitos.', imgs: ['R2/s032_3', 'R2/s032_4'] },
  { enf: 'leucoplasia', nivel: 1, cita: 'Leucoplasia entra también sí o sí.', fuente: R2('26:00–26:32'), muestra: 'Placa blanquecina y su micro.', pide: 'Es una lesión PRENEOPLÁSICA. Micro: de hiperparaqueratosis y acantosis hasta displasia.', imgs: ['R2/s033_1', 'R2/s033_3'] },
  { enf: 'warthin', nivel: 1, cita: 'Tumor de Warthin, sí o sí.', fuente: R2('27:45–28:05'), muestra: 'El paciente con la parótida aumentada y dos micros.', imgs: ['R2/s036_1', 'R2/s036_2', 'R2/s036_3'] },
  { enf: 'adenoma-pleomorfo', nivel: 1, cita: 'Adenoma pleomorfo también entra sí o sí… se puede transformar porque tiene una evolución incierta.', fuente: R2('28:05'), pide: 'Trifásico: epitelio, mioepitelio y estroma mixoide o condroide. Evolución incierta.', imgs: ['R2/s037_1', 'R2/s037_2'] },
  { enf: 'adenoma-colon', nivel: 1, cita: 'Esta imagen entra sí o sí.', fuente: R2('42:40–44:13'), muestra: 'Adenoma pediculado, aterciopelado y la micro.', pide: 'Pediculado o sésil; displasia de bajo o alto grado. Si las glándulas atraviesan la basal, ya es adenocarcinoma.', ojo: 'El pólipo hiperplásico no lo pone. Poliposis adenomatosa familiar: solo teoría, pero «es muy frecuente que lo pregunten».', imgs: ['R2/s050_1'] },
  { enf: 'adenocarcinoma-colon', nivel: 1, cita: 'Esto sí, entra siempre.', fuente: R2('44:40–46:50'), muestra: 'Macros de colon derecho e izquierdo + micro.', pide: 'Derecho: masa exofítica que crece hacia la luz. Izquierdo: anular, «en servilletero», estenosa. Micro igual en los dos: back to back.', ojo: 'En el audio dice que la masa del derecho obstruye; su diapositiva dice que RARAMENTE obstruye (eso es lo correcto). La metástasis no la toma.', imgs: ['R2/s051_1', 'R2/s052_1', 'R2/s053_1'] },
  { enf: 'cancer-esofago', nivel: 2, cita: 'Esto, re importante: en qué lugar del esófago se produce el carcinoma escamoso o epidermoide y en qué lugar el adenocarcinoma.', fuente: R2('29:15–30:43 y 48:10'), muestra: 'Adenocarcinoma, macro y micro. También es el caso 3 de su examen.', pide: 'Epidermoide: tercio medio, nidos y cordones. Adenocarcinoma: tercio inferior, neoluces glandulares, sobre Barrett.', imgs: ['R2/s042_1', 'R2/s041_1'] },
  { enf: 'barrett', nivel: 2, cita: 'Esta es la imagen microscópica que pongo.', fuente: R2('28:47 y 53:20'), muestra: 'Unión de epitelio escamoso y glandular.', pide: 'Metaplasia. En su examen pregunta cómo se relaciona con el adenocarcinoma.', imgs: ['R2/s039_2'] },
  { enf: 'gastritis-hp', nivel: 1, cita: 'Esto sí va de cajón, lo preguntamos siempre… Hay dos tipos de gastritis crónica y esto es pregunta de examen siempre.', fuente: DI('1:14:19–1:24:30') + ' / ' + R2('31:00–32:55'), muestra: 'H. pylori con azul de toluidina y con plata.', pide: 'Tipo B o medioambiental: H. pylori, antro, 90 %, linfoma MALT. Tipo A o autoinmunitaria: cuerpo y fondo, anticuerpos contra células parietales, atrofia, anemia perniciosa. «¿Cuál produce el cáncer?»: ella espera la AUTOINMUNITARIA.', ojo: 'H. pylori también es factor de riesgo de adenocarcinoma (ella misma lo dice después). En el audio lo llama «bacilo ácido-alcohol resistente»: no lo es, es un bacilo gramnegativo curvo.', imgs: ['R2/s044_2', 'R2/s044_1'] },
  { enf: 'nefroesclerosis', nivel: 2, cita: 'Esta imagen la suelo poner mucho en los exámenes. Pongo la macro y la micro al lado.', fuente: RE('32:03–34:50 y 1:18:50'), muestra: 'Riñón granular + arteriola hialina; riñón en picadura de pulga (solo macro).', pide: 'Benigna: riñón chico, superficie finamente granular + arterioloesclerosis hialina. Maligna: hemorragias puntiformes (picadura de pulga), catáfilas de cebolla.', imgs: ['R2/s059_1', 'R2/s058_1'] },
  { enf: 'arteriolo-hialina', nivel: 2, cita: 'Acuérdense que estas dos imágenes sí van a entrar.', fuente: R2('4:15 y 5:30'), pide: 'HTA benigna → engrosamiento hialino por proteínas → nefroesclerosis benigna.', imgs: ['R2/s014_2', 'R2/s059_2'] },
  { enf: 'arteriolo-hiperplasica', nivel: 2, cita: 'Acuérdense que estas dos imágenes sí van a entrar.', fuente: R2('4:15 y 5:30'), pide: 'HTA maligna → catáfilas de cebolla (músculo liso) → nefroesclerosis maligna.', imgs: ['R2/s014_3'] },
  { enf: 'pielonefritis', nivel: 2, cita: 'En la pielonefritis, la que tomamos en el examen es esta y se llama pielonefritis aguda.', fuente: RE('20:50–25:20'), muestra: 'Riñón con abscesos en la superficie. La micro no la suele poner.', pide: 'Abscesos amarillentos, focales, bien definidos. E. coli, vía ascendente. La crónica no la pone.', imgs: ['R2/s056_1'] },
  { enf: 'poliquistico', nivel: 2, cita: 'Este es el que pongo en el examen y después hago la típica pregunta.', fuente: RE('35:09–38:00'), muestra: 'Poliquistosis del adulto.', pide: 'Diferencia adulto / niño. Adulto: dominante, bilateral, quistes por fuera y al corte. Infantil: recesiva, liso por fuera, quistes adentro.', imgs: ['R2/s060_2'] },
  { enf: 'estenosis-aortica', nivel: 2, cita: 'Yo pregunto mucho de la estenosis aórtica y de la estenosis mitral, en cuanto a la frecuencia y en quién es más común que la encontremos.', fuente: R2('19:20–22:30'), muestra: 'Estenosis cálcica en válvula tricúspide. La imagen de la bicúspide no la pone.', pide: 'La valvulopatía más frecuente. Menor de 70 años: pensar en bicúspide. Añoso: calcificante.', imgs: ['R2/s030_2'] },
  { enf: 'endocarditis-infecciosa', nivel: 2, cita: 'Esto también entra en el examen, estas imágenes también: los nódulos de Osler, las lesiones de Janeway, las hemorragias en astillas, la mancha de Roth.', fuente: R2('14:52–17:15'), muestra: 'Signos periféricos y válvulas destruidas.', pide: 'S. aureus: agresivo, destruye la válvula. S. viridans: subaguda, menos destructiva.', imgs: ['R2/s023_1', 'R2/s023_2', 'R2/s023_3', 'R2/s025_1'] },
  { enf: 'etnb', nivel: 2, cita: 'Vegetaciones friables que se encuentran acá en el borde de las válvulas… no son invasivas y no destruyen, pero sí se pueden desprender fácilmente y generar embolias.', fuente: R2('15:30–16:20'), ojo: 'En el audio se le escapa «trombótica bacteriana»: es endocarditis trombótica NO bacteriana.', imgs: ['R2/s026_1'] },
  { enf: 'ca-pulmon', nivel: 2, cita: 'Siempre que es a nivel central de los pulmones tiene que ser carcinoma epidermoide… y cuando es periférico ya es un adenocarcinoma.', fuente: R2('50:26–52:57'), muestra: 'Caso 1 de su examen del año anterior.', pide: 'Macro, micro con perlas córneas y algoritmo diagnóstico: no alcanza con decir «biopsia», hay que decir cómo se toma (broncoscopía / cepillado).', ojo: 'En 2026 sacó respiratorio del parcial porque el curso le dijo que no lo habían visto.', imgs: ['EX2/s002_1', 'EX2/s003_1'] },
  { enf: 'wilms', nivel: 3, cita: 'No voy a poner una imagen del tumor de Wilms… pero sí puedo preguntar sobre la teoría.', fuente: RE('1:11:15–1:12:20'), pide: 'Edad, por qué es trifásico, características.' },
  { enf: 'varices', nivel: 0, cita: 'Las várices esofágicas me parece que lo voy a sacar. Sí, no lo vamos a tomar.', fuente: R2('48:34'), ojo: 'En la clase de digestivo (48:07) había dicho que sí las toma: si te sobra tiempo, miralas. Hipertensión portal → hematemesis y melena.' },
  { enf: 'celiaca', nivel: 2, cita: 'La celiaquía es algo muy común de preguntar.', fuente: DI('1:55:28–2:01:10'), pide: 'Atrofia vellositaria, hiperplasia de criptas (relación vellosidad/cripta normal 3:1) y más de 30 linfocitos intraepiteliales. Diagnóstico: serología (antitransglutaminasa) + biopsia de duodeno.', ojo: 'La sacó del parcial 2026 para achicar imágenes: estudiala como teoría.' },
  { enf: 'eii', nivel: 2, cita: 'Enfermedades inflamatorias intestinales tomamos siempre, todos los docentes tomamos.', fuente: DI('2:01:34–2:11:53'), pide: 'Crohn: salteado, transmural, granulomas no caseificantes, empedrado, fisuras y fístulas, signo del cordón. Colitis ulcerosa: continua desde el recto, mucosa y submucosa, seudopólipos, megacolon tóxico.', ojo: 'Va como TEORÍA: las imágenes dijo que no las toma, y Crohn lo sacó del parcial 2026. Dice que Crohn es la que da cáncer y que la CU puede tener granulomas; en Robbins el riesgo es de las dos (clásico en CU) y la CU va sin granulomas, respuesta que ella acepta.' },
  { enf: 'urotelial', nivel: 0, cita: 'No tomo vejiga.', fuente: RE('1:18:20') },
  { enf: 'prolapso-mitral', nivel: 0, cita: 'En valvulopatía no hay más nada, excepto esas dos.', fuente: R2('22:35'), ojo: 'Las «dos» son estenosis aórtica y estenosis mitral.' },

  /* ── ERA 1 (sin audio: consignas impresas de su repaso) ── */
  { enf: 'ictericia', nivel: 1, cita: 'SIEMPRE SE PREGUNTA DE LOS SÍNDROMES, EN QUÉ PARTE DE LA CLASIFICACIÓN SE ENCUENTRAN Y QUÉ TIPO DE BILIRRUBINA ESTÁ ALTERADA.', fuente: P1('41'), pide: 'Gilbert y Crigler-Najjar: indirecta (conjugación). Dubin-Johnson y Rotor: directa (excreción).' },
  { enf: 'kimmelstiel', nivel: 2, cita: 'Puedo llegar a preguntar los más frecuentes… los de la diabetes, lo de la amiloidosis, que se hace el diagnóstico diferencial.', fuente: RE('56:00'), pide: 'Nódulos acelulares y periféricos; diferencial con amiloidosis (rojo Congo).', ojo: 'Lo dijo hablando de las glomerulopatías que pregunta en el FINAL.' },
  { enf: 'hemorragia', nivel: 2, cita: '¡¡¡¡ESTUDIEN SON PREGUNTAS IDEALES PARA LOS CHOICE!!!!', fuente: P1('69'), pide: 'Nombres por tamaño y por sitio; hemoptisis vs. hematemesis; melena vs. hematoquecia.' },
  { enf: 'nec-caseosa', nivel: 2, cita: 'RECORDAR QUE COMO VIMOS TBC en los tipos de necrosis entonces también pueden estar estas imágenes en el examen.', fuente: P1('82') },
  { enf: 'tbc-secundaria', nivel: 2, cita: 'También pueden estar estas imágenes en el examen.', fuente: P1('82 y 70') },
  { enf: 'tbc-primaria', nivel: 2, cita: 'También pueden estar estas imágenes en el examen.', fuente: P1('82 y 15') },
  { enf: 'nec-coagulativa', nivel: 3, cita: NECROSIS, fuente: P1('61') },
  { enf: 'nec-licuefactiva', nivel: 3, cita: NECROSIS, fuente: P1('61') },
  { enf: 'gangrena-seca', nivel: 3, cita: '¿Qué es gangrena? Hacé un cuadro comparativo.', fuente: P1('73') },
  { enf: 'gangrena-humeda', nivel: 3, cita: '¿Qué es gangrena? Hacé un cuadro comparativo.', fuente: P1('73') },
  { enf: 'hipertrofia', nivel: 3, cita: ADAPT, fuente: P1('24') },
  { enf: 'atrofia', nivel: 3, cita: ADAPT, fuente: P1('24') },
  { enf: 'hiperplasia', nivel: 3, cita: ADAPT, fuente: P1('24') },
  { enf: 'metaplasia', nivel: 3, cita: ADAPT, fuente: P1('24') },
  { enf: 'gota-aguda', nivel: 3, cita: '¿A qué clínica se asocian las imágenes?', fuente: P1('93') },
  { enf: 'tofo-gotoso', nivel: 3, cita: 'Ahora describamos la histopatología.', fuente: P1('25') },
  { enf: 'retinopatia', nivel: 3, cita: '¿Cuál es la proliferativa y cuál la no proliferativa?', fuente: P1('77') },
  { enf: 'trombo', nivel: 3, cita: 'Defina: trombosis, tipos, cómo se producen y cómo pueden evolucionar.', fuente: P1('38') },
  { enf: 'granuloma-cuerpo-extrano', nivel: 3, cita: '¿Nombre por lo menos 3 tipos de granulomas que conozca?', fuente: P1('51') },
];

const porEnf = new Map(DICHOS.map((d, i) => [d.enf, { d, i }]));

/** Lo que dijo la profe de una patología; si no dijo nada pero está en su repaso, nivel 3. */
export function dichoDe(e: Pick<Enf, 'id' | 'imgs'>): Dicho | undefined {
  const x = porEnf.get(e.id);
  if (x) return x.d;
  const r = e.imgs.find((i) => i.origen === 'repaso');
  return r && { enf: e.id, nivel: 3, fuente: r.ref };
}

/** Menor = más prioritario. */
export function prioridad(e: Pick<Enf, 'id' | 'imgs'>): number {
  const n = dichoDe(e)?.nivel;
  const grupo = n === undefined ? 4 : n === 0 ? 5 : n;
  return grupo * 1000 + (porEnf.get(e.id)?.i ?? 900);
}

/** Pone primero lo que toma la profe: patologías dentro del tema e imágenes dentro de la patología. */
export function ordenarTema(t: Tema): Tema {
  const enfs = t.enfs
    .map((e) => {
      const suyas = porEnf.get(e.id)?.d.imgs ?? [];
      const pos = (i: Img) => (suyas.includes(i.src) ? suyas.indexOf(i.src) : 99);
      return { ...e, imgs: e.imgs.map((i) => (suyas.includes(i.src) ? { ...i, profe: true } : i)).sort((a, b) => pos(a) - pos(b)) };
    })
    .sort((a, b) => prioridad(a) - prioridad(b));
  return { ...t, enfs };
}
