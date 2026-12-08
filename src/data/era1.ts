import type { Era, Tema } from './tipos';
import { im } from './im';

const F = 'Final recopilado (FINAL DE PATOLOGIA nuevo)';

/* ───────────── 1. Injuria celular y fenómenos adaptativos ───────────── */
const injuria: Tema = {
  id: 'injuria',
  era: 1,
  num: '1.1',
  titulo: 'Injuria celular y fenómenos adaptativos',
  sistema: 'Lesión celular',
  resumen: 'Cómo responde la célula al estrés: se adapta (hipertrofia, hiperplasia, atrofia, metaplasia), se lesiona de forma reversible o muere (necrosis / apoptosis).',
  ojo: ['Repaso de Ortiz: «Describir cada uno de los fenómenos adaptativos» con 4 esquemas (A, B, C, D).', 'Final 2018: injuria celular; hipertrofia, hiperplasia, atrofia, metaplasia; apoptosis.'],
  mapa: {
    label: 'Célula frente a una noxa',
    hijos: [
      {
        label: 'Se ADAPTA', tono: 'azul', nota: 'cambia tamaño, número o tipo',
        hijos: [
          { label: 'Hipertrofia', enf: 'hipertrofia', nota: '↑ TAMAÑO celular' },
          { label: 'Hiperplasia', enf: 'hiperplasia', nota: '↑ NÚMERO de células' },
          { label: 'Atrofia', enf: 'atrofia', nota: '↓ tamaño y función' },
          { label: 'Metaplasia', enf: 'metaplasia', nota: 'un epitelio maduro → OTRO' },
        ],
      },
      { label: 'Lesión REVERSIBLE', tono: 'oro', nota: 'tumefacción celular (degeneración hidrópica) · cambio graso' },
      {
        label: 'Lesión IRREVERSIBLE', tono: 'rosa', nota: 'muerte celular',
        hijos: [
          { label: 'Necrosis', nota: 'patológica, inflamación (tema 1.2)' },
          { label: 'Apoptosis', nota: 'programada, SIN inflamación' },
        ],
      },
    ],
  },
  entender: [
    {
      titulo: 'Para entenderlo',
      texto: 'Toda célula vive en **homeostasis**. Cuando aparece un estímulo (más trabajo, menos irrigación, una irritación crónica) tiene tres caminos:\n\n- **Adaptarse**: cambia su tamaño, su número o su tipo para sobrevivir.\n- **Lesionarse de forma reversible**: si la noxa cesa, vuelve a la normalidad.\n- **Morir**: si la noxa es intensa o persiste → **necrosis** (o apoptosis).\n\nLas adaptaciones son **reversibles**: cuando cesa el estímulo, el tejido vuelve a su estado previo.',
    },
    {
      titulo: 'Las 4 adaptaciones en una frase',
      texto: '- **Hipertrofia**: cada célula se hace más grande (más proteínas y miofilamentos). Típica de células que **no se dividen**: músculo cardíaco y esquelético. Ej.: corazón en HTA, útero grávido.\n- **Hiperplasia**: aumenta el **número** de células. Solo en tejidos que pueden dividirse. Ej.: endometrio por estrógenos, próstata (HBP).\n- **Atrofia**: la célula **disminuye su tamaño** y su función (menos uso, menos irrigación, menos nutrición o estímulo hormonal, vejez). Ej.: atrofia cerebral senil.\n- **Metaplasia**: un tipo celular maduro es **reemplazado por otro** más resistente. Ej.: bronquio del fumador (cilíndrico → escamoso); esófago de Barrett (escamoso → cilíndrico).',
      img: im('R1/s002_1', 'esquema', 'Esquema de hipertrofia (repaso de Ortiz)'),
    },
    {
      titulo: 'Lesión reversible vs. irreversible',
      texto: '**Reversible**: tumefacción celular (la célula se hincha porque falla la bomba Na⁺/K⁺ → entra agua = **degeneración hidrópica**) y **cambio graso** (vacuolas de lípidos).\n\n**Irreversible** (punto de no retorno): daño de membranas (plasmática y lisosomal) e incapacidad de recuperar la función mitocondrial → **necrosis**.\n\n**Apoptosis**: muerte **programada**, la célula se encoge, el núcleo se condensa y fragmenta (cuerpos apoptóticos) y **no hay inflamación**.',
    },
  ],
  enfs: [
    {
      id: 'hipertrofia', nombre: 'Hipertrofia', organo: 'Corazón / útero', origen: 'Aumento del TAMAÑO de las células (sin aumento del número).',
      macro: 'Órgano aumentado de tamaño y peso. Corazón: pared del ventrículo izquierdo engrosada (hipertrofia concéntrica) con luz reducida.',
      micro: 'Miocitos más grandes, con núcleos grandes e hipercromáticos («en vagón»), sin aumento del número de células.',
      clave: 'Células MÁS GRANDES, no más células. En corazón por sobrecarga de presión (HTA, estenosis aórtica).',
      teoria: 'Fisiológica (útero grávido, músculo del deportista) o patológica (corazón en HTA). Concéntrica = sobrecarga de presión; excéntrica = sobrecarga de volumen (hipertrofia + dilatación).',
      respuesta: 'Macro: corazón aumentado de tamaño, con pared del VI engrosada y cavidad reducida. Micro: miocitos aumentados de tamaño con núcleos grandes e hipercromáticos. Dx: hipertrofia miocárdica (concéntrica, por sobrecarga de presión, ej. HTA).',
      imgs: [
        im('R1/s003_1', 'macro', 'Cortes transversales de corazón: hipertrofia del ventrículo izquierdo', { seVe: 'Comparación de cortes transversales: pared del VI engrosada; en el último corte, además, dilatación de la cavidad.' }),
        im('R1/s004_1', 'micro', 'Miocardio normal (izq.) vs. hipertrófico (der.)'),
        im('R1/s006_1', 'macro', 'Hipertrofia uterina fisiológica durante la gestación (macro y micro)'),
      ],
      confunde: ['hiperplasia'],
    },
    {
      id: 'hiperplasia', nombre: 'Hiperplasia', organo: 'Endometrio / próstata', origen: 'Aumento del NÚMERO de células por proliferación.',
      macro: 'Órgano aumentado de tamaño. Ej.: próstata nodular (HBP), endometrio engrosado.',
      micro: 'Mayor cantidad de células de aspecto normal, sin atipias.',
      clave: 'MÁS células normales (solo en tejidos que pueden dividirse).',
      teoria: 'Fisiológica (hormonal: mama en la pubertad; compensadora: hígado tras hepatectomía) o patológica (exceso de estrógenos → hiperplasia de endometrio; andrógenos → HBP). La hiperplasia patológica puede ser terreno para un cáncer (endometrio).',
      respuesta: 'Aumento del número de células de un tejido, sin atipias, por un estímulo hormonal o compensador; reversible si cesa el estímulo.',
      imgs: [im('R1/s002_3', 'esquema', 'Esquema: hiperplasia (más células)')],
      confunde: ['hipertrofia'],
    },
    {
      id: 'atrofia', nombre: 'Atrofia', organo: 'Cerebro', origen: 'Disminución del tamaño y la función de las células.',
      macro: 'Órgano pequeño. Cerebro: circunvoluciones adelgazadas y surcos ensanchados.',
      micro: 'Células más pequeñas, menos organelas; puede haber pigmento lipofuscina.',
      clave: 'Órgano chico con surcos amplios (cerebro senil).',
      teoria: 'Causas: menor uso, denervación, menor irrigación (isquemia), nutrición insuficiente, pérdida del estímulo hormonal, envejecimiento.',
      respuesta: 'Macro: encéfalo de tamaño disminuido, circunvoluciones adelgazadas y surcos ensanchados. Dx: atrofia cerebral (senil / isquémica).',
      imgs: [
        im('R1/s007_1', 'macro', 'Encéfalo normal (izq.) y con atrofia (der.)'),
        im('R1/s002_2', 'esquema', 'Esquema: atrofia'),
      ],
    },
    {
      id: 'metaplasia', nombre: 'Metaplasia', organo: 'Bronquio / esófago', origen: 'Un tipo celular maduro es reemplazado por otro.',
      micro: 'Bronquio: el epitelio cilíndrico ciliado es reemplazado por epitelio escamoso estratificado (metaplasia escamosa). Esófago de Barrett: el epitelio escamoso es reemplazado por epitelio cilíndrico con glándulas (metaplasia glandular/intestinal).',
      clave: 'Epitelio «equivocado» para el lugar, pero de aspecto maduro (sin atipia).',
      teoria: 'Es una adaptación ante irritación crónica (tabaco, reflujo). Puede evolucionar a displasia y carcinoma: escamosa → carcinoma epidermoide; Barrett → adenocarcinoma.',
      respuesta: 'Micro: sustitución del epitelio cilíndrico ciliado bronquial por epitelio escamoso estratificado maduro, sin atipias. Dx: metaplasia escamosa (por irritación crónica, ej. tabaco).',
      imgs: [
        im('R1/s005_1', 'micro', 'Metaplasia escamosa del epitelio cilíndrico (esquema + micro)'),
        im('R1/s005_2', 'micro', 'Unión de epitelio escamoso con epitelio glandular (metaplasia cilíndrica tipo Barrett)'),
        im('R1/s002_4', 'esquema', 'Esquema: metaplasia'),
      ],
    },
  ],
  cuadros: [
    {
      titulo: 'Fenómenos adaptativos',
      cols: ['Adaptación', 'Qué cambia', 'Ejemplo', 'Se ve'],
      filas: [
        ['Hipertrofia', '↑ tamaño celular', 'Corazón en HTA, útero grávido', 'Células grandes, núcleos «en vagón»'],
        ['Hiperplasia', '↑ número de células', 'Endometrio (estrógenos), HBP', 'Más células normales'],
        ['Atrofia', '↓ tamaño y función', 'Cerebro senil', 'Órgano pequeño, surcos amplios'],
        ['Metaplasia', 'Cambio de un epitelio maduro por otro', 'Bronquio del fumador, Barrett', 'Epitelio distinto al habitual, sin atipia'],
      ],
    },
    {
      titulo: 'Necrosis vs. apoptosis',
      cols: ['', 'Necrosis', 'Apoptosis'],
      filas: [
        ['Causa', 'Siempre patológica (isquemia, toxinas, infección)', 'Fisiológica o patológica (programada)'],
        ['Célula', 'Se hincha y se rompe', 'Se encoge; cuerpos apoptóticos'],
        ['Núcleo', 'Picnosis → cariorrexis → cariólisis', 'Condensación y fragmentación'],
        ['Inflamación', 'SÍ', 'NO'],
      ],
    },
  ],
  preguntas: [
    { id: 'inj-1', tipo: 'mc', origen: 'nueva', enunciado: 'El reemplazo del epitelio cilíndrico ciliado bronquial por epitelio escamoso en un fumador corresponde a:', opciones: ['Hiperplasia', 'Displasia', 'Metaplasia', 'Hipertrofia'], correcta: 2, explica: 'Metaplasia: un epitelio maduro es reemplazado por otro más resistente. No hay atipia (eso sería displasia).' },
    { id: 'inj-2', tipo: 'mc', origen: 'nueva', enunciado: 'El aumento del tamaño del miocardio por HTA, sin aumento del número de células, es:', opciones: ['Hiperplasia', 'Hipertrofia concéntrica', 'Hipertrofia excéntrica', 'Metaplasia'], correcta: 1, explica: 'Los cardiomiocitos no se dividen: crecen en tamaño. La sobrecarga de presión (HTA) da hipertrofia concéntrica.' },
    { id: 'inj-3', tipo: 'mc', origen: 'nueva', enunciado: '¿Qué diferencia principal tiene la apoptosis respecto de la necrosis?', opciones: ['Siempre es patológica', 'No genera inflamación', 'La célula se hincha y estalla', 'Afecta a grandes áreas de tejido'], correcta: 1, explica: 'La apoptosis es muerte programada, con cuerpos apoptóticos que se fagocitan sin reacción inflamatoria.' },
    { id: 'inj-d1', tipo: 'dev', origen: 'ortiz', fuente: 'Repaso 1ª ERA 2026 · diap. 2', enunciado: 'Describí cada uno de los fenómenos adaptativos.', explica: 'Pregunta textual del repaso de la profe.', modelo: 'Hipertrofia: aumento del tamaño celular sin aumento del número (corazón en HTA, útero grávido). Hiperplasia: aumento del número de células (endometrio por estrógenos, HBP). Atrofia: disminución del tamaño y la función celular (desuso, isquemia, vejez; atrofia cerebral). Metaplasia: reemplazo de un tipo celular maduro por otro más resistente (bronquio del fumador, esófago de Barrett). Todas son reversibles si cesa el estímulo.' },
  ],
};

