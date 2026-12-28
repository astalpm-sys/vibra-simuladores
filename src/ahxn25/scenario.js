/* VIBRA: AHXN-25 Maule 2025 — guion y árbol de decisiones, versión 1
   Caso HIPOTÉTICO de docencia: «Brote de influenzavirus AHXN-25 en el Valle del Maule (2025)»,
   con la base de datos del curso (20 predios y 20 semanas). El virus, los predios, las cifras y las
   personas son inventados. Solo son reales los hechos marcados con fuente en SRC (artículos
   científicos y la ley que creó la Región de Ñuble).
   Novedad de este juego: los errores de la base que declararon los informes de los estudiantes
   aparecen en el juego. El jugador puede verlos y corregirlos (o no), y eso cambia el final. */

const CASO = { id: 'ahxn25', titulo: 'VIBRA: AHXN-25 Maule 2025', periodo: '20 semanas de seguimiento (2025, caso hipotético)', hipotetico: true };

const IND = [
  { k: 'per', n: 'Personas', d: 'La salud de quienes trabajan en los predios, sus familias y la comunidad de la comuna.', up: 'Preguntar por la exposición a cerdos y aves, tomar muestras, proteger a los trabajadores, estudiar los contactos y dar licencias pagadas.', dn: 'Tratar solo los síntomas, dejar a los trabajadores sin protección, esconder casos o aislar sin apoyo.' },
  { k: 'ani', n: 'Cerdos y aves de corral', d: 'La salud y el bienestar de los cerdos y las aves en los 20 predios porcinos y mixtos que hay en un radio de 10 km.', up: 'Notificar, tomar muestras, separar las aves de los cerdos, apoyar la bioseguridad y dar a los cerdos agua de bebida separada del canal.', dn: 'Ocultar animales enfermos, dar antibióticos contra un virus, sacrificar sin criterio o dejar de vigilar.' },
  { k: 'eco', n: 'Laguna y aves silvestres', d: 'El estado de la laguna de riego y de las aves acuáticas que viven en ella o pasan por ella. En el mapa se ve en el color de la laguna.', up: 'Mantener un nivel mínimo de agua, monitorear las aves, retirar los cadáveres con protección y no ahuyentar a las aves ni vaciar la laguna.', dn: 'Vaciar la laguna, ahuyentar o dispersar a las aves, regar como si nada o dejar de vigilar.' },
  { k: 'con', n: 'Confianza', d: 'Cuánto cree la comunidad en lo que dicen el equipo y las autoridades, y cuánto les avisa de lo que ve.', up: 'Decir qué se sabe y qué no, reconocer y corregir los errores, y proteger la privacidad de las personas y los predios.', dn: 'Publicar cifras imposibles en la prensa, alarmar, minimizar o exponer a una persona o a un predio.' },
  { k: 'sab', n: 'Calidad de los datos', d: 'Cuánto se puede confiar en los números del caso. Depende de que haya definiciones claras, denominadores, fechas y correcciones registradas. Sube cada vez que detectas un error de la base y lo corriges bien.', up: 'Ver el error, preguntar a quien registró el dato, conservar el original y anotar cada corrección.', dn: 'Pasar el error por alto, borrar lo incómodo, inventar un dato o calcular tasas imposibles.' },
  { k: 'coo', n: 'Coordinación', d: 'Qué tan bien trabajan juntos el SAG, Salud, Medio Ambiente, la DGA, el municipio, los regantes, los productores y la universidad.', up: 'Armar una mesa Una Salud, tener un solo vocero, fijar protocolos con responsables y compartir los datos.', dn: 'Que cada servicio trabaje por su cuenta, guardarse los datos o pasarle el problema a otro.' },
  { k: 'agr', n: 'Economía y riego', d: 'El sustento de los productores porcinos y mixtos, de los regantes y de las familias que trabajan en el valle.', up: 'Apoyar las mejoras de bioseguridad, llegar a acuerdos de riego y dar mensajes claros sobre el consumo de carne.', dn: 'Clausurar sin apoyo, publicar listas de predios, dejar correr rumores sobre la carne de cerdo o dejar las cosechas sin agua.' }
];
const IND_REGLA = 'Cada indicador va de 0 a 100. Cada uno parte en un valor distinto y cambia con tus decisiones y con la presión del brote. No hay puntaje: los indicadores deciden cómo termina tu partida. La situación se escapa de las manos si dos o más de estos indicadores caen a 20 o menos: personas, cerdos y aves de corral, confianza, calidad de los datos, coordinación o economía.';

/* La base de datos del caso docente, tal como se entregó (sin corregir). */
const DATOS = {
  predios: [
    ['P1', 'Porcino', 5.01, 1, 25, 'No', 69, 36, 9, 4], ['P2', 'Mixto', 1.37, 3, 54, 'Sí', 55, 15, 9, 3], ['P3', 'Mixto', 2.55, 1, 27, 'Sí', 87, 48, 2, 17], ['P4', 'Porcino', 3.12, 5, 56, 'No', 21, 9, 5, 2],
    ['P5', 'Porcino', 3.81, 2, 62, 'No', 61, 32, 2, 13], ['P6', 'Porcino', 6.35, 3, 33, 'No', 39, 22, 7, 2], ['P7', 'Porcino', 1.84, 2, 35, 'No', 65, 21, 2, 13], ['P8', 'Mixto', 4.26, 3, 34, 'Sí', 46, 11, 3, 7],
    ['P9', 'Mixto', 4.86, 3, 69, 'Sí', 41, 12, 5, 4], ['P10', 'Mixto', 0.66, 1, 69, 'Sí', 99, 37, 5, 8], ['P11', 'Porcino', 4.98, 5, 69, 'No', 14, 7, 7, 1], ['P12', 'Mixto', 1.61, 4, 54, 'Sí', 31, 17, 8, 2],
    ['P13', 'Mixto', 0.8, 5, 50, 'Sí', 19, 4, 3, 3], ['P14', 'Porcino', 7.61, 4, 38, 'Sí', 20, 8, 4, 3], ['P15', 'Porcino', 7.74, 3, 24, 'Sí', 33, 12, 2, 7], ['P16', 'Porcino', 6.52, 5, 54, 'Sí', 10, 3, 6, 1],
    ['P17', 'Porcino', 2.65, 1, 10, 'No', 83, 21, 2, 17], ['P18', 'Porcino', 1.05, 1, 34, 'Sí', 96, 32, 9, 5], ['P19', 'Porcino', 5.57, 1, 16, 'No', 66, 38, 2, 13], ['P20', 'Porcino', 3.69, 2, 18, 'Sí', 63, 21, 4, 7]
  ],
  colP: ['Predio', 'Tipo', 'Distancia a la laguna (km)', 'Bioseguridad (1 a 5)', 'Densidad de cerdos', 'Contacto con aves silvestres', 'Casos clínicos en cerdos', 'Casos AHXN-25 en cerdos', 'Trabajadores', 'Casos ILI en trabajadores'],
  ambiente: [
    [1, 19.5, 0, 57.5, 300, 4, 0], [2, 20.4, 0, 55, 318, 8, 3], [3, 21.42, 0, 56.3, 336, 6, 1], [4, 21.8, 0, 53.5, 355, 7, 3], [5, 21.96, 0, 51, 373, 9, 4],
    [6, 23.46, 0, 48.9, 392, 11, 5], [7, 23.57, 0, 44.4, 410, 14, 4], [8, 25.03, 0, 43.9, 428, 17, 5], [9, 25.01, 0, 41.6, 447, 19, 8], [10, 26.93, 0, 37.3, 465, 22, 6],
    [11, 26.45, 0, 40, 484, 22, 5], [12, 27.37, 0, 34.9, 502, 27, 9], [13, 28.62, 0, 29.2, 521, 25, 12], [14, 28.28, 0, 30.5, 539, 33, 13], [15, 29.69, 1, 24.9, 557, 31, 11],
    [16, 30.92, 2, 26, 576, 30, 6], [17, 30.14, 2, 24.4, 594, 32, 12], [18, 31.72, 3, 18.1, 613, 37, 18], [19, 32.45, 4, 19.3, 631, 37, 8], [20, 33.39, 5, 15.8, 650, 41, 14]
  ],
  colA: ['Semana', 'Temperatura promedio (°C)', 'Días sobre 30 °C', 'Nivel de agua (%)', 'Aves observadas', 'Aves muertas', 'Aves positivas a AHXN-25']
};

/* Los errores de la base que declararon los informes del curso. Todos se comprobaron contra la base.
   Cada uno se resuelve en el juego con una bandera: _ok (lo viste y lo corregiste bien),
   _mal (lo usaste mal: borraste, inventaste o publicaste una cifra imposible) o _pasa (no lo viste). */
const ERRORES = [
  { id: 'ili', t: 'Más casos ILI que trabajadores', x: 'En 9 de los 20 predios (P3, P5, P7, P8, P10, P15, P17, P19 y P20) hay más casos de síndrome tipo influenza que trabajadores: 132 casos frente a 96 trabajadores. En P3 y P17 hay 17 casos y solo 2 trabajadores en cada uno.', por: 'Si los casos son consultas o episodios repetidos y no personas, no se puede calcular una tasa de ataque. Hay que preguntar qué se contó, sin borrar ni recortar el dato.' },
  { id: 'ilidef', t: 'ILI no es AHXN-25', x: 'Los casos ILI son un síndrome: fiebre, tos y dolor de garganta. No dicen qué virus los causó.', por: 'Sin PCR u otra confirmación, ningún caso ILI es un caso de AHXN-25. Entre agosto y octubre también circulan la influenza estacional y otros virus respiratorios.' },
  { id: 'dens', t: 'La densidad no tiene unidad', x: 'La columna «densidad de cerdos» va de 10 a 69 y no dice si son cerdos por metro cuadrado, por galpón o por hectárea. En 12 predios, los casos clínicos superan la «densidad».', por: 'Una densidad no es el número de cerdos del predio. Si se usa como total, da porcentajes imposibles: en P1 serían 69 casos en «25 cerdos» (276 %).' },
  { id: 'denomP', t: 'Falta cuántos cerdos hay', x: 'La base trae 1.018 casos clínicos y 406 casos AHXN-25 en cerdos, pero no el número de cerdos de cada predio ni cuántos se analizaron.', por: 'Sin denominador no hay prevalencia ni tasa. Dividir 406 por 1.018 (40 %) no es positividad, porque no se sabe a qué cerdos se les tomó muestra.' },
  { id: 'denomA', t: 'Aves positivas sin denominador', x: 'En 20 semanas hay 147 aves positivas y 432 aves muertas, pero no se sabe cuántas aves se analizaron cada semana. En las semanas 16 y 19, los positivos caen sin explicación (6 de 30 muertas y 8 de 37).', por: 'Sin saber cuántas aves se analizaron, no se puede calcular la positividad. La caída puede deberse solo a que se analizaron menos aves.' },
  { id: 'lineal', t: 'Un conteo de aves demasiado perfecto', x: 'Las aves observadas suben de 300 a 650, con 18 o 19 más cada semana y sin un solo salto. Una recta explica el 99,999 % de la serie.', por: 'Los conteos reales de fauna suben y bajan. Una serie así hace dudar de cómo se construyó. Además, las 9.491 observaciones no son 9.491 aves distintas: muchas se cuentan varias veces.' },
  { id: 'agua', t: 'Porcentaje de qué', x: 'El nivel de agua baja de 57,5 % a 15,8 %, pero no se dice cuál es el 100 %.', por: 'Sin saber la superficie o el volumen de referencia, no se sabe cuánto espacio les queda a las aves ni cuántas aves hay por hectárea.' },
  { id: 'escala', t: 'Bioseguridad de 1 a 5, ¿al derecho o al revés?', x: 'La bioseguridad va de 1 a 5, pero no se dice si 1 es la mejor o la peor, ni con qué pauta se puntuó.', por: 'Si se lee al revés, se visitan los predios equivocados. Además, es una escala ordinal: su promedio (2,75) dice poco.' },
  { id: 'conf', t: 'Una variable esconde a otra', x: 'Los predios con más densidad tienen mejor bioseguridad (ρ = +0,51). Los mixtos están más cerca de la laguna (2,3 frente a 4,6 km). Y los predios con contacto con aves tienen menos casos (18,3 frente a 23,3).', por: 'Sin ajustar por bioseguridad, la densidad parece «proteger» y la laguna parece no importar. Es confusión, no protección.' },
  { id: 'tend', t: 'Todo sube con las semanas', x: 'Semana, temperatura y nivel de agua se mueven casi juntos (|ρ| ≥ 0,99). El nivel de agua y las aves muertas tienen ρ = −0,98. Si se usan las diferencias de una semana a otra, baja a −0,19.', por: 'Dos series con la misma tendencia en el tiempo salen muy correlacionadas, aunque una no cause la otra. Hay que presentar la relación como una asociación.' },
  { id: 'cal', t: 'Veinte semanas no caben en tres meses', x: 'El caso dice que el brote fue de agosto a octubre, unas 13 semanas. Pero la base ambiental tiene 20 semanas seguidas, casi 5 meses.', por: 'Sin el calendario real no se sabe qué pasó al mismo tiempo en la laguna, los predios y las personas.' },
  { id: 'vinculo', t: 'Predios sin fechas', x: 'La planilla de predios no tiene fechas: son totales de todo el período. La de ambiente es semanal.', por: 'No se puede unir cada predio con una semana de la laguna. Hacerlo sería inventar una secuencia (falacia ecológica).' },
  { id: 'nuble', t: 'San Ignacio no está en el Maule', x: 'El caso sitúa el brote en San Ignacio, en la Región del Maule. Pero San Ignacio pertenece a la Región de Ñuble desde 2018.', por: 'La región decide qué Seremi, qué oficina del SAG y qué recursos responden. Si se cruzan datos de la región equivocada, los resultados salen equivocados.' },
  { id: 'informe', t: 'Errores en el borrador de un informe', x: 'Un borrador tiene tres errores. Dice que los días sobre 30 °C llegaron a 7 por semana, pero el máximo es 5 (semana 20). Dice que las semanas 18 y 19 tuvieron 4 y 5 días, pero fueron 3 y 4. Y dice que los casos clínicos superan el total de cerdos, que no se conoce.', por: 'Los errores no están solo en la base: también aparecen en los análisis. Antes de firmar un informe, cada cifra se contrasta con los datos.' }
];
const errOk = st => ERRORES.filter(e => has(st, e.id + '_ok')).length;
const errMal = st => ERRORES.filter(e => has(st, e.id + '_mal')).length;

