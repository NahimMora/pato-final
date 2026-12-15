import { ENFS, LAMINAS, PREGUNTAS, enfPorId, temaPorId, type Lamina } from './index';
import { DICHOS } from './profe';
import type { Pregunta, Tema } from './tipos';

export const TITULO_ORTIZ = 'ORTIZ — Examen del viernes 18/12';
export const ERAS_ORTIZ = [1, 2, 3] as const;
export const META_PROMOCION = 12;
type Dificultad = 'accesible' | 'difícil';
export type ChoiceOrtiz = Omit<Pregunta, 'tipo' | 'img' | 'opciones' | 'correcta'> & {
  tipo: 'mc';
  opciones: string[];
  correcta: number;
  tema: Tema;
  dificultad: Dificultad;
  referencia?: string;
  recordada?: boolean;
};

export function resolverReferencia(ref: string) {
  const [id, apartado] = ref.split('/');
  const enf = enfPorId(id);
  const tema = enf?.tema ?? temaPorId(id);
  if (!tema) return;
  if (apartado === 'r') {
    const dicho = DICHOS.find((d) => d.enf === id);
    if (dicho) return { tema, fuente: dicho.fuente };
    return;
  }
  if (apartado && /^p\d+$/.test(apartado)) {
    const slide = tema.entender.filter((s) => s.power)[Number(apartado.slice(1))];
    if (slide) return { tema, fuente: 'PowerPoint de Ortiz · ' + slide.titulo };
    return;
  }
  if (enf && !apartado) return { tema, fuente: 'Ficha · ' + enf.nombre };
  if (apartado === 'panel' && id === 'mama') return { tema, fuente: 'Tema Mama · mapa y final recopilado, pregunta 39' };
  if (apartado === 'ppt38' && id === 'burkitt') return { tema, fuente: 'LINFOMAS.pptx · diap. 38' };
  if (apartado === 'ppt19' && id === 'ca-inflamatorio') return { tema, fuente: 'PATOLOGIA MAMARIA.pptx · diap. 19' };
}

// Cada fila conserva un ID explícito. La primera opción es la correcta.
function banco(era: Tema['era'], filas: string): ChoiceOrtiz[] {
  return filas.trim().split('\n').filter(Boolean).map((fila) => {
    const [n, referencia, enunciado, respuesta, b, c, d, explica, lunes] = fila.split('|');
    const correcta = (Number(n) * 7 + Math.floor(Number(n) / 4) + era) % 4;
    const opciones = [b, c, d];
    opciones.splice(correcta, 0, respuesta);
    const fuente = resolverReferencia(referencia);
    if (!fuente || fuente.tema.era !== era) throw new Error('Referencia Ortiz inválida: ' + referencia);
    return {
      id: `ortiz18-${era}-${n}`, tipo: 'mc', origen: 'nueva', tema: fuente.tema,
      dificultad: Number(n) <= 30 ? 'accesible' : 'difícil', opciones, correcta, enunciado, explica,
      referencia, fuente: fuente.fuente, recordada: lunes === 'lunes',
    };
  });
}