/* ───────────── 2. Necrosis ───────────── */
const necrosis: Tema = {
  id: 'necrosis',
  era: 1,
  num: '1.2',
  titulo: 'Necrosis',
  sistema: 'Lesión celular',
  resumen: 'Muerte celular patológica: según la causa y el tejido se ve como coagulativa, licuefactiva, caseosa, grasa o fibrinoide.',
  ojo: ['Repaso de Ortiz: «¿Cómo definirías la necrosis? ¿Cómo se clasifica? ¿Lográs identificar cada una? Describí macro y micro explicando el porqué».', 'Ortiz: «Como vimos TBC en los tipos de necrosis, también pueden estar esas imágenes en el examen».'],
  mapa: {
    label: 'NECROSIS', nota: 'muerte celular patológica + inflamación',
    hijos: [
      { label: 'Coagulativa', enf: 'nec-coagulativa', tono: 'rosa', nota: 'ISQUEMIA en órgano sólido · «ciudad fantasma»' },
      { label: 'Licuefactiva', enf: 'nec-licuefactiva', tono: 'oro', nota: 'bacterias (pus) o CEREBRO · se vuelve líquida' },
      { label: 'Caseosa', enf: 'nec-caseosa', tono: 'lila', nota: 'TBC · «queso», granuloma' },
      { label: 'Grasa', enf: 'nec-grasa', tono: 'verde', nota: 'pancreatitis · «manchas de tiza»' },
      { label: 'Fibrinoide', enf: 'nec-fibrinoide', tono: 'azul', nota: 'vasos · autoinmunes / HTA maligna' },
    ],
  },
  entender: [
    {
      titulo: 'Para entenderlo',
      texto: 'La **necrosis** es la muerte celular que se refleja en el tejido de manera distinta **según la causa y el tejido afectado**. Siempre es patológica y genera **inflamación** (llegan neutrófilos).\n\nCuando la célula muere pasan dos cosas a la vez: sus **proteínas se desnaturalizan** (coagulan) y sus **enzimas la digieren** (lisis). Lo que predomine define el tipo:\n\n- Predomina la desnaturalización → **coagulativa** (se conserva la arquitectura).\n- Predomina la digestión → **licuefactiva** (el tejido se vuelve líquido).',
    },
    {
      titulo: 'Los cambios del núcleo',
      texto: 'Al microscopio la muerte celular se reconoce por el **núcleo**:\n\n- **Picnosis**: núcleo pequeño y muy oscuro (retraído).\n- **Cariorrexis**: núcleo fragmentado.\n- **Cariólisis**: el núcleo se disuelve y desaparece.\n\nEl citoplasma se vuelve más **eosinófilo** (rosado) porque pierde ARN y sus proteínas se desnaturalizan.',
    },
    {
      titulo: '¿Por qué cada tipo se ve así?',
      texto: '- **Coagulativa**: la isquemia también destruye las enzimas → el tejido muerto conserva el contorno («ciudad fantasma»). Órganos sólidos: corazón, riñón, bazo.\n- **Licuefactiva**: las enzimas de los neutrófilos (absceso) o la riqueza en lípidos del **cerebro** licúan el tejido.\n- **Caseosa**: TBC; mezcla de coagulación y lisis rodeada de granuloma; macro blanca, friable, como **queso**.\n- **Grasa**: las **lipasas** del páncreas liberan ácidos grasos que se unen al **calcio** (saponificación) → manchas blancas «de tiza».\n- **Fibrinoide**: daño inmunológico de la pared vascular; depósito rosado brillante tipo fibrina.',
      img: im('R1b/s001_1', 'macro', 'Infarto renal: necrosis coagulativa en cuña', { marcas: [{t: 'circ', x: 68, y: 70, r: 13, txt: 'infarto en cuña'}] }),
    },
  ],
  enfs: [
    {
      id: 'nec-coagulativa', nombre: 'Necrosis coagulativa', alias: ['infarto blanco', 'infarto renal', 'infarto de miocardio'], organo: 'Riñón / corazón / bazo', origen: 'Isquemia en órganos sólidos: se desnaturalizan las proteínas.',
      macro: 'Infarto renal: lesión blanquecina-amarillenta en forma de CUÑA, con base hacia la cápsula, bien delimitada, firme («infarto blanco»).',
      micro: 'Se conserva la arquitectura (túbulos y glomérulos / fibras), pero las células están acidófilas y SIN núcleo; infiltrado de PMN en la periferia → «ciudad fantasma».',
      clave: 'Arquitectura conservada sin núcleos = «ciudad fantasma». Causa: isquemia. La forma más frecuente.',
      teoria: 'Típica del infarto en órganos sólidos (corazón, riñón, bazo). Excepción: el infarto cerebral es licuefactivo.',
      respuesta: 'Macro: riñón con lesión blanco-amarillenta en forma de cuña, base subcapsular, bordes netos. Micro: se conservan los contornos de túbulos y glomérulos, células eosinófilas sin núcleo, infiltrado de PMN («ciudad fantasma»). Dx: necrosis coagulativa (infarto renal blanco por isquemia).',
      imgs: [
        im('R1b/s001_1', 'macro', 'Infarto renal: lesión blanco-amarillenta en cuña', { marcas: [{t: 'circ', x: 68, y: 70, r: 13, txt: 'infarto en cuña'}], seVe: 'Corte de riñón con área pálida en cuña de base subcapsular.' }),
        im('R1b/s001_2', 'micro', 'Necrosis coagulativa: área pálida eosinófila (fantasma) rodeada de tejido vital'),
        im('R1/s013_1', 'macro', 'Infarto renal blanco en cuña (corte longitudinal)', { marcas: [{t: 'circ', x: 40, y: 38, r: 9, txt: 'cuña pálida', ly: 12}] }),
        im('R1/s013_2', 'micro', 'Infarto: zona de necrosis coagulativa (círculo) con borde inflamatorio'),
        im('R1/s011_1', 'macro', 'Corazón: infarto de miocardio (círculo)'),
        im('R1/s011_2', 'micro', 'Miocardio con necrosis coagulativa: fibras eosinófilas sin núcleos'),
        im('R1b/s002_1', 'macro', 'Infarto esplénico (macro) y micro de necrosis coagulativa'),
        im('R1/s014_2', 'macro', 'Pulmón: infarto hemorrágico en cuña subpleural (círculo)'),
        im('R1/s014_1', 'macro', 'Pulmón: infartos hemorrágicos (rojo oscuro) subpleurales'),
        im('R1/s015_2', 'micro', 'Infarto pulmonar: alvéolos necróticos con hemorragia (comparar con pulmón normal)'),
        im('R1/s015_1', 'micro', 'Pulmón normal (para comparar)'),
      ],
      confunde: ['nec-licuefactiva', 'nec-caseosa'],
    },
    {
      id: 'nec-licuefactiva', nombre: 'Necrosis licuefactiva (colicuativa)', alias: ['licuefactiva', 'colicuativa', 'absceso', 'infarto cerebral'], organo: 'Pulmón (absceso) / cerebro', origen: 'Digestión enzimática: bacterias piógenas (pus) o isquemia del sistema nervioso central.',
      macro: 'Absceso: cavidad con contenido líquido purulento, amarillento-cremoso. Cerebro: área reblandecida que termina en una cavidad (quiste).',
      micro: 'Pérdida total de la arquitectura; masa de neutrófilos y restos necróticos (pus). En cerebro: macrófagos espumosos (células de Gitter) que fagocitan la mielina.',
      clave: 'El tejido se vuelve LÍQUIDO: pus / cavidad. Cerebro → siempre licuefactiva.',
      teoria: 'Infecciones purulentas (abscesos, pielonefritis aguda) e infarto cerebral. Final: «la necrosis licuefactiva se observa en infecciones purulentas»; «absceso pulmonar → necrosis licuefactiva».',
      respuesta: 'Macro: pulmón con cavidad de contenido purulento, bordes irregulares. Micro: pérdida de la arquitectura, abundantes neutrófilos y detritus (pus). Dx: necrosis licuefactiva (absceso pulmonar por bacterias piógenas).',
      imgs: [
        im('R1/s009_1', 'macro', 'Pulmón con absceso: cavidad con material necrótico', { marcas: [{t: 'circ', x: 33, y: 22, r: 11, txt: 'absceso', ly: 6}] }),
        im('R1/s009_2', 'micro', 'Absceso: masa de neutrófilos (círculo verde) que borra la arquitectura'),
        im('R1/s009_3', 'micro', 'Pus: neutrófilos y detritus'),
        im('R1/s010_1', 'macro', 'Encéfalo: infarto antiguo con cavitación (necrosis licuefactiva)', { marcas: [{t: 'circ', x: 22, y: 32, r: 9, txt: 'infarto reblandecido', lx: 40, ly: 9}] }),
        im('R1/s010_2', 'micro', 'Cerebro: necrosis licuefactiva con macrófagos'),
      ],
      confunde: ['nec-coagulativa', 'nec-caseosa'],
    },
    {
      id: 'nec-caseosa', nombre: 'Necrosis caseosa', alias: ['caseosa', 'tuberculosis', 'TBC'], organo: 'Pulmón / ganglio', origen: 'Tuberculosis: necrosis rodeada por un granuloma.',
      macro: 'Material blanco-amarillento, friable, grumoso, como QUESO (de ahí «caseosa»); nódulos múltiples o cavernas.',
      micro: 'Centro amorfo, eosinófilo y granular SIN contornos celulares (no hay «fantasmas»), rodeado de granuloma: macrófagos epitelioides, células gigantes de Langhans y linfocitos.',
      clave: 'Centro amorfo rosado + corona de granuloma. Macro «de queso». = TBC.',
      teoria: 'Es característica de la TBC (también en algunas micosis). Se diferencia de la coagulativa porque NO conserva la arquitectura.',
      respuesta: 'Macro: pulmón con múltiples nódulos blanco-amarillentos, friables, de aspecto caseoso. Micro: área central de necrosis amorfa eosinófila sin contornos celulares, rodeada por macrófagos epitelioides, células gigantes de Langhans y linfocitos (granuloma). Dx: necrosis caseosa (tuberculosis).',
      imgs: [
        im('R1/s016_1', 'macro', 'Pulmón con múltiples focos de necrosis caseosa (TBC)'),
        im('R1/s016_2', 'micro', 'Ganglio linfático con necrosis caseosa (panorámica)'),
        im('R1/s035_1', 'macro', 'Repaso: necrosis caseosa macro (puntos blanquecinos) y micro (granulomas)'),
      ],
      confunde: ['nec-coagulativa', 'nec-licuefactiva'],
    },
    {
      id: 'nec-grasa', nombre: 'Necrosis grasa (enzimática)', alias: ['esteatonecrosis', 'necrosis grasa', 'pancreatitis'], organo: 'Páncreas / tejido adiposo', origen: 'Pancreatitis aguda: las lipasas destruyen el tejido adiposo.',
      macro: 'Áreas blanquecinas, opacas, como «manchas de TIZA o yeso» en el tejido adiposo peripancreático (saponificación).',
      micro: 'Sombras de adipocitos necróticos, depósitos de calcio basófilos (azul-violeta) e infiltrado inflamatorio.',
      clave: 'Manchas «de tiza» = jabones de calcio (ácidos grasos + calcio).',
      teoria: 'Pancreatitis aguda. También necrosis grasa traumática de mama (no enzimática).',
      respuesta: 'Macro: páncreas y grasa peripancreática con focos blanquecinos opacos «en mancha de tiza». Micro: sombras de adipocitos necróticos, depósitos basófilos de calcio e infiltrado inflamatorio. Dx: necrosis grasa (pancreatitis aguda, saponificación).',
      imgs: [
        im('R1b/s010_1', 'macro', 'Páncreas con necrosis grasa: focos blanquecinos de saponificación'),
        im('R1b/s010_2', 'micro', 'Necrosis grasa: sombras de adipocitos y depósitos de calcio', { marcas: [{t: 'circ', x: 55, y: 75, r: 12, txt: 'sombras de adipocitos', ly: 52}] }),
      ],
    },
    {
      id: 'nec-fibrinoide', nombre: 'Necrosis fibrinoide', alias: ['fibrinoide'], organo: 'Pared de vasos', origen: 'Daño inmunológico de la pared vascular (complejos inmunes + fibrina).',
      micro: 'Pared del vaso con material rosado brillante, homogéneo, parecido a la fibrina.',
      clave: 'Material rosado brillante «tipo fibrina» en la pared vascular.',
      teoria: 'Vasculitis, enfermedades autoinmunes (LES), HTA maligna, cuerpos de Aschoff de la fiebre reumática. Final: «la sustancia fibrinoide es característica de enfermedades autoinmunes».',
      respuesta: 'Micro: pared vascular con depósito eosinófilo brillante, homogéneo (material fibrinoide) e infiltrado inflamatorio. Dx: necrosis fibrinoide (vasculitis / enfermedad autoinmune / HTA maligna).',
      imgs: [],
    },
  ],
  cuadros: [
    {
      titulo: 'Tipos de necrosis',
      cols: ['Tipo', 'Causa', 'Dónde', 'Macro', 'Micro'],
      filas: [
        ['Coagulativa', 'Isquemia', 'Corazón, riñón, bazo', 'Cuña pálida, firme', 'Arquitectura conservada sin núcleos («fantasma»)'],
        ['Licuefactiva', 'Bacterias / isquemia SNC', 'Abscesos, cerebro', 'Líquido, pus, cavidad', 'Neutrófilos y detritus; sin arquitectura'],
        ['Caseosa', 'TBC', 'Pulmón, ganglio', 'Blanca, friable, «queso»', 'Centro amorfo + granuloma (Langhans)'],
        ['Grasa', 'Lipasas', 'Páncreas, grasa', 'Manchas «de tiza»', 'Sombras de adipocitos + calcio'],
        ['Fibrinoide', 'Inmunológica', 'Vasos', '—', 'Material rosado brillante en la pared'],
      ],
    },
  ],
  preguntas: [
    { id: 'nec-f13', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 13`, enunciado: 'La necrosis licuefactiva se observa en:', opciones: ['Sífilis', 'Colagenopatías', 'Gangrena', 'Nervios periféricos', 'Infecciones purulentas'], correcta: 4, explica: 'Las enzimas de los neutrófilos licúan el tejido → absceso / pus.' },
    { id: 'nec-f74', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 74`, enunciado: 'Mujer de 59 años, alcohólica, con fiebre y aliento fétido, desarrolla neumonía y muere. En la autopsia hay un absceso pulmonar. ¿Qué espera encontrar en la histopatología?', opciones: ['Necrosis grasa', 'Necrosis coagulativa', 'Necrosis fibrinoide', 'Necrosis licuefactiva', 'Necrosis caseosa'], correcta: 3, explica: 'Absceso = necrosis licuefactiva (pus).' },
    { id: 'nec-f40', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 40`, enunciado: 'La sustancia fibrinoide es característica de:', opciones: ['Pancreatitis aguda', 'Enfermedades autoinmunes', 'Infarto cerebral', 'TBC', 'IAM'], correcta: 1, explica: 'La necrosis fibrinoide aparece en daño vascular inmunológico (vasculitis, LES).' },
    { id: 'nec-1', tipo: 'mc', origen: 'nueva', enunciado: 'Un infarto CEREBRAL produce necrosis:', opciones: ['Coagulativa', 'Licuefactiva', 'Caseosa', 'Grasa'], correcta: 1, explica: 'Es la excepción: en el SNC la isquemia produce necrosis licuefactiva (tejido rico en lípidos y enzimas).' },
    { id: 'nec-2', tipo: 'mc', origen: 'nueva', enunciado: '«Se conserva el contorno de túbulos y glomérulos pero las células no tienen núcleo». Esto describe:', opciones: ['Necrosis caseosa', 'Necrosis coagulativa', 'Apoptosis', 'Necrosis licuefactiva'], correcta: 1, explica: 'Imagen de «ciudad fantasma» típica de la necrosis coagulativa (infarto).' },
    { id: 'nec-d1', tipo: 'dev', origen: 'ortiz', fuente: 'Repaso 1ª ERA 2026 · diap. 8', enunciado: '¿Cómo definirías la necrosis? ¿Cómo se clasifica?', explica: 'Pregunta textual del repaso.', modelo: 'Necrosis: muerte celular patológica que se refleja en el tejido de manera distinta según la causa y el tejido afectado; produce inflamación. Tipos: coagulativa (isquemia en órganos sólidos, arquitectura conservada, «ciudad fantasma»), licuefactiva (infecciones purulentas y cerebro; el tejido se licúa), caseosa (TBC; material blanco «tipo queso» con granuloma), grasa (pancreatitis; manchas de tiza por saponificación) y fibrinoide (vasos, enfermedades autoinmunes).' },
  ],
};

/* ───────────── 3. Gangrena ───────────── */
const gangrena: Tema = {
  id: 'gangrena',
  era: 1,
  num: '1.3',
  titulo: 'Gangrena',
  sistema: 'Lesión celular',
  resumen: 'Necrosis de un segmento (generalmente un miembro) por isquemia: seca si no se infecta, húmeda si se suma infección.',
  ojo: ['Repaso de Ortiz: «¿Qué es gangrena? Hacé un cuadro comparativo en base a las imágenes».'],
  mapa: {
    label: 'GANGRENA', nota: 'necrosis isquémica de un segmento (miembros, intestino)',
    hijos: [
      { label: 'Seca', enf: 'gangrena-seca', tono: 'gris', nota: 'isquemia SIN infección · negra, momificada, límite neto' },
      { label: 'Húmeda', enf: 'gangrena-humeda', tono: 'oro', nota: 'isquemia + infección · edema, mal olor, límite difuso' },
      { label: 'Gaseosa', nota: 'Clostridium · crepitación, ampollas', tono: 'rosa' },
    ],
  },
  entender: [
    {
      titulo: 'Para entenderlo',
      texto: 'La **gangrena** no es un tipo nuevo de muerte celular: es **necrosis coagulativa por isquemia** de un segmento del cuerpo (dedos, pie, miembro, asa intestinal).\n\nLo que define si es **seca** o **húmeda** es lo que pasa con el retorno venoso y la infección:\n\n- **Seca**: se ocluye la arteria pero el retorno venoso y linfático es bueno → el tejido se **deshidrata** y se momifica. Predomina la necrosis **coagulativa**.\n- **Húmeda**: no hay buen retorno (várices, edema) y entran bacterias → se suma necrosis **licuefactiva** (isquémica + licuefactiva).',
    },
  ],
  enfs: [
    {
      id: 'gangrena-seca', nombre: 'Gangrena seca', alias: ['gangrena isquémica seca'], organo: 'Miembro (mano / pie)', origen: 'Oclusión arterial con buen retorno venoso y linfático, sin infección.',
      macro: 'Color negro o negruzco, límites bien definidos (surco de demarcación), aspecto momificado: piel seca y arrugada por deshidratación. Avance lento (crónico).',
      micro: 'Necrosis coagulativa (isquémica).',
      clave: 'NEGRA + seca + momificada + límite NETO.',
      teoria: 'Ej.: arteriopatía periférica (aterosclerosis, diabetes).',
      respuesta: 'Macro: segmento distal de miembro de color negro, seco y arrugado (momificado), con límite neto con el tejido sano. Dx: gangrena seca (necrosis isquémica sin sobreinfección).',
      imgs: [im('R1/s017_1', 'clinica', 'Mano con gangrena seca: negra, momificada')],
      confunde: ['gangrena-humeda'],
    },
    {
      id: 'gangrena-humeda', nombre: 'Gangrena húmeda', alias: ['gangrena humeda', 'gangrena intestinal'], organo: 'Pie / intestino', origen: 'Oclusión arterial sin buen retorno venoso o linfático + infección bacteriana.',
      macro: 'Color marrón-rojizo o verdoso, límites mal definidos, aspecto húmedo y blando por edema, maloliente (sobreinfección), avance rápido. Puede haber ampollas.',
      micro: 'Necrosis isquémica + licuefactiva (con abundantes neutrófilos y bacterias).',
      clave: 'Húmeda, edematosa, maloliente, límite DIFUSO, avance rápido.',
      teoria: 'Ej.: pie diabético infectado, infarto intestinal (asa negro-violácea). Si hay Clostridium → gangrena gaseosa (crepitación).',
      respuesta: 'Macro: pie con piel marrón-violácea, edematosa, con ampollas, límites mal definidos y aspecto húmedo. Dx: gangrena húmeda (necrosis isquémica con sobreinfección → componente licuefactivo).',
      imgs: [
        im('R1/s017_2', 'clinica', 'Pie con gangrena húmeda'),
        im('R1/s017_3', 'clinica', 'Gangrena con ampollas (círculo)'),
        im('R1/s012_1', 'macro', 'Asa intestinal negro-violácea: necrosis isquémica intestinal (paciente con abdomen agudo)'),
        im('R1b/s004_1', 'macro', 'Isquemia: gangrena de miembro e intestino (repaso de Ortiz)'),
      ],
      confunde: ['gangrena-seca'],
    },
  ],
  cuadros: [
    {
      titulo: 'Gangrena seca vs. húmeda (cuadro del repaso de Ortiz)',
      cols: ['', 'Seca', 'Húmeda'],
      filas: [
        ['Color', 'Negro o negruzco', 'Marrón / rojizo-violáceo'],
        ['Límites', 'Bien definidos', 'Mal definidos'],
        ['Aspecto', 'Momificado: piel seca y arrugada (deshidratación)', 'Húmedo, blando por edema'],
        ['Olor', 'No', 'Maloliente (sobreinfección)'],
        ['Avance', 'Lento (crónico)', 'Rápido'],
        ['Necrosis', 'Isquémica (coagulativa)', 'Isquémica + licuefactiva'],
        ['Ejemplo', 'Oclusión arterial con buen retorno venoso y linfático', 'Oclusión arterial sin retorno venoso (várices) o linfático → infección'],
      ],
    },
  ],
  preguntas: [
    { id: 'gan-1', tipo: 'mc', origen: 'nueva', enunciado: 'Pie negro, seco, arrugado, con límite neto con la piel sana. Diagnóstico:', opciones: ['Gangrena húmeda', 'Gangrena seca', 'Necrosis caseosa', 'Gangrena gaseosa'], correcta: 1, explica: 'Momificación por deshidratación + límite neto = gangrena seca.' },
    { id: 'gan-2', tipo: 'mc', origen: 'nueva', enunciado: 'La gangrena húmeda combina necrosis:', opciones: ['Coagulativa y caseosa', 'Isquémica y licuefactiva', 'Grasa y fibrinoide', 'Solo caseosa'], correcta: 1, explica: 'A la isquemia se suma la infección bacteriana que licúa el tejido.' },
    { id: 'gan-d1', tipo: 'dev', origen: 'ortiz', fuente: 'Repaso 1ª ERA 2026 · diap. 17', enunciado: '¿Qué es gangrena? Hacé un cuadro comparativo entre gangrena seca y húmeda.', explica: 'Pregunta del repaso.', modelo: 'Gangrena: necrosis isquémica de un segmento, generalmente de los miembros. Seca: negra, límites netos, momificada (piel seca y arrugada), avance lento; necrosis isquémica; buena circulación de retorno. Húmeda: marrón, límites difusos, edematosa, maloliente, avance rápido; necrosis isquémica + licuefactiva por sobreinfección bacteriana; mal retorno venoso o linfático.' },
  ],
};

/* ───────────── 4. Gota ───────────── */
const gota: Tema = {
  id: 'gota',
  era: 1,
  num: '1.4',
  titulo: 'Gota',
  sistema: 'Metabolismo',
  resumen: 'Hiperuricemia → precipitan cristales de urato monosódico en articulaciones (podagra) y tejidos (tofos).',
  ojo: ['Repaso: «¿A qué clínica se asocian las imágenes?» y «Ahora describamos la histopatología»: CRISTALES EN FORMA DE AGUJA BORDEADOS POR HISTIOCITOS Y CÉLULAS GIGANTES MULTINUCLEADAS.', 'Final 2018: patogenia y tipos.'],
  mapa: {
    label: 'GOTA', nota: 'hiperuricemia → cristales de urato monosódico',
    hijos: [
      {
        label: 'Tipos', tono: 'azul',
        hijos: [
          { label: 'Primaria', nota: 'hereditaria/multifactorial · 90% ↓ excreción renal' },
          { label: 'Secundaria', nota: 'IRC, lisis tumoral, leucemias, diuréticos, alcohol' },
        ],
      },
      {
        label: 'Fases', tono: 'oro',
        hijos: [
          { label: 'Hiperuricemia asintomática' },
          { label: 'Artritis gotosa aguda', enf: 'gota-aguda', nota: 'podagra' },
          { label: 'Gota intercrítica' },
          { label: 'Gota tofácea crónica', enf: 'tofo-gotoso', nota: 'tofos' },
        ],
      },
    ],
  },
  entender: [
    {
      titulo: 'Para entenderlo',
      texto: 'El **ácido úrico** sale de la degradación de las **purinas** (alimentos y células muertas) y se elimina por el **riñón** (400–600 mg/día).\n\nSi se produce de más o se excreta de menos → **hiperuricemia** (> 6,8 mg/dl) → el urato **precipita como cristales** en articulaciones y tejidos.\n\nLos cristales son **fagocitados por macrófagos y neutrófilos** → liberan mediadores → **inflamación aguda** muy dolorosa (podagra). Si se repite, los depósitos crecen y se rodean de una reacción a cuerpo extraño → **tofo**.',
    },
    {
      titulo: 'Factores de riesgo y diagnóstico',
      texto: '- **Dieta** rica en purinas (carne roja, mariscos), **alcohol**, obesidad.\n- HTA, diabetes, insuficiencia renal; **diuréticos**; antecedentes familiares; sexo masculino.\n\n**Diagnóstico**: artrocentesis → el líquido se fija en **alcohol absoluto** (el agua disuelve los cristales) → **microscopio de luz polarizada**: cristales en aguja, birrefringentes. Biopsia para confirmar el tofo.',
      img: im('R1/s019_2', 'micro', 'Cristales de urato birrefringentes con luz polarizada'),
    },
  ],
  enfs: [
    {
      id: 'gota-aguda', nombre: 'Artritis gotosa aguda (podagra)', alias: ['podagra', 'gota aguda'], organo: 'Articulación (hallux)', origen: 'Precipitación aguda de cristales en la articulación → inflamación aguda.',
      macro: 'Clínica: inflamación, calor, rubor y dolor intenso en la articulación metatarsofalángica del dedo gordo del pie (hallux).',
      micro: 'Líquido sinovial con cristales de urato monosódico en forma de AGUJA (birrefringentes con luz polarizada) y neutrófilos que los fagocitan.',
      clave: 'Dedo gordo rojo, caliente, muy doloroso (nocturno) = podagra.',
      teoria: 'Lesión aguda de la gota primaria. Dura 3–10 días; 50% en el hallux.',
      respuesta: 'Clínica: tumefacción, eritema y calor en la 1.ª articulación metatarsofalángica. Dx: artritis gotosa aguda (podagra). Micro del líquido sinovial: cristales de urato monosódico aciculares, birrefringentes, fagocitados por neutrófilos.',
      imgs: [
        im('R1b/s011_2', 'clinica', 'Podagra: hallux inflamado'),
        im('R1b/s012_1', 'clinica', 'Podagra: hallux rojo y tumefacto'),
        im('R1/s019_1', 'micro', 'Cristales de urato en aguja'),
      ],
      confunde: ['tofo-gotoso'],
    },
    {
      id: 'tofo-gotoso', nombre: 'Tofo gotoso (gota tofácea crónica)', alias: ['tofo', 'gota cronica', 'gota tofacea'], organo: 'Tejidos blandos / articulación', origen: 'Depósitos crónicos de cristales de urato con reacción a cuerpo extraño.',
      macro: 'Nódulos blanquecinos o amarillentos, únicos o múltiples, no dolorosos, que deforman manos, pies, codos y orejas.',
      micro: 'Depósitos de cristales de urato (material amorfo pálido, en agujas) rodeados de fibroblastos reactivos, macrófagos (histiocitos), células gigantes multinucleadas y linfocitos, con cápsula fibrosa.',
      clave: 'Masa amorfa pálida en agujas + CÉLULAS GIGANTES alrededor (granuloma a cuerpo extraño).',
      teoria: 'Aparece a los ~10 años de evolución. Complicaciones: artritis crónica, nefropatía/litiasis úrica, HTA, enfermedad cardiovascular.',
      respuesta: 'Micro: depósitos de cristales de urato monosódico en forma de aguja, bordeados por histiocitos, células gigantes multinucleadas, fibroblastos y linfocitos, con cápsula fibrosa. Dx: tofo gotoso (gota tofácea crónica).',
      imgs: [
        im('R1/s020_1', 'micro', 'Tofo: cristales en aguja bordeados por histiocitos y células gigantes', { marcas: [{t: 'circ', x: 63, y: 50, r: 12, txt: 'cristales de urato'}] }),
        im('R1/s019_4', 'micro', 'Tofo (panorámica): cristales de urato y cápsula fibrosa (rotulado)'),
        im('R1/s019_3', 'micro', 'Tofo: depósito central rodeado de reacción granulomatosa'),
        im('R1b/s011_1', 'micro', 'Tofos múltiples en tejido conectivo'),
        im('R1/s018_1', 'clinica', 'Clínica de la gota: tofos en manos, pies y oreja'),
      ],
      confunde: ['gota-aguda', 'granuloma-cuerpo-extrano'],
    },
  ],
  cuadros: [
    {
      titulo: 'Gota primaria vs. secundaria',
      cols: ['', 'Primaria', 'Secundaria'],
      filas: [
        ['Origen', 'Hereditaria, multifactorial', 'Consecuencia de otra enfermedad o fármaco'],
        ['Mecanismo', '90% ↓ excreción renal; 10% defecto del catabolismo de purinas', '↑ recambio celular o ↓ excreción'],
        ['Causas', 'Sexo masculino, dieta, alcohol', 'Leucemias/policitemia, lisis tumoral, IRC, diuréticos, DBT, obesidad, hipotiroidismo'],
      ],
    },
  ],
  preguntas: [
    { id: 'gota-f38', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 38`, enunciado: 'Con respecto a la causa de GOTA, marque la opción CORRECTA:', opciones: ['Hepatocarcinoma', 'Hábitos alimenticios ricos en grasa, carnes, alcohol, diabetes e hipertensión', 'Sedentarismo', 'Gastritis por H. pylori', 'Tabaquismo'], correcta: 1, explica: 'Dieta rica en purinas, alcohol y comorbilidades metabólicas (DBT, HTA) son los factores de riesgo.' },
    { id: 'gota-1', tipo: 'mc', origen: 'nueva', enunciado: 'Para buscar cristales de urato, el líquido sinovial se fija en:', opciones: ['Formol al 10%', 'Agua destilada', 'Alcohol absoluto', 'Solución fisiológica'], correcta: 2, explica: 'El agua disuelve los cristales; por eso se usa alcohol absoluto y se observa con luz polarizada (dato de la clase de Ortiz).' },
    { id: 'gota-d1', tipo: 'dev', origen: 'ortiz', fuente: 'Repaso 1ª ERA 2026 · diap. 19–20', enunciado: 'Describí la histopatología del tofo gotoso.', explica: 'Pregunta del repaso, con «ayudita» en la diapositiva.', modelo: 'Cristales de urato monosódico en forma de aguja, bordeados por células inflamatorias: histiocitos y células gigantes multinucleadas, con fibroblastos, linfocitos y una cápsula fibrosa periférica (reacción granulomatosa a cuerpo extraño).' },
  ],
};

