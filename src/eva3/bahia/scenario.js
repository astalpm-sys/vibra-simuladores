/* VIBRA: Bahía del Sol (nombre de trabajo) — guion y árbol de decisiones, propuesta 1
   Caso docente FICTICIO de la Evaluación Sumativa 3 de «Actualización disciplinar en Una Salud» (Magíster en Una Salud, UST):
   comuna ficticia de la Región del Biobío con una floración algal nociva de Alexandrium catenella.
   Los datos del enunciado se usan tal como vienen. Lo que el enunciado no informa (y los informes de los estudiantes señalan)
   queda como VACÍO: el juego sortea en cada partida qué era verdad y el jugador puede investigarlo.
   Los datos reales de contexto van en REAL y FICHAS, siempre con fuente (SRC). Personajes, diálogos y resultados: inventados. */

const CASO = { id: 'bahia', titulo: 'VIBRA: Bahía del Sol', periodo: 'doce semanas de una floración algal nociva', ficticio: true };

const IND = [
  { k: 'per', n: 'Personas', d: 'La salud de quienes comen mariscos, recolectan en la orilla, pescan o viven frente al mar: niñas y niños, personas mayores y familias de la caleta.', up: 'Dar la alerta clínica, cerrar la extracción a tiempo, controlar la venta informal y explicar con claridad que la cocción no sirve.', dn: 'Dejar abierta la extracción, no preguntar qué comieron ni de dónde venía, o decir que un sector es seguro sin muestras al día.' },
  { k: 'ani', n: 'Fauna marina', d: 'Los lobos marinos, las aves marinas, los peces y los moluscos de la bahía, y su bienestar cuando agonizan en la playa.', up: 'Hacer necropsias y análisis de toxinas, dar manejo veterinario a los animales varados y aplicar eutanasia solo después de evaluarlos.', dn: 'Devolver al mar animales intoxicados, dejarlos agonizar sin evaluarlos o no analizar los cadáveres.' },
  { k: 'eco', n: 'Mar y bahía', d: 'El estado del agua, el estuario y los bancos de mariscos: nutrientes, temperatura, oxígeno y la propia floración. Es el color del mar en el mapa.', up: 'Medir los nutrientes en ríos y descargas, fiscalizar los RILES, llegar a acuerdos con los agricultores y mantener el monitoreo.', dn: 'Seguir descargando o fertilizando en plena floración, o dejar de medir cuando el tema sale de las noticias.' },
  { k: 'con', n: 'Confianza', d: 'Cuánto cree la comunidad en lo que dicen la Seremi, la municipalidad y el equipo, y cuánto avisa de lo que ve.', up: 'Decir qué se sabe y qué no, publicar los resultados por sector y escuchar a recolectoras y pescadores.', dn: 'Decir que no hay riesgo, culpar sin pruebas, apuntar a las familias o quedarse callado.' },
  { k: 'sab', n: 'Datos', d: 'Cuánto se sabe de verdad: la toxina por sector y especie, de dónde salió lo que se comió, los nutrientes y la causa de muerte de la fauna. Aquí se cierran los vacíos del caso.', up: 'Muestrear por sector y especie, rastrear el origen de cada caso, hacer necropsias y medir a lo largo del tiempo.', dn: 'Tomar una sola muestra, suponer en vez de medir o no cruzar datos entre servicios.' },
  { k: 'coo', n: 'Coordinación', d: 'Qué tan bien trabajan juntos Seremi de Salud, Sernapesca, SMA, Medio Ambiente, municipalidad, salmonera, agricultores, pescadores y recolectoras.', up: 'Armar una mesa territorial, tener un solo vocero, compartir los datos y definir responsables claros.', dn: 'Que cada servicio trabaje por su lado, que la municipalidad se enfrente a la salmonera y que circulen mensajes contradictorios.' },
  { k: 'agr', n: 'Sustento', d: 'El ingreso de las 300 familias de pesca artesanal, de las recolectoras de orilla, del comercio local y de la planta salmonera.', up: 'Dar apoyo económico mientras dura el cierre, ofrecer empleo en el monitoreo y reabrir por sectores según los datos.', dn: 'Cerrar sin dar apoyo, cerrar todo sin criterio o dejar correr rumores que hunden la venta de todo lo que sale del mar.' }
];
const IND_REGLA = 'Cada indicador va de 0 a 100. Los indicadores cambian con cada decisión y con la presión de la floración. No hay puntaje: ellos deciden cómo termina tu partida. Si dos o más indicadores caen a 20 o menos, la situación se escapa de las manos. Cuentan personas, fauna marina, confianza, datos, coordinación y sustento.';

const GLOSARIO = [
  ['FAN', 'Floración algal nociva', 'Crecimiento explosivo de microalgas que dañan a las personas, a los animales o al ambiente. Se le llama «marea roja», aunque no siempre tiñe el agua.'],
  ['Alexandrium catenella', 'Microalga dinoflagelada', 'Produce las toxinas paralizantes. En Chile causa la mayoría de los episodios tóxicos del sur.'],
  ['VPM', 'Veneno paralizante de los mariscos', 'Toxinas del grupo de la saxitoxina que se acumulan en mariscos filtradores. Pueden paralizar los músculos de la respiración.'],
  ['AITP', 'Intoxicación por toxina paralizante', 'Es el cuadro de las personas que comen mariscos con VPM: hormigueo en labios y lengua, debilidad y dificultad para respirar.'],
  ['Saxitoxina', 'Toxina paralizante', 'Bloquea la transmisión nerviosa. No tiene antídoto: se trata con soporte, a veces con ventilación mecánica.'],
  ['RILES', 'Residuos industriales líquidos', 'Aguas que descarga una industria, como la planta salmonera del caso.'],
  ['DS 90', 'Decreto Supremo 90 de 2000', 'Norma que fija los límites de contaminantes en las descargas de RILES a aguas marinas y continentales.'],
  ['PSMB', 'Programa de Sanidad de Moluscos Bivalvos', 'Programa de Sernapesca que muestrea las áreas de mariscos. Con sus resultados se abre o se cierra la extracción.'],
  ['Seremi', 'Secretaría Regional Ministerial', 'Representa a un ministerio en la región. La Seremi de Salud decide los cierres sanitarios.'],
  ['Sernapesca', 'Servicio Nacional de Pesca y Acuicultura', 'Fiscaliza la pesca y la acuicultura, muestrea mariscos y atiende a los animales marinos varados.'],
  ['Subpesca', 'Subsecretaría de Pesca y Acuicultura', 'Fija la política y las reglas de pesca y acuicultura.'],
  ['SMA', 'Superintendencia del Medio Ambiente', 'Fiscaliza que las empresas cumplan sus permisos y normas ambientales, como el DS 90, y sanciona.'],
  ['MMA', 'Ministerio del Medio Ambiente', 'A cargo de la política ambiental y la biodiversidad.'],
  ['IFOP', 'Instituto de Fomento Pesquero', 'Instituto técnico que hace monitoreos marinos, incluidos los de floraciones algales.'],
  ['ISP', 'Instituto de Salud Pública', 'Laboratorio nacional de referencia. Analiza las toxinas marinas.'],
  ['UCI', 'Unidad de cuidados intensivos', 'Unidad del hospital donde se atiende a pacientes graves, por ejemplo con ventilación mecánica.'],
  ['Bivalvo', 'Molusco de dos conchas', 'Almejas, choritos, machas, ostras. Filtran el agua y acumulan toxinas.'],
  ['Recolectora de orilla', 'Mujer que extrae mariscos y algas a pie en la costa', 'Muchas trabajan de manera informal, fuera de los registros y de los sectores con muestreo.'],
  ['Trazabilidad', 'Poder seguir un producto hasta su origen', 'Saber de qué sector, qué día y quién extrajo lo que alguien comió.'],
  ['Necropsia', 'Examen de un animal muerto', 'Sirve para saber de qué murió y tomar muestras de tejidos.'],
  ['Eutanasia', 'Muerte sin dolor', 'Solo la indica un médico/a veterinario/a cuando el sufrimiento no tiene salida.'],
  ['Estratificación', 'Capas de agua que no se mezclan', 'Agua más cálida arriba y más fría abajo. Favorece algunas floraciones.'],
  ['Una Salud', 'Enfoque One Health', 'La salud de las personas, los animales y el ambiente es una sola y se trabaja en conjunto.'],
  ['Vacío del caso', 'Dato que el enunciado no informa', 'En el juego puedes investigarlo. El resultado es inventado y cambia en cada partida.']
];

const START = { per: 60, ani: 50, eco: 52, con: 45, sab: 20, coo: 30, agr: 50 };

const SRC = {
  caso: { t: 'Torres Arévalo, Á. (2026). Casos. Evaluación sumativa 40 %, Magíster en Una Salud, Universidad Santo Tomás. Caso N.º 2: Bahía del Sol (caso docente ficticio).', u: '' },
  ispMarea: { t: 'Instituto de Salud Pública, 31-03-2026. ISP refuerza llamado a prevenir intoxicaciones por marea roja', u: 'https://ispch.cl/noticia/isp-refuerza-llamado-a-prevenir-intoxicaciones-por-marea-roja/' },
  cnnChonchi: { t: 'CNN Chile, 2026. Alerta por marea roja en Chiloé: Delegación Presidencial decreta cierre preventivo de área marítima en Chonchi', u: 'https://www.cnnchile.com/pais/alerta-por-marea-roja-en-chiloe-delegacion-presidencial-decreta-cierre-preventivo-de-area-maritima-en-chonchi-por-altos-niveles-de-toxinas/' },
  minsalApertura: { t: 'Ministerio de Salud, 27-07-2016. Marea roja: Seremi de Salud de Los Lagos decreta nueva apertura en sector de Ancud y Calbuco', u: 'https://www.minsal.cl/?p=11807' },
  cmr2016: { t: 'Comisión Marea Roja, 24-11-2016. Informe final: floraciones algales nocivas en el sur de Chile (convocada por el Ministerio de Economía)', u: 'https://www.economia.gob.cl/wp-content/uploads/2016/11/InfoFinal_ComisionMareaRoja_24Nov2016-1.compressed.pdf' }
};

