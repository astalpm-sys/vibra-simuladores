/* VIBRA: Enfermedad renal crónica felina (nombre de trabajo) — guion y árbol de decisiones, propuesta 1
   Caso docente ficticio: Mora, una gata mayor que bebe más y adelgaza, desde las primeras señales hasta
   un año y medio después. En cada partida el juego sortea su edad, su estadio IRIS, su presión, su proteinuria
   y otra enfermedad (hipertiroidismo, cardiopatía oculta o artrosis). La crisis urémica llega o no según
   lo que decida el jugador.
   Base: capítulos 16, 20 y 21 del libro de farmacología del curso. Cifras de las guías IRIS 2026; donde el libro
   e IRIS difieren (potasio oral y darbepoetina), van solo las de IRIS, como pidió el profesor.
   Solo es real lo que va en los recuadros «Evidencia» y en las fichas, siempre con su fuente (SRC).
   Mora, su familia, el equipo, los diálogos, los valores de laboratorio y los sucesos son inventados. */

const CASO = { id: 'erc', titulo: 'VIBRA: Enfermedad renal crónica felina', periodo: 'un año y medio en la vida de Mora (caso docente ficticio)', ficticio: true };

const IND = [
  { k: 'ani', n: 'Salud de Mora', d: 'Muestra cómo están los riñones, la hidratación, la presión y el peso de Mora, y si la enfermedad avanza lento o se descompensa.', up: 'Estadificar bien, dar dieta renal, controlar fósforo, presión y proteinuria, e hidratar sin sobrecargar.', dn: 'Decidir con Mora deshidratada, usar fármacos que dañan el riñón, dejar la presión alta sin tratar o saltarse controles.' },
  { k: 'per', n: 'Bienestar', d: 'Muestra las náuseas, el apetito, el dolor y el estrés de Mora, en casa y en la clínica.', up: 'Tratar las náuseas y el apetito, usar analgesia segura, manejarla con suavidad y elegir bien pocas pastillas.', dn: 'Dejarla sin comer, no tratar su dolor o darle muchas pastillas y pinchazos sin un plan.' },
  { k: 'eco', n: 'Uso racional de fármacos', d: 'Muestra si cada fármaco tiene la indicación, la dosis y la vía correctas para un gato con los riñones enfermos. Es el color del mapa.', up: 'Revisar cada fármaco según la función renal, usar las dosis de las guías y evitar los nefrotóxicos.', dn: 'Dar AINE a dosis completa o aminoglucósidos, bloquear el SRAA en un gato deshidratado o usar fármacos sin evidencia.' },
  { k: 'con', n: 'Confianza de la familia', d: 'Muestra cuánto confían Raúl y Antonia en el equipo y cuánto cuentan de lo que pasa en casa.', up: 'Explicarles la etapa con calma, enseñarles a dar fluidos y pastillas, y decidir juntos.', dn: 'Retarlos, decidir por ellos, ocultarles costos o pronóstico, o dejarlos solos con la tarea.' },
  { k: 'sab', n: 'Información clínica', d: 'Muestra cuánto sabe de verdad el equipo sobre Mora: etapa IRIS, presión, orina, fósforo, potasio y hematocrito.', up: 'Pedir creatinina, SDMA y orina con Mora hidratada, medir la presión y controlar a tiempo.', dn: 'Estadificarla deshidratada, no medir la presión ni la orina, o tratar a ciegas.' },
  { k: 'coo', n: 'Trabajo en equipo', d: 'Muestra qué tan bien se coordinan la consulta, el laboratorio, la urgencia, la internista y la familia.', up: 'Tener un plan escrito y un responsable, agendar los controles y pedir la interconsulta a tiempo.', dn: 'Que cada uno trabaje por su cuenta, que nadie mire los resultados o que nadie esté a cargo.' },
  { k: 'agr', n: 'Economía de la familia', d: 'Muestra lo que pueden gastar Raúl y su familia sin endeudarse en exámenes, dieta, fármacos y hospitalización.', up: 'Presupuestar por etapas, priorizar lo que cambia el pronóstico y dar opciones según lo que pueden pagar.', dn: 'Repetir exámenes sin una pregunta clara, hospitalizar por largo tiempo sin plan o generar gastos sin aviso.' }
];
const IND_REGLA = 'Cada indicador va de 0 a 100 y cambia con cada decisión y con la presión de la enfermedad. No hay puntaje: los indicadores deciden cómo termina tu partida. Si dos o más de estos caen a 20 o menos, la situación se escapa de las manos: salud de Mora, bienestar, confianza, información clínica, trabajo en equipo o economía de la familia.';

const GLOSARIO = [
  ['ERC', 'Enfermedad renal crónica', 'Pérdida lenta, progresiva e irreversible de la estructura y la función de los riñones. Es muy común en gatos mayores.'],
  ['IRIS', 'International Renal Interest Society', 'Sociedad internacional que publica cómo estadificar la ERC de perros y gatos (etapas 1 a 4) y qué tratar en cada etapa. Modificó sus guías para gatos en 2026.'],
  ['SDMA', 'Dimetilarginina simétrica', 'Molécula que elimina el riñón. Sube en la sangre cuando el riñón filtra menos y complementa a la creatinina para estadificar.'],
  ['TFG', 'Tasa de filtración glomerular', 'Cuánta sangre filtran los riñones por minuto. Baja a medida que avanza la ERC.'],
  ['UPC', 'Relación proteína/creatinina en orina', 'Mide cuánta proteína pierde el gato por la orina. En gatos, sobre 0,4 es proteinúrico, y entre 0,2 y 0,4 está en el límite.'],
  ['PAS', 'Presión arterial sistólica', 'La presión más alta en cada latido. En gatos, 160 a 179 mm Hg es hipertensión y 180 o más es hipertensión grave.'],
  ['DU', 'Densidad urinaria', 'Qué tan concentrada está la orina. Un riñón que falla concentra menos.'],
  ['SRAA', 'Sistema renina-angiotensina-aldosterona', 'Sistema hormonal que regula la presión y el agua del cuerpo. Su exceso daña el glomérulo.'],
  ['IECA', 'Inhibidor de la enzima convertidora de angiotensina', 'Fármacos como el benazepril. Bloquean el SRAA y reducen la pérdida de proteínas por la orina.'],
  ['ARA-II', 'Antagonista del receptor de angiotensina II', 'Fármacos como el telmisartán. Bloquean el SRAA en otro punto. También se llaman BRA.'],
  ['PTH', 'Hormona paratiroidea', 'Hormona que sube cuando sube el fósforo y baja el calcitriol. Forma parte del hiperparatiroidismo renal secundario.'],
  ['FGF-23', 'Factor de crecimiento fibroblástico 23', 'Hormona que regula el fósforo. Sube temprano en la ERC.'],
  ['EPO', 'Eritropoyetina', 'Hormona que produce el riñón para estimular la formación de glóbulos rojos. Su falta causa la anemia de la ERC.'],
  ['Hto', 'Hematocrito', 'Porcentaje de la sangre que corresponde a glóbulos rojos. IRIS propone tratar la anemia del gato con ERC cuando baja de 25 %.'],
  ['AINE', 'Antiinflamatorio no esteroidal', 'Fármacos como el meloxicam. Reducen las prostaglandinas que mantienen el flujo de sangre en el riñón, sobre todo si el gato está deshidratado.'],
  ['LRA', 'Lesión renal aguda', 'Daño renal que aparece en horas o días. En un gato con ERC puede sumarse a la enfermedad crónica y producir una crisis.'],
  ['T4', 'Tiroxina', 'Hormona tiroidea. Está alta en el hipertiroidismo, que es frecuente en gatos mayores.'],
  ['SC', 'Vía subcutánea', 'Bajo la piel. Los fluidos subcutáneos se pueden dar en casa.'],
  ['VO', 'Vía oral', 'Por la boca.'],
  ['IV', 'Vía intravenosa', 'Por la vena.'],
  ['ISFM', 'International Society of Feline Medicine', 'Sociedad internacional de medicina felina. Publicó en 2016 un consenso sobre la ERC del gato.'],
  ['AAHA', 'American Animal Hospital Association', 'Asociación estadounidense de hospitales veterinarios. Publicó guías de fluidoterapia en 2024.'],
  ['TENS', 'Técnico/a en enfermería veterinaria', 'Integrante del equipo que cuida y monitorea a los pacientes hospitalizados.']
];

const START = { ani: 62, per: 60, eco: 55, con: 60, sab: 20, coo: 45, agr: 60 };