/* ───────────── 5. Diabetes ───────────── */
const diabetes: Tema = {
  id: 'diabetes',
  era: 1,
  num: '1.5',
  titulo: 'Diabetes: complicaciones',
  sistema: 'Metabolismo',
  resumen: 'La hiperglucemia crónica glicosila proteínas y daña vasos grandes (macroangiopatía) y pequeños (microangiopatía): riñón, retina, nervios, pie.',
  ojo: ['Repaso: «Todos los tipos de DBT van a terminar causando complicaciones a largo plazo en:» vasos, riñón, ojo, nervio.', 'Repaso: «¿Cuál es la retinopatía proliferativa y cuál la no proliferativa?»', 'Final: lesión patognomónica de la nefropatía diabética = glomeruloesclerosis nodular (Kimmelstiel-Wilson).'],
  mapa: {
    label: 'DIABETES: complicaciones crónicas', nota: 'hiperglucemia → AGE (glicosilación) → daño vascular',
    hijos: [
      { label: 'Macroangiopatía', tono: 'rosa', nota: 'aterosclerosis acelerada: IAM, ACV, gangrena' },
      {
        label: 'Microangiopatía', tono: 'azul', nota: '↑ grosor de la membrana basal',
        hijos: [
          { label: 'Glomeruloesclerosis nodular', enf: 'kimmelstiel', nota: 'Kimmelstiel-Wilson · PATOGNOMÓNICA' },
          { label: 'Glomeruloesclerosis difusa', enf: 'gloesc-difusa' },
          { label: 'Papilitis necrotizante', enf: 'papilitis' },
          { label: 'Lesión de Armanni-Ebstein', enf: 'armanni', nota: 'glucógeno en túbulos' },
          { label: 'Retinopatía diabética', enf: 'retinopatia', nota: 'no proliferativa / proliferativa' },
        ],
      },
      { label: 'Neuropatía y pie diabético', tono: 'oro', nota: 'mal perforante plantar, gangrena, osteomielitis' },
    ],
  },
  entender: [
    {
      titulo: 'Para entenderlo',
      texto: 'Con glucemia alta de forma crónica, la glucosa se **une a las proteínas** sin enzimas: primero forma productos reversibles y después **AGE** (productos finales de glicosilación avanzada), que son estables.\n\nLos AGE se depositan en la **membrana basal** de los vasos y la **engrosan**; además dañan el endotelio y aceleran la aterosclerosis. Por eso todos los tipos de diabetes terminan dañando:\n\n- **Vasos grandes** → macroangiopatía (aterosclerosis temprana).\n- **Vasos chicos** → microangiopatía: **riñón, retina, nervios**.\n\nLa hemoglobina glicosilada (HbA1c) es el mismo fenómeno medido en sangre.',
      img: im('R1/s023_1', 'esquema', 'Microangiopatía diabética: engrosamiento de la membrana basal (glomérulo vs. normal)'),
    },
    {
      titulo: 'El riñón diabético',
      texto: 'La nefropatía diabética afecta todo el nefrón:\n\n- **Glomérulo**: glomeruloesclerosis **difusa** (↑ matriz mesangial) y **nodular** de **Kimmelstiel-Wilson** (nódulos PAS+ en el mesangio) → la nodular es **patognomónica**.\n- **Arteriolas**: arterioloesclerosis **hialina** (aferente y eferente).\n- **Túbulos**: lesión de **Armanni-Ebstein** (glucógeno en el epitelio tubular).\n- **Intersticio / papila**: pielonefritis y **papilitis necrotizante**.\n\nClínicamente da **síndrome nefrótico** e insuficiencia renal crónica.',
      img: im('R1/s028_1', 'esquema', 'Nefropatía diabética: glomerulopatía, tubulopatía, patología del intersticio, vascular y papilitis'),
    },
  ],
  enfs: [
    {
      id: 'kimmelstiel', nombre: 'Glomeruloesclerosis nodular de Kimmelstiel-Wilson', alias: ['kimmelstiel wilson', 'glomeruloesclerosis nodular', 'nefropatia diabetica'], organo: 'Riñón (glomérulo)', origen: 'Microangiopatía diabética del glomérulo.',
      micro: 'Glomérulo con NÓDULOS redondeados, acelulares, eosinófilos (PAS +) en el mesangio, en la periferia del ovillo; arteriolas con hialinosis.',
      clave: 'Nódulos rosados en el glomérulo = PATOGNOMÓNICO de diabetes.',
      teoria: 'Final: «la lesión glomerular patognomónica de DM es la glomeruloesclerosis nodular de Kimmelstiel-Wilson».',
      respuesta: 'Micro: glomérulo con nódulos eosinófilos, acelulares, PAS+, en la matriz mesangial, y arterioloesclerosis hialina. Dx: glomeruloesclerosis nodular de Kimmelstiel-Wilson (nefropatía diabética, patognomónica).',
      imgs: [
        im('R1/s025_1', 'micro', 'Lesión de Kimmelstiel-Wilson e hialinosis arteriolar (rotulado)'),
        im('R1/s026_1', 'micro', 'Glomeruloesclerosis difusa (izq.) vs. nodular K-W (der.)'),
        im('R1/s025_2', 'micro', 'Glomérulos diabéticos (flechas: nódulos)'),
      ],
      confunde: ['gloesc-difusa'],
    },
    {
      id: 'gloesc-difusa', nombre: 'Glomeruloesclerosis difusa', alias: ['glomeruloesclerosis difusa'], organo: 'Riñón (glomérulo)', origen: 'Aumento difuso de la matriz mesangial y de la membrana basal.',
      micro: 'Aumento difuso de la matriz mesangial con engrosamiento de las membranas basales capilares, sin nódulos.',
      clave: 'Mesangio ensanchado en todo el ovillo, SIN nódulos.',
      teoria: 'Es la lesión más frecuente de la nefropatía diabética, pero NO es patognomónica (la nodular sí).',
      respuesta: 'Micro: glomérulos con aumento difuso de la matriz mesangial y engrosamiento de membranas basales. Dx: glomeruloesclerosis difusa diabética.',
      imgs: [im('R1/s026_1', 'micro', 'Comparación: lesión difusa (izq.) vs. nódulo K-W (der.)')],
      confunde: ['kimmelstiel'],
    },
    {
      id: 'papilitis', nombre: 'Papilitis necrotizante (necrosis papilar)', alias: ['papilitis necrotizante', 'necrosis papilar'], organo: 'Riñón (papilas)', origen: 'Isquemia de las papilas + infección (pielonefritis) en el diabético.',
      macro: 'Papilas renales necróticas, amarillo-grisáceas, bien delimitadas, en varias pirámides.',
      micro: 'Necrosis coagulativa de las papilas con infiltrado inflamatorio en el límite.',
      clave: 'Puntas de las pirámides amarillentas (necróticas).',
      teoria: 'Complicación de la pielonefritis en diabéticos; puede llevar a insuficiencia renal irreversible.',
      respuesta: 'Macro: riñón con papilas necróticas amarillo-grisáceas en varias pirámides. Dx: papilitis necrotizante (diabetes + pielonefritis).',
      imgs: [
        im('R1/s024_2', 'macro', 'Papilitis necrotizante: papilas amarillentas (flechas)'),
        im('R1/s024_3', 'macro', 'Papilitis necrotizante bilateral (paciente diabético)'),
      ],
    },
    {
      id: 'armanni', nombre: 'Lesión de Armanni-Ebstein', alias: ['armanni ebstein', 'tubulopatia diabetica'], organo: 'Riñón (túbulos)', origen: 'Depósito de glucógeno en el epitelio tubular.',
      micro: 'Células del túbulo contorneado proximal con citoplasma claro, vacuolado (glucógeno), en la porción recta.',
      clave: 'Túbulos con células claras vacuoladas (glucógeno).',
      teoria: 'Tubulopatía de la diabetes descompensada.',
      respuesta: 'Micro: epitelio tubular proximal con vacuolas claras subnucleares por depósito de glucógeno. Dx: lesión de Armanni-Ebstein (tubulopatía diabética).',
      imgs: [im('R1/s027_1', 'micro', 'Tubulopatía de Armanni-Ebstein: vacuolas en túbulos proximales (P.T.)')],
    },
    {
      id: 'retinopatia', nombre: 'Retinopatía diabética', alias: ['retinopatia'], organo: 'Retina (fondo de ojo)', origen: 'Microangiopatía de la retina.',
      macro: 'No proliferativa: microaneurismas, hemorragias en punto y mancha y en astilla, exudados duros y algodonosos. Proliferativa: neovasos (crecimiento anormal de vasos sanguíneos).',
      clave: 'Proliferativa = NEOVASOS. No proliferativa = microaneurismas, hemorragias y exudados.',
      teoria: 'Final 2018: «retinopatía diabética (4 fases)». La proliferativa es la más grave (hemorragia vítrea, desprendimiento de retina).',
      respuesta: 'Fondo de ojo con microaneurismas, hemorragias y exudados → retinopatía diabética no proliferativa; si hay neovascularización → proliferativa.',
      imgs: [
        im('R1/s029_1', 'clinica', 'No proliferativa (aneurismas, hemorragias, exudados) vs. proliferativa (neovasos)'),
        im('R1/s023_3', 'clinica', 'Retinopatía diabética (fondo de ojo)'),
      ],
    },
  ],
  cuadros: [
    {
      titulo: 'Complicaciones crónicas de la diabetes',
      cols: ['Nivel', 'Lesión', 'Consecuencia'],
      filas: [
        ['Vascular grande', 'Aterosclerosis acelerada (macroangiopatía)', 'IAM, ACV, gangrena de miembros'],
        ['Vascular chico', '↑ grosor de la membrana basal (microangiopatía); arterioloesclerosis hialina', 'Riñón, retina, nervios'],
        ['Riñón', 'GE difusa, GE nodular K-W (patognomónica), Armanni-Ebstein, papilitis necrotizante, pielonefritis', 'Sd. nefrótico, IRC'],
        ['Ojo', 'Retinopatía no proliferativa / proliferativa; cataratas', 'Ceguera'],
        ['Nervio y pie', 'Neuropatía; mal perforante plantar, gangrena, osteomielitis', 'Amputación'],
      ],
    },
  ],
  preguntas: [
    { id: 'dbt-f75', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 75`, enunciado: 'La lesión glomerular patognomónica de diabetes mellitus es:', opciones: ['Glomeruloesclerosis nodular de Kimmelstiel-Wilson', 'Papilitis necrotizante', 'Ateroesclerosis', 'GNF proliferativa', 'Glomeruloesclerosis difusa'], correcta: 0, explica: 'La difusa es más frecuente pero no patognomónica; la nodular K-W sí lo es.' },
    { id: 'dbt-f112', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 112`, enunciado: 'Señale la correcta sobre la nefropatía diabética:', opciones: ['La lesión patognomónica es la gota capsular', 'No requiere trasplante renal', 'Cursa con síndrome nefrítico', 'La necrosis papilar es patognomónica', 'La lesión patognomónica es la glomeruloesclerosis nodular'], correcta: 4, explica: 'Cursa con síndrome NEFRÓTICO; la lesión patognomónica es la nodular K-W.' },
    { id: 'dbt-f24', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 24`, enunciado: 'Mujer de 37 años con ateroesclerosis coronaria y trombosis de la descendente anterior. ¿Con qué patología asociaría este cuadro?', opciones: ['Alcoholismo crónico', 'Leucemia aguda', 'Diabetes mellitus', 'Poliarteritis nodosa', 'Síndrome de Marfan'], correcta: 2, explica: 'La macroangiopatía diabética acelera la aterosclerosis y explica la enfermedad coronaria en una persona joven.' },
    { id: 'dbt-d1', tipo: 'dev', origen: 'ortiz', fuente: 'Repaso 1ª ERA 2026 · diap. 21–29', enunciado: 'Complicaciones crónicas de la diabetes a nivel vascular, renal y ocular.', explica: 'Recorrido del repaso.', modelo: 'Vascular: macroangiopatía (aterosclerosis acelerada: IAM, ACV, gangrena) y microangiopatía (engrosamiento de la membrana basal capilar, arterioloesclerosis hialina). Renal: glomeruloesclerosis difusa y nodular de Kimmelstiel-Wilson (patognomónica), lesión de Armanni-Ebstein, pielonefritis y papilitis necrotizante; síndrome nefrótico e IRC. Ocular: retinopatía no proliferativa (microaneurismas, hemorragias, exudados) y proliferativa (neovasos).' },
  ],
};

/* ───────────── 6. Lípidos: esteatosis, cirrosis, aterosclerosis ───────────── */
const lipidos: Tema = {
  id: 'lipidos',
  era: 1,
  num: '1.6',
  titulo: 'Metabolismo de los lípidos: esteatosis, cirrosis y aterosclerosis',
  sistema: 'Metabolismo',
  resumen: 'Acumulación de lípidos en el hígado (esteatosis) que puede progresar a cirrosis, y depósito de lípidos en la íntima arterial (placa de ateroma).',
  ojo: ['Repaso: «CIRROSIS — Macroscopía: describir. Microscopía: describir». Lo mismo para ESTEATOSIS HEPÁTICA.', 'Final 2018: cirrosis: clasificación, causas, cuál conduce a cáncer; etapas (esteatosis, necrosis, fibrosis, regeneración).'],
  mapa: {
    label: 'LÍPIDOS', hijos: [
      {
        label: 'Hígado', tono: 'oro', nota: 'progresión',
        hijos: [
          { label: 'Esteatosis hepática', enf: 'esteatosis', nota: 'hígado graso · grande y amarillo' },
          { label: 'Esteatohepatitis', nota: 'alcohólica: + neutrófilos' },
          { label: 'Cirrosis', enf: 'cirrosis', nota: 'fibrosis + nódulos de regeneración' },
        ],
      },
      {
        label: 'Arterias', tono: 'rosa',
        hijos: [{ label: 'Aterosclerosis', enf: 'aterosclerosis', nota: 'placa de ateroma en la íntima' }],
      },
    ],
  },
  entender: [
    {
      titulo: 'Para entenderlo: el hígado graso',
      texto: 'El hepatocito recibe ácidos grasos y los transforma en triglicéridos que exporta como lipoproteínas. Si **entra más grasa** de la que puede exportar (alcohol, obesidad, diabetes, desnutrición proteica) los triglicéridos se acumulan en **vacuolas** dentro del citoplasma → **esteatosis** (cambio graso). Es una **lesión reversible**.\n\nSi la noxa persiste (sobre todo el alcohol): **esteatosis → esteatohepatitis (inflamación + necrosis) → fibrosis → cirrosis**. Son las «etapas» que pide el final: esteatosis, necrosis, fibrosis y regeneración.',
    },
    {
      titulo: 'Cirrosis: por qué el hígado se ve nodular',
      texto: 'La necrosis repetida de hepatocitos activa a las células estrelladas → depositan **colágeno** (fibrosis) en **tabiques** que unen los espacios porta con las venas centrales. Los hepatocitos que sobreviven proliferan formando **nódulos de regeneración** rodeados de fibrosis.\n\nResultado: hígado **pequeño, duro, de superficie nodular**. Se clasifica en **micronodular** (< 3 mm, típica del alcohol) y **macronodular** (> 3 mm, posviral). Consecuencias: hipertensión portal (várices esofágicas, ascitis), insuficiencia hepática y riesgo de **hepatocarcinoma** (sobre todo por virus B y C).',
    },
    {
      titulo: 'Aterosclerosis: la placa',
      texto: 'Lesión endotelial (HTA, tabaco, diabetes, LDL alto) → entran **LDL** a la íntima, se oxidan, los **macrófagos** las fagocitan y se transforman en **células espumosas** (estría grasa) → migran **células musculares lisas** que producen colágeno (cubierta fibrosa).\n\nLa **placa de ateroma** tiene: centro lipídico necrótico con **cristales de colesterol** (hendiduras vacías), macrófagos espumosos y linfocitos, y una **cubierta fibrosa**. Puede **calcificarse**, **ulcerarse / romperse (trombo)**, sangrar dentro de la placa, embolizar o formar un **aneurisma**.',
      img: im('R1b/s015_1', 'micro', 'Arteria con placa de ateroma calcificada'),
    },
  ],
  enfs: [
    {
      id: 'esteatosis', nombre: 'Esteatosis hepática (hígado graso)', alias: ['esteatosis', 'higado graso', 'cambio graso'], organo: 'Hígado', origen: 'Acumulación de triglicéridos en el citoplasma de los hepatocitos.',
      macro: 'Hígado aumentado de tamaño (hepatomegalia), de color AMARILLO, superficie lisa, bordes romos, aspecto untuoso.',
      micro: 'Pequeñas gotas de lípidos en el citoplasma (microvesicular) que confluyen en una vacuola grande (macrovesicular) que distiende el hepatocito y DESPLAZA EL NÚCLEO a la periferia («en anillo de sello»). Puede haber fibrosis perisinusoidal «en alambre de gallinero»; en la alcohólica, neutrófilos (esteatohepatitis).',
      clave: 'Vacuolas claras redondas que empujan el núcleo a la periferia; macro amarillo y grande.',
      teoria: 'Alcohólica y no alcohólica (obesidad, DBT, desnutrición). Es reversible; en la zona 3 (centrolobulillar) predomina la macrovesicular.',
      respuesta: 'Macro: hígado aumentado de tamaño, color amarillento, superficie lisa, bordes romos. Micro: hepatocitos con vacuolas lipídicas claras, grandes, que desplazan el núcleo a la periferia. Dx: esteatosis hepática (cambio graso).',
      imgs: [
        im('R1/s045_1', 'macro', 'Hígado graso: amarillento, aumentado de tamaño'),
        im('R1/s045_2', 'micro', 'Esteatosis macrovesicular (PT: tracto portal; CV: vena central)', { marcas: [{t: 'circ', x: 83, y: 30, r: 6, txt: 'vacuolas de grasa', lx: 78, ly: 12}] }),
        im('R1b/s006_1', 'macro', 'Hígado normal vs. con exceso de grasa'),
        im('R1b/s006_2', 'micro', 'Esteatosis con fibrosis perisinusoidal «en alambre de gallinero» (tricrómico)'),
      ],
      confunde: ['cirrosis'],
    },
    {
      id: 'cirrosis', nombre: 'Cirrosis hepática', alias: ['cirrosis'], organo: 'Hígado', origen: 'Fibrosis difusa + nódulos de regeneración (etapa final de la lesión crónica).',
      macro: 'Hígado pequeño, duro, de superficie irregular, NODULAR (micronódulos difusos), color pardo-amarillento.',
      micro: 'Nódulos de hepatocitos regenerativos rodeados por TABIQUES (bandas) de fibrosis que conectan espacios porta y venas centrales; se pierde la arquitectura lobulillar (en tricrómico la fibrosis se tiñe de azul).',
      clave: 'Superficie nodular + tabiques fibrosos que rodean nódulos de regeneración.',
      teoria: 'Micronodular (< 3 mm, alcohol) y macronodular (> 3 mm, posvirales). Etapas: esteatosis → necrosis → fibrosis → regeneración. Complicaciones: hipertensión portal, várices, ascitis, insuficiencia hepática, hepatocarcinoma (virus B y C).',
      respuesta: 'Macro: hígado disminuido de tamaño, de superficie nodular difusa, consistencia aumentada, color pardo amarillento. Micro: nódulos de regeneración de hepatocitos rodeados por tabiques de fibrosis (azules con tricrómico), con pérdida de la arquitectura lobulillar. Dx: cirrosis hepática (micronodular).',
      imgs: [
        im('R1/s044_1', 'macro', 'Hígado cirrótico: superficie nodular difusa'),
        im('R1/s044_2', 'micro', 'Cirrosis (tricrómico): tabiques fibrosos azules y nódulos', { marcas: [{t: 'circ', x: 46, y: 45, r: 10, txt: 'tabique fibroso', ly: 20}, {t: 'circ', x: 22, y: 72, r: 9, txt: 'nódulo', ly: 53}] }),
      ],
      confunde: ['esteatosis', 'hepatica-congestiva'],
    },
    {
      id: 'aterosclerosis', nombre: 'Aterosclerosis (placa de ateroma)', alias: ['ateroesclerosis', 'aterosclerosis', 'placa de ateroma', 'ateroma'], organo: 'Aorta / arterias', origen: 'Depósito de lípidos y fibrosis en la ÍNTIMA de arterias elásticas y musculares grandes.',
      macro: 'Íntima de la aorta con placas amarillentas elevadas, estrías grasas; en casos graves placas ulceradas, calcificadas y con trombos.',
      micro: 'Placa en la íntima: centro lipídico necrótico con hendiduras vacías de cristales de colesterol, macrófagos espumosos y linfocitos; cubierta fibrosa (colágeno, músculo liso); puede haber calcificación (basófila) y neovascularización. Reduce la luz.',
      clave: 'Hendiduras de colesterol + células espumosas + cubierta fibrosa en la íntima.',
      teoria: 'Arteriosclerosis = endurecimiento de las arterias (incluye aterosclerosis, arterioloesclerosis hialina/hiperplásica y Mönckeberg). Complicaciones: rotura/ulceración → trombo; hemorragia intraplaca; ateroembolia; aneurisma. Final: aneurisma de aorta abdominal → causa subyacente aterosclerosis.',
      respuesta: 'Macro: aorta con placas amarillentas elevadas, algunas ulceradas y calcificadas. Micro: placa en la íntima con núcleo lipídico necrótico, hendiduras de cristales de colesterol, macrófagos espumosos, linfocitos y cubierta fibrosa con músculo liso; calcificación. Dx: aterosclerosis (placa de ateroma complicada).',
      imgs: [
        im('IAM/s011_1', 'macro', 'Aorta: A, placas leves · B, placas complicadas (ulceradas y con trombos)'),
        im('IAM/s012_2c', 'micro', 'Placa de ateroma con hendiduras de cristales de colesterol y trombo'),
        im('R1b/s013_1', 'macro', 'Arteria al corte transversal con placa de ateroma amarilla en la íntima'),
        im('R1b/s014_1', 'micro', 'Arteria coronaria con placa de ateroma calcificada que reduce la luz'),
      ],
    },
  ],
  cuadros: [
    {
      titulo: 'Esteatosis vs. cirrosis',
      cols: ['', 'Esteatosis', 'Cirrosis'],
      filas: [
        ['Tamaño', 'Aumentado', 'Disminuido (etapa final)'],
        ['Color', 'Amarillo', 'Pardo-amarillento'],
        ['Superficie', 'Lisa', 'Nodular'],
        ['Micro', 'Vacuolas de grasa que desplazan el núcleo', 'Nódulos de regeneración + tabiques fibrosos'],
        ['¿Reversible?', 'Sí', 'No'],
      ],
    },
  ],
  preguntas: [
    { id: 'lip-f139', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 8 / 66 / 139`, enunciado: 'Hombre de 70 años, tabaquista, con masa abdominal pulsátil: aorta dilatada y calcificada por debajo de las arterias renales. ¿Cuál es la causa subyacente?', opciones: ['Hipercalcemia', 'Disección aórtica', 'Aterosclerosis', 'Angiosarcoma', 'TEP'], correcta: 2, explica: 'El aneurisma de aorta abdominal infrarrenal es una complicación de la aterosclerosis (debilita la media).' },
    { id: 'lip-1', tipo: 'mc', origen: 'nueva', enunciado: 'Hepatocitos con una gran vacuola clara que desplaza el núcleo a la periferia:', opciones: ['Degeneración hidrópica', 'Esteatosis macrovesicular', 'Hemocromatosis', 'Cirrosis'], correcta: 1, explica: 'Es el aspecto del cambio graso macrovesicular.' },
    { id: 'lip-2', tipo: 'mc', origen: 'nueva', enunciado: 'Las hendiduras vacías en forma de aguja dentro de una placa de ateroma corresponden a:', opciones: ['Cristales de urato', 'Cristales de colesterol disueltos en el procesamiento', 'Fibrina', 'Calcio'], correcta: 1, explica: 'El colesterol se disuelve con los solventes y deja hendiduras vacías.' },
    { id: 'lip-d1', tipo: 'dev', origen: 'ortiz', fuente: 'Repaso 1ª ERA 2026 · diap. 44–45', enunciado: 'Describí la macroscopía y la microscopía de la cirrosis y de la esteatosis hepática.', explica: 'Consigna del repaso.', modelo: 'Esteatosis — macro: hígado aumentado de tamaño, amarillento, liso, bordes romos; micro: vacuolas lipídicas que confluyen y desplazan el núcleo a la periferia; en la alcohólica, neutrófilos (esteatohepatitis). Cirrosis — macro: hígado pequeño, duro, de superficie nodular; micro: nódulos de regeneración rodeados por tabiques fibrosos que unen espacios porta y venas centrales, con pérdida de la arquitectura.' },
  ],
};

