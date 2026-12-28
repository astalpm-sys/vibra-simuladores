/* VIBRA: Mapocho — guion y árbol de decisiones (versión 2, con más ambiente)
   Hechos reales: solo en "real" y "fichas", siempre con fuente (SRC).
   Personajes, predios, resultados de laboratorio y consecuencias: inventados. */

const IND = [
  { k: 'per', n: 'Personas', d: 'La salud y la seguridad de quienes viven, trabajan o se recrean junto al río. Incluye su acceso a agua potable segura.', up: 'Avisar a tiempo, cerrar las bajadas al río, asegurar agua potable y vigilar la salud de las personas expuestas.', dn: 'Avisar tarde, permitir el contacto con agua contaminada y cortar el agua sin dar alternativa.' },
  { k: 'ani', n: 'Animales', d: 'La salud del ganado, las mascotas y la fauna silvestre que beben del estero o del río, o que comen forraje regado con esa agua.', up: 'Dar agua y forraje alternativos, hacer vigilancia veterinaria y necropsias, y rescatar fauna.', dn: 'Dejar que los animales beban del cauce o coman forraje contaminado, y que nadie los vigile.' },
  { k: 'eco', n: 'Río y fauna', d: 'El estado del ecosistema: agua, sedimentos, peces, aves y riberas. Es el color del río en el mapa.', up: 'Cortar la fuente, monitorear los sedimentos, restaurar las riberas y supervisar la faena de forma independiente.', dn: 'Permitir nuevas descargas, esperar a que el caudal limpie solo el río y dejar que los metales se acumulen en el lecho.' },
  { k: 'con', n: 'Confianza', d: 'Cuánto cree la comunidad en lo que dicen las autoridades y el equipo.', up: 'Informar con claridad qué se sabe y qué no, publicar los datos y escuchar a los afectados.', dn: 'Decir que no hay riesgo sin pruebas, ocultar datos o dejar que mida solo la empresa.' },
  { k: 'sab', n: 'Datos', d: 'Cuánto se sabe de verdad sobre lo que pasó: muestras, resultados de laboratorio y series de tiempo.', up: 'Muestrear arriba y abajo, en varias matrices, con un laboratorio independiente y cadena de custodia.', dn: 'Tomar muestras sueltas, decidir sin medir o depender solo de la empresa.' },
  { k: 'coo', n: 'Coordinación', d: 'Qué tan bien trabajan juntos los servicios: salud, agricultura, medio ambiente, municipios, policía y empresa de agua potable.', up: 'Armar mesas de trabajo, tener un solo vocero y hacer planes con responsables claros.', dn: 'Dejar que cada servicio actúe por su cuenta, dar mensajes contradictorios y agotar a los equipos.' },
  { k: 'agr', n: 'Economía local', d: 'El sustento de agricultores, crianceros, feriantes, comercio y turismo de la cuenca.', up: 'Dar agua de riego alternativa, apoyar y compensar a los productores, y reabrir cuando haya datos.', dn: 'Cerrar las bocatomas por mucho tiempo, suspender las ventas y clausurar sin dar apoyo.' }
];
const IND_REGLA = 'Cada indicador va de 0 a 100. Cada uno parte en un valor distinto y cambia con tus decisiones, con los hechos reales y con la presión de la crisis. No hay puntaje: los indicadores deciden cómo termina tu partida. Si dos o más de estos indicadores caen a 20 o menos, la situación se escapa de las manos: personas, animales, confianza, datos, coordinación y economía local.';
/* Glosario: siglas y términos que aparecen en el juego. */
const GLOSARIO = [
  ['SMA', 'Superintendencia del Medio Ambiente', 'Fiscaliza a las empresas y puede sancionarlas o pedir que se paralicen.'],
  ['SAG', 'Servicio Agrícola y Ganadero', 'Vela por la salud de animales y cultivos. Hace necropsias y muestreos agrícolas.'],
  ['PDI', 'Policía de Investigaciones', 'Policía que investiga delitos por orden de la Fiscalía. Toma muestras con cadena de custodia.'],
  ['CDE', 'Consejo de Defensa del Estado', 'Defiende los intereses del Estado en tribunales. Demandó por daño ambiental.'],
  ['UTA', 'Unidad Tributaria Anual', 'Unidad que fija el Servicio de Impuestos Internos y que se usa para calcular multas. Equivale a 12 UTM (Unidades Tributarias Mensuales). Según Reporte Minero y The Clinic, 16 mil UTA eran unos US$13,8 millones en diciembre de 2026.'],
  ['Seremi', 'Secretaría Regional Ministerial', 'Representa a un ministerio en la región (por ejemplo, Salud o Medio Ambiente).'],
  ['CESFAM', 'Centro de Salud Familiar', 'Consultorio de atención primaria de salud de la comuna.'],
  ['DGA', 'Dirección General de Aguas', 'Mide caudales y calidad del agua de ríos y pozos.'],
  ['Sernageomin', 'Servicio Nacional de Geología y Minería', 'Fiscaliza la seguridad de las faenas mineras y puede clausurarlas.'],
  ['SBAP', 'Servicio de Biodiversidad y Áreas Protegidas', 'Cuida la biodiversidad y la fauna silvestre.'],
  ['SISS', 'Superintendencia de Servicios Sanitarios', 'Fiscaliza a las empresas de agua potable y alcantarillado.'],
  ['APR', 'Agua Potable Rural', 'Sistemas comunitarios que entregan agua potable en zonas rurales.'],
  ['RCA', 'Resolución de Calificación Ambiental', 'Permiso ambiental de un proyecto, con las condiciones que debe cumplir.'],
  ['PLS', 'Solución de lixiviación cargada', 'Líquido ácido con cobre disuelto que sale del botadero hacia la planta de cátodos.'],
  ['NTU', 'Unidades nefelométricas de turbiedad', 'Miden qué tan turbia está el agua.'],
  ['OMS', 'Organización Mundial de la Salud', 'Organismo de Naciones Unidas que da valores guía para el agua potable.'],
  ['SNA', 'Sociedad Nacional de Agricultura', 'Gremio que agrupa a agricultores.'],
  ['RM', 'Región Metropolitana', 'Región de Santiago.'],
  ['PEIN', 'Plan de Emergencia', 'Plan que la empresa debe activar ante un incidente.'],
  ['CEO', 'Gerente general (director ejecutivo)', 'Máxima autoridad ejecutiva de una empresa.'],
  ['Amuch', 'Asociación de Municipalidades de Chile', 'Agrupa a alcaldes y alcaldesas de varias comunas.'],
  ['empresa de agua potable', 'Aguas Andinas y su filial Aguas Cordillera', 'Captan agua del río, la potabilizan y la distribuyen en Santiago. Aguas Cordillera abastece a Lo Barnechea, Vitacura y Las Condes.'],
  ['bocatoma', 'Bocatoma', 'Compuerta o entrada por donde se capta agua del río para riego o para agua potable.'],
  ['captación', 'Captación', 'Toma de agua cruda desde el río hacia una planta.'],
  ['crianceros', 'Crianceros', 'Personas que crían ganado, como cabras u ovejas.'],
  ['cadena de custodia', 'Cadena de custodia', 'Registro de quién tomó, guardó y entregó cada muestra, para que valga como prueba en un juicio.'],
  ['necropsia', 'Necropsia', 'Examen de un animal muerto para saber de qué murió.'],
  ['Santuario de la Naturaleza', 'Santuario de la Naturaleza', 'Área protegida por ley por su valor para la biodiversidad, como Yerba Loca o el Humedal Río Maipo.'],
  ['bioacumulación', 'Bioacumulación', 'Ocurre cuando un contaminante se acumula en un organismo más rápido de lo que este lo elimina, y pasa a quien se lo come.'],
  ['caleta', 'Caleta', 'Puerto pequeño de pesca artesanal y la comunidad de pescadores que trabaja ahí.'],
  ['Senapred', 'Servicio Nacional de Prevención y Respuesta ante Desastres', 'Servicio que coordina las emergencias en Chile. En sus oficinas se reunió la mesa técnica que decidió reabrir las bocatomas.'],
  ['UPLA', 'Universidad de Playa Ancha', 'Universidad de la región de Valparaíso. Junto a la PUCV, su laboratorio analizó muestras del río Maipo en diciembre de 2026.'],
  ['PUCV', 'Pontificia Universidad Católica de Valparaíso', 'Universidad cuyo Centro de Acción Climática analizó muestras del Maipo y de la costa, a pedido del gobierno regional de Valparaíso.'],
  ['Armada', 'Armada de Chile', 'Además de la defensa, fiscaliza el borde costero y el mar. Tomó muestras de agua de mar en la costa central.'],
  ['ACHIPIA', 'Agencia Chilena para la Inocuidad y Calidad Alimentaria', 'Evalúa los riesgos de los alimentos para la salud de las personas.'],
  ['PNUMA', 'Programa de las Naciones Unidas para el Medio Ambiente', 'Agencia de la ONU que apoya a los países en temas ambientales.'],
  ['PNUD', 'Programa de las Naciones Unidas para el Desarrollo', 'Agencia de la ONU que apoya proyectos de desarrollo y gestión de crisis.'],
  ['FAO', 'Organización de las Naciones Unidas para la Alimentación y la Agricultura', 'Agencia de la ONU para la agricultura y la alimentación.'],
  ['medida cautelar', 'Medida cautelar', 'Orden de un tribunal para evitar un daño mientras se decide el juicio.'],
  ['relaves', 'Relaves', 'Desechos molidos y húmedos que deja la minería, guardados en tranques.'],
  ['botadero', 'Botadero', 'Cerro de roca minera que se riega con ácido para disolver el cobre.'],
  ['drenaje ácido', 'Drenaje ácido', 'Agua ácida con metales que escurre desde roca minera o natural.'],
  ['pH', 'pH', 'Mide la acidez del agua: 7 es neutro y, mientras más bajo, más ácida.'],
  ['mg/L', 'Miligramos por litro', 'Cantidad de una sustancia disuelta en cada litro de agua.'],
  ['Tribunal Ambiental', 'Tribunal Ambiental', 'Tribunal que revisa medidas como paralizar una faena.'],
  ['Fiscalía', 'Fiscalía (Ministerio Público)', 'Investiga los delitos y acusa a los responsables.'],
  ['Sernapesca', 'Servicio Nacional de Pesca y Acuicultura', 'Fiscaliza la pesca y protege los recursos del mar y de los ríos.'],
  ['humedal urbano', 'Humedal urbano', 'Humedal dentro de una ciudad que el Ministerio del Medio Ambiente reconoce y protege por ley.'],
  ['clarificador', 'Clarificador', 'Gran estanque de la planta de neutralización. Los sólidos se van al fondo y el agua tratada sale por arriba.'],
  ['caudal', 'Caudal', 'Cantidad de agua que pasa por un punto en un tiempo dado; por ejemplo, litros por segundo.'],
  ['imputado', 'Imputado', 'Persona investigada por un delito. No significa que sea culpable.']
];

const START = { per: 75, ani: 65, eco: 60, con: 55, sab: 25, coo: 30, agr: 60 };