const SRC = {
  libro21: { t: 'Torres Arévalo Á. S. Capítulo 21: Farmacoterapia de la enfermedad renal crónica felina y canina. Libro de farmacología veterinaria del curso, 2027 (en preparación)', u: '' },
  libro20: { t: 'Torres Arévalo Á. S. Capítulo 20: Farmacología renal y del sistema urinario. Libro de farmacología veterinaria del curso, 2027 (en preparación)', u: '' },
  libro16: { t: 'Torres Arévalo Á. S. Capítulo 16: Fluidoterapia. Libro de farmacología veterinaria del curso, 2027 (en preparación)', u: '' },
  iris2026: { t: 'International Renal Interest Society. Treatment Recommendations for CKD in Cats (modificadas en 2026)', u: 'https://www.iris-kidney.com/iris-guidelines-1' },
  irisstage: { t: 'International Renal Interest Society. IRIS Staging of CKD y guía de bolsillo (tabla para gatos)', u: 'https://www.iris-kidney.com/iris-staging-system' },
  irisanemia: { t: 'International Renal Interest Society. Treatment of anemia in cats with CKD', u: 'https://www.iris-kidney.com/treatment-of-anemia-in-cats-with-ckd' },
  isfm2016: { t: 'Sparkes A. H. y col., 2016. ISFM Consensus Guidelines on the Diagnosis and Management of Feline Chronic Kidney Disease. J Feline Med Surg 18(3):219-239. doi:10.1177/1098612X16631234', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11148907' },
  aaha2024: { t: 'Pardo M. y col., 2024. 2024 AAHA fluid therapy guidelines for dogs and cats. J Am Anim Hosp Assoc 60(4):131-163. doi:10.5326/JAAHA-MS-7444 (citada en el capítulo 16)', u: '' },
  irisaki: { t: 'Segev G. y col., 2024. IRIS best practice consensus guidelines for the diagnosis and management of acute kidney injury in cats and dogs. Vet J 305:106068. doi:10.1016/j.tvjl.2024.106068 (citada en el capítulo 20)', u: '' },
  monaghan: { t: 'Monaghan K., Nolan B., Labato M., 2012. Feline acute kidney injury: 2. Approach to diagnosis, treatment and prognosis. J Feline Med Surg 14(11):785-793. doi:10.1177/1098612X12464460 (citada en el capítulo 20)', u: '' },
  gowan2011: { t: 'Gowan R. A. y col., 2011. Retrospective case-control study of the effects of long-term dosing with meloxicam on renal function in aged cats with degenerative joint disease. J Feline Med Surg 13(10):752-761. doi:10.1016/j.jfms.2011.06.008', u: 'https://pubmed.ncbi.nlm.nih.gov/21906984/' },
  gowan2012: { t: 'Gowan R. A. y col., 2012. A retrospective analysis of the effects of meloxicam on the longevity of aged cats with and without overt chronic kidney disease. J Feline Med Surg 14(12). doi:10.1177/1098612X12454418', u: 'https://pubmed.ncbi.nlm.nih.gov/22821331/' },
  vaske: { t: 'Vaske H. H., Schermerhorn T., Grauer G. F., 2016. Effects of feline hyperthyroidism on kidney function: a review. J Feline Med Surg 18(2):55-59. doi:10.1177/1098612X15575385', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11149009' },
  merck: { t: 'Hovda T., 2024. Analgesics toxicity (acetaminophen y aspirina). MSD/Merck Veterinary Manual, revisión julio de 2024', u: 'https://www.merckvetmanual.com/en-ca/toxicology/toxicities-from-human-drugs/analgesics-toxicity' },
  msdhem: { t: 'MSD Veterinary Manual. Hematology (complete blood count) reference ranges: columna del gato (adaptada de Latimer 2011 y Weiss y Wardrop 2010)', u: 'https://www.msdvetmanual.com/multimedia/table/hematology-complete-blood-count-reference-ranges' },
  msdbio: { t: 'MSD Veterinary Manual. Serum biochemical analysis reference ranges: columna del gato (adaptada de Latimer 2011 y Kaneko 2008)', u: 'https://www.msdvetmanual.com/multimedia/table/serum-biochemical-analysis-reference-ranges' },
  caso: { t: 'Caso docente ficticio de VIBRA (Mora, su familia, el equipo y los valores de laboratorio son inventados)', u: '' }
};

/* Evidencia: lo que dicen las fuentes. Aparece en los recuadros de cada decisión. */
const REAL = {
  rEstadios: { date: 'IRIS, tabla para gatos', x: 'IRIS estadifica la ERC del gato con la creatinina y la SDMA. Etapa 1: creatinina bajo 1,6 mg/dL y SDMA bajo 18 µg/dL. Etapa 2: 1,6 a 2,8 y 18 a 25. Etapa 3: 2,9 a 5,0 y 26 a 38. Etapa 4: sobre 5,0 y sobre 38. Se estadifica con el gato estable e hidratado y con valores repetidos. Si la creatinina y la SDMA dan etapas distintas, IRIS aconseja usar la etapa más alta y repetir en 2 a 4 semanas.', s: ['irisstage', 'libro21'], fx: {} },
  rSub: { date: 'IRIS y capítulo 21', x: 'Además de la etapa, IRIS subestadifica por proteinuria y por presión. En gatos, una UPC bajo 0,2 es no proteinúrica, de 0,2 a 0,4 está en el límite y sobre 0,4 es proteinúrica. La presión sistólica es normal bajo 140 mm Hg, prehipertensa de 140 a 159, hipertensa de 160 a 179 y con hipertensión grave desde 180.', s: ['irisstage', 'libro21'], fx: {} },
  rSobrevida: { date: 'Consenso ISFM, 2016', x: 'En los estudios que recoge el consenso ISFM, la sobrevida mediana de los gatos con ERC cae a medida que avanza la etapa. Un estudio informó 1151, 778 y 103 días en las etapas 2, 3 y 4, y otro, 490, 263 y 20 días. En un ensayo, los gatos con dieta renal tuvieron una sobrevida mediana de 633 días, frente a 264 con dieta normal. El consenso atribuye buena parte del beneficio a la restricción de fósforo.', s: ['isfm2016'], fx: {} },
  rRaas: { date: 'IRIS 2026', x: 'Los bloqueadores del SRAA (IECA o ARA-II) están contraindicados en el gato deshidratado o hipovolémico, porque la filtración puede caer de golpe. Primero hay que corregir la deshidratación. La misma precaución vale para empezar amlodipino en un gato inestable y deshidratado. La meta es una presión sistólica bajo 160 mm Hg, sin bajar de 120.', s: ['iris2026', 'libro21'], fx: {} },
  rHta: { date: 'IRIS 2026 y capítulo 21', x: 'En el gato hipertenso, IRIS propone amlodipino 0,125 a 0,25 mg/kg cada 24 horas o telmisartán 2 mg/kg cada 24 horas. Si no basta, se puede doblar el amlodipino a 0,25 a 0,5 mg/kg cada 24 horas o combinar ambos. La etiqueta del telmisartán no aconseja pasar de 2 mg/kg. El libro recuerda que los IECA solos no se recomiendan en la hipertensión marcada (sistólica sobre 180 mm Hg).', s: ['iris2026', 'libro21'], fx: {} },
  rProt: { date: 'ISFM 2016 y capítulo 21', x: 'Para el gato proteinúrico (UPC sobre 0,4), las guías proponen dieta renal y un bloqueador del SRAA: telmisartán 1 mg/kg cada 24 horas o benazepril 0,25 a 0,5 mg/kg cada 12 horas. Con estos fármacos hay que controlar la UPC, la presión, la creatinina y el potasio. Controlar la proteinuria puede frenar la progresión, pero no revierte la fibrosis ya establecida.', s: ['isfm2016', 'libro21'], fx: {} },
  rFosforo: { date: 'IRIS 2026', x: 'Metas de fósforo después del tratamiento: bajo 4,5 mg/dL en la etapa 2; bajo 5,0 mg/dL en la etapa 3, como meta realista, y bajo 6,0 mg/dL en la etapa 4. Lo primero es la dieta renal. Si no basta, se suman quelantes de fósforo: se parte con 30 a 60 mg/kg al día, repartidos y mezclados con cada comida, y se ajustan según el efecto. Los quelantes con calcio se evitan si hay hipercalcemia.', s: ['iris2026', 'libro21'], fx: {} },
  rFluidosSC: { date: 'ISFM 2016, AAHA 2024 y capítulo 16', x: 'Los fluidos subcutáneos sirven para la deshidratación leve y para el tratamiento en casa, pero no para la hipovolemia. En el gato con ERC, el consenso ISFM propone 75 a 150 mL cada uno a tres días, sobre todo en las etapas 3 y 4, con Ringer lactato y vigilando la sobrecarga. La AAHA no recomienda la solución salina al 0,9 % por vía subcutánea, porque duele. En muchos gatos, una sonda de alimentación es una forma más fisiológica de hidratar a largo plazo. Pero lo primero es agua fresca en varias fuentes y alimento húmedo.', s: ['isfm2016', 'aaha2024', 'libro16'], fx: {} },
  rApetito: { date: 'IRIS 2026 y capítulo 21', x: 'Para las náuseas y la falta de apetito, el maropitant (1 mg/kg al día por 2 semanas) redujo los vómitos, pero no mejoró el apetito ni el peso. La mirtazapina oral (1,88 mg por gato cada 48 horas por 3 semanas) redujo los vómitos y mejoró el apetito y el peso. El ondansetrón y la capromorelina también son opciones, y el omeprazol, si hay ulceración gastroduodenal. Si los fármacos no bastan, se considera una sonda de alimentación.', s: ['iris2026', 'libro21'], fx: {} },
  rPotasio: { date: 'IRIS 2026', x: 'Si el gato con ERC tiene el potasio bajo, IRIS propone gluconato o citrato de potasio, típicamente 1 a 2 mmol/kg al día, según el efecto. Si el bicarbonato baja de 16 mmol/L, se suplementa para mantenerlo entre 16 y 24 mmol/L. Si además hay hipopotasemia, se usa citrato de potasio.', s: ['iris2026'], fx: {} },
  rAjuste: { date: 'Capítulo 21 (De Santis y col., 2022)', x: 'En un gato con ERC no se bajan automáticamente las dosis de todos los fármacos. Se decide fármaco por fármaco, según su vía de eliminación, su vida media y su margen. Hay dos estrategias: bajar la dosis y mantener el intervalo, o mantener la dosis y alargar el intervalo. Los AINE y los aminoglucósidos exigen precaución especial. En las etapas 3 y 4, IRIS aconseja usar con cuidado los fármacos que se eliminan sobre todo por el riñón.', s: ['libro21', 'iris2026'], fx: {} },
  rAine: { date: 'Gowan y col., 2011 y 2012', x: 'En un estudio retrospectivo, 22 gatos con ERC estable (etapas 1 a 3) y artrosis recibieron meloxicam por largo tiempo, ajustado a la menor dosis eficaz: una mediana de 0,02 mg/kg al día. Su ERC no avanzó más que la de los gatos sin meloxicam. En otro estudio retrospectivo, el meloxicam a largo plazo no acortó la vida de gatos con ERC estable. Ambos estudios son retrospectivos, y algunos autores tenían vínculos con el fabricante. El libro insiste en que los AINE reducen las prostaglandinas que mantienen el flujo renal, sobre todo en el gato deshidratado.', s: ['gowan2011', 'gowan2012', 'libro21', 'libro20'], fx: {} },
  rHiper: { date: 'Vaske y col., 2016', x: 'El hipertiroidismo aumenta la filtración renal y hace perder músculo. Por eso la creatinina puede verse normal aunque haya ERC: el hipertiroidismo puede «enmascarar» la enfermedad renal. Entre 15 y 49 % de los gatos hipertiroideos tienen azotemia después del tratamiento. La revisión recomienda vigilar la función renal 6 meses después de normalizar la tiroides. También aconseja apuntar a una T4 en la mitad baja del rango, sin causar hipotiroidismo: 57 % de los gatos que quedaron hipotiroideos tuvo azotemia, frente a 30 % de los que no.', s: ['vaske'], fx: {} },
  rAnestesia: { date: 'AAHA 2024 y capítulo 16', x: 'Durante la anestesia, la AAHA propone partir con 3 a 5 mL/kg/h de fluido en el gato. En la ERC avanzada (etapas 3 y 4), recomienda corregir la deshidratación antes de anestesiar y no tratar la hipotensión con velocidades altas de fluido. El gato tolera mal los volúmenes grandes, y una cardiopatía oculta aumenta el riesgo de sobrecarga. Signos de sobrecarga: aumento de peso de más de 10 %, secreción nasal serosa, respiración más rápida y un soplo o galope nuevo. La presión arterial suele no cambiar.', s: ['aaha2024', 'libro16'], fx: {} },
  rCrisis: { date: 'IRIS 2024 para lesión renal aguda (capítulo 20)', x: 'En un gato con lesión renal aguda sobre su ERC, si hay hipovolemia, se dan bolos de cristaloide isotónico balanceado de 5 a 10 mL/kg en 1 a 2 horas. La deshidratación se corrige en 6 horas, o en 12 a 24 si hay cardiopatía. Se evitan la salina al 0,9 % y los coloides sintéticos, y la diuresis forzada no mejora el pronóstico. Se suspenden los AINE, los aminoglucósidos, los IECA y los ARA-II. Si no come por más de 48 horas, se inicia apoyo nutricional, sin restringir proteínas ni usar quelantes en la fase aguda. Si el potasio sigue sobre 6,5 mmol/L pese al tratamiento, la indicación es la diálisis.', s: ['irisaki', 'libro20'], fx: {} },
  rDiureticos: { date: 'IRIS 2024 y Monaghan 2012 (capítulo 20)', x: 'No hay evidencia de que los diuréticos, la dopamina a dosis baja o el fenoldopam mejoren el pronóstico de la lesión renal aguda. La furosemida sirve para manejar la sobrecarga de volumen y el potasio, pero nunca antes de rehidratar. En el gato se da un bolo de 1 a 2 mg/kg IV y, si responde, 0,25 a 1 mg/kg/h. La dopamina no se recomienda en el gato.', s: ['irisaki', 'monaghan', 'libro20'], fx: {} },
  rAnemia: { date: 'IRIS 2026 y página de anemia de IRIS', x: 'IRIS propone tratar la anemia del gato con ERC si el hematocrito baja de 25 % o si se mantiene entre 25 y 28 %. Se prefiere la darbepoetina, porque provoca menos anticuerpos que la epoetina. La página de anemia de IRIS da una dosis inicial de 0,45 a 1 µg/kg SC una vez por semana, y una de mantención cada 2 a 3 semanas. En un estudio, 41 % de los gatos tuvo hipertensión durante el tratamiento, así que hay que medir la presión. El hierro también importa.', s: ['iris2026', 'irisanemia'], fx: {} },
  rNuevas: { date: 'Capítulo 21', x: 'Los probióticos y las células madre mesenquimales se estudian en la ERC, pero los resultados en gatos son variables: no hay evidencia de que retrasen la progresión ni de que prolonguen la vida. En un ensayo controlado, un probiótico comercial no cambió el BUN ni la creatinina a los dos meses.', s: ['libro21'], fx: {} },
  rGenta: { date: 'IRIS (capítulo 20)', x: 'IRIS aconseja evitar los aminoglucósidos, como la gentamicina, desde la etapa 2, salvo en una infección grave sin alternativa. Si son indispensables, se da una sola dosis al día. En la azotemia, los intervalos son de 48 horas en las etapas 2 y 3 y de 72 horas en la etapa 4, con creatinina cada 1 a 2 días.', s: ['libro20'], fx: {} }
};

/* Lo que el equipo no sabe de Mora. En cada partida el juego sortea qué es verdad. */
const VERDADES = {
  edad: { n: 'La edad de Mora', vacio: 'Raúl no recuerda bien cuándo la adoptaron.', op: [['once', 0.35], ['catorce', 0.4], ['dieciseis', 0.25]] },
  hidratacion: { n: 'Si Mora está deshidratada', vacio: 'Mora bebe mucho, pero también orina mucho. A simple vista no se sabe si está deshidratada.', op: [['deshidratada', 0.55], ['hidratada', 0.45]] },
  estadio: { n: 'En qué etapa IRIS está Mora', vacio: 'Que beba más y adelgace indica que algo pasa, pero no cuánta función ha perdido el riñón. Solo la creatinina y la SDMA, medidas con Mora hidratada, lo dicen.', op: [['e2', 0.4], ['e3', 0.4], ['e4', 0.2]] },
  presion: { n: 'La presión arterial de Mora', vacio: 'Nadie le ha medido la presión, y por fuera Mora no se ve distinta.', op: [['normo', 0.45], ['hta', 0.35], ['grave', 0.2]] },
  proteinuria: { n: 'Si Mora pierde proteínas por la orina', vacio: 'Solo la UPC de una muestra de orina lo dice.', op: [['no', 0.5], ['limite', 0.25], ['si', 0.25]] },
  fosforo: { n: 'Cómo está el fósforo de Mora', vacio: 'El fósforo sube a medida que el riñón elimina menos. No se ve por fuera.', op: [['meta', 0.4], ['alto', 0.6]] },
  potasio: { n: 'Si Mora tiene el potasio bajo', vacio: 'Con tanta orina, Mora puede estar perdiendo potasio. Solo se sabe midiendo.', op: [['bajo', 0.3], ['normal', 0.7]] },
  comorb: { n: 'Qué otra enfermedad tiene Mora', vacio: 'A su edad es común tener más de una enfermedad. Las otras cambian qué fármacos sirven y cuáles dañan.', op: [['hiper', 0.33], ['cardio', 0.33], ['artrosis', 0.34]] },
  hto: { n: 'Si Mora tiene anemia', vacio: 'Las mucosas se ven algo pálidas, pero sin hemograma no se sabe.', op: [['bajo', 0.35], ['limite', 0.25], ['normal', 0.4]] },
  bolsillo: { n: 'Cuánto puede gastar la familia', vacio: 'Raúl vive de su pensión y no ha dicho cuánto puede pagar. Nadie se lo ha preguntado.', op: [['ajustado', 0.55], ['holgado', 0.45]] }
};
const RESULTADOS = {
  edad: {
    once: { t: 'Mora tiene 11 años', x: 'En la libreta de vacunas está la fecha de adopción: Mora tiene 11 años.', fx: { sab: 2 } },
    catorce: { t: 'Mora tiene 14 años', x: 'En la libreta de vacunas está la fecha de adopción: Mora tiene 14 años.', fx: { sab: 2 } },
    dieciseis: { t: 'Mora tiene 16 años', x: 'En la libreta de vacunas está la fecha de adopción: Mora tiene 16 años.', fx: { sab: 2 } }
  },
  hidratacion: {
    deshidratada: { t: 'Mora está deshidratada', x: 'Tiene las mucosas pegajosas, el pliegue de la piel vuelve lento y los ojos están algo hundidos. Así, la creatinina sale más alta de lo que es: hay que hidratarla antes de estadificar.', fx: { sab: 6 }, set: ['ve_desh'] },
    hidratada: { t: 'Mora está bien hidratada', x: 'Tiene las mucosas húmedas y el pliegue de la piel vuelve rápido. Se puede estadificar con estos exámenes.', fx: { sab: 5 } }
  },
  estadio: {
    e2: { t: 'Mora está en la etapa 2 de IRIS', x: 'Creatinina 2,3 mg/dL y SDMA 22 µg/dL, repetidas con Mora hidratada, y densidad urinaria de 1,018. Según IRIS, es una etapa 2: azotemia leve y pocos signos.', fx: { sab: 8 }, s: ['irisstage'] },
    e3: { t: 'Mora está en la etapa 3 de IRIS', x: 'Creatinina 3,6 mg/dL y SDMA 30 µg/dL, repetidas con Mora hidratada, y densidad urinaria de 1,014. Según IRIS, es una etapa 3: azotemia moderada, con pérdida de peso y menos apetito.', fx: { sab: 8 }, s: ['irisstage'] },
    e4: { t: 'Mora está en la etapa 4 de IRIS', x: 'Creatinina 5,8 mg/dL y SDMA 44 µg/dL, repetidas con Mora hidratada. Según IRIS, es una etapa 4: azotemia marcada y mayor riesgo de crisis urémica.', fx: { sab: 8 }, s: ['irisstage'] }
  },
  presion: {
    normo: { t: 'La presión de Mora es normal', x: 'Tres mediciones con Doppler, con Mora tranquila y su dueño al lado: sistólica de 135 mm Hg.', fx: { sab: 5 } },
    hta: { t: 'Mora es hipertensa', x: 'Se repitió en dos visitas: sistólica de 168 mm Hg. El fondo de ojo es normal.', fx: { sab: 6 } },
    grave: { t: 'Mora tiene hipertensión grave con daño en el ojo', x: 'Sistólica de 188 mm Hg. En el fondo de ojo hay pequeñas hemorragias en la retina: ya hay daño en un órgano.', fx: { sab: 7 }, set: ['ve_ojo'] }
  },
  proteinuria: {
    no: { t: 'Mora no es proteinúrica', x: 'UPC de 0,12 en orina tomada por cistocentesis.', fx: { sab: 5 } },
    limite: { t: 'Mora está en el límite de proteinuria', x: 'UPC de 0,3: está en el límite. Hay que repetirla y vigilar.', fx: { sab: 5 } },
    si: { t: 'Mora es proteinúrica', x: 'UPC de 0,8 en dos muestras, sin infección urinaria. Es proteinúrica según IRIS.', fx: { sab: 6 } }
  },
  fosforo: {
    meta: { t: 'El fósforo de Mora está en la meta', x: 'Fósforo de 4,2 mg/dL: dentro de la meta IRIS de su etapa.', fx: { sab: 5 } },
    alto: { t: 'El fósforo de Mora está sobre la meta', x: 'Fósforo de 6,4 mg/dL: sobre la meta IRIS de su etapa.', fx: { sab: 5 } }
  },
  potasio: {
    bajo: { t: 'Mora tiene el potasio bajo', x: 'Potasio de 3,1 mmol/L: hipopotasemia.', fx: { sab: 5 } },
    normal: { t: 'El potasio de Mora es normal', x: 'Potasio de 4,3 mmol/L.', fx: { sab: 4 } }
  },
  comorb: {
    hiper: { t: 'Mora tiene hipertiroidismo', x: 'La T4 total está alta y se palpa un nódulo en el cuello. El hipertiroidismo puede estar escondiendo parte de la enfermedad renal.', fx: { sab: 7 } },
    cardio: { t: 'Mora tiene una cardiopatía que nadie había visto', x: 'Al auscultarla con calma se oye un galope. El ecocardiograma muestra el ventrículo izquierdo engrosado. Mora tolerará mal el exceso de fluidos.', fx: { sab: 7 } },
    artrosis: { t: 'Mora tiene artrosis', x: 'Las radiografías muestran artrosis en los codos y las caderas. Por eso ya no salta a la ventana.', fx: { sab: 6 } }
  },
  hto: {
    bajo: { t: 'Mora tiene anemia', x: 'Hematocrito de 22 %, poco regenerativa.', fx: { sab: 5 } },
    limite: { t: 'Mora tiene una anemia leve', x: 'Hematocrito de 27 %.', fx: { sab: 5 } },
    normal: { t: 'Mora no tiene anemia', x: 'Hematocrito de 33 %.', fx: { sab: 4 } }
  },
  bolsillo: {
    ajustado: { t: 'La familia puede gastar poco', x: 'Raúl cuenta que vive de su pensión. Puede pagar la dieta y los controles, pero no hospitalizaciones largas. Con eso a la vista, el equipo arma un plan por etapas.', fx: { con: 5, agr: 4 } },
    holgado: { t: 'La familia puede cubrir el tratamiento', x: 'Raúl cuenta que su hija lo ayuda con los gastos de Mora y que prefieren conocer cada costo antes. Con eso a la vista, el equipo arma un plan por etapas.', fx: { con: 5, agr: 2 } }
  }
};

/* Fichas de apoyo con fuente */
const FICHAS = {
  estadificar: { t: 'Estadificar bien', x: 'IRIS estadifica con la creatinina y la SDMA, en un gato estable e hidratado y con valores repetidos. La SDMA complementa a la creatinina. Si dan etapas distintas, se usa la más alta y se repite en 2 a 4 semanas. Además, se miden la UPC y la presión.', s: ['irisstage', 'libro21'] },
  dieta: { t: 'Dieta renal', x: 'IRIS propone considerar la dieta renal desde la etapa 2, antes de que aparezca la falta de apetito, y usarla en las etapas 3 y 4. En el consenso ISFM, los gatos con dieta renal vivieron más; buena parte del efecto se atribuye a la restricción de fósforo.', s: ['iris2026', 'isfm2016'] },
  amlodipino: { t: 'Amlodipino', x: 'Bloqueador de los canales de calcio y fármaco de primera elección para la hipertensión del gato: 0,125 a 0,25 mg/kg VO cada 24 horas. Se puede doblar a 0,25 a 0,5 mg/kg. No se empieza en un gato inestable y deshidratado. Meta: sistólica bajo 160 mm Hg.', s: ['iris2026', 'libro21'] },
  telmisartan: { t: 'Telmisartán', x: 'ARA-II. Para la proteinuria, 1 mg/kg VO cada 24 horas. Para la hipertensión, 2 mg/kg VO cada 24 horas, sin pasar de esa dosis según su etiqueta. Contraindicado en el gato deshidratado. Hay que controlar la UPC, la presión, la creatinina y el potasio.', s: ['isfm2016', 'iris2026', 'libro21'] },
  benazepril: { t: 'Benazepril', x: 'IECA. Para la proteinuria del gato, 0,25 a 0,5 mg/kg VO cada 12 horas. No se recomienda solo para la hipertensión marcada, pero se puede combinar con amlodipino. Contraindicado en el gato deshidratado.', s: ['isfm2016', 'libro21'] },
  quelantes: { t: 'Quelantes de fósforo', x: 'Se mezclan con la comida y atrapan el fósforo de los alimentos. IRIS propone partir con 30 a 60 mg/kg al día, repartidos en cada comida, y ajustar. Con calcio: carbonato de calcio, que se evita si hay hipercalcemia. Sin calcio: hidróxido de aluminio, sevelámero y carbonato de lantano. Se controlan el calcio y el fósforo cada 4 a 6 semanas hasta estabilizar.', s: ['iris2026', 'libro21'] },
  fluidos: { t: 'Fluidos subcutáneos en casa', x: 'Consenso ISFM: 75 a 150 mL cada uno a tres días, sobre todo en las etapas 3 y 4, con Ringer lactato. AAHA: no más de 10 a 20 mL/kg por sitio de punción, y no usar salina al 0,9 % por esta vía. No sirven para la hipovolemia. Hay que vigilar la sobrecarga, sobre todo si hay una cardiopatía.', s: ['isfm2016', 'aaha2024', 'libro16'] },
  salina: { t: 'Salina al 0,9 %', x: 'Tiene mucho más cloro que el plasma. En volúmenes grandes produce acidosis hiperclorémica y vasoconstricción renal. La guía IRIS de lesión renal aguda aconseja evitarla, y la AAHA no la recomienda por vía subcutánea porque duele.', s: ['libro16', 'libro20'] },
  apetito: { t: 'Náuseas y apetito', x: 'Maropitant 1 mg/kg cada 24 horas: menos vómitos, sin mejor apetito ni peso en el estudio que cita IRIS. Mirtazapina 1,88 mg por gato cada 48 horas por 3 semanas: menos vómitos, más apetito y peso. También ondansetrón y capromorelina, y omeprazol si se sospecha úlcera. Si nada basta, sonda de alimentación.', s: ['iris2026', 'libro21'] },
  potasio: { t: 'Potasio oral', x: 'Gluconato o citrato de potasio, típicamente 1 a 2 mmol/kg al día, según el efecto. El citrato además alcaliniza, lo que sirve si hay acidosis.', s: ['iris2026'] },
  aine: { t: 'AINE en el gato con ERC', x: 'Los AINE reducen las prostaglandinas que mantienen el flujo renal, y el riesgo sube si el gato está deshidratado o en crisis. En estudios retrospectivos, el meloxicam a la menor dosis eficaz (mediana de 0,02 mg/kg al día) no empeoró la ERC estable. En la lesión renal aguda, IRIS aconseja suspenderlos.', s: ['gowan2011', 'gowan2012', 'libro20', 'libro21'] },
  ajuste: { t: 'Ajustar la dosis en el paciente renal', x: 'Tener ERC no obliga a bajar todas las dosis. Se revisa fármaco por fármaco: vía de eliminación, vida media y margen terapéutico. Hay dos estrategias: menos dosis con el mismo intervalo, o la misma dosis con un intervalo más largo.', s: ['libro21'] },
  metimazol: { t: 'Tratar el hipertiroidismo de un gato con ERC', x: 'Al normalizar la tiroides, la filtración baja y puede aparecer o empeorar la azotemia, lo que pasa en 15 a 49 % de los gatos. Se vigila la función renal durante 6 meses y se apunta a una T4 en la mitad baja del rango, sin hipotiroidismo. La dosis del fármaco antitiroideo va según el formulario del curso.', s: ['vaske'] },
  darbe: { t: 'Darbepoetina', x: 'IRIS propone tratar si el hematocrito baja de 25 % o se mantiene entre 25 y 28 %. Según la página de anemia de IRIS, la dosis inicial es de 0,45 a 1 µg/kg SC una vez por semana, y la de mantención, cada 2 a 3 semanas. Hay que medir la presión: en un estudio, 41 % de los gatos tuvo hipertensión durante el tratamiento.', s: ['iris2026', 'irisanemia'] },
  crisis: { t: 'La crisis urémica', x: 'Si hay hipovolemia, bolos de 5 a 10 mL/kg de cristaloide balanceado. Rehidratar en 6 horas, o en 12 a 24 si hay cardiopatía. Sin salina al 0,9 %, sin coloides y sin diuresis forzada. Suspender AINE, aminoglucósidos, IECA y ARA-II. Dar apoyo nutricional si no come por más de 48 horas.', s: ['irisaki', 'libro20'] },
  furosemida: { t: 'Furosemida en la crisis', x: 'No mejora el pronóstico de la lesión renal. Sirve para la sobrecarga de volumen y el potasio, pero nunca antes de rehidratar. En el gato: bolo de 1 a 2 mg/kg IV y, si responde, 0,25 a 1 mg/kg/h. La dopamina no se recomienda en el gato.', s: ['irisaki', 'monaghan', 'libro20'] },
  genta: { t: 'Aminoglucósidos', x: 'Son nefrotóxicos: se acumulan en el túbulo proximal. IRIS aconseja evitarlos desde la etapa 2, salvo en una infección grave sin alternativa. En ese caso, una dosis al día, con intervalos de 48 horas (etapas 2 y 3) o de 72 horas (etapa 4) y creatinina cada 1 a 2 días.', s: ['libro20'] },
  paracetamol: { t: 'Paracetamol: tóxico para gatos', x: 'Los gatos tienen poca capacidad de glucuronidación, y el paracetamol les produce metahemoglobinemia en pocas horas: mucosas café, dificultad para respirar e hinchazón de la cara y las patas. Hay signos desde 10 mg/kg.', s: ['merck'] },
  probio: { t: 'Probióticos y células madre', x: 'Tienen fundamento biológico para investigarse, pero en gatos con ERC no han demostrado que retrasen la progresión ni que prolonguen la vida.', s: ['libro21'] }
};

/* Exámenes realizados: la ficha clínica que el jugador abre con el botón «Exámenes». Valores e informes del juego.
   Rangos: tablas del gato del Manual MSD; SDMA, UPC y presión arterial según IRIS. */
const paso = (st, id) => st.path.some(p => p.node === id);
const MES = { n0: 'Mayo', n1: 'Mayo', n2: 'Junio', n3: 'Junio', m0: 'Julio', m2a: 'Septiembre', m2c: 'Septiembre', m2h: 'Septiembre', m1: 'Noviembre', k0: 'Diciembre', k1: 'Diciembre', k2: 'Diciembre', s0: 'Mayo siguiente', f0: 'Meses después' };
const mesInv = (st, k, def) => { const p = [...st.path].reverse().find(x => x.inv === k); return (p && MES[p.node]) || def; };
const RV = { e2: { cr: '2,3', sdma: '22', bun: '42', du: '1,018' }, e3: { cr: '3,6', sdma: '30', bun: '68', du: '1,014' }, e4: { cr: '5,8', sdma: '44', bun: '118', du: '1,012' } };
const EXAMENES = [
  { id: 'xCrea', t: 'Creatinina', fecha: 'Mayo · primera consulta', origen: 'valor del juego', s: ['msdbio'],
    si: st => has(st, 'solo_crea'),
    filas: st => { const d = st.ver.hidratacion === 'deshidratada'; const c = { e2: d ? '2,9' : '2,3', e3: d ? '4,3' : '3,6', e4: d ? '6,6' : '5,8' }[st.ver.estadio]; return [['Creatinina', c, 'mg/dL', '0,9–2,2']]; },
    concl: st => 'Creatinina alta. Sola, sin SDMA, sin orina y sin evaluar la hidratación, no permite asignar una etapa.' },
  { id: 'xRenal', t: 'Perfil renal', fecha: st => mesInv(st, 'estadio', 'Mayo') + (has(st, 'estadio_desh') ? ' · con Mora deshidratada' : ' · con Mora hidratada'), origen: 'valores del juego', s: ['msdbio', 'irisstage'],
    si: st => has(st, 'sabe_estadio'),
    filas: st => { const r = RV[st.ver.estadio]; return [['Creatinina', r.cr, 'mg/dL', '0,9–2,2'], ['SDMA', r.sdma, 'µg/dL', '≤ 14'], ['Urea (BUN)', r.bun, 'mg/dL', '19–34'], ['Densidad urinaria', r.du, '', '']]; },
    concl: st => ({ e2: 'Etapa 2 de IRIS.', e3: 'Etapa 3 de IRIS.', e4: 'Etapa 4 de IRIS.' })[st.ver.estadio] + ' Orina poco concentrada.' + (has(st, 'estadio_desh') ? ' Ojo: se tomó con Mora deshidratada y puede sobrestimar la etapa.' : '') },
  { id: 'xUpc', t: 'Relación proteína/creatinina en orina (UPC)', fecha: st => mesInv(st, 'proteinuria', 'Mayo'), origen: 'valor del juego', s: ['irisstage'],
    si: st => has(st, 'sabe_proteinuria'),
    filas: st => [['UPC', { no: '0,1', limite: '0,3', si: '0,8' }[st.ver.proteinuria], '', '< 0,2']],
    concl: st => ({ no: 'No proteinúrica.', limite: 'En el límite (0,2 a 0,4): repetir.', si: 'Proteinúrica (sobre 0,4).' })[st.ver.proteinuria] },
  { id: 'xPa', t: 'Presión arterial sistólica (Doppler, promedio de cinco lecturas)', fecha: st => mesInv(st, 'presion', 'Mayo'), origen: 'valor del juego', s: ['irisstage'],
    si: st => has(st, 'sabe_presion'),
    filas: st => [['Presión sistólica', { normo: '135', hta: '170', grave: '195' }[st.ver.presion], 'mm Hg', '< 140']],
    concl: st => ({ normo: 'Normotensa.', hta: 'Hipertensa (160 a 179 mm Hg).', grave: 'Hipertensión grave (180 mm Hg o más): riesgo de daño en ojo, cerebro, corazón y riñón.' })[st.ver.presion] },
  { id: 'xP', t: 'Fósforo y calcio', fecha: st => mesInv(st, 'fosforo', 'Julio'), origen: 'valores del juego', s: ['msdbio', 'iris2026'],
    si: st => has(st, 'sabe_fosforo'),
    filas: st => [['Fósforo', st.ver.fosforo === 'alto' ? '6,4' : '4,2', 'mg/dL', '3,0–6,1'], ['Calcio', '9,6', 'mg/dL', '8,7–11,7']],
    concl: st => st.ver.fosforo === 'alto' ? 'Fósforo sobre la meta de IRIS para su etapa: se indica quelante con la dieta renal.' : 'Fósforo dentro de la meta de IRIS para su etapa.' },
  { id: 'xK', t: 'Potasio', fecha: st => mesInv(st, 'potasio', 'Julio'), origen: 'valor del juego', s: ['msdbio'],
    si: st => has(st, 'sabe_potasio'),
    filas: st => [['Potasio', st.ver.potasio === 'bajo' ? '3,2' : '4,4', 'mEq/L', '3,7–6,1']],
    concl: st => st.ver.potasio === 'bajo' ? 'Hipopotasemia: se suplementa potasio oral.' : 'Potasio normal.' },
  { id: 'xHto', t: 'Hemograma', fecha: st => mesInv(st, 'hto', 'Meses después'), origen: 'valores del juego', s: ['msdhem'],
    si: st => has(st, 'sabe_hto'),
    filas: st => { const v = { bajo: ['22', '7,1', '0,1'], limite: ['27', '8,7', '0,2'], normal: ['34', '11,2', '0,3'] }[st.ver.hto]; return [['Hematocrito', v[0], '%', '30–45'], ['Hemoglobina', v[1], 'g/dL', '9,8–15,4'], ['Reticulocitos', v[2], '%', '0–0,6'], ['VCM', '44', 'fL', '39–55']]; },
    concl: st => ({ bajo: 'Anemia no regenerativa bajo 25 %: IRIS propone tratarla.', limite: 'Anemia leve, entre 25 y 28 %: se trata si se mantiene.', normal: 'Sin anemia.' })[st.ver.hto] },
  { id: 'xComorb', t: 'Hormona tiroidea (T4 total) y ecocardiograma', fecha: st => mesInv(st, 'comorb', 'Mayo'), origen: 'resultado del juego', s: [],
    si: st => has(st, 'sabe_comorb'),
    filas: st => [['T4 total', st.ver.comorb === 'hiper' ? 'alta' : 'normal', '', 'rango del laboratorio', st.ver.comorb === 'hiper' ? 'hi' : '']],
    informe: st => st.ver.comorb === 'cardio' ? 'Ecocardiograma: pared del ventrículo izquierdo engrosada, aurícula izquierda levemente agrandada, sin contraste espontáneo ni derrames.' : 'Ecocardiograma: estructura y función cardíacas dentro de lo normal.',
    concl: st => ({ hiper: 'Hipertiroidismo: al tratarlo, puede aparecer o empeorar la azotemia.', cardio: 'Cardiomiopatía oculta: cuidado con los fluidos.', artrosis: 'Tiroides y corazón normales. En el examen ortopédico, dolor en codos y caderas: artrosis.' })[st.ver.comorb] },
  { id: 'xCrisis', t: 'Bioquímica de urgencia', fecha: 'Diciembre · urgencia', origen: 'valores del juego', s: ['msdbio'],
    si: st => paso(st, 'k0'),
    filas: st => [['Creatinina', st.ver.estadio === 'e4' ? '9,8' : '7,4', 'mg/dL', '0,9–2,2'], ['Urea (BUN)', st.ver.estadio === 'e4' ? '210' : '160', 'mg/dL', '19–34'], ['Fósforo', '11,2', 'mg/dL', '3,0–6,1'], ['Potasio', st.ver.potasio === 'bajo' ? '2,9' : '5,6', 'mEq/L', '3,7–6,1'], ['Bicarbonato', '12', 'mEq/L', '17–24']],
    concl: () => 'Azotemia grave con fósforo alto y acidosis: crisis urémica sobre la enfermedad renal crónica.' },
  { id: 'xControl', t: 'Control de un año', fecha: 'Mayo siguiente', origen: 'valores del juego', s: ['msdbio', 'irisstage'],
    si: st => paso(st, 's0') && has(st, 'sabe_estadio'),
    filas: st => { const r = RV[st.ver.estadio]; const ok = st.ind.ani >= 55; const up = s => String((parseFloat(s.replace(',', '.')) * (ok ? 1.05 : 1.25)).toFixed(1)).replace('.', ','); return [['Creatinina', up(r.cr), 'mg/dL', '0,9–2,2'], ['SDMA', String(Math.round(+r.sdma * (ok ? 1.05 : 1.25))), 'µg/dL', '≤ 14'], ['Fósforo', ok ? '4,4' : '6,0', 'mg/dL', '3,0–6,1']]; },
    concl: st => st.ind.ani >= 55 ? 'Valores casi iguales a hace un año: la enfermedad avanza lento.' : 'La creatinina y la SDMA subieron: la enfermedad avanzó.' }
];

/* Cifras de la evidencia (tabla de apoyo) */
const METALES = [
  { m: 'Sobrevida mediana en las etapas 2, 3 y 4 (un estudio)', med: '1151, 778 y 103 días', pot: 'Consenso ISFM', rie: 'Sparkes 2016', s: ['isfm2016'] },
  { m: 'Sobrevida con dieta renal frente a dieta normal', med: '633 frente a 264 días', pot: 'Consenso ISFM', rie: 'Sparkes 2016', s: ['isfm2016'] },
  { m: 'Meta de fósforo, etapas 2, 3 y 4', med: 'Bajo 4,5; 5,0 y 6,0 mg/dL', pot: '2026', rie: 'IRIS', s: ['iris2026'] },
  { m: 'Azotemia tras tratar el hipertiroidismo', med: '15 a 49 % de los gatos', pot: 'Revisión', rie: 'Vaske 2016', s: ['vaske'] },
  { m: 'Hipertensión durante la darbepoetina', med: '41 % de los gatos', pot: 'Estudio de 25 gatos', rie: 'IRIS, anemia', s: ['irisanemia'] },
  { m: 'Dosis de meloxicam en ERC estable', med: 'Mediana 0,02 mg/kg/día', pot: 'Retrospectivo, 22 gatos', rie: 'Gowan 2011', s: ['gowan2011'] }
];

const PEOPLE = {
  narr: { n: 'Narrador', r: '' },
  tu: { n: 'Tú', r: 'Médico/a veterinario/a de la clínica (cargo que elige el jugador)' },
  rau: { n: 'Raúl Contreras', r: 'Tutor de Mora, profesor jubilado' },
  ant: { n: 'Antonia', r: 'Nieta de Raúl, 16 años' },
  car: { n: 'Dra. Carolina Fuentes', r: 'Médica veterinaria internista, hace las interconsultas de la clínica' },
  ign: { n: 'Dr. Ignacio Rojas', r: 'Médico veterinario de la urgencia 24 horas' },
  jav: { n: 'Javiera Muñoz', r: 'Técnica en enfermería veterinaria (TENS) de hospitalización' },
  ele: { n: 'Dra. Elena Morales', r: 'Directora médica de la clínica' }
};

/* Ayudas de lectura del caso */
const S_ = () => { try { return typeof st !== 'undefined' ? st : null; } catch (e) { return null; } };
const vivo = st => !has(st, 'muerte') && !has(st, 'eutanasia');
const avanzada = st => st.ver.estadio !== 'e2';
const EDAD = { once: '11', catorce: '14', dieciseis: '16' };
/* Riesgo de crisis urémica en la fase 2 (regla del juego, inspirada en IRIS y el capítulo 21) */
function puntosCrisis(st) {
  let p = { e2: 0, e3: 1, e4: 2 }[st.ver.estadio];
  if (has(st, 'raas_desh')) p += 3;
  if (has(st, 'amlo_desh')) p += 2;
  if (has(st, 'aine_full')) p += 3;
  if (has(st, 'genta')) p += 3;
  if (has(st, 'hipo_iatro')) p += 2;
  if (st.ver.hidratacion === 'deshidratada' && avanzada(st) && !has(st, 'hidrata') && !has(st, 'fluidos_casa') && !has(st, 'sonda')) p += 2;
  if (has(st, 'sin_control')) p += 1;
  if (has(st, 'sin_apetito')) p += 1;
  if (has(st, 'dieta_renal')) p -= 1;
  if (has(st, 'control_4s')) p -= 1;
  return p;
}
const crisis = st => puntosCrisis(st) >= 3;

/* fase 1: las señales · fase 2: los meses · fase 3: la crisis (o un año estable) · fase 4: el tiempo */
const NODES = [
  /* ---------- Fase 1 · Las señales ---------- */
  { id: 'n0', fase: 1, date: 'Mayo · consulta', place: 'consulta', vista: 'pixel', real: ['rSobrevida'],
    lines: [
      { w: 'rau', get x() { const s = S_(); return 'Mora bebe agua todo el día y la caja de arena está siempre mojada. Y la veo más flaca' + (s && s.ver.comorb === 'hiper' ? ', aunque come como nunca.' : '.'); } },
      { w: 'narr', get x() { const s = S_(); return 'Mora es una gata mestiza, esterilizada, de pelo largo y 3,4 kilos. Hace un año pesaba 4,1, según la ficha. Raúl calcula que tiene ' + (s && s.ver.edad === 'once' ? 'unos diez u once' : 'unos catorce o quince') + ' años.'; } },
      { w: 'jav', x: '¿Le saco sangre ahora o esperamos a que coma?' }
    ],
    ask: 'Mora bebe y orina más, y bajó de peso. ¿Qué hace el equipo?',
    opts: [
      { t: 'Hacer un examen físico completo que incluya la hidratación, pedir creatinina, SDMA, urianálisis con densidad y UPC, y medir la presión', fx: { sab: 4, agr: -3, con: 3 }, inv: 'hidratacion', set: ['pide_todo', 'pide_pa'] },
      { t: 'Pedir solo creatinina, para ver si es el riñón', fx: { sab: 1, agr: -1 }, set: ['solo_crea'] },
      { t: 'Cambiar a comida para gatos mayores y volver en seis meses', fx: { sab: -5, agr: 2 }, set: ['sin_control'] },
      { t: 'Dar un probiótico renal mientras tanto, «para proteger el riñón»', fx: { eco: -4, agr: -2 }, set: ['probio'], ficha: 'probio' },
      { nivel: 'terreno', t: 'Pedirle a tu supervisor/a que revise contigo la hidratación antes de pedir exámenes', fx: { coo: 5, sab: 2 }, inv: 'hidratacion', set: ['pide_todo'] },
      { nivel: 'fisc', t: 'Pesar y examinar con calma, preguntar desde cuándo bebe más y revisar la libreta de vacunas', fx: { sab: 4, con: 3 }, inv: 'edad', set: ['pide_todo', 'pide_pa'] },
      { nivel: 'reg', t: 'Hacer el examen completo y, por su edad, sumar la T4 total a los exámenes', fx: { sab: 5, agr: -3 }, inv: 'comorb', set: ['pide_todo', 'pide_pa'] },
      { nivel: 'nac', t: 'Ofrecer un control de gatos mayores con sangre, orina y presión a precio fijo', fx: { agr: 3, con: 3, coo: 2, sab: 2 }, set: ['pide_todo', 'pide_pa', 'programa_senior'] }
    ] },

  { id: 'n1', fase: 1, date: 'Mayo · los resultados', place: 'laboratorio', vista: 'escena', real: ['rEstadios', 'rSub'],
    lines: [
      { w: 'car', get x() { const s = S_(); if (s && has(s, 've_desh')) return 'La creatinina salió alta, pero Mora llegó deshidratada. Con estos valores no la puedo estadificar todavía.'; if (s && has(s, 'solo_crea')) return 'Una creatinina sola no basta. Necesito la SDMA, la orina y la presión, y saber si estaba hidratada.'; return 'La creatinina y la SDMA salieron altas. Antes de poner una etapa, quiero saber cómo estaba de hidratada.'; } },
      { w: 'rau', x: '¿Es grave? Mi señora tenía a Mora desde cachorra. No me la quiero perder.' }
    ],
    ask: '¿Cómo estadifica el equipo a Mora?',
    opts: [
      { si: st => !has(st, 'sabe_estadio'), t: 'Hidratarla primero y repetir creatinina y SDMA en 2 a 4 semanas, con orina y presión', fx: st => ({ sab: 3, agr: -3, eco: 3, ani: st.ver.hidratacion === 'deshidratada' ? 4 : 0 }), inv: 'estadio', set: ['hidrata', 'estadio_bien'] },
      { si: st => !has(st, 'sabe_estadio'), t: 'Poner la etapa hoy con la creatinina que hay', fx: st => (st.ver.hidratacion === 'deshidratada' ? { sab: -3, eco: -3 } : { sab: 2 }), inv: 'estadio', set: st => (st.ver.hidratacion === 'deshidratada' ? ['estadio_desh'] : []) },
      { t: 'Medir la presión con Doppler, con Mora tranquila, y repetir la medición', fx: { sab: 2, per: -1 }, inv: 'presion' },
      { t: 'Pedir la UPC en orina tomada por cistocentesis', fx: { sab: 2, agr: -1 }, inv: 'proteinuria' },
      { t: 'Conversar con Raúl sobre cuánto puede gastar y armar los exámenes por etapas', fx: { con: 4, agr: 2 }, inv: 'bolsillo' },
      { t: 'Presentar el caso de Mora en la reunión clínica del equipo', fx: { coo: 8, sab: 1 }, set: ['mesa'] },
      { nivel: 'reg', t: 'Pedir ecocardiograma y T4 antes de decidir nada, porque ambos cambian el plan', fx: { sab: 4, agr: -4 }, inv: 'comorb' }
    ] },

  { id: 'n2', fase: 1, date: 'Junio · el primer plan', place: 'consulta', vista: 'mapa', real: ['rRaas', 'rHta', 'rProt'],
    lines: [
      { w: 'car', get x() { const s = S_(); if (!s || !has(s, 'sabe_estadio')) return 'Sin etapa, tratamos a ciegas. Si decidimos ahora, que sea con cuidado.'; const E = { e2: 'una etapa 2', e3: 'una etapa 3', e4: 'una etapa 4' }[s.ver.estadio]; return 'Mora está en ' + E + (has(s, 'estadio_desh') ? ', aunque la estadificamos deshidratada y puede ser menor.' : '.') + ' Ahora hay que decidir qué tratamos primero.'; } },
      { w: 'rau', x: 'Le cuesta tomar pastillas. Si son muchas, no sé si voy a poder.' }
    ],
    ask: '¿Con qué parte el tratamiento de Mora?',
    opts: [
      { t: 'Indicar dieta renal, introducida poco a poco, con agua fresca en varias fuentes y alimento húmedo', fx: { ani: 5, eco: 4, agr: -2 }, set: ['dieta_renal'], ficha: 'dieta' },
      { si: st => has(st, 'sabe_presion') && st.ver.presion !== 'normo', t: 'Empezar amlodipino 0,125 a 0,25 mg/kg VO cada 24 horas, ya con Mora hidratada', fx: st => (st.ver.hidratacion === 'deshidratada' && !has(st, 'hidrata') ? { eco: -3, ani: -3 } : { ani: 6, eco: 6 }), set: st => ['amlo'].concat(st.ver.hidratacion === 'deshidratada' && !has(st, 'hidrata') ? ['amlo_desh'] : []), ficha: 'amlodipino' },
      { si: st => has(st, 'sabe_proteinuria') && st.ver.proteinuria === 'si', t: 'Empezar telmisartán 1 mg/kg VO cada 24 horas por la proteinuria', fx: st => (st.ver.hidratacion === 'deshidratada' && !has(st, 'hidrata') ? { eco: -5, ani: -4 } : { ani: 4, eco: 6 }), set: st => ['raas'].concat(st.ver.hidratacion === 'deshidratada' && !has(st, 'hidrata') ? ['raas_desh'] : []), ficha: 'telmisartan' },
      { t: 'Dar benazepril «para proteger el riñón», aunque no sepamos si pierde proteínas', fx: st => (!has(st, 'sabe_proteinuria') || st.ver.proteinuria !== 'si' ? { eco: -4 } : { eco: 3, ani: 2 }), set: st => ['raas'].concat(st.ver.hidratacion === 'deshidratada' && !has(st, 'hidrata') ? ['raas_desh'] : []), ficha: 'benazepril' },
      { t: 'Empezar todo de una vez: dieta, amlodipino, telmisartán, quelante y potasio', fx: st => ({ per: -6, con: -4, agr: -5, eco: has(st, 'sabe_estadio') ? -2 : -5 }), set: st => ['dieta_renal', 'amlo', 'raas', 'polifarmacia'].concat(st.ver.hidratacion === 'deshidratada' && !has(st, 'hidrata') ? ['raas_desh', 'amlo_desh'] : []) },
      { t: 'Esperar al próximo control para decidir', fx: { sab: -2, ani: -3 }, set: ['sin_control'] },
      { nivel: 'reg', t: 'Armar un plan por prioridades: dieta hoy; presión y proteinuria cuando esté hidratada; revisar en 4 semanas', fx: { ani: 5, eco: 7, coo: 3 }, set: ['dieta_renal', 'control_4s', 'plan_prioridad'] },
      { nivel: 'nac', t: 'Dejar escrita una pauta de la clínica para gatos con ERC: estadificar hidratado, medir presión y UPC, revisar cada fármaco', fx: { coo: 7, eco: 4, sab: 2 }, set: ['protocolo', 'dieta_renal'] }
    ] },

  { id: 'n3', fase: 1, date: 'Junio · en casa', place: 'casa', vista: 'pixel', real: ['rFluidosSC'],
    lines: [
      { w: 'ant', x: 'Mi tata me pidió que le ayude con Mora. ¿Qué tenemos que hacer en la casa?' },
      { w: 'rau', get x() { const s = S_(); return s && avanzada(s) ? 'La doctora habló de ponerle sueros bajo la piel. A mí me tiembla la mano.' : 'Come de a poco la comida nueva. ¿Basta con eso?'; } }
    ],
    ask: '¿Qué le enseña el equipo a la familia?',
    opts: [
      { si: st => avanzada(st), t: 'Enseñar a poner fluidos subcutáneos en casa (Ringer lactato, 75 a 150 mL cada uno a tres días) y a reconocer si son demasiados', fx: st => ({ ani: 5, con: 3, agr: -2, eco: 4, per: st.ver.comorb === 'cardio' && !has(st, 'sabe_comorb') ? -1 : 1 }), set: ['fluidos_casa'], ficha: 'fluidos' },
      { t: 'Ofrecer agua fresca en varias fuentes y alimento húmedo, y pesarla cada semana', fx: { ani: 3, con: 3, sab: 2 }, set: ['agua_humedo', 'peso_casa'] },
      { si: st => avanzada(st), t: 'Poner fluidos subcutáneos con suero fisiológico al 0,9 %, que es lo que hay en la farmacia', fx: { eco: -4, per: -4 }, set: ['fluidos_casa', 'salina_sc'], ficha: 'salina' },
      { t: 'Darle a Raúl una hoja con los signos de alarma: deja de comer, vomita o está decaída', fx: { con: 4, per: 2 }, set: ['alarma'] },
      { t: 'No indicar nada especial: «si pasa algo, nos llaman»', fx: { con: -3 } },
      { nivel: 'terreno', t: 'Practicar con Antonia cómo poner los fluidos, paso a paso, hasta que le salga sola', fx: { con: 6, coo: 2 }, set: ['fluidos_casa', 'apoyo_casa'] },
      { nivel: 'fisc', t: 'Agendar un control en 4 semanas con fósforo, potasio y presión', fx: { sab: 3, coo: 3 }, set: ['control_4s'] }
    ] },

  /* ---------- Fase 2 · Los meses ---------- */
  { id: 'm0', fase: 2, date: 'Julio · control a las 4 semanas', place: 'laboratorio', vista: 'escena', real: ['rFosforo', 'rPotasio'],
    lines: [
      { w: 'car', x: 'Hoy toca ver si la dieta bastó para el fósforo y cómo van el potasio y la presión.' },
      { w: 'rau', get x() { const s = S_(); return s && has(s, 'salina_sc') ? 'Le cuesta mucho cuando le ponemos el suero: llora y se esconde.' : 'Come mejor que antes, aunque no todo.'; } }
    ],
    ask: '¿Qué controla y ajusta el equipo?',
    opts: [
      { si: st => !has(st, 'sabe_estadio'), t: 'Repetir creatinina y SDMA con Mora hidratada para ponerle por fin una etapa', fx: { sab: 3, agr: -2 }, inv: 'estadio', set: ['estadio_bien'] },
      { si: st => !has(st, 'sabe_fosforo'), t: 'Medir fósforo y calcio', fx: { sab: 2, agr: -1 }, inv: 'fosforo' },
      { si: st => !has(st, 'sabe_potasio'), t: 'Medir el potasio', fx: { sab: 2, agr: -1 }, inv: 'potasio' },
      { si: st => !has(st, 'sabe_presion'), t: 'Medir la presión, que nadie ha medido', fx: { sab: 2 }, inv: 'presion' },
      { si: st => has(st, 'sabe_fosforo') && st.ver.fosforo === 'alto', t: 'Sumar un quelante de fósforo: 30 a 60 mg/kg al día, repartido en cada comida', fx: { ani: 5, eco: 6, agr: -2 }, set: ['quelante'], ficha: 'quelantes' },
      { si: st => has(st, 'sabe_potasio') && st.ver.potasio === 'bajo', t: 'Dar gluconato de potasio oral, 1 a 2 mmol/kg al día, según el efecto', fx: { ani: 5, eco: 5, per: 2 }, set: ['k_sup'], ficha: 'potasio' },
      { si: st => has(st, 'sabe_presion') && st.ver.presion !== 'normo' && !has(st, 'amlo'), t: 'Empezar amlodipino 0,125 a 0,25 mg/kg cada 24 horas', fx: { ani: 6, eco: 6 }, set: ['amlo'], ficha: 'amlodipino' },
      { si: st => has(st, 'salina_sc'), t: 'Cambiar el suero al 0,9 % por Ringer lactato y revisar cómo lo ponen', fx: { eco: 5, per: 4, con: 3 }, set: ['corrige_sc'] },
      { si: st => has(st, 'sabe_proteinuria') && st.ver.proteinuria === 'si' && !has(st, 'raas') && !(st.ver.hidratacion === 'deshidratada' && !has(st, 'hidrata')), t: 'Empezar telmisartán 1 mg/kg cada 24 horas, ahora que está hidratada', fx: { ani: 4, eco: 6 }, set: ['raas'], ficha: 'telmisartan' },
      { t: 'Bajar todas las dosis a la mitad, porque es una gata renal', fx: { eco: -5, ani: -2 }, set: ['baja_todo'], ficha: 'ajuste' },
      { t: 'Saltarse el control, porque se ve bien', fx: { sab: -4, agr: 2 }, set: ['sin_control'] },
      { mesa: 'mesa', t: 'Seguir la pauta que acordó el equipo en la reunión clínica', fx: st => has(st, 'mesa_dosis') ? { eco: 6, coo: 4 } : { coo: 3 }, set: ['control_4s'] }
    ] },

  { id: 'm2a', fase: 2, date: 'Septiembre · Mora ya no salta', place: 'consulta', vista: 'pixel', real: ['rAine'], solo: st => st.ver.comorb === 'artrosis',
    lines: [
      { w: 'ant', x: 'Mora ya no sube a la ventana y baja la escalera como un robot. Creo que le duele algo.' },
      { w: 'car', get x() { const s = S_(); return s && has(s, 'sabe_comorb') ? 'La artrosis de Mora le duele. El problema es qué analgésico usar con sus riñones.' : 'Puede ser dolor articular. Hay que examinarla y después pensar qué le podemos dar con sus riñones.'; } }
    ],
    ask: 'Mora tiene dolor articular y ERC. ¿Qué indica el equipo?',
    opts: [
      { si: st => !has(st, 'sabe_comorb'), t: 'Examinar las articulaciones y tomar radiografías', fx: { sab: 3, agr: -2 }, inv: 'comorb' },
      { t: 'Dar meloxicam a la menor dosis eficaz, solo con Mora estable e hidratada, y pedir creatinina a las 2 semanas', fx: st => (st.ver.hidratacion === 'deshidratada' && !has(st, 'hidrata') && !has(st, 'fluidos_casa') ? { per: 5, eco: -3, ani: -3 } : { per: 8, eco: 4 }), set: st => ['aine_bajo'].concat(st.ver.hidratacion === 'deshidratada' && !has(st, 'hidrata') && !has(st, 'fluidos_casa') ? ['aine_full'] : []), ficha: 'aine' },
      { t: 'Dar meloxicam a la dosis de etiqueta, todos los días y sin controles', fx: { per: 6, eco: -7 }, set: ['aine_full'], ficha: 'aine' },
      { t: 'No dar ningún analgésico: con los riñones así, mejor no arriesgar', fx: { per: -8, con: -2 } },
      { t: 'Poner rampas, una caja de arena de borde bajo y una cama con calor', fx: { per: 4, con: 3 }, set: ['ambiente'] },
      { t: 'Dar paracetamol, que es suave para el riñón', fx: { eco: -10, ani: -12, per: -5 }, set: ['paracetamol'], ficha: 'paracetamol' },
      { nivel: 'reg', t: 'Armar un plan multimodal: cambios en la casa, meloxicam a la menor dosis eficaz con controles y revaluar el dolor cada mes', fx: st => (st.ver.hidratacion === 'deshidratada' && !has(st, 'hidrata') && !has(st, 'fluidos_casa') ? { per: 7, eco: 1 } : { per: 10, eco: 6, coo: 2 }), set: ['aine_bajo', 'ambiente'], ficha: 'aine' }
    ] },

  { id: 'm2c', fase: 2, date: 'Septiembre · una limpieza dental', place: 'pabellon', vista: 'escena', real: ['rAnestesia'], solo: st => st.ver.comorb === 'cardio',
    lines: [
      { w: 'ign', get x() { const s = S_(); return s && has(s, 'sabe_comorb') ? 'Mora tiene la boca muy mal y hay que anestesiarla. Ojo, que tiene el ventrículo engrosado.' : 'Mora tiene sarro y dos piezas sueltas. La pongo en la tabla para el jueves.'; } },
      { w: 'jav', x: '¿A qué velocidad dejo el suero durante la anestesia?' }
    ],
    ask: 'Mora va a anestesia para una limpieza dental. ¿Cómo maneja el equipo los fluidos?',
    opts: [
      { si: st => !has(st, 'sabe_comorb'), t: 'Auscultarla con calma antes de la anestesia y, si hay galope, ecocardiograma', fx: { sab: 3, agr: -2 }, inv: 'comorb' },
      { t: 'Corregir antes la deshidratación y, durante la anestesia, 3 a 5 mL/kg/h, vigilando la respiración', fx: { ani: 5, eco: 6 }, set: ['anestesia_bien'] },
      { t: 'Dejar el suero a 10 mL/kg/h todo el procedimiento, para proteger el riñón', fx: { eco: -5 }, set: ['fluidos_altos'] },
      { t: 'Si baja la presión en la anestesia, subir el suero al máximo', fx: { eco: -4 }, set: ['fluidos_altos'] },
      { t: 'Postergar la limpieza: el dolor dental puede esperar', fx: { per: -6, ani: -2 } },
      { nivel: 'reg', t: 'Pedir ecocardiograma antes, anestesiar con fluidos a 3 mL/kg/h y pesarla antes y después', fx: { ani: 6, eco: 7, sab: 3, agr: -3 }, set: ['anestesia_bien'], inv: 'comorb' }
    ] },

  { id: 'm2h', fase: 2, date: 'Septiembre · sigue adelgazando', place: 'consulta', vista: 'escena', real: ['rHiper'], solo: st => st.ver.comorb === 'hiper',
    lines: [
      { w: 'rau', x: 'Come el doble y sigue bajando de peso. Y de noche está inquieta: maúlla por toda la casa.' },
      { w: 'car', get x() { const s = S_(); return s && has(s, 'sabe_comorb') ? 'La T4 está alta. Tratar la tiroides es necesario, pero puede destapar más enfermedad renal.' : 'A su edad, con hambre y bajando de peso, hay que pensar en la tiroides.'; } }
    ],
    ask: '¿Cómo trata el equipo el hipertiroidismo de una gata con ERC?',
    opts: [
      { si: st => !has(st, 'sabe_comorb'), t: 'Medir la T4 total y palpar el cuello', fx: { sab: 3, agr: -1 }, inv: 'comorb' },
      { t: 'Dar un antitiroideo según el formulario, buscando una T4 en la mitad baja del rango, con creatinina y T4 cada pocas semanas', fx: { ani: 4, eco: 6, per: 3 }, set: ['metimazol', 'control_renal_hiper'], ficha: 'metimazol' },
      { t: 'Dar un antitiroideo a dosis alta para bajar la T4 lo más posible', fx: { eco: -5 }, set: ['metimazol', 'hipo_iatro'], ficha: 'metimazol' },
      { t: 'No tratar la tiroides para no empeorar el riñón', fx: { ani: -6, per: -4 }, set: ['sin_tiroides'] },
      { t: 'Tratar la tiroides y dejar de controlar los riñones, porque ya sabemos lo que tiene', fx: { eco: -2, sab: -3 }, set: ['metimazol', 'hipo_iatro'] },
      { nivel: 'reg', t: 'Dar un antitiroideo según el formulario, con controles renales durante 6 meses, antes de pensar en un tratamiento definitivo', fx: { ani: 5, eco: 7, sab: 3 }, set: ['metimazol', 'control_renal_hiper'], ficha: 'metimazol' }
    ] },

  { id: 'm1', fase: 2, date: 'Noviembre · deja de comer', place: 'casa', vista: 'pixel', real: ['rApetito'],
    lines: [
      { w: 'ant', x: 'Mora huele la comida y se va. Ayer vomitó dos veces y se pasa el día echada.' },
      { w: 'rau', x: 'Le di atún para que comiera algo. ¿Hice mal?' }
    ],
    ask: 'Mora tiene náuseas y no come. ¿Qué indica el equipo?',
    opts: [
      { t: 'Revisar primero lo que puede causarlo (deshidratación, potasio, anemia) y luego dar maropitant 1 mg/kg cada 24 horas', fx: { per: 5, eco: 5, sab: 2 }, inv: 'hto', set: ['antiemetico'], ficha: 'apetito' },
      { t: 'Dar mirtazapina 1,88 mg por gato cada 48 horas, por 3 semanas', fx: { per: 7, eco: 6, ani: 3 }, set: ['mirta'], ficha: 'apetito' },
      { t: 'Esperar, porque los gatos mayores comen menos', fx: { per: -6, ani: -5 }, set: ['sin_apetito'] },
      { t: 'Dejar que coma lo que quiera, aunque no sea dieta renal: lo importante es que coma', fx: { per: 3, con: 3, eco: -1 } },
      { si: st => avanzada(st), t: 'Proponer una sonda de esofagostomía para alimentarla e hidratarla', fx: { ani: 6, per: 2, agr: -5, con: -1 }, set: ['sonda'] },
      { nivel: 'fisc', t: 'Llamar a Raúl en 48 horas para saber si comió, y verla si no', fx: { con: 4, coo: 3 }, set: ['seguimiento'] },
      { nivel: 'nac', t: 'Instalar llamadas de seguimiento a los gatos con ERC después de cada cambio de tratamiento', fx: { coo: 6, con: 3 }, set: ['seguimiento'] }
    ] },

  /* ---------- Fase 3 · La crisis ---------- */
  { id: 'k0', fase: 3, date: 'Diciembre · una tarde de calor', place: 'urgencia', vista: 'escena', real: ['rCrisis', 'rDiureticos'], solo: st => has(st, 'crisis'),
    entry: st => (has(st, 'alarma') || has(st, 'seguimiento') ? {} : { ani: -6 }),
    lines: [
      { w: 'ign', get x() { const s = S_(); return s && (has(s, 'alarma') || has(s, 'seguimiento')) ? 'Raúl la trajo apenas dejó de comer, como le dijeron. Está deshidratada y con aliento a orina.' : 'Lleva cuatro días sin comer. Está muy deshidratada, fría, con úlceras en la boca y aliento a orina.'; } },
      { w: 'jav', x: 'La creatinina subió mucho desde el último control. ¿Qué le pongo primero?' }
    ],
    ask: 'Mora llega en crisis urémica. ¿Qué hace primero el equipo de urgencia?',
    opts: [
      { t: 'Dar cristaloide balanceado en bolos de 5 a 10 mL/kg si hay hipovolemia, rehidratar en 6 horas y suspender los fármacos que dañan el riñón', fx: { ani: 9, eco: 7 }, set: ['crisis_fluidos', 'suspende_nefro'], ficha: 'crisis' },
      { si: st => st.ver.comorb === 'cardio', t: 'Rehidratar más lento, en 12 a 24 horas, por su cardiopatía, y controlar peso y respiración cada pocas horas', fx: st => (has(st, 'sabe_comorb') ? { ani: 9, eco: 8, sab: 2 } : { ani: 6, eco: 4 }), set: ['crisis_fluidos', 'suspende_nefro', 'lento'], ficha: 'crisis' },
      { t: 'Poner suero fisiológico al 0,9 % a goteo alto para «lavar» el riñón', fx: { eco: -7 }, set: ['diuresis_forzada'], ficha: 'salina' },
      { t: 'Dar furosemida y dopamina para que orine, antes de rehidratar', fx: { eco: -8, ani: -6 }, set: ['furo_antes'], ficha: 'furosemida' },
      { t: 'Dar maropitant y analgesia para las úlceras de la boca, además de los fluidos', fx: { per: 7, eco: 4 }, set: ['antiemetico', 'crisis_fluidos'] },
      { t: 'Seguir con el meloxicam y el telmisartán para no cortar el tratamiento', fx: { eco: -8, ani: -6 }, set: ['sigue_nefro'] },
      { nivel: 'terreno', t: 'Pedir al médico/a de turno que te supervise y anotar el peso al llegar', fx: { coo: 5, sab: 2 } },
      { mesa: 'mesa', t: 'Seguir lo que acordó el equipo en la reunión clínica', fx: st => has(st, 'mesa_crisis') ? { ani: 7, eco: 6, coo: 4 } : { coo: 3 }, set: ['crisis_fluidos'] }
    ] },

  { id: 'k1', fase: 3, date: 'Diciembre · sala de conversación', place: 'sala', vista: 'escena', real: ['rSobrevida'], solo: st => has(st, 'crisis') && vivo(st),
    lines: [
      { w: 'rau', x: 'Dígame la verdad. ¿Se va a recuperar? No quiero que sufra, pero tampoco quiero rendirme si hay una chance.' },
      { w: 'ant', x: '¿Cuánto va a costar todo esto? Mi tata no me deja ver la cuenta.' }
    ],
    ask: '¿Qué le propone el equipo a la familia?',
    opts: [
      { t: 'Explicar qué es una crisis sobre una ERC, qué se puede recuperar y qué no, sin decidir por ellos', fx: { con: 6, sab: 2 }, set: ['pronostico'] },
      { t: 'Tratar 72 horas y volver a evaluar juntos, con un presupuesto por etapas', fx: { con: 5 }, inv: 'bolsillo', set: ['prueba72'] },
      { t: 'Recomendar la eutanasia ahora, explicada con calma', fx: st => ({ per: 3, con: has(st, 'pronostico') ? 2 : -3 }), set: ['eutanasia'] },
      { t: 'Hospitalizar el tiempo que haga falta, sin hablar todavía de costos', fx: { agr: -8, con: -2 }, set: ['sin_presupuesto'] },
      { nivel: 'reg', t: 'Proponer derivar a un centro con diálisis si el potasio no baja', fx: { agr: -8, coo: 3, sab: 1 }, set: ['deriva'] },
      { nivel: 'fisc', t: 'Explicar las opciones y dejar que Raúl y Antonia lo conversen a solas', fx: { con: 4 }, set: ['pronostico'] }
    ] },

  { id: 'k2', fase: 3, date: 'Diciembre · 72 horas después', place: 'hosp', vista: 'pixel', real: [], solo: st => has(st, 'crisis') && vivo(st),
    entry: st => { const e = evolucionCrisis(st); st.flags.push('evol_' + e); return e === 'mejora' ? { ani: 8, per: 5 } : e === 'parcial' ? { ani: 2 } : { ani: -10, per: -8 }; },
    lines: [
      { w: 'jav', get x() { const s = S_(); if (!s) return ''; const e = evolucionCrisis(s); return e === 'mejora' ? 'Mora comió sola esta mañana y la creatinina bajó bastante.' : e === 'parcial' ? 'Come un poco si se lo ofrezco con la mano. La creatinina bajó, pero no tanto.' : 'No come nada, sigue vomitando y la creatinina no baja.'; } },
      { w: 'rau', x: '¿Y ahora? ¿Se puede ir a la casa?' }
    ],
    ask: '¿Qué decide el equipo con la familia a las 72 horas?',
    opts: [
      { t: 'Dar el alta con un plan escrito (fluidos SC, dieta, antiemético y controles) y retomar con cuidado los fármacos suspendidos', fx: { con: 5, agr: 3, coo: 3 }, set: ['alta'] },
      { si: st => !has(st, 'sonda'), t: 'Poner una sonda de esofagostomía y dar el alta con ella', fx: { ani: 5, agr: -5, con: 2 }, set: ['alta', 'sonda'] },
      { t: 'Mantenerla hospitalizada tres días más', fx: st => (has(st, 'evol_no') ? { agr: -8, per: -6 } : { agr: -6, ani: 3 }), set: ['mas_hosp'] },
      { si: st => has(st, 'evol_no') || has(st, 'evol_parcial'), t: 'Optar por la eutanasia humanitaria: Mora no se recupera y sufre', fx: { per: 6, con: 2 }, set: ['eutanasia'] },
      { t: 'Dar el alta y retomar de inmediato todos los fármacos de antes', fx: { eco: -5, con: 2 }, set: ['alta', 'retoma_todo'] },
      { nivel: 'nac', t: 'Revisar con la familia la cuenta y ofrecer un plan de pago', fx: { con: 4, agr: 6 }, set: ['alta'] }
    ] },

  /* ---------- Fase 3 · Sin crisis: un año estable ---------- */
  { id: 's0', fase: 3, date: 'Mayo siguiente · un año después', place: 'consulta', vista: 'pixel', real: ['rAjuste'], solo: st => !has(st, 'crisis'),
    lines: [
      { w: 'rau', x: 'Ya pasó un año. Mora come su dieta y Antonia le pone los fluidos mejor que yo.' },
      { w: 'car', x: 'La ERC sigue avanzando, aunque sea lento. Hay que revisar si todo lo que toma sigue teniendo sentido.' }
    ],
    ask: '¿Qué hace el equipo en el control anual?',
    opts: [
      { t: 'Repetir creatinina, SDMA, UPC, fósforo, potasio, presión y hemograma', fx: { sab: 5, agr: -3 }, inv: 'hto', set: ['control_anual'] },
      { t: 'Revisar fármaco por fármaco si sigue siendo necesario y si la dosis está bien para sus riñones', fx: { eco: 6, coo: 2 }, set: ['revisa_dosis'], ficha: 'ajuste' },
      { t: 'Solo vacunarla: si está bien, no hay que buscar problemas', fx: { sab: -4, agr: 2 } },
      { t: 'Agregar un probiótico y vitaminas «por si acaso»', fx: { eco: -3, agr: -2 }, set: ['probio'], ficha: 'probio' },
      { nivel: 'nac', t: 'Revisar cuántos gatos con ERC de la clínica tienen su presión medida en el último año y llamar a los que faltan', fx: { coo: 6, sab: 3 }, set: ['programa_senior'] }
    ] },

  /* ---------- Fase 4 · El tiempo ---------- */
  { id: 'f0', fase: 4, date: 'Meses después · las encías pálidas', place: 'consulta', vista: 'escena', real: ['rAnemia'], solo: st => vivo(st) && (avanzada(st) || has(st, 'crisis')),
    lines: [
      { w: 'ant', x: 'Mora tiene las encías como blancas y duerme todo el día.' },
      { w: 'car', get x() { const s = S_(); return s && has(s, 'sabe_hto') ? 'Ya conocemos su hematocrito. La pregunta es si tratarla y cómo.' : 'Puede ser la anemia de la ERC. Necesito un hemograma antes de decidir.'; } }
    ],
    ask: '¿Qué hace el equipo con la posible anemia de Mora?',
    opts: [
      { si: st => !has(st, 'sabe_hto'), t: 'Pedir un hemograma con hematocrito y revisar el hierro', fx: { sab: 3, agr: -2 }, inv: 'hto' },
      { si: st => has(st, 'sabe_hto') && st.ver.hto !== 'normal', t: 'Dar darbepoetina 0,45 a 1 µg/kg SC una vez por semana, controlando la presión y el hierro', fx: { ani: 7, per: 5, eco: 6, agr: -4 }, set: ['darbe'], ficha: 'darbe' },
      { si: st => has(st, 'sabe_hto') && st.ver.hto === 'normal', t: 'No tratar: su hematocrito es normal, y revisar en el próximo control', fx: { eco: 4, agr: 2 } },
      { t: 'Dar darbepoetina sin hemograma, porque los gatos renales siempre tienen anemia', fx: st => (st.ver.hto === 'normal' ? { eco: -6, agr: -4 } : { eco: -2, ani: 3, agr: -4 }), set: ['darbe'], ficha: 'darbe' },
      { t: 'Dar esteroides anabólicos para el apetito y la anemia', fx: { eco: -6 } },
      { nivel: 'reg', t: 'Pedir hemograma, hierro y presión, y dar darbepoetina solo si el hematocrito baja de 25 % o se mantiene entre 25 y 28 %', fx: { eco: 8, sab: 3, agr: -2 }, inv: 'hto', set: st => (st.ver.hto !== 'normal' ? ['darbe'] : []) }
    ] },

  { id: 'f1', fase: 4, date: 'Un año y medio después de las primeras señales', place: 'casa', vista: 'pixel', real: [], solo: st => vivo(st),
    lines: [
      { w: 'rau', get x() { const s = S_(); return s && s.ind.ani >= 50 ? 'Mora sigue con nosotros. Se sienta al sol en la mañana y nos busca para los fluidos.' : 'Mora está cada vez más flaca. Hay días buenos y días malos. No sé cómo saber cuándo es suficiente.'; } },
      { w: 'ant', x: '¿Hay alguna forma de saber si está bien de verdad?' }
    ],
    ask: '¿Cómo acompaña el equipo a la familia en esta etapa?',
    opts: [
      { t: 'Usar con ellos una escala de calidad de vida en cada control y anotar los días buenos y malos', fx: { per: 5, con: 5 }, set: ['calidad_vida'] },
      { t: 'Seguir igual mientras coma', fx: { con: 1 } },
      { si: st => st.ind.ani < 45, t: 'Hablar de cuidados paliativos en casa y de cuándo considerar la eutanasia', fx: { per: 4, con: 5 }, set: ['paliativo'] },
      { si: st => st.ind.ani < 35, t: 'Optar por la eutanasia humanitaria, con la familia presente', fx: st => ({ per: 6, con: has(st, 'calidad_vida') || has(st, 'pronostico') ? 4 : 0 }), set: ['eutanasia'] },
      { t: 'Sumar un tratamiento con células madre que ofrece otra clínica', fx: { eco: -5, agr: -8 }, ficha: 'probio' },
      { nivel: 'terreno', t: 'Llamar a Raúl cada semana para preguntar cómo va Mora', fx: { con: 5, coo: 2 } }
    ] },

  { id: 'f2', fase: 4, date: 'Cierre del año', place: 'sala', vista: 'mapa', real: [],
    lines: [
      { w: 'ele', x: 'El caso de Mora nos dejó preguntas. ¿Qué cambiamos en la clínica para el próximo gato con ERC?' },
      { w: 'jav', x: 'Yo quiero una tabla para saber qué fármacos revisar cuando llega un gato renal.' }
    ],
    ask: '¿Qué deja instalado el equipo en la clínica?',
    opts: [
      { t: 'Instalar una pauta de ERC felina: estadificar hidratado, medir presión y UPC, dieta renal y metas de fósforo', fx: { coo: 7, eco: 5, sab: 3 }, set: ['protocolo'] },
      { t: 'Pegar en la farmacia una tabla de fármacos con riesgo renal y cómo ajustar cada uno', fx: { eco: 7, coo: 3 }, set: ['tabla_dosis'] },
      { t: 'Organizar un taller para tutores sobre fluidos subcutáneos en casa', fx: { con: 6, per: 2 }, set: ['taller'] },
      { t: 'No instalar nada nuevo: cada caso es distinto', fx: { coo: -5 } },
      { nivel: 'nac', t: 'Crear un control anual para gatos mayores con sangre, orina y presión, con recordatorio', fx: { coo: 6, sab: 4, agr: 2 }, set: ['programa_senior'] }
    ] }
];

/* Evolución a las 72 horas de la crisis (regla del juego) */
function evolucionCrisis(st) {
  if (has(st, 'sigue_nefro') || has(st, 'furo_antes') && !has(st, 'crisis_fluidos')) return 'no';
  if (has(st, 'diuresis_forzada') && st.ver.comorb === 'cardio') return 'no';
  if (!has(st, 'crisis_fluidos')) return 'no';
  if (st.ver.estadio === 'e4') return has(st, 'antiemetico') ? 'parcial' : 'no';
  return has(st, 'antiemetico') || has(st, 'mirta') ? 'mejora' : 'parcial';
}

/* Sucesos: se disparan solos según lo que hiciste o dejaste de hacer. Todos son inventados. */
const EVENTS = [
  { id: 'e_raas', after: 'n2', vista: 'escena', cd: 'Se empezó un bloqueador del SRAA o amlodipino con Mora deshidratada',
    when: st => has(st, 'raas_desh') || has(st, 'amlo_desh'), fx: { ani: -8, per: -3 }, set: ['empeora'],
    lines: [{ w: 'car', x: 'A los diez días la creatinina de Mora subió y está decaída. Empezamos el fármaco antes de hidratarla.' }, { w: 'narr', x: 'Este suceso es inventado para el juego. La caída de la filtración al bloquear el SRAA en un gato deshidratado sí está descrita (IRIS 2026).' }] },
  { id: 'e_ojo', after: 'm0', vista: 'escena', cd: 'Mora tenía hipertensión grave y no recibió tratamiento',
    when: st => st.ver.presion === 'grave' && !has(st, 'amlo'), fx: { ani: -10, per: -8 }, set: ['ciega'],
    lines: [{ w: 'ant', x: 'Mora choca con los muebles y tiene las pupilas enormes. Creo que no ve.' }, { w: 'narr', x: 'Este suceso es inventado para el juego. El daño de la hipertensión en el ojo, el cerebro, el corazón y el riñón sí está descrito.' }] },
  { id: 'e_k', after: 'm0', vista: 'escena', cd: 'Mora tenía el potasio bajo y nadie lo suplementó',
    when: st => st.ver.potasio === 'bajo' && !has(st, 'k_sup'), fx: { ani: -5, per: -4 }, set: ['hipok'],
    lines: [{ w: 'rau', x: 'Mora camina como débil y casi no come.' }, { w: 'narr', x: 'Este suceso es inventado para el juego.' }] },
  { id: 'e_paracetamol', after: 'm2a', vista: 'escena', cd: 'Le dieron paracetamol a Mora',
    when: st => has(st, 'paracetamol'), fx: { ani: -10, per: -6 }, set: ['intox'],
    lines: [{ w: 'rau', x: 'Le di lo que me dijeron y ahora tiene la cara hinchada y las encías se le ven café.' }, { w: 'narr', x: 'Este suceso es inventado para el juego. Los gatos son muy sensibles al paracetamol: les produce metahemoglobinemia.' }] },
  { id: 'e_sobrecarga', after: 'm2c', vista: 'escena', cd: 'Mora tenía una cardiopatía y recibió fluidos en exceso',
    when: st => has(st, 'fluidos_altos'), fx: { ani: -12, per: -4 }, set: ['sobrecarga'],
    lines: [{ w: 'jav', x: 'Al despertar, Mora respira rápido y le sale líquido claro por la nariz. Subió 400 gramos.' }, { w: 'narr', x: 'Este suceso es inventado para el juego. Los signos de sobrecarga en el gato sí están descritos (AAHA 2024).' }] },
  { id: 'e_sobrecarga_sc', after: 'm2c', vista: 'escena', cd: 'Mora tenía una cardiopatía oculta, recibía fluidos en casa y nadie la había revisado',
    when: st => !has(st, 'fluidos_altos') && has(st, 'fluidos_casa') && !has(st, 'sabe_comorb') && !has(st, 'peso_casa'), fx: { ani: -6 }, set: ['sobrecarga_leve'],
    lines: [{ w: 'ant', x: 'Después de los sueros, Mora respira más rápido que antes y estornuda agüita.' }, { w: 'narr', x: 'Este suceso es inventado para el juego.' }] },
  { id: 'e_tiroides', after: 'm2h', vista: 'escena', cd: 'Se trató la tiroides sin controlar el riñón o con dosis alta',
    when: st => has(st, 'hipo_iatro'), fx: { ani: -6 }, set: ['azotemia_post'],
    lines: [{ w: 'car', x: 'La T4 quedó muy baja y la creatinina subió. Bajamos demasiado la tiroides.' }, { w: 'narr', x: 'Este suceso es inventado para el juego. La azotemia en gatos que quedan hipotiroideos sí está descrita (Vaske 2016).' }] },
  { id: 'e_crisis', after: 'm1', vista: 'escena', cd: 'La etapa de Mora, los fármacos que dañan el riñón, la deshidratación o la falta de controles se sumaron',
    when: st => crisis(st), fx: {}, set: ['crisis'],
    lines: [{ w: 'narr', x: 'Pasan unas semanas. Mora come cada vez menos y bebe menos. A la enfermedad de siempre se le suma un daño agudo en los riñones. Este suceso es del juego.' }] },
  { id: 'e_estable', after: 'm1', vista: 'escena', cd: 'La enfermedad de Mora avanzó lento',
    when: st => !crisis(st), fx: { ani: 3 }, set: ['estable'],
    lines: [{ w: 'narr', x: 'Pasan los meses. Mora pierde algo de peso, pero sigue durmiendo al sol y pidiendo su comida. Por ahora no hay crisis. Este suceso es del juego.' }] },
  { id: 'e_cuenta', after: 'k1', vista: 'escena', cd: 'Se hospitalizó sin presupuesto y la familia podía gastar poco',
    when: st => has(st, 'sin_presupuesto') && st.ver.bolsillo === 'ajustado', fx: { agr: -10, con: -6 }, set: ['deuda'],
    lines: [{ w: 'ant', x: 'Le llegó la cuenta a mi tata por mensaje. Es más que su pensión del mes. Nadie le dijo nada.' }] },
  { id: 'e_muere0', after: 'k0', vista: 'escena', cd: 'La salud de Mora cayó a 20 o menos en la urgencia',
    when: st => st.ind.ani <= 20, fx: { con: -4 }, set: ['muerte'],
    lines: [{ w: 'ign', x: 'El corazón de Mora se detuvo mientras la estabilizábamos. No alcanzamos a hacer más.' }, { w: 'narr', x: 'Este suceso es del juego.' }] },
  { id: 'e_muere', after: 'k2', vista: 'escena', cd: 'La salud de Mora cayó a 20 o menos en la hospitalización',
    when: st => st.ind.ani <= 20 && !has(st, 'eutanasia'), fx: { con: -4 }, set: ['muerte'],
    lines: [{ w: 'ign', x: 'Hicimos todo lo que pudimos. Mora murió esta noche en hospitalización.' }, { w: 'narr', x: 'Este suceso es del juego.' }] }
];

/* Finales: se revisan en este orden. Los marcados «pronto» pueden ocurrir antes de terminar. */
const ENDINGS = [
  { id: 'colapso', tipo: 'colapso', pronto: true, t: 'Se nos fue de las manos', cd: 'Dos o más de estos indicadores en 20 o menos: salud de Mora, bienestar, confianza, información clínica, trabajo en equipo y economía de la familia (se revisa después de cada decisión)',
    when: st => ['ani', 'per', 'con', 'sab', 'coo', 'agr'].filter(k => st.ind[k] <= 20).length >= 2,
    x: 'Cada decisión pendiente se sumó a la siguiente. Las náuseas de Mora, las cuentas de Raúl y los controles que nadie miraba terminaron decidiendo por todos.' },
  { id: 'murio', tipo: 'triste', pronto: true, t: 'Mora murió en la clínica', cd: 'Mora murió durante la crisis',
    when: st => has(st, 'muerte'),
    x: 'Mora murió lejos de su casa. Algunas cosas no se podían cambiar: sus riñones llevaban años perdiendo nefronas. Otras sí: cuándo se la hidrató, qué fármacos se suspendieron y si fue a tiempo.' },
  { id: 'despedida', tipo: 'abierto', pronto: true, t: 'Una despedida sin dolor', cd: 'Eutanasia humanitaria con bienestar en 45 o más y confianza en 50 o más',
    when: st => has(st, 'eutanasia') && st.ind.per >= 45 && st.ind.con >= 50,
    x: 'Mora se fue tranquila, con Raúl y Antonia a su lado. No hubo un final feliz, pero sí uno cuidado: la familia entendió qué pasaba y decidió con la información en la mano.' },
  { id: 'despedida_dura', tipo: 'triste', pronto: true, t: 'Una despedida apurada', cd: 'Eutanasia con bienestar bajo 45 o confianza bajo 50',
    when: st => has(st, 'eutanasia'),
    x: 'Mora se fue en medio de la prisa y las náuseas. Raúl sigue preguntándose si había otra forma y si alguien le explicó lo que estaba pasando.' },
  { id: 'deuda', tipo: 'triste', t: 'Mora vive, Raúl quedó endeudado', cd: 'Economía de la familia en 25 o menos',
    when: st => st.ind.agr <= 25,
    x: 'Mora está en casa, pero Raúl paga la cuenta en cuotas con su pensión. La próxima vez que algo le pase, quizás no puedan volver a la clínica.' },
  { id: 'nadie', tipo: 'abierto', t: 'La familia no volvió', cd: 'Confianza de la familia en 25 o menos',
    when: st => st.ind.con <= 25,
    x: 'Raúl no volvió a la clínica. Nadie sabe si Mora sigue con su dieta, si alguien le mide la presión ni si le ponen los fluidos.' },
  { id: 'ciega', tipo: 'abierto', t: 'Mora perdió la vista', cd: 'La hipertensión grave de Mora no se trató a tiempo',
    when: st => has(st, 'ciega'),
    x: 'Mora aprendió a moverse por la casa de memoria. La presión nunca se midió a tiempo, y el ojo fue el primer órgano en pagarlo.' },
  { id: 'paliativo', tipo: 'abierto', t: 'Cuidados en casa', cd: 'La familia eligió cuidados paliativos en casa',
    when: st => has(st, 'paliativo'),
    x: 'Mora pasa sus días en su cojín, con fluidos, antieméticos y visitas del equipo. No se sabe cuánto tiempo será. La familia decidió acompañarla en casa, y el equipo, acompañarlos a ellos.' },
  { id: 'sonda', tipo: 'abierto', t: 'Comer por una sonda', cd: 'Mora vive con una sonda de alimentación',
    when: st => has(st, 'sonda') && vivo(st),
    x: 'Antonia aprendió a darle la comida, el agua y las pastillas por la sonda. Mora ya no pelea con las jeringas y recuperó algo de peso. No es la vida de antes, pero es una vida.' },
  { id: 'volvio', tipo: 'feliz', t: 'Volvió de la crisis', cd: 'Mora superó la crisis urémica y la salud de Mora quedó en 45 o más',
    when: st => has(st, 'crisis') && has(st, 'alta') && st.ind.ani >= 45,
    x: 'Mora volvió a casa más flaca y con una etapa más avanzada, pero comiendo. El equipo aprendió qué la descompensó y la familia sabe qué mirar.' },
  { id: 'anos', tipo: 'feliz', t: 'Años buenos', cd: 'Sin crisis, con dieta renal, la salud de Mora en 55 o más e información clínica en 50 o más',
    when: st => !has(st, 'crisis') && has(st, 'dieta_renal') && st.ind.ani >= 55 && st.ind.sab >= 50,
    x: 'La ERC de Mora sigue ahí y no se va a ir. Pero con una etapa bien puesta, la presión medida, el fósforo controlado y una familia que sabe qué hacer, avanza lento. Mora sigue buscando el sol.' },
  { id: 'sin_saber', tipo: 'abierto', t: 'Sin saber en qué etapa', cd: 'El equipo nunca supo en qué etapa IRIS estaba Mora',
    when: st => !has(st, 'sabe_estadio'),
    x: 'Mora sigue en casa, pero nadie sabe cuánto riñón le queda. Cada fármaco se eligió a ciegas. Puede que pase mucho tiempo así. Puede que no.' },
  { id: 'abierto', tipo: 'abierto', t: 'Mora sigue en control', cd: 'Ninguno de los anteriores',
    when: () => true,
    x: 'Hubo aciertos y hubo costos. La enfermedad renal de Mora sigue avanzando, y lo que no se resolvió esta vez volverá en el próximo control.' }
];

/* Reunión clínica: se toma una vez, cuando el equipo presenta el caso */
const MESA_DEC = {
  ask: 'Reunión clínica del equipo: ¿qué acuerdan para los gatos con ERC como Mora?',
  opts: [
    { t: 'Revisar las dosis de cada fármaco según la función renal antes de indicarlo', fx: { eco: 6, coo: 3 }, set: ['mesa_dosis', 'revisa_dosis'], abre: 'Cada fármaco nuevo de Mora se revisará contra su función renal.' },
    { t: 'Estadificar solo con el gato hidratado y medir siempre presión y UPC', fx: { sab: 6 }, set: ['programa_senior'], abre: 'Los próximos gatos se estadificarán hidratados, con presión y orina.' },
    { t: 'Definir qué hacer en la urgencia si llega un gato renal en crisis', fx: { coo: 6, ani: 2 }, set: ['mesa_crisis'], abre: 'Si Mora llega en crisis, el equipo sabrá qué hacer en la primera hora.' },
    { t: 'Enseñar a los tutores a poner fluidos y llamarlos a la semana', fx: { con: 5, coo: 2 }, set: ['apoyo_casa', 'seguimiento'], abre: 'Las familias aprenderán con calma y recibirán una llamada.' }
  ]
};

/* Ruta de cargos: en ciertos momentos el jugador asume otro cargo de la clínica. Todo es del juego. */
const INST_PRESION = { ani: -1, per: -1, agr: -1 };
const INST = [
  { id: 'iDir', after: 'n2', date: 'Junio', rol: 'Director/a médico/a de la clínica', escena: 'sala', hipotetico: true,
    ask: 'Tu clínica atiende muchos gatos mayores. ¿Qué cambias?',
    opts: [
      { t: 'Crear un control para gatos mayores con sangre, orina y presión', fx: { sab: 5, coo: 3 }, set: ['programa_senior'] },
      { t: 'Comprar un Doppler para medir la presión en la consulta', fx: { sab: 3, agr: -1 } },
      { t: 'No cambiar nada: cada médico/a decide', fx: { coo: -4 } },
      { t: 'Bajar los precios de la dieta renal', fx: { agr: 4, con: 3 } }] },
  { id: 'iTel', after: 'n3', date: 'Julio', rol: 'Recepcionista de la clínica', escena: 'consulta', hipotetico: true,
    ask: 'Llama un tutor: «mi gata renal no come hace tres días y vomitó». ¿Qué haces?',
    opts: [
      { t: 'Darle hora hoy y avisar al médico/a', fx: { per: 4, coo: 4 }, set: ['alarma'] },
      { t: 'Darle hora para la próxima semana', fx: { per: -4, coo: -3 } },
      { t: 'Preguntarle qué le ha dado en la casa', fx: { eco: 3, per: 1 } },
      { t: 'Decirle el precio de la consulta antes de agendar', fx: { con: 1, agr: 1 } }] },
  { id: 'iInt', after: 'm0', date: 'Agosto', rol: 'Internista de interconsulta', escena: 'laboratorio', hipotetico: true,
    ask: 'Te piden revisar todos los fármacos de Mora. ¿Qué haces?',
    opts: [
      { t: 'Revisar uno por uno su vía de eliminación y si hay que bajar la dosis o alargar el intervalo', fx: { eco: 7, coo: 3 }, set: ['revisa_dosis'] },
      { t: 'Bajar todas las dosis a la mitad', fx: { eco: -4 }, set: ['baja_todo'] },
      { t: 'Quitar todo lo que no tenga evidencia, como el probiótico', fx: st => (has(st, 'probio') ? { eco: 5, agr: 2 } : { eco: 2 }) },
      { t: 'Decir que no es urgente y verla en un mes', fx: { coo: -4, sab: -2 } }] },
  { id: 'iplan', after: 'k0', date: 'Diciembre · primera noche', rol: 'Médico/a de hospitalización a cargo de Mora', escena: 'hosp', tipo: 'plan', hipotetico: true,
    ask: 'Arma el plan de monitoreo de Mora para las próximas 72 horas: qué observar, qué exámenes, quién y cada cuánto.' },
  { id: 'imedidas', after: ['f1', 's0'], date: 'Fin de año', rol: 'Director/a médico/a, junto al equipo', escena: 'sala', tipo: 'paquete', hipotetico: true,
    ask: 'Arma el plan de la clínica para el próximo año. Elige una medida para los gatos, una para las familias y una para el uso de fármacos.',
    grupos: [
      { k: 'gat', t: 'Los gatos', opts: [
        { t: 'Control anual de gatos mayores con sangre, orina y presión', fx: { sab: 5, ani: 3 }, set: ['programa_senior'] },
        { t: 'Pauta de urgencia para la crisis urémica', fx: { coo: 5, ani: 3 } },
        { t: 'Probióticos renales para todos los gatos mayores', fx: { eco: -4, agr: -2 } },
        { t: 'Ninguna medida nueva para los gatos', fx: { ani: -3 } }] },
      { k: 'fam', t: 'Las familias', opts: [
        { t: 'Taller de fluidos subcutáneos en casa', fx: { con: 5, per: 2 }, set: ['taller'] },
        { t: 'Presupuestos por etapas y planes de pago', fx: { agr: 5, con: 3 } },
        { t: 'Cobrar todo por adelantado', fx: { agr: -2, con: -5 } },
        { t: 'Ninguna medida nueva para las familias', fx: { con: -3 } }] },
      { k: 'far', t: 'El uso de fármacos', opts: [
        { t: 'Tabla de fármacos con riesgo renal y su ajuste, con su fuente', fx: { eco: 6, coo: 3 }, set: ['tabla_dosis'] },
        { t: 'No usar AINE en gatos renales sin revisar hidratación y creatinina', fx: { eco: 4, per: 1 } },
        { t: 'Bajar a la mitad todas las dosis en gatos renales', fx: { eco: -5 } },
        { t: 'Ninguna medida nueva para los fármacos', fx: { eco: -3 } }] }] }
];

/* Plan de monitoreo en hospitalización. Reglas del juego, inspiradas en IRIS 2024 y AAHA 2024. */
const PLAN = {
  puntos: [['peso', 'Peso', 'a'], ['orina', 'Cuánta orina produce', 'a'], ['resp', 'Frecuencia respiratoria y secreción nasal', 'a'], ['hidra', 'Hidratación', 'a'], ['come', 'Si come y vomita', 'p']],
  matrices: [['crea', 'Creatinina y urea', 'a'], ['k', 'Potasio en sangre', 'a'], ['pa', 'Presión arterial', 'a'], ['hto', 'Hematocrito', 'a'], ['nada', 'Ningún examen: solo observar', 'a']],
  quien: [['tens', 'Técnica en enfermería (TENS)', ['crea', 'k', 'pa', 'hto']], ['turno', 'Médico/a de turno', ['crea', 'k', 'pa', 'hto']], ['interno', 'Interno/a sin supervisión', []], ['internista', 'Internista', ['crea', 'k', 'pa']]],
  cada: [['una', 'Una sola vez'], ['c6', 'Cada 6 a 8 horas'], ['c1', 'Cada hora']],
  maxPuntos: 3, maxMatrices: 3
};

/* Lugares del mapa (todos ficticios) y nodo en que aparecen */
const MAPA = { titulo: 'El mundo de Mora', sub: 'Una ciudad ficticia', lugares: [['La clínica', 'n0'], ['La casa de Mora', 'n3'], ['El laboratorio', 'n1'], ['La farmacia', 'n2'], ['La urgencia 24 horas', 'k0'], ['La internista', 'm0']], mide: ['estadio_bien', 'vigilancia', 'sabe_estadio', 'sabe_presion', 'control_4s', 'peso_casa'] };

const FASES = { 1: 'Fase 1 · Las señales', 2: 'Fase 2 · Los meses', 3: 'Fase 3 · La crisis o un año estable', 4: 'Fase 4 · El tiempo' };
const TXT = {
  lead: 'El segundo simulador de Farmacología acompaña durante un año y medio a Mora, una gata mayor que bebe más y adelgaza. En cada partida, el juego sortea su edad, su etapa IRIS, su presión, su proteinuria y otra enfermedad: hipertiroidismo, una cardiopatía oculta o artrosis. Tu tarea: estadificarla bien, elegir los fármacos según sus riñones, enseñar a la familia y, si llega, enfrentar una crisis urémica. Ningún final es "correcto": cada uno muestra qué pasó con Mora y su familia.',
  vistas: '<b>Mapa:</b> el mundo de Mora, con la clínica, su casa, el laboratorio, la farmacia, la urgencia y la internista. <b>Escena:</b> conversaciones en el laboratorio, la urgencia y la sala con la familia. <b>Pixel:</b> la consulta, la casa y la hospitalización.',
  revisar: [
    '<b>Caso ficticio:</b> Mora, su familia, el equipo y los valores de laboratorio son inventados. Solo es real lo que va en los recuadros «Evidencia» y en las fichas, con su fuente (capítulos 16, 20 y 21 del libro, IRIS 2026, IRIS para la lesión renal aguda 2024, consenso ISFM 2016, AAHA 2024, Gowan 2011 y 2012, Vaske 2016).',
    '<b>Dosis:</b> solo van las de esas fuentes: telmisartán, benazepril, amlodipino, quelantes, potasio, maropitant, mirtazapina, darbepoetina, fluidos subcutáneos e intravenosos, furosemida y meloxicam. Donde el libro e IRIS dan cifras distintas (potasio oral y darbepoetina), van solo las de IRIS, como pidió el profesor. El antitiroideo va «según el formulario», porque la fuente consultada no da la dosis.',
    '<b>Gato sorteado:</b> en cada partida el juego sortea diez cosas que el equipo no sabe de Mora (edad, hidratación, etapa IRIS, presión, proteinuria, fósforo, potasio, otra enfermedad, hematocrito y cuánto puede gastar la familia). La otra enfermedad abre una decisión distinta en la fase 2.',
    '<b>La crisis llega o no:</b> depende de la etapa, de si se bloqueó el SRAA o se dio amlodipino con Mora deshidratada, de los AINE, del tratamiento de la tiroides, de la hidratación en casa y de los controles. Es una regla del juego inspirada en las guías, no un cálculo de riesgo real.',
    '<b>Sucesos inventados:</b> la creatinina que sube, la ceguera, la sobrecarga, la intoxicación, la cuenta y la muerte en la clínica son del juego. Los mecanismos detrás sí están descritos en las fuentes.',
    '<b>Equilibrio:</b> los valores de cada efecto y los umbrales de los finales son una primera propuesta y se pueden ajustar fácilmente.'
  ]
};

/* ---------- motor VIBRA (copia del motor de los casos de la evaluación 3, adaptada a una clínica) ----------
   Copia del motor de VIBRA: Tromboembolismo felino. Cambios para el juego de ERC felina: cargo de internista y plan de monitoreo renal. Cambios del juego del tromboembolismo: cargos de la clínica, nodos que solo aparecen en un camino (solo),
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
function newState(nivel, modo, rnd) { const ver = sortear(rnd); VER_ACT = ver; return { ind: { ...START }, flags: [], node: 'n0', path: [], seen: [], end: null, nivel: nivel || 'terreno', modo: modo || 'facil', ver }; }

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

/* Plan de monitoreo en hospitalización (crisis urémica): qué observar, qué exámenes, quién y cada cuánto. Reglas del juego. */
function planFx(sel) {
  const P = sel.puntos || [], M = (sel.matrices || []).filter(m => m !== 'nada'), fx = { sab: 0, per: 0, ani: 0, coo: 0, agr: 0 }, notas = [];
  fx.sab += 2 * P.length + 2 * M.length; fx.agr -= M.length;
  if (P.includes('peso')) { fx.ani += 3; notas.push('Pesar a Mora es la forma más simple de ver a tiempo una sobrecarga de fluidos: la AAHA usa un aumento de más de 10 %.'); } else notas.push('Sin pesarla, una sobrecarga de fluidos puede pasar inadvertida: la presión arterial suele no cambiar.');
  if (P.includes('orina')) { fx.ani += 2; notas.push('Medir la orina muestra si los riñones responden a los fluidos.'); }
  if (P.includes('resp')) { fx.ani += 2; notas.push('La secreción nasal serosa y la respiración rápida son signos tempranos de sobrecarga en el gato.'); }
  if (P.includes('come')) { fx.per += 3; notas.push('Saber si come permite empezar a tiempo el apoyo nutricional.'); }
  if (M.includes('k')) notas.push('Medir el potasio permite corregirlo sin pasar de 0,5 mEq/kg/h, y ver si sube.');
  if (M.includes('crea')) notas.push('La creatinina seriada muestra si la crisis cede.');
  if (!M.length) { fx.sab -= 4; notas.push('Sin ningún examen, el equipo decide a ciegas.'); }
  const q = (PLAN.quien.find(x => x[0] === sel.quien) || []);
  const fuera = M.filter(m => !(q[2] || []).includes(m));
  if (sel.quien === 'interno') { fx.coo -= 4; fx.sab -= 2; notas.push('Un interno/a sin supervisión no debería quedar solo con una gata en crisis.'); }
  else if (q.length && M.length && fuera.length === 0) { fx.coo += 3; notas.push('Quien queda a cargo sabe hacer esos exámenes.'); }
  else if (q.length && fuera.length) { fx.coo -= 2; notas.push('Quien queda a cargo no suele hacer ' + fuera.map(m => (PLAN.matrices.find(x => x[0] === m) || [m, m])[1].toLowerCase()).join(', ') + ': conviene sumar a alguien más.'); }
  if (sel.cada === 'una') { fx.sab -= 3; notas.push('Una sola vez no muestra si Mora mejora o empeora.'); }
  else if (sel.cada === 'c1') { fx.per -= 3; fx.coo -= 2; notas.push('Cada hora da buena información, pero estresa a Mora y agota al turno.'); }
  else notas.push('Cada 6 a 8 horas permite ajustar los fluidos sin estresarla.');
  Object.keys(fx).forEach(k => { if (!fx[k]) delete fx[k]; });
  return { fx, notas };
}
PLAN.revela = [[s => (s.matrices || []).includes('k') && s.cada !== 'una', 'potasio'], [s => (s.matrices || []).includes('pa'), 'presion'], [s => (s.matrices || []).includes('hto'), 'hto']];
function decidirPlan(st, sel) {
  const m = instPendiente(st); if (!m || m.tipo !== 'plan') return null;
  const r = planFx(sel); const fx = { ...r.fx }; Object.entries(INST_PRESION).forEach(([k, v]) => { fx[k] = (fx[k] || 0) + v; });
  st.instHechos = (st.instHechos || []).concat(m.id);
  apply(st, fx); st.flags.push('vigilancia');
  (PLAN.revela || []).forEach(([cond, k]) => { if (cond(sel)) { investigar(st, k); r.notas.push('Con este plan el equipo descubre algo de Mora: ' + RESULTADOS[k][st.ver[k]].t + '.'); } });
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