/* ───────────── 7. Pigmentos e ictericia ───────────── */
const pigmentos: Tema = {
  id: 'pigmentos',
  era: 1,
  num: '1.7',
  titulo: 'Trastornos pigmentarios e ictericia',
  sistema: 'Metabolismo',
  resumen: 'Pigmentos endógenos (melanina, lipofuscina, hemosiderina, bilirrubina) y metales (hierro, cobre) que se acumulan y cambian el color de los tejidos.',
  ojo: ['Repaso: «¿A qué pigmento se asocian las imágenes?»; comparar pigmentación normal, albinismo y vitíligo.', 'Ortiz: «SIEMPRE SE PREGUNTA DE LOS SÍNDROMES, EN QUÉ PARTE DE LA CLASIFICACIÓN SE ENCUENTRAN Y QUÉ TIPO DE BILIRRUBINA ESTÁ ALTERADA».', 'Final 2018: hemocromatosis (definición, tríada); ictericia: fisiopatogenia, clasificación, ejemplos, heces y orina.'],
  mapa: {
    label: 'PIGMENTOS', hijos: [
      {
        label: 'Melanina', tono: 'gris',
        hijos: [
          { label: 'Albinismo', nota: 'melanocitos presentes, NO producen melanina (falta tirosinasa)' },
          { label: 'Vitíligo', nota: 'DESTRUCCIÓN de melanocitos (autoinmune) → manchas blancas' },
        ],
      },
      { label: 'Lipofuscina', enf: 'lipofuscina', tono: 'oro', nota: 'pigmento del desgaste (vejez)' },
      {
        label: 'Derivados de la hemoglobina', tono: 'rosa',
        hijos: [
          { label: 'Hemosiderina / hemocromatosis', enf: 'hemocromatosis', nota: 'hierro: cirrosis + DBT + piel bronceada' },
          { label: 'Bilirrubina → ictericia', enf: 'ictericia', nota: 'pre / hepática / poshepática' },
        ],
      },
      { label: 'Cobre: enfermedad de Wilson', enf: 'wilson', tono: 'verde', nota: 'anillo de Kayser-Fleischer' },
    ],
  },
  entender: [
    {
      titulo: 'Para entenderlo',
      texto: 'Un **pigmento** es una sustancia con color propio. Se acumulan cuando se producen de más o no se eliminan.\n\n- **Melanina**: la fabrican los **melanocitos** de la capa basal (enzima **tirosinasa**). En el **albinismo** los melanocitos existen pero **no producen** melanina; en el **vitíligo** los melanocitos **se destruyen** (autoinmune).\n- **Lipofuscina**: «pigmento del desgaste», restos de membranas oxidadas. Pardo-amarillento, perinuclear. Corazón y hígado de ancianos; manchas en la piel.\n- **Hemosiderina**: hierro almacenado. Local (hematoma, «células de la insuficiencia cardíaca») o sistémico (**hemocromatosis**).\n- **Bilirrubina**: viene del hemo; si se acumula → **ictericia** (color amarillo de piel y mucosas, Bb > 2–2,5 mg/dl).',
      img: im('R1/s031_2', 'clinica', 'Albinismo (repaso de Ortiz)'),
    },
    {
      titulo: 'El camino de la bilirrubina',
      texto: '1. **Hemólisis** → hemo → **bilirrubina indirecta** (no conjugada, liposoluble, viaja con albúmina; **atraviesa la barrera hematoencefálica** → kernícterus en el recién nacido).\n2. El hepatocito la **capta**, la **conjuga** (glucuroniltransferasa) → **bilirrubina directa** (hidrosoluble, pasa a la orina → coluria).\n3. La **excreta** a la bilis → intestino → urobilinógeno (da color a las heces).\n\nSegún dónde falle el camino: **prehepática** (↑ indirecta), **hepática** (indirecta o directa según la etapa que falle) o **poshepática** (↑ directa: obstrucción → coluria y acolia).',
      img: im('R1/s042_1', 'esquema', 'Clasificación de las ictericias (diapositiva de Ortiz)'),
    },
  ],
  enfs: [
    {
      id: 'ictericia', nombre: 'Ictericia', alias: ['ictericia', 'hiperbilirrubinemia'], organo: 'Piel / esclera', origen: 'Acumulación de bilirrubina (> 2–2,5 mg/dl).',
      macro: 'Coloración amarillenta de piel, mucosas y escleras.',
      clave: 'Prehepática ↑ indirecta (hemólisis) · Hepática (Gilbert, Crigler-Najjar ↑ indirecta; Dubin-Johnson, Rotor, hepatitis ↑ directa) · Poshepática ↑ directa (obstrucción: cálculos, cáncer de cabeza de páncreas).',
      teoria: 'Prehepática: anemia hemolítica, ictericia del RN → ↑ Bb indirecta, heces hipercólicas, sin coluria. Hepática: alteración de captación (Gilbert), conjugación (Crigler-Najjar, ictericia del RN) → indirecta; excreción (Dubin-Johnson, Rotor), necrosis hepatocelular (hepatitis) → directa. Poshepática (obstructiva): cálculos biliares, cáncer de cabeza de páncreas → ↑ directa, COLURIA y ACOLIA, prurito. Color: prehepática flavínica, hepática rubínica, obstructiva verdínica.',
      respuesta: 'Ictericia: coloración amarilla de piel y mucosas por aumento de bilirrubina. Se clasifica en prehepática (↑ indirecta; ej. anemia hemolítica), hepática (Gilbert y Crigler-Najjar ↑ indirecta; Dubin-Johnson, Rotor y hepatitis ↑ directa) y poshepática u obstructiva (↑ directa, coluria y acolia; ej. litiasis biliar, cáncer de cabeza de páncreas).',
      imgs: [
        im('R1/s043_1', 'clinica', 'Ictericia: piel y escleras amarillas (adultos y recién nacido)'),
        im('R1/s042_1', 'esquema', 'Tabla de clasificación de las ictericias'),
      ],
    },
    {
      id: 'hemocromatosis', nombre: 'Hemocromatosis', alias: ['hemocromatosis', 'diabetes bronceada', 'cirrosis pigmentaria'], organo: 'Hígado / piel', origen: 'Depósito excesivo y generalizado de hierro (hemosiderina) en los parénquimas.',
      macro: 'Hígado aumentado de tamaño, color pardo ACHOCOLATADO; con el tiempo cirrosis micronodular (pequeño y retraído). Piel hiperpigmentada (bronceada).',
      micro: 'Gránulos de hemosiderina pardo-amarillentos en el citoplasma de los hepatocitos, del epitelio de los conductos biliares y de las células de Kupffer; característicamente SIN inflamación (Perls: azul).',
      clave: 'Tríada: CIRROSIS + DIABETES + PIEL BRONCEADA («diabetes bronceada», «cirrosis pigmentaria»).',
      teoria: 'Primaria (hereditaria, ↑ absorción intestinal de hierro) o secundaria (transfusiones, hemólisis). El hígado es el principal órgano afectado; también páncreas, corazón, piel.',
      respuesta: 'Macro: hígado aumentado de tamaño, pardo achocolatado; luego cirrosis micronodular. Micro: gránulos de hemosiderina pardo-amarillentos en hepatocitos, epitelio biliar y Kupffer, sin inflamación. Dx: hemocromatosis (tríada: cirrosis, diabetes y pigmentación cutánea).',
      imgs: [
        im('R1b/s016_2', 'macro', 'Hígado pardo achocolatado (hemocromatosis)'),
        im('R1b/s016_1', 'clinica', 'Hiperpigmentación cutánea (manos bronceadas) frente a una mano normal'),
        im('R1b/s019_1', 'micro', 'Hepatocitos con gránulos de pigmento (tinción especial)', { seVe: 'Ojo: en la diapositiva de Ortiz esta foto acompaña a hemocromatosis, pero el pie original de la misma imagen (diap. 18) dice «depósito de cobre» (Wilson). Para el examen: hemosiderina = gránulos pardo-amarillentos con H&E y azules con Perls.' }),
      ],
      confunde: ['wilson', 'cirrosis'],
    },
    {
      id: 'wilson', nombre: 'Enfermedad de Wilson', alias: ['wilson', 'degeneracion hepatolenticular'], organo: 'Hígado / ojo / cerebro', origen: 'Enfermedad genética (autosómica recesiva) con acumulación de COBRE.',
      macro: 'Anillo de Kayser-Fleischer: anillo pardo-verdoso en el borde de la córnea.',
      micro: 'Hígado: esteatosis, hepatitis y cirrosis; depósitos de cobre en hepatocitos (rodanina).',
      clave: 'Joven + hepatopatía + trastorno neurológico/psiquiátrico + anillo de Kayser-Fleischer.',
      teoria: 'Depósito de cobre en hígado, córnea, cuerpo estriado y corteza cerebral. Rara, en individuos jóvenes.',
      respuesta: 'Clínica: anillo pardo-verdoso corneal (Kayser-Fleischer). Dx: enfermedad de Wilson (acumulación de cobre en hígado, córnea y SNC).',
      imgs: [
        im('R1b/s008_1', 'clinica', 'Anillo de Kayser-Fleischer (flecha)'),
        im('R1b/s018_1', 'micro', 'Depósito de cobre en hepatocitos periseptales'),
        im('R1b/s009_3', 'esquema', 'Infografía de la enfermedad de Wilson'),
      ],
      confunde: ['hemocromatosis'],
    },
    {
      id: 'lipofuscina', nombre: 'Lipofuscina (pigmento del desgaste)', alias: ['lipofuscina'], organo: 'Piel / corazón / hígado', origen: 'Restos de membranas lipídicas oxidadas en lisosomas (envejecimiento).',
      macro: 'Manchas pardas en el dorso de las manos del anciano; atrofia parda del corazón.',
      micro: 'Gránulos finos pardo-amarillentos intracitoplasmáticos, perinucleares.',
      clave: 'Pigmento pardo perinuclear en células viejas o atróficas.',
      respuesta: 'Micro: gránulos pardo-amarillentos finos en el citoplasma, perinucleares. Dx: lipofuscina (pigmento de desgaste, envejecimiento / atrofia).',
      imgs: [
        im('R1/s030_1', 'clinica', 'Manchas de lipofuscina en la mano'),
        im('R1/s030_2', 'micro', 'Pigmento pardo intracitoplasmático (diapositiva de lipofuscina)'),
      ],
    },
  ],
  cuadros: [
    {
      titulo: 'Ictericias (lo que «siempre se pregunta»)',
      cols: ['Tipo', 'Bilirrubina', 'Ejemplos', 'Orina / heces'],
      filas: [
        ['Prehepática', 'Indirecta', 'Anemia hemolítica, ictericia del RN', 'Sin coluria; heces hipercólicas'],
        ['Hepática: captación / conjugación', 'Indirecta', 'Gilbert (captación), Crigler-Najjar (conjugación)', 'Sin coluria'],
        ['Hepática: excreción / hepatocelular', 'Directa (o mixta)', 'Dubin-Johnson, Rotor, hepatitis, cirrosis', 'Coluria'],
        ['Poshepática (obstructiva)', 'Directa', 'Litiasis biliar, cáncer de cabeza de páncreas', 'Coluria + acolia + prurito'],
      ],
    },
    {
      titulo: 'Albinismo vs. vitíligo',
      cols: ['', 'Albinismo', 'Vitíligo'],
      filas: [
        ['Melanocitos', 'Presentes, en número normal', 'Destruidos (ausentes en la mancha)'],
        ['Melanina', 'No se produce (falla la tirosinasa)', 'No se produce en la zona afectada'],
        ['Mecanismo', 'Genético', 'Autoinmune'],
        ['Clínica', 'Piel, pelo y ojos claros, generalizado', 'Manchas blancas localizadas'],
      ],
    },
  ],
  preguntas: [
    { id: 'pig-f115', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 115`, enunciado: 'Señale la correcta sobre ictericias:', opciones: ['La ictericia poshepática es flavínica', 'La ictericia hepática es verdínica', 'La bilirrubina directa atraviesa la barrera hematoencefálica', 'La bilirrubina indirecta atraviesa la barrera HE', 'El kernícterus se produce en ictericias secundarias'], correcta: 3, explica: 'La indirecta es liposoluble y atraviesa la BHE (kernícterus del RN). Prehepática = flavínica, hepática = rubínica, obstructiva = verdínica.' },
    { id: 'pig-1', tipo: 'mc', origen: 'nueva', enunciado: 'Paciente con ↑ bilirrubina directa, coluria y acolia. ¿Qué tipo de ictericia es?', opciones: ['Prehepática', 'Síndrome de Gilbert', 'Poshepática (obstructiva)', 'Crigler-Najjar'], correcta: 2, explica: 'La obstrucción impide que la directa llegue al intestino (acolia) y pasa a la orina (coluria).' },
    { id: 'pig-2', tipo: 'mc', origen: 'nueva', enunciado: 'La tríada de la hemocromatosis es:', opciones: ['Ictericia, fiebre, dolor', 'Cirrosis, diabetes y pigmentación cutánea', 'Anemia, esplenomegalia, ictericia', 'Anillo corneal, temblor, cirrosis'], correcta: 1, explica: '«Diabetes bronceada»: cirrosis pigmentaria + diabetes + piel bronceada.' },
    { id: 'pig-d1', tipo: 'dev', origen: 'ortiz', fuente: 'Repaso 1ª ERA 2026 · diap. 31', enunciado: 'Compará la pigmentación cutánea normal con el albinismo y el vitíligo: qué ocurre con los melanocitos y la melanina, y el mecanismo de cada uno.', explica: 'Consigna textual del repaso.', modelo: 'Normal: los melanocitos de la capa basal producen melanina (tirosinasa) y la transfieren a los queratinocitos. Albinismo: melanocitos presentes en número normal pero sin producción de melanina por un defecto genético de la tirosinasa; hipopigmentación generalizada. Vitíligo: destrucción autoinmune de los melanocitos → manchas acrómicas localizadas.' },
  ],
};

/* ───────────── 8. Insuficiencia cardíaca ───────────── */
const ic: Tema = {
  id: 'ic',
  era: 1,
  num: '1.8',
  titulo: 'Insuficiencia cardíaca',
  sistema: 'Hemodinamia',
  resumen: 'El corazón no bombea lo suficiente: la sangre se estanca hacia atrás (efectos retrógrados: pulmón o hígado) y falta hacia adelante (efectos anterógrados).',
  ojo: ['Final 2018: causas de IC derecha e izquierda; efectos anterógrados y retrógrados; ICI: HTA; ICD: IC izquierda / cor pulmonale.', 'Repaso: «Congestión pasiva crónica hepática: reticulado rojizo sobre áreas amarillentas, simulando una nuez moscada».'],
  mapa: {
    label: 'INSUFICIENCIA CARDÍACA', nota: 'el corazón no satisface la demanda metabólica',
    hijos: [
      {
        label: 'IC IZQUIERDA', tono: 'rosa', nota: 'HTA, cardiopatía isquémica, valvulopatías aórtica/mitral',
        hijos: [
          { label: 'Edema agudo de pulmón', enf: 'eap', nota: 'retrógrado agudo' },
          { label: 'Induración parda del pulmón', enf: 'induracion-parda', nota: 'retrógrado crónico · hemosiderófagos' },
          { label: 'Anterógrado', nota: 'hipotensión, shock, hipoxia cerebral, oliguria' },
        ],
      },
      {
        label: 'IC DERECHA', tono: 'azul', nota: 'causa más frecuente: la IC IZQUIERDA; cor pulmonale (EPOC, TEP)',
        hijos: [
          { label: 'Hígado en nuez moscada', enf: 'hepatica-congestiva', nota: 'retrógrado · cirrosis cardíaca' },
          { label: 'Edema de MMII, ascitis, esplenomegalia', nota: 'retrógrado' },
        ],
      },
      { label: 'Hipertrofia compensadora', enf: 'hipertrofia', tono: 'gris', nota: 'concéntrica (presión) / excéntrica (volumen)' },
    ],
  },
  entender: [
    {
      titulo: 'Para entenderlo',
      texto: 'Definición (Ortiz): el corazón es **incapaz de bombear la sangre con velocidad suficiente (vol/min)** para satisfacer las demandas metabólicas del organismo. Es la fase final de muchas cardiopatías; puede ser por **disfunción sistólica** (no contrae: ↓ fracción de eyección) o **diastólica** (no se llena).\n\nPensalo como una bomba que falla:\n\n- **Hacia atrás (retrógrado)** la sangre se **estanca** → congestión y edema del territorio que drena en ese ventrículo.\n- **Hacia adelante (anterógrado)** llega **poca sangre** a los órganos → hipotensión, hipoxia, oliguria.',
    },
    {
      titulo: 'Compensación: por qué termina peor',
      texto: '1. **Hipertrofia** del miocardio: más sarcómeros → más fuerza. **Concéntrica** por sobrecarga de presión (HTA, estenosis aórtica); **excéntrica** (hipertrofia + dilatación) por sobrecarga de volumen (insuficiencias valvulares).\n2. **Sistema renina-angiotensina-aldosterona**: retiene Na⁺ y agua → ↑ volemia.\n3. **Catecolaminas**: ↑ frecuencia y contractilidad.\n\nPero el miocito hipertrófico **consume más O₂ con los mismos capilares** → el corazón hipertrófico es más vulnerable a la hipoxia y la compensación termina contribuyendo a la insuficiencia.',
      img: im('R1/s003_1', 'macro', 'Cortes de corazón: hipertrofia y dilatación'),
    },
    {
      titulo: 'Izquierda vs. derecha',
      texto: '**ICI** (causa principal: **HTA** y cardiopatía isquémica): retrógrado → **congestión pulmonar** (disnea, tos, hemoptisis): aguda = **edema agudo de pulmón**; crónica = **induración parda** (hemosiderófagos = «células de la insuficiencia cardíaca»). Anterógrado → hipotensión, shock, encefalopatía hipóxica, ↓ filtrado glomerular.\n\n**ICD** (causa más frecuente: la **ICI**; también **cor pulmonale**: agudo por TEP, crónico por EPOC): retrógrado → congestión del sistema porta y venoso sistémico: **hígado en nuez moscada**, esplenomegalia, **edema de MMII**, ascitis, derrames, ingurgitación yugular. Anterógrado → menos sangre al pulmón.',
    },
  ],
  enfs: [
    {
      id: 'eap', nombre: 'Edema agudo de pulmón', alias: ['edema pulmonar', 'eap'], organo: 'Pulmón', origen: 'Efecto retrógrado AGUDO de la insuficiencia cardíaca izquierda.',
      macro: 'Pulmones pesados, húmedos, que al corte dejan salir líquido espumoso.',
      micro: 'Líquido rosado (rico en proteínas, eosinófilo) DENTRO de los alvéolos y capilares de los septos interalveolares congestivos.',
      clave: 'Alvéolos llenos de líquido rosado homogéneo + capilares congestivos.',
      teoria: 'Clínica: disnea, ortopnea, esputo espumoso (rosado), estertores.',
      respuesta: 'Micro: alvéolos ocupados por material eosinófilo homogéneo (trasudado) y septos con capilares congestivos. Dx: edema agudo de pulmón (efecto retrógrado de la IC izquierda).',
      imgs: [im('R1/s036_1', 'micro', 'Edema agudo de pulmón: líquido eosinófilo en los alvéolos, capilares congestivos')],
      confunde: ['induracion-parda'],
    },
    {
      id: 'induracion-parda', nombre: 'Induración parda del pulmón (congestión pulmonar crónica)', alias: ['induracion parda', 'congestion pulmonar cronica', 'edema cronico de pulmon'], organo: 'Pulmón', origen: 'Efecto retrógrado CRÓNICO de la IC izquierda (y estenosis mitral).',
      macro: 'Pulmón firme (indurado) de color PARDO.',
      micro: 'Septos engrosados por fibrosis intersticial, capilares congestivos y macrófagos con hemosiderina (hemosiderófagos) en los alvéolos = «CÉLULAS DE LA INSUFICIENCIA CARDÍACA».',
      clave: 'Macrófagos cargados de pigmento pardo en los alvéolos = células de la insuficiencia cardíaca.',
      teoria: 'Los glóbulos rojos que salen al alvéolo por la congestión son fagocitados y su hemoglobina se transforma en hemosiderina.',
      respuesta: 'Macro: pulmón de consistencia aumentada y color pardo. Micro: septos engrosados por fibrosis, capilares congestivos y abundantes hemosiderófagos intraalveolares («células de la insuficiencia cardíaca»). Dx: congestión pulmonar crónica / induración parda (IC izquierda).',
      imgs: [
        im('R1/s037_1', 'micro', 'Micro: hemosiderófagos (células de la IC) y fibrosis intersticial; macro: induración parda', { marcas: [{t: 'circ', x: 30, y: 48, r: 12, txt: 'células de la IC'}, {t: 'circ', x: 86, y: 55, r: 9, txt: 'pulmón pardo'}] }),
      ],
      confunde: ['eap'],
    },
    {
      id: 'hepatica-congestiva', nombre: 'Hígado en nuez moscada (congestión pasiva crónica hepática)', alias: ['nuez moscada', 'congestion hepatica', 'higado de estasis', 'cirrosis cardiaca'], organo: 'Hígado', origen: 'Efecto retrógrado de la IC DERECHA.',
      macro: 'Superficie de corte con un RETICULADO ROJO OSCURO (zonas centrolobulillares congestivas) sobre áreas AMARILLENTAS (periportales con cambio graso), simulando una nuez moscada.',
      micro: 'Congestión y hemorragia CENTROLOBULILLAR con necrosis de los hepatocitos de la zona 3; células con hemosiderina; con el tiempo, fibrosis central → «cirrosis cardíaca».',
      clave: 'Rojo (centro) + amarillo (periferia) = nuez moscada.',
      teoria: 'La sangre se estanca en las venas suprahepáticas y centrales; el centro del lobulillo es la zona más alejada del oxígeno.',
      respuesta: 'Macro: hígado aumentado de tamaño, con superficie de corte que muestra un reticulado rojo oscuro sobre fondo amarillento (aspecto de nuez moscada). Micro: congestión, hemorragia y necrosis centrolobulillar, con hepatocitos periportales esteatósicos. Dx: congestión pasiva crónica hepática (hígado en nuez moscada) por IC derecha.',
      imgs: [
        im('R1/s038_1', 'macro', 'Hígado de estasis: reticulado rojizo sobre áreas amarillentas (nuez moscada)', { marcas: [{t: 'circ', x: 45, y: 55, r: 13, txt: 'rojo + amarillo'}] }),
        im('R1/s039_1', 'micro', 'Hiperemia pasiva con necrosis hemorrágica centrolobulillar'),
      ],
      confunde: ['cirrosis', 'esteatosis'],
    },
  ],
  cuadros: [
    {
      titulo: 'IC izquierda vs. derecha',
      cols: ['', 'IC izquierda', 'IC derecha'],
      filas: [
        ['Causas', 'HTA (+ frec), cardiopatía isquémica/IAM, valvulopatías aórtica y mitral, arritmias', 'IC izquierda (+ frec); cor pulmonale: agudo (TEP), crónico (EPOC); valvulopatías tricuspídea/pulmonar'],
        ['Retrógrado', 'Congestión pulmonar: EAP, induración parda, dilatación de AI con FA', 'Hígado en nuez moscada, esplenomegalia, edema MMII, ascitis, derrames, ingurgitación yugular'],
        ['Anterógrado', 'Hipotensión, shock, hipoxia cerebral, ↓ FG (oliguria)', '↓ sangre al pulmón, disnea progresiva, hipotensión'],
        ['Lámina típica', 'Células de la insuficiencia cardíaca', 'Nuez moscada'],
      ],
    },
  ],
  preguntas: [
    { id: 'ic-f111', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 23 / 111`, enunciado: 'En relación a la insuficiencia cardíaca, marque la CORRECTA:', opciones: ['El efecto retrógrado de la ICD es el edema agudo de pulmón', 'El cor pulmonale agudo es una complicación de la ateroesclerosis', 'El efecto retrógrado de la ICI es el TEP', 'El cor pulmonale agudo se complica con un IAM', 'El cor pulmonale crónico es causado por EPOC'], correcta: 4, explica: 'Cor pulmonale crónico = IC derecha por enfermedad pulmonar (EPOC). El agudo lo causa un TEP. El EAP es retrógrado de la IC IZQUIERDA.' },
    { id: 'ic-1', tipo: 'mc', origen: 'nueva', enunciado: 'Las «células de la insuficiencia cardíaca» son:', opciones: ['Miocitos hipertróficos', 'Macrófagos alveolares con hemosiderina', 'Neutrófilos en los alvéolos', 'Células de Anitschkow'], correcta: 1, explica: 'Hemosiderófagos en la congestión pulmonar crónica (IC izquierda).' },
    { id: 'ic-2', tipo: 'mc', origen: 'nueva', enunciado: 'El hígado en nuez moscada es consecuencia de:', opciones: ['IC izquierda aguda', 'IC derecha (congestión pasiva crónica)', 'Esteatosis alcohólica', 'Hemocromatosis'], correcta: 1, explica: 'Congestión centrolobulillar por estasis venosa sistémica.' },
    { id: 'ic-d1', tipo: 'dev', origen: 'nueva', enunciado: 'Definí insuficiencia cardíaca y explicá los efectos anterógrados y retrógrados de la IC izquierda y derecha.', explica: 'Tema del final 2018.', modelo: 'IC: incapacidad del corazón para bombear sangre con velocidad suficiente para cubrir las demandas metabólicas. ICI (HTA, cardiopatía isquémica): retrógrado → congestión pulmonar (EAP agudo; induración parda crónica con células de la IC); anterógrado → hipotensión, shock, hipoxia cerebral, oliguria. ICD (por ICI o cor pulmonale): retrógrado → hígado en nuez moscada, esplenomegalia, edema de MMII, ascitis, ingurgitación yugular; anterógrado → ↓ flujo pulmonar.' },
  ],
};