/* Datos reales de contexto: no ocurren en Bahía del Sol (que es ficticia), pero son ciertos en Chile. */
const REAL = {
  rCoccion: { date: 'ISP, marzo de 2026', x: 'La cocción, el limón o el vinagre no eliminan las toxinas de la marea roja. La toxina paralizante es la más crítica: puede matar a los pocos minutos de comer el marisco. El ISP recomienda comprar mariscos solo en establecimientos autorizados.', s: ['ispMarea'], fx: {} },
  rAspecto: { date: 'Chiloé, 2026', x: 'Un marisco con toxina puede tener el olor, el color, el sabor y el aspecto de siempre. En un cierre preventivo reciente, la Seremi de Salud dictó una resolución que prohibió extraer todos los recursos afectados dentro del polígono cerrado.', s: ['cnnChonchi'], fx: {} },
  rApertura: { date: 'Los Lagos, julio de 2016', x: 'Las reaperturas se deciden con los resultados del Programa de Sanidad de Moluscos Bivalvos de Sernapesca. Después, la Seremi de Salud las oficializa con una resolución. No todas las especies se limpian al mismo ritmo: los locos retuvieron la toxina por más tiempo y no se pudo abrir toda la costa.', s: ['minsalApertura'], fx: {} },
  rCatenella: { date: 'Sur de Chile, 2016', x: 'En 2016, una floración de Alexandrium catenella afectó a Los Lagos y llegó por primera vez a Los Ríos. Esta especie causa más del 90 % de los episodios tóxicos de la zona. Esa vez obligó a un gran cierre preventivo de mariscos desde Aysén hasta Los Ríos.', s: ['cmr2016'], fx: {} },
  rCausa: { date: 'Comisión Marea Roja, 2016', x: 'En 2016 se vertieron al mar unas 4.600 toneladas de salmones muertos, y la floración tóxica coincidió con protestas en Chiloé. La comisión científica no encontró una relación causal entre ese vertimiento y la floración. También dejó escrito que quedan vacíos de conocimiento. Que dos cosas coincidan no prueba que una cause la otra, pero tampoco descarta responsabilidades: hay que medir.', s: ['cmr2016'], fx: {} },
  rSalmon: { date: 'Sur de Chile, 2016', x: 'Antes, en febrero de 2016, otra microalga (Pseudochattonella verruculosa) mató 39.942 toneladas de salmones en centros de cultivo. En una misma temporada pueden actuar varias microalgas, cada una con efectos distintos.', s: ['cmr2016'], fx: {} }
};

/* Vacíos del caso: lo que el enunciado no informa. El juego sortea qué era verdad en cada partida. */
const VERDADES = {
  procedencia: { n: 'De dónde salieron las almejas de la niña', vacio: 'El caso dice que las almejas venían de sectores «considerados seguros», pero no dice quién los consideraba seguros.', op: [['habilitado', 0.45], ['informal', 0.55]] },
  riles: { n: 'Si la salmonera cumple su norma de descarga', vacio: 'El caso informa una descarga de RILES, pero no entrega sus análisis ni dice si cumple el DS 90.', op: [['cumple', 0.5], ['excede', 0.5]] },
  nutrientes: { n: 'De dónde viene el exceso de nitrógeno y fósforo', vacio: 'El caso dice que el nitrógeno y el fósforo están «elevados», pero no da cifras ni puntos de muestreo, ni separa las fuentes.', op: [['agricola', 0.35], ['mixto', 0.4], ['salmonera', 0.25]] },
  respiratorio: { n: 'Qué causa los síntomas respiratorios en las marejadas', vacio: 'El caso habla de «aerosoles», pero la toxina paralizante se adquiere al comer mariscos. Tampoco informa otra microalga ni otra causa.', op: [['otra_alga', 0.4], ['descomposicion', 0.35], ['alarma', 0.25]] },
  fauna: { n: 'De qué murió la fauna', vacio: 'El caso informa toxina en peces y moluscos, pero no hay análisis de lobos marinos ni de aves, ni mediciones del oxígeno del agua.', op: [['toxina', 0.55], ['mixta', 0.45]] },
  especies: { n: 'Qué especie retiene más tiempo la toxina', vacio: 'El caso no da niveles de toxina por especie ni por sector.', op: [['almeja', 0.5], ['chorito', 0.5]] }
};
const RESULTADOS = {
  procedencia: {
    habilitado: { t: 'las almejas venían de un sector oficialmente abierto', x: 'Con la familia y los registros se reconstruye lo que pasó. El familiar recogió las almejas en un sector habilitado, pero la última muestra de ese sector tenía doce días. En ese tiempo, la toxina subió. Es una falla de vigilancia: el muestreo no siguió el ritmo de la floración.', fx: { sab: 6, con: -3 }, set: ['falla_vigilancia'] },
    informal: { t: 'las almejas venían de un sector sin clasificar', x: 'Con la familia se reconstruye lo que pasó. El familiar recogió las almejas en una roquería donde «siempre se ha sacado». Nunca se muestreó ni se cerró, porque no está en ningún registro. La falla no está en una muestra: está en cómo se comunicó el riesgo y en el control de la recolección informal.', fx: { sab: 6 }, set: ['falla_comunicacion'] }
  },
  riles: {
    cumple: { t: 'la descarga de la salmonera cumple el DS 90', x: 'La SMA tomó muestras del efluente sin aviso, en tres días distintos. Están dentro de los límites del DS 90 para nitrógeno y fósforo. Eso no deja a la planta fuera del problema: sigue sumando nutrientes a una bahía cálida. Pero no es la única causa ni hay base para sancionarla.', fx: { sab: 7 } },
    excede: { t: 'la descarga de la salmonera supera el DS 90', x: 'La SMA tomó muestras del efluente sin aviso, en tres días distintos. En dos de esos tres días superan los límites del DS 90 de nitrógeno y fósforo. Hay base para un procedimiento sancionatorio. Aun así, la descarga no explica sola la floración: el calor y los nutrientes agrícolas también cuentan.', fx: { sab: 7 }, set: ['riles_ilegal'] }
  },
  nutrientes: {
    agricola: { t: 'la mayor parte de los nutrientes llega por los ríos tras las lluvias', x: 'Se muestreó la desembocadura de los ríos, el emisario de la planta y el mar abierto. La mayor parte del nitrógeno y del fósforo entra por los ríos: las lluvias lo arrastran desde los campos fertilizados. La planta aporta una fracción pequeña.', fx: { sab: 7, eco: 2 } },
    mixto: { t: 'los nutrientes llegan de los campos y de la planta en partes parecidas', x: 'Se muestreó la desembocadura de los ríos, el emisario de la planta y el mar abierto. Los campos y la planta aportan en partes parecidas. Ninguna fuente basta sola, pero juntas, con el agua 3 °C más caliente, sostienen la floración.', fx: { sab: 7, eco: 2 } },
    salmonera: { t: 'la mayor parte de los nutrientes sale cerca del emisario de la planta', x: 'Se muestreó la desembocadura de los ríos, el emisario de la planta y el mar abierto. Las concentraciones más altas están junto al emisario de la planta salmonera. Los ríos también aportan, pero menos.', fx: { sab: 7, eco: 2 } }
  },
  respiratorio: {
    otra_alga: { t: 'hay otra microalga irritante en el agua', x: 'El conteo de fitoplancton encuentra otra microalga junto a Alexandrium catenella. Cuando las olas la pulverizan, puede irritar las vías respiratorias. Los síntomas de las marejadas no se deben a la toxina paralizante.', fx: { sab: 6, per: 2 } },
    descomposicion: { t: 'los síntomas vienen de la fauna muerta en la orilla', x: 'Con una definición de caso y un mapa de domicilios se ve el patrón: las consultas se concentran donde se acumulan peces y aves muertos en descomposición. Al retirarlos, bajan las consultas. No es la toxina paralizante.', fx: { sab: 6, per: 2 } },
    alarma: { t: 'las consultas respiratorias no superan lo esperado', x: 'Con una definición de caso, las consultas respiratorias de estas semanas resultan parecidas a las del mismo mes del año anterior. Lo que creció fue la alarma: más gente consulta por síntomas que antes habría dejado pasar.', fx: { sab: 6, con: 2 } }
  },
  fauna: {
    toxina: { t: 'los lobos marinos y las aves murieron por toxina paralizante', x: 'Las necropsias encuentran toxina paralizante en el contenido gástrico y en el hígado de lobos marinos y aves. Se intoxicaron al comer peces y moluscos cargados de toxina.', fx: { sab: 6, ani: 3 } },
    mixta: { t: 'la fauna murió por más de una causa', x: 'Las necropsias encuentran toxina en los lobos marinos. Pero los peces bentónicos murieron sobre todo por falta de oxígeno en el fondo y por daño en las branquias, y varias aves estaban desnutridas. Hay más de un problema a la vez.', fx: { sab: 6, ani: 3 } }
  },
  especies: {
    almeja: { t: 'las almejas retienen la toxina más tiempo que los choritos', x: 'Las muestras por sector y especie lo dejan claro: la toxina baja antes en los choritos, y las almejas siguen con toxina varias semanas más. Reabrir todas las especies a la vez sería un riesgo.', fx: { sab: 6 } },
    chorito: { t: 'los choritos retienen la toxina más tiempo que las almejas', x: 'Las muestras por sector y especie lo dejan claro: la toxina baja antes en las almejas, y los choritos siguen con toxina varias semanas más. Reabrir todas las especies a la vez sería un riesgo.', fx: { sab: 6 } }
  }
};