const ERA1 = banco(1, `
01|hipertrofia/r|¿Qué cambio celular agranda el miocardio sometido a sobrecarga de presión?|Aumento del tamaño de los miocitos|Aumento del número de miocitos|Reemplazo por otro linaje maduro|Disminución de proteínas contráctiles|La hipertrofia aumenta el tamaño de las células.
02|hiperplasia/r|¿Qué parámetro aumenta en una hiperplasia glandular?|Número de células|Tamaño individual de cada célula|Cantidad de necrosis|Grado de diferenciación|La hiperplasia requiere proliferación de una población capaz de dividirse.
03|atrofia/r|¿Qué adaptación se espera en un músculo previamente normal e inmovilizado?|Atrofia por desuso|Hipoplasia congénita|Metaplasia escamosa|Hipertrofia compensadora|La caída de la carga funcional reduce la masa muscular.
04|metaplasia/r|¿Qué rasgo define a la metaplasia?|Sustitución de un tipo celular diferenciado por otro|Pérdida de la polaridad con atipia|Proliferación clonal invasiva|Reducción del tamaño de cada célula|Es un cambio adaptativo del programa de diferenciación.
05|nec-coagulativa/r|¿Qué tipo de necrosis es habitual en un infarto renal?|Coagulativa|Licuefactiva|Caseosa|Grasa|La desnaturalización proteica preserva transitoriamente el armazón tisular.
06|nec-licuefactiva/r|¿Qué ocurre con el tejido encefálico en un infarto establecido?|Se digiere y puede dejar una cavidad|Conserva el armazón indefinidamente|Forma depósitos de urato|Se mineraliza desde el inicio|La digestión predomina en la necrosis licuefactiva.
07|nec-caseosa/r|¿Cuál es la descripción macroscópica clásica de la necrosis caseosa?|Material blanquecino o amarillento friable, parecido a queso|Tejido oscuro, seco y momificado|Material graso con depósitos blancos calcáreos|Parénquima firme con arquitectura intacta|La apariencia friable y semejante a queso caracteriza la caseificación.
08|nec-grasa|¿Qué origina los depósitos blanquecinos calcáreos en la necrosis grasa pancreática?|Sales cálcicas de ácidos grasos|Cristales de urato monosódico|Depósitos de amiloide|Agregados de bilirrubina|La lipasa libera ácidos grasos que se combinan con calcio por saponificación.
09|nec-fibrinoide|¿Dónde se localiza la necrosis fibrinoide típica de una vasculitis?|Pared vascular|Luz de un conducto glandular|Intersticio adiposo|Superficie serosa|Se observa como material eosinófilo intenso en la pared lesionada.
10|gangrena-seca/r|¿Qué mecanismo inicia típicamente la gangrena seca de una extremidad?|Isquemia arterial|Infección supurada primaria|Obstrucción linfática|Vasodilatación persistente|La isquemia produce necrosis coagulativa con desecación.
11|gangrena-humeda/r|¿Qué cambio explica que un segmento isquémico se vuelva húmedo y fétido?|Sobreinfección bacteriana con licuefacción|Encapsulación fibrosa temprana|Saponificación del tejido adiposo|Calcificación metastásica|La infección sobreagregada favorece digestión tisular y putrefacción.
12|gota-aguda/r|¿Qué célula predomina en la respuesta sinovial aguda a los cristales de gota?|Neutrófilo|Eosinófilo|Plasmocito|Linfocito B|La activación inflamatoria por cristales recluta neutrófilos.
13|tofo-gotoso/r|¿Qué describe mejor un tofo?|Depósito de urato con reacción granulomatosa|Acúmulo aislado de calcio sin inflamación|Colección de pus intraarticular|Proliferación neoplásica de sinoviocitos|El depósito de urato induce macrófagos y células gigantes.
14|kimmelstiel/r|¿Qué patrón de glomeruloesclerosis es característico de los nódulos de Kimmelstiel-Wilson?|Nodular diabético|Proliferativo postinfeccioso|Crescéntico anti-MBG|Membranoso subepitelial|Los nódulos mesangiales acelulares son una lesión diabética característica.
15|armanni|¿Qué sustancia se acumula en las células tubulares en la lesión de Armanni-Ebstein?|Glucógeno|Hemosiderina|Amiloide|Bilirrubina|La lesión diabética corresponde a acumulación tubular de glucógeno.
16|retinopatia/r|¿Qué cambio define la fase proliferativa de la retinopatía diabética?|Neovascularización|Microaneurismas aislados|Exudados duros aislados|Engrosamiento basal aislado|El estímulo isquémico induce vasos nuevos que pueden sangrar.
17|esteatosis|¿Qué se acumula en la esteatosis hepática?|Triglicéridos|Glucógeno|Hemosiderina|Colágeno|La esteatosis es un acúmulo intracelular de lípidos neutros.
18|cirrosis|¿Qué asociación morfológica define a la cirrosis?|Fibrosis difusa y nódulos regenerativos|Esteatosis aislada de predominio centrolobulillar|Colestasis canalicular sin fibrosis|Congestión sinusoidal aislada|La fibrosis y la regeneración nodular distorsionan la arquitectura hepática.
19|aterosclerosis|¿En qué capa se organiza primariamente la placa ateromatosa?|Íntima|Media|Adventicia|Serosa|La placa se desarrolla en la íntima, con centro lipídico y cubierta fibrosa.
20|ictericia/r|¿Qué fracción aumenta predominantemente si falla la conjugación de bilirrubina?|Indirecta|Directa|Ambas por igual de manera obligatoria|Ninguna de las dos|Antes de conjugarse, la bilirrubina circula como fracción indirecta.
21|hemocromatosis|¿Qué elemento se deposita en exceso en la hemocromatosis?|Hierro|Cobre|Calcio|Zinc|El exceso de hierro genera depósitos de hemosiderina.
22|wilson|¿Qué alteración metabólica define a la enfermedad de Wilson?|Acumulación de cobre|Sobrecarga hereditaria de hierro|Acumulación de alfa-1-antitripsina|Depósito de glucógeno lisosomal|La excreción biliar de cobre está alterada.
23|lipofuscina|¿Qué pigmento granular se acumula con la atrofia parda del corazón?|Lipofuscina|Melanina|Hemosiderina|Bilirrubina|La lipofuscina es un pigmento de desgaste asociado al envejecimiento.
24|eap|¿Qué ocupa los alvéolos en el edema agudo de pulmón cardiogénico?|Líquido de edema|Nódulos de colágeno|Granulomas caseificantes|Tapones de queratina|El aumento de presión hidrostática favorece el paso de líquido hacia los espacios alveolares.
25|hepatica-congestiva|¿Qué región del lobulillo hepático se afecta primero en la congestión pasiva?|Centrolobulillar|Periportal|Subcapsular|Periductal extrahepática|La congestión venosa se concentra alrededor de la vena central.
26|hemorragia/r|¿Cómo se llama la expulsión de sangre al toser?|Hemoptisis|Hematemesis|Melena|Hematoquecia|Hemoptisis indica emisión de sangre procedente de la vía respiratoria.
27|trombo/r|¿Qué propiedad distingue a un trombo típico de un coágulo post mortem?|Adherencia a la pared vascular|Aspecto gelatinoso sin unión a la pared|Sedimentación pasiva de eritrocitos|Formación exclusivamente extravascular|El trombo se forma en vida y se fija al sitio de origen.
28|tbc-secundaria/r|¿En qué región pulmonar suelen localizarse las cavernas de tuberculosis secundaria?|Vértices|Língula exclusivamente|Segmentos basales bilaterales|Hilios sin lesión parenquimatosa|La reactivación tiene predilección por los ápices.
29|granuloma-cuerpo-extrano/r|¿Qué identifica mejor un granuloma a cuerpo extraño?|Células gigantes rodeando material exógeno|Necrosis fibrinoide de una arteriola|Eosinófilos confinados a la mucosa|Proliferación monótona de linfocitos|Los macrófagos se fusionan cuando el material es difícil de fagocitar.
30|ic/p0|¿Qué adaptación ventricular favorece una sobrecarga crónica de volumen?|Hipertrofia excéntrica|Hipertrofia concéntrica pura|Atrofia del ventrículo|Metaplasia del endocardio|La sobrecarga de volumen induce hipertrofia con dilatación.
31|ictericia/r|¿Qué pareja comparte un defecto de excreción con hiperbilirrubinemia conjugada?|Dubin-Johnson y Rotor|Gilbert y Rotor|Crigler-Najjar y Gilbert|Dubin-Johnson y Crigler-Najjar|Dubin-Johnson y Rotor elevan la fracción directa.
32|tbc-primaria/r|¿Qué cambio puede quedar en el foco pulmonar y los ganglios de una primoinfección tuberculosa curada?|Fibrosis y calcificación|Cavernas apicales activas bilaterales|Neovascularización difusa|Necrosis fibrinoide arterial aislada|El complejo primario puede cicatrizar con calcificación.
33|nec-coagulativa/r|En un área necrótica quedan siluetas de células anucleadas. ¿Qué proceso conserva esos contornos?|Desnaturalización proteica que retrasa la proteólisis|Digestión enzimática inmediata del estroma|Depósito de inmunocomplejos en capilares|Precipitación de sales de ácidos grasos|La conservación de contornos es transitoria y típica de la coagulación.
34|kimmelstiel/r|¿Qué resultado orientaría a amiloidosis en vez de glomeruloesclerosis diabética nodular?|Birrefringencia verde manzana con rojo Congo|Nódulos mesangiales acelulares aislados|Arterioloesclerosis hialina|Engrosamiento difuso de la membrana basal|El rojo Congo con birrefringencia caracteriza el amiloide.
35|hemorragia/r|¿Cómo se denomina la deposición negra y alquitranada por sangre digerida?|Melena|Hematoquecia|Rectorragia|Hematemesis|La melena describe sangre digerida eliminada en las heces.
36|trombo/r|¿Qué describe la recanalización de un trombo organizado?|Formación de canales vasculares en su interior|Separación aguda de un émbolo|Propagación hacia el corazón|Disolución completa sin organización|Los canales del trombo organizado pueden restablecer parte del flujo.
37|induracion-parda|¿Qué hallazgo microscópico señala congestión pulmonar crónica por insuficiencia izquierda?|Macrófagos alveolares cargados de hemosiderina|Neutrófilos con cocos intravasculares|Cuerpos de psamoma|Granulomas con cristales de urato|Los macrófagos degradan eritrocitos extravasados y acumulan hierro.
38|ic/p0|¿Por qué el miocardio hipertrofiado es más vulnerable a la isquemia según Ortiz?|Aumenta la demanda sin un incremento proporcional de capilares|Disminuye la demanda y aumenta la extracción de oxígeno|El incremento capilar supera al de masa|Se inhibe por completo el sistema renina-angiotensina|La masa y el consumo de oxígeno aumentan más que la oferta capilar.
39|aterosclerosis|¿Qué componente de la placa, si se rompe, expone el centro trombogénico a la sangre?|Cubierta fibrosa|Lámina elástica externa|Vasa vasorum adventiciales|Media muscular intacta|La rotura de la cubierta permite el contacto entre la sangre y el contenido de la placa.
40|queloide|¿Qué diferencia al queloide de una cicatriz hipertrófica por su extensión?|Sobrepasa los límites de la herida original|Permanece siempre dentro del borde original|Carece de colágeno en la dermis|Se limita al epitelio superficial|El queloide crece más allá de la herida original.
`);
const ERA2 = banco(2, `
01|displasia|¿Qué hallazgo distingue a la displasia epitelial de una metaplasia simple?|Atipia con maduración desordenada|Sustitución ordenada por otro epitelio maduro|Aumento aislado del tamaño celular|Hemorragia en la lámina propia|La displasia altera la maduración y la arquitectura epitelial.
02|neoplasias/p0|¿Cómo se denomina una neoplasia maligna de origen mesenquimático?|Sarcoma|Carcinoma|Papiloma|Adenoma|La estirpe mesenquimática maligna recibe el nombre de sarcoma.
03|neoplasias/p0|¿Cuál de estos tumores es maligno aunque termina en -oma?|Mesotelioma maligno|Lipoma|Condroma|Leiomioma|El mesotelioma maligno es una excepción a la regla del sufijo.
04|neoplasias/p1|¿Qué significa anaplasia?|Pérdida de diferenciación|Formación de glándulas maduras|Aumento de tamaño nuclear sin otros cambios|Crecimiento capsulado|La anaplasia indica que la neoplasia pierde parecido con el tejido normal.
05|papiloma|¿Qué arquitectura indica el término papiloma?|Proyecciones digitiformes|Lagos de mucina|Fascículos fusocelulares|Nidos óseos|Los papilomas son neoplasias epiteliales benignas con proyecciones papilares.
06|teratoma-neo|¿Qué composición define a un teratoma?|Tejidos derivados de más de una capa germinal|Solo músculo liso maduro|Solo epitelio glandular y estroma reactivo|Solo cartílago y hueso de una capa germinal|El teratoma combina tejidos de distintos orígenes embrionarios.
07|carcinoma-epidermoide-neo|¿Qué producto de diferenciación forma las perlas córneas?|Queratina|Mucina|Colágeno|Amiloide|La queratinización concéntrica identifica diferenciación escamosa.
08|arteriolo-hialina/r|¿Qué material engrosa la pared en la arterioloesclerosis hialina?|Material hialino eosinófilo|Capas concéntricas de músculo liso|Calcio formando laminillas|Cristales de colesterol en el centro de una placa|La hialinización estrecha la luz arteriolar.
09|arteriolo-hiperplasica/r|¿Qué patrón arteriolar caracteriza a la hipertensión grave o maligna?|Engrosamiento en capas de cebolla|Placa ateromatosa con núcleo lipídico|Vasculitis granulomatosa transmural|Trombosis por émbolos de colesterol|La hiperplasia concéntrica reduce la luz.
10|cardiovascular/p0|¿Qué mecanismo provoca la angina de Prinzmetal?|Espasmo coronario|Demanda de oxígeno durante esfuerzo con estenosis fija|Embolia gaseosa|Pericarditis aguda|Es angina vasoespástica, típicamente en reposo.
11|cardiovascular/p0|¿Qué evento de placa explica la angina inestable?|Rotura de placa con trombo habitualmente no oclusivo|Calcificación valvular crónica|Dilatación coronaria estable|Hipertrofia de la media sin placa|La complicación aguda del ateroma reduce de forma brusca la perfusión.
12|cardiovascular/p1|¿Qué cambio causa cianosis tardía en el síndrome de Eisenmenger?|Inversión del cortocircuito tras hipertensión pulmonar|Cierre de una CIV por fibrosis|Descenso de resistencia pulmonar que refuerza el flujo izquierda-derecha|Obstrucción aislada de la válvula aórtica|La presión pulmonar elevada termina invirtiendo el flujo.
13|estenosis-aortica/r|¿Qué sustrato orienta a estenosis aórtica en un adulto relativamente joven?|Válvula aórtica bicúspide|Prolapso de válvula mitral|Dilatación de aurícula derecha|Rotura de cuerda tendinosa mitral|La bicúspide congénita se calcifica y estenosa a edades más tempranas.
14|valvulopatias/p0|¿Qué cambio favorece la fibrilación auricular en la estenosis mitral?|Dilatación auricular izquierda|Hipertrofia del tabique por estenosis aórtica|Atrofia auricular izquierda|Dilatación temprana de la aorta ascendente|El aumento de presión proximal a la mitral dilata la aurícula izquierda.
15|endocarditis-infecciosa/r|¿Qué microorganismo se asocia con destrucción valvular rápida en una endocarditis aguda?|Staphylococcus aureus|Streptococcus del grupo viridans|Helicobacter pylori|Mycobacterium tuberculosis|S. aureus puede dañar rápidamente incluso válvulas previamente normales.
16|etnb/r|¿Qué describe las vegetaciones de la endocarditis trombótica no bacteriana?|Estériles, friables y sin destrucción valvular|Purulentas y destructivas|Calcificadas con fusión comisural|Intramiocárdicas con necrosis caseosa|Los trombos estériles pueden embolizar sin invadir la válvula.
17|digestivo/p0|¿Qué lesión oral roja tiene mayor riesgo de displasia avanzada que la leucoplasia?|Eritroplasia|Mucocele|Muguet|Afta|La eritroplasia presenta mayor riesgo histológico de displasia o carcinoma.
18|digestivo/p0|¿En qué glándula se localiza característicamente el tumor de Warthin?|Parótida|Sublingual|Submandibular|Salival menor labial|El tumor de Warthin es típico de la parótida.
19|barrett|¿Qué tipo de diferenciación se adquiere en el epitelio del esófago de Barrett?|Intestinal con células caliciformes|Escamosa queratinizante|Urotelial con células en paraguas|Ciliada respiratoria|La metaplasia intestinal se reconoce por las células caliciformes.
20|gastritis-hp|¿Con qué linfoma gástrico se vincula una infección crónica por H. pylori?|Linfoma MALT|Hodgkin de esclerosis nodular|Linfoma del manto|Linfoma T cutáneo|La estimulación antigénica crónica puede generar un linfoma de zona marginal tipo MALT.
21|digestivo/p1|¿Cuál es la célula de origen asociada al GIST?|Célula intersticial de Cajal|Célula parietal|Célula principal|Célula caliciforme|Los GIST muestran diferenciación hacia células intersticiales de Cajal.
22|digestivo/p2|¿Qué complicación aguda se asocia clásicamente con colitis ulcerosa extensa?|Megacolon tóxico|Fístula perianal como manifestación propia|Estenosis ileal transmural aislada|Síndrome de Zollinger-Ellison|La colitis grave puede producir dilatación tóxica del colon.
23|digestivo/p2|¿Cómo se clasifica el pólipo juvenil típico?|Hamartomatoso|Adenomatoso con displasia obligatoria|Carcinoma intramucoso|Tumor mesenquimático|El pólipo juvenil es un hamartoma con glándulas dilatadas.
24|renal/p1|¿Qué describe la pionefrosis?|Hidronefrosis infectada con pus|Reflujo vesicoureteral sin infección|Riñón cicatricial sin obstrucción|Litiasis vesical sin dilatación renal|Es la acumulación purulenta en un sistema colector dilatado.
25|pielonefritis/r|¿Qué imagen macroscópica textual orienta a pielonefritis aguda?|Abscesos amarillentos focales en la superficie renal|Quistes uniformes bilaterales sin pus|Superficie finamente granular simétrica|Masa amarilla única con pseudocápsula|Los focos supurativos contienen neutrófilos y pueden verse en la corteza.
26|nefroesclerosis/r|¿Qué significan las «picaduras de pulga» en la nefroesclerosis maligna?|Hemorragias puntiformes corticales|Quistes corticales milimétricos|Depósitos de cristales en cálices|Cicatrices retraídas focales de la pelvis|La lesión arteriolar grave produce petequias superficiales.
27|renal/p1|¿Cuál es el subtipo más habitual de carcinoma de células renales?|Células claras|Papilar|Cromófobo|Conductos colectores|El de células claras representa la mayoría de los carcinomas renales.
28|renal/p0|¿Qué inmunoglobulina predomina en el mesangio en la enfermedad de Berger?|IgA|IgE|IgG lineal|IgM exclusiva|La nefropatía por IgA muestra depósitos mesangiales de IgA.
29|wilms/r|¿Qué población predomina en la presentación clásica de Wilms?|Niños de edad preescolar|Adultos jóvenes de 20 a 30 años|Personas de edad avanzada|Adolescentes de 15 a 18 años|Es un tumor renal embrionario típico de la primera infancia.
30|ca-pulmon/r|¿Qué tipo de cáncer pulmonar orienta una lesión central con queratinización?|Carcinoma epidermoide|Adenocarcinoma|Carcinoma microcítico|Carcinoide típico|La localización central y las perlas córneas favorecen el epidermoide.
31|neoplasias/p1|¿Qué síndrome paraneoplásico se asocia a eritropoyetina producida por un carcinoma renal?|Policitemia|Hipercortisolismo|Hiponatremia por SIADH|Miastenia|La señal eritropoyética ectópica eleva la masa eritrocitaria.
32|cardiovascular/p1|¿Cuál de los componentes de Fallot determina sobre todo la magnitud del cortocircuito derecha-izquierda?|Grado de estenosis pulmonar|Tamaño de la aurícula izquierda|Grado de insuficiencia mitral|Calibre del conducto arterioso en todos los casos|La obstrucción de salida del ventrículo derecho condiciona el desvío hacia la aorta.
33|valvulopatias/p0|¿Qué hallazgo favorece estenosis aórtica calcificada degenerativa frente a reumática?|Nódulos calcificados sin fusión comisural|Fusión de las comisuras|Engrosamiento valvular con retracción comisural|Fusión de cuerdas tendinosas mitrales|La calcificación degenerativa no suele fusionar comisuras.
34|digestivo/p1|¿Qué secuencia describe la úlcera péptica crónica desde la superficie hacia profundidad?|Exudado, necrosis, granulación, cicatriz|Necrosis, cicatriz, exudado, granulación|Granulación, necrosis, cicatriz, exudado|Exudado, granulación, cicatriz, necrosis|La reparación va de granulación a fibrosis en los planos profundos.
35|digestivo/p2|¿En qué cromosoma se localiza APC, alterado en la poliposis adenomatosa familiar?|5|3|17|18|APC está en el cromosoma 5.
36|digestivo/p2|¿Qué alteración molecular define la vía de Lynch hacia el cáncer colorrectal?|Defecto de reparación de errores de apareamiento con inestabilidad microsatelital|Inactivación bialélica de RB sin inestabilidad microsatelital|Amplificación de HER2 como evento hereditario definitorio|Translocación de MYC a un locus de inmunoglobulina|MLH1 y MSH2 son ejemplos de genes de reparación involucrados.
37|renal/p0|¿Dónde se sitúan los depósitos inmunes típicos de la nefropatía membranosa?|Subepiteliales|Mesangiales exclusivamente|En la luz de los capilares|Subendoteliales exclusivamente|Los depósitos subepiteliales engrosan la pared capilar.
38|renal/p0|¿Qué patrón corresponde a la glomerulonefritis rápidamente progresiva tipo III?|Pauciinmune asociada a ANCA|IgG lineal por anti-MBG|Depósitos granulares por inmunocomplejos|IgA mesangial como requisito|El tipo III muestra escasos depósitos inmunes y suele asociarse a ANCA.
39|renal/p1|¿Qué combinación corresponde a la poliquistosis renal infantil clásica?|PKHD1, herencia recesiva y fibrosis hepática|PKD1, herencia dominante y aneurismas cerebrales|VHL, herencia dominante y hemangioblastomas|APC, herencia dominante y pólipos colónicos|La variante autosómica recesiva se asocia con fibrosis hepática congénita.
40|renal/p1|¿Qué combinación orienta al carcinoma renal papilar?|Cuerpos de psamoma y asociación con diálisis|Células claras y alteración de VHL|Halo perinuclear con excelente pronóstico como patrón típico|Componente trifásico embrionario|El patrón papilar puede acompañarse de psamomas y aparece en pacientes en diálisis.
`);
const ERA3 = banco(3, `
01|mama/p0|¿Qué antecedente orienta a mastitis periductal con fístula subareolar?|Tabaquismo|Exposición prenatal a dietilestilbestrol|Menarca tardía|Mutación de APC|El tabaco se asocia a metaplasia escamosa de los conductos y fístulas.
02|mama/p0|¿Qué lesión benigna mamaria puede imitar un carcinoma después de un traumatismo?|Necrosis grasa|Adenosis no esclerosante|Ectasia ductal|Fibroadenoma|La necrosis grasa postraumática puede formar una masa irregular.
03|mama/p0|¿Qué categoría de lesión mamaria presenta quistes de cúpula azul y fibrosis?|Cambio fibroquístico no proliferativo|Hiperplasia ductal atípica|Carcinoma lobulillar in situ|Tumor filodes|Los quistes de cúpula azul son un cambio fibroquístico no proliferativo.
04|mama/p0|¿Qué lesión benigna central puede producir secreción sanguinolenta por el pezón?|Papiloma intraductal|Mastitis periductal fistulizada|Fibroadenoma|Ectasia ductal|El papiloma intraductal puede sangrar hacia el conducto.
05|mama/p0|¿Qué componente explica la arquitectura en hoja del tumor filodes?|Estroma proliferativo que protruye en espacios revestidos de epitelio|Émbolos tumorales en linfáticos dérmicos|Nidos de células claras en la epidermis|Células discohesivas en fila india|El filodes es fibroepitelial y su estroma forma proyecciones foliáceas.
06|mama/p1|¿En qué cuadrante mamario se detecta con mayor frecuencia el cáncer primario?|Superoexterno|Superointerno|Inferoexterno|Inferointerno|El cuadrante superoexterno es la localización más frecuente consignada por Ortiz.
07|mama/p1|¿Cuál de estos carcinomas presenta lagos de mucina y es típico de mujeres mayores?|Mucinoso|Tubular|Medular|Lobulillar clásico|Los grupos tumorales del subtipo mucinoso flotan en mucina extracelular.
08|paget-mama|¿En qué capa se encuentran las células claras malignas en la enfermedad de Paget del pezón?|Epidermis|Dermis reticular exclusivamente|Tejido adiposo exclusivamente|Luz de vasos linfáticos dérmicos|La extensión intraepidérmica de células ductales explica el aspecto eccematoso.
09|ca-inflamatorio/ppt19|¿Qué mecanismo causa el edema cutáneo en el carcinoma inflamatorio mamario?|Bloqueo de los linfáticos dérmicos por células neoplásicas|Obstrucción galactófora por metaplasia escamosa|Fibrosis capsular de un fibroadenoma|Infiltración intraepidérmica por células de Paget|El bloqueo linfático dérmico produce edema y piel de naranja.
10|displasia-cervical/r|En la clasificación que usa Ortiz, ¿qué categorías histológicas agrupa HSIL?|CIN 2 y CIN 3|CIN 1 y CIN 2|Solo CIN 1|CIN 3 e invasión estromal|HSIL reúne CIN 2 y CIN 3 sin invasión. La formulación del lunes es reconstruida.|lunes
11|ca-cervix/r|¿Qué par de tipos de VPH de alto riesgo destaca Ortiz para cáncer cervical?|16 y 18|6 y 11|1 y 2|6 y 16|Los tipos 16 y 18 son oncológicos de alto riesgo.
12|pap/r|¿Qué significa hallar coilocitos en un PAP descrito como LSIL?|Efecto citopático por VPH|Invasión del estroma cervical|Infiltración de células de Paget|Infección por herpes con vidrio esmerilado|El halo perinuclear y la alteración nuclear del coilocito sugieren infección por VPH.
13|cuello/p0|¿Qué vía de propagación inicial destaca Ortiz para el carcinoma cervical invasor?|Extensión por continuidad hacia vagina y parametrios|Vía hematógena inmediata a columna|Diseminación transcelómica inicial al epiplón|Vía ductal hacia endometrio como única ruta|La invasión local por continuidad precede a gran parte de la diseminación avanzada.
14|ca-endometrioide/r|¿Qué arquitectura glandular orienta al carcinoma endometrioide en la micro repasada?|Glándulas confluentes espalda con espalda|Glándulas aisladas dentro de músculo liso normal|Papilas con abundantes cuerpos de psamoma como rasgo único|Glándulas atróficas separadas por estroma abundante|La confluencia glandular «back to back» reduce el estroma entre glándulas.
15|adenomiosis/r|¿Dónde aparecen las glándulas y el estroma endometriales en la adenomiosis?|Miometrio|Ovario|Peritoneo pélvico|Mucosa endocervical|La adenomiosis se define por tejido endometrial dentro del miometrio.
16|leiomioma/r|¿Qué rasgo microscópico corresponde al leiomioma uterino típico?|Haces de músculo liso sin atipia significativa|Necrosis tumoral y múltiples mitosis atípicas|Glándulas infiltrantes espalda con espalda|Nidos escamosos con perlas córneas|El leiomioma es un tumor benigno del músculo liso.
17|cistoadenoma/r|Según la comparación macroscópica del repaso, ¿qué hallazgo favorece un cistoadenoma ovárico simple?|Pared interna lisa, sin componente sólido llamativo|Papilas prominentes|Masa sólida irregular dominante|Nódulos bilaterales infiltrantes|Ortiz contrastó pared lisa, papilas y componente sólido.
18|ovario/p0|¿Qué marcador se asocia al tumor ovárico del saco vitelino?|AFP|hCG|Calcitonina|CA 19-9|El tumor del saco vitelino produce alfa-fetoproteína.
19|ovario/p0|¿Qué tumor ovárico puede causar virilización por secreción de andrógenos?|Sertoli-Leydig|Granulosa|Fibroma|Brenner|Los tumores de Sertoli-Leydig pueden producir andrógenos.
20|prostata/p0|¿Qué sitio metastásico orienta al adenocarcinoma prostático en la pregunta recordada?|Columna vertebral|Vejiga como sitio óseo dominante|Bazo|Tiroides|Las metástasis prostáticas son típicamente osteoblásticas en el esqueleto axial.|lunes
21|tiroides/p0|¿En qué carcinoma son característicos los núcleos en ojos de Anita la Huerfanita?|Papilar de tiroides|Folicular de tiroides|Medular de tiroides|Anaplásico de tiroides|La aclaración nuclear en vidrio esmerilado es característica del papilar.|lunes
22|linfomas/p0|¿Cuál es el subtipo de Hodgkin clásico más frecuente según el PowerPoint de Ortiz?|Esclerosis nodular|Celularidad mixta|Rico en linfocitos|Depleción linfocítica|La esclerosis nodular es el subtipo más frecuente y suele comprometer el mediastino.
23|linfoma-hodgkin/r|¿Qué hallazgo a menor aumento orienta a esclerosis nodular?|Bandas de colágeno que delimitan nódulos|Láminas de células B monótonas con cielo estrellado|Infiltración epidérmica con microabscesos de Pautrier|Granulomas caseificantes con células de Langhans|Las bandas de colágeno acompañan a la variante lacunar.
24|linfomas/p0|¿Cuál es el linfoma no Hodgkin más común en el adulto según Ortiz?|Difuso de células B grandes|Burkitt|Del manto|MALT|El difuso de células B grandes es el subtipo más frecuente en adultos.
25|burkitt|¿Qué células forman las «estrellas» del patrón de Burkitt?|Macrófagos con cuerpos tingibles|Células de Reed-Sternberg|Linfocitos B neoplásicos de citoplasma claro|Fibroblastos reactivos|Los macrófagos claros fagocitan restos apoptóticos entre linfocitos tumorales.
26|piel/p0|¿Qué define la paraqueratosis?|Persistencia de núcleos en la capa córnea|Engrosamiento del estrato espinoso|Edema intercelular epidérmico|Elongación de las papilas dérmicas|La capa córnea conserva núcleos donde normalmente ya se han perdido.
27|piel/p0|¿Qué lesión cutánea benigna se reconoce por sus quistes córneos?|Queratosis seborreica|Queratosis actínica|Melanoma nodular|Nevo displásico|Los quistes córneos orientan a queratosis seborreica.
28|piel/p0|¿Cuál es el subtipo de melanoma más frecuente en el PowerPoint?|Extensivo superficial|Nodular|Acral lentiginoso|Lentigo maligno|La pregunta distingue frecuencia de subtipo dentro de melanomas, tema diferente del tumor cutáneo impreciso del audio.
29|testiculo/p0|¿Qué rasgo macroscópico favorece seminoma clásico frente a carcinoma embrionario?|Masa homogénea sin focos prominentes de hemorragia ni necrosis|Masa hemorrágica con necrosis extensa|Nódulo hemorrágico pequeño con metástasis extensas|Quiste con sebo y pelo|El seminoma clásico suele ser homogéneo; el embrionario suele sangrar y necrosarse.
30|piel/p1|¿Qué virus está asociado al sarcoma de Kaposi?|HHV-8|VPH 16|VEB|HTLV-1|El HHV-8 se asocia a la proliferación fusocelular vascular del Kaposi.
31|mama/p1|¿Qué asociación hereditaria orienta relativamente más a BRCA2 que a BRCA1?|Cáncer de mama en el varón|Carcinoma mamario triple negativo típico|Cáncer de mama y ovario con fenotipo basal típico|Tumor medular de mama asociado a BRCA1|Ortiz destaca la asociación de BRCA2 con cáncer mamario masculino.
32|mama/panel|Dentro del panel mamario, ¿cuál estima la fracción proliferativa y no corresponde a un receptor?|Ki-67|RE|RP|HER2|Ki-67 es un marcador nuclear de proliferación.
33|mama/p1|¿Qué perfil es compatible con el fenotipo triple negativo que Ortiz asocia a BRCA1?|RE negativo, RP negativo, HER2 negativo|RE positivo, RP negativo, HER2 negativo|RE negativo, RP negativo, HER2 positivo|RE positivo, RP positivo, HER2 negativo|Triple negativo significa ausencia de positividad para los tres marcadores.
34|mama/p0|¿Qué componente y vía explican las metástasis del filodes de alto grado?|Estroma maligno, vía hematógena|Epitelio benigno, vía linfática|Epitelio escamoso, extensión intraepidérmica|Mioepitelio conservado, vía ductal|La malignidad del filodes reside en el estroma y puede diseminar por sangre.
35|mama/p1|¿Qué combinación favorece carcinoma lobulillar in situ clásico frente a ductal in situ tipo comedón?|Pérdida de E-cadherina y hallazgo incidental|Necrosis central y microcalcificaciones|Desmoplasia extensa con invasión dérmica|HER2 positivo y células claras intraepidérmicas|La pérdida de cohesión lobulillar contrasta con la necrosis calcificada del comedón.
36|utero/p0|¿Qué combinación favorece hiperplasia endometrial con riesgo de carcinoma endometrioide?|Estrógenos sin oposición, atipia y alteración de PTEN|Atrofia de base, p53 y patrón seroso|Andrógenos sin aromatización y pérdida de APC|Inflamación aguda puerperal y mutación de RET|La hiperplasia atípica es precursora del endometrioide, dentro de la vía estrogénica.
37|ovario/p0|¿Qué combinación favorece un tumor mucinoso ovárico primario en la comparación de Ortiz?|Unilateral, multilocular y asociado a KRAS|Bilateral, patrón seroso y asociado a BRCA|Bilateral, células en anillo de sello y origen gástrico|Sólido, de epitelio transicional y tipo Brenner|El mucinoso suele ser grande, unilateral y multilocular.
38|burkitt/ppt38|¿En qué cromosoma se encuentra MYC, gen translocado en Burkitt?|8|11|14|18|La diapositiva de Ortiz señala el reordenamiento de MYC en el cromosoma 8.
39|linfomas/p0|¿Qué patrón se espera en el síndrome de lisis tumoral tras tratar un linfoma agresivo?|Potasio, fósforo y urato altos con calcio bajo|Potasio, fósforo y urato bajos con calcio alto|Potasio alto con fósforo y urato bajos|Calcio alto con fósforo y urato altos|La liberación intracelular eleva potasio, fósforo y urato. El fosfato reduce el calcio.
40|piel/p0|¿Qué patrón de crecimiento identifica al melanoma nodular frente al extensivo superficial?|Crecimiento vertical desde el inicio|Fase radial prolongada antes de invadir|Crecimiento exclusivamente intraepidérmico|Expansión confinada a estrato córneo|El nodular carece de una fase radial significativa y crece verticalmente.
`);
export const BANCO_ORTIZ = [...ERA1, ...ERA2, ...ERA3];

