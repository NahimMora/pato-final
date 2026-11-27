import type { Era, Tema } from './tipos';
import { im } from './im';

const F = 'Final recopilado (FINAL DE PATOLOGIA nuevo)';
const GF = 'Genital femenino y mama';
const GM = 'Genital masculino';

/* ───────────── 3.1 Cuello uterino y VPH ───────────── */
const cuello: Tema = {
  id: 'cuello',
  era: 3,
  num: '3.1',
  titulo: 'Cuello uterino y VPH',
  sistema: GF,
  resumen: 'El VPH infecta el epitelio escamoso: los de bajo riesgo dan condiloma; los de alto riesgo dan displasia (LSIL/HSIL, CIN 1–3) y carcinoma epidermoide.',
  ojo: ['Repaso de Ortiz ERA 3 (PATO - REPASO): condiloma, zona de transformación, LSIL/HSIL, PAP (LSIL y HSIL), CIN III con microfoco de invasión.', 'Displasia: «va sí o sí en todos los exámenes» (según tu PDF de láminas).', 'Final 2018: HPV, condiloma, ca de cuello (factores de riesgo y screening), SIL (concepto y clasificación).'],
  mapa: {
    label: 'VPH', nota: 'infecta el epitelio escamoso (cuello, vulva, pene)',
    hijos: [
      { label: 'Bajo riesgo · 6 y 11', tono: 'verde', hijos: [{ label: 'Condiloma acuminado', enf: 'condiloma', nota: '«coliflor», coilocitos' }] },
      {
        label: 'Alto riesgo · 16 y 18', tono: 'rosa', nota: 'tercios desde la basal',
        hijos: [
          { label: 'LSIL = CIN 1', enf: 'displasia-cervical', nota: 'atipia en 1/3 inferior + coilocitos' },
          { label: 'HSIL = CIN 2', nota: 'atipia en 2/3' },
          { label: 'HSIL = CIN 3 = carcinoma in situ', nota: 'todo el espesor, basal INTACTA' },
          { label: 'Carcinoma epidermoide invasor', enf: 'ca-cervix', nota: 'rompe la basal, perlas córneas' },
        ],
      },
      { label: '¿Cómo lo estudio?', tono: 'azul', hijos: [{ label: 'PAP (citología)', enf: 'pap', nota: 'screening' }, { label: 'Colposcopía → biopsia', nota: 'histología: confirma y clasifica' }] },
    ],
  },
  entender: [
    {
      titulo: 'Para entenderlo',
      texto: 'El cuello uterino tiene dos epitelios: el **exocérvix** (plano estratificado no queratinizado) y el **endocérvix** (cilíndrico mucíparo). Donde se encuentran está la **zona de transformación** (unión escamocilíndrica): ahí hay **metaplasia escamosa** con células inmaduras, que son el blanco del **VPH**. Por eso casi todos los carcinomas nacen en esa zona.\n\nEl VPH infecta las células basales y se replica en las superficiales; el efecto citopático es el **coilocito**: célula con **halo perinuclear claro**, núcleo agrandado, hipercromático, arrugado y a veces **binucleado**.\n\nLos VPH de **alto riesgo (16 y 18)** fabrican las proteínas **E6 y E7**, que inactivan **p53** y **Rb** → la célula prolifera sin control → **displasia → carcinoma**.',
      img: im('R3/p01_3', 'micro', 'Zona de transformación: unión escamocolumnar, células escamosas inmaduras y maduras'),
    },
    {
      titulo: 'SIL y CIN: cómo se cuentan los tercios',
      texto: 'Se mira **qué porción del espesor** del epitelio está ocupada por células atípicas, **contando desde la membrana basal**:\n\n- **LSIL = CIN 1** (displasia leve): atipia en el **1/3 inferior** + coilocitos.\n- **HSIL = CIN 2** (moderada): atipia en **2/3**.\n- **HSIL = CIN 3** (severa = **carcinoma in situ**): **todo el espesor**, membrana basal **intacta**.\n- **Microinvasión**: un brote rompe la membrana basal → **carcinoma epidermoide invasor**.\n\nConducta (Ortiz): PAP con **LSIL** → control con otro PAP; PAP con **HSIL** → biopsia y **conización**.',
      img: im('R3/p01_4', 'micro', 'Normal, LSIL, HSIL y HSIL (escala de lesiones intraepiteliales)'),
    },
    {
      titulo: 'Screening y prevención',
      texto: 'Algoritmo de la clase: **test de VPH de alto riesgo → PAP (citología exfoliativa) → colposcopía → biopsia**.\n\n- **PAP** = citología: sirve para **screening** (Bethesda: normal, inflamatorio, ASCUS, LSIL, HSIL, glandular).\n- **Biopsia** = histología: **confirma** y **clasifica en CIN**.\n- **Vacuna VPH** a los 11 años.\n\nFactores de riesgo del carcinoma: VPH 16/18, inicio sexual temprano, múltiples parejas, tabaco, inmunodepresión (HIV), multiparidad, ACO prolongados.',
    },
  ],
  enfs: [
    {
      id: 'condiloma', nombre: 'Condiloma acuminado', alias: ['condiloma', 'condiloma acuminado'], organo: 'Vulva / cuello / pene', origen: 'Lesión benigna por VPH de bajo riesgo (6 y 11).',
      macro: 'Lesiones elevadas, exofíticas, verrugosas, en «coliflor», únicas o múltiples (vulva, periné, cuello; en el hombre, glande y prepucio).',
      micro: 'Papilomatosis (papilas con eje conectivo), acantosis, hiperqueratosis, paraqueratosis, hipergranulosis y COILOCITOS (halo perinuclear, núcleo atípico, binucleación).',
      clave: 'Coliflor + coilocitos = VPH 6 y 11 (bajo riesgo).',
      teoria: 'En genitales se llama condiloma, no «verruga genital». Final: coilocitos en el PAP → HPV.',
      respuesta: 'Macro: lesiones exofíticas, verrugosas, en coliflor, múltiples, en la vulva. Micro: proliferación papilomatosa del epitelio escamoso con eje conectivo, acantosis, hiperqueratosis, paraqueratosis y coilocitos. Dx: condiloma acuminado (VPH 6 y 11).',
      imgs: [
        im('R3/p01_1', 'macro', 'Condiloma acuminado (vulva)'),
        im('R3/p01_2', 'micro', 'Condiloma: papilomatosis con eje conectivo y coilocitos (flechas)'),
        im('MAS/s003_1', 'macro', 'Condiloma acuminado de pene: lesión en coliflor'),
        im('MAS/s003_2', 'micro', 'Condiloma de pene: acantosis, papilomatosis y coilocitos'),
      ],
      confunde: ['verruga', 'displasia-cervical'],
    },
    {
      id: 'displasia-cervical', nombre: 'Displasia cervical: LSIL / HSIL (CIN 1, 2 y 3)', alias: ['displasia cervical', 'lsil', 'hsil', 'cin', 'cin 3', 'carcinoma in situ de cuello', 'sil'], organo: 'Cuello uterino', origen: 'Lesión intraepitelial escamosa por VPH de alto riesgo.',
      micro: 'LSIL/CIN 1: atipia en el 1/3 inferior + coilocitos. HSIL/CIN 2: atipia en 2/3. HSIL/CIN 3 = carcinoma in situ: células atípicas (núcleos grandes, hipercromáticos, ↑ N/C, mitosis altas) en TODO el espesor, membrana basal INTACTA. Microinvasión: brote que atraviesa la basal.',
      clave: 'Contar los tercios DESDE LA BASAL; basal intacta = in situ.',
      teoria: 'LSIL: displasia leve / CIN I. HSIL: displasia moderada (CIN II) y severa / carcinoma in situ (CIN III). 10–20% de los HSIL no tratados progresan a invasor → conización.',
      respuesta: 'Micro: epitelio escamoso exocervical con células atípicas de núcleos grandes e hipercromáticos, pérdida de la maduración y mitosis en todo el espesor, con membrana basal conservada. Dx: HSIL / CIN III (carcinoma in situ).',
      imgs: [
        im('R3/p01_4', 'micro', 'Normal → LSIL → HSIL'),
        im('R3/p02_3', 'micro', 'CIN III: marcado incremento de la población celular, con microfoco de invasión'),
        im('FEM/s060_1', 'micro', 'CIN III (carcinoma in situ)'),
        im('FEM/s060_4', 'micro', 'Microinvasión'),
      ],
      confunde: ['condiloma', 'ca-cervix'],
    },
    {
      id: 'pap', nombre: 'PAP: LSIL y HSIL (citología)', alias: ['pap', 'papanicolaou', 'citologia cervical', 'coilocitos'], organo: 'Cuello uterino (citología)', origen: 'Citología exfoliativa cervical para screening.',
      micro: 'LSIL: coilocitos (células superficiales con halo perinuclear amplio, núcleo atípico, binucleación). HSIL: células pequeñas (basales/parabasales) con núcleo grande hipercromático y ↑ relación núcleo/citoplasma, al lado de una célula superficial normal.',
      clave: 'PAP = citología (screening) → biopsia = histología (confirma y clasifica en CIN).',
      teoria: 'Sistema Bethesda. LSIL → control con nuevo PAP; HSIL → biopsia/conización.',
      respuesta: 'Citología: células escamosas superficiales con amplio halo perinuclear y binucleación (coilocitos). Dx: PAP con lesión escamosa intraepitelial de bajo grado (LSIL), compatible con VPH.',
      imgs: [
        im('R3/p02_1', 'cito', 'PAP: LSIL con coilocitos binucleados'),
        im('R3/p02_2', 'cito', 'PAP: HSIL (células de alto grado junto a una célula normal)'),
        im('FEM/s048_1', 'cito', 'Coilocitos en el PAP'),
      ],
    },
    {
      id: 'ca-cervix', nombre: 'Carcinoma epidermoide de cuello uterino', alias: ['carcinoma de cuello', 'cancer de cuello uterino', 'carcinoma escamoso de cervix'], organo: 'Cuello uterino', origen: 'Neoplasia maligna del epitelio escamoso cervical (VPH 16/18).',
      macro: 'Lesión exofítica, irregular, friable y sangrante en el cuello uterino (o ulcerada / infiltrante).',
      micro: 'Nidos y cordones de células escamosas atípicas (núcleos grandes, hipercromáticos) que infiltran el estroma, con perlas córneas si es bien diferenciado.',
      clave: 'El carcinoma más frecuente del cuello (85%), nace en la zona de transformación.',
      teoria: 'Etiología: VPH 16 y 18. Screening: test VPH → PAP → colposcopía → biopsia. Vacuna VPH (11 años). FIGO: 0 in situ, I limitado al cuello…',
      respuesta: 'Macro: lesión exofítica, irregular, friable y sangrante del cuello uterino. Micro: nidos de células escamosas atípicas que infiltran el estroma con perlas córneas. Dx: carcinoma epidermoide invasor de cuello uterino (VPH 16/18).',
      imgs: [im('FEM/s064_1', 'micro', 'Carcinoma escamoso queratinizante bien diferenciado (perlas córneas)')],
      confunde: ['displasia-cervical'],
    },
  ],
  cuadros: [
    {
      titulo: 'Lesiones del cuello por VPH',
      cols: ['Lesión', 'VPH', 'Micro', 'Conducta'],
      filas: [
        ['Condiloma', '6 y 11', 'Papilomatosis + coilocitos', 'Tratamiento local'],
        ['LSIL / CIN 1', 'Alto o bajo', 'Atipia 1/3 inferior + coilocitos', 'Control con PAP'],
        ['HSIL / CIN 2', '16 y 18', 'Atipia 2/3', 'Biopsia, conización'],
        ['HSIL / CIN 3 (in situ)', '16 y 18', 'Todo el espesor, basal intacta', 'Conización'],
        ['Carcinoma invasor', '16 y 18', 'Nidos infiltrantes, perlas córneas', 'Estadificar (FIGO)'],
      ],
    },
  ],
  preguntas: [
    { id: 'cu-f31', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 31 / 43`, enunciado: 'La presencia de coilocitos (células binucleadas) en el PAP sugiere un SIL de bajo grado. ¿Qué agente se vincula?', opciones: ['HPV', 'Candida albicans', 'Treponema pallidum', 'Chlamydia trachomatis', 'Haemophilus ducreyi'], correcta: 0, explica: 'El coilocito es el efecto citopático del VPH.' },
    { id: 'cu-f67', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 67`, enunciado: 'Mujer de 23 años: PAP con células atípicas de VPH; biopsia con células escamosas atípicas en TODO el espesor con membrana basal intacta. ¿Qué describe estos cambios?', opciones: ['Zona de metaplasia escamosa', 'SIL de bajo grado', 'Carcinoma escamoso invasivo', 'SIL de alto grado', 'Adenocarcinoma de células claras'], correcta: 3, explica: 'Todo el espesor con basal intacta = CIN 3 = HSIL (carcinoma in situ).' },
    { id: 'cu-f88', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 88`, enunciado: 'Mujer de 28 años con PAP anormal; la biopsia muestra células atípicas que ocupan todo el espesor del epitelio. Se realiza conización porque tiene:', opciones: ['SIL de alto grado (displasia moderada)', 'SIL de bajo grado', 'Carcinoma invasor', 'SIL de alto grado (displasia severa)', 'Cervicitis crónica'], correcta: 3, explica: 'Todo el espesor = displasia severa / CIN III (HSIL).' },
    { id: 'cu-f37', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 37 / 90`, enunciado: 'En el carcinoma epidermoide de cuello uterino, el factor etiológico más frecuente es:', opciones: ['Tabaquismo', 'HPV 16 y 18', 'Hiperestrinismo', 'Chlamydia', 'Herpes virus'], correcta: 1, explica: 'VPH de alto riesgo 16 y 18.' },
    { id: 'cu-f80', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 80`, enunciado: 'Mujer de 39 años con biopsia cervical que revela SIL de alto grado y se realiza conización. ¿Qué afirmación caracteriza mejor esta condición?', opciones: ['Debe buscarse un sitio primario', 'Es una lesión de alto grado (displasia moderada o severa)', 'Las células se originan en fibroblastos', 'Una Rx de tórax mostrará nódulos', 'Si la conización muestra in situ con bordes libres se indica histerectomía'], correcta: 1, explica: 'HSIL incluye CIN II (moderada) y CIN III (severa / in situ).' },
    { id: 'cu-d1', tipo: 'dev', origen: 'nueva', enunciado: 'Definí SIL y clasificalo. ¿Cómo se hace el screening del cáncer de cuello?', explica: 'Final 2018.', modelo: 'SIL: lesión escamosa intraepitelial (displasia) por VPH, sin invasión. LSIL = CIN I (atipia en el tercio inferior + coilocitos). HSIL = CIN II (2/3) y CIN III (todo el espesor = carcinoma in situ, membrana basal intacta). Screening: test de VPH de alto riesgo, PAP (citología), colposcopía y biopsia (histología). Prevención: vacuna VPH a los 11 años.' },
  ],
};

/* ───────────── 3.2 Útero ───────────── */
const utero: Tema = {
  id: 'utero',
  era: 3,
  num: '3.2',
  titulo: 'Útero: leiomioma, adenomiosis y carcinoma endometrioide',
  sistema: GF,
  resumen: 'Del miometrio: leiomioma (benigno) y adenomiosis (endometrio dentro del músculo). Del endometrio: carcinoma endometrioide (el más frecuente).',
  ojo: ['Repaso de Ortiz: adenomiosis (macro + micro), carcinoma endometrioide (macro + micro), leiomiomas (esquema de localización + macro + micro).', 'Final: tríada de riesgo del adenocarcinoma de endometrio (obesidad, HTA, diabetes) + hiperestrogenismo; hiperplasias de endometrio.'],
  mapa: {
    label: 'ÚTERO', nota: '¿de qué capa sale?',
    hijos: [
      {
        label: 'MIOMETRIO (músculo liso)', tono: 'azul',
        hijos: [
          { label: 'Leiomioma', enf: 'leiomioma', nota: 'neoplasia benigna de músculo liso · nódulos blancos arremolinados' },
          { label: 'Adenomiosis', enf: 'adenomiosis', nota: 'glándulas + estroma endometrial DENTRO del miometrio' },
        ],
      },
      {
        label: 'ENDOMETRIO (glándulas + estroma)', tono: 'rosa',
        hijos: [{ label: 'Carcinoma endometrioide', enf: 'ca-endometrioide', nota: 'neoplasia maligna glandular · back to back' }],
      },
    ],
  },
  entender: [
    {
      titulo: 'Para entenderlo',
      texto: 'El útero tiene **dos capas** que importan acá:\n\n- **Miometrio**: músculo liso. Si sus células proliferan formando nódulos → **leiomioma** (benigno, estrógeno-dependiente). Si el **endometrio** se mete dentro del músculo → **adenomiosis** (endometriosis interna): no es una neoplasia, es tejido normal en lugar equivocado.\n- **Endometrio**: glándulas + estroma, responde a los **estrógenos**. El estímulo estrogénico **sin oposición de progesterona** (obesidad, anovulación, tamoxifeno) → **hiperplasia** (con atipia = precursora) → **carcinoma endometrioide**.\n\nTruco para el nombre: **mio**metrio → leio**mio**ma; **adeno** (glándula) + **mio** (músculo) = adenomiosis: glándulas en el músculo.',
      img: im('R3/p04_2', 'esquema', 'Localización de los leiomiomas y útero con miomas'),
    },
    {
      titulo: 'Carcinoma de endometrio: dos tipos',
      texto: '**Tipo I – endometrioide** (el más frecuente): perimenopausia, **hiperestrogenismo**, sobre hiperplasia atípica. Factores de riesgo: **obesidad, diabetes, HTA** (tríada), nuliparidad, menarca temprana/menopausia tardía, tamoxifeno. Bien diferenciado, buen pronóstico.\n\n**Tipo II – seroso**: mujeres mayores, endometrio atrófico, **p53** mutado, papilas con mucha atipia, agresivo.\n\nSíntoma: **metrorragia** posmenopáusica.',
    },
  ],
  enfs: [
    {
      id: 'leiomioma', nombre: 'Leiomioma (mioma uterino)', alias: ['leiomioma', 'mioma', 'fibroleiomioma', 'fibroma uterino'], organo: 'Útero (miometrio)', origen: 'Neoplasia benigna de músculo liso; la más frecuente del útero.',
      macro: 'Nódulos múltiples, bien circunscriptos, redondeados, sólidos, blanco-grisáceos, de superficie de corte ARREMOLINADA (fasciculada); intramurales, submucosos o subserosos.',
      micro: 'Haces entrecruzados de células de músculo liso fusiformes, núcleos alargados («en cigarro») uniformes, SIN atipia ni mitosis.',
      clave: 'Nódulos blancos arremolinados + haces de músculo liso SIN atipia.',
      teoria: 'Estrógeno-dependiente (crece en el embarazo, involuciona en la menopausia). 70% de mujeres > 30 años. Intramural → hipermenorrea; submucoso → metrorragia. Par maligno: leiomiosarcoma (blando, carne de pescado, ≥ 5 mitosis atípicas, necrosis).',
      respuesta: 'Macro: útero con múltiples nódulos bien delimitados, blanco-grisáceos, de superficie de corte arremolinada, intramurales y subserosos. Micro: haces entrecruzados de células musculares lisas fusiformes con núcleos alargados uniformes, sin atipias. Dx: leiomiomas uterinos.',
      imgs: [
        im('R3/p04_2', 'macro', 'Útero con leiomiomas múltiples (y esquema de localización)'),
        im('R3/p04_3', 'micro', 'Leiomioma: haces de músculo liso sin atipia'),
        im('FEM/s095_2', 'macro', 'Leiomiomas intramurales y subserosos'),
        im('FEM/s096_2', 'macro', 'Leiomioma al corte: blanco arremolinado'),
      ],
      confunde: ['adenomiosis', 'leiomiosarcoma'],
    },
    {
      id: 'adenomiosis', nombre: 'Adenomiosis (endometriosis del miometrio)', alias: ['adenomiosis', 'endometriosis interna', 'endometriosis del miometrio'], organo: 'Útero (miometrio)', origen: 'Glándulas y estroma endometriales dentro del miometrio.',
      macro: 'Útero aumentado, pared engrosada con múltiples focos quísticos pequeños de contenido HEMORRÁGICO (hemático) dentro del miometrio, de límites mal definidos.',
      micro: 'Glándulas endometriales rodeadas de estroma endometrial (hipercelular) ENTRE haces de músculo liso, lejos de la unión endometrio-miometrio.',
      clave: 'Endometrio fuera de lugar: glándula + estroma entre haces musculares; focos hemorrágicos en el músculo.',
      teoria: 'Endometriosis = tejido endometrial fuera de la cavidad; en el miometrio = adenomiosis (endometriosis interna). Clínica: dismenorrea, metrorragia. Final 56: «endometriosis interna (adenomiosis)».',
      respuesta: 'Macro: útero con pared miometrial engrosada, con múltiples pequeñas cavidades de contenido hemorrágico. Micro: glándulas endometriales con su estroma entre los haces de músculo liso del miometrio. Dx: adenomiosis (endometriosis interna).',
      imgs: [
        im('R3/p02_4', 'macro', 'Adenomiosis: focos hemorrágicos dentro del miometrio'),
        im('R3/p02_5', 'micro', 'Adenomiosis: glándulas y estroma endometrial entre haces musculares', { marcas: [{t: 'circ', x: 55, y: 62, r: 22, txt: 'glándula + estroma'}, {t: 'txt', x: 16, y: 12, txt: 'músculo liso'}] }),
        im('FEM/s079_1', 'macro', 'Útero con adenomiosis (y mioma)'),
      ],
      confunde: ['leiomioma', 'ca-endometrioide'],
    },
    {
      id: 'ca-endometrioide', nombre: 'Carcinoma endometrioide (adenocarcinoma de endometrio)', alias: ['carcinoma endometrioide', 'adenocarcinoma de endometrio', 'cancer de endometrio'], organo: 'Útero (endometrio)', origen: 'Neoplasia maligna glandular del endometrio; la más frecuente.',
      macro: 'Tejido pardo-rojizo, hemorrágico, polipoide o difuso, que OCUPA LA CAVIDAD endometrial; FRIABLE, de bordes mal definidos, que infiltra el miometrio.',
      micro: 'Glándulas atípicas apiñadas «BACK TO BACK», sin estroma interpuesto; grado 1 (glandular) a grado 3 (sólido); infiltra el miometrio.',
      clave: 'Masa friable en la cavidad + glándulas back to back.',
      teoria: 'Tipo I, hiperestrogenismo; tríada de riesgo: obesidad, HTA, diabetes. Precursor: hiperplasia endometrial con atipia. Metrorragia posmenopáusica. (FEM S90: carcinoma + mioma subseroso.)',
      respuesta: 'Macro: útero con tejido pardo-rojizo, friable, hemorrágico, que ocupa la cavidad endometrial e infiltra el miometrio. Micro: glándulas atípicas apiñadas, back to back, sin estroma interpuesto. Dx: carcinoma endometrioide (adenocarcinoma de endometrio).',
      imgs: [
        im('R3/p03_1', 'macro', 'Carcinoma endometrioide ocupando la cavidad'),
        im('R3/p03_2', 'micro', 'Carcinoma endometrioide: glándulas back to back', { marcas: [{t: 'circ', x: 50, y: 50, r: 20, txt: 'back to back', ly: 20}] }),
        im('FEM/s090_1', 'macro', 'Carcinoma de endometrio + mioma subseroso'),
        im('FEM/s084_1', 'micro', 'Endometrioide grado 1 y grado 3 infiltrando el miometrio'),
      ],
      confunde: ['adenomiosis'],
    },
  ],
  cuadros: [
    {
      titulo: 'Leiomioma vs. adenomiosis vs. carcinoma endometrioide',
      cols: ['', 'Leiomioma', 'Adenomiosis', 'Carcinoma endometrioide'],
      filas: [
        ['Origen', 'Miometrio (músculo liso)', 'Endometrio dentro del miometrio', 'Endometrio (glándulas)'],
        ['Naturaleza', 'Neoplasia BENIGNA', 'NO neoplásica (ectopia)', 'Neoplasia MALIGNA'],
        ['Macro', 'Nódulos blancos arremolinados, bien delimitados', 'Pared engrosada con focos hemorrágicos', 'Masa friable pardo-rojiza en la cavidad'],
        ['Micro', 'Haces de músculo liso sin atipia', 'Glándula + estroma entre haces', 'Glándulas atípicas back to back'],
        ['Dato de examen', 'Estrógeno-dependiente, múltiple', 'Endometriosis interna', 'Obesidad + HTA + DBT (hiperestrogenismo)'],
      ],
    },
  ],
  preguntas: [
    { id: 'ut-f56', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 56`, enunciado: 'Mujer de 45 años con metrorragia; histerectomía. Las alteraciones de la imagen (glándulas y estroma endometrial en el miometrio) corresponden a:', opciones: ['Endometriosis interna (adenomiosis)', 'Leiomioma', 'Adenoma', 'Hiperplasia de endometrio', 'Adenocarcinoma de endometrio'], correcta: 0, explica: 'Endometrio dentro del miometrio = adenomiosis.', img: im('R3/p02_5', 'micro', 'Adenomiosis', { marcas: [{t: 'circ', x: 55, y: 62, r: 22, txt: 'glándula + estroma'}, {t: 'txt', x: 16, y: 12, txt: 'músculo liso'}] }) },
    { id: 'ut-f81', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 81`, enunciado: 'Paciente con hiperplasia compleja con atipia y adenocarcinoma endometrioide bien diferenciado. ¿Qué afirmación sobre los factores de riesgo es correcta?', opciones: ['El VPH es el principal factor de riesgo del cáncer endometrial', 'La hiperplasia SIN atipia tiene alto riesgo de adenocarcinoma', 'La menarca temprana y la menopausia tardía son los principales factores', 'La obesidad, la diabetes y la hipertensión son factores de riesgo para adenocarcinoma endometrial', 'El antecedente de mola es el factor de riesgo'], correcta: 3, explica: 'Tríada clásica (obesidad, HTA, DBT) por hiperestrogenismo. El VPH es del cuello; el riesgo alto es de la hiperplasia CON atipia.' },
    { id: 'ut-1', tipo: 'mc', origen: 'nueva', enunciado: 'Nódulos uterinos blancos, arremolinados; micro: haces de músculo liso sin atipia. Nombre exacto:', opciones: ['Adenomiosis', 'Leiomiosarcoma', 'Leiomioma', 'Carcinoma endometrioide'], correcta: 2, explica: 'Neoplasia benigna de músculo liso = leiomioma.' },
    { id: 'ut-d1', tipo: 'dev', origen: 'nueva', enunciado: 'Describí macro y micro del carcinoma endometrioide y nombrá sus factores de riesgo.', explica: 'Lámina del repaso.', modelo: 'Macro: tejido pardo-rojizo, hemorrágico, friable, polipoide, que ocupa la cavidad endometrial e infiltra el miometrio. Micro: glándulas atípicas apiñadas back to back, sin estroma interpuesto. Factores de riesgo: hiperestrogenismo (obesidad, anovulación, tamoxifeno), diabetes, HTA, nuliparidad; precursor: hiperplasia endometrial con atipia.' },
  ],
};

/* ───────────── 3.3 Ovario ───────────── */
const ovario: Tema = {
  id: 'ovario',
  era: 3,
  num: '3.3',
  titulo: 'Ovario: tumores epiteliales y teratoma',
  sistema: GF,
  resumen: 'Tumores epiteliales serosos y mucinosos en tres grados (cistoadenoma → borderline → cistoadenocarcinoma) y el teratoma quístico maduro.',
  ojo: ['Repaso de Ortiz: ovario con 3 macros: LISO (cistoadenoma) · PAPILAS (borderline) · SÓLIDO (cistoadenocarcinoma); y el teratoma (sebo y pelos).', 'Final 2018: clasificación de tumores de ovario y el más frecuente.'],
  mapa: {
    label: 'OVARIO · tumores epiteliales', nota: 'quistes revestidos por epitelio',
    hijos: [
      { label: 'SEROSO', tono: 'azul', nota: 'líquido claro · epitelio tipo TROMPA (ciliado)' },
      { label: 'MUCINOSO', tono: 'lila', nota: 'moco · epitelio tipo ENDOCÉRVIX' },
      {
        label: 'Grado (lo que se ve en la macro)', tono: 'rosa',
        hijos: [
          { label: 'Cistoadenoma', enf: 'cistoadenoma', nota: 'BENIGNO · pared LISA, fina' },
          { label: 'Tumor borderline', enf: 'borderline', nota: 'PAPILAS en la pared interna' },
          { label: 'Cistoadenocarcinoma', enf: 'cistoadenocarcinoma', nota: 'MALIGNO · masa SÓLIDA, necrosis' },
        ],
      },
      { label: 'Teratoma quístico maduro', enf: 'teratoma-ovario', tono: 'oro', nota: 'células germinales · sebo y pelos' },
    ],
  },
  entender: [
    {
      titulo: 'Para entenderlo: un solo apellido, tres niveles',
      texto: 'Los tumores **epiteliales** nacen del epitelio de superficie del ovario, que puede diferenciarse como la **trompa** (→ **seroso**, líquido claro, células ciliadas) o como el **endocérvix** (→ **mucinoso**, moco).\n\nEl nombre se arma: **cisto** (quiste) + **adeno** (glándula) + **oma** (benigno) o **carcinoma** (maligno):\n\n- **Cistoadenoma** = quiste benigno: **pared LISA**, fina, translúcida.\n- **Borderline** (de bajo potencial maligno) = el epitelio prolifera y forma **PAPILAS** pero **no invade** el estroma. Excelente pronóstico.\n- **Cistoadenocarcinoma** = maligno: masa **SÓLIDA** multinodular, necrosis y hemorragia, invade.\n\n**LISO → PAPILAS → SÓLIDO**: si te acordás de esa escalera, el nombre sale solo.',
      img: im('FEM/s130_1', 'micro', 'Epitelio tubárico (seroso) vs. endocervical (mucinoso)'),
    },
    {
      titulo: 'El teratoma',
      texto: 'Es un tumor de **células germinales** (totipotenciales), no epitelial. Puede formar tejidos de las **tres hojas**: piel con pelos y glándulas sebáceas, grasa, cartílago, hueso, dientes, tiroides, tejido nervioso.\n\n**Teratoma quístico maduro (quiste dermoide)**: mujer joven, quiste con **sebo y pelos**. En la **mujer es benigno** (salvo tejido neuronal inmaduro); en el **hombre**, el teratoma testicular se considera **maligno**.\n\nOtros datos: el **cistoadenocarcinoma seroso** es el tumor maligno de ovario más frecuente (70%, BRCA-1, siembra peritoneal). **Krukenberg**: metástasis bilateral en ovario de un carcinoma en anillo de sello gástrico.',
      img: im('R3/p05_1', 'macro', 'Teratoma: sebo y pelos (albugínea ovárica abierta)'),
    },
  ],
  enfs: [
    {
      id: 'cistoadenoma', nombre: 'Cistoadenoma seroso de ovario', alias: ['cistoadenoma', 'cistoadenoma seroso', 'cistoadenoma mucinoso'], organo: 'Ovario', origen: 'Tumor epitelial BENIGNO quístico.',
      macro: 'Quiste de pared FINA, LISA y TRANSLÚCIDA, sin papilas ni zonas sólidas; contenido líquido claro (seroso) o mucoso (mucinoso, a veces multiloculado).',
      micro: 'Seroso: una capa de epitelio cilíndrico ciliado (tipo trompa) sobre una cápsula de tejido conectivo denso. Mucinoso: epitelio mucosecretante tipo endocérvix.',
      clave: 'Pared LISA = cistoadenoma.',
      teoria: 'Benignos = 80% de los tumores de ovario.',
      respuesta: 'Macro: formación quística unilocular, de pared fina, lisa y translúcida, con contenido líquido claro, sin papilas. Micro: revestimiento de epitelio cilíndrico ciliado tipo tubárico sin atipias. Dx: cistoadenoma seroso de ovario.',
      imgs: [
        im('R3/p03_3', 'macro', 'Cistoadenoma: quiste de pared lisa y translúcida', { marcas: [{t: 'circ', x: 45, y: 40, r: 18, txt: 'pared lisa', ly: 14}] }),
        im('FEM/s127_2', 'macro', 'Cistoadenoma abierto'),
        im('FEM/s131_2', 'micro', 'Revestimiento de tipo epitelio tubárico'),
      ],
      confunde: ['borderline', 'cistoadenocarcinoma', 'teratoma-ovario'],
    },
    {
      id: 'borderline', nombre: 'Tumor borderline de ovario (cistoadenoma papilar)', alias: ['borderline', 'tumor borderline', 'bajo potencial maligno', 'cistoadenoma papilar'], organo: 'Ovario', origen: 'Tumor epitelial de bajo potencial maligno.',
      macro: 'Quiste con PAPILAS (excrecencias) en la pared interna o externa, de aspecto en coliflor/racimos.',
      micro: 'Papilas complejas revestidas por epitelio con atipia leve y estratificación, SIN invasión del estroma.',
      clave: 'PAPILAS sin invasión = borderline.',
      teoria: 'Excelente pronóstico. Puede haber implantes peritoneales.',
      respuesta: 'Macro: formación quística con múltiples excrecencias papilares en su superficie. Micro: papilas revestidas por epitelio con atipia leve, sin invasión estromal. Dx: tumor borderline (seroso papilar) de ovario.',
      imgs: [im('R3/p04_1', 'macro', 'Tumor borderline: papilas (aspecto papilar)', { marcas: [{t: 'circ', x: 70, y: 40, r: 17, txt: 'papilas', ly: 14}] }), im('FEM/s139_1', 'macro', 'Aspecto papilar')],
      confunde: ['cistoadenoma', 'cistoadenocarcinoma'],
    },
    {
      id: 'cistoadenocarcinoma', nombre: 'Cistoadenocarcinoma de ovario', alias: ['cistoadenocarcinoma', 'carcinoma de ovario', 'cistoadenocarcinoma seroso'], organo: 'Ovario', origen: 'Tumor epitelial MALIGNO.',
      macro: 'Masa voluminosa, SÓLIDA y quística, multinodular, con áreas de necrosis y hemorragia; superficie irregular, puede romper la cápsula.',
      micro: 'Papilas y glándulas complejas con marcada atipia que INVADEN el estroma; cuerpos de psamoma (seroso).',
      clave: 'SÓLIDO + necrosis + hemorragia = cistoadenocarcinoma.',
      teoria: 'Seroso (70% de los malignos, BRCA-1, siembra peritoneal, ascitis) y mucinoso (K-ras). Clínica silenciosa, diagnóstico tardío. CA-125.',
      respuesta: 'Macro: masa ovárica voluminosa, sólido-quística, multinodular, con áreas de hemorragia y necrosis. Micro: proliferación papilar y glandular con marcada atipia que invade el estroma. Dx: cistoadenocarcinoma (seroso) de ovario.',
      imgs: [im('R3/p03_4', 'macro', 'Cistoadenocarcinoma: masa sólida con hemorragia', { marcas: [{t: 'circ', x: 50, y: 60, r: 22, txt: 'masa sólida', ly: 30}] }), im('FEM/s136_1', 'macro', 'Cistoadenocarcinoma'), im('FEM/s136_2', 'macro', 'Cistoadenocarcinoma abierto: áreas sólidas')],
      confunde: ['borderline', 'cistoadenoma'],
    },
    {
      id: 'teratoma-ovario', nombre: 'Teratoma quístico maduro (quiste dermoide)', alias: ['teratoma', 'quiste dermoide', 'teratoma quistico maduro', 'teratoma benigno'], organo: 'Ovario', origen: 'Tumor de células germinales con tejidos maduros de las 3 hojas.',
      macro: 'Formación quística con material espeso amarillento (SEBO) y PELOS; a veces dientes o hueso (protuberancia de Rokitansky).',
      micro: '«Lo que hay adentro»: epitelio escamoso con anexos cutáneos, tejido adiposo, cartílago, tiroides, hueso, tejido nervioso.',
      clave: 'Sebo + pelos (+ dientes). En la mujer: benigno.',
      teoria: 'Mujer joven. Benigno salvo componente neuronal inmaduro. Complicación: torsión.',
      respuesta: 'Macro: formación quística ovárica con contenido sebáceo amarillento y pelos. Micro: tejidos maduros de las tres hojas: epitelio escamoso con anexos, tejido adiposo, cartílago y tiroides. Dx: teratoma quístico maduro (quiste dermoide) de ovario.',
      imgs: [im('R3/p05_1', 'macro', 'Teratoma quístico maduro: sebo y pelos'), im('R3/p05_2', 'micro', 'Teratoma: tejido adiposo, cartílago y tiroides', { marcas: [{t: 'txt', x: 57, y: 50, txt: 'adiposo'}, {t: 'txt', x: 84, y: 24, txt: 'cartílago'}, {t: 'txt', x: 14, y: 72, txt: 'tiroides'}] }), im('R2/s012_1', 'macro', 'Teratoma quístico abierto (repaso ERA 2)')],
      confunde: ['cistoadenoma', 'teratoma-testicular'],
    },
  ],
  cuadros: [
    {
      titulo: 'Cistoadenoma vs. borderline vs. cistoadenocarcinoma',
      cols: ['', 'Cistoadenoma', 'Borderline', 'Cistoadenocarcinoma'],
      filas: [
        ['Comportamiento', 'Benigno', 'Bajo potencial maligno', 'Maligno'],
        ['Macro', 'Pared LISA, fina, translúcida', 'PAPILAS', 'SÓLIDO, multinodular, necrosis y hemorragia'],
        ['Micro', 'Una capa de epitelio sin atipia', 'Papilas con atipia leve, SIN invasión', 'Atipia marcada, INVASIÓN del estroma'],
        ['Pronóstico', 'Excelente', 'Muy bueno', 'Malo (diagnóstico tardío)'],
      ],
    },
    {
      titulo: 'Seroso vs. mucinoso',
      cols: ['', 'Seroso', 'Mucinoso'],
      filas: [
        ['Contenido', 'Líquido claro', 'Moco'],
        ['Epitelio', 'Cilíndrico ciliado (tipo trompa)', 'Mucosecretante (tipo endocérvix)'],
        ['Dato', 'Maligno más frecuente (70%), psamomas, BRCA-1', 'Multiloculado, puede ser enorme; K-ras'],
      ],
    },
  ],
  preguntas: [
    { id: 'ov-f60', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 60 / 92 / 136`, enunciado: 'Mujer de 20 años con tumor ovárico quístico de 10 cm que contiene pelos, uñas y material sebáceo; histología: piel, cartílago, cerebro y epitelio glandular benignos. Diagnóstico:', opciones: ['Condroma', 'Adenoma', 'Teratoma', 'Teratocarcinoma', 'Hamartoma'], correcta: 2, explica: 'Teratoma quístico maduro (quiste dermoide), benigno.' },
    { id: 'ov-f57', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 57`, enunciado: 'Observe la imagen de ovario (masa sólida con hemorragia y necrosis) y marque la opción correcta:', opciones: ['Mola hidatiforme', 'Cistoadenoma', 'Mioma', 'Teratoma', 'Cistoadenocarcinoma de ovario'], correcta: 4, explica: 'Masa sólida con necrosis y hemorragia = maligno.', img: im('R3/p03_4', 'macro', 'Tumor de ovario', { marcas: [{t: 'circ', x: 50, y: 60, r: 22, txt: 'masa sólida', ly: 30}] }) },
    { id: 'ov-1', tipo: 'mc', origen: 'nueva', enunciado: 'Quiste ovárico con papilas en la pared interna, sin invasión del estroma:', opciones: ['Cistoadenoma', 'Tumor borderline', 'Cistoadenocarcinoma', 'Teratoma'], correcta: 1, explica: 'Liso → papilas → sólido: papilas = borderline.' },
    { id: 'ov-d1', tipo: 'dev', origen: 'nueva', enunciado: 'Clasificá los tumores epiteliales de ovario y diferenciá su macro.', explica: 'Final 2018 + repaso.', modelo: 'Según el epitelio: serosos (tipo trompa, líquido claro) y mucinosos (tipo endocérvix, moco); según el comportamiento: cistoadenoma benigno (quiste de pared lisa, fina, translúcida), borderline o de bajo potencial maligno (papilas, sin invasión) y cistoadenocarcinoma maligno (masa sólido-quística con necrosis y hemorragia). El maligno más frecuente es el cistoadenocarcinoma seroso.' },
  ],
};

/* ───────────── 3.4 Mama ───────────── */
const mama: Tema = {
  id: 'mama',
  era: 3,
  num: '3.4',
  titulo: 'Mama: mastitis, carcinoma inflamatorio y Paget del pezón',
  sistema: GF,
  resumen: 'Mama roja e hinchada: mastitis (lactancia, mejora con antibiótico) vs. carcinoma inflamatorio (piel de naranja, no mejora). Enfermedad de Paget del pezón.',
  ojo: ['Final: carcinoma inflamatorio (piel de naranja + permeación linfática dérmica), Paget (células grandes claras en la epidermis de la areola), tipo histológico más frecuente (ductal infiltrante NST), marcadores obligatorios (RE, RP, HER2, Ki67).'],
  mapa: {
    label: 'MAMA ROJA, HINCHADA', nota: '¿hay lactancia?',
    hijos: [
      { label: 'SÍ → Mastitis aguda', enf: 'mastitis', tono: 'verde', nota: 'S. aureus · dolor + fiebre · MEJORA con ATB' },
      { label: 'NO → Carcinoma inflamatorio', enf: 'ca-inflamatorio', tono: 'rosa', nota: 'piel de naranja · linfáticos dérmicos tapados · NO mejora' },
      { label: '¿Y el pezón? → Enfermedad de Paget', enf: 'paget-mama', tono: 'lila', nota: 'eccema del pezón · células de Paget en la epidermis' },
      { label: 'Carcinoma ductal infiltrante NST', tono: 'gris', nota: 'el más frecuente (70–80%) · RE, RP, HER2, Ki67' },
    ],
  },
  entender: [
    {
      titulo: 'Para entenderlo',
      texto: 'La mama roja e hinchada tiene dos explicaciones muy distintas:\n\n- **Mastitis aguda**: infección del conducto galactóforo por ***Staphylococcus aureus*** (o estreptococo) que entra por **grietas del pezón** durante la **lactancia**. Unilateral, dolor, calor, rubor, fiebre; **mejora con antibióticos**; puede abscedarse.\n- **Carcinoma inflamatorio**: no es un tipo histológico sino una **presentación clínica**: las células tumorales **tapan los linfáticos de la dermis** (émbolos tumorales) → el líquido no drena → **edema** que marca los orificios foliculares = **piel de naranja**, eritema, mama dura y caliente. **No mejora** con antibióticos. Mal pronóstico.\n\n**Paget del pezón**: un carcinoma ductal (in situ o invasor) subyacente **se extiende por los conductos hasta la epidermis del pezón** → lesión roja, descamativa, costrosa, como un **eccema** unilateral.',
      img: im('MAM/s017_2', 'esquema', 'Paget: enrojecimiento y descamación del pezón con carcinoma ductal subyacente'),
    },
  ],
  enfs: [
    {
      id: 'mastitis', nombre: 'Mastitis aguda', alias: ['mastitis', 'mastitis puerperal'], organo: 'Mama', origen: 'Infección del conducto galactóforo por S. aureus durante la lactancia.',
      macro: 'Mama eritematosa, edematosa, caliente y dolorosa, unilateral; puede formar abscesos y fístulas.',
      micro: 'Infiltrado de neutrófilos en conductos y estroma, con abscesos.',
      clave: 'Lactancia + dolor + fiebre + MEJORA con antibiótico.',
      respuesta: 'Clínica: mama unilateral eritematosa, tumefacta y dolorosa en una puérpera, con fiebre. Dx: mastitis aguda (S. aureus).',
      imgs: [im('MAM/s005_2', 'clinica', 'Mastitis aguda: mama eritematosa')],
      confunde: ['ca-inflamatorio'],
    },
    {
      id: 'ca-inflamatorio', nombre: 'Carcinoma inflamatorio de mama', alias: ['carcinoma inflamatorio', 'piel de naranja'], organo: 'Mama', origen: 'Presentación clínica de un carcinoma con permeación de linfáticos dérmicos.',
      macro: 'Mama eritematosa, edematosa, dura, con piel engrosada y orificios foliculares marcados («PIEL DE NARANJA»), retracción del pezón, adenopatía axilar.',
      micro: 'Numerosos émbolos tumorales en los LINFÁTICOS DE LA DERMIS (permeación vascular linfática dérmica).',
      clave: 'Piel de naranja + no lactancia + NO mejora con ATB.',
      respuesta: 'Clínica: mama aumentada, eritematosa y dura, con piel de naranja y retracción del pezón. Micro: émbolos tumorales en linfáticos dérmicos. Dx: carcinoma inflamatorio de mama.',
      imgs: [im('MAM/s019_1', 'clinica', 'Carcinoma inflamatorio: piel de naranja'), im('MAM/s019_2', 'esquema', 'Signos del cáncer inflamatorio')],
      confunde: ['mastitis'],
    },
    {
      id: 'paget-mama', nombre: 'Enfermedad de Paget del pezón', alias: ['paget', 'enfermedad de paget', 'paget de la mama'], organo: 'Mama (pezón y areola)', origen: 'Extensión intraepidérmica de un carcinoma ductal subyacente.',
      macro: 'Lesión ECCEMATOSA del pezón y la areola: roja, descamativa, costrosa, a veces con secreción; unilateral.',
      micro: 'Células neoplásicas GRANDES, de CITOPLASMA CLARO y núcleo atípico, aisladas o en grupos DENTRO de la epidermis (células de Paget).',
      clave: 'Células grandes claras en la epidermis del pezón.',
      teoria: 'Casi siempre hay un carcinoma ductal (in situ o invasor) subyacente. Final 3 y 53: «componente intraepidérmico con afección de areola y pezón» / «células grandes claras en la epidermis de la areola».',
      respuesta: 'Macro: pezón y areola con lesión eritematosa, descamativa y costrosa (eccematosa). Micro: células grandes de citoplasma claro y núcleo atípico dispersas en la epidermis. Dx: enfermedad de Paget del pezón (carcinoma ductal con extensión intraepidérmica).',
      imgs: [im('MAM/s017_3', 'clinica', 'Paget: pezón eccematoso'), im('MAM/s017_4', 'micro', 'Células de Paget en la epidermis')],
    },
  ],
  cuadros: [
    {
      titulo: 'Mastitis vs. carcinoma inflamatorio',
      cols: ['', 'Mastitis aguda', 'Carcinoma inflamatorio'],
      filas: [
        ['Contexto', 'Lactancia', 'Sin lactancia, mujer adulta'],
        ['Clínica', 'Dolor, fiebre, calor', 'Mama dura, piel de naranja, retracción del pezón'],
        ['Causa', 'S. aureus por grietas del pezón', 'Émbolos tumorales en linfáticos dérmicos'],
        ['Antibiótico', 'MEJORA', 'NO mejora'],
      ],
    },
  ],
  preguntas: [
    { id: 'ma-f83', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 83`, enunciado: 'Mujer de 51 años con área eritematosa de 3 cm, piel áspera como cáscara de naranja, retracción del pezón y adenopatía axilar; biopsia con permeación vascular linfática dérmica. Diagnóstico:', opciones: ['Mastitis aguda', 'Metástasis en glándula mamaria', 'Carcinoma inflamatorio', 'Necrosis grasa', 'Adenosis esclerosante'], correcta: 2, explica: 'Piel de naranja por linfáticos dérmicos tapados.' },
    { id: 'ma-f53', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 53 / 3`, enunciado: 'Supuración y mácula rojiza en el pezón; biopsia con células grandes claras en la epidermis de la areola. Diagnóstico:', opciones: ['Enfermedad de Paget', 'Fibroadenoma', 'Tumor Phyllodes', 'Carcinoma lobulillar', 'Carcinoma tubular'], correcta: 0, explica: 'Células de Paget intraepidérmicas.' },
    { id: 'ma-f63', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 42 / 63`, enunciado: '¿Cuál es el tipo histológico más común del cáncer de mama?', opciones: ['Enfermedad de Paget', 'Carcinoma medular', 'Carcinoma lobulillar invasivo', 'Carcinosarcoma', 'Carcinoma ductal invasivo NST'], correcta: 4, explica: 'Ductal infiltrante sin tipo especial (70–80%).' },
    { id: 'ma-f39', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 39`, enunciado: 'Marcadores inmunohistoquímicos obligatorios en el cáncer de mama para el tratamiento oncológico:', opciones: ['Ki67 y EMA', 'RE, RP, CEA y p53', 'Receptores de estrógeno, de progesterona, HER2neu y Ki67', 'Ki67, estrógeno, progesterona y EMA', 'EMA y CEA'], correcta: 2, explica: 'RE, RP, HER2 y Ki67 definen el subtipo y el tratamiento.' },
    { id: 'ma-d1', tipo: 'dev', origen: 'nueva', enunciado: '¿Cómo diferenciás una mastitis de un carcinoma inflamatorio?', explica: 'Mapa del tema.', modelo: 'Mastitis: puérpera en lactancia, infección por S. aureus por grietas del pezón, mama roja, caliente y dolorosa con fiebre; mejora con antibióticos. Carcinoma inflamatorio: sin lactancia, mama dura, eritematosa, con piel de naranja por émbolos tumorales en los linfáticos dérmicos; no mejora con antibióticos y tiene mal pronóstico.' },
  ],
};

/* ───────────── 3.5 Pene ───────────── */
const pene: Tema = {
  id: 'pene',
  era: 3,
  num: '3.5',
  titulo: 'Pene: condiloma, Bowen, eritroplasia de Queyrat y carcinoma epidermoide',
  sistema: GM,
  resumen: 'Lesiones por VPH del pene: condiloma (benigno), carcinoma epidermoide in situ (Bowen / eritroplasia de Queyrat) e invasor.',
  ojo: ['Repaso de Ortiz: Bowen (macro + micro con mitosis), carcinoma de pene (glande deformado por masa infiltrante ulcerada) + micro con perlas córneas.', 'Final 2018: ca de pene y condilomas; factores de mal pronóstico.'],
  mapa: {
    label: 'PENE', hijos: [
      { label: 'Condiloma acuminado', enf: 'condiloma', tono: 'verde', nota: 'VPH 6/11 · coliflor, coilocitos' },
      {
        label: 'Carcinoma epidermoide IN SITU', tono: 'oro', nota: 'el nombre depende del LUGAR',
        hijos: [
          { label: 'Enfermedad de Bowen', enf: 'bowen', nota: 'cuerpo del pene / escroto · placa blanco-grisácea' },
          { label: 'Eritroplasia de Queyrat', nota: 'glande / prepucio · placa roja aterciopelada' },
        ],
      },
      { label: 'Carcinoma epidermoide INVASOR', enf: 'ca-pene', tono: 'rosa', nota: '~10% de los in situ · papilar o plano · ganglios inguinales' },
    ],
  },
  entender: [
    {
      titulo: 'Para entenderlo',
      texto: 'El pene, como el cuello uterino, está revestido por **epitelio escamoso** y sufre lo mismo con el **VPH**:\n\n- VPH **6/11** → **condiloma acuminado** (coliflor, coilocitos).\n- VPH **16/18** → **carcinoma epidermoide in situ** (atipia en todo el espesor, membrana basal intacta), que tiene **dos nombres según dónde está**:\n  - **Cuerpo del pene / escroto** → **enfermedad de Bowen** (placa solitaria blanco-grisácea, engrosada).\n  - **Glande / prepucio** → **eritroplasia de Queyrat** (placa roja, aterciopelada, brillante).\n- ~10% progresa a **carcinoma epidermoide invasor**.\n\nFactores de riesgo: **no circuncidados** (esmegma), mala higiene, **tabaco**, **VPH 16/18**; 40–70 años. Crecimiento lento, localmente agresivo, metástasis a **ganglios inguinales**.',
      img: im('MAS/s005_1', 'esquema', 'Lesiones premalignas y malignas del pene (clase de Ortiz)'),
    },
  ],
  enfs: [
    {
      id: 'bowen', nombre: 'Enfermedad de Bowen (carcinoma epidermoide in situ)', alias: ['bowen', 'enfermedad de bowen', 'carcinoma in situ de pene', 'eritroplasia de queyrat'], organo: 'Pene (cuerpo) / piel', origen: 'Carcinoma epidermoide in situ (VPH 16/18).',
      macro: 'Placa solitaria, bien delimitada, blanco-grisácea o eritematosa, engrosada, en el cuerpo del pene o escroto, que puede ulcerarse.',
      micro: 'Células atípicas en TODO el espesor de la epidermis, retraso de la maduración, núcleos hipercromáticos, MITOSIS por encima de la capa basal, membrana basal INTACTA.',
      clave: 'Atipia en todo el espesor + basal intacta = in situ. Cuerpo = Bowen; glande = Queyrat.',
      teoria: 'También existe Bowen en la piel (zonas expuestas al sol, placas rojas descamativas). ~10% → invasor.',
      respuesta: 'Macro: placa solitaria blanco-grisácea bien delimitada en el cuerpo del pene. Micro: epidermis con células atípicas en todo su espesor, mitosis por encima de la basal, membrana basal conservada. Dx: enfermedad de Bowen (carcinoma epidermoide in situ).',
      imgs: [
        im('R3/p06_1', 'macro', 'Enfermedad de Bowen en el cuerpo del pene'),
        im('R3/p06_2', 'micro', 'Bowen: atipia en todo el espesor, membrana basal intacta'),
        im('R3/p06_3', 'micro', 'Bowen a mayor aumento: mitosis (flechas)'),
      ],
      confunde: ['ca-pene', 'condiloma'],
    },
    {
      id: 'ca-pene', nombre: 'Carcinoma epidermoide invasor de pene', alias: ['carcinoma de pene', 'cancer de pene', 'carcinoma escamoso de pene'], organo: 'Pene (glande)', origen: 'Neoplasia maligna del epitelio escamoso del pene.',
      macro: 'Glande deformado por una masa infiltrante, firme y ULCERADA. Patrones: papilar (exofítico, en coliflor) o plano (áreas grises engrosadas con fisuras que se ulceran).',
      micro: 'Núcleos atípicos en todos los estratos, nidos que INVADEN el estroma, queratinización con PERLAS CÓRNEAS.',
      clave: 'Masa ulcerada del glande + perlas córneas.',
      teoria: '40–70 años; no circuncidados, esmegma, tabaco, VPH 16/18. Lento, localmente agresivo, ganglios inguinales.',
      respuesta: 'Macro: glande deformado por una masa infiltrante, ulcerada y friable. Micro: nidos de células escamosas atípicas que invaden el estroma con perlas córneas. Dx: carcinoma epidermoide invasor de pene.',
      imgs: [
        im('R3/p06_4', 'macro', 'Carcinoma de pene: glande deformado por masa infiltrante ulcerada'),
        im('R3/p06_5', 'micro', 'Carcinoma epidermoide de pene: perlas córneas', { marcas: [{t: 'circ', x: 50, y: 25, r: 11, txt: 'perla córnea', ly: 6}, {t: 'circ', x: 85, y: 50, r: 9}] }),
        im('MAS/s008_2', 'macro', 'Carcinoma de pene de patrón papilar'),
      ],
      confunde: ['bowen', 'condiloma'],
    },
  ],
  cuadros: [
    {
      titulo: 'Lesiones del pene',
      cols: ['', 'Condiloma', 'Bowen / Queyrat (in situ)', 'Carcinoma invasor'],
      filas: [
        ['VPH', '6 y 11', '16 y 18', '16 y 18'],
        ['Macro', 'Coliflor', 'Placa blanco-grisácea (cuerpo) / roja (glande)', 'Masa ulcerada, papilar o plana'],
        ['Micro', 'Papilomatosis + coilocitos', 'Atipia en todo el espesor, basal intacta', 'Nidos invasores, perlas córneas'],
      ],
    },
  ],
  preguntas: [
    { id: 'pe-1', tipo: 'mc', origen: 'nueva', enunciado: 'Carcinoma epidermoide in situ localizado en el GLANDE se denomina:', opciones: ['Enfermedad de Bowen', 'Eritroplasia de Queyrat', 'Condiloma gigante', 'Papulosis bowenoide'], correcta: 1, explica: 'Glande/prepucio = Queyrat; cuerpo/escroto = Bowen.' },
    { id: 'pe-2', tipo: 'mc', origen: 'nueva', enunciado: 'Factor de riesgo del carcinoma de pene:', opciones: ['Circuncisión neonatal', 'Falta de circuncisión (esmegma)', 'Criptorquidia', 'Hiperplasia prostática'], correcta: 1, explica: 'La circuncisión es protectora.' },
    { id: 'pe-d1', tipo: 'dev', origen: 'nueva', enunciado: 'Describí la micro de la enfermedad de Bowen y explicá su relación con la eritroplasia de Queyrat.', explica: 'Lámina del repaso.', modelo: 'Bowen: carcinoma epidermoide in situ; células atípicas en todo el espesor de la epidermis, pérdida de la maduración, núcleos hipercromáticos y mitosis por encima de la basal, con membrana basal intacta. Es la misma lesión que la eritroplasia de Queyrat: se llama Bowen en el cuerpo del pene/escroto y Queyrat en glande/prepucio. ~10% progresa a carcinoma invasor.' },
  ],
};

/* ───────────── 3.6 Próstata ───────────── */
const prostata: Tema = {
  id: 'prostata',
  era: 3,
  num: '3.6',
  titulo: 'Próstata: hiperplasia benigna, adenocarcinoma y Gleason',
  sistema: GM,
  resumen: 'Próstata aumentada: HBP (zona de transición, nódulos, CON células basales) vs. adenocarcinoma (zona periférica, glándulas pequeñas SIN células basales). Gleason.',
  ojo: ['Repaso de Ortiz: HBP (macro nodular) y adenocarcinoma (macro con foco + micro).', 'Final 2018: HBP, ca de próstata y score de Gleason. Final: algoritmo diagnóstico (anamnesis, PSA, tacto rectal, ecografía transrectal, biopsia).'],
  mapa: {
    label: 'PRÓSTATA AUMENTADA', nota: '¿benigno o maligno?',
    hijos: [
      { label: 'Hiperplasia prostática benigna', enf: 'hbp', tono: 'verde', nota: 'zona de TRANSICIÓN · nódulos · CON células basales' },
      { label: 'Adenocarcinoma de próstata', enf: 'adenoca-prostata', tono: 'rosa', nota: 'zona PERIFÉRICA (~70%) · SIN células basales', hijos: [{ label: 'Gleason', nota: 'según la formación glandular → pronóstico' }] },
    ],
  },
  entender: [
    {
      titulo: 'Para entenderlo',
      texto: 'La próstata tiene **zonas**: la **de transición** rodea la uretra y la **periférica** está atrás (la que se toca en el **tacto rectal**).\n\n- **HBP**: con la edad, la **dihidrotestosterona** estimula la proliferación de glándulas y estroma de la **zona de transición** → nódulos que **comprimen la uretra** → síntomas obstructivos (chorro débil, polaquiuria, retención, infección, hidronefrosis). **No es precursora** del cáncer.\n- **Adenocarcinoma**: nace en la **zona periférica** (~70%) → por eso se palpa en el tacto rectal como un nódulo duro, y suele no dar síntomas urinarios temprano.\n\n**Clave micro**: las glándulas normales y las de la HBP tienen **dos capas** (secretora + **células basales**); el adenocarcinoma tiene **una sola capa** (**sin células basales**), glándulas **pequeñas y apiñadas**, núcleos con **nucléolo prominente**.',
      img: im('MAS/s010_1', 'esquema', 'Próstata normal vs. con HBP (compresión de la uretra)'),
    },
    {
      titulo: 'Gleason y diagnóstico',
      texto: '**Gleason**: se gradúa según el **patrón de formación glandular** (1 = glándulas bien formadas … 5 = sin glándulas, sólido). Se suman los **dos patrones más frecuentes** (ej.: 3 + 4 = 7). A mayor puntaje, **peor pronóstico**; orienta el **tratamiento**.\n\n**Algoritmo diagnóstico** (final 85): **anamnesis → PSA → tacto rectal → ecografía transrectal → biopsia por punción**. **Centellograma óseo** para metástasis (osteoblásticas, columna).\n\n**PSA**: normal < 4 ng/ml; valores **> 4–10** obligan a estudiar; no es específico (también ↑ en HBP y prostatitis).',
      img: im('MAS/s020_1', 'esquema', 'Patrones de Gleason 3, 4 y 5'),
    },
  ],
  enfs: [
    {
      id: 'hbp', nombre: 'Hiperplasia prostática benigna (HBP)', alias: ['hbp', 'hiperplasia prostatica', 'hiperplasia benigna de prostata', 'adenoma de prostata'], organo: 'Próstata', origen: 'Hiperplasia nodular de glándulas y estroma de la zona de transición.',
      macro: 'Próstata aumentada de tamaño, con MÚLTIPLES NÓDULOS sólidos y quísticos, aspecto esponjoso, que comprimen la uretra («uretra en hendidura»).',
      micro: 'Glándulas grandes con repliegues papilares, revestidas por DOS capas (secretora + CÉLULAS BASALES), cuerpos amiláceos en la luz; estroma fibromuscular hiperplásico.',
      clave: 'Nódulos + uretra en hendidura; glándulas CON células basales.',
      teoria: 'Mayores de 50 años; dihidrotestosterona. Obstrucción urinaria: polaquiuria, retención, infecciones, divertículos, hidronefrosis. No es precursora de cáncer.',
      respuesta: 'Macro: próstata aumentada de tamaño, de aspecto multinodular, con nódulos sólidos y quísticos que comprimen la uretra en hendidura. Micro: glándulas grandes con repliegues revestidas por doble capa (con células basales), cuerpos amiláceos y estroma fibromuscular. Dx: hiperplasia prostática benigna.',
      imgs: [im('R3/p07_1', 'macro', 'HBP: próstata multinodular, uretra en hendidura'), im('MAS/s011_1', 'macro', 'HBP al corte: nódulos')],
      confunde: ['adenoca-prostata'],
    },
    {
      id: 'adenoca-prostata', nombre: 'Adenocarcinoma de próstata', alias: ['cancer de prostata', 'adenocarcinoma de prostata', 'carcinoma de prostata'], organo: 'Próstata', origen: 'Neoplasia maligna glandular de la zona periférica.',
      macro: 'Foco sólido, blanco-grisáceo o amarillento, FIRME, de bordes mal definidos en la zona periférica (posterior), contrastando con el aspecto esponjoso de la próstata benigna.',
      micro: 'Glándulas PEQUEÑAS, APIÑADAS (back to back), infiltrantes, revestidas por UNA sola capa (SIN células basales), núcleos con NUCLÉOLO prominente; invasión perineural.',
      clave: 'Glándulas chicas sin células basales + nucléolos; zona periférica.',
      teoria: 'Gleason (suma de los 2 patrones predominantes) → pronóstico y tratamiento. Dx: anamnesis, PSA, tacto rectal, eco transrectal, biopsia; centellograma óseo (metástasis osteoblásticas).',
      respuesta: 'Macro: próstata con un foco sólido blanco-amarillento, firme y mal delimitado en la zona periférica. Micro: glándulas pequeñas apiñadas, infiltrantes, de una sola capa sin células basales, con núcleos de nucléolo prominente. Dx: adenocarcinoma de próstata (graduar con Gleason).',
      imgs: [
        im('R3/p07_2', 'macro', 'Adenocarcinoma de próstata: foco tumoral (línea roja) en la zona periférica'),
        im('R3/p07_3', 'micro', 'Adenocarcinoma: glándulas pequeñas apiñadas'),
        im('R3/p07_4', 'micro', 'Glándula benigna vs. glándulas malignas (mayor aumento)'),
      ],
      confunde: ['hbp'],
    },
  ],
  cuadros: [
    {
      titulo: 'HBP vs. adenocarcinoma de próstata',
      cols: ['', 'HBP', 'Adenocarcinoma'],
      filas: [
        ['Zona', 'De transición (periuretral)', 'Periférica (~70%)'],
        ['Macro', 'Nódulos sólidos y quísticos, esponjosa, uretra en hendidura', 'Foco sólido, firme, blanco-amarillento, bordes mal definidos'],
        ['Micro', 'Glándulas GRANDES con repliegues, CON células basales, cuerpos amiláceos', 'Glándulas PEQUEÑAS apiñadas, SIN células basales, nucléolos'],
        ['Clínica', 'Obstrucción urinaria', 'Asintomático temprano; tacto: nódulo duro'],
        ['¿Precursora?', 'No', '—'],
      ],
    },
  ],
  preguntas: [
    { id: 'pr-f85', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 85`, enunciado: 'Algoritmo diagnóstico del cáncer de próstata, marque la CORRECTA:', opciones: ['Ecografía transrectal, biopsia, PSA', 'Biopsia, eco transrectal y PSA', 'Biopsia por punción, tacto rectal y PSA', 'Centellograma, PSA, biopsia', 'Anamnesis, dosaje de PSA, tacto rectal, ecografía transrectal y biopsia por punción'], correcta: 4, explica: 'De lo menos a lo más invasivo; la biopsia confirma.' },
    { id: 'pr-f91', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 91`, enunciado: '¿Qué rango de PSA sérico es significativo para sospechar un adenocarcinoma prostático?', opciones: ['El PSA no es indicativo', 'De 12 a 15 ng%', 'De 5 a 10 ng%', 'De 1 a 4 ng%', 'La sola presencia de PSA'], correcta: 2, explica: 'Por encima de 4 ng/ml se estudia; 4–10 es la «zona gris» que obliga a biopsiar según contexto.' },
    { id: 'pr-1', tipo: 'mc', origen: 'nueva', enunciado: 'El hallazgo micro que mejor distingue el adenocarcinoma de la HBP es:', opciones: ['Cuerpos amiláceos', 'Ausencia de células basales', 'Estroma fibromuscular', 'Glándulas con repliegues'], correcta: 1, explica: 'El carcinoma tiene una sola capa; la HBP conserva la capa basal.' },
    { id: 'pr-d1', tipo: 'dev', origen: 'nueva', enunciado: '¿Qué es el score de Gleason?', explica: 'Final 2018.', modelo: 'Sistema de gradación del adenocarcinoma de próstata según el patrón arquitectural de formación glandular (1 = bien diferenciado a 5 = sin glándulas). Se suman los dos patrones más representados (ej. 3 + 4 = 7); a mayor puntaje, peor pronóstico. Orienta el tratamiento.' },
  ],
};

/* ───────────── 3.7 Testículo ───────────── */
const testiculo: Tema = {
  id: 'testiculo',
  era: 3,
  num: '3.7',
  titulo: 'Testículo: seminoma y teratoma',
  sistema: GM,
  resumen: 'Tumores de células germinales: el seminoma (homogéneo, células claras + linfocitos) y el teratoma (heterogéneo, tejidos de 3 hojas; maligno en el hombre).',
  ojo: ['Repaso de Ortiz: seminoma (macro + micro).', 'Final: marcadores (hCG muy alta → coriocarcinoma; AFP → saco vitelino), clasificación de tumores de testículo.'],
  mapa: {
    label: 'TUMOR TESTICULAR', nota: 'tumores de células germinales (jóvenes)',
    hijos: [
      { label: 'Seminoma', enf: 'seminoma', tono: 'azul', nota: 'HOMOGÉNEO, blanquecino · células claras + linfocitos' },
      { label: 'Teratoma', enf: 'teratoma-testicular', tono: 'oro', nota: 'HETEROGÉNEO sólido-quístico · 3 hojas · SIEMPRE maligno en el hombre' },
      { label: 'Otros no seminomatosos', tono: 'gris', nota: 'carcinoma embrionario, saco vitelino (AFP), coriocarcinoma (hCG)' },
    ],
  },
  entender: [
    {
      titulo: 'Para entenderlo',
      texto: 'Casi todos los tumores testiculares son de **células germinales** y aparecen en **hombres jóvenes** (15–35 años); factor de riesgo: **criptorquidia**. Se presentan como un **aumento indoloro** del testículo, sólido, que **no transilumina** (a diferencia del hidrocele).\n\nSe dividen en:\n\n- **Seminoma**: el más frecuente; células germinales primitivas grandes y claras. Muy **radiosensible**, buen pronóstico.\n- **No seminomatosos**: carcinoma embrionario, tumor del saco vitelino (**AFP**), coriocarcinoma (**hCG** muy alta), **teratoma**; a menudo mixtos.\n\n**Teratoma**: en el **hombre** pospuberal se considera **siempre maligno** (en la mujer el quístico maduro es benigno).',
    },
  ],
  enfs: [
    {
      id: 'seminoma', nombre: 'Seminoma', alias: ['seminoma'], organo: 'Testículo', origen: 'Tumor de células germinales primitivas (el más frecuente).',
      macro: 'Nódulo sólido, HOMOGÉNEO, blanquecino o blanco-amarillento, lobulado, bien delimitado, que reemplaza el testículo; SIN hemorragia ni necrosis.',
      micro: 'Láminas de células grandes, uniformes, de CITOPLASMA CLARO (glucógeno), núcleo central con NUCLÉOLO prominente, separadas por TABIQUES FIBROSOS con LINFOCITOS.',
      clave: 'Homogéneo blanquecino (macro) + células claras con tabiques de linfocitos (micro).',
      teoria: 'No transilumina. Puede ↑ hCG levemente (sincitiotrofoblastos); AFP normal. Radiosensible, buen pronóstico.',
      respuesta: 'Macro: testículo reemplazado por un nódulo sólido, homogéneo, blanquecino, bien delimitado, sin hemorragia ni necrosis. Micro: células grandes de citoplasma claro y nucléolo prominente, en nidos separados por tabiques fibrosos con linfocitos. Dx: seminoma.',
      imgs: [
        im('R3/p08_1', 'macro', 'Seminoma: nódulo homogéneo blanquecino'),
        im('R3/p08_2', 'micro', 'Seminoma: células claras y tabique con linfocitos', { marcas: [{t: 'circ', x: 50, y: 25, r: 10, txt: 'tabique con linfocitos', ly: 8}, {t: 'circ', x: 75, y: 82, r: 10, txt: 'células claras', ly: 66}] }),
        im('MAS/s023_3', 'macro', 'Seminoma: masa carnosa homogénea, bien delimitada'),
        im('MAS/s023_5', 'micro', 'Seminoma: células grandes con nucléolos e infiltrado linfocítico'),
      ],
      confunde: ['teratoma-testicular', 'linfoma-hodgkin'],
    },
    {
      id: 'teratoma-testicular', nombre: 'Teratoma testicular', alias: ['teratoma testicular', 'teratoma de testiculo'], organo: 'Testículo', origen: 'Tumor de células germinales con tejidos de las 3 hojas.',
      macro: 'Tumor HETEROGÉNEO, sólido-quístico, con quistes, áreas de cartílago y colores variados.',
      micro: 'Tejidos de las tres hojas: cartílago, epitelios (escamoso, respiratorio, intestinal), músculo, tejido nervioso.',
      clave: 'Heterogéneo + cartílago. En el hombre: SIEMPRE maligno.',
      respuesta: 'Macro: testículo con tumor heterogéneo sólido-quístico. Micro: tejidos maduros de las tres hojas, como cartílago y epitelios glandulares. Dx: teratoma testicular (maligno en el hombre adulto).',
      imgs: [im('MAS/s031_4', 'macro', 'Teratoma testicular: tumor heterogéneo sólido-quístico'), im('MAS/s031_5', 'micro', 'Teratoma: cartílago')],
      confunde: ['seminoma', 'teratoma-ovario'],
    },
  ],
  cuadros: [
    {
      titulo: 'Seminoma vs. teratoma',
      cols: ['', 'Seminoma', 'Teratoma'],
      filas: [
        ['Macro', 'Sólido, HOMOGÉNEO, blanquecino, sin necrosis', 'HETEROGÉNEO, sólido-quístico'],
        ['Micro', 'Células grandes claras + tabiques con linfocitos', 'Tejidos de las 3 hojas (cartílago)'],
        ['Comportamiento', 'Maligno, radiosensible, buen pronóstico', 'En el hombre: maligno'],
        ['Marcadores', 'hCG leve; AFP normal', 'Variable (mixtos)'],
      ],
    },
    {
      titulo: 'Marcadores tumorales de testículo',
      cols: ['Marcador', 'Muy elevado en'],
      filas: [['hCG', 'Coriocarcinoma'], ['AFP', 'Tumor del saco vitelino'], ['LDH', 'Masa tumoral (pronóstico)']],
    },
  ],
  preguntas: [
    { id: 'te-f69', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 69`, enunciado: 'Varón de 35 años con aumento de tamaño del testículo izquierdo de un año; nódulo de 5 cm sólido por ecografía. Diagnóstico:', opciones: ['Varicocele', 'Hidrocele', 'Seminoma', 'Elefantiasis', 'Orquitis'], correcta: 2, explica: 'Masa sólida testicular en adulto joven = tumor germinal; el más frecuente es el seminoma.' },
    { id: 'te-f79', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 79`, enunciado: 'En relación a los marcadores tumorales de testículo, marque la CORRECTA:', opciones: ['hCG muy elevada orienta a coriocarcinoma', 'hCG muy elevada orienta a tumor de células de Leydig', 'hCG muy elevada orienta a tumor de saco vitelino', 'La AFP muy elevada es típica del tumor de Sertoli', 'La AFP muy elevada es típica del seminoma'], correcta: 0, explica: 'hCG → coriocarcinoma; AFP → saco vitelino.' },
    { id: 'te-d1', tipo: 'dev', origen: 'ortiz', fuente: 'PATO - REPASO (ERA 3) · pág. 8', enunciado: 'Describí la macro y la micro del seminoma.', explica: 'Lámina del repaso.', modelo: 'Macro: testículo reemplazado por un nódulo sólido, homogéneo, blanquecino, bien delimitado, sin hemorragia ni necrosis. Micro: células grandes, uniformes, de citoplasma claro y núcleo con nucléolo prominente, dispuestas en nidos separados por tabiques fibrosos con linfocitos. Dx: seminoma.' },
  ],
};

/* ───────────── 3.8 Piel ───────────── */
const piel: Tema = {
  id: 'piel',
  era: 3,
  num: '3.8',
  titulo: 'Piel: nevo, melanoma, verruga, basocelular, escamoso y Bowen',
  sistema: 'Piel',
  resumen: 'Del melanocito: nevo → melanoma (ABCDE, Breslow). Del queratinocito: verruga vulgar, carcinoma basocelular (el más frecuente, no metastatiza) y escamoso (in situ = Bowen).',
  ojo: ['Repaso de Ortiz: nevo de la unión y nevo con componente dérmico, basocelular (macro ulcerado + micro con EMPALIZADA PERIFÉRICA), melanoma (facial, acral, micro).', 'Final 2018: tumores malignos más frecuentes (basocelular > epidermoide > melanoma; ¿por qué el basocelular tiene mejor pronóstico?), niveles de Clark y espesor de Breslow.'],
  mapa: {
    label: 'PIEL', nota: '¿de qué célula sale?',
    hijos: [
      {
        label: 'MELANOCITO', tono: 'lila', nota: 'lesiones pigmentadas',
        hijos: [
          { label: 'Nevo melanocítico', enf: 'nevo', nota: 'unión → compuesto → intradérmico · maduran en profundidad' },
          { label: 'Melanoma', enf: 'melanoma', nota: 'el más MORTAL · ABCDE · Breslow' },
        ],
      },
      {
        label: 'QUERATINOCITO', tono: 'rosa',
        hijos: [
          { label: 'Verruga vulgar', enf: 'verruga', nota: 'VPH · papilomatosis' },
          { label: 'Carcinoma basocelular', enf: 'basocelular', nota: 'el + FRECUENTE · empalizada · NO metastatiza' },
          { label: 'Carcinoma escamoso / Bowen', enf: 'escamoso-piel', nota: '2.º · in situ = Bowen · ganglios' },
        ],
      },
    ],
  },
  entender: [
    {
      titulo: 'Para entenderlo',
      texto: 'La epidermis tiene dos células que importan: el **queratinocito** (forma las capas) y el **melanocito** (en la capa basal, produce melanina).\n\n**Del melanocito**: los **nevos** son proliferaciones benignas en **nidos (tecas)**. Empiezan en la unión dermoepidérmica (**nevo de la unión**), bajan a la dermis (**compuesto**) y quedan solo en la dermis (**intradérmico**). Señal de benignidad: las células **maduran** al profundizar (más chicas, fusadas, «neurotizadas»). El **melanoma** es la proliferación maligna: células atípicas que suben por la epidermis (crecimiento **radial**) y luego invaden la dermis (crecimiento **vertical** → metástasis).\n\n**Del queratinocito**: la **verruga vulgar** (VPH), el **basocelular** (de células basales: nidos con **empalizada**) y el **escamoso** (in situ = **Bowen**; invasor con perlas córneas).\n\nFactor de riesgo común: **radiación UV**.',
    },
    {
      titulo: 'Melanoma: ABCDE, Clark y Breslow',
      texto: '**ABCDE** (clínica): **A**simetría, **B**ordes irregulares, **C**olor heterogéneo (marrón, negro, azul), **D**iámetro > 6 mm, **E**volución (cambio).\n\n**Breslow**: espesor en **milímetros** desde la **capa granulosa** hasta la célula tumoral más profunda. Es el factor pronóstico más importante (> 4 mm: mal pronóstico).\n\n**Clark**: nivel anatómico de invasión (I epidermis; II dermis papilar; III llena la papilar; IV dermis reticular; V hipodermis).\n\nTipos: extensivo superficial (el más frecuente), nodular (crece vertical de entrada, peor), lentigo maligno (cara de ancianos), **acral lentiginoso** (palmas, plantas, uñas).',
      img: im('PIEL/s047_1', 'esquema', 'ABCDE: lesión benigna vs. melanoma'),
    },
    {
      titulo: 'Basocelular vs. escamoso',
      texto: '**Carcinoma basocelular**: el cáncer de piel **más frecuente**. Pápula **perlada** con **telangiectasias**, luego úlcera de bordes perlados («ulcus rodens»), en cara (zonas expuestas). **Localmente destructivo** pero **casi nunca metastatiza** → por eso tiene **mejor pronóstico**.\n\n**Carcinoma escamoso (epidermoide)**: 2.º en frecuencia; precursor: queratosis actínica; in situ = **Bowen** (placas rojas descamativas); invasor: nódulo o costra ulcerada. **Metastatiza a ganglios** regionales.\n\nOrden de frecuencia (final 2018): **basocelular > epidermoide > melanoma**; pronóstico: el melanoma es el **peor**.',
      img: im('PIEL/s029_2', 'esquema', 'Basocelular: nidos de células basaloides con empalizada periférica'),
    },
  ],
  enfs: [
    {
      id: 'nevo', nombre: 'Nevo melanocítico', alias: ['nevo', 'nevus', 'nevo de la union', 'nevo compuesto', 'nevo intradermico', 'lunar'], organo: 'Piel', origen: 'Proliferación benigna de melanocitos (células névicas) en nidos.',
      macro: 'Mácula o pápula pequeña, de color UNIFORME (marrón), simétrica, de bordes BIEN DEFINIDOS.',
      micro: 'Nidos (tecas) de células névicas en la unión dermoepidérmica (de la unión) y/o en la dermis (compuesto / intradérmico); las células MADURAN en profundidad (más pequeñas y fusadas).',
      clave: 'Simétrico, uniforme, nidos que maduran en profundidad. El nevo de la unión tiene riesgo de melanoma.',
      teoria: 'Tipos: de la unión, compuesto, intradérmico. Nevo displásico: precursor de melanoma.',
      respuesta: 'Macro: mácula pigmentada pequeña, de color uniforme y bordes bien definidos. Micro: nidos de células névicas en la unión dermoepidérmica, sin atipias, que maduran hacia la profundidad. Dx: nevo melanocítico de la unión.',
      imgs: [
        im('R3/p10_1', 'micro', 'Nevo de la unión: mácula + nidos en la unión dermoepidérmica'),
        im('R3/p10_2', 'micro', 'Nevo con componente dérmico: pápula uniforme + nidos en la dermis'),
      ],
      confunde: ['melanoma'],
    },
    {
      id: 'melanoma', nombre: 'Melanoma', alias: ['melanoma', 'melanoma maligno', 'melanoma acral'], organo: 'Piel', origen: 'Neoplasia maligna de los melanocitos; la más mortal de la piel.',
      macro: 'Lesión pigmentada HETEROGÉNEA (marrón, negro, azul, rojo), ASIMÉTRICA, de bordes IRREGULARES, > 6 mm, que cambia; puede ulcerarse. Acral: palmas, plantas, uñas.',
      micro: 'Células más grandes que los melanocitos, en nidos y aisladas, que suben por la epidermis (pagetoide) e invaden la dermis; MACRONÚCLEOS con membrana nuclear irregular, NUCLÉOLO eosinófilo prominente, mitosis; ± melanina (amelánico sin pigmento); NO maduran en profundidad.',
      clave: 'ABCDE + nucléolo prominente + no maduran. Pronóstico: Breslow.',
      teoria: 'Breslow (mm desde la granulosa; > 4 mm mal pronóstico) y Clark (nivel). Crecimiento radial → vertical. Metástasis linfáticas y hematógenas.',
      respuesta: 'Macro: lesión pigmentada asimétrica, de bordes irregulares y coloración heterogénea (negro, marrón, azulado), ulcerada. Micro: células melanocíticas atípicas grandes, con macronúcleos de nucléolo prominente y pigmento melánico, que invaden la dermis sin maduración. Dx: melanoma (informar Breslow y Clark).',
      imgs: [
        im('R3/p11_1', 'macro', 'Melanoma facial (lentigo maligno melanoma): asimétrico, color heterogéneo'),
        im('R3/p11_2', 'macro', 'Melanoma acral (planta)'),
        im('R3/p11_3', 'micro', 'Melanoma: células atípicas con nucléolos prominentes y melanina'),
        im('PIEL/s052_1', 'clinica', 'Melanoma acral y subungueal'),
        im('PIEL/s050_1', 'esquema', 'Niveles de Clark e índice de Breslow'),
      ],
      confunde: ['nevo', 'basocelular'],
    },
    {
      id: 'verruga', nombre: 'Verruga vulgar', alias: ['verruga', 'verruga vulgar'], organo: 'Piel (manos)', origen: 'Proliferación epidérmica benigna por VPH.',
      macro: 'Pápulas elevadas, ásperas, color piel, en dedos y dorso de las manos.',
      micro: 'Papilomatosis, acantosis, hiperqueratosis, hipergranulosis y coilocitos.',
      clave: 'Pápula áspera en la mano + papilomatosis con coilocitos.',
      teoria: 'En genitales la lesión por VPH se llama condiloma acuminado.',
      respuesta: 'Macro: pápulas elevadas, ásperas, del color de la piel en los dedos. Micro: papilomatosis, acantosis, hiperqueratosis y coilocitos. Dx: verruga vulgar (VPH).',
      imgs: [im('PIEL/s006_1', 'clinica', 'Verrugas vulgares en la mano'), im('PIEL/s006_2', 'micro', 'Verruga vulgar: papilomatosis e hiperqueratosis')],
      confunde: ['condiloma'],
    },
    {
      id: 'basocelular', nombre: 'Carcinoma basocelular', alias: ['basocelular', 'carcinoma basocelular', 'epitelioma basocelular'], organo: 'Piel (cara)', origen: 'Neoplasia maligna de las células basales de la epidermis.',
      macro: 'Pápula PERLADA con TELANGIECTASIAS; avanzado: úlcera de bordes elevados y perlados, destructiva (cara, zonas expuestas).',
      micro: 'NIDOS de células BASALOIDES (pequeñas, núcleo oscuro, poco citoplasma) que se continúan con la epidermis, con EMPALIZADA PERIFÉRICA de los núcleos y hendidura de RETRACCIÓN del estroma.',
      clave: 'Empalizada periférica + retracción; NO metastatiza.',
      teoria: 'El cáncer de piel más frecuente; mejor pronóstico porque casi no da metástasis (destructivo local). Final 82 y 95: «nidos con empalizada periférica».',
      respuesta: 'Macro: lesión ulcerada en la cara, de bordes elevados y perlados. Micro: nidos de células basaloides con disposición en empalizada periférica y hendiduras de retracción con el estroma. Dx: carcinoma basocelular.',
      imgs: [
        im('R3/p10_3', 'macro', 'Carcinoma basocelular avanzado, ulcerado'),
        im('R3/p10_4', 'micro', 'Basocelular: empalizada periférica (marcada por la profe)'),
        im('PIEL/s028_2', 'clinica', 'Basocelular periocular ulcerado'),
      ],
      confunde: ['escamoso-piel', 'melanoma'],
    },
    {
      id: 'escamoso-piel', nombre: 'Carcinoma escamoso (epidermoide) cutáneo', alias: ['carcinoma escamoso', 'carcinoma epidermoide de piel', 'espinocelular'], organo: 'Piel', origen: 'Neoplasia maligna de los queratinocitos (in situ = Bowen).',
      macro: 'In situ (Bowen): placa roja descamativa bien delimitada. Invasor: nódulo o placa costrosa, queratósica, ulcerada, en zonas expuestas (oreja, labio, cara, dorso de manos).',
      micro: 'Nidos y cordones de células escamosas atípicas que atraviesan la membrana basal e infiltran la dermis, con queratinización y PERLAS CÓRNEAS.',
      clave: 'Nidos escamosos infiltrantes + perlas córneas; metastatiza a ganglios.',
      teoria: '2.º en frecuencia. Precursor: queratosis actínica. Más agresivo que el basocelular.',
      respuesta: 'Macro: lesión nodular ulcerada y costrosa en el pabellón auricular. Micro: nidos de queratinocitos atípicos que infiltran la dermis con perlas córneas. Dx: carcinoma escamoso (epidermoide) invasor de piel.',
      imgs: [im('PIEL/s038_1', 'clinica', 'Carcinoma escamoso del pabellón auricular'), im('PIEL/s043_1', 'micro', 'Carcinoma epidermoide cutáneo: perla córnea')],
      confunde: ['basocelular', 'bowen'],
    },
  ],
  cuadros: [
    {
      titulo: 'Nevo vs. melanoma',
      cols: ['', 'Nevo', 'Melanoma'],
      filas: [
        ['Forma', 'Simétrico', 'Asimétrico'],
        ['Bordes', 'Netos', 'Irregulares'],
        ['Color', 'Uniforme', 'Heterogéneo (negro, marrón, azul)'],
        ['Tamaño', '< 6 mm, estable', '> 6 mm, evoluciona'],
        ['Micro', 'Nidos que MADURAN en profundidad, sin atipia', 'Atipia, nucléolos, mitosis, NO maduran, ascenso pagetoide'],
      ],
    },
    {
      titulo: 'Carcinoma basocelular vs. escamoso',
      cols: ['', 'Basocelular', 'Escamoso'],
      filas: [
        ['Frecuencia', '1.º', '2.º'],
        ['Macro', 'Pápula perlada con telangiectasias; úlcera de bordes perlados', 'Placa/nódulo queratósico, costroso, ulcerado'],
        ['Micro', 'Nidos basaloides con EMPALIZADA y retracción', 'Nidos escamosos con PERLAS CÓRNEAS'],
        ['Metástasis', 'Casi NUNCA (destructivo local)', 'Sí, a ganglios'],
        ['In situ', '—', 'Enfermedad de Bowen'],
      ],
    },
  ],
  preguntas: [
    { id: 'pi-f1', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 1`, enunciado: '¿Cuál es el cáncer más común de piel?', opciones: ['Melanoma', 'Sarcoma de Kaposi', 'Carcinoma escamoso', 'Carcinoma basocelular'], correcta: 3, explica: 'Basocelular > escamoso > melanoma.' },
    { id: 'pi-f46', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 46`, enunciado: '¿Cuál es el tumor de piel con peor pronóstico?', opciones: ['Carcinoma escamoso', 'Cilindroma', 'Fibrosarcoma', 'Melanoma', 'Carcinoma basocelular'], correcta: 3, explica: 'El melanoma es el más mortal.' },
    { id: 'pi-f82', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 82 / 95`, enunciado: 'Hombre de 73 años con nódulo perlado ulcerado en el párpado, de crecimiento lento; histología: células neoplásicas en nidos con empalizada periférica. Diagnóstico:', opciones: ['Queratosis actínica', 'Dermatofibroma', 'Carcinoma basocelular', 'Nevo intradérmico', 'Melanoma'], correcta: 2, explica: 'Perlado + empalizada periférica = basocelular.' },
    { id: 'pi-f106', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 17 / 106`, enunciado: '¿Cuál de las siguientes neoplasias tiene estadificación de peor pronóstico?', opciones: ['Carcinoma pleomórfico de pulmón', 'Carcinoma indiferenciado de tiroides', 'Melanoma nodular de cuero cabelludo', 'Carcinoma escamoso de cavum', 'Adenocarcinoma de páncreas'], correcta: 2, explica: 'Respuesta marcada en el final recopilado: melanoma nodular (crecimiento vertical de entrada, Breslow alto). Ojo: el carcinoma anaplásico de tiroides también es muy agresivo; la pregunta apunta a la estadificación del melanoma.' },
    { id: 'pi-d1', tipo: 'dev', origen: 'nueva', enunciado: 'Ordená los tumores malignos de piel por frecuencia y explicá por qué el basocelular tiene mejor pronóstico. Definí Breslow.', explica: 'Final 2018.', modelo: 'Frecuencia: carcinoma basocelular > carcinoma escamoso (epidermoide) > melanoma. El basocelular tiene mejor pronóstico porque es localmente destructivo pero prácticamente no metastatiza. Breslow: espesor tumoral del melanoma medido en milímetros desde la capa granulosa hasta la célula tumoral más profunda; es el principal factor pronóstico (> 4 mm, mal pronóstico).' },
  ],
};

/* ───────────── 3.9 Linfomas ───────────── */
const linfomas: Tema = {
  id: 'linfomas',
  era: 3,
  num: '3.9',
  titulo: 'Linfomas: Hodgkin (esclerosis nodular) y Burkitt',
  sistema: 'Linfomas y tiroides',
  resumen: 'Ganglio aumentado: ¿hay células de Reed-Sternberg? Hodgkin (esclerosis nodular: bandas de colágeno + células lacunares) vs. no Hodgkin (Burkitt: cielo estrellado).',
  ojo: ['Repaso de Ortiz: Hodgkin esclerosis nodular (micro panorámica + lacunares) y Burkitt (niño con masa mandibular + cielo estrellado).', 'Final 2018: clasificación Hodgkin / no Hodgkin, Rye, Ann Arbor, células patognomónicas, linfoma MALT.'],
  mapa: {
    label: 'GANGLIO AUMENTADO', nota: '¿hay células de Reed-Sternberg?',
    hijos: [
      {
        label: 'SÍ → Linfoma de HODGKIN', tono: 'lila', nota: 'CD15/CD30 · contigüidad · mejor pronóstico',
        hijos: [
          { label: 'Esclerosis nodular', enf: 'linfoma-hodgkin', nota: 'el + frecuente · bandas de colágeno + células lacunares' },
          { label: 'Celularidad mixta · predominio linfocítico · depleción linfocítica', nota: 'clasificación de Rye' },
        ],
      },
      {
        label: 'NO → Linfoma NO Hodgkin', tono: 'azul', nota: 'múltiples grupos + extraganglionar',
        hijos: [{ label: 'Burkitt', enf: 'burkitt', nota: 'cielo estrellado · niño · EBV · c-myc' }, { label: 'MALT', nota: 'estómago, H. pylori' }],
      },
    ],
  },
  entender: [
    {
      titulo: 'Para entenderlo',
      texto: 'Un **linfoma** es una neoplasia maligna de **linfocitos** que forma masas (en ganglios o fuera de ellos). La primera pregunta frente a un ganglio es: **¿hay células de Reed-Sternberg?**\n\n**Reed-Sternberg**: célula grande, **binucleada o bilobulada**, con nucléolos grandes eosinófilos «**en ojos de lechuza**»; CD15 y **CD30** +. Variante **lacunar**: citoplasma claro retraído que deja un «lago» alrededor (típica de la esclerosis nodular).\n\n**Hodgkin**: las células neoplásicas son pocas; el resto es un fondo reactivo (linfocitos, eosinófilos, neutrófilos, histiocitos). Afecta **un grupo** ganglionar (cervical/mediastino) y se disemina **por contigüidad**; **dos picos** (~25 y > 60 años); **síntomas B** (fiebre, sudoración nocturna, pérdida de peso). Mejor pronóstico.\n\n**No Hodgkin**: múltiples grupos, **extraganglionar**, diseminación no contigua.',
      img: im('LIN/s009_3', 'esquema', 'Célula de Reed-Sternberg «en ojos de lechuza»'),
    },
    {
      titulo: 'Clasificaciones del final',
      texto: '**Rye (Hodgkin)**: I predominio linfocítico · **II esclerosis nodular (la más frecuente, mujeres jóvenes, mediastino)** · III celularidad mixta · IV depleción linfocítica.\n\n**Ann Arbor (estadificación)**: I un grupo ganglionar · II dos o más grupos del **mismo lado del diafragma** · III ambos lados · IV diseminación extraganglionar difusa (hígado, médula). **A** sin síntomas · **B** con fiebre, sudoración nocturna, pérdida de peso > 10%. Ej. (final 84): 2 grupos supradiafragmáticos + síntomas B = **II B**.\n\n**Burkitt**: linfoma B muy agresivo, translocación **c-myc (cromosoma 8)**, **EBV**. Endémico (África): niño con **masa mandibular/maxilar**; esporádico: masa **ileocecal**. Responde a quimioterapia.',
    },
  ],
  enfs: [
    {
      id: 'linfoma-hodgkin', nombre: 'Linfoma de Hodgkin, esclerosis nodular', alias: ['hodgkin', 'linfoma de hodgkin', 'esclerosis nodular', 'reed sternberg'], organo: 'Ganglio linfático', origen: 'Neoplasia de linfocitos B con células de Reed-Sternberg (subtipo más frecuente).',
      macro: 'Ganglio aumentado de tamaño, multinodular (cervical, mediastínico).',
      micro: 'Borramiento de la arquitectura ganglionar; NÓDULOS delimitados por BANDAS DE COLÁGENO; CÉLULAS LACUNARES y de Reed-Sternberg en un fondo de linfocitos, eosinófilos, neutrófilos e histiocitos.',
      clave: 'Bandas de colágeno + células lacunares (Reed-Sternberg: ojos de lechuza).',
      teoria: 'CD15 / CD30. Dos picos (25 y > 60). Síntomas B. Diseminación por contigüidad. Rye: esclerosis nodular = la más frecuente.',
      respuesta: 'Micro: ganglio con borramiento de la arquitectura, nódulos separados por bandas de colágeno y células lacunares y de Reed-Sternberg sobre un fondo inflamatorio mixto. Dx: linfoma de Hodgkin, variedad esclerosis nodular.',
      imgs: [
        im('R3/p12_1', 'micro', 'Hodgkin esclerosis nodular: nódulos y bandas de colágeno (menor aumento)'),
        im('R3/p12_2', 'micro', 'Célula lacunar en fondo mixto'),
        im('LIN/s003_1', 'micro', 'Célula de Reed-Sternberg'),
        im('LIN/s003_5', 'micro', 'Células lacunares (sternbergoides)'),
        im('LIN/s024_1', 'micro', 'Células CD30 +'),
      ],
      confunde: ['burkitt', 'seminoma'],
    },
    {
      id: 'burkitt', nombre: 'Linfoma de Burkitt', alias: ['burkitt', 'linfoma de burkitt', 'cielo estrellado'], organo: 'Mandíbula / íleon (niño)', origen: 'Linfoma no Hodgkin B de alto grado (c-myc, EBV).',
      macro: 'Niño con gran masa mandibular / maxilar (endémico); esporádico: masa ileocecal.',
      micro: '«CIELO ESTRELLADO»: láminas de linfocitos B monótonos medianos, muy basófilos (el cielo), con macrófagos de citoplasma claro con cuerpos tingibles (las estrellas); muchas mitosis.',
      clave: 'Cielo estrellado + niño con masa mandibular.',
      teoria: 'Muy agresivo, el tumor de crecimiento más rápido; translocación c-myc (cromosoma 8); EBV. Responde a quimioterapia.',
      respuesta: 'Clínica: niño con gran masa mandibular. Micro: proliferación difusa de linfocitos monótonos medianos con macrófagos de citoplasma claro intercalados (cielo estrellado). Dx: linfoma de Burkitt (endémico).',
      imgs: [
        im('R3/p12_3', 'clinica', 'Linfoma de Burkitt endémico: masa mandibular en un niño'),
        im('R3/p12_5', 'micro', 'Burkitt: cielo estrellado', { marcas: [{t: 'circ', x: 47, y: 40, r: 5, txt: 'estrella', ly: 20}, {t: 'circ', x: 75, y: 55, r: 5}] }),
        im('R3/p12_4', 'micro', 'Burkitt: macrófago con cuerpos tingibles (mayor aumento)'),
        im('LIN/s041_1', 'micro', 'Patrón en cielo estrellado'),
      ],
      confunde: ['linfoma-hodgkin'],
    },
  ],
  cuadros: [
    {
      titulo: 'Hodgkin vs. Burkitt',
      cols: ['', 'Hodgkin (esclerosis nodular)', 'Burkitt'],
      filas: [
        ['Tipo', 'Hodgkin', 'No Hodgkin B, alto grado'],
        ['Paciente', 'Joven (2 picos), síntomas B', 'Niño (endémico)'],
        ['Localización', 'Ganglio cervical/mediastino; contigüidad', 'Mandíbula (endémico), íleon (esporádico)'],
        ['Micro', 'Bandas de colágeno + lacunares / Reed-Sternberg', 'Cielo estrellado'],
        ['Marcadores', 'CD15, CD30', 'c-myc (cr. 8), EBV'],
      ],
    },
    {
      titulo: 'Hodgkin vs. no Hodgkin',
      cols: ['', 'Hodgkin', 'No Hodgkin'],
      filas: [
        ['Célula', 'Reed-Sternberg', 'Sin Reed-Sternberg'],
        ['Ganglios', 'Un grupo, contigüidad', 'Múltiples, no contiguo'],
        ['Extraganglionar', 'Raro', 'Frecuente (Waldeyer, tubo digestivo)'],
        ['Pronóstico', 'Mejor', 'Peor'],
      ],
    },
  ],
  preguntas: [
    { id: 'li-f4', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 4`, enunciado: 'Mujer de 25 años con adenopatía cervical, fatiga, fiebre y sudoración nocturna; biopsia con células binucleadas o bilobuladas de citoplasma «lacunar». Diagnóstico:', opciones: ['Mieloma múltiple', 'Síndrome de Sézary', 'Linfoma de Hodgkin', 'Linfoma linfocítico T', 'Linfoma difuso B'], correcta: 2, explica: 'Células lacunares = Hodgkin esclerosis nodular.' },
    { id: 'li-f58', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 58`, enunciado: 'Mujer de 25 años con síntomas B y adenopatía cervical; biopsia con células de Reed-Sternberg «en ojo de lechuza». Diagnóstico:', opciones: ['Metaplasia mieloide', 'Linfoma inmunoblástico', 'Linfoma no Hodgkin', 'Linfoma de Burkitt', 'Linfoma de Hodgkin'], correcta: 4, explica: 'Reed-Sternberg = Hodgkin.' },
    { id: 'li-f84', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 84`, enunciado: 'Según Ann Arbor, ¿qué estadio tiene un paciente con 2 grupos ganglionares supradiafragmáticos, sudoración nocturna, fiebre y pérdida de peso?', opciones: ['I B', 'II E', 'II A', 'II B', 'III E'], correcta: 3, explica: 'Dos grupos del mismo lado del diafragma = II; síntomas B = B.' },
    { id: 'li-f134', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 134`, enunciado: 'Hombre de 28 años con lesión cerebral; la biopsia muestra linfocitos B atípicos (linfoma primario de SNC). Enfermedad subyacente más probable:', opciones: ['Esclerosis múltiple', 'Infección por VIH', 'Diabetes', 'HTA', 'Tuberculosis'], correcta: 1, explica: 'El linfoma primario de SNC es marcador de SIDA.' },
    { id: 'li-d1', tipo: 'dev', origen: 'nueva', enunciado: 'Diferenciá el linfoma de Hodgkin de los no Hodgkin y nombrá la clasificación de Rye.', explica: 'Final 2018.', modelo: 'Hodgkin: presencia de células de Reed-Sternberg (y variantes lacunares), CD15/CD30, compromiso de un grupo ganglionar con diseminación por contigüidad, raramente extraganglionar, mejor pronóstico. No Hodgkin: sin Reed-Sternberg, múltiples grupos, frecuente extraganglionar, diseminación no contigua, peor pronóstico. Rye: predominio linfocítico, esclerosis nodular (la más frecuente), celularidad mixta y depleción linfocítica.' },
  ],
};

/* ───────────── 3.10 Tiroides ───────────── */
const tiroides: Tema = {
  id: 'tiroides',
  era: 3,
  num: '3.10',
  titulo: 'Tiroides: carcinoma papilar',
  sistema: 'Linfomas y tiroides',
  resumen: 'El carcinoma papilar: el cáncer de tiroides más frecuente y de mejor pronóstico; el diagnóstico es por los NÚCLEOS.',
  ojo: ['Repaso de Ortiz (tema endocrino): carcinoma papilar (macro + micro con «Anita la huerfanita»).', 'Final 2018: Hashimoto, Riedel, bocio, hiper e hipotiroidismo, ca: clasificación y frecuencia.'],
  mapa: {
    label: 'CARCINOMA PAPILAR DE TIROIDES', nota: 'el + común · mujeres · radiación · mejor pronóstico',
    hijos: [
      { label: 'Macro', tono: 'oro', nota: 'lesión bien delimitada con papilas en el medio' },
      {
        label: 'Micro: LAS CLAVES DEL NÚCLEO', tono: 'lila', enf: 'ca-papilar',
        hijos: [
          { label: 'Núcleos claros «en vidrio esmerilado»', nota: '«ojos de Anita la huerfanita»' },
          { label: 'Surcos «en grano de café» + pseudoinclusiones' },
          { label: 'Cuerpos de psamoma' },
        ],
      },
      { label: 'Disemina por vía LINFÁTICA', tono: 'rosa', nota: 'ganglios cervicales' },
      { label: 'Otros carcinomas', tono: 'gris', nota: 'folicular (vía hematógena), medular (células C, calcitonina), anaplásico (el peor)' },
    ],
  },
  entender: [
    {
      titulo: 'Para entenderlo',
      texto: 'La tiroides está formada por **folículos** (células foliculares que fabrican T3/T4 alrededor de coloide) y **células C** (calcitonina).\n\nDe las **foliculares** salen: el **papilar** (el más frecuente, ~80%; factor de riesgo: **radiación** en la infancia; mujeres jóvenes), el **folicular** (invade la cápsula y los vasos → **vía hematógena**, hueso y pulmón) y el **anaplásico** (ancianos, el de **peor pronóstico**). De las **células C** sale el **medular** (calcitonina, amiloide, MEN 2).\n\nEl papilar se diagnostica por los **núcleos**, aunque no haya papilas: **claros, vacíos** («vidrio esmerilado», «**Anita la huerfanita**» por sus ojos sin pupila), con **surcos** («grano de café») y **pseudoinclusiones**; además **cuerpos de psamoma** (calcificaciones laminadas). Disemina por **vía linfática** a los ganglios cervicales (a veces se presenta como un ganglio palpable), pero igual tiene **excelente pronóstico**.',
      img: im('NEO/s086_2', 'esquema', '«Anita la huerfanita»: los ojos vacíos = núcleos claros'),
    },
  ],
  enfs: [
    {
      id: 'ca-papilar', nombre: 'Carcinoma papilar de tiroides', alias: ['carcinoma papilar', 'cancer papilar de tiroides', 'papilar de tiroides'], organo: 'Tiroides', origen: 'Neoplasia maligna de células foliculares, la más frecuente de la tiroides.',
      macro: 'Lesión bien delimitada (o infiltrante), blanquecina, con PAPILAS en el medio, separada del parénquima, a veces quística o calcificada.',
      micro: 'Papilas con eje fibrovascular revestidas por epitelio cilíndrico, sin cápsula propia; NÚCLEOS CLAROS en vidrio esmerilado («ojos de Anita la huerfanita»), superpuestos, con SURCOS en grano de café y PSEUDOINCLUSIONES; cuerpos de PSAMOMA.',
      clave: 'Los núcleos: claros + surcos + pseudoinclusiones (+ psamomas).',
      teoria: 'Mujeres, radiación. Metástasis linfática (ganglios cervicales). Mejor pronóstico. Final 29: «el cáncer de mejor pronóstico de la tiroides = papilar».',
      respuesta: 'Macro: nódulo tiroideo bien delimitado con formaciones papilares en su interior. Micro: papilas con eje fibrovascular revestidas por células con núcleos claros en vidrio esmerilado, superpuestos, con surcos y pseudoinclusiones, y cuerpos de psamoma. Dx: carcinoma papilar de tiroides.',
      imgs: [im('R3/p09_1', 'macro', 'Carcinoma papilar de tiroides: lesión con papilas'), im('R3/p09_2', 'micro', 'Carcinoma papilar: papilas y núcleos claros (Anita la huerfanita)', { marcas: [{t: 'circ', x: 52, y: 45, r: 12, txt: 'papila', ly: 24}] })],
    },
  ],
  cuadros: [
    {
      titulo: 'Carcinomas de tiroides',
      cols: ['Tipo', 'Origen', 'Dato clave', 'Diseminación / pronóstico'],
      filas: [
        ['Papilar', 'Folicular', 'Núcleos claros, surcos, psamomas', 'Linfática; el MEJOR pronóstico'],
        ['Folicular', 'Folicular', 'Invasión de cápsula y vasos', 'Hematógena (hueso, pulmón)'],
        ['Medular', 'Células C', 'Calcitonina, amiloide, MEN 2', 'Intermedio'],
        ['Anaplásico', 'Folicular', 'Ancianos, indiferenciado', 'El PEOR'],
      ],
    },
  ],
  preguntas: [
    { id: 'ti-f29', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 29`, enunciado: 'Mujer de 44 años con nódulos tiroideos y ganglio cervical palpable; PAAF con células atípicas. ¿Cuál es el cáncer de tiroides de mejor pronóstico?', opciones: ['Carcinoma papilar', 'Carcinoma indiferenciado', 'Carcinoma adenoide quístico', 'Carcinoma medular', 'Carcinoma folicular'], correcta: 0, explica: 'El papilar es el más frecuente y de mejor pronóstico, aunque dé ganglios.' },
    { id: 'ti-f89', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 89`, enunciado: 'Mujer de 58 años con tumoración paratraqueal derecha y litiasis renal recurrente. ¿Qué lesión endocrina produjo los cálculos?', opciones: ['Hiperplasia nodular (adenoma) de paratiroides', 'Bocio nodular tirotóxico', 'Bocio multinodular', 'Carcinoma medular', 'Carcinoma papilar'], correcta: 0, explica: 'Hiperparatiroidismo primario → hipercalcemia → litiasis.' },
    { id: 'ti-f21', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 21`, enunciado: '¿Qué laboratorio debe indicarse en el posoperatorio inmediato de una tiroidectomía?', opciones: ['Calcio', 'Calcitonina', 'PTH', 'Ac antitiroglobulina', 'TSH'], correcta: 0, explica: 'Riesgo de hipocalcemia por lesión o extirpación de las paratiroides.' },
    { id: 'ti-d1', tipo: 'dev', origen: 'ortiz', fuente: 'PATO - REPASO (ERA 3) · pág. 9', enunciado: 'Describí la micro del carcinoma papilar de tiroides.', explica: 'Lámina del repaso.', modelo: 'Papilas con eje fibrovascular revestidas por epitelio cilíndrico; núcleos claros en vidrio esmerilado («Anita la huerfanita»), superpuestos, con surcos en grano de café y pseudoinclusiones; cuerpos de psamoma. Sin cápsula propia; disemina por vía linfática a los ganglios cervicales.' },
  ],
};