/* Fichas de apoyo con fuente */
const FICHAS = {
  coccion: { t: 'Cocer no sirve', x: 'La cocción, el limón o el vinagre no eliminan las toxinas de la marea roja. Un marisco con toxina puede verse, oler y saber normal. Síntomas de alerta: náuseas, vómitos, hormigueo en labios, lengua o extremidades, y dificultad para respirar. Compra mariscos solo en lugares autorizados.', s: ['ispMarea', 'cnnChonchi'] },
  reabrir: { t: 'Cómo se reabre un sector', x: 'En Chile, las aperturas se deciden con los resultados del Programa de Sanidad de Moluscos Bivalvos de Sernapesca. La Seremi de Salud las oficializa con una resolución. Cada especie se limpia a su ritmo: en 2016, los locos retuvieron la toxina por más tiempo que otros recursos.', s: ['minsalApertura'] },
  causa: { t: 'Coincidir no es causar', x: 'En 2016, en el sur de Chile, una floración tóxica coincidió con el vertimiento al mar de 4.600 toneladas de salmones muertos. La comisión científica no encontró una relación causal, pero reconoció vacíos de conocimiento. La lección para Bahía del Sol: la salmonera, los fertilizantes y el calor son hipótesis, y para contrastarlas hay que medir.', s: ['cmr2016'] },
  varias: { t: 'Más de una microalga', x: 'En febrero de 2016, antes de la marea roja, otra microalga (Pseudochattonella verruculosa) mató casi 40.000 toneladas de salmones. En una misma temporada pueden actuar varias microalgas, cada una con efectos distintos. Por eso, una toxina en los mariscos no explica por sí sola cada síntoma ni cada animal muerto.', s: ['cmr2016'] },
  vacios: { t: 'Lo que el caso no dice', x: 'El enunciado no informa de dónde salieron las almejas de la niña, si la salmonera cumple su norma de descarga ni de dónde vienen los nutrientes. Tampoco dice qué causa los síntomas respiratorios, de qué murió la fauna ni cuánta toxina tiene cada especie. Los informes del curso los señalan como vacíos. En el juego puedes investigarlos, y el resultado cambia en cada partida.', s: ['caso'] }
};

/* Cifras del caso (todas del enunciado docente) */
const METALES = [
  { m: 'Intoxicaciones por toxina paralizante', med: '14, dos graves en personas mayores', pot: 'Inicio del caso', rie: 'Enunciado', s: ['caso'] },
  { m: 'Familias de pesca artesanal sin trabajo', med: '300', pot: 'Inicio del caso', rie: 'Enunciado', s: ['caso'] },
  { m: 'Temperatura del agua', med: '3 °C sobre lo habitual', pot: 'Inicio del caso', rie: 'Enunciado', s: ['caso'] },
  { m: 'Alexandrium catenella, nitrógeno y fósforo', med: '«Altas concentraciones», sin cifras', pot: 'Inicio del caso', rie: 'Enunciado (vacío)', s: ['caso'] },
  { m: 'Caso gatillante', med: 'Niña de 7 años grave tras comer almejas', pot: 'Semana 2 en el juego', rie: 'Enunciado', s: ['caso'] }
];

const PEOPLE = {
  narr: { n: 'Narrador', r: '' },
  tu: { n: 'Tú', r: 'Integrante del equipo (profesión que elige el jugador)' },
  ros: { n: 'Rosa Quilodrán', r: 'Recolectora de orilla, dirigenta de su agrupación' },
  bel: { n: 'Dra. Beatriz Sáez', r: 'Médica de urgencia del hospital de Bahía del Sol' },
  tom: { n: 'Tomás Catrileo', r: 'Biólogo marino del municipio' },
  her: { n: 'Don Hernán', r: 'Pescador artesanal, presidente del sindicato' },
  mar: { n: 'Marcela Ortiz', r: 'Jefa ambiental de la planta salmonera' },
  isi: { n: 'Isidora', r: 'Niña de 7 años' },
  vio: { n: 'Violeta', r: 'Periodista de una radio local' },
  agu: { n: 'Agustín', r: 'Agricultor del valle, cerca de la desembocadura' }
};