const SRC = {
  rmMn: { t: 'Reporte Minero, dic. 2026. Manganeso en el Mapocho', u: 'https://www.reporteminero.cl/noticia/noticias/2026/12/manganeso-mapocho-94-veces-limite-riego-los-bronces' },
  emol08: { t: 'Emol, 8-12-2026. SMA y Lo Barnechea, agua del San Francisco', u: 'https://www.emol.com/noticias/Nacional/2026/12/08/1219396/sma-barnechea-agua-mapocho-francisco.html' },
  emol16: { t: 'Emol, 16-12-2026. Manganeso y efectos en la salud', u: 'https://www.emol.com/noticias/Nacional/2026/12/16/1220115/manganeso-detectado-mapocho-efectos-salud.html' },
  clinic19: { t: 'The Clinic, 19-12-2026. Antecedentes de la paralización', u: 'https://theclinic.cl/2026/12/19/un-derrame-informado-por-whatsapp-y-altas-concentraciones-de-arsenico-y-hierro-los-antecedentes-que-llevaron-a-la-sma-a-paralizar-los-bronces-por-10-dias' },
  rmAlerta: { t: 'Reporte Minero, 19-12-2026. Alerta sanitaria RM', u: 'https://www.reporteminero.cl/noticia/noticias/2026/12/alerta-sanitaria-region-metropolitana-los-bronces-anglo-american' },
  pauta20: { t: 'Pauta, 20-12-2026. Emergencia agrícola en la RM', u: 'https://www.pauta.cl/actualidad/2026/12/20/gobierno-decreta-emergencia-agricola-en-las-52-comunas-de-la-rm-tras-nuevas-descargas-de-los-bronces.html' },
  clinic20: { t: 'The Clinic, 20-12-2026. Ferias libres y el Mapocho', u: 'https://www.theclinic.cl/2026/12/20/crisis-en-los-bronces-ferias-libres-advierten-impacto-en-las-ventas-y-evaluan-acciones-legales-tras-contaminacion-del-rio-mapocho/' },
  t13: { t: 'T13, 21-12-2026. Riesgos para la fauna del Mapocho', u: 'https://www.t13.cl/noticia/nacional/no-necesario-beba-del-rio-para-exista-riesgo-peligros-enfrenta-fauna-mapocho-21-12-2026' },
  colmevet: { t: 'Portal Agro Chile, 21-12-2026. Declaración de Colmevet', u: 'https://www.portalagrochile.cl/2026/12/21/colmevet-contaminacion-mapocho-salud-animal/' },
  merckAs: { t: 'Merck Veterinary Manual. Inorganic arsenical toxicosis', u: 'https://www.merckvetmanual.com/toxicology/arsenic-poisoning/inorganic-arsenicals-toxicity' },
  merckCu: { t: 'Merck Veterinary Manual. Copper poisoning in animals', u: 'https://www.merckvetmanual.com/toxicology/copper-poisoning/copper-poisoning-in-animals' },
  merckAgua: { t: 'Merck Veterinary Manual. Contaminantes en agua de bebida para bovinos (NRC 2001)', u: 'https://www.merckvetmanual.com/multimedia/table/concentrations-of-potentially-toxic-nutrients-and-contaminants-in-drinking-water-generally-considered-safe-for-cattle' },
  clinic16: { t: 'The Clinic, 16-12-2026. Estudio de Lo Barnechea: siete metales', u: 'https://www.theclinic.cl/2026/12/16/contaminacion-de-mina-los-bronces-lo-barnechea-detecta-siete-metales-sobre-los-limites-permitidos-en-aguas-del-rio-mapocho/' },
  g5: { t: 'G5 Noticias, 17-12-2026. Experta de la U. de Chile y riesgos alimentarios', u: 'https://g5noticias.cl/2026/12/17/experta-de-la-u-de-chile-advierte-riesgos-sanitarios-y-alimentarios-por-contaminacion-minera-en-el-rio-mapocho/' },
  desc10: { t: 'El Desconcierto, 10-12-2026. Denuncia ante la PDI', u: 'https://eldesconcierto.cl/medio-ambiente/contaminacion-rio-mapocho-organizaciones-ingresan-denuncia-contra-anglo-american-riesgo-salud-la-rm-n5464807' },
  pauta17: { t: 'Pauta, 17-12-2026. La SMA formula cargos', u: 'https://www.pauta.cl/actualidad/2026/12/17/caso-los-bronces-sma-formula-cargos-contra-anglo-american-y-deriva-antecedentes-al-ministerio-publico.html' },
  emol18: { t: 'Emol, 18-12-2026. Fiscalía y PDI en la faena', u: 'https://www.emol.com/noticias/Nacional/2026/12/18/1220378/mapocho-los-bronces-fiscalia-pdi.html' },
  pauta19: { t: 'Pauta, 19-12-2026. La PDI amplía diligencias en la cuenca', u: 'https://www.pauta.cl/actualidad/2026/12/19/los-bronces-pdi-amplia-diligencias-en-la-faena-minera-y-distintos-sectores-de-la-cuenca-del-mapocho.html' },
  pautaMas: { t: 'Pauta, 20-12-2026. El ministro de Minería y el comité de expertos', u: 'https://www.pauta.cl/actualidad/2026/12/20/los-bronces-ministro-de-mineria-cuestiona-los-avances-de-la-faena-y-anuncia-la-creacion-de-un-comite-de-expertos.html' },
  pautaCong: { t: 'Pauta, 20-12-2026. Comisiones investigadoras anunciadas', u: 'https://www.pauta.cl/politica/2026/12/20/oficialismo-y-oposicion-anuncian-acciones-fiscalizadoras-en-el-congreso-por-la-contingencia-de-los-bronces.html' },
  pauta41: { t: 'Pauta, 20-12-2026. 41 alcaldes y la SNA', u: 'https://www.pauta.cl/actualidad/2026/12/20/los-bronces-41-alcaldes-piden-extender-la-paralizacion-y-la-sna-llama-a-restablecer-el-riego.html' },
  biobio22: { t: 'BioBioChile, 22-12-2026. Mueren cisnes, patos y peces en el Club de Golf Los Leones', u: 'https://www.biobiochile.cl/noticias/nacional/region-metropolitana/2026/12/22/mueren-cisnes-patos-y-peces-en-laguna-del-club-de-golf-los-leones-tras-contaminacion-del-mapocho.shtml' },
  biobio27: { t: 'BioBioChile, 27-11-2026. Anglo American apunta a deshielo y El Niño', u: 'https://www.biobiochile.cl/noticias/nacional/region-metropolitana/2026/11/27/anglo-american-informa-rebalse-hacia-estero-en-mina-los-bronces-apunta-a-deshielo-y-el-nino.shtml' },
  emol02: { t: 'Emol, 2-12-2026. La SMA ordena medidas urgentes', u: 'https://www.emol.com/noticias/Economia/2026/12/02/1218914/anglo-american-acumulacion-agua-sma.html' },
  ltAviso: { t: 'La Tercera, 22-12-2026. Anglo American tardó más de 10 horas en reportar a Aguas Andinas el primer rebalse', u: 'https://www.latercera.com/nacional/noticia/lo-pregunte-y-no-me-supieron-decir-anglo-american-tardo-mas-de-10-horas-en-reportar-a-aguas-andinas-primer-rebalse-de-los-bronces/' },
  t13AA: { t: 'T13, 15-12-2026. Aguas Andinas afirma que Anglo American avisó después de la contaminación del Mapocho', u: 'https://www.t13.cl/noticia/nacional/ya-teniamos-las-plantas-detenidas-aguas-andinas-afirma-anglo-american-les-aviso-15-12-2026' },
  bbCDE30: { t: 'BioBioChile, 23-12-2026. CDE advierte que el río Mapocho tardará 30 años en retomar la normalidad', u: 'https://www.biobiochile.cl/noticias/nacional/region-metropolitana/2026/12/23/cde-advierte-que-rio-mapocho-tardara-30-anos-en-retomar-normalidad-tras-crisis-en-los-bronces.shtml' },
  bbCarta: { t: 'BioBioChile, 21-12-2026. Anglo American advirtió a la SMA sobre riesgo de deshielo 16 días antes del primer derrame', u: 'https://www.biobiochile.cl/noticias/nacional/chile/2026/12/21/anglo-american-advirtio-a-la-sma-sobre-riesgo-de-deshielo-16-dias-antes-de-primer-derrame.shtml' },
  ciperFalla: { t: 'CIPER, 22-12-2026. Anglo American no reportó a la SMA falla en su planta de tratamiento que agudizó la crisis', u: 'https://ciperchile.cl/2026/12/22/descargas-al-rio-mapocho-anglo-american-no-reporto-a-la-sma-falla-en-su-planta-de-tratamiento-de-aguas-que-agudizo-la-crisis' },
  megaManiobra: { t: 'Meganoticias, 22-12-2026. «Fue una maniobra deliberada»: CDE demanda a Anglo American por triplicar descarga tras orden de reducirla', u: 'https://www.meganoticias.cl/nacional/539219-los-bronces-cde-anglo-american-demanda-rio-mapocho-contaminacion-mega-investiga-22-12-2026.html' },
  bb241: { t: 'BioBioChile, 22-12-2026. Anglo American vertió 241 millones de litros de solución industrial al río', u: 'https://biobiochile.cl/noticias/nacional/region-metropolitana/2026/12/22/desastre-en-lo-barnechea-anglo-american-vertio-241-millones-de-litros-de-solucion-industrial-al-rio.shtml' },
  bbCortes: { t: 'BioBioChile, 22-12-2026. Qué escenario podría generar cortes de agua en la RM', u: 'https://www.biobiochile.cl/noticias/nacional/region-metropolitana/2026/12/22/que-escenario-podria-generar-cortes-de-agua-en-la-rm-ante-emergencia-ambiental-en-los-bronces.shtml' },
  t13Golf: { t: 'T13, 22-12-2026. Club de Golf Los Leones denuncia muerte de cisnes, patos y peces tras contaminación del río', u: 'https://www.t13.cl/noticia/nacional/club-golf-leones-denuncia-muerte-cisnes-patos-peces-tras-contaminacion-del-rio-22-12-2026' },
  h24pH: { t: '24 Horas, 22-12-2026. Mapocho y Maipo: la acidez del agua en la confluencia', u: 'https://www.24horas.cl/actualidad/nacional/mapocho-maipo-agua-acidez-los-bronces' },
  bbSernapesca: { t: 'BioBioChile, 22-12-2026. Sernapesca presenta denuncia por descargas de Los Bronces al río San Francisco', u: 'https://www.biobiochile.cl/noticias/nacional/region-metropolitana/2026/12/22/sernapesca-presenta-denuncia-por-descargas-de-los-bronces-a-rio-san-francisco-por-presencia-de-metales.shtml' },
  desPesca: { t: 'El Desconcierto, 22-12-2026. Pescadores artesanales exigen aclarar si metales del Mapocho llegaron al litoral central', u: 'https://eldesconcierto.cl/medio-ambiente/pescadores-artesanales-exigen-aclarar-si-metales-del-mapocho-llegaron-al-litoral-central-y-contaminaron-peces-n5465143' },
  g5Mundaca: { t: 'G5 Noticias, 20-12-2026. Gobernador Mundaca y expertos de la PUCV toman muestras del río Maipo en San Antonio', u: 'https://g5noticias.cl/2026/12/20/gobernador-mundaca-y-expertos-de-la-pucv-toman-muestras-del-rio-maipo-en-la-provincia-de-san-antonio/' },
  cnnHumedal: { t: 'CNN Chile, ene. 2026. Río Mapocho es declarado humedal urbano: más de 600 hectáreas quedarán protegidas', u: 'https://www.cnnchile.com/pais/rio-mapocho-es-declarado-humedal-urbano-mas-de-600-hectareas-quedaran-protegidas/' },
  desCosta: { t: 'El Desconcierto, 21-12-2026. Del Mapocho al Maipo: crece la alerta por agua rural, humedales y costa de San Antonio', u: 'https://eldesconcierto.cl/medio-ambiente/del-mapocho-al-maipo-crece-alerta-agua-rural-humedales-y-costa-san-antonio-contaminacion-n5465077' },
  clinicMaipo: { t: 'The Clinic, 23-12-2019. Consejo de Ministros aprueba protección para Humedal Río Maipo: a salvo 180 especies de ave', u: 'https://www.theclinic.cl/2019/12/23/consejo-de-ministros-aprueba-proteccion-para-humedal-rio-maipo-a-salvo-180-especies-de-ave/' },
  g5Pesca: { t: 'G5 Noticias, 22-12-2026. Pesca artesanal en alerta por llegada al mar de aguas contaminadas del Mapocho', u: 'https://g5noticias.cl/2026/12/22/pesca-artesanal-en-alerta-por-llegada-al-mar-de-aguas-contaminadas-del-mapocho/' },
  t13Fauna: { t: 'T13, 21-12-2026. No es necesario que beba del río para que exista riesgo: los peligros que enfrenta la fauna del Mapocho', u: 'https://www.t13.cl/noticia/nacional/no-necesario-beba-del-rio-para-exista-riesgo-peligros-enfrenta-fauna-mapocho-21-12-2026' },
  h24Gato: { t: '24 Horas, 27-05-2024. Inédito registro del gato andino habitando Yerba Loca', u: 'https://www.24horas.cl/conciencia-24-7/ciencia/inedito-registro-gato-andino-habitando-yerba-loca' },
  h24Bagre: { t: '24 Horas, 14-03-2026. El regreso de los bagrecitos: el pez endémico que vuelve al Mapocho', u: 'https://www.24horas.cl/conciencia-24-7/regreso-bagresitos-pez-endemico' },
  mmaBagre: { t: 'Ministerio del Medio Ambiente, ficha de clasificación de Trichomycterus areolatus (bagrecito)', u: 'https://clasificacionespecies.mma.gob.cl/wp-content/uploads/2019/10/Trichomycterus_areolatus_P03R2_RCE_CORREGIDO.pdf' },
  clinicSed: { t: 'The Clinic, 22-12-2026. El daño invisible de los derrames en el río Mapocho: acumulación de metales en los sedimentos', u: 'https://www.theclinic.cl/2026/12/22/el-dano-invisible-de-los-derrames-en-el-rio-mapocho-expertos-advierten-sobre-la-acumulacion-de-metales-pesados-en-los-sedimentos/' },
  h24Anim: { t: '24 Horas, 21-12-2026. Contaminación del Mapocho: los efectos en los animales', u: 'https://www.24horas.cl/actualidad/nacional/contaminacion-mapocho-efectos-animales-los-bronces-' },
  dfCosta: { t: 'Diario Financiero, 21-12-2026. Aguas de color verde llegan al litoral y encienden preocupación', u: 'https://www.df.cl/regiones/valparaiso/aguas-de-color-verde-llegan-al-litora-y-encienden-preocupacion-por-los' },
  emolQuer: { t: 'Emol, 24-12-2026. Gobierno se querella contra Anglo por Ley de Seguridad del Estado por contaminación de agua', u: 'https://www.emol.com/noticias/Nacional/2026/12/24/1220917/crisis-ambiental-mapocho-contaminacion-gobierno.html' },
  megaQuer: { t: 'Meganoticias, 24-12-2026. Gobierno anuncia querella por Ley de Seguridad del Estado contra Anglo American', u: 'https://www.meganoticias.cl/nacional/539427-gobierno-anuncia-querella-ley-seguridad-estado-anglo-american-rio-mapocho-24-12-2026.html' },
  bbSusp: { t: 'BioBioChile, 24-12-2026. Anglo American confirma suspensión de las operaciones de Los Bronces por 15 días hábiles', u: 'https://www.biobiochile.cl/noticias/nacional/region-metropolitana/2026/12/24/anglo-american-confirma-suspension-de-las-operaciones-de-los-bronces-por-15-dias-habiles.shtml' },
  paulinaClaus: { t: 'Radio Paulina, 24-12-2026. Clausura de Los Bronces: Anglo American no cumplió exigencias de Sernageomin', u: 'https://radiopaulina.cl/2026/12/24/clausura-los-bronces-anglo-american-exigencias-sernageomin-ministro-mas' },
  bbReyes: { t: 'BioBioChile, 24-12-2026. Cierran preventivamente Parque de Los Reyes tras desastre de Los Bronces', u: 'https://www.biobiochile.cl/noticias/nacional/region-metropolitana/2026/12/24/peligro-rio-contaminado-cierran-preventivamente-parque-de-los-reyes-tras-desastre-de-los-bronces.shtml' },
  cnnReyes: { t: 'CNN Chile, 24-12-2026. Municipio de Santiago confirma cierre preventivo del Parque Los Reyes', u: 'https://www.cnnchile.com/pais/municipio-de-santiago-confirma-cierre-preventivo-del-parque-los-reyes-ante-contaminacion-del-rio-mapocho/' },
  cnnMall: { t: 'CNN Chile, 24-12-2026. Gobierno anuncia apertura parcial de bocatomas de riego Mallarauco', u: 'https://www.cnnchile.com/pais/gobierno-anuncia-apertura-parcial-de-bocatomas-de-riego-mallarauco-en-medio-de-emergencia-en-el-rio-mapocho/' },
  bbBoca: { t: 'BioBioChile, 24-12-2026. Ministro Mas anuncia reapertura gradual de bocatomas de riego del Mapocho', u: 'https://www.biobiochile.cl/noticias/nacional/region-metropolitana/2026/12/24/ministro-mas-anuncia-apertura-gradual-de-bocatomas-de-riego-del-mapocho-tras-crisis-en-los-bronces.shtml' },
  megaLechuga: { t: 'Meganoticias, 24-12-2026. Ministra de Salud llama a no comercializar lechugas regadas con aguas del Mapocho', u: 'https://www.meganoticias.cl/nacional/539432-ministra-salud-may-chomali-pide-no-comercializar-lechugas-regadas-mapocho-cobre-24-12-2026.html' },
  perLechuga: { t: 'El Periodista, 24-12-2026. Gobierno confirma apertura parcial de bocatomas y anuncia restricción en venta de lechugas', u: 'https://www.elperiodista.cl/2026/12/gobierno-confirma-apertura-parcial-de-bocatomas-y-anuncia-restriccion-en-venta-de-lechugas/' },
  emCaut: { t: 'El Mostrador, 24-12-2026. Revés para Anglo American: Tribunal dicta cautelares ante riesgo de daño irreparable al Mapocho', u: 'https://www.elmostrador.cl/noticias/pais/2026/12/24/reves-para-anglo-american-tribunal-dicta-cautelares-ante-riesgo-de-dano-irreparable-al-mapocho/' },
  ltCaut: { t: 'La Tercera, 24-12-2026. Segundo Tribunal Ambiental decretó de oficio medidas cautelares contra Anglo American', u: 'https://www.latercera.com/pulso/noticia/segundo-tribunal-ambintal-decreto-de-oficio-medidas-cautelares-contra-anglo-american-por-la-crisis-ambiental/' },
  cnnOnu: { t: 'CNN Chile, 24-12-2026. Ministra Toledo se reunió con representantes de la ONU para coordinar asistencia técnica', u: 'https://www.cnnchile.com/pais/emergencia-en-el-mapocho-ministra-toledo-se-reunio-con-representantes-de-la-onu-para-coordinar-asistencia-tecnica/' },
  bbOnu: { t: 'BioBioChile, 24-12-2026. Gobierno pide asistencia a la ONU para afrontar crisis del Mapocho', u: 'https://www.biobiochile.cl/noticias/nacional/chile/2026/12/24/gobierno-de-kast-pide-asistencia-a-la-onu-para-afrontar-crisis-del-mapocho-desatada-por-anglo-american.shtml' },
  rmCargos: { t: 'Reporte Minero, 17-12-2026. SMA formula cargos: Los Bronces arriesga US$13,8 millones', u: 'https://www.reporteminero.cl/noticia/noticias/2026/12/sma-formula-cargos-los-bronces-arriesga-13-8-millones' },
  clinicCargos: { t: 'The Clinic, 17-12-2026. Anglo American arriesga clausura y multa de 13 millones de dólares', u: 'https://www.theclinic.cl/2026/12/17/anglo-american-arriesga-clausura-y-multa-de-13-millones-de-dolares-sma-presenta-cargos-contra-la-minera-uno-gravisimo-por-derrame-en-los-bronces/' },
  bb26paral: { t: 'BioBioChile, 26-12-2026. SMA extiende paralización de Los Bronces hasta el 15 de enero: «La empresa no ha dado las garantías»', u: 'https://www.biobiochile.cl/noticias/nacional/region-metropolitana/2026/12/26/sma-extiende-paralizacion-de-los-bronces-hasta-el-15-de-enero-la-empresa-no-ha-dado-las-garantias.shtml' },
  pauta26paral: { t: 'Pauta, 26-12-2026. Tras autorización del Tribunal Ambiental, SMA extiende hasta el 15 de enero la paralización de Los Bronces', u: 'https://www.pauta.cl/actualidad/2026/12/26/tras-autorizacion-del-tribunal-ambiental-sma-extiende-hasta-el-15-de-enero-la-paralizacion-de-los-bronces.html' },
  redimin27mn: { t: 'Redimin, 27-12-2026. Baja el manganeso en San Enrique, pero Los Bronces sigue paralizada hasta el 15 de enero', u: 'https://www.redimin.cl/baja-el-manganeso-en-san-enrique-pero-los-bronces-sigue-paralizada-hasta-el-15-de-enero' },
  dinamo27mn: { t: 'El Dínamo, 27-12-2026. Los Bronces: Gobierno afirma que agua «continúa siendo segura» y que no hay nuevas descargas', u: 'https://www.eldinamo.cl/pais/2026/12/27/los-bronces-gobierno-afirma-que-agua-continua-siendo-segura-y-que-no-hay-nuevas-descargas/' },
  redimin26comp: { t: 'Redimin, 26-12-2026. Los Bronces: Anglo American y Ministerio de Minería acuerdan formar equipo para definir compensaciones', u: 'https://www.redimin.cl/los-bronces-anglo-american-y-mineria-acuerdan-formar-equipo-para-definir-compensaciones' },
  agri26comp: { t: 'Radio Agricultura, 26-12-2026. «Debemos responder con hechos concretos»: Anglo American anuncia avances en compensaciones por derrames', u: 'https://www.radioagricultura.cl/noticias/nacional/compensaciones-de-anglo-american-derrames-los-bronces_20261226/' },
  bb27marcha: { t: 'BioBioChile, 27-12-2026. Marcha autorizada contra Anglo American reúne a cerca de 4.000 personas en la capital', u: 'https://www.biobiochile.cl/noticias/nacional/region-metropolitana/2026/12/27/marcha-autorizada-contra-anglo-american-reune-a-cerca-de-4-000-personas-en-la-capital.shtml' },
  mostrador27marcha: { t: 'El Mostrador, 27-12-2026. Manifestantes exigen el cierre de Los Bronces en nueva jornada de protestas por el Mapocho', u: 'https://www.elmostrador.cl/noticias/pais/2026/12/27/manifestantes-exigen-el-cierre-de-los-bronces-en-nueva-jornada-de-protestas-por-el-mapocho/' },
  bb25boca: { t: 'BioBioChile, 25-12-2026. Gobierno anuncia reapertura de bocatomas tras crisis del Mapocho, pero mantiene restricción a lechugas', u: 'https://www.biobiochile.cl/noticias/nacional/region-metropolitana/2026/12/25/mas-y-responsabilidad-de-anglo-american-vamos-a-exigirle-reparacion-hasta-las-ultimas-consecuencias.shtml' },
  cnn25boca: { t: 'CNN Chile, 25-12-2026. Gobierno ordena abrir todas las bocatomas: «El agua es absolutamente segura para el riego»', u: 'https://www.cnnchile.com/pais/gobierno-ordena-abrir-todas-las-bocatomas-tras-crisis-de-los-bronces-el-agua-es-absolutamente-segura-para-el-riego/' },
  lt26boca: { t: 'La Tercera, 26-12-2026. Gobierno anuncia apertura de las 19 bocatomas del río Mapocho', u: 'https://www.latercera.com/nacional/noticia/tenemos-la-certeza-de-que-esta-agua-es-segura-para-el-riego-gobierno-anuncia-apertura-de-19-bocatomas-del-rio-mapocho/' },
  coop25mas: { t: 'Cooperativa, 25-12-2026. Mas: no se va a abrir Los Bronces mientras no se cumpla con lo que hemos impuesto', u: 'https://www.cooperativa.cl/noticias/pais/medioambiente/contaminacion/mas-no-se-va-a-abrir-los-bronces-mientras-no-se-cumpla-con-lo-que-hemos/2026-12-25/113942.html' },
  agri25mn: { t: 'Radio Agricultura, 25-12-2026. Gobierno reporta caída de 98 % en niveles de manganeso y descarta nuevas descargas', u: 'https://www.radioagricultura.cl/noticias/nacional/contaminacion-del-mapocho-baja-manganeso_20261225/' },
  bb25mas: { t: 'BioBioChile, 25-12-2026. Ministro Mas: «No vamos a negociar el cumplimiento de la ley»', u: 'https://www.biobiochile.cl/noticias/nacional/chile/2026/12/25/ministro-mas-no-vamos-a-negociar-el-cumplimiento-de-la-ley-anglo-american-debera-pagar-lo-que-hizo.shtml' },
  dinamo25: { t: 'El Dínamo, 25-12-2026. Gobierno buscará extender paralización de Los Bronces', u: 'https://www.eldinamo.cl/pais/2026/12/25/ministro-mas-advierte-que-anglo-american-va-a-pagar-lo-que-hizo-y-gobierno-buscara-extender-paralizacion-de-los-bronces' },
  clinic25maipo: { t: 'The Clinic, 25-12-2026. Gobierno responde a estudio que detectó manganeso en el río Maipo', u: 'https://www.theclinic.cl/2026/12/25/gobierno-responde-a-estudio-que-detecto-altas-concentraciones-de-manganeso-en-el-rio-maipo-los-rangos-estan-cumpliendo-la-norma-de-riego' },
  df25maipo: { t: 'Diario Financiero, 25-12-2026. Gobierno descarta vínculo entre niveles de manganeso y emergencia de Los Bronces', u: 'https://www.df.cl/empresas/mineria/gobierno-descarta-vinculo-entre-niveles-de-manganeso-y-emergencia-de-los' },
  coop16: { t: 'Cooperativa, 24-12-2026. Gobierno aumenta exigencias de seguridad a Los Bronces y ratifica clausura', u: 'https://www.cooperativa.cl/noticias/pais/medioambiente/contaminacion/gobierno-aumenta-exigencias-de-seguridad-a-los-bronces-y-ratifica/2026-12-24/181158.html' },
  bb16: { t: 'BioBioChile, 24-12-2026. Los Bronces no operará hasta cumplir todas las exigencias de Sernageomin', u: 'https://www.biobiochile.cl/noticias/nacional/chile/2026/12/24/los-bronces-no-operara-hasta-cumplir-todas-las-exigencias-de-sernageomin-afirma-ministro-daniel-mas.shtml' },
  coopComp: { t: 'Cooperativa, 24-12-2026. Anglo American asegura que «hará lo correcto» y compensará efectos en Los Bronces', u: 'https://www.cooperativa.cl/noticias/pais/medioambiente/contaminacion/anglo-american-asegura-que-hara-lo-correcto-y-compensara-efectos-en/2026-12-24/124120.html' },
  bbCeoSale: { t: 'BioBioChile, 24-12-2026. CEO de Anglo American se va del país tras entregar su celular a Fiscalía', u: 'https://www.biobiochile.cl/noticias/nacional/region-metropolitana/2026/12/24/desastre-de-los-bronces-ceo-de-anglo-american-se-va-del-pais-tras-entregar-su-celular-a-fiscalia.shtml' },
  t13Consejo: { t: 'T13, 24-12-2026. Renuncian los seis expertos externos del Consejo de Sostenibilidad de Anglo American', u: 'https://www.t13.cl/noticia/nacional/no-estan-las-condiciones-renuncian-seis-expertos-consejos-anglo-american-24-12-2026' },
  clinicConsejo: { t: 'The Clinic, 24-12-2026. Renuncia en masa de los expertos del Consejo de Sostenibilidad de Anglo American', u: 'https://www.theclinic.cl/2026/12/24/renuncia-en-masa-de-los-expertos-del-consejo-de-sostenibilidad-de-anglo-american-por-caso-los-bronces-no-se-encuentran-dadas-las-condiciones' },
  cnnAgua: { t: 'CNN Chile, dic. 2026. Aguas Andinas paraliza seis de ocho plantas de Aguas Cordillera', u: 'https://cnnchile.com/pais/por-problemas-en-la-calidad-del-agua-aguas-andinas-paraliza-seis-de-las-ocho-plantas-de-aguas-cordillera' },
  clinic03: { t: 'The Clinic, 3-12-2026. El gobernador y el riesgo en el oriente', u: 'https://www.theclinic.cl/2026/12/03/orrego-emplaza-a-anglo-american-por-descargas-en-el-rio-mapocho-y-advierte-riesgos-para-el-sector-oriente-ante-olas-de-calor-el-escenario-puede-cambiar/' },
  cnn09: { t: 'CNN Chile, 9-12-2026. Delegado y gobernador discrepan sobre racionamiento', u: 'https://www.cnnchile.com/pais/codina-y-orrego-emergencia-los-bronces-delegado-descarta-racionamiento-acusa-gobernador-alarma-publica/' },
  emol12: { t: 'Emol, 12-12-2026. El gobernador respalda acciones legales de tres comunas', u: 'https://www.emol.com/noticias/Nacional/2026/12/12/1219815/gobernador-orrego-mapocho.html' },
  pauta19o: { t: 'Pauta, 19-12-2026. El gobernador pide alerta sanitaria', u: 'https://www.pauta.cl/actualidad/2026/12/19/la-poblacion-necesita-respuestas-orrego-solicita-alerta-sanitaria-tras-nuevo-vertimiento-de-los-bronces.html' },
  cnnCDE: { t: 'CNN Chile, dic. 2026. El CDE se querella y demanda por daño ambiental', u: 'https://www.cnnchile.com/pais/cde-se-querella-contra-dos-gerentes-de-los-bronces-y-demanda-a-anglo-american-por-dano-ambiental/' },
  megaCDE: { t: 'Meganoticias, 22-12-2026. La demanda del CDE y el caudal triplicado', u: 'https://www.meganoticias.cl/nacional/539219-los-bronces-cde-anglo-american-demanda-rio-mapocho-contaminacion-mega-investiga-22-12-2026.html' },
  clinicMas: { t: 'The Clinic, 20-12-2026. El ministro de Minería en Los Bronces', u: 'https://www.theclinic.cl/2026/12/20/ministro-mas-califica-de-gravisima-la-emergencia-en-los-bronces-salimos-preocupados-porque-vemos-poco-avance/' },
  emol15: { t: 'Emol, 15-12-2026. Racionamiento como posibilidad', u: 'https://www.emol.com/noticias/Nacional/2026/12/15/1220055/san-martin-racionamiento-agua-mapocho.html' },
  rmNeutra: { t: 'Reporte Minero, 19-12-2026. Falla en la planta de neutralización', u: 'https://www.reporteminero.cl/noticia/noticias/2026/12/anglo-american-descarga-toxica-rio-san-francisco-los-bronces' },
  nuevopoder: { t: 'Nuevo Poder, 22-12-2026, según La Tercera. Lo que sabían desde agosto', u: 'https://www.nuevopoder.cl/los-bronces-ejecutivos-de-anglo-american-advirtieron-desde-agosto-riesgo-por-deshielos/' },
  ciudadano: { t: 'El Ciudadano, 17-12-2026. La cuenca del Maipo antes de la crisis', u: 'https://www.elciudadano.com/actualidad/the-mapocho-river-before-the-los-bronces-crisis-mbrack-reveals-severe-environmental-degradation-in-the-maipo-river-basin/12/17/' },
  nch409: { t: 'NCh409/1.Of2005. Agua potable, requisitos (Tabla 1)', u: 'https://ciperchile.cl/pdfs/11-2013/norovirus/NCh409.pdf' },
  nch1333: { t: 'NCh1333 Of. 1978, mod. 1987. Calidad del agua para riego (Tabla 1)', u: 'https://ciperchile.cl/pdfs/11-2013/norovirus/NCh1333-1978_Mod-1987.pdf' },
  lt21: { t: 'La Tercera, 21-12-2026. Los otros efectos del caso Los Bronces', u: 'https://www.latercera.com/pulso/noticia/los-otros-efectos-del-caso-los-bronces-produccion-e-imagen-minera-a-la-baja-y-una-compleja-integracion-con-andina/' },
  clinic11: { t: 'The Clinic, 11-12-2026. Vecinos denuncian ante la SMA', u: 'https://theclinic.cl/2026/12/11/contaminacion-del-rio-mapocho-vecinos-denuncian-a-anglo-american-ante-la-sma-y-solicitan-suspender-instalaciones-de-los-bronces' },
  ltProtesta: { t: 'La Tercera, 22-12-2026. Protestas del 21 de diciembre', u: 'https://www.latercera.com/nacional/noticia/tras-manifestaciones-carabineros-refuerza-seguridad-del-ministerio-del-medioambiente-y-edificio-de-anglo-american-es-enrejado/' },
  cnnProtesta: { t: 'CNN Chile, dic. 2026. Protesta con nueve detenidos', u: 'https://www.cnnchile.com/pais/protesta-anglo-american-contaminacion-rio-mapocho-detenidos-carabineros-lesionados/' },
  biobio21: { t: 'BioBioChile, 21-12-2026. Pérdidas de hasta US$350 millones para agricultores', u: 'https://www.biobiochile.cl/noticias/economia/actualidad-economica/2026/12/21/contaminacion-del-rio-mapocho-golpea-a-agricultores-podrian-perder-hasta-us350-millones.shtml' },
  tvn22: { t: 'TVN, 22-12-2026. Agricultores de El Monte sin riego', u: 'https://www.tvn.cl/programas/buenos-dias-a-todos/actualidad/una-semana-para-salvar-la-cosecha-la-contaminacion-del-mapocho-deja-sin-riego' },
  c13: { t: 'Canal 13, 22-12-2026. Tierra verde en El Monte', u: 'https://www.13.cl/programas/tu-dia/momentos/tierra-verde-en-el-monte-agricultor-denuncia-extranos-cambios-tras' },
  h24tal: { t: '24 Horas, 20-12-2026. El alcalde de Talagante', u: 'https://www.24horas.cl/actualidad/nacional/alcalde-de-talagante-derrame-los-bronces-chernobil' },
  bbCampos: { t: 'BioBioChile, 22-12-2026. El ministro de Agricultura confirma riego con agua contaminada', u: 'https://www.biobiochile.cl/noticias/nacional/chile/2026/12/22/ministro-campos-confirma-cultivos-fueron-regados-con-agua-contaminada-pero-no-a-niveles-perjudiciales.shtml' },
  cnnCampos: { t: 'CNN Chile, 22-12-2026. Posible reapertura de las 19 bocatomas', u: 'https://www.cnnchile.com/lodijeronencnn/ministro-campos-plantea-que-las-19-bocatomas-de-la-rm-podrian-reabrirse-este-miercoles-todo-va-a-depender-de-las-muestras-e-indicadores-del-rio-mapocho/' },
  coopClaus: { t: 'Cooperativa, 23-12-2026. Ministro Mas anuncia clausura de Los Bronces', u: 'https://www.cooperativa.cl/noticias/pais/medioambiente/contaminacion/ministro-mas-anuncio-clausura-de-los-bronces-por-incumplimiento-de/2026-12-23/155702.html' },
  ltClaus: { t: 'La Tercera, 23-12-2026. Sernageomin ordena clausura temporal de Los Bronces', u: 'https://www.latercera.com/nacional/noticia/sernageomin-ordena-clausura-temporal-de-los-bronces-hasta-que-cumpla-exigencias-solicitadas/' },
  bbImput: { t: 'BioBioChile, 23-12-2026. CEO de Anglo American declara como imputado', u: 'https://www.biobiochile.cl/noticias/nacional/region-metropolitana/2026/12/23/ceo-de-anglo-american-llega-a-fiscalia-oriente-para-declarar-como-imputado-por-desastre-en-los-bronces.shtml' },
  ltMasCEO: { t: 'La Tercera, 23-12-2026. Mas: se perdió la confianza en la compañía', u: 'https://www.latercera.com/pulso/noticia/mas-le-dijo-al-ceo-de-anglo-american-que-se-perdio-la-confianza-en-la-compania-y-habla-de-un-primer-acuerdo-de-reparacion-para-los-agricultores/' },
  ltChomali: { t: 'La Tercera, 22-12-2026. Ministra Chomali en el Senado', u: 'https://www.latercera.com/nacional/noticia/ministra-chomali-remarca-que-la-situacion-todavia-no-esta-controlada-en-los-bronces-hasta-anoche-tarde-todavia-seguia-un-pequeno-flujo/' },
  bbChomali20: { t: 'BioBioChile, 20-12-2026. Ministra de Salud: el agua potable es segura', u: 'https://www.biobiochile.cl/noticias/nacional/chile/2026/12/20/ministra-de-salud-afirma-que-el-agua-que-estamos-tomando-es-absolutamente-segura.shtml' },
  bbChomali22: { t: 'BioBioChile, 22-12-2026. Chomali llama a no acercarse al Mapocho', u: 'https://www.biobiochile.cl/noticias/nacional/region-metropolitana/2026/12/22/chomali-llama-a-no-acercarse-al-rio-mapocho-no-sabemos-cuales-son-los-efectos-no-es-un-paseo.shtml' },
  dinamoCatast: { t: 'El Dínamo, 23-12-2026. Chomali sobre estado de catástrofe', u: 'https://www.eldinamo.cl/politica/2026/12/23/no-se-ha-considerado-necesario-may-chomali-tras-solicitud-de-manalich-de-declarar-estado-de-catastrofe' },
  pautaVoc: { t: 'Pauta, 23-12-2026. Gobierno centraliza la vocería en el ministro Mas', u: 'https://www.pauta.cl/actualidad/2026/12/23/no-hay-ninguna-crisis-gobierno-aborda-emergencia-de-los-bronces-y-respalda-gestion-de-ministra-toledo.html' },
  megaParques: { t: 'Meganoticias, 23-12-2026. Parquemet cierra piscina Tupahue y Parque de la Familia', u: 'https://www.meganoticias.cl/nacional/539337-parquemet-cierre-parques-piscina-tupahue-parque-familia-zoo-23-12-2026.html' },
  coopParques: { t: 'Cooperativa, 23-12-2026. Cierres preventivos en tres parques', u: 'https://www.cooperativa.cl/noticias/pais/ciudades/santiago/dictan-cierres-preventivos-en-tres-parques-de-la-rm-tras-derrame-en-el/2026-12-23/165552.html' },
  ovejMonit: { t: 'Ovejero Noticias, 23-12-2026. Comienzan monitoreos intensivos en la cuenca', u: 'https://www.ovejeronoticias.cl/2026/12/comenzaron-los-monitoreos-intensivos-en-la-cuenca-del-rio-mapocho-tras-las-descargas-de-los-bronces-de-anglo-american/' },
  cnnColmed: { t: 'CNN Chile, 23-12-2026. Mas responde al Colegio Médico sobre hortalizas', u: 'https://www.cnnchile.com/pais/ministro-mas-hortalizas-seguras-consumo-contaminacion-mapocho/' },
  bbLondres: { t: 'BioBioChile, 23-12-2026. Protesta frente a Anglo American en Londres', u: 'https://www.biobiochile.cl/noticias/internacional/europa/2026/12/23/desastre-de-los-bronces-cruza-fronteras-realizan-protesta-frente-a-sede-de-anglo-american-en-londres.shtml' },
  mostCaut: { t: 'El Mostrador, 23-12-2026. Anglo American pide rechazar cautelares del CDE', u: 'https://www.elmostrador.cl/noticias/pais/2026/12/23/anglo-american-pide-rechazar-cautelares-del-cde-y-descarta-culpa-o-dolo-por-dano-al-mapocho/' },
  bbAlcaldes: { t: 'BioBioChile, 21-12-2026. Alcaldes tras reunión con el ministro Mas', u: 'https://www.biobiochile.cl/noticias/nacional/region-metropolitana/2026/12/21/tras-reunion-con-ministro-mas-alcaldes-advierten-nuevos-derrames-al-rio-mapocho-y-anuncian-querellas.shtml' },
  megaPDI: { t: 'Meganoticias, 18-12-2026. Más de ocho horas de peritajes de la PDI en Los Bronces', u: 'https://www.meganoticias.cl/nacional/539021-mas-de-ocho-horas-de-peritajes-en-los-bronces-pdi-incauto-equipos-electronicos-y-muestras-de-agua-18-12-2026.html' },
  h24PDI: { t: '24 Horas, 19-12-2026. PDI realiza nuevas pericias en Los Bronces', u: 'https://www.24horas.cl/actualidad/nacional/pdi-realiza-nuevas-pericias-en-los-bronces-por-contaminacion-rio-mapocho' },
  agroGolf: { t: 'Portal Agro Chile, 23-12-2026. SAG y PDI indagan muerte de fauna en club de golf', u: 'https://www.portalagrochile.cl/2026/12/23/club-de-golf-los-leones-muerte-aves-peces/' },
  bbElMonte: { t: 'BioBioChile, 23-12-2026. Denuncian peces muertos en El Monte', u: 'https://www.biobiochile.cl/noticias/nacional/region-metropolitana/2026/12/23/mira-como-mueren-los-peces-en-el-rio-denuncian-aparicion-de-especies-muertas-en-el-monte.shtml' },
  agroColmevet: { t: 'Portal Agro Chile, 23-12-2026. Colmevet alerta daño de años a la fauna silvestre', u: 'https://www.portalagrochile.cl/2026/12/23/colmevet-fauna-silvestre-mapocho/' },
  cnnZoo: { t: 'CNN Chile, dic. 2026. Parquemet cierra recintos de forma preventiva', u: 'https://www.cnnchile.com/pais/parquemet-cierre-de-recintos-medida-preventiva-contaminacion-rio-mapocho/' },
  cnnAmuch: { t: 'CNN Chile, 23-12-2026. Amuch presenta denuncia penal por la crisis del Mapocho', u: 'https://www.cnnchile.com/pais/amuch-denuncia-penal-anglo-american-crisis-mapocho-catalina-san-martin/' },
  mostSanMartin: { t: 'El Mostrador, 23-12-2026. Alcaldesa de Las Condes emplaza al Gobierno', u: 'https://www.elmostrador.cl/noticias/pais/2026/12/23/crisis-del-mapocho-alcaldesa-de-las-condes-emplaza-al-gobierno-tras-muerte-de-aves-y-peces/' },
  bbCogrid: { t: 'BioBioChile, 18-12-2026. Orrego pide revisar la RCA tras el Cogrid', u: 'https://www.biobiochile.cl/noticias/nacional/region-metropolitana/2026/12/18/orrego-exige-al-gobierno-revisar-la-rca-de-los-bronces-tras-cogrid-por-emergencia-en-el-rio-mapocho.shtml' },
  bbOrrego22: { t: 'BioBioChile, 22-12-2026. Orrego convoca a expertos por Los Bronces', u: 'https://www.biobiochile.cl/noticias/nacional/region-metropolitana/2026/12/22/orrego-convoca-a-expertos-por-los-bronces-y-emplaza-al-gobierno-por-tener-que-mendigar-informacion.shtml' },
  gsOrrego23: { t: 'Gobierno de Santiago, 23-12-2026. Orrego y alcaldes rurales piden transparentar mediciones', u: 'https://www.gobiernosantiago.cl/2026/12/23/gobernador-orrego-y-alcaldes-rurales-emplazan-al-ejecutivo-a-transparentar-las-mediciones-del-rio-mapocho-aguas-abajo/' },
  ciper22: { t: 'CIPER, 22-12-2026. Radar: el CEO de Anglo American llega a Chile', u: 'https://www.ciperchile.cl/2026/12/22/radar-22-12-2026/' },
  exante20: { t: 'Ex-Ante, 20-12-2026. 10 claves del caso Los Bronces', u: 'https://www.ex-ante.cl/nacional/claves-caso-anglo-american-los-bronces/' },
  uch19: { t: 'Radio U. de Chile, 19-12-2026. SMA pide al Tribunal Ambiental paralizar Los Bronces por 30 días', u: 'https://radio.uchile.cl/2026/12/19/sma-solicita-al-segundo-tribunal-ambiental-autorizar-la-paralizacion-de-la-faena-los-bronces-por-30-dias/' },
  pminero21: { t: 'Portal Minero, 21-12-2026. Tribunal Ambiental dispone paralización temporal', u: 'https://www.portalminero.com/tribunal-ambiental-dispone-paralizacion-temporal-de-los-bronces-por-contingencia-ambiental' },
  duplos21: { t: 'Duplos, 21-12-2026. Qué debe cumplir Anglo American el 22 de diciembre', u: 'https://duplos.cl/actualidad/nacional/los-bronces-anglo-american-plazo-22-diciembre-sernageomin-medidas-mapocho/296454/2026/12/21/' },
  bb22par: { t: 'BioBioChile, 22-12-2026. Anglo American pidió no alargar la detención', u: 'https://www.biobiochile.cl/noticias/nacional/chile/2026/12/22/anglo-american-alego-que-parar-los-bronces-podria-ser-contraproducente-y-pidio-no-alargar-detencion.shtml' },
  ciper17rca: { t: 'CIPER, 17-12-2026. Los Bronces: lo que la RCA permitía y lo que ocurrió', u: 'https://www.ciperchile.cl/2026/12/17/los-bronces-lo-que-la-rca-permitia-y-lo-que-realmente-ocurrio/' },
  cnn17cargos: { t: 'CNN Chile, 17-12-2026. SMA formula tres cargos contra Anglo American', u: 'https://www.cnnchile.com/pais/los-bronces-sma-formula-tres-cargos-contra-anglo-american-por-descargas-al-estero-san-francisco-que-habrian-provocado-dano-ambiental/' },
  innovaSng: { t: 'Portal Innova, dic. 2026. Sernageomin da plazo hasta el 22 de diciembre', u: 'https://portalinnova.cl/sernageomin-da-plazo-hasta-el-22-de-diciembre-a-anglo-american-las-seis-exigencias-para-los-bronces/' },
  enestrado: { t: 'EnEstrado, dic. 2026. El CDE y la demanda contra Anglo American', u: 'https://enestrado.com/cde-acusa-maniobra-deliberada-y-perseguira-responsabilidad-penal-de-ejecutivos-de-anglo-american-por-contaminacion-de-los-bronces/' },
  smaCargos: { t: 'SMA, 17-12-2026. Resolución de formulación de cargos (SNIFA)', u: 'https://snifa.sma.gob.cl/General/Descargar/2060100101657' },
  mostrador22: { t: 'El Mostrador, 22-12-2026. La piscina faltante', u: 'https://www.elmostrador.cl/juego-limpio/2026/12/22/la-piscina-faltante-y-la-vulnerabilidad-del-sistema-de-lixiviacion-de-los-bronces' },
  desconcierto: { t: 'El Desconcierto, dic. 2026. Lo que detectó Sernageomin', u: 'https://eldesconcierto.cl/reportajes/los-bronces-tenia-sus-estanques-sobrepasados-y-espacio-emergencias-lo-que-detecto-sernageomin-derrame-n5464858' },
  t13cadena: { t: 'T13 / Ex-Ante, 22-12-2026. La cadena de fallas paso a paso', u: 'https://www.t13.cl/noticia/ex-ante/nacional/los-bronces-como-fue-paso-paso-cadena-fallas-llevo-acido-al-rio-mapocho-durante-22-12-2026' },
  rca2007: { t: 'RCA Los Bronces 2007 (copia en CIPER)', u: 'https://www.ciperchile.cl/wp-content/uploads/6481_2007_11_26_RE.pdf' },
  ciper16sma: { t: 'CIPER, 16-12-2026. Informe de la SMA sobre las descargas', u: 'https://www.ciperchile.cl/2026/12/16/informe-del-sma-advierte-que-descargas-de-aguas-realizadas-por-anglo-american-no-cumplen-exigencias-de-su-permiso-ambiental/' },
  ciper17col: { t: 'CIPER, 17-12-2026. Columna: el costo real de relativizar la exigencia ambiental', u: 'https://ciperchile.cl/2026/12/17/los-bronces-y-el-costo-real-de-relativizar-la-exigencia-ambiental' },
  uchYerba: { t: 'U. de Chile. Estudio sobre drenaje ácido natural en alta cordillera', u: 'https://uchile.cl/noticias/228156/estudio-revela-presencia-natural-de-drenaje-acido-en-alta-cordillera' },
  osmre: { t: 'OSMRE (EE. UU.). Acid Mine Drainage', u: 'https://www.osmre.gov/sites/default/files/pdfs/AcidMineDrainageInfo.pdf' },
  rmSenado: { t: 'Reporte Minero, 14-12-2026. Anglo American en el Senado', u: 'https://www.reporteminero.cl/noticia/noticias/2026/12/anglo-american-senado-contingencia-los-bronces' },
  cochilco: { t: 'Cochilco. Estado actual de la hidrometalurgia en Chile', u: 'https://cochilco.cl/web/download/593/2023/11565/estado-actual-de-la-hidrometalurgia-en-chile.pdf' },
  tribAmb: { t: 'Segundo Tribunal Ambiental, 19-12-2026. Autoriza paralización por 10 días', u: 'https://tribunalambiental.cl/por-10-dias-corridos-tribunal-autorizo-paralizacion-de-faenas-de-los-bronces/' },
  terram: { t: 'Terram, dic. 2026. Piden paralización indefinida', u: 'https://www.terram.cl/ante-la-contaminacion-del-rio-mapocho-exigimos-la-paralizacion-indefinida-de-las-faenas-los-bronces-hasta-garantizar-la-seguridad-ambiental-y-de-las-comunidades/' },
  interferencia: { t: 'Interferencia, dic. 2026. El daño ambiental en el Mapocho', u: 'https://interferencia.cl/articulos/el-dano-ambiental-que-dejo-los-bronces-en-el-mapocho-de-un-derrame-acido-una-mina' },
  uch22sma: { t: 'Radio U. de Chile, 22-12-2026. SMA desmiente versión de Anglo American', u: 'https://radio.uchile.cl/2026/12/22/sma-desmiente-version-de-anglo-american-descargas-en-los-bronces-continuaron-pese-a-reporte-de-la-minera/' },
  cnnCese: { t: 'CNN Chile, dic. 2026. Gobierno contradice versión de Anglo American sobre el cese', u: 'https://www.cnnchile.com/pais/gobierno-contradice-version-de-anglo-american-por-cese-de-descargas-de-los-bronces-fiscalizadores-detectaron-en-terreno-con-respaldo-fotografico-que-eso-no-era-asi/' },
  mmaMonit: { t: 'Ministerio del Medio Ambiente, dic. 2026. Comienzan monitoreos intensivos en la cuenca', u: 'https://mma.gob.cl/comienzan-monitoreos-intensivos-en-la-cuenca-del-rio-mapocho-tras-las-descargas-de-los-bronces-de-anglo-american/' },
  ltBocatomas: { t: 'La Tercera, dic. 2026. Campos espera reabrir las 19 bocatomas', u: 'https://www.latercera.com/nacional/noticia/los-bronces-ministro-campos-espera-que-este-miercoles-se-reabran-las-19-bocatomas-del-rio-mapocho/' },
  bbInvest: { t: 'BioBioChile Investiga, 08-12-2026. Manganeso 12 veces sobre lo tratable', u: 'https://www.biobiochile.cl/especial/bbcl-investiga/noticias/articulos/2026/12/08/manganeso-12-veces-sobre-lo-tratable-y-acido-al-rio-como-los-bronces-termino-contaminando-el-mapocho.shtml' },
  t13exc: { t: 'T13, 15-12-2026. Informes: Anglo American reconoce aumento de descargas', u: 'https://www.t13.cl/noticia/reportajes-teletrece/exclusivo-informes-anglo-american-reconoce-aumento-descargas-al-rio-mapocho-par-15-12-2026' },
  angloTort: { t: 'Anglo American Chile. Depósito de relaves Las Tórtolas (ficha)', u: 'https://chile.angloamerican.com/~/media/Files/A/Anglo-American-Group-v9/Chile/operaciones/los-bronces/deposito-de-relaves-las-tortolas.pdf' },
  dfColina: { t: 'Diario Financiero, 2016. Anglo analizará calidad del agua del río Colina tras fuga', u: 'https://www.df.cl/empresas/mineria/anglo-analizara-calidad-del-agua-del-rio-colina-tras-fuga-de-material' },
  oms: { t: 'OMS, 2022. Ficha química del manganeso en agua de consumo', u: 'https://cdn.who.int/media/docs/default-source/wash-documents/water-safety-and-quality/chemical-fact-sheets-2022/manganese-fact-sheet-2022.pdf' }
};