const antiguos: Record<string, Dificultad> = {
  'ma-f63': 'accesible',
  'pi-f1': 'accesible',
  'tbc-f143': 'accesible',
  'pw-mam3': 'accesible',
  'ma-f83': 'accesible',
  'pw-hue1': 'difícil',
};
const anteriores: ChoiceOrtiz[] = PREGUNTAS.flatMap((p) => {
  if (!antiguos[p.id] || p.tipo !== 'mc' || p.img || !p.opciones || p.correcta == null) return [];
  return [{ ...p, tipo: 'mc', opciones: p.opciones, correcta: p.correcta, dificultad: antiguos[p.id] }];
});
export const CHOICES_ORTIZ = new Map([...BANCO_ORTIZ, ...anteriores].map((p) => [p.id, p]));

export const MODELOS_ORTIZ = [
  ['ma-f63', 'ortiz18-1-07', 'ortiz18-2-01', 'ortiz18-3-10', 'ortiz18-1-16',
    'ortiz18-3-06', 'ortiz18-2-35', 'ortiz18-3-20', 'ortiz18-2-09', 'ortiz18-3-32',
    'ortiz18-3-11', 'ortiz18-3-01', 'ortiz18-2-15', 'pi-f1', 'ortiz18-1-31',
    'ortiz18-3-21', 'ortiz18-3-17', 'ortiz18-1-28', 'ortiz18-2-37', 'ortiz18-3-38'],
  ['ortiz18-3-04', 'ortiz18-1-03', 'ortiz18-2-08', 'ortiz18-3-12', 'ortiz18-1-11',
    'ortiz18-3-33', 'ortiz18-3-14', 'ortiz18-2-13', 'ortiz18-1-17', 'pw-mam3',
    'ortiz18-2-34', 'ortiz18-3-22', 'ortiz18-1-24', 'ortiz18-3-07', 'ortiz18-3-21',
    'ortiz18-1-34', 'ortiz18-3-26', 'tbc-f143', 'ortiz18-2-39', 'ortiz18-3-36'],
  ['ma-f83', 'ortiz18-1-02', 'ortiz18-3-15', 'ortiz18-2-10', 'ortiz18-3-35',
    'ortiz18-3-08', 'ortiz18-1-13', 'ortiz18-2-16', 'ortiz18-3-10', 'ortiz18-2-36',
    'ortiz18-1-26', 'ortiz18-3-17', 'ortiz18-2-19', 'ortiz18-3-24', 'ortiz18-1-37',
    'ortiz18-3-05', 'ortiz18-2-27', 'ortiz18-1-30', 'ortiz18-2-38', 'pw-hue1'],
];

