/* VIBRA: VIF y anemia felina — guion y árbol de decisiones, propuesta 1
   Caso docente basado en un caso clínico real, con todos los datos que lo identifican cambiados:
   Ramón, un gato rescatado con VIF, desnutrido y con anemia no regenerativa, desde la consulta en que empeora
   hasta un año después, partiendo del rescate. En cada partida el juego sortea la causa de la anemia y otras cosas que el equipo no sabe.
   Solo es real lo que va en los recuadros «Evidencia» y en las fichas, siempre con su fuente (SRC).
   Ramón, su tutora, el equipo, los diálogos, los sucesos y los valores de laboratorio de cada partida son inventados.
   Dosis: solo las que están escritas en las fuentes leídas. La quimioterapia va sin dosis: «según el capítulo 39 y oncología». */

const CASO = { id: 'vif', titulo: 'VIBRA: VIF y anemia felina', periodo: 'un año y medio en la vida de Ramón (caso docente)', ficticio: true };

const IND = [
  { k: 'ani', n: 'Salud de Ramón', d: 'Mide la sangre, el peso, el intestino y el hígado de Ramón: si la anemia se corrige, si recupera peso y si la causa se controla.', up: 'Estabilizarlo a tiempo, buscar la causa antes de tratar a ciegas, realimentarlo con cuidado y hacer controles.', dn: 'Esperar mientras el hematocrito cae, dar fármacos que tapan la causa, darle demasiada comida de golpe o saltarse controles.' },
  { k: 'per', n: 'Bienestar', d: 'Mide cuánto frío, náuseas, dolor y estrés sufre Ramón en la clínica y en casa.', up: 'Darle calor, manejarlo con suavidad, cuidar su apetito y elegir bien los pocos pinchazos.', dn: 'Pincharlo sin plan, dejarlo días sin comer u hospitalizarlo mucho tiempo sin un objetivo.' },
  { k: 'eco', n: 'Uso racional de fármacos', d: 'Mide si cada fármaco tiene la indicación, la dosis, la vía y el momento correctos según la evidencia. Define el color del mapa.', up: 'Tomar las muestras antes de tratar, usar fármacos con indicación y con las dosis de las fuentes, y evitar los que oxidan los glóbulos rojos.', dn: 'Dar corticoides sin diagnóstico, hierro sin medirlo, B12 antes de tomar la muestra o paracetamol, y transfundir sin tipificar.' },
  { k: 'con', n: 'Confianza de Camila', d: 'Mide cuánto confía en el equipo Camila, la tutora que rescató a Ramón, y cuánto cuenta de lo que pasa en casa.', up: 'Explicarle qué es el VIF y qué no, darle el pronóstico con calma, entregar presupuestos claros y decidir juntos.', dn: 'Asustarla con el VIF, decidir por ella, ocultarle costos o retarla.' },
  { k: 'sab', n: 'Información clínica', d: 'Mide cuánto sabe de verdad el equipo sobre Ramón: su hematocrito de hoy, su grupo sanguíneo, la causa de la anemia y su B12.', up: 'Pedir hemograma con reticulocitos, tipificar, pedir PCR y perfil de hierro, medir la B12 antes de suplementar y hacer biopsia si hace falta.', dn: 'Tratar sin muestras, pedir exámenes que ya no sirven o adivinar la causa.' },
  { k: 'coo', n: 'Trabajo en equipo', d: 'Mide qué tan bien se coordinan la consulta, la hospitalización, el laboratorio, la internista y Camila.', up: 'Tener un plan escrito, un responsable por turno, donantes listos e interconsultas a tiempo.', dn: 'Que cada turno trabaje por su cuenta, que nadie mire los resultados y que nadie esté a cargo.' },
  { k: 'agr', n: 'Economía de Camila', d: 'Mide lo que Camila puede gastar sin endeudarse en hospitalización, transfusión, exámenes y fármacos.', up: 'Dar presupuestos por etapas, priorizar lo que cambia el pronóstico y ofrecer opciones según lo que puede pagar.', dn: 'Repetir exámenes sin una pregunta clara, hospitalizar mucho tiempo sin plan o sumar gastos sin avisar.' }
];
const IND_REGLA = 'Cada indicador va de 0 a 100. Cambian con cada decisión y con el avance de la enfermedad. No hay puntaje: los indicadores deciden cómo termina tu partida. Si dos o más de estos indicadores caen a 20 o menos, la situación se escapa de las manos: salud de Ramón, bienestar, confianza, información clínica, trabajo en equipo y economía de Camila.';

const GLOSARIO = [
  ['VIF', 'Virus de la inmunodeficiencia felina', 'Retrovirus del gato que se transmite sobre todo por mordeduras. Debilita la inmunidad con los años, pero muchos gatos con VIF viven una vida normal si se cuidan bien. En inglés, FIV.'],
  ['FIV', 'Feline immunodeficiency virus', 'Virus de la inmunodeficiencia felina, en inglés.'],
  ['FeLV', 'Virus de la leucemia felina', 'Otro retrovirus del gato, más grave que el VIF. Se busca el antígeno en sangre y se confirma con PCR.'],
  ['Hto', 'Hematocrito', 'Porcentaje de la sangre que ocupan los glóbulos rojos. Si baja, hay anemia.'],
  ['Hb', 'Hemoglobina', 'Proteína de los glóbulos rojos que lleva el oxígeno.'],
  ['VCM', 'Volumen corpuscular medio', 'Tamaño promedio de los glóbulos rojos. Bajo es «microcítico», alto es «macrocítico».'],
  ['CHr', 'Contenido de hemoglobina de los reticulocitos', 'Cuánta hemoglobina traen los glóbulos rojos recién hechos. En un estudio en gatos fue el mejor marcador de falta de hierro.'],
  ['TIBC', 'Capacidad total de fijación de hierro', 'Examen del perfil de hierro: cuánto hierro podría transportar la sangre. Se mide junto con el hierro sérico y la ferritina.'],
  ['TSAT', 'Saturación de transferrina', 'Qué parte de la capacidad de transporte de hierro está ocupada. Baja cuando falta hierro.'],
  ['Reticulocitos', 'Glóbulos rojos jóvenes', 'Si la médula responde a la anemia, aumentan. Si casi no hay, la anemia es «no regenerativa».'],
  ['Heinz', 'Cuerpos de Heinz', 'Grumos de hemoglobina dañada por oxidación dentro del glóbulo rojo. El gato es especialmente propenso a formarlos.'],
  ['A/G', 'Relación albúmina/globulinas', 'Cuando la albúmina baja y las globulinas suben, la relación cae. Una relación muy baja sugiere inflamación o infección crónica.'],
  ['ALT', 'Alanina aminotransferasa', 'Enzima del hígado. Sube cuando se dañan los hepatocitos.'],
  ['AST', 'Aspartato aminotransferasa', 'Enzima del hígado y del músculo. Sube con daño celular.'],
  ['CC', 'Condición corporal', 'Escala de 1 a 9 que dice qué tan delgado o gordo está el animal. Un 2 de 9 es muy delgado.'],
  ['RER', 'Requerimiento energético en reposo', 'Las calorías que necesita el animal en reposo. Al realimentar a un gato desnutrido, se empieza con una parte y se sube de a poco.'],
  ['B12', 'Vitamina B12 o cobalamina', 'Vitamina que se absorbe al final del intestino delgado. Baja en muchos gatos con enfermedad intestinal crónica.'],
  ['EII', 'Enfermedad inflamatoria intestinal', 'Inflamación crónica del intestino sin otra causa encontrada. Se diagnostica descartando otras causas y con biopsia.'],
  ['PIF', 'Peritonitis infecciosa felina', 'Enfermedad causada por el coronavirus felino. Es uno de los diagnósticos diferenciales de este caso.'],
  ['PCR', 'Reacción en cadena de la polimerasa', 'Examen que busca el material genético de un agente. Es el examen de elección para los hemoplasmas.'],
  ['Hemoplasma', 'Micoplasma hemotrópico', 'Bacteria que vive pegada a los glóbulos rojos del gato y puede causar anemia. La más patógena es Mycoplasma haemofelis.'],
  ['AZT', 'Zidovudina', 'Antiviral que se usa en algunos gatos con VIF o FeLV, sobre todo con signos neurológicos o estomatitis. Puede causar anemia no regenerativa.'],
  ['IM', 'Intramuscular', 'Inyección en el músculo.'],
  ['SC', 'Subcutánea', 'Inyección bajo la piel.'],
  ['VO', 'Vía oral', 'Por la boca.'],
  ['IV', 'Intravenosa', 'Por la vena.'],
  ['AAFP', 'American Association of Feline Practitioners', 'Asociación estadounidense de medicina felina. Sus guías de 2020 son la referencia para el VIF y la FeLV.'],
  ['ABCD', 'European Advisory Board on Cat Diseases', 'Comité europeo de enfermedades del gato. Publica guías sobre hemoplasmas y VIF.'],
  ['ISFM', 'International Society of Feline Medicine', 'Sociedad internacional de medicina felina. Su consenso de 2021 trata las transfusiones en gatos.'],
  ['TENS', 'Técnico/a en enfermería de nivel superior', 'En una clínica veterinaria, técnico/a que apoya la hospitalización y los procedimientos.'],
  ['Xenotransfusión', 'Transfusión desde otra especie', 'Dar sangre de perro a un gato. Según el consenso ISFM, se acepta solo una vez y para estabilizarlo por poco tiempo.']
];

const START = { ani: 50, per: 45, eco: 55, con: 60, sab: 25, coo: 45, agr: 72 };

