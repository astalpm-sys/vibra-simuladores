/* VIBRA: Tromboembolismo felino (nombre de trabajo) — guion y árbol de decisiones, propuesta 1
   Caso docente ficticio: Lucas, gato de 8 años con cardiomiopatía, desde que se le descubre un soplo
   hasta meses después. El tromboembolismo arterial (ATE) aparece o no según lo que decida el jugador.
   Solo es real lo que va en los recuadros «Evidencia» y en las fichas, siempre con su fuente (SRC).
   Lucas, su familia, el equipo, los diálogos y los sucesos son inventados.
   Dosis: solo las que están escritas en las fuentes leídas. La analgesia con opioides va sin dosis:
   «según el formulario», porque la guía no la da. */

const CASO = { id: 'ate', titulo: 'VIBRA: Tromboembolismo felino', periodo: 'un año en la vida de Lucas (caso docente ficticio)', ficticio: true };

const IND = [
  { k: 'ani', n: 'Salud de Lucas', d: 'El corazón, la circulación y las patas de Lucas: si hay trombo, si respira bien y si recupera el movimiento.', up: 'Estudiar el corazón a tiempo, prevenir el trombo cuando hay riesgo y tratar bien y rápido la urgencia.', dn: 'Pasar por alto el soplo, no prevenir cuando el riesgo es alto, esperar o dar fármacos equivocados.' },
  { k: 'per', n: 'Dolor y bienestar', d: 'Cuánto dolor, miedo y estrés siente Lucas, y cómo es su calidad de vida en casa.', up: 'Dar analgesia primero, manejarlo con suavidad, hospitalizarlo poco tiempo y, si llega el momento, despedirlo sin dolor.', dn: 'Hacer exámenes antes de la analgesia, hacerlo esperar mucho, manipularlo en exceso o alargar su sufrimiento.' },
  { k: 'eco', n: 'Uso racional de fármacos', d: 'Si cada fármaco tiene la indicación, la dosis y la vía correctas según la evidencia. Este indicador da el color del mapa.', up: 'Elegir el antitrombótico que recomiendan las guías, usar las dosis escritas y evitar lo que no sirve o hace daño.', dn: 'Dar paracetamol, warfarina, trombolíticos de rutina, aspirina como única opción o fármacos sin indicación.' },
  { k: 'con', n: 'Confianza de la familia', d: 'Cuánto confían Sofía y Tomás en el equipo y cuánto cuentan de lo que pasa en casa.', up: 'Explicar qué se sabe y qué no, dar las cifras con calma, entregar presupuestos claros y decidir juntos.', dn: 'Decidir por ellos, ocultarles los costos o el pronóstico, retarlos o prometer lo que no se sabe.' },
  { k: 'sab', n: 'Información clínica', d: 'Cuánto sabe de verdad el equipo sobre Lucas: su ecocardiograma, sus exámenes y cómo toma sus pastillas.', up: 'Hacer un examen completo y un ecocardiograma, medir el potasio y la temperatura, preguntar en casa y registrarlo todo.', dn: 'Decidir a ciegas, pedir exámenes que no responden la pregunta o no medir lo que puede matar.' },
  { k: 'coo', n: 'Trabajo en equipo', d: 'Qué tan bien se coordinan la consulta, la urgencia, la hospitalización, la cardióloga y la familia.', up: 'Tener un protocolo, un responsable por turno, traspasos por escrito e interconsultas a tiempo.', dn: 'Que cada turno trabaje por su cuenta, que los avisos no lleguen y que nadie esté a cargo.' },
  { k: 'agr', n: 'Economía de la familia', d: 'Cuánto puede gastar la familia en exámenes, hospitalización y tratamiento sin endeudarse.', up: 'Dar presupuestos por etapas, priorizar lo que cambia el pronóstico y ofrecer opciones según lo que pueden pagar.', dn: 'Cobrar gastos sin aviso, repetir exámenes u hospitalizar por mucho tiempo sin un plan.' }
];
const IND_REGLA = 'Cada indicador va de 0 a 100. Los indicadores cambian con cada decisión y con la presión de la enfermedad. No hay puntaje: ellos deciden cómo termina tu partida. La situación se escapa de las manos si dos o más de estos indicadores caen a 20 o menos: salud de Lucas, dolor y bienestar, confianza, información clínica, trabajo en equipo o economía de la familia.';

const GLOSARIO = [
  ['ATE', 'Tromboembolismo arterial', 'Es un trombo que se forma en el corazón enfermo, casi siempre en la aurícula izquierda. Luego se suelta y tapa una arteria. En el gato suele tapar el final de la aorta y deja sin sangre las patas traseras. En inglés también se usa FATE o CATE; en español, TEA.'],
  ['TEA', 'Tromboembolismo arterial', 'Lo mismo que ATE, en español.'],
  ['FATE', 'Feline aortic thromboembolism', 'Tromboembolismo aórtico felino, en inglés.'],
  ['CATE', 'Cardiogenic arterial thromboembolism', 'Tromboembolismo arterial de origen cardíaco, en inglés. Es el término del ensayo FAT CAT.'],
  ['MCH', 'Miocardiopatía (cardiomiopatía) hipertrófica', 'Engrosamiento del músculo del corazón. Es la cardiomiopatía más frecuente del gato.'],
  ['AI', 'Aurícula izquierda', 'Es la cámara del corazón donde suele formarse el trombo. Mientras más grande está, mayor es el riesgo.'],
  ['SEC', 'Contraste ecocardiográfico espontáneo', 'En el ecocardiograma se ve como «humo» dentro de la aurícula, porque la sangre circula lenta. Es una señal de riesgo de trombo.'],
  ['ICC', 'Insuficiencia cardíaca congestiva', 'El corazón no logra mover la sangre, y se acumula líquido en los pulmones o a su alrededor. El gato respira rápido y con esfuerzo.'],
  ['NT-proBNP', 'Fracción N-terminal del propéptido natriurético tipo B', 'Proteína que libera el corazón cuando está sobrecargado. Existe una prueba rápida para hacerla en la consulta. Si sale positiva, siempre hay que confirmarla con un ecocardiograma.'],
  ['ACVIM', 'American College of Veterinary Internal Medicine', 'Colegio de especialistas en medicina interna veterinaria. Su consenso de 2020 clasifica las cardiomiopatías del gato en etapas A, B1, B2, C y D.'],
  ['CURATIVE', 'Consenso sobre el uso racional de antitrombóticos en cuidados críticos veterinarios', 'Guías de 2019 del colegio estadounidense de urgencia y cuidados críticos veterinarios (ACVECC), actualizadas en 2022.'],
  ['ACVECC', 'American College of Veterinary Emergency and Critical Care', 'Colegio de especialistas en urgencia y cuidados críticos veterinarios. Publica el consenso CURATIVE.'],
  ['FAT CAT', 'Feline Arterial Thromboembolism; Clopidogrel vs. Aspirin Trial', 'Ensayo clínico que comparó clopidogrel con aspirina en gatos que sobrevivieron a un tromboembolismo.'],
  ['BLASTT', 'Ensayo de trombólisis temprana con activador tisular del plasminógeno', 'Ensayo de 2022 que probó tPA contra placebo en gatos con tromboembolismo aórtico.'],
  ['tPA', 'Activador tisular del plasminógeno', 'Fármaco trombolítico: intenta disolver el trombo.'],
  ['HBPM', 'Heparina de bajo peso molecular', 'Anticoagulante inyectable, por ejemplo enoxaparina o dalteparina.'],
  ['HNF', 'Heparina no fraccionada', 'Anticoagulante inyectable más antiguo. En gatos, su efecto se controla con la actividad anti-Xa.'],
  ['anti-Xa', 'Actividad anti factor Xa', 'Examen que mide cuánto efecto tiene la heparina en la sangre.'],
  ['AINE', 'Antiinflamatorio no esteroidal', 'Grupo al que pertenece la aspirina. El gato los elimina lento.'],
  ['VO', 'Vía oral', 'Por la boca.'],
  ['SC', 'Vía subcutánea', 'Inyección bajo la piel.'],
  ['IV', 'Vía intravenosa', 'Por la vena.'],
  ['ECG', 'Electrocardiograma', 'Registro de la actividad eléctrica del corazón. Las guías no lo recomiendan para buscar cardiomiopatía en gatos sin síntomas.'],
  ['TENS', 'Técnico/a en enfermería veterinaria', 'Integrante del equipo que cuida y monitorea a los pacientes hospitalizados.']
];

const START = { ani: 70, per: 70, eco: 55, con: 60, sab: 20, coo: 45, agr: 60 };