/* ───────────── 9. Trastornos hemodinámicos ───────────── */
const hemodinamicos: Tema = {
  id: 'hemodinamicos',
  era: 1,
  num: '1.9',
  titulo: 'Trastornos hemodinámicos: edema, trombosis y hemorragia',
  sistema: 'Hemodinamia',
  resumen: 'Cuando el líquido sale del vaso (edema), la sangre coagula dentro del vaso (trombo), viaja (émbolo) o sale (hemorragia).',
  ojo: ['Repaso: «Reconocer los distintos tipos de EDEMAS y en qué patologías aparecen».', 'Repaso: «Defina trombosis, tipos de trombos, cómo se producen y cómo pueden evolucionar» + macro y micro.', 'Ortiz sobre hemorragias: «¡¡ESTUDIEN, SON PREGUNTAS IDEALES PARA LOS CHOICE!!»'],
  mapa: {
    label: 'TRASTORNOS HEMODINÁMICOS', hijos: [
      {
        label: 'Edema', enf: 'edema', tono: 'azul', nota: 'líquido en el intersticio',
        hijos: [{ label: 'Trasudado', nota: 'NO inflamatorio, pobre en proteínas' }, { label: 'Exudado', nota: 'inflamatorio, rico en proteínas' }],
      },
      {
        label: 'Trombosis', enf: 'trombo', tono: 'rosa', nota: 'masa sólida in vivo (Virchow)',
        hijos: [
          { label: 'Arterial (blanco)', nota: 'plaquetas, sobre placa rota' },
          { label: 'Venoso (rojo)', nota: 'estasis, MMII profundas' },
          { label: 'Mural', nota: 'cavidades cardíacas, aorta' },
        ],
      },
      { label: 'Embolia → TEP', enf: 'tep', tono: 'lila', nota: 'émbolo en «silla de montar» → cor pulmonale agudo' },
      { label: 'Hemorragia', enf: 'hemorragia', tono: 'oro', nota: 'internas (intersticiales / cavitarias) y externas' },
    ],
  },
  entender: [
    {
      titulo: 'Para entenderlo: el edema',
      texto: 'El líquido sale del capilar según las **fuerzas de Starling**. Hay edema cuando:\n\n- ↑ **presión hidrostática** (IC, trombosis venosa) → edema de IC.\n- ↓ **presión oncótica** (↓ albúmina: síndrome nefrótico, cirrosis, desnutrición) → edema **discrásico** (por ejemplo, palpebral en la insuficiencia renal).\n- **Obstrucción linfática** → **linfedema** (un miembro).\n- ↑ **permeabilidad** (inflamación) → **exudado**.\n\n**Trasudado**: no inflamatorio, transparente, **pobre en proteínas** (densidad < 1012, proteínas < 3 g/dl). **Exudado**: inflamatorio, turbio, **rico en proteínas** y células (densidad > 1020).',
      img: im('R1/s046_3', 'esquema', 'Esquema de Ortiz: exudado vs. trasudado; edema localizado / generalizado'),
    },
    {
      titulo: 'Trombosis: tríada de Virchow',
      texto: 'Un **trombo** es una masa sólida formada **in vivo** dentro del sistema cardiovascular a partir de los componentes de la sangre. Se forma por (**tríada de Virchow**):\n\n1. **Lesión endotelial** (placa de ateroma rota, vasculitis).\n2. **Alteración del flujo** (turbulencia en arterias, **estasis** en venas).\n3. **Hipercoagulabilidad**.\n\nEl **coágulo** en cambio se forma **post mortem o fuera del vaso**: es gelatinoso, liso y no está adherido.\n\n**Evolución** del trombo: propagación, **embolización**, disolución (fibrinólisis), **organización y recanalización**.',
      img: im('R1/s047_2', 'micro', 'Trombo organizado: nuevos canales vasculares (recanalización)'),
    },
    {
      titulo: 'Hemorragias: el vocabulario',
      texto: 'Salida de sangre de los vasos al intersticio o a cavidades.\n\n**Internas intersticiales** (por tamaño): petequias (1–2 mm) < púrpuras (≥ 3 mm) < equimosis (1–2 cm, «moretón») < sufusiones (extensas). **Hematoma**: colección de sangre que forma una masa.\n\n**Internas cavitarias**: hemotórax, hemopericardio, hemoperitoneo, hemartrosis, hematocele, hematosálpinx, hematometra, hematocolpos.\n\n**Externas**: epistaxis (nariz), hemoptisis (respiratoria, con tos, roja, espumosa), hematemesis (digestiva alta, con vómito, oscura), melena (heces negras, digestiva alta), proctorragia (sangre roja rutilante por el recto), metrorragia (sangrado uterino fuera de la menstruación), menorragia (menstruación abundante), hematuria.',
      img: im('R1/s050_3', 'esquema', 'Diferencias entre hemoptisis y hematemesis'),
    },
  ],
  enfs: [
    {
      id: 'edema', nombre: 'Edema (tipos)', alias: ['edema', 'linfedema', 'edema discrasico'], organo: 'Tejido subcutáneo', origen: 'Acumulación de líquido en el intersticio.',
      macro: 'Discrásico (insuficiencia renal / síndrome nefrótico): edema palpebral, blando, generalizado. Edema de IC: en miembros inferiores, bilateral, con fóvea (godet), vespertino. Linfedema: un solo miembro, duro, por obstrucción linfática.',
      clave: 'Palpebral = renal (discrásico) · MMII bilateral con godet = IC · un miembro = linfático.',
      teoria: 'Localizado o generalizado (anasarca). Trasudado vs. exudado.',
      respuesta: 'Clínica: edema palpebral bilateral en un paciente con insuficiencia renal → edema discrásico por hipoproteinemia (↓ presión oncótica).',
      imgs: [
        im('R1/s046_1', 'clinica', 'Edema discrásico palpebral (insuficiencia renal)'),
        im('R1/s046_2', 'clinica', 'Edema de miembros inferiores con fóvea (insuficiencia cardíaca)'),
        im('R1/s046_3', 'clinica', 'Linfedema de un miembro y edema generalizado (esquema de Ortiz)'),
      ],
    },
    {
      id: 'trombo', nombre: 'Trombo / trombosis', alias: ['trombosis', 'trombo mural', 'trombo arterial', 'trombo venoso'], organo: 'Corazón / vasos', origen: 'Masa sólida formada in vivo dentro del vaso o del corazón.',
      macro: 'Masa friable, adherida a la pared, superficie rugosa con estrías alternadas claras y oscuras (LÍNEAS DE ZAHN). Mural: en orejuelas o ventrículo, sobre el endocardio.',
      micro: 'Capas alternadas de plaquetas + fibrina (claras) y glóbulos rojos (oscuras) = líneas de Zahn. Organizado: tejido de granulación con nuevos canales vasculares (recanalización).',
      clave: 'Adherido + líneas de Zahn = trombo (el coágulo post mortem es liso, gelatinoso y no adherido).',
      teoria: 'Arterial: oclusivo, rico en plaquetas (trombo BLANCO), sobre placa de ateroma rota (turbulencia → lesión endotelial → rotura de placa → trombo). Venoso (flebotrombosis): por estasis, rojo, en venas profundas de MMII; la trombosis venosa es más frecuente que la arterial. Evolución: propagación, embolización, disolución, organización y recanalización.',
      respuesta: 'Macro: masa adherida a la pared, friable, con estrías alternadas claras y oscuras (líneas de Zahn). Micro: capas de plaquetas y fibrina alternadas con capas de eritrocitos; en el organizado, tejido de granulación con recanalización. Dx: trombo (mural / arterial).',
      imgs: [
        im('R1/s047_1', 'macro', 'Corazón: trombos murales (contorno amarillo)'),
        im('R1/s047_2', 'micro', 'Trombo organizado en arteria: canales vasculares, capas de la pared rotuladas'),
        im('R1/s038_2', 'macro', 'Láminas de cátedra: congestión hepática, TEP, trombo mural en aorta, trombo arterial con líneas de Zahn'),
      ],
      confunde: ['tep'],
    },
    {
      id: 'tep', nombre: 'Tromboembolismo pulmonar (TEP)', alias: ['tep', 'embolia pulmonar', 'tromboembolia pulmonar', 'silla de montar'], organo: 'Pulmón (arteria pulmonar)', origen: 'Trombo de venas profundas de MMII que se desprende y viaja al pulmón.',
      macro: 'Émbolo en «silla de montar» en la bifurcación de la arteria pulmonar; infarto pulmonar hemorrágico, en cuña, subpleural.',
      clave: 'Origen: venas profundas de MMII. Muerte súbita: cor pulmonale agudo.',
      teoria: 'Paciente postrado/hospitalizado, posoperatorio. El émbolo masivo causa cor pulmonale agudo (falla del VD) → muerte súbita. El pulmón tiene doble circulación: el infarto aparece si hay congestión previa → es hemorrágico. Gold standard: angioTC con protocolo de TEP.',
      respuesta: 'Macro: trombo en silla de montar en la bifurcación de la arteria pulmonar; pulmón con infarto hemorrágico en cuña subpleural. Dx: tromboembolismo pulmonar (origen en venas profundas de MMII); la muerte súbita se debe a cor pulmonale agudo.',
      imgs: [
        im('R1/s014_2', 'macro', 'Infarto pulmonar hemorrágico en cuña (círculo)'),
        im('R1/s015_2', 'micro', 'Infarto pulmonar: necrosis alveolar con hemorragia'),
      ],
      confunde: ['trombo'],
    },
    {
      id: 'hemorragia', nombre: 'Hemorragias (terminología)', alias: ['hemorragia', 'hematoma', 'equimosis', 'petequia'], organo: 'Varios', origen: 'Extravasación de sangre de los vasos al intersticio o a cavidades.',
      clave: 'Por localización: internas (intersticiales y cavitarias) y externas. «Preguntas ideales para los choice».',
      teoria: 'Intersticiales: petequias, púrpuras, equimosis, sufusiones. Cavitarias: hemotórax, hemopericardio, hemoperitoneo, hemartrosis, hematocele, hematosálpinx, hematometra, hematocolpos. Externas: epistaxis, hemoptisis, hematemesis, melena, proctorragia/hematoquecia, metrorragia, menorragia, hematuria. Diabrosis: rotura de un vaso por erosión desde afuera (caverna TBC, úlcera péptica).',
      respuesta: 'Hemorragia: salida de sangre de los vasos. Hemoptisis: sangre roja, espumosa, con la tos (respiratoria). Hematemesis: sangre oscura con el vómito (digestiva alta). Melena: heces negras (digestiva alta). Proctorragia: sangre roja rutilante por el ano.',
      imgs: [
        im('R1/s050_4', 'clinica', 'Por visibilidad: hematoquecia vs. melena'),
        im('R1/s050_3', 'esquema', 'Hemoptisis vs. hematemesis'),
        im('R1/s050_1', 'esquema', 'Epistaxis'),
      ],
    },
  ],
  cuadros: [
    {
      titulo: 'Trasudado vs. exudado',
      cols: ['', 'Trasudado', 'Exudado'],
      filas: [
        ['Origen', 'No inflamatorio (presión hidrostática/oncótica)', 'Inflamatorio (↑ permeabilidad)'],
        ['Aspecto', 'Transparente', 'Turbio'],
        ['Proteínas', 'Pobre (< 3 g/dl)', 'Rico (> 3 g/dl)'],
        ['Densidad', '< 1012', '> 1020'],
        ['Células', 'Escasas', 'Abundantes (leucocitos)'],
        ['Ej.', 'IC, síndrome nefrótico, cirrosis', 'Neumonía, pleuritis, abscesos'],
      ],
    },
    {
      titulo: 'Trombo vs. coágulo',
      cols: ['', 'Trombo', 'Coágulo'],
      filas: [
        ['Dónde', 'In vivo, dentro del vaso / corazón', 'Post mortem o fuera del vaso'],
        ['Adherencia', 'Adherido a la pared', 'No adherido'],
        ['Superficie', 'Rugosa, friable, líneas de Zahn', 'Lisa, gelatinosa («grasa de pollo»)'],
      ],
    },
  ],
  preguntas: [
    { id: 'hd-f1', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 1 (2.ª tanda)`, enunciado: 'Respecto a las hemorragias, marque la CORRECTA:', opciones: ['La menorragia es el sangrado de la primera menstruación', 'La hemoptisis es sangrado del aparato digestivo alto', 'La proctorragia es sangre roja rutilante que se deposita sobre las heces', 'La metrorragia es el sangrado menstrual', 'La hematemesis es un sangrado del aparato respiratorio'], correcta: 2, explica: 'Hemoptisis = respiratoria; hematemesis = digestiva alta; menorragia = menstruación abundante; metrorragia = sangrado fuera del ciclo.' },
    { id: 'hd-f7', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 7`, enunciado: 'Hombre de 85 años cae y golpea su cabeza. La TC muestra acumulación de líquido debajo de la duramadre que comprime el hemisferio. ¿Qué describe mejor esta colección?', opciones: ['Congestión', 'Equimosis', 'Hematoma', 'Coágulo', 'Petequia'], correcta: 2, explica: 'Colección de sangre que forma una masa = hematoma (subdural).' },
    { id: 'hd-f9', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 9`, enunciado: 'La fuente habitual de émbolos pulmonares (TEP) es:', opciones: ['Sepsis puerperal', 'Venas varicosas superficiales', 'CIA', 'Venas profundas de MMII', 'Trombosis de la suprahepática'], correcta: 3, explica: 'Trombosis venosa profunda de miembros inferiores (femorales, poplíteas, ilíacas).' },
    { id: 'hd-f12', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 12 / 62 / 100`, enunciado: 'Mujer de 68 años internada 3 semanas, con disnea súbita y dolor torácico; muere en 30 min. Autopsia: trombo en «silla de montar» en la arteria pulmonar. Mecanismo de la muerte súbita:', opciones: ['Cor pulmonale agudo', 'Edema intersticial', 'Atelectasia', 'Infarto hemorrágico', 'Broncoconstricción'], correcta: 0, explica: 'La obstrucción brusca de la arteria pulmonar sobrecarga el VD → falla aguda (cor pulmonale agudo).' },
    { id: 'hd-f109', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 109`, enunciado: 'Trastornos hemodinámicos, señale la correcta:', opciones: ['Diabrosis es la erosión de la pared vascular de adentro hacia afuera', 'El gold standard para el diagnóstico de TEP es la angioTC de tórax con protocolo de TEP', 'El trasudado tiene como principal etiología los cuadros inflamatorios', 'Epistaxis es un vómito sanguinolento', 'El exudado es la forma más común de edema'], correcta: 1, explica: 'Diabrosis es de afuera hacia adentro (caverna, úlcera); el trasudado es NO inflamatorio; epistaxis es sangrado nasal.' },
    { id: 'hd-f114', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 114`, enunciado: 'Señale la correcta sobre trombosis:', opciones: ['El desprendimiento de parte de un trombo causa el 50% de las embolias', 'La flebotrombosis es más común en venas superficiales de MMII', 'La trombosis venosa es más común que la arterial', 'Los trombos más comunes son los blancos o fibrinosos', 'El coágulo es una forma sólida que ocurre in vivo'], correcta: 2, explica: 'La trombosis venosa (profunda) es más frecuente. Casi todas las embolias (≈99%) son tromboembolias; el coágulo es post mortem.' },
    { id: 'hd-d1', tipo: 'dev', origen: 'ortiz', fuente: 'Repaso 1ª ERA 2026 · diap. 47', enunciado: 'Definí trombosis, los tipos de trombos, cómo se producen y cómo pueden evolucionar.', explica: 'Consigna del repaso.', modelo: 'Trombosis: formación in vivo de una masa sólida a partir de los componentes de la sangre dentro del sistema cardiovascular. Se produce por la tríada de Virchow: lesión endotelial, alteración del flujo (turbulencia/estasis) e hipercoagulabilidad. Tipos: arteriales (blancos, ricos en plaquetas, oclusivos, sobre placa de ateroma rota), venosos (rojos, por estasis, venas profundas de MMII) y murales (cavidades cardíacas, aorta). Macro: masa adherida con líneas de Zahn; micro: capas de plaquetas-fibrina y eritrocitos. Evolución: propagación, embolización, disolución, organización y recanalización.' },
  ],
};

