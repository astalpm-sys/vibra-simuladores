/* VIBRA: H5N1 (nombre de trabajo) — guion y árbol de decisiones, versión 1
   Caso: influenza aviar altamente patógena H5N1 en Chile, diciembre de 2022 a junio de 2026.
   Hechos reales: solo en "real" y "fichas", siempre con fuente (SRC).
   Personajes, predios, diálogos, resultados y consecuencias: inventados. */

const CASO = { id: 'h5n1', titulo: 'VIBRA: Influenza aviar 2022-2026', periodo: 'diciembre de 2022 a junio de 2026' };

const IND = [
  { k: 'per', n: 'Personas', d: 'La salud de quienes viven, trabajan o veranean donde circula el virus: pescadores, trabajadores avícolas, familias con aves de traspatio, bañistas y equipos de salud.', up: 'Sospechar a tiempo, aislar y estudiar a los contactos, proteger a quienes manipulan aves y repetir con claridad que no hay que tocar animales.', dn: 'Tocar o mover animales muertos, no preguntar por la exposición a aves, dejar a los trabajadores sin protección y ocultar casos.' },
  { k: 'ani', n: 'Aves y animales domésticos', d: 'La salud de las aves de corral (planteles y traspatio), las mascotas y los animales de crianza, y su bienestar cuando hay que sacrificarlos.', up: 'Encerrar las aves con apoyo y bioseguridad, denunciar temprano, sacrificar los focos de forma rápida y humanitaria, y vigilar alrededor.', dn: 'Demorar el sacrificio de un foco, ocultar aves enfermas, mover aves de un lugar a otro, sacrificar sin criterio.' },
  { k: 'eco', n: 'Costa y fauna silvestre', d: 'El estado de aves silvestres, lobos marinos, pingüinos, nutrias y humedales. Es el color de la costa en el mapa.', up: 'Retirar cadáveres con protección, cerrar colonias y humedales, monitorear especies amenazadas, no sacrificar fauna silvestre.', dn: 'Dejar cadáveres en la playa, perturbar colonias, sacrificar aves silvestres, dejar de vigilar cuando baja la noticia.' },
  { k: 'con', n: 'Confianza', d: 'Cuánto cree la gente en lo que dicen las autoridades y el equipo, y cuánto avisa de lo que ve.', up: 'Decir qué se sabe y qué no, publicar los datos, respetar la privacidad de los pacientes y explicar cada sacrificio.', dn: 'Decir que no hay ningún riesgo, alarmar sin datos, exponer a un paciente o sacrificar sin explicar.' },
  { k: 'sab', n: 'Datos', d: 'Cuánto se sabe de verdad: muestras de aves, mamíferos y personas, secuenciación del virus, conteos de fauna.', up: 'Muestrear varias especies y lugares, secuenciar el virus y compartir los resultados, vigilar a las personas expuestas y sostener la vigilancia en el tiempo.', dn: 'Tomar muestras sueltas, dejar de vigilar cuando bajan los casos y no compartir datos entre servicios.' },
  { k: 'coo', n: 'Coordinación', d: 'Qué tan bien trabajan juntos el SAG, Salud, Sernapesca, Medio Ambiente, los municipios, las universidades, la industria y la comunidad.', up: 'Formar una mesa Una Salud, tener un solo vocero, escribir protocolos con responsables y compartir los datos.', dn: 'Que cada servicio trabaje por su cuenta, dar mensajes contradictorios y decidir sin consultar a los demás.' },
  { k: 'agr', n: 'Economía', d: 'El sustento de la industria avícola, las familias con aves de traspatio, los pescadores, el turismo de playa y las exportaciones.', up: 'Apoyar y compensar a quienes pierden sus aves, zonificar para no cerrar todo el país y hablar con claridad sobre el consumo.', dn: 'Mercados cerrados, sacrificios sin apoyo, playas cerradas sin explicación, rumores sobre el huevo y el pollo.' }
];
const IND_REGLA = 'Cada indicador va de 0 a 100. Cada uno parte en un valor distinto y cambia con tus decisiones, con los hechos reales y con la presión del brote. No hay puntaje: los indicadores deciden cómo termina tu partida. Vigila de cerca seis de ellos: personas, aves y animales domésticos, confianza, datos, coordinación y economía. Si dos o más de esos seis caen a 20 o menos, la situación se escapa de las manos.';

/* Glosario: siglas y términos que aparecen en el juego. */
const GLOSARIO = [
  ['SAG', 'Servicio Agrícola y Ganadero', 'Vela por la salud de los animales y las plantas. En este brote declara la emergencia, recibe denuncias de aves enfermas, toma muestras y ordena los sacrificios.'],
  ['Sernapesca', 'Servicio Nacional de Pesca y Acuicultura', 'Se hace cargo de los animales marinos varados, como lobos marinos, pingüinos y chungungos.'],
  ['Minsal', 'Ministerio de Salud', 'Se ocupa de la salud de las personas y vigila los casos humanos.'],
  ['Minagri', 'Ministerio de Agricultura', 'Ministerio del que depende el SAG.'],
  ['MMA', 'Ministerio del Medio Ambiente', 'Se ocupa de la biodiversidad y las áreas protegidas.'],
  ['Seremi', 'Secretaría Regional Ministerial', 'Representa a un ministerio en la región, por ejemplo Salud o Agricultura.'],
  ['ISP', 'Instituto de Salud Pública', 'Es el laboratorio nacional de referencia. Confirmó el primer caso humano en Chile.'],
  ['OMS', 'Organización Mundial de la Salud', 'Organismo de la ONU para la salud humana.'],
  ['OMSA', 'Organización Mundial de Sanidad Animal', 'Antes se llamaba OIE. Fija las reglas para declarar brotes en animales y para que un país recupere la condición de libre.'],
  ['CAVEI', 'Comité Asesor en Vacunas y Estrategias de Inmunización', 'Comité de expertos que asesora al Minsal sobre qué vacunas incluir en el programa nacional.'],
  ['PNI', 'Programa Nacional de Inmunizaciones', 'Conjunto de vacunas que el Estado entrega gratis.'],
  ['Conaf', 'Corporación Nacional Forestal', 'Administra parques y reservas nacionales.'],
  ['INDAP', 'Instituto de Desarrollo Agropecuario', 'Apoya a pequeños productores agrícolas.'],
  ['RUP', 'Rol Único Pecuario', 'Registro de un predio con animales ante el SAG.'],
  ['IAAP', 'Influenza aviar altamente patógena', 'Forma grave de la influenza aviar: mata a muchas aves en poco tiempo y es de denuncia obligatoria.'],
  ['H5N1', 'Subtipo H5N1 del virus influenza A', 'Las letras y números nombran dos proteínas de su superficie: hemaglutinina 5 y neuraminidasa 1.'],
  ['Clado 2.3.4.4b', 'Linaje del H5N1', 'La rama del virus que se extendió por el mundo desde 2020 y llegó a Sudamérica en 2022.'],
  ['Zoonosis', 'Enfermedad que pasa de animales a personas', 'La influenza aviar es una zoonosis, aunque rara vez infecta a personas.'],
  ['Una Salud', 'Enfoque Una Salud (One Health)', 'Mirar juntas la salud de las personas, de los animales y del ambiente, porque dependen unas de otras.'],
  ['IRAG', 'Infección respiratoria aguda grave', 'Cuadro respiratorio que requiere hospitalización. Los hospitales lo vigilan de forma especial.'],
  ['UCI', 'Unidad de cuidados intensivos', ''],
  ['EPP', 'Elementos de protección personal', 'Guantes, mascarilla, antiparras, overol y botas para manipular animales o muestras.'],
  ['Traspatio', 'Aves de traspatio', 'Gallinas, patos o gansos que una familia cría en su casa o parcela, muchas veces sueltos.'],
  ['Plantel', 'Plantel avícola', 'Establecimiento comercial que cría aves para carne o huevos, con miles de aves.'],
  ['Reproductoras', 'Aves reproductoras', 'Gallinas y gallos que ponen los huevos de los que nacen los pollos de engorda.'],
  ['Sacrificio sanitario', 'Sacrificio sanitario', 'Matar a todas las aves de un foco, de la forma más humanitaria posible, para cortar el contagio.'],
  ['Foco', 'Foco', 'Lugar donde se confirmó la enfermedad en animales.'],
  ['Zonificación', 'Zonificación', 'Separar el país en zonas con y sin enfermedad, para seguir exportando desde las zonas libres.'],
  ['Autosuspensión', 'Autosuspensión de exportaciones', 'Cuando el propio país deja de certificar sus exportaciones, antes de que lo exijan los compradores.'],
  ['Bioseguridad', 'Bioseguridad', 'Medidas para que el virus no entre a un lugar con animales: encierro, agua y alimento protegidos, control de visitas y vehículos.'],
  ['Varamiento', 'Varamiento', 'Cuando un animal marino queda en la playa, vivo o muerto.'],
  ['Necropsia', 'Necropsia', 'Examen de un animal muerto para saber de qué murió.'],
  ['Secuenciación', 'Secuenciación genómica', 'Leer el material genético del virus para ver de dónde viene y si cambió.'],
  ['PB2', 'Proteína PB2 del virus', 'Parte de la maquinaria con que el virus se copia. Algunos cambios en ella lo ayudan a multiplicarse en mamíferos.'],
  ['Oseltamivir', 'Oseltamivir', 'Antiviral contra la influenza.'],
  ['Huillín', 'Huillín (Lontra provocax)', 'Nutria de río y costa del sur de Chile, en peligro de extinción.'],
  ['Chungungo', 'Chungungo (Lontra felina)', 'Nutria marina de la costa del Pacífico, en peligro.'],
  ['Santuario de la Naturaleza', 'Santuario de la Naturaleza', 'Área protegida por su valor natural, como el humedal del río Cruces en Valdivia.'],
  ['Humedal', 'Humedal', 'Zona de agua dulce o salobre donde viven y descansan muchas aves acuáticas.'],
  ['Agroseguros', 'Agroseguros', 'Programa del Estado que subsidia seguros agrícolas, incluido uno para aves sacrificadas por orden del SAG.']
];

const START = { per: 75, ani: 65, eco: 60, con: 55, sab: 25, coo: 30, agr: 65 };