const SRC = {
  acvim: { t: 'Luis Fuentes V. y col., 2020. ACVIM consensus statement guidelines for the classification, diagnosis, and management of cardiomyopathies in cats. J Vet Intern Med 34(3):1062-1077. doi:10.1111/jvim.15745', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7255676' },
  fatcat: { t: 'Hogan D. F. y col., 2015. Secondary prevention of cardiogenic arterial thromboembolism in the cat: the FAT CAT trial. J Vet Cardiol 17 Supl 1:S306-S317. doi:10.1016/j.jvc.2015.10.004', u: 'https://pubmed.ncbi.nlm.nih.gov/26776588/' },
  curative19: { t: 'Goggs R. y col., 2019. ACVECC Consensus on the Rational Use of Antithrombotics in Veterinary Critical Care (CURATIVE) guidelines: Small animal. J Vet Emerg Crit Care 29(1):12-36. doi:10.1111/vec.12801', u: 'https://confluence.cornell.edu/download/attachments/442345176/CURATIVE.pdf?api=v2' },
  curative22: { t: 'deLaforcade A. y col., 2022. 2022 Update of the CURATIVE consensus, Domain 1: Defining populations at risk. J Vet Emerg Crit Care 32(3):289-314. doi:10.1111/vec.13204', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9322658' },
  borgeat: { t: 'Borgeat K. y col., 2014. Arterial thromboembolism in 250 cats in general practice: 2004-2012. J Vet Intern Med 28(1):102-108. doi:10.1111/jvim.12249', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4895537' },
  smith: { t: 'Smith S. A. y col., 2003. Arterial thromboembolism in cats: acute crisis in 127 cases (1992-2001) and long-term management with low-dose aspirin in 24 cases. J Vet Intern Med 17(1):73-83', u: 'https://pubmed.ncbi.nlm.nih.gov/12564730/' },
  blastt: { t: 'Guillaumin J. y col., 2022. Bilateral lysis of aortic saddle thrombus with early tissue plasminogen activator (BLASTT). J Feline Med Surg 24(12):e535-e545. doi:10.1177/1098612X221135105', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10812363' },
  riva: { t: 'Dual therapy with clopidogrel and rivaroxaban in cats with thromboembolic disease, 2022. J Feline Med Surg 24(4):277-283. doi:10.1177/1098612X211013736', u: 'https://pubmed.ncbi.nlm.nih.gov/33966532/' },
  cirugia: { t: 'Li J. y col., 2025. Surgical treatment and outcomes in feline aortic thromboembolism: a retrospective study of 13 cats. Front Vet Sci 12:1618435. doi:10.3389/fvets.2025.1618435', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12568360/' },
  merck: { t: 'Hovda T., 2024. Analgesics toxicity (acetaminophen y aspirina). MSD/Merck Veterinary Manual, revisión julio de 2024', u: 'https://www.merckvetmanual.com/en-ca/toxicology/toxicities-from-human-drugs/analgesics-toxicity' },
  msdhem: { t: 'MSD Veterinary Manual. Hematology (complete blood count) reference ranges: columna del gato (adaptada de Latimer 2011 y Weiss y Wardrop 2010)', u: 'https://www.msdvetmanual.com/multimedia/table/hematology-complete-blood-count-reference-ranges' },
  msdbio: { t: 'MSD Veterinary Manual. Serum biochemical analysis reference ranges: columna del gato (adaptada de Latimer 2011 y Kaneko 2008)', u: 'https://www.msdvetmanual.com/multimedia/table/serum-biochemical-analysis-reference-ranges' },
  caso: { t: 'Caso docente ficticio de VIBRA (Lucas y su familia son inventados)', u: '' }
};

/* Evidencia: lo que dicen las fuentes. Aparece en los recuadros de cada decisión. */
const REAL = {
  rSoplo: { date: 'Borgeat y col., 2014', x: 'El estudio revisó 250 gatos con tromboembolismo atendidos en clínicas generales del Reino Unido. Solo el 11,6 % tenía una cardiomiopatía diagnosticada antes del trombo. De los que no tenían diagnóstico, el 26,7 % ya tenía un hallazgo en la auscultación, como un soplo o un galope.', s: ['borgeat'], fx: {} },
  rEtapas: { date: 'Consenso ACVIM, 2020', x: 'Las cardiomiopatías del gato se clasifican en etapas: A (predispuesto, sin enfermedad), B1 (enfermo sin signos y con bajo riesgo de insuficiencia cardíaca o trombo), B2 (sin signos pero con mayor riesgo), C (ya tuvo insuficiencia cardíaca o trombo) y D (insuficiencia refractaria). El tamaño de la aurícula izquierda separa B1 de B2. Un NT-proBNP positivo siempre se confirma con ecocardiograma, y el ECG no sirve para buscar la enfermedad.', s: ['acvim'], fx: {} },
  rRiesgo: { date: 'ACVIM 2020 y CURATIVE 2019', x: 'El riesgo de trombo sube en estos casos: aurícula izquierda moderada o muy agrandada, aurícula que se contrae poco, baja velocidad de la sangre en la orejuela, contraste espontáneo («humo»), trombo ya visible o un tromboembolismo previo. CURATIVE recomienda antitrombóticos para estos gatos. Su actualización de 2022 los recomienda también en gatos con arritmias y enfermedad cardíaca estructural.', s: ['acvim', 'curative19', 'curative22'], fx: {} },
  rClopi: { date: 'ACVIM 2020 y CURATIVE 2019', x: 'Para gatos con riesgo de trombo, las guías recomiendan clopidogrel, 18,75 mg por gato cada 24 horas por vía oral, con comida. CURATIVE prefiere el clopidogrel a la aspirina y no recomienda la aspirina como único antitrombótico. También dice que la warfarina no se debe usar en gatos. En gatos con riesgo muy alto se puede sumar aspirina o un inhibidor oral del factor Xa.', s: ['acvim', 'curative19'], fx: {} },
  rFatcat: { date: 'Ensayo FAT CAT, 2015', x: 'En 75 gatos que sobrevivieron a un tromboembolismo, el clopidogrel (18,75 mg por gato cada 24 horas) redujo la recurrencia frente a la aspirina (81 mg por gato cada 72 horas). La mediana hasta un nuevo trombo fue de 443 días con clopidogrel y de 192 días con aspirina. Ambos fármacos fueron bien tolerados. El 76 % de los gatos eran machos y el 83 %, mestizos. Solo el 15 % tenía una cardiopatía conocida antes del trombo.', s: ['fatcat'], fx: {} },
  rAgudo: { date: 'Consenso ACVIM, 2020', x: 'En el tromboembolismo agudo, la guía recomienda analgesia con un opioide agonista mu: fentanilo, hidromorfona o metadona (la guía no da dosis). También recomienda empezar lo antes posible heparina de bajo peso molecular, heparina no fraccionada o un inhibidor oral del factor Xa. Cuando el gato pueda tragar, se da una carga de 75 mg de clopidogrel y luego 18,75 mg cada 24 horas. La guía no recomienda el tratamiento trombolítico.', s: ['acvim'], fx: {} },
  rDosisHep: { date: 'CURATIVE, 2019', x: 'Dosis que propone CURATIVE para gatos: dalteparina 75 U/kg SC cada 6 horas (75 a 150 U/kg); enoxaparina 0,75 a 1 mg/kg SC cada 6 horas; heparina no fraccionada 250 U/kg SC cada 6 horas, controlada con anti-Xa entre 0,35 y 0,7 U/mL; y rivaroxabán 0,5 a 1 mg/kg al día, con datos todavía preliminares. Para el clopidogrel, CURATIVE menciona una carga única de 37,5 mg. La guía ACVIM menciona 75 mg.', s: ['curative19', 'acvim'], fx: {} },
  rTpa: { date: 'Ensayo BLASTT, 2022', x: 'El ensayo incluyó 40 gatos con trombo en dos o más patas, tratados dentro de 6 horas. El tPA (1 mg/kg, máximo 6 mg) no mejoró de forma significativa la sobrevida: llegó al alta el 45 % con tPA y el 30 % con placebo. La lesión por reperfusión (subida del potasio) apareció en el 33 % y el 19 %, respectivamente. Un lactato alto en la pata afectada (sobre 11,5 mmol/L) se asoció a peor sobrevida. Según los autores, hoy el tPA no puede ser el tratamiento estándar.', s: ['blastt'], fx: {} },
  rPron: { date: 'Borgeat 2014 y Smith 2003', x: 'En clínicas generales, el 61,2 % de los gatos con tromboembolismo se eutanasió al llegar, y solo el 12 % seguía vivo a los 7 días. Una temperatura rectal más baja predijo una mayor mortalidad. En un hospital de referencia, el 45 % de los gatos tratados llegó al alta. Con una temperatura de 37,2 °C al ingreso, la probabilidad de sobrevivir era del 50 %. Según la guía ACVIM, son mejores señales tener una sola pata afectada, la normotermia y no tener insuficiencia cardíaca.', s: ['borgeat', 'smith', 'acvim'], fx: {} },
  rIcc: { date: 'ACVIM 2020 y Smith 2003', x: 'Para la insuficiencia cardíaca aguda, la guía propone furosemida 1 a 2 mg/kg IV en bolos o en infusión. En casa propone 0,5 a 2 mg/kg VO cada 8 a 12 horas. Los inhibidores de la enzima convertidora no están indicados en la descompensación aguda. El pimobendan (0,625 a 1,25 mg por gato cada 12 horas) se puede considerar en la insuficiencia crónica. La condición es que no haya una obstrucción relevante del tracto de salida del ventrículo izquierdo, algo que se ve en el ecocardiograma. En el estudio de Smith, los gatos con tromboembolismo e insuficiencia cardíaca vivieron una mediana de 77 días. Los que no la tenían vivieron 223 días.', s: ['acvim', 'smith'], fx: {} },
  rDual: { date: 'Estudio de terapia doble, 2022', x: 'El estudio incluyó 32 gatos tratados con clopidogrel 18,75 mg y rivaroxabán 2,5 mg por gato cada 24 horas. De ellos, 5 tuvieron sangrados leves (nariz, vómito, heces u orina) y ninguno tuvo un sangrado grave. Entre los que ya habían tenido un trombo, el 16,7 % volvió a tenerlo. Es un estudio retrospectivo, sin grupo de comparación.', s: ['riva'], fx: {} },
  rRecurr: { date: 'Borgeat y col., 2014', x: 'De los gatos que sobrevivieron al menos 7 días, el 46,7 % tuvo al menos otro tromboembolismo, con una mediana de 118 días. La mediana de sobrevida de ese grupo fue de 94 días, y el 20 % seguía vivo al año.', s: ['borgeat'], fx: {} },
  rParac: { date: 'Manual Veterinario Merck, 2024', x: 'Los gatos son especialmente sensibles al paracetamol (acetaminofén): tienen poca capacidad de glucuronidación y producen metabolitos tóxicos. Los signos aparecen desde 10 mg/kg. En pocas horas se produce metahemoglobinemia: mucosas de color café, dificultad para respirar e hinchazón de la cara y las patas. Los gatos también eliminan lento la aspirina.', s: ['merck'], fx: {} },
  rCirugia: { date: 'Li y col., 2025', x: 'En 13 gatos operados para retirar el trombo de la aorta, 7 (53,8 %) llegaron al alta, y 5 de ellos recuperaron por completo el movimiento de las patas traseras. Es un estudio pequeño y retrospectivo, y los gatos se eligieron por estar estables. Sus resultados no se pueden generalizar.', s: ['cirugia'], fx: {} }
};

/* Lo que el equipo no sabe de Lucas. En cada partida el juego sortea qué es verdad. */
const VERDADES = {
  estadio: { n: 'Qué tan avanzada está la cardiomiopatía', vacio: 'El soplo y el galope indican que algo pasa en el corazón, pero no cuánto. Solo el ecocardiograma muestra el tamaño de la aurícula izquierda y si hay «humo» o un trombo.', op: [['b1', 0.3], ['b2', 0.42], ['b2sec', 0.28]] },
  adherencia: { n: 'Si Lucas toma su pastilla todos los días', vacio: 'La familia dice que «sí, se la damos», pero nadie ha preguntado cómo ni cuántas veces la escupe.', op: [['buena', 0.55], ['irregular', 0.45]] },
  miembros: { n: 'Cuánto tapó el trombo', vacio: 'Mientras no lo examinen con calma, no se sabe si el trombo tapó una pata o las dos, ni cuánto movimiento le queda.', op: [['una', 0.35], ['dos', 0.65]] },
  icc: { n: 'Si hay líquido en los pulmones', vacio: 'Lucas respira rápido. Puede ser por dolor o por insuficiencia cardíaca, y a simple vista no se distingue.', op: [['si', 0.5], ['no', 0.5]] },
  potasio: { n: 'Si el potasio sube cuando vuelve la sangre', vacio: 'Cuando el trombo se disuelve y la sangre vuelve a las patas, el potasio puede subir de golpe. Solo se sabe midiéndolo.', op: [['sube', 0.3], ['normal', 0.7]] },
  bolsillo: { n: 'Cuánto puede gastar la familia', vacio: 'Sofía no ha dicho cuánto puede pagar, y el equipo no ha preguntado.', op: [['ajustado', 0.5], ['holgado', 0.5]] },
  sangrado: { n: 'Si Lucas sangra con dos antitrombóticos', vacio: 'Con dos antitrombóticos a la vez algunos gatos tienen sangrados leves.', op: [['si', 0.16], ['no', 0.84]] }
};
const RESULTADOS = {
  estadio: {
    b1: { t: 'Lucas está en etapa B1: corazón engrosado, aurícula de tamaño normal', x: 'El ecocardiograma muestra el ventrículo izquierdo engrosado. La aurícula izquierda tiene un tamaño normal y se contrae bien, y no hay humo ni trombo. Según la guía ACVIM, es una etapa B1: el riesgo es bajo por ahora, con un control una vez al año.', fx: { sab: 8 }, s: ['acvim'] },
    b2: { t: 'Lucas está en etapa B2: aurícula izquierda agrandada', x: 'El ecocardiograma muestra el ventrículo engrosado y una aurícula izquierda moderadamente agrandada, sin humo ni trombo. Según la guía ACVIM, es una etapa B2, con mayor riesgo de insuficiencia cardíaca y de trombo.', fx: { sab: 8 }, s: ['acvim'] },
    b2sec: { t: 'Lucas está en etapa B2 con «humo» en la aurícula', x: 'El ecocardiograma muestra una aurícula izquierda muy agrandada, que se contrae poco, con contraste espontáneo: la sangre circula tan lenta que se ve como humo. Es una etapa B2 con riesgo muy alto de trombo.', fx: { sab: 9 }, s: ['acvim'] }
  },
  adherencia: {
    buena: { t: 'Lucas toma su pastilla casi todos los días', x: 'El calendario y una llamada lo confirman: Tomás se la da dentro de un premio después de la comida, y Lucas no la escupe. En dos semanas faltó un solo día.', fx: { sab: 5, con: 3 } },
    irregular: { t: 'Lucas se salta la pastilla varios días a la semana', x: 'Cuando le preguntan con calma, Sofía cuenta que Lucas la escupe, que a veces la encuentran en el suelo y que los fines de semana se les olvida. En la práctica, la toma tres o cuatro días por semana.', fx: { sab: 5 }, set: ['sabe_irregular'] }
  },
  miembros: {
    una: { t: 'El trombo tapó una sola pata', x: 'La pata trasera derecha está fría, pálida y sin pulso, pero la izquierda tiene pulso y se mueve. Es la presentación de mejor pronóstico.', fx: { sab: 6 }, s: ['acvim'] },
    dos: { t: 'El trombo tapó las dos patas traseras', x: 'Las dos patas traseras están frías, sin pulso y con las almohadillas pálidas. Lucas no logra moverlas.', fx: { sab: 6 } }
  },
  icc: {
    si: { t: 'Hay líquido en los pulmones: insuficiencia cardíaca', x: 'La ecografía rápida del tórax muestra líneas B y algo de líquido alrededor de los pulmones. Lucas respira rápido por la insuficiencia cardíaca, no solo por el dolor.', fx: { sab: 7 } },
    no: { t: 'No hay líquido en los pulmones', x: 'La ecografía rápida del tórax no muestra líquido. Lucas respira rápido por el dolor y el estrés.', fx: { sab: 7, eco: 2 } }
  },
  potasio: {
    sube: { t: 'El potasio empieza a subir', x: 'Las mediciones seriadas muestran que el potasio sube a medida que las patas recuperan algo de color. El equipo lo ve a tiempo y lo trata antes de que afecte al corazón.', fx: { sab: 6, ani: 3 } },
    normal: { t: 'El potasio se mantiene normal', x: 'En las mediciones seriadas, el potasio se mantiene estable todo el tiempo.', fx: { sab: 5 } }
  },
  bolsillo: {
    ajustado: { t: 'La familia puede gastar poco', x: 'Sofía cuenta que este mes ya pagaron el arriendo y el colegio. Pueden cubrir unos días de hospitalización, pero no una semana. Con esa información, el equipo arma un plan por etapas.', fx: { con: 5, agr: 4 } },
    holgado: { t: 'La familia puede cubrir el tratamiento', x: 'Sofía cuenta que tienen ahorros para algo así y que prefieren conocer cada gasto antes. Con esa información, el equipo arma un plan por etapas.', fx: { con: 5, agr: 2 } }
  },
  sangrado: {
    si: { t: 'Lucas tuvo un sangrado leve por la nariz', x: 'Dos semanas después de empezar con los dos antitrombóticos, Lucas sangró un poco por la nariz. El sangrado paró solo.', fx: {} },
    no: { t: 'Lucas no ha sangrado', x: 'En los controles no aparecen sangrados.', fx: {} }
  }
};

/* Fichas de apoyo con fuente */
const FICHAS = {
  benazepril: { t: 'Inhibidores de la enzima convertidora', x: 'La guía ACVIM dice que no están indicados durante la descompensación aguda de un gato con cardiomiopatía. En un ensayo con placebo, el benazepril no retrasó la falla del tratamiento en gatos con insuficiencia cardíaca.', s: ['acvim'] },
  ntpro: { t: 'La prueba rápida de NT-proBNP', x: 'La guía ACVIM la considera útil cuando no hay ecografía disponible. Un resultado normal no descarta la cardiomiopatía, y uno positivo siempre se confirma con ecocardiograma. Si el resultado tarda, no se recomienda para decidir en un gato con dificultad respiratoria.', s: ['acvim'] },
  ecg: { t: 'El ECG no sirve para buscar cardiomiopatía', x: 'La guía ACVIM no recomienda el electrocardiograma para buscar cardiomiopatía en gatos sin síntomas. Sí sirve para estudiar una arritmia.', s: ['acvim'] },
  clopi: { t: 'Clopidogrel', x: 'Antiagregante plaquetario. Dosis de las guías para gatos con riesgo de trombo: 18,75 mg por gato cada 24 horas por vía oral, con comida. En el tromboembolismo agudo, la guía ACVIM menciona una carga de 75 mg cuando el gato puede tragar. CURATIVE menciona una carga de 37,5 mg.', s: ['acvim', 'curative19'] },
  aspirina: { t: 'Aspirina en gatos', x: 'CURATIVE no recomienda la aspirina como único antitrombótico en gatos con riesgo de trombo, porque el clopidogrel funcionó mejor en el ensayo FAT CAT. Los gatos eliminan lento la aspirina. En FAT CAT se usaron 81 mg por gato cada 72 horas.', s: ['curative19', 'fatcat', 'merck'] },
  warfarina: { t: 'Warfarina', x: 'CURATIVE recomienda no usar warfarina en gatos: su efecto varía mucho de un gato a otro y el margen entre la dosis útil y la peligrosa es estrecho.', s: ['curative19'] },
  analgesia: { t: 'Primero el dolor', x: 'El tromboembolismo es muy doloroso. La guía ACVIM recomienda un opioide agonista mu (fentanilo, hidromorfona o metadona). El juego no da la dosis: usa la del formulario del curso.', s: ['acvim'] },
  heparinas: { t: 'Heparinas y rivaroxabán', x: 'Dosis de CURATIVE para gatos: dalteparina 75 U/kg SC cada 6 horas; enoxaparina 0,75 a 1 mg/kg SC cada 6 horas; heparina no fraccionada 250 U/kg SC cada 6 horas, con control anti-Xa (0,35 a 0,7 U/mL); y rivaroxabán 0,5 a 1 mg/kg al día, con datos preliminares. La guía ACVIM acepta heparina o un inhibidor oral del factor Xa.', s: ['curative19', 'acvim'] },
  trombolisis: { t: 'Trombolíticos', x: 'La guía ACVIM no recomienda los trombolíticos en el gato con tromboembolismo (nivel de evidencia alto). En el ensayo BLASTT, el tPA no mejoró de forma significativa la sobrevida frente al placebo.', s: ['acvim', 'blastt'] },
  paracetamol: { t: 'Paracetamol: tóxico para gatos', x: 'Los gatos tienen poca capacidad de glucuronidación. Por eso, el paracetamol les produce metahemoglobinemia en pocas horas: mucosas café, dificultad para respirar e hinchazón de la cara y las patas. Los signos aparecen desde 10 mg/kg, y un comprimido humano supera con creces esa dosis en un gato.', s: ['merck'] },
  pronostico: { t: 'Lo que dicen los estudios sobre el pronóstico', x: 'En clínicas generales del Reino Unido, el 61,2 % de los gatos se eutanasió al llegar, y el 12 % seguía vivo a los 7 días. En un hospital de referencia, el 45 % de los tratados llegó al alta. La temperatura al ingreso, el número de patas afectadas y la insuficiencia cardíaca cambian el pronóstico. Son promedios de grupos: no dicen qué le pasará a Lucas.', s: ['borgeat', 'smith', 'acvim'] },
  furosemida: { t: 'Furosemida', x: 'Diurético para la insuficiencia cardíaca. Dosis de la guía ACVIM: en la urgencia, 1 a 2 mg/kg IV en bolos o infusión. En casa, 0,5 a 2 mg/kg VO cada 8 a 12 horas; a menudo se parte con 1 a 2 mg/kg cada 12 horas.', s: ['acvim'] },
  dual: { t: 'Clopidogrel más rivaroxabán', x: 'Un estudio en 32 gatos usó clopidogrel 18,75 mg más rivaroxabán 2,5 mg por gato cada 24 horas. Hubo 5 sangrados leves y ninguno grave. La guía ACVIM acepta sumar un segundo antitrombótico en gatos con riesgo muy alto.', s: ['riva', 'acvim'] },
  cirugia: { t: 'Cirugía para retirar el trombo', x: 'Hay pocos datos. En una serie de 13 gatos operados, el 53,8 % llegó al alta. Esos gatos se eligieron por estar estables, así que el resultado no se puede comparar con el del total de gatos con trombo.', s: ['cirugia'] }
};

/* Exámenes realizados: la ficha clínica que el jugador abre con el botón «Exámenes». Valores e informes del juego;
   rangos de referencia de las tablas del gato del Manual MSD. Los ecocardiogramas van descritos, sin cifras de corte. */
const paso = (st, id) => st.path.some(p => p.node === id);
const MES = { n0: 'Marzo', n1: 'Marzo', n2: 'Marzo', n3: 'Abril', c0: 'Septiembre', u1: 'Domingo · urgencia', u3: 'Hospitalización', c1: 'Marzo siguiente', c2: 'Junio · urgencia' };
const mesInv = (st, k, def) => { const p = [...st.path].reverse().find(x => x.inv === k); return (p && MES[p.node]) || def; };
const porRx = st => st.path.some(p => p.inv === 'icc' && /^Radiografía/.test(p.a));
const EXAMENES = [
  { id: 'xNtpro', t: 'NT-proBNP, prueba rápida en la consulta', fecha: 'Marzo · control anual', origen: 'resultado del juego', s: ['acvim'],
    si: st => has(st, 'ntpro'),
    filas: () => [['NT-proBNP (prueba rápida)', 'Positivo', '', 'Negativo', 'hi']],
    concl: () => 'Positivo: el corazón está sobrecargado. La prueba no dice cuánto, así que hay que confirmar con ecocardiograma.' },
  { id: 'xEcg', t: 'Electrocardiograma', fecha: 'Marzo', origen: 'informe del juego', s: [],
    si: st => has(st, 'ecg'),
    informe: () => 'Ritmo sinusal regular. Sin arritmias durante el registro. Ondas y complejos sin alteraciones evidentes.',
    concl: () => 'Electrocardiograma sin hallazgos. Un trazado normal no descarta una cardiomiopatía.' },
  { id: 'xEcoParcial', t: 'Ecocardiograma rápido', fecha: 'Marzo', origen: 'informe del juego', s: [],
    si: st => has(st, 'eco_parcial') && !has(st, 'sabe_estadio'),
    informe: () => 'Ventrículo izquierdo: pared engrosada.\nAurícula izquierda: no evaluada.\nBúsqueda de contraste espontáneo o trombo: no realizada.',
    concl: () => 'Confirma el engrosamiento. Sin evaluar la aurícula, no se puede saber la etapa ni el riesgo de trombo.' },
  { id: 'xEco', t: 'Ecocardiograma completo', fecha: st => mesInv(st, 'estadio', 'Marzo'), origen: 'informe del juego', s: ['acvim'],
    si: st => has(st, 'sabe_estadio'),
    informe: st => ({ b1: 'Ventrículo izquierdo: pared engrosada, con buena función sistólica.\nAurícula izquierda: tamaño normal, con buena contracción.\nSin contraste espontáneo ni trombos.\nSin derrame pericárdico ni pleural.', b2: 'Ventrículo izquierdo: pared engrosada.\nAurícula izquierda: moderadamente agrandada, con contracción conservada.\nSin contraste espontáneo ni trombos.\nSin derrame pericárdico ni pleural.', b2sec: 'Ventrículo izquierdo: pared engrosada.\nAurícula izquierda: muy agrandada, con contracción disminuida.\nContraste ecocardiográfico espontáneo («humo») en la aurícula y la orejuela. Sin trombo visible.\nSin derrame pericárdico ni pleural.' })[st.ver.estadio],
    concl: st => ({ b1: 'Cardiomiopatía hipertrófica, etapa B1 de la guía ACVIM: bajo riesgo por ahora.', b2: 'Cardiomiopatía hipertrófica, etapa B2: mayor riesgo de insuficiencia cardíaca y de trombo.', b2sec: 'Cardiomiopatía hipertrófica, etapa B2 con contraste espontáneo: riesgo muy alto de trombo.' })[st.ver.estadio] },
  { id: 'xRxU', t: 'Radiografía de tórax', fecha: st => mesInv(st, 'icc', 'Domingo · urgencia'), origen: 'informe del juego', s: [],
    si: st => has(st, 'sabe_icc') && porRx(st),
    informe: st => st.ver.icc === 'si' ? 'Silueta cardíaca agrandada, sobre todo la aurícula izquierda.\nPatrón intersticial a alveolar en los campos pulmonares, compatible con edema.\nLeve derrame pleural.' : 'Silueta cardíaca levemente agrandada.\nCampos pulmonares sin edema.\nSin derrame pleural.',
    concl: st => st.ver.icc === 'si' ? 'Insuficiencia cardíaca congestiva: edema pulmonar y derrame pleural.' : 'Sin signos de insuficiencia cardíaca.' },
  { id: 'xBioU', t: 'Bioquímica básica de urgencia', fecha: 'Domingo · urgencia', origen: 'valores del juego', s: ['msdbio'],
    si: st => has(st, 'sabe_icc') && porRx(st),
    filas: () => [['Urea (BUN)', '41', 'mg/dL', '19–34'], ['Creatinina', '2,0', 'mg/dL', '0,9–2,2'], ['Glucosa', '214', 'mg/dL', '60–120'], ['Potasio', '4,6', 'mEq/L', '3,7–6,1'], ['Sodio', '151', 'mEq/L', '146–156']],
    concl: () => 'Glucosa alta y urea levemente alta; potasio normal al ingreso.' },
  { id: 'xPocus', t: 'Ecografía rápida del tórax', fecha: st => mesInv(st, 'icc', 'Domingo · urgencia'), origen: 'informe del juego', s: [],
    si: st => has(st, 'sabe_icc') && !porRx(st),
    informe: st => st.ver.icc === 'si' ? 'Líneas B múltiples en ambos hemitórax.\nDerrame pleural leve.\nAurícula izquierda agrandada a la vista rápida.' : 'Pulmón con deslizamiento normal y sin líneas B.\nSin derrame pleural ni pericárdico.',
    concl: st => st.ver.icc === 'si' ? 'Hay líquido en los pulmones y alrededor: insuficiencia cardíaca.' : 'Sin líquido: respira rápido por el dolor y el estrés.' },
  { id: 'xRxC2', t: 'Radiografía de tórax', fecha: 'Junio · urgencia', origen: 'informe del juego', s: [],
    si: st => st.path.some(p => p.node === 'c2' && /^Radiografía/.test(p.a)),
    informe: () => 'Silueta cardíaca agrandada, sobre todo la aurícula izquierda.\nPatrón intersticial a alveolar compatible con edema pulmonar.\nDerrame pleural leve.\nLucas se agitó y le costó más respirar durante la toma.',
    concl: () => 'Insuficiencia cardíaca congestiva. La radiografía confirmó el diagnóstico, pero estresó a Lucas antes del tratamiento.' },
  { id: 'xK', t: 'Potasio seriado en hospitalización', fecha: 'Hospitalización · cada 6 a 8 horas', origen: 'valores del juego', s: ['msdbio'],
    si: st => has(st, 'sabe_potasio'),
    filas: st => st.ver.potasio === 'sube' ? [['Potasio, ingreso', '4,6', 'mEq/L', '3,7–6,1'], ['Potasio, 8 horas', '5,8', 'mEq/L', '3,7–6,1'], ['Potasio, 16 horas', '6,7', 'mEq/L', '3,7–6,1'], ['Potasio, 24 horas', '5,9', 'mEq/L', '3,7–6,1']] : [['Potasio, ingreso', '4,5', 'mEq/L', '3,7–6,1'], ['Potasio, 8 horas', '4,4', 'mEq/L', '3,7–6,1'], ['Potasio, 16 horas', '4,6', 'mEq/L', '3,7–6,1'], ['Potasio, 24 horas', '4,3', 'mEq/L', '3,7–6,1']],
    concl: st => st.ver.potasio === 'sube' ? 'El potasio subió al volver la sangre a las patas y se corrigió a tiempo.' : 'Potasio estable.' }
];

/* Cifras de la evidencia (tabla de apoyo) */
const METALES = [
  { m: 'Gatos con cardiopatía diagnosticada antes del trombo', med: '11,6 % (29 de 250)', pot: '2004-2012', rie: 'Borgeat 2014', s: ['borgeat'] },
  { m: 'Eutanasia al llegar a la clínica general', med: '61,2 %', pot: '2004-2012', rie: 'Borgeat 2014', s: ['borgeat'] },
  { m: 'Alta de los gatos tratados (hospital de referencia)', med: '45 % (39 de 87)', pot: '1992-2001', rie: 'Smith 2003', s: ['smith'] },
  { m: 'Recurrencia con clopidogrel frente a aspirina', med: 'Mediana 443 frente a 192 días', pot: 'Ensayo FAT CAT', rie: 'Hogan 2015', s: ['fatcat'] },
  { m: 'Alta con tPA frente a placebo', med: '45 % frente a 30 %, sin diferencia significativa', pot: 'Ensayo BLASTT', rie: 'Guillaumin 2022', s: ['blastt'] },
  { m: 'Recurrencia en sobrevivientes', med: '46,7 %, mediana 118 días', pot: '2004-2012', rie: 'Borgeat 2014', s: ['borgeat'] }
];

const PEOPLE = {
  narr: { n: 'Narrador', r: '' },
  tu: { n: 'Tú', r: 'Médico/a veterinario/a de la clínica (cargo que elige el jugador)' },
  sof: { n: 'Sofía Rivas', r: 'Tutora de Lucas, profesora de básica' },
  tom: { n: 'Tomás', r: 'Hijo de Sofía, 12 años' },
  val: { n: 'Dra. Valentina Paredes', r: 'Cardióloga veterinaria a cargo de las interconsultas de la clínica' },
  die: { n: 'Dr. Diego Soto', r: 'Médico veterinario de la urgencia 24 horas, turno de noche' },
  pam: { n: 'Pamela Leiva', r: 'Técnica en enfermería veterinaria (TENS) de hospitalización' },
  mar: { n: 'Dra. Marta Ibáñez', r: 'Directora médica de la clínica' }
};

/* Ayudas de lectura del caso */
const E_ = () => (typeof VER_ACT !== 'undefined' && VER_ACT.estadio) || 'b2';
const anti = st => has(st, 'clopi') || has(st, 'dual');
/* Riesgo de que el trombo aparezca después de la fase 1 (regla del juego, inspirada en ACVIM y CURATIVE) */
function riesgo(st) {
  const E = st.ver.estadio, irr = st.ver.adherencia === 'irregular';
  if (E === 'b1') return false;
  if (has(st, 'warfarina')) return true;
  if (has(st, 'dual')) return false;
  if (has(st, 'clopi')) return E === 'b2sec' && irr && !has(st, 'apoyo_adherencia');
  if (has(st, 'aspirina')) return E === 'b2sec' || irr;
  return true;
}
function riesgo2(st) {
  const E = st.ver.estadio, irr = st.ver.adherencia === 'irregular';
  if (E === 'b1') return false;
  if (has(st, 'suspende')) return true;
  if (has(st, 'dual')) return false;
  if (has(st, 'clopi')) return E === 'b2sec' && irr && !has(st, 'apoyo_adherencia');
  return true;
}
function recaida(st) {
  if (has(st, 'sin_sec') || has(st, 'suspende2')) return true;
  if (has(st, 'dual_sec')) return false;
  if (has(st, 'asp_sec')) return true;
  if (has(st, 'clopi_sec')) return st.ver.adherencia === 'irregular' && !has(st, 'apoyo_adherencia');
  return true;
}
const vivo = st => !has(st, 'muerte') && !has(st, 'eutanasia');
/* Evolución a las 72 horas (regla del juego) */
function evolucion(st) {
  if (has(st, 'intox') || has(st, 'hiperk') && !has(st, 'sabe_potasio')) return 'no';
  if (st.ver.miembros === 'una') return has(st, 'anticoag') ? 'recupera' : 'parcial';
  if (has(st, 'anticoag') && has(st, 'llega_pronto') && has(st, 'analgesia')) return 'parcial';
  return 'no';
}
const S_ = () => { try { return typeof st !== 'undefined' ? st : null; } catch (e) { return null; } };

/* fase 1: el soplo · fase 2: el trombo (o no) · fase 3: volver a casa · fase 4: el tiempo */
const NODES = [
  /* ---------- Fase 1 · El soplo ---------- */
  { id: 'n0', fase: 1, date: 'Marzo · control anual', place: 'consulta', vista: 'pixel', real: ['rSoplo'],
    lines: [
      { w: 'sof', x: 'Viene solo por la vacuna, doctor/a. Está perfecto: duerme, come y se sube a todos los muebles.' },
      { w: 'narr', x: 'Lucas es un gato mestizo de pelo corto, macho castrado, de 8 años y 5 kilos. Al auscultarlo, escuchas un soplo y un ritmo de galope que no estaban anotados el año pasado.' },
      { w: 'pam', x: 'En la ficha del año pasado dice «corazón normal». ¿Lo vacunamos igual?' }
    ],
    ask: 'Lucas tiene un soplo y un galope nuevos, y viene solo por la vacuna. ¿Qué hace el equipo?',
    opts: [
      { t: 'Explicarle a Sofía lo que escuchaste y proponer un ecocardiograma con la cardióloga', fx: { sab: 4, con: 4, agr: -1 }, set: ['pide_eco'] },
      { t: 'Hacer hoy la prueba rápida de NT-proBNP en la consulta', fx: { sab: 3, agr: -1 }, set: ['ntpro'], ficha: 'ntpro' },
      { t: 'Vacunar y anotar «soplo leve, controlar el próximo año»', fx: { sab: -5, con: 2 }, set: ['ignora_soplo'] },
      { t: 'Tomar un electrocardiograma para descartar una cardiomiopatía', fx: { sab: -1, agr: -2, eco: -1 }, set: ['ecg'], ficha: 'ecg' },
      { nivel: 'terreno', t: 'Pedirle a tu supervisor/a que también lo ausculte antes de decir nada', fx: { coo: 5, sab: 2 }, set: ['pide_eco'] },
      { nivel: 'fisc', t: 'Proponer el ecocardiograma y darle a Sofía por escrito qué vigilar en casa mientras tanto', fx: { sab: 3, con: 5 }, set: ['pide_eco', 'alarma'] },
      { nivel: 'reg', t: 'Hacer tú mismo/a el ecocardiograma hoy, como cardiólogo/a de la clínica', fx: { sab: 4, agr: -3, coo: 2 }, set: ['pide_eco'], inv: 'estadio' },
      { nivel: 'nac', t: 'Ofrecer un ecocardiograma a precio reducido a todo gato con soplo detectado en un control', fx: { agr: 3, con: 3, coo: 2, sab: 2 }, set: ['pide_eco', 'programa_soplo'] }
    ] },

  { id: 'n1', fase: 1, date: 'Marzo · una semana después', place: 'consulta', vista: 'escena', real: ['rEtapas'],
    lines: [
      { w: 'val', get x() { const s = S_(); return s && has(s, 'ntpro') ? 'El NT-proBNP rápido salió positivo. Eso no me dice cuánto está enfermo el corazón: hay que mirarlo.' : 'Un soplo en un gato de esta edad puede ser muchas cosas. La pregunta que importa es si la aurícula izquierda está grande.'; } },
      { w: 'sof', x: '¿Y cuánto sale ese examen? Este mes estamos justos.' }
    ],
    ask: '¿Cómo estudia el equipo el corazón de Lucas?',
    opts: [
      { si: st => !has(st, 'sabe_estadio'), t: 'Hacer un ecocardiograma completo: grosor del ventrículo, tamaño y contracción de la aurícula izquierda, y búsqueda de humo o trombo', fx: { sab: 2, agr: -4 }, inv: 'estadio' },
      { si: st => !has(st, 'sabe_estadio'), t: 'Hacer un ecocardiograma rápido, solo para ver si el músculo está grueso', fx: { sab: 3, agr: -2 }, set: ['eco_parcial'] },
      { si: st => !has(st, 'sabe_estadio'), t: 'No hacer ecocardiograma por el costo y decidir con el examen físico', fx: { sab: -4, agr: 3 }, set: ['sin_eco'] },
      { si: st => !has(st, 'sabe_estadio'), t: 'Conversar primero sobre cuánto pueden gastar y ofrecer el ecocardiograma en cuotas', fx: { con: 4, agr: 2 }, inv: 'bolsillo', set: ['pide_eco'] },
      { si: st => has(st, 'sabe_estadio'), t: 'Mostrarle a Sofía el ecocardiograma en pantalla y explicarle qué significa la etapa de Lucas', fx: { con: 6, sab: 2 } },
      { si: st => has(st, 'sabe_estadio'), t: 'Repetir el ecocardiograma con la cardióloga para estar seguros', fx: { agr: -4, sab: 1, con: -1 } },
      { t: 'Presentar el caso de Lucas en la reunión clínica del equipo', fx: { coo: 8, sab: 1 }, set: ['mesa'] }
    ] },

  { id: 'n2', fase: 1, date: 'Marzo · la decisión', place: 'consulta', vista: 'mapa', real: ['rRiesgo', 'rClopi'],
    lines: [
      { w: 'val', get x() { const s = S_(); if (!s || !has(s, 'sabe_estadio')) return 'Sin un ecocardiograma completo, no sé si la aurícula está grande. Tendremos que decidir con lo que hay.'; const E = s.ver.estadio; return E === 'b1' ? 'La aurícula es normal. Es una B1: hoy el riesgo de trombo es bajo.' : E === 'b2' ? 'La aurícula está agrandada. Es una B2: el riesgo de trombo es real.' : 'Hay humo en la aurícula. Es una B2 con riesgo muy alto de trombo.'; } },
      { w: 'sof', x: '¿Va a tener que tomar remedios toda la vida? Es difícil darle pastillas, se esconde debajo de la cama.' }
    ],
    ask: '¿Qué indica el equipo para prevenir un trombo?',
    opts: [
      { t: 'Indicar clopidogrel 18,75 mg por gato cada 24 horas por vía oral, con comida', fx: st => ({ eco: (has(st, 'sabe_estadio') && st.ver.estadio === 'b1') ? -2 : 6, agr: -2, ani: 2 }), set: ['clopi'], ficha: 'clopi' },
      { t: 'Indicar aspirina, porque es barata y fácil de conseguir', fx: { eco: -5, agr: 1 }, set: ['aspirina'], ficha: 'aspirina' },
      { t: 'Indicar clopidogrel más rivaroxabán 2,5 mg por gato cada 24 horas, por si acaso', fx: st => ({ eco: (has(st, 'sabe_estadio') && st.ver.estadio === 'b2sec') ? 6 : -3, agr: -4 }), set: ['dual'], ficha: 'dual' },
      { t: 'No indicar nada por ahora y controlar el corazón en 6 a 12 meses', fx: st => ({ eco: (has(st, 'sabe_estadio') && st.ver.estadio === 'b1') ? 4 : -2, agr: 2 }), set: ['sin_profilaxis'] },
      { t: 'Indicar warfarina, el anticoagulante que se usa en personas', fx: { eco: -9, ani: -3 }, set: ['warfarina'], ficha: 'warfarina' },
      { nivel: 'reg', t: 'Decidir según tu ecocardiograma: sin antitrombótico si es B1, clopidogrel si es B2, y sumar rivaroxabán si hay humo', fx: st => ({ eco: has(st, 'sabe_estadio') ? 8 : -2, sab: 2 }), set: st => [st.ver.estadio === 'b1' ? 'sin_profilaxis' : st.ver.estadio === 'b2' ? 'clopi' : 'dual'] },
      { nivel: 'nac', t: 'Dejar escrito un protocolo de la clínica para prevenir trombos en gatos con cardiomiopatía y empezar clopidogrel', fx: { coo: 7, eco: 4, agr: -2 }, set: ['clopi', 'protocolo'] }
    ] },

  { id: 'n3', fase: 1, date: 'Abril · en casa', place: 'casa', vista: 'pixel', real: [],
    lines: [
      { w: 'tom', x: 'Lucas se tragó la pastilla escondida en el paté y después la escupió detrás del sillón.' },
      { w: 'sof', x: 'Doctor/a, ¿hay algo que tengamos que vigilar? No quiero que le pase algo mientras estoy en el colegio.' }
    ],
    ask: '¿Qué le enseña el equipo a la familia?',
    opts: [
      { t: 'Enseñar los signos de alarma (patas traseras frías o arrastradas, quejidos de dolor o respiración rápida) y que vengan de inmediato a la urgencia', fx: { con: 4, per: 3, coo: 2 }, set: ['alarma'] },
      { si: st => anti(st) || has(st, 'aspirina'), t: 'Enseñar cómo darle la pastilla, entregar un calendario para marcar cada dosis y llamar en dos semanas', fx: { con: 4, coo: 2 }, inv: 'adherencia', set: ['apoyo_adherencia'] },
      { t: 'Enseñar a contar en casa la frecuencia respiratoria de Lucas mientras duerme y a anotarla', fx: { sab: 3, con: 2 }, set: ['fr_casa'] },
      { t: 'No enseñar nada especial: «si pasa algo, nos llaman»', fx: { con: -3 } },
      { nivel: 'terreno', t: 'Enseñarle a Tomás a dar la pastilla y a anotar cada dosis en el calendario del refrigerador', fx: { con: 5, sab: 2 }, inv: 'adherencia', set: ['apoyo_adherencia'] },
      { nivel: 'fisc', t: 'Darles por escrito los signos de alarma y el teléfono de la urgencia 24 horas', fx: { con: 4, per: 3 }, set: ['alarma'] }
    ] },

  /* ---------- Fase 2 · Sin trombo (por ahora): control a los 6 meses ---------- */
  { id: 'c0', fase: 2, date: 'Septiembre · control a los 6 meses', place: 'consulta', vista: 'pixel', real: [], solo: st => has(st, 'sin_ate') && !has(st, 'ate'),
    lines: [
      { w: 'sof', get x() { const s = S_(); return s && (anti(s) || has(s, 'aspirina')) ? 'Está tan bien que pensamos dejar de darle la pastilla. ¿Para qué darle algo si no tiene nada?' : 'Lo vemos igual que siempre. ¿Hay que hacerle algo más?'; } },
      { w: 'val', x: 'La enfermedad del corazón no se ve desde afuera. Lo que importa es si la aurícula sigue creciendo.' }
    ],
    ask: '¿Qué propone el equipo en el control de los 6 meses?',
    opts: [
      { t: 'Hacer un ecocardiograma de control para ver si la aurícula creció', fx: { sab: 4, agr: -3 }, inv: 'estadio', set: ['control_eco'] },
      { si: st => anti(st) || has(st, 'aspirina'), t: 'Suspender el antitrombótico, ya que Lucas está bien', fx: { con: 2, agr: 2 }, set: ['suspende'] },
      { si: st => anti(st) || has(st, 'aspirina'), t: 'Seguir con el antitrombótico y revisar con la familia cómo va la pastilla', fx: { con: 3 }, inv: 'adherencia', set: ['apoyo_adherencia'] },
      { si: st => has(st, 'aspirina'), t: 'Cambiar la aspirina por clopidogrel', fx: { eco: 6, agr: -1 }, set: ['clopi'], ficha: 'clopi' },
      { si: st => !anti(st) && !has(st, 'aspirina') && has(st, 'sabe_estadio') && st.ver.estadio !== 'b1', t: 'Empezar ahora clopidogrel 18,75 mg cada 24 horas', fx: { eco: 6, agr: -2 }, set: ['clopi'], ficha: 'clopi' },
      { t: 'No volver a controlar hasta el próximo año', fx: { sab: -4, agr: 2 } }
    ] },

  /* ---------- Fase 2 · La noche del trombo ---------- */
  { id: 'u0', fase: 2, date: 'Una madrugada de domingo · 2:40', place: 'casa', vista: 'pixel', real: [], solo: st => has(st, 'ate'),
    lines: [
      { w: 'narr', x: 'Lucas da un grito y cae del sillón. Se arrastra con las patas delanteras, porque las traseras no le responden.' },
      { w: 'sof', get x() { const s = S_(); return s && has(s, 'alarma') ? '¡Es lo que nos dijeron! Tiene las patas de atrás frías. Voy saliendo a la urgencia.' : 'No sé qué tiene. Llora y no camina. Tengo paracetamol en el botiquín, ¿se lo doy?'; } }
    ],
    ask: 'Sofía llama a la urgencia 24 horas. ¿Qué le dice el equipo por teléfono?',
    opts: [
      { t: 'Pedirle que venga ya, con Lucas en su transportadora, y que no le dé ningún medicamento de la casa', fx: { per: 3, ani: 3, con: 3 }, set: ['llega_pronto'] },
      { si: st => !has(st, 'alarma'), t: 'Decirle que le dé medio paracetamol para el dolor y lo traiga en la mañana', fx: { eco: -10, per: -4 }, set: ['paracetamol', 'llega_tarde'], ficha: 'paracetamol' },
      { t: 'Decirle que espere a que abra la clínica de siempre, a las nueve', fx: { per: -8, ani: -5 }, set: ['llega_tarde'] },
      { si: st => has(st, 'alarma'), t: 'Preparar el box y avisar al médico/a de turno que llega un gato con sospecha de trombo', fx: { coo: 6, per: 4, ani: 3 }, set: ['llega_pronto', 'box'] },
      { nivel: 'nac', t: 'Activar el protocolo de la clínica para gatos con tromboembolismo', fx: st => has(st, 'protocolo') ? { coo: 8, per: 5, ani: 3 } : { coo: -2 }, set: ['llega_pronto', 'box'] }
    ] },

  { id: 'u1', fase: 2, date: 'Domingo · 3:30, urgencia 24 horas', place: 'urgencia', vista: 'escena', real: ['rAgudo', 'rTpa'], solo: st => has(st, 'ate'),
    entry: st => has(st, 'llega_tarde') ? { ani: -4, per: -4 } : {},
    lines: [
      { w: 'die', get x() { const s = S_(); return s && has(s, 'llega_tarde') ? 'Llegó con 36,1 °C y lleva más de seis horas así. Las patas están frías y duras.' : 'Lucas llega con 37,6 °C. Grita cuando lo tocas y respira rápido con la boca abierta.'; } },
      { w: 'pam', x: '¿Qué hago primero? ¿Lo pesamos, le pongo la vía o tomamos la radiografía?' }
    ],
    ask: '¿Qué hace primero el equipo de urgencia?',
    opts: [
      { t: 'Dar analgesia con un opioide agonista mu antes de cualquier examen (dosis según el formulario)', fx: { per: 10, eco: 4, con: 3 }, set: ['analgesia'], ficha: 'analgesia' },
      { t: 'Hacer primero el examen completo: temperatura, patas afectadas, movimiento y respiración', fx: { per: -3, sab: 2 }, inv: 'miembros' },
      { t: 'Radiografía de tórax y exámenes de sangre antes del analgésico', fx: { per: -7, sab: 3, agr: -3 }, inv: 'icc' },
      { t: 'Dar un trombolítico (tPA) de inmediato para disolver el trombo', fx: { eco: -7, agr: -8 }, set: ['tpa'], ficha: 'trombolisis' },
      { t: 'Dar heparina de bajo peso molecular cuanto antes', fx: { eco: 4, ani: 3 }, set: ['anticoag'], ficha: 'heparinas' },
      { nivel: 'reg', t: 'Dar analgesia y, mientras hace efecto, hacer una ecografía rápida del tórax en el box', fx: { per: 7, sab: 2, eco: 3 }, set: ['analgesia'], inv: 'icc' },
      { nivel: 'terreno', t: 'Pedir al médico/a de turno que te supervise y anotar la hora de cada fármaco', fx: { coo: 6, sab: 2 } },
      { mesa: 'mesa', t: 'Seguir lo que acordó el equipo en la reunión clínica', fx: st => has(st, 'mesa_urgencia') ? { per: 8, eco: 5, coo: 4 } : { coo: 3 }, set: ['analgesia'] }
    ] },

  { id: 'u2', fase: 2, date: 'Domingo · 4:15, sala de conversación', place: 'sala', vista: 'escena', real: ['rPron'], solo: st => has(st, 'ate'),
    lines: [
      { w: 'sof', x: 'Dígame la verdad. ¿Va a volver a caminar? ¿Está sufriendo?' },
      { w: 'tom', x: 'No lo maten, por favor.' }
    ],
    ask: '¿Qué le propone el equipo a la familia?',
    opts: [
      { t: 'Explicar el pronóstico con las cifras de los estudios, sin decidir por ellos', fx: { con: 6, sab: 2 }, set: ['pronostico'], ficha: 'pronostico' },
      { t: 'Tratar 72 horas y volver a evaluar juntos, con un presupuesto por etapas', fx: { con: 5 }, inv: 'bolsillo', set: ['prueba72'] },
      { t: 'Recomendar ahora la eutanasia humanitaria y explicarla con calma', fx: st => ({ per: has(st, 'analgesia') ? 4 : -2, con: has(st, 'pronostico') ? 2 : -3 }), set: ['eutanasia'] },
      { t: 'Tratar todo lo posible sin hablar todavía de costos', fx: { agr: -8, con: -2 }, set: ['sin_presupuesto'] },
      { t: 'Derivar a un hospital con cuidados intensivos en otra ciudad', fx: { agr: -6, coo: 3, per: -3 }, set: ['deriva'] },
      { nivel: 'reg', t: 'Proponer cirugía para retirar el trombo', fx: { agr: -10, per: -4, sab: 1 }, set: ['cirugia'], ficha: 'cirugia' },
      { nivel: 'fisc', t: 'Explicar las opciones y dejar que la familia lo piense a solas diez minutos', fx: { con: 4, per: -2 }, set: ['pronostico'] }
    ] },

  { id: 'u3', fase: 2, date: 'Domingo a martes · hospitalización', place: 'hosp', vista: 'pixel', real: ['rDosisHep', 'rIcc'], solo: st => has(st, 'ate') && vivo(st),
    lines: [
      { w: 'pam', get x() { const s = S_(); return s && has(s, 'intox') ? 'Tiene las encías color café y la cara hinchada. El paracetamol le está haciendo daño.' : 'Lucas está en su jaula con una manta. Si lo muevo mucho, se queja.'; } },
      { w: 'die', x: 'Necesito un plan claro para el turno: qué le damos, cada cuánto y qué medimos.' }
    ],
    ask: '¿Qué incluye el tratamiento en hospitalización?',
    opts: [
      { t: 'Indicar analgesia continua, enoxaparina 0,75 a 1 mg/kg SC cada 6 horas y una carga de clopidogrel de 75 mg cuando pueda tragar', fx: { eco: 8, ani: 5, per: 5, agr: -4 }, set: ['anticoag', 'analgesia', 'clopi_carga'], ficha: 'heparinas' },
      { t: 'Indicar rivaroxabán oral en vez de inyecciones, con analgesia', fx: { eco: 4, per: 5, ani: 3, agr: -2 }, set: ['anticoag', 'analgesia'], ficha: 'heparinas' },
      { t: 'Indicar solo clopidogrel oral, sin anticoagulante', fx: { eco: -2, ani: -2 }, set: ['clopi_carga'] },
      { t: 'Indicar aspirina y reposo', fx: { eco: -6, ani: -3 } },
      { si: st => has(st, 'sabe_icc') && st.ver.icc === 'si', t: 'Sumar furosemida 1 a 2 mg/kg IV y oxígeno a la analgesia y la heparina', fx: { ani: 9, eco: 5, per: 3 }, set: ['furo', 'anticoag', 'analgesia'], ficha: 'furosemida' },
      { si: st => has(st, 'intox'), t: 'Tratar la intoxicación por paracetamol según el formulario y consultar a toxicología', fx: { ani: 6, eco: 4 }, set: ['trata_intox'], ficha: 'paracetamol' },
      { t: 'Dar furosemida a todo gato con trombo, por si hay líquido', fx: st => (st.ver.icc === 'si' ? { ani: 4, eco: -2 } : { ani: -3, eco: -5 }), set: ['furo'] },
      { nivel: 'terreno', t: 'Hacer una hoja de registro: dolor, temperatura y color de las patas cada pocas horas', fx: { sab: 5, coo: 4 } }
    ] },

  { id: 'u4', fase: 2, date: 'Miércoles · 72 horas', place: 'hosp', vista: 'escena', real: [], solo: st => has(st, 'ate') && vivo(st),
    lines: [
      { w: 'pam', get x() { const s = S_(); if (!s) return ''; const e = evolucion(s); return e === 'recupera' ? 'Lucas apoyó la pata esta mañana y se levantó a comer solo.' : e === 'parcial' ? 'Mueve un poco una pata. La otra sigue fría, pero ya tiene algo de color.' : 'Las patas no mejoran y una almohadilla se puso oscura. No quiere comer.'; } },
      { w: 'sof', x: '¿Y ahora qué? Tomás pregunta todos los días si Lucas viene a la casa.' }
    ],
    entry: st => { const e = evolucion(st); st.flags.push('evol_' + e); return e === 'recupera' ? { ani: 8, per: 6 } : e === 'parcial' ? { ani: 2 } : { ani: -10, per: -8 }; },
    ask: '¿Qué decide el equipo con la familia a las 72 horas?',
    opts: [
      { t: 'Dar el alta con un plan escrito: antitrombótico, analgesia en casa, signos de alarma y control en una semana', fx: { con: 5, agr: 3, coo: 3 }, set: ['alta'] },
      { t: 'Mantenerlo hospitalizado tres días más', fx: st => (st.flags.includes('evol_no') ? { agr: -8, per: -6 } : { agr: -6, ani: 3 }), set: ['mas_hosp'] },
      { si: st => st.flags.includes('evol_no') || st.flags.includes('evol_parcial'), t: 'Proponer la eutanasia humanitaria, porque Lucas no se recupera y sufre', fx: { per: 6, con: 2 }, set: ['eutanasia'] },
      { t: 'Dar el alta sin antitrombótico, ya que se ve mejor', fx: { eco: -6, con: 2, agr: 3 }, set: ['alta', 'sin_sec'] },
      { nivel: 'nac', t: 'Revisar con la familia la cuenta de la hospitalización y ofrecer un plan de pago', fx: { con: 4, agr: 6 }, set: ['alta'] }
    ] },

  /* ---------- Fase 3 · Volver a casa ---------- */
  { id: 'a0', fase: 3, date: 'Primera semana en casa', place: 'casa', vista: 'mapa', real: ['rFatcat', 'rDual'], solo: st => has(st, 'ate') && vivo(st) && !has(st, 'sin_sec'),
    lines: [
      { w: 'val', get x() { const s = S_(); return s && has(s, 'sabe_estadio') && s.ver.estadio === 'b2sec' ? 'Ya sabemos que la aurícula tiene humo. El riesgo de otro trombo es muy alto.' : 'Lucas ya tuvo un trombo: ahora está en etapa C. La pregunta es cómo evitar el segundo.'; } },
      { w: 'sof', x: 'Nos dieron tantos remedios que no sé cuál es para qué.' }
    ],
    ask: '¿Qué antitrombótico indica el equipo para prevenir otro trombo?',
    opts: [
      { t: 'Indicar clopidogrel 18,75 mg por gato cada 24 horas, con comida', fx: { eco: 8, ani: 3, agr: -2 }, set: ['clopi_sec'], ficha: 'clopi' },
      { t: 'Indicar aspirina 81 mg por gato cada 72 horas', fx: { eco: -4, agr: 1 }, set: ['asp_sec'], ficha: 'aspirina' },
      { t: 'Indicar clopidogrel 18,75 mg más rivaroxabán 2,5 mg por gato cada 24 horas', fx: st => ({ eco: has(st, 'sabe_estadio') && st.ver.estadio === 'b2sec' ? 7 : 2, agr: -4, ani: 3 }), set: ['dual_sec'], ficha: 'dual' },
      { t: 'No indicar ninguno, porque el trombo ya pasó', fx: { eco: -9 }, set: ['sin_sec'] },
      { si: st => has(st, 'sabe_icc') && st.ver.icc === 'si', t: 'Indicar clopidogrel y furosemida oral, con control de la respiración en casa', fx: { eco: 7, ani: 5, agr: -3 }, set: ['clopi_sec', 'furo_casa'], ficha: 'furosemida' },
      { nivel: 'nac', t: 'Indicar clopidogrel y crear un seguimiento telefónico de la clínica para gatos dados de alta tras un trombo', fx: { coo: 6, con: 3, eco: 6 }, set: ['clopi_sec', 'seguimiento'] }
    ] },

  { id: 'a1', fase: 3, date: 'Mes 1 en casa', place: 'casa', vista: 'pixel', real: ['rRecurr'], solo: st => has(st, 'ate') && vivo(st),
    lines: [
      { w: 'tom', get x() { const s = S_(); if (s && has(s, 'dual_sec') && s.ver.sangrado === 'si') return 'Lucas estornudó y le salió sangre de la nariz. Paró solo, pero nos asustamos.'; return s && s.ver.adherencia === 'irregular' ? 'La pastilla la escupe casi siempre. Mi mamá ya no sabe qué hacer.' : 'Lucas ya se sube al sillón, aunque cojea un poco.'; } },
      { w: 'sof', x: 'Queremos hacerlo bien, pero también tenemos que trabajar.' }
    ],
    entry: st => (has(st, 'dual_sec') && st.ver.sangrado === 'si') ? (st.flags.push('sangro'), { con: -3 }) : {},
    ask: '¿Cómo acompaña el equipo a la familia?',
    opts: [
      { t: 'Revisar juntos cómo dan la pastilla y buscar una forma que funcione en su casa', fx: { con: 5, coo: 2 }, inv: 'adherencia', set: ['apoyo_adherencia'] },
      { t: 'Usar una escala de calidad de vida con la familia en cada control', fx: { per: 4, con: 4 }, set: ['calidad_vida'] },
      { si: st => has(st, 'sangro'), t: 'Evaluar el sangrado y seguir con los dos antitrombóticos si fue leve', fx: { sab: 3, con: 2 } },
      { si: st => has(st, 'sangro'), t: 'Dejar solo el clopidogrel tras el sangrado', fx: { con: 2 }, set: ['clopi_sec', 'quita_riva'] },
      { t: 'Decirles que si no pueden darle la pastilla, la dejen', fx: { con: -2 }, set: ['suspende2'] },
      { t: 'Indicar ejercicios suaves y controlar cómo camina', fx: { per: 3, ani: 2 } }
    ] },

  { id: 'c1', fase: 3, date: 'Marzo siguiente · un año después', place: 'consulta', vista: 'pixel', real: ['rEtapas'], solo: st => !has(st, 'ate'),
    lines: [
      { w: 'sof', x: 'Ya pasó un año. Lucas sigue igual de regalón.' },
      { w: 'val', get x() { const s = S_(); return s && s.ver.estadio === 'b1' ? 'En una B1, la guía pide revisar una vez al año si la aurícula crece.' : 'Hay que ver cómo está la aurícula y si el tratamiento sigue siendo el correcto.'; } }
    ],
    ask: '¿Qué hace el equipo en el control anual?',
    opts: [
      { t: 'Hacer el ecocardiograma anual para ver si la aurícula creció', fx: { sab: 5, agr: -3 }, inv: 'estadio', set: ['control_eco'] },
      { t: 'Revisar con la familia si Lucas toma la pastilla y cómo se la dan', fx: { con: 3 }, inv: 'adherencia' },
      { t: 'Solo vacunar: si está bien, no hay que buscar problemas', fx: { sab: -4, agr: 2 } },
      { nivel: 'nac', t: 'Revisar cuántos gatos con soplo de la clínica ya tienen ecocardiograma y llamar a los que faltan', fx: { coo: 6, sab: 4 }, set: ['programa_soplo'] }
    ] },

  { id: 'c2', fase: 3, date: 'Junio · una noche de frío', place: 'urgencia', vista: 'escena', real: ['rIcc'], solo: st => !has(st, 'ate') && st.ver.estadio !== 'b1' && st.ver.icc === 'si',
    entry: st => has(st, 'fr_casa') ? { sab: 3 } : { ani: -5 },
    lines: [
      { w: 'sof', get x() { const s = S_(); return s && has(s, 'fr_casa') ? 'Le conté la respiración mientras dormía, como nos enseñaron: 56 por minuto. Siempre eran como 24.' : 'Lucas respira con la boca abierta y no se quiere acostar. Lo trajimos de inmediato.'; } },
      { w: 'die', x: 'No hay trombo: las patas están tibias y con pulso. Pero esto parece insuficiencia cardíaca.' }
    ],
    ask: 'Lucas llega respirando con esfuerzo, sin trombo. ¿Qué hace primero el equipo de urgencia?',
    opts: [
      { t: 'Dar oxígeno y furosemida 1 a 2 mg/kg IV con manejo suave, sin estresarlo todavía con exámenes', fx: { ani: 9, per: 4, eco: 6 }, set: ['furo', 'icc_cronica'], ficha: 'furosemida' },
      { t: 'Radiografía de tórax de inmediato, antes de cualquier tratamiento', fx: { per: -6, ani: -5, sab: 4 }, set: ['icc_cronica'] },
      { t: 'Hacer una ecografía rápida del tórax en la camilla, con oxígeno al lado', fx: { sab: 4, per: 1 }, set: ['icc_cronica'], inv: 'icc' },
      { t: 'Empezar un inhibidor de la enzima convertidora (benazepril) para la urgencia', fx: { eco: -6, ani: -2 }, set: ['icc_cronica'], ficha: 'benazepril' },
      { t: 'Mandarlo a casa con un antibiótico por si es una neumonía', fx: { eco: -8, ani: -8, con: -2 }, set: ['icc_cronica'] },
      { nivel: 'reg', t: 'Dar furosemida y oxígeno y, cuando esté estable, hacer un ecocardiograma para decidir si sumar pimobendan', fx: { ani: 8, eco: 6, sab: 4, agr: -3 }, set: ['furo', 'icc_cronica'], ficha: 'furosemida' }
    ] },

  /* ---------- Fase 4 · El tiempo ---------- */
  { id: 'r0', fase: 4, date: 'Meses después · otra madrugada', place: 'urgencia', vista: 'escena', real: ['rRecurr'], solo: st => has(st, 'recaida') && vivo(st),
    entry: st => ({ ani: -15, per: -10 }),
    lines: [
      { w: 'sof', x: 'Otra vez. Las mismas patas, el mismo grito. No sé si podemos pasar por todo esto de nuevo.' },
      { w: 'die', x: 'Es un segundo trombo. Ya conocemos a Lucas: hay que decidir con la familia.' }
    ],
    ask: 'Lucas tiene un segundo trombo. ¿Qué le propone el equipo a la familia?',
    opts: [
      { t: 'Dar analgesia de inmediato y luego la eutanasia humanitaria, con la familia presente', fx: { per: 8, con: 5 }, set: ['eutanasia', 'eutanasia2'] },
      { t: 'Tratar otra vez 72 horas, igual que la primera vez', fx: { agr: -10, per: -4, ani: 3 }, set: ['retrata'] },
      { t: 'Ofrecer cuidados paliativos en casa con analgesia, sin hospitalizar', fx: { per: -2, con: 3, agr: 2 }, set: ['paliativo'] },
      { t: 'Hacer la eutanasia sin analgesia previa, para no hacerlo esperar', fx: { per: -6, con: -4 }, set: ['eutanasia', 'eutanasia2'] }
    ] },

  { id: 'r1', fase: 4, date: 'Un año y medio después del soplo', place: 'sala', vista: 'mapa', real: [],
    lines: [
      { w: 'mar', x: 'El caso de Lucas nos dejó preguntas. ¿Qué cambiamos en la clínica para el próximo gato?' },
      { w: 'pam', x: 'Yo quiero saber qué hacer en los primeros cinco minutos sin tener que llamar a nadie.' }
    ],
    ask: '¿Qué deja instalado el equipo en la clínica?',
    opts: [
      { t: 'Escribir un protocolo de tromboembolismo felino: analgesia primero, heparina pronto y sin trombolíticos de rutina', fx: { coo: 8, eco: 5, per: 3 }, set: ['protocolo'] },
      { t: 'Hacer una hoja para tutores con los signos de alarma y el teléfono de la urgencia', fx: { con: 6, per: 2 }, set: ['hoja_tutores'] },
      { t: 'Pedir un ecocardiograma para todo gato con soplo o galope detectado en un control', fx: { sab: 6, agr: -2 }, set: ['programa_soplo'] },
      { t: 'No instalar nada nuevo, porque cada caso es distinto', fx: { coo: -5 } },
      { nivel: 'nac', t: 'Capacitar a la recepción para reconocer por teléfono a un gato con trombo y pasarlo de inmediato', fx: { coo: 7, per: 3 }, set: ['triage'] }
    ] }
];

/* Sucesos: se disparan solos según lo que hiciste o dejaste de hacer. Todos son inventados. */
const EVENTS = [
  { id: 'e_ate', after: 'n3', vista: 'escena', cd: 'El corazón de Lucas tenía riesgo, y la prevención no alcanzó o no la hubo',
    when: st => riesgo(st), fx: {}, set: ['ate'],
    lines: [{ w: 'narr', x: 'Pasan unas semanas. Lucas parece estar bien, pero en su aurícula izquierda se está formando un trombo. Este suceso es del juego.' }] },
  { id: 'e_sin', after: 'n3', vista: 'escena', cd: 'El riesgo de Lucas era bajo o la prevención funcionó',
    when: st => !riesgo(st), fx: { ani: 3 }, set: ['sin_ate'],
    lines: [{ w: 'narr', x: 'Pasan los meses. Lucas sigue saltando a los muebles y durmiendo al sol. Por ahora, no hay trombo. Este suceso es del juego.' }] },
  { id: 'e_ate2', after: 'c0', vista: 'escena', cd: 'Se suspendió o faltó la prevención en un corazón con riesgo',
    when: st => riesgo2(st), fx: {}, set: ['ate', 'ate_tardio'],
    lines: [{ w: 'narr', x: 'Una noche, unas semanas después del control, el trombo se suelta. Este suceso es del juego.' }] },
  { id: 'e_parac', after: 'u0', vista: 'escena', cd: 'Le dieron paracetamol a Lucas',
    when: st => has(st, 'paracetamol'), fx: { ani: -18, per: -6 }, set: ['intox'],
    lines: [{ w: 'sof', x: 'Le di medio paracetamol como me dijeron. Ahora tiene la cara hinchada y las encías se le ven café.' }, { w: 'narr', x: 'Este suceso es inventado para el juego. El daño del paracetamol en gatos es real (ver la ficha).' }] },
  { id: 'e_frio', after: 'u0', vista: 'escena', cd: 'Lucas llegó a la urgencia horas después',
    when: st => has(st, 'llega_tarde'), fx: { ani: -6, per: -6 }, set: ['hipotermia'],
    lines: [{ w: 'narr', x: 'Lucas pasó la noche en el suelo del living, con dolor. Llega en la mañana, frío. Este suceso es del juego.' }] },
  { id: 'e_tpa', after: 'u1', vista: 'escena', cd: 'Se dio un trombolítico y el potasio de Lucas tendía a subir',
    when: st => has(st, 'tpa') && st.ver.potasio === 'sube', fx: { ani: -14 }, set: ['hiperk', 'reperfusion'],
    lines: [{ w: 'die', x: 'Las patas recuperaron algo de color, pero el monitor muestra un ritmo raro. El potasio se disparó.' }, { w: 'narr', x: 'Este suceso es inventado para el juego.' }] },
  { id: 'e_cuenta', after: 'u2', vista: 'escena', cd: 'Se trató sin presupuesto y la familia podía gastar poco',
    when: st => has(st, 'sin_presupuesto') && st.ver.bolsillo === 'ajustado', fx: { agr: -10, con: -6 }, set: ['deuda'],
    lines: [{ w: 'sof', x: 'Me llegó la cuenta parcial por mensaje. Es más de lo que gano en un mes. Nadie me dijo nada.' }] },
  { id: 'e_edema', after: 'u3', vista: 'escena', cd: 'Lucas tenía líquido en los pulmones y nadie lo buscó ni lo trató',
    when: st => st.ver.icc === 'si' && !has(st, 'sabe_icc') && !has(st, 'furo'), fx: { ani: -14, per: -6 }, set: ['edema'],
    lines: [{ w: 'pam', x: 'Lucas respira con la boca abierta y apoya los codos para tomar aire. Esto ya no es solo dolor.' }, { w: 'narr', x: 'Este suceso es inventado para el juego.' }] },
  { id: 'e_hiperk', after: 'u3', vista: 'escena', cd: 'El potasio subió y nadie lo estaba midiendo',
    when: st => st.ver.potasio === 'sube' && !has(st, 'sabe_potasio') && !has(st, 'hiperk'), fx: { ani: -14 }, set: ['hiperk'],
    lines: [{ w: 'pam', x: 'El monitor pitó en la madrugada: el corazón de Lucas va lento y raro. Nadie le había medido el potasio.' }, { w: 'narr', x: 'Este suceso es inventado para el juego.' }] },
  { id: 'e_muere1', after: 'u1', vista: 'escena', cd: 'La salud de Lucas cayó a 20 o menos en la urgencia',
    when: st => st.ind.ani <= 20, fx: { con: -4 }, set: ['muerte'],
    lines: [{ w: 'die', x: 'El corazón de Lucas se detuvo mientras lo estabilizábamos. No alcanzamos a hacer más.' }, { w: 'narr', x: 'Este suceso es del juego.' }] },
  { id: 'e_muere', after: 'u3', vista: 'escena', cd: 'La salud de Lucas cayó a 20 o menos en la hospitalización',
    when: st => st.ind.ani <= 20, fx: { con: -4 }, set: ['muerte'],
    lines: [{ w: 'die', x: 'Hicimos todo lo que pudimos esta noche. Lucas murió a las 4 de la mañana.' }, { w: 'narr', x: 'Este suceso es del juego.' }] },
  { id: 'e_recaida', after: 'a1', vista: 'escena', cd: 'La prevención después del primer trombo no fue la que recomienda la evidencia, o Lucas no la tomaba',
    when: st => recaida(st), fx: {}, set: ['recaida'],
    lines: [{ w: 'narr', x: 'Pasan unos meses. En la aurícula de Lucas se vuelve a formar un trombo. Este suceso es del juego.' }] },
  { id: 'e_sin_rec', after: 'a1', vista: 'escena', cd: 'La prevención funcionó y Lucas la tomaba',
    when: st => !recaida(st), fx: { ani: 4, per: 3 }, set: ['sin_recaida'],
    lines: [{ w: 'narr', x: 'Pasan los meses sin un nuevo trombo. Lucas cojea un poco al bajar de la cama, pero vuelve a buscar el sol. Este suceso es del juego.' }] }
];

/* Finales: se revisan en este orden. Los marcados «pronto» pueden ocurrir antes de terminar. */
const ENDINGS = [
  { id: 'colapso', tipo: 'colapso', pronto: true, t: 'Se nos fue de las manos', cd: 'Dos o más de estos indicadores en 20 o menos: salud de Lucas, dolor y bienestar, confianza, información clínica, trabajo en equipo y economía de la familia (se revisa después de cada decisión)',
    when: st => ['ani', 'per', 'con', 'sab', 'coo', 'agr'].filter(k => st.ind[k] <= 20).length >= 2,
    x: 'Cada decisión pendiente se sumó a la siguiente. El dolor de Lucas, las cuentas de la familia y los turnos que no se hablaban terminaron decidiendo por todos.' },
  { id: 'murio', tipo: 'triste', pronto: true, t: 'Lucas murió en el hospital', cd: 'Lucas murió durante la hospitalización',
    when: st => has(st, 'muerte'),
    x: 'Lucas murió de madrugada, lejos de su casa. Algunas cosas no se podían cambiar. Otras sí: lo que se midió, lo que se dio y a qué hora. La familia recordará esa noche por mucho tiempo.' },
  { id: 'segundo', tipo: 'triste', pronto: true, t: 'El segundo trombo', cd: 'Hubo un segundo trombo y la familia eligió la eutanasia',
    when: st => has(st, 'eutanasia2'),
    x: 'Lucas tuvo dos trombos. El segundo llegó antes de lo que nadie esperaba, y la familia ya no quiso que pasara por lo mismo. Se despidieron de él en la clínica.' },
  { id: 'despedida', tipo: 'abierto', pronto: true, t: 'Una despedida sin dolor', cd: 'Eutanasia humanitaria con dolor y bienestar en 45 o más y confianza en 50 o más',
    when: st => has(st, 'eutanasia') && st.ind.per >= 45 && st.ind.con >= 50,
    x: 'Lucas se fue sin dolor, con Sofía y Tomás a su lado. No hubo un final feliz, pero sí uno cuidado: la familia entendió qué pasaba y decidió con la información en la mano.' },
  { id: 'despedida_dura', tipo: 'triste', pronto: true, t: 'Una despedida apurada', cd: 'Eutanasia con dolor y bienestar bajo 45 o confianza bajo 50',
    when: st => has(st, 'eutanasia'),
    x: 'Lucas se fue en medio del dolor y la prisa. La familia todavía se pregunta si había otra forma de hacerlo y si alguien les explicó lo que estaba pasando.' },
  { id: 'deuda', tipo: 'triste', t: 'Lucas vive, la familia quedó endeudada', cd: 'Economía de la familia en 25 o menos',
    when: st => st.ind.agr <= 25,
    x: 'Lucas está en casa, pero Sofía sigue pagando la cuenta en cuotas. La próxima vez que algo le pase, quizás no puedan volver a la clínica.' },
  { id: 'paliativo', tipo: 'abierto', t: 'Cuidados en casa', cd: 'Tras el segundo trombo, la familia eligió cuidados paliativos en casa',
    when: st => has(st, 'paliativo'),
    x: 'Lucas pasa sus últimos días en su sillón, con analgesia y visitas del equipo. No se sabe cuánto tiempo será. La familia decidió acompañarlo en casa, y el equipo, acompañarlos a ellos.' },
  { id: 'nadie', tipo: 'abierto', t: 'La familia no volvió', cd: 'Confianza de la familia en 25 o menos',
    when: st => st.ind.con <= 25,
    x: 'Sofía no volvió a la clínica. Nadie sabe si Lucas toma su pastilla ni si alguien le controla el corazón.' },
  { id: 'icc', tipo: 'abierto', t: 'El corazón avisó por otro lado', cd: 'Lucas no tuvo un trombo, pero sí insuficiencia cardíaca',
    when: st => !has(st, 'ate') && has(st, 'icc_cronica'),
    x: 'El trombo no llegó, pero el corazón de Lucas avisó con los pulmones. Ahora toma furosemida y su antitrombótico, y la familia cuenta su respiración cada noche. La enfermedad sigue avanzando, y el equipo la sigue de cerca.' },
  { id: 'no_llego', tipo: 'feliz', t: 'El trombo que no llegó', cd: 'Lucas nunca tuvo un trombo, tenía riesgo (B2) y la prevención fue la indicada',
    when: st => !has(st, 'ate') && st.ver.estadio !== 'b1' && anti(st) && st.ind.ani >= 50,
    x: 'Lucas nunca tuvo un trombo. Nadie celebra lo que no pasó, pero un soplo bien escuchado, un ecocardiograma a tiempo y una pastilla diaria cambiaron su historia.' },
  { id: 'b1', tipo: 'feliz', t: 'Un soplo bajo control', cd: 'Lucas estaba en etapa B1 y nunca tuvo un trombo, con información clínica en 50 o más',
    when: st => !has(st, 'ate') && st.ver.estadio === 'b1' && st.ind.sab >= 50,
    x: 'El corazón de Lucas está enfermo, pero su aurícula sigue de buen tamaño. Con un control al año, el equipo sabrá a tiempo si algo cambia.' },
  { id: 'suerte', tipo: 'abierto', t: 'Sin trombo, sin saber por qué', cd: 'Lucas nunca tuvo un trombo, pero el equipo nunca supo cómo estaba su corazón',
    when: st => !has(st, 'ate') && !has(st, 'sabe_estadio'),
    x: 'Lucas sigue bien, pero nadie sabe cuánto está enfermo su corazón. Puede que nunca pase nada. Puede que pase mañana.' },
  { id: 'camina', tipo: 'feliz', t: 'Lucas volvió al sillón', cd: 'Lucas sobrevivió al trombo, recuperó el movimiento y no tuvo un segundo trombo',
    when: st => has(st, 'ate') && has(st, 'sin_recaida') && has(st, 'evol_recupera'),
    x: 'Lucas camina, cojea un poco en las mañanas y toma su pastilla dentro de un premio. Sofía sabe qué mirar, y la clínica sabe qué hacer si vuelve a pasar.' },
  { id: 'a_medias', tipo: 'abierto', t: 'Una pata que no volvió del todo', cd: 'Lucas sobrevivió al trombo sin recaída, pero con una recuperación parcial',
    when: st => has(st, 'ate') && has(st, 'sin_recaida'),
    x: 'Lucas sobrevivió y no ha vuelto a tener un trombo, pero una de sus patas no recuperó todo el movimiento. Se adaptó a su manera; su familia también.' },
  { id: 'abierto', tipo: 'abierto', t: 'Lucas sigue en control', cd: 'Ninguno de los anteriores',
    when: () => true,
    x: 'Hubo aciertos y hubo costos. La cardiomiopatía de Lucas sigue ahí, y lo que no se resolvió esta vez volverá en el próximo control.' }
];

/* Reunión clínica: se toma una vez, cuando el equipo presenta el caso */
const MESA_DEC = {
  ask: 'Reunión clínica del equipo: ¿qué acuerdan para los gatos con cardiomiopatía como Lucas?',
  opts: [
    { t: 'Acordar qué hacer en la urgencia si llega un gato con trombo: analgesia primero y heparina pronto', fx: { coo: 6, per: 3 }, set: ['mesa_urgencia', 'protocolo'], abre: 'Si Lucas llega a la urgencia, el equipo sabrá qué hacer en los primeros minutos.' },
    { t: 'Acordar que todo gato con soplo o galope tenga un ecocardiograma antes de decidir', fx: { sab: 6 }, set: ['programa_soplo'], abre: 'Los próximos gatos con soplo tendrán su ecocardiograma.' },
    { t: 'Entregar un calendario y hacer una llamada de seguimiento por cada gato con antitrombótico', fx: { con: 4, coo: 3 }, set: ['apoyo_adherencia', 'seguimiento'], abre: 'Las familias recibirán una llamada para ver cómo va la pastilla.' },
    { t: 'Dar presupuestos por etapas en las urgencias largas', fx: { agr: 5, con: 3 }, set: ['presupuestos'], abre: 'Si hay que hospitalizar, la familia sabrá cada gasto antes.' }
  ]
};

/* Ruta de cargos: en ciertos momentos el jugador asume otro cargo de la clínica. Todo es del juego. */
const INST_PRESION = { ani: -1, per: -1, agr: -1 };
const INST = [
  { id: 'iDir', after: 'n2', date: 'Marzo', rol: 'Director/a médico/a de la clínica', escena: 'sala', hipotetico: true,
    ask: 'Tu clínica ve decenas de gatos al mes en control. ¿Qué cambias?',
    opts: [
      { t: 'Exigir una auscultación cuidadosa en todo control anual y registrar el soplo en la ficha', fx: { sab: 5, coo: 3 }, set: ['programa_soplo'] },
      { t: 'Bajar el precio del ecocardiograma para gatos con soplo', fx: { agr: 4, con: 3 } },
      { t: 'No cambiar nada: cada médico/a decide', fx: { coo: -4 } },
      { t: 'Crear un protocolo de tromboembolismo felino para la urgencia', fx: { coo: 6, per: 2 }, set: ['protocolo'] }] },
  { id: 'iTel', after: 'n3', date: 'Abril', rol: 'Recepcionista de la urgencia 24 horas, turno de noche', escena: 'urgencia', hipotetico: true,
    ask: 'A las 3 de la mañana llama alguien: «mi gato no mueve las patas de atrás». ¿Qué haces?',
    opts: [
      { t: 'Decirle que venga ya y avisar al médico/a de turno', fx: { per: 4, coo: 4 }, set: ['triage'] },
      { t: 'Darle hora para el día siguiente', fx: { per: -4, coo: -3 } },
      { t: 'Preguntarle qué le ha dado en la casa y decirle que no le dé nada', fx: { eco: 3, per: 2 } },
      { t: 'Decirle el precio de la consulta de urgencia antes de que venga', fx: { con: 1, agr: 1 } }] },
  { id: 'iplan', after: 'u2', date: 'Domingo · 5:00', rol: 'Médico/a de hospitalización a cargo de Lucas', escena: 'hosp', tipo: 'plan', hipotetico: true,
    ask: 'Arma el plan de monitoreo de Lucas para las próximas 72 horas: qué observar, qué exámenes, quién y cada cuánto.' },
  { id: 'iCardio', after: 'u3', date: 'Martes', rol: 'Cardiólogo/a de interconsulta', escena: 'hosp', hipotetico: true,
    ask: 'Te piden ver a Lucas en hospitalización. ¿Qué haces?',
    opts: [
      { t: 'Hacer un ecocardiograma completo para ver la aurícula y buscar otro trombo', fx: { sab: 4, agr: -2 }, inv: 'estadio' },
      { t: 'Hacer una ecografía rápida del tórax para buscar líquido', fx: { sab: 3 }, inv: 'icc' },
      { t: 'Revisar las dosis del tratamiento contra las guías', fx: { eco: 6, coo: 3 } },
      { t: 'Decir que no es urgente y verlo la próxima semana', fx: { coo: -4, sab: -2 } }] },
  { id: 'imedidas', after: ['a1', 'c1'], date: 'Fin de año', rol: 'Director/a médico/a, junto al equipo', escena: 'sala', tipo: 'paquete', hipotetico: true,
    ask: 'Arma el plan de la clínica para el próximo año. Elige una medida para los gatos, una para las familias y una para el uso de fármacos.',
    grupos: [
      { k: 'gat', t: 'Los gatos', opts: [
        { t: 'Pedir un ecocardiograma para todo gato con soplo o galope', fx: { sab: 5, ani: 3 }, set: ['programa_soplo'] },
        { t: 'Crear un protocolo de urgencia para tromboembolismo felino', fx: { coo: 5, per: 4 }, set: ['protocolo'] },
        { t: 'Ofrecer cirugía a todos los gatos con trombo', fx: { agr: -5, per: -2 } },
        { t: 'No tomar medidas nuevas para los gatos', fx: { ani: -3 } }] },
      { k: 'fam', t: 'Las familias', opts: [
        { t: 'Entregar una hoja con los signos de alarma y el teléfono de urgencia', fx: { con: 5, per: 2 }, set: ['hoja_tutores'] },
        { t: 'Ofrecer presupuestos por etapas y planes de pago', fx: { agr: 5, con: 3 } },
        { t: 'Cobrar todo por adelantado', fx: { agr: -2, con: -5 } },
        { t: 'No tomar medidas nuevas para las familias', fx: { con: -3 } }] },
      { k: 'far', t: 'El uso de fármacos', opts: [
        { t: 'Pegar en la urgencia una tabla de dosis de antitrombóticos con su fuente', fx: { eco: 6, coo: 3 } },
        { t: 'Prohibir los trombolíticos fuera de un estudio', fx: { eco: 4, agr: 2 } },
        { t: 'Dar aspirina a todos, porque es barata', fx: { eco: -6 } },
        { t: 'No tomar medidas nuevas para los fármacos', fx: { eco: -3 } }] }] }
];

/* Plan de monitoreo en hospitalización. Reglas del juego, inspiradas en BLASTT y ACVIM. */
const PLAN = {
  puntos: [['patas', 'Color, temperatura y movimiento de las patas', 'a'], ['dolor', 'Escala de dolor', 'p'], ['resp', 'Frecuencia y esfuerzo respiratorio', 'a'], ['temp', 'Temperatura rectal', 'a'], ['come', 'Si come, bebe y orina', 'p']],
  matrices: [['k', 'Potasio en sangre', 'a'], ['lact', 'Lactato de la pata afectada', 'a'], ['crea', 'Creatinina y urea', 'a'], ['ecot', 'Ecografía rápida del tórax', 'a'], ['nada', 'Ningún examen: solo observar', 'a']],
  quien: [['tens', 'Técnica en enfermería (TENS)', ['k', 'lact', 'crea']], ['turno', 'Médico/a de turno', ['k', 'lact', 'crea', 'ecot']], ['interno', 'Interno/a sin supervisión', []], ['cardio', 'Cardióloga', ['ecot']]],
  cada: [['una', 'Una sola vez'], ['c6', 'Cada 6 horas'], ['c1', 'Cada hora']],
  maxPuntos: 3, maxMatrices: 3
};

/* Lugares del mapa (todos ficticios) y nodo en que aparecen */
const MAPA = { titulo: 'El mundo de Lucas', sub: 'Una ciudad ficticia', lugares: [['La clínica', 'n0'], ['La casa de Lucas', 'n3'], ['La urgencia 24 horas', 'u0'], ['Hospitalización', 'u3'], ['La farmacia', 'n2'], ['La cardióloga', 'n1']], mide: ['analgesia', 'vigilancia', 'sabe_estadio', 'sabe_potasio', 'control_eco', 'fr_casa'] };

const FASES = { 1: 'Fase 1 · El soplo', 2: 'Fase 2 · El trombo', 3: 'Fase 3 · Volver a casa', 4: 'Fase 4 · El tiempo' };
const TXT = {
  lead: 'El primer simulador de Farmacología acompaña a Lucas, un gato de 8 años con cardiomiopatía, desde que le descubren un soplo hasta un año y medio después. El tromboembolismo arterial aparece o no según lo que decida el jugador en cada etapa: estudiar el corazón, elegir el antitrombótico, enseñar a la familia, tratar la urgencia y prevenir el segundo trombo. Ningún final es "correcto": cada uno muestra qué pasó con Lucas y su familia.',
  vistas: '<b>Mapa:</b> el mundo de Lucas, con la clínica, su casa, la urgencia, la hospitalización, la farmacia y la cardióloga. <b>Escena:</b> conversaciones en la consulta, la urgencia y la sala con la familia. <b>Pixel:</b> la consulta, la casa y la hospitalización.',
  revisar: [
    '<b>Caso ficticio:</b> Lucas, su familia y el equipo son inventados. Solo es real lo que va en los recuadros «Evidencia» y en las fichas, con su fuente (consenso ACVIM 2020, CURATIVE 2019 y 2022, FAT CAT, BLASTT, Borgeat 2014, Smith 2003, terapia doble 2022, cirugía 2025 y Manual Merck).',
    '<b>Dosis:</b> solo van las que están escritas en esas fuentes: clopidogrel 18,75 mg y cargas de 75 o 37,5 mg, aspirina 81 mg cada 72 horas, rivaroxabán 2,5 mg y 0,5 a 1 mg/kg, enoxaparina, dalteparina, heparina no fraccionada y furosemida. La analgesia con opioides va «según el formulario», porque la guía no da dosis.',
    '<b>Lo que no se sabe:</b> hay siete cosas que el equipo desconoce de Lucas: la etapa del corazón, si toma la pastilla, cuánto tapó el trombo, si hay líquido en los pulmones, si sube el potasio, cuánto puede gastar la familia y si sangra con dos antitrombóticos. En cada partida, el juego sortea qué era verdad.',
    '<b>El trombo aparece o no:</b> depende de la etapa del corazón, que el juego sortea, del antitrombótico elegido y de si Lucas lo toma. Es una regla del juego inspirada en las guías, no un cálculo de riesgo real.',
    '<b>Sucesos inventados:</b> la intoxicación por paracetamol, el potasio que sube, el edema, la cuenta y la muerte en el hospital son del juego. El daño del paracetamol en gatos y la lesión por reperfusión sí están descritos en las fuentes.',
    '<b>Equilibrio:</b> los valores de cada efecto y los umbrales de los finales son una primera propuesta y se ajustan fácil.'
  ]
};

/* ---------- motor VIBRA (copia del motor de los casos de la evaluación 3, adaptada a una clínica) ----------
   Cambios para el juego del tromboembolismo: cargos de la clínica, nodos que solo aparecen en un camino (solo),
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
const NIVELES = { terreno: 'Interno/a', fisc: 'Médico/a general', reg: 'Cardiología', nac: 'Dirección' };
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

/* Plan de monitoreo en hospitalización: qué observar, qué exámenes, quién y cada cuánto. Reglas del juego. */
function planFx(sel) {
  const P = sel.puntos || [], M = (sel.matrices || []).filter(m => m !== 'nada'), fx = { sab: 0, per: 0, ani: 0, coo: 0, agr: 0 }, notas = [];
  fx.sab += 2 * P.length + 2 * M.length; fx.agr -= M.length;
  if (P.includes('dolor')) { fx.per += 4; notas.push('Mides el dolor: la analgesia se ajusta a tiempo.'); } else { fx.per -= 3; notas.push('Nadie mide el dolor: Lucas puede estar sufriendo sin que se note en la hoja.'); }
  if (P.includes('patas')) { fx.ani += 2; notas.push('Mirar las patas muestra si vuelve la sangre.'); }
  if (P.includes('resp')) fx.ani += 2;
  if (M.includes('k')) notas.push('Medir el potasio permite ver a tiempo si sube cuando vuelve la sangre a las patas.');
  else notas.push('Sin potasio no verás si sube cuando vuelve la sangre (en BLASTT, la lesión por reperfusión apareció en 19 a 33 % de los gatos).');
  if (M.includes('lact')) { fx.sab += 2; notas.push('El lactato de la pata ayuda al pronóstico: en BLASTT, sobre 11,5 mmol/L se asoció a peor sobrevida.'); }
  if (M.includes('ecot')) notas.push('La ecografía del tórax muestra si hay líquido en los pulmones.');
  if (!M.length) { fx.sab -= 4; notas.push('Sin ningún examen, el equipo decide a ciegas.'); }
  const q = (PLAN.quien.find(x => x[0] === sel.quien) || []);
  const fuera = M.filter(m => !(q[2] || []).includes(m));
  if (sel.quien === 'interno') { fx.coo -= 4; fx.sab -= 2; notas.push('Un interno/a sin supervisión no debería quedar solo con un paciente así.'); }
  else if (q.length && M.length && fuera.length === 0) { fx.coo += 3; notas.push('Quien queda a cargo sabe hacer esos exámenes.'); }
  else if (q.length && fuera.length) { fx.coo -= 2; notas.push('Quien queda a cargo no suele hacer ' + fuera.map(m => (PLAN.matrices.find(x => x[0] === m) || [m, m])[1].toLowerCase()).join(', ') + ': conviene sumar a alguien más.'); }
  if (sel.cada === 'una') { fx.sab -= 3; notas.push('Una sola vez no muestra si Lucas mejora o empeora.'); }
  else if (sel.cada === 'c1') { fx.per -= 3; fx.coo -= 2; notas.push('Cada hora da buena información, pero estresa a Lucas y agota al turno.'); }
  else notas.push('Cada 6 horas coincide con las dosis de heparina.');
  Object.keys(fx).forEach(k => { if (!fx[k]) delete fx[k]; });
  return { fx, notas };
}
PLAN.revela = [[s => (s.matrices || []).includes('k') && s.cada !== 'una', 'potasio'], [s => (s.matrices || []).includes('ecot'), 'icc'], [s => (s.puntos || []).includes('patas'), 'miembros']];
function decidirPlan(st, sel) {
  const m = instPendiente(st); if (!m || m.tipo !== 'plan') return null;
  const r = planFx(sel); const fx = { ...r.fx }; Object.entries(INST_PRESION).forEach(([k, v]) => { fx[k] = (fx[k] || 0) + v; });
  st.instHechos = (st.instHechos || []).concat(m.id);
  apply(st, fx); st.flags.push('vigilancia');
  (PLAN.revela || []).forEach(([cond, k]) => { if (cond(sel)) { investigar(st, k); r.notas.push('Con este plan el equipo descubre algo de Lucas: ' + RESULTADOS[k][st.ver[k]].t + '.'); } });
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
