/* VIBRA: Alto Nevado (nombre de trabajo) — guion y árbol de decisiones, propuesta 1
   Caso docente FICTICIO de la Evaluación Sumativa 3 de «Actualización disciplinar en Una Salud» (Magíster en Una Salud, UST):
   comuna ficticia de Alto Nevado, brote de leptospirosis tras lluvias extremas, estero Las Perdices y plantel porcino BioPork.
   Los datos del enunciado se usan tal como vienen. Lo que el enunciado no informa (y los informes de los estudiantes señalan)
   queda como VACÍO: el juego sortea en cada partida qué era verdad y el jugador puede investigarlo.
   Los datos reales de contexto van en REAL y FICHAS, siempre con fuente (SRC). Personajes, diálogos y resultados: inventados. */

const CASO = { id: 'alto', titulo: 'VIBRA: Alto Nevado', periodo: 'doce semanas después de las lluvias extremas', ficticio: true };

const IND = [
  { k: 'per', n: 'Personas', d: 'La salud de quienes viven junto al estero: niñas y niños que juegan en las pozas, trabajadores agrícolas y familias que usan el agua del estero o de pozos.', up: 'Notificar y tratar a tiempo, buscar casos, entregar agua segura, evitar el contacto con aguas anegadas y proteger a quien trabaja en el barro.', dn: 'Esperar el laboratorio para tratar, negar el rumor del agua sin medirla o dejar que los niños jueguen en las pozas.' },
  { k: 'ani', n: 'Animales', d: 'La salud y el bienestar de perros, bovinos, cerdos y fauna silvestre del valle, también cuando se discute sacrificarlos o envenenar roedores.', up: 'Diagnosticar y tratar, vacunar, controlar los roedores sin matar a la fauna y sacrificar solo con criterio.', dn: 'Sacrificar sin diagnóstico, envenenar roedores en masa o dejar a los perros enfermos sin atención.' },
  { k: 'eco', n: 'Agua y ambiente', d: 'El estado del estero Las Perdices, las lagunas, los suelos y el vertedero informal. Es el color del estero en el mapa.', up: 'Medir aguas arriba y abajo, fiscalizar purines y antibióticos, cerrar el vertedero y recuperar la ribera.', dn: 'Seguir descargando, mantener el vertedero o dejar de medir cuando el tema sale de las noticias.' },
  { k: 'con', n: 'Confianza', d: 'Cuánto cree la comunidad en lo que dicen la Seremi, el SAG, la municipalidad y el equipo, y cuánto avisa de lo que ve.', up: 'Decir qué se sabe y qué no, publicar los resultados y escuchar a agricultores y vecinos.', dn: 'Decir que el agua está bien sin medirla, culpar sin pruebas o quedarse callado.' },
  { k: 'sab', n: 'Datos', d: 'Cuánto se sabe de verdad: el serovar, el origen de la contaminación, el estado del agua potable, el diagnóstico del niño y dónde están los casos. Aquí se cierran los vacíos del caso.', up: 'Diagnosticar en personas y animales, muestrear aguas arriba y abajo, comparar aislados y registrar la fecha y el lugar de cada caso.', dn: 'Suponer en vez de medir, tomar una sola muestra o no cruzar datos entre Salud y el SAG.' },
  { k: 'coo', n: 'Coordinación', d: 'Qué tan bien trabajan juntos Seremi de Salud, SAG, SMA, municipalidad, DGA, BioPork, agricultores, escuelas y vecinos.', up: 'Armar una mesa territorial, tener un solo vocero, compartir los datos y definir responsables claros.', dn: 'Que cada servicio trabaje por su lado, que la comunidad se divida y que circulen mensajes contradictorios.' },
  { k: 'agr', n: 'Sustento', d: 'El ingreso de los agricultores y crianceros del valle, de los trabajadores de BioPork y del comercio local.', up: 'Apoyar a quienes pierden animales o cosechas, tomar medidas proporcionadas y dar reglas claras a la empresa.', dn: 'Sacrificar sin dar apoyo, cerrar sin criterio o dejar correr rumores que hunden la venta de todo lo del valle.' }
];
const IND_REGLA = 'Cada indicador va de 0 a 100. Los indicadores cambian con cada decisión y con la presión del brote. No hay puntaje: ellos deciden cómo termina tu partida. Si dos o más indicadores caen a 20 o menos, la situación se escapa de las manos. Cuentan personas, animales, confianza, datos, coordinación y sustento.';

const GLOSARIO = [
  ['Leptospirosis', 'Enfermedad causada por bacterias Leptospira', 'Pasa de animales a personas por la orina, el agua o el barro contaminados. Puede ser leve o muy grave.'],
  ['Leptospira interrogans', 'Especie de bacteria que causa la leptospirosis', 'Se divide en serovares. Cada uno suele tener su propio animal reservorio.'],
  ['Serovar', 'Variante de Leptospira', 'Se distingue por sus antígenos. Conocer el serovar orienta sobre qué animal mantiene el brote.'],
  ['Reservorio', 'Animal que mantiene la bacteria', 'La lleva y la elimina por la orina, muchas veces sin enfermar.'],
  ['MAT', 'Prueba de aglutinación microscópica', 'Prueba de referencia para la leptospirosis: mide anticuerpos contra cada serovar.'],
  ['PCR', 'Reacción en cadena de la polimerasa', 'Detecta el material genético de la bacteria.'],
  ['Zoonosis', 'Enfermedad que pasa de animales a personas', 'La leptospirosis es una zoonosis.'],
  ['UFC', 'Unidades formadoras de colonias', 'Cuenta bacterias vivas en una muestra. El caso informa E. coli sobre 2.000 UFC por 100 mL.'],
  ['E. coli', 'Escherichia coli', 'Bacteria del intestino. En el agua indica contaminación fecal, de personas o de animales.'],
  ['BLEE (ESBL)', 'Betalactamasas de espectro extendido', 'Enzimas que hacen a una bacteria resistente a muchos antibióticos.'],
  ['SHU', 'Síndrome hemolítico urémico', 'Complicación grave de algunas E. coli productoras de toxina, sobre todo en niños. Daña la sangre y el riñón.'],
  ['Purines', 'Mezcla de heces, orina y agua de un plantel', 'Se acumulan en pozos y se usan como abono. Con una inundación pueden llegar al estero.'],
  ['Seremi', 'Secretaría Regional Ministerial', 'Representa a un ministerio en la región. La Seremi de Salud vigila los casos y el agua potable.'],
  ['SAG', 'Servicio Agrícola y Ganadero', 'Vela por la salud de los animales. En el caso, su laboratorio identificó la bacteria.'],
  ['SMA', 'Superintendencia del Medio Ambiente', 'Fiscaliza que las empresas cumplan sus permisos ambientales, como la RCA de BioPork.'],
  ['RCA', 'Resolución de calificación ambiental', 'El permiso ambiental de un proyecto, con sus condiciones.'],
  ['DGA', 'Dirección General de Aguas', 'Administra los derechos y la información de las aguas.'],
  ['APR', 'Agua potable rural', 'Sistemas comunitarios que entregan agua potable en zonas rurales.'],
  ['DS 7', 'Decreto Supremo 7 de 2019 del Minsal', 'Reglamento de enfermedades de notificación obligatoria. La leptospirosis se notifica de inmediato ante la sospecha.'],
  ['DS 90', 'Decreto Supremo 90 de 2000', 'Norma que fija los límites de contaminantes en las descargas de residuos líquidos a aguas superficiales.'],
  ['Rodenticida', 'Veneno para roedores', 'Puede matar también a aves rapaces, zorros y perros que comen roedores envenenados.'],
  ['Una Salud', 'Enfoque One Health', 'La salud de las personas, los animales y el ambiente es una sola y se trabaja en conjunto.'],
  ['Vacío del caso', 'Dato que el enunciado no informa', 'En el juego puedes investigarlo. El resultado es inventado y cambia en cada partida.']
];

const START = { per: 58, ani: 50, eco: 48, con: 40, sab: 20, coo: 30, agr: 55 };