/* ───────────── 10. Inflamación ───────────── */
const inflamacion: Tema = {
  id: 'inflamacion',
  era: 1,
  num: '1.10',
  titulo: 'Inflamación',
  sistema: 'Inflamación',
  resumen: 'Respuesta vascular y celular frente a una noxa: aguda (exudado, neutrófilos) o crónica (linfocitos, macrófagos, fibrosis, granulomas); repara con tejido de granulación y cicatriz.',
  ojo: ['En los repasos de Ortiz, inflamación aparece sobre todo a través de los GRANULOMAS (tema 1.11) y el exudado/trasudado. Imágenes de este tema: apunte de la cátedra (🔵).', 'Final 2018 (neumonía): fases: congestión, alveolitis fibrinoeritrocitaria, fibrinoleucocitaria y restitutio.'],
  mapa: {
    label: 'INFLAMACIÓN', hijos: [
      {
        label: 'Aguda', tono: 'rosa', nota: 'vasodilatación, ↑ permeabilidad, NEUTRÓFILOS',
        hijos: [
          { label: 'Serosa', nota: 'líquido pobre en células (ampolla)' },
          { label: 'Fibrinosa', enf: 'neumonia-lobar', nota: 'fibrina (neumonía lobar, pericarditis)' },
          { label: 'Purulenta', enf: 'nec-licuefactiva', nota: 'pus / absceso' },
          { label: 'Úlcera', nota: 'pérdida del epitelio' },
        ],
      },
      { label: 'Crónica', tono: 'azul', nota: 'linfocitos, plasmocitos, macrófagos + fibrosis', hijos: [{ label: 'Granulomatosa', nota: 'tema 1.11' }] },
      {
        label: 'Reparación', tono: 'verde',
        hijos: [
          { label: 'Tejido de granulación', nota: 'capilares nuevos + fibroblastos' },
          { label: 'Cicatriz / queloide', enf: 'queloide' },
        ],
      },
    ],
  },
  entender: [
    {
      titulo: 'Para entenderlo',
      texto: 'La inflamación es la respuesta del tejido vascularizado para **eliminar la noxa y reparar**. Los signos cardinales: **rubor, calor, tumor, dolor** y pérdida de la función.\n\n**Fase vascular**: vasodilatación (rubor, calor) y **↑ permeabilidad** → sale líquido rico en proteínas = **exudado** (tumor).\n\n**Fase celular**: los **neutrófilos** marginan, ruedan, se adhieren, atraviesan el endotelio (diapédesis) y migran por **quimiotaxis** (C5a, LTB4, IL-8) → **fagocitan**.\n\nSi la noxa persiste → **crónica**: linfocitos, plasmocitos y **macrófagos**, con destrucción y **fibrosis** simultáneas.',
    },
    {
      titulo: 'Neumonía lobar: la inflamación aguda en un órgano',
      texto: 'Las fases que pregunta el final 2018:\n\n1. **Congestión**: capilares dilatados, líquido y pocas bacterias en el alvéolo.\n2. **Hepatización roja** = alveolitis **fibrinoeritrocitaria**: alvéolos llenos de fibrina, glóbulos rojos y neutrófilos → pulmón rojo y firme como hígado.\n3. **Hepatización gris** = alveolitis **fibrinoleucocitaria**: se lisan los GR, predominan fibrina y neutrófilos → pulmón gris.\n4. **Resolución (restitutio ad integrum)**: el exudado se digiere y reabsorbe.',
      img: im('A1/p145_6', 'micro', 'Alvéolos con exudado fibrinoleucocitario (alveolitis fibrinoleucocitaria)'),
    },
    {
      titulo: 'Reparación',
      texto: 'Si no hay restitución ad integrum, se forma **tejido de granulación**: capilares neoformados + fibroblastos + células inflamatorias en un estroma edematoso (macro: «granulaciones» rojizas que sangran fácilmente).\n\nCon el tiempo las fibras colágenas se espesan, desaparecen vasos y células → **cicatriz** (blanco nacarada).\n\nAlteraciones: **cicatriz hipertrófica** (no supera los bordes de la herida) y **queloide** (elevación lisa, brillante, dura, que crece más allá de la herida y tiende a recidivar).',
      img: im('A1/p152_8', 'micro', 'Fibrosis (colágeno en azul, tricrómico)'),
    },
  ],
  enfs: [
    {
      id: 'neumonia-lobar', nombre: 'Neumonía lobar (inflamación aguda fibrinosa)', alias: ['neumonia', 'neumonia lobar', 'hepatizacion'], organo: 'Pulmón', origen: 'Inflamación aguda exudativa de todo un lóbulo (Streptococcus pneumoniae).',
      macro: 'Un lóbulo entero consolidado, firme, de aspecto hepático: rojo (hepatización roja) o gris (hepatización gris), bien delimitado por la cisura.',
      micro: 'Alvéolos ocupados por exudado fibrinoleucocitario (fibrina + neutrófilos) con septos conservados.',
      clave: 'Lóbulo completo consolidado + alvéolos llenos de neutrófilos y fibrina.',
      teoria: 'Fases: congestión → hepatización roja (fibrinoeritrocitaria) → hepatización gris (fibrinoleucocitaria) → resolución.',
      respuesta: 'Macro: lóbulo pulmonar consolidado, firme, de color gris, delimitado por la cisura. Micro: alvéolos ocupados por exudado fibrinoleucocitario con septos conservados. Dx: neumonía lobar en fase de hepatización gris (inflamación aguda fibrinopurulenta).',
      imgs: [
        im('A1/p145_2', 'macro', 'Pulmón con neumonía (consolidación)'),
        im('A1/p145_4', 'macro', 'Neumonía lobar: lóbulo inferior consolidado'),
        im('A1/p145_6', 'micro', 'Alveolitis fibrinoleucocitaria'),
        im('A1/p144_2', 'micro', 'Exudado inflamatorio agudo: neutrófilos y fibrina'),
      ],
      confunde: ['nec-licuefactiva', 'eap'],
    },
    {
      id: 'queloide', nombre: 'Queloide (cicatrización anormal)', alias: ['queloide', 'cicatriz hipertrofica'], organo: 'Piel', origen: 'Exceso de colágeno durante la reparación.',
      macro: 'Elevación lisa, brillante, dura, rosada u oscura, que sobrepasa los límites de la herida (ej.: lóbulo de la oreja).',
      micro: 'Gruesos haces de colágeno hialinizado desordenados en la dermis.',
      clave: 'Crece MÁS ALLÁ de la herida y recidiva (la hipertrófica no).',
      respuesta: 'Macro: nódulo elevado, liso, brillante y duro en el lóbulo de la oreja, que excede la cicatriz original. Dx: queloide (cicatrización anormal por exceso de colágeno).',
      imgs: [im('A1/p153_4', 'clinica', 'Queloide en el lóbulo de la oreja')],
    },
  ],
  cuadros: [
    {
      titulo: 'Inflamación aguda vs. crónica',
      cols: ['', 'Aguda', 'Crónica'],
      filas: [
        ['Duración', 'Horas a días', 'Semanas a años'],
        ['Células', 'Neutrófilos', 'Linfocitos, plasmocitos, macrófagos'],
        ['Lesión', 'Exudado, edema', 'Destrucción + fibrosis + angiogénesis'],
        ['Ej.', 'Neumonía lobar, absceso', 'TBC (granuloma), gastritis crónica'],
      ],
    },
  ],
  preguntas: [
    { id: 'inf-1', tipo: 'mc', origen: 'nueva', enunciado: 'La hepatización gris de la neumonía lobar corresponde a una alveolitis:', opciones: ['Fibrinoeritrocitaria', 'Fibrinoleucocitaria', 'Granulomatosa', 'Serosa'], correcta: 1, explica: 'Roja = fibrina + GR; gris = fibrina + neutrófilos (GR lisados).' },
    { id: 'inf-2', tipo: 'mc', origen: 'nueva', enunciado: 'La célula característica de la inflamación aguda es:', opciones: ['Linfocito', 'Plasmocito', 'Neutrófilo', 'Célula gigante de Langhans'], correcta: 2, explica: 'Los PMN neutrófilos llegan primero (6–24 h).' },
    { id: 'inf-3', tipo: 'mc', origen: 'nueva', enunciado: 'El tejido de granulación está formado por:', opciones: ['Granulomas epitelioides', 'Capilares neoformados, fibroblastos y células inflamatorias', 'Colágeno hialinizado acelular', 'Necrosis caseosa'], correcta: 1, explica: 'No confundir tejido de granulación (reparación) con granuloma (inflamación crónica).' },
    { id: 'inf-d1', tipo: 'dev', origen: 'nueva', enunciado: 'Describí las fases de la neumonía lobar.', explica: 'Final 2018.', modelo: 'Congestión (capilares dilatados, edema alveolar con bacterias); hepatización roja o alveolitis fibrinoeritrocitaria (alvéolos con fibrina, eritrocitos y neutrófilos; pulmón rojo y firme); hepatización gris o alveolitis fibrinoleucocitaria (fibrina y neutrófilos, GR lisados; pulmón gris); resolución o restitutio ad integrum (digestión enzimática y reabsorción del exudado).' },
  ],
};