/* Fichas técnicas que el estudiante puede abrir durante el juego */
const FICHAS = {
  agua: { t: 'Agua de bebida para el ganado', x: 'Límites superiores del agua que en general se considera segura para bovinos: arsénico 0,05 mg/L, cobre 1,0 mg/L y manganeso 0,05 mg/L. Para riego, la NCh1333 fija manganeso 0,2, cobre 0,2, arsénico 0,1 y cadmio 0,01 mg/L.', s: ['merckAgua', 'nch1333'] },
  arsenico: { t: 'Arsénico inorgánico en rumiantes', x: 'Cuadro agudo: diarrea acuosa profusa, a veces con sangre, cólico, deshidratación, debilidad y colapso. Se presenta en horas, hasta 24 h. En la necropsia se ven lesiones hiperémicas "en brocha" en la serosa del omaso. El agua con más de 0,25 ppm se considera potencialmente tóxica, sobre todo para animales grandes. Lo primero es retirar al animal de la fuente. La fluidoterapia y el soporte pueden valer más que los quelantes.', s: ['merckAs'] },
  muestras: { t: 'Qué muestrear si sospechas arsénico', x: 'Contenido ruminal o abomasal sin formol, hígado y riñón (más de 3 ppm en peso húmedo se asocia a toxicidad), orina, agua y suelo. El suelo importa porque los animales grandes pueden lamerlo.', s: ['merckAs'] },
  cobre: { t: 'Cobre en pequeños rumiantes', x: 'Las ovejas son las más susceptibles, pero también se describe en bovinos y cabras. La forma crónica es silenciosa hasta que aparece una crisis hemolítica con hemoglobinuria e ictericia. Se diagnostica midiendo el cobre en hígado y riñón. Con signos clínicos, el pronóstico es pobre.', s: ['merckCu'] },
  mnHumano: { t: 'Manganeso y personas', x: 'La OMS fija un valor guía provisional de 0,08 mg/L de manganeso en el agua de consumo, pensado para proteger a lactantes alimentados con fórmula. Desde 0,02 mg/L el agua puede verse de color. Las mediciones del Mapocho son del cauce y se comparan con la norma de riego. No son mediciones del agua de la llave.', s: ['oms', 'emol16'] },
  mascotas: { t: 'Mascotas y fauna junto al río', x: 'Recomendaciones publicadas el 21-12: mantener a las mascotas lejos del agua, lavarlas de inmediato si se mojan y llevarlas al veterinario aunque no tengan síntomas. Si ves fauna silvestre enferma o muerta, no la manipules y avisa al SAG.', s: ['t13'] },
  mnNormas: { t: 'Manganeso: las normas y lo medido', x: 'Límites: agua potable en Chile, 0,1 mg/L (NCh409/1); valor guía provisional de la OMS, 0,08 mg/L; riego en Chile, 0,2 mg/L (NCh1333); bebida de bovinos, 0,05 mg/L. Medido en el cauce: 10,9 mg/L en el San Francisco el 26-11, unas 54 veces el límite de riego y 109 veces el de agua potable. En El Arrayán, el 4-12: 18,772 mg/L (unas 94 y 188 veces). En el Parque de la Familia: 14,446 mg/L (unas 72 y 144 veces). Es agua cruda del río, no de la llave: las plantas que captan del Mapocho se detuvieron y el suministro pasó al Maipo.', s: ['nch409', 'oms', 'nch1333', 'merckAgua', 'clinic16', 'rmMn', 'cnnAgua'] },
  metales: { t: 'No es solo manganeso', x: 'En las muestras del 26-11 hubo siete metales sobre la norma de riego: manganeso, cobre, cadmio, hierro, cobalto, aluminio y zinc. El níquel superó los valores de referencia. En el San Francisco, el cobre llegó a 8,416 mg/L, unas 42 veces el límite de riego (0,2) y 4 veces el de agua potable (2,0). El cadmio llegó a 0,101 mg/L, 10 veces ambos límites (0,01). En la descarga del 19-12 hubo hierro, cobre y arsénico muy por sobre la solución neutralizada. Para el ganado, el cobre importa sobre todo en las ovejas, y el arsénico, en todos los rumiantes.', s: ['clinic16', 'clinic19', 'nch409', 'nch1333', 'merckCu', 'merckAs'] },
  respaldo: { t: 'Redundancia y respaldo', x: 'Según CIPER, el permiso ambiental de la mina (RCA) suponía que, si se cortaba la luz, la neutralización seguiría funcionando con generadores. CIPER y la SMA concluyen que el rebalse del 25 de noviembre no calza con ese supuesto. El 19 de diciembre, Sernageomin ordenó reparar cuatro bombas fuera de servicio y agregar generación de respaldo. Pregunta para discutir: ¿por qué una sola falla eléctrica terminó siendo un problema de personas, animales y ambiente?', s: ['ciper17rca', 'innovaSng'] },
  botadero: { t: 'Botadero San Francisco', x: 'Es un cerro de roca de baja ley, de unas 1.250 millones de toneladas, que se riega con ácido sulfúrico diluido para sacarle el cobre. Al deshielo que lo atraviesa se suma ese ácido. El líquido rico en cobre (PLS) baja a piscinas y a la Planta de Cátodos. Según los cargos de la SMA: bajo el muro Cut Off 2800, que atrapa lo que se filtra, no había contención secundaria; el 3 de diciembre las piscinas estaban al 97 %; la piscina N.º 1 quedó sepultada por el crecimiento del botadero; las líneas que desvían el agua limpia de Los Machos estaban tapadas, y la planta de neutralización, diseñada para 1.500 m³/h, llegó a unos 2.200 con un solo reactor operando. No hay que confundirlo con un tranque de relaves, como Pérez Caldera.', s: ['smaCargos', 'mostrador22', 'desconcierto', 't13cadena'] },
  catodos: { t: 'Cátodos y concentrado', x: 'Los Bronces produce concentrado de cobre (sulfuros flotados, con 20 a 35 % de cobre, que hay que fundir). También produce cátodos (placas de 99,99 % de cobre) a partir de roca de baja ley. Para los cátodos, la roca se riega con ácido. La solución rica (PLS) pasa por extracción por solventes, y lo que queda, el refino, vuelve a regar las pilas. Luego, la electroobtención deposita el cobre. La descarga salió de ese circuito: el 25 de noviembre fallaron las bombas de refino y, según el gerente en el Senado el 14 de diciembre, el deshielo dejó sin espacio las piscinas de PLS. Las fuentes no aclaran qué parte del circuito falló primero.', s: ['cochilco', 'rmSenado', 'biobio27'] },
  tortolas: { t: 'Tranque Las Tórtolas (Colina)', x: 'Es el tranque de relaves de Los Bronces, a unos 40 km de Santiago, y opera desde 1992. El relave llega por cañerías, y la calidad del agua se controla en pozos a 1 km aguas abajo de los muros. Según los cargos de la SMA (17-12), el yeso que sale de la neutralización se manda a Las Tórtolas por el sistema de relaves, y el plan de emergencia contemplaba enviar ahí los excesos de flujo. El 3 de diciembre se rompió la tubería del clarificador hacia el tranque, y ese día no se envió nada. El envío se retomó el 6 de diciembre, con 800 m³/h. Antecedente: en febrero de 2016, una fuga en el ducto hacia Las Tórtolas llegó al río Colina.', s: ['smaCargos', 'angloTort', 'dfColina'] },
  acido: { t: '¿De dónde viene el ácido?', x: 'Conviene distinguir tres fuentes. 1) El proceso: la mina agrega ácido a propósito para lixiviar el cobre (PLS y refino). 2) Los botaderos: la pirita expuesta al aire y al agua forma ácido sulfúrico, y bacterias como Acidithiobacillus ferrooxidans aceleran el proceso. 3) Lo natural: el estero Yerba Loca tiene drenaje ácido propio, con pH entre 2,8 y 5 en el deshielo. La neutralización se hace con una base, como la cal. Al subir el pH, el cobre, el hierro y el aluminio precipitan como lodos. El manganeso, en cambio, necesita pH alto y aireación, así que sigue alto aunque el pH mejore. Según reportes de la empresa analizados por terceros, el agua "neutralizada" salía con pH cercano a 5 y manganeso sobre 1.000 mg/L. Una columna en CIPER sostiene que, en las mismas fechas, el Yerba Loca estaba menos ácido y tenía menos metales que el San Francisco.', s: ['rca2007', 'ciper16sma', 'ciper17col', 'uchYerba', 'osmre'] },
  sedimentos: { t: 'Cuánto duran los metales', x: 'Los metales pesados no se degradan. Pueden acumularse durante décadas en suelos regados con agua contaminada, y los sedimentos que deja un drenaje ácido rico en cobre tardan años en revertirse. En los cultivos, los metales pueden entrar a los tejidos comestibles sin cambiar su apariencia. El agua puede verse limpia en días, pero el sedimento no. Desde el 22 de diciembre, el Ministerio del Medio Ambiente y el SBAP monitorean La Ermita por 3 meses, con foco en la vida acuática y los sedimentos. Al 23 de diciembre no se han publicado resultados de sedimentos, peces ni fauna del río.', s: ['g5', 'mmaMonit', 'interferencia'] },
  estaciones: { t: 'Dónde se midió, de arriba abajo', x: 'Muro Cut Off 2800 y quebrada La Disputada (origen) → estero San Francisco: túnel Ortiga y Paso Marchant (1-12, laboratorio pagado por la minera: manganeso 165 y 118 mg/L) → La Ermita, donde el San Francisco se junta con el Molina y nace el Mapocho → El Arrayán (4-12, Gobierno Regional: manganeso 18,8 mg/L) → Los Almendros (3 al 5-12, Centro de Ecología Aplicada: manganeso de 15,1 a 36,4 mg/L; la planta San Enrique solo trata entre 0,7 y 1,2) → Parque de la Familia (4-12: 14,4 mg/L) → 19 bocatomas de riego hasta El Monte. A la salida de la planta de neutralización, el 3-12, un laboratorio externo citado por la SMA midió manganeso 1.371 mg/L, cobre 602 y pH cercano a 5. La norma de riego para el manganeso es 0,2 mg/L. En el juego, el equipo tiene pocas muestras: elegir dónde medir es parte de la decisión.', s: ['smaCargos', 'bbInvest', 'rmMn', 't13exc'] },
  cadena: { t: 'La cadena alimentaria', x: 'Vías de exposición descritas: el agua de bebida, el forraje regado con esa agua, las presas contaminadas y la acumulación en carne, leche o vísceras. Colmevet pidió evaluar si los contaminantes entran a las cadenas productivas de origen animal y vegetal.', s: ['t13', 'colmevet'] }
};

/* Metales: lo medido en el cauce (agua cruda) y las normas, en mg/L */
const METALES = [
  { m: 'Manganeso', med: '10,9 (San Francisco, 26-11); 18,772 (El Arrayán, 4-12); 14,446 (Parque de la Familia, 4-12); 1,542 (Mapocho, El Bajo, 26-11)', pot: '0,1', rie: '0,2', s: ['clinic16', 'rmMn'] },
  { m: 'Cobre', med: '8,416 (San Francisco, 26-11); 1,806 (Mapocho, El Bajo, 26-11); 32 veces sobre la solución neutralizada el 19-12', pot: '2,0', rie: '0,2', s: ['clinic16', 'clinic19'] },
  { m: 'Cadmio', med: '0,101 (San Francisco, 26-11); 0,088 (Mapocho, El Bajo, 26-11)', pot: '0,01', rie: '0,01', s: ['clinic16'] },
  { m: 'Hierro', med: '42,07 (Mapocho, El Bajo, 26-11); 215 veces sobre la solución neutralizada el 19-12', pot: '0,3', rie: '5,0', s: ['clinic16', 'clinic19'] },
  { m: 'Arsénico', med: '16 veces sobre la solución neutralizada el 19-12; sin cifra en mg/L publicada', pot: '0,01', rie: '0,1', s: ['clinic19'] },
  { m: 'Zinc', med: 'Sobre la norma de riego el 26-11, sin cifra publicada', pot: '3,0', rie: '2,0', s: ['clinic16'] },
  { m: 'Cobalto', med: 'Sobre la norma de riego el 26-11, sin cifra publicada', pot: 'no regulado', rie: '0,05', s: ['clinic16'] },
  { m: 'Aluminio', med: 'Sobre la norma de riego el 26-11, sin cifra publicada', pot: 'no regulado', rie: '5,0', s: ['clinic16'] },
  { m: 'Níquel', med: 'Sobre valores de referencia en dos muestras del San Francisco, 26-11', pot: 'no regulado', rie: '0,2', s: ['clinic16'] }
];