const SRC = {
  caso: { t: 'Torres Arévalo, Á. (2026). Casos. Evaluación sumativa 40 %, Magíster en Una Salud, Universidad Santo Tomás. Caso N.º 1: La encrucijada de Alto Nevado (caso docente ficticio).', u: '' },
  ds7: { t: 'Ministerio de Salud, Decreto 7 de 2019 (12-03-2019, publicado el 24-01-2020). Reglamento sobre notificación de enfermedades transmisibles de declaración obligatoria y su vigilancia', u: 'https://faolex.fao.org/docs/pdf/chi206424.pdf' },
  opsLepto: { t: 'Organización Panamericana de la Salud, 2017. Leptospirosis: hoja informativa', u: 'https://paho.org/sites/default/files/Leptospirosis-hoja-informativa-abril-2017.pdf' },
  putz20: { t: 'Putz E. J. y Nally J. E., 2020. Investigating the immunological and biological equilibrium of reservoir hosts and pathogenic Leptospira. Frontiers in Microbiology 11:2005', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7456838' },
  msdCerdos: { t: 'Manual MSD de veterinaria. Leptospirosis en cerdos', u: 'https://www.msdvetmanual.com/es/enfermedades-infecciosas/leptospirosis/leptospirosis-en-cerdos' }
};

/* Datos reales de contexto: no ocurren en Alto Nevado (que es ficticia), pero son ciertos. */
const REAL = {
  rInundacion: { date: 'OPS, 2017', x: 'La leptospirosis tiene potencial epidémico, sobre todo después de lluvias intensas o inundaciones. Las personas se infectan al tener contacto con la orina de animales infectados, o con agua o suelo contaminados. El contagio entre personas es muy raro.', s: ['opsLepto'], fx: {} },
  rNotifica: { date: 'Chile, Decreto 7 de 2019', x: 'En Chile la leptospirosis es de notificación inmediata: se notifica ante la sospecha clínica, sin esperar la confirmación del laboratorio.', s: ['ds7'], fx: {} },
  rTratar: { date: 'OPS, 2017', x: 'Ante un caso sospechoso, lo ideal es empezar el antibiótico antes del quinto día de enfermedad, sin esperar el laboratorio. La serología puede seguir negativa hasta una semana después de los primeros síntomas.', s: ['opsLepto'], fx: {} },
  rReservorios: { date: 'Literatura científica, 2020', x: 'Cada serovar suele tener su reservorio: las ratas mantienen Icterohaemorrhagiae y Copenhageni; los perros, Canicola, y los bovinos, Hardjo. Por eso el serovar orienta la búsqueda del origen.', s: ['putz20'], fx: {} },
  rCerdos: { date: 'Manual MSD de veterinaria', x: 'Los cerdos mantienen los serovares Pomona y Bratislava. Icterohaemorrhagiae y Canicola les llegan de forma accidental. En las cerdas, el signo más común es el aborto en las últimas semanas de gestación.', s: ['msdCerdos'], fx: {} }
};

const VERDADES = {
  serovar: { n: 'Qué serovar de Leptospira circula', vacio: 'El caso dice «Leptospira interrogans serovar ı»: el serovar quedó incompleto. Tampoco dice de qué animal salió la muestra.', op: [['ictero', 0.4], ['pomona', 0.35], ['canicola', 0.25]] },
  agua: { n: 'Si el agua potable está contaminada', vacio: 'El caso solo informa «rumores» sobre el agua potable. No hay muestras de la red ni de los pozos.', op: [['segura', 0.6], ['contaminada', 0.4]] },
  origen: { n: 'De dónde vienen el E. coli y la tetraciclina del estero', vacio: 'El caso informa E. coli sobre 2.000 UFC/100 mL y restos de tetraciclina. Pero no dice dónde ni cuándo se muestreó, ni compara aguas arriba y abajo del plantel.', op: [['biopork', 0.4], ['mixto', 0.35], ['otro', 0.25]] },
  nino: { n: 'Qué tiene el niño de 9 años', vacio: 'El caso no dice el diagnóstico del niño ni si está entre los 12 casos confirmados.', op: [['lepto', 0.6], ['shu', 0.4]] },
  casos: { n: 'Dónde y cuándo se enfermaron los 12 casos', vacio: 'El caso no da fechas de inicio, lugares, ocupación ni exposición de los casos. Así no se puede calcular cuánto aumentaron ni dónde.', op: [['pozas', 0.5], ['trabajo', 0.5]] },
  aves: { n: 'De qué murieron las aves acuáticas', vacio: 'El caso informa aves muertas en las lagunas, sin necropsias ni análisis.', op: [['botulismo', 0.5], ['contaminacion', 0.5]] }
};
const RESULTADOS = {
  serovar: {
    ictero: { t: 'el serovar es Icterohaemorrhagiae, de las ratas', x: 'Se hizo la prueba de aglutinación microscópica en personas y perros, y PCR en riñones de roedores capturados junto al vertedero. Ambas apuntan al serovar Icterohaemorrhagiae, cuyo reservorio clásico es la rata. En este brote, el vertedero informal y la inundación pesan más que el plantel.', fx: { sab: 8 } },
    pomona: { t: 'el serovar es Pomona, de los cerdos', x: 'La prueba de aglutinación microscópica en personas, bovinos y cerdas de BioPork apunta al serovar Pomona, que mantienen los cerdos. Las cerdas del plantel que abortaron tienen títulos altos. Una vía probable son los purines que arrastró la inundación.', fx: { sab: 8 }, set: ['pomona_biopork'] },
    canicola: { t: 'el serovar es Canicola, de los perros', x: 'La prueba de aglutinación microscópica en personas y en los perros con ictericia apunta al serovar Canicola, que mantienen los perros. Hay muchos perros sin dueño y sin vacunar que beben y orinan en las pozas.', fx: { sab: 8 } }
  },
  agua: {
    segura: { t: 'el agua potable cumple la norma', x: 'Las muestras de la red de agua potable rural y de los estanques salen sin E. coli y con cloro residual. El rumor era falso. Pero algunos pozos particulares sí salen contaminados.', fx: { sab: 6, con: 3 }, set: ['pozos_malos'] },
    contaminada: { t: 'el agua potable rural está contaminada', x: 'Dos de las cinco muestras del agua potable rural salen con E. coli: la inundación dañó una cámara y el cloro no alcanza. El rumor tenía base.', fx: { sab: 6, per: -3 }, set: ['agua_mala'] }
  },
  origen: {
    biopork: { t: 'la contaminación del estero sale sobre todo de BioPork', x: 'Aguas arriba del plantel, el estero sale casi limpio. Aguas abajo, el E. coli se multiplica por veinte y aparece la tetraciclina. Los aislados de E. coli BLEE del estero se parecen a los de los purines del plantel.', fx: { sab: 8 }, set: ['origen_biopork'] },
    mixto: { t: 'la contaminación viene del plantel y de fosas sépticas inundadas', x: 'Aguas arriba del plantel ya hay E. coli, que viene de las fosas sépticas desbordadas de las casas. Aguas abajo, el E. coli sube y aparece la tetraciclina del plantel. Las dos fuentes se suman.', fx: { sab: 8 }, set: ['origen_mixto'] },
    otro: { t: 'la contaminación no viene principalmente de BioPork', x: 'El E. coli ya está alto aguas arriba del plantel, por las fosas sépticas y el vertedero. La tetraciclina viene de una lechería río arriba, que la usa para tratar mastitis. Los aislados de BioPork no se parecen a los del estero.', fx: { sab: 8 }, set: ['origen_otro'] }
  },
  nino: {
    lepto: { t: 'el niño tiene leptospirosis grave', x: 'La PCR en sangre del niño sale positiva para Leptospira. Tiene compromiso renal y pulmonar. Jugó varias tardes en una poza junto a un sector con ratas. Sí forma parte del brote.', fx: { sab: 5 } },
    shu: { t: 'el niño tiene un síndrome hemolítico urémico, no leptospirosis', x: 'La PCR para Leptospira sale negativa. En sus deposiciones hay E. coli productora de toxina Shiga. Es un síndrome hemolítico urémico: tragó agua de la poza con contaminación fecal. No es parte del brote de leptospirosis, pero sí del mismo problema del agua.', fx: { sab: 5 }, set: ['nino_shu'] }
  },
  casos: {
    pozas: { t: 'los casos se concentran en familias junto a las pozas', x: 'Con las fechas de inicio y los domicilios se ve el patrón. De los 12 casos, 8 viven a menos de 300 metros de las pozas que dejó la inundación, y se enfermaron en las dos semanas que siguieron a las lluvias. Hay que vaciar o cercar las pozas.', fx: { sab: 6, per: 2 }, set: ['foco_pozas'] },
    trabajo: { t: 'los casos se concentran en trabajadores agrícolas', x: 'Con las fechas de inicio y la ocupación se ve el patrón. De los 12 casos, 7 son trabajadores que limpiaron canales y potreros inundados sin botas ni guantes. Hay que proteger a quienes trabajan en el barro.', fx: { sab: 6, per: 2 }, set: ['foco_trabajo'] }
  },
  aves: {
    botulismo: { t: 'las aves murieron de botulismo', x: 'Las necropsias de patos y taguas muestran botulismo aviar: el agua tibia y estancada, con materia orgánica, favorece a la bacteria que produce la toxina. No es leptospirosis.', fx: { sab: 5, eco: 2 } },
    contaminacion: { t: 'las aves murieron por el agua contaminada y sin oxígeno', x: 'Las necropsias de patos y taguas, y el análisis del agua de la laguna, muestran poco oxígeno y mucha materia orgánica después de que el agua arrastró residuos. No es leptospirosis.', fx: { sab: 5, eco: 2 } }
  }
};

const FICHAS = {
  notifica: { t: 'Notificar y tratar a tiempo', x: 'En Chile, la leptospirosis se notifica de inmediato ante la sospecha clínica (Decreto 7 de 2019). Según la OPS, lo ideal es empezar el antibiótico antes del quinto día, sin esperar el laboratorio, porque la serología puede seguir negativa durante la primera semana.', s: ['ds7', 'opsLepto'] },
  serovares: { t: 'Cada serovar tiene su reservorio', x: 'Las ratas mantienen Icterohaemorrhagiae y Copenhageni; los perros, Canicola; los bovinos, Hardjo, y los cerdos, Pomona y Bratislava. Conocer el serovar no prueba el origen, pero orienta dónde buscar. Con «serovar ı», como dice el caso, no se puede saber.', s: ['putz20', 'msdCerdos'] },
  transmision: { t: 'Cómo se transmite', x: 'Se transmite cuando la piel lastimada o las mucosas tocan la orina de animales infectados, o agua y barro contaminados. Los casos aumentan después de lluvias e inundaciones. El contagio entre personas es muy raro.', s: ['opsLepto'] },
  vacios: { t: 'Lo que el caso no dice', x: 'El enunciado no informa el serovar completo ni de qué animal salió la muestra. Tampoco dice si el agua potable está contaminada, dónde se tomaron las muestras del estero ni si se comparó aguas arriba y abajo del plantel. No da el diagnóstico del niño ni dice si está entre los 12 casos. Faltan las fechas y los lugares de los casos, y de qué murieron las aves. Los informes del curso los señalan como vacíos. En el juego puedes investigarlos, y el resultado cambia en cada partida.', s: ['caso'] }
};

const METALES = [
  { m: 'Casos confirmados de leptospirosis', med: '12', pot: 'Inicio del caso', rie: 'Enunciado', s: ['caso'] },
  { m: 'E. coli en el agua', med: 'Más de 2.000 UFC por 100 mL, sin lugar ni fecha', pot: 'Muestreo preliminar', rie: 'Enunciado (vacío)', s: ['caso'] },
  { m: 'Laboratorio del SAG', med: 'Leptospira interrogans «serovar ı», tetraciclina en agua y sedimentos, E. coli BLEE resistente a oxitetraciclina', pot: 'Inicio del caso', rie: 'Enunciado', s: ['caso'] },
  { m: 'Caso gatillante', med: 'Niño de 9 años grave tras jugar en una poza', pot: 'Semana 2 en el juego', rie: 'Enunciado', s: ['caso'] }
];

const PEOPLE = {
  narr: { n: 'Narrador', r: '' },
  tu: { n: 'Tú', r: 'Integrante del equipo (profesión que elige el jugador)' },
  jor: { n: 'Dr. Jorge Llanos', r: 'Médico del Cesfam de Alto Nevado' },
  pau: { n: 'Paula Fuentes', r: 'Médica veterinaria del SAG' },
  gla: { n: 'Doña Gladys', r: 'Agricultora y criancera, junta de vecinos del estero' },
  ben: { n: 'Benjamín', r: 'Niño de 9 años' },
  rod: { n: 'Rodrigo Mena', r: 'Gerente de operaciones de BioPork' },
  lui: { n: 'Luis', r: 'Trabajador agrícola temporero' },
  vio: { n: 'Violeta', r: 'Periodista de una radio local' },
  ant: { n: 'Antonia Rey', r: 'Directora de la escuela rural' }
};

/* fase 1: la crecida · fase 2: el niño · fase 3: las responsabilidades · fase 4: lo que queda */
const NODES = [
  { id: 'n0', fase: 1, date: 'Semana 1 · lunes', place: 'estero', vista: 'pixel', real: ['rInundacion'],
    lines: [
      { w: 'gla', x: 'El estero Las Perdices se salió y arrastró de todo: barro, basura del vertedero y el olor del chiquero de BioPork. Quedaron pozas por todos lados y los niños se bañan ahí.' },
      { w: 'pau', x: 'Hay ratas muertas y vivas por todas partes. Hay riesgo de leptospirosis.' }
    ],
    ask: 'El estero se desbordó y quedaron pozas junto a las casas. ¿Qué hace el equipo primero?',
    opts: [
      { t: 'Pedir que nadie juegue ni se bañe en las pozas, con letreros y visitas casa por casa', fx: { per: 7, con: 4 }, set: ['educa'], ficha: 'transmision' },
      { t: 'Repartir botas y guantes a quienes limpian canales y potreros', fx: { per: 5, agr: -1 }, set: ['epp'] },
      { t: 'Esperar a que bajen las aguas', fx: { per: -6, eco: -3 }, set: ['espera0'] },
      { t: 'Muestrear el agua de las pozas y del estero en varios puntos, con fecha y lugar', fx: { sab: 7, coo: -1 }, set: ['muestreo_agua'] },
      { nivel: 'terreno', t: 'Vaciar o cercar, con la junta de vecinos, las pozas más cercanas a las casas', fx: { per: 6, con: 5, coo: -2 }, set: ['pozas_cercadas'] },
      { nivel: 'fisc', t: 'Inspeccionar hoy el pozo de purines de BioPork para ver si rebalsó', fx: { sab: 4, eco: 3, con: 2 }, set: ['inspeccion0'] },
      { nivel: 'reg', t: 'Convocar a una mesa Una Salud a Salud, SAG, SMA, DGA, municipio, BioPork, agricultores y vecinos', fx: { coo: 12, con: 2 }, set: ['mesa'] },
      { nivel: 'nac', t: 'Pedir al ISP y al SAG refuerzo de laboratorio para diagnosticar leptospirosis en personas y animales', fx: { sab: 8, coo: 3 }, set: ['lab_refuerzo'] }
    ] },

  { id: 'n1', fase: 1, date: 'Semana 1 · miércoles', place: 'clinica', vista: 'escena', real: ['rNotifica', 'rTratar'],
    lines: [
      { w: 'jor', x: 'Tenemos doce casos confirmados de leptospirosis. Además, hay niños con diarrea y temporeros con fiebre. Algunos llegaron al quinto día porque desconfiaban y no querían venir.' },
      { w: 'narr', x: 'El caso no dice cuándo ni dónde se enfermó cada uno.' }
    ],
    ask: '¿Cómo responde la red de salud?',
    opts: [
      { t: 'Notificar cada sospecha de inmediato y tratar con antibiótico sin esperar el laboratorio', fx: { per: 9, coo: 3 }, set: ['trata_precoz'], ficha: 'notifica' },
      { t: 'Esperar la confirmación del laboratorio antes de tratar', fx: { per: -8 }, set: ['espera_lab'] },
      { t: 'Registrar la fecha de inicio, el domicilio, la ocupación y la exposición de cada caso', fx: { sab: 4, per: 2 }, inv: 'casos' },
      { t: 'Atender a quienes lleguen, sin cambiar nada', fx: { per: -5, sab: -2 } },
      { mesa: 'mesa', t: 'Pedir a la mesa que junte en un solo mapa los casos humanos y los hallazgos en animales y agua', fx: { sab: 6, coo: 5 }, inv: 'casos', set: ['tablero'] },
      { nivel: 'terreno', t: 'Buscar casa por casa a personas con fiebre en los sectores inundados', fx: { per: 7, sab: 3, con: 3 }, set: ['busqueda_activa'], inv: 'casos' }
    ] },

  { id: 'n2', fase: 1, date: 'Semana 1 · viernes', place: 'predio', vista: 'escena', real: ['rReservorios'],
    lines: [
      { w: 'pau', x: 'Los perros llegan con ictericia y orina con sangre; los bovinos, con fiebre y abortos. El laboratorio dice «Leptospira interrogans serovar» y nada más: el serovar quedó incompleto.' },
      { w: 'gla', x: 'Todos dicen que son los chanchos de BioPork. ¿Hay que matar a mis vacas?' }
    ],
    ask: '¿Qué hace el equipo con los animales enfermos?',
    opts: [
      { t: 'Hacer prueba de aglutinación microscópica y PCR en personas, perros, bovinos, cerdos y roedores para saber el serovar', fx: { sab: 4, ani: 3, coo: 2 }, inv: 'serovar', ficha: 'serovares' },
      { t: 'Sacrificar a los bovinos con abortos para cortar el brote', fx: { ani: -9, agr: -7, con: -5 }, set: ['sacrificio_bovinos'] },
      { t: 'Tratar a los animales enfermos y vacunar a perros y bovinos', fx: { ani: 7, agr: -2 }, set: ['vacuna_animales'] },
      { si: st => !has(st, 'mesa'), t: 'Proponer una mesa Una Salud con Salud, SAG, SMA, municipio, BioPork, agricultores y vecinos', fx: { coo: 10, sab: 2 }, set: ['mesa'] },
      { t: 'Dar por hecho que son los cerdos de BioPork', fx: st => es(st, 'serovar', 'pomona') ? { con: 2, sab: -2 } : { con: -3, sab: -4 }, set: ['supone_cerdos'] },
      { nivel: 'terreno', t: 'Atender a los perros de la comunidad y castrar y vacunar a los que no tienen dueño', fx: { ani: 6, per: 2, con: 3 }, set: ['perros'] },
      { nivel: 'fisc', t: 'Muestrear a las cerdas de BioPork y revisar sus registros de abortos', fx: { sab: 5 }, inv: 'serovar' }
    ] },

  { id: 'n3', fase: 1, date: 'Semana 1 · sábado', place: 'municipio', vista: 'mapa',
    lines: [
      { w: 'vio', x: 'En los grupos de vecinos dicen que el agua de la llave viene contaminada. Nadie quiere tomarla y las botellas se agotaron.' },
      { w: 'narr', x: 'El caso habla de «rumores». Nadie ha medido el agua potable.' }
    ],
    ask: '¿Qué hace el equipo con el rumor del agua potable?',
    opts: [
      { t: 'Muestrear hoy la red de agua potable rural, los estanques y los pozos, y publicar los resultados', fx: { sab: 3, con: 3 }, inv: 'agua' },
      { t: 'Decir que el agua es segura, sin medirla', fx: st => es(st, 'agua', 'contaminada') ? { per: -10, con: -8 } : { con: -3 }, set: ['niega_agua'] },
      { t: 'Repartir agua envasada a todas las familias mientras se mide', fx: { per: 5, agr: -2, con: 3 }, set: ['agua_envasada'], inv: 'agua' },
      { t: 'Cortar el agua potable hasta nuevo aviso', fx: { per: -4, con: -6, agr: -3 } },
      { nivel: 'reg', t: 'Ordenar al comité de agua potable rural reforzar la cloración y medir el cloro todos los días', fx: { per: 6, coo: 3 }, set: ['cloro'], inv: 'agua' }
    ] },

  { id: 'n4', fase: 2, date: 'Semana 2 · martes', place: 'clinica', vista: 'escena',
    lines: [
      { w: 'jor', x: 'Llegó Benjamín, de nueve años. Tiene fiebre alta, casi no orina y respira mal. Jugó varias tardes en una poza.' },
      { w: 'narr', x: 'El caso no dice qué tiene Benjamín ni si es uno de los doce. Eso cambia lo que hay que hacer y lo que se puede decir.' }
    ],
    ask: 'Benjamín está grave. ¿Qué hace el equipo además de atenderlo?',
    opts: [
      { t: 'Trasladarlo a UCI pediátrica, tratarlo como leptospirosis y estudiar también otras causas', fx: { per: 7, sab: 2 }, set: ['uci'], inv: 'nino', ficha: 'vacios' },
      { t: 'Trasladarlo a UCI pediátrica y anunciar que es el caso número trece de leptospirosis', fx: st => es(st, 'nino', 'shu') ? { per: 4, con: -6 } : { per: 4, con: 1 }, set: ['uci', 'anuncia_lepto'] },
      { t: 'Esperar el resultado antes de trasladarlo', fx: { per: -9 } },
      { t: 'Dar a la prensa el nombre de la familia y su sector', fx: { con: -8 }, set: ['expone'] },
      { nivel: 'terreno', t: 'Ir a la poza donde jugó, tomar muestras y cercarla', fx: { per: 4, sab: 4, con: 2 }, set: ['pozas_cercadas', 'uci'], inv: 'nino' }
    ] },

  { id: 'n5', fase: 2, date: 'Semana 2 · jueves', place: 'radio', vista: 'escena',
    lines: [
      { w: 'vio', x: 'Hay protestas frente a la municipalidad. Unos piden cerrar BioPork; otros, que se declare emergencia sanitaria. Y los trabajadores del plantel defienden su empleo.' },
      { w: 'rod', x: 'Nosotros no inventamos la lluvia. Esto fue un evento climático.' }
    ],
    ask: '¿Qué dice el equipo a la comunidad?',
    opts: [
      { t: 'Explicar qué se sabe, qué no y qué hacer: no tocar el agua de las pozas, consultar si hay fiebre y qué indican las mediciones del agua potable', fx: st => ({ con: sabe(st, 'agua') ? 9 : 5, per: 5 }), set: ['campana'] },
      { t: 'Decir: «BioPork es el responsable»', fx: st => sabe(st, 'origen') && es(st, 'origen', 'biopork') ? { con: 3, coo: -3 } : { con: -3, coo: -6 }, set: ['culpa_biopork'] },
      { t: 'Decir: «Fue la lluvia, nadie tiene la culpa»', fx: { con: -6, eco: -2 }, set: ['minimiza'] },
      { t: 'Pedir que se declare emergencia sanitaria comunal, con recursos para la respuesta', fx: { per: 4, coo: 4, agr: -2 }, set: ['emergencia'] },
      { t: 'No hablar hasta tener todos los datos', fx: { con: -8 }, set: ['silencio'] },
      { mesa: 'mesa', t: 'Hablar con un solo vocero de la mesa, con agricultores, BioPork y vecinos sentados juntos', fx: { con: 8, coo: 6 }, set: ['campana', 'vocero'] }
    ] },

  { id: 'n6', fase: 2, date: 'Semana 3', place: 'planta', vista: 'escena',
    lines: [
      { w: 'rod', x: 'Pueden revisar lo que quieran. Nuestro pozo de purines cumple su RCA.' },
      { w: 'narr', x: 'El caso informa E. coli y tetraciclina en el agua, pero no dónde se muestreó ni si se comparó aguas arriba y abajo del plantel.' }
    ],
    ask: '¿Qué hace el equipo con BioPork?',
    opts: [
      { t: 'Muestrear el estero aguas arriba y aguas abajo del plantel y comparar los E. coli del agua con los de los purines', fx: { sab: 4, coo: 2 }, inv: 'origen' },
      { t: 'Pedir el cierre inmediato del plantel', fx: st => es(st, 'origen', 'biopork') ? { eco: 5, agr: -6 } : { eco: 1, agr: -8, con: -3 }, set: ['cierre_biopork'] },
      { t: 'Aceptar el informe de la empresa', fx: { sab: -3, con: -5 }, set: ['confia_empresa'] },
      { t: 'Pedir una auditoría del uso de antibióticos del plantel', fx: { sab: 3, eco: 2 }, set: ['auditoria_atb'] },
      { nivel: 'fisc', t: 'Fiscalizar el cumplimiento de la RCA, con muestras del efluente y del estero', fx: { sab: 5, con: 3 }, inv: 'origen' },
      { nivel: 'nac', t: 'Anunciar en la prensa nacional que BioPork contaminó el estero', fx: st => es(st, 'origen', 'biopork') && sabe(st, 'origen') ? { con: 2, coo: -3 } : { con: -4, coo: -6, agr: -3 }, set: ['culpa_biopork', 'culpa_publica'] }
    ] },

  { id: 'n7', fase: 2, date: 'Semana 4', place: 'vertedero', vista: 'pixel',
    lines: [
      { w: 'gla', x: 'Las ratas salen del vertedero y se meten a las casas. A mi nieto lo mordió una. Tiren veneno por todos lados.' },
      { w: 'pau', x: 'El veneno también mata a las lechuzas, a los zorros y a los perros. Y en las lagunas hay aves muertas que nadie ha examinado.' }
    ],
    ask: '¿Cómo controla el equipo a los roedores?',
    opts: [
      { t: 'Hacer control integrado: limpiar el vertedero, guardar la basura y los alimentos y poner trampas en las casas', fx: { per: 5, ani: 4, eco: 4, agr: -1 }, set: ['control_integrado'] },
      { t: 'Poner rodenticida en todo el valle', fx: { per: 3, ani: -8, eco: -5, con: 2 }, set: ['veneno_masivo'] },
      { t: 'Poner rodenticida solo en cebaderos cerrados en las casas, sin dejarlo al aire libre', fx: { per: 4, ani: -1 }, set: ['cebaderos'] },
      { t: 'No hacer nada con las ratas', fx: { per: -6, con: -4 } },
      { t: 'Hacer necropsias de las aves muertas de las lagunas', fx: { sab: 3, ani: 2 }, inv: 'aves' },
      { nivel: 'reg', t: 'Ordenar, junto a la municipalidad, el cierre y la limpieza del vertedero informal', fx: { eco: 6, per: 4, coo: 3 }, set: ['cierra_vertedero', 'control_integrado'] }
    ] },

  { id: 'n8', fase: 3, date: 'Semana 5', place: 'sala', vista: 'escena',
    lines: [
      { w: 'gla', x: 'Siempre deciden en Talca y a nosotros nos avisan después. Esta vez queremos estar en la mesa.' },
      { w: 'rod', x: 'Si nos sientan para acusarnos, no vamos.' }
    ],
    ask: '¿Cómo se toman las decisiones con la comunidad?',
    opts: [
      { t: 'Formar una mesa territorial con vecinos, agricultores, BioPork, la escuela y los servicios, con actas públicas', fx: { coo: 8, con: 6 }, set: ['mesa_territorial'] },
      { t: 'Decidir entre los servicios técnicos y avisar a la comunidad', fx: { coo: 3, con: -5 } },
      { t: 'Hacer una consulta en redes sociales', fx: { con: -2, sab: -2 } },
      { t: 'Presentar a la comunidad, en palabras simples, cada vacío investigado y su resultado', fx: st => ({ con: Object.keys(VERDADES).filter(k => sabe(st, k)).length >= 3 ? 9 : 3, sab: 2 }), set: ['transparencia'] },
      { nivel: 'terreno', t: 'Hacer reuniones por sector, en horarios en que los temporeros puedan ir', fx: { con: 7, coo: 3 }, set: ['participa'] }
    ] },

  { id: 'n9', fase: 3, date: 'Semana 6', place: 'predio', vista: 'mapa', hipotetico: true,
    lines: [
      { w: 'pau', x: 'Hay quienes piden sacrificar a todos los bovinos y cerdos con anticuerpos. Serían cientos de animales.' },
      { w: 'gla', x: 'Mis vacas son mi jubilación.' }
    ],
    ask: '¿Qué se hace con los animales positivos?',
    opts: [
      { t: 'Tratar, vacunar y separar a los positivos según el serovar que circula, sin sacrificio masivo', fx: st => sabe(st, 'serovar') ? { ani: 8, agr: 3, con: 4 } : { ani: 4, agr: 2, con: 2 }, set: ['manejo_proporcional'] },
      { t: 'Sacrificar a todos los animales con anticuerpos', fx: { ani: -10, agr: -9, con: -6 }, set: ['sacrificio_masivo'] },
      { t: 'No hacer nada con los animales', fx: { ani: -6, per: -3 } },
      { t: 'Sacrificar solo a los animales enfermos sin tratamiento posible, con indemnización y bienestar animal', fx: { ani: 3, agr: -2, con: 2 }, set: ['sacrificio_criterio'] },
      { nivel: 'fisc', t: 'Revisar en BioPork el plan sanitario y la vacunación de sus cerdas', fx: st => es(st, 'serovar', 'pomona') ? { ani: 6, sab: 3 } : { ani: 2, sab: 2 }, set: ['plan_biopork'] }
    ] },

  { id: 'n10', fase: 3, date: 'Semana 7', place: 'escuela', vista: 'escena',
    lines: [
      { w: 'ant', x: 'Los niños siguen con diarrea. Las familias no saben si mandarlos a clases ni si el agua de la escuela es buena.' },
      { w: 'narr', x: 'Las gastroenteritis de los escolares no son leptospirosis: apuntan al agua y a la contaminación fecal.' }
    ],
    ask: '¿Qué hace el equipo con la escuela?',
    opts: [
      { t: 'Medir el agua de la escuela, reforzar el lavado de manos y enseñar a no jugar en las pozas', fx: { per: 6, con: 4, sab: 2 }, set: ['escuela'] },
      { t: 'Cerrar la escuela un mes', fx: { per: 2, con: -5, agr: -2 } },
      { t: 'Decir que la diarrea es leptospirosis', fx: { con: -4, sab: -3 }, set: ['error_diarrea'] },
      { t: 'Invitar a los propios estudiantes a mapear las pozas y los puntos de agua de su sector', fx: { per: 4, sab: 3, con: 5 }, set: ['escuela', 'participa'] },
      { nivel: 'nac', t: 'Llevar agua segura a todas las escuelas rurales afectadas por las lluvias', fx: { per: 6, coo: 2 }, set: ['escuela'] }
    ] },

  { id: 'n11', fase: 3, date: 'Semana 8', place: 'planta', vista: 'escena',
    lines: [
      { w: 'pau', x: 'El E. coli del estero es BLEE y resiste la oxitetraciclina. Hay tetraciclina en el agua y en el sedimento.' },
      { w: 'narr', x: 'La resistencia a los antibióticos también es un problema de Una Salud: cruza animales, personas y agua.' }
    ],
    ask: '¿Qué se hace con los antibióticos y la resistencia?',
    opts: [
      { t: 'Armar un plan de uso prudente de antibióticos en los planteles y lecherías del valle, con receta y registro', fx: { eco: 5, ani: 3, agr: -2 }, set: ['uso_prudente'] },
      { t: 'Prohibir todo antibiótico en los animales del valle', fx: { ani: -7, agr: -6, con: -3 } },
      { t: 'Vigilar la resistencia en el agua, los animales y los pacientes con el mismo método', fx: { sab: 6, coo: 3 }, set: ['vig_resistencia'] },
      { t: 'Culpar a BioPork por la resistencia', fx: st => es(st, 'origen', 'otro') ? { con: -6, coo: -4 } : { con: -2, coo: -3 }, set: ['culpa_biopork'] },
      { nivel: 'fisc', t: 'Exigir que el plantel trate sus purines antes de usarlos como abono', fx: { eco: 6, agr: -2 }, set: ['trata_purines'] }
    ] },

  { id: 'n12', fase: 4, date: 'Semana 10', place: 'estero', vista: 'mapa',
    lines: [
      { w: 'narr', x: 'Los casos bajaron. Ahora toca discutir qué hacer para que la próxima lluvia no repita todo.' },
      { w: 'gla', x: 'El estero siempre se sale. Lo que no puede ser es que traiga todo esto.' }
    ],
    ask: '¿Qué obras y cambios en el territorio propone el equipo?',
    opts: [
      { t: 'Recuperar la ribera del estero con una franja de vegetación entre los predios y el agua', fx: { eco: 7, agr: -2 }, set: ['ribera'] },
      { t: 'Construir pozos de purines techados y elevados, fuera de la zona que se inunda', fx: { eco: 6, agr: -3 }, set: ['purines_seguros'] },
      { t: 'Cerrar para siempre el vertedero informal y llevar la basura a un relleno autorizado', fx: { eco: 6, per: 3, coo: 2 }, set: ['cierra_vertedero'] },
      { t: 'Canalizar el estero con hormigón', fx: { eco: -5, agr: 2 } },
      { t: 'No hacer obras: las inundaciones son naturales', fx: { eco: -6, con: -4 } }
    ] },

  { id: 'n13', fase: 4, date: 'Semana 12', place: 'sala', vista: 'mapa',
    lines: [
      { w: 'narr', x: 'El brote terminó. Queda decidir qué se mantiene, porque las lluvias extremas van a volver.' },
      { w: 'jor', x: 'Que la próxima vez sepamos el serovar en días, no en meses.' }
    ],
    ask: '¿Qué deja instalado el equipo?',
    opts: [
      { t: 'Instalar vigilancia integrada: casos humanos, animales y agua en un mismo sistema, también después de cada lluvia', fx: { sab: 7, coo: 5, per: 4 }, set: ['vig_perm'] },
      { t: 'Dejar un plan de respuesta ante inundaciones: pozas, roedores, agua potable y protección de trabajadores', fx: { per: 6, coo: 4 }, set: ['plan_inundacion'] },
      { t: 'Monitorear de forma permanente el estero aguas arriba y abajo de cada fuente, con datos públicos', fx: { eco: 5, sab: 5, con: 3 }, set: ['monitoreo_estero'] },
      { t: 'Dejar una mesa territorial permanente del valle', fx: { coo: 7, con: 4 }, set: ['mesa_perm'] },
      { t: 'Cerrar la emergencia y volver a lo de siempre', fx: { sab: -6, coo: -4, eco: -3 }, set: ['guardia_baja'] }
    ] }
];

const EVENTS = [
  { id: 'e_temporero', after: 'n1', vista: 'escena', cd: 'Se esperó el laboratorio para tratar',
    when: st => has(st, 'espera_lab'), fx: { per: -8, con: -4 }, set: ['grave_espera'],
    lines: [{ w: 'lui', x: 'Mi compañero estuvo cuatro días esperando el resultado. Ahora está en diálisis.' }, { w: 'narr', x: 'Este suceso es inventado para el juego.' }] },
  { id: 'e_vacas', after: 'n2', vista: 'escena', cd: 'Se sacrificaron bovinos sin saber el serovar',
    when: st => has(st, 'sacrificio_bovinos') && !sabe(st, 'serovar'), fx: { con: -6, agr: -4 }, set: ['polemica_sacrificio'],
    lines: [{ w: 'gla', x: 'Mataron a mis vacas y después dijeron que no sabían qué serovar era. ¿Para qué las mataron, entonces?' }, { w: 'narr', x: 'Escenario hipotético del juego.' }] },
  { id: 'e_agua', after: 'n3', vista: 'mapa', cd: 'Se dijo que el agua era segura sin medirla, y no lo era',
    when: st => has(st, 'niega_agua') && es(st, 'agua', 'contaminada'), fx: { per: -8, con: -8 }, set: ['brote_agua'],
    lines: [{ w: 'jor', x: 'Tenemos veinte casos de diarrea en dos días, todos de la red de agua potable rural. Y les habíamos dicho que el agua estaba bien.' }, { w: 'narr', x: 'Este suceso es inventado para el juego.' }] },
  { id: 'e_trece', after: 'n4', vista: 'escena', cd: 'Se anunció que el niño tenía leptospirosis y no la tenía',
    when: st => has(st, 'anuncia_lepto') && es(st, 'nino', 'shu'), fx: { con: -6, sab: -2 }, set: ['error_nino'],
    lines: [{ w: 'vio', x: 'El resultado de Benjamín salió negativo para leptospirosis. Ahora la radio pregunta qué más nos están diciendo mal.' }, { w: 'narr', x: 'Escenario hipotético del juego.' }] },
  { id: 'e_demanda', after: 'n6', vista: 'escena', cd: 'Se culpó a BioPork sin comparar aguas arriba y abajo, y la contaminación no venía principalmente de ahí',
    when: st => has(st, 'culpa_biopork') && !sabe(st, 'origen') && es(st, 'origen', 'otro'), fx: { con: -6, coo: -6 }, set: ['demanda'],
    lines: [{ w: 'rod', x: 'Presentamos una demanda. Nadie midió el estero aguas arriba antes de acusarnos.' }, { w: 'narr', x: 'Escenario hipotético del juego.' }] },
  { id: 'e_lechuzas', after: 'n7', vista: 'pixel', cd: 'Se puso rodenticida en todo el valle',
    when: st => has(st, 'veneno_masivo'), fx: { ani: -6, eco: -3 }, set: ['fauna_envenenada'],
    lines: [{ w: 'pau', x: 'Encontramos lechuzas, un zorro y dos perros muertos con el mismo veneno. Y las ratas del vertedero siguen ahí.' }, { w: 'narr', x: 'Este suceso es inventado para el juego.' }] },
  { id: 'e_nino', after: 'n5', vista: 'escena', cd: 'Personas en 30 o menos',
    when: st => st.ind.per <= 30, fx: { per: -8, con: -6 }, set: ['muerte'],
    lines: [{ w: 'jor', x: 'Uno de los temporeros murió esta madrugada por una hemorragia pulmonar. Llegó tarde y lo tratamos tarde.' }, { w: 'narr', x: 'Este suceso es inventado para el juego. El enunciado no informa muertes.' }] },
  { id: 'e_otralluvia', after: 'n12', vista: 'mapa', cd: 'No se hizo ninguna obra en el territorio',
    when: st => !['ribera', 'purines_seguros', 'cierra_vertedero'].some(f => has(st, f)), fx: { per: -6, eco: -5 }, set: ['rebrote'],
    lines: [{ w: 'narr', x: 'Escenario hipotético: una nueva lluvia fuerte vuelve a desbordar el estero y aparecen tres casos nuevos.' }] }
];

const ENDINGS = [
  { id: 'colapso', tipo: 'colapso', t: 'Se nos fue de las manos', cd: 'Dos o más indicadores en 20 o menos entre personas, animales, confianza, datos, coordinación y sustento (se revisa después de cada decisión)',
    when: st => ['per', 'ani', 'con', 'sab', 'coo', 'agr'].filter(k => st.ind[k] <= 20).length >= 2,
    x: 'Cada problema sin resolver alimentó al siguiente. La gente dejó de consultar, los servicios dejaron de hablarse y el valle quedó dividido entre culpables y víctimas.' },
  { id: 'luto', tipo: 'triste', t: 'El valle de luto', cd: 'Hubo una muerte, un brote por agua o casos por esperar el laboratorio, y personas en 35 o menos',
    when: st => (has(st, 'muerte') || has(st, 'brote_agua') || has(st, 'grave_espera')) && st.ind.per <= 35,
    x: 'El brote se llevó una vida que se pudo cuidar. En Alto Nevado se recuerda la lluvia, pero sobre todo los días en que nadie supo qué hacer.' },
  { id: 'equivocado', tipo: 'triste', t: 'Culpamos sin medir', cd: 'Se culpó a BioPork o se sacrificaron animales sin investigar, y la verdad de la partida no lo respaldaba',
    when: st => (has(st, 'culpa_biopork') && !sabe(st, 'origen') && !es(st, 'origen', 'biopork')) || (has(st, 'sacrificio_masivo') && !es(st, 'serovar', 'pomona') && !sabe(st, 'serovar')),
    x: 'El equipo apuntó con el dedo antes de mirar los datos. La comunidad tuvo un culpable por un tiempo, pero las ratas, las fosas y el vertedero siguieron ahí.' },
  { id: 'tarde', tipo: 'triste', t: 'Los datos llegaron tarde', cd: 'Datos 70 o más, con personas o animales en 35 o menos',
    when: st => st.ind.sab >= 70 && (st.ind.per <= 35 || st.ind.ani <= 35),
    x: 'El equipo terminó sabiendo casi todo: el serovar, el origen de la contaminación, qué tenía el niño. Pero mientras se juntaban los datos, la gente y los animales siguieron expuestos.' },
  { id: 'hambre', tipo: 'triste', t: 'Sanos, pero sin sustento', cd: 'Sustento en 25 o menos',
    when: st => st.ind.agr <= 25,
    x: 'El brote se controló, pero muchas familias perdieron sus animales y sus cosechas, y el plantel despidió a su gente. Esa parte de la emergencia quedó sin resolver.' },
  { id: 'esterovivo', tipo: 'triste', t: 'Controlado, con el estero enfermo', cd: 'Sustento 55 o más, con agua y ambiente en 30 o menos',
    when: st => st.ind.agr >= 55 && st.ind.eco <= 30,
    x: 'El valle volvió a producir y nadie más se enfermó por ahora. Pero el estero sigue recibiendo lo mismo, y la próxima lluvia lo va a traer de vuelta.' },
  { id: 'desconfianza', tipo: 'abierto', t: 'Nadie nos cree', cd: 'Confianza en 25 o menos',
    when: st => st.ind.con <= 25,
    x: 'El equipo acertó en varias cosas, pero el valle dejó de escucharlo. El próximo rumor va a correr más rápido que el próximo resultado.' },
  { id: 'mitad', tipo: 'abierto', t: 'Una salud a medias', cd: 'Uno de estos indicadores en 70 o más y otro en 40 o menos: personas, animales o agua y ambiente',
    when: st => { const v = ['per', 'ani', 'eco'].map(k => st.ind[k]); return v.some(x => x >= 70) && v.some(x => x <= 40); },
    x: 'El equipo cuidó muy bien una parte del problema y descuidó otra. En la leptospirosis, lo que le pasa al estero, a las ratas y a las vacas termina pasándole a la gente.' },
  { id: 'preparados', tipo: 'feliz', t: 'La próxima lluvia nos encuentra listos', cd: 'Personas, confianza y coordinación en 55 o más; agua y ambiente en 45 o más; cuatro o más vacíos del caso investigados, y al menos dos de estas medidas funcionando: vigilancia integrada, plan de inundaciones, monitoreo del estero o mesa permanente',
    when: st => st.ind.per >= 55 && st.ind.con >= 55 && st.ind.coo >= 55 && st.ind.eco >= 45 && Object.keys(VERDADES).filter(k => sabe(st, k)).length >= 4 && ['vig_perm', 'plan_inundacion', 'monitoreo_estero', 'mesa_perm'].filter(f => has(st, f)).length >= 2,
    x: 'Las lluvias extremas van a volver. Pero ahora el valle sabe qué serovar busca, el estero se mide aguas arriba y abajo, y doña Gladys se sienta en la misma mesa que el plantel y la Seremi.' },
  { id: 'resiste', tipo: 'feliz', t: 'El valle resiste', cd: 'Personas, animales y agua y ambiente en 50 o más, y confianza en 45 o más',
    when: st => ['per', 'ani', 'eco'].every(k => st.ind[k] >= 50) && st.ind.con >= 45,
    x: 'Hubo pérdidas que no se pueden deshacer, pero el valle, sus animales y su gente salieron adelante juntos. El equipo aprendió que el estero une lo que las instituciones separan.' },
  { id: 'abierto', tipo: 'abierto', t: 'La lluvia vuelve', cd: 'Ninguno de los anteriores',
    when: () => true,
    x: 'Hubo aciertos y hubo costos. El brote terminó, pero lo que no se resolvió esta vez va a volver con la próxima lluvia fuerte.' }
];

const MESA_DEC = {
  ask: 'Primera sesión de la mesa: ¿qué priorizará en su plan de trabajo?',
  opts: [
    { t: 'Las personas primero: tratar a tiempo, buscar casos y proteger a quienes trabajan en el barro', fx: { per: 6, coo: 3 }, set: ['trata_precoz', 'epp'], abre: 'El Cesfam y el SAG trabajarán con el mismo mapa de sectores inundados.' },
    { t: 'Los vacíos primero: serovar, agua potable y origen de la contaminación', fx: { sab: 10 }, set: ['lab_refuerzo'], abre: 'Cada vez que investigues un vacío del caso, tendrás más apoyo de laboratorio.' },
    { t: 'Los animales primero: diagnóstico, vacunación y nada de sacrificios sin criterio', fx: { ani: 7, agr: 3 }, set: ['vacuna_animales'], abre: 'Doña Gladys sabrá qué pasará con sus vacas antes de que alguien decida por ella.' },
    { t: 'El estero primero: vertedero, purines y pozas', fx: { eco: 8, per: 2 }, set: ['pozas_cercadas'], abre: 'El vertedero y el pozo de purines tendrán un plan antes de la próxima lluvia.' }
  ]
};

const INST_PRESION = { per: -1, ani: -1, eco: -1, agr: -1 };
const INST = [
  { id: 'iSeremi', after: 'n1', date: 'Semana 1 · miércoles', rol: 'Seremi de Salud', escena: 'sala', hipotetico: true,
    ask: 'Tienes doce casos de leptospirosis en una comuna. ¿Qué ordenas primero?',
    opts: [
      { t: 'Alertar a la red asistencial: sospechar, notificar y tratar sin esperar el laboratorio', fx: { per: 8, coo: 3 }, set: ['trata_precoz'] },
      { t: 'Hacer la investigación epidemiológica de cada caso: fecha, lugar, ocupación y exposición', fx: { sab: 6, per: 2 }, inv: 'casos' },
      { t: 'Esperar instrucciones del ministerio', fx: { per: -5, coo: -4 } },
      { t: 'Emitir un comunicado general sobre la leptospirosis', fx: { con: 2 } }] },
  { id: 'iSAG', after: 'n2', date: 'Semana 1 · viernes', rol: 'Director/a regional del SAG', escena: 'predio', hipotetico: true,
    ask: 'Tu laboratorio informó un serovar incompleto. ¿Qué haces?',
    opts: [
      { t: 'Repetir el análisis con el panel completo de serovares y PCR, en animales de cada especie', fx: { sab: 6 }, inv: 'serovar' },
      { t: 'Ordenar el sacrificio de los bovinos positivos', fx: { ani: -6, agr: -5 }, set: ['sacrificio_bovinos'] },
      { t: 'Compartir los resultados con la Seremi de Salud en el mismo día', fx: { coo: 6 } },
      { t: 'Dejar el informe como está', fx: { sab: -4 } }] },
  { id: 'iSMA', after: 'n6', date: 'Semana 3', rol: 'Jefe/a regional de la SMA', escena: 'planta', hipotetico: true,
    ask: 'Llegan denuncias contra BioPork. ¿Qué haces?',
    opts: [
      { t: 'Inspeccionar sin aviso y tomar muestras aguas arriba, aguas abajo y del efluente', fx: { sab: 6, con: 3 }, inv: 'origen' },
      { t: 'Pedirle a la empresa su último informe de seguimiento', fx: { sab: -2, con: -3 } },
      { t: 'Dictar medidas provisionales de inmediato, antes de muestrear', fx: { eco: 3, agr: -4, coo: -2 } },
      { t: 'Archivar las denuncias: fue la lluvia', fx: { con: -6, eco: -3 } }] },
  { id: 'iplan', after: 'n7', date: 'Semana 4', rol: 'Coordinador/a de vigilancia de la mesa Una Salud', escena: 'terreno', tipo: 'plan', hipotetico: true,
    ask: 'Tienes tres equipos durante un mes. Arma el plan de vigilancia: dónde, qué, quién y cada cuánto.' },
  { id: 'iAlcalde', after: 'n8', date: 'Semana 5', rol: 'Alcalde/sa de Alto Nevado', escena: 'municipio', hipotetico: true,
    ask: 'Los vecinos piden que el municipio haga algo con el vertedero informal. ¿Qué haces?',
    opts: [
      { t: 'Limpiar el vertedero y poner un punto limpio con recolección regular', fx: { eco: 5, per: 3 }, set: ['cierra_vertedero'] },
      { t: 'Decir que el terreno es privado y no es tema municipal', fx: { con: -6 } },
      { t: 'Contratar a vecinos afectados para la limpieza, con protección', fx: { agr: 3, eco: 3, con: 3 }, set: ['epp'] },
      { t: 'Poner un letrero de prohibido botar basura', fx: { eco: 1 } }] },
  { id: 'iMinistro', after: 'n11', date: 'Semana 8', rol: 'Ministro/a de Salud', escena: 'prensa', hipotetico: true,
    ask: 'El caso de Alto Nevado llega a la prensa nacional. ¿Qué anuncias?',
    opts: [
      { t: 'Lo que se sabe, lo que se investigó y lo que todavía no se sabe, con los datos de la comuna', fx: { con: 9, coo: 3 } },
      { t: 'Que la situación está controlada', fx: { con: -6 } },
      { t: 'Un protocolo nacional de leptospirosis después de inundaciones', fx: { per: 5, sab: 3 }, set: ['plan_inundacion'] },
      { t: 'Que la culpa es de BioPork', fx: { con: -4, coo: -5 }, set: ['culpa_biopork'] }] },
  { id: 'imedidas', after: 'n12', date: 'Semana 11', rol: 'Ministro/a de Salud, junto a Agricultura y Medio Ambiente', escena: 'sala', tipo: 'paquete', hipotetico: true,
    ask: 'Arma el paquete de medidas Una Salud para la próxima temporada de lluvias. Elige una medida para las personas, una para los animales y una para el ambiente.',
    grupos: [
      { k: 'hum', t: 'Salud de las personas', opts: [
        { t: 'Tratar de forma precoz y buscar casos después de cada inundación', fx: { per: 6, sab: 2 }, set: ['plan_inundacion'] },
        { t: 'Proteger a los trabajadores agrícolas y de limpieza', fx: { per: 5, agr: 1 } },
        { t: 'Prohibir el acceso al estero', fx: { per: 2, con: -5 } },
        { t: 'Mantener solo lo que ya existe', fx: { per: -2 } }] },
      { k: 'ani', t: 'Salud de los animales', opts: [
        { t: 'Vacunar a perros y bovinos según el serovar que circula', fx: { ani: 6, per: 2 } },
        { t: 'Exigir uso prudente de antibióticos en planteles y lecherías', fx: { ani: 4, eco: 3 } },
        { t: 'Sacrificar a los animales positivos', fx: { ani: -6, agr: -4 } },
        { t: 'No sumar medidas nuevas para los animales', fx: { ani: -4 } }] },
      { k: 'amb', t: 'Salud del ambiente', opts: [
        { t: 'Monitorear el estero aguas arriba y abajo, con datos públicos', fx: { eco: 6, sab: 3 }, set: ['monitoreo_estero'] },
        { t: 'Cerrar el vertedero y hacer control integrado de roedores', fx: { eco: 5, per: 3 } },
        { t: 'Sacar los pozos de purines de la zona de inundación', fx: { eco: 5, agr: -2 } },
        { t: 'Esperar a que el estero se recupere solo', fx: { eco: -5 } }] }] }
];

const PLAN = {
  puntos: [['cesfam', 'Cesfam y hospital', 'h'], ['casas', 'Casas junto a las pozas', 'h'], ['predios', 'Predios con bovinos y perros', 'a'], ['plantel', 'Plantel BioPork', 'a'], ['arriba', 'Estero aguas arriba del plantel', 'm'], ['abajo', 'Estero aguas abajo del plantel', 'm'], ['vertedero', 'Vertedero informal', 'm']],
  matrices: [['pacientes', 'Pacientes con fiebre', 'h'], ['animales', 'Sangre y orina de animales', 'a'], ['roedores', 'Roedores capturados', 'a'], ['agua', 'Agua: E. coli y Leptospira', 'm'], ['atb', 'Antibióticos en agua y sedimento', 'm'], ['potable', 'Agua potable y pozos', 'h']],
  quien: [['seremi', 'Seremi de Salud', ['pacientes', 'potable', 'agua']], ['sag', 'SAG', ['animales', 'roedores']], ['sma', 'SMA', ['agua', 'atb']], ['isp', 'ISP', ['pacientes', 'animales', 'roedores'], 'indep'], ['univ', 'Universidad', ['agua', 'atb', 'animales', 'roedores'], 'indep'], ['biopork', 'El propio plantel BioPork', ['agua'], 'interesado']],
  cada: [['una', 'Una sola vez'], ['semanal', 'Una vez por semana'], ['diaria', 'Todos los días']],
  maxPuntos: 3, maxMatrices: 3,
  contraste: ['arriba', 'abajo'], contrasteNota: 'Comparas el estero aguas arriba y aguas abajo del plantel: así se separan las fuentes.', sinContrasteNota: 'Si no comparas aguas arriba y abajo del plantel, no sabrás de dónde viene la contaminación.',
  revela: [[s => (s.puntos || []).includes('arriba') && (s.puntos || []).includes('abajo') && (s.matrices || []).some(m => ['agua', 'atb'].includes(m)), 'origen'], [s => (s.matrices || []).includes('potable'), 'agua'], [s => (s.matrices || []).includes('roedores') || (s.matrices || []).includes('animales'), 'serovar']]
};

const MAPA = { titulo: 'Alto Nevado', sub: 'Comuna ficticia', lugares: [['Las pozas', 'n0'], ['El Cesfam', 'n1'], ['Los predios', 'n2'], ['El agua potable rural', 'n3'], ['BioPork', 'n6'], ['El vertedero', 'n7']], mide: ['muestreo_agua', 'vigilancia', 'sabe_origen', 'sabe_serovar', 'vig_perm', 'monitoreo_estero'] };

const FASES = { 1: 'Fase 1 · La crecida (semana 1)', 2: 'Fase 2 · El niño (semanas 2 a 4)', 3: 'Fase 3 · Las responsabilidades (semanas 5 a 8)', 4: 'Fase 4 · Lo que queda (semanas 10 a 12)' };
const TXT = {
  lead: 'El cuarto simulador lleva al aula el Caso N.º 1 de la evaluación sumativa 3: La encrucijada de Alto Nevado. En esta comuna ficticia hay 12 casos de leptospirosis tras lluvias extremas, perros y bovinos enfermos, un estero con E. coli y antibióticos, un plantel porcino bajo sospecha y un niño de 9 años grave. Ningún final es «correcto»: cada uno muestra qué pasó con las personas, los animales y el agua.',
  vistas: '<b>Mapa:</b> el valle con las pozas, el Cesfam, los predios, el agua potable rural, BioPork y el vertedero. <b>Escena:</b> conversaciones en el Cesfam, los predios, el plantel, la escuela y la radio. <b>Pixel:</b> recorridos por el estero desbordado y el vertedero.',
  revisar: [
    '<b>Caso ficticio:</b> el juego dice al inicio que Alto Nevado es un caso docente ficticio y que los datos reales de contexto (OPS, Decreto 7 de 2019, literatura de reservorios) son generales.',
    '<b>«Serovar ı»:</b> el enunciado tiene el serovar cortado. En el juego eso es un vacío que se investiga: puede salir Icterohaemorrhagiae (ratas), Pomona (cerdos) o Canicola (perros). Si prefieres corregir el enunciado con un serovar fijo, se cambia fácil.',
    '<b>Vacíos del caso:</b> son seis (serovar, agua potable, origen de la contaminación del estero, diagnóstico del niño, dónde y cuándo se enfermaron los casos, causa de muerte de las aves). En cada partida el juego sortea qué era verdad. ¿Quieres sumar o quitar alguno?',
    '<b>Síndrome hemolítico urémico:</b> uno de los resultados posibles del niño es un síndrome hemolítico urémico por E. coli, no leptospirosis. Lo sumé porque el caso informa E. coli y gastroenteritis; dime si prefieres dejarlo solo como leptospirosis.',
    '<b>Sucesos inventados:</b> la muerte de un temporero, el compañero en diálisis, el brote por el agua potable, la demanda de BioPork y las lechuzas envenenadas son inventados y van rotulados. El enunciado no informa muertes.',
    '<b>Sin dosis:</b> el juego no da antibióticos ni dosis; solo dice que el tratamiento debe empezar pronto.',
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