const SRC = {
  aafp2020: { t: 'Little S. y col., 2020. 2020 AAFP Feline Retrovirus Testing and Management Guidelines. J Feline Med Surg 22(1):5-30. doi:10.1177/1098612X19895940', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11135720' },
  abcdfiv: { t: 'Hosie M. J. y col., 2009. Feline immunodeficiency: ABCD guidelines on prevention and management. J Feline Med Surg 11(7):575-584. doi:10.1016/j.jfms.2009.05.006 (resumen)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7129779' },
  abcdhemo: { t: 'Tasker S. y col., 2018. Haemoplasmosis in cats: European guidelines from the ABCD on prevention and management. J Feline Med Surg 20(3):256-261. doi:10.1177/1098612X18758594', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10816291' },
  isfmtrans: { t: 'Taylor S. y col., 2021. 2021 ISFM Consensus Guidelines on the Collection and Administration of Blood and Blood Products in Cats. J Feline Med Surg 23(5):410-432. doi:10.1177/1098612X211007071', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10741281' },
  tamu: { t: 'Gastrointestinal Laboratory, Texas A&M University. Cobalamin information (protocolo de suplementación de cobalamina)', u: 'https://vetmed.tamu.edu/gilab/research/cobalamininformation' },
  msd: { t: 'MSD Veterinary Manual. Erythropoiesis-stimulating agents and hematinics for treatment of anemia (tabla)', u: 'https://www.msdvetmanual.com/multimedia/table/erythropoiesis-stimulating-agents-and-hematinics-for-treatment-of-anemia' },
  hunt: { t: 'Hunt A., Jugan M. C., 2021. Anemia, iron deficiency, and cobalamin deficiency in cats with chronic gastrointestinal disease. J Vet Intern Med 35:172-178. doi:10.1111/jvim.15962', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7848310' },
  cook: { t: 'Cook S. y col., 2021. Retrospective evaluation of refeeding syndrome in cats: 11 cases (2013-2019). J Feline Med Surg 23(10):883-891. doi:10.1177/1098612X20979706', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11197126' },
  geisen: { t: 'Geisen V., Hartmann K., Dörfelt R., 2023. Case series: Heinz body formation in 13 multimorbid dogs following metamizole administration. Front Vet Sci 10:1183876 (introducción sobre el gato). doi:10.3389/fvets.2023.1183876', u: 'https://www.frontiersin.org/articles/10.3389/fvets.2023.1183876' },
  capc: { t: 'Companion Animal Parasite Council (CAPC). Dipylidium caninum: guía de tratamiento y control', u: 'https://capcvet.org/guidelines/dipylidium-caninum/' },
  quimby: { t: 'Quimby J. M., 2019. Mirtazapine: addressing appetite in cats. Today\'s Veterinary Practice, marzo-abril de 2019', u: 'https://todaysveterinarypractice.com/pharmacology/mirtazapine-addressing-appetite-in-cats/' },
  drag: { t: 'Drag Pharma. Dermisolona suspensión oral (prednisolona 4 mg/mL): ficha del producto', u: 'https://www.dragpharma.cl/producto.html-en/producto.id/1215/detalle-especie_en.index/' },
  canigest: { t: 'Canigest Combi pasta (probiótico y prebiótico): indicaciones de la etiqueta en una ficha de venta en Chile', u: 'https://allnutrition.cl/products/canigest-combi-pasta-perro-gato-32-ml-trm' },
  viruses2019: { t: 'Efectos de la prednisolona y la ciclosporina A sobre la replicación del VIF. Viruses, agosto de 2019 (resumen en DOAJ)', u: 'https://doaj.org/article/1eb873c533eb4a6c9a4e9ac7d929a539' },
  libro32: { t: 'Torres Arévalo Á. S. Capítulo 32: Antiinflamatorios no esteroidales y glucocorticoides. Libro de farmacología veterinaria del curso, 2027 (en preparación)', u: '' },
  libro39: { t: 'Torres Arévalo Á. S. Capítulo 39: Quimioterapia oncológica veterinaria. Libro de farmacología veterinaria del curso, 2027 (en preparación; nombrado, no citado en cifras)', u: '' },
  msdhem: { t: 'MSD Veterinary Manual. Hematology (complete blood count) reference ranges: columna del gato (adaptada de Latimer 2011 y Weiss y Wardrop 2010)', u: 'https://www.msdvetmanual.com/multimedia/table/hematology-complete-blood-count-reference-ranges' },
  msdbio: { t: 'MSD Veterinary Manual. Serum biochemical analysis reference ranges: columna del gato (adaptada de Latimer 2011 y Kaneko 2008)', u: 'https://www.msdvetmanual.com/multimedia/table/serum-biochemical-analysis-reference-ranges' },
  caso: { t: 'Caso docente de VIBRA basado en un caso clínico real: Ramón, su tutora, el equipo y los valores de laboratorio de cada partida son inventados', u: '' }
};

/* Recuadros «Evidencia»: solo lo que dicen las fuentes leídas */
const REAL = {
  rVif: { date: 'Guías AAFP 2020', x: 'Muchos gatos con VIF viven una vida normal si se cuidan bien. En un estudio grande, la sobrevida mediana fue de 4,9 años en gatos con VIF, frente a 6,0 en gatos sin VIF. Según las guías, el diagnóstico por sí solo no debe ser motivo de eutanasia. El VIF se transmite sobre todo por mordeduras. En casas donde los gatos no pelean, la transmisión es poco común, aunque no nula.', s: ['aafp2020', 'abcdfiv'], fx: {} },
  rControl: { date: 'Guías AAFP 2020', x: 'Para los gatos con VIF, las guías proponen vida en interior, castración, no sumar gatos nuevos a una casa estable y no darles carne ni lácteos crudos. También proponen controles al menos cada 6 meses y un hemograma al menos una vez al año. En el hospital pueden compartir sala con otros pacientes, pero en jaula individual.', s: ['aafp2020', 'abcdfiv'], fx: {} },
  rTipo: { date: 'Consenso ISFM 2021', x: 'Los gatos tienen aloanticuerpos naturales: una primera transfusión con sangre incompatible puede causar una reacción grave. Los gatos del grupo B tienen anticuerpos anti-A fuertes. Por eso se tipifica al gato antes de cualquier transfusión, incluida la primera.', s: ['isfmtrans'], fx: {} },
  rTransf: { date: 'Consenso ISFM 2021', x: 'No hay un hematocrito fijo bajo el cual transfundir: deciden el estado clínico y la causa de la anemia. En dos estudios con más de 265 gatos, el hematocrito antes de transfundir fue de 15 % (mediana) y 17 % (media). Una unidad son 40 a 60 mL de sangre entera. En gatos muy pequeños se usa media unidad o 10 mL/kg. La sangre no se mezcla con fluidos que tengan calcio o glucosa y se pasa con filtro. Se administra en 1 a 2 horas, o en 4 a 6 si hay riesgo de sobrecarga. Los signos vitales se controlan cada 5 minutos durante los primeros 30 a 60 minutos.', s: ['isfmtrans'], fx: {} },
  rDonante: { date: 'Consenso ISFM 2021 y guías AAFP 2020', x: 'El VIF y la FeLV se transmiten por transfusión. El donante debe ser negativo a anticuerpos de VIF y negativo a FeLV, también por PCR. Los hemoplasmas se descartan con PCR. Un donante sano pesa más de 4,5 kg de peso magro y tiene entre 1 y 8 años.', s: ['isfmtrans', 'aafp2020'], fx: {} },
  rHeinz: { date: 'Geisen 2023 y capítulo 32', x: 'La hemoglobina del gato tiene ocho grupos sulfhidrilo reactivos, el doble que la del perro. Además, su bazo retira mal los glóbulos rojos dañados. Por eso el gato forma cuerpos de Heinz con facilidad. Se han asociado al azul de metileno, al propofol repetido, al propilenglicol, a la benzocaína, a la metionina, a la cebolla y al ajo. También a enfermedades como el hipertiroidismo, la diabetes y el linfoma. El paracetamol está contraindicado en el gato: causa anemia con cuerpos de Heinz, metahemoglobinemia y necrosis hepática.', s: ['geisen', 'libro32'], fx: {} },
  rB12: { date: 'Laboratorio GI de Texas A&M', x: 'Protocolo para gatos con cobalamina baja: 250 µg por gato SC una vez por semana durante 6 semanas y una dosis más al mes. Se vuelve a medir un mes después de la última dosis. Por vía oral: 250 µg al día durante 8 a 12 semanas. Se suplementa cuando la cobalamina medida está baja.', s: ['tamu', 'msd'], fx: {} },
  rHierro: { date: 'Manual MSD y Hunt 2021', x: 'El hierro dextrano se usa a 10 mg/kg IM una vez, o una vez al mes si no se puede dar hierro oral. La inyección duele. El sulfato ferroso oral se da a 50 a 100 mg por gato al día, con comida. En un estudio con 20 gatos con enfermedad digestiva crónica, la falta de hierro fue funcional en todos los casos (ferritina normal o alta). El tamaño de los glóbulos rojos no predijo la falta de hierro, y el mejor marcador fue el CHr. Los autores no recomiendan suplementar hierro mientras no haya estudios que muestren un beneficio.', s: ['msd', 'hunt'], fx: {} },
  rRealim: { date: 'Cook 2021, 11 gatos', x: 'El estudio describe 11 gatos con síndrome de realimentación. Todos habían estado perdidos más de 3 semanas y pesaban 46 % menos. De ellos, 8 tuvieron fósforo bajo (lo peor al día 5) y todos tuvieron potasio bajo (lo peor al día 7). Todos se anemizaron, 5 de 9 con cuerpos de Heinz, y 7 necesitaron transfusión. Se empezó con una mediana de 10 % del RER y se llegó al 100 % en unos 13 días. Todos recibieron tiamina, de 25 a 100 mg al día. Sobrevivió el 73 %.', s: ['cook'], fx: {} },
  rHemo: { date: 'Guías ABCD 2018', x: 'El PCR es el examen de elección para los hemoplasmas: es mucho más sensible y específico que el frotis. Tratamiento de primera línea: doxiciclina por vía oral, 10 mg/kg cada 24 horas o 5 mg/kg cada 12 horas, durante 2 a 4 semanas. Cada dosis va seguida de agua o comida, porque algunas formas dañan el esófago. Alternativa: pradofloxacina 5 a 10 mg/kg cada 24 horas. Los corticoides solo se suman si hay un componente inmunomediado. La mayoría de los gatos se recupera con antibiótico y tratamiento de apoyo. La anemia típica de los hemoplasmas es regenerativa.', s: ['abcdhemo'], fx: {} },
  rPred: { date: 'Ficha de la Dermisolona, capítulo 32 y Viruses 2019', x: 'La Dermisolona tiene 4 mg/mL de prednisolona. Su etiqueta da al gato 1 a 2 mg/kg y la contraindica en infecciones virales sistémicas y junto a vacunas. El capítulo 32 recuerda que la inmunosupresión favorece las infecciones. En gatos con VIF, la prednisolona a 2 mg/kg aumentó por un tiempo la carga viral.', s: ['drag', 'libro32', 'viruses2019'], fx: {} },
  rAzt: { date: 'Guías AAFP 2020', x: 'La zidovudina (AZT) se usa a 5 a 10 mg/kg VO cada 12 horas, sobre todo en gatos con signos neurológicos o estomatitis atribuidos al retrovirus. Puede causar anemia no regenerativa, sobre todo a la dosis alta. Sobre el interferón omega felino hay estudios con mejoría clínica, pero los autores creen que puede deberse a que trata infecciones secundarias. No hay ensayos controlados de su uso oral.', s: ['aafp2020'], fx: {} },
  rDipy: { date: 'CAPC', x: 'Para Dipylidium caninum en el gato: praziquantel 5 mg/kg VO o SC, o epsiprantel 2,75 mg/kg. Siempre se acompaña de control de pulgas, porque la pulga es el huésped intermediario. Sin ese control, el gato se vuelve a infectar. Los niños pueden infectarse si tragan una pulga.', s: ['capc'], fx: {} },
  rMirta: { date: 'Quimby 2019', x: 'Mirtazapina oral 1,88 mg por gato: cada 24 horas en gatos jóvenes sanos, cada 48 horas en gatos con ERC o mayores, y cada 48 a 72 horas en gatos con enfermedad hepática importante. La pomada transdérmica se aplica a 2 mg por gato al día en la cara interna de la oreja. Efectos adversos, según la dosis: vocalización, agitación, vómitos, ataxia, temblores y taquicardia.', s: ['quimby'], fx: {} }
};

/* Lo que el equipo no sabe: el juego sortea en cada partida qué era verdad */
const VERDADES = {
  hto: { n: 'Cómo está hoy el hematocrito de Ramón', vacio: 'El último hemograma tiene dos semanas. Ramón llegó pálido y frío, pero sin un hemograma de hoy no se sabe si la anemia empeoró.', op: [['bajo', 0.5], ['igual', 0.5]] },
  tipo: { n: 'El grupo sanguíneo de Ramón', vacio: 'Nadie lo ha tipificado. La mayoría de los gatos son del grupo A, pero no todos.', op: [['a', 0.85], ['b', 0.15]] },
  causa: { n: 'Qué causa la anemia de Ramón', vacio: 'La anemia es microcítica y no regenerativa. Hay inflamación crónica, y el intestino y el hígado están afectados. El informe anterior deja abiertos trece diagnósticos posibles.', op: [['hemo', 0.3], ['eii', 0.25], ['linfoma', 0.2], ['ferro', 0.25]] },
  b12: { n: 'Cómo está la B12 de Ramón', vacio: 'Ramón tiene el intestino enfermo, y eso suele bajar la B12. Solo una muestra tomada antes de suplementar puede confirmarlo.', op: [['baja', 0.55], ['normal', 0.45]] },
  realim: { n: 'Si Ramón está en riesgo alto de realimentación', vacio: 'Ramón perdió mucho peso en dos meses. Nadie sabe cuánto fósforo y potasio le quedan en las células.', op: [['alto', 0.45], ['bajo', 0.55]] },
  felv: { n: 'Si Ramón también tiene FeLV', vacio: 'Ramón tiene VIF. Nadie le ha hecho el PCR de leucemia felina.', op: [['neg', 0.85], ['pos', 0.15]] },
  soplo: { n: 'De dónde viene el soplo de Ramón', vacio: 'Se oye un soplo que nadie ha caracterizado. Puede deberse a la anemia o a una cardiopatía.', op: [['anemico', 0.6], ['cardio', 0.4]] },
  pulgas: { n: 'Si hay pulgas en la casa', vacio: 'Ramón tenía Dipylidium. La pulga es el huésped intermediario de este parásito, pero nadie ha revisado la casa ni a Luna.', op: [['si', 0.6], ['no', 0.4]] },
  casa: { n: 'Cómo se llevan Ramón y Luna', vacio: 'En el departamento vive también Luna, la gata de Diego. Nadie ha preguntado si pelean.', op: [['pelea', 0.3], ['tranquila', 0.7]] },
  bolsillo: { n: 'Cuánto puede gastar Camila', vacio: 'Camila es estudiante y rescató a Ramón de la calle. No ha dicho cuánto puede pagar, y nadie se lo ha preguntado.', op: [['ajustado', 0.6], ['holgado', 0.4]] }
};
const RESULTADOS = {
  hto: {
    bajo: { t: 'El hematocrito bajó a 14 %', x: 'Hemograma de hoy: hematocrito 14 %, reticulocitos casi ausentes. Ramón respira rápido en reposo y tiene las mucosas blancas. La anemia empeoró desde el último examen.', fx: { sab: 6 }, set: ['hto_cae'] },
    igual: { t: 'El hematocrito sigue en 20 %', x: 'Hemograma de hoy: hematocrito 20 %, casi igual que hace dos semanas. Ramón está pálido pero respira tranquilo. Hay tiempo para estudiar la causa.', fx: { sab: 6 } }
  },
  tipo: {
    a: { t: 'Ramón es del grupo A', x: 'La tarjeta de tipificación muestra grupo A, el más común en gatos.', fx: { sab: 4 }, s: ['isfmtrans'] },
    b: { t: 'Ramón es del grupo B', x: 'La tarjeta de tipificación muestra grupo B. Ramón tiene anticuerpos anti-A fuertes: la sangre de un donante A le causaría una reacción grave.', fx: { sab: 6 }, s: ['isfmtrans'] }
  },
  causa: {
    hemo: { t: 'La causa es un hemoplasma', x: 'El PCR sale positivo a Mycoplasma haemofelis. Junto al VIF y la inflamación crónica, explica la anemia. El resto de los exámenes no muestra otra causa.', fx: { sab: 10 }, s: ['abcdhemo'] },
    eii: { t: 'La causa es una enteropatía inflamatoria', x: 'El PCR de hemoplasmas sale negativo, y el coproparasitario también, tras el praziquantel. La biopsia intestinal muestra inflamación linfoplasmocitaria, sin linfoma. La anemia se debería a la inflamación crónica.', fx: { sab: 10, agr: -4 } },
    linfoma: { t: 'La causa es un linfoma intestinal de bajo grado', x: 'El PCR de hemoplasmas sale negativo. La biopsia intestinal, con inmunohistoquímica, muestra un linfoma de células pequeñas. Es el diagnóstico que más cambia el plan.', fx: { sab: 10, agr: -6 } },
    ferro: { t: 'Hay pérdida de hierro por parásitos y pulgas', x: 'El PCR de hemoplasmas sale negativo. El perfil de hierro muestra hierro, saturación y ferritina bajos: una falta de hierro absoluta, por pérdida crónica. Ramón tenía Dipylidium, y el coproparasitario seriado encuentra además huevos de anquilostomídeos.', fx: { sab: 10 } }
  },
  b12: {
    baja: { t: 'La B12 de Ramón está baja', x: 'La cobalamina medida antes de suplementar está bajo el rango. Con el intestino enfermo, el íleon deja de absorberla bien.', fx: { sab: 5 }, s: ['tamu'] },
    normal: { t: 'La B12 de Ramón está normal', x: 'La cobalamina medida antes de suplementar está dentro del rango. Suplementarla no aportaría.', fx: { sab: 5 }, s: ['tamu'] }
  },
  realim: {
    alto: { t: 'Ramón tiene riesgo alto de realimentación', x: 'El fósforo y el potasio ya están en el límite bajo, y Ramón lleva días comiendo casi nada. Si se le da toda la comida de golpe, pueden caer en pocos días.', fx: { sab: 5 }, s: ['cook'] },
    bajo: { t: 'El riesgo de realimentación es bajo', x: 'El fósforo y el potasio están normales, y Ramón seguía comiendo algo en casa. Aun así, la comida se sube de a poco.', fx: { sab: 5 } }
  },
  felv: {
    neg: { t: 'Ramón es negativo a FeLV', x: 'El PCR de FeLV sale negativo. Ramón tiene solo VIF.', fx: { sab: 4 }, s: ['aafp2020'] },
    pos: { t: 'Ramón también tiene FeLV', x: 'El PCR de FeLV sale positivo. La FeLV puede dañar directamente la médula ósea y empeora el pronóstico. En un estudio grande, los gatos con FeLV progresiva vivieron una mediana de 2,4 años, frente a 6,3 en los gatos sin FeLV.', fx: { sab: 6, ani: -4 }, s: ['aafp2020'] }
  },
  soplo: {
    anemico: { t: 'El soplo es por la anemia', x: 'El ecocardiograma no muestra engrosamiento ni dilatación. El soplo es funcional: la sangre diluida circula más rápido. Debería bajar cuando suba el hematocrito.', fx: { sab: 4, agr: -3 } },
    cardio: { t: 'Ramón tiene una cardiomiopatía', x: 'El ecocardiograma muestra un ventrículo izquierdo engrosado y una aurícula algo grande. Por eso, los fluidos y la transfusión se dan más lento: Ramón tolera mal el exceso de volumen.', fx: { sab: 6, agr: -3 }, set: ['sabe_cardio'] }
  },
  pulgas: {
    si: { t: 'Hay pulgas en la casa', x: 'Luna tiene pulgas, y también hay en la cama de Ramón. Si no se trata a los dos gatos y la casa, el Dipylidium vuelve.', fx: { sab: 4 }, s: ['capc'] },
    no: { t: 'No se encuentran pulgas', x: 'La revisión con peineta no encuentra pulgas en Ramón ni en Luna. Probablemente el Dipylidium venía de la calle.', fx: { sab: 4 } }
  },
  casa: {
    pelea: { t: 'Ramón y Luna pelean', x: 'Diego cuenta que Ramón persigue a Luna y que la semana pasada ella tenía un rasguño en la oreja. Ramón no está castrado.', fx: { sab: 4 }, s: ['aafp2020'] },
    tranquila: { t: 'Ramón y Luna se ignoran', x: 'Diego cuenta que duermen en piezas distintas y que nunca se han peleado.', fx: { sab: 4 } }
  },
  bolsillo: {
    ajustado: { t: 'Camila puede gastar poco', x: 'Camila trabaja medio tiempo y paga arriendo con Diego. Puede pagar una hospitalización corta si se la explican por etapas.', fx: { con: 4 } },
    holgado: { t: 'Camila puede gastar lo necesario', x: 'La familia de Camila la va a ayudar. Puede cubrir la hospitalización y los exámenes si sabe para qué sirve cada uno.', fx: { con: 4, agr: 8 } }
  }
};

/* Fichas: se abren desde las opciones */
const FICHAS = {
  tipificar: { t: 'Tipificar antes de transfundir', x: 'En el gato no existe la «primera transfusión sin riesgo»: tiene anticuerpos naturales contra el grupo que no es el suyo. Se tipifica siempre antes de transfundir. Una unidad son 40 a 60 mL de sangre entera. Se pasa con filtro y sin fluidos con calcio ni glucosa.', s: ['isfmtrans'] },
  donante: { t: 'Elegir el donante', x: 'El donante debe estar sano, pesar más de 4,5 kg de peso magro y tener entre 1 y 8 años. Debe ser negativo a VIF por anticuerpos, a FeLV también por PCR y a hemoplasmas por PCR. El VIF y la FeLV se transmiten por transfusión.', s: ['isfmtrans', 'aafp2020'] },
  xeno: { t: 'Xenotransfusión', x: 'Es pasar sangre de perro a un gato. El consenso ISFM la acepta solo una vez y para estabilizarlo por poco tiempo, porque los glóbulos rojos del perro se destruyen pronto.', s: ['isfmtrans'] },
  muestras: { t: 'Muestras antes de los fármacos', x: 'La B12 se suplementa cuando la medición sale baja. El protocolo la vuelve a medir un mes después de la última dosis. Si se inyecta antes de tomar la muestra, el resultado ya no refleja lo que tenía el gato. Pasa lo mismo con el PCR de hemoplasmas si el antibiótico se empieza antes, y con el perfil de hierro si se da hierro antes.', s: ['tamu', 'abcdhemo', 'hunt'] },
  b12: { t: 'Vitamina B12', x: '250 µg por gato SC una vez por semana durante 6 semanas. Luego, una dosis más al mes, y volver a medir un mes después. Con ampollas de 0,1 mg/mL, 250 µg son 2,5 mL. Por boca: 250 µg al día durante 8 a 12 semanas.', s: ['tamu'] },
  hierro: { t: 'Hierro', x: 'Hierro dextrano: 10 mg/kg IM una vez, o una vez al mes si no se puede dar oral. La inyección duele. Sulfato ferroso: 50 a 100 mg por gato al día, con comida. Antes conviene saber si de verdad falta hierro. En la enfermedad digestiva crónica, la falta suele ser funcional, por la inflamación, y no se sabe si suplementar ayuda.', s: ['msd', 'hunt'] },
  pred: { t: 'Prednisolona en un gato con VIF', x: 'Dermisolona: 4 mg/mL de prednisolona. Su etiqueta da al gato 1 a 2 mg/kg, por 3 a 5 días como antiinflamatorio, y la contraindica en infecciones virales sistémicas. En un gato de 3,2 kg, 0,4 mL al día son 1,6 mg, es decir 0,5 mg/kg. Si el gato tiene un hemoplasma, el corticoide solo se suma si hay un componente inmunomediado.', s: ['drag', 'libro32', 'abcdhemo'] },
  doxi: { t: 'Doxiciclina', x: '10 mg/kg VO cada 24 horas, o 5 mg/kg cada 12 horas, durante 2 a 4 semanas. Después de cada comprimido hay que dar agua o comida, porque algunas formas dañan el esófago. Puede que no elimine el hemoplasma del todo y que el gato quede portador.', s: ['abcdhemo'] },
  prado: { t: 'Pradofloxacina', x: '5 a 10 mg/kg VO cada 24 horas. En un estudio pareció eliminar Mycoplasma haemofelis mejor que la doxiciclina.', s: ['abcdhemo'] },
  realim: { t: 'Realimentar a un gato desnutrido', x: 'En la serie de Cook, los gatos partieron con una mediana de 10 % del RER (de 5 a 40 %) y llegaron al 100 % en unos 13 días. Recibieron tiamina, de 25 a 100 mg al día, y controles de fósforo y potasio durante la primera semana o más.', s: ['cook'] },
  mirta: { t: 'Mirtazapina', x: '1,88 mg por gato VO. Con enfermedad hepática importante, cada 48 a 72 horas. Pomada transdérmica: 2 mg por gato al día en la oreja. Hay que vigilar vocalización, agitación y temblores.', s: ['quimby'] },
  paracetamol: { t: 'Paracetamol: contraindicado', x: 'El gato glucuronida mal el paracetamol. Por eso le causa anemia con cuerpos de Heinz, metahemoglobinemia, necrosis hepática y la muerte. En un gato que ya tiene cuerpos de Heinz y anemia, es lo último que necesita.', s: ['libro32', 'geisen'] },
  oxidantes: { t: 'Fármacos que oxidan los glóbulos rojos', x: 'En el gato, estas sustancias se han asociado a cuerpos de Heinz: el azul de metileno, el propofol repetido, el propilenglicol, la benzocaína, la metionina, la cebolla y el ajo. Si hay que sedar o anestesiar a Ramón para una biopsia, conviene no repetir el propofol.', s: ['geisen'] },
  azt: { t: 'Zidovudina (AZT)', x: '5 a 10 mg/kg VO cada 12 horas, sobre todo con signos neurológicos o estomatitis atribuidos al virus. Puede causar anemia no regenerativa. En un gato con el hematocrito bajo, se controla el hemograma y se evita la dosis alta.', s: ['aafp2020'] },
  ifn: { t: 'Interferón omega felino', x: 'Hay estudios con mejoría clínica en gatos con VIF o FeLV, pero puede deberse a que trata infecciones secundarias. No hay ensayos controlados por vía oral.', s: ['aafp2020'] },
  prazi: { t: 'Praziquantel y pulgas', x: 'Praziquantel 5 mg/kg VO o SC para Dipylidium, junto con el control de pulgas de todos los animales de la casa. Sin ese control, lo esperable es que el gato se vuelva a infectar.', s: ['capc'] },
  vif: { t: 'Vivir con VIF', x: 'Vida en interior, castración, no sumar gatos a una casa estable y nada de comida cruda. Controles al menos cada 6 meses y un hemograma al menos una vez al año. No se le niegan las vacunas contra panleucopenia y enfermedad respiratoria, porque en estos gatos esas infecciones pueden ser más graves. Si los gatos no pelean, la transmisión en casa es poco común. El diagnóstico por sí solo no es motivo de eutanasia.', s: ['aafp2020', 'abcdfiv'] },
  probio: { t: 'Probiótico', x: 'La etiqueta del producto indica en gatos 2 mL cada 12 horas, o 4 mL al día, por 5 días. Puede acompañar el tratamiento, pero no trata la causa de la anemia ni la del problema intestinal.', s: ['canigest'] },
  quimio: { t: 'Linfoma intestinal de bajo grado', x: 'El tratamiento lo decide oncología con el capítulo 39 del libro. Este juego no muestra dosis de quimioterapia porque no se verificaron en una fuente abierta.', s: ['libro39'] },
  retiro: { t: 'Retirar la prednisolona', x: 'Después de más de dos semanas de tratamiento, la dosis se baja de a poco y se pasa a días alternos. Si se corta de golpe, puede aparecer una crisis suprarrenal.', s: ['libro32'] }
};

/* Exámenes realizados: la ficha clínica que el jugador abre con el botón «Exámenes».
   Los hallazgos de agosto y septiembre vienen del informe real (sin datos que identifiquen); los demás valores son del juego.
   Rangos de referencia: tablas del gato del Manual MSD; la B12, del laboratorio GI de Texas A&M. */
const paso = (st, id) => st.path.some(p => p.node === id);
const MES = { r0: 'Abril', r1: 'Mayo', r2: 'Agosto', n0: 'Octubre', n1: 'Octubre', n2: 'Octubre', n3: 'Octubre', c0: 'Noviembre', c1l: 'Noviembre', c2: 'Diciembre' };
const mesInv = (st, k, def) => { const p = st.path.find(x => x.inv === k); return (p && MES[p.node]) || def; };
const HEMO_REF = { hto: '30–45', hb: '9,8–15,4', vcm: '39–55', ret: '0–0,6', leu: '5,5–19,5', pla: '300–800' };
const EXAMENES = [
  { id: 'xBase', t: 'Hemograma y bioquímica de base', fecha: 'Abril · primera consulta', origen: 'valores del juego', s: ['msdhem', 'msdbio'],
    si: st => has(st, 'base_lab'),
    filas: () => [['Hematocrito', '28', '%', HEMO_REF.hto], ['VCM', '40', 'fL', HEMO_REF.vcm], ['Leucocitos', '21,4', '×10³/µL', HEMO_REF.leu], ['Albúmina', '2,4', 'g/dL', '2,8–3,9'], ['Globulinas', '5,6', 'g/dL', '2,6–5,1'], ['ALT', '62', 'U/L', '25–97'], ['Creatinina', '1,4', 'mg/dL', '0,9–2,2']],
    concl: () => 'Anemia leve y globulinas altas, esperables en un gato con infecciones que viene del abandono. Estos valores sirven de base para comparar.' },
  { id: 'xBio', t: 'Perfil bioquímico', fecha: st => has(st, 'estudio_temprano') ? 'Agosto · pedido por el equipo' : 'Agosto · examen previo, traído a la derivación', origen: 'hallazgos del caso real', s: ['msdbio'],
    si: st => has(st, 'estudio_temprano') || paso(st, 'r2'),
    filas: () => [['Albúmina', '1,8', 'g/dL', '2,8–3,9'], ['Globulinas', '5,3', 'g/dL', '2,6–5,1'], ['Relación A/G', '0,3', '', ''], ['ALT', '150,5', 'U/L', '25–97'], ['AST', '90,6', 'U/L', '7–38'], ['Calcio', '7,3', 'mg/dL', '8,7–11,7'], ['Urea (BUN)', 'dentro del rango', 'mg/dL', '19–34'], ['Creatinina', 'dentro del rango', 'mg/dL', '0,9–2,2'], ['Glucosa', 'dentro del rango', 'mg/dL', '60–120'], ['Bilirrubina total', 'dentro del rango', 'mg/dL', '0–0,1'], ['Fosfatasa alcalina', 'dentro del rango', 'U/L', '0–45']],
    concl: () => 'Albúmina muy baja con globulinas altas: inflamación o infección crónica. Hay daño hepatocelular. El calcio bajo se explicaría por la albúmina baja. Se recomienda medir el calcio iónico.' },
  { id: 'xEco', t: 'Ecografía abdominal', fecha: st => has(st, 'estudio_temprano') ? 'Septiembre · pedida por el equipo' : 'Septiembre · examen previo, traído a la derivación', origen: 'hallazgos del caso real', s: [],
    si: st => has(st, 'estudio_temprano') || paso(st, 'r2'),
    informe: () => 'Intestino: enteritis moderada no generalizada; yeyuno engrosado hasta 3,4 mm. Colon con contenido blando y leve engrosamiento de pared.\nHígado: hepatopatía difusa con dilatación de la arteria hepática.\nRiñones: nefropatía bilateral de aspecto inflamatorio.\nVejiga: sedimento moderado. Vesícula biliar: sedimento leve.\nBazo: aspecto normal. Sin líquido libre abdominal.',
    concl: () => 'Compromiso intestinal y hepático, con riñones de aspecto inflamatorio. No muestra la causa por sí sola.' },
  { id: 'xHemoSep', t: 'Hemograma con reticulocitos', fecha: st => has(st, 'estudio_temprano') ? 'Septiembre · pedido por el equipo' : 'Septiembre · examen previo, traído a la derivación', origen: 'hallazgos del caso real', s: ['msdhem', 'geisen'],
    si: st => has(st, 'estudio_temprano') || paso(st, 'r2'),
    filas: () => [['Hematocrito', '21', '%', HEMO_REF.hto], ['Hemoglobina', '7,2', 'g/dL', HEMO_REF.hb], ['VCM', '35', 'fL', HEMO_REF.vcm], ['Reticulocitos', '0,1', '%', HEMO_REF.ret], ['Neutrófilos', 'aumentados, con desviación a la izquierda', '', '2,5–12,5 ×10³/µL', 'hi'], ['Linfocitos', 'disminuidos', '', '1,5–7,0 ×10³/µL', 'lo'], ['Plaquetas', 'dentro del rango', '×10³/µL', HEMO_REF.pla], ['Frotis', 'cuerpos de Heinz', '', 'pocos: 5 a 10 % de los eritrocitos en gatos sanos']],
    concl: () => 'Anemia moderada a severa, microcítica y normocrómica, no regenerativa, con daño oxidativo de los glóbulos rojos. Leucograma inflamatorio.' },
  { id: 'xHemoHoy', t: 'Hemograma con reticulocitos', fecha: 'Octubre · día de la derivación', origen: 'valores del juego', s: ['msdhem', 'geisen'],
    si: st => sabe(st, 'hto'),
    filas: st => { const b = st.ver.hto === 'bajo'; return [['Hematocrito', b ? '14' : '20', '%', HEMO_REF.hto], ['Hemoglobina', b ? '4,7' : '6,8', 'g/dL', HEMO_REF.hb], ['VCM', '35', 'fL', HEMO_REF.vcm], ['Reticulocitos', '0,1', '%', HEMO_REF.ret], ['Leucocitos', '23,6', '×10³/µL', HEMO_REF.leu], ['Plaquetas', '340', '×10³/µL', HEMO_REF.pla], ['Frotis', 'cuerpos de Heinz', '', 'pocos: 5 a 10 % de los eritrocitos en gatos sanos']]; },
    concl: st => st.ver.hto === 'bajo' ? 'La anemia empeoró desde septiembre y sigue sin regenerar.' : 'Anemia estable desde septiembre, sin regeneración.' },
  { id: 'xTipo', t: 'Tipificación sanguínea', fecha: 'Octubre · hospitalización', origen: 'resultado del juego', s: ['isfmtrans'],
    si: st => sabe(st, 'tipo'),
    filas: st => [['Grupo sanguíneo (sistema AB)', st.ver.tipo === 'b' ? 'B' : 'A', '', 'A, B o AB']],
    concl: st => st.ver.tipo === 'b' ? 'Grupo B: tiene anticuerpos anti-A fuertes. Solo puede recibir sangre del grupo B.' : 'Grupo A: puede recibir sangre del grupo A.' },
  { id: 'xEcocardio', t: 'Ecocardiograma', fecha: st => mesInv(st, 'soplo', 'Octubre'), origen: 'informe del juego', s: [],
    si: st => sabe(st, 'soplo'),
    informe: st => st.ver.soplo === 'cardio' ? 'Ventrículo izquierdo: pared engrosada en forma difusa, con buena función sistólica.\nAurícula izquierda: levemente aumentada de tamaño, sin contraste espontáneo ni trombos.\nVálvulas: sin alteraciones relevantes.\nSin derrame pericárdico ni pleural.' : 'Ventrículo izquierdo: grosor de pared y función normales.\nAurícula izquierda: de tamaño normal.\nFlujos: velocidad aumentada en el tracto de salida, compatible con un flujo de alto gasto por la anemia.\nSin derrame pericárdico ni pleural.',
    concl: st => st.ver.soplo === 'cardio' ? 'Cardiomiopatía con pared engrosada. Fluidos y transfusión más lentos.' : 'Corazón estructuralmente normal. Soplo funcional por la anemia.' },
  { id: 'xElec', t: 'Electrolitos y fósforo', fecha: 'Octubre · antes de realimentar', origen: 'valores del juego', s: ['msdbio'],
    si: st => sabe(st, 'realim'),
    filas: st => { const a = st.ver.realim === 'alto'; return [['Fósforo', a ? '3,1' : '4,6', 'mg/dL', '3,0–6,1'], ['Potasio', a ? '3,6' : '4,4', 'mEq/L', '3,7–6,1'], ['Magnesio', a ? '1,8' : '2,1', 'mg/dL', '1,7–2,6'], ['Glucosa', '78', 'mg/dL', '60–120']]; },
    concl: st => st.ver.realim === 'alto' ? 'Fósforo en el límite bajo y potasio bajo en un gato que casi no come: riesgo alto de realimentación.' : 'Electrolitos normales.' },
  { id: 'xElec5', t: 'Electrolitos y fósforo (control)', fecha: 'Octubre · quinto día de realimentación', origen: 'valores del juego', s: ['msdbio', 'msdhem'],
    si: st => has(st, 'realim_sx'),
    filas: () => [['Fósforo', '1,4', 'mg/dL', '3,0–6,1'], ['Potasio', '2,8', 'mEq/L', '3,7–6,1'], ['Magnesio', '1,5', 'mg/dL', '1,7–2,6'], ['Hematocrito', '13', '%', HEMO_REF.hto]],
    concl: () => 'Hipofosfatemia e hipopotasemia de realimentación, con caída del hematocrito.' },
  { id: 'xFelv', t: 'PCR de virus de leucemia felina (FeLV)', fecha: st => mesInv(st, 'felv', 'Noviembre'), origen: 'resultado del juego', s: ['aafp2020'],
    si: st => sabe(st, 'felv'),
    filas: st => [['ADN proviral de FeLV (PCR)', st.ver.felv === 'pos' ? 'Positivo' : 'Negativo', '', 'Negativo']],
    concl: st => st.ver.felv === 'pos' ? 'Coinfección con FeLV: peor pronóstico y posible daño directo de la médula ósea.' : 'Sin FeLV.' },
  { id: 'xB12', t: 'Cobalamina (vitamina B12) sérica', fecha: st => mesInv(st, 'b12', 'Noviembre') + ' · antes de suplementar', origen: 'valor del juego', s: ['tamu'],
    si: st => sabe(st, 'b12'),
    filas: st => [['Cobalamina', st.ver.b12 === 'baja' ? '180' : '620', 'ng/L', 'suplementar si está bajo ~400']],
    concl: st => st.ver.b12 === 'baja' ? 'Cobalamina baja: se indica suplementar.' : 'Cobalamina normal: suplementar no aporta.' },
  { id: 'xB12x', t: 'Cobalamina (vitamina B12) sérica', fecha: 'Noviembre · después de inyectar B12', origen: 'valor del juego', s: ['tamu'],
    si: st => has(st, 'b12_inutil'),
    filas: () => [['Cobalamina', 'más de 1.500', 'ng/L', 'suplementar si está bajo ~400']],
    concl: () => 'No interpretable: la muestra se tomó después de inyectar B12. No dice cuánta tenía Ramón.' },
  { id: 'xPcrHemo', t: 'PCR de hemoplasmas felinos', fecha: st => mesInv(st, 'causa', 'Noviembre'), origen: 'resultado del juego', s: ['abcdhemo'],
    si: st => sabe(st, 'causa'),
    filas: st => [['Mycoplasma haemofelis', st.ver.causa === 'hemo' ? 'Positivo' : 'Negativo', '', 'Negativo'], ['Candidatus Mycoplasma haemominutum', 'Negativo', '', 'Negativo'], ['Candidatus Mycoplasma turicensis', 'Negativo', '', 'Negativo']],
    concl: st => st.ver.causa === 'hemo' ? 'Infección por Mycoplasma haemofelis.' : 'Sin hemoplasmas.' },
  { id: 'xHierro', t: 'Perfil de hierro', fecha: st => has(st, 'perfil_hierro') ? 'Octubre · antes de decidir el hierro' : 'Noviembre', origen: 'resultado del juego', s: ['hunt'],
    si: st => has(st, 'perfil_hierro') || sabe(st, 'causa'),
    filas: st => { const f = st.ver.causa === 'ferro'; return [['Hierro sérico', 'bajo', '', 'rango del laboratorio', 'lo'], ['Saturación de transferrina', 'baja', '', 'rango del laboratorio', 'lo'], ['TIBC', f ? 'normal' : 'baja', '', 'rango del laboratorio', f ? '' : 'lo'], ['Ferritina', f ? 'baja' : 'normal a alta', '', 'rango del laboratorio', f ? 'lo' : ''], ['CHr', 'bajo', '', 'rango del laboratorio', 'lo']]; },
    concl: st => st.ver.causa === 'ferro' ? 'Falta de hierro absoluta, con ferritina baja: el cuerpo perdió sus reservas.' : 'Falta de hierro funcional: hay reservas (ferritina normal a alta), pero la inflamación no deja usarlas. Suplementar hierro no corrige esto.' },
  { id: 'xCopro', t: 'Coproparasitario seriado (tres muestras)', fecha: 'Noviembre', origen: 'resultado del juego', s: ['capc'],
    si: st => sabe(st, 'causa') || has(st, 'copro_temprano'),
    filas: st => [['Huevos de anquilostomídeos', st.ver.causa === 'ferro' ? 'Presentes' : 'No se observan', '', 'No se observan', st.ver.causa === 'ferro' ? 'hi' : ''], ['Proglótidas o cápsulas de Dipylidium', has(st, 'prazi') || has(st, 'prazi_temprano') ? 'No se observan' : 'Presentes', '', 'No se observan', has(st, 'prazi') || has(st, 'prazi_temprano') ? '' : 'hi'], ['Giardia (antígeno)', 'Negativo', '', 'Negativo']],
    concl: st => st.ver.causa === 'ferro' ? 'Parasitosis intestinal que explica una pérdida crónica de sangre y hierro.' : 'Sin parásitos que expliquen la anemia.' },
  { id: 'xBiopsia', t: 'Biopsia intestinal (histopatología)', fecha: st => mesInv(st, 'causa', 'Noviembre'), origen: 'informe del juego', s: [],
    si: st => sabe(st, 'causa') && (st.ver.causa === 'eii' || st.ver.causa === 'linfoma'),
    informe: st => st.ver.causa === 'linfoma' ? 'Muestras de duodeno e íleon: la mucosa está ocupada por una población uniforme de linfocitos pequeños que invade el epitelio. La inmunohistoquímica muestra que son linfocitos T.' : 'Muestras de duodeno e íleon: aumento moderado de linfocitos y células plasmáticas en la lámina propia, con leve atrofia de vellosidades. Población celular mixta, sin invasión epitelial ni células atípicas.',
    concl: st => st.ver.causa === 'linfoma' ? 'Linfoma intestinal de células pequeñas (bajo grado).' : 'Enteritis linfoplasmocitaria: compatible con enteropatía inflamatoria. Sin linfoma.' },
  { id: 'xRecaida', t: 'Hemograma con reticulocitos', fecha: 'Febrero · urgencia', origen: 'valores del juego', s: ['msdhem'],
    si: st => paso(st, 'k0'),
    filas: st => [['Hematocrito', st.ver.felv === 'pos' ? '12' : '16', '%', HEMO_REF.hto], ['Reticulocitos', '0,2', '%', HEMO_REF.ret], ['Leucocitos', '26,1', '×10³/µL', HEMO_REF.leu], ['Plaquetas', '310', '×10³/µL', HEMO_REF.pla]],
    concl: () => 'La anemia volvió a empeorar, con un leucograma inflamatorio.' },
  { id: 'xControl', t: 'Hemograma y peso de control', fecha: 'Abril siguiente · control de los seis meses', origen: 'valores del juego', s: ['msdhem', 'msdbio'],
    si: st => paso(st, 's0') && has(st, 'control6'),
    filas: st => { const ok = st.ind.ani >= 55; return [['Hematocrito', ok ? '32' : '26', '%', HEMO_REF.hto], ['VCM', ok ? '41' : '37', 'fL', HEMO_REF.vcm], ['Reticulocitos', ok ? '0,4' : '0,2', '%', HEMO_REF.ret], ['Albúmina', ok ? '2,9' : '2,3', 'g/dL', '2,8–3,9'], ['ALT', ok ? '70' : '118', 'U/L', '25–97'], ['Peso', ok ? '4,0' : '3,5', 'kg', '']]; },
    concl: st => st.ind.ani >= 55 ? 'La anemia se corrigió y Ramón recuperó peso.' : 'Mejoró, pero sigue con anemia leve y la albúmina baja.' }
];

/* Cifras de la evidencia, en una tabla */
const METALES = [
  { m: 'Sobrevida mediana con VIF frente a sin VIF', med: '4,9 frente a 6,0 años', pot: 'Estudio grande', rie: 'AAFP 2020', s: ['aafp2020'] },
  { m: 'Sobrevida con FeLV progresiva frente a sin FeLV', med: '2,4 frente a 6,3 años', pot: 'Estudio grande', rie: 'AAFP 2020', s: ['aafp2020'] },
  { m: 'Hematocrito antes de transfundir', med: 'Mediana 15 %, media 17 %', pot: 'Más de 265 gatos', rie: 'ISFM 2021', s: ['isfmtrans'] },
  { m: 'Gatos con enfermedad GI crónica y falta de hierro', med: '7 de 20, toda funcional', pot: 'Prospectivo, 20 gatos', rie: 'Hunt 2021', s: ['hunt'] },
  { m: 'Fósforo bajo en el síndrome de realimentación', med: '8 de 11 gatos, peor al día 5', pot: 'Retrospectivo, 11 gatos', rie: 'Cook 2021', s: ['cook'] },
  { m: 'Sobrevida al alta en el síndrome de realimentación', med: '73 %', pot: 'Retrospectivo, 11 gatos', rie: 'Cook 2021', s: ['cook'] }
];

const PEOPLE = {
  narr: { n: 'Narrador', r: '' },
  tu: { n: 'Tú', r: 'Médico/a veterinario/a de la clínica (cargo que elige el jugador)' },
  cam: { n: 'Camila Rivas', r: 'Tutora de Ramón y estudiante. Lo rescató de la calle en abril' },
  die: { n: 'Diego', r: 'Compañero de departamento de Camila, tutor de la gata Luna' },
  fra: { n: 'Dra. Francisca Vidal', r: 'Médica veterinaria internista, hace las interconsultas de la clínica' },
  and: { n: 'Dr. Andrés Leiva', r: 'Médico veterinario de hospitalización y urgencia' },
  pau: { n: 'Paula Reyes', r: 'Técnica en enfermería veterinaria (TENS) de hospitalización' },
  isa: { n: 'Dra. Isabel Cortés', r: 'Directora médica de la clínica' }
};

/* Ayudas de lectura del caso */
const S_ = () => { try { return typeof st !== 'undefined' ? st : null; } catch (e) { return null; } };
const vivo = st => !has(st, 'muerte') && !has(st, 'eutanasia');
const causaTratada = st => ({
  hemo: has(st, 'doxi') || has(st, 'prado') || has(st, 'doxi_empirica'),
  eii: has(st, 'pred_eii'),
  linfoma: has(st, 'quimio') || has(st, 'pred_paliativa'),
  ferro: has(st, 'prazi') && (has(st, 'hierro_ok') || has(st, 'hierro_oral'))
})[st.ver.causa];
const predSinDx = st => has(st, 'pred_temprana') || has(st, 'pred_alta') || has(st, 'pred_ciega');
/* Riesgo de recaída en la fase 2 (regla del juego, inspirada en las guías) */
function puntosRecaida(st) {
  let p = 0;
  if (!causaTratada(st)) p += st.ver.causa === 'linfoma' || st.ver.causa === 'hemo' ? 3 : 2;
  if (st.ver.causa === 'ferro' && st.ver.pulgas === 'si' && !has(st, 'pulgas_todos')) p += 1;
  if (predSinDx(st) && (st.ver.causa === 'hemo' || st.ver.felv === 'pos')) p += 2;
  if (has(st, 'realim_sx')) p += 2;
  if (has(st, 'reaccion')) p += 1;
  if (st.ver.felv === 'pos') p += 2;
  if (has(st, 'paracetamol')) p += 2;
  if (has(st, 'sin_hosp') && !has(st, 'control6')) p += 1;
  if (has(st, 'crudo')) p += 1;
  if (has(st, 'sin_control_temprano') && !has(st, 'estudio_temprano')) p += 1;
  if (has(st, 'control6')) p -= 1;
  if (has(st, 'dieta_gi')) p -= 1;
  return p;
}
const recaida = st => puntosRecaida(st) >= 3;

/* fase 1: el rescate · fase 2: la urgencia · fase 3: la causa · fase 4: la recaída y el tiempo */
const NODES = [
  /* ---------- Fase 1 · El rescate ---------- */
  { id: 'r0', fase: 1, date: 'Abril · el rescate', place: 'consulta', vista: 'pixel', real: ['rDipy'],
    lines: [
      { w: 'cam', x: 'Lo encontré detrás del supermercado. Llevaba meses ahí. Come todo lo que le pongo, pero está en los huesos.' },
      { w: 'narr', x: 'Ramón es un macho entero de unos seis años. Pesa 4 kilos. Tiene zonas sin pelo, fecas blandas y muy fétidas, y pus en los ojos y la nariz. Una herida le atraviesa la mejilla izquierda, junto a unas piezas dentales muertas.' },
      { w: 'die', x: 'En el departamento está Luna, mi gata. ¿Lo podemos juntar con ella?' }
    ],
    ask: 'Ramón llega del abandono. ¿Qué hace el equipo en la primera consulta?',
    opts: [
      { t: 'Hacerle el test de VIF y FeLV, desparasitarlo con praziquantel, controlar las pulgas y separarlo de Luna mientras tanto', fx: { sab: 5, eco: 5, agr: -3, con: 3 }, set: ['test_temprano', 'prazi_temprano', 'pulgas_tto', 'separa'], ficha: 'prazi' },
      { t: 'Bañarlo, darle harta comida y dejarlo con Luna', fx: { sab: -4, eco: -3, ani: -2 }, set: ['juntos_sin_test'] },
      { t: 'Tratar la herida y extraer las piezas dentales muertas, con antibiótico según el antibiograma o el formulario', fx: { ani: 6, per: 5, agr: -5 }, set: ['dental'] },
      { t: 'Castrarlo de inmediato, en la misma anestesia de la boca', fx: { ani: -3, agr: -3 }, set: ['castra'] },
      { t: 'Vacunarlo contra panleucopenia y enfermedad respiratoria cuando tenga el resultado del test', fx: { ani: 3, eco: 3, agr: -2 }, set: ['vacunas'], ficha: 'vif' },
      { nivel: 'terreno', t: 'Pedirle a tu supervisor/a que revise contigo la boca y los ojos', fx: { coo: 5, sab: 2 }, set: ['dental'] },
      { nivel: 'fisc', t: 'Examinarlo completo, pesarlo, hacerle el test de retrovirus, desparasitarlo y citarlo a control en un mes', fx: { sab: 5, eco: 4, agr: -3 }, set: ['test_temprano', 'prazi_temprano', 'control_temprano'] },
      { nivel: 'reg', t: 'Pedir test de retrovirus, hemograma y bioquímica de base para comparar después', fx: { sab: 7, agr: -5 }, set: ['test_temprano', 'base_lab'] },
      { nivel: 'nac', t: 'Ofrecerle a Camila el plan a precio fijo para gatos rescatados', fx: { con: 5, agr: 4, coo: 2 }, set: ['test_temprano', 'prazi_temprano'] }
    ] },

  { id: 'r1', fase: 1, date: 'Mayo · la primera mejoría', place: 'casa', vista: 'pixel', real: ['rVif', 'rControl'],
    lines: [
      { w: 'cam', get x() { const s = S_(); return 'Ya le creció pelo, la mejilla cerró y no tiene pus en los ojos. Pesa 4,2 kilos.' + (s && has(s, 'test_temprano') ? ' Pero el test de VIF salió positivo.' : ''); } },
      { w: 'die', get x() { const s = S_(); return s && has(s, 'juntos_sin_test') ? 'Duermen en el mismo sillón. A veces Ramón le gruñe a Luna.' : '¿Y ahora qué sigue? ¿Ya está sano?'; } }
    ],
    ask: 'Ramón mejora. ¿Qué plan deja el equipo?',
    opts: [
      { t: 'Dejar controles con peso y hemograma, comida completa y balanceada, y vida en interior', fx: { sab: 4, ani: 3, con: 3, agr: -2 }, set: ['control_temprano', 'interior'], ficha: 'vif' },
      { t: 'Darle el alta: ya está bien', fx: { sab: -4, agr: 2 }, set: ['sin_control_temprano'] },
      { t: 'Pedir un coproparasitario seriado por las fecas blandas que persisten', fx: { sab: 3, agr: -2 }, set: ['copro_temprano'] },
      { t: 'Darle una dieta casera con carne cruda para que suba de peso', fx: { eco: -4, ani: -2 }, set: ['crudo'] },
      { t: 'Darle prednisolona por las fecas blandas', fx: { eco: -6 }, set: ['pred_temprana'], ficha: 'pred' },
      { nivel: 'reg', t: 'Medir la B12 y el folato por las fecas blandas, antes de suplementar nada', fx: { sab: 4, eco: 4, agr: -3 }, inv: 'b12' }
    ] },

  { id: 'r2', fase: 1, date: 'Agosto · vuelve a bajar', place: 'consulta', vista: 'escena', real: [],
    lines: [
      { w: 'cam', x: 'Bajó a 3,9 kilos. A veces vomita la comida y sigue con las fecas blandas. Le doy más comida y no engorda.' },
      { w: 'fra', x: 'Una baja así en un gato con VIF hay que estudiarla, no esperar a ver qué pasa.' }
    ],
    ask: 'Ramón vuelve a bajar de peso. ¿Qué hace el equipo?',
    opts: [
      { t: 'Pedir hemograma con reticulocitos, bioquímica y ecografía abdominal', fx: { sab: 6, agr: -6, ani: 3 }, set: ['estudio_temprano'] },
      { t: 'Cambiar de alimento y esperar un mes', fx: { sab: -3, ani: -3 }, set: ['espera'] },
      { t: 'Darle hierro y B12 de una vez, por si tiene anemia', fx: { eco: -6, sab: -3 }, set: ['hierro_ciego', 'b12_antes'], ficha: 'muestras' },
      { t: 'Explicarle a Camila qué podría estar pasando y qué estudiarías primero, con un presupuesto', fx: { con: 6, agr: 2 }, inv: 'bolsillo' },
      { t: 'Preguntar cómo se llevan Ramón y Luna', fx: { sab: 2, con: 2 }, inv: 'casa' }
    ] },

  /* ---------- Fase 2 · La urgencia ---------- */
  { id: 'n0', fase: 2, date: 'Octubre · la consulta de derivación', place: 'consulta', vista: 'pixel', real: ['rVif'],
    entry: st => ({ ani: has(st, 'control_temprano') || has(st, 'estudio_temprano') ? -6 : has(st, 'sin_control_temprano') ? -14 : -10, per: -3 }),
    lines: [
      { w: 'cam', get x() { const s = S_(); return 'Se había recuperado, subió de peso... y ahora está peor que nunca.' + (s && has(s, 'estudio_temprano') ? ' En agosto ya le vieron la anemia.' : ''); } },
      { w: 'narr', x: 'Ramón es un gato macho entero, de pelo corto y unos seis años y medio. Pesa 3,2 kilos y tiene una condición corporal de 2 de 9: perdió cerca de un 20 % de su peso desde agosto. Está deshidratado y frío (37,8 °C), con secreción en los ojos. Tiene un soplo que nadie ha caracterizado. Además del VIF, el hemograma de septiembre mostró una anemia microcítica no regenerativa con cuerpos de Heinz.' },
      { w: 'pau', x: 'Le vi algo blanco en la zona perianal. Parece un segmento de tenia.' }
    ],
    ask: 'Ramón llega frío, deshidratado y anémico. ¿Qué hace el equipo primero?',
    opts: [
      { t: 'Hospitalizarlo hoy, darle calor, pedir de inmediato un hemograma con reticulocitos y tipificarlo', fx: { ani: 6, per: 3, sab: 3, agr: -5 }, inv: 'hto', set: ['hosp', 'pide_hemo'] },
      { t: 'Mandarlo a casa con un tratamiento y citarlo a control mañana', fx: { ani: -6, agr: 3, sab: -3 }, set: ['sin_hosp'] },
      { t: 'Pedir hemograma y tipificación ahora, y decidir con el resultado', fx: { sab: 3, agr: -2, ani: 2 }, inv: 'hto', set: ['hosp_cond', 'pide_hemo'] },
      { t: 'Explicarle a Camila qué es el VIF, qué se sabe y cuánto costaría cada paso', fx: { con: 6, agr: 2 }, inv: 'bolsillo', ficha: 'vif' },
      { nivel: 'terreno', t: 'Pedirle a tu supervisor/a que revise contigo a Ramón antes de decidir', fx: { coo: 5, sab: 2 }, inv: 'hto', set: ['hosp', 'pide_hemo'] },
      { nivel: 'fisc', t: 'Examinarlo completo con peineta antipulgas, pesarlo, tomarle la temperatura y hospitalizarlo', fx: { sab: 4, ani: 4, agr: -4 }, inv: 'pulgas', set: ['hosp'] },
      { nivel: 'reg', t: 'Hospitalizarlo y revisar tú el frotis de sangre de hoy junto al hemograma', fx: { sab: 5, ani: 4, agr: -5 }, inv: 'hto', set: ['hosp', 'pide_hemo', 'frotis'] },
      { nivel: 'nac', t: 'Hospitalizarlo y ofrecer un presupuesto por etapas, con lo urgente primero', fx: { ani: 4, con: 5, agr: 2 }, inv: 'bolsillo', set: ['hosp'] }
    ] },

  { id: 'n1', fase: 2, date: 'Octubre · las primeras horas', place: 'hosp', vista: 'escena', real: ['rTipo', 'rTransf', 'rDonante'],
    lines: [
      { w: 'and', get x() { const s = S_(); if (s && has(s, 'hto_cae')) return 'El hematocrito bajó a 14 % y respira rápido. Hay que decidir si lo transfundimos.'; if (s && has(s, 'sabe_hto')) return 'Sigue en 20 %. Está pálido, pero estable. Lo que más me preocupa ahora son el frío y la deshidratación.'; return 'No tenemos un hemograma de hoy. Transfundirlo o no sería una decisión a ciegas.'; } },
      { w: 'pau', x: 'Pegasus, el gato de la clínica, puede donar. Pero no sé si tiene los exámenes al día.' }
    ],
    ask: '¿Qué hace el equipo en las primeras horas?',
    opts: [
      { t: 'Tipificar a Ramón y transfundirlo con un donante testeado solo si el hematocrito bajó o hay signos', fx: st => (has(st, 'hto_cae') ? { ani: 10, sab: 3, agr: -6, eco: 5 } : { sab: 3, eco: 4, agr: -1 }), inv: 'tipo', set: st => (has(st, 'hto_cae') ? ['transf_tipada', 'transf'] : ['tipificado']), ficha: 'tipificar' },
      { t: 'Transfundirlo ya, sin tipificar: es su primera transfusión', fx: st => (st.ver.tipo === 'b' ? { ani: -14, eco: -8 } : { ani: has(st, 'hto_cae') ? 8 : 2, eco: -6 }), set: st => (st.ver.tipo === 'b' ? ['reaccion', 'transf'] : ['transf', 'sin_tipo']) },
      { t: 'Calentarlo y rehidratarlo de a poco con cristaloide balanceado, y repetir el hematocrito en unas horas', fx: st => ({ ani: has(st, 'hto_cae') ? -2 : 5, per: 3, sab: 2 }), set: ['fluidos_medidos'] },
      { t: 'Darle fluidos rápidos para «levantarlo»', fx: st => ({ ani: st.ver.soplo === 'cardio' ? -10 : -4, eco: -4 }), set: ['fluidos_rapidos'] },
      { t: 'Usar a Pegasus como donante sin revisar sus exámenes', fx: { eco: -6, coo: -3, ani: 4 }, set: ['donante_sin_test', 'transf'], ficha: 'donante' },
      { t: 'Pedir un ecocardiograma antes de los fluidos, por el soplo', fx: { sab: 3, agr: -4 }, inv: 'soplo' },
      { t: 'Presentar el caso en la reunión clínica del equipo', fx: { coo: 8, sab: 1 }, set: ['mesa'] },
      { nivel: 'reg', t: 'Tipificar, pedir un donante testeado al banco de sangre y dejar la xenotransfusión solo como último recurso', fx: st => ({ sab: 4, coo: 4, eco: 5, ani: has(st, 'hto_cae') ? 8 : 1, agr: -5 }), inv: 'tipo', set: st => (has(st, 'hto_cae') ? ['transf_tipada', 'transf'] : ['tipificado']), ficha: 'xeno' }
    ] },

  { id: 'n2', fase: 2, date: 'Octubre · los primeros fármacos', place: 'consulta', vista: 'mapa', real: ['rB12', 'rHierro', 'rPred', 'rHeinz'],
    lines: [
      { w: 'fra', x: 'Hay muchos diagnósticos abiertos. Antes de recetar, pensemos qué muestras necesitamos tomar y qué fármacos nos borrarían la respuesta.' },
      { w: 'and', x: 'Una colega ya le había propuesto prednisolona, hierro, B12, un probiótico y lágrimas. ¿Seguimos ese plan tal cual?' },
      { w: 'cam', x: 'Una amiga me dijo que le diera paracetamol para que no sufra.' }
    ],
    ask: '¿Con qué fármacos parte el equipo y en qué orden?',
    opts: [
      { t: 'Dar todo de una vez: prednisolona, hierro dextrano, B12, probiótico y lágrimas', fx: { eco: -8, ani: -2, sab: -4, agr: -3 }, set: ['pred_temprana', 'hierro_ciego', 'b12_antes', 'probio', 'lagrimas'], ficha: 'pred' },
      { t: 'Tomar primero las muestras (PCR de hemoplasmas y de FeLV, B12, perfil de hierro, coproparasitario seriado) y, mientras tanto, dar praziquantel, controlar las pulgas y poner lágrimas', fx: { eco: 8, sab: 4, agr: -5 }, inv: 'felv', set: ['muestras_primero', 'prazi', 'pulgas_tto', 'lagrimas'], ficha: 'muestras' },
      { t: 'Tomar el PCR de hemoplasmas y empezar doxiciclina mientras llega el resultado', fx: { eco: 3, sab: 2, agr: -3 }, set: ['muestras_pcr', 'doxi_empirica'], ficha: 'doxi' },
      { t: 'Ponerle B12 hoy mismo, porque Ramón tiene el intestino enfermo', fx: { eco: -4, agr: -2 }, set: ['b12_antes'], ficha: 'b12' },
      { t: 'Ponerle hierro dextrano IM, porque la anemia es microcítica', fx: { eco: -4, per: -2 }, set: ['hierro_ciego'], ficha: 'hierro' },
      { t: 'Aceptar el paracetamol que propone la amiga de Camila', fx: { eco: -12, ani: -10, per: -4 }, set: ['paracetamol'], ficha: 'paracetamol' },
      { t: 'Explicarle a Camila por qué el paracetamol es peligroso en el gato', fx: { con: 5, eco: 4 }, set: ['no_paracetamol'], ficha: 'paracetamol' },
      { t: 'Darle solo el probiótico mientras llegan los resultados', fx: { eco: -1, agr: -1 }, set: ['probio'], ficha: 'probio' },
      { nivel: 'fisc', t: 'Darle prednisolona a la dosis de la etiqueta, 1 a 2 mg/kg, para bajar la inflamación', fx: { eco: -6, sab: -2 }, set: ['pred_alta'], ficha: 'pred' },
      { nivel: 'reg', t: 'Pedir un perfil de hierro con ferritina y CHr antes de decidir el hierro, y poner la B12 después de la muestra', fx: { eco: 8, sab: 5, agr: -4 }, set: ['perfil_hierro', 'muestras_primero'], ficha: 'hierro' }
    ] },

  { id: 'n3', fase: 2, date: 'Octubre · volver a comer', place: 'hosp', vista: 'pixel', real: ['rRealim', 'rMirta'],
    lines: [
      { w: 'pau', x: 'Ramón huele la comida y la deja. Come dos bocados y se va al fondo de la jaula.' },
      { w: 'cam', x: 'Está tan flaco. ¿No le podemos dar harta comida para que se recupere rápido?' }
    ],
    ask: '¿Cómo vuelve a comer Ramón?',
    opts: [
      { t: 'Empezar con poca comida y subirla día a día, con tiamina y control de fósforo y potasio en sangre la primera semana', fx: { ani: 5, eco: 5, sab: 3, agr: -3 }, inv: 'realim', set: ['realim_lenta', 'dieta_gi'], ficha: 'realim' },
      { t: 'Darle toda la comida que necesita desde el primer día, para que recupere peso rápido', fx: st => (st.ver.realim === 'alto' ? { ani: -4, eco: -4 } : { ani: 2 }), set: ['realim_rapida'] },
      { t: 'Ponerle mirtazapina transdérmica en la oreja y darle comida gastrointestinal en porciones chicas', fx: { per: 4, ani: 3, eco: 3 }, set: ['mirta', 'dieta_gi'], ficha: 'mirta' },
      { t: 'Darle mirtazapina oral 1,88 mg cada 24 horas', fx: { per: 2, eco: -3 }, set: ['mirta_diaria'], ficha: 'mirta' },
      { t: 'Ponerle una sonda esofágica para asegurar que coma', fx: st => ({ ani: 4, per: -2, agr: -6, eco: has(st, 'transf') || has(st, 'hto_cae') ? -2 : 0 }), set: ['sonda'], ficha: 'oxidantes' },
      { t: 'Esperar a que coma solo', fx: { ani: -6, per: -3 }, set: ['sin_comida'] },
      { nivel: 'reg', t: 'Escribir un plan de realimentación con metas diarias, tiamina y control de fósforo y potasio cada 24 horas', fx: { ani: 5, coo: 4, eco: 5, agr: -3 }, inv: 'realim', set: ['realim_lenta', 'dieta_gi', 'plan_realim'], ficha: 'realim' }
    ] },

  /* ---------- Fase 3 · La causa ---------- */
  { id: 'c0', fase: 3, date: 'Noviembre · los resultados', place: 'laboratorio', vista: 'escena', real: ['rHemo'],
    lines: [
      { w: 'fra', get x() { const s = S_(); if (s && has(s, 'b12_antes')) return 'La B12 ya se la pusimos antes de medirla. Ese resultado no nos va a decir nada.'; if (s && has(s, 'muestras_primero')) return 'Llegaron los resultados de las muestras que tomamos antes de tratar. Ahora sí podemos ordenar los diagnósticos.'; return 'Tenemos pocas muestras tomadas antes del tratamiento. Vamos a tener que pedir más exámenes.'; } },
      { w: 'cam', x: '¿Pero qué tiene? Llevamos un mes y nadie me dice qué tiene.' }
    ],
    ask: '¿Cómo busca el equipo la causa de la anemia?',
    opts: [
      { t: 'Juntar el PCR, el perfil de hierro, el coproparasitario y la ecografía y, si no basta, hacer una biopsia intestinal', fx: st => ({ sab: 4, agr: has(st, 'muestras_primero') ? -4 : -8, con: 3 }), inv: 'causa' },
      { t: 'Probar tratamientos uno tras otro hasta que alguno funcione', fx: { eco: -6, sab: -4, agr: -4 }, set: ['ensayo'] },
      { si: st => !has(st, 'b12_antes'), t: 'Medir la B12 antes de suplementar', fx: { sab: 2, agr: -2 }, inv: 'b12' },
      { si: st => has(st, 'b12_antes'), t: 'Medir la B12 de todas formas', fx: { sab: -2, agr: -2, eco: -2 }, set: ['b12_inutil'] },
      { t: 'Pedir un ecocardiograma por el soplo', fx: { sab: 3, agr: -4 }, inv: 'soplo' },
      { t: 'Preguntarle a Diego cómo se llevan Ramón y Luna', fx: { sab: 2, con: 2 }, inv: 'casa' },
      { si: st => !has(st, 'sabe_felv'), t: 'PCR de FeLV', fx: { sab: 2, agr: -2 }, inv: 'felv' },
      { t: 'Presentar el caso en la reunión clínica del equipo', fx: { coo: 8, sab: 1 }, set: ['mesa'] },
      { nivel: 'reg', t: 'Hacer biopsias intestinales con una anestesia sin propofol repetido y pedir todos los exámenes juntos', fx: { sab: 6, agr: -8, eco: 3 }, inv: 'causa', set: ['sin_oxidantes'], ficha: 'oxidantes' }
    ] },

  { id: 'c1h', fase: 3, date: 'Noviembre · un hemoplasma', place: 'consulta', vista: 'escena', real: [], solo: st => st.ver.causa === 'hemo',
    lines: [
      { w: 'fra', get x() { const s = S_(); return s && has(s, 'sabe_causa') ? 'Es Mycoplasma haemofelis. Ahora sabemos qué tratar.' : 'No hemos confirmado la causa, pero en este gato el hemoplasma sigue en la lista.'; } }
    ],
    ask: '¿Cómo trata el equipo el hemoplasma de Ramón?',
    opts: [
      { t: 'Darle doxiciclina 10 mg/kg VO cada 24 horas por 2 a 4 semanas, con agua después de cada comprimido', fx: { ani: 10, eco: 6 }, set: ['doxi'], ficha: 'doxi' },
      { t: 'Darle doxiciclina en comprimido seco, sin agua después', fx: { ani: 6, eco: -2 }, set: ['doxi', 'doxi_seca'], ficha: 'doxi' },
      { t: 'Darle pradofloxacina 5 a 10 mg/kg VO cada 24 horas', fx: { ani: 10, eco: 4, agr: -3 }, set: ['prado'], ficha: 'prado' },
      { t: 'Darle solo prednisolona para frenar la destrucción de glóbulos rojos', fx: { ani: -6, eco: -8 }, set: ['pred_ciega'], ficha: 'pred' },
      { nivel: 'reg', t: 'Darle doxiciclina y pedir un PCR cuantitativo al terminar, para ver si queda portador', fx: { ani: 10, eco: 6, sab: 4, agr: -3 }, set: ['doxi', 'qpcr'], ficha: 'doxi' }
    ] },

  { id: 'c1e', fase: 3, date: 'Noviembre · un intestino inflamado', place: 'consulta', vista: 'escena', real: ['rPred'], solo: st => st.ver.causa === 'eii',
    lines: [
      { w: 'fra', get x() { const s = S_(); return s && has(s, 'sabe_causa') ? 'La biopsia muestra inflamación, sin linfoma, y el PCR de hemoplasmas fue negativo. Ahora el corticoide tiene sentido.' : 'Sin biopsia ni PCR no podemos saber si es solo inflamación.'; } }
    ],
    ask: '¿Cómo trata el equipo el intestino de Ramón?',
    opts: [
      { si: st => has(st, 'sabe_causa'), t: 'Darle prednisolona 1 a 2 mg/kg/día y dieta gastrointestinal o hidrolizada, y bajar el corticoide de a poco cuando responda', fx: { ani: 10, eco: 6, per: 3 }, set: ['pred_eii', 'dieta_gi'], ficha: 'retiro' },
      { si: st => !has(st, 'sabe_causa'), t: 'Darle prednisolona sin biopsia ni PCR, por si es inflamación', fx: { ani: 4, eco: -6 }, set: ['pred_eii', 'pred_ciega'], ficha: 'pred' },
      { t: 'Cambiarle solo la dieta, sin fármacos', fx: { ani: 3, agr: -2 }, set: ['dieta_gi'] },
      { si: st => has(st, 'b12_baja'), t: 'Ponerle B12 250 µg SC semanal por 6 semanas, porque la medición salió baja', fx: { ani: 5, eco: 5 }, set: ['b12_ok'], ficha: 'b12' },
      { t: 'Darle metronidazol y probiótico, sin estudiar más', fx: { eco: -4, ani: 1 }, set: ['ensayo'] }
    ] },

  { id: 'c1l', fase: 3, date: 'Noviembre · un linfoma', place: 'sala', vista: 'escena', real: [], solo: st => st.ver.causa === 'linfoma',
    lines: [
      { w: 'fra', get x() { const s = S_(); return s && has(s, 'sabe_causa') ? 'La biopsia confirma un linfoma intestinal de células pequeñas. Hay que conversarlo con Camila y con oncología.' : 'Algo no calza. La biopsia nos diría si hay un linfoma.'; } },
      { w: 'cam', x: '¿Cáncer? ¿Además del VIF? ¿Cuánto tiempo le queda?' }
    ],
    ask: '¿Qué propone el equipo a Camila?',
    opts: [
      { si: st => has(st, 'sabe_causa'), t: 'Derivarlo a oncología para quimioterapia oral con prednisolona y explicarle a Camila qué se sabe del pronóstico', fx: { ani: 8, con: 5, agr: -6, eco: 4 }, set: ['quimio'], ficha: 'quimio' },
      { t: 'Darle solo prednisolona como paliativo', fx: { ani: 3, eco: 1, agr: -1 }, set: ['pred_paliativa'] },
      { t: 'Ofrecer cuidados paliativos en casa, con control del apetito y del dolor', fx: { per: 5, con: 4, ani: -2 }, set: ['paliativo'] },
      { si: st => !has(st, 'sabe_causa'), t: 'Hacer la biopsia antes de decidir nada', fx: { sab: 6, agr: -6 }, inv: 'causa', set: ['sin_oxidantes'] },
      { t: 'Proponer la eutanasia hoy', fx: { con: -6, per: 2 }, set: ['eutanasia'] }
    ] },

  { id: 'c1f', fase: 3, date: 'Noviembre · se pierde hierro', place: 'consulta', vista: 'escena', real: ['rDipy', 'rHierro'], solo: st => st.ver.causa === 'ferro',
    lines: [
      { w: 'fra', get x() { const s = S_(); return s && has(s, 'sabe_causa') ? 'Aquí sí falta hierro de verdad, y se está perdiendo por los parásitos. Hay que cortar la pérdida y reponerlo.' : 'Sin perfil de hierro no sabemos si de verdad falta.'; } },
      { w: 'die', x: 'Luna se rasca todo el día. ¿Será lo mismo?' }
    ],
    ask: '¿Cómo corta el equipo la pérdida de hierro?',
    opts: [
      { t: 'Darle antiparasitario para los anquilostomídeos y praziquantel, controlar las pulgas de Ramón, de Luna y de la casa, y luego darle hierro', fx: { ani: 8, eco: 6, con: 3 }, set: ['prazi', 'pulgas_todos', 'hierro_oral'], ficha: 'prazi' },
      { t: 'Ponerle hierro dextrano 10 mg/kg IM una vez y luego darle sulfato ferroso oral con comida', fx: { ani: 6, eco: 4, per: -2 }, set: ['hierro_ok'], ficha: 'hierro' },
      { t: 'Darle solo hierro, sin tratar los parásitos ni las pulgas', fx: { ani: 2, eco: -6 }, set: ['hierro_sin_causa'] },
      { t: 'Tratar solo a Ramón, no a Luna', fx: { ani: 3, eco: -2 }, set: ['prazi'] },
      { nivel: 'reg', t: 'Hacer todo el plan y repetir el perfil de hierro y el hemograma en un mes', fx: { ani: 10, eco: 7, sab: 4, agr: -3 }, set: ['prazi', 'pulgas_todos', 'hierro_ok', 'control6'], ficha: 'prazi' }
    ] },

  { id: 'c2', fase: 3, date: 'Diciembre · vivir con VIF', place: 'casa', vista: 'pixel', real: ['rControl', 'rAzt'],
    lines: [
      { w: 'die', x: '¿Luna se puede contagiar? ¿Tenemos que separarlos? Yo no quiero que Ramón se vaya.' },
      { w: 'cam', x: 'Leí en internet que a los gatos con VIF hay que dormirlos. No lo voy a hacer.' }
    ],
    ask: '¿Qué plan de casa acuerdan para Ramón y Luna?',
    opts: [
      { t: 'Castrar a Ramón cuando esté estable, mantenerlo en interior, separarlos si pelean y hacer controles cada 6 meses', fx: st => ({ con: 6, ani: 4, coo: 3, ...(st.ver.casa === 'pelea' ? { sab: 1 } : {}) }), set: ['castra', 'interior', 'control6', 'separa'], ficha: 'vif' },
      { t: 'Darle zidovudina de rutina para frenar el virus', fx: st => ({ eco: -5, ani: has(st, 'hto_cae') ? -6 : -2, agr: -3 }), set: ['azt_rutina'], ficha: 'azt' },
      { t: 'Darle interferón omega oral', fx: { eco: -3, agr: -5 }, set: ['ifn'], ficha: 'ifn' },
      { t: 'Darle carne cruda para que suba de peso', fx: { eco: -4, ani: -3 }, set: ['crudo'] },
      { t: 'Dejar que salga al patio como antes', fx: { ani: -3, con: 2 }, set: ['sale'] },
      { t: 'Recomendar la eutanasia por tener VIF', fx: { con: -14, eco: -6 }, set: ['propone_eut'] },
      { nivel: 'fisc', t: 'Revisar a Luna y hacerle el test de VIF, sin asustar a Diego', fx: { sab: 4, con: 4 }, inv: 'casa', set: ['test_luna'] },
      { nivel: 'nac', t: 'Ofrecer un plan de controles cada 6 meses a precio fijo para gatos con VIF', fx: { con: 5, agr: 4, coo: 2 }, set: ['control6', 'programa_vif'] }
    ] },

  /* ---------- Fase 4 · La recaída y el tiempo ---------- */
  { id: 'k0', fase: 4, date: 'Febrero · otra vez peor', place: 'urgencia', vista: 'escena', real: ['rAzt'], solo: st => has(st, 'recaida'),
    lines: [
      { w: 'cam', x: 'Dejó de comer otra vez. Tiene la boca roja y le cae saliva. Está muy decaído.' },
      { w: 'and', get x() { const s = S_(); return 'Hematocrito ' + (s && s.ver.felv === 'pos' ? '12 %' : '16 %') + ', fiebre y una estomatitis. Hay que decidir rápido.'; } }
    ],
    ask: 'Ramón recae. ¿Qué hace el equipo?',
    opts: [
      { t: 'Buscar y tratar la infección secundaria, darle analgesia según el formulario y transfundirlo con sangre tipificada si hace falta', fx: { ani: 8, per: 5, eco: 5, agr: -6 }, set: ['busca_inf', 'transf_tipada'], ficha: 'tipificar' },
      { t: 'Darle zidovudina 5 a 10 mg/kg VO cada 12 horas por la estomatitis, con hemogramas seguidos', fx: st => ({ ani: st.ind.ani < 35 ? -4 : 3, eco: 2, sab: 2 }), set: ['azt_control'], ficha: 'azt' },
      { t: 'Darle zidovudina a la dosis alta sin controlar el hemograma', fx: { ani: -8, eco: -6 }, set: ['azt_sin_control'], ficha: 'azt' },
      { t: 'Darle prednisolona en dosis alta para la boca', fx: { ani: -6, eco: -6 }, set: ['pred_ciega'], ficha: 'pred' },
      { t: 'Conversar con Camila sobre la calidad de vida y una despedida sin dolor', fx: { con: 4, per: 4 }, set: ['eutanasia'] },
      { t: 'Ofrecer cuidados paliativos en casa', fx: { per: 3, con: 3, ani: -4 }, set: ['paliativo'] }
    ] },

  { id: 'k1', fase: 4, date: 'Febrero · 72 horas después', place: 'hosp', vista: 'pixel', real: [], solo: st => has(st, 'recaida') && vivo(st) && !has(st, 'paliativo'),
    lines: [
      { w: 'pau', get x() { const s = S_(); return s && s.ind.ani >= 40 ? 'Ramón volvió a comer de la mano y tiene la boca menos roja.' : 'Ramón sigue sin comer y casi no se mueve.'; } }
    ],
    ask: '¿Qué decide el equipo con Ramón?',
    opts: [
      { t: 'Darle el alta con un plan escrito, controles y un número al que Camila pueda llamar', fx: st => (st.ind.ani >= 40 ? { ani: 4, con: 6, coo: 3 } : { ani: -6, con: -2 }), set: st => (st.ind.ani >= 40 ? ['alta'] : ['alta_precoz']) },
      { t: 'Mantenerlo hospitalizado sin un plan nuevo', fx: { agr: -8, per: -4 }, set: ['sin_presupuesto'] },
      { t: 'Revisar con la internista cada fármaco que recibe', fx: { eco: 5, coo: 4 }, set: ['revisa_farmacos'] },
      { t: 'Conversar con Camila sobre la eutanasia humanitaria', fx: { con: 3, per: 3 }, set: ['eutanasia'] }
    ] },

  { id: 's0', fase: 4, date: 'Abril · seis meses después', place: 'consulta', vista: 'pixel', real: ['rB12', 'rControl'], solo: st => !has(st, 'recaida'),
    lines: [
      { w: 'cam', x: 'Pesa 4 kilos y juega con Luna. A veces todavía tiene las fecas blandas.' },
      { w: 'fra', x: 'Es el control de los seis meses. ¿Qué revisamos y qué fármacos dejamos?' }
    ],
    ask: '¿Qué hace el equipo en el control?',
    opts: [
      { t: 'Controlar hemograma, peso y condición corporal, volver a medir la B12 si se suplementó y revisar cada fármaco', fx: { sab: 6, eco: 5, agr: -3 }, set: ['control6', 'revisa_farmacos'] },
      { si: st => has(st, 'pred_eii') || predSinDx(st), t: 'Bajar la prednisolona de a poco hasta la menor dosis que lo mantenga', fx: { eco: 6, ani: 3 }, set: ['retiro_pred'], ficha: 'retiro' },
      { si: st => has(st, 'pred_eii') || predSinDx(st), t: 'Cortar la prednisolona de golpe, porque ya está bien', fx: { ani: -10, eco: -6 }, set: ['corte_pred'], ficha: 'retiro' },
      { si: st => has(st, 'hierro_ciego') || has(st, 'hierro_ok') || has(st, 'hierro_oral'), t: 'Suspender el hierro si el hemograma y el perfil ya se normalizaron', fx: { eco: 5 }, set: ['para_hierro'], ficha: 'hierro' },
      { t: 'Seguir con todo igual, por si acaso', fx: { eco: -4, agr: -3 } },
      { t: 'Castrar a Ramón ahora que está estable', fx: { ani: 2, con: 2 }, set: ['castra'] }
    ] },

  { id: 'f0', fase: 4, date: 'Octubre siguiente · un año después', place: 'casa', vista: 'pixel', real: ['rVif'], solo: st => vivo(st),
    lines: [
      { w: 'cam', get x() { const s = S_(); if (s && has(s, 'luna_vif')) return 'Le hicieron el test a Luna y salió positiva al VIF. Diego no me habla.'; return s && s.ind.ani >= 50 ? 'Hace un año pensé que se moría. Ahora me despierta a las seis para comer.' : 'Tiene días buenos y días malos. Yo ya aprendí a ver cuándo algo no anda bien.'; } }
    ],
    ask: 'Un año después, ¿qué hace el equipo?',
    opts: [
      { t: 'Hacer un control anual completo con hemograma y repasar con Camila las señales de alarma', fx: { sab: 5, con: 5, ani: 3 }, set: ['control6'] },
      { t: 'Darle el alta definitiva: el VIF «ya pasó»', fx: { sab: -6, con: -2, eco: -3 }, set: ['sin_control'] },
      { t: 'Escribir el caso para la reunión clínica: qué funcionó y qué no', fx: { coo: 6, eco: 3 } },
      { t: 'Ofrecer a Camila el programa de gatos con VIF de la clínica', fx: { con: 4, agr: 2 }, set: ['programa_vif'] }
    ] },

  { id: 'f1', fase: 4, date: 'Cierre del año', place: 'sala', vista: 'mapa', real: [],
    lines: [
      { w: 'isa', x: 'Ramón no fue el único gato rescatado con VIF y anemia que atendimos este año. ¿Qué aprendemos como clínica?' }
    ],
    ask: '¿Qué deja el caso de Ramón en la clínica?',
    opts: [
      { t: 'Crear una pauta: muestras antes de fármacos, tipificar siempre y realimentar de a poco', fx: { eco: 6, coo: 5 }, set: ['pauta'] },
      { t: 'Crear un banco de donantes con VIF, FeLV y hemoplasmas descartados', fx: { coo: 6, ani: 2, agr: -2 }, set: ['banco'] },
      { t: 'No cambiar nada: cada caso es distinto', fx: { coo: -4 } },
      { t: 'Dar una charla para tutores que rescatan gatos', fx: { con: 5, coo: 2 } }
    ] }
];

/* Sucesos: se disparan solos según lo que hiciste o dejaste de hacer. Todos son inventados. */
const EVENTS = [
  { id: 'e_tenia', after: 'r1', vista: 'escena', cd: 'Ramón tenía pulgas en casa y nadie las controló',
    when: st => st.ver.pulgas === 'si' && !has(st, 'pulgas_tto'), fx: { ani: -3 }, set: ['reinfecta'],
    lines: [{ w: 'cam', x: 'Le vi otra vez esos granitos blancos que se mueven, cerca de la cola.' }, { w: 'narr', x: 'Este suceso es inventado para el juego. Sin control de pulgas, el Dipylidium vuelve (CAPC).' }] },
  { id: 'e_noche', after: 'n0', vista: 'escena', cd: 'Ramón se fue a casa con el hematocrito cayendo',
    when: st => has(st, 'sin_hosp') && st.ver.hto === 'bajo', fx: { ani: -14, con: -4 }, set: ['hto_cae', 'urgencia_noche'],
    lines: [{ w: 'cam', x: 'Son las tres de la mañana. Ramón respira con la boca abierta y tiene las encías blancas. Vamos a la urgencia.' }, { w: 'narr', x: 'Este suceso es inventado para el juego.' }] },
  { id: 'e_reaccion', after: 'n1', vista: 'escena', cd: 'Ramón era del grupo B y recibió sangre sin tipificar',
    when: st => has(st, 'reaccion'), fx: { con: -6, coo: -4 }, set: [],
    lines: [{ w: 'pau', x: 'A los pocos minutos de empezar, Ramón vomita, se le acelera el corazón y orina rojo. Paramos la transfusión.' }, { w: 'narr', x: 'Este suceso es inventado para el juego. La reacción grave de un gato del grupo B que recibe sangre del grupo A sí está descrita (consenso ISFM 2021).' }] },
  { id: 'e_donante', after: 'n1', vista: 'escena', cd: 'El donante no tenía los exámenes al día',
    when: st => has(st, 'donante_sin_test'), fx: { con: -3, sab: -2 }, set: ['donante_riesgo'],
    lines: [{ w: 'fra', x: 'Pegasus no tenía PCR de hemoplasmas ni de FeLV desde hace dos años. No sabemos qué le transmitimos a Ramón con la sangre.' }, { w: 'narr', x: 'Este suceso es inventado para el juego. El VIF, la FeLV y los hemoplasmas sí se transmiten por transfusión.' }] },
  { id: 'e_sobrecarga', after: 'n1', vista: 'escena', cd: 'Ramón tenía una cardiomiopatía y recibió fluidos rápidos',
    when: st => has(st, 'fluidos_rapidos') && st.ver.soplo === 'cardio', fx: { ani: -6 }, set: ['sobrecarga'],
    lines: [{ w: 'and', x: 'Ramón respira rápido y con esfuerzo. El hematocrito bajó aún más con tanto fluido.' }, { w: 'narr', x: 'Este suceso es inventado para el juego.' }] },
  { id: 'e_paracetamol', after: 'n2', vista: 'escena', cd: 'Le dieron paracetamol a Ramón',
    when: st => has(st, 'paracetamol'), fx: { ani: -8, con: -4 }, set: ['intox'],
    lines: [{ w: 'cam', x: 'Se le hinchó la cara y tiene las encías color café. Respira muy mal.' }, { w: 'narr', x: 'Este suceso es inventado para el juego. La metahemoglobinemia y los cuerpos de Heinz por paracetamol en el gato sí están descritos (capítulo 32).' }] },
  { id: 'e_realim', after: 'n3', vista: 'escena', cd: 'Ramón tenía riesgo alto y recibió toda la comida de golpe',
    when: st => has(st, 'realim_rapida') && st.ver.realim === 'alto', fx: { ani: -12, per: -4 }, set: ['realim_sx'],
    lines: [{ w: 'pau', x: 'Al quinto día, Ramón está débil, tambalea y el hematocrito volvió a bajar. El fósforo está por el suelo.' }, { w: 'narr', x: 'Este suceso es inventado para el juego. La hipofosfatemia, la hipopotasemia y la anemia del síndrome de realimentación en gatos sí están descritas (Cook 2021).' }] },
  { id: 'e_ayuno', after: 'n3', vista: 'escena', cd: 'Nadie aseguró que Ramón comiera',
    when: st => has(st, 'sin_comida'), fx: { ani: -6 }, set: [],
    lines: [{ w: 'pau', x: 'Van tres días y Ramón casi no ha comido. Bajó otros 150 gramos.' }] },
  { id: 'e_esofago', after: 'c1h', vista: 'escena', cd: 'Le dieron doxiciclina sin agua después',
    when: st => has(st, 'doxi_seca'), fx: { ani: -6, per: -6 }, set: ['esofagitis'],
    lines: [{ w: 'cam', x: 'Ramón babea, traga raro y no quiere comer. Le duele.' }, { w: 'narr', x: 'Este suceso es inventado para el juego. Las guías ABCD advierten que algunas formas de doxiciclina causan esofagitis si no se da agua o comida después.' }] },
  { id: 'e_luna', after: 'c2', vista: 'escena', cd: 'Ramón y Luna peleaban, Ramón no se castró y nadie los separó',
    when: st => st.ver.casa === 'pelea' && !has(st, 'castra') && (!has(st, 'separa') || has(st, 'juntos_sin_test')), fx: { con: -6 }, set: ['luna_vif'],
    lines: [{ w: 'narr', x: 'Pasan los meses. Las peleas siguen. Este suceso es del juego: el VIF se transmite sobre todo por mordeduras (guías AAFP 2020).' }] },
  { id: 'e_azt', after: 'c2', vista: 'escena', cd: 'Ramón recibió zidovudina con anemia y sin indicación',
    when: st => has(st, 'azt_rutina'), fx: { ani: -4 }, set: [],
    lines: [{ w: 'fra', x: 'El hematocrito no sube desde que empezó la zidovudina.' }, { w: 'narr', x: 'Este suceso es inventado para el juego. La anemia no regenerativa por zidovudina sí está descrita (guías AAFP 2020).' }] },
  { id: 'e_eut_vif', after: 'c2', vista: 'escena', cd: 'El equipo recomendó la eutanasia solo por el VIF',
    when: st => has(st, 'propone_eut'), fx: {}, set: ['nadie'],
    lines: [{ w: 'cam', x: 'No vuelvo a esta clínica. Lo voy a llevar a otra parte.' }, { w: 'narr', x: 'Las guías AAFP y ABCD dicen que un test positivo de VIF por sí solo no es motivo de eutanasia.' }] },
  { id: 'e_recaida', after: 'c2', vista: 'escena', cd: 'La causa sin tratar, los corticoides sin diagnóstico, la FeLV, la realimentación o la falta de controles se sumaron',
    when: st => recaida(st), fx: {}, set: ['recaida'],
    lines: [{ w: 'narr', x: 'Pasan unas semanas. Ramón come menos y vuelve a dormir todo el día. Este suceso es del juego.' }] },
  { id: 'e_estable', after: 'c2', vista: 'escena', cd: 'Ramón se mantuvo estable',
    when: st => !recaida(st), fx: { ani: 6 }, set: ['estable'],
    lines: [{ w: 'narr', x: 'Pasan los meses. Ramón sube de peso, el pelo le brilla y vuelve a pedir comida a gritos. Este suceso es del juego.' }] },
  { id: 'e_corte', after: 's0', vista: 'escena', cd: 'Se cortó la prednisolona de golpe',
    when: st => has(st, 'corte_pred'), fx: { ani: -4 }, set: [],
    lines: [{ w: 'cam', x: 'Desde que le quitamos la pastilla está decaído, vomita y no se levanta.' }, { w: 'narr', x: 'Este suceso es inventado para el juego. La crisis al cortar un corticoide de golpe sí está descrita (capítulo 32).' }] },
  { id: 'e_cuenta', after: 'k1', vista: 'escena', cd: 'Se siguió hospitalizando sin plan y Camila podía gastar poco',
    when: st => has(st, 'sin_presupuesto') && st.ver.bolsillo === 'ajustado', fx: { agr: -10, con: -6 }, set: ['deuda'],
    lines: [{ w: 'cam', x: 'Me llegó la cuenta. Es más de lo que gano en dos meses. Nadie me dijo nada.' }] },
  { id: 'e_muere1', after: 'n1', vista: 'escena', cd: 'La salud de Ramón cayó a 20 o menos en las primeras horas',
    when: st => st.ind.ani <= 20, fx: { con: -4 }, set: ['muerte'],
    lines: [{ w: 'and', x: 'Ramón hizo un paro durante la noche. No logramos reanimarlo.' }, { w: 'narr', x: 'Este suceso es del juego.' }] },
  { id: 'e_muere2', after: 'n3', vista: 'escena', cd: 'La salud de Ramón cayó a 20 o menos durante la realimentación',
    when: st => st.ind.ani <= 20 && !has(st, 'muerte'), fx: { con: -4 }, set: ['muerte'],
    lines: [{ w: 'pau', x: 'Ramón murió esta madrugada en hospitalización.' }, { w: 'narr', x: 'Este suceso es del juego.' }] },
  { id: 'e_muere3', after: 'k0', vista: 'escena', cd: 'La salud de Ramón cayó a 20 o menos en la recaída',
    when: st => st.ind.ani <= 20 && !has(st, 'eutanasia') && !has(st, 'muerte'), fx: { con: -4 }, set: ['muerte'],
    lines: [{ w: 'and', x: 'Hicimos lo que pudimos. Ramón murió en la urgencia.' }, { w: 'narr', x: 'Este suceso es del juego.' }] },
  { id: 'e_muere4', after: 'k1', vista: 'escena', cd: 'La salud de Ramón cayó a 20 o menos tras la recaída',
    when: st => st.ind.ani <= 20 && !has(st, 'eutanasia') && !has(st, 'muerte'), fx: { con: -4 }, set: ['muerte'],
    lines: [{ w: 'cam', x: 'Me llamaron temprano. Ramón murió solo, en la jaula.' }, { w: 'narr', x: 'Este suceso es del juego.' }] }
];

/* Finales: se revisan en este orden. Los marcados «pronto» pueden ocurrir antes de terminar. */
const ENDINGS = [
  { id: 'colapso', tipo: 'colapso', pronto: true, t: 'Se nos fue de las manos', cd: 'Dos o más indicadores en 20 o menos entre salud de Ramón, bienestar, confianza, información clínica, trabajo en equipo y economía de Camila (se revisa después de cada decisión)',
    when: st => ['ani', 'per', 'con', 'sab', 'coo', 'agr'].filter(k => st.ind[k] <= 20).length >= 2,
    x: 'Cada decisión pendiente se sumó a la siguiente. La anemia, los fármacos a ciegas, las cuentas de Camila y los resultados que nadie miraba terminaron decidiendo por todos.' },
  { id: 'murio', tipo: 'triste', pronto: true, t: 'Ramón murió en la clínica', cd: 'Ramón murió en la hospitalización o en la recaída',
    when: st => has(st, 'muerte'),
    x: 'Ramón murió lejos de Camila. Algunas cosas no se podían cambiar: el abandono, el virus, lo que su médula ya no lograba hacer. Otras sí: cuándo se lo tipificó, qué se le dio antes de tomar las muestras y cómo volvió a comer.' },
  { id: 'despedida', tipo: 'abierto', pronto: true, t: 'Una despedida sin dolor', cd: 'Eutanasia humanitaria con bienestar en 45 o más y confianza en 50 o más',
    when: st => has(st, 'eutanasia') && st.ind.per >= 45 && st.ind.con >= 50,
    x: 'Ramón se fue tranquilo, en brazos de Camila. No hubo un final feliz, pero sí uno cuidado: ella entendió qué pasaba y decidió con la información en la mano.' },
  { id: 'despedida_dura', tipo: 'triste', pronto: true, t: 'Una despedida apurada', cd: 'Eutanasia con bienestar bajo 45 o confianza bajo 50',
    when: st => has(st, 'eutanasia'),
    x: 'Ramón se fue en medio de la prisa. Camila sigue preguntándose si había otra forma, y si alguien le explicó lo que estaba pasando.' },
  { id: 'nadie', tipo: 'abierto', pronto: true, t: 'Camila se fue a otra clínica', cd: 'El equipo recomendó la eutanasia solo por el VIF',
    when: st => has(st, 'nadie'),
    x: 'Camila se llevó a Ramón a otra clínica. Nadie sabe si allí le encontraron la causa de la anemia. Un test positivo de VIF no era motivo para despedirse de él.' },
  { id: 'deuda', tipo: 'triste', t: 'Ramón vive, Camila quedó endeudada', cd: 'Economía de Camila en 25 o menos',
    when: st => st.ind.agr <= 25,
    x: 'Ramón está en casa, pero Camila paga la cuenta en cuotas. La próxima vez que algo le pase, quizás no pueda volver.' },
  { id: 'sin_volver', tipo: 'abierto', t: 'Camila no volvió', cd: 'Confianza de Camila en 25 o menos',
    when: st => st.ind.con <= 25,
    x: 'Camila no volvió a la clínica. Nadie sabe si Ramón sigue con su tratamiento ni si alguien le controla el hemograma.' },
  { id: 'luna', tipo: 'abierto', t: 'Ahora son dos', cd: 'Luna se contagió de VIF',
    when: st => has(st, 'luna_vif'),
    x: 'Luna también tiene VIF. Diego la cuida igual, pero la casa no es la misma. Castrar a Ramón y separarlos cuando peleaban habría bajado mucho ese riesgo.' },
  { id: 'paliativo', tipo: 'abierto', t: 'Cuidados en casa', cd: 'Camila eligió cuidados paliativos en casa',
    when: st => has(st, 'paliativo') && vivo(st),
    x: 'Ramón pasa sus días al sol, con su comida blanda y sus remedios. No se sabe cuánto tiempo será. Camila decidió acompañarlo en casa, y el equipo, acompañarla a ella.' },
  { id: 'volvio', tipo: 'feliz', t: 'Volvió de la recaída', cd: 'Ramón superó la recaída y la salud de Ramón quedó en 45 o más',
    when: st => has(st, 'recaida') && has(st, 'alta') && st.ind.ani >= 45,
    x: 'Ramón volvió a casa más flaco, pero comiendo. El equipo aprendió qué lo descompensó, y Camila sabe qué mirar.' },
  { id: 'anos', tipo: 'feliz', t: 'Un gato con VIF y una vida normal', cd: 'Sin recaída, con la causa tratada, salud de Ramón en 55 o más e información clínica en 50 o más',
    when: st => !has(st, 'recaida') && causaTratada(st) && st.ind.ani >= 55 && st.ind.sab >= 50,
    x: 'Ramón tiene VIF y lo va a tener siempre. Pero la causa de la anemia se encontró y se trató, la casa está tranquila y va a control cada seis meses. Vive como cualquier gato y despierta a Camila a las seis para comer.' },
  { id: 'sin_saber', tipo: 'abierto', t: 'Sin saber qué tenía', cd: 'El equipo nunca supo la causa de la anemia',
    when: st => !has(st, 'sabe_causa'),
    x: 'Ramón sigue en casa, pero nadie sabe qué le causó la anemia. Cada fármaco se eligió a ciegas. Puede que pase mucho tiempo así. Puede que no.' },
  { id: 'abierto', tipo: 'abierto', t: 'Ramón sigue en control', cd: 'Ninguno de los anteriores',
    when: () => true,
    x: 'Hubo aciertos y hubo costos. Ramón sigue con su VIF, y lo que no se resolvió esta vez volverá en el próximo control.' }
];

/* Reunión clínica: se toma una vez, cuando el equipo presenta el caso */
const MESA_DEC = {
  ask: 'Reunión clínica del equipo: ¿qué acuerdan para los gatos con anemia como Ramón?',
  opts: [
    { t: 'Tomar todas las muestras antes de empezar fármacos que las alteren', fx: { eco: 6, sab: 3 }, set: ['muestras_primero'], abre: 'La B12, el PCR y el perfil de hierro de Ramón se tomarán antes de tratar.' },
    { t: 'Tipificar siempre y tener donantes testeados', fx: { coo: 6, ani: 2 }, set: ['banco'], abre: 'Si Ramón necesita sangre, habrá un donante seguro y él ya estará tipificado.' },
    { t: 'Revisar los fármacos que oxidan los glóbulos rojos en cada gato con cuerpos de Heinz', fx: { eco: 5, coo: 2 }, set: ['sin_oxidantes', 'revisa_farmacos'], abre: 'Nadie le dará a Ramón un fármaco oxidante sin revisarlo.' },
    { t: 'Hacer un plan de realimentación para cada gato desnutrido', fx: { ani: 3, coo: 4 }, set: ['plan_realim'], abre: 'Ramón volverá a comer con metas diarias y controles.' }
  ]
};

/* Ruta de cargos: en ciertos momentos el jugador asume otro cargo de la clínica. Todo es del juego. */
const INST_PRESION = { ani: -1, per: -1, agr: -1 };
const INST = [
  { id: 'iDir', after: 'n1', date: 'Octubre', rol: 'Director/a médico/a de la clínica', escena: 'sala', hipotetico: true,
    ask: 'Tu clínica no tiene donantes con exámenes al día. ¿Qué cambias?',
    opts: [
      { t: 'Crear un programa de donantes con VIF, FeLV y hemoplasmas descartados', fx: { coo: 6, sab: 2 }, set: ['banco'] },
      { t: 'Comprar tarjetas de tipificación para la urgencia', fx: { sab: 3, agr: -1 } },
      { t: 'No cambiar nada: que cada turno lo resuelva', fx: { coo: -4 } },
      { t: 'Usar siempre al gato de la clínica', fx: { eco: -4 } }] },
  { id: 'iplan', after: 'n1', date: 'Octubre · primera noche', rol: 'Médico/a de hospitalización a cargo de Ramón', escena: 'hosp', tipo: 'plan', hipotetico: true,
    ask: 'Arma el plan de monitoreo de Ramón para las próximas 72 horas: qué observar, qué exámenes pedir, quién lo hace y cada cuánto.' },
  { id: 'iTel', after: 'n3', date: 'Octubre', rol: 'Recepcionista de la clínica', escena: 'consulta', hipotetico: true,
    ask: 'Llama una persona: «Rescaté otro gato de la misma colonia. Está flaco y pálido». ¿Qué haces?',
    opts: [
      { t: 'Darle hora para hoy y avisar al médico/a', fx: { per: 4, coo: 4 } },
      { t: 'Darle hora para la próxima semana', fx: { per: -3, coo: -3 } },
      { t: 'Decirle que no le dé nada de la farmacia humana mientras tanto', fx: { eco: 4 } },
      { t: 'Decirle el precio de la consulta antes de agendar', fx: { con: 1, agr: 1 } }] },
  { id: 'iInt', after: 'c0', date: 'Noviembre', rol: 'Internista de interconsulta', escena: 'laboratorio', hipotetico: true,
    ask: 'Te piden revisar todos los fármacos de Ramón. ¿Qué haces?',
    opts: [
      { t: 'Revisarlos uno por uno: indicación, si alteran una muestra pendiente, si oxidan los glóbulos rojos y si sobrecargan el hígado', fx: { eco: 7, coo: 3 }, set: ['revisa_farmacos'] },
      { t: 'Quitar lo que no tenga indicación clara', fx: st => (has(st, 'hierro_ciego') || has(st, 'probio') || has(st, 'pred_temprana') ? { eco: 5, agr: 2 } : { eco: 2 }) },
      { t: 'Sumar un hepatoprotector a todo lo demás', fx: { eco: -3, agr: -2 } },
      { t: 'Decir que no es urgente y verlo en un mes', fx: { coo: -4, sab: -2 } }] },
  { id: 'imedidas', after: 'f0', date: 'Fin de año', rol: 'Director/a médico/a, junto al equipo', escena: 'sala', tipo: 'paquete', hipotetico: true,
    ask: 'Arma el plan de la clínica para el próximo año. Elige una medida para los gatos, una para las familias y una para el uso de fármacos.',
    grupos: [
      { k: 'gat', t: 'Los gatos', opts: [
        { t: 'Crear un banco de donantes testeados y tipificar siempre', fx: { coo: 5, ani: 3 }, set: ['banco'] },
        { t: 'Hacer controles cada 6 meses a los gatos con VIF', fx: { sab: 5, ani: 3 }, set: ['programa_vif'] },
        { t: 'Dar interferón a todos los gatos con VIF', fx: { eco: -4, agr: -2 } },
        { t: 'No sumar medidas nuevas para los gatos', fx: { ani: -3 } }] },
      { k: 'fam', t: 'Las familias', opts: [
        { t: 'Hacer una guía para rescatistas: qué es el VIF, qué no es y cómo convivir con él', fx: { con: 5, per: 2 } },
        { t: 'Ofrecer presupuestos por etapas y planes de pago', fx: { agr: 5, con: 3 } },
        { t: 'Cobrar todo por adelantado', fx: { agr: -2, con: -5 } },
        { t: 'No sumar medidas nuevas para las familias', fx: { con: -3 } }] },
      { k: 'far', t: 'El uso de fármacos', opts: [
        { t: 'Crear una pauta de muestras antes de fármacos: B12, PCR y hierro', fx: { eco: 6, coo: 3 }, set: ['pauta'] },
        { t: 'Hacer una lista de fármacos oxidantes que no se dan sin revisar', fx: { eco: 4, ani: 1 } },
        { t: 'Dar prednisolona de rutina a todo gato con diarrea crónica', fx: { eco: -5 } },
        { t: 'No sumar medidas nuevas para los fármacos', fx: { eco: -3 } }] }] }
];

/* Plan de monitoreo en hospitalización. Reglas del juego, inspiradas en el consenso ISFM 2021 y en Cook 2021. */
const PLAN = {
  puntos: [['temp', 'Temperatura', 'a'], ['resp', 'Frecuencia respiratoria y cardíaca', 'a'], ['muc', 'Color de las mucosas', 'a'], ['come', 'Cuánto come', 'p'], ['peso', 'Peso', 'a']],
  matrices: [['hto', 'Hematocrito', 'a'], ['pk', 'Fósforo y potasio', 'a'], ['glu', 'Glucosa', 'a'], ['pa', 'Presión arterial', 'a'], ['nada', 'Ningún examen: solo observar', 'a']],
  quien: [['tens', 'Técnica en enfermería (TENS)', ['hto', 'glu', 'pa']], ['turno', 'Médico/a de turno', ['hto', 'pk', 'glu', 'pa']], ['interno', 'Interno/a sin supervisión', []], ['internista', 'Internista', ['hto', 'pk']]],
  cada: [['una', 'Una sola vez'], ['c6', 'Cada 6 a 8 horas'], ['c1', 'Cada hora']],
  maxPuntos: 3, maxMatrices: 3
};

/* Lugares del mapa (todos ficticios) y nodo en que aparecen */
const MAPA = { titulo: 'El mundo de Ramón', sub: 'Una ciudad ficticia', lugares: [['La clínica', 'r0'], ['El departamento de Camila', 'r1'], ['El laboratorio', 'c0'], ['La farmacia', 'n2'], ['La urgencia 24 horas', 'k0'], ['Hospitalización', 'n1']], mide: ['muestras_primero', 'vigilancia', 'sabe_causa', 'tipificado', 'transf_tipada', 'control6'] };

const FASES = { 1: 'Fase 1 · El rescate', 2: 'Fase 2 · La urgencia', 3: 'Fase 3 · La causa', 4: 'Fase 4 · La recaída y el tiempo' };
const TXT = {
  lead: 'El tercer simulador de Farmacología sigue a Ramón, un gato con VIF, durante un año y medio. Lo rescatan de la calle en abril, mejora y vuelve a caer. En octubre llega desnutrido, frío y con una anemia no regenerativa, y el juego sigue los meses posteriores. En cada partida se sortea la causa de la anemia: un hemoplasma, una enteropatía inflamatoria, un linfoma intestinal o una pérdida de hierro por parásitos. También se sortean su hematocrito de hoy, su grupo sanguíneo, su B12, el riesgo de realimentación, si tiene FeLV, de dónde viene su soplo y cómo se lleva con la otra gata de la casa. Tu tarea: estabilizarlo, transfundir con seguridad, tomar las muestras antes de los fármacos, realimentarlo con cuidado, tratar la causa y enseñar a vivir con VIF.',
  vistas: '<b>Mapa:</b> el mundo de Ramón, con la clínica, la hospitalización, el laboratorio, la farmacia, el departamento de Camila y la urgencia. <b>Escena:</b> conversaciones en la hospitalización, el laboratorio y la sala. <b>Pixel:</b> la consulta, la casa y la hospitalización.',
  revisar: [
    '<b>Caso docente basado en un caso clínico real:</b> la historia del rescate y los hallazgos de la consulta de octubre (pesos, condición corporal, temperatura, hemograma, bioquímica y ecografía) vienen de un informe real que subió el profesor, sin ningún dato que identifique al paciente, a su tutora ni a la clínica. Ramón, Camila, Diego, Luna, el equipo y los resultados de cada partida son inventados.',
    '<b>Dosis:</b> solo van las de las fuentes leídas: doxiciclina y pradofloxacina (ABCD 2018), transfusión (ISFM 2021), B12 (Texas A&M), hierro dextrano y sulfato ferroso (MSD), praziquantel (CAPC), zidovudina (AAFP 2020), mirtazapina (Quimby 2019), tiamina y realimentación (Cook 2021), prednisolona (ficha de la Dermisolona y capítulo 32) y probiótico (etiqueta). La quimioterapia del linfoma va sin dosis, remitida al capítulo 39 y a oncología.',
    '<b>La receta del primer informe:</b> la prednisolona, el hierro, la B12, el probiótico y las lágrimas aparecen como una opción entre otras, sin decir que vienen de un caso real. Lo que se discute es el orden: se indicaron antes de tomar las muestras que se pidieron en la misma consulta.',
    '<b>Gato sorteado:</b> en cada partida el juego sortea diez cosas que el equipo no sabe de Ramón. La causa de la anemia abre una decisión distinta en la fase 2.',
    '<b>La recaída llega o no:</b> depende de si se trató la causa, de los corticoides sin diagnóstico, de la FeLV, de la realimentación, del paracetamol y de los controles. Es una regla del juego inspirada en las guías, no un cálculo de riesgo real.',
    '<b>Sucesos inventados:</b> la urgencia de madrugada, la reacción a la transfusión, el donante sin exámenes, la intoxicación, la realimentación, la esofagitis, el contagio de Luna y las muertes son del juego. Los mecanismos detrás sí están descritos en las fuentes.',
    '<b>Equilibrio:</b> los valores de cada efecto y los umbrales de los finales son una primera propuesta y se ajustan fácil.'
  ]
};

/* ---------- motor VIBRA (copia del motor de los casos de la evaluación 3, adaptada a una clínica) ----------
   Copia del motor de VIBRA: Tromboembolismo felino. Cambios para el juego de VIF y anemia: empieza en el primer nodo del caso y plan de monitoreo de anemia y realimentación. Del juego de ERC felina: cargo de internista. Cambios del juego del tromboembolismo: cargos de la clínica, nodos que solo aparecen en un camino (solo),
   finales que pueden llegar antes (pronto), momentos de cargo después de varios nodos y plan de monitoreo clínico.
   Mismo motor que VIBRA: Anglo American e Influenza aviar, más una pieza nueva:
   VACÍOS DEL CASO. El enunciado deja datos sin informar (los informes de los estudiantes los señalan).
   En cada partida el juego sortea en secreto qué es verdad (VERDADES). Las opciones con «inv» investigan
   ese vacío y muestran el resultado de esa partida. Actuar sin investigar puede salir bien o mal según
   lo que era verdad. Todo resultado es inventado para el juego y va rotulado. */
function clamp(v) { return Math.max(0, Math.min(100, v)); }
function apply(st, fx) { for (const k in fx) st.ind[k] = clamp(st.ind[k] + fx[k]); }
const has = (st, f) => st.flags.includes(f);
let VER_ACT = {};
const AGR_SET = { rumor: -3, miedo: -3 };
function agrDe(o) { return (Array.isArray(o.set) ? o.set : []).reduce((a, f) => a + (AGR_SET[f] || 0), 0); }
function fxOf(o, st) { if (st && st.ver) VER_ACT = st.ver; const b = typeof o.fx === 'function' ? o.fx(st) : (o.fx || {}); if (b.agr !== undefined) return b; const a = agrDe(o); return a ? { ...b, agr: a } : b; }
const NIVELES = { terreno: 'Interno/a', fisc: 'Médico/a general', reg: 'Medicina interna', nac: 'Dirección' };
const visibles = (n, st) => n.opts.map((o, i) => ({ o, i })).filter(x => (!x.o.nivel || x.o.nivel === st.nivel) && (!x.o.mesa || has(st, x.o.mesa)) && (!x.o.si || x.o.si(st)));
const ROTACION = { 1: 'terreno', 2: 'fisc', 3: 'reg', 4: 'nac' };

/* Verdad secreta de la partida */
function sortear(rnd) {
  rnd = rnd || Math.random; const v = {};
  Object.entries(VERDADES).forEach(([k, d]) => { let r = rnd(), acc = 0; v[k] = d.op[d.op.length - 1][0]; for (const [val, p] of d.op) { acc += p; if (r < acc) { v[k] = val; break; } } });
  return v;
}
const sabe = (st, k) => has(st, 'sabe_' + k);
const es = (st, k, val) => st.ver && st.ver[k] === val;
/* Fichas de resultado: una por vacío y valor posible */
Object.entries(RESULTADOS).forEach(([k, vals]) => Object.entries(vals).forEach(([val, r]) => {
  FICHAS['v_' + k + '_' + val] = { t: 'Resultado · ' + r.t, x: r.x + ' Resultado inventado para el juego: en otra partida puede salir distinto.', s: r.s || [], res: true };
}));
/* Las opciones con inv abren la ficha del resultado de esta partida */
NODES.forEach(n => n.opts.forEach(o => { if (o.inv) Object.defineProperty(o, 'ficha', { get() { return 'v_' + o.inv + '_' + (VER_ACT[o.inv] || Object.keys(RESULTADOS[o.inv])[0]); }, enumerable: true }); }));

const setsOf = (o, st) => (typeof o.set === 'function' ? o.set(st) : (o.set || []));
function newState(nivel, modo, rnd) { const ver = sortear(rnd); VER_ACT = ver; return { ind: { ...START }, flags: [], node: NODES[0].id, path: [], seen: [], end: null, nivel: nivel || 'terreno', modo: modo || 'facil', ver }; }

function enterNode(st) {
  if (st.ver) VER_ACT = st.ver;
  const n = NODES.find(x => x.id === st.node);
  if (st.modo && st.modo !== 'facil') st.nivel = ROTACION[n.fase];
  (n.real || []).forEach(r => apply(st, REAL[r].fx));
  if (n.entry) apply(st, n.entry(st));
  (n.setOnEntry || []).forEach(f => st.flags.push(f));
}

function endCheck(st, final) {
  const order = final ? ENDINGS : ENDINGS.filter(e => e.pronto);
  const e = order.find(e => e.when(st));
  return e ? e.id : null;
}

function investigar(st, k) {
  if (!k || sabe(st, k)) return;
  const val = st.ver[k], r = RESULTADOS[k][val];
  st.flags.push('sabe_' + k, k + '_' + val);
  if (r.fx) apply(st, r.fx);
  (r.set || []).forEach(f => st.flags.push(f));
}

function choose(st, i) { const n = NODES.find(x => x.id === st.node); return chooseOpt(st, n.opts[i]); }
const SIN_DECIDIR = { t: 'Se acabó el tiempo: el equipo no alcanzó a decidir', fx: { con: -5, coo: -5 }, set: ['sin_decidir'], tiempo: true };
function noDecidir(st) { return chooseOpt(st, SIN_DECIDIR); }

function chooseOpt(st, o) {
  const idx = NODES.findIndex(x => x.id === st.node), n = NODES[idx];
  st.prevNode = n.id;
  apply(st, fxOf(o, st));
  setsOf(o, st).forEach(f => st.flags.push(f));
  if (o.inv) investigar(st, o.inv);
  const res = o.inv ? RESULTADOS[o.inv][st.ver[o.inv]].t : '';
  st.path.push({ node: n.id, date: n.date, ask: n.ask, a: o.t + (res ? ' → ' + res : ''), nivel: o.nivel || '', mesa: !!o.mesa, cargo: st.nivel, tiempo: !!o.tiempo, inv: o.inv || '' });
  /* los sucesos se revisan en orden: cada uno ve lo que hizo el anterior */
  const evs = [];
  EVENTS.filter(e => e.after === n.id).forEach(e => { if (!e.when(st)) return; evs.push(e); apply(st, e.fx); (e.set || []).forEach(f => st.flags.push(f)); st.seen.push(e.id); st.path.push({ node: e.id, ev: true, a: e.lines[0].x }); });
  st.end = endCheck(st, false);
  if (!st.end) {
    let k = idx + 1; while (NODES[k] && NODES[k].solo && !NODES[k].solo(st)) k++;
    const nx = NODES[k];
    if (nx) { st.node = nx.id; enterNode(st); st.end = endCheck(st, false); }
    else st.end = endCheck(st, true);
  }
  return evs;
}

/* Primera sesión de la mesa Una Salud */
const mesaPendiente = st => !st.end && has(st, 'mesa') && !st.mesaHecha;
function decidirMesa(st, i) {
  const o = MESA_DEC.opts[i]; st.mesaHecha = true;
  apply(st, o.fx); setsOf(o, st).forEach(f => st.flags.push(f));
  const prev = st.path.filter(p => !p.ev).slice(-1)[0];
  st.path.push({ node: 'mesa', date: prev ? prev.date : '', ask: MESA_DEC.ask, a: o.t, mesaDec: true, cargo: st.nivel });
  return o;
}

/* Ruta institucional */
const INST_PESO = 0.5;
const instFx = o => Object.fromEntries(Object.entries(o.fx).map(([k, v]) => [k, Math.round(v * INST_PESO)]).filter(([, v]) => v !== 0));
const instPendiente = st => st.end ? null : INST.find(x => [].concat(x.after).includes(st.prevNode) && !(st.instHechos || []).includes(x.id)) || null;
function decidirInst(st, i) {
  const m = instPendiente(st); if (!m) return null; const o = m.opts[i];
  st.instHechos = (st.instHechos || []).concat(m.id);
  const fx = { ...instFx(o) }; Object.entries(INST_PRESION).forEach(([k, v]) => { fx[k] = (fx[k] || 0) + v; });
  apply(st, fx); setsOf(o, st).forEach(f => st.flags.push(f));
  if (o.inv) investigar(st, o.inv);
  st.path.push({ node: m.id, inst: true, date: m.date, rol: m.rol, ask: m.ask, a: o.t + (o.inv ? ' → ' + RESULTADOS[o.inv][st.ver[o.inv]].t : ''), cargo: st.nivel });
  st.end = endCheck(st, false);
  return { m, o, fx };
}

/* Plan de monitoreo en hospitalización (anemia, transfusión y realimentación): qué observar, qué exámenes, quién y cada cuánto. Reglas del juego. */
function planFx(sel) {
  const P = sel.puntos || [], M = (sel.matrices || []).filter(m => m !== 'nada'), fx = { sab: 0, per: 0, ani: 0, coo: 0, agr: 0 }, notas = [];
  fx.sab += 2 * P.length + 2 * M.length; fx.agr -= M.length;
  if (P.includes('temp')) { fx.ani += 2; notas.push('Ramón llegó frío: la temperatura muestra si el calor y los fluidos funcionan, y una fiebre durante la transfusión es una señal de reacción (consenso ISFM 2021).'); }
  if (P.includes('resp')) { fx.ani += 3; notas.push('La frecuencia respiratoria y cardíaca avisa a tiempo de una reacción a la transfusión o de una sobrecarga de volumen.'); } else notas.push('Sin mirar la respiración, una reacción o una sobrecarga puede pasar inadvertida.');
  if (P.includes('muc')) fx.ani += 1;
  if (P.includes('come')) { fx.per += 3; notas.push('Saber cuánto come permite subir la comida de a poco, como se hace al realimentar.'); }
  if (P.includes('peso')) fx.ani += 1;
  if (M.includes('pk')) { fx.ani += 3; notas.push('En la serie de Cook 2021, el fósforo cayó a su punto más bajo cerca del día 5 y el potasio cerca del día 7: medirlos a diario permite corregirlos antes.'); }
  if (M.includes('hto')) notas.push('El hematocrito seriado muestra si la anemia responde o si los fluidos la diluyen.');
  if (!M.length) { fx.sab -= 4; notas.push('Sin ningún examen, el equipo decide a ciegas.'); }
  const q = (PLAN.quien.find(x => x[0] === sel.quien) || []);
  const fuera = M.filter(m => !(q[2] || []).includes(m));
  if (sel.quien === 'interno') { fx.coo -= 4; fx.sab -= 2; notas.push('Un interno/a sin supervisión no debería quedar solo con un gato anémico recién transfundido.'); }
  else if (q.length && M.length && fuera.length === 0) { fx.coo += 3; notas.push('Quien queda a cargo sabe hacer esos exámenes.'); }
  else if (q.length && fuera.length) { fx.coo -= 2; notas.push('Quien queda a cargo no suele hacer ' + fuera.map(m => (PLAN.matrices.find(x => x[0] === m) || [m, m])[1].toLowerCase()).join(', ') + ': conviene sumar a alguien más.'); }
  if (sel.cada === 'una') { fx.sab -= 3; notas.push('Una sola vez no muestra si Ramón mejora o empeora.'); }
  else if (sel.cada === 'c1') { fx.per -= 3; fx.coo -= 2; fx.ani -= 1; notas.push('Cada hora da buena información, pero estresa a Ramón y cada muestra le saca sangre a un gato anémico.'); }
  else notas.push('Cada 6 a 8 horas permite ajustar sin sacarle más sangre de la necesaria.');
  Object.keys(fx).forEach(k => { if (!fx[k]) delete fx[k]; });
  return { fx, notas };
}
PLAN.revela = [[s => (s.matrices || []).includes('pk') && s.cada !== 'una', 'realim'], [s => (s.matrices || []).includes('hto'), 'hto']];
function decidirPlan(st, sel) {
  const m = instPendiente(st); if (!m || m.tipo !== 'plan') return null;
  const r = planFx(sel); const fx = { ...r.fx }; Object.entries(INST_PRESION).forEach(([k, v]) => { fx[k] = (fx[k] || 0) + v; });
  st.instHechos = (st.instHechos || []).concat(m.id);
  apply(st, fx); st.flags.push('vigilancia');
  (PLAN.revela || []).forEach(([cond, k]) => { if (cond(sel)) { investigar(st, k); r.notas.push('Con este plan el equipo descubre algo de Ramón: ' + RESULTADOS[k][st.ver[k]].t + '.'); } });
  const nom = (lista, k) => (lista.find(x => x[0] === k) || [k, k])[1];
  const txt = 'Puntos: ' + (sel.puntos || []).map(k => nom(PLAN.puntos, k)).join(', ') + '. Muestras: ' + (sel.matrices || []).map(k => nom(PLAN.matrices, k)).join(', ') + '. Responsable: ' + nom(PLAN.quien, sel.quien) + '. Frecuencia: ' + nom(PLAN.cada, sel.cada).toLowerCase() + '.';
  st.path.push({ node: m.id, inst: true, plan: true, date: m.date, rol: m.rol, ask: m.ask, a: txt, cargo: st.nivel });
  st.end = endCheck(st, false);
  return { m, o: { t: txt }, fx, notas: r.notas };
}
const planAzar = rnd => { const pick = (l, n) => l.map(x => x[0]).sort(() => rnd() - 0.5).slice(0, n); return { puntos: pick(PLAN.puntos, 1 + Math.floor(rnd() * 3)), matrices: pick(PLAN.matrices, 1 + Math.floor(rnd() * 3)), quien: pick(PLAN.quien, 1)[0], cada: pick(PLAN.cada, 1)[0] }; };

function decidirPaquete(st, sel) {
  const m = instPendiente(st); if (!m || m.tipo !== 'paquete') return null;
  const fx = {}; const add = o => Object.entries(o).forEach(([k, v]) => { fx[k] = (fx[k] || 0) + v; });
  const elegidas = m.grupos.map(g => g.opts[sel[g.k] || 0]);
  elegidas.forEach(o => add(o.fx));
  const activas = m.grupos.filter(g => (sel[g.k] || 0) !== g.opts.length - 1).length;
  const notas = [];
  if (activas === 3) { add({ coo: 3, con: 2 }); notas.push('Los tres frentes a la vez: el plan se coordina mejor (trabajo en equipo +3, confianza +2).'); }
  else notas.push('Uno de los tres frentes quedó sin medida: el plan pierde fuerza.');
  Object.keys(fx).forEach(k => { fx[k] = Math.round(fx[k] * 0.8); if (!fx[k]) delete fx[k]; });
  add(INST_PRESION);
  st.instHechos = (st.instHechos || []).concat(m.id);
  apply(st, fx);
  elegidas.forEach(o => (o.set || []).forEach(f => st.flags.push(f)));
  const txt = m.grupos.map((g, i) => g.t + ': ' + elegidas[i].t).join('. ') + '.';
  st.path.push({ node: m.id, inst: true, date: m.date, rol: m.rol, ask: m.ask, a: txt, cargo: st.nivel });
  st.end = endCheck(st, false);
  return { m, o: { t: txt }, fx, notas };
}

const vaciosAbiertos = st => Object.keys(VERDADES).filter(k => !sabe(st, k));
function startState(nivel, modo) { const st = newState(nivel, modo); enterNode(st); return st; }