const refuerzo = ['nec-coagulativa', 'nec-licuefactiva', 'hipertrofia', 'hiperplasia', 'atrofia', 'metaplasia', 'displasia',
  'adenoca-prostata', 'ca-papilar', 'mastitis', 'basocelular'];
export const REPASO_ORTIZ = ENFS.flatMap((enf) => {
  const dicho = DICHOS.find((d) => d.enf === enf.id);
  if (!refuerzo.includes(enf.id) && dicho?.nivel !== 1 && dicho?.nivel !== 2) return [];
  return [{ enf, dicho }];
}).sort((a, b) => (a.dicho?.nivel ?? 3) - (b.dicho?.nivel ?? 3));

const anexos: Lamina[] = [];
const mioma = enfPorId('leiomioma');
if (mioma) anexos.push({
  key: 'leiomioma|ortiz18/01',
  enf: mioma,
  img: {
    src: 'ortiz18/01', tipo: 'macro', origen: 'externa',
    pie: 'Leiomiomas uterinos, corte macroscópico',
    ref: 'Cuadrícula 3.pdf · pág. 2 · primera macro de leiomioma',
  },
});
export const IMAGENES_ORTIZ = [
  ...REPASO_ORTIZ.flatMap(({ enf, dicho }) => LAMINAS.filter((l) => l.enf.id === enf.id &&
    (dicho?.imgs?.length ? dicho.imgs.includes(l.img.src) : l.img.origen === 'repaso' || l.img.origen === 'ortiz')
    && (l.img.tipo === 'macro' || l.img.tipo === 'micro' || l.img.tipo === 'cito' || l.img.tipo === 'clinica'))),
  ...anexos,
];
export const MODELO_IMAGENES = ['leiomioma|R3/p04_3', 'linfoma-hodgkin|R3/p12_2']
  .flatMap((key) => IMAGENES_ORTIZ.filter((l) => l.key === key));