/* fase 1: la floración · fase 2: la niña · fase 3: el costo · fase 4: reabrir */
const NODES = [
  { id: 'n0', fase: 1, date: 'Semana 1 · lunes', place: 'caleta', vista: 'pixel', real: ['rCatenella'],
    lines: [
      { w: 'ros', x: 'El agua amaneció de otro color y la orilla está llena de peces muertos. Igual las chiquillas salieron a sacar almejas: si no sacamos, no comemos.' },
      { w: 'tom', x: 'El monitoreo salió alto en Alexandrium catenella, y el agua está tres grados más caliente que lo normal. Estamos ante una floración algal nociva.' }
    ],
    ask: 'La floración llegó a la bahía y las recolectoras siguen extrayendo. ¿Qué hace el equipo?',
    opts: [
      { t: 'Pedir a la Seremi de Salud que cierre de forma preventiva la extracción en toda la bahía mientras llegan los resultados por sector', fx: { per: 8, agr: -8, con: -2, sab: 2 }, set: ['cierre_total'] },
      { t: 'Recorrer la orilla con las recolectoras para explicarles el riesgo y que la cocción no sirve', fx: { per: 5, con: 6, coo: -1 }, set: ['educa'], ficha: 'coccion' },
      { t: 'Esperar los análisis de toxina en mariscos antes de decir nada', fx: { per: -7, sab: 3, con: -3 }, set: ['espera0'] },
      { t: 'Muestrear mariscos en cada sector donde se extrae, incluidos los que no están en ningún registro', fx: { sab: 8, per: 2, coo: -2 }, set: ['muestreo_sectores'] },
      { nivel: 'terreno', t: 'Armar con Rosa una lista de los puntos donde realmente se recolecta, con o sin registro', fx: { sab: 6, con: 5 }, set: ['mapa_informal'] },
      { nivel: 'fisc', t: 'Fiscalizar desde hoy los desembarques y la venta de mariscos en la caleta y la feria', fx: { per: 6, agr: -4, con: -2 }, set: ['control_venta'] },
      { nivel: 'reg', t: 'Convocar a una mesa Una Salud a Salud, Sernapesca, SMA, Medio Ambiente, municipio, pescadores y recolectoras', fx: { coo: 12, con: 2 }, set: ['mesa'] },
      { nivel: 'nac', t: 'Pedir al ISP y a Sernapesca refuerzo de laboratorio para tener los análisis de toxina en 24 horas', fx: { sab: 8, coo: 3 }, set: ['lab_refuerzo'] }
    ] },

  { id: 'n1', fase: 1, date: 'Semana 1 · miércoles', place: 'hospital', vista: 'escena', real: ['rCoccion'],
    lines: [
      { w: 'bel', x: 'Llevamos catorce pacientes con hormigueo en la boca y debilidad. Dos son personas mayores y una ya necesita ventilación.' },
      { w: 'narr', x: 'La saxitoxina no tiene antídoto. El tratamiento es de soporte.' }
    ],
    ask: '¿Cómo responde la red de salud?',
    opts: [
      { t: 'Activar una alerta clínica en urgencias y consultorios, con derivación a UCI ante compromiso respiratorio', fx: { per: 9, coo: 3 }, set: ['alerta_clinica'] },
      { t: 'Encuestar a cada paciente: qué comió, cuándo, de qué sector y quién lo sacó o se lo vendió', fx: { sab: 8, per: 3 }, set: ['encuesta'] },
      { t: 'Atender a quienes lleguen, sin cambiar nada', fx: { per: -6, sab: -2 } },
      { si: st => !has(st, 'mesa'), t: 'Proponer una mesa Una Salud con Salud, Sernapesca, SMA, municipio, pescadores y recolectoras', fx: { coo: 10, sab: 2 }, set: ['mesa'] },
      { t: 'Dar de alta sin seguimiento a los pacientes leves para liberar camas', fx: { per: -8 }, set: ['alta_sin_seg'] },
      { mesa: 'mesa', t: 'Pedir a la mesa que junte en un solo tablero los casos clínicos y los resultados de toxina por sector', fx: { sab: 7, coo: 5 }, set: ['tablero', 'encuesta'] },
      { nivel: 'terreno', t: 'Buscar casa por casa a quienes comieron mariscos con los pacientes', fx: { per: 7, sab: 4, con: 3 }, set: ['busqueda_activa'] }
    ] },

  { id: 'n2', fase: 1, date: 'Semana 1 · viernes', place: 'sala', vista: 'mapa', real: ['rAspecto'],
    lines: [
      { w: 'her', x: 'Si cierran todo, trescientas familias no comen. Cierren donde salga malo, no la bahía entera.' },
      { w: 'tom', x: 'No tenemos resultados de todos los sectores. Algunos ni siquiera están en el programa de muestreo.' }
    ],
    ask: '¿Qué cierre de extracción y venta propone el equipo?',
    opts: [
      { t: 'Cerrar toda la bahía hasta tener resultados por sector y controlar la venta informal', fx: { per: 9, agr: -9, con: -2 }, set: ['cierre_total', 'control_venta'] },
      { t: 'Cerrar solo los sectores con resultados sobre el límite y dejar abierto el resto', fx: { per: -3, agr: 2, sab: 1 }, set: ['cierre_parcial'] },
      { t: 'No cerrar y recomendar que no se coman mariscos', fx: { per: -8, con: -4, agr: 1 }, set: ['sin_cierre'] },
      { t: 'Cerrar todo y publicar cada semana un calendario de muestreo de cada sector', fx: { per: 8, agr: -7, sab: 4, con: 3 }, set: ['cierre_total', 'muestreo_sectores', 'datos_abiertos'] },
      { nivel: 'fisc', t: 'Cerrar y fiscalizar también ferias, restaurantes y ventas por redes sociales', fx: { per: 8, agr: -6, con: -3 }, set: ['cierre_total', 'control_venta'] },
      { nivel: 'reg', t: 'Decretar el cierre y pedir apoyo económico inmediato para las familias afectadas', fx: { per: 7, agr: -3, con: 4 }, set: ['cierre_total', 'apoyo'] }
    ] },

  { id: 'n3', fase: 1, date: 'Semana 1 · sábado', place: 'planta', vista: 'escena', real: ['rCausa'],
    lines: [
      { w: 'mar', x: 'Nuestra planta descarga RILES tratados. Cumplimos la norma. Esto es culpa del calor y de los fertilizantes.' },
      { w: 'narr', x: 'En redes sociales ya circula que «la salmonera envenenó la bahía». La municipalidad pide cerrarla.' }
    ],
    ask: '¿Qué hace el equipo con la planta salmonera?',
    opts: [
      { t: 'Pedir a la SMA que tome muestras del efluente sin aviso para ver si cumple el DS 90', fx: { sab: 4, coo: 2 }, inv: 'riles' },
      { t: 'Exigir el cierre inmediato de la planta: es la culpable', fx: { eco: 2, agr: -6, con: 3, coo: -5 }, set: ['culpa_salmonera'] },
      { t: 'Aceptar su informe de autocontrol y seguir con otros temas', fx: { sab: -3, con: -5 }, set: ['confia_empresa'] },
      { t: 'Pedir a la planta que reduzca su descarga de forma voluntaria mientras dura la floración, sin acusarla', fx: { eco: 4, coo: 3, agr: -2 }, set: ['reduce_descarga'], ficha: 'causa' },
      { nivel: 'fisc', t: 'Fiscalizar la planta y tomar contramuestras con un laboratorio independiente', fx: { sab: 5, con: 3 }, inv: 'riles' },
      { nivel: 'nac', t: 'Anunciar en la prensa nacional que la salmonera es responsable', fx: { con: 2, coo: -6, agr: -4 }, set: ['culpa_salmonera', 'culpa_publica'] }
    ] },

  { id: 'n4', fase: 2, date: 'Semana 2 · martes', place: 'hospital', vista: 'escena',
    lines: [
      { w: 'bel', x: 'Ingresó Isidora, de siete años. Tiene hormigueo, no puede tragar bien y le cuesta respirar. Comió almejas que su abuelo sacó de un sector que la familia creía seguro.' },
      { w: 'narr', x: 'El caso no dice quién consideraba seguro ese sector. Ese dato cambia todo lo que viene.' }
    ],
    ask: 'Isidora está grave. ¿Qué hace el equipo además de atenderla?',
    opts: [
      { t: 'Trasladarla a UCI pediátrica y reconstruir con la familia de dónde, cuándo y cómo se sacaron las almejas', fx: { per: 6, sab: 3, con: 2 }, set: ['uci'], inv: 'procedencia', ficha: 'vacios' },
      { t: 'Trasladarla a UCI pediátrica y no molestar a la familia con preguntas', fx: { per: 5, sab: -3 }, set: ['uci'] },
      { t: 'Atenderla en el hospital local para no perder tiempo', fx: { per: -6 } },
      { t: 'Informar a la prensa que el abuelo sacó almejas de un sector prohibido', fx: { con: -9, per: -1 }, set: ['culpa_familia'] },
      { nivel: 'terreno', t: 'Ir con la familia al sector donde sacaron las almejas y tomar muestras ahí mismo', fx: { sab: 6, con: 4 }, set: ['uci'], inv: 'procedencia' },
      { nivel: 'fisc', t: 'Revisar los registros de muestreo del sector y la fecha de su última muestra', fx: { sab: 5, coo: 2 }, set: ['uci'], inv: 'procedencia' }
    ] },

  { id: 'n5', fase: 2, date: 'Semana 2 · jueves', place: 'radio', vista: 'escena',
    lines: [
      { w: 'vio', x: 'El video de Isidora tiene medio millón de reproducciones. Hay gente reunida frente a la Seremi de Salud. Y a mí me preguntan si los mariscos congelados también son peligrosos.' },
      { w: 'narr', x: 'La gente quiere saber quién tiene la culpa.' }
    ],
    ask: '¿Qué dice el equipo a la comunidad?',
    opts: [
      { t: 'Explicar qué se sabe, qué no y qué hacer: no comer mariscos de la bahía, que la cocción no sirve y con qué síntomas consultar', fx: { con: 8, per: 6 }, set: ['campana'], ficha: 'coccion' },
      { t: 'Contar lo que se investigó del sector de las almejas, sin culpar a la familia', fx: st => sabe(st, 'procedencia') ? { con: 9, sab: 2 } : { con: -4 }, set: ['transparencia'] },
      { t: 'Decir: «No hay ningún riesgo si se compra en el comercio»', fx: { con: -5, per: -4, agr: 2 }, set: ['minimiza'] },
      { t: 'Decir: «La salmonera es la responsable»', fx: st => es(st, 'riles', 'excede') && sabe(st, 'riles') ? { con: 3, coo: -3 } : { con: -2, coo: -6 }, set: ['culpa_salmonera'] },
      { t: 'No hablar hasta tener todos los datos', fx: { con: -8, per: -3 }, set: ['silencio'] },
      { mesa: 'mesa', t: 'Hablar con un solo vocero de la mesa, con recolectoras y pescadores en la conferencia', fx: { con: 9, coo: 6 }, set: ['campana', 'vocero'] }
    ] },

  { id: 'n6', fase: 2, date: 'Semana 2 · sábado', place: 'costa', vista: 'pixel', real: ['rSalmon'],
    lines: [
      { w: 'tom', x: 'Hay tres lobos marinos en la playa. Tiemblan y no pueden levantar la cabeza. Y hay aves muertas en toda la orilla.' },
      { w: 'narr', x: 'Unos vecinos quieren empujarlos al agua para «ayudarlos».' }
    ],
    ask: '¿Qué hace el equipo con la fauna agonizante?',
    opts: [
      { t: 'Pedir que un médico/a veterinario/a evalúe a cada animal: soporte si hay esperanza, eutanasia si no, y necropsia con muestras', fx: { ani: 8, sab: 3, con: 2 }, set: ['manejo_etico'], inv: 'fauna' },
      { t: 'Devolverlos al mar entre varios', fx: { ani: -7, per: -2 }, set: ['devolver'] },
      { t: 'Dejarlos ahí: la naturaleza sigue su curso', fx: { ani: -6, con: -4 } },
      { t: 'Sacrificar a todos los animales enfermos de la playa sin evaluarlos', fx: { ani: -4, con: -5, sab: -2 }, set: ['sacrificio_masivo'] },
      { nivel: 'terreno', t: 'Cercar el sector, alejar a la gente y a los perros y llamar a Sernapesca', fx: { per: 3, ani: 4 }, set: ['cerco'] },
      { nivel: 'reg', t: 'Pedir a Sernapesca y a una universidad un protocolo regional de varamientos con necropsias', fx: { ani: 6, sab: 4, coo: 4 }, set: ['manejo_etico'], inv: 'fauna' }
    ] },

  { id: 'n7', fase: 2, date: 'Semana 3 · lunes', place: 'playa', vista: 'pixel', hipotetico: true,
    lines: [
      { w: 'bel', x: 'Con cada marejada llegan personas con tos y ardor de ojos y garganta. Dicen que es la toxina en el aire.' },
      { w: 'narr', x: 'La toxina paralizante se adquiere comiendo mariscos, no respirando.' }
    ],
    ask: '¿Qué hace el equipo con los síntomas respiratorios?',
    opts: [
      { t: 'Investigarlos con una definición de caso, un mapa de domicilios y un conteo de fitoplancton', fx: { sab: 4, per: 2 }, inv: 'respiratorio', ficha: 'varias' },
      { t: 'Decir que es la toxina paralizante en el aire y pedir cerrar las playas', fx: { con: -4, agr: -5, sab: -3 }, set: ['error_aerosol'] },
      { t: 'No hacer nada: son consultas por alarma', fx: st => es(st, 'respiratorio', 'alarma') ? { con: -1 } : { per: -6, con: -3 } },
      { t: 'Retirar con protección los peces y las aves muertas de la orilla', fx: st => es(st, 'respiratorio', 'descomposicion') ? { per: 6, ani: 2 } : { per: 2, ani: 2 }, set: ['retiro'] },
      { nivel: 'nac', t: 'Pedir al ISP que analice si hay otras microalgas además de Alexandrium catenella', fx: { sab: 5, coo: 2 }, inv: 'respiratorio' }
    ] },

  { id: 'n8', fase: 3, date: 'Semana 4', place: 'caleta', vista: 'pixel',
    lines: [
      { w: 'her', x: 'Llevamos un mes sin trabajar. Algunos ya venden almejas a escondidas por redes sociales.' },
      { w: 'ros', x: 'Las recolectoras ni siquiera estamos en los registros. A nosotras no nos llega ningún bono.' }
    ],
    ask: '¿Cómo se apoya a quienes viven del mar?',
    opts: [
      { t: 'Dar apoyo económico a los pescadores y también a las recolectoras, aunque no estén inscritas', fx: { agr: 9, con: 6, per: 3 }, set: ['apoyo', 'incluye_recolectoras'] },
      { t: 'Ofrecer empleo temporal pagado en el monitoreo: muestreo, retiro de fauna muerta y vigilancia de la orilla', fx: { agr: 6, sab: 5, con: 5 }, set: ['empleo_monitoreo', 'apoyo'] },
      { t: 'Dar un bono solo a los pescadores inscritos', fx: { agr: 4, con: -4 }, set: ['apoyo'] },
      { t: 'Reabrir antes de tiempo los sectores menos afectados para que puedan trabajar', fx: { agr: 6, per: -10 }, set: ['reapertura_temprana'] },
      { t: 'No hacer nada: es un fenómeno natural', fx: { agr: -8, con: -7 }, set: ['sin_apoyo'] },
      { nivel: 'reg', t: 'Gestionar con el gobierno regional un fondo de emergencia y un registro de recolectoras', fx: { agr: 8, coo: 4, con: 4 }, set: ['apoyo', 'incluye_recolectoras', 'registro'] }
    ] },

  { id: 'n9', fase: 3, date: 'Semana 5', place: 'campo', vista: 'mapa',
    lines: [
      { w: 'agu', x: 'Estamos en plena temporada de fertilizar. Si no abono ahora, pierdo la cosecha. ¿Y quién dice que es mi culpa?' },
      { w: 'tom', x: 'El caso dice «nitrógeno y fósforo elevados». No sabemos cuánto hay, ni dónde, ni de quién viene.' }
    ],
    ask: '¿Qué hace el equipo con los nutrientes que llegan a la bahía?',
    opts: [
      { t: 'Muestrear la desembocadura de los ríos, el emisario de la planta y el mar abierto para separar las fuentes', fx: { sab: 4, eco: 2, coo: 2 }, inv: 'nutrientes' },
      { t: 'Prohibir fertilizar en toda la cuenca hasta que pase la floración', fx: { eco: 4, agr: -7, con: -5 }, set: ['prohibe_fert'] },
      { t: 'Acordar con los agricultores aplazar o reducir la fertilización cerca de los ríos, con asesoría técnica', fx: { eco: 5, agr: -2, con: 3, coo: 4 }, set: ['acuerdo_agro'] },
      { t: 'No hacer nada: la causa es el calor', fx: { eco: -6, sab: -2 } },
      { nivel: 'fisc', t: 'Fiscalizar a la vez la planta y los predios más cercanos a los ríos', fx: { sab: 5, con: 2, agr: -2 }, inv: 'nutrientes' }
    ] },

  { id: 'n10', fase: 3, date: 'Semana 6', place: 'radio', vista: 'escena', hipotetico: true,
    lines: [
      { w: 'vio', x: 'Circulan dos audios. Uno dice que con ajo y limón se quita la toxina. El otro, que el pescado de toda la región está envenenado.' },
      { w: 'narr', x: 'La venta de pescado de mar adentro cayó a la mitad, aunque ese pescado no tiene el problema de los mariscos.' }
    ],
    ask: '¿Cómo responde el equipo a los rumores?',
    opts: [
      { t: 'Desmentir cada rumor con datos y fuentes, sin ridiculizar a quien lo compartió', fx: { con: 7, agr: 3 }, set: ['contra_rumor'], ficha: 'coccion' },
      { t: 'Publicar cada semana los resultados por sector y especie en un mapa abierto', fx: { con: 7, sab: 3 }, set: ['datos_abiertos'] },
      { t: 'Ignorar los rumores', fx: { con: -6, agr: -5, per: -3 }, set: ['rumor'] },
      { t: 'Pedir a las plataformas que bajen los audios', fx: { con: -3 } },
      { nivel: 'terreno', t: 'Hacer talleres en escuelas, sindicatos y juntas de vecinos, con las recolectoras como voceras', fx: { con: 8, per: 4 }, set: ['contra_rumor', 'educa'] }
    ] },

  { id: 'n11', fase: 3, date: 'Semana 7', place: 'sala', vista: 'escena',
    lines: [
      { w: 'narr', x: 'El concejo municipal vota mañana si pide el cierre temporal de la planta salmonera.' },
      { w: 'mar', x: 'Si nos cierran, despedimos a ciento veinte personas. Muéstrenme el dato que nos culpa.' }
    ],
    ask: '¿Qué recomienda el equipo sobre la planta?',
    opts: [
      { t: 'Recomendar según lo que mostró la fiscalización de su descarga', si: st => sabe(st, 'riles'), fx: st => es(st, 'riles', 'excede') ? { eco: 6, con: 6, coo: 3, agr: -3 } : { con: 5, coo: 4, agr: 2 }, set: ['decision_datos'] },
      { t: 'Pedir el cierre temporal mientras dura la floración', fx: st => es(st, 'riles', 'excede') ? { eco: 6, agr: -6, con: 3 } : { eco: 2, agr: -8, con: -3, coo: -4 }, set: ['cierre_planta'] },
      { t: 'Dejar que la planta siga funcionando, sin condiciones', fx: st => es(st, 'riles', 'excede') ? { eco: -8, con: -7 } : { con: -3 }, set: ['sin_condiciones'] },
      { t: 'Dejar que siga funcionando con un plan para reducir sus descargas y un monitoreo público de su efluente', fx: { eco: 4, con: 4, coo: 4, agr: -1 }, set: ['plan_planta'] },
      { nivel: 'fisc', t: 'Esperar el resultado del procedimiento de la SMA antes de opinar', fx: st => sabe(st, 'riles') ? { con: 3, coo: 3 } : { con: -3 } }
    ] },

  { id: 'n12', fase: 4, date: 'Semana 9', place: 'caleta', vista: 'mapa', real: ['rApertura'],
    lines: [
      { w: 'her', x: 'Los choritos y las almejas ya salen bien en algunos sectores. ¿Cuándo volvemos?' },
      { w: 'tom', x: 'No todas las especies se limpian igual. Sin datos por especie, reabrir todo parejo es una apuesta.' }
    ],
    ask: '¿Con qué criterio se reabre la extracción?',
    opts: [
      { t: 'Muestrear cada sector y cada especie, y reabrir solo lo que salga bajo el límite en muestreos seguidos', fx: { per: 6, sab: 4, agr: 2 }, set: ['reapertura_datos'], inv: 'especies', ficha: 'reabrir' },
      { t: 'Reabrir toda la bahía en una fecha fija, como piden los sindicatos', fx: st => ({ agr: 8, per: sabe(st, 'especies') ? -6 : -10, con: 2 }), set: ['reapertura_fecha'] },
      { t: 'Mantener todo cerrado tres meses más por precaución', fx: { per: 3, agr: -10, con: -4 } },
      { t: 'Reabrir sectores de a uno, con las recolectoras ayudando a tomar las muestras', fx: { per: 5, agr: 4, con: 6, sab: 3 }, set: ['reapertura_datos', 'monitoreo_participativo'], inv: 'especies' },
      { nivel: 'reg', t: 'Reabrir primero solo los choritos y las almejas de cultivo con certificación, y después los bancos naturales', fx: { agr: 5, per: 3 }, set: ['reapertura_datos'] }
    ] },

  { id: 'n13', fase: 4, date: 'Semana 12', place: 'sala', vista: 'mapa',
    lines: [
      { w: 'narr', x: 'La floración terminó. Queda decidir qué se mantiene para la próxima, porque con el agua más caliente va a volver.' },
      { w: 'ros', x: 'Que la próxima vez sepamos antes que los niños.' }
    ],
    ask: '¿Qué deja instalado el equipo?',
    opts: [
      { t: 'Instalar vigilancia permanente en todos los puntos donde se recolecta, incluidos los informales, con recolectoras capacitadas', fx: { sab: 7, per: 5, con: 4 }, set: ['vig_perm', 'monitoreo_participativo'] },
      { t: 'Crear un sistema de alerta que una el monitoreo del agua, la toxina en mariscos y los casos clínicos', fx: { sab: 6, coo: 5, per: 4 }, set: ['alerta_temprana'] },
      { t: 'Exigir trazabilidad de lo que se vende: sector, día y quién lo extrajo', fx: { per: 5, agr: -1, sab: 3 }, set: ['trazabilidad'] },
      { t: 'Dejar una mesa territorial permanente de la bahía', fx: { coo: 7, con: 4 }, set: ['mesa_perm'] },
      { t: 'Cerrar la emergencia y volver a lo de siempre', fx: { sab: -6, coo: -4, eco: -3 }, set: ['guardia_baja'] }
    ] }
];