/* Hechos reales que ocurren pase lo que pase (cambian el río y el contexto) */
const REAL = {
  rDetect: { date: '25-11', x: 'La primera alerta no vino de la minera, sino del agua potable. Aguas Andinas toma muestras del agua cruda que capta del río para saber si se puede potabilizar. Según la demanda del CDE citada por La Tercera, el rebalse empezó a las 3:40. Cerca de las 12:00, un operador de la planta San Enrique, de Aguas Cordillera, vio el río amarillo. A las 12:50 midió en el agua cruda una turbiedad de 282 NTU y un pH de 4,45. El aviso preliminar de Anglo American llegó a las 14:16, 10 horas y 36 minutos después, y la captación se cerró a las 14:37. Aguas Andinas dice que sus sensores en línea detectaron la caída del pH y que ya tenía las plantas detenidas cuando la minera avisó. Las horas de una y otra versión no calzan del todo.', s: ['ltAviso', 't13AA'], fx: {} },
  rAntes: { date: '9 y 10-11', x: 'El 9 de noviembre, dieciséis días antes del primer derrame, Anglo American escribió a la SMA que en algunos sectores de la faena había caído la mayor cantidad de nieve de los últimos 40 años. Prometió medidas preventivas: limpiar obras de contención, revisar canales, derivar excesos al tranque Las Tórtolas y revisar bombas. Después, la SMA dijo que la empresa no acreditó varias de ellas. El 10 de noviembre, según la SMA citada por CIPER, quedaron fuera de servicio una de las dos líneas de cal de la planta de neutralización y uno de sus reactores. La empresa lo atribuyó a un accidente durante una mantención. La planta siguió con una sola línea.', s: ['bbCarta', 'ciperFalla'], fx: {} },
  r0: { date: '25 al 27-11', x: 'En la madrugada del 25 de noviembre, una falla eléctrica detuvo las bombas de refino de la Planta de Cátodos. Las piscinas se llenaron y, según la SMA, la solución rebalsó al estero San Francisco durante unas 2 horas. La empresa atribuyó el exceso de agua al deshielo y a El Niño: dijo que la nieve alcanzó 12 metros en algunos sectores, frente a unos 6 en temporadas normales. Según la demanda del CDE (versión de una parte), salieron entre 6.500 y 8.500 m³, y Aguas Cordillera, la empresa de agua potable filial de Aguas Andinas, recibió la alerta más de 10 horas después. El 17 de diciembre, la SMA calificó de gravísimo que el reporte del 27 de noviembre llegara tarde e incompleto.', s: ['biobio27', 'ciper17rca', 'cnn17cargos', 'enestrado'], fx: {} },
  rAlcaldes: { date: '21-12', x: 'Alcaldes de la Región Metropolitana se reunieron en La Moneda con el ministro de Minería, Daniel Mas. Según la alcaldesa de Las Condes, el ministro se comprometió a informar a diario el estado del agua, el suelo y los alimentos. Ella propuso una plataforma entre servicios para transparentar los datos de la DGA y de la Seremi de Salud. También propuso evaluar un decreto de escasez hídrica.', s: ['bbAlcaldes'], fx: {} },
  rSalud: { date: '20 y 22-12', x: 'El 20-12, la ministra de Salud, May Chomali, dijo que el agua potable es "absolutamente segura" y que las compuertas de riego se cerraron antes de que llegara el ácido. El 22-12, en el Senado, informó que había 110 muestras de agua, suelo, sedimento y hortalizas en análisis, y sumarios sanitarios contra la empresa. Pidió no bañarse ni acercarse al río, y no dar agua de canales a los animales.', s: ['bbChomali20', 'ltChomali', 'bbChomali22'], fx: {} },
  rMasCEO: { date: '22-12, en la noche', x: 'El ministro de Minería se reunió con el CEO de Anglo American y le dijo: "Hemos perdido la confianza en la compañía". Habló de un primer acuerdo de reparación para agricultores, sin montos ni plazos. También exigió dejar de enviar solución ácida al tranque Pérez Caldera.', s: ['ltMasCEO'], fx: {} },
  rClaus: { date: '23-12', x: 'El 18-12, Sernageomin había exigido cinco medidas, y cuatro vencían el 22-12 a las 23:59. Como no se cumplieron, ordenó la clausura temporal de Los Bronces hasta que la empresa cumpla. El ministro Mas dijo: "El Estado de Chile va a imponer con toda su fuerza el orden".', s: ['ltClaus', 'coopClaus'], fx: { agr: -3 } },
  rImput: { date: '23-12', x: 'El CEO de Anglo American declaró durante más de cuatro horas como imputado ante la Fiscalía Oriente, que investiga posibles responsabilidades penales por los derrames. Ser imputado no significa ser culpable.', s: ['bbImput', 'coopClaus'], fx: {} },
  rVoc: { date: '23-12', x: 'El vocero de Gobierno informó que, por decisión del Presidente, las comunicaciones sobre la emergencia quedan centralizadas en el ministro de Minería, para evitar contradicciones. Ese mismo día, el Colegio Médico sugirió preferir verduras congeladas. El ministro respondió que las hortalizas que se venden "se pueden comer".', s: ['pautaVoc', 'cnnColmed'], fx: {} },
  rParques: { date: '23-12', x: 'Parquemet cerró la piscina Tupahue, el Parque de la Familia y las bajadas al río del Parque Mapocho Río mientras siga la alerta sanitaria. Pidió evitar el contacto con el agua y no dejar que las mascotas entren al río ni beban de él.', s: ['megaParques', 'coopParques'], fx: { agr: -2 } },
  rMonit: { date: '22 y 23-12', x: 'El Servicio de Biodiversidad y la Seremi del Medio Ambiente iniciaron un monitoreo intensivo de ecosistemas acuáticos y sedimentos en la confluencia del estero San Francisco con el río Molina. Además, durante tres meses aumentarán la frecuencia del monitoreo del agua.', s: ['ovejMonit'], fx: {} },
  rCaut: { date: '21 y 23-12', x: 'El CDE pidió al Segundo Tribunal Ambiental medidas cautelares por 30 días: prohibir las descargas de dos piscinas, detectar derrames de forma permanente, bombear un mínimo de 510 L/s con respaldo, tener reservas de cal y contar con supervisión técnica independiente. Anglo American pidió rechazarlas y descarta culpa o dolo.', s: ['mostCaut'], fx: {} },
  rCatast: { date: '23-12', x: 'Un exministro de Salud pidió en el Senado declarar estado de catástrofe en la cuenca. La ministra Chomali respondió que "no se ha considerado necesario" por ahora.', s: ['dinamoCatast'], fx: {} },
  rCDE30: { date: '23-12', x: 'Juan Peribonio, del Consejo de Defensa del Estado, dijo a Tele13 Radio que el daño es severo e irreparable. Según los cálculos del CDE, el plan de compensación ecológica que exige a la minera tardaría 30 años en devolver el río a su curso normal. El CDE pide compensación ecológica, no pagos a las comunidades. La nota no explica cómo se calculó la cifra.', s: ['bbCDE30'], fx: { eco: -2 } },
  rManiobra: { date: '27-11 y 2-12', x: 'Según la demanda del CDE, el 27 de noviembre se rompió la línea que alimenta el clarificador de la planta de neutralización, y empezó a salir solución hacia el estero. La empresa lo informó a la SMA el 29 y lo atribuyó al deshielo. El 2 de diciembre, a las 15:34, la SMA le ordenó desviar sus flujos para descargar lo menos posible al río. Según el CDE, entre las 17:00 y las 18:00 la empresa abrió un desvío que mandaba la solución directo al río, sin pasar por el clarificador, y subió el caudal de unos 150 a 500 litros por segundo para vaciarlo y repararlo. El CDE lo llama una maniobra deliberada; la empresa dice que necesitaba reparar el equipo.', s: ['megaManiobra', 'ciperFalla'], fx: {} },
  r241: { date: '30-11 al 9-12', x: 'BioBioChile sumó los memorandos técnicos de la propia empresa. Entre el 30 de noviembre y el 9 de diciembre se descargaron unos 241 millones de litros al estero San Francisco, con caudales informados de 329, 384, 596 y 648 litros por segundo. Según la DGA, en diciembre ese estero lleva en promedio 470 litros por segundo. Es una estimación: un caudalímetro estuvo fuera de servicio entre el 28 de noviembre y el 4 de diciembre.', s: ['bb241'], fx: {} },
  rEnero: { date: '21 y 22-12', x: 'El ministro de Minería, Daniel Mas, dijo que la emergencia no está contenida. El peak del deshielo se espera entre el 10 y el 15 de enero, y el deshielo sigue hasta fines de enero. Advirtió que, si el caudal supera lo que la faena puede tratar, unos 4.500 m³ por hora, podría haber nuevos derrames. No descartó restricciones de agua en alguna comuna, que se avisarían con anticipación.', s: ['bbCortes'], fx: {} },
  rProto30: { date: '21-12', x: 'En su demanda, el CDE pide que la minera avise por teléfono, en un máximo de 30 minutos, cualquier descarga, rebalse, filtración o cambio de color del agua, y por escrito en la hora siguiente. Ya existía un acuerdo para llamar de inmediato al centro de operaciones de la empresa de agua potable. Aun así, el 25 de noviembre esa empresa se enteró por sus propias mediciones.', s: ['megaManiobra'], fx: {} },
  rHumedal: { date: 'Enero de 2026', x: 'Menos de un año antes del derrame, el Ministerio del Medio Ambiente reconoció al río Mapocho como humedal urbano, a pedido de 13 comunas. Son más de 600 hectáreas desde Lo Barnechea hasta Padre Hurtado, con especies amenazadas como la rana chilena y el pejerrey chileno.', s: ['cnnHumedal'], fx: {} },
  rCosta: { date: '20 al 22-12', x: 'El agua llegó hasta el mar. Según un reportaje de TVN citado por 24 Horas, en la confluencia del Mapocho con el Maipo, a unos 92 km del derrame, se midió pH 4,9 en el Mapocho y 7,9 en el Maipo. El 20 de diciembre, el gobernador regional de Valparaíso, Rodrigo Mundaca, tomó muestras de agua y sedimento del Maipo en la provincia de San Antonio. Lo hizo con el Centro de Acción Climática de la PUCV (Pontificia Universidad Católica de Valparaíso), para analizar metales y metaloides. Ese mismo día, la Armada tomó muestras de agua de mar entre Santo Domingo y Algarrobo. Hasta el 22 de diciembre no se habían publicado resultados. Los pescadores artesanales piden muestrear peces, mariscos, algas y sedimentos con ellos presentes, y publicar los resultados: «nadie nos ha dicho si los metales llegaron a los mariscos y a los peces».', s: ['h24pH', 'g5Mundaca', 'dfCosta', 'desPesca'], fx: { eco: -1 } },
  rSernapesca: { date: '22-12', x: 'El 22 de diciembre, Sernapesca (Servicio Nacional de Pesca y Acuicultura) presentó una denuncia contra quienes resulten responsables de las descargas, porque subieron el cobre, el aluminio y el manganeso en los ríos San Francisco y Molina. Advirtió que esos metales pueden dañar a peces nativos clasificados en categorías de conservación y a los macroinvertebrados del fondo. El daño no siempre se ve como peces muertos. Sernapesca mantiene el monitoreo en el Mapocho, el Maipo y la desembocadura.', s: ['bbSernapesca'], fx: {} },
  rGato: { date: 'Mayo de 2024', x: 'Cámaras trampa de la Alianza Gato Andino y Greenpeace registraron por primera vez al gato andino en el Santuario de la Naturaleza Yerba Loca, en la cuenca alta del Mapocho, en Lo Barnechea. Es uno de los felinos más amenazados de América, y su presa favorita es la vizcacha.', s: ['h24Gato'], fx: {} },
  rFaunaRiesgo: { date: '21-12', x: 'Especialistas explicaron que la fauna no necesita beber del río para estar en riesgo. Los metales pueden dañar las branquias y el sistema nervioso de los peces, y pasar a las aves y mamíferos que se los comen. También pueden quedar en la carne, la leche o los órganos de animales que beben agua o comen forraje contaminados. Recomendaron alejar a las mascotas del agua, bañarlas si se mojan y llevarlas al veterinario. Si se ve un animal silvestre enfermo o muerto, hay que avisar al SAG sin tocarlo.', s: ['t13Fauna'], fx: {} },
  rSantuario: { date: '21-12', x: 'En la desembocadura, entre San Antonio y Santo Domingo, está el Santuario de la Naturaleza Humedal Río Maipo, protegido desde 2019. Tiene unas 180 especies de aves, cerca de un tercio de las del país. La Fundación Cosmos, que lo administra, alertó por la contaminación justo cuando llegaban unas 20 mil gaviotas de Franklin, aves migratorias que vienen desde Norteamérica. A pocos metros, en Llolleo (San Antonio), están los humedales Ojos de Mar, cuyos vecinos hicieron mediciones ciudadanas río arriba. El gobernador regional de Valparaíso dijo que cuatro servicios de agua potable rural, con casi 4 mil personas, dependen del Maipo cerca de su desembocadura.', s: ['desCosta', 'clinicMaipo'], fx: {} },
  rPesca: { date: '22-12', x: 'La Alianza Nacional por la Defensa de la Pesca Artesanal pidió tres cosas: muestreos periódicos de peces, mariscos, crustáceos, algas y sedimentos en la costa central, con las caletas presentes; que se publiquen los resultados de la Armada, y que la minera responda por los daños, incluida la pérdida de ingresos. Sara Garrido, presidenta de la Corporación Nacional de Mujeres de la Pesca Artesanal y vocera de la Alianza, dijo: «Estamos alarmadas porque nadie nos ha dicho si los metales llegaron a los mariscos y a los peces». Otro vocero, Pascual Aguilera, agregó: «El mar no tiene murallas: lo que cae en la desembocadura del Maipo lo mueven las corrientes».', s: ['g5Pesca', 'desPesca'], fx: { agr: -1 } },
  rBagre: { date: 'Marzo de 2026', x: 'Ocho meses antes del derrame, se informó que el bagrecito, un pequeño pez nativo con bigotes, había vuelto a nadar en el Mapocho. Volvió unos 15 años después de que se dejaran de verter aguas servidas al río. En Chile está clasificado como especie vulnerable, porque perdió casi la mitad de su población en una década, según la ficha del Ministerio del Medio Ambiente.', s: ['h24Bagre', 'mmaBagre'], fx: {} },
  rCadena: { date: '21 y 22-12', x: 'Especialistas explicaron cómo los metales suben por la cadena alimentaria. Matan a los microorganismos del fondo, que son la base de la cadena, y dañan las branquias y el sistema nervioso de los peces. Las aves y los mamíferos silvestres que se comen esos peces y otros organismos contaminados también pueden intoxicarse. Los anfibios absorben los metales por la piel, y las ovejas son especialmente sensibles al cobre, que se les acumula en el hígado. El centro de investigación IRIS advirtió tres cosas: parte de los metales queda en los sedimentos del lecho aunque el agua vuelva a verse normal, una crecida puede moverlos río abajo y el monitoreo de rutina solo mide el agua. En la cabecera viven especies nativas como bagres, pejerreyes, carmelitas y pochas.', s: ['h24Anim', 'clinicSed'], fx: { eco: -1 } },
  rQuerella: { date: '24-12', x: 'El Gobierno anunció una querella contra Anglo American por la Ley de Seguridad del Estado, con antecedentes del CDE. El ministro de Minería, Daniel Mas, vocero del Gobierno en la crisis, dijo: «creemos que hay contaminación en el agua, creemos que esa contaminación es agua potable y agua de riego». La querella se suma a las acciones del CDE, la SMA, Sernageomin y Sernapesca.', s: ['emolQuer', 'megaQuer'], fx: { con: 2 } },
  rClaus24: { date: '24-12', x: 'Anglo American confirmó que Los Bronces seguirá paralizada al menos 15 días hábiles desde el 24 de diciembre, un plazo que puede alargarse. La empresa no cumplió cuatro exigencias de Sernageomin: dejar de enviar soluciones al tranque Pérez Caldera, reparar las bombas y darles respaldo eléctrico, instalar una segunda línea para drenar el tranque y reparar filtraciones en la planta de neutralización. El ministro Mas dijo que una quinta exigencia vence el 18 de enero.', s: ['bbSusp', 'paulinaClaus'], fx: { agr: -2 } },
  rReyes: { date: '24-12', x: 'La Municipalidad de Santiago cerró de forma preventiva el Parque de Los Reyes, junto al Mapocho, con letreros que advierten del río contaminado, y pidió usar otras áreas verdes. La reapertura depende de las mediciones y de lo que indique la DGA.', s: ['bbReyes', 'cnnReyes'], fx: { agr: -1 } },
  rMallarauco: { date: '24-12', x: 'El ministro Mas anunció la reapertura gradual de las 19 bocatomas de riego cerradas por precaución, tras cuatro días seguidos con metales bajo la norma de riego. La primera, ese mismo día, fue la del canal Mallarauco. Dijo que no hubo vertimientos en las últimas 24 horas y que el manganeso en San Enrique bajó a 0,83 mg/L, el nivel más bajo desde que empezaron las descargas.', s: ['cnnMall', 'bbBoca'], fx: { agr: 3 } },
  rLechuga: { date: '24-12', x: 'De 12 muestras de suelo y hortalizas tomadas el 11 de diciembre, una lechuga tuvo cobre sobre lo esperado. El resto estuvo dentro del Reglamento Sanitario de los Alimentos. No se sabe si ese cobre viene del riego con agua del Mapocho o del suelo. Como medida preventiva, la ministra de Salud, May Chomali, pidió a los agricultores de la cuenca del Mapocho que riegan lechugas por surcos que no las vendan. Agricultura anunció controles en terreno para retirarlas. La medida no alcanza a otras hortalizas ni a lechugas regadas con agua de pozo. La agencia ACHIPIA calificó el riesgo para las personas como «insignificante». «Es una muestra y en un cultivo», dijo la ministra.', s: ['megaLechuga', 'perLechuga'], fx: { agr: -2, con: -1 } },
  rCautelares: { date: '24-12', x: 'El 23 de diciembre, el Segundo Tribunal Ambiental inspeccionó la mina y luego dictó cautelares por su cuenta: un catastro de riberas, pozones y zonas de riego en 3 días hábiles; un primer muestreo de agua, suelos y cultivos donde se regó durante los derrames, en 5 días hábiles; revisar las riberas cada 2 días en busca de fauna muerta o afectada; avisar por teléfono a Aguas Andinas y a los fiscalizadores en máximo 30 minutos ante cualquier falla; no mover sedimentos sin evaluación técnica; tener reservas de cal para 72 horas; volver a transmitir datos en línea en 48 horas, y presentar un plan de acción en 10 días hábiles. También acogió en parte lo que pidió el CDE. El tribunal aclaró que esto no adelanta un juicio sobre la responsabilidad de la empresa.', s: ['emCaut', 'ltCaut'], fx: { sab: 2, coo: 2 } },
  rOnu: { date: '24-12', x: 'La ministra del Medio Ambiente, Francisca Toledo, se reunió con representantes de la ONU para coordinar la asistencia técnica del PNUMA, el PNUD y la FAO. Los objetivos son reforzar el monitoreo del Mapocho, analizar contaminantes en agua, suelos y sedimentos, traer especialistas internacionales en emergencias ambientales y buscar medidas para recuperar los ecosistemas.', s: ['cnnOnu', 'bbOnu'], fx: { coo: 2 } },
  r16: { date: '24-12', x: 'El ministro Mas informó que Sernageomin ya exige 16 medidas adicionales, cuatro de ellas vencidas, como mantener vacías las piscinas de contención y no usar el tranque Pérez Caldera. Dijo que la lista crece día a día porque el problema «va evolucionando y es dinámico». La mina seguirá cerrada hasta que las cumpla todas. Aguas Andinas subió su oferta de agua potable a 4,25 m³/s, como en los peaks de los dos últimos años. Mas dijo que la probabilidad de restricciones bajó mucho, aunque no desaparece.', s: ['coop16', 'bb16'], fx: { per: 1 } },
  rCompensa: { date: '24-12', x: 'Anglo American dijo que acata la paralización y que «haremos lo correcto y apoyaremos a quienes se han visto directamente afectados». Prometió compensar «los efectos que resulten atribuibles» a la empresa, sin dar montos. Reconoció que «el deshielo continúa y el sistema aún presenta condiciones de vulnerabilidad». Su CEO, que había declarado como imputado y entregado voluntariamente su celular a la Fiscalía, pidió disculpas en el aeropuerto y dejó Chile esa noche rumbo a Londres.', s: ['coopComp', 'bbCeoSale'], fx: { con: -1 } },
  rConsejo: { date: '24-12', x: 'Renunciaron los seis expertos externos del Consejo de Sostenibilidad y Cuenta Pública de Anglo American, creado tres años antes con el BID. Dijeron que no recibían información suficiente y a tiempo para su trabajo y que «no se encuentran dadas las condiciones».', s: ['t13Consejo', 'clinicConsejo'], fx: { con: -2 } },
  rLondres: { date: '23-12', x: 'La organización London Mining Network protestó frente a la sede de Anglo American en Londres, con carteles como "No más ríos muertos".', s: ['bbLondres'], fx: {} },
  rPDI: { date: '18 y 19-12', x: 'Por orden de la Fiscalía Oriente, la brigada de delitos ambientales de la PDI hizo más de ocho horas de peritajes en Los Bronces. Tomó muestras de agua en puntos definidos e incautó celulares, computadores y archivos. Al día siguiente siguió con entrevistas y muestras en la faena y aguas abajo.', s: ['megaPDI', 'h24PDI'], fx: {} },
  rFauna: { date: '23-12', x: 'El SAG y la PDI hicieron peritajes en la laguna del Club de Golf Los Leones. Harán necropsias y exámenes toxicológicos a los cisnes, patos y peces muertos. El subsecretario de Agricultura dijo que las muertes serían anteriores al 19-12. En El Monte, la alcaldesa confirmó peces muertos, y un veterinario municipal describió nado errático en el bagrecito. El Colegio Médico Veterinario pidió monitorear la fauna silvestre con enfoque Una Salud.', s: ['agroGolf', 'bbElMonte', 'agroColmevet'], fx: {} },
  rZoo: { date: '23-12', x: 'Parquemet informó que en el Zoológico Nacional se usa solo agua potable para los animales, el riego y la limpieza. Descartó afectaciones inmediatas y anunció mediciones y monitoreos técnicos.', s: ['megaParques', 'cnnZoo'], fx: {} },
  rMuni: { date: '23-12', x: 'Alcaldes de la Asociación de Municipalidades de Chile presentaron una denuncia penal ante la Fiscalía Oriente. Entre ellos estaba la alcaldesa de Las Condes, Catalina San Martín. Ese día, ella pidió más certeza sobre las fechas de las mediciones y que el ministro de Agricultura vaya a las comunas rurales.', s: ['cnnAmuch', 'mostSanMartin'], fx: {} },
  rOrrego: { date: '18, 22 y 23-12', x: 'El 18-12, tras el comité regional de emergencia (Cogrid) convocado por el delegado presidencial, el gobernador de Santiago, Claudio Orrego, pidió revisar la resolución ambiental de la faena. El 22-12 reunió a 25 expertos y pidió una auditoría "del más alto nivel" y una línea base del río. Dijo que los académicos no pueden andar "mendigando información". El 23-12, junto a los alcaldes de Talagante, Peñaflor, El Monte y Padre Hurtado, pidió publicar las mediciones aguas abajo; medir suelos, sedimentos, pozos y norias, y dar ayuda inmediata a los agricultores.', s: ['bbCogrid', 'bbOrrego22', 'gsOrrego23'], fx: {} },
  rBot: { date: '17-12', x: 'Según los cargos de la SMA, la solución salió del sistema de drenaje del botadero de lixiviación San Francisco. Bajo el muro Cut Off 2800 no había contención secundaria. El 25 de noviembre, el líquido rebalsó por la quebrada La Disputada. El 3 de diciembre, las piscinas estaban al 97 %, y la piscina N.º 1 quedó sepultada por el crecimiento del botadero. La empresa tiene plazo hasta el 18 de enero de 2027 para explicarlo.', s: ['smaCargos', 'mostrador22', 'desconcierto'], fx: {} },
  rAgua: { date: '1 y 2-12', x: 'Aguas Andinas paralizó seis de las ocho plantas de Aguas Cordillera, que abastecen a Lo Barnechea, Vitacura y Las Condes, y mantuvo el suministro con agua del Maipo. Dice que el agua entregada cumple las normas. La SMA fiscalizó la faena el 1 de diciembre y ordenó medidas urgentes. Hubo un segundo vertimiento, de unos 150 L/s de agua tratada.', s: ['cnnAgua', 'emol02'], fx: {} },
  rDebate: { date: '3 al 12-12', x: 'El gobernador Claudio Orrego dijo que las seis plantas seguirán detenidas mientras no se resuelva la contaminación, porque necesitan manganeso bajo 1 mg/L y el río llegó a 10. Advirtió que, con olas de calor, el oriente podría tener el primer racionamiento de la región. El delegado presidencial Germán Codina descartó un racionamiento y lo acusó de generar alarma pública. Orrego respondió que la alarma la genera la contaminación. El 12-12 respaldó las acciones legales de Vitacura, Las Condes y Lo Barnechea, y pidió revisar los permisos ambientales de la faena.', s: ['clinic03', 'cnn09', 'emol12'], fx: {} },
  rRacion: { date: '15-12', x: 'La alcaldesa de Las Condes dijo que un racionamiento en el oriente es "una posibilidad real". El gobernador de Santiago advirtió que, si llega una ola de calor antes de resolver el problema, no se descarta un racionamiento de agua potable.', s: ['emol15'], fx: {} },
  rBocaRe: { date: '25-12, noche', x: 'Tras una mesa técnica en Senapred (Servicio Nacional de Prevención y Respuesta ante Desastres), la ministra de Salud, May Chomali, instruyó al MOP reabrir las 19 bocatomas de riego del Mapocho, cerradas desde el 19 de diciembre. Dijo: «el agua que se está midiendo en las bocatomas es absolutamente segura para el riego».', s: ['bb25boca', 'lt26boca', 'cnn25boca'], fx: { agr: 3 } },
  rMuestreo2: { date: '25-12', x: 'Según la ministra Chomali, en cada bocatoma se toman dos muestras diarias, y los resultados se analizan junto a los organismos técnicos.', s: ['bb25boca', 'lt26boca'], fx: { sab: 1 } },
  rLechugaSigue: { date: '25-12', x: 'Se mantuvo la prohibición de vender lechugas regadas con agua del Mapocho por canales y surcos, mientras llegaban los últimos resultados de laboratorio. La ministra Chomali dijo que esas lechugas son una parte mínima del consumo nacional.', s: ['bb25boca', 'lt26boca'], fx: { agr: -1 } },
  rDeshielo25: { date: '25-12', x: 'El ministro de Minería, Daniel Mas, reconoció preocupación porque el calor que viene aumentará el deshielo y el agua que llega a la faena. Dijo que ahora hay más capacidad, gracias a obras nuevas y a la planta de neutralización, y que si hay nuevos derrames «se va a revisar la medida».', s: ['bb25boca', 'cnn25boca', 'lt26boca'], fx: {} },
  rMn25: { date: '25-12', x: 'El ministro Mas informó que el manganeso en el Mapocho bajó a 0,693 mg/L, un 98 % menos que el máximo del 19 de diciembre, aunque sigue cerca de siete veces sobre la norma. La descarga al río se mantenía en cero, y se abrió la bocatoma del canal Mallarauco.', s: ['coop25mas', 'agri25mn'], fx: { eco: 2, per: 1 } },
  rRenueva: { date: '25-12', x: 'El subsecretario del Medio Ambiente, José Ignacio Vial, anunció que la SMA (Superintendencia del Medio Ambiente) pediría al Tribunal Ambiental renovar la paralización total de Los Bronces. La idea es completar los 30 días que pidió al principio, porque el tribunal había autorizado solo 10 desde el 19 de diciembre.', s: ['dinamo25', 'bb25mas'], fx: {} },
  r4de16: { date: '25-12', x: 'Según el ministro Mas, Anglo American había entregado 4 de las 16 exigencias de seguridad. Las exigencias partieron en 11, subieron a 15 y luego a 16, con plazo final a fines de enero. Mas dijo: «mientras no cumpla lo que le hemos impuesto a la empresa no se va a abrir la faena».', s: ['coop25mas', 'bb25mas'], fx: { con: 1 } },
  rParal15: { date: '26-12', x: 'El Segundo Tribunal Ambiental autorizó a la SMA (Superintendencia del Medio Ambiente) a renovar la paralización de Los Bronces hasta el 15 de enero de 2027; la anterior vencía el 28 de diciembre. El superintendente Emanuel Ibarra dijo: «La empresa no ha dado las garantías suficientes, por lo cual, esta renovación se hace necesaria». El ministro Mas agregó que la reapertura depende de cumplir lo que exigen Sernageomin y la SMA, y que «Anglo American está lejos de eso».', s: ['bb26paral', 'pauta26paral'], fx: {} },
  rMn27: { date: '26 y 27-12', x: 'En la bocatoma San Enrique, el manganeso bajó de 0,601 mg/L el 26 de diciembre a 0,470 mg/L el 27 a las 7 de la mañana, según la medición de la SISS citada por el Gobierno. Las autoridades dijeron que ese valor queda bajo el límite que permite a las empresas de agua potable (las sanitarias) captar el agua para potabilizarla, que es otro límite que la norma con que se comparó el 25-12. El ministro Mas informó que no hubo descargas nuevas al Mapocho en las 24 horas previas.', s: ['redimin27mn', 'dinamo27mn'], fx: {} },
  rPiscinas27: { date: '26 y 27-12', x: 'Por el deshielo, el 26 de diciembre entraban en promedio 3.819 m³ por hora de agua a la faena, menos que los 4.262 del día anterior y que los 5.100 del 19 de diciembre. Las piscinas de contención estaban al 60 %, con unos 34 mil m³ libres, y el tranque Pérez Caldera al 87 %, sin entrada de solución ácida.', s: ['redimin27mn', 'dinamo27mn'], fx: {} },
  rCompEq: { date: '26-12', x: 'El ministro de Minería, Daniel Mas, y la presidenta ejecutiva interina de Anglo American en Chile, Tzveta Tchorbadjieva, acordaron formar un equipo de trabajo para definir cómo determinar y concretar las compensaciones a los afectados por los derrames. La empresa dijo que daría a conocer a sus integrantes en los próximos días.', s: ['redimin26comp', 'agri26comp'], fx: {} },
  rMarcha27: { date: '27-12', x: 'Una marcha autorizada salió de Plaza Baquedano y recorrió Santa María hasta el puente Patronato, con familias, ciclistas y organizaciones ambientales y animalistas. Exigía el cierre de Los Bronces y criticaba la respuesta del Gobierno. BioBioChile informó que reunió a cerca de 4.000 personas; fue mayormente pacífica y Carabineros detuvo a un grupo pequeño en el centro.', s: ['bb27marcha', 'mostrador27marcha'], fx: {} },
  rMaipoEst: { date: '25-12', x: 'Laboratorios de la PUCV y de la UPLA (Universidad de Playa Ancha) analizaron ocho muestras de cuatro puntos del Maipo, entre Cuncumén y Santo Domingo. Sus análisis preliminares hallaron manganeso sobre el límite de riego de 0,20 mg/L en los cuatro puntos, además de cobre, aluminio y hierro. Los dos laboratorios no coinciden en todo. El ministro Mas dijo que, según el MOP, los valores están dentro de los rangos históricos y que, sin línea base, no se pueden ligar a Los Bronces. El subsecretario de Agricultura, Francesco Venezian, dijo que el muestreo agrícola subiría de 20 a 60 puntos y luego a 200.', s: ['clinic25maipo', 'df25maipo'], fx: { sab: 2, con: -2 } },
  rSabian: { date: '3-12, conocido el 22-12', x: 'Según La Tercera, ejecutivos de la faena reconocieron ante la SMA el 3 de diciembre que desde agosto conocían el riesgo por el aumento de los deshielos y que sus instalaciones operaban cerca de su límite.', s: ['nuevopoder'], fx: {} },
  rMaipo: { date: 'contexto', x: 'El Mapocho cruza Santiago y se une al Maipo en la comuna de El Monte.', s: ['ciudadano'], fx: {} },
  r1: { date: '25-11 al 4-12', x: 'Desde el 25 de noviembre hay descargas desde Los Bronces al río San Francisco, afluente del Mapocho. Un estudio de Lo Barnechea halló siete metales sobre la norma de riego en muestras del 26 de noviembre. En el San Francisco midió manganeso 10,9 mg/L, cobre 8,416 mg/L y cadmio 0,101 mg/L, con pH 3,81. El 4 de diciembre, el Gobierno de Santiago midió manganeso de 18,772 mg/L en El Arrayán (unas 94 veces el límite de riego) y de 14,446 mg/L en el Parque de la Familia (unas 72 veces).', s: ['clinic16', 'rmMn'], fx: { eco: -10 } },
  rDen: { date: '10 y 11-12', x: 'MODATIMA y la comisión de medio ambiente de CONFUSAM denunciaron el caso ante la brigada de delitos ambientales de la PDI y pidieron muestreos independientes. Vecinos de la cuenca y la Corporación Defensa de la Cuenca del Mapocho denunciaron ante la SMA y pidieron monitoreos independientes publicados a diario. Su denuncia sostiene que la planta de neutralización operó al 147 % de su capacidad de diseño.', s: ['desc10', 'clinic11'], fx: {} },
  rLeg: { date: '17 al 19-12', x: 'La SMA formuló tres cargos contra Anglo American Sur: uno grave por no prevenir los vertimientos, uno gravísimo por informar la contingencia tarde y de forma incompleta, y uno leve. Las sanciones posibles van desde multas de hasta 16 mil UTA (Unidades Tributarias Anuales) en conjunto, unos US$13,8 millones según Reporte Minero y The Clinic, hasta la clausura o la revocación del permiso ambiental. La SMA envió los antecedentes al Ministerio Público y al Consejo de Defensa del Estado. La Fiscalía Oriente, la PDI y peritos del Lacrim hicieron diligencias en la faena y luego aguas abajo.', s: ['pauta17', 'emol18', 'pauta19', 'rmCargos', 'clinicCargos'], fx: {} },
  rPol: { date: '20-12', x: 'En su visita a la faena, el ministro de Minería, Daniel Mas, dijo que la situación es "gravísima", que es "inaceptable la reiteración de las fallas", que "no está contenida la emergencia" y que "no tiene ningún sentido que la compañía siga produciendo cobre". Sobre el agua potable, afirmó que la que se bebe en Santiago "está absolutamente limpia" y pidió no politizar el caso. Anunció un comité de expertos. Ese día, diputados republicanos y socialistas anunciaron por separado comisiones investigadoras: unos sobre el impacto en el agua y otros sobre la oportunidad de las medidas del Gobierno. Además, 41 alcaldes pidieron extender la paralización, y la SNA dijo que restablecer el riego es urgente.', s: ['clinicMas', 'pautaMas', 'pautaCong', 'pauta41'], fx: {} },
  rCDE: { date: '21-12', x: 'El Consejo de Defensa del Estado demandó a Anglo American Sur ante el Segundo Tribunal Ambiental. Pide reparar cauces, sedimentos y suelos agrícolas, recuperar ecosistemas, mantener vigilancia sanitaria y asegurar agua alternativa. Según la demanda, el 2 de diciembre, horas después de que la SMA ordenara reducir las descargas, la empresa "decidió triplicarlo", de unos 150 a 500 L/s, y "no se trató de un rebalse incontrolado sino de una maniobra deliberada". El CDE también se querelló contra el gerente general y la gerenta de Medio Ambiente por afectación grave del medio ambiente y por no informar a la SMA la rotura de un clarificador de la planta de neutralización. Son acusaciones del CDE que un tribunal todavía no resuelve.', s: ['megaCDE', 'cnnCDE'], fx: {} },
  rParal: { date: '19 al 22-12', x: 'La SMA pidió al Segundo Tribunal Ambiental paralizar Los Bronces por 30 días, y el tribunal autorizó 10 días corridos desde el 19 de diciembre, hasta el 29. Se detienen la extracción y los procesos metalúrgicos. Siguen el control de la contingencia, el monitoreo ambiental y la seguridad minera, porque los drenajes y el deshielo no paran. La mina tiene unos 1.800 trabajadores propios y contratistas; las fuentes no dicen cuántos quedaron sin labores. Sernageomin dio plazo hasta el 22 para reparar cuatro bombas, sumar respaldo eléctrico y una segunda línea de impulsión, y reparar filtraciones. Para el proyecto de reubicar la piscina de lixiviación N.º 1, el plazo es el 18 de enero. Según la empresa, la descarga al estero se detuvo a las 23:51 del 20 de diciembre. Sin embargo, la mañana del 21 la SMA todavía midió unos 10 L/s de solución sin neutralizar, con fotos, y presentó una nueva denuncia a la Fiscalía. El 22, la ministra del Medio Ambiente dijo que, según la SMA, la descarga ya había cesado; no hay hora oficial del cese. Además, 41 alcaldes pidieron extender la paralización, y la defensa de Anglo American pidió a la Corte de Santiago no alargarla.', s: ['uch19', 'tribAmb', 'pminero21', 'exante20', 'duplos21', 'bb22par', 'pauta41', 'terram', 'uch22sma', 'cnnCese'], fx: {} },
  rEco: { date: '21-12', x: 'Los Bronces produjo 165 mil toneladas de cobre en 2025. Un analista de Plusmining estima que la mina equivale a cerca de medio punto del PIB anual y que una detención prolongada se notaría en el crecimiento. Otro, de Núcleo Minero, dice que un paro de 10 días pesa poco en 2026, pero que, si se extiende, afectaría la recuperación de 2027.', s: ['lt21'], fx: { agr: -2 } },
  rProt: { date: '21-12', x: 'Hubo dos protestas: una en la mañana, frente al Ministerio del Medio Ambiente, y otra en la tarde, frente a las oficinas de Anglo American en Las Condes, con unas 600 personas según Carabineros. Hubo barricadas, daños en Las Condes, Providencia y Santiago, nueve detenidos y cuatro lesionados leves. Al día siguiente, ambos edificios amanecieron con vallas.', s: ['ltProtesta', 'cnnProtesta'], fx: {} },
  rAgro: { date: '21 y 22-12', x: 'El cierre de las bocatomas dejó sin agua del Mapocho a 19 canales de riego. El Gobierno habla de unas 12 mil hectáreas; la SNA, de 35 mil y unos 5 mil agricultores. La consultora Colliers estima que las pérdidas de pequeños y medianos agricultores serían de US$80 millones si la emergencia se controla en una o dos semanas, y de hasta US$350 millones si se pierde la temporada. Los cultivos más expuestos son las hortalizas de hoja y de ciclo corto, como lechugas, acelgas y apio, además de tomate, choclo, porotos verdes y papas. El Monte, Talagante y Peñaflor concentran el 53 % de la superficie. El 20-12, el alcalde de Talagante, Sebastián Rosas, lo llamó "el Chernóbil de Chile" porque "es la catástrofe ambiental más grande que hemos tenido". Calificó de "bastante lento" el actuar del Gobierno, presentó un recurso de protección contra Anglo American y ordenó cerrar los campings de la ribera del Mapocho. En El Monte, productores de cebolla dicen que pueden perder la cosecha en una semana y evalúan una demanda colectiva. Otro agricultor denunció que su tierra se volvió verdosa, aunque ningún análisis confirma la causa. El subsecretario de Agricultura dijo que los análisis no muestran contaminación en los alimentos.', s: ['biobio21', 'h24tal', 'tvn22', 'c13'], fx: { agr: -10 } },
  rCampos: { date: '22-12', x: 'El ministro de Agricultura, Jaime Campos, confirmó que entre el 25 de noviembre y el 19 de diciembre "por supuesto que se regaron" cultivos con agua del Mapocho. Según mediciones de Achipia, dijo, los metales "no ocasionaban riesgo alguno ni para la salud humana ni para la calidad de nuestras producciones". Descartó regar con camiones aljibe por el volumen de agua necesario. Dijo que las 19 bocatomas podrían reabrirse si las muestras lo permiten: "todo va a depender de las muestras y los indicadores".', s: ['bbCampos', 'cnnCampos', 'ciper22', 'ltBocatomas'], fx: {} },
  rCEO: { date: '22-12', x: 'El CEO mundial de Anglo American, Duncan Wanblad, llegó a Chile convocado por el Gobierno y ofreció disculpas. La Fiscalía Oriente coordina su declaración y prepara citaciones a otros altos cargos de la empresa.', s: ['ciper22'], fx: {} },
  rGolf: { date: '22-12', x: 'El Club de Golf Los Leones, en Las Condes, informó la muerte de cisnes, patos silvestres y peces en su laguna, que se abastecía de un canal del Mapocho. Según su carta a los socios, el club supo de la emergencia por los medios y cerró las compuertas el 1 de diciembre, seis días después del primer derrame. Desde entonces llena la laguna con agua de pozo. Envió muestras de agua a un laboratorio y espera los resultados para fines de diciembre. La causa todavía no está confirmada.', s: ['biobio22', 't13Golf'], fx: { eco: -10 } },
  r2: { date: '7 y 8-12', x: 'La SMA constató que la descarga se había detenido y, el 8 de diciembre, informó "descarga cero". Los parámetros mejoran, pero todavía no cumplen la norma, y la captación de agua del San Francisco sigue suspendida.', s: ['emol08'], fx: { eco: 10 } },
  r3: { date: '18 y 19-12', x: 'El 19 de diciembre, una falla operacional en la planta de neutralización dejó salir solución de lixiviación: unos 340 L/s con pH 3,6, con hierro 215 veces, cobre 32 veces y arsénico 16 veces sobre la solución neutralizada. Ese día, el gobernador pidió alerta sanitaria y suspender la faena. La Seremi de Salud declaró la alerta, la SMA paralizó la mina por 10 días y el Gobierno decretó emergencia agrícola en las 52 comunas de la RM, con las bocatomas de riego del Mapocho cerradas. El Ministerio de Minería y Sernageomin dieron plazo hasta el 22 de diciembre para reparar cuatro bombas de impulsión, instalar respaldo eléctrico y reparar filtraciones de la planta de neutralización.', s: ['rmNeutra', 'clinic19', 'pauta19o', 'rmAlerta', 'pauta20', 'pauta19'], fx: { eco: -25 } },
  r4: { date: '20 y 21-12', x: 'Las ferias libres advierten que la falta de información instala la idea de que comer frutas y verduras es riesgoso. Colmevet pide una evaluación ecotoxicológica de la cuenca y que se incluya a veterinarios en la gestión de la emergencia.', s: ['clinic20', 'colmevet'], fx: {} }
};

