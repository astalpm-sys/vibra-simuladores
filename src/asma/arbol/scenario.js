/* VIBRA: Asma felina — guion y árbol de decisiones, propuesta 1
   Caso docente ficticio: Canela, una gata de 5 años, llega a la urgencia una noche de mayo respirando con la boca abierta.
   Historia de un año: la crisis, el diagnóstico, la mantención con corticoide, la casa (humo, leña y polvo) donde también vive
   Benja, un niño con asma, la reducción del corticoide y las recaídas, en las que el jugador revisa la receta de un colega.
   En cada partida el juego sortea la causa real de la tos (asma, parásito pulmonar o bronquitis con Mycoplasma),
   si Canela tiene una cardiopatía oculta o una diabetes oculta, si acepta el inhalador y cómo está el asma de Benja.
   Solo es real lo que va en los recuadros «Evidencia» y en las fichas, siempre con su fuente (SRC).
   Canela, su familia, el equipo, los diálogos, los sucesos y los valores de laboratorio de cada partida son inventados.
   Dosis: solo las que están escritas en las fuentes leídas. */

const CASO = { id: 'asma', titulo: 'VIBRA: Asma felina', periodo: 'un año en la vida de Canela, una gata con tos (caso docente)', ficticio: true };

const IND = [
  { k: 'ani', n: 'Salud de Canela', d: 'Cómo respira Canela, si tiene crisis, si come y si los fármacos le hacen daño.', up: 'Con oxígeno y broncodilatador en la crisis, corticoide como base, tratamiento de la causa real y controles.', dn: 'Con un broncodilatador solo, el corticoide cortado de golpe, terbutalina con el corazón enfermo o un parásito sin tratar.' },
  { k: 'per', n: 'Bienestar de Canela', d: 'Cuánto estrés, ahogo y manipulación vive Canela en la casa y en la clínica.', up: 'Con manejo suave, oxígeno sin sujetarla, el inhalador enseñado de a poco y menos visitas innecesarias.', dn: 'Con sujeción a la fuerza en pleno ahogo, exámenes con la gata inestable o la mascarilla forzada.' },
  { k: 'eco', n: 'Uso racional de fármacos', d: 'Si cada fármaco de Canela tiene la indicación, la dosis, la vía y la duración correctas. Es el color del mapa.', up: 'Con corticoide de base, broncodilatador solo de rescate, dosis por kilo, reducción de a poco y antibiótico solo con cultivo positivo.', dn: 'Con salbutamol para todo, antibióticos sin indicación, interacciones sin revisar, ciproheptadina como si fuera la base o el inhalador de un niño.' },
  { k: 'con', n: 'Confianza de Rodrigo', d: 'Cuánto confía Rodrigo en el equipo y cuánto cuenta de lo que pasa en la casa.', up: 'Si le explican qué es el asma, le dan un plan escrito, le enseñan el inhalador y no lo culpan por fumar.', dn: 'Si lo retan, le dan recetas confusas, cambian el plan sin explicar o le cobran sin avisar.' },
  { k: 'sab', n: 'Información clínica', d: 'Cuánto sabe de verdad el equipo: la causa de la tos, el corazón de Canela, su glucosa y si acepta el inhalador.', up: 'Con radiografía cuando está estable, Baermann, lavado broncoalveolar, ecocardiograma y glucosa antes de un corticoide largo.', dn: 'Si el equipo trata sin estudiar, hace exámenes con la gata ahogada o adivina.' },
  { k: 'coo', n: 'Trabajo en equipo', d: 'Qué tan bien se coordinan la urgencia, la consulta, el laboratorio, el colega de turno y Rodrigo.', up: 'Con la receta revisada junto al colega, un plan escrito, un responsable y controles agendados.', dn: 'Si cada uno receta por su cuenta, nadie revisa las interacciones o nadie mira los resultados.' },
  { k: 'agr', n: 'Aire de la casa', d: 'Cuánto humo, polvo y partículas respiran Canela y Benja en la casa. Es el indicador Una Salud del juego.', up: 'Si Rodrigo fuma afuera o lo deja, si la arena no tiene polvo ni perfume, si mejora la estufa y si se ventila la casa.', dn: 'Con cigarro dentro de la casa, una estufa que humea, arena perfumada con polvo y aromatizantes.' }
];
const IND_REGLA = 'Cada indicador va de 0 a 100. Los indicadores cambian con cada decisión y con la presión del caso. No hay puntaje: ellos deciden cómo termina tu partida. Hay seis que vigilar: salud de Canela, bienestar, confianza, información clínica, trabajo en equipo y aire de la casa. Si dos o más caen a 20 o menos, la situación se escapa de las manos.';

const GLOSARIO = [
  ['Asma felina', 'Bronquitis alérgica del gato', 'Inflamación crónica de los bronquios, sobre todo por eosinófilos. Los estrecha y los vuelve reactivos. Da tos, sibilancias y crisis de ahogo. Los signos pueden desaparecer aunque la inflamación siga.'],
  ['β2', 'Receptor beta 2 adrenérgico', 'Receptor del músculo de los bronquios. Al estimularlo, el músculo se relaja y el bronquio se abre. La terbutalina y el salbutamol son agonistas β2.'],
  ['Salbutamol', 'Albuterol', 'Broncodilatador agonista β2 de acción corta. En el gato se usa inhalado y solo para las crisis. Es el mismo fármaco de muchos inhaladores de personas.'],
  ['Terbutalina', 'Agonista β2', 'Broncodilatador que se puede inyectar bajo la piel en una crisis. Se evita en gatos con cardiomiopatía hipertrófica o glaucoma.'],
  ['Fluticasona', 'Corticoide inhalado', 'Corticoide que se da con un inhalador, una cámara espaciadora y una mascarilla. Llega directo a los bronquios, con menos efecto en el resto del cuerpo.'],
  ['Cámara espaciadora', 'Aerocámara', 'Tubo que se pone entre el inhalador y la mascarilla. El inhalador se descarga dentro y el gato respira el fármaco de 7 a 10 veces. Hay cámaras diseñadas para gatos.'],
  ['BAL', 'Lavado broncoalveolar', 'Se lava una parte del pulmón con suero estéril y se recupera el líquido. Así se ven sus células y se puede cultivar. En el asma suelen predominar los eosinófilos.'],
  ['Baermann', 'Técnica de Baermann', 'Examen de heces frescas para buscar larvas de parásitos pulmonares, como Aelurostrongylus abstrusus.'],
  ['A. abstrusus', 'Aelurostrongylus abstrusus', 'Parásito pulmonar del gato. El gato se infecta al comer caracoles, babosas o animales que los comieron, como lagartijas, pájaros o roedores. Puede imitar el asma.'],
  ['Mycoplasma', 'Mycoplasma felis y otros micoplasmas', 'Bacterias sin pared celular. No se encuentran en gatos sanos. Por eso, un cultivo positivo de la vía aérea indica tratar, por ejemplo con doxiciclina.'],
  ['CMH', 'Cardiomiopatía hipertrófica', 'Engrosamiento del músculo del corazón, la cardiopatía más común del gato. Puede no dar signos hasta que se descompensa.'],
  ['ICC', 'Insuficiencia cardíaca congestiva', 'El corazón no alcanza a mover la sangre y se acumula líquido, por ejemplo en los pulmones.'],
  ['Eje HHS', 'Eje hipotálamo-hipófisis-suprarrenal', 'Sistema que regula el cortisol propio del cuerpo. Un corticoide largo lo frena; por eso no se corta de golpe.'],
  ['MP2,5', 'Material particulado fino', 'Partículas de 2,5 micrómetros o menos, como las del humo de leña o de cigarro, que llegan hasta el fondo del pulmón.'],
  ['Eosinófilos', 'Glóbulos blancos eosinófilos', 'Células de la inflamación alérgica y parasitaria. En la vía aérea del gato con asma suelen estar altos, pero un gato sano puede tener bastantes.'],
  ['OMS', 'Organización Mundial de la Salud', 'Agencia de salud de las Naciones Unidas. En 2024 publicó un resumen sobre tabaco y asma.'],
  ['TENS', 'Técnico/a en enfermería de nivel superior', 'En una clínica veterinaria, técnico/a que apoya la hospitalización y los procedimientos.'],
  ['VO', 'Vía oral', 'Por la boca.'],
  ['SC', 'Subcutánea', 'Inyección bajo la piel.'],
  ['IV', 'Intravenosa', 'Por la vena.'],
  ['IM', 'Intramuscular', 'Inyección en el músculo.'],
  ['c/12 h', 'Cada 12 horas', 'Dos veces al día.'],
  ['FR', 'Frecuencia respiratoria', 'Cuántas veces respira por minuto.'],
  ['CC', 'Condición corporal', 'Escala de 1 a 9: 5 es ideal.']
];

const START = { ani: 50, per: 50, eco: 55, con: 58, sab: 20, coo: 45, agr: 38 };