/* ───────────── 11. TBC y granulomas ───────────── */
const tbc: Tema = {
  id: 'tbc',
  era: 1,
  num: '1.11',
  titulo: 'Tuberculosis y granuloma de cuerpo extraño',
  sistema: 'Inflamación',
  resumen: 'Inflamación crónica granulomatosa: el granuloma tuberculoso (con necrosis caseosa) y el de cuerpo extraño (material extraño con células gigantes).',
  ojo: ['Repaso: «Nombre por lo menos 3 tipos de granulomas que conozca».', 'Ortiz: «Recordar que como vimos TBC en los tipos de necrosis, también pueden estar estas imágenes en el examen».', 'Final 2018: TBC: complejo de Ghon, pruebas diagnósticas, vacuna, evolución.'],
  mapa: {
    label: 'INFLAMACIÓN GRANULOMATOSA', nota: 'macrófagos epitelioides + células gigantes + linfocitos',
    hijos: [
      {
        label: 'Granuloma inmunitario', tono: 'lila', nota: 'hipersensibilidad tipo IV',
        hijos: [
          { label: 'TBC primaria', enf: 'tbc-primaria', nota: 'complejo de Ghon' },
          { label: 'TBC secundaria', enf: 'tbc-secundaria', nota: 'vértice, cavernas' },
          { label: 'Otros', nota: 'lepra, sífilis (goma), sarcoidosis, micosis' },
        ],
      },
      { label: 'Granuloma a cuerpo extraño', enf: 'granuloma-cuerpo-extrano', tono: 'oro', nota: 'suturas, talco · gigantes tipo cuerpo extraño' },
    ],
  },
  entender: [
    {
      titulo: 'Para entenderlo',
      texto: 'Los **granulomas** se originan como respuesta a **infecciones crónicas** o a materiales que no se pueden degradar: tienden a **aislar la noxa**, evitan su diseminación y protegen los tejidos.\n\nSus células principales son los **macrófagos** y los **linfocitos**. Los macrófagos activados se transforman en **células epitelioides** (citoplasma rosado amplio, núcleo alargado «en suela de zapato») y se fusionan formando **células gigantes multinucleadas**:\n\n- **Langhans**: núcleos en **herradura** en la periferia (TBC).\n- **Tipo cuerpo extraño**: núcleos **desordenados** en todo el citoplasma.',
      img: im('R1/s040_1', 'esquema', 'Texto del repaso de Ortiz sobre granulomas'),
    },
    {
      titulo: 'Tuberculosis: primaria y secundaria',
      texto: '**Mycobacterium tuberculosis** se transmite por vía aérea.\n\n**Primaria** (primer contacto, generalmente niños): el bacilo se implanta en el espacio aéreo **subpleural**, cerca de la cisura (parte inferior del lóbulo superior o superior del inferior) → **foco de Ghon** (1–1,5 cm, gris-blanquecino) + adenopatía hiliar caseosa = **COMPLEJO DE GHON**. Suele curar con fibrosis y calcificación.\n\n**Secundaria** (reactivación o reinfección en un sensibilizado): **vértices** pulmonares, necrosis caseosa extensa que se vacía por un bronquio → **cavernas**; puede diseminarse (miliar).\n\n**Diagnóstico**: baciloscopía (Ziehl-Neelsen) y **cultivo** (gold standard: BACTEC / Löwenstein); PPD = infección, no enfermedad. **Vacuna BCG** al nacer.',
      img: im('R1/s032_1', 'esquema', 'TBC primaria: foco de Ghon y complejo de Ghon (repaso)'),
    },
  ],
  enfs: [
    {
      id: 'tbc-primaria', nombre: 'Tuberculosis primaria (complejo de Ghon)', alias: ['complejo de ghon', 'foco de ghon', 'tbc primaria'], organo: 'Pulmón + ganglio hiliar', origen: 'Primoinfección por M. tuberculosis.',
      macro: 'Foco subpleural de 1–1,5 cm, gris-blanquecino, con necrosis caseosa central, cerca de la cisura + ganglios hiliares aumentados con necrosis caseosa.',
      micro: 'Granulomas con necrosis caseosa central, células epitelioides, células gigantes de Langhans y corona de linfocitos.',
      clave: 'Foco de Ghon + adenopatía hiliar = complejo de Ghon.',
      teoria: 'Generalmente asintomática y cura con fibrosis/calcificación (complejo de Ranke). En inmunodeprimidos: primaria progresiva.',
      respuesta: 'Macro: pulmón con foco subpleural blanco-amarillento caseoso y ganglios hiliares aumentados con necrosis caseosa. Dx: tuberculosis primaria (complejo de Ghon).',
      imgs: [im('R1/s032_1', 'macro', 'Tuberculosis primaria: foco de Ghon (esquema y pieza)')],
      confunde: ['tbc-secundaria'],
    },
    {
      id: 'tbc-secundaria', nombre: 'Tuberculosis secundaria (cavitaria)', alias: ['tbc secundaria', 'tuberculosis cavitaria', 'caverna tuberculosa', 'tuberculosis'], organo: 'Pulmón (vértices)', origen: 'Reactivación o reinfección en un huésped sensibilizado.',
      macro: 'Vértices pulmonares con múltiples zonas blanco-amarillentas de CASEIFICACIÓN, cavitaciones (cavernas) y fibrosis.',
      micro: 'Granulomas confluentes con necrosis caseosa central, células epitelioides, células gigantes multinucleadas de Langhans y linfocitos periféricos.',
      clave: 'Cavernas en el vértice + granulomas caseificantes con Langhans.',
      teoria: 'Diseminación: bronquial, miliar (hematógena). Gold standard diagnóstico: cultivo (BACTEC).',
      respuesta: 'Macro: pulmón con múltiples focos blanco-amarillentos de caseificación y cavitaciones en los vértices. Micro: granulomas con necrosis caseosa central rodeada de macrófagos epitelioides, células gigantes de Langhans y linfocitos. Dx: tuberculosis secundaria.',
      imgs: [
        im('R1/s033_1', 'macro', 'TBC secundaria: zonas de caseificación y cavitaciones (pulmones)'),
        im('R1/s034_1', 'micro', 'Granuloma tuberculoso rotulado: necrosis caseosa, células epitelioides, Langhans, linfocitos'),
        im('A1/p149_2', 'micro', 'Granuloma tuberculoso con células gigantes de Langhans (apunte)'),
        im('R1/s016_1', 'macro', 'Pulmón con múltiples focos caseosos'),
      ],
      confunde: ['tbc-primaria', 'nec-caseosa'],
    },
    {
      id: 'granuloma-cuerpo-extrano', nombre: 'Granuloma de cuerpo extraño', alias: ['granuloma a cuerpo extraño', 'cuerpo extraño', 'granuloma por sutura'], organo: 'Tejido conectivo', origen: 'Material no degradable (hilos de sutura, talco).',
      micro: 'Material extraño (hilos de sutura, refringente) rodeado de macrófagos y células gigantes multinucleadas tipo cuerpo extraño (núcleos desordenados), con fibrosis; SIN necrosis caseosa.',
      clave: 'Se VE el material extraño dentro o junto a las células gigantes; no hay caseosis.',
      teoria: 'No es inmunitario: es una reacción a cuerpo extraño. Ej.: suturas, talco en cirugías; el tofo gotoso es un ejemplo de reacción similar.',
      respuesta: 'Micro: hilos de sutura rodeados por macrófagos y células gigantes multinucleadas de tipo cuerpo extraño, con fibrosis y sin necrosis caseosa. Dx: granuloma a cuerpo extraño.',
      imgs: [im('R1/s041_1', 'micro', 'Granuloma por hilos de sutura (cuerpo extraño)', { marcas: [{t: 'circ', x: 70, y: 25, r: 11, txt: 'hilos de sutura', ly: 8}, {t: 'circ', x: 50, y: 62, r: 9, txt: 'célula gigante', ly: 46}] })],
      confunde: ['tbc-secundaria', 'tofo-gotoso'],
    },
  ],
  cuadros: [
    {
      titulo: 'Granuloma tuberculoso vs. de cuerpo extraño',
      cols: ['', 'Tuberculoso', 'Cuerpo extraño'],
      filas: [
        ['Causa', 'M. tuberculosis (inmunitario, hipersensibilidad IV)', 'Material inerte: suturas, talco'],
        ['Centro', 'NECROSIS CASEOSA', 'El material extraño'],
        ['Célula gigante', 'Langhans: núcleos en herradura periférica', 'Tipo cuerpo extraño: núcleos desordenados'],
        ['Otros', 'Epitelioides + corona de linfocitos', 'Macrófagos + fibrosis'],
      ],
    },
    {
      titulo: 'TBC primaria vs. secundaria',
      cols: ['', 'Primaria', 'Secundaria'],
      filas: [
        ['Quién', 'No sensibilizado (niño)', 'Sensibilizado (reactivación/reinfección)'],
        ['Dónde', 'Subpleural, cerca de la cisura', 'Vértices'],
        ['Lesión', 'Complejo de Ghon (foco + ganglio)', 'Caseificación extensa, cavernas'],
        ['Evolución', 'Fibrosis y calcificación', 'Cavitación, diseminación (miliar)'],
      ],
    },
  ],
  preguntas: [
    { id: 'tbc-f143', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 15 / 143`, enunciado: 'Con respecto a la tuberculosis, marque la correcta:', opciones: ['La vacunación en el RN es a las dos semanas de vida', 'El método gold standard para el diagnóstico es el cultivo (BACTEC)', 'Se diagnostica exclusivamente con Rx de tórax', 'La tuberculina es el método gold standard', 'Las manifestaciones clínicas aparecen en la infección tuberculosa'], correcta: 1, explica: 'El cultivo es el gold standard. La BCG se da al nacer; la PPD indica infección (no enfermedad).' },
    { id: 'tbc-1', tipo: 'mc', origen: 'nueva', enunciado: 'El complejo de Ghon está formado por:', opciones: ['Caverna apical + fibrosis', 'Foco subpleural + adenopatía hiliar caseosa', 'Granulomas miliares', 'Foco de Simon apical'], correcta: 1, explica: 'Foco de Ghon (parénquima) + ganglios hiliares = complejo de Ghon (TBC primaria).' },
    { id: 'tbc-2', tipo: 'mc', origen: 'nueva', enunciado: 'Célula gigante con núcleos dispuestos en herradura en la periferia:', opciones: ['Tipo cuerpo extraño', 'Langhans', 'Reed-Sternberg', 'Aschoff'], correcta: 1, explica: 'Langhans es típica del granuloma tuberculoso.' },
    { id: 'tbc-d1', tipo: 'dev', origen: 'ortiz', fuente: 'Repaso 1ª ERA 2026 · diap. 40', enunciado: 'Nombrá por lo menos 3 tipos de granulomas que conozcas.', explica: 'Consigna del repaso.', modelo: 'Granuloma tuberculoso (caseificante, con células de Langhans); granuloma a cuerpo extraño (suturas, talco, con células gigantes de tipo cuerpo extraño); granulomas de la lepra, sífilis (goma), sarcoidosis (no caseificante) y micosis (histoplasmosis).' },
    { id: 'tbc-d2', tipo: 'dev', origen: 'nueva', enunciado: 'Describí la micro del granuloma tuberculoso.', explica: 'Lámina clásica.', modelo: 'Lesión nodular con necrosis caseosa central (material eosinófilo amorfo sin contornos celulares), rodeada por macrófagos epitelioides, células gigantes multinucleadas de Langhans (núcleos en herradura periférica) y una corona de linfocitos, con fibrosis periférica.' },
  ],
};

/* ───────────── 12. Complementarios de ERA 1 (teoría de finales) ───────────── */
const complementos1: Tema = {
  id: 'complementos1',
  era: 1,
  num: '1.12',
  titulo: 'Complementarios: shock, amiloidosis, sífilis y Chagas',
  sistema: 'Teoría de finales',
  resumen: 'Temas del apunte de ERA 1 que aparecen en los finales anteriores aunque no estén en los repasos de Ortiz. Solo lo que se pregunta.',
  ojo: ['No están en tu temario manuscrito ni en el repaso de Ortiz, pero aparecen en el temario del final 2018 y en los finales recopilados. Prioridad BAJA: leelos el día de «completar ERA 1».'],
  sinOrtiz: true,
  mapa: {
    label: 'COMPLEMENTARIOS ERA 1', hijos: [
      { label: 'Shock', tono: 'rosa', nota: 'hipovolémico, cardiogénico, séptico, anafiláctico, neurogénico' },
      { label: 'Amiloidosis', tono: 'lila', nota: 'proteína fibrilar · rojo Congo: birrefringencia verde manzana' },
      { label: 'Sífilis', tono: 'oro', nota: 'chancro duro · endarteritis obliterante · goma' },
      { label: 'Chagas', tono: 'verde', nota: 'T. cruzi · chagoma · miocardiopatía dilatada' },
    ],
  },
  entender: [
    {
      titulo: 'Shock',
      texto: 'Hipoperfusión tisular generalizada por **↓ gasto cardíaco o ↓ volumen circulante efectivo**.\n\n- **Hipovolémico**: hemorragia, quemaduras, deshidratación.\n- **Cardiogénico**: falla de bomba (IAM). Es la **causa principal de muerte en pacientes internados con IAM**, sobre todo con supra ST.\n- **Séptico**: endotoxinas → vasodilatación.\n- **Anafiláctico**: hipersensibilidad **tipo I** (IgE).\n- **Neurogénico**: pérdida del tono vascular (lesión medular).\n\nMorfología: necrosis tubular aguda, pulmón de shock (daño alveolar difuso), úlceras de estrés, necrosis centrolobulillar.',
    },
    {
      titulo: 'Amiloidosis',
      texto: 'Depósito **extracelular** de proteínas fibrilares insolubles (lámina β plegada). Macro: órganos grandes, firmes, céreos («riñón/bazo lardáceo»). Micro: material **amorfo eosinófilo hialino** extracelular; con **rojo Congo** se tiñe de rojo y con luz polarizada da **birrefringencia verde manzana**.\n\nTipos: AL (primaria, cadenas livianas, mieloma), AA (secundaria a inflamación crónica: TBC, artritis reumatoidea), hereditaria, de hemodiálisis (β2-microglobulina), senil. El riñón es el órgano más afectado → síndrome nefrótico.',
    },
    {
      titulo: 'Sífilis',
      texto: '*Treponema pallidum*, ITS. **Primaria**: **chancro duro**, indoloro, que cicatriza en 3–6 semanas. **Secundaria**: lesiones cutaneomucosas (roséola, condiloma plano), aquí se ven treponemas en campo oscuro. **Terciaria**: goma (granuloma con necrosis), aortitis, neurosífilis. Lesión histológica característica: **endarteritis obliterante** con infiltrado de **plasmocitos**.\n\nCongénita: tríada de Hutchinson (dientes de Hutchinson, queratitis intersticial, sordera). Diagnóstico: VDRL (no treponémica, para seguimiento) y **FTA-Abs** (treponémica: más sensible y específica).',
    },
    {
      titulo: 'Enfermedad de Chagas-Mazza',
      texto: '*Trypanosoma cruzi*, transmitido por la vinchuca (*Triatoma infestans*), viviendas de barro. **Aguda**: chagoma de inoculación (indoloro) o **signo de Romaña** (edema bipalpebral unilateral), fiebre, adenopatías, hepatoesplenomegalia; diagnóstico directo (microhematocrito, Strout). **Crónica**: **miocardiopatía chagásica dilatada** (arritmias; el signo de ECG más constante es el **bloqueo de rama derecha**), megaesófago y megacolon. Congénita por vía transplacentaria. Tratamiento: benznidazol / nifurtimox (fase aguda y congénita).',
    },
  ],
  enfs: [],
  preguntas: [
    { id: 'cp-f59', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 59`, enunciado: 'El agente causal de la enfermedad de Chagas es el protozoo:', opciones: ['Cryptosporidium parvum', 'Toxoplasma gondii', 'Trypanosoma cruzi', 'Plasmodium falciparum'], correcta: 2, explica: 'T. cruzi, transmitido por Triatoma infestans.' },
    { id: 'cp-f32', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 32`, enunciado: '¿Cuál es la arritmia/alteración más frecuente en la miocardiopatía chagásica?', opciones: ['Fibrilación ventricular', 'Bloqueo de rama derecha', 'Bloqueo AV completo', 'Fibrilación auricular', 'Bloqueo de rama izquierda'], correcta: 1, explica: 'El bloqueo de rama derecha (con hemibloqueo anterior izquierdo) es el hallazgo más constante.' },
    { id: 'cp-f133', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 133`, enunciado: 'Niño de 9 años que vive en una casa de barro con edema bipalpebral izquierdo, adenopatía cervical, hepatoesplenomegalia y edemas. ¿Qué es más probable que desarrolle en la adultez?', opciones: ['Meningitis', 'Miocardiopatía dilatada', 'Artritis crónica', 'Abscesos cerebrales', 'Úlceras mucocutáneas'], correcta: 1, explica: 'Signo de Romaña = Chagas agudo; en la fase crónica, miocardiopatía dilatada.' },
    { id: 'cp-f119', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 119`, enunciado: 'Señale la correcta sobre SHOCK:', opciones: ['En el shock anafiláctico se desencadena una hipersensibilidad tipo IV', 'El shock hipóxico empeora con la administración de O2', 'El síndrome de disfunción multiorgánica tiene mortalidad del 100%', 'El shock cardiogénico es la causa principal de muerte en pacientes hospitalizados con IAM, especialmente con supra ST', 'En el shock cardiogénico la mortalidad es del 50%'], correcta: 3, explica: 'El anafiláctico es tipo I. El cardiogénico es la principal causa de muerte intrahospitalaria del IAM.' },
    { id: 'cp-f113', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 113`, enunciado: 'Señale la opción correcta sobre sífilis:', opciones: ['El chancro es blando y causa dolor', 'La lesión patognomónica es la endarteritis obliterante', 'El chancro cicatriza en 2 a 3 semanas', 'La lesión patognomónica es el chancro', 'El gold standard de diagnóstico es la VDRL'], correcta: 1, explica: 'Según la cátedra, la lesión histológica característica es la endarteritis obliterante (con plasmocitos). El chancro sifilítico es DURO e indoloro.' },
    { id: 'cp-f30', tipo: 'mc', origen: 'final', fuente: `${F} · preg. 30`, enunciado: 'Varón de 68 años con IAM confirmado no puede mantener la presión arterial y muere a las 24 h. Autopsia: área blanda de necrosis en el VI. ¿Causa de muerte?', opciones: ['Shock cardiogénico', 'Shock séptico', 'Edema pulmonar', 'Shock hipovolémico', 'Shock neurogénico'], correcta: 0, explica: 'Falla de bomba por necrosis extensa del VI.' },
  ],
};