const PEOPLE = {
  narr: { n: 'Narrador', r: '' },
  tu: { n: 'Tú', r: 'Integrante del equipo (profesión que elige el jugador)' },
  val: { n: 'Dra. Valentina Rojas', r: 'Médico/a, CESFAM' },
  tom: { n: 'Tomás Huenchullán', r: 'Ingeniero ambiental, municipio' },
  efr: { n: 'Don Efraín', r: 'Criancero, 40 cabras' },
  ant: { n: 'Antonia', r: 'Nieta de don Efraín, 8 años' },
  mar: { n: 'Marcelo', r: 'Lechero, 15 vacas' },
  ros: { n: 'Rosa', r: 'Hortalicera de feria' },
  car: { n: 'Carla', r: 'Dueña de Toby' },
  det: { n: 'Detective Ríos', r: 'Brigada de delitos ambientales, PDI' },
  dip: { n: 'Diputada Fuentes', r: 'Comisión investigadora' },
  jor: { n: 'Jorge', r: 'Trabajador contratista de la minería' },
  her: { n: 'Hernán', r: 'Productor de cebollas, aguas abajo' }
};

const has = (st, f) => st.flags.includes(f);

/* Nodos de decisión. vista: mapa (tablero), escena (ilustrada) o pixel (recorrido) */
const NODES = [
  { id: 'n0', fase: 1, date: 'Miércoles 25 de noviembre, madrugada', place: 'predio', vista: 'pixel', real: ['rAntes', 'rGato', 'r0'],
    lines: [
      { w: 'efr', x: 'Doctora, el estero bajó de otro color esta madrugada. Las cabras no quisieron tomar.' },
      { w: 'tom', x: 'En la mina se cortó la luz y se pararon unas bombas. Eso es lo que se comenta; oficial, todavía no hay nada.' },
      { w: 'val', x: 'Si es cierto, la empresa de agua potable y los regantes de más abajo todavía no lo saben.' }
    ],
    ask: '¿Qué hace el equipo con lo que sabe esta madrugada?',
    opts: [
      { t: 'Avisar ya a la empresa de agua potable, a los regantes y a los crianceros, aunque no esté confirmado', fx: { per: 5, ani: 5, con: 5, coo: 5 }, set: ['aviso_temprano'], ficha: 'respaldo' },
      { t: 'Ir al estero a tomar una muestra y fotos antes de avisar', fx: { sab: 10 }, set: ['muestra0'], ficha: 'estaciones' },
      { t: 'Avisar solo al CESFAM para que esté atento', fx: { per: 3, coo: 3 } },
      { t: 'Esperar el aviso oficial para no alarmar', fx: { con: -5, ani: -5 }, set: ['espera0'], ficha: 'respaldo' },
      { nivel: 'terreno', t: 'Recorrer los canales de madrugada y avisar en persona a cada regante y criancero', fx: { ani: 8, con: 8, per: 3, coo: -3 }, set: ['aviso_temprano', 'cercania'] },
      { nivel: 'fisc', t: 'Fiscalizar la faena esa misma mañana y levantar un acta', fx: { sab: 12, coo: 5, con: 3 }, set: ['fiscalizacion'] },
      { nivel: 'reg', t: 'Activar la alerta del sistema regional de salud y convocar a los servicios, aunque falten datos', fx: { coo: 12, per: 5, con: -5 }, set: ['aviso_temprano', 'alerta_reg'] },
      { nivel: 'nac', t: 'Citar a la empresa al ministerio y exigirle un reporte técnico en 24 horas', fx: { coo: 8, sab: 5, con: -3 }, set: ['citacion'] }
    ] },

  { id: 'n1', fase: 1, date: 'Jueves 26 de noviembre', place: 'municipio', vista: 'mapa', real: ['r1'],
    lines: [
      { w: 'tom', x: 'Aguas abajo hay canales que salen del Mapocho y nadie los está mirando. Ahí beben animales y se riegan huertas.' },
      { w: 'val', x: 'En el CESFAM todavía nadie pregunta. Pero si esto sigue, van a llegar.' },
      { w: 'tu', x: 'Somos tres. No alcanzamos a hacer todo esta semana.' }
    ],
    ask: '¿Por dónde parte el equipo?',
    opts: [
      { t: 'Muestrear el agua de los canales y abrevaderos aguas abajo', fx: { sab: 15 }, set: ['muestreo'], ficha: 'mnNormas' },
      { t: 'Hacer un catastro de los predios y animales que beben de canales del Mapocho', fx: { ani: 5, sab: 10 }, set: ['catastro'] },
      { t: 'Acordar con el CESFAM y la Seremi cómo se van a avisar los casos', fx: { coo: 15 }, set: ['protocolo'] },
      { t: 'Esperar información oficial antes de actuar', fx: { con: -5 }, set: ['espera'] },
      { nivel: 'terreno', t: 'Reunir a los vecinos en la sede para contar lo que se sabe y lo que no', fx: { con: 12, coo: 3 }, set: ['reunion', 'cercania'] },
      { nivel: 'fisc', t: 'Ordenar a la empresa medidas urgentes y reportes diarios de caudal y calidad del agua', fx: { eco: 8, sab: 8, con: 3 }, set: ['medidas_urg'] },
      { nivel: 'reg', t: 'Instalar una mesa regional con Salud, SAG, municipio y la empresa de agua potable', fx: { coo: 15, con: 3 }, set: ['mesa'] },
      { nivel: 'nac', t: 'Pedir un informe nacional a la SMA y a Sernageomin y destinar fondos al monitoreo', fx: { sab: 10, coo: 5, eco: 3 }, set: ['vigilancia', 'fondos'] }
    ] },

  { id: 'n2', fase: 1, date: 'Jueves 3 de diciembre', place: 'predio', vista: 'escena', real: ['rAgua', 'rManiobra'],
    entry: st => has(st, 'catastro') ? {} : { ani: -10 }, entryCd: 'Sin catastro, el caso llega tres días tarde: animales −10',
    lines: [
      { w: 'narr', x: 'Don Efraín estaba en tu catastro y te llamó apenas vio algo raro.', if: st => has(st, 'catastro') },
      { w: 'narr', x: 'Don Efraín llamó al CESFAM, y la doctora te pasó el caso tres días después.', if: st => !has(st, 'catastro') },
      { w: 'efr', x: 'Dos cabras tienen diarrea con sangre y una amaneció muerta. Toman agua del canal, como siempre.' },
      { w: 'tom', x: 'El agua del canal está color óxido.', if: st => !has(st, 'muestreo') },
      { w: 'tom', x: 'Las muestras de la semana pasada ya salieron: este canal es de los peores.', if: st => has(st, 'muestreo') },
      { w: 'val', x: 'Antonia, la nieta, juega en esa orilla todas las tardes.' }
    ],
    ask: '¿Qué hace el equipo en el predio?',
    opts: [
      { t: 'Hacer la necropsia de la cabra muerta y tomar muestras de hígado, riñón, contenido ruminal, agua y suelo', fx: { sab: 20 }, set: ['necropsia'], ficha: 'muestras' },
      { t: 'Cerrar el acceso al canal y darle al rebaño agua de otra fuente', fx: { ani: 15, con: 5, per: 5 }, set: ['agua_alt'], ficha: 'arsenico' },
      { t: 'Tratar a las enfermas en el predio con fluidos y soporte, sin tomar muestras', fx: { ani: 5 }, set: ['tratar'] },
      { t: 'Notificar al SAG y dejar el caso en sus manos', fx: { coo: 10, ani: -5 }, set: ['notif_sag'] }
    ] },

  { id: 'n3', fase: 2, date: 'Miércoles 9 de diciembre', place: 'municipio', vista: 'mapa', real: ['r2', 'r241', 'rDen', 'rDebate'],
    lines: [
      { w: 'tom', x: 'La SMA informó descarga cero. El agua mejora, pero todavía no cumple la norma.' },
      { w: 'val', x: 'La gente quiere volver a la normalidad. Y nosotros llevamos dos semanas sin parar.' }
    ],
    ask: '¿Qué hace el equipo con esta calma?',
    opts: [
      { t: 'Mantener una vigilancia semanal de agua, animales y personas', fx: { sab: 10, con: 5 }, set: ['vigilancia'] },
      { t: 'Bajar la guardia, porque el riesgo cayó', fx: { sab: -5 }, set: ['guardia_baja'] },
      { t: 'Formar una mesa Una Salud comunal con el CESFAM, el municipio, el SAG, las juntas de vecinos y los crianceros', fx: { coo: 20, con: 5 }, set: ['mesa'] },
      { t: 'Hacer una reunión abierta en la sede vecinal para explicar qué se sabe y qué no', fx: { con: 15, per: 5 }, set: ['reunion'] }
    ] },

  { id: 'n4', fase: 2, date: 'Lunes 14 de diciembre', place: 'lecheria', vista: 'pixel',
    lines: [
      { w: 'mar', x: 'Mis vacas toman del mismo canal. Vendo leche y quesillo en la feria del sábado. Si paro, no pago la cuenta del mes.' },
      { w: 'tu', x: 'El laboratorio informó arsénico y cobre elevados en el hígado de la cabra de don Efraín.', if: st => has(st, 'necropsia') },
      { w: 'narr', x: 'Este resultado es inventado para el juego.', if: st => has(st, 'necropsia') },
      { w: 'tu', x: 'No tenemos ningún dato de lo que pasa en la leche.', if: st => !has(st, 'necropsia') },
      { w: 'val', x: 'Si hay metales en la leche, el quesillo llega a muchas mesas.' }
    ],
    ask: '¿Qué recomienda el equipo sobre la leche de Marcelo?',
    opts: [
      { t: 'Suspender la venta hasta medir metales en la leche', fx: { per: 10, con: -10, sab: 5 }, set: ['leche_susp'], ficha: 'cadena' },
      { t: 'Tomar muestras de leche y agua, y seguir vendiendo mientras tanto', fx: { sab: 10, per: -5 }, set: ['leche_muestra'] },
      { t: 'Cambiar el agua de las vacas y no tocar la venta', fx: { ani: 10, per: -5 }, set: ['agua_vacas'] },
      { t: 'Derivarlo a la autoridad sanitaria, porque no es tema del equipo', fx: st => has(st, 'mesa') ? { coo: 5 } : { con: -5, per: -10 }, fxd: 'Con mesa: coordinación +5. Sin mesa: confianza −5, personas −10' }
    ] },

  { id: 'n4b', fase: 2, date: 'Miércoles 16 de diciembre', place: 'lecheria', vista: 'pixel', real: ['rRacion'],
    lines: [
      { w: 'mar', x: 'Tengo 200 fardos de alfalfa regada con el canal. Es el pasto de todo el invierno.' },
      { w: 'tom', x: 'Si el agua traía metales, también quedaron en el suelo del potrero. Eso no se va con la próxima lluvia.' },
      { w: 'val', x: 'Y si las vacas se comen eso, ¿cuánto llega a la leche y a la carne?' }
    ],
    ask: '¿Qué hace el equipo con el forraje de Marcelo?',
    opts: [
      { t: 'Muestrear el forraje y el suelo del potrero antes de usarlo', fx: { sab: 10, ani: 5 }, set: ['muestreo_forraje'], ficha: 'agua' },
      { t: 'Recomendar no usar ese forraje y buscar ayuda para comprar otro', fx: { ani: 10, per: 5, con: -5 }, set: ['forraje_cambio'] },
      { t: 'Usarlo igual, porque hoy no hay cómo comprar otro', fx: { ani: -10, per: -5 }, set: ['forraje_igual'] },
      { t: 'Inscribir a Marcelo en un registro de productores afectados', fx: st => has(st, 'mesa') ? { coo: 10, con: 5 } : { coo: 5 }, fxd: 'Con mesa: coordinación +10, confianza +5. Sin mesa: coordinación +5', set: ['registro_prod'] }
    ] },

  { id: 'n5b', fase: 3, date: 'Viernes 18 de diciembre', place: 'municipio', vista: 'escena', real: ['rLeg'], setOnEntry: ['pdi_pidio'],
    lines: [
      { w: 'det', x: 'Supimos que ustedes tienen muestras de animales y de agua aguas abajo. Las necesitamos para la investigación.', if: st => has(st, 'necropsia') || has(st, 'muestreo') || has(st, 'muestreo_forraje') },
      { w: 'det', x: 'Estamos preguntando si alguien registró animales afectados aguas abajo. Por ahora nadie tiene muestras.', if: st => !(has(st, 'necropsia') || has(st, 'muestreo') || has(st, 'muestreo_forraje')) },
      { w: 'narr', x: 'El detective es un personaje inventado.' },
      { w: 'val', x: 'Lo que hagamos con esas muestras puede pesar en un juicio. O no pesar nada.' }
    ],
    ask: '¿Qué hace el equipo con la PDI?',
    opts: [
      { t: 'Entregar lo que hay, con cadena de custodia y un informe técnico', fx: st => (has(st, 'necropsia') || has(st, 'muestreo') || has(st, 'muestreo_forraje')) ? { sab: 10, coo: 10, con: 5 } : { coo: 5 }, fxd: 'Si tienen muestras: datos +10, coordinación +10, confianza +5. Si no: coordinación +5', set: ['custodia'] },
      { t: 'Publicar primero los resultados en redes para que la comunidad sepa', fx: { con: 5, sab: -5 }, set: ['muestras_redes'] },
      { t: 'No entregar nada, para que el equipo no quede metido en un juicio', fx: { coo: -10 }, set: ['sin_entrega'] },
      { t: 'Tomar muestras nuevas aguas abajo junto a la PDI', fx: { sab: 15, coo: 10, ani: -5 }, set: ['custodia'] }
    ] },

  { id: 'n5', fase: 3, date: 'Sábado 19 de diciembre', place: 'predio', vista: 'mapa', real: ['r3'],
    entry: st => has(st, 'agua_alt') ? {} : { ani: -10 }, entryCd: 'Si el rebaño sigue bebiendo del canal: animales −10',
    lines: [
      { w: 'val', x: 'La Seremi declaró alerta sanitaria. Cerraron las bocatomas de riego del Mapocho.' },
      { w: 'efr', x: 'Sin canal no tengo agua para las cabras. El pozo de la casa apenas da para nosotros.', if: st => !has(st, 'agua_alt') },
      { w: 'efr', x: 'Menos mal que armamos el estanque. Pero se me acaba en tres días.', if: st => has(st, 'agua_alt') }
    ],
    ask: '¿Cómo asegura el equipo agua para los animales?',
    opts: [
      { t: 'Pedir al municipio un camión aljibe para los animales', fx: st => (has(st, 'mesa') || has(st, 'protocolo')) ? { ani: 15, coo: 5 } : { ani: 5 }, fxd: 'Con mesa o protocolo, llega a tiempo: animales +15. Si no, llega tarde: animales +5', set: ['aljibe'] },
      { t: 'Organizar a los crianceros para compartir un pozo profundo', fx: { ani: 10, con: 10 }, set: ['pozo'] },
      { t: 'Recomendar a don Efraín vender o trasladar parte del rebaño', fx: { ani: -10, con: -10 }, set: ['venta_rebano'] },
      { t: 'Dejar que cada criancero lo resuelva por su cuenta', fx: { ani: -15, con: -10 }, set: ['abandono'] },
      { nivel: 'terreno', t: 'Avisar canal por canal, a regantes y en abrevaderos, antes de que llegue la mancha', fx: { ani: 10, per: 3, con: 5 }, set: ['aviso_canales', 'cercania'] },
      { nivel: 'fisc', t: 'Pedir al Tribunal Ambiental que paralice la faena', fx: { eco: 10, coo: 3, con: 3 }, set: ['paralizar'] },
      { nivel: 'reg', t: 'Declarar alerta sanitaria y cerrar las bocatomas de inmediato', fx: { per: 10, ani: 8, con: -3 }, set: ['alerta_reg', 'bocatomas'] },
      { nivel: 'nac', t: 'Decretar emergencia agrícola y movilizar camiones aljibe para personas y animales', fx: { ani: 8, per: 5, coo: 5, con: 3 }, set: ['emergencia'] },
      { mesa: 'mesa_agua', t: 'Activar el plan que acordó la mesa: aviso inmediato a regantes, APR y crianceros, y agua para los animales en 24 horas', fx: { per: 8, ani: 12, coo: 5, con: 5 }, set: ['aviso_canales', 'agua_alt'] }
    ] },

  { id: 'n6', fase: 3, date: 'Domingo 20 de diciembre', place: 'feria', vista: 'escena', real: ['r4'],
    lines: [
      { w: 'ros', x: 'Yo riego con agua de pozo, no del río. Pero hoy no he vendido ni una lechuga.' },
      { w: 'tom', x: 'Nadie ha medido los pozos de la zona. No sabemos si están bien.' }
    ],
    ask: '¿Qué hace el equipo en la feria?',
    opts: [
      { t: 'Quedarse con la Dra. Rojas para explicar qué se sabe y qué no', fx: st => has(st, 'reunion') ? { con: 20 } : { con: 15 }, fxd: 'Si ya hicieron la reunión vecinal, la gente los conoce: confianza +20. Si no: +15', ficha: 'mnHumano' },
      { t: 'Pedir a la Seremi que muestree hortalizas y pozos de la zona', fx: { sab: 15, per: 5 }, set: ['muestreo_hort'], ficha: 'metales' },
      { t: 'Recomendar no comer hortalizas de la zona hasta tener datos', fx: { per: 5, con: -15 }, set: ['alarma'] },
      { t: 'No opinar, porque no es un tema veterinario', fx: { con: -10 } }
    ] },

  { id: 'n7', fase: 3, date: 'Lunes 21 de diciembre', place: 'clinica', vista: 'pixel', real: ['rPol', 'rCDE', 'rProto30'],
    lines: [
      { w: 'car', x: 'Toby se tiró al río en el paseo de la mañana. Está decaído y vomitó dos veces.' },
      { w: 'tu', x: 'Toby es el primer perro que llega por el río. Probablemente no será el último.' }
    ],
    ask: '¿Qué hace el equipo con el caso de Toby?',
    opts: [
      { t: 'Atenderlo, bañarlo y publicar una guía para dueños de mascotas', fx: { ani: 10, con: 10 }, set: ['guia_mascotas'], ficha: 'mascotas' },
      { t: 'Atenderlo y registrar el caso en la vigilancia', fx: st => (has(st, 'vigilancia') || has(st, 'mesa')) ? { ani: 5, sab: 15 } : { ani: 5, sab: 5 }, fxd: 'Con vigilancia o mesa: datos +15. Si no: datos +5' },
      { t: 'Atenderlo sin decir nada, para no alarmar', fx: { ani: 5, con: -5 } }
    ] },

  { id: 'n7c', fase: 3, date: 'Martes 22 de diciembre', place: 'lecheria', vista: 'pixel', real: ['rAgro', 'rCampos', 'rEnero'],
    lines: [
      { w: 'her', x: 'Tengo 10 hectáreas de cebolla y desde el sábado no les llega agua. Si no riego esta semana, pierdo diez meses de trabajo.' },
      { w: 'her', x: 'Mi vecina tiene lechugas y acelgas. Esas se secan mucho antes que mis cebollas.' },
      { w: 'narr', x: 'Hernán es un personaje inventado.' },
      { w: 'tom', x: 'Si reabren el riego antes de medir, el metal se queda en el suelo. Si no lo reabren, se pierde la cosecha.' },
      { w: 'val', x: 'La empresa dice que la descarga paró anoche a las 23:51. La SMA dice que esta mañana todavía salían 10 litros por segundo, y tiene fotos. ¿A quién le creemos para abrir las compuertas?' },
      { w: 'narr', x: 'Hecho real: el ministro de Agricultura espera reabrir las 19 bocatomas el 23 de diciembre, pero la decisión le corresponde a Salud.' }
    ],
    ask: '¿Qué propone el equipo sobre el riego?',
    opts: [
      { t: 'Pedir pozos de emergencia y riego temporal con agua analizada', fx: st => (has(st, 'mesa') || has(st, 'registro_prod')) ? { con: 10, per: 5, coo: 5 } : { con: 5, per: 5 }, fxd: 'Con mesa o registro de productores, se gestiona rápido: confianza +10, personas +5, coordinación +5. Si no: confianza +5, personas +5', set: ['pozos_riego'] },
      { t: 'Muestrear suelo y cultivos antes de reabrir el riego', fx: { sab: 10, per: 5, con: -5 }, set: ['muestreo_suelo'], ficha: 'sedimentos' },
      { t: 'Recomendar reabrir ya el riego del Mapocho para salvar la cosecha', fx: { con: 5, per: -10, eco: -5 }, set: ['riego_ya'], ficha: 'metales' },
      { t: 'Apoyar la demanda colectiva de los agricultores', fx: { con: 10, coo: -5 }, set: ['demanda_agri'] },
      { nivel: 'terreno', t: 'Tomar muestras propias en los canales antes de abrir y compartirlas con los regantes', fx: { sab: 10, con: 8, ani: 3 }, set: ['muestras_canal', 'cercania'] },
      { nivel: 'fisc', t: 'Exigir una medición independiente del cese antes de cualquier reapertura', fx: { sab: 8, eco: 5, con: 3 }, set: ['cese_verificado'] },
      { nivel: 'reg', t: 'Reabrir las bocatomas por tramos, solo donde las muestras lo permiten', fx: { ani: 5, per: 3, con: 5, coo: 5 }, set: ['reapertura_tramos'] },
      { nivel: 'nac', t: 'Financiar riego de emergencia y un apoyo a productores mientras se mide', fx: { con: 8, coo: 3, eco: 3 }, set: ['apoyo_prod'] },
      { mesa: 'mesa_datos', t: 'Hacer el muestreo conjunto de leche, forraje y agua que propuso la mesa, con un laboratorio acreditado y forraje de reemplazo pagado por el municipio', fx: { ani: 12, sab: 12, con: 5 }, set: ['muestreo_forraje', 'leche_muestra'] }
    ] },

  { id: 'n7b', fase: 3, date: 'Martes 22 de diciembre', place: 'humedal', vista: 'escena', real: ['rParal', 'rProt', 'rCEO', 'rGolf', 'rHumedal', 'rBagre', 'rCosta', 'rSernapesca'],
    lines: [
      { w: 'tom', x: 'En el humedal de la ribera hay peces flotando y dos garzas muertas en la orilla.' },
      { w: 'narr', x: 'El humedal es inventado. Las muertes en el Club de Golf Los Leones son reales.' },
      { w: 'val', x: 'Los niños del sector vienen a mirar. Uno ya tomó un pez con la mano.' }
    ],
    ask: '¿Qué hace el equipo con la fauna muerta?',
    opts: [
      { t: 'Cercar la orilla, avisar al SAG y recoger los animales con protección para necropsia', fx: { eco: 10, sab: 10, per: 5 }, set: ['fauna_sag'], ficha: 'mascotas' },
      { t: 'Muestrear agua y sedimento del humedal para seguirlo por meses', fx: { eco: 10, sab: 10 }, set: ['sedimentos'], ficha: 'sedimentos' },
      { t: 'Pedir a los vecinos que se alejen, sin hacer nada más', fx: { per: 5, eco: -5 } },
      { t: 'No intervenir, porque la fauna silvestre no es tarea del equipo', fx: { eco: -10, con: -5 } }
    ] },

  { id: 'n7d', fase: 4, date: 'Jueves 24 de diciembre', place: 'humedal', vista: 'mapa', hipotetico: true, real: ['rClaus', 'rClaus24', 'rImput', 'rQuerella', 'rCDE30', 'rParques', 'rReyes', 'rMallarauco', 'rLechuga', 'rCautelares', 'r16', 'rOnu', 'rCompensa', 'rConsejo', 'rMonit', 'rLondres', 'rBot'],
    lines: [
      { w: 'narr', x: 'Escenario hipotético: la mina está paralizada, pero el deshielo sigue entrando al botadero. El cerro sigue goteando.' },
      { w: 'tom', x: 'Parar la extracción no para el agua. Lo que entra al cerro tiene que salir por algún lado.' },
      { w: 'val', x: 'Y aunque baje la acidez, el manganeso no se va tan fácil.' },
      { w: 'narr', x: 'Hecho real: el Tribunal Ambiental dejó fuera de la paralización el control de la emergencia, el monitoreo y la seguridad. Por eso, el bombeo y la neutralización siguen. Anglo American sostiene que los drenajes y el deshielo no se detienen con la paralización. La SMA pidió parar para que los recursos vayan a la emergencia. Según la SMA, para enviar las soluciones al tranque Las Tórtolas se necesita el sistema de transporte de pulpas de producción. Organizaciones ambientales advierten por los pozos y acuíferos cercanos al tranque.' }
    ],
    ask: '¿Qué medida pide primero el equipo para el botadero?',
    opts: [
      { t: 'Destapar el desvío de agua limpia de Los Machos para que menos agua toque la roca', fx: { eco: 8, coo: 3 }, set: ['desvio'], ficha: 'botadero' },
      { t: 'Exigir una segunda barrera de contención bajo el muro Cut Off', fx: { eco: 5, coo: 5, con: 3 }, set: ['barrera'], ficha: 'catodos' },
      { t: 'Suspender el riego con ácido del botadero mientras dure el deshielo', fx: { eco: 10, con: 3 }, set: ['sin_acido'], ficha: 'acido' },
      { t: 'Mandar las soluciones al tranque Las Tórtolas y dar el problema por contenido', fx: { eco: -3, per: -3, con: -3 }, fxd: 'Ambiente −3, personas −3, confianza −3: el problema cambia de lugar, hacia los pozos y acuíferos cercanos al tranque', set: ['tortolas'], ficha: 'tortolas' },
      { t: 'Echar cal al río aguas abajo para subir el pH', fx: { eco: -5, con: 5, sab: 3 }, fxd: 'Ambiente −5: precipitan el cobre, el hierro y el aluminio, pero quedan lodos con metales en el lecho y el manganeso sigue en el agua. Confianza +5. Datos +3', set: ['cal_rio'], ficha: 'acido' },
      { nivel: 'terreno', t: 'Armar una red de alerta comunitaria en la que vecinos y crianceros reporten color, olor o animales enfermos', fx: { sab: 8, con: 8 }, set: ['comunitario', 'cercania'] },
      { nivel: 'fisc', t: 'Ordenar la segunda barrera y suspender el riego con ácido como medida provisional', fx: { eco: 12, coo: 3, con: -3 }, set: ['barrera', 'sin_acido'] },
      { nivel: 'reg', t: 'Convocar a Sernageomin, la SMA y la DGA a un plan de deshielo con plazos', fx: { coo: 12, eco: 5 }, set: ['manejo_aguas'] },
      { nivel: 'nac', t: 'Exigir a la empresa un plan de manejo de aguas como condición para reabrir', fx: { eco: 10, coo: 5, con: 3 }, set: ['manejo_aguas', 'garantias'] },
      { mesa: 'mesa_empresa', t: 'Llevar la propuesta de la mesa: monitoreo independiente del botadero y del estero, con vecinos presentes en cada muestreo', fx: { sab: 12, con: 10, eco: 3 }, set: ['seguimiento'] }
    ] },

  { id: 'n8a', fase: 4, date: 'Lunes 28 de diciembre', place: 'feria', vista: 'escena', hipotetico: true, real: ['rSabian', 'rMn25', 'rRenueva', 'r4de16', 'rMaipoEst', 'rBocaRe', 'rMuestreo2', 'rLechugaSigue', 'rDeshielo25', 'rParal15', 'rMn27', 'rPiscinas27', 'rCompEq', 'rMarcha27'],
    lines: [
      { w: 'narr', x: 'Desde aquí el juego es un escenario hipotético: nadie sabe todavía cómo sigue la historia real.' },
      { w: 'ros', x: 'En la tele unos dicen que fue la nieve, otros que fue la empresa. Ustedes, ¿qué dicen que falló?' },
      { w: 'tom', x: 'Hubo una falla eléctrica en las bombas, un año de nieve fuera de lo normal y una planta de neutralización que falló. Lo que todavía no sabemos es por qué no alcanzaron las previsiones.' }
    ],
    ask: '¿Cómo explica el equipo lo que falló?',
    opts: [
      { t: 'Explicarlo con lo publicado: la falla eléctrica, el deshielo, la planta de neutralización y lo que aún se investiga', fx: { con: 10, sab: 5 }, set: ['causas_ok'] },
      { t: 'Decir que fue el clima: un año de nieve histórica que nadie podía prever', fx: { con: -10 }, set: ['causa_clima'] },
      { t: 'Decir que fue solo negligencia de la empresa', fx: { con: 5, coo: -10 }, set: ['causa_empresa'] },
      { t: 'No hablar de causas, porque no es tema del equipo', fx: { con: -5 } }
    ] },

  { id: 'n8e', fase: 4, date: 'Martes 29 de diciembre', place: 'municipio', vista: 'escena', hipotetico: true, real: ['rEco'],
    lines: [
      { w: 'narr', x: 'El 29 de diciembre vencen los 10 días de paralización que autorizó el Tribunal Ambiental. Desde aquí el escenario es hipotético: se discute si la faena vuelve a operar o si se extiende la paralización.' },
      { w: 'jor', x: 'Si la mina sigue parada, a los contratistas nos mandan para la casa. Mi familia también tiene que comer.' },
      { w: 'val', x: 'Perder el trabajo también enferma. Pero otra descarga en pleno deshielo puede ser peor que la primera.' }
    ],
    ask: '¿Qué postura lleva el equipo a la mesa comunal sobre la reapertura?',
    opts: [
      { t: 'Reabrir solo con garantías técnicas verificables y monitoreo independiente aguas abajo', fx: { con: 5, coo: 10, eco: 5 }, set: ['garantias'] },
      { t: 'Mantener la paralización hasta reparar todo, aunque cueste empleos', fx: { eco: 10, con: -5, per: -5 }, set: ['paralizar'] },
      { t: 'Reabrir ya, porque el empleo y la economía también son salud', fx: { eco: -10, per: 5, con: -5 }, set: ['reabrir'] },
      { t: 'Pedir que la paralización se extienda, pero exigiendo que siga el manejo de aguas', fx: { eco: 8, con: 5, per: -3 }, set: ['paralizar', 'manejo_aguas'] },
      { t: 'No opinar, porque es una decisión de las autoridades', fx: { coo: -5 } },
      { nivel: 'terreno', t: 'Llevar a la mesa los testimonios de crianceros, trabajadores y regantes', fx: { con: 10, coo: 3 }, set: ['testimonios'] },
      { nivel: 'fisc', t: 'Condicionar la reapertura a cumplir cada medida, con fiscalización en terreno', fx: { eco: 8, con: 5 }, set: ['garantias', 'manejo_aguas'] },
      { nivel: 'reg', t: 'Pedir que la paralización se extienda hasta medir agua limpia en tres puntos del río', fx: { eco: 8, per: 3, con: 3, coo: -3 }, set: ['paralizar', 'manejo_aguas'] },
      { nivel: 'nac', t: 'Anunciar la reapertura con plan de empleo, fondo de reparación y monitoreo independiente', fx: { eco: 3, con: 5, per: 3, coo: 5 }, set: ['garantias', 'reparacion'] },
      { mesa: 'mesa_comunidad', t: 'Proponer lo que acordó la mesa: reapertura por tramos, con metas de calidad del agua y vigilancia Una Salud en cada tramo', fx: { coo: 10, eco: 5, con: 8 }, set: ['reapertura_tramos', 'vig_perm'] }
    ] },

  { id: 'n8', fase: 4, date: 'Martes 29 de diciembre', place: 'municipio', vista: 'mapa', hipotetico: true,
    lines: [
      { w: 'narr', x: 'Escenario hipotético: termina la paralización de 10 días.' },
      { w: 'tom', x: 'Si la mina vuelve a operar, lo que dejemos instalado es lo único que va a quedar.' }
    ],
    ask: '¿Qué deja instalado el equipo?',
    opts: [
      { t: 'Dejar una vigilancia permanente de agua, suelos, animales y personas', fx: st => has(st, 'mesa') ? { sab: 10, eco: 10, con: 5 } : { sab: 5, coo: 5 }, fxd: 'Con mesa, se sostiene: datos +10, río +10, confianza +5. Sin mesa: datos +5, coordinación +5', set: ['vig_perm'] },
      { t: 'Armar un plan de recuperación: reponer el rebaño, limpiar abrevaderos y medir suelos', fx: { ani: 15, eco: 5 } },
      { t: 'Acompañar a la comunidad a presentar sus antecedentes a la autoridad', fx: { con: 15, coo: -5 } },
      { t: 'Cerrar el caso y volver al trabajo habitual', fx: { sab: -10, con: -10 } }
    ] },

  { id: 'n8b', fase: 4, date: 'Jueves 31 de diciembre', place: 'municipio', vista: 'mapa', hipotetico: true,
    entry: () => ({ per: -5, ani: -5 }), entryCd: 'El calor golpea a todos: personas −5, animales −5',
    lines: [
      { w: 'narr', x: 'Escenario hipotético: una ola de calor coincide con el peak de consumo de agua del año. El municipio anuncia cortes programados en el oriente.' },
      { w: 'val', x: 'Los adultos mayores que viven solos y los postrados son los primeros en deshidratarse.' },
      { w: 'efr', x: 'Con este calor las cabras toman el doble de agua.' }
    ],
    ask: '¿A quién prioriza el equipo con el agua que hay?',
    opts: [
      { t: 'Priorizar a las personas: ubicar con el CESFAM a adultos mayores y postrados, y llevarles agua', fx: st => (has(st, 'protocolo') || has(st, 'mesa')) ? { per: 20, ani: -5 } : { per: 10, ani: -5 }, fxd: 'Con protocolo o mesa, ya saben dónde están: personas +20. Si no: personas +10. Animales −5' },
      { t: 'Priorizar a los animales: más aljibes para los abrevaderos', fx: { ani: 15, per: -5 } },
      { t: 'Repartir parejo entre personas y animales, con turnos', fx: { per: 5, ani: 5, coo: 5 } },
      { t: 'Pedir a cada familia que acopie agua por su cuenta', fx: { con: -10, per: -5 }, set: ['acopio'] }
    ] },

  { id: 'n9', fase: 4, date: 'Enero de 2027', place: 'municipio', vista: 'escena', hipotetico: true,
    lines: [
      { w: 'narr', x: 'Escenario hipotético: una comisión investigadora de la Cámara cita al equipo.' },
      { w: 'dip', x: 'Queremos saber qué vieron ustedes en terreno y por qué la respuesta tardó tanto.' },
      { w: 'tom', x: 'Si llevamos solo opiniones, nos van a escuchar cinco minutos.' }
    ],
    ask: '¿Qué lleva el equipo a la comisión?',
    opts: [
      { t: 'Llevar los datos de agua, animales y personas, con lo que se sabe y lo que no', fx: st => st.ind.sab >= 50 ? { con: 10, coo: 10 } : { con: 5 }, fxd: 'Con datos en 50 o más: confianza +10, coordinación +10. Si no: confianza +5' },
      { t: 'Llevar los casos de la comunidad: don Efraín, Marcelo, Rosa y los demás', fx: { con: 10, per: 5 } },
      { t: 'Llevar una propuesta de vigilancia Una Salud permanente en la cuenca, con veterinarios incluidos', fx: { coo: 15, eco: 5 }, set: ['propuesta'] },
      { t: 'No ir, porque el equipo prefiere no meterse en política', fx: { con: -10, coo: -5 } }
    ] },

  { id: 'n9b', fase: 4, date: 'Viernes 15 de enero de 2027', place: 'predio', vista: 'mapa', hipotetico: true,
    entry: st => has(st, 'paralizar') ? { eco: -5 } : (has(st, 'garantias') || has(st, 'vig_perm') || has(st, 'mesa')) ? { eco: -10 } : { eco: -15 }, entryCd: 'Si la faena siguió paralizada: río −5. Con garantías, vigilancia o mesa: río −10. Si no: río −15',
    lines: [
      { w: 'narr', x: 'Escenario hipotético: el deshielo llega a su máximo y la faena vuelve a tener exceso de agua.' },
      { w: 'tom', x: 'Si vuelve a desbordar de noche, ¿quién avisa aguas abajo antes de que el agua llegue a los canales?' }
    ],
    ask: '¿Qué prepara el equipo para el peak del deshielo?',
    opts: [
      { t: 'Armar una alerta temprana: medición de pH y un grupo de aviso con crianceros, municipio y CESFAM', fx: { sab: 10, ani: 10, per: 5 }, set: ['alerta'] },
      { t: 'Pedir a las autoridades que la faena no opere hasta que pase el peak', fx: { con: 5, coo: -5 } },
      { t: 'Guardar agua de reserva para personas y animales', fx: { per: 5, ani: 10 } },
      { t: 'No preparar nada nuevo: lo peor ya pasó', fx: { eco: -5 } }
    ] },

  { id: 'n9c', fase: 4, date: 'Sábado 30 de enero de 2027', place: 'humedal', vista: 'mapa', hipotetico: true, real: ['rMaipo'],
    lines: [
      { w: 'narr', x: 'Escenario hipotético: termina la temporada de deshielo.' },
      { w: 'tom', x: 'Lo que bajó en diciembre siguió su camino por el Maipo. Hay comunas río abajo que riegan con esa agua y nadie ha medido nada.' },
      { w: 'val', x: 'Y allá también hay huertas, animales y niños que se bañan en el río.' }
    ],
    ask: '¿Hasta dónde mira el equipo?',
    opts: [
      { t: 'Muestrear la confluencia con el Maipo y seguir aguas abajo hasta la desembocadura', fx: { sab: 10, eco: 10 }, set: ['aguas_abajo'] },
      { t: 'Compartir los datos con las comunas del Maipo para que ellas muestreen', fx: { coo: 10, eco: 5 }, set: ['aguas_abajo'] },
      { t: 'Quedarse en la propia comuna: lo de abajo es tarea de otros', fx: { eco: -10, coo: -5 } }
    ] },

  { id: 'n10', fase: 4, date: 'Junio de 2027', place: 'predio', vista: 'pixel', hipotetico: true,
    lines: [
      { w: 'narr', x: 'Escenario hipotético: seis meses después.' },
      { w: 'tom', x: 'Los metales no se degradan. Lo que quedó en el sedimento y en los potreros va a seguir ahí por años.' },
      { w: 'efr', x: 'Las cabras que me quedan ya toman del pozo. Pero el pasto de la orilla sigue ahí, y ellas lo buscan.', if: st => !has(st, 'efrain_hosp') },
      { w: 'ant', x: 'Mi abuelo ya no está, pero yo sigo viniendo al río.', if: st => has(st, 'efrain_hosp') }
    ],
    ask: '¿Qué hace el equipo con lo que quedó en suelos y sedimentos?',
    opts: [
      { t: 'Monitorear suelos, sedimentos y forraje durante varios años', fx: { eco: 15, sab: 10 }, set: ['seguimiento'], ficha: 'sedimentos' },
      { t: 'Reponer el rebaño y volver a la normalidad', fx: { ani: 10, eco: -5 } },
      { t: 'Enseñar a los crianceros a muestrear sus propios abrevaderos', fx: { con: 10, ani: 5, eco: 5 }, set: ['comunitario'] },
      { t: 'Dar por cerrada la crisis', fx: { eco: -10, sab: -10 } }
    ] }
];