/* ───────────── 3.11 Complementarios de ERA 3 ───────────── */
const complementos3: Tema = {
  id: 'complementos3',
  era: 3,
  num: '3.11',
  titulo: 'Complementarios: mola, hueso, otros endocrinos y SNC',
  sistema: 'Teoría de finales',
  resumen: 'Lo que los finales preguntan de ERA 3 fuera de tu temario de láminas: mola hidatiforme, embarazo ectópico, osteosarcoma, osteomielitis, hipófisis y tumores del SNC.',
  sinOrtiz: true,
  ojo: ['Fuera del repaso de Ortiz de ERA 3 y de tu temario manuscrito, pero aparece en el temario 2018 y en los finales recopilados. Ortiz tiene PowerPoints de óseo y partes blandas: solo lo que se pregunta. Prioridad BAJA (día 08/12).'],
  mapa: {
    label: 'COMPLEMENTARIOS ERA 3', hijos: [
      { label: 'Embarazo', tono: 'rosa', nota: 'mola (racimo de uvas, hCG, coriocarcinoma) · ectópico (ampular)' },
      { label: 'Hueso', tono: 'oro', nota: 'osteosarcoma (rayos de sol, Codman) · Ewing · osteomielitis · osteodistrofia renal' },
      { label: 'Endocrino', tono: 'verde', nota: 'prolactinoma · Hashimoto · bocio · paratiroides' },
      { label: 'SNC', tono: 'lila', nota: 'gliomas · Alzheimer (demencia + frecuente)' },
    ],
  },
  entender: [
    {
      titulo: 'Enfermedad trofoblástica y embarazo ectópico',
      texto: '**Mola hidatiforme**: vellosidades coriales hidrópicas «en **racimo de uvas**», útero grande para la edad gestacional, ecografía «en tormenta de nieve», **β-hCG muy elevada**. **Completa** (46XX paterno, sin feto) → mayor riesgo de **coriocarcinoma**; **parcial** (triploide, con partes fetales). Control con β-hCG seriada.\n\n**Embarazo ectópico**: localización más común: **trompa, porción ampular**; rotura → hemoperitoneo / **hematosálpinx** → abdomen agudo con sangrado.',
    },
    {
      titulo: 'Hueso',
      texto: '**Osteosarcoma**: el tumor óseo maligno primario más frecuente; adolescentes; **metáfisis** de fémur distal / tibia proximal; Rx: «**rayos de sol**» y **triángulo de Codman**; micro: células malignas que forman **osteoide**. Metástasis pulmonares.\n\n**Sarcoma de Ewing**: niños; diáfisis; células pequeñas redondas azules; Rx «en capas de cebolla»; t(11;22).\n\n**Osteomielitis**: infección del hueso, *S. aureus* (más frecuente); niños: hematógena en metáfisis; secuestro (hueso necrótico) e involucro.\n\n**Osteodistrofia renal**: en la IRC (hiperparatiroidismo secundario): quistes y fracturas patológicas.',
    },
    {
      titulo: 'Endocrino y SNC',
      texto: '**Hipófisis**: el adenoma más frecuente es el **prolactinoma**.\n\n**Tiroides**: **Hashimoto** (tiroiditis autoinmune, causa más frecuente de hipotiroidismo; infiltrado linfoide con centros germinales y células de Hürthle); **Riedel** (fibrosis que se extiende fuera de la glándula); **bocio** (aumento de tamaño, difuso o multinodular).\n\n**Paratiroides**: el **adenoma** causa hiperparatiroidismo primario → hipercalcemia, **litiasis renal**, osteítis fibrosa.\n\n**SNC**: los tumores primarios más frecuentes del adulto son los **gliomas** (glioblastoma); en niños, tumores de **fosa posterior** (meduloblastoma, astrocitoma pilocítico). Demencia orgánica más frecuente: **Alzheimer**.',
    },
  ],
  enfs: [],
  preguntas: [
    { id: 'c3-f97', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 87 / 97`, enunciado: 'Mujer en el primer trimestre: ecografía sin feto, aspecto «nevado»; el legrado muestra vellosidades en racimo de uvas. Diagnóstico y riesgo:', opciones: ['Mola completa y adenocarcinoma de endometrio', 'Mola parcial y adenocarcinoma', 'Mola parcial y coriocarcinoma', 'Mola completa y coriocarcinoma', 'Mola parcial y disgerminoma'], correcta: 3, explica: 'Sin feto = mola completa; riesgo de coriocarcinoma (seguimiento con β-hCG).' },
    { id: 'c3-f19', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 19`, enunciado: 'La ubicación topográfica más común del embarazo ectópico es:', opciones: ['Cuello uterino', 'Ampular', 'Tercio externo de trompas', 'Intersticial', 'Ovárico'], correcta: 1, explica: 'Porción ampular de la trompa.' },
    { id: 'c3-f94', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 94`, enunciado: 'Adolescente con masa de 5 cm en la metáfisis distal del fémur, imagen en «rayos de sol» y triángulo de Codman; biopsia con osteoblastos malignos que forman osteoide. Diagnóstico:', opciones: ['Sarcoma de Ewing', 'Osteosarcoma', 'Osteocondroma', 'Tumor de células gigantes', 'Osteoblastoma'], correcta: 1, explica: 'Formación de osteoide por células malignas = osteosarcoma.' },
    { id: 'c3-f142', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 142`, enunciado: 'Hombre de 55 años en diálisis por IRC con dolor en el muslo; Rx con lesiones quísticas y fracturas patológicas en el fémur. Diagnóstico:', opciones: ['Osteoma osteoide', 'Osteoporosis', 'Osteodistrofia renal', 'Osteomielitis crónica', 'Enfermedad de Marble'], correcta: 2, explica: 'IRC → hiperparatiroidismo secundario → osteodistrofia renal.' },
    { id: 'c3-f73', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 18 / 73`, enunciado: '¿Cuál es el adenoma de hipófisis estadísticamente más frecuente?', opciones: ['Somatotrofinoma', 'Craneofaringioma', 'Prolactinoma', 'Corticotrofinoma', 'Gonadotrofinoma'], correcta: 2, explica: 'Prolactinoma.' },
    { id: 'c3-f71', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 71`, enunciado: '¿Cuál es la causa más común de demencia orgánica?', opciones: ['Alzheimer', 'Bayle', 'Huntington', 'Parkinson', 'Pick'], correcta: 0, explica: 'Enfermedad de Alzheimer.' },
    { id: 'c3-f55', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 55 / 137`, enunciado: 'Mujer de 22 años con dolor abdominal agudo y sangrado vaginal; la laparotomía muestra la trompa derecha agrandada con hemorragia y rotura. Causa:', opciones: ['Adenocarcinoma tubárico', 'Embarazo ectópico', 'Coriocarcinoma', 'Torsión con infarto hemorrágico', 'Infarto tubárico'], correcta: 1, explica: 'Rotura tubaria por embarazo ectópico.' },
  ],
};

export const ERA3: Era = {
  n: 3,
  titulo: 'Tercera ERA',
  sub: 'Genital femenino y mama, genital masculino, piel, linfomas y tiroides',
  mapa: {
    label: 'PATOLOGÍA ESPECIAL II (ERA 3)',
    hijos: [
      { label: 'Genital femenino y mama', tono: 'rosa', hijos: [{ label: 'Cuello y VPH: condiloma → SIL/CIN → carcinoma' }, { label: 'Útero: leiomioma, adenomiosis, endometrioide' }, { label: 'Ovario: cistoadenoma → borderline → cistoadenocarcinoma; teratoma' }, { label: 'Mama: mastitis, ca inflamatorio, Paget' }] },
      { label: 'Genital masculino', tono: 'azul', hijos: [{ label: 'Pene: condiloma, Bowen / Queyrat, carcinoma' }, { label: 'Próstata: HBP vs. adenocarcinoma (Gleason)' }, { label: 'Testículo: seminoma, teratoma' }] },
      { label: 'Piel', tono: 'lila', hijos: [{ label: 'Melanocito: nevo, melanoma' }, { label: 'Queratinocito: verruga, basocelular, escamoso/Bowen' }] },
      { label: 'Linfomas y tiroides', tono: 'verde', hijos: [{ label: 'Hodgkin esclerosis nodular' }, { label: 'Burkitt' }, { label: 'Carcinoma papilar de tiroides' }] },
    ],
  },
  temas: [cuello, utero, ovario, mama, pene, prostata, testiculo, piel, linfomas, tiroides, complementos3],
};