const EVENTS = [
  { id: 'e_feria', after: 'n2', vista: 'pixel', cd: 'No hubo cierre ni control de la venta',
    when: st => !has(st, 'cierre_total') && !has(st, 'control_venta'), fx: { per: -8, con: -3 }, set: ['nuevos_casos'],
    lines: [{ w: 'bel', x: 'Llegaron cinco personas más con hormigueo. Compraron almejas en la feria del domingo.' }, { w: 'narr', x: 'Este suceso es inventado para el juego.' }] },
  { id: 'e_alta', after: 'n1', vista: 'escena', cd: 'Se dio de alta sin seguimiento a pacientes leves',
    when: st => has(st, 'alta_sin_seg'), fx: { per: -6, con: -3 }, set: ['reingreso'],
    lines: [{ w: 'bel', x: 'Una de las pacientes que dimos de alta volvió en la noche sin poder respirar. Había vuelto a comer del mismo saco de almejas.' }, { w: 'narr', x: 'Este suceso es inventado para el juego.' }] },
  { id: 'e_demanda', after: 'n5', vista: 'escena', cd: 'Se culpó a la salmonera sin fiscalizar su descarga y la descarga cumplía',
    when: st => has(st, 'culpa_salmonera') && !sabe(st, 'riles') && es(st, 'riles', 'cumple'), fx: { con: -6, coo: -6 }, set: ['demanda'],
    lines: [{ w: 'mar', x: 'Presentamos una demanda por injurias. Nuestra descarga cumple la norma y nadie la midió antes de acusarnos.' }, { w: 'narr', x: 'Escenario hipotético del juego.' }] },
  { id: 'e_vergüenza', after: 'n4', vista: 'escena', cd: 'Se culpó públicamente a la familia de la niña',
    when: st => has(st, 'culpa_familia'), fx: { con: -6, per: -3 }, set: ['familias_callan'],
    lines: [{ w: 'ros', x: 'Ahora nadie quiere contar dónde saca sus mariscos. Si te enfermas, encima te sacan en la tele.' }, { w: 'narr', x: 'Escenario hipotético del juego.' }] },
  { id: 'e_lobo', after: 'n6', vista: 'pixel', cd: 'Se devolvió al mar a los lobos marinos intoxicados',
    when: st => has(st, 'devolver'), fx: { ani: -5, per: -2 }, set: ['lobo_vuelve'],
    lines: [{ w: 'tom', x: 'Los lobos que empujamos al mar volvieron a varar en otra playa. Uno mordió a un niño que se acercó a tocarlo.' }, { w: 'narr', x: 'Este suceso es inventado para el juego.' }] },
  { id: 'e_redes', after: 'n8', vista: 'mapa', cd: 'No hubo apoyo económico o se reabrió antes de tiempo',
    when: st => has(st, 'sin_apoyo') || has(st, 'reapertura_temprana'), fx: { per: -10, con: -4 }, set: ['venta_informal'],
    lines: [{ w: 'bel', x: 'Tenemos tres casos nuevos en una semana. Todos compraron mariscos por redes sociales.' }, { w: 'narr', x: 'Este suceso es inventado para el juego.' }] },
  { id: 'e_otravez', after: 'n9', vista: 'mapa', cd: 'Nadie hizo nada con los nutrientes',
    when: st => !has(st, 'sabe_nutrientes') && !has(st, 'acuerdo_agro') && !has(st, 'prohibe_fert') && !has(st, 'reduce_descarga'), fx: { eco: -6, ani: -3 }, set: ['rebrote'],
    lines: [{ w: 'tom', x: 'La floración volvió a crecer después de las lluvias de la semana. Los nutrientes siguen entrando.' }, { w: 'narr', x: 'Escenario hipotético del juego.' }] },
  { id: 'e_isidora', after: 'n5', vista: 'escena', cd: 'Personas en 30 o menos y sin alerta clínica',
    when: st => st.ind.per <= 30 && !has(st, 'alerta_clinica'), fx: { per: -10, con: -6 }, set: ['muerte'],
    lines: [{ w: 'bel', x: 'Uno de los adultos mayores graves murió esta madrugada. La UCI no alcanzó a recibirlo.' }, { w: 'narr', x: 'Este suceso es inventado para el juego. El enunciado no informa muertes.' }] },
  { id: 'e_reabre', after: 'n12', vista: 'escena', cd: 'Se reabrió en fecha fija sin muestras por especie',
    when: st => has(st, 'reapertura_fecha') && !sabe(st, 'especies'), fx: { per: -10, con: -6, agr: -4 }, set: ['casos_reapertura'],
    lines: [{ w: 'bel', x: 'Hubo cuatro intoxicaciones el fin de semana de la reapertura.' }, { w: 'narr', x: 'Este suceso es inventado para el juego.' }] }
];