/* Sucesos de la comunidad: se disparan solos según lo que hiciste o dejaste de hacer */
const EVENTS = [
  { id: 'e_antonia', after: 'n2', vista: 'escena', cd: 'Ni agua alternativa ni protocolo con el CESFAM',
    when: st => !has(st, 'agua_alt') && !has(st, 'protocolo'), fx: { per: -15, con: -5 }, set: ['antonia'],
    lines: [{ w: 'val', x: 'Antonia llegó al CESFAM con diarrea después de jugar en el canal. Nadie nos avisó hasta hoy.' }] },
  { id: 'e_antonia_aviso', after: 'n2', vista: 'escena', cd: 'Sin agua alternativa, pero con protocolo con el CESFAM',
    when: st => !has(st, 'agua_alt') && has(st, 'protocolo'), fx: { per: -5, sab: 5 }, set: ['antonia'],
    lines: [{ w: 'val', x: 'Antonia tuvo diarrea después de jugar en el canal. El CESFAM nos avisó el mismo día, como acordamos.' }] },
  { id: 'e_rumor', after: 'n4', vista: 'mapa', cd: 'Confianza bajo 45',
    when: st => st.ind.con < 45, fx: { con: -10, per: -5 }, set: ['rumor'],
    lines: [{ w: 'narr', x: 'Circula un audio que dice que el agua de la llave está envenenada. En los almacenes se acaba el agua embotellada.' }] },
  { id: 'e_aves', after: 'n4', vista: 'pixel', cd: 'Sin vigilancia ni mesa',
    when: st => !has(st, 'vigilancia') && !has(st, 'mesa'), fx: { per: -5, eco: -5 }, set: ['aves'], ficha: 'mascotas',
    lines: [{ w: 'narr', x: 'Un vecino encontró aves acuáticas muertas en la orilla y las llevó a su casa para enterrarlas. Nadie le dijo que no las tocara.' }] },
  { id: 'e_vacas', after: 'n4b', vista: 'pixel', cd: 'Marcelo usa el forraje regado con el canal y nadie suspendió la leche', ficha: 'cobre',
    when: st => has(st, 'forraje_igual') && !has(st, 'leche_susp'), fx: { ani: -10, per: -5 }, set: ['vacas'],
    lines: [{ w: 'mar', x: 'Una vaca amaneció con las mucosas amarillas y la orina oscura. Las otras dan menos leche.' }, { w: 'narr', x: 'Este cuadro es inventado para el juego.' }] },
  { id: 'e_miedo', after: 'n7b', vista: 'escena', cd: 'Confianza bajo 45',
    when: st => st.ind.con < 45, fx: { con: -5, per: -5 }, set: ['miedo'],
    lines: [{ w: 'ros', x: 'Ya nadie compra nada que venga del valle, ni siquiera lo que riego con pozo. No voy a volver a la feria.' }] },
  { id: 'e_colina', after: 'n7d', vista: 'pixel', cd: 'Si el equipo mandó las soluciones a Las Tórtolas',
    when: st => has(st, 'tortolas'), fx: { per: -5, ani: -8, con: -5 }, set: ['colina'],
    lines: [{ w: 'narr', x: 'Escenario hipotético: el ducto hacia Las Tórtolas se rompe camino a Colina. El comité de agua potable rural corta el suministro, hay que contar los animales y las siembras afectados, y llegan camiones aljibe. Algo parecido pasó de verdad en febrero de 2016, cuando una fuga en ese ducto llegó al río Colina.' }] },
  { id: 'e_rebalse', after: 'n9b', vista: 'mapa', cd: 'Regla del juego, infraestructura frágil: no hay alerta temprana ni medidas sobre el agua (desvío, barrera, suspender el ácido o manejo de aguas). Cerrar la mina no apaga el ácido',
    when: st => !has(st, 'alerta') && !['desvio', 'barrera', 'sin_acido', 'manejo_aguas'].some(f => has(st, f)), fx: { ani: -15, per: -5, eco: -10 }, set: ['rebalse'],
    lines: [{ w: 'narr', x: 'Escenario hipotético: una nueva descarga baja de noche y nadie avisa aguas abajo. Al amanecer, los rebaños de la ribera ya bebieron del canal.' }] },
  { id: 'e_marcha', after: 'n7b', vista: 'escena', cd: 'Confianza bajo 40',
    when: st => st.ind.con < 40, fx: { con: -5, coo: -5 }, set: ['marcha'],
    lines: [{ w: 'ros', x: 'Los vecinos van a marchar a la municipalidad. Algunos dicen que ustedes sabían y no avisaron.' }] },
  { id: 'e_marcha', after: 'n8a', vista: 'mapa', cd: 'Regla del juego: la confianza de la comunidad está baja cuando llega la marcha del 27 de diciembre',
    when: st => st.ind.con < 50, fx: { con: -5, coo: -2 }, set: ['marcha'],
    lines: [{ w: 'narr', x: 'La marcha del 27 de diciembre es real. Escenario hipotético: como la comunidad no confía en lo que informan las autoridades, muchos vecinos de la cuenca se suman y piden explicaciones también a tu equipo.' }] },
  { id: 'e_deshielo', after: 'n9', vista: 'mapa', cd: 'Regla del juego: llega el calor de enero y nadie mantuvo el muestreo diario de las bocatomas ni la revisión independiente de las medidas',
    when: st => !has(st, 'monitoreo2') && !has(st, 'verif_ind'), fx: { eco: -8, agr: -6, per: -4, con: -3 }, set: ['deshielo_derrame'],
    lines: [{ w: 'narr', x: 'Escenario hipotético: con el calor de enero, el deshielo crece, las piscinas se llenan y baja otra descarga. Las bocatomas siguen abiertas, y nadie la detecta hasta que el agua ya está en los canales.' }] },
  { id: 'e_parcial', after: 'n8b', vista: 'mapa', cd: 'Nadie exigió verificar las medidas con un equipo independiente',
    when: st => !has(st, 'verif_ind'), fx: { eco: -6, con: -5, coo: -3 }, set: ['parcial'],
    lines: [{ w: 'narr', x: 'Escenario hipotético: la empresa informa que cumplió las medidas, pero en terreno faltan barreras y una piscina sigue casi llena. Nadie lo había revisado por fuera.' }] },
  { id: 'e_efrain', after: 'n7', vista: 'escena', cd: 'Abandono de los crianceros, o guardia baja sin agua alternativa, pozo ni aljibe',
    when: st => has(st, 'abandono') || (has(st, 'guardia_baja') && !has(st, 'agua_alt') && !has(st, 'pozo') && !has(st, 'aljibe')), fx: { per: -25, con: -10 }, set: ['efrain_hosp'],
    lines: [{ w: 'val', x: 'Sin agua para él ni para las cabras, don Efraín tomó del canal. Lo hospitalizaron anoche, muy deshidratado.' }] }
];