/* Glosario: siglas y términos que aparecen en el juego. */
const GLOSARIO = [
  ['AHXN-25', 'Influenzavirus A, subtipo AHXN-25', 'Virus inventado para este caso docente: no existe. En el caso, su genoma tiene segmentos de origen aviar y porcino.'],
  ['SAG', 'Servicio Agrícola y Ganadero', 'Vela por la salud de los animales y las plantas. Recibe denuncias de animales enfermos, toma muestras y puede ordenar medidas en los predios.'],
  ['Seremi', 'Secretaría Regional Ministerial', 'Representa a un ministerio en la región, por ejemplo Salud o Agricultura.'],
  ['Minsal', 'Ministerio de Salud', 'A cargo de la salud de las personas.'],
  ['MMA', 'Ministerio del Medio Ambiente', 'A cargo de la biodiversidad, los humedales y la calidad del ambiente.'],
  ['DGA', 'Dirección General de Aguas', 'Servicio del Ministerio de Obras Públicas que administra los derechos de agua y fiscaliza las extracciones.'],
  ['MOP', 'Ministerio de Obras Públicas', 'Ministerio del que dependen la DGA y las obras de riego.'],
  ['ISP', 'Instituto de Salud Pública', 'Laboratorio nacional de referencia para la salud de las personas.'],
  ['INDAP', 'Instituto de Desarrollo Agropecuario', 'Apoya a los pequeños productores agrícolas con asesoría y créditos.'],
  ['CESFAM', 'Centro de Salud Familiar', 'Consultorio de atención primaria de la comuna.'],
  ['APS', 'Atención primaria de salud', 'El primer nivel de atención: CESFAM, postas y consultorios.'],
  ['ILI', 'Síndrome tipo influenza', 'Del inglés influenza-like illness: fiebre con tos o dolor de garganta. Es un síndrome, no un diagnóstico: lo pueden causar varios virus.'],
  ['PCR', 'Reacción en cadena de la polimerasa', 'Examen de laboratorio que detecta el material genético de un virus y permite confirmar de cuál se trata.'],
  ['EPP', 'Equipo de protección personal', 'Mascarilla, guantes, antiparras, buzo y botas para quien trabaja con animales enfermos.'],
  ['RAM', 'Resistencia a los antimicrobianos', 'Ocurre cuando las bacterias u otros microbios dejan de responder a los medicamentos. Usar antibióticos sin necesidad, por ejemplo contra un virus, la favorece.'],
  ['Reordenamiento', 'Mezcla de segmentos de dos virus', 'Cuando dos virus influenza infectan la misma célula, pueden intercambiar segmentos. El cerdo puede infectarse con virus de aves y de personas; por eso se le llama «vaso de mezcla».'],
  ['Zoonosis', 'Enfermedad que pasa de animales a personas', 'La influenza A puede pasar entre aves, cerdos y personas.'],
  ['Una Salud', 'Enfoque Una Salud', 'Mirar juntas la salud de las personas, de los animales y del ambiente, porque dependen unas de otras.'],
  ['Bioseguridad', 'Bioseguridad', 'Medidas para que un agente infeccioso no entre ni salga de un predio: control de acceso, cambio de ropa, pediluvios, mallas, agua protegida.'],
  ['Predio mixto', 'Predio con cerdos y aves', 'En el caso, predio que cría cerdos y también aves. Esas aves pueden tener contacto con la laguna.'],
  ['Prevalencia', 'Prevalencia', 'Proporción de una población que tiene una condición en un momento. Necesita un denominador: cuántos animales o personas hay.'],
  ['Tasa de ataque', 'Tasa de ataque', 'Casos nuevos divididos por la población expuesta durante un brote. Si el numerador cuenta consultas y no personas, la tasa puede pasar del 100 %, algo imposible.'],
  ['Denominador', 'Denominador', 'El número de abajo de una proporción: cuántos animales, personas o muestras había. Sin él, un conteo no dice cuán frecuente es algo.'],
  ['Positividad', 'Positividad', 'Muestras positivas divididas por muestras analizadas. No es lo mismo que positivas divididas por muertas.'],
  ['Correlación', 'Correlación', 'Medida de cuánto se mueven juntas dos variables. No dice cuál causa a cuál.'],
  ['ρ', 'Coeficiente de Spearman', 'Correlación por rangos; va de −1 a +1. Se usa con datos ordinales o que no siguen una distribución normal.'],
  ['Tendencia temporal', 'Tendencia temporal', 'Ocurre cuando varias series suben o bajan con el tiempo. Puede producir correlaciones altas entre ellas aunque una no cause la otra.'],
  ['Confusión', 'Variable de confusión', 'Una tercera variable relacionada con la exposición y con el efecto, que cambia o invierte la asociación que se ve.'],
  ['Escala ordinal', 'Escala ordinal', 'Categorías con orden pero sin distancias iguales entre ellas, como una bioseguridad de 1 a 5. Su promedio se interpreta con cuidado.'],
  ['Falacia ecológica', 'Falacia ecológica', 'Concluir algo sobre cada predio o persona a partir de datos agregados de un grupo o de un período.'],
  ['Trazabilidad', 'Trazabilidad de los datos', 'Guardar el dato original, la corrección, quién la hizo, por qué y cuándo.'],
  ['Ñuble', 'Región de Ñuble', 'Región creada por la Ley 21.033, vigente desde septiembre de 2018, con las provincias de Diguillín, Punilla e Itata. San Ignacio es de Diguillín.'],
  ['Temporero', 'Trabajador/a de temporada', 'Persona contratada para una faena agrícola por algunas semanas o meses.'],
  ['Licencia médica', 'Licencia médica', 'Permiso por enfermedad que justifica no trabajar y da derecho a un subsidio.']
];

const START = { per: 70, ani: 60, eco: 55, con: 55, sab: 35, coo: 30, agr: 65 };