const ENDINGS = [
  { id: 'colapso', tipo: 'colapso', t: 'Se nos fue de las manos', cd: 'Dos o más indicadores en 20 o menos entre personas, fauna marina, confianza, datos, coordinación y sustento (se revisa después de cada decisión)',
    when: st => ['per', 'ani', 'con', 'sab', 'coo', 'agr'].filter(k => st.ind[k] <= 20).length >= 2,
    x: 'Cada problema sin resolver alimentó al siguiente. La venta informal siguió, la gente dejó de avisar y cada servicio se defendió solo. Cuando la floración terminó, nadie sabía bien qué había pasado.' },
  { id: 'luto', tipo: 'triste', t: 'La bahía de luto', cd: 'Hubo una muerte o nuevos casos por venta informal o reapertura, y personas en 35 o menos',
    when: st => (has(st, 'muerte') || has(st, 'casos_reapertura') || has(st, 'venta_informal')) && st.ind.per <= 35,
    x: 'La floración se llevó una vida que se pudo cuidar. En Bahía del Sol ya no se pregunta quién tuvo la culpa, sino por qué nadie llegó antes.' },
  { id: 'equivocado', tipo: 'triste', t: 'Culpamos sin medir', cd: 'Se culpó a la salmonera o a la familia sin investigar, y la verdad de la partida no lo respaldaba',
    when: st => (has(st, 'culpa_salmonera') && !sabe(st, 'riles') && es(st, 'riles', 'cumple')) || (has(st, 'culpa_familia') && es(st, 'procedencia', 'habilitado')),
    x: 'El equipo apuntó con el dedo antes de mirar los datos. La comunidad tuvo un culpable por un tiempo, pero la floración y las fallas reales siguieron ahí, sin que nadie las corrigiera.' },
  { id: 'tarde', tipo: 'triste', t: 'Los datos llegaron tarde', cd: 'Datos 70 o más, con personas o fauna marina en 35 o menos',
    when: st => st.ind.sab >= 70 && (st.ind.per <= 35 || st.ind.ani <= 35),
    x: 'El equipo terminó sabiendo casi todo: de dónde vinieron las almejas, qué descargó cada fuente, de qué murió cada animal. Pero mientras se juntaban los datos, la gente y la fauna siguieron expuestas.' },
  { id: 'hambre', tipo: 'triste', t: 'Sanos, pero sin sustento', cd: 'Sustento en 25 o menos',
    when: st => st.ind.agr <= 25,
    x: 'Nadie más se intoxicó, pero muchas familias de pescadores y recolectoras dejaron el mar. La emergencia sanitaria fue también una emergencia económica, y esa parte quedó sin resolver.' },
  { id: 'marvacio', tipo: 'triste', t: 'Reabrimos con la bahía enferma', cd: 'Sustento 55 o más, con mar y bahía en 30 o menos',
    when: st => st.ind.agr >= 55 && st.ind.eco <= 30,
    x: 'La caleta volvió a trabajar y el comercio se recuperó. Pero los nutrientes siguen entrando y el agua sigue caliente: la próxima floración ya está en camino.' },
  { id: 'desconfianza', tipo: 'abierto', t: 'Nadie nos cree', cd: 'Confianza en 25 o menos',
    when: st => st.ind.con <= 25,
    x: 'El equipo acertó en varias cosas, pero la comunidad dejó de escucharlo. La próxima alerta va a correr más lento que el próximo audio.' },
  { id: 'mitad', tipo: 'abierto', t: 'Una salud a medias', cd: 'Uno de estos indicadores en 70 o más y otro en 40 o menos: personas, fauna marina o mar y bahía',
    when: st => { const v = ['per', 'ani', 'eco'].map(k => st.ind[k]); return v.some(x => x >= 70) && v.some(x => x <= 40); },
    x: 'El equipo cuidó muy bien una parte del problema y descuidó otra. En una floración, lo que le pasa al mar, a los lobos marinos y a las personas termina siendo lo mismo.' },
  { id: 'preparados', tipo: 'feliz', t: 'Sabemos antes que los niños', cd: 'Personas, confianza y coordinación en 55 o más; mar y bahía en 45 o más; cuatro o más vacíos del caso investigados, y al menos dos de estas medidas funcionando: vigilancia permanente, alerta temprana, trazabilidad, mesa permanente o monitoreo participativo',
    when: st => st.ind.per >= 55 && st.ind.con >= 55 && st.ind.coo >= 55 && st.ind.eco >= 45 && Object.keys(VERDADES).filter(k => sabe(st, k)).length >= 4 && ['vig_perm', 'alerta_temprana', 'trazabilidad', 'mesa_perm', 'monitoreo_participativo'].filter(f => has(st, f)).length >= 2,
    x: 'La floración va a volver. Pero ahora Rosa y sus compañeras muestrean los puntos que antes nadie miraba, el hospital ve los casos en el mismo tablero que los resultados del mar, y una almeja vendida dice de dónde salió.' },
  { id: 'resiste', tipo: 'feliz', t: 'La bahía resiste', cd: 'Personas, fauna marina y mar y bahía en 50 o más, y confianza en 45 o más',
    when: st => ['per', 'ani', 'eco'].every(k => st.ind[k] >= 50) && st.ind.con >= 45,
    x: 'Hubo pérdidas que no se pueden deshacer, pero la bahía, su fauna y su gente salieron adelante juntas. El equipo aprendió que la toxina viaja del agua a la mesa y que nadie podía con esto solo.' },
  { id: 'abierto', tipo: 'abierto', t: 'La marea vuelve', cd: 'Ninguno de los anteriores',
    when: () => true,
    x: 'Hubo aciertos y hubo costos. La floración terminó, pero lo que no se resolvió esta vez va a volver con el próximo verano caliente.' }
];
/* el suceso e_reabre nombra la especie de la partida */
EVENTS.find(e => e.id === 'e_reabre').lines = [{ w: 'bel', get x() { return 'Hubo cuatro intoxicaciones el fin de semana de la reapertura. Todas por ' + ((VER_ACT && VER_ACT.especies === 'chorito') ? 'choritos' : 'almejas') + ', la especie que todavía tenía toxina.'; } }, { w: 'narr', x: 'Este suceso es inventado para el juego.' }];