/* Finales: se revisan en este orden. El colapso puede ocurrir antes de terminar */
const ENDINGS = [
  { id: 'orilla', tipo: 'triste', t: 'La orilla', cd: 'Don Efraín hospitalizado y personas en 30 o menos',
    when: st => has(st, 'efrain_hosp') && st.ind.per <= 30,
    x: 'Don Efraín murió en el hospital a fines de diciembre. Antonia se fue a vivir con su madre a la ciudad y el rebaño se vendió en una semana. En la sede vecinal todavía se preguntan qué faltó.' },
  { id: 'colapso', tipo: 'colapso', t: 'Se nos fue de las manos', cd: 'Dos o más indicadores en 20 o menos, entre personas, animales, confianza, datos, coordinación y economía local (se revisa después de cada decisión)',
    when: st => ['per', 'ani', 'con', 'sab', 'coo', 'agr'].filter(k => st.ind[k] <= 20).length >= 2,
    x: 'Cada problema sin resolver alimentó al siguiente. Cuando el equipo quiso ordenar la respuesta, ya nadie seguía sus recomendaciones y los casos llegaban sin aviso.' },
  { id: 'tarde', tipo: 'triste', t: 'Los datos llegaron tarde', cd: 'Datos 70 o más, con animales o personas en 35 o menos',
    when: st => st.ind.sab >= 70 && (st.ind.ani <= 35 || st.ind.per <= 35),
    x: 'El informe del equipo es de los mejores de la región. Pero, mientras se juntaban las pruebas, los animales y las personas siguieron expuestos.' },
  { id: 'rebano', tipo: 'triste', t: 'El rebaño que no fue', cd: 'Animales en 35 o menos',
    when: st => st.ind.ani <= 35,
    x: 'Los crianceros de la ribera perdieron o vendieron sus animales. Con ellos se fue una forma de vida del valle.' },
  { id: 'desconfianza', tipo: 'abierto', t: 'Nadie nos cree', cd: 'Confianza en 25 o menos',
    when: st => st.ind.con <= 25,
    x: 'El equipo tiene razón en casi todo, pero la comunidad dejó de escucharlo. La próxima alerta, real o falsa, va a correr más rápido que cualquier dato.' },
  { id: 'silencio', tipo: 'triste', t: 'Silencio en el río', cd: 'Río y fauna en 30 o menos, y nadie dejó vigilancia ni seguimiento del río',
    when: st => st.ind.eco <= 30 && !['vigilancia', 'mesa', 'vig_perm', 'seguimiento', 'sedimentos', 'aguas_abajo', 'alerta'].some(f => has(st, f)),
    x: 'Las personas y los animales salieron adelante. El río no: nadie quedó a cargo de vigilarlo y, cuando pasó la emergencia, también pasó el interés. Los metales siguen en el sedimento.' },
  { id: 'campo', tipo: 'triste', t: 'Un río sin campo', cd: 'Economía local en 25 o menos',
    x: 'El río empieza a recuperarse, pero muchos agricultores, feriantes y trabajadores de la cuenca no aguantaron meses sin riego ni ventas. Algunos predios se venden, la feria del barrio se achica y la gente joven se va. La emergencia sanitaria y ecológica también fue una emergencia económica, y esa parte quedó sin resolver.',
    when: st => st.ind.agr <= 25 },
  { id: 'mitad', tipo: 'abierto', t: 'Una salud a medias', cd: 'Animales 70 o más y personas 50 o menos, o al revés',
    when: st => (st.ind.ani >= 70 && st.ind.per <= 50) || (st.ind.per >= 70 && st.ind.ani <= 50),
    x: 'El equipo cuidó muy bien una parte del problema y descuidó la otra. En la cuenca, lo que le pasa a los animales y a las personas termina siendo lo mismo.' },
  { id: 'cuenca', tipo: 'feliz', t: 'La cuenca resiste', cd: 'Personas, animales y confianza en 55 o más, coordinación en 45 o más, economía local en 35 o más, y alguien sigue mirando el río',
    when: st => ['per', 'ani', 'con'].every(k => st.ind[k] >= 55) && st.ind.coo >= 45 && st.ind.agr >= 35 && ['vig_perm', 'seguimiento', 'sedimentos', 'comunitario', 'aguas_abajo', 'alerta'].some(f => has(st, f)),
    x: 'El río va a tardar años en recuperarse, pero la comuna aprendió a mirarlo junta. Si vuelve a pasar, el aviso de un criancero llegará el mismo día al médico/a del CESFAM, al municipio y al SAG.' },
  { id: 'sinpruebas', tipo: 'abierto', t: 'La causa sin los animales', cd: 'La PDI pidió muestras y el equipo no entregó ninguna con cadena de custodia',
    when: st => has(st, 'pdi_pidio') && !has(st, 'custodia'),
    x: 'La investigación penal y el proceso de la SMA siguen, pero sin pruebas de lo que pasó con los animales aguas abajo. Nadie podrá decir con datos cuánto le costó esto al valle.' },
  { id: 'abierto', tipo: 'abierto', t: 'Mañana sigue', cd: 'Ninguno de los anteriores',
    when: () => true,
    x: 'Hubo aciertos y hubo costos. Lo que no se resolvió en diciembre va a volver en otra forma.' }
];

/* ---------- motor ---------- */
function clamp(v) { return Math.max(0, Math.min(100, v)); }
function apply(st, fx) { for (const k in fx) st.ind[k] = clamp(st.ind[k] + fx[k]); }
/* Economía local (agricultores, comercio, turismo): regla del juego según lo que cada opción hace. */
const AGR_SET = { bocatomas: -6, paralizar: -3, clausura: -3, leche_susp: -5, venta_rebano: -6, sin_entrega: -4, reabrir: 6, riego_ya: 5, reapertura_tramos: 6, apoyo_prod: 5, registro_prod: 4, demanda_agri: 3, aljibe: 3, pozos_riego: 4, pozo: 3, agua_alt: 3, forraje_cambio: 3, muestreo_hort: 2, leche_muestra: 2, muestreo_forraje: 2, miedo: -4, rumor: -3 };
function agrDe(o) { return (o.set || []).reduce((a, f) => a + (AGR_SET[f] || 0), 0); }
function fxOf(o, st) { const b = typeof o.fx === 'function' ? o.fx(st) : (o.fx || {}); if (b.agr !== undefined) return b; const a = agrDe(o); return a ? { ...b, agr: a } : b; }
const NIVELES = { terreno: 'Terreno', fisc: 'Fiscalización', reg: 'Regional', nac: 'Nacional' };
const visibles = (n, st) => n.opts.map((o, i) => ({ o, i })).filter(x => (!x.o.nivel || x.o.nivel === st.nivel) && (!x.o.mesa || has(st, x.o.mesa)));
/* Dificultad: fácil = un cargo fijo; medio y difícil = el cargo rota por fase; difícil además tiene tiempo para decidir */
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
/* Dificultad «difícil»: si se acaba el tiempo, el equipo no decide */
const SIN_DECIDIR = { t: 'Se acabó el tiempo: el equipo no alcanzó a decidir', fx: { con: -5, coo: -5 }, set: ['sin_decidir'], tiempo: true };
function noDecidir(st) { return chooseOpt(st, SIN_DECIDIR); }