const SRC = {
  base: { t: 'Caso docente «Brote de influenzavirus AHXN-25 en el Valle del Maule (2025)» y su base de datos (20 predios y 20 semanas). Actualización disciplinar en Una Salud, Magíster en Una Salud, UST, 2026. Caso hipotético.', u: '' },
  azat: { t: 'Azat C. y col., 2024. Spatio-temporal dynamics and drivers of highly pathogenic avian influenza H5N1 in Chile. Frontiers in Veterinary Science 11:1387040', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11096463' },
  baum: { t: 'Baumberger C. y col., 2025. Exposure practices to animal-origin influenza A virus at the animal-human interface in poultry and swine backyard farms. Zoonoses and Public Health 72(1):42-54', u: 'https://repositorio-az.uc.cl/dspace/items/a4fe9627-1397-45af-adf0-b78c7973e28d/full' },
  pardo: { t: 'Pardo-Roa C. y col., 2025. Cross-species and mammal-to-mammal transmission of clade 2.3.4.4b highly pathogenic avian influenza A/H5N1 with PB2 adaptations. Nature Communications 16:2232', u: 'https://doi.org/10.1038/s41467-025-57338-z' },
  nuble: { t: 'Biblioteca del Congreso Nacional. Creación de la XVI Región de Ñuble (Ley 21.033)', u: 'https://www.bcn.cl/siit/actualidad-territorial/nueva-region-de-nuble' },
  minsal24: { t: 'Minsal, 24-02-2023. Autoridades llaman a evitar contacto con aves silvestres y animales marinos por influenza aviar', u: 'https://www.minsal.cl/autoridades-llaman-a-evitar-contacto-con-aves-silvestres-y-animales-marinos-por-influenza-aviar/' }
};

/* Fichas de apoyo: se abren desde algunas opciones. */
const FICHAS = {
  notocar: { t: 'Si encuentras un ave enferma o muerta', x: 'Mantén la distancia, no la toques, no la muevas y avisa al SAG para que tome las muestras con protección. Salud y el SAG dieron esta recomendación durante la influenza aviar H5N1 en Chile, en 2023, y también vale para este caso.', s: ['minsal24'] },
  denominador: { t: 'Numerador y denominador', x: 'Un conteo (147 aves positivas, 406 cerdos con AHXN-25, 132 casos ILI) es solo el numerador. Para saber cuán frecuente es algo, falta el denominador: cuántas aves se analizaron, cuántos cerdos hay o se muestrearon y cuántas personas trabajan. En la base del caso faltan los tres.', s: ['base'] },
  lineal: { t: 'Cómo se construye un conteo de aves', x: 'Un conteo confiable dice quién contó, desde qué punto, a qué hora, cuánto rato y con qué método. Además, se repite igual cada vez. Los conteos reales suben y bajan con el clima y con el esfuerzo de conteo. Si la serie sube casi lo mismo cada semana, antes de usarla hay que preguntar cómo se hizo. Y sumar los conteos de varias semanas no da el número de aves distintas: las mismas aves se cuentan una y otra vez.', s: ['base'] },
  agua: { t: '¿Porcentaje de qué?', x: 'Un nivel de agua de 15,8 % puede ser poco o mucho según cuál sea el 100 %: el volumen del tranque, la altura de la compuerta o la superficie de la laguna llena. Para entender cuánto se juntan las aves, sirven más la superficie de agua en hectáreas y las aves por hectárea.', s: ['base'] },
  escala: { t: 'Una escala que hay que leer bien', x: 'En la base, los predios con bioseguridad 1 tienen en promedio 35,3 casos AHXN-25 y los de 5 tienen 5,8. Eso es coherente si 5 es la mejor, pero la base no lo dice. Antes de priorizar las visitas, hay que confirmar con quien puntuó el sentido de la escala y la pauta. Y como es una escala ordinal, se describe mejor con medianas y frecuencias que con promedios.', s: ['base'] },
  prevalencia: { t: 'Lo que la base no permite calcular', x: 'Sin el número de cerdos de cada predio, no hay prevalencia. La «densidad» no tiene unidad y no es un total: en 12 predios los casos clínicos superan ese número. Lo honesto es decir qué se puede calcular (cuántos predios tienen casos, cómo se distribuyen) y pedir el dato que falta.', s: ['base'] },
  confusion: { t: 'Cuando una variable esconde a otra', x: 'En la base, los predios más densos tienen mejor bioseguridad (ρ = +0,51). Por eso la densidad parece «proteger» (r = −0,49 con los casos ILI). Y los predios mixtos, que tienen contacto con aves, están más cerca de la laguna (2,3 km frente a 4,6 km). Si se compara sin ajustar por bioseguridad, el resultado engaña. Al ajustar por bioseguridad, la distancia a la laguna vuelve a importar.', s: ['base'] },
  tendencia: { t: 'Asociación en el tiempo no es causa', x: 'Semana, temperatura y nivel de agua se mueven casi juntos (|ρ| ≥ 0,99). Si se correlaciona el nivel de agua con las aves muertas, sale ρ = −0,98. Si se usan los cambios de una semana a la siguiente, baja a −0,19. Gran parte de la asociación se debe a la tendencia compartida. Se puede describir, pero no se puede decir que una variable «explica» la otra.', s: ['base'] },
  ili: { t: 'Casos ILI: personas, consultas o episodios', x: 'En 9 predios hay más casos ILI que trabajadores (132 frente a 96). Hay varias explicaciones posibles: que se contaran consultas y no personas, que un trabajador consultara varias veces, que se sumaran temporeros que no están en la dotación o que haya errores de digitación. Mientras no se sepa, no se calcula la tasa de ataque, no se borran los predios y no se «corrigen» los casos al número de trabajadores. Además, ILI no es AHXN-25: para confirmarlo hace falta PCR.', s: ['base'] },
  nuble: { t: 'San Ignacio y la Región de Ñuble', x: 'La Ley 21.033 creó la Región de Ñuble (publicada el 5-9-2017, vigente desde septiembre de 2018). San Ignacio es una de las comunas de la provincia de Diguillín. El caso la ubica en el Maule. En una emergencia real, la región decide qué Seremi, qué oficina del SAG y qué recursos responden. Como un valle y un canal pueden cruzar el límite, conviene coordinar a ambas regiones.', s: ['nuble'] },
  trazabilidad: { t: 'Corregir sin esconder', x: 'Una buena corrección conserva el dato original, anota el valor corregido, quién lo cambió, por qué y cuándo. Los datos imposibles no se ocultan ni se transforman en ceros. Tampoco se excluyen selectivamente para reforzar una hipótesis. Así otra persona puede revisar el análisis.', s: ['base'] },
  traspatios: { t: 'Lo que se sabe en Chile: traspatios cerca de humedales', x: 'Un estudio en 101 predios de traspatio con aves y cerdos cerca de humedales chilenos (2021-2022) encontró virus influenza A en el 10,1 % de los predios y evidencia de exposición previa en el 43,5 %. De 180 personas entrevistadas, el 86 % participaba con frecuencia en el manejo de los animales. El lavado de manos era común, pero el equipo de protección se usaba poco.', s: ['baum'] },
  drivers: { t: 'Lo que se sabe en Chile: qué favoreció los brotes de H5N1', x: 'Entre diciembre de 2022 y abril de 2023, Chile tuvo 445 brotes de H5N1, con 613 aves silvestres infectadas de 36 especies. Los brotes se asociaron a más riqueza de especies de aves, más huella humana y mayor rango diario de temperatura, entre otras variables. Se trata de influenza aviar H5N1, no de AHXN-25, pero muestra cuánto pesan el ambiente y las personas en un brote.', s: ['azat'] },
  saltos: { t: 'Lo que se sabe en Chile: el virus entre especies', x: 'Un estudio secuenció 177 genomas de H5N1 de Chile. Encontró un cambio de adaptación a mamíferos (PB2 D701N) en el virus de una persona y de nueve mamíferos marinos, y otro cambio (Q591K) en seis. Secuenciar virus de varias especies permite ver si el virus cambia al pasar de una especie a otra.', s: ['pardo'] },
  ram: { t: 'Antibióticos contra un virus', x: 'Los antibióticos actúan contra bacterias, no contra virus como la influenza. Usarlos sin una infección bacteriana confirmada no ayuda a los cerdos y favorece la resistencia a los antimicrobianos, otro problema Una Salud.', s: [] }
};

/* Cifras del caso (tabla de apoyo). Columnas: qué, cifra, cuándo, ojo. */
const METALES = [
  { m: 'Predios en el radio de 10 km', med: '20: 13 porcinos y 7 mixtos; 12 con contacto con aves silvestres', pot: 'Todo el período', rie: 'Sin fechas por predio' },
  { m: 'Casos clínicos y AHXN-25 en cerdos', med: '1.018 clínicos y 406 AHXN-25', pot: 'Todo el período', rie: 'Falta el número de cerdos' },
  { m: 'Trabajadores y casos ILI', med: '96 trabajadores y 132 casos ILI', pot: 'Todo el período', rie: '9 predios con más casos que trabajadores' },
  { m: 'Aves muertas y positivas', med: '432 muertas y 147 positivas', pot: '20 semanas', rie: 'Falta cuántas se analizaron' },
  { m: 'Aves observadas', med: 'De 300 a 650 por semana (9.491 observaciones)', pot: '20 semanas', rie: 'Suben 18 o 19 cada semana' },
  { m: 'Nivel de agua', med: 'De 57,5 % a 15,8 %', pot: 'Semanas 1 a 20', rie: 'Sin referencia del 100 %' },
  { m: 'Temperatura promedio', med: 'De 19,5 a 33,4 °C', pot: 'Semanas 1 a 20', rie: 'Comparte la tendencia con todo' },
  { m: 'Días sobre 30 °C', med: '17 en total: 1, 2, 2, 3, 4 y 5 en las semanas 15 a 20', pot: 'Semanas 15 a 20', rie: 'Ninguno antes de la semana 15' }
];

/* Hechos: los del caso (hipotéticos, de la base) y los reales (con fuente). */
const REAL = {
  cLaguna: { caso: true, date: 'Semana 1', x: 'En la laguna artificial de riego se cuentan 300 aves y 4 aves muertas. El nivel de agua está en 57,5 % y la temperatura promedio de la semana es 19,5 °C.', s: ['base'], fx: {} },
  cPos: { caso: true, date: 'Semanas 2 y 3', x: 'El laboratorio informa aves positivas a un virus influenza A que no calza con ningún subtipo conocido: 3 en la semana 2 y 1 en la semana 3. Lo llaman AHXN-25.', s: ['base'], fx: { eco: -1 } },
  cAgua: { caso: true, date: 'Semana 5', x: 'La laguna baja a 51 %. Se cuentan 373 aves y 9 muertas, y hay 4 aves positivas.', s: ['base'], fx: { eco: -1 } },
  cSem8: { caso: true, date: 'Semana 8', x: 'El nivel de agua está en 43,9 %. Hay 428 aves observadas, 17 muertas y 5 positivas. A menos de 10 km de la laguna hay 20 predios porcinos y mixtos, y el más cercano está a 660 metros.', s: ['base'], fx: { eco: -1 } },
  cPorcino: { caso: true, date: 'Semana 9', x: 'Los predios porcinos y mixtos del entorno empiezan a reportar cerdos con signos respiratorios.', s: ['base'], fx: { ani: -4 } },
  cLab: { caso: true, date: 'Semana 14', x: 'El Laboratorio de Referencia Nacional confirma el nuevo subtipo AHXN-25: su genoma mezcla segmentos de cepas de origen aviar y porcino. Esa semana hay 33 aves muertas y 13 positivas.', s: ['base'], fx: { ani: -3, eco: -1 } },
  cSem15: { caso: true, date: 'Semana 15', x: 'Llega el primer día de la temporada sobre 30 °C. El nivel de agua cae a 24,9 % y hay 31 aves muertas. Los centros de salud ven más consultas por síndrome tipo influenza entre trabajadores agrícolas.', s: ['base'], fx: { per: -4, eco: -1 } },
  cSem18: { caso: true, date: 'Semana 18', x: 'Es la semana con más aves positivas: 18. Hay 3 días sobre 30 °C y el agua está en 18,1 %.', s: ['base'], fx: { eco: -2 } },
  cSem20: { caso: true, date: 'Semana 20', x: 'Última semana del seguimiento: 33,4 °C de promedio, 5 días sobre 30 °C, el agua en 15,8 %, 650 aves observadas y 41 muertas.', s: ['base'], fx: { eco: -2 } },
  rAzat: { date: '2024', x: 'Un estudio analizó la influenza aviar H5N1 en Chile entre diciembre de 2022 y abril de 2023: 445 brotes y 613 aves silvestres infectadas de 36 especies. Asoció los brotes a la riqueza de especies de aves, a la huella humana y a variables de temperatura, entre otras.', s: ['azat'], fx: {} },
  rBaum: { date: '2025', x: 'Un estudio revisó 101 predios de traspatio con aves y cerdos cerca de humedales chilenos. Encontró virus influenza A en el 10,1 % de los predios y exposición previa en el 43,5 %. La mayoría de las personas manejaba a los animales sin equipo de protección.', s: ['baum'], fx: {} },
  rPardo: { date: '2025', x: 'Un estudio secuenció 177 genomas del H5N1 que llegó a Chile. Encontró un cambio de adaptación a mamíferos (PB2 D701N) en el virus de una persona y de nueve mamíferos marinos. Secuenciar varias especies permite ver si el virus cambia al pasar de una a otra.', s: ['pardo'], fx: {} },
  rNuble: { date: '2017-2018', x: 'La Ley 21.033 creó la Región de Ñuble. Se publicó el 5 de septiembre de 2017 y rige desde septiembre de 2018. San Ignacio quedó en la provincia de Diguillín, en Ñuble, y no en otra región.', s: ['nuble'], fx: {} }
};

const PEOPLE = {
  narr: { n: 'Narrador', r: '' },
  tu: { n: 'Tú', r: 'Integrante del equipo (profesión que elige el jugador)' },
  cam: { n: 'Dra. Paula Fuentes', r: 'Médica de familia del CESFAM de la comuna' },
  ign: { n: 'Tomás Reyes', r: 'Ecólogo de humedales, universidad regional' },
  rem: { n: 'Don Remigio', r: 'Presidente de la asociación de regantes del canal' },
  her: { n: 'Don Hernán', r: 'Pequeño productor de un predio mixto (cerdos y aves)' },
  mar: { n: 'Marisol', r: 'Trabaja en los galpones de cerdos de un predio mixto' },
  ivo: { n: 'Ivonne', r: 'Encargada de estadísticas de la Seremi de Salud' },
  and: { n: 'Dr. Andrés Soto', r: 'Virólogo del laboratorio de referencia' },
  vio: { n: 'Violeta', r: 'Periodista de una radio local' }
};

const has = (st, f) => st.flags.includes(f);
const T = (k, filas, pista) => ({ k, filas, pista });

/* Nodos de decisión. vista: mapa (tablero), escena (ilustrada), pixel (recorrido) o planilla (la base de datos).
   sem: semana del seguimiento (para el mapa). fase 1: la laguna · 2: los predios · 3: las personas · 4: el informe */
const NODES = [
  /* ---------- Fase 1 · La laguna (semanas 1 a 8) ---------- */
  { id: 'n0', fase: 1, sem: 1, date: 'Semana 1 del seguimiento', place: 'laguna', vista: 'pixel', real: ['cLaguna'],
    lines: [
      { w: 'rem', x: 'Aparecieron cuatro patos muertos en la orilla. Con esta sequía, la laguna nos da para regar hasta fin de mes nomás.' },
      { w: 'ign', x: 'Cuatro no es mucho, pero ninguno tiene heridas. Hay que saber de qué murieron.' },
      { w: 'rem', x: 'Los chiquillos del canal ya los iban a tirar al pozo de la basura.' }
    ],
    ask: 'Hay cuatro aves acuáticas muertas en la orilla de la laguna de riego. ¿Qué hace el equipo?',
    opts: [
      { t: 'Pedir que nadie las toque, marcar el lugar y avisar al SAG para que tome muestras', fx: { per: 4, eco: 3, sab: 4, coo: 3 }, set: ['aviso_sag'], ficha: 'notocar' },
      { t: 'Juntarlas sin guantes y enterrarlas lejos del agua', fx: { per: -6, eco: 1, con: 2 }, set: ['manipula'] },
      { t: 'Tomar muestras con guantes y mascarilla, y anotar la especie, el lugar y la hora de cada cadáver', fx: { sab: 8, per: -1 }, set: ['registro_cadaver'] },
      { t: 'Esperar: con la sequía siempre mueren algunas', fx: { eco: -4, sab: -4, per: -2 }, set: ['espera0'] },
      { nivel: 'terreno', t: 'Recorrer la orilla con los regantes y explicar qué hacer si aparecen más', fx: { con: 7, per: 4, coo: -1 }, set: ['aviso_sag', 'cercania'] },
      { nivel: 'fisc', t: 'Restringir el acceso a la orilla y levantar un acta', fx: { per: 5, sab: 3, agr: -3, con: -2 }, set: ['aviso_sag', 'cierre_orilla'] },
      { nivel: 'reg', t: 'Convocar esta semana a SAG, Seremi de Salud, Medio Ambiente, DGA y municipio en una mesa Una Salud', fx: { coo: 12, con: 2 }, set: ['aviso_sag', 'mesa'] },
      { nivel: 'nac', t: 'Pedir al ISP y al SAG un protocolo común de muestras para aves, cerdos y personas', fx: { sab: 7, coo: 4 }, set: ['aviso_sag', 'protocolo_muestras'] }
    ] },

  { id: 'n1', fase: 1, sem: 3, date: 'Semana 3', place: 'lab', vista: 'planilla', real: ['cPos'],
    tabla: T('ambiente', [1, 2, 3]),
    lines: [
      { w: 'and', x: 'Tenemos aves positivas a influenza A. El subtipo no calza con nada conocido. Por ahora le decimos AHXN-25.' },
      { w: 'ivo', x: 'Ya armé la planilla semanal: aves observadas, muertas y positivas. La pueden ver arriba.' }
    ],
    ask: 'Hay un virus nuevo en las aves de la laguna. ¿Qué hace el equipo con esta información?',
    opts: [
      { t: 'Avisar ahora a los 20 predios del radio de 10 km y a los centros de salud, aunque falten datos', fx: { per: 5, ani: 5, coo: 4, con: 2 }, set: ['alerta_temprana'] },
      { t: 'Esperar más semanas de datos para no alarmar', fx: { ani: -5, per: -3, sab: 2 }, set: ['espera_alerta'] },
      { t: 'Preguntar al laboratorio cuántas aves analizó cada semana, no solo cuántas dieron positivo', fx: { sab: 8, coo: 1 }, set: ['denomA_ok'], ficha: 'denominador' },
      { t: 'Contar en redes sociales que hay «gripe aviar» en la laguna', fx: { con: -6, agr: -5 }, set: ['alarma'] },
      { mesa: 'mesa', t: 'Llevarlo a la mesa y acordar un solo vocero', fx: { coo: 8, con: 4 }, set: ['vocero'] }
    ] },

  { id: 'n2', fase: 1, sem: 5, date: 'Semana 5', place: 'laguna', vista: 'escena', real: ['cAgua'],
    lines: [
      { w: 'rem', x: 'La asociación necesita el agua para el riego del verano. Si no sacamos agua, se pierden las cosechas.' },
      { w: 'ign', x: 'Cada centímetro que baja junta más aves en menos espacio. Eso significa más contacto entre ellas, y entre ellas y los patos de los predios.' }
    ],
    ask: 'La laguna baja y las aves se juntan en el agua que queda. ¿Qué hace el equipo con la laguna?',
    opts: [
      { t: 'Acordar con los regantes un nivel mínimo y turnos de riego, con apoyo de la DGA', fx: { eco: 6, agr: -3, coo: 5 }, set: ['nivel_minimo'] },
      { t: 'Vaciar la laguna para que las aves se vayan', fx: { eco: -10, ani: -4, agr: 2 }, set: ['vaciar'] },
      { t: 'Ahuyentar a las aves con ruido y cintas', fx: { eco: -5, ani: -3 }, set: ['ahuyentar'] },
      { t: 'Seguir regando como siempre', fx: { agr: 4, eco: -5 }, set: ['riego_normal'] },
      { t: 'Medir la superficie de agua en hectáreas, porque «51 %» no dice de qué', fx: { sab: 6, eco: 1 }, set: ['agua_ok'], ficha: 'agua' },
      { nivel: 'terreno', t: 'Conversar con cada regante y explicar el riesgo, sin imponer nada', fx: { con: 6, agr: 2, eco: 2 } },
      { nivel: 'fisc', t: 'Fiscalizar las extracciones de agua que no tienen derechos', fx: { eco: 5, agr: -4, con: -2 }, set: ['fiscaliza_agua'] },
      { nivel: 'reg', t: 'Escenario hipotético: priorizar el agua para el consumo humano y animal mientras dure el brote', fx: { eco: 4, per: 3, agr: -4 }, set: ['nivel_minimo'] },
      { nivel: 'nac', t: 'Pedir al MOP y al MMA un plan para las lagunas de riego con fauna silvestre', fx: { coo: 5, eco: 3 } }
    ] },

  { id: 'n3', fase: 1, sem: 7, date: 'Semana 7', place: 'laguna', vista: 'planilla',
    tabla: T('ambiente', [1, 2, 3, 4, 5, 6, 7], { col: 4, txt: 'Mira cuánto sube cada semana.' }),
    lines: [
      { w: 'ivo', x: 'Las aves observadas suben y suben: 300, 318, 336, 355, 373, 392, 410.' },
      { w: 'ign', x: 'Mi ayudante cuenta los lunes desde la caseta de la compuerta. Bueno, casi siempre.' }
    ],
    ask: 'Revisas la planilla de conteos de aves. ¿Qué ves?',
    opts: [
      { t: 'La serie sube 18 o 19 aves cada semana, sin un solo salto: revisar cómo se cuenta (quién, dónde y cuánto rato) y anotarlo', fx: { sab: 8, coo: 2 }, set: ['lineal_ok'], ficha: 'lineal' },
      { t: 'Nada raro: que haya más aves cada semana confirma que la sequía las concentra', fx: { sab: -5 }, set: ['lineal_pasa'] },
      { t: 'Sumar los conteos: en siete semanas pasaron por la laguna 2.484 aves distintas', fx: { sab: -6, con: -1 }, set: ['lineal_mal'] },
      { t: 'El error está en la semana 3: hubo 6 aves muertas, menos que en la semana 2. Borrar ese dato', fx: { sab: -6, con: -2 }, set: ['falsa_alarma', 'borra'] }
    ] },

  { id: 'n4', fase: 1, sem: 8, date: 'Semana 8', place: 'laguna', vista: 'mapa', real: ['cSem8', 'rAzat'],
    lines: [
      { w: 'narr', x: 'En el mapa se ven los 20 predios porcinos y mixtos que rodean la laguna. Los más cercanos están a menos de un kilómetro.' },
      { w: 'her', x: 'Mis cerdos toman agua del mismo canal que sale de la laguna. ¿Me va a pasar algo?' }
    ],
    ask: '¿Cómo protege el equipo a los predios cercanos a la laguna?',
    opts: [
      { t: 'Visitar primero los predios más cercanos y los que tienen contacto con aves silvestres, con una pauta escrita de bioseguridad', fx: { ani: 7, sab: 4, con: 3 }, set: ['visitas', 'pauta'] },
      { t: 'Mandar una circular por correo a los 20 predios', fx: { ani: 2, coo: 1 } },
      { t: 'Exigir mallas y cercos en una semana, bajo multa y sin apoyo', fx: { ani: 4, con: -5, agr: -5 }, set: ['multa'] },
      { t: 'Pedir a cada productor que informe sus casos cuando quiera', fx: { ani: -4, sab: -4 }, set: ['autorreporte'] },
      { mesa: 'mesa', t: 'Separar del canal el agua de bebida de los cerdos, con un programa de la mesa y apoyo de INDAP', fx: { ani: 8, agr: 2, coo: 3 }, set: ['agua_separada'] }
    ] },

  /* ---------- Fase 2 · Los predios (semanas 9 a 14) ---------- */
  { id: 'n5', fase: 2, sem: 9, date: 'Semana 9', place: 'porcino', vista: 'pixel', real: ['cPorcino', 'rBaum'],
    lines: [
      { w: 'her', x: 'Tosen, tienen fiebre y no comen. En el otro patio tengo gallinas y patos, y los patos se van a la laguna.' },
      { w: 'cam', x: '¿Y sus trabajadores? ¿Alguno con fiebre?' },
      { w: 'her', x: 'Dos. Pero ahora no les puedo dar licencia: estamos en plena faena.' }
    ],
    ask: 'Un predio mixto a menos de un kilómetro de la laguna tiene cerdos con tos y fiebre. ¿Qué hace el equipo?',
    opts: [
      { t: 'Notificar al SAG, tomar hisopos nasales a los cerdos y aislar el galpón, con protección para quien entra', fx: { ani: 7, sab: 6, per: 3 }, set: ['notifica_cerdos', 'epp'] },
      { t: 'Sacrificar todos los cerdos y aves del predio sin esperar el resultado', fx: { ani: -6, agr: -10, con: -5 }, set: ['sacrificio_todo'] },
      { t: 'No notificar, para que don Hernán no pierda sus ventas', fx: { ani: -8, sab: -6 }, set: ['ocultar'] },
      { t: 'Darles antibióticos a los cerdos y esperar', fx: { ani: -5, sab: -3 }, set: ['antibioticos'], ficha: 'ram' },
      { t: 'Notificar al SAG y, además, separar las aves del predio de los cerdos y de la laguna', fx: { ani: 8, eco: 2, sab: 3 }, set: ['notifica_cerdos', 'separa_aves'], ficha: 'traspatios' }
    ] },

  { id: 'n6', fase: 2, sem: 10, date: 'Semana 10', place: 'sala', vista: 'planilla',
    tabla: T('predios', 'todas', { col: 3, txt: '¿1 es la mejor o la peor?' }),
    lines: [
      { w: 'ivo', x: 'Llegó la base de los 20 predios. La bioseguridad va de 1 a 5.' },
      { w: 'narr', x: 'Nadie dice si 1 es la mejor o la peor, ni con qué pauta se puso el puntaje.' }
    ],
    ask: 'Hay que priorizar las visitas según la bioseguridad. ¿Qué hace el equipo con esa columna?',
    opts: [
      { t: 'Preguntar a quien hizo la pauta qué significan el 1 y el 5 y qué criterios usó, antes de priorizar', fx: { sab: 7, coo: 2, ani: 2 }, set: ['escala_ok'], ficha: 'escala' },
      { t: 'Suponer que 5 es la mejor y visitar primero los predios con 1 y 2 (son 9)', fx: { ani: 4, sab: -2 }, set: ['escala_pasa'] },
      { t: 'Suponer que 1 es la mejor y visitar primero los predios con 4 y 5', fx: { ani: -6, sab: -4 }, set: ['escala_mal'] },
      { t: 'Sacar el promedio (2,75) y decir que la zona «aprueba» en bioseguridad', fx: { sab: -5, con: -2, ani: -2 }, set: ['escala_mal'] }
    ] },

  { id: 'n7', fase: 2, sem: 11, date: 'Semana 11', place: 'sala', vista: 'planilla',
    tabla: T('predios', 'todas', { col: 4, txt: '¿Densidad de qué? Compárala con los casos.' }),
    lines: [
      { w: 'narr', x: 'Llaman de la Seremi de Agricultura: necesitan para mañana el porcentaje de cerdos infectados.' },
      { w: 'ivo', x: 'Tengo casos clínicos, casos AHXN-25 y una columna que dice «densidad». No dice densidad de qué.' }
    ],
    ask: 'Piden la prevalencia en cerdos para mañana. ¿Qué responde el equipo?',
    opts: [
      { t: 'Responder que no se puede calcular: falta el número de cerdos de cada predio y la densidad no tiene unidad (en 12 predios, los casos superan la «densidad»). Pedir esos datos', fx: { sab: 8, con: 3 }, set: ['dens_ok', 'denomP_ok'], ficha: 'prevalencia' },
      { t: 'Dividir los casos AHXN-25 por los casos clínicos: «40 % de positividad» (406 de 1.018)', fx: { sab: -6, con: -1 }, set: ['denomP_mal'] },
      { t: 'Usar la densidad como si fuera el total de cerdos: en P1, 69 casos de 25 cerdos (276 %)', fx: { sab: -8, con: -4 }, set: ['dens_mal', 'cifra_imposible'] },
      { t: 'Suponer 100 cerdos por predio para cumplir el plazo', fx: { sab: -8, con: -3 }, set: ['denomP_mal', 'inventa'] }
    ] },

  { id: 'n8', fase: 2, sem: 12, date: 'Semana 12', place: 'porcino', vista: 'escena',
    lines: [
      { w: 'her', x: 'Me dicen que mi predio tiene la peor bioseguridad. No tengo plata para mallas ni pediluvios.' },
      { w: 'mar', x: 'Y nosotros entramos al galpón con la misma ropa con la que llegamos de la casa.' }
    ],
    ask: 'Un productor pequeño con bioseguridad baja no puede pagar las mejoras. ¿Qué hace el equipo?',
    opts: [
      { t: 'Armar un plan de mejoras con plazos, asistencia técnica y apoyo de INDAP', fx: { ani: 7, agr: 3, con: 4 }, set: ['apoyo_bio'] },
      { t: 'Multar y clausurar el predio hasta que cumpla', fx: { ani: 3, agr: -8, con: -6 }, set: ['multa', 'clausura'] },
      { t: 'Publicar la lista de los predios con peor bioseguridad para presionarlos', fx: { con: -8, agr: -4, ani: 1 }, set: ['lista_publica'] },
      { t: 'Entregar ropa de trabajo, botas y mascarillas, y un lugar para cambiarse antes de entrar', fx: { per: 7, ani: 3 }, set: ['epp'] },
      { nivel: 'terreno', t: 'Armar con don Hernán y Marisol una rutina simple de entrada y salida del galpón', fx: { ani: 5, per: 4, con: 3 } },
      { nivel: 'fisc', t: 'Fiscalizar con una pauta pública y dar un plazo antes de sancionar', fx: { ani: 5, sab: 3, con: 1 }, set: ['pauta'] },
      { nivel: 'reg', t: 'Abrir un fondo regional de bioseguridad para predios pequeños', fx: { ani: 6, agr: 5, coo: 2 }, set: ['apoyo_bio'] },
      { nivel: 'nac', t: 'Proponer una norma mínima de bioseguridad para predios porcinos y mixtos, con apoyo para cumplirla', fx: { ani: 6, coo: 3, agr: -1 }, set: ['apoyo_bio'] }
    ] },

  { id: 'n9', fase: 2, sem: 13, date: 'Semana 13', place: 'sala', vista: 'planilla',
    tabla: T('predios', 'todas'),
    lines: [
      { w: 'narr', x: 'Un asesor trae su análisis, con tres conclusiones. La distancia a la laguna casi no importa (ρ = −0,23). Los predios con contacto con aves tienen menos casos (18,3 frente a 23,3). Y los predios más densos tienen menos trabajadores enfermos (r = −0,49).' },
      { w: 'her', x: 'Entonces la laguna no tiene nada que ver, ¿o no?' }
    ],
    ask: '¿Qué hace el equipo con el análisis del asesor?',
    opts: [
      { t: 'Buscar qué variable confunde: los predios densos tienen mejor bioseguridad (ρ = +0,51) y los mixtos están más cerca de la laguna. Repetir el análisis ajustando por bioseguridad', fx: { sab: 8, coo: 2, eco: 2 }, set: ['conf_ok'], ficha: 'confusion' },
      { t: 'Aceptarlo: la laguna no importa y el contacto con aves protege. Dejar de vigilar la laguna', fx: { eco: -8, ani: -5, sab: -5 }, set: ['conf_mal', 'guardia_laguna'] },
      { t: 'Recomendar más cerdos por galpón, porque la densidad «protege»', fx: { ani: -8, sab: -6 }, set: ['conf_mal', 'densificar'] },
      { t: 'Descartar el análisis sin revisarlo, porque contradice lo que esperábamos', fx: { sab: -3, con: -2 }, set: ['conf_pasa'] }
    ] },

  { id: 'n10', fase: 2, sem: 14, date: 'Semana 14', place: 'lab', vista: 'escena', real: ['cLab', 'rPardo'],
    lines: [
      { w: 'and', x: 'El genoma tiene segmentos de origen aviar y de origen porcino. Es un virus reordenado.' },
      { w: 'cam', x: 'O sea que en algún cerdo se juntaron un virus de aves y uno de cerdos.' }
    ],
    ask: 'El virus mezcla genes de aves y de cerdos. ¿Qué hace el equipo con las secuencias?',
    opts: [
      { t: 'Compartirlas con el ISP, el SAG y las bases internacionales, y secuenciar virus de aves, cerdos y personas', fx: { sab: 10, coo: 4 }, set: ['secuencia'], ficha: 'saltos' },
      { t: 'Guardarlas hasta publicar un artículo', fx: { sab: 2, coo: -6, con: -3 }, set: ['guarda'] },
      { t: 'Anunciar a la prensa una «nueva pandemia»', fx: { con: -10, agr: -8, per: -2 }, set: ['alarma'] },
      { t: 'Secuenciar solo los virus de los cerdos', fx: { sab: 4 }, set: ['secuencia_parcial'] },
      { mesa: 'mesa', t: 'Acordar con el laboratorio un informe semanal para todos los servicios de la mesa', fx: { coo: 8, sab: 4 }, set: ['informe_semanal'] }
    ] },

  /* ---------- Fase 3 · Las personas (semanas 15 a 18) ---------- */
  { id: 'n11', fase: 3, sem: 15, date: 'Semana 15', place: 'cesfam', vista: 'escena', real: ['cSem15'],
    lines: [
      { w: 'cam', x: 'Llegan temporeros con fiebre, tos y dolor de cuerpo. En la ficha dice «síndrome gripal» y nada más.' },
      { w: 'mar', x: 'Yo trabajo en el galpón de los cerdos y tengo fiebre desde el lunes.' }
    ],
    ask: 'Aumentan las consultas por síndrome tipo influenza en trabajadores agrícolas. ¿Qué hace el CESFAM?',
    opts: [
      { t: 'Preguntar a cada consultante si trabaja con cerdos o aves, y tomar muestra para PCR de influenza a quienes digan que sí', fx: { per: 7, sab: 7 }, set: ['pregunta_exposicion'] },
      { t: 'Tratar los síntomas, sin preguntar por el trabajo', fx: { per: -5, sab: -5 }, set: ['sin_sospecha'] },
      { t: 'Aislar a todos los trabajadores agrícolas de la comuna', fx: { per: 2, agr: -8, con: -6 }, set: ['aislamiento_masivo'] },
      { t: 'Registrar a cada persona con un código (sin su nombre), para distinguir quién consultó más de una vez', fx: { sab: 6, con: 2 }, set: ['codigo_persona'] },
      { t: 'Contar solo las consultas, sin distinguir personas', fx: { sab: -3 }, set: ['sin_id'] }
    ] },

  { id: 'n12', fase: 3, sem: 16, date: 'Semana 16', place: 'cesfam', vista: 'planilla',
    tabla: T('predios', 'todas', { col: 9, txt: 'Compara los casos ILI con los trabajadores de cada predio.' }),
    lines: [
      { w: 'ivo', x: 'La Seremi quiere la tasa de ataque en trabajadores para el informe de hoy.' },
      { w: 'narr', if: st => has(st, 'codigo_persona'), x: 'Gracias al código por persona que dejaste en el CESFAM, ya sabes que varias personas consultaron más de una vez.' },
      { w: 'cam', x: 'Y ojo: «ILI» es lo que anotamos cuando alguien llega con fiebre y tos. No es un diagnóstico.' }
    ],
    ask: '¿Qué cifra entrega el equipo sobre los trabajadores?',
    opts: [
      { t: 'No entregar ninguna tasa todavía: en 9 predios hay más casos ILI que trabajadores (132 frente a 96). Pedir a Salud que separe personas, consultas y episodios, y que confirme con PCR, sin borrar el dato original', fx: st => ({ sab: has(st, 'codigo_persona') ? 11 : 9, con: 4 }), set: ['ili_ok', 'ilidef_ok'], ficha: 'ili' },
      { t: 'Entregar la tasa con lo que hay: 132 casos en 96 trabajadores, 137,5 %', fx: { sab: -8, con: -6, per: -2 }, set: ['ili_mal', 'publica_tasa', 'cifra_imposible'] },
      { t: 'Borrar los 9 predios «malos» y calcular con los 11 que quedan', fx: { sab: -6, con: -1 }, set: ['ili_mal', 'borra'] },
      { t: 'Recortar los casos ILI al número de trabajadores de cada predio, para que no pase del 100 %', fx: { sab: -7, con: -3 }, set: ['ili_mal', 'inventa'] },
      { t: 'Informar que hay 132 trabajadores con AHXN-25', fx: { sab: -6, per: -3, con: -5 }, set: ['ilidef_mal', 'alarma'] }
    ] },

  { id: 'n13', fase: 3, sem: 17, date: 'Semana 17', place: 'sala', vista: 'mapa', real: ['rNuble'],
    lines: [
      { w: 'ivo', x: 'La comuna aparece en la planilla de la Seremi del Maule. Pero San Ignacio es de Ñuble desde 2018.' },
      { w: 'narr', x: 'Si el caso es de Ñuble, las muestras, los recursos y las decisiones dependen de otra Seremi y de otra oficina del SAG.' }
    ],
    ask: '¿Cómo resuelve el equipo el error de región?',
    opts: [
      { t: 'Corregir la región en los registros y armar una mesa con las Seremis del Maule y de Ñuble, porque el agua y las aves no respetan límites', fx: { coo: 8, sab: 5 }, set: ['nuble_ok', 'intercomunal'], ficha: 'nuble' },
      { t: 'Dejarlo así: cambiarlo ahora atrasa todo', fx: { sab: -4, coo: -3 }, set: ['nuble_pasa'] },
      { t: 'Pasarle el problema entero a Ñuble y salir del caso', fx: { coo: -8, per: -3, ani: -2 }, set: ['nuble_mal', 'abandona'] },
      { t: 'Corregir la región en silencio, sin avisar a nadie', fx: { sab: 3, coo: -4 }, set: ['nuble_ok', 'sin_aviso'] }
    ] },

  { id: 'n14', fase: 3, sem: 18, date: 'Semana 18', place: 'porcino', vista: 'escena', real: ['cSem18'], hipotetico: true,
    lines: [
      { w: 'mar', x: 'Salí positiva a influenza A. Dicen que están viendo si es el virus de los cerdos.' },
      { w: 'her', x: 'Si se sabe, nadie me va a comprar un cerdo más.' },
      { w: 'cam', x: 'Hay que estudiar a sus compañeros y a su familia.' }
    ],
    ask: 'Escenario hipotético: una trabajadora del predio mixto tiene influenza A y se estudia si es AHXN-25. ¿Qué hace el equipo?',
    opts: [
      { t: 'Estudiar sus contactos, darle licencia médica pagada y proteger a sus compañeros, sin publicar su nombre ni el del predio', fx: { per: 9, con: 5 }, set: ['contactos', 'privacidad'] },
      { t: 'Publicar el nombre del predio para que la gente sepa dónde está el riesgo', fx: { con: -6, agr: -5, per: 1 }, set: ['expone'] },
      { t: 'Esperar el resultado sin hacer nada más', fx: { per: -6 }, set: ['espera_humano'] },
      { t: 'Darle antiviral según indicación médica y vacunar contra la influenza estacional a los trabajadores expuestos', fx: { per: 6, sab: 1 }, set: ['vig_humana'] },
      { mesa: 'mesa', t: 'Acordar un protocolo conjunto: cada predio positivo avisa a Salud, y Salud avisa al SAG de cada caso humano con exposición', fx: { coo: 9, per: 4 }, set: ['protocolo'] }
    ] },

  /* ---------- Fase 4 · El informe (semanas 19 y 20, y después) ---------- */
  { id: 'n15', fase: 4, sem: 19, date: 'Semana 19', place: 'sala', vista: 'planilla',
    tabla: T('ambiente', 'todas', { col: 6, txt: 'Mira las semanas 16 y 19.' }),
    lines: [
      { w: 'narr', x: 'Hay que escribir el informe. Las correlaciones salen altísimas: entre nivel de agua y aves muertas, ρ = −0,98.' },
      { w: 'ign', x: 'Todo sube o baja con las semanas: el calor, la sequía, las aves. ¿Qué está causando qué?' }
    ],
    ask: '¿Cómo presenta el equipo la relación entre la laguna y las aves?',
    opts: [
      { t: 'Mostrar que todo comparte la tendencia del tiempo: con los cambios de una semana a otra, la correlación baja a −0,19. Presentarla como asociación, no como causa', fx: { sab: 9, con: 1 }, set: ['tend_ok'], ficha: 'tendencia' },
      { t: 'Escribir que «el nivel de agua explica el 96 % de las muertes de aves»', fx: { sab: -7, con: -2 }, set: ['tend_mal'] },
      { t: 'Calcular la positividad: 147 positivas de 432 muertas, 34 %', fx: st => has(st, 'denomA_ok') ? { sab: -2 } : { sab: -5 }, set: ['denomA_mal'] },
      { t: 'Mostrar las semanas 16 y 19, donde los positivos caen (6 de 30 y 8 de 37), y pedir al laboratorio cuántas aves analizó cada semana', fx: { sab: 7 }, set: ['denomA_ok'], ficha: 'denominador' }
    ] },

  { id: 'n16', fase: 4, sem: 20, date: 'Semana 20', place: 'sala', vista: 'planilla', real: ['cSem20'],
    tabla: T('ambiente', 'todas', { col: 0, txt: 'Cuenta las semanas. ¿Caben entre agosto y octubre?' }),
    lines: [
      { w: 'ivo', x: 'Veinte semanas. El caso dice «de agosto a octubre». Eso da unas trece semanas.' },
      { w: 'narr', x: 'Y la planilla de los predios no tiene fechas: no se sabe en qué semana enfermó cada predio.' }
    ],
    ask: '¿Qué hace el equipo con el calendario?',
    opts: [
      { t: 'Declarar la diferencia en el informe, pedir las fechas reales y la fecha de inicio de cada predio, y no unir predios con semanas mientras tanto', fx: { sab: 8, con: 2 }, set: ['cal_ok', 'vinculo_ok'] },
      { t: 'Comprimir las 20 semanas para que quepan entre agosto y octubre', fx: { sab: -6 }, set: ['cal_mal', 'inventa'] },
      { t: 'Cortar las semanas 14 a 20 para que calce con octubre', fx: { sab: -8, eco: -2 }, set: ['cal_mal', 'borra'] },
      { t: 'Asignar a cada predio la semana con más aves positivas (la 18) y correlacionar', fx: { sab: -6 }, set: ['vinculo_mal'] }
    ] },

  { id: 'n17', fase: 4, sem: 20, date: 'Semana 20, días después', place: 'sala', vista: 'escena',
    lines: [
      { w: 'narr', x: 'Una consultora entrega el borrador del informe regional.' },
      { w: 'ivo', x: 'Dice: «los días sobre 30 °C oscilaron entre 0 y 7 por semana; las semanas 18 y 19 tuvieron 4 y 5 días; y los casos clínicos superan el total de cerdos de los predios».' }
    ],
    ask: '¿Qué hace el equipo con el borrador?',
    opts: [
      { t: 'Contrastar cada cifra con la base: el máximo fue 5 días (semana 20), las semanas 18 y 19 tuvieron 3 y 4, y el total de cerdos no se conoce. Devolverlo corregido', fx: { sab: 8, con: 3 }, set: ['informe_ok'], ficha: 'trazabilidad' },
      { t: 'Firmarlo así: no hay tiempo', fx: { sab: -6, con: -3 }, set: ['informe_mal'] },
      { t: 'Rehacer el informe desde cero, sin la consultora', fx: { sab: 3, coo: -4, agr: -2 }, set: ['informe_ok', 'rehace'] },
      { t: 'Quitar las cifras dudosas y dejar solo las conclusiones', fx: { sab: -3, con: -2 }, set: ['informe_pasa'] }
    ] },

  { id: 'n18', fase: 4, sem: 20, date: 'Después del seguimiento', place: 'radio', vista: 'escena',
    lines: [
      { w: 'vio', x: '¿Es una nueva pandemia? ¿Se puede comer cerdo? ¿Cuáles son los predios?' }
    ],
    ask: 'La radio local entrevista al equipo. ¿Qué responde?',
    opts: [
      { t: 'Explicar qué se sabe y qué no: es un brote en estudio y no hay contagio sostenido entre personas. Decir qué hacer si hay síntomas y que algunos datos tenían errores que se están corrigiendo', fx: st => ({ con: 7 + Math.min(4, Math.floor(errOk(st) / 3)), per: 3 }), set: ['honesto'] },
      { t: 'Decir: «Todo está bajo control»', fx: { con: -6 }, set: ['minimiza'] },
      { t: 'Dar las cifras que más impactan: los porcentajes de trabajadores y cerdos enfermos', fx: st => has(st, 'cifra_imposible') ? { con: -10, agr: -5 } : { con: -6, agr: -4 }, set: ['alarma'] },
      { t: 'Nombrar los predios con más casos', fx: { con: -6, agr: -6 }, set: ['expone'] }
    ] },

  { id: 'n19', fase: 4, sem: 20, date: 'Cierre del informe', place: 'sala', vista: 'escena',
    lines: [
      { w: 'ivo', x: 'La universidad y otros servicios piden la base de datos para repetir el análisis.' },
      { w: 'narr', if: st => errOk(st) >= 6, x: 'Tienes una lista de los errores que encontraste y de cómo los corregiste.' }
    ],
    ask: '¿Cómo queda la base de datos del caso?',
    opts: [
      { t: 'Compartir la base corregida junto con la original, con un registro de cada cambio (qué, por qué, quién y cuándo) y sin datos que identifiquen a personas ni predios', fx: st => ({ sab: 4 + Math.min(6, errOk(st)), con: 6 }), set: ['base_trazable'], ficha: 'trazabilidad' },
      { t: 'Compartir solo la versión «limpia», sin decir qué se cambió', fx: { sab: -4, con: -5 }, set: ['base_opaca'] },
      { t: 'No compartir nada', fx: { con: -4, sab: -2, coo: -2 }, set: ['base_cerrada'] },
      { t: 'Compartir la original tal cual, con el nombre de cada predio', fx: { con: -6, agr: -4 }, set: ['expone'] }
    ] },

  { id: 'n20', fase: 4, sem: 20, date: 'Un año después', place: 'laguna', vista: 'mapa',
    lines: [
      { w: 'narr', x: 'Vuelve la temporada seca. La laguna empieza a bajar otra vez.' },
      { w: 'ign', x: 'La pregunta es qué dejamos funcionando cuando nadie esté mirando.' }
    ],
    ask: '¿Qué deja funcionando el equipo?',
    opts: [
      { t: 'Montar una vigilancia integrada: un tablero semanal de aves, cerdos y personas, con las mismas definiciones y denominadores', fx: { sab: 8, coo: 5 }, set: ['plataforma'] },
      { t: 'Crear un programa permanente de bioseguridad, con apoyo a los pequeños productores', fx: { ani: 7, agr: 3 }, set: ['apoyo_bio', 'bio_perm'] },
      { t: 'Dejar un plan para la laguna: nivel mínimo y monitoreo de las aves y del agua', fx: { eco: 7, sab: 2 }, set: ['nivel_minimo', 'vig_laguna'] },
      { t: 'Formar un comité Una Salud permanente del Maule y Ñuble', fx: { coo: 9, con: 2 }, set: ['comite_perm'] },
      { t: 'Cerrar el caso y archivarlo', fx: { sab: -6, eco: -4, coo: -3 }, set: ['guardia_baja'] }
    ] }
];

/* Sucesos: se disparan solos según lo que hiciste o dejaste de hacer. Todos son inventados. */
const EVENTS = [
  { id: 'e_canal', after: 'n0', vista: 'pixel', cd: 'Se manipularon las aves muertas sin protección',
    when: st => has(st, 'manipula'), fx: { per: -5, con: -2 }, set: ['contacto_canal'],
    lines: [{ w: 'rem', x: 'Uno de los chiquillos del canal tiene fiebre y los ojos rojos. Fue el que enterró los patos.' }, { w: 'narr', x: 'Este suceso es inventado para el juego.' }] },
  { id: 'e_dispersion', after: 'n2', vista: 'pixel', cd: 'Se vació la laguna o se ahuyentó a las aves',
    when: st => has(st, 'vaciar') || has(st, 'ahuyentar'), fx: { ani: -8, eco: -3 }, set: ['dispersion'],
    lines: [{ w: 'ign', x: 'Las aves no se fueron lejos: se movieron a los tranques y bebederos de los predios. Ahora están junto a los cerdos.' }, { w: 'narr', x: 'Escenario hipotético.' }] },
  { id: 'e_rumor', after: 'n4', vista: 'mapa', cd: 'Confianza bajo 45',
    when: st => st.ind.con < 45, fx: { con: -4, agr: -6 }, set: ['rumor'],
    lines: [{ w: 'narr', x: 'Circula un audio que dice que comer carne de cerdo contagia el virus de la laguna. Las carnicerías de la comuna dejan de vender carne de cerdo.' }] },
  { id: 'e_vecinos', after: 'n5', vista: 'pixel', cd: 'Los cerdos enfermos no se notificaron',
    when: st => has(st, 'ocultar'), fx: { ani: -10, per: -3 }, set: ['foco_vecinos'],
    lines: [{ w: 'narr', x: 'Escenario hipotético: dos predios vecinos tienen cerdos con tos. El SAG llega cuando el virus ya recorrió el canal.' }] },
  { id: 'e_ram', after: 'n5', vista: 'escena', cd: 'Se dieron antibióticos a los cerdos',
    when: st => has(st, 'antibioticos'), fx: { ani: -3, sab: -2 }, set: ['ram'],
    lines: [{ w: 'cam', x: 'Los antibióticos no sirvieron: es un virus. Y ahora tenemos otro problema: la resistencia a los antimicrobianos.' }] },
  { id: 'e_cifra', after: 'n7', vista: 'escena', cd: 'Se entregó una prevalencia calculada con un dato inventado o sin denominador',
    when: st => has(st, 'dens_mal') || has(st, 'denomP_mal'), fx: { con: -7, sab: -2 }, set: ['cifra_prensa'],
    lines: [{ w: 'vio', x: 'La cifra salió en la prensa y la citaron en una sesión del consejo regional. Cuando la corrigieron, ya nadie creyó la nueva.' }, { w: 'narr', x: 'Este suceso es inventado para el juego.' }] },
  { id: 'e_lista', after: 'n8', vista: 'escena', cd: 'Se publicó la lista de predios con peor bioseguridad',
    when: st => has(st, 'lista_publica'), fx: { agr: -6, con: -4, sab: -2 }, set: ['estigma'],
    lines: [{ w: 'her', x: 'Un predio de la lista dejó de vender y despidió a sus trabajadores. Ahora nadie quiere decir que tiene cerdos enfermos.' }] },
  { id: 'e_foco', after: 'n9', vista: 'mapa', cd: 'Se dejó de vigilar la laguna o se recomendó más densidad',
    when: st => has(st, 'guardia_laguna') || has(st, 'densificar'), fx: { ani: -8, eco: -3 }, set: ['foco_cercano'],
    lines: [{ w: 'narr', x: 'Escenario hipotético: aparece un nuevo foco en uno de los predios más cercanos a la laguna.' }] },
  { id: 'e_titular', after: 'n12', vista: 'escena', cd: 'Se publicó una tasa de ataque mayor al 100 %',
    when: st => has(st, 'publica_tasa'), fx: { con: -6, agr: -4 }, set: ['titular'],
    lines: [{ w: 'vio', x: 'Titular de hoy: «137 % de los trabajadores, enfermos». Las redes se ríen y los trabajadores tienen miedo.' }] },
  { id: 'e_cluster', after: 'n14', vista: 'escena', cd: 'En el CESFAM no se preguntó por la exposición y los trabajadores no tenían protección, o se ocultaron los cerdos enfermos',
    when: st => (has(st, 'sin_sospecha') && !has(st, 'epp')) || (has(st, 'ocultar') && !has(st, 'pregunta_exposicion')), fx: { per: -18, con: -6 }, set: ['cluster'],
    lines: [{ w: 'cam', x: 'Tres trabajadores del mismo galpón llegaron con neumonía grave. Uno murió anoche.' }, { w: 'narr', x: 'Escenario hipotético: el virus AHXN-25 no existe y este caso es inventado.' }] },
  { id: 'e_auditoria', after: 'n16', vista: 'escena', cd: 'Se borraron o inventaron datos sin dejar registro',
    when: st => has(st, 'borra') || has(st, 'inventa'), fx: { con: -6, sab: -5 }, set: ['auditoria_mal'],
    lines: [{ w: 'narr', x: 'Una revisora externa nota que faltan registros y que hay valores que no estaban en la base original. Pide repetir todo el análisis.' }] },
  { id: 'e_ficha', after: 'n17', vista: 'escena', cd: 'Se corrigieron bien 6 o más errores de la base',
    when: st => errOk(st) >= 6, fx: { sab: 5, coo: 3 }, set: ['ficha_calidad'],
    lines: [{ w: 'ivo', x: 'La Seremi va a usar la lista de errores que armamos como pauta de revisión para todas sus bases. Algo bueno salió de esto.' }] }
];

/* Finales: se revisan en este orden. El colapso puede ocurrir antes de terminar */
const ENDINGS = [
  { id: 'colapso', tipo: 'colapso', t: 'Se nos fue de las manos', cd: 'Dos o más indicadores en 20 o menos entre personas, cerdos y aves de corral, confianza, calidad de los datos, coordinación y economía (se revisa después de cada decisión)',
    when: st => ['per', 'ani', 'con', 'sab', 'coo', 'agr'].filter(k => st.ind[k] <= 20).length >= 2,
    x: 'Cada problema sin resolver alimentó al siguiente. Los productores dejaron de avisar, los servicios dejaron de hablarse y ya nadie sabía qué número creer.' },
  { id: 'salto', tipo: 'triste', t: 'El salto', cd: 'Hubo casos graves en trabajadores y el indicador de personas quedó en 35 o menos',
    when: st => has(st, 'cluster') && st.ind.per <= 35,
    x: 'Un trabajador murió y el galpón quedó marcado. El virus llegó a las personas porque nadie preguntó a tiempo dónde trabajaban ni les dio con qué protegerse.' },
  { id: 'cifras', tipo: 'triste', t: 'Los números que nadie revisó', cd: 'Cinco o más errores de la base se usaron mal (se borraron, se inventaron o se publicaron) y la confianza quedó en 45 o menos',
    when: st => errMal(st) >= 5 && st.ind.con <= 45,
    x: 'Las cifras imposibles salieron en la prensa y en los informes. Cuando se supo, la comunidad dejó de creer en cualquier número, también en los buenos. La próxima alerta va a llegar a oídos que ya no escuchan.' },
  { id: 'galpones', tipo: 'triste', t: 'El virus se quedó en los galpones', cd: 'Se ocultaron los cerdos enfermos y el indicador de cerdos y aves de corral quedó en 40 o menos',
    when: st => has(st, 'ocultar') && st.ind.ani <= 40,
    x: 'Los productores aprendieron que avisar significaba perderlo todo, así que dejaron de hacerlo. Los cerdos siguieron mezclando virus y nadie estaba mirando.' },
  { id: 'tarde', tipo: 'triste', t: 'Los datos llegaron tarde', cd: 'Calidad de los datos en 70 o más, con personas o con cerdos y aves de corral en 35 o menos',
    when: st => st.ind.sab >= 70 && (st.ind.ani <= 35 || st.ind.per <= 35),
    x: 'El equipo dejó la base más limpia de la región. Pero mientras se corregían las planillas, los cerdos y las personas siguieron expuestos.' },
  { id: 'riego', tipo: 'triste', t: 'Riego sin laguna', cd: 'Economía y riego en 55 o más, con laguna y aves silvestres en 30 o menos',
    when: st => st.ind.agr >= 55 && st.ind.eco <= 30,
    x: 'Las cosechas se salvaron y los predios siguieron vendiendo. La laguna quedó casi seca y sin aves, y ya nadie las cuenta.' },
  { id: 'borrado', tipo: 'abierto', t: 'Borramos lo incómodo', cd: 'Se borraron o inventaron datos y la confianza quedó en 50 o menos',
    when: st => (has(st, 'borra') || has(st, 'inventa')) && st.ind.con <= 50,
    x: 'Los gráficos quedaron bonitos y las cifras calzaban. Pero lo que se borró era justo lo que había que entender, y ahora nadie puede repetir el análisis.' },
  { id: 'desconfianza', tipo: 'abierto', t: 'Nadie nos cree', cd: 'Confianza en 25 o menos',
    when: st => st.ind.con <= 25,
    x: 'El equipo acertó en muchas cosas, pero la comunidad dejó de escucharlo.' },
  { id: 'mitad', tipo: 'abierto', t: 'Una salud a medias', cd: 'Entre personas, cerdos y aves de corral, y laguna y aves silvestres, un indicador en 70 o más y otro en 40 o menos',
    when: st => { const v = ['per', 'ani', 'eco'].map(k => st.ind[k]); return v.some(x => x >= 70) && v.some(x => x <= 40); },
    x: 'El equipo cuidó muy bien una parte del problema y descuidó otra. En este valle, la laguna, los galpones y las personas son el mismo problema.' },
  { id: 'limpios', tipo: 'feliz', t: 'Datos que se pueden creer', cd: 'Ocho o más errores de la base bien corregidos, con calidad de los datos en 65 o más, confianza en 55 o más, personas en 50 o más y cerdos y aves de corral en 45 o más',
    when: st => errOk(st) >= 8 && st.ind.sab >= 65 && st.ind.con >= 55 && st.ind.per >= 50 && st.ind.ani >= 45,
    x: 'El equipo no se quedó con la primera cifra. Encontró los errores, preguntó, corrigió sin esconder y actuó a tiempo. Ahora la región tiene una base que otros pueden revisar, y la comunidad sabe que, cuando el equipo da un número, es de verdad.' },
  { id: 'preparados', tipo: 'feliz', t: 'Preparados para la próxima temporada seca', cd: 'Personas y confianza en 55 o más, coordinación en 55 o más, laguna y aves silvestres en 45 o más, y quedaron funcionando dos o más de: comité permanente, plataforma de datos, apoyo en bioseguridad, nivel mínimo de la laguna o protocolo SAG y Salud',
    when: st => st.ind.per >= 55 && st.ind.con >= 55 && st.ind.coo >= 55 && st.ind.eco >= 45 && ['comite_perm', 'plataforma', 'apoyo_bio', 'nivel_minimo', 'protocolo'].filter(f => has(st, f)).length >= 2,
    x: 'La laguna va a volver a bajar. Pero ahora don Remigio sabe hasta dónde puede regar, don Hernán tiene su galpón protegido y el aviso de un CESFAM llega el mismo día al SAG.' },
  { id: 'valle', tipo: 'feliz', t: 'El valle resiste', cd: 'Personas, cerdos y aves de corral y laguna y aves silvestres en 50 o más, y confianza en 45 o más',
    when: st => ['per', 'ani', 'eco'].every(k => st.ind[k] >= 50) && st.ind.con >= 45,
    x: 'Hubo pérdidas que no se pueden deshacer, pero la laguna, los predios y las personas salieron adelante juntos.' },
  { id: 'abierto', tipo: 'abierto', t: 'Vuelve la temporada seca', cd: 'Ninguno de los anteriores',
    when: () => true,
    x: 'Hubo aciertos y hubo costos. La laguna vuelve a bajar, las aves vuelven a juntarse y lo que no se resolvió esta vez va a volver.' }
];

/* ---------- motor (mismo motor que VIBRA: Mapocho) ---------- */
function clamp(v) { return Math.max(0, Math.min(100, v)); }
function apply(st, fx) { for (const k in fx) st.ind[k] = clamp(st.ind[k] + fx[k]); }
/* Economía: regla del juego según lo que hace cada opción, cuando la opción no la fija. */
const AGR_SET = { rumor: -3, miedo: -3 };
function agrDe(o) { return (o.set || []).reduce((a, f) => a + (AGR_SET[f] || 0), 0); }
function fxOf(o, st) { const b = typeof o.fx === 'function' ? o.fx(st) : (o.fx || {}); if (b.agr !== undefined) return b; const a = agrDe(o); return a ? { ...b, agr: a } : b; }
const NIVELES = { terreno: 'Terreno', fisc: 'Fiscalización', reg: 'Regional', nac: 'Nacional' };
const visibles = (n, st) => n.opts.map((o, i) => ({ o, i })).filter(x => (!x.o.nivel || x.o.nivel === st.nivel) && (!x.o.mesa || has(st, x.o.mesa)));
const ROTACION = { 1: 'terreno', 2: 'fisc', 3: 'reg', 4: 'nac' };
function newState(nivel, modo) { return { ind: { ...START }, flags: [], node: 'n0', path: [], seen: [], end: null, nivel: nivel || 'terreno', modo: modo || 'facil' }; }

function enterNode(st) {
  const n = NODES.find(x => x.id === st.node);
  if (st.modo && st.modo !== 'facil') st.nivel = ROTACION[n.fase];
  (n.real || []).forEach(r => apply(st, REAL[r].fx));
  if (n.entry) apply(st, n.entry(st));
  (n.setOnEntry || []).forEach(f => st.flags.push(f));
}

function endCheck(st, final) {
  const order = final ? ENDINGS : ENDINGS.filter(e => e.id === 'colapso');
  const e = order.find(e => e.when(st));
  return e ? e.id : null;
}

function choose(st, i) { const n = NODES.find(x => x.id === st.node); return chooseOpt(st, n.opts[i]); }
const SIN_DECIDIR = { t: 'Se acabó el tiempo: el equipo no alcanzó a decidir', fx: { con: -5, coo: -5 }, set: ['sin_decidir'], tiempo: true };
function noDecidir(st) { return chooseOpt(st, SIN_DECIDIR); }


/* Primera sesión de la mesa Una Salud (decisión del juego, hipotética). */
const MESA_DEC = {
  ask: 'La mesa Una Salud se reúne por primera vez. ¿Qué prioriza en su plan de trabajo?',
  opts: [
    { t: 'Los trabajadores primero: protección, pregunta por la exposición en el CESFAM y licencias pagadas', fx: { per: 6, coo: 3 }, set: ['mesa_personas', 'epp'], abre: 'Cuando lleguen los temporeros con fiebre, el CESFAM ya sabrá qué preguntar.' },
    { t: 'Los datos primero: las mismas definiciones y denominadores para aves, cerdos y personas', fx: { sab: 10 }, set: ['mesa_datos'], abre: 'Cada vez que revises una planilla, la mesa te pedirá el dato que falta.' },
    { t: 'Los predios primero: visitas de bioseguridad con apoyo para los pequeños productores', fx: { ani: 6, agr: 3, con: 3 }, set: ['mesa_predios', 'apoyo_bio'], abre: 'Don Hernán tendrá a quién llamar cuando sus cerdos empiecen a toser.' },
    { t: 'La laguna primero: nivel mínimo de agua, retiro seguro de cadáveres y conteo de aves con método', fx: { eco: 8, sab: 2 }, set: ['mesa_laguna', 'nivel_minimo'], abre: 'Los regantes y la DGA tendrán un acuerdo antes del verano.' }
  ]
};
const mesaPendiente = st => !st.end && has(st, 'mesa') && !st.mesaHecha;
function decidirMesa(st, i) {
  const o = MESA_DEC.opts[i]; st.mesaHecha = true;
  apply(st, o.fx); (o.set || []).forEach(f => st.flags.push(f));
  const prev = st.path.filter(p => !p.ev).slice(-1)[0];
  st.path.push({ node: 'mesa', date: prev ? prev.date : '', ask: MESA_DEC.ask, a: o.t, mesaDec: true, cargo: st.nivel });
  return o;
}

/* Ruta institucional: momentos en que el jugador asume un cargo, en orden del caso.
   Todo es hipotético: el caso, los cargos que deciden y los efectos son del juego. */
const INST = [
  { id: 'iSAG', after: 'n0', date: 'Semana 1', rol: 'Médico/a veterinario/a del SAG de la oficina de la provincia', escena: 'aviso',
    ask: 'Llega una denuncia: aves acuáticas muertas en una laguna de riego, rodeada de predios con cerdos y aves. ¿Qué haces?',
    opts: [
      { t: 'Ir con protección personal, tomar muestras y mandarlas al laboratorio con prioridad', fx: { sab: 8, coo: 3 } },
      { t: 'Esperar más denuncias antes de ir', fx: { sab: -6, eco: -4 } },
      { t: 'Avisar también a Salud y a los predios vecinos, aunque falte el resultado', fx: { coo: 8, per: 3, ani: 3 }, set: ['aviso_sag', 'alerta_temprana'] },
      { t: 'Pedir a los regantes que traigan un ave muerta a la oficina', fx: { per: -6, sab: 3 }, set: ['manipula'] }] },
  { id: 'iDGA', after: 'n2', date: 'Semana 5', rol: 'Director/a regional de la DGA', escena: 'terreno',
    ask: 'Los regantes piden seguir sacando agua y la mesa pide un nivel mínimo. ¿Qué decides?',
    opts: [
      { t: 'Acordar turnos de riego con los regantes y fijar un nivel mínimo, medido cada semana en la compuerta', fx: { eco: 6, agr: -2, coo: 5 }, set: ['nivel_minimo'] },
      { t: 'Dejar el riego como está: los derechos de agua son de los regantes', fx: { agr: 4, eco: -6 } },
      { t: 'Medir el volumen y la superficie de la laguna para saber qué significa cada porcentaje', fx: { sab: 7, eco: 2 }, set: ['agua_ok'] },
      { t: 'Cerrar la compuerta sin avisar', fx: { eco: 5, agr: -8, con: -6 } }] },
  { id: 'iplan', after: 'n4', date: 'Semana 8', rol: 'Coordinador/a de vigilancia de la mesa Una Salud', escena: 'terreno', tipo: 'plan',
    ask: 'Tienes tres equipos por un mes. Arma el plan de vigilancia: dónde, qué, quién y cada cuánto.' },
  { id: 'iSeremiAg', after: 'n7', date: 'Semana 11', rol: 'Seremi de Agricultura', escena: 'prensa',
    ask: 'Conferencia de prensa: preguntan cuántos cerdos están infectados y si se puede comer carne de cerdo. ¿Qué dices?',
    opts: [
      { t: 'Decir cuántos predios tienen casos, que aún no se sabe qué proporción de cerdos está infectada y qué se hace para averiguarlo', fx: { con: 8, sab: 3 } },
      { t: 'Dar un porcentaje, el que sea, para que no parezca que no sabemos', fx: { con: -5, sab: -6 }, set: ['denomP_mal'] },
      { t: 'Decir que la carne de cerdo cocida y de origen controlado se puede comer, y que se refuerza la inspección', fx: { agr: 6, con: 4 } },
      { t: 'No dar conferencia y mandar un comunicado', fx: { con: -4 } }] },
  { id: 'iEpi', after: 'n12', date: 'Semana 16', rol: 'Encargado/a de epidemiología de la Seremi de Salud', escena: 'sala',
    ask: 'Tienes que dejar una definición de caso para los CESFAM de la comuna. ¿Cuál dejas?',
    opts: [
      { t: 'Caso sospechoso: ILI con contacto con cerdos o aves en los últimos 10 días. Caso confirmado: con PCR positiva. Contar personas, no consultas', fx: { sab: 9, per: 4 }, set: ['definicion_caso'] },
      { t: 'Contar todo ILI de la comuna como caso de AHXN-25', fx: { sab: -6, con: -4 }, set: ['ilidef_mal'] },
      { t: 'Seguir con lo que hay: cada consulta suma un caso', fx: { sab: -4 } },
      { t: 'Esperar a que el ministerio mande una definición', fx: { per: -4, coo: -3 } }] },
  { id: 'iMinsal', after: 'n14', date: 'Semana 18', rol: 'Ministro/a de Salud', escena: 'prensa',
    ask: 'Escenario hipotético: el país pregunta si hay contagio a personas. ¿Qué informas?',
    opts: [
      { t: 'Explicar qué se sabe y qué no: hay un caso en estudio y no hay contagio sostenido entre personas. Decir qué hacer si hay síntomas tras el contacto con cerdos o aves', fx: { con: 10, per: 3 } },
      { t: 'Decir que no hay ningún riesgo', fx: { con: -6, per: -3 } },
      { t: 'Dar el nombre del predio de la trabajadora', fx: { con: -6, agr: -4 }, set: ['expone'] },
      { t: 'Dar recomendaciones concretas a los trabajadores: protección, vacuna estacional y consulta precoz', fx: { per: 6, con: 6 }, set: ['vig_humana'] }] },
  { id: 'imedidas', after: 'n17', date: 'Semana 20', rol: 'Ministro/a de Salud, junto a Agricultura y Medio Ambiente', escena: 'sala', tipo: 'paquete',
    ask: 'Escenario hipotético: arma el paquete de medidas Una Salud para el próximo año. Elige una medida para las personas, una para los animales y una para el ambiente.',
    grupos: [
      { k: 'hum', t: 'Salud de las personas', opts: [
        { t: 'Vigilancia de ILI con pregunta por exposición laboral y PCR en todos los CESFAM rurales', fx: { per: 6, sab: 3 } },
        { t: 'Protección, capacitación y vacuna estacional para trabajadores de predios', fx: { per: 5, coo: 2 } },
        { t: 'Prohibir que los temporeros trabajen en predios con casos', fx: { per: 2, agr: -6, con: -3 } },
        { t: 'Mantener solo lo que ya existe', fx: { per: -2 } }] },
      { k: 'ani', t: 'Salud de los animales', opts: [
        { t: 'Programa de bioseguridad con apoyo para predios pequeños y una pauta pública', fx: { ani: 6, agr: 4 } },
        { t: 'Muestreo periódico de cerdos en predios cercanos a cuerpos de agua', fx: { ani: 4, sab: 4 } },
        { t: 'Multas más altas a quien no cumpla', fx: { ani: 3, con: -4 } },
        { t: 'Ninguna medida nueva para animales', fx: { ani: -4 } }] },
      { k: 'amb', t: 'Salud del ambiente', opts: [
        { t: 'Nivel mínimo en lagunas de riego con fauna y monitoreo de aves con método', fx: { eco: 6, sab: 2 } },
        { t: 'Proteger humedales y franjas de vegetación entre las lagunas y los predios', fx: { eco: 5, ani: 2 } },
        { t: 'Secuenciar virus de aves silvestres cada temporada', fx: { sab: 5, eco: 2 } },
        { t: 'Esperar a que llueva', fx: { eco: -5 } }] }] },
  { id: 'iDatos', after: 'n19', date: 'Cierre del informe', rol: 'Jefe/a de estadísticas del Ministerio de Salud', escena: 'sala',
    ask: 'Después de este caso te piden una regla para todas las bases de datos de brotes. ¿Cuál?',
    opts: [
      { t: 'Toda base debe traer un diccionario: definición, unidad, escala y denominador de cada variable, con fechas', fx: { sab: 8, coo: 3 }, set: ['diccionario'] },
      { t: 'Toda corrección debe quedar registrada con el dato original, el motivo, quién y cuándo', fx: { sab: 7, con: 4 }, set: ['registro_cambios'] },
      { t: 'Toda base con errores se descarta', fx: { sab: -5, coo: -2 } },
      { t: 'Ninguna regla nueva: cada servicio sabe lo suyo', fx: { sab: -3, coo: -3 } }] }
];
const INST_PESO = 0.5;
const INST_PRESION = { per: -1, ani: -1, eco: -1, agr: -1 };
const instFx = o => Object.fromEntries(Object.entries(o.fx).map(([k, v]) => [k, Math.round(v * INST_PESO)]).filter(([, v]) => v !== 0));
const instPendiente = st => st.end ? null : INST.find(x => x.after === st.prevNode && !(st.instHechos || []).includes(x.id)) || null;
function decidirInst(st, i) {
  const m = instPendiente(st); if (!m) return null; const o = m.opts[i];
  st.instHechos = (st.instHechos || []).concat(m.id);
  const fx = { ...instFx(o) }; Object.entries(INST_PRESION).forEach(([k, v]) => { fx[k] = (fx[k] || 0) + v; });
  apply(st, fx); (o.set || []).forEach(f => st.flags.push(f));
  st.path.push({ node: m.id, inst: true, date: m.date, rol: m.rol, ask: m.ask, a: o.t, cargo: st.nivel });
  st.end = endCheck(st, false);
  return { m, o, fx };
}

/* Plan de vigilancia: el jugador elige dónde, qué, quién y cada cuánto. Reglas del juego, no datos reales. */
const PLAN = {
  puntos: [['laguna', 'La laguna'], ['canal', 'El canal de riego'], ['porcinos', 'Predios porcinos'], ['mixtos', 'Predios mixtos'], ['cesfam', 'CESFAM y hospital'], ['traspatios', 'Traspatios de la comuna']],
  matrices: [['aves_sil', 'Aves silvestres (hisopos y cadáveres)'], ['cerdos', 'Cerdos (hisopos nasales)'], ['aves_corral', 'Aves de corral'], ['trabajadores', 'Trabajadores con síntomas'], ['agua', 'Agua de la laguna y del canal'], ['secuencia', 'Secuenciación del virus']],
  quien: [['sag', 'SAG'], ['salud', 'Seremi de Salud'], ['isp', 'ISP'], ['univ', 'Universidad'], ['dga', 'DGA'], ['productores', 'Los propios productores']],
  cada: [['una', 'Una sola vez'], ['semanal', 'Una vez por semana'], ['diaria', 'Todos los días']],
  maxPuntos: 3, maxMatrices: 3
};
function planFx(sel) {
  const P = sel.puntos || [], M = sel.matrices || [], fx = { sab: 0, eco: 0, ani: 0, per: 0, con: 0, coo: 0 }, notas = [];
  fx.sab += 2 * P.length + 2 * M.length;
  const agua = P.some(p => ['laguna', 'canal'].includes(p)), predios = P.some(p => ['porcinos', 'mixtos', 'traspatios'].includes(p)), gente = P.includes('cesfam');
  if (agua && predios) { fx.eco += 2; fx.ani += 2; notas.push('Miras la laguna y los predios a la vez: puedes ver si el virus pasa de las aves silvestres a los cerdos.'); }
  else notas.push('Si no miras la laguna y los predios a la vez, no ves cómo pasa el virus de las aves a los cerdos.');
  if (P.includes('mixtos')) { fx.ani += 2; notas.push('En los predios mixtos, con cerdos y aves, es donde más se pueden mezclar los virus.'); }
  const hum = M.includes('trabajadores'), anim = M.some(m => ['cerdos', 'aves_corral'].includes(m)), amb = M.some(m => ['aves_sil', 'agua'].includes(m));
  if (hum) fx.per += 3; if (anim) fx.ani += 2; if (amb) fx.eco += 2;
  if (hum && anim && amb) { fx.sab += 4; fx.coo += 3; notas.push('Cubres personas, animales y ambiente: un plan Una Salud.'); }
  else notas.push('El plan deja fuera ' + [!hum && 'a las personas', !anim && 'a los cerdos y aves de corral', !amb && 'a la laguna y las aves silvestres'].filter(Boolean).join(' y ') + '.');
  if (M.includes('secuencia')) { fx.sab += 3; notas.push('Secuenciar permite ver qué segmentos vienen de aves y cuáles de cerdos.'); }
  if (hum && !gente) { fx.sab -= 2; notas.push('Para vigilar a los trabajadores, conviene incluir el CESFAM como punto.'); }
  const q = sel.quien;
  if (q === 'productores') { fx.con -= 5; notas.push('Que midan solo los productores resta confianza y puede esconder casos.'); }
  else if (q === 'univ') { fx.con += 3; notas.push('Una universidad da independencia y capacidad de análisis.'); }
  const afin = { sag: ['aves_sil', 'cerdos', 'aves_corral'], salud: ['trabajadores'], isp: ['trabajadores', 'secuencia'], univ: ['aves_sil', 'agua', 'secuencia'], dga: ['agua'], productores: ['cerdos', 'aves_corral'] }[q] || [];
  const fuera = M.filter(m => !afin.includes(m));
  if (q && q !== 'productores' && fuera.length === 0) { fx.coo += 3; notas.push('El organismo elegido es el que sabe medir eso.'); }
  else if (q) { fx.coo -= 2; notas.push('El organismo elegido no suele medir ' + fuera.map(m => (PLAN.matrices.find(x => x[0] === m) || [m, m])[1].toLowerCase()).join(', ') + ': conviene sumar a otro.'); }
  if (sel.cada === 'una') { fx.sab -= 3; notas.push('Una sola ronda no muestra si el brote sube o baja.'); }
  else if (sel.cada === 'diaria') { fx.sab += 3; fx.coo -= 2; notas.push('Muestrear todos los días da una buena serie, pero agota a los equipos.'); }
  Object.keys(fx).forEach(k => { if (!fx[k]) delete fx[k]; });
  return { fx, notas };
}
function decidirPlan(st, sel) {
  const m = instPendiente(st); if (!m || m.tipo !== 'plan') return null;
  const r = planFx(sel); const fx = { ...r.fx }; Object.entries(INST_PRESION).forEach(([k, v]) => { fx[k] = (fx[k] || 0) + v; });
  st.instHechos = (st.instHechos || []).concat(m.id);
  apply(st, fx); st.flags.push('vigilancia'); if ((sel.matrices || []).includes('secuencia')) st.flags.push('secuencia'); if ((sel.matrices || []).some(x => x === 'trabajadores')) st.flags.push('vig_humana');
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
  if (activas === 3) { add({ coo: 3, con: 2 }); notas.push('Cubres las tres áreas a la vez: el paquete se coordina mejor (coordinación +3, confianza +2).'); }
  else notas.push('Una de las tres quedó sin medida: el paquete pierde fuerza.');
  Object.keys(fx).forEach(k => { fx[k] = Math.round(fx[k] * 0.8); if (!fx[k]) delete fx[k]; });
  add(INST_PRESION);
  st.instHechos = (st.instHechos || []).concat(m.id);
  apply(st, fx);
  const txt = m.grupos.map((g, i) => g.t + ': ' + elegidas[i].t).join('. ') + '.';
  st.path.push({ node: m.id, inst: true, date: m.date, rol: m.rol, ask: m.ask, a: txt, cargo: st.nivel });
  st.end = endCheck(st, false);
  return { m, o: { t: txt }, fx, notas };
}

function chooseOpt(st, o) {
  const idx = NODES.findIndex(x => x.id === st.node), n = NODES[idx];
  st.prevNode = n.id;
  apply(st, fxOf(o, st));
  (o.set || []).forEach(f => st.flags.push(f));
  st.path.push({ node: n.id, date: n.date, ask: n.ask, a: o.t, nivel: o.nivel || '', mesa: !!o.mesa, cargo: st.nivel, tiempo: !!o.tiempo });
  const evs = EVENTS.filter(e => e.after === n.id && e.when(st));
  evs.forEach(e => { apply(st, e.fx); (e.set || []).forEach(f => st.flags.push(f)); st.seen.push(e.id); st.path.push({ node: e.id, ev: true, a: e.lines[0].x }); });
  st.end = endCheck(st, false);
  if (!st.end) {
    const nx = NODES[idx + 1];
    if (nx) { st.node = nx.id; enterNode(st); st.end = endCheck(st, false); }
    else st.end = endCheck(st, true);
  }
  return evs;
}

function startState(nivel, modo) { const st = newState(nivel, modo); enterNode(st); return st; }