const SRC = {
  libro22: { t: 'Torres Arévalo Á. S. Capítulo 22: Farmacoterapéutica del sistema respiratorio. Libro de farmacología veterinaria del curso, 2027 (en preparación)', u: '' },
  msddow: { t: 'Dowling P. M. Systemic treatment of inflammatory airway disease in animals. Manual Veterinario MSD, 2022 (modificado en septiembre de 2024)', u: 'https://www.msdvetmanual.com/pharmacology/systemic-pharmacotherapeutics-of-the-respiratory-system/systemic-treatment-of-inflammatory-airway-disease-in-animals' },
  msdasma: { t: 'Tonozzi C. C. Feline bronchial asthma (allergic bronchitis). Manual Veterinario MSD, 2022 (modificado en septiembre de 2024)', u: 'https://www.msdvetmanual.com/respiratory-system/respiratory-diseases-of-small-animals/feline-bronchial-asthma' },
  leefowler: { t: 'Lee-Fowler T. Asthma in cats: acute and long-term management guidelines. Today\u2019s Veterinary Practice, mayo-junio de 2018 (actualizado en agosto de 2022)', u: 'https://todaysveterinarypractice.com/respiratory-medicine/the-asthmatic-cat-management-guidelines/' },
  venema: { t: 'Venema C. M., Patterson C. C., 2010. Feline asthma: what\u2019s new and where might clinical practice be heading? J Feline Med Surg 12(9):681-692. doi:10.1016/j.jfms.2010.07.012', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11148999/' },
  vaneeden: { t: 'van Eeden M. E., Vientós-Plotts A. I., Cohn L. A., Reinero C. R., 2020. Serum allergen-specific IgE reactivity: is there an association with clinical severity and airway eosinophilia in asthmatic cats? J Feline Med Surg 22(12):1129-1136. doi:10.1177/1098612X20907178', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10814376' },
  verschoor: { t: 'Verschoor-Kirss M. y col., 2021. Treatment of naturally occurring asthma with inhaled fluticasone or oral prednisolone: a randomized pilot trial. Can J Vet Res 85(1):61-67 (resumido en el capítulo 22)', u: '' },
  msdpulm: { t: 'Tonozzi C. C. Lungworm infection in small animals (nematodos pulmonares). Manual Veterinario MSD, 2022 (modificado en septiembre de 2024)', u: 'https://www.msdvetmanual.com/es/aparato-respiratorio/enfermedades-respiratorias-de-pequeños-animales/nematodos-pulmonares-en-pequeños-animales' },
  capcael: { t: 'Companion Animal Parasite Council (CAPC). Aelurostrongylus abstrusus: guía (actualizada en julio de 2018)', u: 'https://capcvet.org/guidelines/aelurostrongylus-abstrusus/' },
  barrios: { t: 'Barrios N. y col., 2021. A molecular survey on neglected Gurltia paralysans and Aelurostrongylus abstrusus infections in domestic cats (Felis catus) from southern Chile. Pathogens 10(9):1195. doi:10.3390/pathogens10091195', u: 'https://mdpi.com/2076-0817/10/9/1195' },
  iscaid: { t: 'Lappin M. R. y col., 2017. Antimicrobial use guidelines for treatment of respiratory tract disease in dogs and cats: Antimicrobial Guidelines Working Group of the ISCAID. J Vet Intern Med 31(2):279-294. doi:10.1111/jvim.14627', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5354050' },
  who2024: { t: 'Organización Mundial de la Salud, 30 de julio de 2024. WHO publishes new tobacco and asthma knowledge summary', u: 'https://www.who.int/news/item/30-07-2024-who-publishes-new-tobacco-and-asthma-knowledge-summary' },
  lin2018: { t: 'Lin C. H. y col., 2018. Association between indoor air pollution and respiratory disease in companion dogs and cats. J Vet Intern Med 32(3):1259-1267. doi:10.1111/jvim.15143', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5980393' },
  barria2016: { t: 'Barría R. M., Calvo M., Pino P., 2016. Contaminación intradomiciliaria por material particulado fino (MP2,5) en hogares de recién nacidos. Rev Chil Pediatr 87(5):343-350', u: 'https://revistaschilenas.uchile.cl/handle/2250/170438' },
  libro32: { t: 'Torres Arévalo Á. S. Capítulo 32: Antiinflamatorios no esteroidales y glucocorticoides. Libro de farmacología veterinaria del curso, 2027 (en preparación)', u: '' },
  caso: { t: 'Caso docente ficticio de VIBRA: Canela, su familia, el equipo y los valores de laboratorio de cada partida son inventados', u: '' }
};

/* Recuadros «Evidencia»: solo lo que dicen las fuentes leídas */
const REAL = {
  rCrisis: { date: 'Lee-Fowler 2018, Manual MSD y capítulo 22', x: 'En la crisis, el gato se estabiliza con oxígeno y una sedación suave. Si se puede, se le pone una vía venosa. La broncoconstricción se trata con un broncodilatador de rescate: terbutalina 0,01 mg/kg SC, IM o IV, o salbutamol inhalado. Por vía SC o IM, la terbutalina suele actuar en unos 15 minutos. Enseguida va el corticoide de acción rápida: fosfato sódico de dexametasona 1 a 2 mg/kg IV, o succinato sódico de prednisolona 5 a 10 mg/kg IV. La dificultad para espirar, las sibilancias y el empuje abdominal apoyan el diagnóstico de asma.', s: ['leefowler', 'msddow', 'libro22'], fx: {} },
  rOxigeno: { date: 'Lee-Fowler 2018', x: 'El oxígeno a flujo libre, de 2 a 3 L/min frente a la nariz, da cerca de 25 a 40 % de oxígeno inspirado. Se prefiere una mascarilla suelta a una ajustada, por la reinhalación de CO2. En la jaula de oxígeno se busca 40 a 50 %, y se vigilan la temperatura y la humedad.', s: ['leefowler'], fx: {} },
  rBase: { date: 'Manual MSD y capítulo 22', x: 'La base del tratamiento del asma felina son los corticoides, orales (prednisolona, dexametasona) o inhalados (fluticasona, budesonida). Los broncodilatadores, como el salbutamol y la terbutalina, son un complemento y nunca el tratamiento único. Alivian la obstrucción, pero no tratan la inflamación. En el gato se prefiere la prednisolona a la prednisona, porque la prednisona se absorbe mal por vía oral.', s: ['msdasma', 'msddow', 'libro22'], fx: {} },
  rPred: { date: 'Venema y Patterson 2010 y Manual MSD', x: 'Una pauta descrita es prednisolona 1 a 2 mg/kg VO cada 12 horas por 5 a 7 días. Si el gato mejora, se reduce de a poco en 2 a 3 meses. Los signos suelen desaparecer aunque la inflamación de la vía aérea siga. Por eso la dosis se reduce con mucho cuidado. Si el gato no acepta medicación oral, el Manual MSD da como alternativa el acetato de metilprednisolona, 20 mg IM cada 3 semanas.', s: ['venema', 'msddow'], fx: {} },
  rInhalado: { date: 'Venema y Patterson 2010 y capítulo 22', x: 'La fluticasona inhalada se da con un inhalador de dosis medida, una cámara espaciadora y una mascarilla facial. La mascarilla se sostiene por 7 a 10 respiraciones. En modelos experimentales, 44, 110 y 220 µg cada 12 horas fueron igual de eficaces. La fluticasona tarda en llegar a su efecto máximo. Por eso, en el asma moderada se da además prednisolona oral los primeros 10 a 14 días. Algunos gatos necesitan entrenamiento y otros no toleran el dispositivo (Lee-Fowler 2018).', s: ['venema', 'libro22', 'leefowler'], fx: {} },
  rEnsayo: { date: 'Verschoor-Kirss 2021, en el capítulo 22', x: 'Un ensayo piloto incluyó 9 gatos con asma natural. Recibieron fluticasona inhalada (110 µg cada 12 horas, con prednisolona solo la primera semana) o prednisolona oral. Ambos tratamientos dejaron a los gatos clínicamente normales. Los eosinófilos del lavado bajaron de una mediana de 51 % a 9 %. Pero cuatro gatos siguieron con eosinófilos altos aunque no tenían signos.', s: ['verschoor', 'libro22'], fx: {} },
  rSalbu: { date: 'Lee-Fowler 2018 y Venema y Patterson 2010', x: 'El salbutamol habitual es racémico: una mezcla de dos formas. En un modelo experimental, la forma S, que se creía inactiva, aumentó la inflamación y la reactividad de la vía aérea. Por eso el salbutamol inhalado se limita a las crisis, y se advierte al tutor que no lo use de más. Venema lo acepta a demanda en gatos con signos menos de dos veces por semana. Sus efectos adversos son taquicardia, temblores e hipopotasemia. Se usa con precaución en cardiopatía, diabetes, hipertiroidismo e hipertensión.', s: ['leefowler', 'venema'], fx: {} },
  rTerbuCor: { date: 'Manual MSD', x: 'La terbutalina se evita en los gatos con cardiomiopatía hipertrófica o glaucoma, porque estimular los receptores β2 los perjudica. Se puede enseñar al tutor a dar 0,01 mg/kg SC en casa durante una crisis. Un efecto positivo es una frecuencia cardíaca cercana a 240 por minuto, con una baja de 50 % en la frecuencia respiratoria. Por vía oral se dan 0,625 mg por gato cada 12 horas (un cuarto de comprimido de 2,5 mg).', s: ['msddow'], fx: {} },
  rDiag: { date: 'Venema y Patterson 2010 y van Eeden 2020', x: 'No hay una prueba de oro para el asma felina: se combinan el examen, la radiografía de tórax y el lavado broncoalveolar. La radiografía es inespecífica y puede salir normal. En el lavado predominan los eosinófilos. Pero un gato sano puede tener hasta 25 % de eosinófilos, y los parásitos pulmonares también los suben. En un estudio, ninguno de 15 gatos con asma que tenían hemograma mostró eosinofilia en sangre.', s: ['venema', 'vaneeden'], fx: {} },
  rParasito: { date: 'CAPC, Manual MSD y Barrios 2021', x: 'Aelurostrongylus abstrusus puede imitar el asma, con tos crónica, dificultad para respirar y sibilancias. Muchas veces no da signos. El gato se infecta al comer caracoles o babosas, o animales que los comieron, como lagartijas, pájaros y roedores. Es más común en gatos que cazan. Se diagnostica buscando larvas en heces frescas con la técnica de Baermann. En el sur de Chile, la PCR en sangre lo encontró en 34 de 171 gatos sanos (19,9 %), y en 32,4 % de los gatos de Temuco.', s: ['capcael', 'msdpulm', 'barrios'], fx: {} },
  rFbz: { date: 'CAPC y Manual MSD', x: 'Para Aelurostrongylus, la CAPC cita fenbendazol 50 mg/kg VO cada 24 horas por 3 días, o por 14 días junto a prednisolona. También cita la combinación tópica de imidacloprid 10 % con moxidectina 1 %, con recuperación clínica en 11 de 12 gatos a las 2 semanas. En un estudio se dio prednisolona 0,5 mg/kg VO cada 24 horas por 10 días, por la inflamación que causan los nematodos al morir. El Manual MSD agrega selamectina 6 mg/kg tópica una vez. Evitar que el gato cace reduce el riesgo.', s: ['capcael', 'msdpulm'], fx: {} },
  rMyco: { date: 'Manual MSD e ISCAID 2017', x: 'Los antibióticos se indican en el gato con bronquitis cuando el cultivo de la vía aérea muestra una infección bacteriana real o un Mycoplasma positivo. Un Mycoplasma positivo cuenta porque no se encuentra en gatos sanos. Sirven la doxiciclina, la azitromicina y las fluoroquinolonas. La guía ISCAID da doxiciclina 5 mg/kg VO cada 12 horas o 10 mg/kg cada 24 horas. En la bronquitis bacteriana, indica seguir hasta una semana después de que desaparezcan los signos. En el gato, el enrofloxacino no debe pasar de 5 mg/kg al día.', s: ['msddow', 'iscaid', 'libro22'], fx: {} },
  rEfectos: { date: 'Venema y Patterson 2010 y Lee-Fowler 2018', x: 'Los corticoides sistémicos pueden dar sed y orina abundantes, más apetito, obesidad e infecciones. Además, empeoran una diabetes o una insuficiencia cardíaca congestiva que ya existían. En el gato con diabetes se prefiere el corticoide inhalado. La budesonida inhalada a 400 µg cada 12 horas frenó el eje HHS en algunos gatos sin signos clínicos.', s: ['venema', 'leefowler'], fx: {} },
  rOtros: { date: 'Venema y Patterson 2010 y capítulo 22', x: 'La ciproheptadina (2 a 8 mg por gato VO cada 12 horas) no fue distinta del placebo en las medidas de inflamación y de función de la vía aérea. Además, abre el apetito. La ciclosporina y la inmunoterapia con alérgenos se han estudiado sobre todo en modelos experimentales. Un antitusivo no trata la causa: si un gato tose por asma, hay que tratar la inflamación, no solo calmar la tos.', s: ['venema', 'libro22'], fx: {} },
  rTeo: { date: 'Manual MSD', x: 'Teofilina en el gato: 3 mg/kg VO cada 12 horas, o 25 mg/kg al día en la forma de liberación prolongada. Tiene un margen estrecho: puede dar arritmias, excitación, temblores y convulsiones. El enrofloxacino, el marbofloxacino, la eritromicina y la cimetidina suben sus niveles. Además, los comprimidos pueden quedar atrapados en las bolas de pelo y seguir absorbiéndose.', s: ['msddow'], fx: {} },
  rAmbiente: { date: 'Manual MSD, Lin 2018 y van Eeden 2020', x: 'En el asma felina conviene evitar los irritantes del aire: humo de cigarro, perfumes, polen, hongos y polvo. En un estudio en Taiwán, un MP2,5 de la casa sobre 35 µg/m³ se asoció a enfermedad respiratoria en gatos (OR 4,13). El estudio fue pequeño y no prueba causa. El humo de tabaco fue más común en los gatos enfermos, pero sin diferencia significativa. Contra los ácaros del polvo se proponen fundas impermeables, lavar con agua caliente cada semana y usar aspiradora con filtro HEPA.', s: ['msdasma', 'lin2018', 'vaneeden'], fx: {} },
  rUnaSalud: { date: 'OMS 2024 y Barría 2016', x: 'Según la OMS, los niños expuestos al humo de tabaco de otros tienen más riesgo de desarrollar asma. Además, el humo de segunda mano aumenta las crisis y complica el manejo del asma. En hogares del sur de Chile con recién nacidos, el uso de leña fue casi universal. El MP2,5 dentro de la casa tuvo medianas de 98 a 141 µg/m³ según la estufa, frente a 59 µg/m³ en casas sin calefacción. Lo que limpia el aire de la casa ayuda a la vez a Benja y a Canela.', s: ['who2024', 'barria2016'], fx: {} }
};

/* Lo que el equipo no sabe: el juego sortea en cada partida qué era verdad */
const VERDADES = {
  causa: { n: 'Qué causa la tos de Canela', vacio: 'Tos seca, crisis de ahogo y sibilancias. Así pueden verse el asma, un parásito pulmonar y una bronquitis con infección. Canela sale al patio a cazar lagartijas y pájaros. Nadie la ha estudiado.', op: [['asma', 0.55], ['parasito', 0.25], ['bronquitis', 0.2]] },
  corazon: { n: 'Cómo está el corazón de Canela', vacio: 'Nadie le ha hecho un ecocardiograma. Una cardiopatía puede no dar signos, y cambia qué broncodilatador sirve.', op: [['normal', 0.75], ['cmh', 0.25]] },
  diabetes: { n: 'Si Canela tiene una diabetes oculta', vacio: 'Canela tiene buen apetito y nadie le ha medido la glucosa. Un corticoide largo empeora una diabetes que ya existía.', op: [['no', 0.8], ['oculta', 0.2]] },
  inhalador: { n: 'Si Canela acepta el inhalador', vacio: 'Nadie ha probado si Canela tolera una mascarilla y una cámara espaciadora. Algunos gatos no las aceptan.', op: [['tolera', 0.6], ['no', 0.4]] },
  benja: { n: 'Cómo está el asma de Benja', vacio: 'Benja, el hijo de Rodrigo, tiene asma y usa un inhalador. Nadie del equipo ha preguntado cómo está.', op: [['controlada', 0.5], ['mal', 0.5]] }
};
const NOMBRE_CAUSA = { asma: 'asma felina', parasito: 'Aelurostrongylus abstrusus', bronquitis: 'bronquitis con Mycoplasma' };
const RESULTADOS = {
  causa: {
    asma: { t: 'Es asma felina', x: 'El lavado broncoalveolar muestra 46 % de eosinófilos y un cultivo negativo. El Baermann de tres muestras de heces frescas sale negativo. Junto con la radiografía y los signos, el cuadro es asma felina.', fx: { sab: 10 }, s: ['venema', 'vaneeden'] },
    parasito: { t: 'Es un parásito pulmonar', x: 'El Baermann de heces frescas muestra larvas de Aelurostrongylus abstrusus, con la cola ondulada y una espina. El lavado tiene eosinófilos altos, igual que en el asma. Por eso el lavado, por sí solo, no distingue entre ambos.', fx: { sab: 10 }, s: ['capcael', 'msdpulm', 'venema'] },
    bronquitis: { t: 'Es una bronquitis con Mycoplasma', x: 'El lavado broncoalveolar tiene sobre todo neutrófilos, y en el cultivo crece Mycoplasma. El Baermann sale negativo. Es una bronquitis con infección por Mycoplasma, que se trata con antibiótico.', fx: { sab: 10 }, s: ['msddow', 'leefowler'] }
  },
  corazon: {
    normal: { t: 'El corazón de Canela está sano', x: 'El ecocardiograma muestra paredes y cavidades normales. En Canela, la terbutalina no tiene contraindicación cardíaca.', fx: { sab: 6 }, s: ['msddow'] },
    cmh: { t: 'Canela tiene cardiomiopatía hipertrófica', x: 'El ecocardiograma muestra el ventrículo izquierdo engrosado, por ahora sin líquido en los pulmones. Hay que evitar la terbutalina. Además, si llega una insuficiencia cardíaca, un corticoide largo puede empeorarla.', fx: { sab: 7 }, set: ['sabe_cmh'], s: ['msddow', 'venema'] }
  },
  diabetes: {
    no: { t: 'La glucosa de Canela está normal', x: 'Glucosa de 112 mg/dL y fructosamina normal. Por ahora no hay una diabetes que choque con un corticoide oral.', fx: { sab: 5 }, s: ['venema'] },
    oculta: { t: 'Canela tiene una diabetes que no daba signos', x: 'Glucosa de 268 mg/dL y fructosamina alta, sin cetonas. Un corticoide sistémico largo empeoraría la diabetes: se prefiere el inhalado.', fx: { sab: 7 }, set: ['sabe_dm'], s: ['venema', 'leefowler'] }
  },
  inhalador: {
    tolera: { t: 'Canela acepta el inhalador', x: 'Tras una semana de práctica con premios, Canela deja que le pongan la mascarilla. Respira tranquila dentro de la cámara.', fx: { sab: 4, per: 3 } },
    no: { t: 'Canela no acepta la mascarilla', x: 'Aunque practican de a poco, Canela se resiste, escupe y se esconde. Así, el inhalado no se puede dar bien todos los días.', fx: { sab: 4 } }
  },
  benja: {
    controlada: { t: 'El asma de Benja está controlada', x: 'Rodrigo cuenta que Benja usa su inhalador de vez en cuando y que su control en el consultorio fue bueno. Pero este invierno, con la estufa prendida, tose más de noche.', fx: { con: 3 } },
    mal: { t: 'A Benja le cuesta controlar su asma', x: 'Rodrigo cuenta que Benja tuvo dos crisis este otoño, una con visita a la urgencia, y que usa el inhalador casi todos los días desde que prendieron la estufa.', fx: { con: 3 } }
  }
};

/* Fichas: se abren desde las opciones */
const FICHAS = {
  crisis: { t: 'La crisis de Canela', x: 'Canela pesa 4,0 kg. Antes que todo: oxígeno y poca manipulación. Terbutalina 0,01 mg/kg SC: 0,04 mg, o sea 0,04 mL de una solución de 1 mg/mL. Se mide con una jeringa de insulina o se diluye (confirma la concentración en la etiqueta). Fosfato sódico de dexametasona a 1 mg/kg IV, el extremo bajo de 1 a 2 mg/kg: 4 mg.', s: ['libro22', 'msddow', 'leefowler'] },
  terbu: { t: 'Terbutalina', x: '0,01 mg/kg SC, IM o IV en la crisis (0,04 mg en Canela). Oral: 0,625 mg por gato cada 12 horas. Se evita con cardiomiopatía hipertrófica o glaucoma. Es un complemento: nunca el único tratamiento del asma.', s: ['msddow', 'leefowler', 'libro22'] },
  salbu: { t: 'Salbutamol inhalado', x: 'Es de rescate en la crisis, con cámara espaciadora felina y mascarilla. Con el uso repetido, el racémico puede aumentar la inflamación; por eso se limita a las crisis. No reemplaza al corticoide.', s: ['leefowler', 'venema'] },
  pred: { t: 'Prednisolona oral', x: '1 a 2 mg/kg VO cada 12 horas por 5 a 7 días: en Canela, 4 a 8 mg cada 12 horas. Luego se reduce de a poco en 2 a 3 meses, hasta la dosis más baja que la mantenga sin signos. No se corta de golpe: los signos se van antes que la inflamación.', s: ['venema', 'msddow'] },
  fluti: { t: 'Fluticasona inhalada', x: '44 a 220 µg cada 12 horas, con cámara espaciadora felina y mascarilla, por 7 a 10 respiraciones. Los primeros 10 a 14 días se suma prednisolona oral, porque la fluticasona tarda en llegar a su efecto máximo. Hay que entrenar al gato de a poco.', s: ['venema', 'libro22', 'leefowler'] },
  mpa: { t: 'Acetato de metilprednisolona', x: '20 mg IM cada 3 semanas, como alternativa si el gato no acepta medicación oral. Es un corticoide sistémico de depósito: si da un efecto adverso, no se puede retirar.', s: ['msddow', 'libro22'] },
  fbz: { t: 'Fenbendazol para el parásito pulmonar', x: '50 mg/kg VO cada 24 horas por 3 días (200 mg al día en Canela), o por 14 días junto a prednisolona 0,5 mg/kg (2 mg al día) por 10 días. Alternativas: imidacloprid 10 % con moxidectina 1 % tópica, o selamectina 6 mg/kg tópica. Además, hay que evitar que cace.', s: ['capcael', 'msdpulm'] },
  doxi: { t: 'Doxiciclina para Mycoplasma', x: '5 mg/kg VO cada 12 horas o 10 mg/kg cada 24 horas: en Canela, 20 mg cada 12 horas o 40 mg al día. Se da con comida o seguida de agua, por el riesgo de esofagitis. Se mantiene hasta una semana después de que se vayan los signos.', s: ['iscaid', 'msddow'] },
  cipro: { t: 'Ciproheptadina', x: '2 a 8 mg por gato VO cada 12 horas. En los estudios no fue distinta del placebo, y abre el apetito. No es la base del tratamiento.', s: ['venema', 'libro22'] },
  bal: { t: 'Lavado broncoalveolar y Baermann', x: 'El lavado muestra qué células hay en la vía aérea y permite cultivar. Requiere anestesia y un gato estable. El Baermann busca larvas en heces frescas. El lavado, por sí solo, no distingue el asma de un parásito pulmonar, porque los dos suben los eosinófilos.', s: ['venema', 'capcael'] },
  eco: { t: 'Ecocardiograma', x: 'Muestra si el corazón tiene las paredes engrosadas. Si Canela tiene una cardiomiopatía hipertrófica, la terbutalina se evita.', s: ['msddow'] },
  gluc: { t: 'Glucosa y fructosamina', x: 'Antes de un corticoide sistémico largo conviene saber si el gato tiene diabetes, porque el corticoide la empeora. Con diabetes se prefiere el inhalado.', s: ['venema', 'leefowler'] },
  ambiente: { t: 'El aire de la casa', x: 'Humo de cigarro, perfumes, polen, hongos y polvo irritan la vía aérea del gato con asma. Un MP2,5 alto en la casa se asoció a enfermedad respiratoria en gatos, y el humo de segunda mano aumenta las crisis de asma de las personas.', s: ['msdasma', 'lin2018', 'who2024'] },
  receta: { t: 'La receta del Dr. Lagos', x: 'Para Canela (4,0 kg): salbutamol inhalado, el de Benja, 2 puffs cada vez que tosa; enrofloxacino 40 mg al día (10 mg/kg) por 7 días «por si hay infección»; teofilina 3 mg/kg cada 12 horas; butorfanol para la tos; y suspender la prednisolona «porque ya tomó mucho».', s: ['caso'] },
  teo: { t: 'Teofilina con enrofloxacino', x: 'El enrofloxacino sube los niveles de teofilina. La teofilina tiene un margen estrecho y puede dar arritmias, temblores y convulsiones. En el gato, el enrofloxacino no debe pasar de 5 mg/kg al día. Además, el antibiótico se indica con un cultivo positivo, no por si acaso.', s: ['msddow', 'libro22'] },
  inhBenja: { t: 'El inhalador de Benja', x: 'Es el medicamento de un niño, con una aerocámara para personas. El salbutamol es solo de rescate y no trata la inflamación. Canela necesita una cámara y una mascarilla felinas, y su propio inhalador recetado.', s: ['leefowler', 'libro22'] }
};

/* Exámenes realizados: la ficha clínica que el jugador abre con el botón «Exámenes».
   Todos los valores son del juego; los rangos y la interpretación vienen de las fuentes citadas. */
const paso = (st, id) => st.path.some(p => p.node === id);
const MES = { a0: 'Mayo', a1: 'Mayo', a2: 'Mayo', m0: 'Junio', m1: 'Junio', m2: 'Julio', r0: 'Septiembre', k0: 'Octubre', k1: 'Octubre', s0: 'Noviembre', f0: 'Mayo siguiente' };
const mesInv = (st, k, def) => { const p = st.path.find(x => x.inv === k); return (p && MES[p.node]) || def; };
const EXAMENES = [
  { id: 'xUrg', t: 'Examen de Canela en la urgencia', fecha: 'Mayo · urgencia', origen: 'valores del juego', s: ['leefowler'],
    si: st => paso(st, 'a1'),
    filas: st => [['Peso', '4,0', 'kg', ''], ['Condición corporal', '5', 'de 9', '5 es ideal'], ['Frecuencia respiratoria', '64', 'rpm', '', 'hi'], ['Patrón', 'boca abierta, espiración forzada y empuje abdominal', '', '', 'hi'], ['Auscultación', 'sibilancias espiratorias en ambos lados', '', '', 'hi'], ['Frecuencia cardíaca', '210', 'lpm', ''], ['Ritmo', st.ver.corazon === 'cmh' ? 'ritmo de galope suave' : 'regular, sin soplos', '', '', st.ver.corazon === 'cmh' ? 'hi' : ''], ['Temperatura', '38,6', '°C', '38,1–39,2']],
    concl: () => 'Dificultad para espirar, sibilancias y empuje abdominal: un cuadro compatible con asma. No descarta un parásito pulmonar ni una bronquitis.' },
  { id: 'xRx', t: 'Radiografía de tórax', fecha: 'Mayo · ya estable', origen: 'informe del juego', s: ['venema', 'msdpulm'],
    si: st => has(st, 'rx'),
    informe: st => st.ver.causa === 'parasito' ? 'Patrón bronquial difuso con algunos nódulos intersticiales pequeños en los lóbulos caudales.\nSin líquido pleural. Silueta cardíaca normal.' : st.ver.causa === 'bronquitis' ? 'Patrón bronquial difuso, con paredes bronquiales engrosadas.\nSin líquido pleural. Silueta cardíaca normal.' : 'Patrón bronquial difuso y pulmones algo hiperinsuflados.\nSin líquido pleural. Silueta cardíaca normal.',
    concl: () => 'Un patrón bronquial es compatible con asma, pero es inespecífico: no distingue la causa.' },
  { id: 'xHemo', t: 'Hemograma', fecha: 'Mayo', origen: 'valores del juego', s: ['vaneeden'],
    si: st => has(st, 'hemo'),
    filas: st => [['Hematocrito', '36', '%', '30–45'], ['Leucocitos', '11,8', 'mil/µL', '5,5–19,5'], ['Eosinófilos', st.ver.causa === 'parasito' ? '1,9' : '0,6', 'mil/µL', '0–1,5', st.ver.causa === 'parasito' ? 'hi' : ''], ['Neutrófilos', st.ver.causa === 'bronquitis' ? '10,9' : '7,4', 'mil/µL', '2,5–12,5']],
    concl: st => st.ver.causa === 'parasito' ? 'Eosinofilia leve: puede ser asma o un parásito.' : 'Sin eosinofilia. Un hemograma normal no descarta el asma: la eosinofilia en sangre es poco frecuente.' },
  { id: 'xBaer', t: 'Baermann de heces frescas (tres muestras)', fecha: 'Mayo', origen: 'resultado del juego', s: ['capcael'],
    si: st => has(st, 'baermann'),
    filas: st => [['Larvas de primer estadio de Aelurostrongylus abstrusus', st.ver.causa === 'parasito' ? 'Presentes' : 'No se observan', '', 'No se observan', st.ver.causa === 'parasito' ? 'hi' : '']],
    concl: st => st.ver.causa === 'parasito' ? 'Parásito pulmonar: Aelurostrongylus abstrusus.' : 'Sin larvas en las muestras.' },
  { id: 'xBal', t: 'Lavado broncoalveolar: citología y cultivo', fecha: 'Mayo', origen: 'resultado del juego', s: ['venema', 'msddow'],
    si: st => has(st, 'bal'),
    filas: st => { const b = st.ver.causa === 'bronquitis'; return [['Eosinófilos', b ? '8' : st.ver.causa === 'parasito' ? '41' : '46', '% de las células', 'un gato sano puede tener hasta 25 %', b ? '' : 'hi'], ['Neutrófilos', b ? '62' : '9', '% de las células', '', b ? 'hi' : ''], ['Cultivo bacteriano', 'sin crecimiento', '', ''], ['Cultivo de Mycoplasma', b ? 'positivo' : 'negativo', '', 'negativo', b ? 'hi' : '']]; },
    concl: st => st.ver.causa === 'bronquitis' ? 'Inflamación neutrofílica con Mycoplasma: está indicado un antibiótico.' : 'Inflamación eosinofílica, compatible con asma. Pero un parásito pulmonar da el mismo resultado: hace falta el Baermann.' },
  { id: 'xEco', t: 'Ecocardiograma', fecha: st => mesInv(st, 'corazon', 'Mayo'), origen: 'resultado del juego', s: ['msddow'],
    si: st => sabe(st, 'corazon'),
    filas: st => [['Pared libre del ventrículo izquierdo en diástole', st.ver.corazon === 'cmh' ? '7,1' : '4,6', 'mm', 'rango del laboratorio: bajo 6', st.ver.corazon === 'cmh' ? 'hi' : ''], ['Aurícula izquierda / aorta', st.ver.corazon === 'cmh' ? '1,5' : '1,3', '', 'rango del laboratorio: bajo 1,5'], ['Líquido pleural o pericárdico', 'no', '', '']],
    concl: st => st.ver.corazon === 'cmh' ? 'Cardiomiopatía hipertrófica sin insuficiencia cardíaca por ahora: evitar la terbutalina.' : 'Corazón normal.' },
  { id: 'xGluc', t: 'Glucosa, fructosamina y orina', fecha: st => mesInv(st, 'diabetes', 'Junio'), origen: 'resultado del juego', s: ['venema'],
    si: st => sabe(st, 'diabetes'),
    filas: st => { const d = st.ver.diabetes === 'oculta'; return [['Glucosa', d ? '268' : '112', 'mg/dL', 'rango del laboratorio', d ? 'hi' : ''], ['Fructosamina', d ? '480' : '260', 'µmol/L', 'rango del laboratorio: bajo 340', d ? 'hi' : ''], ['Glucosa en orina', d ? 'positiva' : 'negativa', '', 'negativa', d ? 'hi' : ''], ['Cetonas', 'negativas', '', 'negativas']]; },
    concl: st => st.ver.diabetes === 'oculta' ? 'Diabetes que no daba signos: un corticoide sistémico largo la empeoraría.' : 'Sin diabetes.' },
  { id: 'xDm', t: 'Control por sed y orina abundantes', fecha: 'Julio', origen: 'valores del juego', s: ['venema'],
    si: st => has(st, 'diabetes'),
    filas: () => [['Peso', '3,7', 'kg', '', 'hi'], ['Glucosa', '412', 'mg/dL', 'rango del laboratorio', 'hi'], ['Glucosa en orina', 'positiva', '', 'negativa', 'hi']],
    concl: () => 'La diabetes se hizo evidente con el corticoide sistémico.' },
  { id: 'xRec', t: 'Examen de la recaída', fecha: 'Octubre · urgencia', origen: 'valores del juego', s: ['leefowler'],
    si: st => paso(st, 'k0'),
    filas: () => [['Frecuencia respiratoria', '58', 'rpm', '', 'hi'], ['Auscultación', 'sibilancias espiratorias', '', '', 'hi'], ['Temperatura', '38,4', '°C', '38,1–39,2']],
    concl: st => st.ver.causa === 'parasito' && !has(st, 'antiparasit') ? 'Otra crisis: el parásito pulmonar nunca se trató.' : 'Otra crisis: la inflamación volvió.' },
  { id: 'xCtrl', t: 'Control de los seis meses', fecha: 'Noviembre · control', origen: 'valores del juego', s: [],
    si: st => paso(st, 's0'),
    filas: st => [['Peso', has(st, 'pred_oral') && !has(st, 'paso_inh') ? '4,4' : '4,1', 'kg', ''], ['Frecuencia respiratoria en reposo', '28', 'rpm', ''], ['Crisis en los últimos 3 meses', '0', '', '']],
    concl: () => 'Canela está sin crisis.' }
];

/* Cifras de la evidencia, en una tabla */
const METALES = [
  { m: 'Eosinófilos en el lavado de un gato sano', med: 'Hasta 25 %', pot: 'Revisión', rie: 'Venema 2010', s: ['venema'] },
  { m: 'Eosinófilos del lavado antes y después del tratamiento', med: '51 % → 9 % (mediana)', pot: 'Ensayo piloto, 9 gatos', rie: 'Verschoor-Kirss 2021', s: ['verschoor', 'libro22'] },
  { m: 'Gatos que siguieron con eosinófilos altos sin signos', med: '4 de 9', pot: 'Ensayo piloto', rie: 'Verschoor-Kirss 2021', s: ['verschoor', 'libro22'] },
  { m: 'Gatos sanos del sur de Chile con A. abstrusus por PCR en sangre', med: '34 de 171 (19,9 %)', pot: 'PCR por validar', rie: 'Barrios 2021', s: ['barrios'] },
  { m: 'Recuperación con imidacloprid y moxidectina a las 2 semanas', med: '11 de 12 gatos', pot: 'Un estudio', rie: 'CAPC', s: ['capcael'] },
  { m: 'Enfermedad respiratoria en gatos con MP2,5 de la casa sobre 35 µg/m³', med: 'OR 4,13', pot: 'Estudio pequeño, no prueba causa', rie: 'Lin 2018', s: ['lin2018'] },
  { m: 'MP2,5 dentro de casas con leña frente a sin calefacción', med: '98 a 141 frente a 59 µg/m³', pot: 'Hogares de recién nacidos, sur de Chile', rie: 'Barría 2016', s: ['barria2016'] }
];

const PEOPLE = {
  narr: { n: 'Narrador', r: '' },
  tu: { n: 'Tú', r: 'Médico/a veterinario/a de la clínica (cargo que elige el jugador)' },
  rod: { n: 'Rodrigo', r: 'Tutor de Canela y papá de Benja' },
  ben: { n: 'Benja', r: 'Hijo de Rodrigo, 9 años, con asma' },
  iso: { n: 'Dra. Isidora Fuentes', r: 'Médica veterinaria de urgencia' },
  dav: { n: 'Dr. David Lagos', r: 'Médico veterinario de turno; atendió a Canela en la recaída y dejó la receta' },
  fer: { n: 'Fernanda Rivas', r: 'Técnica en enfermería veterinaria (TENS)' },
  eli: { n: 'Dra. Elisa Contreras', r: 'Directora médica de la clínica' }
};

/* Ayudas de lectura del caso */
const S_ = () => { try { return typeof st !== 'undefined' ? st : null; } catch (e) { return null; } };
const vivo = st => !has(st, 'muerte');
const causaTratada = st => ({ asma: has(st, 'mant_ok'), parasito: has(st, 'antiparasit'), bronquitis: has(st, 'doxi_myco') })[st.ver.causa];
const terbuSeEvita = st => st.ver.corazon === 'cmh';
/* Riesgo de recaída en la fase 3 (regla del juego, inspirada en las fuentes) */
function puntosRecaida(st) {
  let p = 0;
  if (st.ver.causa === 'parasito' && !has(st, 'antiparasit')) p += 3;
  if (st.ver.causa === 'bronquitis' && !has(st, 'doxi_myco')) p += 2;
  if (st.ver.causa === 'asma' && !has(st, 'mant_ok')) p += 2;
  if (has(st, 'suspende')) p += 2;
  if (has(st, 'solo_b2')) p += 2;
  if (!has(st, 'sin_humo')) p += 1;
  if (!has(st, 'arena_ok')) p += 1;
  if (st.ver.inhalador === 'no' && has(st, 'inhalado') && !has(st, 'paso_oral')) p += 1;
  if (has(st, 'reduce_lento')) p -= 1;
  if (has(st, 'diario')) p -= 1;
  return p;
}
const recaida = st => puntosRecaida(st) >= 3;
/* Saber la causa: con Baermann y lavado juntos, o con un resultado que la deja clara */
function revisaCausa(st) {
  if (!st.ver || sabe(st, 'causa')) return [];
  const c = st.ver.causa;
  const claro = (c === 'parasito' && has(st, 'baermann')) || (c === 'bronquitis' && has(st, 'bal')) || (c === 'asma' && has(st, 'bal') && has(st, 'baermann'));
  if (!claro) return [];
  investigar(st, 'causa');
  return [];
}

/* fase 1: la crisis · fase 2: la mantención · fase 3: reducir y vivir con asma */
const NODES = [
  /* ---------- Fase 1 · La crisis ---------- */
  { id: 'a0', fase: 1, date: 'Mayo · la llamada', place: 'casa', vista: 'pixel', real: ['rOxigeno', 'rUnaSalud'],
    lines: [
      { w: 'rod', x: 'Son las once de la noche y Canela está respirando con la boca abierta. Empuja con la barriga. Hace semanas que tose como si quisiera vomitar una bola de pelo.' },
      { w: 'narr', x: 'Canela es una gata castrada de 5 años y 4,0 kilos. Sale al patio a cazar lagartijas y pájaros. Vive con Rodrigo, que fuma en el living, y con Benja, su hijo de 9 años, que tiene asma. Hace una semana prendieron la estufa a leña.' },
      { w: 'ben', x: 'Papá, ¿le damos mi inhalador? A mí me sirve cuando me ahogo.' }
    ],
    ask: 'Rodrigo llama a la urgencia. ¿Qué le indica el equipo?',
    opts: [
      { t: 'Pedirle que la traiga ahora mismo en su transportadora, sin sujetarla ni forzarla y con el auto ventilado', fx: { ani: 6, per: 3, con: 3 }, set: ['trae_ya'], ficha: 'crisis' },
      { t: 'Indicarle que le dé dos puffs del inhalador de Benja directo en la nariz y que venga mañana si sigue igual', fx: { eco: -8, ani: -5, per: -4 }, set: ['inh_benja', 'tarde'], ficha: 'inhBenja' },
      { t: 'Indicarle que espere a mañana, porque puede ser una bola de pelo', fx: { ani: -10, per: -5 }, set: ['tarde'] },
      { t: 'Pedirle que la traiga ya y que, mientras tanto, no fume ni prenda la estufa', fx: { ani: 5, agr: 4, con: 1 }, set: ['trae_ya'], ficha: 'ambiente' },
      { t: 'Indicarle que la saque al patio a tomar aire frío', fx: { ani: -4, per: -3 }, set: ['tarde'] },
      { nivel: 'terreno', t: 'Pedirle a tu supervisor/a que tome la llamada contigo para decidir', fx: { coo: 5, ani: 3 }, set: ['trae_ya'] },
      { nivel: 'fisc', t: 'Pedirle que la traiga ya y preguntarle cuánto tiempo lleva tosiendo y si Benja también está peor', fx: { sab: 4, ani: 4, con: 2 }, set: ['trae_ya'], inv: 'benja' },
      { nivel: 'reg', t: 'Pedirle que la traiga ya y avisar a la urgencia: oxígeno, terbutalina y dexametasona listos para su llegada', fx: { ani: 7, coo: 4 }, set: ['trae_ya', 'prepara'], ficha: 'crisis' },
      { nivel: 'nac', t: 'Activar el protocolo de dificultad respiratoria de la clínica para que la reciban sin pasar por recepción', fx: { ani: 6, coo: 5 }, set: ['trae_ya', 'prepara'] }
    ] },

  { id: 'a1', fase: 1, date: 'Mayo · la urgencia', place: 'urgencia', vista: 'escena', real: ['rCrisis', 'rTerbuCor'],
    lines: [
      { w: 'iso', get x() { const s = S_(); return s && has(s, 'tarde') ? 'Llegó en la mañana, agotada y con las encías algo moradas. Respira 64 veces por minuto con la boca abierta.' : 'Llegó a medianoche. Respira 64 veces por minuto, con la boca abierta y empujando con la barriga.'; } },
      { w: 'fer', x: 'Tengo listos el oxígeno, la terbutalina y la dexametasona. ¿Le tomo primero una radiografía?' }
    ],
    ask: 'Canela está en crisis. ¿Qué tratamiento le das?',
    opts: [
      { t: 'Dar oxígeno sin sujetarla, terbutalina 0,04 mg SC (0,01 mg/kg) y dexametasona 4 mg IV (1 mg/kg), y dejar la radiografía para cuando esté estable', fx: st => ({ ani: terbuSeEvita(st) ? 4 : 10, per: 4, eco: 6 }), set: ['terbu', 'corti_urg', 'estable'], ficha: 'crisis' },
      { t: 'Tomar ahora una radiografía de tórax, para saber qué tratar', fx: { ani: -8, per: -6, sab: 3 }, set: ['rx', 'rx_inestable'] },
      { t: 'Dar solo salbutamol inhalado y el alta en una hora si mejora', fx: { ani: 2, eco: -6 }, set: ['solo_b2_urg'], ficha: 'salbu' },
      { t: 'Dar oxígeno y dexametasona 4 mg IV, sin broncodilatador', fx: { ani: 5, per: 3, eco: 2 }, set: ['corti_urg', 'estable'], ficha: 'crisis' },
      { t: 'Dar epinefrina 0,1 mg IV de inmediato', fx: st => ({ ani: terbuSeEvita(st) ? -8 : -3, eco: -6 }), set: ['epi'], ficha: 'terbu' },
      { t: 'Poner un antibiótico inyectable por si tiene neumonía', fx: { eco: -6 }, set: ['atb_urg'] },
      { nivel: 'terreno', t: 'Pedirle a la Dra. Fuentes que dirija el tratamiento y ayudar con el oxígeno', fx: { coo: 6, ani: 6 }, set: ['terbu', 'corti_urg', 'estable'] },
      { nivel: 'reg', t: 'Dar oxígeno, dexametasona IV y salbutamol con cámara, en vez de terbutalina, hasta descartar una cardiopatía', fx: { ani: 9, eco: 7, per: 3 }, set: ['corti_urg', 'estable', 'salbu_crisis'], ficha: 'terbu' }
    ] },

  { id: 'a2', fase: 1, date: 'Mayo · qué tiene Canela', place: 'laboratorio', vista: 'escena', real: ['rDiag', 'rParasito'],
    lines: [
      { w: 'iso', get x() { const s = S_(); return s && has(s, 'muerte') ? '' : 'Ya respira tranquila. Ahora podemos estudiarla.'; } },
      { w: 'rod', x: 'La tos empezó en otoño. Siempre caza lagartijas en el patio. ¿Tendrá asma, como Benja?' }
    ],
    ask: '¿Cómo busca el equipo la causa de la tos?',
    opts: [
      { t: 'Pedir radiografía de tórax, Baermann de tres muestras de heces frescas y lavado broncoalveolar con citología y cultivo', fx: { sab: 8, per: -2, con: -1 }, set: ['rx', 'baermann', 'bal'], inv: 'causa', ficha: 'bal' },
      { t: 'Pedir solo radiografía y hemograma', fx: { sab: 2 }, set: ['rx', 'hemo'] },
      { t: 'Pedir un Baermann de tres muestras de heces frescas', fx: { sab: 3 }, set: ['baermann'], ficha: 'bal' },
      { t: 'Tratarla como asma sin más estudios, porque es lo más común', fx: { sab: -4 }, set: ['sin_estudio'] },
      { t: 'Dar fenbendazol empírico por si es un parásito, y corticoide', fx: { eco: 1 }, set: ['antiparasit', 'fbz'], ficha: 'fbz' },
      { t: 'Pedir un ecocardiograma antes de dejar un broncodilatador', fx: { sab: 4, con: -1 }, inv: 'corazon', ficha: 'eco' },
      { t: 'Medir glucosa y fructosamina antes de un corticoide largo', fx: { sab: 3 }, inv: 'diabetes', ficha: 'gluc' },
      { nivel: 'reg', t: 'Hacer radiografía, Baermann, lavado con cultivo y ecocardiograma, con una sola anestesia y un solo presupuesto', fx: { sab: 11, con: -2, coo: 3 }, set: ['rx', 'baermann', 'bal'], inv: 'causa', ficha: 'bal' },
      { nivel: 'nac', t: 'Explicarle a Rodrigo para qué sirve cada examen, darle un presupuesto por etapas y empezar por el Baermann y la radiografía', fx: { con: 6, sab: 4 }, set: ['rx', 'baermann'] }
    ] },

  /* ---------- Fase 2 · La mantención ---------- */
  { id: 'm0', fase: 2, date: 'Junio · el tratamiento de base', place: 'consulta', vista: 'escena', real: ['rBase', 'rPred', 'rInhalado', 'rFbz', 'rMyco'],
    lines: [
      { w: 'fer', get x() { const s = S_(); if (!s) return ''; if (sabe(s, 'causa')) return 'Ya sabemos la causa: ' + NOMBRE_CAUSA[s.ver.causa] + '.'; if (has(s, 'baermann') && s.ver.causa === 'parasito') return 'El Baermann salió con larvas de Aelurostrongylus.'; return 'Todavía no sabemos bien qué causa la tos. Solo tenemos lo que vimos en la urgencia.'; } },
      { w: 'rod', x: 'Canela no se deja dar pastillas. Benja tiene un inhalador con aerocámara, por si sirve.' }
    ],
    ask: '¿Cuál es el tratamiento de base de Canela?',
    opts: [
      { t: 'Recetar prednisolona 4 mg VO cada 12 horas (1 mg/kg) por 5 a 7 días, reducirla de a poco en 2 a 3 meses y dejar salbutamol solo para las crisis', fx: st => ({ ani: st.ver.causa === 'asma' ? 9 : 3, eco: 7, per: -1 }), set: st => ['pred_oral', 'rescate', ...(st.ver.causa === 'asma' ? ['mant_ok'] : [])], ficha: 'pred' },
      { t: 'Recetar fluticasona 110 µg inhalada cada 12 horas con cámara y mascarilla felinas, más prednisolona los primeros 10 a 14 días', fx: st => ({ ani: st.ver.causa === 'asma' ? 9 : 3, eco: 8, per: 1, con: -1 }), set: st => ['inhalado', 'pred_corta', 'rescate', ...(st.ver.causa === 'asma' ? ['mant_ok'] : [])], ficha: 'fluti' },
      { t: 'Recetar terbutalina oral 0,625 mg cada 12 horas, sin corticoide', fx: st => ({ ani: terbuSeEvita(st) ? -7 : -3, eco: -8 }), set: ['solo_b2', 'terbu'], ficha: 'terbu' },
      { t: 'Inyectar acetato de metilprednisolona 20 mg IM cada 3 semanas, para no darle pastillas', fx: st => ({ ani: st.ver.causa === 'asma' ? 5 : 1, eco: 1, per: 3 }), set: st => ['mpa', ...(st.ver.causa === 'asma' ? ['mant_ok'] : [])], ficha: 'mpa' },
      { t: 'Recetar ciproheptadina 2 mg cada 12 horas, que es más suave', fx: { eco: -6, ani: -2 }, set: ['cipro'], ficha: 'cipro' },
      { si: st => (sabe(st, 'causa') || has(st, 'baermann')) && st.ver.causa === 'parasito', t: 'Recetar fenbendazol 200 mg VO al día (50 mg/kg) por 3 días y prednisolona 2 mg al día por 10 días, y evitar que cace', fx: { ani: 10, eco: 8, agr: 0 }, set: ['antiparasit', 'fbz', 'no_caza'], ficha: 'fbz' },
      { si: st => sabe(st, 'causa') && st.ver.causa === 'bronquitis', t: 'Recetar doxiciclina 40 mg VO al día (10 mg/kg) con comida, hasta una semana después de que se vayan los signos, y prednisolona para la inflamación', fx: { ani: 10, eco: 8 }, set: ['doxi_myco', 'pred_oral', 'reduce_lento'], ficha: 'doxi' },
      { t: 'Usar la aerocámara de Benja para ahorrar', fx: { eco: -5, agr: -2, con: 1 }, set: ['inh_benja'], ficha: 'inhBenja' },
      { nivel: 'reg', si: st => sabe(st, 'diabetes') && st.ver.diabetes === 'oculta', t: 'Recetar fluticasona inhalada como base por la diabetes, con el mínimo de prednisolona al inicio y control de glucosa', fx: { ani: 9, eco: 9 }, set: st => ['inhalado', 'paso_inh', 'pred_corta', ...(st.ver.causa === 'asma' ? ['mant_ok'] : [])], ficha: 'fluti' }
    ] },

  { id: 'm1', fase: 2, date: 'Junio · el aire de la casa', place: 'casa', vista: 'pixel', real: ['rAmbiente', 'rUnaSalud'],
    lines: [
      { w: 'rod', x: 'Fumo en el living porque afuera hace frío. La estufa humea cuando la abro. Y la arena de Canela es la perfumada, la que levanta polvo.' },
      { w: 'ben', get x() { const s = S_(); return s && s.ver.benja === 'mal' ? 'Yo también toso en la noche desde que prendimos la estufa.' : 'Canela duerme en mi pieza. A veces tose y me despierta.'; } }
    ],
    ask: '¿Qué hace el equipo con el aire de la casa?',
    opts: [
      { t: 'Proponerle a Rodrigo, sin retarlo, que fume fuera de la casa o lo deje, por Canela y por Benja, y ofrecerle buscar apoyo para dejarlo', fx: { agr: 12, con: 3, ani: 3 }, set: ['sin_humo'], ficha: 'ambiente' },
      { t: 'Cambiar la arena por una sin polvo ni perfume, y sacar los aromatizantes', fx: { agr: 5, ani: 3, per: 2 }, set: ['arena_ok'], ficha: 'ambiente' },
      { t: 'Revisar la estufa para que no humee al abrirla, usar leña seca y ventilar la casa un rato cada día', fx: { agr: 7, ani: 2 }, set: ['estufa_ok'] },
      { t: 'Decirle que, si sigue fumando, Canela se va a morir', fx: { con: -10, agr: 2 }, set: ['reto'] },
      { t: 'No meterse, porque es su casa', fx: { agr: -4, sab: -1 } },
      { t: 'Preguntar por el asma de Benja y sugerir que lo comente en su control del consultorio', fx: { sab: 3, con: 4, agr: 2 }, inv: 'benja', set: ['una_salud'] },
      { nivel: 'reg', t: 'Hacer un plan escrito para la casa: sin humo dentro, arena sin polvo, estufa revisada y un registro de las crisis de Canela y de Benja', fx: { agr: 14, con: 4, coo: 4, ani: 4 }, set: ['sin_humo', 'arena_ok', 'estufa_ok', 'una_salud', 'diario'], ficha: 'ambiente' },
      { nivel: 'nac', t: 'Proponerle a la clínica una charla abierta con el consultorio del barrio sobre humo, leña y asma en personas y mascotas', fx: { coo: 6, agr: 4, con: 2 }, set: ['una_salud', 'charla'] }
    ] },

  { id: 'm2', fase: 2, date: 'Julio · el inhalador', place: 'consulta', vista: 'escena', real: ['rInhalado', 'rSalbu'],
    lines: [
      { w: 'fer', x: 'Traje una cámara espaciadora felina con mascarilla. Hay que enseñarle a Canela de a poco.' },
      { w: 'rod', get x() { const s = S_(); return s && has(s, 'inhalado') ? 'Con la fluticasona le pongo la mascarilla dos veces al día, pero se arranca.' : 'Si con las pastillas está bien, ¿para qué el inhalador?'; } }
    ],
    ask: '¿Qué hace el equipo con el inhalador?',
    opts: [
      { t: 'Entrenarla de a poco: primero la mascarilla sola con premios, después la cámara, y contar de 7 a 10 respiraciones', fx: { per: 5, con: 4, sab: 2 }, set: ['entrena'], inv: 'inhalador', ficha: 'fluti' },
      { t: 'Sujetarla entre dos hasta que respire dentro de la mascarilla', fx: { per: -8, con: -3 }, set: ['fuerza'] },
      { t: 'Dejar el salbutamol a mano para cada vez que tosa', fx: { eco: -6 }, set: ['salbu_libre'], ficha: 'salbu' },
      { si: st => has(st, 'inhalado') && sabe(st, 'inhalador') && st.ver.inhalador === 'no', t: 'Volver a la prednisolona oral, porque no acepta la mascarilla, en la dosis más baja que la mantenga y con control de glucosa', fx: { ani: 5, per: 4, eco: 3 }, set: ['paso_oral', 'pred_oral', 'reduce_lento'], ficha: 'pred' },
      { t: 'Explicarle a Rodrigo que el inhalador de Benja es solo de Benja, y recetarle a Canela uno propio', fx: { eco: 5, con: 3, agr: 1 }, set: ['inh_propio'], ficha: 'inhBenja' },
      { nivel: 'fisc', t: 'Hacer la primera sesión en la consulta con Rodrigo y grabarle un video corto para la casa', fx: { per: 4, con: 6 }, set: ['entrena'], inv: 'inhalador' },
      { nivel: 'reg', t: 'Escribir un plan de rescate: qué hacer en una crisis, cuándo dar el salbutamol, cuándo venir y cómo anotar cada crisis', fx: { ani: 4, eco: 5, coo: 3 }, set: ['diario', 'plan_rescate'], ficha: 'salbu' }
    ] },

  /* ---------- Fase 3 · Reducir y vivir con asma ---------- */
  { id: 'r0', fase: 3, date: 'Septiembre · ya no tose', place: 'consulta', vista: 'escena', real: ['rEnsayo', 'rPred', 'rEfectos'],
    lines: [
      { w: 'rod', get x() { const s = S_(); return s && has(s, 'diabetes') && !has(s, 'paso_inh') ? 'Ya no tose, pero sigue tomando mucha agua por la diabetes. ¿Qué hacemos con la prednisolona?' : 'Hace un mes que no tose. ¿Le puedo sacar todos los remedios?'; } }
    ],
    ask: 'Canela lleva un mes sin signos. ¿Qué hace el equipo?',
    opts: [
      { t: 'Suspender todo, porque ya está sana', fx: { eco: -6 }, set: ['suspende'], ficha: 'pred' },
      { t: 'Reducir la prednisolona de a poco, de semana en semana, hasta la dosis más baja que la mantenga sin signos', fx: { eco: 7, ani: 4 }, set: ['reduce_lento'], ficha: 'pred' },
      { t: 'Mantener la misma dosis alta para siempre, por si acaso', fx: { eco: -5, ani: -2 }, set: ['pred_alta_larga'] },
      { t: 'Hacer un lavado broncoalveolar de control antes de bajar más la dosis', fx: { sab: 6, per: -3, con: -2 }, set: ['bal_ctrl'], ficha: 'bal' },
      { si: st => !sabe(st, 'diabetes'), t: 'Medir glucosa y fructosamina antes de seguir con el corticoide', fx: { sab: 4 }, inv: 'diabetes', ficha: 'gluc' },
      { si: st => has(st, 'diabetes') || (sabe(st, 'diabetes') && st.ver.diabetes === 'oculta'), t: 'Pasar a fluticasona inhalada, bajar la prednisolona y derivar el control de la diabetes', fx: { ani: 7, eco: 7 }, set: ['paso_inh', 'inhalado', 'reduce_lento'], ficha: 'fluti' },
      { nivel: 'reg', t: 'Reducir de a poco, con un diario de tos y respiración en casa y un control cada mes', fx: { eco: 8, ani: 4, coo: 3 }, set: ['reduce_lento', 'diario'] }
    ] },

  { id: 'k0', fase: 3, date: 'Octubre · otra crisis', place: 'urgencia', vista: 'escena', real: ['rCrisis'], solo: st => has(st, 'recaida') && vivo(st),
    lines: [
      { w: 'dav', x: 'Anoche Canela llegó con otra crisis. La estabilicé con oxígeno y le dejé una receta para la casa.' }
    ],
    ask: 'Canela recae. ¿Qué hace el equipo en la urgencia?',
    opts: [
      { t: 'Dar oxígeno sin sujetarla, un broncodilatador según su corazón y corticoide IV, y revisar por qué recayó', fx: { ani: 8, eco: 5, sab: 2 }, set: ['recaida_bien'], ficha: 'crisis' },
      { t: 'Repetir lo de mayo sin preguntar qué cambió', fx: { ani: 4, sab: -2 } },
      { t: 'Darle el alta con la receta del Dr. Lagos sin revisarla', fx: { coo: 1, eco: -4 }, set: ['receta_tal_cual'] },
      { si: st => !sabe(st, 'causa'), t: 'Pedir por fin el Baermann y el lavado broncoalveolar, cuando esté estable', fx: { sab: 8, per: -2 }, set: ['baermann', 'bal'], inv: 'causa', ficha: 'bal' }
    ] },

  { id: 'k1', fase: 3, date: 'Octubre · la receta del colega', place: 'consulta', vista: 'escena', real: ['rSalbu', 'rTeo', 'rMyco', 'rOtros'], solo: st => has(st, 'recaida') && vivo(st),
    lines: [
      { w: 'dav', x: 'Le dejé el salbutamol de Benja, dos puffs cada vez que tosa. También enrofloxacino 40 mg al día por si hay infección, teofilina y butorfanol para la tos. Y le saqué la prednisolona, porque ya tomó mucho.' },
      { w: 'rod', x: '¿Le doy todo eso? Son muchos remedios.' }
    ],
    ask: 'Revisas la receta del Dr. Lagos. ¿Qué haces?',
    opts: [
      { t: 'Mantenerla tal cual, porque el colega la vio en la crisis', fx: { eco: -10, ani: -5, coo: 2 }, set: ['receta_tal_cual', 'solo_b2', 'suspende', 'teo_enro'], ficha: 'receta' },
      { t: 'Volver al corticoide de base y reducirlo de a poco, dejar salbutamol propio solo para las crisis, quitar el enrofloxacino y la teofilina sin indicación, y quitar el antitusivo', fx: { eco: 10, ani: 6, per: 2, coo: -1 }, set: ['receta_ok', 'reduce_lento', 'inh_propio'], ficha: 'teo' },
      { t: 'Quitar solo el enrofloxacino', fx: { eco: 2, ani: -2 }, set: ['solo_b2', 'suspende'], ficha: 'teo' },
      { t: 'Dejar todo y sumar ciproheptadina', fx: { eco: -8, ani: -3 }, set: ['solo_b2', 'teo_enro', 'cipro'], ficha: 'cipro' },
      { t: 'Hablar con el Dr. Lagos para revisar la receta juntos antes de cambiarla', fx: { coo: 7, eco: 4 }, set: ['revisa_colega'] },
      { si: st => sabe(st, 'causa') && st.ver.causa === 'parasito' && !has(st, 'antiparasit'), t: 'Tratar por fin el parásito con fenbendazol 50 mg/kg por 3 días, y evitar que cace', fx: { ani: 10, eco: 8 }, set: ['antiparasit', 'fbz', 'no_caza'], ficha: 'fbz' },
      { si: st => sabe(st, 'causa') && st.ver.causa === 'bronquitis' && !has(st, 'doxi_myco'), t: 'Cambiar el enrofloxacino a dosis alta por doxiciclina para el Mycoplasma', fx: { ani: 9, eco: 8 }, set: ['doxi_myco'], ficha: 'doxi' },
      { nivel: 'nac', t: 'Pedir que las recetas de la clínica para gatos con asma pasen por una revisión de dosis e interacciones', fx: { coo: 6, eco: 4 }, set: ['revisa_colega', 'pauta'] }
    ] },

  { id: 's0', fase: 3, date: 'Noviembre · seis meses después', place: 'consulta', vista: 'pixel', real: ['rEnsayo', 'rEfectos'], solo: st => !has(st, 'recaida') && vivo(st),
    lines: [
      { w: 'rod', x: 'No ha tenido crisis. Volvió a dormir en la pieza de Benja.' },
      { w: 'fer', x: 'Es el control de los seis meses. ¿Qué revisamos?' }
    ],
    ask: '¿Qué hace el equipo en el control?',
    opts: [
      { t: 'Revisar el peso, la glucosa y la dosis más baja que la mantenga, y repasar el plan de rescate', fx: { ani: 4, sab: 3, eco: 4 }, set: ['control6'] },
      { t: 'Darle el alta, porque ya no tiene asma', fx: { sab: -3, eco: -3 }, set: ['suspende'] },
      { si: st => !has(st, 'sin_humo'), t: 'Volver a conversar con Rodrigo sobre el humo dentro de la casa', fx: { agr: 6, con: 1 }, set: ['sin_humo'] },
      { t: 'Recordarle a Rodrigo que evite que cace, y revisar el antiparasitario de la casa', fx: { ani: 2, sab: 1 }, set: ['no_caza'] }
    ] },

  { id: 'f0', fase: 3, date: 'Mayo siguiente · un año después', place: 'casa', vista: 'pixel', real: ['rUnaSalud'], solo: st => vivo(st),
    lines: [
      { w: 'rod', get x() { const s = S_(); if (!s) return ''; return has(s, 'sin_humo') ? 'Prendimos la estufa otra vez. Ahora fumo afuera, y Canela casi no tose.' : 'Prendimos la estufa otra vez. Canela volvió a toser un poco.'; } },
      { w: 'ben', get x() { const s = S_(); return s && has(s, 'sin_humo') ? 'Yo tampoco uso tanto mi inhalador.' : 'Yo también toso en la noche.'; } }
    ],
    ask: 'Empieza otro invierno. ¿Qué hace el equipo?',
    opts: [
      { t: 'Hacer un control de Canela antes del invierno, ajustar la dosis y repasar el plan de rescate con Rodrigo y Benja', fx: { ani: 4, con: 5, sab: 3 }, set: ['control6'] },
      { t: 'No hacer nada, porque ya pasó un año', fx: { sab: -3 } },
      { t: 'Escribir el caso para la reunión clínica: qué funcionó y qué no', fx: { coo: 6, eco: 3 } },
      { t: 'Darle a Rodrigo una hoja sobre humo, leña y polvo en casas con asma, para la familia y el consultorio', fx: { agr: 5, con: 3 }, set: ['una_salud'], ficha: 'ambiente' }
    ] },

  { id: 'f1', fase: 3, date: 'Cierre del año', place: 'sala', vista: 'mapa', real: [],
    lines: [
      { w: 'eli', x: 'Este año vimos varios gatos con tos y crisis respiratorias. ¿Qué aprendemos como clínica?' }
    ],
    ask: '¿Qué deja el caso de Canela en la clínica?',
    opts: [
      { t: 'Crear una pauta: corticoide de base, broncodilatador solo de rescate, reducción de a poco y descarte de un parásito pulmonar', fx: { eco: 6, coo: 5 }, set: ['pauta'] },
      { t: 'Preguntar por el humo y la leña en cada consulta respiratoria', fx: { agr: 4, coo: 3 }, set: ['una_salud'] },
      { t: 'No cambiar nada, porque cada caso es distinto', fx: { coo: -4 } },
      { t: 'Revisar las interacciones de cada receta respiratoria antes de entregarla', fx: { eco: 5, coo: 4 } }
    ] }
];

/* Sucesos: se disparan solos según lo que hiciste o dejaste de hacer. Todos son inventados. */
const EVENTS = [
  { id: 'e_noche', after: 'a0', vista: 'escena', cd: 'Canela pasó la noche en crisis sin llegar a la urgencia',
    when: st => has(st, 'tarde'), fx: { ani: -6, per: -4 }, set: [],
    lines: [{ w: 'rod', x: 'No durmió en toda la noche. Ahora casi no se mueve y tiene las encías moradas.' }, { w: 'narr', x: 'Este suceso es inventado para el juego.' }] },
  { id: 'e_taqui', after: 'a1', vista: 'escena', cd: 'Canela recibió terbutalina o epinefrina con una cardiomiopatía hipertrófica sin diagnosticar',
    when: st => st.ver.corazon === 'cmh' && (has(st, 'terbu') || has(st, 'epi')), fx: { ani: -6 }, set: ['taqui'],
    lines: [{ w: 'iso', x: 'El corazón le subió a 280 y se le oye un galope. Hay que vigilarla.' }, { w: 'narr', x: 'Este suceso es inventado para el juego. Lo que sí está en el Manual MSD es que la terbutalina se evita en la cardiomiopatía hipertrófica.' }] },
  { id: 'e_rx', after: 'a1', vista: 'escena', cd: 'Le tomaron la radiografía con la gata en crisis',
    when: st => has(st, 'rx_inestable'), fx: { ani: -4, per: -3 }, set: [],
    lines: [{ w: 'fer', x: 'Se ahogó más en la mesa de rayos. Tuvimos que volver al oxígeno a medio examen.' }, { w: 'narr', x: 'Este suceso es inventado para el juego.' }] },
  { id: 'e_muere1', after: 'a1', vista: 'escena', cd: 'La salud de Canela cayó a 20 o menos en la crisis',
    when: st => st.ind.ani <= 20, fx: { con: -4 }, set: ['muerte'],
    lines: [{ w: 'iso', x: 'Hicimos todo lo que pudimos. No salió de la crisis.' }, { w: 'narr', x: 'Este suceso es del juego.' }] },
  { id: 'e_b2', after: 'm0', vista: 'escena', cd: 'Canela quedó con un broncodilatador o ciproheptadina sin corticoide de base',
    when: st => has(st, 'solo_b2') || (has(st, 'cipro') && !has(st, 'pred_oral') && !has(st, 'inhalado') && !has(st, 'mpa')), fx: { ani: -6 }, set: [],
    lines: [{ w: 'rod', x: 'Tose igual que antes, y anoche tuvo otra crisis chica.' }, { w: 'narr', x: 'Este suceso es inventado para el juego. Lo que sí está en el capítulo 22 es que un broncodilatador solo no trata la inflamación.' }] },
  { id: 'e_parasito', after: 'm2', vista: 'escena', cd: 'Era un parásito pulmonar y nadie lo trató',
    when: st => st.ver.causa === 'parasito' && !has(st, 'antiparasit'), fx: { ani: -6 }, set: [],
    lines: [{ w: 'rod', x: 'Con el remedio mejoró un poco, pero sigue tosiendo y está más flaca.' }, { w: 'narr', x: 'Este suceso es inventado para el juego.' }] },
  { id: 'e_myco', after: 'm2', vista: 'escena', cd: 'Era una bronquitis con Mycoplasma y no recibió antibiótico',
    when: st => st.ver.causa === 'bronquitis' && !has(st, 'doxi_myco'), fx: { ani: -4 }, set: [],
    lines: [{ w: 'rod', x: 'Tose con flema y a veces le sube la temperatura.' }, { w: 'narr', x: 'Este suceso es inventado para el juego.' }] },
  { id: 'e_fuerza', after: 'm2', vista: 'escena', cd: 'La sujetaron a la fuerza para el inhalador',
    when: st => has(st, 'fuerza'), fx: { per: -4, con: -2 }, set: [],
    lines: [{ w: 'ben', x: 'Canela ya no quiere estar con nosotros. Se esconde cuando ve la mascarilla.' }, { w: 'narr', x: 'Este suceso es inventado para el juego.' }] },
  { id: 'e_benja', after: 'm1', vista: 'escena', cd: 'El humo siguió dentro de la casa y el asma de Benja estaba mal controlada',
    when: st => st.ver.benja === 'mal' && !has(st, 'sin_humo'), fx: { agr: -6, con: -2 }, set: ['benja_crisis'],
    lines: [{ w: 'rod', x: 'Benja tuvo una crisis el fin de semana. Lo llevé a la urgencia del hospital.' }, { w: 'narr', x: 'Este suceso es inventado para el juego. Lo que sí dice la OMS es que el humo de segunda mano aumenta las crisis de asma.' }] },
  { id: 'e_humo', after: 'm1', vista: 'escena', cd: 'Rodrigo dejó de fumar dentro de la casa',
    when: st => has(st, 'sin_humo'), fx: { ani: 3, agr: 3 }, set: [],
    lines: [{ w: 'rod', x: 'Ahora fumo en la vereda. Benja me hizo un cartel para la puerta.' }, { w: 'narr', x: 'Este suceso es inventado para el juego.' }] },
  { id: 'e_dm', after: 'm2', vista: 'escena', cd: 'Canela tenía una diabetes oculta y siguió con un corticoide sistémico',
    when: st => st.ver.diabetes === 'oculta' && (has(st, 'pred_oral') || has(st, 'mpa') || has(st, 'pred_alta_larga')) && !has(st, 'paso_inh') && !has(st, 'diabetes'), fx: { ani: -6 }, set: ['diabetes'],
    lines: [{ w: 'rod', x: 'Toma muchísima agua y orina un montón. Bajó de peso aunque come mucho.' }, { w: 'narr', x: 'Este suceso es inventado para el juego. Lo que sí está en Venema y Patterson 2010 es que un corticoide sistémico empeora una diabetes que ya existía.' }] },
  { id: 'e_recaida', after: 'r0', vista: 'escena', cd: 'Se sumaron factores: la causa sin tratar, el corticoide cortado, el broncodilatador solo, el humo, el polvo o el inhalador',
    when: st => recaida(st) && vivo(st), fx: {}, set: ['recaida'],
    lines: [{ w: 'narr', x: 'Pasan unas semanas. Una noche de octubre, Canela vuelve a respirar con la boca abierta. Este suceso es del juego.' }] },
  { id: 'e_estable', after: 'r0', vista: 'escena', cd: 'Canela se mantuvo sin crisis',
    when: st => !recaida(st) && vivo(st), fx: { ani: 5 }, set: ['estable'],
    lines: [{ w: 'narr', x: 'Pasan los meses. Canela duerme al sol de la ventana y no ha vuelto a tener crisis. Este suceso es del juego.' }] },
  { id: 'e_teo', after: 'k1', vista: 'escena', cd: 'Canela recibió teofilina con enrofloxacino',
    when: st => has(st, 'teo_enro'), fx: { ani: -6, per: -3 }, set: ['teo_tox'],
    lines: [{ w: 'rod', x: 'Está temblando y no se queda quieta. Vomitó dos veces.' }, { w: 'narr', x: 'Este suceso es inventado para el juego. Lo que sí está en el Manual MSD es que el enrofloxacino sube los niveles de teofilina.' }] },
  { id: 'e_muere2', after: 'k0', vista: 'escena', cd: 'La salud de Canela cayó a 20 o menos en la recaída',
    when: st => st.ind.ani <= 20 && !has(st, 'muerte'), fx: { con: -4 }, set: ['muerte'],
    lines: [{ w: 'dav', x: 'Esta vez no respondió al tratamiento. Lo siento mucho.' }, { w: 'narr', x: 'Este suceso es del juego.' }] },
  { id: 'e_muere3', after: 'k1', vista: 'escena', cd: 'La salud de Canela cayó a 20 o menos después de la recaída',
    when: st => st.ind.ani <= 20 && !has(st, 'muerte'), fx: { con: -4 }, set: ['muerte'],
    lines: [{ w: 'rod', x: 'Canela murió anoche en la casa. Tuvo otra crisis y no alcanzamos a llegar.' }, { w: 'narr', x: 'Este suceso es del juego.' }] }
];

/* Finales: se revisan en este orden. Los marcados «pronto» pueden ocurrir antes de terminar. */
const ENDINGS = [
  { id: 'colapso', tipo: 'colapso', pronto: true, t: 'Se nos fue de las manos', cd: 'Dos o más de estos indicadores cayeron a 20 o menos: salud de Canela, bienestar, confianza, información clínica, trabajo en equipo y aire de la casa (se revisa después de cada decisión)',
    when: st => ['ani', 'per', 'con', 'sab', 'coo', 'agr'].filter(k => st.ind[k] <= 20).length >= 2,
    x: 'Cada decisión pendiente se sumó a la siguiente. Crisis sin plan, recetas que nadie revisó, una casa llena de humo y una familia que dejó de confiar terminaron decidiendo por todos.' },
  { id: 'murio', tipo: 'triste', pronto: true, t: 'Canela murió', cd: 'Canela murió en una crisis',
    when: st => has(st, 'muerte'),
    x: 'Canela no sobrevivió. Algunas cosas no se podían cambiar: la inflamación de sus bronquios, el invierno y la causa que le tocó. Otras sí: el tiempo hasta llegar a la urgencia, el broncodilatador solo y el corticoide cortado de golpe.' },
  { id: 'sin_volver', tipo: 'abierto', t: 'Rodrigo no volvió', cd: 'Confianza de Rodrigo en 25 o menos',
    when: st => st.ind.con <= 25,
    x: 'Rodrigo no volvió a la clínica. Nadie sabe si Canela sigue con su tratamiento, ni si en la casa sigue habiendo humo.' },
  { id: 'parasito', tipo: 'abierto', t: 'El parásito que nadie buscó', cd: 'Era Aelurostrongylus y nunca se trató',
    when: st => st.ver.causa === 'parasito' && !has(st, 'antiparasit'),
    x: 'Canela recibió tratamiento para el asma, pero la tos venía de un parásito pulmonar que contrajo al cazar en el patio. Un Baermann de heces frescas lo habría mostrado.' },
  { id: 'diabetes', tipo: 'abierto', t: 'Asma y diabetes', cd: 'La diabetes oculta se hizo evidente con el corticoide sistémico',
    when: st => has(st, 'diabetes'),
    x: 'Canela respira mejor, pero ahora tiene diabetes y necesita insulina. Con una glucosa antes del corticoide largo, se habría elegido el inhalado desde el principio.' },
  { id: 'volvio', tipo: 'feliz', t: 'Volvió de la recaída', cd: 'Hubo recaída, se manejó bien y la salud de Canela quedó en 45 o más',
    when: st => has(st, 'recaida') && has(st, 'recaida_bien') && (has(st, 'receta_ok') || has(st, 'revisa_colega')) && st.ind.ani >= 45,
    x: 'Canela recayó, como pasa con el asma. Esta vez el equipo revisó la receta, volvió al corticoide de base y buscó por qué. En dos semanas dormía otra vez en la pieza de Benja.' },
  { id: 'dos', tipo: 'feliz', t: 'Dos que respiran mejor', cd: 'Sin recaída, la causa tratada, sin humo dentro de la casa, salud de Canela en 55 o más y aire de la casa en 55 o más',
    when: st => !has(st, 'recaida') && causaTratada(st) && has(st, 'sin_humo') && st.ind.ani >= 55 && st.ind.agr >= 55,
    x: 'Canela pasó el año sin crisis y con la dosis más baja que la mantiene. Rodrigo fuma afuera, la arena ya no levanta polvo y la estufa no humea. Benja usa menos su inhalador. Lo que se hizo por Canela le sirvió a Benja.' },
  { id: 'controlada', tipo: 'feliz', t: 'Un asma controlada', cd: 'Sin recaída, la causa tratada, salud de Canela en 55 o más y uso racional de fármacos en 55 o más',
    when: st => !has(st, 'recaida') && causaTratada(st) && st.ind.ani >= 55 && st.ind.eco >= 55,
    x: 'Canela pasó el año sin crisis. La casa sigue con algo de humo y polvo, y cada invierno será una prueba. Pero el tratamiento de base, reducido de a poco, la mantiene respirando bien.' },
  { id: 'sin_saber', tipo: 'abierto', t: 'Sin saber qué tenía', cd: 'El equipo nunca supo la causa de la tos',
    when: st => !sabe(st, 'causa'),
    x: 'Canela mejoró a ratos, pero nadie sabe si era asma, un parásito o una infección. Si vuelve a toser, el equipo empezará de cero.' },
  { id: 'abierto', tipo: 'abierto', t: 'Sigue en control', cd: 'Ninguno de los anteriores',
    when: () => true,
    x: 'Hubo aciertos y hubo costos. Canela sigue en casa, con días buenos y días con tos, y lo que no se resolvió esta vez volverá en el próximo invierno.' }
];

/* Reunión clínica: se toma una vez, cuando el equipo presenta el caso */
const MESA_DEC = {
  ask: 'Reunión clínica del equipo: ¿qué acuerdan para los gatos con tos y crisis respiratorias?',
  opts: [
    { t: 'Usar corticoide de base y broncodilatador solo de rescate, nunca un broncodilatador solo', fx: { eco: 6, ani: 2 }, set: ['pauta'], abre: 'Canela no quedará con un broncodilatador solo.' },
    { t: 'Pedir Baermann en todo gato con tos que caza, antes de decir que es asma', fx: { sab: 5, coo: 2 }, set: ['baermann'], abre: 'A Canela se le buscarán larvas en las heces.' },
    { t: 'Hacer un ecocardiograma o una auscultación cuidadosa antes de la terbutalina', fx: { sab: 3, ani: 2 }, set: ['pauta_corazon'], abre: 'El equipo revisará el corazón antes de la terbutalina.' },
    { t: 'Preguntar por el humo, la leña y la arena en cada consulta respiratoria', fx: { agr: 5, con: 2 }, set: ['una_salud'], abre: 'Rodrigo sabrá qué cambiar en la casa.' }
  ]
};

/* Ruta de cargos: en ciertos momentos el jugador asume otro cargo de la clínica. Todo es del juego. */
const INST_PRESION = { ani: -1, per: -1, agr: -1 };
const INST = [
  { id: 'iDir', after: 'a1', date: 'Mayo', rol: 'Director/a médico/a de la clínica', escena: 'sala', hipotetico: true,
    ask: 'En una semana llegan tres gatos con crisis respiratorias de noche. ¿Qué cambias en la clínica?',
    opts: [
      { t: 'Armar un carro de urgencia respiratoria con oxígeno, jaula de oxígeno, terbutalina, dexametasona y una tabla de dosis por kilo', fx: { coo: 6, ani: 3 } },
      { t: 'Pedir que la recepción deje pasar directo a todo gato que respire con la boca abierta', fx: { ani: 3, coo: 3 } },
      { t: 'No cambiar nada y que cada turno lo resuelva', fx: { coo: -4 } },
      { t: 'Exigir radiografía de tórax al llegar', fx: { per: -4, ani: -2 } }] },
  { id: 'iplan', after: 'a2', date: 'Mayo · primeras semanas', rol: 'Médico/a a cargo del seguimiento de Canela', escena: 'hosp', tipo: 'plan', hipotetico: true,
    ask: 'Arma el plan de seguimiento de Canela para las primeras semanas: qué observar, qué exámenes pedir, quién lo hace y cada cuánto.' },
  { id: 'iInt', after: 'm0', date: 'Junio', rol: 'Internista de interconsulta', escena: 'laboratorio', hipotetico: true,
    ask: 'Te piden revisar todos los fármacos de Canela. ¿Qué haces?',
    opts: [
      { t: 'Revisar uno por uno: indicación, dosis por kilo, interacciones, el corazón y la glucosa', fx: { eco: 7, coo: 3 }, set: ['revisa_farmacos'] },
      { t: 'Quitar lo que no tenga evidencia, como la ciproheptadina', fx: st => (has(st, 'cipro') ? { eco: 5 } : { eco: 2 }) },
      { t: 'Sumar un antibiótico por si acaso', fx: { eco: -4 } },
      { t: 'Decir que no es urgente y verlo en un mes', fx: { coo: -4, sab: -2 } }] },
  { id: 'iTel', after: 'm1', date: 'Junio', rol: 'Recepcionista de la clínica', escena: 'consulta', hipotetico: true,
    ask: 'Llama una vecina de Rodrigo: «Mi gata tose de noche. ¿Le puedo dar el inhalador de mi hija?». ¿Qué haces?',
    opts: [
      { t: 'Darle hora pronto y explicarle que, si la gata respira con la boca abierta, venga de inmediato', fx: { ani: 3, coo: 4 } },
      { t: 'Decirle que sí, que es lo mismo', fx: { eco: -5 } },
      { t: 'Darle hora para dentro de un mes', fx: { coo: -3 } },
      { t: 'Explicarle que el inhalador es de su hija y que la gata necesita su propio tratamiento recetado', fx: { eco: 4, con: 2 } }] },
  { id: 'imedidas', after: 'f0', date: 'Fin de año', rol: 'Director/a médico/a, junto al equipo', escena: 'sala', tipo: 'paquete', hipotetico: true,
    ask: 'Arma el plan de la clínica para el próximo año. Elige una medida para los gatos, una para las familias y una para el uso de fármacos.',
    grupos: [
      { k: 'gat', t: 'Los gatos', opts: [
        { t: 'Baermann y radiografía para todo gato con tos crónica, y lavado cuando corresponda', fx: { sab: 5, ani: 2 } },
        { t: 'Controles antes de cada invierno para los gatos con asma', fx: { ani: 4, sab: 2 } },
        { t: 'Corticoide de depósito para todo gato que tose', fx: { eco: -5 } },
        { t: 'Ninguna medida nueva para los gatos', fx: { ani: -3 } }] },
      { k: 'fam', t: 'Las familias', opts: [
        { t: 'Guía de casa sin humo, leña bien usada y arena sin polvo, junto al consultorio', fx: { agr: 6, con: 3 } },
        { t: 'Taller para enseñar el inhalador felino', fx: { per: 3, con: 4 } },
        { t: 'Retar a los tutores que fuman', fx: { con: -5 } },
        { t: 'Ninguna medida nueva para las familias', fx: { con: -3 } }] },
      { k: 'far', t: 'El uso de fármacos', opts: [
        { t: 'Pauta: corticoide de base, broncodilatador solo de rescate y reducir de a poco', fx: { eco: 6, coo: 3 }, set: ['pauta'] },
        { t: 'Revisión de interacciones y dosis por kilo en cada receta respiratoria', fx: { eco: 5, ani: 1 } },
        { t: 'Salbutamol para todo gato que tose', fx: { eco: -5 } },
        { t: 'Ninguna medida nueva para los fármacos', fx: { eco: -3 } }] }] }
];

/* Plan de seguimiento de Canela. Reglas del juego, inspiradas en las fuentes. */
const PLAN = {
  puntos: [['fr', 'Respiración en reposo: frecuencia y si abre la boca', 'a'], ['tos', 'Diario de tos y crisis', 'a'], ['agua', 'Cuánto toma y orina', 'a'], ['peso', 'Peso', 'a'], ['inh', 'Si acepta la mascarilla', 'p']],
  matrices: [['gluc', 'Glucosa y fructosamina', 'a'], ['rx', 'Radiografía de control', 'a'], ['bal', 'Lavado broncoalveolar de control', 'a'], ['hemo', 'Hemograma', 'a'], ['nada', 'Ningún examen: solo observar', 'a']],
  quien: [['tutor', 'Rodrigo, con una hoja de registro', []], ['tens', 'Técnica en enfermería (TENS)', ['gluc', 'hemo']], ['turno', 'Médico/a de la clínica', ['gluc', 'rx', 'bal', 'hemo']], ['interno', 'Interno/a sin supervisión', []]],
  cada: [['una', 'Una sola vez'], ['c24', 'Cada día en casa, y exámenes en el control'], ['c1', 'Cada hora']],
  maxPuntos: 3, maxMatrices: 3
};

/* Lugares del mapa (todos ficticios) y nodo en que aparecen */
const MAPA = { titulo: 'La casa de Canela', sub: 'Una ciudad ficticia del sur', lugares: [['La casa de Rodrigo', 'a0'], ['La urgencia 24 horas', 'a1'], ['El laboratorio', 'a2'], ['La clínica', 'm0'], ['El consultorio de Benja', 'm1'], ['La farmacia', 'k1']], mide: ['baermann', 'vigilancia', 'sabe_causa', 'sin_humo', 'diario', 'control6'] };

const FASES = { 1: 'Fase 1 · La crisis', 2: 'Fase 2 · La mantención', 3: 'Fase 3 · Reducir y vivir con asma' };
const TXT = {
  lead: 'El quinto simulador de Farmacología sigue a Canela, una gata de 5 años, durante un año. Una noche de mayo llega a la urgencia respirando con la boca abierta. Vive en una casa donde Rodrigo fuma, la estufa a leña humea y Benja, de 9 años, también tiene asma. El jugador maneja la crisis con el ABCDE, busca la causa de la tos, elige el tratamiento de base, enseña el inhalador y reduce el corticoide. Si Canela recae, revisa la receta de un colega. En cada partida, el juego sortea la causa (asma, parásito pulmonar o bronquitis con Mycoplasma), si Canela tiene una cardiopatía o una diabetes ocultas, si acepta el inhalador y cómo está el asma de Benja. Las claves: corticoide de base, broncodilatador de rescate, terbutalina solo si el corazón lo permite, reducir de a poco y un aire más limpio para la gata y el niño.',
  vistas: '<b>Mapa:</b> la casa de Rodrigo, la urgencia, el laboratorio, la clínica, el consultorio de Benja y la farmacia. <b>Escena:</b> conversaciones en la urgencia, el laboratorio y la consulta. <b>Pixel:</b> la casa y la consulta.',
  revisar: [
    '<b>Caso docente ficticio:</b> Canela, Rodrigo, Benja, el equipo y los resultados de cada partida son inventados. Ningún dato viene de un paciente real.',
    '<b>Una Salud:</b> el humo de cigarro, la estufa a leña y el polvo de la arena afectan a Canela y a Benja. La OMS (2024), Lin 2018 y Barría 2016 respaldan lo que dice el juego. No se dan cifras de salud infantil que las fuentes no tengan.',
    '<b>La receta para corregir:</b> la deja un colega inventado en la recaída. Se discuten cinco puntos: el salbutamol de un niño como único tratamiento y sin límite; el enrofloxacino «por si acaso» a 10 mg/kg, cuando el capítulo 22 pide no pasar de 5 mg/kg al día; la teofilina junto al enrofloxacino (interacción del Manual MSD); el antitusivo, y cortar la prednisolona de golpe.',
    '<b>Dosis:</b> solo van las de las fuentes leídas: terbutalina, dexametasona, prednisolona, metilprednisolona, teofilina y ciproheptadina (Manual MSD y capítulo 22), fluticasona (Venema 2010 y capítulo 22), fenbendazol y prednisolona para el parásito (CAPC), selamectina (Manual MSD), doxiciclina (ISCAID 2017) y oxígeno (Lee-Fowler 2018).',
    '<b>Bronquitis con Mycoplasma:</b> la tercera causa sorteada es una bronquitis con Mycoplasma en el cultivo del lavado. Se eligió porque el Manual MSD da para ella un tratamiento con fuente (antibiótico solo con cultivo positivo).',
    '<b>La recaída llega o no:</b> depende de si la causa se trató, de si se cortó el corticoide de golpe, del broncodilatador solo, del humo, de la arena y de si Canela acepta el inhalador. Es una regla del juego inspirada en las fuentes, no un cálculo de riesgo real.',
    '<b>Sucesos inventados:</b> la noche en crisis, la taquicardia por terbutalina con el corazón enfermo, la diabetes que aparece, la crisis de Benja, la intoxicación por teofilina y las muertes son del juego. Los mecanismos que hay detrás sí están descritos en las fuentes.',
    '<b>Equilibrio:</b> los valores de cada efecto y los umbrales de los finales son una primera propuesta y se pueden ajustar fácilmente.'
  ]
};

/* ---------- motor VIBRA (copia del motor de los casos de la evaluación 3, adaptada a una clínica) ----------
   Copia del motor de VIBRA: Tromboembolismo felino. Cambios para el juego de asma felina: plan de seguimiento de Canela (respiración, crisis y efectos del corticoide) y la causa que se aclara al juntar Baermann y lavado (revisaCausa). Del juego de complejo respiratorio felino: plan de seguimiento de Tito. Del juego de VIF: empieza en el primer nodo del caso. Del juego de ERC felina: cargo de internista. Cambios del juego del tromboembolismo: cargos de la clínica, nodos que solo aparecen en un camino (solo),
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
  if (typeof revisaCausa === 'function') revisaCausa(st);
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
  if (typeof revisaCausa === 'function') revisaCausa(st);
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

/* Plan de seguimiento de Canela (respiración, crisis y efectos del corticoide): qué observar, qué exámenes, quién y cada cuánto. Reglas del juego. */
function planFx(sel) {
  const P = sel.puntos || [], M = (sel.matrices || []).filter(m => m !== 'nada'), fx = { sab: 0, per: 0, ani: 0, coo: 0, con: 0 }, notas = [];
  fx.sab += 2 * P.length + 2 * M.length; fx.con -= M.length;
  if (P.includes('fr')) { fx.ani += 3; notas.push('Mirar la respiración en reposo en casa ayuda a ver una crisis antes de que Canela llegue con la boca abierta.'); } else notas.push('Sin mirar la respiración en casa, una crisis puede pasar inadvertida hasta que es grave.');
  if (P.includes('tos')) { fx.ani += 2; notas.push('Un diario de tos y crisis muestra si el tratamiento de base alcanza o si hay que ajustarlo.'); }
  if (P.includes('agua')) { fx.ani += 2; notas.push('El corticoide da sed y orina abundantes, y empeora una diabetes que ya existía (Venema 2010): conviene anotarlo.'); }
  if (P.includes('inh')) { fx.per += 3; notas.push('Saber si Canela acepta la mascarilla decide si el inhalado sirve en su casa.'); }
  if (P.includes('peso')) fx.ani += 1;
  if (M.includes('gluc')) { fx.ani += 3; notas.push('La glucosa y la fructosamina antes de un corticoide largo dicen si Canela tiene una diabetes oculta.'); }
  if (M.includes('bal')) { fx.per -= 3; notas.push('Un lavado de control requiere anestesia: tiene sentido antes de bajar mucho la dosis, no cada semana.'); }
  if (M.includes('rx')) notas.push('La radiografía es inespecífica en el asma y puede salir normal (Venema 2010).');
  if (!M.length) { fx.sab -= 4; notas.push('Sin ningún examen, el equipo decide a ciegas sobre los efectos del corticoide.'); }
  const q = (PLAN.quien.find(x => x[0] === sel.quien) || []);
  const fuera = M.filter(m => !(q[2] || []).includes(m));
  if (sel.quien === 'interno') { fx.coo -= 4; fx.sab -= 2; notas.push('Un interno/a sin supervisión no debería quedar solo con el seguimiento de una gata que acaba de salir de una crisis.'); }
  else if (sel.quien === 'tutor') { fx.per += 2; fx.coo += 1; notas.push('Rodrigo puede registrar en casa la respiración, la tos y el agua que toma, pero los exámenes se toman en la clínica.' + (M.length ? ' Hace falta sumar a alguien de la clínica para ' + M.map(m => (PLAN.matrices.find(x => x[0] === m) || [m, m])[1].toLowerCase()).join(', ') + '.' : '')); }
  else if (q.length && M.length && fuera.length === 0) { fx.coo += 3; notas.push('Quien queda a cargo sabe hacer esos exámenes.'); }
  else if (q.length && fuera.length) { fx.coo -= 2; notas.push('Quien queda a cargo no suele hacer ' + fuera.map(m => (PLAN.matrices.find(x => x[0] === m) || [m, m])[1].toLowerCase()).join(', ') + ': conviene sumar a alguien más.'); }
  if (sel.cada === 'una') { fx.sab -= 3; notas.push('Una sola vez no muestra si Canela mejora o empeora.'); }
  else if (sel.cada === 'c1') { fx.per -= 4; fx.coo -= 2; notas.push('Cada hora no tiene sentido en casa y estresa a una gata con asma.'); }
  else notas.push('Una vez al día en casa y exámenes en el control permiten ajustar sin estresar a Canela.');
  Object.keys(fx).forEach(k => { if (!fx[k]) delete fx[k]; });
  return { fx, notas };
}
PLAN.revela = [[s => (s.matrices || []).includes('gluc') && s.cada !== 'una', 'diabetes']];
function decidirPlan(st, sel) {
  const m = instPendiente(st); if (!m || m.tipo !== 'plan') return null;
  const r = planFx(sel); const fx = { ...r.fx }; Object.entries(INST_PRESION).forEach(([k, v]) => { fx[k] = (fx[k] || 0) + v; });
  st.instHechos = (st.instHechos || []).concat(m.id);
  apply(st, fx); st.flags.push('vigilancia');
  (PLAN.revela || []).forEach(([cond, k]) => { if (cond(sel)) { investigar(st, k); r.notas.push('Con este plan el equipo descubre algo de Canela: ' + RESULTADOS[k][st.ver[k]].t + '.'); } });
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