/* Primera sesión de la mesa Una Salud (decisión del juego, hipotética). Se decide una vez, al formarse la mesa. */
const MESA_DEC = {
  ask: 'Primera sesión de la mesa: ¿qué va a priorizar la mesa en su plan de trabajo?',
  opts: [
    { t: 'Agua primero: asegurar agua de bebida para personas y animales en los sectores sin riego', fx: { per: 5, ani: 8 }, set: ['mesa_agua'], abre: 'Más adelante podrás activar un plan de aviso y agua para animales (19 de diciembre).' },
    { t: 'Datos primero: un plan de muestreo conjunto de agua, suelo, forraje, leche y animales', fx: { sab: 10 }, set: ['mesa_datos'], abre: 'Más adelante podrás impulsar un muestreo conjunto de leche, forraje y agua (22 de diciembre).' },
    { t: 'La empresa primero: exigir monitoreo independiente y un plan de reparación con plazos', fx: { coo: 5, eco: 3 }, set: ['mesa_empresa'], abre: 'Más adelante podrás pedir un monitoreo independiente del botadero y del estero (24 de diciembre).' },
    { t: 'La comunidad primero: una sola vocería y acuerdos con vecinos y regantes antes de cada medida', fx: { con: 10 }, set: ['mesa_comunidad'], abre: 'Más adelante podrás proponer una reapertura por tramos acordada con la comunidad (29 de diciembre).' }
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

/* Ruta institucional: momentos en que el jugador asume un cargo alto, en orden cronológico.
   Los hechos citados son reales; la decisión y su efecto son del juego (hipotéticos). */
const INST = [
  { id: 'idet', after: 'n0', date: '25 de noviembre, mediodía', rol: 'Operador/a de la planta de agua potable', escena: 'aviso', real: ['rDetect', 'rProto30'],
    ask: 'Los sensores del agua cruda marcan una caída brusca del pH, y el río baja amarillo. Nadie te ha avisado de nada. ¿Qué haces?',
    opts: [
      { t: 'Cerrar la captación de inmediato y avisar a la jefatura, a la SISS y a la Seremi de Salud', fx: { per: 8, coo: 4, con: 2, agr: -1 }, set: ['aviso_temprano'] },
      { t: 'Repetir la medición antes de cerrar, para no cortar el agua por un error del sensor', fx: { per: -4, sab: 3 } },
      { t: 'Llamar a la minera para preguntar si pasó algo aguas arriba', fx: { sab: 2, coo: -2 } },
      { t: 'Cerrar la captación y guardar muestras rotuladas del agua cruda para un laboratorio externo', fx: { per: 7, sab: 6, con: 3 }, set: ['custodia_temprana'] }] },
  { id: 'i1', after: 'n0', date: '25 de noviembre, tarde', rol: 'Profesional de turno de la SMA', escena: 'aviso', real: ['r0'],
    ask: 'La empresa de agua potable ya cerró su captación y la minera recién confirma un rebalse que empezó de madrugada. ¿A quién avisas primero?',
    opts: [
      { t: 'Avisar de inmediato a la empresa de agua potable, a la DGA y a la Seremi de Salud, aunque falten datos', fx: { per: 6, eco: 3, coo: 5 }, set: ['aviso_temprano'] },
      { t: 'Avisar a tu jefatura y esperar el informe escrito de la empresa para no alarmar', fx: { per: -6, con: -4 } },
      { t: 'Avisar a todos los servicios y municipios de la cuenca, con un mensaje claro de qué se sabe y qué no', fx: { per: 5, coo: 8, con: 3 }, set: ['aviso_temprano'] },
      { t: 'Pedir a la minera que avise ella a la empresa de agua potable y a los regantes', fx: { per: -4, coo: -3 } }] },
  { id: 'i2', after: 'n2', date: '3 de diciembre', rol: 'Fiscalizador/a de la SMA en terreno', escena: 'terreno', real: ['r2'],
    ask: 'Llegas al estero San Francisco con tu equipo. ¿Cómo ordenas el muestreo?',
    opts: [
      { t: 'Muestrear desde el muro hasta El Monte, dos veces al día, con cadena de custodia', fx: { sab: 12, eco: 3, coo: 2 }, set: ['muestreo'] },
      { t: 'Muestrear solo en el punto de descarga', fx: { sab: 4 } },
      { t: 'Pedir a la empresa sus propios datos y revisarlos en la oficina', fx: { sab: 2, con: -5 } },
      { t: 'Sumar a la DGA, al SAG y a Salud para medir agua, sedimento, forraje y animales a la vez', fx: { sab: 10, coo: 6, ani: 3 }, set: ['muestreo'] }] },
  { id: 'ipdi', after: 'n5b', date: '18 de diciembre', rol: 'Fiscal de medio ambiente a cargo de la investigación', escena: 'terreno', real: ['rPDI'],
    ask: 'Ordenas la primera diligencia de la PDI en la faena. ¿Qué pides?',
    opts: [
      { t: 'Pedir muestras de agua con cadena de custodia en la faena y aguas abajo', fx: { sab: 8, eco: 2 }, set: ['custodia'] },
      { t: 'Incautar celulares, computadores y correos para reconstruir quién decidió qué', fx: { con: 6, coo: 2 } },
      { t: 'Pedir las dos cosas a la vez y entrevistar a trabajadores de la planta', fx: { sab: 8, con: 6, coo: 3 }, set: ['custodia'] },
      { t: 'Esperar el informe de la SMA antes de ir a la faena', fx: { con: -6, sab: -2 } }] },
  { id: 'i3', after: 'n5', date: '19 de diciembre', rol: 'Seremi de Salud de la Región Metropolitana', escena: 'sala', real: ['r3', 'rSalud'],
    ask: 'El río baja verde y llegan los primeros resultados. ¿Qué decides?',
    opts: [
      { t: 'Decretar alerta sanitaria y cerrar todas las bocatomas ahora', fx: { per: 8, eco: 2, con: 3, ani: -3, agr: -8 }, set: ['alerta', 'bocatomas'] },
      { t: 'Esperar los resultados del laboratorio antes de decretar nada', fx: { per: -8, con: -6 } },
      { t: 'Cerrar solo las bocatomas más cercanas a la descarga', fx: { per: 3, ani: 2, con: -2, agr: -3 } },
      { t: 'Decretar la alerta y publicar recomendaciones: no bañarse, no regar con agua del río, no dar agua de canal a los animales', fx: { per: 8, ani: 5, con: 6, agr: -8 }, set: ['alerta', 'bocatomas'] }] },
  { id: 'i4', after: 'n7', date: '21 de diciembre', rol: 'Delegado/a presidencial de la Región Metropolitana', escena: 'sala', real: ['rAlcaldes'],
    ask: 'Los alcaldes piden información diaria y un plan. ¿Cómo coordinas a los servicios?',
    opts: [
      { t: 'Armar un comité diario con Salud, SAG, SMA, Sernageomin, DGA, la empresa de agua potable, municipios y regantes, con un informe público cada tarde', fx: { coo: 12, con: 6 }, set: ['comite'] },
      { t: 'Hacer reuniones por separado con cada servicio', fx: { coo: 3 } },
      { t: 'Dejar que cada ministerio informe por su cuenta', fx: { coo: -6, con: -6 } },
      { t: 'Crear una plataforma pública con los datos de la DGA y de Salud, como pidieron los alcaldes', fx: { sab: 6, con: 8, coo: 4 }, set: ['datos_abiertos'] }] },
  { id: 'iplan', after: 'n7', date: '21 de diciembre', rol: 'Coordinador/a de muestreo del comité de emergencia', escena: 'terreno', real: ['rSalud', 'rOrrego'], tipo: 'plan',
    ask: 'Tienes tres equipos para esta semana. Arma el plan de muestreo: dónde, qué, quién y cada cuánto.' },
  { id: 'igore', after: 'n7c', date: '22 de diciembre', rol: 'Gobernador/a regional', escena: 'sala', real: ['rOrrego'],
    ask: 'Reúnes a 25 expertos, pero no tienes los datos del Gobierno central. ¿Qué priorizas?',
    opts: [
      { t: 'Construir con las universidades una línea base del río para medir el daño', fx: { sab: 8, eco: 3 } },
      { t: 'Exigir al Gobierno central que publique todas las mediciones', fx: { con: 6, sab: 3, coo: -2 } },
      { t: 'Financiar con fondos regionales mediciones aguas abajo en suelos, pozos y norias', fx: { sab: 8, per: 4, ani: 3 }, set: ['pozos_riego'] },
      { t: 'Pedir una auditoría independiente a la empresa sobre su resolución ambiental', fx: { coo: 4, con: 4, eco: 2 } }] },
  { id: 'imuni', after: 'n7c', date: '22 y 23 de diciembre', rol: 'Alcalde/sa de una comuna junto al río', escena: 'sala', real: ['rMuni', 'rParques'],
    ask: 'Tu comuna tiene parques y canales junto al río. ¿Qué haces primero?',
    opts: [
      { t: 'Cerrar las bajadas al río y los parques junto al cauce, con letreros y guardias', fx: { per: 6, ani: 3, con: 2, agr: -3 } },
      { t: 'Presentar una denuncia penal junto a otros municipios', fx: { con: 6, coo: 2 } },
      { t: 'Pedir al Gobierno fechas claras de cada medición y publicarlas para los vecinos', fx: { sab: 5, con: 7 } },
      { t: 'Organizar camiones aljibe para predios y animales mientras sigan cerradas las bocatomas', fx: { ani: 8, per: 3, coo: 3, agr: 5 }, set: ['aljibe'] }] },
  { id: 'i5', after: 'n7b', date: '22 de diciembre, en la noche', rol: 'Ministro/a de Minería', escena: 'mina', real: ['rMasCEO', 'rCaut'],
    ask: 'Te reúnes con el CEO de la empresa el día en que vence el plazo de Sernageomin. ¿Qué haces?',
    opts: [
      { t: 'Exigir las medidas pendientes y ordenar la clausura si no se cumplen', fx: { eco: 6, coo: 5, con: 5, per: 2, agr: -4 }, set: ['clausura'] },
      { t: 'Negociar primero un acuerdo de reparación para los agricultores', fx: { con: 6, eco: -3, agr: 10 } },
      { t: 'Dar más plazo para que la faena vuelva a producir', fx: { eco: -8, con: -8, agr: 4 } },
      { t: 'Clausurar y exigir además supervisión técnica independiente en la faena', fx: { eco: 8, sab: 4, con: 5, coo: -2, agr: -4 }, set: ['clausura', 'seguimiento'] }] },
  { id: 'i6', after: 'n7b', date: '23 de diciembre', rol: 'Ministro/a vocero/a de la emergencia', escena: 'prensaGob', lbl: ['Vocería de Gobierno', 'Conferencia de prensa'], real: ['rVoc'],
    ask: 'Conferencia de prensa: Salud y Agricultura dijeron cosas distintas sobre el riego. ¿Qué informas?',
    opts: [
      { t: 'Informar qué se sabe, qué no y cuándo habrá resultados, con los datos de cada punto de medición', fx: { con: 12, sab: 3 } },
      { t: 'Decir que todo está bajo control y que no hay ningún riesgo', fx: { con: -8, per: -3, agr: 3 } },
      { t: 'Decir que el único responsable es la empresa, sin entregar datos', fx: { con: -3, coo: -3 } },
      { t: 'Dar recomendaciones concretas con una sola vocería: no acercarse al río, no dar agua de canal a los animales, lavar las hortalizas', fx: { per: 6, ani: 6, con: 8, coo: 4 } }] },
  { id: 'isag', after: 'n7d', date: '23 y 24 de diciembre', rol: 'Director/a regional del SAG', escena: 'golf', lbl: ['SAG y PDI en la laguna del club de golf', 'Peritaje, necropsias y muestras'], real: ['rFauna', 'rZoo', 'rFaunaRiesgo', 'rCadena'],
    ask: 'Aparecen animales muertos en distintos puntos de la cuenca. ¿Qué ordenas?',
    opts: [
      { t: 'Ordenar necropsias y análisis toxicológicos de cada animal muerto, con la PDI y cadena de custodia', fx: { sab: 10, ani: 3 }, set: ['necropsia'] },
      { t: 'Vigilar los predios: muestrear forraje, agua de bebida y animales de crianceros', fx: { ani: 8, sab: 6 } },
      { t: 'Avisar a dueños de ganado y mascotas: no dar agua del río ni de canales', fx: { ani: 7, con: 4 } },
      { t: 'Seguir la cadena alimentaria: muestrear sedimento, insectos del fondo, peces y aves que comen peces, como las garzas', fx: { eco: 5, sab: 7, ani: 3 }, set: ['cadena'] },
      { t: 'Esperar a que aparezcan más casos antes de actuar', fx: { ani: -8, con: -5 } }] },
  { id: 'iboca', after: 'n7d', date: '24 de diciembre', rol: 'Seremi de Agricultura', escena: 'terreno', real: ['rMallarauco', 'rLechuga', 'rAgro'], hipotetico: true,
    ask: 'Escenario hipotético: llevas cuatro días con metales bajo la norma de riego, y los regantes llevan semanas sin agua. ¿Cómo reabres las bocatomas?',
    opts: [
      { t: 'Reabrir una bocatoma a la vez, con muestreo diario y cierre inmediato si sube el manganeso', fx: { agr: 6, sab: 5, con: 3 }, set: ['reapertura_gradual'] },
      { t: 'Reabrir las 19 de una vez para salvar la temporada', fx: { agr: 10, per: -4, eco: -3 }, fxd: 'Economía local +10, personas −4, ambiente −3: si vuelve una descarga, llega a todos los canales a la vez' },
      { t: 'Reabrir solo para frutales y forraje, y seguir sin regar hortalizas de hoja', fx: { agr: 4, per: 4, ani: -1 } },
      { t: 'Mantenerlas cerradas hasta que pase el peak del deshielo', fx: { agr: -8, per: 3, con: -3 } }] },
  { id: 'iriego', after: 'n7d', date: '25 de diciembre, en la noche', rol: 'Ministro/a de Salud', escena: 'sala', real: ['rBocaRe', 'rMuestreo2'], hipotetico: true,
    ask: 'Escenario hipotético: la mesa técnica dice que el agua de las bocatomas ya sirve para regar. ¿Cómo lo anuncias y con qué condiciones?',
    opts: [
      { t: 'Reabrir y publicar cada día los resultados de las dos muestras de cada bocatoma', fx: { agr: 6, sab: 5, con: 5 }, set: ['monitoreo2'] },
      { t: 'Reabrir con cierre automático si una muestra supera la norma, y avisar a los regantes canal por canal', fx: { agr: 5, per: 3, coo: 4 }, set: ['monitoreo2', 'alerta'] },
      { t: 'Reabrir todas y decir que el agua es segura, sin publicar los datos', fx: { agr: 8, con: -4, sab: -2 } },
      { t: 'Esperar una semana más de resultados antes de reabrir', fx: { agr: -7, per: 2, con: -2 } }] },
  { id: 'icosta', after: 'n7d', date: '24 de diciembre', rol: 'Seremi del Medio Ambiente de Valparaíso', escena: 'costa', real: ['rCosta', 'rSernapesca', 'rSantuario', 'rPesca'], hipotetico: true,
    ask: 'Escenario hipotético: el agua del Mapocho ya llegó a la desembocadura del Maipo, donde están el santuario, las caletas y el agua potable rural. ¿Qué haces primero?',
    opts: [
      { t: 'Hacer un muestreo conjunto con los pescadores: peces, mariscos, algas y sedimentos, con resultados públicos cada semana', fx: { sab: 8, con: 6, coo: 4 }, set: ['costa_muestreo'] },
      { t: 'Suspender por precaución la extracción de mariscos y la pesca de orilla en la desembocadura, con apoyo económico a las caletas', fx: { per: 5, agr: -3, con: 2 } },
      { t: 'Vigilar con la Fundación Cosmos y el SAG las aves del santuario, incluidas las gaviotas de Franklin, y retirar a los animales muertos', fx: { ani: 6, eco: 4, sab: 3 } },
      { t: 'Unir en un solo plan las muestras de la Armada en el mar y las del gobierno regional con la PUCV en el río, con los mismos puntos y fechas', fx: { coo: 8, sab: 6 }, set: ['costa_plan'] },
      { t: 'Esperar los informes de la Armada antes de decir algo', fx: { con: -7, sab: -2, agr: -2 } }] },
  { id: 'iparal', after: 'n8a', date: '26 de diciembre', rol: 'Superintendente/a del Medio Ambiente', escena: 'sala', real: ['rRenueva', 'r4de16'], hipotetico: true,
    ask: 'Escenario hipotético: la paralización de 10 días vence pronto, y la empresa ha entregado 4 de las 16 medidas. ¿Qué le pides al Tribunal Ambiental?',
    opts: [
      { t: 'Renovar la paralización por 30 días, como se pidió al principio', fx: { eco: 4, agr: -3, con: 3 }, set: ['reno30'] },
      { t: 'Renovarla hasta que cumpla las 16 medidas y las verifique un equipo independiente', fx: { eco: 6, con: 5, agr: -5, coo: 2 }, set: ['reno30', 'verif_ind'] },
      { t: 'No pedir más, porque basta con la clausura de Sernageomin', fx: { coo: -4, con: -3, agr: 2 } },
      { t: 'Renovarla solo para la planta de cátodos y dejar operar el resto de la mina', fx: { agr: 3, eco: -2, con: -4 }, set: ['reno_parcial'] }] },
  { id: 'iestudio', after: 'n8a', date: '26 de diciembre', rol: 'Seremi del Medio Ambiente de Valparaíso', escena: 'costa', real: ['rMaipoEst'], hipotetico: true,
    ask: 'Escenario hipotético: dos universidades encuentran manganeso sobre el límite de riego en el Maipo, y el Gobierno dice que no hay base para ligarlo a Los Bronces. ¿Qué haces con el estudio?',
    opts: [
      { t: 'Hacer un muestreo conjunto con las universidades, la Armada y el MOP, con los mismos puntos y datos públicos', fx: { sab: 8, coo: 5, con: 4 }, set: ['muestreo_conj'] },
      { t: 'Armar una línea base con los datos históricos del MOP para saber si es algo nuevo', fx: { sab: 6, con: 1 } },
      { t: 'Emitir una alerta preventiva para el riego y los mariscos de la desembocadura hasta tener resultados', fx: { per: 4, ani: 3, agr: -5, con: 2 } },
      { t: 'Desestimarlo porque no tiene línea base', fx: { con: -6, sab: -3, coo: -2 } }] },
  { id: 'icaptar', after: 'n8a', date: '27 de diciembre', rol: 'Seremi de Salud', escena: 'labBaja', real: ['rMn27'], hipotetico: true,
    ask: 'Escenario hipotético: el manganeso en San Enrique bajó a 0,470 mg/L, bajo el límite para que la empresa de agua potable lo capte. ¿Qué autorizas?',
    opts: [
      { t: 'Autorizar la captación con muestreo cada hora y corte automático si vuelve a subir', fx: { per: 4, sab: 5, coo: 4, con: 3 }, set: ['monitoreo2', 'alerta'] },
      { t: 'Autorizar solo cuando haya tres días seguidos bajo el límite y sin descargas', fx: { per: 5, sab: 3, agr: -2, con: 2 } },
      { t: 'Autorizar de inmediato y avisar que el agua es segura', fx: { agr: 3, per: -3, con: -4 } },
      { t: 'Mantener la captación cerrada hasta que la mina reabra o cierre', fx: { per: 2, agr: -5, con: -3 } }] },
  { id: 'i15ene', after: 'n8b', date: '31 de diciembre', rol: 'Superintendente/a del Medio Ambiente', escena: 'tribunal', real: ['rParal15', 'rPiscinas27'], hipotetico: true,
    ask: 'Escenario hipotético: la paralización vence el 15 de enero, justo cuando se espera el mayor deshielo. ¿Qué preparas para esa fecha?',
    opts: [
      { t: 'Pedir otra renovación si las piscinas no bajan del 50 % y el tranque del 80 %', fx: { eco: 6, sab: 4, agr: -2, con: 3 }, set: ['umbral_reapertura'] },
      { t: 'Permitir una reapertura parcial, solo de las áreas sin riesgo de descarga, con inspección diaria', fx: { agr: 4, eco: -2, sab: 3, coo: 3 }, set: ['verif_ind'] },
      { t: 'Dejar que la paralización venza y fiscalizar después', fx: { agr: 5, eco: -7, con: -6 } },
      { t: 'Pedir la clausura definitiva de las obras que fallaron', fx: { eco: 7, agr: -6, con: 4, coo: -2 } }] },
  { id: 'icomp', after: 'n8b', date: '28 de diciembre', rol: 'Ministro/a de Minería', escena: 'reunion', real: ['rCompEq'], hipotetico: true,
    ask: 'Escenario hipotético: el equipo de compensaciones con Anglo American empieza a trabajar. ¿Qué pides primero?',
    opts: [
      { t: 'Un registro público de afectados, con agricultores, crianceros, APR y pescadores, revisado por un tercero', fx: { con: 7, agr: 5, coo: 4 }, set: ['registro_afectados'] },
      { t: 'Pagos rápidos a los regantes de los 19 canales y dejar el resto para después', fx: { agr: 7, con: 2, ani: -2 } },
      { t: 'Que la empresa pague el monitoreo y la restauración del río, además de las compensaciones', fx: { eco: 7, sab: 4, con: 3 } },
      { t: 'Negociar en reserva con la empresa para cerrar un acuerdo rápido', fx: { agr: 3, con: -6 } }] },
  { id: 'ilechuga', after: 'n8a', date: '26 de diciembre', rol: 'Seremi de Agricultura', escena: 'terreno', real: ['rLechugaSigue', 'rLechuga'], hipotetico: true,
    ask: 'Escenario hipotético: sigue prohibido vender lechugas regadas con agua del Mapocho, y los productores pierden la cosecha. ¿Qué haces con ellos?',
    opts: [
      { t: 'Mantener la prohibición hasta los resultados y apoyar a los productores por lo que no venden', fx: { agr: 3, per: 2, con: 3 }, set: ['apoyo_prod'] },
      { t: 'Permitir vender lo regado con pozo o antes del 19 de diciembre, con registro por predio', fx: { agr: 5, sab: 3, per: -1 }, set: ['registro_prod'] },
      { t: 'Mantener la prohibición sin apoyo para los productores', fx: { agr: -7, con: -3, per: 2 } },
      { t: 'Extender la prohibición a todas las hortalizas de hoja del valle, por precaución', fx: { per: 4, agr: -9, con: -2 } }] },
  { id: 'icautelar', after: 'n8a', date: '28 de diciembre', rol: 'Fiscalizador/a de la SMA', escena: 'terreno', real: ['rCautelares'], hipotetico: true,
    ask: 'Escenario hipotético: el Tribunal Ambiental dictó cautelares y a ti te toca vigilar que se cumplan. ¿Cómo lo haces?',
    opts: [
      { t: 'Hacer inspecciones sin aviso a las riberas con el SAG, cada dos días, y publicar las actas', fx: { sab: 6, ani: 4, con: 4 }, set: ['fisc_terreno'] },
      { t: 'Exigir que los datos en línea vuelvan en 48 horas y publicarlos en un tablero abierto', fx: { sab: 8, con: 5 }, set: ['datos_abiertos'] },
      { t: 'Pedir al tribunal multas diarias si la empresa no cumple a tiempo', fx: { coo: 4, eco: 3, agr: -1 } },
      { t: 'Revisar solo los informes que envía la empresa', fx: { sab: -4, con: -5 } }] },
  { id: 'ionu', after: 'n8a', date: '28 de diciembre', rol: 'Ministro/a del Medio Ambiente', escena: 'sala', real: ['rOnu'], hipotetico: true,
    ask: 'Escenario hipotético: llegan los especialistas del PNUMA, el PNUD y la FAO. ¿Qué les encargas primero?',
    opts: [
      { t: 'Encargar un monitoreo conjunto con laboratorios chilenos, con los mismos puntos y datos públicos', fx: { sab: 8, coo: 6, con: 3 } },
      { t: 'Pedir que la FAO evalúe suelos, forraje y cultivos para decidir qué se puede cosechar y vender', fx: { agr: 6, per: 3, ani: 3 } },
      { t: 'Encargar un plan de recuperación del río y los sedimentos a varios años', fx: { eco: 8, coo: 2 } },
      { t: 'Recibirlos solo para la foto y seguir con los equipos de siempre', fx: { coo: -5, con: -4 } }] },
  { id: 'imedidas', after: 'n8a', date: '28 de diciembre', rol: 'Ministro/a de Salud, junto a Agricultura y Medio Ambiente', escena: 'sala', real: ['rSalud', 'rFauna', 'rMonit'], tipo: 'paquete', hipotetico: true,
    ask: 'Escenario hipotético: arma el paquete de medidas Una Salud. Elige una medida para las personas, una para los animales y una para el ambiente.',
    grupos: [
      { k: 'hum', t: 'Salud de las personas', opts: [
        { t: 'Dar recomendaciones claras y garantizar agua potable en los sectores rurales', fx: { per: 6, con: 3 } },
        { t: 'Vigilar la salud: consultas y exámenes en los CESFAM para las personas expuestas', fx: { per: 5, sab: 3 } },
        { t: 'Suspender la venta de hortalizas de la zona hasta tener resultados', fx: { per: 4, con: -3, ani: -1, agr: -8 } },
        { t: 'Mantener solo la comunicación que ya existe', fx: { per: -2 } }] },
      { k: 'ani', t: 'Salud de los animales', opts: [
        { t: 'Dar agua de bebida y forraje a los predios sin riego', fx: { ani: 7, coo: -1, agr: 4 } },
        { t: 'Hacer vigilancia veterinaria: leche, sangre y necropsias', fx: { ani: 4, sab: 4 } },
        { t: 'Rescatar y atender a la fauna silvestre intoxicada', fx: { ani: 3, eco: 3 } },
        { t: 'No tomar ninguna medida especial para los animales', fx: { ani: -4 } }] },
      { k: 'amb', t: 'Salud del ambiente', opts: [
        { t: 'Monitorear sedimentos y fauna acuática por tres meses o más', fx: { eco: 4, sab: 3 } },
        { t: 'Restaurar riberas y retirar sedimentos de forma selectiva', fx: { eco: 6, coo: -2 } },
        { t: 'Exigir garantías y supervisión independiente en la faena', fx: { eco: 5, con: 2 } },
        { t: 'Esperar a que el caudal limpie el río', fx: { eco: -5 } }] }] },
  { id: 'icomp', after: 'n8b', date: '31 de diciembre', rol: 'Seremi de Agricultura', escena: 'sala', real: ['rCompensa', 'rLechuga'], hipotetico: true,
    ask: 'Escenario hipotético: la empresa prometió compensar a los afectados directos, sin dar montos. Te toca preparar la negociación por los agricultores. ¿Qué pides?',
    opts: [
      { t: 'Pedir un catastro público de afectados y pagos de emergencia mientras se calculan los daños', fx: { agr: 8, con: 4 }, set: ['catastro_afectados'] },
      { t: 'Pedir que los montos los fije un perito independiente, no la empresa', fx: { agr: 5, con: 6, coo: 2 } },
      { t: 'Aceptar la primera oferta de la empresa para que el dinero llegue rápido', fx: { agr: 4, con: -6 } },
      { t: 'Esperar a que terminen los juicios antes de negociar', fx: { agr: -8, con: -3 } }] },
  { id: 'i7', after: 'n8b', date: '31 de diciembre', rol: 'Ministro/a de Salud en el Consejo de Ministros', escena: 'sala', real: ['rCatast'], hipotetico: true,
    ask: 'Escenario hipotético: el Consejo de Ministros discute qué hacer en la cuenca. ¿Qué propones?',
    opts: [
      { t: 'Declarar estado de catástrofe para coordinar recursos y personal en la cuenca', fx: { coo: 10, per: 5, con: -3, agr: 4 } },
      { t: 'No declararlo y reforzar el comité y la vigilancia Una Salud', fx: { coo: 5, sab: 5 }, set: ['vigilancia'] },
      { t: 'Esperar más información antes de proponer algo', fx: { coo: -4, con: -3 } },
      { t: 'Decretar escasez hídrica para el riego, como pidieron los alcaldes, y llevar agua a predios y animales', fx: { ani: 6, con: 5, per: 2, agr: 8 }, set: ['agua_alt'] }] }
];
/* Los momentos institucionales pesan menos que las decisiones del caso, para no inflar los indicadores. */
const INST_PESO = 0.5;
/* Mientras el equipo decide, la crisis sigue: cada momento institucional suma esta presión. */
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

/* Plan de muestreo: el jugador elige dónde, qué, quién y cada cuánto. Reglas del juego, no datos reales. */
const PLAN = {
  puntos: [['descarga', 'Descarga en el estero San Francisco'], ['ermita', 'La Ermita (junta con el río Molina)'], ['bocatomas', 'Bocatomas de riego'], ['elmonte', 'El Monte, río abajo'], ['predios', 'Predios con animales'], ['pozos', 'Pozos y norias'], ['ferias', 'Ferias y hortalizas a la venta']],
  matrices: [['agua', 'Agua'], ['sedimento', 'Sedimento'], ['suelo', 'Suelo agrícola'], ['forraje', 'Forraje'], ['leche', 'Leche'], ['animales', 'Animales (sangre o necropsia)'], ['hortalizas', 'Hortalizas']],
  quien: [['sma', 'SMA'], ['dga', 'DGA'], ['sag', 'SAG'], ['salud', 'Seremi de Salud'], ['pdi', 'PDI con cadena de custodia'], ['univ', 'Universidad independiente'], ['empresa', 'La propia empresa']],
  cada: [['una', 'Una sola vez'], ['diaria', 'Una vez al día'], ['dos', 'Dos veces al día']],
  maxPuntos: 3, maxMatrices: 3
};
function planFx(sel) {
  const P = sel.puntos || [], M = sel.matrices || [], fx = { sab: 0, eco: 0, ani: 0, per: 0, con: 0, coo: 0 }, notas = [];
  fx.sab += 2 * P.length + 2 * M.length;
  if (P.includes('descarga') && (P.includes('elmonte') || P.includes('bocatomas'))) { fx.eco += 3; notas.push('Mides arriba y abajo: ves cómo viaja la contaminación.'); }
  else notas.push('Sin un punto arriba y otro abajo, no sabes cómo viaja la contaminación.');
  if (P.includes('predios') || M.some(m => ['forraje', 'leche', 'animales'].includes(m))) { fx.ani += 3; }
  if (P.includes('pozos') || P.includes('ferias') || M.includes('hortalizas')) { fx.per += 3; }
  const hum = M.some(m => ['agua', 'hortalizas'].includes(m)), anim = M.some(m => ['forraje', 'leche', 'animales'].includes(m)), amb = M.some(m => ['sedimento', 'suelo'].includes(m));
  if (hum && anim && amb) { fx.sab += 4; fx.coo += 3; notas.push('Cubres personas, animales y ambiente: un plan Una Salud.'); }
  else notas.push('El plan deja fuera ' + [!hum && 'a las personas', !anim && 'a los animales', !amb && 'al ambiente'].filter(Boolean).join(' y ') + '.');
  const q = sel.quien;
  if (q === 'empresa') { fx.con -= 6; notas.push('Si mide la empresa, baja la confianza.'); }
  else if (q === 'univ') { fx.con += 4; notas.push('Una universidad independiente da confianza.'); }
  else if (q === 'pdi') { fx.con += 3; notas.push('La cadena de custodia sirve como prueba.'); }
  const afin = { sag: ['forraje', 'leche', 'animales', 'suelo'], salud: ['agua', 'hortalizas'], dga: ['agua', 'sedimento'], sma: ['agua', 'sedimento', 'suelo'], pdi: ['agua', 'sedimento'], univ: ['agua', 'sedimento', 'suelo', 'forraje', 'leche', 'animales', 'hortalizas'] }[q] || [];
  const fuera = M.filter(m => !afin.includes(m));
  if (q && q !== 'empresa' && fuera.length === 0) { fx.coo += 3; notas.push('El organismo elegido es el que sabe medir eso.'); }
  else if (q && q !== 'empresa') { fx.coo -= 2; notas.push('El organismo elegido no suele medir ' + fuera.map(m => (PLAN.matrices.find(x => x[0] === m) || [m, m])[1].toLowerCase()).join(', ') + ': conviene sumar a otro.'); }
  if (sel.cada === 'una') { fx.sab -= 3; notas.push('Con una sola muestra no se ve si la situación mejora o empeora.'); }
  else if (sel.cada === 'dos') { fx.sab += 3; fx.coo -= 2; notas.push('Dos veces al día da una buena serie, pero cansa a los equipos.'); }
  Object.keys(fx).forEach(k => { if (!fx[k]) delete fx[k]; });
  return { fx, notas };
}
function decidirPlan(st, sel) {
  const m = instPendiente(st); if (!m || m.tipo !== 'plan') return null;
  const r = planFx(sel); const fx = { ...r.fx }; Object.entries(INST_PRESION).forEach(([k, v]) => { fx[k] = (fx[k] || 0) + v; });
  st.instHechos = (st.instHechos || []).concat(m.id);
  apply(st, fx); st.flags.push('muestreo'); if ((sel.matrices || []).includes('suelo')) st.flags.push('muestreo_suelo'); if ((sel.matrices || []).includes('forraje')) st.flags.push('muestreo_forraje');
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
  if (activas === 3) { add({ coo: 3, con: 2 }); notas.push('Personas, animales y ambiente a la vez: el paquete se coordina mejor (coordinación +3, confianza +2).'); }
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