const MESA_DEC = {
  ask: 'Primera sesión de la mesa: ¿qué priorizará en su plan de trabajo?',
  opts: [
    { t: 'Las personas primero: alerta clínica, búsqueda de expuestos y control de la venta', fx: { per: 6, coo: 3 }, set: ['alerta_clinica', 'control_venta'], abre: 'El hospital y la fiscalización trabajarán con la misma lista de sectores cerrados.' },
    { t: 'Los vacíos primero: muestrear cada sector y especie, la descarga de la planta y los ríos', fx: { sab: 10 }, set: ['muestreo_sectores'], abre: 'Cada vez que investigues un vacío del caso, tendrás más apoyo de laboratorio.' },
    { t: 'Las familias del mar primero: apoyo para pescadores y recolectoras, inscritas o no', fx: { agr: 6, con: 4 }, set: ['incluye_recolectoras'], abre: 'Rosa y sus compañeras tendrán dónde inscribirse cuando llegue el apoyo.' },
    { t: 'El mar primero: reducir descargas y fertilización mientras dura la floración', fx: { eco: 8, agr: -2 }, set: ['reduce_descarga'], abre: 'La planta y los agricultores llegarán a la siguiente reunión con una propuesta.' }
  ]
};

const INST_PRESION = { per: -1, ani: -1, eco: -1, agr: -1 };
const INST = [
  { id: 'iSeremi', after: 'n1', date: 'Semana 1 · miércoles', rol: 'Seremi de Salud del Biobío', escena: 'sala', hipotetico: true,
    ask: 'Tienes catorce intoxicados. ¿Qué firmas hoy?',
    opts: [
      { t: 'Una alerta sanitaria con prohibición de extraer y vender mariscos de la bahía', fx: { per: 8, agr: -6 }, set: ['cierre_total'] },
      { t: 'Una alerta sanitaria y recursos para la búsqueda activa de casos', fx: { per: 6, sab: 4 }, set: ['busqueda_activa'] },
      { t: 'Nada hasta tener los resultados del laboratorio', fx: { per: -6, con: -4 } },
      { t: 'Un comunicado pidiendo no consumir mariscos, sin prohibición', fx: { per: 2, con: -1 } }] },
  { id: 'iSMA', after: 'n3', date: 'Semana 1 · sábado', rol: 'Jefe/a regional de la SMA', escena: 'planta', hipotetico: true,
    ask: 'La municipalidad denuncia a la planta salmonera. ¿Qué haces?',
    opts: [
      { t: 'Inspeccionar sin aviso y tomar muestras del efluente', fx: { sab: 6, con: 3 }, inv: 'riles' },
      { t: 'Pedirle a la empresa su último informe de autocontrol', fx: { sab: -2, con: -3 } },
      { t: 'Dictar medidas provisionales de inmediato, antes de muestrear', fx: { eco: 3, agr: -4, coo: -2 } },
      { t: 'Archivar la denuncia: la floración es natural', fx: { con: -6, eco: -3 } }] },
  { id: 'iplan', after: 'n9', date: 'Semana 5', rol: 'Coordinador/a de monitoreo de la mesa Una Salud', escena: 'terreno', tipo: 'plan', hipotetico: true,
    ask: 'Tienes tres equipos durante un mes. Arma el plan de monitoreo: dónde, qué, quién y cada cuánto.' },
  { id: 'iAlcalde', after: 'n8', date: 'Semana 4', rol: 'Alcalde/sa de Bahía del Sol', escena: 'caleta', hipotetico: true,
    ask: 'Las recolectoras llegan a la municipalidad. ¿Qué haces?',
    opts: [
      { t: 'Abrir un registro municipal de recolectoras para que accedan al apoyo', fx: { agr: 5, con: 6 }, set: ['registro', 'incluye_recolectoras'] },
      { t: 'Decirles que es tema del gobierno central', fx: { con: -6 } },
      { t: 'Contratar a algunas para retirar la fauna muerta de las playas', fx: { agr: 4, per: 2 }, set: ['retiro'] },
      { t: 'Repartir cajas de alimentos esta semana', fx: { agr: 3, con: 2 } }] },
  { id: 'iMinistro', after: 'n11', date: 'Semana 7', rol: 'Ministro/a de Salud', escena: 'prensa', hipotetico: true,
    ask: 'El caso de Bahía del Sol llega a la prensa nacional. ¿Qué anuncias?',
    opts: [
      { t: 'Lo que se sabe, lo que se investigó y lo que todavía no se sabe, con los datos por sector', fx: { con: 9, coo: 3 } },
      { t: 'Que la situación está controlada', fx: { con: -6 } },
      { t: 'Un plan nacional de vigilancia de la recolección informal', fx: { per: 5, sab: 4 }, set: ['vig_perm'] },
      { t: 'Que la culpa es de la salmonera', fx: st => ({ con: es(st, 'riles', 'excede') ? 1 : -6, coo: -5 }), set: ['culpa_salmonera'] }] },
  { id: 'imedidas', after: 'n12', date: 'Semana 10', rol: 'Ministro/a de Salud, junto a Medio Ambiente y Economía', escena: 'sala', tipo: 'paquete', hipotetico: true,
    ask: 'Arma el paquete de medidas Una Salud para la próxima temporada. Elige una medida para las personas, una para los animales y una para el ambiente.',
    grupos: [
      { k: 'hum', t: 'Salud de las personas', opts: [
        { t: 'Hacer obligatorias la notificación y la encuesta de procedencia en cada intoxicación por mariscos', fx: { per: 5, sab: 4 }, set: ['trazabilidad'] },
        { t: 'Educar en escuelas y caletas: la cocción no sirve', fx: { per: 5, con: 3 } },
        { t: 'Prohibir la recolección de orilla', fx: { per: 3, agr: -6, con: -5 } },
        { t: 'Mantener solo lo que ya existe', fx: { per: -2 } }] },
      { k: 'ani', t: 'Salud de los animales', opts: [
        { t: 'Crear una red de varamientos con necropsias y análisis de toxinas', fx: { ani: 6, sab: 3 } },
        { t: 'Crear un protocolo de bienestar animal para la fauna agonizante', fx: { ani: 5, con: 2 } },
        { t: 'Retirar a los lobos marinos de las caletas', fx: { ani: -4, con: -2 } },
        { t: 'No sumar medidas nuevas para los animales', fx: { ani: -4 } }] },
      { k: 'amb', t: 'Salud del ambiente', opts: [
        { t: 'Monitorear los nutrientes en ríos y emisarios, con datos públicos', fx: { eco: 6, sab: 3 } },
        { t: 'Fijar un calendario de fertilización según el riesgo de floración', fx: { eco: 5, agr: -2 } },
        { t: 'Revisar los permisos de descarga de toda la costa', fx: { eco: 5, coo: -1 } },
        { t: 'Esperar a que el mar se recupere solo', fx: { eco: -5 } }] }] }
];
INST.find(x => x.id === 'iMinistro').opts[3].fx = { con: -4, coo: -5 };

const PLAN = {
  puntos: [['orilla', 'Puntos de recolección de orilla', 'h'], ['caleta', 'Caleta y feria', 'h'], ['bancos', 'Bancos de mariscos', 'a'], ['playas', 'Playas con fauna varada', 'a'], ['rios', 'Desembocadura de los ríos', 'm'], ['emisario', 'Emisario de la planta', 'm'], ['mar', 'Mar abierto (referencia)', 'm']],
  matrices: [['pacientes', 'Pacientes y su encuesta de consumo', 'h'], ['mariscos', 'Toxina en mariscos por especie', 'a'], ['fauna', 'Necropsias de fauna marina', 'a'], ['fito', 'Conteo de fitoplancton', 'm'], ['nutr', 'Nitrógeno y fósforo', 'm'], ['oxi', 'Temperatura y oxígeno', 'm']],
  quien: [['seremi', 'Seremi de Salud', ['pacientes', 'mariscos']], ['sernapesca', 'Sernapesca', ['mariscos', 'fauna']], ['sma', 'SMA', ['nutr', 'oxi']], ['ifop', 'IFOP', ['fito', 'nutr', 'oxi', 'mariscos'], 'indep'], ['univ', 'Universidad', ['fito', 'nutr', 'oxi', 'fauna', 'mariscos'], 'indep'], ['planta', 'La propia planta salmonera', ['nutr'], 'interesado']],
  cada: [['una', 'Una sola vez'], ['semanal', 'Una vez por semana'], ['diaria', 'Todos los días']],
  maxPuntos: 3, maxMatrices: 3,
  contraste: ['rios', 'emisario'], contrasteNota: 'Comparas la desembocadura de los ríos con el emisario: así se separan las fuentes de nutrientes.', sinContrasteNota: 'Si no comparas los ríos con el emisario, no sabrás de dónde vienen los nutrientes.',
  revela: [[s => (s.puntos || []).includes('rios') && (s.puntos || []).includes('emisario') && (s.matrices || []).includes('nutr'), 'nutrientes'], [s => (s.matrices || []).includes('mariscos') && (s.puntos || []).includes('bancos'), 'especies'], [s => (s.matrices || []).includes('fauna'), 'fauna']]
};

