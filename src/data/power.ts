/* Teoría de los PowerPoints de Ortiz para la instancia de CHOICE.
   Incluye el texto que está dentro de las imágenes de las diapositivas. Donde la diapositiva tiene un error, va un «Ojo». */
import type { Pregunta, Slide, Tema } from './tipos';

const POWER: Record<string, Slide[]> = {
  ic: [
    {
      titulo: 'Insuficiencia cardíaca: causas y compensación',
      texto: '**Definición**: el corazón no puede eyectar la sangre suficiente para las necesidades metabólicas. **Sistólica**: cae la contracción (baja la fracción de eyección). **Diastólica**: no se expande ni se llena.\n\n- **Primarias**: cardiopatía isquémica (la más frecuente).\n- **Sobrecarga de presión**: HTA (la más frecuente), estenosis → hipertrofia **concéntrica** (solo se engrosa la pared).\n- **Sobrecarga de volumen**: insuficiencias valvulares, cortocircuitos → hipertrofia **excéntrica** (hipertrofia + dilatación).\n- **Falla de llenado**: pericarditis constrictiva, taponamiento.\n\n**Compensa con**: hipertrofia, sistema renina-angiotensina-aldosterona (retiene Na y agua) y catecolaminas. El miocardio hipertrófico consume más oxígeno con los **mismos capilares**: es más vulnerable a la hipoxia.',
    },
  ],
  neoplasias: [
    {
      titulo: 'Nomenclatura: cómo se arma el nombre',
      texto: '**Tumor no es lo mismo que neoplasia**: tumor es un término macroscópico (aumento de volumen). No todo tumor es neoplasia ni toda neoplasia forma tumor.\n\n- **Benigno**: célula de origen + **oma** (lipoma, condroma, osteoma, leiomioma). **Adenoma**: de glándulas. **Papiloma**: proyecciones digitiformes. **Cistoadenoma**: masas quísticas.\n- **Maligno epitelial** = **carcinoma**. **Maligno mesenquimático** = **sarcoma**.\n- **Excepciones (malignos que terminan en -oma)**: linfoma, melanoma, seminoma, mesotelioma. Leucemia tampoco sigue la regla.\n- **Mixtos, de una sola capa germinal**: adenoma pleomorfo, Wilms. **De más de una capa**: teratoma.\n- **Hamartoma**: tejido normal del lugar, desorganizado. **Coristoma**: tejido normal en un lugar anormal (páncreas ectópico).',
    },
    {
      titulo: 'Atipia y síndromes paraneoplásicos',
      texto: '**Diferenciación**: cuánto se parece la célula neoplásica a la normal. **Anaplasia**: falta de diferenciación.\n\n**Atipia**: macronúcleo, hipercromasia, membrana nuclear irregular, nucléolos prominentes, aumento de la relación núcleo/citoplasma, mitosis atípicas.\n\n**Paraneoplásicos**:\n- **Cushing (ACTH) y SIADH**: carcinoma de células pequeñas de pulmón.\n- **Hipercalcemia**: epidermoide de pulmón, mama, riñón.\n- **Policitemia**: carcinoma renal, hemangioblastoma cerebeloso, hepatocarcinoma.\n- **Acantosis nigricans**: carcinoma gástrico.\n- **Miastenia**: timoma.\n- **Trombosis migratoria (Trousseau)**: páncreas, pulmón.',
    },
  ],
  cardiovascular: [
    {
      titulo: 'Anginas y diagnóstico del infarto',
      texto: '**Angina**: dolor por isquemia transitoria (15 segundos a 15 minutos) que **no llega a necrosar**.\n\n- **Estable**: desequilibrio entre perfusión y demanda; aparece con el **esfuerzo** y **calma con el reposo**.\n- **Inestable**: **rotura de placa**; dura más y aparece con menor esfuerzo o en reposo.\n- **Prinzmetal**: **espasmo** coronario; en reposo.\n\n**Formas de cardiopatía isquémica**: angina, IAM, cardiopatía isquémica crónica y muerte súbita.\n\n**Diagnóstico de IAM**: dolor de más de 30 minutos + cambios en el ECG + **troponina y CK-MB**.\n\n**Clasificación de ella**: **reciente** (24 h a 1 semana), **en evolución** (pasada la 1.ª semana), **antiguo** (4 semanas o más).\n\n**Factores de riesgo**: HTA, tabaco, diabetes, LDL alto, HDL bajo, edad, sexo masculino, sedentarismo, obesidad.',
    },
    {
      titulo: 'Cardiopatías congénitas',
      texto: '**De izquierda a derecha (sin cianosis al inicio)**: **CIV** (la más frecuente; 90 % membranosa), CIA, conducto arterioso persistente. Con los años hay hipertensión pulmonar y el flujo **se invierte**: **síndrome de Eisenmenger** (cianosis tardía).\n\n**De derecha a izquierda (cianosis temprana)**: **tetralogía de Fallot**, transposición de grandes vasos, atresia tricuspídea. Dan acropaquia, policitemia y **embolia paradójica**.\n\n**Obstructivas**: coartación de aorta, estenosis pulmonar.\n\n**Fallot**: CIV + estenosis pulmonar + aorta que cabalga la CIV + hipertrofia del VD. Corazón **«en bota»**. La gravedad depende de la estenosis pulmonar.\n\nAneuploidía más asociada: **Down**.',
    },
  ],
  valvulopatias: [
    {
      titulo: 'Valvulopatías: sobrecarga y clínica',
      texto: '**Estenosis**: no abre bien → sobrecarga de **presión**. **Insuficiencia**: no cierra bien → sobrecarga de **volumen**.\n\n- **Estenosis aórtica** (la más frecuente): menores de 70 años, **bicúspide**; mayores, **calcificada**. Hipertrofia concéntrica del VI. Angina, síncope, disnea.\n- **Estenosis mitral**: **fiebre reumática**. Dilata la AI → fibrilación auricular, trombos, hemoptisis; disfonía por compresión del laríngeo (**Ortner**).\n- **Insuficiencia mitral**: prolapso, fiebre reumática, IC.\n- **Insuficiencia aórtica**: dilatación de la aorta ascendente (HTA, Marfan).\n\n**Prolapso mitral**: válvula «en paracaídas», Marfan; casi siempre asintomático; cerca del 3 % se complica (endocarditis, insuficiencia, arritmias).\n\n**Calcificada vs. reumática**: en la calcificada las comisuras **no** se fusionan.',
    },
  ],
  digestivo: [
    {
      titulo: 'Boca, salivales y esófago',
      texto: '- **Herpes simple 1**: vesículas que se ulceran; queda latente en ganglios nerviosos. **Muguet**: *Candida*, parches blancos (diabetes, HIV). **Koplik**: sarampión. **Mucocele**: obstrucción de una salival menor, labio inferior.\n- **Leucoplasia** (blanca) y **eritroplasia** (roja, menos frecuente y de **peor** pronóstico): preneoplásicas.\n- **Carcinoma epidermoide de boca** (95 %): tabaco y alcohol; base de lengua y amígdala, **HPV 16**.\n- **Parótida**: la salival con más tumores. **Warthin**: solo parótida. **Adenoma pleomorfo**: el más común; puede dar **carcinoma ex adenoma pleomorfo**.\n- **Angiofibroma nasofaríngeo**: varón joven, epistaxis; **no se biopsia**.\n\n**Esófago**: esofagitis por **reflujo** (la más común); **eosinófila** (alergias); infecciosa (inmunodeprimidos). **Acalasia**: «pico de pájaro», riesgo de cáncer. **Várices**: hipertensión portal. **Barrett** corto < 3 cm, largo > 3 cm. **Cáncer**: disfagia primero a sólidos.',
    },
    {
      titulo: 'Estómago: lo que pregunta en choice',
      texto: '**Gastritis crónica**:\n- **H. pylori (tipo B, 90 %)**: **antro**; neutrófilos; ácido normal o alto; úlcera péptica, linfoma MALT, adenocarcinoma.\n- **Autoinmune (tipo A, 10 %)**: **cuerpo y fondo**; linfocitos; anticuerpos contra **células parietales** y factor intrínseco; ácido bajo, gastrina muy alta; **anemia perniciosa**, carcinoide, adenocarcinoma.\n\n**Gastritis aguda erosiva**: AINE, aspirina, alcohol.\n\n**Pliegues cerebriformes**: **Ménétrier** (TGF-α, pierde proteínas → edema, riesgo de adenocarcinoma) y **Zollinger-Ellison** (gastrinoma → úlceras duodenales).\n\n**Úlcera péptica**: capas de superficie a profundidad = exudado fibrinoleucocitario → necrosis → tejido de granulación → **cicatriz**. Complicaciones: **hemorragia**, perforación, estenosis pilórica. **No maligniza**.\n\n**GIST**: células de **Cajal**. **Estudio de elección**: endoscopía con biopsia.\n\nOjo: una diapositiva dice que la autoinmune «se limita al antro». Es al revés: respeta el antro.',
    },
    {
      titulo: 'Intestino: celiaquía, EII y pólipos',
      texto: '**Celiaquía**: mediada por linfocitos T; gluten (TACC). **Atrofia vellositaria + hiperplasia de criptas + linfocitos intraepiteliales**. IgA antitransglutaminasa y antiendomisio + biopsia de duodeno. Dermatitis herpetiforme; riesgo de **linfoma T**.\n\n**Crohn**: íleon y colon, **salteada, transmural**, granulomas no caseificantes, fístulas, empedrado, signo del cordón. **Colitis ulcerosa**: desde el **recto, continua**, mucosa y submucosa, seudopólipos, sin granulomas, megacolon tóxico.\n\n**Pólipos no neoplásicos**: hiperplásico (serrado, sin potencial maligno), inflamatorio, **juvenil** (hamartoma; niño < 5 años, recto, sangra). **Neoplásico**: adenoma.\n\n**Poliposis adenomatosa familiar**: autosómica dominante, gen **APC (cromosoma 5)**, más de 100 pólipos, **100 %** hace cáncer → colectomía profiláctica. **Gardner**: + osteomas y desmoides. **Turcot**: + tumores del SNC.\n\n**Dos vías al cáncer de colon**: APC → KRAS → p53, e **inestabilidad de microsatélites** (MLH1, MSH2: síndrome de **Lynch**). Sitio más frecuente: **rectosigma**.',
    },
  ],
  renal: [
    {
      titulo: '★ Glomerulopatías: lo que reservó para el FINAL',
      texto: '**Focal**: algunos glomérulos. **Difusa**: todos. **Segmentaria**: parte del glomérulo. **Global**: todo el glomérulo.\n\n**Inmunofluorescencia**: **granular** = inmunocomplejos; **lineal** = anticuerpos anti-membrana basal (Goodpasture).\n\n**Nefrótico**:\n- **Cambios mínimos**: la más frecuente en **niños**; óptica normal; electrónica: **borramiento de pedicelos**; sin depósitos; responde a **corticoides**.\n- **Focal y segmentaria**: HIV, heroína, obesidad; IgM y C3; responde mal; va a insuficiencia renal.\n- **Membranosa**: adultos; pared capilar engrosada; depósitos **subepiteliales** de IgG y C3; 85 % idiopática; hepatitis B, LES, cáncer, AINE.\n- **Membranoproliferativa**: doble contorno **«en vías de tren»**; puede ser nefrótica y nefrítica.\n\n**Nefrítico**:\n- **Postestreptocócica**: niño, 1 a 4 semanas después de faringitis o impétigo; hipercelular; **jorobas subepiteliales**; C3 bajo; 95 % se cura.\n- **Rápidamente progresiva**: **semilunas**. Tipo I anti-MBG (Goodpasture), II inmunocomplejos, III ANCA.\n- **IgA (Berger)**: la GN más frecuente del mundo; IgA en el **mesangio**; hematuria después de una infección respiratoria.\n\n**Secundarias**: **diabetes** (nódulos de Kimmelstiel-Wilson), LES, **amiloidosis** (rojo Congo, birrefringencia verde manzana).',
    },
    {
      titulo: 'Riñón: congénitas, quistes, litiasis y tumores',
      texto: '**Agenesia** bilateral: incompatible con la vida. **Herradura**: fusión de los polos **inferiores**.\n\n**Poliquistosis del adulto**: **dominante**, PKD1/PKD2, quistes **visibles en la superficie**, quistes hepáticos, **aneurismas cerebrales**; insuficiencia renal a los 40–60 años. **Infantil**: **recesiva**, PKHD1, superficie **lisa**, fibrosis hepática, facies de Potter. **En esponja**: médula; litiasis.\n\n**Litiasis**: causa más común de hidronefrosis. Cálculo **coraliforme** (asta de ciervo). Hidronefrosis + pus = **pionefrosis**.\n\n**Pielonefritis aguda**: *E. coli*, vía ascendente; abscesos de PMN. **Crónica**: cicatrices asimétricas, cálices deformados, **tiroidización** de los túbulos.\n\n**Nefroesclerosis benigna**: hialina, superficie finamente granular. **Maligna**: capas de cebolla + necrosis fibrinoide, **«picadura de pulga»**.\n\n**Carcinoma renal**: **células claras** (70–80 %, VHL, túbulo proximal), **papilar** (10–15 %, psamomas, diálisis), **cromófobo** (excelente pronóstico, halo perinuclear). **Wilms**: 2–5 años, trifásico. **Urotelial**: tabaco, arilaminas, ciclofosfamida; hematuria indolora; *Schistosoma* se asocia al epidermoide. El pronóstico depende de la invasión del **músculo detrusor**.',
    },
  ],
  cuello: [
    {
      titulo: 'Vulva, vagina y cuello',
      texto: '- **Bartholinitis**: gonococo, *E. coli*, estafilococo; dolor unilateral del labio mayor; si se obstruye, **quiste**.\n- **Herpes 2**: células multinucleadas con núcleo en **vidrio esmerilado**. **Molusco contagioso**: poxvirus, pápula perlada umbilicada, inclusiones **citoplasmáticas**.\n- **Liquen escleroso**: epidermis **adelgazada**. **Hiperplasia escamosa**: epidermis **engrosada** por rascado.\n- **VIN clásica**: HPV 16, jóvenes → carcinoma basaloide o verrugoso. **VIN diferenciada**: **sin HPV**, mayores, liquen → epidermoide queratinizante.\n- **Vagina**: lo más frecuente son las **metástasis**. **Rabdomiosarcoma embrionario**: niñas < 5 años, «racimo de uvas». **Células claras**: madre que tomó dietilestilbestrol.\n\n**Cuello**: **ectropión** = endocérvix expuesto hacia el exocérvix. Carcinoma: epidermoide 80–85 %, después adenocarcinoma. Clínica: **sinusorragia**. Se propaga primero por **continuidad** (vagina, parametrios).\n\n**FIGO (como está en el power)**: **0** in situ · **I** solo cuello (IA microinvasor, hasta 5 mm) · **II** 1/3 superior de vagina o parametrio sin llegar a la pared · **III** 1/3 inferior o pared pélvica · **IV** vejiga, recto o metástasis.',
    },
  ],
  utero: [
    {
      titulo: 'Endometrio, miometrio y trompa',
      texto: '**Endometritis**: puerperio, restos de aborto, DIU. **Piometra**: pus en la cavidad.\n\n**Hiperplasia**: exceso de **estrógenos** (obesidad, ovario poliquístico, tumor de la granulosa); gen **PTEN**. La **atípica** es la de mayor riesgo de cáncer.\n\n**Carcinoma tipo 1 (endometrioide, 80 %)**: sobre hiperplasia; obesidad, diabetes, HTA; buen pronóstico. **Tipo 2 (seroso)**: mayor edad, sobre **atrofia**, **p53**, agresivo. Síntoma: **metrorragia posmenopáusica**.\n\n**Leiomioma**: el tumor más común; estrógeno-dependiente. **Submucoso** → metrorragia; **intramural** → hipermenorrea; **subseroso** → dolor. **Mioma nascens**: sale por el cuello. **Leiomiosarcoma**: «carne de pescado», necrosis, mitosis atípicas.\n\n**Endometriosis**: fuera del útero, **quistes achocolatados**, esterilidad. **Adenomiosis**: en el miometrio.\n\n**Trompa**: salpingitis por **gonococo** → esterilidad y absceso tubo-ovárico. **Ectópico**: 95 % tubario, sobre todo **ampular**.',
    },
  ],
  ovario: [
    {
      titulo: 'Clasificación de los tumores de ovario',
      texto: '- **Epitelio superficial**: seroso, mucinoso, endometrioide, células claras, **Brenner** (epitelio transicional, sólido, benigno).\n- **Células germinales**: teratoma, disgerminoma, **saco vitelino** (AFP), coriocarcinoma (hCG).\n- **Cordones sexuales / estroma**: **granulosa** (estrógenos), **tecoma**, **fibroma** (+ ascitis + derrame pleural = **síndrome de Meigs**), Sertoli-Leydig (andrógenos, virilización).\n- **Metástasis**: **Krukenberg**: bilateral, anillo de sello, de estómago o colon.\n\n**Seroso**: más común, a menudo bilateral, BRCA. **Mucinoso**: unilateral, gigante, multilocular, **KRAS**. **Estruma ovárico**: teratoma con tiroides.\n\n**Marcador**: **CA-125**, con ecografía transvaginal. Diagnóstico tardío: alta mortalidad.\n\n**No neoplásicos**: quiste folicular, cuerpo lúteo hemorrágico (si se rompe, abdomen agudo). **Ovario poliquístico (Stein-Leventhal)**: LH alta, andrógenos, anovulación, hirsutismo, obesidad; folículos en corona bajo una albugínea engrosada.',
    },
  ],
  mama: [
    {
      titulo: 'Lesiones benignas de mama',
      texto: '- **Mastitis periductal**: **tabaco**, masa subareolar dolorosa, metaplasia escamosa, fístula.\n- **Ectasia ductal**: 50–60 años, multíparas, secreción blanquecina; **no duele, sin relación con el tabaco**.\n- **Necrosis grasa**: trauma o cirugía; **simula un cáncer**.\n- **Fibroquística (no proliferativa)**: quistes de cúpula azul, fibrosis, adenosis; **no aumenta el riesgo**.\n- **Proliferativa sin atipia** (hiperplasia, adenosis esclerosante, papiloma): riesgo leve. **Con atipia**: riesgo moderado.\n- **Papiloma intraductal**: secreción serosa o **sanguinolenta**.\n- **Fibroadenoma**: el tumor benigno más frecuente; < 30 años; **móvil**, firme, bien delimitado.\n- **Filodes**: ~60 años, estroma muy celular «en hoja»; recidiva; el de alto grado metastatiza por **sangre**.',
    },
    {
      titulo: 'Cáncer de mama: lo que toma en choice',
      texto: '**Riesgo**: edad, familiares de 1.er grado, menarca precoz, menopausia tardía, estrógenos, obesidad. **BRCA1**: mama y **ovario**; suele ser triple negativo. **BRCA2**: menos ovario, más cáncer de mama en el **varón**.\n\nSitio más frecuente: **cuadrante superoexterno**. 95 % son adenocarcinomas.\n\n**In situ** (no pasa la membrana basal):\n- **Ductal (80 %)**: **microcalcificaciones**; **comedocarcinoma** = necrosis central, alto grado; cribiforme, sólido, papilar.\n- **Lobulillar (20 %)**: **sin E-cadherina**, sin calcificaciones, bilateral, hallazgo casual; receptores hormonales +.\n\n**Invasores**: **ductal** (70–80 %; duro, desmoplasia) · **lobulillar** (**fila india**) · **medular** (linfocitos, bien delimitado, mejor pronóstico, BRCA1) · **mucinoso** (lagos de moco, mayores) · **tubular** (muy buen pronóstico).\n\n**Paget**: células grandes y claras en la epidermis, **HER2 +**.\n\n**Signos de malignidad**: nódulo duro, indoloro y fijo; piel de naranja; retracción; secreción sanguinolenta; adenopatía axilar.',
    },
  ],
  prostata: [
    {
      titulo: 'Próstata: datos de choice',
      texto: '**HBP**: zona de **transición** (periuretral); DHT; **dos** capas celulares; obstruye **temprano**; **no** es precursora del cáncer. A largo plazo: hipertrofia y divertículos de la vejiga, hidronefrosis.\n\n**Adenocarcinoma**: zona **periférica** (70 %), cara posterior; **una** sola capa (sin basales); invasión **perineural**; precursor **PIN** de alto grado; obstruye **tarde**. Metástasis óseas **osteoblásticas** (columna lumbar). Tacto + PSA + **biopsia**.\n\n**Gleason**: patrones 1 a 5; se **suman** los dos predominantes; si hay uno solo, se multiplica por 2.',
    },
  ],
  testiculo: [
    {
      titulo: 'Tumores testiculares: edad y marcador',
      texto: '- **Seminoma**: 30–50 años; masa homogénea **sin** hemorragia ni necrosis; células claras con glucógeno + linfocitos; hCG en 10 %.\n- **Espermatocítico**: > 50–65 años, tres tipos de células, sin linfocitos; marcadores negativos.\n- **Carcinoma embrionario**: 20–30 años; **hemorragia y necrosis**; agresivo; puro, marcadores negativos.\n- **Saco vitelino**: el más frecuente en **niños** (~3 años); **cuerpos de Schiller-Duval**; **AFP** 90 %.\n- **Coriocarcinoma**: cito y sincitiotrofoblasto **sin vellosidades**; nódulo chico con metástasis extensas; **hCG 100 %**.\n- **Teratoma**: tres hojas; puro, marcadores negativos.\n- **Mixto**: 15–30 años; hCG y AFP en 90 %.',
    },
  ],
  piel: [
    {
      titulo: 'Vocabulario y otras lesiones de piel',
      texto: '**Macro**: **mácula** (cambio de color), **pápula** (sólida < 5 mm), **nódulo** (> 5 mm), **vesícula** (líquido < 5 mm), **ampolla** (> 5 mm), **placa** (pápulas que confluyen).\n\n**Micro**: **hiperqueratosis** (córnea gruesa) · **paraqueratosis** (núcleos en la córnea) · **acantosis** (epidermis gruesa) · **papilomatosis** (papilas elongadas) · **disqueratosis** (queratinización prematura) · **espongiosis** (edema intercelular).\n\n- **Queratosis actínica**: **premaligna** → epidermoide; aspecto de lija, cuerno cutáneo, elastosis solar.\n- **Queratosis seborreica**: benigna, múltiple, tronco, **quistes córneos**.\n- **Queratoacantoma**: crece **rápido**, cráter con tapón de queratina, resuelve solo.\n- **Nevo displásico**: > 5 mm, irregular; el síndrome familiar (autosómico dominante) tiene alto riesgo de melanoma.\n\n**Melanoma**: **extensivo superficial** (el más frecuente), lentigo maligno (mayores), acral, **nodular** (solo vertical, el más agresivo). **Breslow**: de la capa **granulosa** al punto más profundo. Mal pronóstico: > 4 mm, ulceración, mitosis, satelitosis.\n\nOjo: el power pone los linfocitos intratumorales como mal pronóstico; en Robbins una respuesta intensa es de **buen** pronóstico. Y el escamoso metastatiza sobre todo por vía **linfática**.',
    },
    {
      titulo: 'Partes blandas',
      texto: '- **Lipoma**: el más frecuente del adulto; blando, móvil, indoloro. **Liposarcoma**: **lipoblastos**, muslo; metástasis a pulmón.\n- **Fascitis nodular**: benigna, autolimitada.\n- **Tumor desmoide** (fibromatosis profunda): infiltra y recidiva, **no metastatiza**.\n- **Dermatofibroma**: piel sana, patrón estoriforme, **CD34 –**. **Dermatofibrosarcoma protuberans**: infiltra la grasa «en panal de abeja», **CD34 +**.\n- **Rabdomiosarcoma**: el sarcoma más frecuente en **niños**; embrionario (60 %), alveolar (peor pronóstico); desmina y miogenina +.\n- **Kaposi**: **HHV-8**, HIV; hendiduras vasculares con células fusiformes.\n\nLos sarcomas metastatizan por **sangre**, sobre todo a pulmón.',
    },
  ],
  linfomas: [
    {
      titulo: 'Linfomas: subtipos, estadios y marcadores',
      texto: '**Reed-Sternberg clásica**: CD15 +, CD30 +, CD45 –. No es patognomónica: también en mononucleosis.\n\n**Subtipos de Hodgkin**:\n- **Esclerosis nodular** (65–70 %): célula **lacunar**, bandas de colágeno, mediastino, jóvenes; EBV raro.\n- **Celularidad mixta** (20–25 %): **EBV 70 %**.\n- **Rico en linfocitos**: muy buen pronóstico.\n- **Depleción linfocítica**: HIV, EBV; el **peor**.\n- **Predominio linfocítico** (5 %): célula **«pop corn»**, **CD20 +**, CD15 – y CD30 –.\n\n**Ann Arbor**: **I** una región · **II** dos o más del **mismo lado** del diafragma · **III** **ambos lados** · **IV** diseminado a vísceras. **B** = fiebre, sudoración nocturna, pérdida de peso > 10 %. Hodgkin: dolor ganglionar con el **alcohol**.\n\n**No Hodgkin**: **difuso de células B grandes** (el más común del adulto), **folicular** (2.º; centrocitos y centroblastos), manto, **MALT** (H. pylori), **Burkitt**, **micosis fungoide** (linfocitos T, piel).\n\n**Lisis tumoral**: suben ácido úrico, potasio y fósforo; **baja el calcio**.',
    },
  ],
  tiroides: [
    {
      titulo: 'Tiroides: tiroiditis, bocio y función',
      texto: '- **Quiste tirogloso**: línea media, **sube al sacar la lengua**.\n- **De Quervain (subaguda)**: **viral**, granulomas con células gigantes, autolimitada.\n- **Hashimoto**: autoinmune, anti-**peroxidasa** y antitiroglobulina; hipotiroidismo; riesgo de carcinoma papilar y linfoma.\n- **Riedel (leñosa)**: fibrosis, consistencia pétrea.\n- **Graves-Basedow**: anticuerpos que **estimulan** el receptor de TSH; **exoftalmos + bocio difuso + taquicardia**.\n- **Bocio endémico**: falta de yodo. **Por fármacos**: litio, amiodarona.\n- **Hipotiroidismo**: **cretinismo** (niño), **mixedema** (adulto). **Subclínico**: TSH 4,5–10 con T4 normal.\n- **Adenoma folicular**: único, **encapsulado**.\n- **Carcinoma papilar**: el más común y de mejor pronóstico; nódulo **frío**; vía **linfática**; núcleos en vidrio esmerilado («Anita la huérfana») y cuerpos de psamoma.\n\nOjo: el power titula «bocio endémico o tóxico»; el endémico es **no tóxico**.',
    },
  ],
  complementos3: [
    {
      titulo: 'Suprarrenal, hipófisis y timo',
      texto: '**Corteza**: glomerular → aldosterona; fascicular → cortisol; reticular → andrógenos. **Médula** → catecolaminas.\n\n- **Cushing**: causa global más frecuente, **corticoides exógenos** (suprarrenal atrófica); endógena, **adenoma hipofisario de ACTH** (70 %, = enfermedad de Cushing); ectópica, células pequeñas de pulmón. Cara de luna llena, estrías, obesidad central.\n- **Conn**: adenoma con **aldosterona alta y renina baja**; HTA + hipopotasemia.\n- **Addison**: **autoinmune** (60–70 %), TBC, HIV, metástasis; hiperpigmentación, hipotensión.\n- **Waterhouse-Friderichsen**: hemorragia suprarrenal bilateral. Ojo: el power destaca el parto podálico; lo clásico es la sepsis por **meningococo**.\n- **Feocromocitoma**: HTA paroxística, cefalea, sudoración; **regla del 10**; malignidad = **metástasis**.\n- **Neuroblastoma**: < 5 años, **rosetas de Homer Wright**.\n- **NEM 1**: hipófisis + paratiroides + páncreas. **NEM 2A**: medular de tiroides + feocromocitoma (+ paratiroides). **2B**: + ganglioneuromas.\n- **Hipófisis**: micro < 1 cm, macro > 1 cm; comprime el quiasma → **hemianopsia bitemporal**. GH: **gigantismo** antes de cerrar el cartílago, **acromegalia** después.\n- **Timoma**: miastenia; es maligno si invade la cápsula.',
    },
    {
      titulo: 'Hueso: lo que está en su power',
      texto: '- **Acondroplasia**: el enanismo más frecuente; intelecto normal. **Raquitismo** (niño) y **osteomalacia** (adulto): falta de vitamina D o calcio; rosario costal, craneotabes.\n- **Osteoporosis**: menos masa ósea; tipo 1 posmenopáusica, tipo 2 senil; densitometría.\n- **Paget óseo**: patrón **en mosaico**, tibia en sable; riesgo de **osteosarcoma**.\n- **Displasia fibrosa** + manchas café con leche + pubertad precoz = **Albright**.\n- **Absceso de Brodie**: osteomielitis crónica localizada. **Mal de Pott**: TBC vertebral.\n\n**Tumores**:\n- **Osteoma osteoide**: chico, doloroso, 10–25 años.\n- **Endocondroma**: manos y pies; múltiple = **Ollier** → condrosarcoma. **Osteocondroma**: exostosis.\n- **Condrosarcoma**: 40–60 años, **radiorresistente**.\n- **Células gigantes (osteoclastoma)**: 20–40 años, mujeres.\n- **Ewing**: 5–15 años, **t(11;22)**.\n\n**Artrosis**: degenerativa, **osteofitos**.',
    },
  ],
};