export const ERA1: Era = {
  n: 1,
  titulo: 'Primera ERA',
  sub: 'Lesión celular, metabolismo, hemodinamia e inflamación',
  mapa: {
    label: 'PATOLOGÍA GENERAL (ERA 1)',
    hijos: [
      { label: 'Lesión celular', tono: 'rosa', hijos: [{ label: 'Adaptaciones' }, { label: 'Necrosis (5 tipos)' }, { label: 'Gangrena seca / húmeda' }] },
      { label: 'Metabolismo', tono: 'oro', hijos: [{ label: 'Gota' }, { label: 'Diabetes' }, { label: 'Lípidos: esteatosis, cirrosis, ateroma' }, { label: 'Pigmentos e ictericia' }] },
      { label: 'Hemodinamia', tono: 'azul', hijos: [{ label: 'Insuficiencia cardíaca' }, { label: 'Edema, trombosis, embolia, hemorragia' }] },
      { label: 'Inflamación', tono: 'lila', hijos: [{ label: 'Aguda / crónica / reparación' }, { label: 'Granulomas: TBC y cuerpo extraño' }] },
    ],
  },
  temas: [injuria, necrosis, gangrena, gota, diabetes, lipidos, pigmentos, ic, hemodinamicos, inflamacion, tbc, complementos1],
};