/* Lugares del mapa (todos ficticios) y nodo en que aparecen */
const MAPA = { titulo: 'Bahía del Sol', sub: 'Comuna ficticia de la Región del Biobío', lugares: [['La caleta', 'n0'], ['El hospital', 'n1'], ['La planta salmonera', 'n3'], ['Roquería de las almejas', 'n4'], ['Playa de los lobos', 'n6'], ['Desembocadura del río', 'n9']], mide: ['muestreo_sectores', 'vigilancia', 'sabe_nutrientes', 'sabe_especies', 'vig_perm', 'monitoreo_participativo'] };

const FASES = { 1: 'Fase 1 · La floración (semana 1)', 2: 'Fase 2 · La niña (semanas 2 y 3)', 3: 'Fase 3 · El costo (semanas 4 a 7)', 4: 'Fase 4 · Reabrir (semanas 9 a 12)' };
const TXT = {
  lead: 'El cuarto simulador lleva al aula el Caso N.º 2 de la evaluación sumativa 3: una floración de Alexandrium catenella en Bahía del Sol, una comuna ficticia del Biobío. Hay 14 intoxicaciones, una niña de 7 años grave, 300 familias de pesca artesanal sin trabajo y una planta salmonera bajo sospecha. Ningún final es «correcto»: cada uno muestra qué pasó con las personas, la fauna marina y la bahía.',
  vistas: '<b>Mapa:</b> la bahía con la caleta, el hospital, la planta, la roquería y la desembocadura. <b>Escena:</b> conversaciones en el hospital, la planta, la radio y la sala de la mesa. <b>Pixel:</b> recorridos por la caleta, la orilla y la playa de los lobos.',
  revisar: [
    '<b>Caso ficticio:</b> el juego dice al inicio que Bahía del Sol es un caso docente ficticio y que los datos reales de contexto (ISP, Minsal, Comisión Marea Roja 2016) son de otros lugares de Chile.',
    '<b>Límite de 80 µg:</b> los informes de los estudiantes citan un límite de 80 µg de toxina por 100 g de carne. No lo pude leer en el reglamento vigente, así que el juego habla de «el límite sanitario» sin cifra. Si me pasas la fuente, lo sumo.',
    '<b>Vacíos del caso:</b> son seis (procedencia de las almejas, descarga de la planta, origen de los nutrientes, síntomas respiratorios, causa de muerte de la fauna, toxina por especie). En cada partida el juego sortea qué era verdad. ¿Quieres sumar o quitar alguno?',
    '<b>Sucesos inventados:</b> la muerte de un adulto mayor, la demanda de la salmonera, el lobo marino que muerde a un niño y los casos de la reapertura son inventados y van rotulados. El enunciado no informa muertes.',
    '<b>Sin dosis:</b> el juego no da tratamientos ni dosis; solo dice que la saxitoxina no tiene antídoto y el tratamiento es de soporte.',
    '<b>Equilibrio:</b> los valores de cada efecto y los umbrales de los finales son una primera propuesta y se ajustan fácil.'
  ]
};

/* ---------- motor VIBRA (casos docentes de la evaluación 3) ----------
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
function agrDe(o) { return (o.set || []).reduce((a, f) => a + (AGR_SET[f] || 0), 0); }
function fxOf(o, st) { if (st && st.ver) VER_ACT = st.ver; const b = typeof o.fx === 'function' ? o.fx(st) : (o.fx || {}); if (b.agr !== undefined) return b; const a = agrDe(o); return a ? { ...b, agr: a } : b; }
const NIVELES = { terreno: 'Terreno', fisc: 'Fiscalización', reg: 'Regional', nac: 'Nacional' };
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
  const order = final ? ENDINGS : ENDINGS.filter(e => e.id === 'colapso');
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
  (o.set || []).forEach(f => st.flags.push(f));
  if (o.inv) investigar(st, o.inv);
  const res = o.inv ? RESULTADOS[o.inv][st.ver[o.inv]].t : '';
  st.path.push({ node: n.id, date: n.date, ask: n.ask, a: o.t + (res ? ' → ' + res : ''), nivel: o.nivel || '', mesa: !!o.mesa, cargo: st.nivel, tiempo: !!o.tiempo, inv: o.inv || '' });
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

/* Primera sesión de la mesa Una Salud */
const mesaPendiente = st => !st.end && has(st, 'mesa') && !st.mesaHecha;
function decidirMesa(st, i) {
  const o = MESA_DEC.opts[i]; st.mesaHecha = true;
  apply(st, o.fx); (o.set || []).forEach(f => st.flags.push(f));
  const prev = st.path.filter(p => !p.ev).slice(-1)[0];
  st.path.push({ node: 'mesa', date: prev ? prev.date : '', ask: MESA_DEC.ask, a: o.t, mesaDec: true, cargo: st.nivel });
  return o;
}

/* Ruta institucional */
const INST_PESO = 0.5;
const instFx = o => Object.fromEntries(Object.entries(o.fx).map(([k, v]) => [k, Math.round(v * INST_PESO)]).filter(([, v]) => v !== 0));
const instPendiente = st => st.end ? null : INST.find(x => x.after === st.prevNode && !(st.instHechos || []).includes(x.id)) || null;
function decidirInst(st, i) {
  const m = instPendiente(st); if (!m) return null; const o = m.opts[i];
  st.instHechos = (st.instHechos || []).concat(m.id);
  const fx = { ...instFx(o) }; Object.entries(INST_PRESION).forEach(([k, v]) => { fx[k] = (fx[k] || 0) + v; });
  apply(st, fx); (o.set || []).forEach(f => st.flags.push(f));
  if (o.inv) investigar(st, o.inv);
  st.path.push({ node: m.id, inst: true, date: m.date, rol: m.rol, ask: m.ask, a: o.t + (o.inv ? ' → ' + RESULTADOS[o.inv][st.ver[o.inv]].t : ''), cargo: st.nivel });
  st.end = endCheck(st, false);
  return { m, o, fx };
}

/* Plan de muestreo: dónde, qué, quién y cada cuánto. Reglas del juego, no datos reales.
   PLAN.puntos y PLAN.matrices: [clave, nombre, dimensión h|a|m]; PLAN.quien: [clave, nombre, matrices que sabe medir] */
const DIMN = { h: 'a las personas', a: 'a los animales', m: 'al ambiente' };
function planFx(sel) {
  const P = sel.puntos || [], M = sel.matrices || [], fx = { sab: 0, eco: 0, ani: 0, per: 0, con: 0, coo: 0 }, notas = [];
  const dimP = new Set(P.map(k => (PLAN.puntos.find(x => x[0] === k) || [])[2])), dimM = new Set(M.map(k => (PLAN.matrices.find(x => x[0] === k) || [])[2]));
  fx.sab += 2 * P.length + 2 * M.length;
  if (dimM.has('h')) fx.per += 3; if (dimM.has('a')) fx.ani += 2; if (dimM.has('m')) fx.eco += 2;
  if (dimM.size === 3) { fx.sab += 4; fx.coo += 3; notas.push('Cubres personas, animales y ambiente: un plan Una Salud.'); }
  else notas.push('El plan deja fuera ' + ['h', 'a', 'm'].filter(d => !dimM.has(d)).map(d => DIMN[d]).join(' y ') + '.');
  if (P.length > 1 && dimP.size === 1) notas.push('Todos tus puntos miran lo mismo: no podrás comparar.');
  if (PLAN.contraste && PLAN.contraste.every(k => P.includes(k))) { fx.sab += 4; notas.push(PLAN.contrasteNota); }
  else if (PLAN.contraste) notas.push(PLAN.sinContrasteNota);
  const q = (PLAN.quien.find(x => x[0] === sel.quien) || []);
  if (q[3] === 'interesado') { fx.con -= 5; notas.push('Que mida solo la parte interesada resta confianza.'); }
  else if (q[3] === 'indep') { fx.con += 3; notas.push('Un laboratorio independiente da confianza.'); }
  const fuera = M.filter(m => !(q[2] || []).includes(m));
  if (q.length && fuera.length === 0) { fx.coo += 3; notas.push('El organismo elegido es el que sabe medir eso.'); }
  else if (q.length) { fx.coo -= 2; notas.push('El organismo elegido no suele medir ' + fuera.map(m => (PLAN.matrices.find(x => x[0] === m) || [m, m])[1].toLowerCase()).join(', ') + ': conviene sumar a otro.'); }
  if (sel.cada === 'una') { fx.sab -= 3; notas.push('Una sola ronda no muestra si el problema sube o baja.'); }
  else if (sel.cada === 'diaria') { fx.sab += 3; fx.coo -= 2; notas.push('Muestrear todos los días da buena serie, pero agota a los equipos.'); }
  Object.keys(fx).forEach(k => { if (!fx[k]) delete fx[k]; });
  return { fx, notas };
}
function decidirPlan(st, sel) {
  const m = instPendiente(st); if (!m || m.tipo !== 'plan') return null;
  const r = planFx(sel); const fx = { ...r.fx }; Object.entries(INST_PRESION).forEach(([k, v]) => { fx[k] = (fx[k] || 0) + v; });
  st.instHechos = (st.instHechos || []).concat(m.id);
  apply(st, fx); st.flags.push('vigilancia');
  (PLAN.revela || []).forEach(([cond, k]) => { if (cond(sel)) { investigar(st, k); r.notas.push('Con este plan se cierra un vacío del caso: ' + RESULTADOS[k][st.ver[k]].t + '.'); } });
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
  if (activas === 3) { add({ coo: 3, con: 2 }); notas.push('Las tres dimensiones a la vez: el paquete se coordina mejor (coordinación +3, confianza +2).'); }
  else notas.push('Una de las tres quedó sin medida: el paquete pierde fuerza.');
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