const q = (id: string, enunciado: string, opciones: string[], correcta: number, explica: string): Pregunta =>
  ({ id: `pw-${id}`, tipo: 'mc', origen: 'nueva', fuente: 'Armada con la teoría de los PowerPoints de Ortiz', enunciado, opciones, correcta, explica });

const CHOICE: Record<string, Pregunta[]> = {
  neoplasias: [
    q('neo1', 'Páncreas histológicamente normal ubicado en la pared del estómago. Se denomina:', ['Hamartoma', 'Teratoma', 'Coristoma', 'Adenoma'], 2, 'Tejido normal en un lugar anormal = coristoma. El hamartoma es tejido propio del lugar, desorganizado.'),
    q('neo2', '¿Qué tumor se asocia con síndrome de Cushing paraneoplásico?', ['Carcinoma de células pequeñas de pulmón', 'Carcinoma epidermoide de pulmón', 'Carcinoma gástrico', 'Timoma'], 0, 'Produce ACTH ectópica (y también ADH). El epidermoide da hipercalcemia.'),
  ],
  cardiovascular: [
    q('car1', 'Dolor precordial con el esfuerzo que calma con el reposo, sin necrosis. Diagnóstico:', ['Angina inestable', 'Angina de Prinzmetal', 'IAM', 'Angina estable'], 3, 'Estable: esfuerzo y calma con reposo. Inestable: rotura de placa. Prinzmetal: espasmo.'),
    q('car2', '¿Cuál NO forma parte de la tetralogía de Fallot?', ['CIV', 'Comunicación interauricular', 'Estenosis pulmonar', 'Aorta que cabalga la CIV'], 1, 'Son CIV, estenosis pulmonar, cabalgamiento de la aorta e hipertrofia del ventrículo derecho.'),
  ],
  valvulopatias: [
    q('val1', 'La estenosis mitral tiene como causa principal:', ['Síndrome de Marfan', 'HTA', 'Fiebre reumática', 'Válvula bicúspide'], 2, 'Fibrosis y fusión de comisuras: boca de pescado.'),
  ],
  digestivo: [
    q('dig1', 'Gastritis crónica de cuerpo y fondo, anticuerpos contra células parietales y anemia perniciosa. Corresponde a:', ['Gastritis por H. pylori (tipo B)', 'Gastritis autoinmune (tipo A)', 'Enfermedad de Ménétrier', 'Gastritis aguda erosiva'], 1, 'Tipo A = autoinmune, cuerpo y fondo. Tipo B = H. pylori, antro.'),
    q('dig2', '¿Cuál es característica de la enfermedad de Crohn y no de la colitis ulcerosa?', ['Inicio en el recto y extensión continua', 'Compromiso limitado a la mucosa', 'Megacolon tóxico frecuente', 'Inflamación transmural con granulomas no caseificantes'], 3, 'Crohn: salteada, transmural, granulomas, fístulas.'),
    q('dig3', 'Biopsia de duodeno con atrofia vellositaria, hiperplasia de criptas y aumento de linfocitos intraepiteliales. Diagnóstico:', ['Enfermedad celíaca', 'Enfermedad de Whipple', 'Enfermedad de Crohn', 'Amebiasis'], 0, 'Se confirma con IgA antitransglutaminasa y antiendomisio.'),
    q('dig4', 'Adolescente con más de 100 pólipos adenomatosos en el colon. Gen alterado y evolución sin cirugía:', ['MLH1; 20 % de cáncer', 'PTEN; sin riesgo', 'APC; 100 % de cáncer', 'KRAS; 50 % de cáncer'], 2, 'Poliposis adenomatosa familiar: autosómica dominante, APC, colectomía profiláctica.'),
    q('dig5', 'Respecto de la úlcera péptica crónica, señale la correcta:', ['Maligniza con frecuencia', 'Tiene bordes netos en sacabocado y fondo limpio', 'Es múltiple y superficial', 'Tiene fondo mamelonado y sangrante'], 1, 'La péptica no maligniza. El fondo mamelonado y los bordes irregulares son del cáncer ulcerado.'),
  ],
  renal: [
    q('ren1', 'Niño de 4 años con síndrome nefrótico; glomérulo normal en la microscopía óptica. ¿Qué espera en la electrónica?', ['Jorobas subepiteliales', 'Borramiento difuso de los pedicelos', 'Depósitos subendoteliales', 'Rotura de la membrana basal'], 1, 'Enfermedad de cambios mínimos; responde a corticoides.'),
    q('ren2', 'Niño con hematuria, edema e HTA dos semanas después de una faringitis; C3 bajo. La lesión característica es:', ['Nódulos de Kimmelstiel-Wilson', 'Doble contorno en vías de tren', 'Depósito de IgA en el mesangio', 'Glomérulos hipercelulares con jorobas subepiteliales'], 3, 'Glomerulonefritis postestreptocócica: síndrome nefrítico.'),
    q('ren3', 'Inmunofluorescencia LINEAL de IgG en la membrana basal glomerular. Corresponde a:', ['Enfermedad por anticuerpos anti-MBG (Goodpasture)', 'Nefropatía membranosa', 'GN postestreptocócica', 'Nefropatía por IgA'], 0, 'Lineal = anti-MBG. Granular = inmunocomplejos.'),
    q('ren4', 'La esclerosis de una parte del ovillo en algunos glomérulos se llama:', ['Difusa y global', 'Difusa y segmentaria', 'Focal y segmentaria', 'Focal y global'], 2, 'Focal = algunos glomérulos; segmentaria = una parte. Se asocia a HIV, heroína y obesidad.'),
    q('ren5', 'Depósito glomerular que se tiñe con rojo Congo y da birrefringencia verde manzana:', ['Hialina', 'Amiloide', 'Fibrina', 'Glucógeno'], 1, 'Amiloidosis renal: síndrome nefrótico.'),
    q('ren6', 'Poliquistosis renal del adulto: herencia y asociación.', ['Recesiva y fibrosis hepática', 'Ligada al X y sordera', 'Recesiva y facies de Potter', 'Dominante y aneurismas cerebrales'], 3, 'PKD1/PKD2; quistes visibles en la superficie. La infantil es recesiva y de superficie lisa.'),
  ],
  cuello: [
    q('cue1', 'Carcinoma de cuello con invasión del parametrio que no llega a la pared pélvica. Estadio FIGO:', ['I', 'II', 'III', 'IV'], 1, 'Si llega a la pared pélvica es III.'),
  ],
  utero: [
    q('ute1', 'Carcinoma de endometrio tipo 2 (seroso). Señale la correcta:', ['Aparece sobre hiperplasia', 'Es bien diferenciado', 'Aparece sobre atrofia, con mutación de p53', 'Se asocia a obesidad y tiene buen pronóstico'], 2, 'Las demás describen al tipo 1 (endometrioide).'),
  ],
  ovario: [
    q('ova1', 'Fibroma de ovario + ascitis + derrame pleural. Es el síndrome de:', ['Meigs', 'Stein-Leventhal', 'Krukenberg', 'Rokitansky'], 0, 'El derrame y la ascitis mejoran al extirpar el tumor.'),
    q('ova2', 'Tumor de ovario que produce estrógenos y puede causar hiperplasia endometrial:', ['Disgerminoma', 'Brenner', 'Cistoadenoma seroso', 'Tumor de la granulosa'], 3, 'Es un tumor de los cordones sexuales y el estroma.'),
  ],
  mama: [
    q('mam1', 'Carcinoma de mama con células dispuestas en «fila india» y pérdida de E-cadherina:', ['Ductal infiltrante', 'Lobulillar infiltrante', 'Medular', 'Mucinoso'], 1, 'Sin E-cadherina no hay cohesión.'),
    q('mam2', 'Mujer de 22 años con nódulo mamario firme, móvil, indoloro y bien delimitado. Lo más probable:', ['Carcinoma ductal', 'Necrosis grasa', 'Fibroadenoma', 'Ectasia ductal'], 2, 'Es el tumor benigno de mama más frecuente.'),
    q('mam3', 'Microcalcificaciones lineales en la mamografía y conductos con necrosis central, sin invasión:', ['Carcinoma ductal in situ tipo comedón', 'Carcinoma lobulillar in situ', 'Fibroadenoma', 'Mastitis aguda'], 0, 'Comedocarcinoma: in situ de alto grado.'),
  ],
  prostata: [
    q('pro1', 'El adenocarcinoma de próstata se diferencia de la HBP porque:', ['Nace en la zona de transición', 'Tiene dos capas celulares', 'Obstruye tempranamente', 'Sus glándulas tienen una sola capa, sin células basales'], 3, 'Nace en la zona periférica y por eso obstruye tarde.'),
  ],
  testiculo: [
    q('tes1', 'Niño de 3 años con masa testicular, AFP elevada y cuerpos de Schiller-Duval:', ['Seminoma', 'Tumor del saco vitelino', 'Coriocarcinoma', 'Teratoma'], 1, 'Es el tumor testicular más frecuente en lactantes y niños pequeños.'),
  ],
  piel: [
    q('pie1', 'Lesión áspera «de lija» en piel expuesta al sol, premaligna para carcinoma epidermoide:', ['Queratosis seborreica', 'Dermatofibroma', 'Queratosis actínica', 'Nevo intradérmico'], 2, 'La seborreica es benigna y tiene quistes córneos.'),
    q('pie2', 'El espesor de Breslow se mide desde:', ['La capa granulosa hasta la célula tumoral más profunda', 'La capa basal hasta la hipodermis', 'La capa córnea hasta la dermis papilar', 'El borde lateral hasta el centro'], 0, 'Es el principal indicador pronóstico del melanoma. Se mide en milímetros.'),
  ],
  linfomas: [
    q('lin1', 'Linfoma de Hodgkin con adenopatías cervicales e inguinales, sin compromiso visceral, con fiebre y sudoración nocturna. Estadio:', ['IIA', 'IIB', 'IVB', 'IIIB'], 3, 'Ambos lados del diafragma = III; con síntomas = B.'),
    q('lin2', 'Célula «pop corn», CD20 +, CD15 – y CD30 –. Subtipo de Hodgkin:', ['Esclerosis nodular', 'Predominio linfocítico', 'Celularidad mixta', 'Depleción linfocítica'], 1, 'Los clásicos son CD15 + y CD30 +.'),
  ],
  tiroides: [
    q('tir1', 'Mujer con exoftalmos, bocio difuso y taquicardia. Mecanismo:', ['Anticuerpos que bloquean la peroxidasa', 'Déficit de yodo', 'Anticuerpos que estimulan el receptor de TSH', 'Infección viral'], 2, 'Enfermedad de Graves-Basedow.'),
  ],
  complementos3: [
    q('end1', 'HTA con hipopotasemia, aldosterona alta y renina baja:', ['Feocromocitoma', 'Síndrome de Conn', 'Enfermedad de Addison', 'Neuroblastoma'], 1, 'Hiperaldosteronismo primario. En el secundario la renina está alta.'),
    q('hue1', 'Translocación t(11;22) en un tumor óseo de un niño de 10 años:', ['Sarcoma de Ewing', 'Osteosarcoma', 'Condrosarcoma', 'Osteoclastoma'], 0, 'Tumor de células pequeñas, redondas y azules.'),
  ],
};

/** Suma la teoría y los choice del power al tema. */
export function sumarPower(t: Tema): Tema {
  return {
    ...t,
    entender: [...t.entender, ...(POWER[t.id] ?? []).map((s) => ({ ...s, power: true }))],
    preguntas: [...t.preguntas, ...(CHOICE[t.id] ?? [])],
  };
}

export const CLAVES_POWER = [...Object.keys(POWER), ...Object.keys(CHOICE)];