const SRC = {
  serforPeru: { t: 'El Comercio (Ecuador), 30-11-2022. Perú reporta la muerte de 13.000 aves marinas silvestres por influenza aviar (comunicado del Serfor del 29-11-2022)', u: 'https://www.elcomercio.com/actualidad/mundo/peru-muerte-aves-marinas-silvestres-influenza-aviar.html' },
  megaIqq: { t: 'Meganoticias, 08-12-2022. SAG confirma casos de gripe aviar en Iquique y Antofagasta', u: 'https://www.meganoticias.cl/nacional/398753-sag-confirma-casos-gripe-aviar-iquique-antofagasta-arica-pelicanos-muertos-08-12-2022.html' },
  ulloa23: { t: 'Ulloa M. y col., 2023. Mass mortality event in South American sea lions (Otaria flavescens) correlated to highly pathogenic avian influenza (HPAI) H5N1 outbreak in Chile. Veterinary Quarterly', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10588531' },
  sagArica: { t: 'SAG, 07-12-2022. Ministro Valenzuela confirma primer caso de influenza aviar H5N1 en ave silvestre encontrada en Arica', u: 'https://www.sag.gob.cl/noticias/ministro-valenzuela-confirma-primer-caso-de-influenza-aviar-h5n1-en-ave-silvestre-encontrada-en-arica' },
  res7192: { t: 'SAG, Resolución Exenta N.º 7192/2022. Declara emergencia y activa comité', u: 'https://www.sag.cl/sites/default/files/RESOLUCI%C3%93N%20EXENTA%20N%C2%BA%2071922022_Declara%20emergencia%20y%20activa%20comit%C3%A9.pdf' },
  res7589: { t: 'Diario Oficial, 18-01-2023. SAG, Resolución Exenta N.º 7.589: suspende la caza y captura de aves silvestres', u: 'https://www.diariooficial.interior.gob.cl/publicaciones/2023/01/18/43454/01/2255243.pdf' },
  cnnLobo: { t: 'CNN Chile, 16-02-2023. Confirman primer caso de influenza aviar en un lobo marino en Chile', u: 'https://www.cnnchile.com/pais/influenza-aviar-lobo-marino-chile-primer-caso/' },
  minsal24: { t: 'Minsal, 24-02-2023. Autoridades llaman a evitar contacto con aves silvestres y animales marinos por influenza aviar', u: 'https://www.minsal.cl/autoridades-llaman-a-evitar-contacto-con-aves-silvestres-y-animales-marinos-por-influenza-aviar/' },
  sagPlantel: { t: 'SAG, 13-03-2023. Ministerio de Agricultura confirma primer caso de influenza aviar en plantel productivo y SAG autosuspende exportaciones', u: 'https://www.sag.gob.cl/noticias/ministerio-de-agricultura-confirma-primer-caso-de-influenza-aviar-en-plantel-productivo-y-sag-auto-suspende-exportaciones-de-carnes-de-ave' },
  emolConsumo: { t: 'Emol, 14-03-2023. Minagri ante primer caso en aves de corral: «Se puede consumir huevo, pollo y pavo»', u: 'https://www.emol.com/noticias/Economia/2023/03/14/1089235/minagri-gripe-aviar-carnes-blancas.html' },
  omsDON: { t: 'OMS, 06-04-2023. Human infection caused by avian influenza A(H5) – Chile (Disease Outbreak News)', u: 'https://www.who.int/emergencies/disease-outbreak-news/item/2023-DON453' },
  minsalHumano: { t: 'Minsal, 29-03-2023. MINSAL informa primer caso humano de gripe aviar en Chile', u: 'https://www.minsal.cl/minsal-informa-primer-caso-humano-de-gripe-aviar-en-chile/' },
  clinicPB2: { t: 'The Clinic, 18-04-2023. Científicos analizan mutaciones del virus del caso humano chileno', u: 'https://www.theclinic.cl/2023/04/18/gripe-aviar-cientificos-mutaciones-caso-humano-chileno-contagio/' },
  bbCisnes: { t: 'BioBioChile, 10-04-2023. Aumentan a más de 400 los cisnes muertos en santuario de la naturaleza de Valdivia', u: 'https://www.biobiochile.cl/noticias/nacional/region-de-los-rios/2023/04/10/amp/gripe-aviar-aumentan-a-mas-de-400-los-cisnes-muertos-en-santuario-de-la-naturaleza-de-valdivia.shtml' },
  emolTalca: { t: 'Emol, 15-04-2023. SAG confirma casos de gripe aviar en ejemplares del jardín botánico de la Universidad de Talca', u: 'https://www.emol.com/noticias/Nacional/2023/04/15/1092352/sag-gripe-aviar-aves-talca.html' },
  ltTalca: { t: 'La Tercera, 15-04-2023. SAG confirma casos de gripe aviar en Universidad de Talca', u: 'https://www.latercera.com/nacional/noticia/sag-confirma-casos-de-gripe-aviar-en-universidad-de-talca/KSCFRF5RZJFHNPK3MJL2Y723YM/' },
  ltMarinos: { t: 'La Tercera, 14-05-2023. Más de siete mil animales marinos han muerto por la influenza aviar', u: 'https://www.latercera.com/nacional/noticia/mas-de-siete-mil-animales-marinos-han-muerto-por-la-influenza-aviar/GFIGTBJRNBDOLH37Z4MZMBPCFU/' },
  bbHuillin: { t: 'BioBioChile, 26-05-2023. Confirman nueva especie marina afectada por influenza aviar: huillín da positivo en Magallanes', u: 'https://www.biobiochile.cl/especial/aqui-tierra/noticias/2023/05/26/confirman-nueva-especie-marina-afectada-por-influenza-aviar-huillin-da-positivo-en-magallanes.shtml' },
  afdJulio: { t: 'Avian Flu Diary, 03-08-2023. Chile: Sernapesca reporta más de 3.500 animales marinos muertos en julio (balance al 28-07)', u: 'https://afludiary.blogspot.com/2023/08/chile-sernapesca-reports-3500-marine.html' },
  eidLobos: { t: 'Emerging Infectious Diseases, dic. 2023. Mass mortality of sea lions caused by HPAI A(H5N1) virus (Perú)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10683807/' },
  dfLibre: { t: 'Diario Financiero, 22-08-2023. Ministerio de Agricultura informa que Chile ya está libre de gripe aviar en aves de corral', u: 'https://www.df.cl/empresas/actualidad/fin-de-la-gripe-aviar-ministerio-de-agricultura-informa-que-chile-esta' },
  sagInforme23: { t: 'SAG. Informe Sanitario Animal 2023', u: 'https://sag.gob.cl/sites/default/files/Informe%20Sanitario%20Animal%202023%20%28Reducido%29.pdf' },
  sagAnio: { t: 'SAG, 07-12-2023. A un año del primer caso de influenza aviar en Chile, SAG presenta estrategia 2024', u: 'https://www.sag.gob.cl/noticias/un-ano-del-primer-caso-de-influenza-aviar-en-chile-sag-presenta-estrategia-2024' },
  ltSeguro: { t: 'La Tercera, 08-01-2024. Ministro de Agricultura presenta nuevo seguro contra influenza aviar', u: 'https://www.latercera.com/pulso/noticia/ministro-de-agricultura-presenta-nuevo-seguro-contra-influenza-aviar/QAUVPPFX4REY3B45QXBYK3B5V4/' },
  cavei: { t: 'Engormix, 2025. Chile: CAVEI reevalúa y no recomienda incorporar la vacuna contra influenza A(H5N1)', u: 'https://www.engormix.com/avicultura/miscellaneous/chile-cavei-recomienda-incorporar_n31270/' },
  emolMonte: { t: 'Emol, 26-03-2026. Gripe aviar: ministro Campos y el primer foco en un plantel industrial de El Monte', u: 'https://www.emol.com/noticias/Economia/2026/03/26/1195476/gripe-aviar-chile-ministro-campos.html' },
  emolExport: { t: 'Emol, 02-04-2026. Chile retoma exportaciones avícolas tras foco de gripe aviar', u: 'https://www.emol.com/noticias/Economia/2026/04/02/1196123/gripe-aviar-chile-retoma-exportaciones.html' },
  bbTalca26: { t: 'BioBioChile, 26-03-2026. Universidad de Talca cierra su jardín botánico tras detectarse influenza aviar en aves', u: 'https://www.biobiochile.cl/noticias/nacional/region-del-maule/2026/03/26/universidad-de-talca-cierra-su-jardin-botanico-tras-detectarse-influenza-aviar-en-aves.shtml' },
  sagLibre26: { t: 'SAG, 24-06-2026. Chile se autodeclara país libre de influenza aviar altamente patógena en aves de corral', u: 'https://www.sag.gob.cl/noticias/chile-se-autodeclara-pais-libre-de-influenza-aviar-altamente-patogena-en-aves-de-corral' }
};

/* Fichas de apoyo: se abren desde algunas opciones. Solo información con fuente. */
const FICHAS = {
  notocar: { t: 'Si encuentras un ave o un animal marino enfermo o muerto', x: 'Mantén la distancia. No lo toques, no lo muevas ni lo traslades. Avisa de inmediato: al SAG (223 451 100) si es un ave u otra especie, o a Sernapesca (800 320 032) si es un lobo marino o un pingüino. Así lo recomendaron Salud, el SAG y Sernapesca el 24-02-2023.', s: ['minsal24'] },
  humano: { t: 'El primer caso humano en Chile', x: 'Un hombre de 53 años de la Región de Antofagasta, sin enfermedades previas y sin viajes. Tuvo síntomas desde el 13-03-2023: tos, dolor de garganta y disfonía. Consultó el 21-03 y el 23-03 ingresó a la UCI con ventilación mecánica. El 29-03 se confirmó el virus H5. La exposición más probable fue ambiental: cerca de su casa había aves o mamíferos marinos enfermos o muertos. Sus tres contactos cercanos dieron negativo. La OMS evaluó como bajo el riesgo para la población general, porque el virus no se transmite de forma sostenida entre personas.', s: ['omsDON'] },
  pb2: { t: 'Cambios en el virus del paciente', x: 'Los CDC de EE. UU. analizaron el virus del paciente chileno y encontraron dos cambios en la proteína PB2. Uno de ellos es D701N. Ambos se asocian a una mejor multiplicación en células de mamífero. Los virus cercanos de aves de la zona no tenían esos cambios, así que probablemente surgieron durante la enfermedad del paciente. No se conoce transmisión entre personas.', s: ['clinicPB2'] },
  marinos: { t: 'Lobos marinos y pingüinos', x: 'Sernapesca contó 18.882 animales marinos muertos entre febrero y el 28 de julio de 2023: 16.310 lobos marinos comunes y 2.493 pingüinos de Humboldt, entre otros. Solo 47 se confirmaron positivos, porque no se analiza cada cadáver. En Perú murieron al menos 5.224 lobos marinos, cerca del 5 % de su población. Aún no está claro cómo se contagian los lobos marinos: al comer aves infectadas, a través del ambiente o directamente entre ellos.', s: ['afdJulio', 'eidLobos'] },
  plantel: { t: 'Cuando el virus entra a un plantel', x: 'El 13-03-2023 el SAG confirmó el primer foco en un plantel comercial: unas 40.000 aves reproductoras en el sector poniente de Rancagua. Lo detectó en menos de 24 horas. El protocolo incluye sacrificar las aves afectadas y aislar y controlar el área. Además, el SAG suspendió por precaución su propia certificación de exportaciones.', s: ['sagPlantel'] },
  traspatio: { t: 'Aves de traspatio', x: 'El SAG pide tres cosas: mantener las aves encerradas, para que no tengan contacto con aves silvestres o infectadas; proteger su agua y su alimento, y avisar de inmediato al SAG si hay síntomas. En 2023 hubo focos en 175 traspatios y 12 planteles comerciales.', s: ['sagLibre26', 'sagInforme23'] },
  seguro: { t: 'El seguro para aves sacrificadas', x: 'Desde enero de 2024, un seguro subsidiado por Agroseguros cubre las aves sacrificadas por resolución oficial del SAG. En traspatio exige dos requisitos: estar inscrito en el SAG con Rol Único Pecuario y tener un gallinero que separe a las aves de las silvestres. La idea es que nadie esconda sus aves por miedo a perderlas sin ayuda. En 2023 ese seguro todavía no existía.', s: ['ltSeguro'] },
  exportar: { t: 'Exportaciones y zonificación', x: 'En 2023, tras el primer foco comercial, los mercados estuvieron cerrados unos 16 días. En marzo de 2026, con zonificación y comunicación rápida con los compradores, el SAG reabrió Estados Unidos, México, Puerto Rico, Canadá y el Reino Unido en menos de una semana. Los cierres bajaron a entre 48 y 72 horas.', s: ['emolExport'] },
  cavei: { t: '¿Vacuna para personas?', x: 'En julio de 2024, y otra vez en febrero de 2025, el CAVEI recomendó no incluir una vacuna contra el H5N1 en el programa nacional. Dio dos razones: no hay evidencia de que el virus se transmita entre personas y no había vacunas aprobadas en Chile. En cambio, recomendó reforzar el diagnóstico, la vigilancia en personas, animales y lugares de trabajo, y la comunicación del riesgo. A las personas expuestas se les recomienda la vacuna de la influenza estacional.', s: ['cavei', 'minsalHumano'] },
  silvestre: { t: 'Fauna silvestre: qué se puede hacer', x: 'No se puede encerrar ni vacunar a las aves silvestres. Lo que sí se hizo en Chile: suspender la caza, la captura y la recolección de huevos y crías de aves silvestres (desde el 29-12-2022, sin plazo), retirar los cadáveres y pedir a la gente no tocar ni mover animales enfermos. En el juego, sacrificar fauna silvestre para frenar el virus baja los indicadores: no hay pruebas de que funcione y daña a especies ya golpeadas.', s: ['res7589', 'minsal24'] },
  cisnes: { t: 'Los cisnes del río Cruces', x: 'Al 10-04-2023 se habían retirado 427 cisnes de cuello negro muertos del Santuario de la Naturaleza Carlos Anwandter, en el humedal del río Cruces (Valdivia y Mariquina). También dieron positivo un pato jergón, una guala y un tiuque. Se declaró emergencia en la región de Los Ríos.', s: ['bbCisnes'] },
  jardin: { t: 'El jardín botánico universitario', x: 'El 13-04-2023 la Universidad de Talca cerró su campus por sospecha de influenza aviar en su jardín botánico, que tenía unas 350 aves silvestres y domésticas. El 15-04 el SAG confirmó aves positivas. Su destino quedó sujeto al protocolo del SAG para casos positivos, y la Seremi de Salud vigiló a las personas que tuvieron contacto con ellas. Las fuentes consultadas no dicen cuántas aves se sacrificaron. En marzo de 2026 el jardín volvió a cerrar por un nuevo episodio.', s: ['emolTalca', 'ltTalca', 'bbTalca26'] }
};

/* Cifras del brote (tabla de apoyo del árbol) */
const METALES = [
  { m: 'Aves silvestres con H5N1 confirmado', med: '968 casos en 52 especies; más de 100.000 aves silvestres muertas', pot: '2023', rie: 'SAG', s: ['sagInforme23'] },
  { m: 'Focos en aves de corral', med: '12 planteles comerciales y 175 traspatios', pot: '2023', rie: 'SAG', s: ['sagInforme23'] },
  { m: 'Primer plantel comercial', med: 'Unas 40.000 reproductoras, Rancagua', pot: '13-03-2023', rie: 'SAG', s: ['sagPlantel'] },
  { m: 'Animales marinos muertos', med: '18.882: 16.310 lobos marinos, 2.493 pingüinos de Humboldt y otros; 47 positivos', pot: 'feb. a 28-07-2023', rie: 'Sernapesca', s: ['afdJulio'] },
  { m: 'Cisnes de cuello negro retirados', med: '427, Santuario Carlos Anwandter', pot: 'al 10-04-2023', rie: 'Seremi de Agricultura de Los Ríos', s: ['bbCisnes'] },
  { m: 'Casos humanos', med: '1: hombre de 53 años, Antofagasta, grave', pot: '29-03-2023', rie: 'Minsal, OMS', s: ['omsDON'] },
  { m: 'Aves muestreadas y enterradas', med: '132.726 muestreadas; 100.417 aves muertas enterradas', pot: 'al 07-12-2023', rie: 'SAG', s: ['sagAnio'] },
  { m: 'Ola de 2026', med: '3 planteles de postura (uno con más de 600.000 gallinas) y 45 traspatios', pot: 'mar. a jun. 2026', rie: 'SAG, Minagri', s: ['sagLibre26', 'emolMonte'] }
];

/* Hechos reales que ocurren pase lo que pase */
const REAL = {
  rPeru: { date: '29-11-2022', x: 'En Perú, el Serfor informa que al menos 13.869 aves marinas silvestres han muerto por influenza aviar H5N1 en la costa, entre ellas 10.257 pelícanos.', s: ['serforPeru'], fx: {} },
  rIqq: { date: '8-12-2022', x: 'Un día después del caso de Arica, el SAG confirma influenza aviar H5N1 en un pelícano en Iquique y en otro en Antofagasta. Por ahora solo hay aves silvestres afectadas, no aves de corral.', s: ['megaIqq'], fx: {} },
  rArica: { date: '7-12-2022', x: 'El ministro de Agricultura confirma el primer caso de influenza aviar H5N1 en Chile: un ave silvestre encontrada en mal estado en Arica. El SAG pide no manipular aves enfermas o muertas y avisar por sus canales. También aclara que el consumo y la exportación de productos avícolas no están afectados. Un estudio posterior indica que ese primer caso se confirmó en muestras de pelícanos muertos.', s: ['sagArica', 'ulloa23'], fx: {} },
  rEmerg: { date: '9-12-2022', x: 'El SAG declara emergencia zoosanitaria y activa su sistema de emergencia a nivel nacional (Resolución Exenta 7192/2022).', s: ['res7192'], fx: { coo: 3 } },
  rCaza: { date: '29-12-2022', x: 'El SAG suspende las autorizaciones de caza y captura de aves silvestres y de recolección de sus huevos y crías, mientras dure la emergencia (Resolución Exenta 7.589, publicada el 18-01-2023).', s: ['res7589'], fx: {} },
  rLobo: { date: '16-2-2023', x: 'Sernapesca confirma el primer mamífero marino con influenza aviar en Chile: un lobo marino macho de unos 250 kilos, varado con problemas respiratorios en la playa El Huáscar, en Antofagasta. Pide no tocar ni alimentar a los animales y avisar al 800 320 032.', s: ['cnnLobo'], fx: { eco: -3 } },
  rLlamado: { date: '24-2-2023', x: 'Salud, SAG y Sernapesca piden a la población no tocar ni mover aves ni animales marinos enfermos o muertos. Hay casos en aves silvestres en 11 regiones, desde Arica hasta Los Lagos, con 25 especies afectadas.', s: ['minsal24'], fx: {} },
  rPlantel: { date: '13-3-2023', x: 'Primer foco en un plantel comercial: unas 40.000 aves reproductoras en el sector poniente de Rancagua. El SAG lo detecta en menos de 24 horas y aplica su protocolo de sacrificio y aislamiento del área. Además, suspende por precaución su propia certificación de exportaciones de carne de ave.', s: ['sagPlantel'], fx: { ani: -5, agr: -8 } },
  rConsumo: { date: '14-3-2023', x: 'El Ministerio de Agricultura dice que se puede consumir huevo, pollo y pavo.', s: ['emolConsumo'], fx: {} },
  rSintomas: { date: '13 al 23-3-2023', x: 'El 13 de marzo, un hombre de 53 años de la Región de Antofagasta, sin enfermedades previas, empieza con tos, dolor de garganta y disfonía. El 21 consulta en un hospital local. El 22 ingresa al hospital regional con dificultad para respirar, y el 23 pasa a cuidados intensivos con ventilación mecánica.', s: ['omsDON'], fx: {} },
  rHumano: { date: '29-3-2023', x: 'El Minsal informa el primer caso humano de influenza aviar en Chile, confirmado por el ISP. La exposición más probable fue ambiental: cerca de su casa había aves o mamíferos marinos enfermos o muertos. Sus tres contactos cercanos dan negativo, y se hace seguimiento a nueve trabajadores de salud. La OMS evalúa como bajo el riesgo para la población general.', s: ['minsalHumano', 'omsDON'], fx: { con: -3 } },
  rPB2: { date: '18-4-2023', x: 'Un análisis de los CDC encuentra dos cambios en la proteína PB2 del virus del paciente. Esos cambios se asocian a adaptación a mamíferos. Probablemente surgieron durante su enfermedad, porque no aparecen en los virus de aves de la zona.', s: ['clinicPB2'], fx: {} },
  rCisnes: { date: '25-3 al 10-4-2023', x: 'En el Santuario de la Naturaleza Carlos Anwandter, en el humedal del río Cruces, se retiran 427 cisnes de cuello negro muertos. Se declara emergencia en la región de Los Ríos.', s: ['bbCisnes'], fx: { eco: -4 } },
  rTalca: { date: '13 al 17-4-2023', x: 'La Universidad de Talca cierra su campus por sospecha de influenza aviar en las aves de su jardín botánico, unas 350 entre silvestres y domésticas. El 15 de abril el SAG confirma aves positivas, y su destino queda sujeto al protocolo del SAG. La Seremi de Salud vigila a las personas que tuvieron contacto con ellas. El campus reabre el 17.', s: ['emolTalca', 'ltTalca'], fx: {} },
  rMarinos: { date: '14-5-2023', x: 'Sernapesca cuenta 7.060 animales marinos muertos: 5.860 lobos marinos comunes, 1.148 pingüinos de Humboldt, 24 chungungos, 16 marsopas espinosas y 12 delfines chilenos. Arica y Parinacota es la región más afectada.', s: ['ltMarinos'], fx: { eco: -3 } },
  rHuillin: { date: '26-5-2023', x: 'Un huillín varado en Puerto Natales, Magallanes, da positivo. Es una nueva especie afectada, en una nueva región.', s: ['bbHuillin'], fx: { eco: -2 } },
  rJulio: { date: '28-7-2023', x: 'Balance de Sernapesca: 18.882 animales marinos muertos desde febrero, entre ellos 16.310 lobos marinos comunes y 2.493 pingüinos de Humboldt. Solo 47 están confirmados, porque no se analiza cada cadáver.', s: ['afdJulio'], fx: { eco: -3 } },
  rLibre: { date: '22-8-2023', x: 'El Ministerio de Agricultura informa que Chile superó la influenza aviar en aves de corral. Todos los focos están cerrados. El SAG había muestreado unas 25.000 aves industriales y más de 96.000 de traspatio.', s: ['dfLibre'], fx: { agr: 6 } },
  rBalance: { date: '2023', x: 'Balance del año según el SAG: hubo focos en 12 planteles comerciales y 175 traspatios. En aves silvestres se confirmaron 968 casos en 52 especies, y murieron más de 100.000.', s: ['sagInforme23'], fx: {} },
  rAnio: { date: '7-12-2023', x: 'A un año del primer caso, el SAG informa 132.726 aves muestreadas y 100.417 aves muertas enterradas. Presenta su estrategia 2024: brigadas, encuestas de bioseguridad, seguimiento de rutas de aves silvestres en Tarapacá, Maule, Biobío y Magallanes, y un secuenciador de genoma completo. La emergencia nacional sigue vigente.', s: ['sagAnio'], fx: {} },
  rSeguro: { date: '8-1-2024', x: 'El Ministerio de Agricultura presenta un seguro para aves sacrificadas por resolución oficial del SAG. También cubre a los traspatios inscritos con Rol Único Pecuario. El objetivo es incentivar la denuncia temprana.', s: ['ltSeguro'], fx: {} },
  rCavei: { date: 'jul. 2024 y feb. 2025', x: 'El CAVEI recomienda no incluir la vacuna contra el H5N1 en el programa nacional y reforzar la vigilancia y el diagnóstico.', s: ['cavei'], fx: {} },
  rMonte: { date: '24 al 26-3-2026', x: 'El virus vuelve. Chile suspende la certificación de exportaciones avícolas y el SAG confirma el primer foco en un plantel industrial de la Región Metropolitana, en El Monte. Hay que sacrificar más de 600.000 gallinas. El mismo día la Universidad de Talca cierra otra vez su jardín botánico por aves positivas.', s: ['emolMonte', 'bbTalca26'], fx: { ani: -6, agr: -6 } },
  rReabre: { date: 'fines de marzo de 2026', x: 'En menos de una semana el SAG reabre Estados Unidos, México, Puerto Rico, Canadá y el Reino Unido. Los cierres de mercado bajan de unos 16 días en 2023 a 48 a 72 horas.', s: ['emolExport'], fx: {} },
  rLibre26: { date: '24-6-2026', x: 'Chile vuelve a declararse libre de influenza aviar en aves de corral, unos 90 días después de perder esa condición. En la ola de 2026 se afectaron 3 planteles de postura (Metropolitana, Maule y La Araucanía) y 45 traspatios. Hubo casos en aves silvestres en todas las regiones menos Coquimbo. La emergencia sigue, porque el virus circula en aves silvestres.', s: ['sagLibre26'], fx: { agr: 4 } }
};

const PEOPLE = {
  narr: { n: 'Narrador', r: '' },
  tu: { n: 'Tú', r: 'Integrante del equipo (profesión que elige el jugador)' },
  cam: { n: 'Dra. Camila Araya', r: 'Médico/a de urgencia, hospital de Antofagasta' },
  ign: { n: 'Ignacio Millán', r: 'Biólogo marino, centro de rescate de fauna' },
  art: { n: 'Don Arturo', r: 'Pescador de caleta, Arica' },
  rut: { n: 'Doña Rut', r: 'Cría 30 gallinas y patos junto a un estero, Maule' },
  leo: { n: 'Leo', r: 'Nieto de doña Rut, 10 años' },
  gab: { n: 'Gabriela', r: 'Encargada de turno de un plantel avícola' },
  ele: { n: 'Elena Vidal', r: 'Curadora de un jardín botánico universitario' },
  mat: { n: 'Matías', r: 'Guardaparques de un santuario de humedal' },
  vio: { n: 'Violeta', r: 'Periodista de una radio regional' }
};

const has = (st, f) => st.flags.includes(f);

/* Nodos de decisión. vista: mapa (tablero), escena (ilustrada) o pixel (recorrido).
   fase 1: llega el virus · fase 2: el salto · fase 3: el balance · fase 4: el virus vuelve */
const NODES = [
  /* ---------- Fase 1 · Llega el virus (dic. 2022 a feb. 2023) ---------- */
  { id: 'n0', fase: 1, date: 'Miércoles 7 de diciembre de 2022', place: 'caleta', vista: 'pixel', real: ['rPeru', 'rArica', 'rIqq'],
    lines: [
      { w: 'art', x: 'Los pelícanos se caen del aire, doctora. Caminan torcidos por la orilla y se mueren. Nunca había visto algo así.' },
      { w: 'ign', x: 'En Perú pasó lo mismo hace unas semanas. Si es influenza aviar, cada cadáver en la playa es virus para quien lo toque.' },
      { w: 'art', x: 'Los cabros de la caleta ya juntaron varios en un saco para quemarlos.' }
    ],
    ask: 'Hay pelícanos muertos y moribundos en la playa de la caleta. ¿Qué hace el equipo?',
    opts: [
      { t: 'Pedir que nadie los toque, marcar el lugar y avisar al SAG', fx: { per: 5, eco: 3, sab: 4, coo: 3 }, set: ['aviso_sag'], ficha: 'notocar' },
      { t: 'Ayudar a los pescadores a juntarlos y quemarlos rápido, aunque no haya guantes', fx: { per: -8, eco: 2, con: 3 }, set: ['manipula'] },
      { t: 'Tomar muestras con guantes y mascarilla y llevarlas al SAG', fx: { sab: 8, per: -2 }, set: ['muestra0'] },
      { t: 'Esperar: con el calor siempre mueren algunos pelícanos', fx: { eco: -5, sab: -3, per: -3 }, set: ['espera0'] },
      { nivel: 'terreno', t: 'Recorrer la caleta casa por casa con los pescadores y explicar qué hacer', fx: { con: 8, per: 5, coo: -2 }, set: ['aviso_sag', 'cercania'] },
      { nivel: 'fisc', t: 'Cerrar ese tramo de playa y levantar un acta de denuncia oficial', fx: { per: 6, sab: 4, agr: -3, con: -2 }, set: ['aviso_sag', 'cierre_playa'] },
      { nivel: 'reg', t: 'Convocar esta semana una mesa Una Salud con Salud, el SAG, Sernapesca, Medio Ambiente y los municipios', fx: { coo: 12, con: 2 }, set: ['aviso_sag', 'mesa'] },
      { nivel: 'nac', t: 'Pedir a Perú y a la OMSA los datos de sus brotes para preparar la respuesta', fx: { sab: 8, coo: 4 }, set: ['aviso_sag', 'datos_peru'] }
    ] },

  { id: 'n1', fase: 1, date: 'Diciembre de 2022', place: 'sala', vista: 'mapa', real: ['rEmerg', 'rCaza'],
    lines: [
      { w: 'narr', x: 'El SAG declaró la emergencia en todo el país. En la costa norte siguen apareciendo aves muertas. En el campo, nadie sabe si debe encerrar a sus gallinas.' },
      { w: 'rut', x: 'Mis gallinas andan sueltas desde siempre. ¿Dónde las voy a meter? No tengo plata para hacer un gallinero.' }
    ],
    ask: '¿Con qué medidas acompaña el equipo la emergencia en el campo y en la costa?',
    opts: [
      { t: 'Pedir el encierro de las aves de traspatio y de planteles, con visitas educativas y ayuda para armar gallineros', fx: { ani: 8, con: 4, coo: -2, agr: -2 }, set: ['encierro', 'educa'], ficha: 'traspatio' },
      { t: 'Exigir el encierro con multas, sin visitas ni ayuda', fx: { ani: 5, con: -7, agr: -4 }, set: ['encierro', 'multa'] },
      { t: 'Solo recomendar el encierro por radio y redes sociales', fx: { ani: -3, con: 1 } },
      { t: 'Formar una mesa Una Salud con el SAG, la Seremi de Salud, Sernapesca, Medio Ambiente, los municipios y las universidades', fx: { coo: 12, sab: 3 }, set: ['mesa'] },
      { mesa: 'mesa', t: 'Pedir a la mesa que reparta el trabajo: el SAG en aves, Sernapesca en mamíferos marinos, Salud en personas expuestas y Medio Ambiente en humedales', fx: { coo: 8, sab: 4, per: 3 }, set: ['protocolo'] },
      { nivel: 'terreno', t: 'Ayudar a doña Rut y a sus vecinos a encerrar sus aves con materiales reciclados', fx: { ani: 8, con: 8, coo: -3 }, set: ['encierro', 'cercania'] }
    ] },

  { id: 'n2', fase: 1, date: 'Enero de 2023, temporada de playa', place: 'playa', vista: 'pixel', hipotetico: true, real: [],
    lines: [
      { w: 'narr', x: 'Escenario hipotético: en pleno verano, la playa principal amanece con decenas de piqueros, guanayes y pelícanos muertos. Los turistas llegan a las diez.' },
      { w: 'ign', x: 'Si los dejamos, los perros y las gaviotas se los comen. Si los sacamos mal, nos llevamos el virus en las botas.' }
    ],
    ask: '¿Qué hace el equipo con los cadáveres de aves en la playa?',
    opts: [
      { t: 'Retirarlos con protección personal y enterrarlos el mismo día lejos de la playa, en un sitio cerrado', fx: { per: 5, eco: 4, coo: -2, agr: -1 }, set: ['retiro_seguro'] },
      { t: 'Pedir al camión de la basura municipal que los retire con el resto de los desechos', fx: { per: -5, eco: -3 }, set: ['retiro_inseguro'] },
      { t: 'Dejarlos donde están para no mover el virus', fx: { per: -6, eco: -5, con: -4, agr: -2 }, set: ['dejar'] },
      { t: 'Retirarlos con protección y guardar algunos para necropsia y muestras', fx: { per: 4, eco: 3, sab: 8, coo: -3 }, set: ['retiro_seguro', 'muestras_fauna'] },
      { nivel: 'terreno', t: 'Formar una brigada de voluntarios capacitados y con protección para recorrer la playa cada mañana', fx: { per: 3, eco: 4, con: 6 }, set: ['retiro_seguro', 'voluntarios'] },
      { nivel: 'nac', t: 'Pedir recursos de emergencia para que los municipios costeros tengan protección personal y sitios de entierro', fx: { coo: 6, per: 3, eco: 2 }, set: ['retiro_seguro'] }
    ] },

  { id: 'n3', fase: 1, date: 'Jueves 16 de febrero de 2023', place: 'playa', vista: 'escena', real: ['rLobo'],
    lines: [
      { w: 'ign', x: 'Tenemos un lobo marino grande en la orilla. Respira con mucho esfuerzo y babea. Hay bañistas a veinte metros sacándole fotos.' },
      { w: 'narr', x: 'Un grupo de jóvenes propone empujarlo de vuelta al mar.' }
    ],
    ask: 'Un lobo marino enfermo está varado en una playa con gente. ¿Qué haces?',
    opts: [
      { t: 'Cerrar ese tramo de playa, alejar a la gente y llamar a Sernapesca', fx: { per: 6, con: 2, agr: -3 }, set: ['cierre_playa'], ficha: 'notocar' },
      { t: 'Poner una cinta y un letrero, y dejar la playa abierta', fx: { per: 2, agr: 1 } },
      { t: 'Ayudar a devolverlo al mar entre varios', fx: { per: -8, eco: -2 }, set: ['manipula'] },
      { t: 'Pedir que un médico/a veterinario/a con protección lo evalúe y, si sufre sin esperanza, hacer eutanasia humanitaria y necropsia', fx: { sab: 6, eco: 2, con: -1, per: 3 }, set: ['eutanasia_lobo', 'muestras_fauna'] },
      { nivel: 'fisc', t: 'Ordenar con Sernapesca el retiro, la necropsia y el muestreo oficial del animal', fx: { sab: 7, coo: 4, per: 3 }, set: ['muestras_fauna'] },
      { nivel: 'reg', t: 'Cerrar por dos semanas las loberas y las playas de la región con varamientos', fx: { per: 6, eco: 5, agr: -6, con: -3 }, set: ['cierre_playa', 'cierre_colonias'] }
    ] },

  { id: 'n4', fase: 1, date: 'Viernes 24 de febrero de 2023', place: 'radio', vista: 'escena', real: ['rLlamado'],
    lines: [
      { w: 'vio', x: 'En la radio me preguntan si hay que dejar de ir a la playa y si el huevo contagia. ¿Qué les digo?' },
      { w: 'narr', x: 'Hay casos en aves silvestres en 11 regiones.' }
    ],
    ask: '¿Qué mensaje entrega el equipo a la población?',
    opts: [
      { t: 'Difundir «No toque, no mueva, avise» con los números del SAG y de Sernapesca en playas, caletas, radios y colegios', fx: { con: 8, per: 6, eco: 2 }, set: ['campana'], ficha: 'notocar' },
      { t: 'Decir: «No hay ningún riesgo para las personas»', fx: { con: -5, per: -4, agr: 2 }, set: ['minimiza'] },
      { t: 'Decir: «Es un virus mortal: no vaya a la playa»', fx: { con: -4, agr: -7, per: 2 }, set: ['alarma'] },
      { t: 'Difundir «No toque, no mueva, avise» y publicar un mapa con cada hallazgo confirmado', fx: { con: 9, sab: 4, per: 5 }, set: ['campana', 'datos_abiertos'] },
      { t: 'No decir nada hasta tener más datos', fx: { con: -8, per: -3 } },
      { mesa: 'mesa', t: 'Nombrar un solo vocero de la mesa para Salud, el SAG y Sernapesca, con preguntas y respuestas para las radios', fx: { con: 8, coo: 6 }, set: ['campana', 'vocero'] }
    ] },

  /* ---------- Fase 2 · El salto (mar. a abr. 2023) ---------- */
  { id: 'n5', fase: 2, date: 'Lunes 13 de marzo de 2023', place: 'plantel', vista: 'escena', real: ['rPlantel'],
    entry: st => has(st, 'encierro') ? {} : { ani: -6 }, entryCd: 'Si nunca se pidió el encierro de las aves: aves y animales domésticos −6',
    lines: [
      { w: 'gab', x: 'Amanecieron muertas muchas reproductoras en dos pabellones. Las demás no comen y tienen la cresta morada.' },
      { w: 'gab', x: 'Somos cuarenta trabajadores. ¿Qué pasa con nosotros?' }
    ],
    ask: 'El virus entró a un plantel con unas 40.000 aves reproductoras. ¿Qué hace el equipo?',
    opts: [
      { t: 'Sacrificar hoy todas las aves del plantel con un método humanitario, con acta y sin público', fx: { ani: 7, agr: -4, con: 2 }, set: ['sacrificio_rapido', 'bienestar'], ficha: 'plantel' },
      { t: 'Esperar una segunda prueba antes de sacrificar', fx: { ani: -10, agr: -3 }, set: ['espera_plantel'] },
      { t: 'Sacrificar, cerrar el área y controlar vehículos, personas y aves en los planteles cercanos', fx: { ani: 9, coo: 4, agr: -6 }, set: ['sacrificio_rapido', 'radio'] },
      { t: 'Sacrificar las aves y dar protección personal y seguimiento de salud a los trabajadores', fx: { ani: 7, per: 6, agr: -4 }, set: ['sacrificio_rapido', 'trabajadores'] },
      { nivel: 'terreno', t: 'Acompañar a los trabajadores durante el sacrificio y cuidar que sea rápido y sin sufrimiento', fx: { ani: 6, per: 3, con: 4, agr: -4 }, set: ['sacrificio_rapido', 'bienestar', 'trabajadores'] },
      { nivel: 'nac', t: 'Pedir a la industria que comparta en línea con el SAG sus datos de mortalidad diaria', fx: { sab: 8, coo: 4, ani: 3 }, set: ['sacrificio_rapido', 'datos_industria'] }
    ] },

  { id: 'n6', fase: 2, date: 'Lunes 13 de marzo de 2023, tarde', place: 'sala', vista: 'mapa', real: [],
    lines: [
      { w: 'narr', x: 'Con un foco en un plantel comercial, Chile ya no es país libre de influenza aviar en aves de corral. Los compradores extranjeros van a preguntar.' }
    ],
    ask: '¿Qué hace el equipo con las exportaciones de carne de ave?',
    opts: [
      { t: 'Suspender por precaución nuestra propia certificación y avisar a la OMSA y a todos los compradores', fx: { con: 6, coo: 4, agr: -6 }, set: ['autosusp'], ficha: 'exportar' },
      { t: 'Seguir exportando hasta que los compradores pregunten', fx: { con: -6, agr: 3 }, set: ['espera_export'] },
      { t: 'Escenario hipotético en 2023: proponer a los compradores zonas libres para seguir exportando desde las regiones sin focos', fx: { agr: 4, sab: 3, coo: 2 }, set: ['zonas'] },
      { nivel: 'reg', t: 'Pedir a la industria de la región un plan para los trabajadores mientras no se exporta', fx: { agr: 4, per: 2, coo: 3 } }
    ] },

  { id: 'n7', fase: 2, date: 'Martes 14 de marzo de 2023', place: 'feria', vista: 'escena', real: ['rConsumo'],
    lines: [
      { w: 'rut', x: 'En la feria nadie me compra huevos. Dicen que el huevo contagia la gripe del pollo.' }
    ],
    ask: '¿Qué dice el equipo sobre el consumo de huevo y carne de ave?',
    opts: [
      { t: 'Decir que se pueden consumir y explicar por qué: los focos se sacrifican y no salen a la venta, y hay que cocinar bien y lavarse las manos', fx: { con: 6, agr: 5, per: 2 }, set: ['consumo_claro'] },
      { t: 'Decir: «Coman tranquilos, el riesgo es cero»', fx: { agr: 4, con: -2 }, set: ['minimiza'] },
      { t: 'Recomendar no comer pollo ni huevo hasta nuevo aviso', fx: { agr: -12, con: -5, per: -1 }, set: ['alarma'] },
      { t: 'No referirse al tema', fx: { agr: -4, con: -4 }, set: ['rumor_huevo'] }
    ] },

  { id: 'n8', fase: 2, date: 'Martes 21 de marzo de 2023', place: 'hospital', vista: 'escena', real: ['rSintomas'],
    lines: [
      { w: 'cam', x: 'Es un hombre de 53 años, sano. Tiene tos, dolor de garganta y disfonía desde hace ocho días, y ahora le falta el aire.' },
      { w: 'cam', x: 'Vive a una cuadra de la costa. No ha viajado.' },
      { w: 'narr', x: 'Las conversaciones de esta escena son inventadas. Las fechas del paciente son reales.' }
    ],
    ask: 'La médica de urgencia tiene al paciente delante. ¿Qué hace?',
    opts: [
      { t: 'Preguntar si estuvo cerca de aves o animales marinos enfermos o muertos y pedir un estudio de influenza con subtipo', fx: { per: 8, sab: 6 }, set: ['sospecha'], ficha: 'humano' },
      { t: 'Tratarlo como una neumonía común, sin preguntar más', fx: { per: -6, sab: -4 }, set: ['sin_sospecha'] },
      { t: 'Indicar aislamiento respiratorio desde ya, avisar a la Seremi de Salud y pedir un estudio de influenza', fx: { per: 9, coo: 5, sab: 4 }, set: ['sospecha', 'aislamiento'] },
      { t: 'Darle de alta con indicaciones, porque la urgencia está llena', fx: { per: -12, con: -2 }, set: ['alta'] },
      { mesa: 'protocolo', t: 'Activar el protocolo acordado con la mesa: toda IRAG con exposición a aves se avisa el mismo día al SAG y a la Seremi', fx: { per: 8, coo: 8, sab: 5 }, set: ['sospecha', 'aislamiento'] },
      { nivel: 'fisc', t: 'Desde la Seremi, pedir a todos los hospitales de la costa que pregunten por exposición a aves en cada IRAG', fx: { per: 6, sab: 6, coo: 4 }, set: ['sospecha', 'vig_humana'] }
    ] },

  { id: 'n9', fase: 2, date: 'Miércoles 29 de marzo de 2023', place: 'sala', vista: 'mapa', real: ['rHumano'],
    entry: st => has(st, 'sospecha') ? { sab: 4 } : { per: -6, con: -4 }, entryCd: 'Si nadie sospechó a tiempo, la confirmación llega tarde: personas −6, confianza −4. Con sospecha: datos +4',
    lines: [
      { w: 'narr', x: 'Primer caso humano confirmado en Chile. El paciente está en cuidados intensivos.' },
      { w: 'vio', x: 'Todos quieren saber quién es y dónde vive. Hay vecinos que ya publicaron su nombre.' }
    ],
    ask: '¿Qué prioriza el equipo en la investigación del caso?',
    opts: [
      { t: 'Seguir a sus contactos y al personal de salud, y buscar aves y lobos muertos cerca de su casa', fx: { per: 7, sab: 6, coo: 4 }, set: ['contactos', 'ambiente'] },
      { t: 'Secuenciar el virus del paciente y compartir la secuencia con la OMS y los países vecinos', fx: { sab: 10, con: 3, coo: 2 }, set: ['secuencia'], ficha: 'pb2' },
      { t: 'Informar la región y la edad, y proteger la identidad del paciente', fx: { con: 5, per: 2 }, set: ['privacidad'] },
      { t: 'Publicar el barrio del paciente para que los vecinos se cuiden', fx: { con: -8, per: -2 }, set: ['expone'] },
      { nivel: 'terreno', t: 'Visitar la cuadra del paciente con Sernapesca: retirar cadáveres, explicar a los vecinos y escuchar sus miedos', fx: { per: 5, con: 7, eco: 3 }, set: ['ambiente', 'cercania'] },
      { nivel: 'nac', t: 'Hacer las tres cosas a la vez con un solo equipo: contactos, secuencia y una vocería que cuide la identidad del paciente', fx: { per: 5, sab: 8, con: 5, coo: -2 }, set: ['contactos', 'secuencia', 'privacidad'] }
    ] },

  { id: 'n10', fase: 2, date: 'Lunes 10 de abril de 2023', place: 'humedal', vista: 'pixel', real: ['rCisnes'],
    lines: [
      { w: 'mat', x: 'Cada mañana sacamos cisnes muertos del río. Los turistas siguen llegando en kayak a verlos.' },
      { w: 'mat', x: 'Un vecino propone matar a los cisnes enfermos para que no contagien a los demás.' }
    ],
    ask: 'El virus golpea a los cisnes de cuello negro de un santuario de humedal. ¿Qué hace el equipo?',
    opts: [
      { t: 'Retirar los cadáveres cada día con protección y cerrar el santuario al turismo por un tiempo', fx: { eco: 6, per: 3, agr: -3 }, set: ['retiro_seguro', 'cierre_humedal'], ficha: 'cisnes' },
      { t: 'Dejar que la naturaleza siga su curso', fx: { eco: -7, per: -3 }, set: ['dejar_humedal'] },
      { t: 'Sacrificar a los cisnes enfermos para cortar el contagio', fx: { eco: -9, con: -6 }, set: ['sacrificio_silvestre'], ficha: 'silvestre' },
      { t: 'Contar, muestrear y seguir a los sobrevivientes con la universidad y Conaf', fx: { sab: 8, eco: 3, coo: 2 }, set: ['vig_silvestre'] },
      { nivel: 'reg', t: 'Pedir a Medio Ambiente que sume a todos los humedales de la región a la vigilancia', fx: { eco: 5, sab: 5, coo: 4 }, set: ['vig_silvestre'] }
    ] },

  { id: 'n11', fase: 2, date: 'Jueves 13 de abril de 2023', place: 'jardin', vista: 'escena', real: ['rTalca'],
    lines: [
      { w: 'ele', x: 'Tenemos unas 350 aves en el jardín. Algunas murieron y otras están positivas. Hay patos que llevan años aquí. Los estudiantes los conocen por su nombre.' },
      { w: 'ele', x: 'Me preguntan si hay que sacrificarlas a todas. Nadie nos ha dicho con qué criterio.' },
      { w: 'narr', x: 'Las fuentes no dicen cuántas aves se sacrificaron en el jardín real. Las opciones son hipotéticas.' }
    ],
    ask: 'Hay aves positivas en un jardín botánico universitario. ¿Qué decide el equipo?',
    opts: [
      { t: 'Sacrificar todas las aves del jardín, positivas y negativas', fx: { ani: 4, con: -8, eco: -3 }, set: ['sacrificio_total'], ficha: 'jardin' },
      { t: 'Sacrificar solo las positivas y las enfermas, y aislar y muestrear al resto cada semana', fx: { ani: 2, sab: 5, con: 3 }, set: ['sacrificio_selectivo'] },
      { t: 'Trasladar las aves sanas a otro recinto para salvarlas', fx: { ani: -6, con: 2 }, set: ['traslado'] },
      { t: 'Cerrar el campus, desinfectar y vigilar a quienes tuvieron contacto con las aves', fx: { per: 6, coo: 3, con: 2 }, set: ['cierre_campus'] },
      { t: 'Reunir a un comité de ética y bienestar animal que fije criterios escritos antes de decidir', fx: { con: 6, coo: 3, sab: 2, ani: -2 }, set: ['etica'] },
      { mesa: 'mesa', t: 'Pedir a la mesa que decida con el SAG, la universidad y Salud, y que explique en público cada criterio', fx: { con: 7, coo: 5, ani: 2 }, set: ['etica', 'sacrificio_selectivo'] }
    ] },

  { id: 'n12', fase: 2, date: 'Fines de abril de 2023', place: 'traspatio', vista: 'pixel', hipotetico: true, real: [],
    lines: [
      { w: 'narr', x: 'Escenario hipotético en un traspatio del Maule, junto a un estero con patos silvestres.' },
      { w: 'rut', x: 'Se me murieron cinco gallinas en dos días. Si llamo al SAG, me matan todas y no me pagan nada. Con esos huevos vivo.' },
      { w: 'leo', x: 'Yo les doy comida todos los días. Ayer tomé en brazos a la colorada.' }
    ],
    ask: 'Doña Rut tiene aves muriendo y miedo de denunciar. ¿Qué hace el equipo?',
    opts: [
      { t: 'Denunciar al SAG y acompañar a la familia durante el sacrificio, explicando por qué', fx: { ani: 6, con: 3, agr: -3 }, set: ['denuncia'] },
      { t: 'Ayudarle a vender las aves que le quedan antes de que llegue el SAG', fx: { ani: -12, per: -5, agr: 2 }, set: ['ocultar'] },
      { t: 'Denunciar y conseguirle apoyo del municipio y de INDAP para reponer sus aves cuando se pueda', fx: { ani: 6, agr: 5, con: 6, coo: -2 }, set: ['denuncia', 'apoyo_traspatio'] },
      { t: 'No hacer nada: es una decisión de ella', fx: { ani: -8, per: -3 }, set: ['ocultar'] },
      { t: 'Denunciar y pedir a Salud que siga a Leo y a doña Rut por si aparecen síntomas', fx: { ani: 5, per: 6, agr: -3 }, set: ['denuncia', 'seguimiento_familia'] },
      { nivel: 'reg', t: 'Proponer a la región un fondo para las familias que pierden sus aves por orden del SAG', fx: { agr: 6, con: 6, ani: 3 }, set: ['denuncia', 'apoyo_traspatio'] }
    ] },

  /* ---------- Fase 3 · El balance (may. a ago. 2023) ---------- */
  { id: 'n13', fase: 3, date: 'Mayo de 2023', place: 'costa', vista: 'mapa', real: ['rMarinos', 'rHuillin'],
    lines: [
      { w: 'ign', x: 'Ya son miles de lobos marinos y más de mil pingüinos de Humboldt. Y ahora un huillín en Magallanes. Son especies que ya estaban en problemas.' }
    ],
    ask: '¿Qué hace el equipo por la fauna marina?',
    opts: [
      { t: 'Crear con universidades y Conaf un programa de monitoreo de pingüinos de Humboldt, chungungos y huillines', fx: { eco: 8, sab: 5, agr: -1 }, set: ['conservacion'], ficha: 'marinos' },
      { t: 'Cerrar al turismo las colonias de pingüinos y las loberas más golpeadas', fx: { eco: 5, agr: -4 }, set: ['cierre_colonias'] },
      { t: 'No hacer nada especial: la naturaleza se recupera sola', fx: { eco: -6 } },
      { t: 'Rescatar y rehabilitar animales enfermos en centros de rescate', fx: { eco: 2, per: -4, con: 4 }, set: ['rescate'] },
      { t: 'Rescatar animales solo con protección completa, protocolo de bioseguridad y vigilancia de salud del personal', fx: { eco: 3, per: 2, con: 4, sab: 2 }, set: ['rescate', 'trabajadores'] }
    ] },

  { id: 'n14', fase: 3, date: 'Junio de 2023', place: 'plantel', vista: 'escena', hipotetico: true, real: [],
    lines: [
      { w: 'gab', x: 'Las brigadas que retiran aves y los trabajadores de los planteles están cansados. Algunos usan la mascarilla colgando del cuello.' }
    ],
    ask: '¿Cómo protege el equipo a las personas más expuestas?',
    opts: [
      { t: 'Dar protección personal, capacitación y vacuna de la influenza estacional, y pedir aviso inmediato de síntomas', fx: { per: 8, coo: 3 }, set: ['trabajadores'], ficha: 'cavei' },
      { t: 'Solo entregar mascarillas', fx: { per: 2 } },
      { t: 'No hacer nada nuevo: ya se les avisó al principio', fx: { per: -5 }, set: ['trabajadores_no'] },
      { t: 'Protegerlos y, además, hacerles seguimiento de salud con exámenes cuando haya síntomas', fx: { per: 8, sab: 4, coo: -1 }, set: ['trabajadores', 'vig_humana'] }
    ] },

  { id: 'n15', fase: 3, date: 'Fines de julio de 2023', place: 'sala', vista: 'mapa', real: ['rJulio'],
    lines: [
      { w: 'narr', x: 'Los casos en aves de corral bajan desde junio. Ahora hay que decidir qué se mantiene en el presupuesto del próximo año.' }
    ],
    ask: '¿Qué hace el equipo con la vigilancia ahora que bajan los casos?',
    opts: [
      { t: 'Secuenciar con universidades el virus de aves y mamíferos para ver si cambia', fx: { sab: 10, coo: 2 }, set: ['secuencia'] },
      { t: 'Crear una plataforma de datos compartida entre el SAG, Sernapesca, Salud, Medio Ambiente y las universidades', fx: { coo: 8, sab: 6, con: 3 }, set: ['datos_abiertos', 'plataforma'] },
      { t: 'Recortar la vigilancia porque hay menos casos', fx: { sab: -8, agr: 2 }, set: ['recorte'] },
      { t: 'Mantener la vigilancia de aves silvestres en humedales y costa, aunque baje la noticia', fx: { sab: 6, eco: 4 }, set: ['vig_perm'] }
    ] },

  { id: 'n16', fase: 3, date: 'Martes 22 de agosto de 2023', place: 'sala', vista: 'mapa', real: ['rLibre', 'rBalance'],
    lines: [
      { w: 'narr', x: 'Chile superó la influenza aviar en aves de corral. La industria quiere celebrar. Los guardaparques advierten que el virus sigue en las aves silvestres.' }
    ],
    ask: '¿Qué hace el equipo ahora que Chile recuperó su estatus?',
    opts: [
      { t: 'Levantar el encierro de las aves y desarmar las brigadas', fx: { agr: 5, ani: -3, sab: -4 }, set: ['guardia_baja'] },
      { t: 'Mantener la bioseguridad y la vigilancia en aves silvestres: la emergencia sigue', fx: { ani: 4, sab: 4, agr: -1 }, set: ['vig_perm'] },
      { t: 'Reabrir mercados y dejar preparado un plan de zonificación para la próxima vez', fx: { agr: 7, coo: 3 }, set: ['zonas'], ficha: 'exportar' },
      { nivel: 'nac', t: 'Pedir a los ministerios un plan de preparación Una Salud con presupuesto para los próximos años', fx: { coo: 8, sab: 3, agr: -1 }, set: ['vig_perm', 'comite_perm'] }
    ] },

  /* ---------- Fase 4 · El virus vuelve (dic. 2023 a jun. 2026) ---------- */
  { id: 'n17', fase: 4, date: 'Diciembre de 2023 y enero de 2024', place: 'sala', vista: 'mapa', real: ['rAnio', 'rSeguro'],
    lines: [
      { w: 'narr', x: 'A un año del primer caso, llegan otra vez las aves migratorias del hemisferio norte.' },
      { w: 'rut', x: 'Ahora dicen que hay un seguro. ¿Me sirve a mí, que tengo veinte gallinas?' }
    ],
    ask: '¿Qué deja preparado el equipo para la próxima ola?',
    opts: [
      { t: 'Inscribir a las familias de traspatio en el SAG y en el seguro, y ayudarlas a cumplir los requisitos', fx: { agr: 6, con: 5, ani: 4, coo: -1 }, set: ['seguro'], ficha: 'seguro' },
      { t: 'Crear un comité Una Salud permanente con veterinarios, médicos, ecólogos, municipios y comunidades', fx: { coo: 10, con: 3 }, set: ['comite_perm'] },
      { t: 'Dar cursos a veterinarios, médicos y enfermeras sobre sospecha, protección y notificación', fx: { per: 5, sab: 4 }, set: ['educa_perm'] },
      { t: 'No hacer nada: la emergencia ya pasó', fx: { sab: -6, coo: -4 }, set: ['guardia_baja'] }
    ] },

  { id: 'n18', fase: 4, date: 'Julio de 2024', place: 'sala', vista: 'escena', real: ['rCavei'],
    lines: [
      { w: 'cam', x: 'Algunos colegas piden vacunar contra el H5N1 a todo el personal de salud. Otros dicen que no hay vacuna aprobada.' }
    ],
    ask: '¿Qué propone el equipo sobre vacunas?',
    opts: [
      { t: 'Seguir al CAVEI: sin vacuna H5N1 por ahora, y reforzar la vigilancia y la vacuna estacional en expuestos', fx: { per: 3, sab: 4, con: 3 }, set: ['vig_humana'], ficha: 'cavei' },
      { t: 'Exigir una vacuna H5N1 para toda la población', fx: { con: -4, coo: -3 } },
      { t: 'Escenario hipotético: estudiar con la industria y los compradores una vacuna para aves de corral, antes de la próxima ola', fx: { ani: 3, sab: 3, agr: -2 }, set: ['vacuna_aves'] },
      { t: 'No hablar de vacunas para no alarmar', fx: { con: -3 } }
    ] },

  { id: 'n19', fase: 4, date: 'Martes 24 a jueves 26 de marzo de 2026', place: 'plantel', vista: 'escena', real: ['rMonte'],
    entry: st => (['seguro', 'comite_perm', 'vig_perm', 'zonas', 'plataforma'].filter(f => has(st, f)).length >= 2) ? { coo: 5, sab: 3 } : { coo: -5, ani: -4 },
    entryCd: 'Si el equipo dejó preparadas dos o más cosas (seguro, comité, vigilancia, zonificación o plataforma de datos): coordinación +5, datos +3. Si no: coordinación −5, aves −4',
    lines: [
      { w: 'gab', x: 'Ahora trabajo en un plantel de postura en El Monte. Son más de 600.000 gallinas. Esta vez sabemos qué hacer, ¿cierto?' }
    ],
    ask: 'El virus llega a un plantel industrial de más de 600.000 gallinas. ¿Qué hace el equipo?',
    opts: [
      { t: 'Sacrificar de inmediato, aplicar cuarentena estricta y zonificar, con aviso a los compradores en horas', fx: { ani: 7, agr: 5, coo: 3 }, set: ['sacrificio_rapido', 'zonas'], ficha: 'exportar' },
      { t: 'Sacrificar de inmediato y suspender todas las exportaciones del país hasta nuevo aviso', fx: { ani: 7, agr: -8, con: 2 }, set: ['sacrificio_rapido'] },
      { t: 'Esperar a confirmar en un segundo laboratorio', fx: { ani: -10, agr: -4 }, set: ['espera_plantel'] },
      { t: 'Sacrificar con protección y seguimiento de salud para los cientos de trabajadores y brigadistas', fx: { ani: 6, per: 7 }, set: ['sacrificio_rapido', 'trabajadores'] },
      { mesa: 'comite_perm', t: 'Activar el comité permanente: SAG, Salud y municipios con un plan ya escrito', fx: { coo: 10, ani: 5, per: 4 }, set: ['sacrificio_rapido'] }
    ] },

  { id: 'n20', fase: 4, date: 'Miércoles 24 de junio de 2026', place: 'costa', vista: 'mapa', real: ['rReabre', 'rLibre26'],
    lines: [
      { w: 'narr', x: 'Chile vuelve a ser libre en aves de corral. El virus sigue en las aves silvestres de casi todas las regiones.' },
      { w: 'ign', x: 'Esto no se termina. La pregunta es qué dejamos funcionando cuando nadie esté mirando.' }
    ],
    ask: '¿Qué deja funcionando el equipo?',
    opts: [
      { t: 'Dejar vigilancia permanente en costa y humedales, con pescadores, guardaparques y escuelas que avisan', fx: { eco: 6, sab: 5, con: 4 }, set: ['vig_perm', 'comunitario'] },
      { t: 'Crear un sistema que reúna en un solo tablero los datos de aves, mamíferos marinos y personas', fx: { sab: 8, coo: 5 }, set: ['plataforma'] },
      { t: 'Apoyar a los traspatios para que tengan gallineros cerrados y agua protegida', fx: { ani: 6, agr: 4 }, set: ['encierro'] },
      { t: 'Cerrar la emergencia y pasar a otros temas', fx: { sab: -6, eco: -4, coo: -3 }, set: ['guardia_baja'] }
    ] }
];

/* Sucesos: se disparan solos según lo que hiciste o dejaste de hacer. Todos son inventados. */
const EVENTS = [
  { id: 'e_perro', after: 'n2', vista: 'pixel', cd: 'Los cadáveres quedaron en la playa o los retiró el camión de la basura',
    when: st => has(st, 'dejar') || has(st, 'retiro_inseguro'), fx: { ani: -6, per: -3, con: -3 }, set: ['perro'],
    lines: [{ w: 'art', x: 'El perro de mi vecino se comió un piquero de la orilla. Ahora no se levanta.' }, { w: 'narr', x: 'Este suceso es inventado para el juego.' }] },
  { id: 'e_selfie', after: 'n3', vista: 'escena', cd: 'La playa siguió abierta y no hubo campaña',
    when: st => !has(st, 'cierre_playa') && !has(st, 'campana'), fx: { per: -5, con: -2 }, set: ['contacto_turistas'],
    lines: [{ w: 'vio', x: 'Circulan videos de turistas tocando y alimentando a un lobo marino enfermo. Tienen miles de reproducciones.' }] },
  { id: 'e_rumor', after: 'n4', vista: 'mapa', cd: 'Confianza bajo 45',
    when: st => st.ind.con < 45, fx: { con: -6, agr: -6 }, set: ['rumor'],
    lines: [{ w: 'narr', x: 'Circula un audio que dice que el huevo y el pollo contagian la gripe aviar. Las ventas de huevos caen en las ferias.' }] },
  { id: 'e_socios', after: 'n6', vista: 'mapa', cd: 'Chile siguió exportando sin avisar',
    when: st => has(st, 'espera_export'), fx: { agr: -10, con: -5, coo: -3 }, set: ['socios_cierran'],
    lines: [{ w: 'narr', x: 'Escenario hipotético: un comprador se entera por la prensa y rechaza un embarque en el puerto. Otros tres mercados cierran sin aviso.' }] },
  { id: 'e_vuelve', after: 'n8', vista: 'escena', cd: 'El paciente fue dado de alta',
    when: st => has(st, 'alta'), fx: { per: -10, con: -5 }, set: ['alta_vuelve'],
    lines: [{ w: 'cam', x: 'El paciente volvió a las 48 horas, mucho peor. Ya no respiraba solo.' }, { w: 'narr', x: 'Este suceso es inventado para el juego.' }] },
  { id: 'e_traslado', after: 'n11', vista: 'escena', cd: 'Las aves sanas del jardín se trasladaron a otro recinto',
    when: st => has(st, 'traslado'), fx: { ani: -8, eco: -3, con: -4 }, set: ['foco_traslado'],
    lines: [{ w: 'narr', x: 'Escenario hipotético: una semana después, el virus aparece en el recinto que recibió las aves.' }] },
  { id: 'e_polemica', after: 'n11', vista: 'escena', cd: 'Se sacrificaron todas las aves sin criterios escritos',
    when: st => has(st, 'sacrificio_total') && !has(st, 'etica'), fx: { con: -6, coo: -3 }, set: ['polemica'],
    lines: [{ w: 'vio', x: 'Estudiantes y vecinos protestan frente al jardín con fotos de los patos. Nadie sabe explicar por qué murieron también las aves negativas.' }] },
  { id: 'e_vecinos', after: 'n12', vista: 'pixel', cd: 'Las aves enfermas no se denunciaron',
    when: st => has(st, 'ocultar'), fx: { ani: -10, agr: -4, con: -3 }, set: ['foco_vecinos'],
    lines: [{ w: 'narr', x: 'Escenario hipotético: tres traspatios vecinos tienen aves muertas. El SAG llega cuando el virus ya recorrió el estero.' }] },
  { id: 'e_leo', after: 'n12', vista: 'escena', cd: 'Nadie siguió la salud de la familia y las aves no se denunciaron',
    when: st => has(st, 'ocultar') && !has(st, 'seguimiento_familia'), fx: { per: -8, con: -4 }, set: ['leo'],
    lines: [{ w: 'rut', x: 'Leo tiene fiebre y los ojos rojos. En el consultorio nadie le preguntó por las gallinas.' }, { w: 'narr', x: 'Escenario hipotético: días después se supo que era influenza estacional, pero nadie pudo descartar la influenza aviar a tiempo.' }] },
  { id: 'e_cluster', after: 'n12', vista: 'escena', cd: 'Se manipularon animales sin protección y nadie sospechó influenza aviar en el hospital',
    when: st => has(st, 'manipula') && (has(st, 'sin_sospecha') || has(st, 'alta')), fx: { per: -20, con: -8 }, set: ['cluster'],
    lines: [{ w: 'cam', x: 'Dos pescadores de la caleta llegaron con neumonía grave. Uno de ellos murió anoche. Los dos habían movido pelícanos muertos con las manos.' }, { w: 'narr', x: 'Este suceso es inventado: en Chile hubo un solo caso humano y el paciente sobrevivió.' }] },
  { id: 'e_pinguinos', after: 'n13', vista: 'pixel', cd: 'Sin monitoreo ni cierre de colonias, con costa y fauna bajo 45',
    when: st => !has(st, 'conservacion') && !has(st, 'cierre_colonias') && st.ind.eco < 45, fx: { eco: -8 }, set: ['colonia_perdida'],
    lines: [{ w: 'ign', x: 'Escenario hipotético: una colonia de pingüinos de Humboldt perdió casi todos sus nidos esta temporada. Nadie la estaba contando.' }] },
  { id: 'e_brigada', after: 'n14', vista: 'escena', cd: 'No se protegió a los trabajadores en ningún momento',
    when: st => !has(st, 'trabajadores'), fx: { per: -8, coo: -3 }, set: ['brigadista'],
    lines: [{ w: 'gab', x: 'Un brigadista que retiraba aves tiene conjuntivitis y fiebre. Está aislado esperando el resultado.' }, { w: 'narr', x: 'Este suceso es inventado para el juego.' }] },
  { id: 'e_otono', after: 'n16', vista: 'pixel', cd: 'Se levantó el encierro y se desarmaron las brigadas',
    when: st => has(st, 'guardia_baja'), fx: { ani: -6, agr: -3 }, set: ['foco_otono'],
    lines: [{ w: 'narr', x: 'Escenario hipotético: con las aves sueltas otra vez, aparece un foco en un traspatio junto a un humedal.' }] },
  { id: 'e_cierres', after: 'n19', vista: 'mapa', cd: 'No había zonificación preparada',
    when: st => !has(st, 'zonas'), fx: { agr: -8 }, set: ['mercados_cerrados'],
    lines: [{ w: 'narr', x: 'Escenario hipotético: sin zonas acordadas con los compradores, los mercados quedan cerrados semanas y no días.' }] }
];

/* Finales: se revisan en este orden. El colapso puede ocurrir antes de terminar */
const ENDINGS = [
  { id: 'colapso', tipo: 'colapso', t: 'Se nos fue de las manos', cd: 'Dos o más de estos indicadores en 20 o menos: personas, aves y animales domésticos, confianza, datos, coordinación y economía (se revisa después de cada decisión)',
    when: st => ['per', 'ani', 'con', 'sab', 'coo', 'agr'].filter(k => st.ind[k] <= 20).length >= 2,
    x: 'Cada problema sin resolver alimentó al siguiente. Las familias dejaron de denunciar, los servicios dejaron de hablarse y el virus encontró caminos que nadie estaba mirando.' },
  { id: 'salto', tipo: 'triste', t: 'El salto', cd: 'Hubo casos graves en pescadores y personas en 35 o menos',
    when: st => has(st, 'cluster') && st.ind.per <= 35,
    x: 'Uno de los pescadores murió y la caleta quedó marcada. El virus no pasó entre personas, pero llegó a ellas porque nadie quiso tocar el tema a tiempo. En la caleta todavía se preguntan qué faltó.' },
  { id: 'gallineros', tipo: 'triste', t: 'El virus se quedó en los gallineros', cd: 'Las aves enfermas se ocultaron y aves y animales domésticos en 40 o menos',
    when: st => has(st, 'ocultar') && st.ind.ani <= 40,
    x: 'Las familias aprendieron que denunciar significaba perderlo todo, así que dejaron de hacerlo. Los focos de traspatio se volvieron invisibles y cada otoño hay que empezar de nuevo.' },
  { id: 'tarde', tipo: 'triste', t: 'Los datos llegaron tarde', cd: 'Datos 70 o más, con personas o aves y animales domésticos en 35 o menos',
    when: st => st.ind.sab >= 70 && (st.ind.ani <= 35 || st.ind.per <= 35),
    x: 'El equipo tiene las mejores secuencias y mapas del país. Pero mientras se juntaban los datos, las personas y los animales siguieron expuestos.' },
  { id: 'mercados', tipo: 'triste', t: 'Mercados cerrados', cd: 'Economía en 25 o menos',
    when: st => st.ind.agr <= 25,
    x: 'La costa y los gallineros se recuperan, pero muchas familias de traspatio dejaron de criar, planteles pequeños cerraron y las caletas perdieron la temporada. La emergencia sanitaria también fue una emergencia económica, y esa parte quedó sin resolver.' },
  { id: 'costavacia', tipo: 'triste', t: 'Libres, pero con la costa vacía', cd: 'Economía 55 o más, con costa y fauna silvestre en 30 o menos',
    when: st => st.ind.agr >= 55 && st.ind.eco <= 30,
    x: 'Las exportaciones volvieron y el país celebró. En las loberas y los humedales nadie celebró: las colonias tardarán años en recuperarse y nadie quedó contándolas.' },
  { id: 'jardin', tipo: 'abierto', t: 'El jardín en silencio', cd: 'Se sacrificaron todas las aves del jardín sin criterios escritos y la confianza quedó en 45 o menos',
    when: st => has(st, 'sacrificio_total') && !has(st, 'etica') && st.ind.con <= 45,
    x: 'El brote se controló, pero la universidad y los vecinos no olvidan cómo se decidió. La próxima vez que el SAG pida algo, muchos van a preguntar primero con qué criterio.' },
  { id: 'desconfianza', tipo: 'abierto', t: 'Nadie nos cree', cd: 'Confianza en 25 o menos',
    when: st => st.ind.con <= 25,
    x: 'El equipo acertó en casi todo, pero la gente dejó de escucharlo. La próxima alerta, real o falsa, va a correr más rápido que cualquier dato.' },
  { id: 'mitad', tipo: 'abierto', t: 'Una salud a medias', cd: 'Entre personas, aves y animales domésticos, y costa y fauna: uno en 70 o más y otro en 40 o menos',
    when: st => { const v = ['per', 'ani', 'eco'].map(k => st.ind[k]); return v.some(x => x >= 70) && v.some(x => x <= 40); },
    x: 'El equipo cuidó muy bien una parte del problema y descuidó otra. Con la influenza aviar, lo que le pasa a las aves silvestres, a las gallinas y a las personas termina siendo lo mismo.' },
  { id: 'preparados', tipo: 'feliz', t: 'Preparados para la próxima', cd: 'Personas y confianza en 55 o más, coordinación en 55 o más, costa y fauna en 45 o más, y dos o más de estas medidas funcionando: comité permanente, seguro, vigilancia permanente, zonificación o plataforma de datos',
    when: st => st.ind.per >= 55 && st.ind.con >= 55 && st.ind.coo >= 55 && st.ind.eco >= 45 && ['comite_perm', 'seguro', 'vig_perm', 'zonas', 'plataforma'].filter(f => has(st, f)).length >= 2,
    x: 'El virus volvió y va a volver otra vez. Pero ahora un pescador que ve un pelícano muerto sabe a quién llamar, doña Rut tiene su gallinero cerrado y su seguro, y el aviso de un hospital llega el mismo día al SAG.' },
  { id: 'costa', tipo: 'feliz', t: 'La costa resiste', cd: 'Personas, aves y animales domésticos y costa y fauna en 50 o más, y confianza en 45 o más',
    when: st => ['per', 'ani', 'eco'].every(k => st.ind[k] >= 50) && st.ind.con >= 45,
    x: 'Hubo pérdidas que no se pueden deshacer, pero la costa, los gallineros y las personas salieron adelante juntos. El equipo aprendió que ningún servicio podía con esto solo.' },
  { id: 'abierto', tipo: 'abierto', t: 'El virus vuelve', cd: 'Ninguno de los anteriores',
    when: () => true,
    x: 'Hubo aciertos y hubo costos. El virus sigue en las aves silvestres, y lo que no se resolvió esta vez va a volver en la próxima temporada de migración.' }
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
  ask: 'Primera sesión de la mesa Una Salud: ¿qué prioriza en su plan de trabajo?',
  opts: [
    { t: 'Priorizar a las personas expuestas: un protocolo con los hospitales para cada IRAG con contacto con aves', fx: { per: 6, coo: 3 }, set: ['mesa_personas', 'protocolo'], abre: 'Más adelante, en el hospital, podrás activar el protocolo acordado (21 de marzo).' },
    { t: 'Priorizar los datos: muestrear y secuenciar aves, mamíferos marinos y personas con un mismo plan', fx: { sab: 10 }, set: ['mesa_datos'], abre: 'La vigilancia de fauna sumará más datos en cada decisión de muestreo.' },
    { t: 'Priorizar a las familias de traspatio: visitas, gallineros y apoyo para que nadie esconda sus aves', fx: { ani: 6, agr: 3, con: 3 }, set: ['mesa_traspatio', 'educa'], abre: 'Doña Rut tendrá a quién llamar cuando se le mueran las gallinas (abril).' },
    { t: 'Priorizar la costa y la fauna: retiro seguro de cadáveres, cierre de colonias y conteo de especies amenazadas', fx: { eco: 8, per: 2 }, set: ['mesa_costa', 'retiro_seguro'], abre: 'Las playas y loberas tendrán un protocolo antes del verano.' }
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

/* Ruta institucional: momentos en que el jugador asume un cargo, en orden cronológico.
   Los hechos citados son reales; la decisión y su efecto son del juego (hipotéticos). */
const INST = [
  { id: 'iArica', after: 'n0', date: '7 de diciembre de 2022', rol: 'Médico/a veterinario/a de turno del SAG en Arica', escena: 'aviso', real: ['rArica'],
    ask: 'Llega una denuncia: pelícanos muertos en una caleta. Es la primera vez que sospechas influenza aviar en Chile. ¿Qué haces?',
    opts: [
      { t: 'Ir con protección personal, tomar muestras y mandarlas al laboratorio del SAG con prioridad', fx: { sab: 8, coo: 3 } },
      { t: 'Esperar más denuncias antes de ir', fx: { sab: -6, eco: -4 } },
      { t: 'Avisar también a Salud y a Sernapesca, aunque falte el resultado', fx: { coo: 8, per: 3 }, set: ['aviso_sag'] },
      { t: 'Pedir a los pescadores que traigan un ave muerta a la oficina', fx: { per: -6, sab: 3 }, set: ['manipula'] }] },
  { id: 'iSernapesca', after: 'n3', date: '16 de febrero de 2023', rol: 'Director/a regional de Sernapesca en Antofagasta', escena: 'costa', real: ['rLobo'],
    ask: 'Se confirma el primer lobo marino positivo. Tu equipo es pequeño y la costa es larga. ¿Qué priorizas?',
    opts: [
      { t: 'Armar un protocolo de varamientos con municipios, la Armada y centros de rescate, con protección para todos', fx: { coo: 8, per: 4, eco: 3 }, set: ['protocolo_varamientos'] },
      { t: 'Contar los animales muertos cada semana y publicar el conteo', fx: { sab: 6, con: 4 } },
      { t: 'Atender solo los casos que lleguen por teléfono', fx: { eco: -4, sab: -2 } },
      { t: 'Pedir apoyo a universidades para necropsias y muestras de cada especie', fx: { sab: 8, eco: 2 }, set: ['muestras_fauna'] }] },
  { id: 'iMinagri', after: 'n6', date: '13 de marzo de 2023', rol: 'Ministro/a de Agricultura', escena: 'prensa', real: ['rPlantel'],
    ask: 'Hay conferencia de prensa por el primer foco comercial. ¿Qué anuncias?',
    opts: [
      { t: 'Explicar qué pasó, qué se hizo en menos de 24 horas y qué viene, con los números del SAG', fx: { con: 8, coo: 3 } },
      { t: 'Asegurar que la situación está totalmente controlada y que no hay más riesgo', fx: { con: -6, agr: 2 } },
      { t: 'Anunciar un plan de apoyo para los trabajadores y pequeños productores afectados', fx: { agr: 6, con: 4 }, set: ['apoyo_traspatio'] },
      { t: 'No dar la conferencia y mandar un comunicado escrito', fx: { con: -4 } }] },
  { id: 'iSeremi', after: 'n8', date: '29 de marzo de 2023', rol: 'Seremi de Salud de Antofagasta', escena: 'sala', real: ['rHumano'],
    ask: 'Tienes el primer caso humano del país en tu región. ¿Qué ordenas primero?',
    opts: [
      { t: 'Ordenar el estudio de contactos, el seguimiento del personal de salud y la búsqueda activa de casos respiratorios en la costa', fx: { per: 8, sab: 5 }, set: ['contactos'] },
      { t: 'Cerrar todas las playas de la región', fx: { per: 3, agr: -8, con: -4 } },
      { t: 'Coordinar con el SAG y Sernapesca el retiro de animales muertos cerca de la casa del paciente', fx: { per: 5, eco: 3, coo: 5 }, set: ['ambiente'] },
      { t: 'Esperar instrucciones del ministerio', fx: { per: -5, coo: -4 } }] },
  { id: 'iVocero', after: 'n9', date: '29 de marzo de 2023, noche', rol: 'Ministro/a de Salud', escena: 'prensa', real: ['rHumano'],
    ask: 'Todo el país pregunta por el caso humano. ¿Qué informas?',
    opts: [
      { t: 'Explicar qué se sabe, qué no y qué evitar: no hay contagio entre personas y el riesgo para la población es bajo', fx: { con: 10, per: 3 } },
      { t: 'Asegurar que no hay ningún riesgo y que no hay que preocuparse', fx: { con: -6, per: -3 } },
      { t: 'Informar el nombre de la comuna y el barrio del paciente', fx: { con: -6 }, set: ['expone'] },
      { t: 'Dar recomendaciones concretas: no tocar animales, vacunarse contra la influenza estacional si se está expuesto y consultar si hay síntomas tras el contacto con aves', fx: { per: 6, con: 7 }, set: ['campana'] }] },
  { id: 'iplan', after: 'n9', date: 'Abril de 2023', rol: 'Coordinador/a de vigilancia de la mesa Una Salud', escena: 'terreno', real: ['rPB2'], tipo: 'plan',
    ask: 'Tienes tres equipos por un mes. Arma el plan de vigilancia: dónde, qué, quién y cada cuánto.' },
  { id: 'iMMA', after: 'n10', date: '10 de abril de 2023', rol: 'Seremi del Medio Ambiente de Los Ríos', escena: 'costa', real: ['rCisnes'],
    ask: 'Los cisnes del santuario siguen muriendo. ¿Qué haces?',
    opts: [
      { t: 'Armar un plan de monitoreo del humedal con Conaf, universidades y guardaparques, sin sacrificar fauna silvestre', fx: { eco: 6, sab: 5 }, set: ['vig_silvestre'] },
      { t: 'Cerrar el santuario y suspender el turismo hasta nuevo aviso', fx: { eco: 4, agr: -4 }, set: ['cierre_humedal'] },
      { t: 'Esperar a que el SAG resuelva: es su emergencia', fx: { eco: -5, coo: -4 } },
      { t: 'Informar a la comunidad qué se sabe de los cisnes y pedir que avisen sin tocarlos', fx: { con: 6, eco: 2 }, set: ['campana'] }] },
  { id: 'iRector', after: 'n11', date: '15 de abril de 2023', rol: 'Rector/a de la universidad', escena: 'sala', real: ['rTalca'], hipotetico: true,
    ask: 'Escenario hipotético: estudiantes y académicos piden saber qué pasará con las aves del jardín. ¿Qué haces?',
    opts: [
      { t: 'Explicar públicamente el protocolo del SAG y los criterios de cada decisión', fx: { con: 8, coo: 3 } },
      { t: 'No comentar para no generar polémica', fx: { con: -6 } },
      { t: 'Abrir una conversación con estudiantes de veterinaria, biología y ética sobre lo que pasó', fx: { con: 6, sab: 2 }, set: ['etica'] },
      { t: 'Pedir al SAG que salve a todas las aves, cueste lo que cueste', fx: { con: 3, ani: -5, coo: -4 } }] },
  { id: 'imedidas', after: 'n16', date: 'Septiembre de 2023', rol: 'Ministro/a de Salud, junto a Agricultura y Medio Ambiente', escena: 'sala', real: ['rBalance'], tipo: 'paquete', hipotetico: true,
    ask: 'Escenario hipotético: arma el paquete de medidas Una Salud para el próximo año. Elige una medida para las personas, una para los animales y una para el ambiente.',
    grupos: [
      { k: 'hum', t: 'Salud de las personas', opts: [
        { t: 'Vigilar las IRAG en todos los hospitales, preguntando por exposición a aves', fx: { per: 6, sab: 3 } },
        { t: 'Proteger a los trabajadores expuestos y vacunarlos contra la influenza estacional', fx: { per: 5, coo: 2 } },
        { t: 'Cerrar playas cada vez que haya un animal muerto', fx: { per: 3, agr: -6, con: -2 } },
        { t: 'Mantener solo lo que ya existe', fx: { per: -2 } }] },
      { k: 'ani', t: 'Salud de los animales', opts: [
        { t: 'Dar seguro y apoyo a los traspatios, para que denunciar no signifique perderlo todo', fx: { ani: 6, agr: 4 } },
        { t: 'Hacer encuestas de bioseguridad en planteles y traspatios', fx: { ani: 4, sab: 3 } },
        { t: 'Subir las multas a quien no encierre sus aves', fx: { ani: 3, con: -4 } },
        { t: 'No agregar medidas nuevas para los animales', fx: { ani: -4 } }] },
      { k: 'amb', t: 'Salud del ambiente', opts: [
        { t: 'Seguir las rutas de aves silvestres y las colonias de mamíferos marinos', fx: { eco: 5, sab: 3 } },
        { t: 'Proteger humedales y colonias, con cierres temporales cuando haya casos', fx: { eco: 6, agr: -2 } },
        { t: 'Secuenciar cada temporada el virus de la fauna silvestre', fx: { sab: 5, eco: 2 } },
        { t: 'Esperar a que la fauna se recupere sola', fx: { eco: -5 } }] }] },
  { id: 'iDirSAG', after: 'n19', date: '26 de marzo de 2026', rol: 'Director/a nacional del SAG', escena: 'sala', real: ['rMonte', 'rReabre'],
    ask: 'Tienes un foco con más de 600.000 gallinas y los mercados cerrados. ¿Qué priorizas?',
    opts: [
      { t: 'Zonificar y avisar a cada comprador en 48 horas, con los datos de vigilancia a la vista', fx: { agr: 8, coo: 4 }, set: ['zonas'] },
      { t: 'Cerrar todas las exportaciones hasta recuperar la condición de país libre', fx: { agr: -8, ani: 2 } },
      { t: 'Reforzar la vigilancia en traspatios y aves silvestres alrededor del foco', fx: { ani: 5, sab: 5 }, set: ['vig_perm'] },
      { t: 'Coordinar con Salud el seguimiento de los trabajadores que participan del sacrificio', fx: { per: 6, coo: 4 }, set: ['trabajadores'] }] }
];
const INST_PESO = 0.5;
const INST_PRESION = { per: -1, ani: -1, eco: -2, agr: -1 };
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
  puntos: [['playas', 'Playas y loberas'], ['humedales', 'Humedales'], ['planteles', 'Planteles comerciales'], ['traspatios', 'Traspatios'], ['hospitales', 'Hospitales (IRAG)'], ['caletas', 'Caletas de pescadores'], ['colonias', 'Colonias de pingüinos']],
  matrices: [['aves_sil', 'Aves silvestres (hisopos y cadáveres)'], ['mamiferos', 'Mamíferos marinos'], ['aves_corral', 'Aves de corral'], ['pacientes', 'Pacientes con IRAG'], ['expuestos', 'Trabajadores expuestos'], ['ambiente', 'Agua y heces en el ambiente'], ['secuencia', 'Secuenciación del virus']],
  quien: [['sag', 'SAG'], ['sernapesca', 'Sernapesca'], ['salud', 'Seremi de Salud'], ['isp', 'ISP'], ['univ', 'Universidad'], ['industria', 'La propia industria avícola']],
  cada: [['una', 'Una sola vez'], ['semanal', 'Una vez por semana'], ['diaria', 'Todos los días']],
  maxPuntos: 3, maxMatrices: 3
};
function planFx(sel) {
  const P = sel.puntos || [], M = sel.matrices || [], fx = { sab: 0, eco: 0, ani: 0, per: 0, con: 0, coo: 0 }, notas = [];
  fx.sab += 2 * P.length + 2 * M.length;
  const costa = P.some(p => ['playas', 'humedales', 'colonias', 'caletas'].includes(p)), campo = P.some(p => ['planteles', 'traspatios'].includes(p)), gente = P.includes('hospitales');
  if (costa && campo) { fx.eco += 2; fx.ani += 2; notas.push('Miras la costa y el campo: ves cómo pasa el virus de las aves silvestres a las de corral.'); }
  else notas.push('Si no miras a la vez la costa y el campo, no ves cómo pasa el virus de las aves silvestres a las de corral.');
  const hum = M.some(m => ['pacientes', 'expuestos'].includes(m)), anim = M.some(m => ['aves_corral', 'mamiferos'].includes(m)), amb = M.some(m => ['aves_sil', 'ambiente'].includes(m));
  if (hum) fx.per += 3; if (anim) fx.ani += 2; if (amb) fx.eco += 2;
  if (hum && anim && amb) { fx.sab += 4; fx.coo += 3; notas.push('Cubres personas, animales y ambiente: es un plan Una Salud.'); }
  else notas.push('El plan deja fuera ' + [!hum && 'a las personas', !anim && 'a los animales domésticos y marinos', !amb && 'al ambiente y a las aves silvestres'].filter(Boolean).join(' y ') + '.');
  if (M.includes('secuencia')) { fx.sab += 3; notas.push('Secuenciar permite ver si el virus cambia, como pasó en el paciente.'); }
  if (M.includes('pacientes') && !gente) { fx.sab -= 2; notas.push('Para vigilar pacientes, conviene incluir los hospitales como punto.'); }
  const q = sel.quien;
  if (q === 'industria') { fx.con -= 5; notas.push('Si solo mide la industria, baja la confianza.'); }
  else if (q === 'univ') { fx.con += 3; notas.push('Una universidad da independencia y capacidad de análisis.'); }
  const afin = { sag: ['aves_sil', 'aves_corral', 'ambiente'], sernapesca: ['mamiferos'], salud: ['pacientes', 'expuestos'], isp: ['pacientes', 'expuestos', 'secuencia'], univ: ['aves_sil', 'mamiferos', 'ambiente', 'secuencia'], industria: ['aves_corral'] }[q] || [];
  const fuera = M.filter(m => !afin.includes(m));
  if (q && q !== 'industria' && fuera.length === 0) { fx.coo += 3; notas.push('El organismo elegido es el que sabe medir eso.'); }
  else if (q) { fx.coo -= 2; notas.push('El organismo elegido no suele medir ' + fuera.map(m => (PLAN.matrices.find(x => x[0] === m) || [m, m])[1].toLowerCase()).join(', ') + ': conviene sumar a otro.'); }
  if (sel.cada === 'una') { fx.sab -= 3; notas.push('Una sola ronda no muestra si el brote sube o baja.'); }
  else if (sel.cada === 'diaria') { fx.sab += 3; fx.coo -= 2; notas.push('Muestrear todos los días da una buena serie de datos, pero agota a los equipos.'); }
  Object.keys(fx).forEach(k => { if (!fx[k]) delete fx[k]; });
  return { fx, notas };
}
function decidirPlan(st, sel) {
  const m = instPendiente(st); if (!m || m.tipo !== 'plan') return null;
  const r = planFx(sel); const fx = { ...r.fx }; Object.entries(INST_PRESION).forEach(([k, v]) => { fx[k] = (fx[k] || 0) + v; });
  st.instHechos = (st.instHechos || []).concat(m.id);
  apply(st, fx); st.flags.push('vigilancia'); if ((sel.matrices || []).includes('secuencia')) st.flags.push('secuencia'); if ((sel.matrices || []).some(x => ['pacientes', 'expuestos'].includes(x))) st.flags.push('vig_humana');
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
  if (activas === 3) { add({ coo: 3, con: 2 }); notas.push('Cubres a la vez la salud de las personas, de los animales y del ambiente: el paquete se coordina mejor (coordinación +3, confianza +2).'); }
  else notas.push('Una de las tres áreas quedó sin medida: el paquete pierde fuerza.');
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
