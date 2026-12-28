/* VIBRA: Complejo respiratorio felino — guion y árbol de decisiones, propuesta 1
   Caso docente basado en dos consultas clínicas reales de una misma casa, con todos los datos que las identifican cambiados:
   cuatro gatos de Valentina se enferman de las vías respiratorias después de que entra un gato de afuera.
   Historia completa: el brote, la receta que deja una colega (el jugador decide qué mantener, ajustar o quitar),
   el agente, los meses siguientes con portadores y recaídas, y un año después.
   En cada partida el juego sortea el agente (herpesvirus, calicivirus, Chlamydia felis o Mycoplasma felis),
   si algún gato tiene un retrovirus, cómo están los riñones de Tito y otras cosas que el equipo no sabe.
   Solo es real lo que va en los recuadros «Evidencia» y en las fichas, siempre con su fuente (SRC).
   Los gatos, Valentina, el equipo, los diálogos, los sucesos y los valores de laboratorio de cada partida son inventados.
   Dosis: solo las que están escritas en las fuentes leídas. */

const CASO = { id: 'crf', titulo: 'VIBRA: CERIF', periodo: 'un año en una casa con cuatro gatos (caso docente)', ficticio: true };

const IND = [
  { k: 'ani', n: 'Salud de los gatos', d: 'Cómo están Tito, Greta, Nube y Pimienta: si respiran bien, si comen, si se recuperan y si los riñones de Tito aguantan.', up: 'Hidratar antes de cualquier AINE, dar antibiótico solo cuando corresponde, dar cuidados de enfermería, separar a los enfermos y hacer controles.', dn: 'Un AINE en un gato deshidratado, el antibiótico equivocado para el agente, los corticoides y los gatos que pasan días sin comer.' },
  { k: 'per', n: 'Bienestar', d: 'Cuánto sufren los gatos, en la casa y en la clínica, por la nariz tapada, el dolor de boca, las náuseas y el estrés.', up: 'Nebulizar con suero, limpiar ojos y nariz, ofrecer comida tibia y sabrosa, dar analgesia segura y manipularlos menos.', dn: 'Comprimidos difíciles de dar y sin un plan, hospitalizaciones innecesarias, peleas entre gatos y dolor sin manejo.' },
  { k: 'eco', n: 'Uso racional de fármacos', d: 'Si cada fármaco tiene indicación, dosis, vía y momento correctos para cada gato. Es el color del mapa.', up: 'Dar antibiótico solo con fiebre, decaimiento o falta de apetito y secreción mucopurulenta. Dar la doxiciclina con comida o agua, calcular la dosis por gato y revisar la receta.', dn: 'Antibiótico para todo, la misma dosis para todos, AINE con riñones dudosos, lisina, productos sin evidencia y antigripales humanos.' },
  { k: 'con', n: 'Confianza de Valentina', d: 'Cuánto confía Valentina en el equipo y cuánto cuenta de lo que pasa en la casa.', up: 'Explicarle qué es el complejo respiratorio y qué no, darle un plan por gato, enseñarle a dar comprimidos y darle presupuestos claros.', dn: 'Culparla por el gato de afuera, darle recetas confusas, cambiar el plan sin explicar y cobrar sin avisar.' },
  { k: 'sab', n: 'Información clínica', d: 'Cuánto sabe de verdad el equipo: el agente, los retrovirus, los riñones de Tito y qué parásito había.', up: 'Hacer un examen completo a cada gato, test de retrovirus, PCR a varios gatos del brote y perfil renal a Tito antes del AINE.', dn: 'Tratar sin examinar, sacar conclusiones de un solo PCR y adivinar.' },
  { k: 'coo', n: 'Trabajo en equipo', d: 'Qué tan bien se coordinan la consulta, la colega que hizo la receta, la urgencia, el laboratorio y Valentina.', up: 'Revisar la receta con la colega, escribir un plan por gato, nombrar a un responsable y agendar los controles.', dn: 'Cada uno receta por su cuenta, nadie revisa las interacciones y nadie mira los resultados.' },
  { k: 'agr', n: 'Economía de Valentina', d: 'Cuánto puede gastar Valentina sin endeudarse, con cuatro gatos enfermos a la vez.', up: 'Priorizar lo que cambia el plan, dar presupuestos por gato y por etapa, y no repetir exámenes sin una pregunta clínica.', dn: 'Pedir exámenes de todo a todos sin una pregunta clínica, hospitalizar sin plan y dar fármacos que no sirven.' }
];
const IND_REGLA = 'Cada indicador va de 0 a 100. Los indicadores cambian con cada decisión y con la presión del brote. No hay puntaje: ellos deciden cómo termina tu partida. Si dos o más de estos caen a 20 o menos, la situación se escapa de las manos: salud de los gatos, bienestar, confianza, información clínica, trabajo en equipo y economía de Valentina.';

const GLOSARIO = [
  ['CERIF', 'Complejo de Enfermedades Respiratorias Infecciosas Felinas', 'Así llama este juego al conjunto de infecciones de las vías respiratorias altas del gato (nariz, ojos, boca y garganta). Las causan uno o varios agentes: herpesvirus, calicivirus, Chlamydia felis o Mycoplasma felis. En clínica también se le llama complejo respiratorio felino (CRF).'],
  ['CRF', 'Complejo respiratorio felino', 'Nombre clínico de la enfermedad de las vías respiratorias altas del gato (nariz, ojos, boca y garganta). La causan uno o varios agentes infecciosos. También se le dice «gripe felina», aunque no es una influenza.'],
  ['FHV-1', 'Herpesvirus felino tipo 1', 'Virus del complejo respiratorio. Después de la infección queda latente toda la vida y puede reactivarse con estrés o corticoides.'],
  ['FCV', 'Calicivirus felino', 'Virus del complejo respiratorio que causa úlceras en la boca. Muchos gatos lo siguen eliminando por semanas, y algunos por años.'],
  ['VS-FCV', 'Calicivirus felino virulento sistémico', 'Forma grave y poco común del calicivirus, con edema de la cara y las patas, úlceras en la piel y alta mortalidad.'],
  ['C. felis', 'Chlamydia felis', 'Bacteria que causa sobre todo conjuntivitis, más común en gatos menores de un año. Responde a la doxiciclina.'],
  ['Mycoplasma', 'Mycoplasma felis y otros micoplasmas', 'Bacterias sin pared celular. Por eso la amoxicilina no actúa sobre ellas y la doxiciclina sí.'],
  ['ISCAID', 'International Society for Companion Animal Infectious Diseases', 'Sociedad internacional de enfermedades infecciosas de animales de compañía. Su guía de 2017 dice cuándo dar antibiótico en la enfermedad respiratoria.'],
  ['ABCD', 'European Advisory Board on Cat Diseases', 'Comité europeo de enfermedades del gato. Publica guías sobre herpesvirus, calicivirus y Chlamydia.'],
  ['AAFP', 'American Association of Feline Practitioners', 'Asociación estadounidense de medicina felina. Sus guías de 2020 tratan los retrovirus.'],
  ['IRIS', 'International Renal Interest Society', 'Sociedad internacional que define las etapas de la enfermedad renal crónica.'],
  ['AINE', 'Antiinflamatorio no esteroidal', 'Fármacos como el meloxicam. Bajan la fiebre y el dolor, pero pueden dañar el riñón de un gato deshidratado o con los riñones enfermos.'],
  ['ERC', 'Enfermedad renal crónica', 'Pérdida lenta y permanente de la función de los riñones. Se estadifica con la creatinina y la SDMA.'],
  ['SDMA', 'Dimetilarginina simétrica', 'Marcador de la función renal que sube antes que la creatinina.'],
  ['UPC', 'Relación proteína/creatinina en orina', 'Mide cuánta proteína se pierde por la orina. En gatos, sobre 0,4 es proteinúrico.'],
  ['PA', 'Presión arterial', 'En el gato, una sistólica bajo 140 mm Hg es normal según IRIS; de 140 a 159, prehipertensa.'],
  ['VIF', 'Virus de la inmunodeficiencia felina', 'Retrovirus que se transmite sobre todo por mordeduras. Se busca con anticuerpos.'],
  ['ViLeF', 'Virus de la leucemia felina (FeLV)', 'Retrovirus más grave que el VIF. Se busca con antígeno en sangre.'],
  ['FeLV', 'Feline leukemia virus', 'Virus de la leucemia felina, en inglés.'],
  ['PCR', 'Reacción en cadena de la polimerasa', 'Examen que busca el material genético de un agente. En un brote conviene muestrear a varios gatos, porque incluso un gato sano puede dar positivo.'],
  ['TRC', 'Tiempo de relleno capilar', 'Lo que tarda la encía en recuperar su color después de presionarla. Si tarda más, puede haber deshidratación o mala perfusión.'],
  ['CC', 'Condición corporal', 'Escala de 1 a 9: 5 es ideal y 7 es sobrepeso.'],
  ['VO', 'Vía oral', 'Por la boca.'],
  ['SC', 'Subcutánea', 'Inyección bajo la piel.'],
  ['IV', 'Intravenosa', 'Por la vena.'],
  ['c/12 h', 'Cada 12 horas', 'Dos veces al día.'],
  ['TENS', 'Técnico/a en enfermería de nivel superior', 'En una clínica veterinaria, técnico/a que apoya la hospitalización y los procedimientos.'],
  ['ppm', 'Partes por millón', 'Unidad de concentración de un desinfectante. El hipoclorito a 2700 ppm es una dilución precisa del cloro comercial.']
];

const START = { ani: 58, per: 50, eco: 55, con: 58, sab: 22, coo: 45, agr: 62 };

const SRC = {
  iscaid: { t: 'Lappin M. R. y col., 2017. Antimicrobial use guidelines for treatment of respiratory tract disease in dogs and cats: Antimicrobial Guidelines Working Group of the ISCAID. J Vet Intern Med 31(2):279-294. doi:10.1111/jvim.14627', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5354050' },
  abcdfhv: { t: 'Thiry E. y col., 2009. Feline herpesvirus infection: ABCD guidelines on prevention and management. J Feline Med Surg 11(7):547-555. doi:10.1016/j.jfms.2009.05.003 (resumen)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7129359' },
  abcdfcv: { t: 'Hofmann-Lehmann R. y col., 2022. Calicivirus infection in cats. Viruses 14(5):937. doi:10.3390/v14050937', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9145992' },
  abcdchla: { t: 'Gruffydd-Jones T. y col., 2009. Chlamydophila felis infection: ABCD guidelines on prevention and management. J Feline Med Surg 11(7):605-609. doi:10.1016/j.jfms.2009.05.009 (resumen)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11132279' },
  sebbag: { t: 'Sebbag L. y col., 2016. Pharmacokinetic modeling of penciclovir and BRL42359 in the plasma and tears of healthy cats to optimize dosage recommendations for oral administration of famciclovir. Am J Vet Res 77(8):833-845. doi:10.2460/ajvr.77.8.833', u: 'https://escholarship.org/uc/item/34g9d1nc' },
  bol: { t: 'Bol S., Bunnik E. M., 2015. Lysine supplementation is not effective for the prevention or treatment of feline herpesvirus 1 infection in cats: a systematic review. BMC Vet Res 11:284. doi:10.1186/s12917-015-0594-3', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4647294' },
  papich: { t: 'Papich M. G., Schooley E. K., Reinero C. R., 2008. Pharmacokinetics of cetirizine in healthy cats. Am J Vet Res 69(5):670-674', u: 'https://www.pubmed.gov/18447800/' },
  meloxivet: { t: 'Drag Pharma. Meloxivet gato, meloxicam 0,5 mg/mL solución oral: folleto del producto', u: 'https://dragpharma.cl/wp-content/uploads/2025/05/DIPT-MELOXIVET-GATO-VB5.pdf' },
  ronaxan: { t: 'Ronaxan 100 mg comprimidos para perros y gatos (doxiciclina hiclato): ficha técnica en CIMAVet, AEMPS', u: 'https://cimavet.aemps.es/cimavet/pdfs/es/ft/2+ESP/FT_2+ESP.pdf' },
  invermic: { t: 'Drag Pharma. Invermic Cat solución oral (levamisol): ficha del producto', u: 'https://www.dragpharma.cl/producto.html-en/producto.id/971/detalle-especie_en.index/' },
  capc: { t: 'Companion Animal Parasite Council (CAPC). Dipylidium caninum: guía de tratamiento y control', u: 'https://capcvet.org/guidelines/dipylidium-caninum/' },
  mathie: { t: 'Mathie R. T., Clausen J., 2014. Veterinary homeopathy: systematic review of medical conditions studied by randomised placebo-controlled trials. Vet Rec 175(15). doi:10.1136/vr.101767', u: 'https://vetsrev.nottingham.ac.uk/bibliography/mathie_veterinary_2014.html' },
  aafp2020: { t: 'Little S. y col., 2020. 2020 AAFP Feline Retrovirus Testing and Management Guidelines. J Feline Med Surg 22(1):5-30. doi:10.1177/1098612X19895940', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11135720' },
  irisstage: { t: 'International Renal Interest Society. IRIS Staging of CKD y guía de bolsillo (tabla para gatos)', u: 'https://www.iris-kidney.com/iris-staging-system' },
  quimby: { t: 'Quimby J. M., 2019. Mirtazapine: addressing appetite in cats. Today\u2019s Veterinary Practice, marzo-abril de 2019', u: 'https://todaysveterinarypractice.com/pharmacology/mirtazapine-addressing-appetite-in-cats/' },
  libro22: { t: 'Torres Arévalo Á. S. Capítulo 22: Farmacoterapéutica del sistema respiratorio. Libro de farmacología veterinaria del curso, 2027 (en preparación)', u: '' },
  libro05: { t: 'Torres Arévalo Á. S. Capítulo 5: Formas farmacéuticas y vías de administración en medicina veterinaria. Libro de farmacología veterinaria del curso, 2027 (en preparación)', u: '' },
  libro21: { t: 'Torres Arévalo Á. S. Capítulo 21: Farmacoterapia de la enfermedad renal crónica felina y canina. Libro de farmacología veterinaria del curso, 2027 (en preparación)', u: '' },
  libro32: { t: 'Torres Arévalo Á. S. Capítulo 32: Antiinflamatorios no esteroidales y glucocorticoides. Libro de farmacología veterinaria del curso, 2027 (en preparación)', u: '' },
  msdhem: { t: 'MSD Veterinary Manual. Hematology (complete blood count) reference ranges: columna del gato (adaptada de Latimer 2011 y Weiss y Wardrop 2010)', u: 'https://www.msdvetmanual.com/multimedia/table/hematology-complete-blood-count-reference-ranges' },
  msdbio: { t: 'MSD Veterinary Manual. Serum biochemical analysis reference ranges: columna del gato (adaptada de Latimer 2011 y Kaneko 2008)', u: 'https://www.msdvetmanual.com/multimedia/table/serum-biochemical-analysis-reference-ranges' },
  caso: { t: 'Caso docente de VIBRA basado en dos consultas clínicas reales de una misma casa: los gatos, su tutora, el equipo y los valores de laboratorio de cada partida son inventados', u: '' }
};

/* Recuadros «Evidencia»: solo lo que dicen las fuentes leídas */
const REAL = {
  rIscaid: { date: 'Guías ISCAID 2017 y capítulo 22', x: 'En el gato con enfermedad respiratoria alta aguda (10 días o menos), la secreción serosa sola no se trata con antibiótico, porque lo más probable es un virus. Con secreción mucopurulenta, muchos gatos se recuperan solos en 10 días. Dentro de esos 10 días, el antibiótico se considera solo si además hay fiebre, decaimiento o falta de apetito. La primera opción es doxiciclina 5 mg/kg VO cada 12 horas o 10 mg/kg cada 24 horas, por 7 a 10 días. Si el gato no responde, se estudia más en vez de cambiar de antibiótico a ciegas.', s: ['iscaid', 'libro22'], fx: {} },
  rDoxi: { date: 'Guías ISCAID 2017, ficha del Ronaxan y capítulo 5', x: 'El gato es propenso a la esofagitis y a la estrechez del esófago cuando un comprimido se le queda pegado. La doxiciclina hiclato es de los fármacos más reportados. Por eso el comprimido se da con un lubricante, una golosina, al menos 2 mL de líquido o con comida. La ficha del Ronaxan (100 mg de doxiciclina) indica 10 mg/kg al día con comida, por 5 a 10 días en infecciones respiratorias. La dosis se puede repartir en dos tomas, y la ficha prevé partir el comprimido en dos mitades iguales. No se da junto a antiácidos ni a preparados con cationes, como el calcio.', s: ['iscaid', 'ronaxan', 'libro05'], fx: {} },
  rAmoxi: { date: 'Guías ISCAID 2017', x: 'La amoxicilina (22 mg/kg VO cada 12 horas) es una alternativa de primera línea solo si no se sospechan Chlamydia felis ni Mycoplasma. Contra Mycoplasma es ineficaz, porque esta bacteria no tiene pared celular. Contra Chlamydia no es la preferida. La doxiciclina sirve contra las dos, y también contra la mayoría de las Bordetella.', s: ['iscaid'], fx: {} },
  rFhv: { date: 'Guías ABCD de herpesvirus', x: 'Después de la infección por herpesvirus, la mayoría de los gatos quedan como portadores latentes de por vida. El estrés o un tratamiento con corticoides pueden reactivar el virus. Entonces el gato vuelve a eliminarlo por la nariz, la boca y los ojos, hasta por 3 semanas. Un PCR positivo se interpreta con cautela, porque puede deberse a una excreción baja o a la latencia. Tampoco se muestrea a un gato recién vacunado con vacuna viva.', s: ['abcdfhv'], fx: {} },
  rSoporte: { date: 'Guías ABCD de herpesvirus y calicivirus', x: 'El cuidado de enfermería es esencial: limpiar ojos y nariz, ofrecer comida licuada, muy sabrosa y tibia, y nebulizar con suero fisiológico varias veces al día. La nebulización hidrata la vía aérea y suelta las secreciones. Los mucolíticos, como la bromhexina, pueden ayudar. Si un gato no come por más de tres días, se recomienda una sonda de alimentación. En los casos graves, los fluidos corrigen la deshidratación.', s: ['abcdfhv', 'abcdfcv'], fx: {} },
  rFamci: { date: 'Sebbag 2016', x: 'En un estudio farmacocinético en gatos sanos, solo las dosis de 90 mg/kg de famciclovir alcanzaron en las lágrimas concentraciones de penciclovir probablemente terapéuticas. Con 30 o 40 mg/kg cada 8 horas, esas concentraciones se alcanzaban en la sangre, pero no en las lágrimas. Los autores recomiendan 90 mg/kg cada 12 horas en gatos con herpesvirus.', s: ['sebbag'], fx: {} },
  rLisina: { date: 'Bol y Bunnik 2015', x: 'Una revisión sistemática concluyó que no hay evidencia científica de que la lisina prevenga o trate el herpesvirus felino, y recomendó dejar de usarla. En un estudio hecho en un refugio, la enfermedad ocular y respiratoria fue más frecuente en los gatos con alimento enriquecido en lisina (88 %) que en los controles (60 %).', s: ['bol'], fx: {} },
  rFcv: { date: 'Guías ABCD de calicivirus, 2022', x: 'El calicivirus causa sobre todo úlceras en la boca, estornudos y secreción nasal serosa. Su incubación es de 2 a 10 días. Muchos gatos siguen eliminando el virus al menos 30 días, y unos pocos por años o toda la vida. No hay antivirales específicos. En un ensayo, el interferón omega no fue mejor que el placebo en la enfermedad respiratoria alta aguda. Los AINE pueden bajar la fiebre y el dolor de boca, pero solo después de corregir la deshidratación e idealmente con el gato comiendo. La forma virulenta sistémica es poco común y tiene una mortalidad de alrededor de 30 a 70 %.', s: ['abcdfcv'], fx: {} },
  rChla: { date: 'Guías ABCD de Chlamydia', x: 'Chlamydia felis es el agente que más se asocia a conjuntivitis en el gato. La conjuntivitis empieza en un ojo y suele pasar al otro, y la membrana nictitante se ve muy roja. La mayoría de los casos son gatos menores de un año. Se contagia por contacto estrecho, sobre todo por las secreciones de los ojos. Las tetraciclinas son las de elección: doxiciclina 10 mg/kg VO una vez al día. En los criaderos con la infección, las guías tratan a todos los gatos al menos 4 semanas.', s: ['abcdchla', 'iscaid'], fx: {} },
  rMelox: { date: 'Folleto del Meloxivet gato y guías ABCD de calicivirus', x: 'El Meloxivet gato tiene 0,5 mg/mL de meloxicam. Se dan 0,2 mL/kg (0,1 mg/kg) el primer día y luego 0,1 mL/kg (0,05 mg/kg) cada 24 horas, hasta 5 días en un cuadro agudo. Está contraindicado con disfunción renal, hepática o cardíaca, con problemas digestivos y junto a corticoides u otros AINE. Debe evitarse en gatos deshidratados, hipovolémicos o hipotensos, por el riesgo de daño renal. Las guías del calicivirus piden corregir primero la deshidratación.', s: ['meloxivet', 'abcdfcv', 'libro32'], fx: {} },
  rRenal: { date: 'IRIS, tabla para gatos', x: 'IRIS estadifica la ERC del gato con el animal estable e hidratado. La etapa 1 tiene creatinina bajo 1,6 mg/dL y SDMA bajo 18 µg/dL. La etapa 2 tiene creatinina de 1,6 a 2,8 y SDMA de 18 a 25. La presión sistólica es normal bajo 140 mm Hg y prehipertensa de 140 a 159. Una UPC sobre 0,4 es proteinúrica.', s: ['irisstage', 'libro21'], fx: {} },
  rCetir: { date: 'Papich 2008', x: 'El único estudio farmacocinético de la cetirizina en gatos sanos usó 5 mg por gato por vía oral (cerca de 1 mg/kg). La semivida fue de unas 10 horas, compatible con una dosis al día. Un comprimido de 10 mg es el doble de esa dosis. Además, el complejo respiratorio es infeccioso, no alérgico.', s: ['papich'], fx: {} },
  rHomeo: { date: 'Mathie y Clausen 2014', x: 'Una revisión sistemática analizó los ensayos de homeopatía veterinaria controlados con placebo. Encontró pocos ensayos con evidencia confiable, y sus resultados fueron mixtos. Con ellos no se pueden sacar conclusiones generales sobre la eficacia de ningún medicamento homeopático.', s: ['mathie'], fx: {} },
  rParasitos: { date: 'Ficha del Invermic Cat y CAPC', x: 'El Invermic Cat es levamisol. Su ficha lo indica contra nematodos como Toxocara, Toxascaris y anquilostomas, a 6 mg/kg en una sola dosis, y no menciona tenias. Para Dipylidium caninum en el gato, la CAPC indica praziquantel 5 mg/kg VO o SC, o epsiprantel 2,75 mg/kg. Siempre se acompaña de control de pulgas, porque la pulga es su huésped intermediario.', s: ['invermic', 'capc'], fx: {} },
  rDesinf: { date: 'Guías ABCD de calicivirus, 2022', x: 'El calicivirus sigue siendo infeccioso hasta un mes en superficies secas y resiste muchos desinfectantes comunes. Sirven el hipoclorito de sodio a 2700 ppm por 1 minuto, el peroximonosulfato de potasio al 1 % por 10 minutos, el peróxido de hidrógeno acelerado y los aldehídos al 2 %. Siempre se aplican después de sacar la materia orgánica con detergente. La ropa y las camas se lavan a 60 °C o más. Un gato nuevo pasa 3 semanas en cuarentena, y los enfermos se separan.', s: ['abcdfcv'], fx: {} },
  rVacuna: { date: 'Guías ABCD de calicivirus, 2022', x: 'Todos los gatos deben vacunarse contra el calicivirus: es una vacuna esencial. Pero la vacuna protege de la enfermedad, no de la infección. Un gato vacunado puede infectarse y eliminar el virus.', s: ['abcdfcv'], fx: {} },
  rRetro: { date: 'Guías ISCAID 2017 y AAFP 2020', x: 'En un gato con enfermedad respiratoria, las guías ISCAID piden buscar el antígeno de la leucemia felina (ViLeF) y los anticuerpos del VIF. En estudios grandes, la sobrevida mediana fue de 4,9 años con VIF, frente a 6,0 sin él. Con ViLeF progresiva fue de 2,4 años, frente a 6,3. El diagnóstico por sí solo no es motivo de eutanasia.', s: ['iscaid', 'aafp2020'], fx: {} },
  rMirta: { date: 'Quimby 2019', x: 'La mirtazapina oral se da a 1,88 mg por gato: cada 24 horas en gatos jóvenes sanos y cada 48 horas en gatos con ERC o mayores. La pomada transdérmica se aplica a 2 mg por gato al día, en la cara interna de la oreja. Según la dosis, puede causar vocalización, agitación, ataxia, temblores y taquicardia.', s: ['quimby'], fx: {} }
};

/* Lo que el equipo no sabe: el juego sortea en cada partida qué era verdad */
const VERDADES = {
  agente: { n: 'Qué agente enfermó a los gatos', vacio: 'Los gatos tienen estornudos y secreción de ojos y nariz, y algunos tienen fiebre. Así se ven el herpesvirus, el calicivirus, Chlamydia y Mycoplasma, solos o juntos. Nadie ha tomado muestras.', op: [['fhv', 0.35], ['fcv', 0.25], ['chla', 0.2], ['myco', 0.2]] },
  retro: { n: 'Si algún gato tiene un retrovirus', vacio: 'Ninguno de los cuatro gatos tiene test de VIF ni de leucemia felina. Tito solo se vacunó de cachorro.', op: [['neg', 0.7], ['vif', 0.15], ['felv', 0.15]] },
  renal: { n: 'Cómo están los riñones de Tito', vacio: 'Tito tiene 12 años y un antecedente de cálculos urinarios, y hoy llega deshidratado. Sin creatinina, SDMA y orina, no se sabe si tiene enfermedad renal.', op: [['erc', 0.55], ['normal', 0.45]] },
  parasito: { n: 'Qué parásito vio Valentina', vacio: 'Valentina vio «parásitos» y desparasitó a todos con lo que tenía en casa. Nadie sabe qué parásito era.', op: [['dipy', 0.6], ['nemat', 0.4]] },
  estres: { n: 'Cuánto estrés hay en la casa', vacio: 'Son cuatro gatos con un solo arenero. Desde que llegaron los otros, Tito ya no lo usa y hace sus necesidades en el jardín. Nadie ha preguntado si pelean.', op: [['alto', 0.5], ['bajo', 0.5]] },
  externo: { n: 'Si el gato de afuera vuelve', vacio: 'El gato que entró por la ventana no es de nadie conocido. No se sabe si vuelve.', op: [['vuelve', 0.5], ['no', 0.5]] },
  bolsillo: { n: 'Cuánto puede gastar Valentina', vacio: 'Son cuatro gatos enfermos a la vez. Valentina no ha dicho cuánto puede pagar, y nadie le ha preguntado.', op: [['ajustado', 0.55], ['holgado', 0.45]] }
};
const NOMBRE_AG = { fhv: 'herpesvirus felino', fcv: 'calicivirus felino', chla: 'Chlamydia felis', myco: 'Mycoplasma felis' };
const RESULTADOS = {
  agente: {
    fhv: { t: 'El agente es el herpesvirus felino', x: 'Se tomó PCR de hisopado conjuntival y orofaríngeo a tres gatos: Nube, Greta y Tito. Los tres salen positivos a herpesvirus felino y negativos a calicivirus, Chlamydia y Mycoplasma. La fluoresceína muestra una úlcera fina y ramificada en el ojo de Greta.', fx: { sab: 10 }, s: ['abcdfhv', 'iscaid'] },
    fcv: { t: 'El agente es el calicivirus felino', x: 'El PCR de tres gatos sale positivo a calicivirus felino y negativo a herpesvirus, Chlamydia y Mycoplasma. Pimienta tiene úlceras en la lengua y el paladar, y por eso no come.', fx: { sab: 10 }, s: ['abcdfcv'] },
    chla: { t: 'El agente es Chlamydia felis', x: 'El PCR de hisopado conjuntival de tres gatos sale positivo a Chlamydia felis y negativo a herpesvirus, calicivirus y Mycoplasma. Pimienta, el más joven, tiene una conjuntivitis intensa en los dos ojos.', fx: { sab: 10 }, s: ['abcdchla', 'iscaid'] },
    myco: { t: 'El agente es Mycoplasma felis', x: 'El PCR de tres gatos sale positivo a Mycoplasma felis y negativo a herpesvirus, calicivirus y Chlamydia. Esto explica la secreción mucopurulenta y la conjuntivitis.', fx: { sab: 10 }, s: ['iscaid'] }
  },
  retro: {
    neg: { t: 'Los cuatro gatos son negativos a retrovirus', x: 'Antígeno de leucemia felina y anticuerpos de VIF negativos en Tito, Greta, Nube y Pimienta.', fx: { sab: 5, con: 2 }, s: ['iscaid', 'aafp2020'] },
    vif: { t: 'Tito tiene VIF', x: 'Tito sale positivo a anticuerpos de VIF. Los otros tres son negativos a los dos retrovirus. Tito salía al jardín antes de que llegaran los otros gatos. Su enfermedad respiratoria puede durar más.', fx: { sab: 6, ani: -2 }, s: ['aafp2020'] },
    felv: { t: 'Nube tiene leucemia felina', x: 'Nube, la primera en enfermar, sale positiva al antígeno de leucemia felina. Los otros tres son negativos. Hay que confirmar el resultado y separar la comida y el agua de Nube de las de los demás. Su pronóstico es más reservado.', fx: { sab: 6, ani: -4 }, s: ['aafp2020'] }
  },
  renal: {
    erc: { t: 'Tito tiene enfermedad renal crónica', x: 'Ya hidratado, Tito tiene creatinina de 2,1 mg/dL y SDMA de 21 µg/dL, con orina poco concentrada. Es una ERC en etapa 2 de IRIS. Su presión de 142 mm Hg está en el rango prehipertenso.', fx: { sab: 6 }, set: ['sabe_erc'], s: ['irisstage'] },
    normal: { t: 'Los riñones de Tito están bien', x: 'Ya hidratado, Tito tiene creatinina de 1,3 mg/dL y SDMA de 12 µg/dL, con orina concentrada. No hay enfermedad renal por ahora. Su presión de 142 mm Hg está en el rango prehipertenso y conviene repetirla.', fx: { sab: 6 }, s: ['irisstage'] }
  },
  parasito: {
    dipy: { t: 'Eran segmentos de Dipylidium', x: 'Valentina reconoce en la foto los segmentos blancos, como granos de arroz, que vio cerca de la cola. Es Dipylidium caninum, una tenia. El levamisol que les dio no actúa sobre las tenias.', fx: { sab: 4 }, s: ['invermic', 'capc'] },
    nemat: { t: 'Eran ascáridos', x: 'Valentina describe gusanos largos como fideos en un vómito de Pimienta. Son ascáridos, nematodos. El levamisol que les dio sí está indicado para ellos, si la dosis fue por peso.', fx: { sab: 4 }, s: ['invermic'] }
  },
  estres: {
    alto: { t: 'Hay mucho estrés en la casa', x: 'Valentina cuenta que Greta le bufa a Pimienta, que Tito se esconde en el dormitorio todo el día y que pelean en la puerta del único arenero.', fx: { sab: 4 } },
    bajo: { t: 'La casa está tranquila', x: 'Valentina cuenta que duermen juntos y que solo discuten por la comida húmeda. Tito sale al jardín porque siempre le gustó.', fx: { sab: 4 } }
  },
  externo: {
    vuelve: { t: 'El gato de afuera vuelve cada noche', x: 'Valentina lo ve en el patio casi todas las noches, y una vez volvió a entrar por la ventana del baño.', fx: { sab: 3 } },
    no: { t: 'El gato de afuera no ha vuelto', x: 'Valentina no lo ha vuelto a ver desde ese día.', fx: { sab: 3 } }
  },
  bolsillo: {
    ajustado: { t: 'Valentina puede gastar poco', x: 'Valentina trabaja por turnos y paga sola el arriendo. Puede pagar los exámenes de un gato y los fármacos de todos si se los explican por etapas.', fx: { con: 4 } },
    holgado: { t: 'Valentina puede gastar lo necesario', x: 'Valentina tiene ahorros para sus gatos. Puede cubrir los exámenes y una hospitalización si sabe para qué sirve cada cosa.', fx: { con: 4, agr: 8 } }
  }
};

/* Fichas: se abren desde las opciones */
const FICHAS = {
  receta: { t: 'La receta de la colega', x: 'Para Tito (5,3 kg): doxiciclina 100 mg, ½ comprimido cada 24 horas por 10 días con 5 mL de agua después; meloxicam 0,5 mg/mL, 0,5 mL el primer día y luego 0,25 mL cada 24 horas por 5 días; un producto homeopático, 1 comprimido cada 8 horas por 30 días. Para Greta (6,2 kg, peso ideal cerca de 5,2): doxiciclina 100 mg, ¾ de comprimido cada 24 horas por 15 días, lejos de las comidas, con agua; meloxicam 1 mL el primer día y luego 0,6 mL cada 24 horas por 5 días; cetirizina 10 mg, 1 comprimido cada 24 horas por 7 días; un probiótico por 15 días.', s: ['caso'] },
  doxi: { t: 'Doxiciclina', x: 'Dosis: 10 mg/kg VO cada 24 horas o 5 mg/kg cada 12 horas, por 7 a 10 días en el cuadro agudo. Se da con comida, una golosina, un lubricante o al menos 2 mL de líquido después, por el riesgo de esofagitis. Medio comprimido de 100 mg son 50 mg. En Tito (5,3 kg) son 9,4 mg/kg. En Greta (6,2 kg) son 8 mg/kg de su peso real y 9,6 mg/kg de su peso ideal. Tres cuartos de comprimido en Greta son 12 mg/kg, y la ficha solo prevé partirlo en mitades.', s: ['iscaid', 'ronaxan'] },
  melox: { t: 'Meloxicam en Tito y en Greta', x: 'La etiqueta indica 0,1 mg/kg el primer día y 0,05 mg/kg después. En Tito, 0,5 mL son 0,25 mg, es decir, 0,047 mg/kg: la mitad de la dosis del primer día. Pero Tito tiene 12 años, sospecha de ERC y signos de deshidratación. La etiqueta contraindica el meloxicam con disfunción renal y pide evitarlo en el gato deshidratado. En Greta, 1 mL el primer día son 0,08 mg/kg de su peso real, y 0,6 mL después son 0,048 mg/kg. Eso calza con la etiqueta, si Greta está hidratada y comiendo.', s: ['meloxivet', 'abcdfcv'] },
  cetir: { t: 'Cetirizina', x: 'El estudio farmacocinético en gatos usó 5 mg por gato una vez al día. Un comprimido humano de 10 mg es el doble. Además, la enfermedad de Greta es infecciosa, no alérgica.', s: ['papich'] },
  homeo: { t: 'Producto homeopático', x: 'La revisión sistemática de homeopatía veterinaria no encontró evidencia confiable suficiente para afirmar que algún medicamento homeopático funcione. Tres comprimidos al día por 30 días son 90 tomas para un gato que ya recibe otros fármacos.', s: ['mathie'] },
  amoxi: { t: 'Amoxicilina', x: 'Dosis: 22 mg/kg VO cada 12 horas. Se usa solo si no se sospechan Chlamydia ni Mycoplasma. Contra Mycoplasma no sirve.', s: ['iscaid'] },
  famci: { t: 'Famciclovir', x: 'Dosis: 90 mg/kg VO cada 12 horas. Es la dosis que alcanzó niveles en las lágrimas en el estudio farmacocinético. En Tito (5,3 kg) son unos 480 mg cada 12 horas, y en Greta (6,2 kg), unos 560 mg. Es un fármaco de uso humano, y resulta caro para cuatro gatos.', s: ['sebbag'] },
  lisina: { t: 'Lisina', x: 'No hay evidencia de que prevenga o trate el herpesvirus, y en un refugio los gatos con lisina enfermaron más. La revisión sistemática recomendó dejar de usarla.', s: ['bol'] },
  soporte: { t: 'Cuidados de enfermería', x: 'Limpiar ojos y nariz, nebulizar con suero fisiológico varias veces al día y ofrecer comida licuada, sabrosa y tibia. Si un gato no come por más de tres días, poner una sonda. Los mucolíticos, como la bromhexina, pueden ayudar.', s: ['abcdfhv', 'abcdfcv'] },
  desinf: { t: 'Limpiar y desinfectar', x: 'Primero, sacar la materia orgánica con detergente. Después, aplicar hipoclorito de sodio a 2700 ppm por 1 minuto o peroximonosulfato de potasio al 1 % por 10 minutos, entre otros. Lavar camas y ropa a 60 °C o más. Dar platos y bebederos propios a los enfermos.', s: ['abcdfcv'] },
  chla: { t: 'Chlamydia en la casa', x: 'Doxiciclina 10 mg/kg VO una vez al día. En los criaderos con la infección, las guías tratan a todos los gatos al menos 4 semanas, y un tratamiento más largo ayuda a eliminar el estado de portador.', s: ['abcdchla', 'iscaid'] },
  prazi: { t: 'Praziquantel y pulgas', x: 'Praziquantel 5 mg/kg VO o SC para Dipylidium, con control de pulgas de todos los gatos de la casa. El levamisol no lo trata.', s: ['capc', 'invermic'] },
  mirta: { t: 'Mirtazapina', x: '1,88 mg por gato VO: cada 24 horas en un gato joven y cada 48 horas en un gato mayor o con ERC, como Tito. La pomada en la oreja se aplica a 2 mg por gato al día.', s: ['quimby'] },
  retro: { t: 'Retrovirus en la casa', x: 'A cada gato se le hace un test de antígeno de leucemia felina y de anticuerpos de VIF. Un positivo se confirma. El diagnóstico por sí solo no es motivo de eutanasia.', s: ['iscaid', 'aafp2020'] },
  paracetamol: { t: 'Antigripales humanos: no', x: 'Muchos antigripales humanos traen paracetamol. El gato lo glucuronida mal, y eso le causa anemia con cuerpos de Heinz, metahemoglobinemia, daño hepático y la muerte.', s: ['libro32'] },
  pred: { t: 'Corticoides en un gato con herpesvirus', x: 'Un tratamiento con corticoides puede reactivar el herpesvirus latente y hacer que el gato vuelva a eliminarlo. Además, no se dan junto a un AINE como el meloxicam.', s: ['abcdfhv', 'meloxivet'] },
  vacuna: { t: 'Vacunar a los gatos', x: 'La vacuna contra el calicivirus es esencial para todos los gatos, pero protege de la enfermedad y no de la infección. A un gato recién vacunado con vacuna viva no se le toma PCR.', s: ['abcdfcv', 'abcdfhv'] }
};

/* Exámenes realizados: la ficha clínica que el jugador abre con el botón «Exámenes».
   Las constantes de Tito y Greta vienen de las consultas reales (sin datos que identifiquen); los demás valores son del juego.
   Rangos: tablas del gato del Manual MSD; creatinina, SDMA, presión y UPC según IRIS. */
const paso = (st, id) => st.path.some(p => p.node === id);
const MES = { b0: 'Diciembre', b1: 'Diciembre', b2: 'Diciembre', b3: 'Diciembre', c0: 'Diciembre', c1: 'Diciembre', c3: 'Enero', m0: 'Marzo', s0: 'Junio', k0: 'Marzo', k1: 'Abril', f0: 'Diciembre siguiente' };
const mesInv = (st, k, def) => { const p = st.path.find(x => x.inv === k); return (p && MES[p.node]) || def; };
const pos = (st, ag) => st.ver.agente === ag ? 'Positivo' : 'Negativo';
const EXAMENES = [
  { id: 'xTito', t: 'Examen clínico de Tito', fecha: 'Diciembre · primera consulta', origen: 'hallazgos de la consulta real', s: ['irisstage'],
    si: st => paso(st, 'b1'),
    filas: () => [['Peso', '5,3', 'kg', ''], ['Condición corporal', '5', 'de 9', '5 es ideal'], ['Temperatura', '39,7', '°C', ''], ['Frecuencia cardíaca', '160', 'lpm', ''], ['Frecuencia respiratoria', '30', 'rpm', ''], ['Mucosas', 'rosado pálidas', '', ''], ['Relleno capilar y pliegue cutáneo', 'más de 1 segundo', '', ''], ['Presión arterial sistólica (promedio de 6)', '142', 'mm Hg', 'IRIS: normal bajo 140', 'hi'], ['Linfonodo submandibular derecho', 'aumentado', '', ''], ['Ojo izquierdo', 'secreción mucopurulenta', '', '']],
    concl: () => 'Tiene fiebre, menos apetito y secreción mucopurulenta, con signos de deshidratación y presión en el rango prehipertenso. Tuvo un episodio de respiración con la boca abierta.' },
  { id: 'xGreta', t: 'Examen clínico de Greta', fecha: 'Diciembre · primera consulta', origen: 'hallazgos de la consulta real', s: [],
    si: st => paso(st, 'b3'),
    filas: () => [['Peso', '6,2', 'kg', 'peso ideal cerca de 5,2'], ['Condición corporal', '7', 'de 9', '5 es ideal', 'hi'], ['Temperatura', '40,3', '°C', '', 'hi'], ['Frecuencia cardíaca', '200', 'lpm', ''], ['Frecuencia respiratoria', '36', 'rpm', ''], ['Presión arterial', 'no medida por estrés', '', ''], ['Piel', 'descamación', '', '']],
    concl: () => 'Tiene fiebre y estornuda hace una semana, pero mantiene el ánimo y el apetito. Su sobrepeso, de cerca de 20 %, le dificulta el acicalamiento.' },
  { id: 'xRenal', t: 'Perfil renal y orina de Tito', fecha: st => mesInv(st, 'renal', 'Enero') + ' · ya hidratado', origen: 'valores del juego', s: ['irisstage', 'msdbio'],
    si: st => sabe(st, 'renal'),
    filas: st => { const e = st.ver.renal === 'erc'; return [['Creatinina', e ? '2,1' : '1,3', 'mg/dL', 'IRIS etapa 1: bajo 1,6', e ? 'hi' : ''], ['SDMA', e ? '21' : '12', 'µg/dL', 'IRIS etapa 1: bajo 18', e ? 'hi' : ''], ['Urea (BUN)', e ? '38' : '26', 'mg/dL', '19–34', e ? 'hi' : ''], ['Fósforo', e ? '4,9' : '4,2', 'mg/dL', '3,0–6,1'], ['Potasio', '4,1', 'mEq/L', '3,7–6,1'], ['Densidad urinaria', e ? '1,022' : '1,045', '', 'rango del laboratorio'], ['UPC', e ? '0,18' : '0,10', '', 'IRIS: proteinúrico sobre 0,4']]; },
    concl: st => st.ver.renal === 'erc' ? 'ERC en etapa 2 de IRIS, no proteinúrica. El meloxicam está contraindicado en un gato con disfunción renal.' : 'Función renal normal por ahora.' },
  { id: 'xRetro', t: 'Test de retrovirus (antígeno de leucemia felina y anticuerpos de VIF)', fecha: st => mesInv(st, 'retro', 'Diciembre'), origen: 'resultado del juego', s: ['iscaid', 'aafp2020'],
    si: st => sabe(st, 'retro'),
    filas: st => [['Tito · VIF (anticuerpos)', st.ver.retro === 'vif' ? 'Positivo' : 'Negativo', '', 'Negativo', st.ver.retro === 'vif' ? 'hi' : ''], ['Tito · leucemia felina (antígeno)', 'Negativo', '', 'Negativo'], ['Greta · VIF y leucemia felina', 'Negativo', '', 'Negativo'], ['Nube · leucemia felina (antígeno)', st.ver.retro === 'felv' ? 'Positivo' : 'Negativo', '', 'Negativo', st.ver.retro === 'felv' ? 'hi' : ''], ['Nube · VIF (anticuerpos)', 'Negativo', '', 'Negativo'], ['Pimienta · VIF y leucemia felina', 'Negativo', '', 'Negativo']],
    concl: st => st.ver.retro === 'vif' ? 'Tito tiene VIF.' : st.ver.retro === 'felv' ? 'Nube tiene leucemia felina: hay que confirmarlo y separar su comida y su agua.' : 'Ningún gato tiene retrovirus.' },
  { id: 'xPcr', t: 'PCR respiratorio de tres gatos (hisopado conjuntival y orofaríngeo)', fecha: st => mesInv(st, 'agente', 'Diciembre'), origen: 'resultado del juego', s: ['iscaid', 'abcdfhv'],
    si: st => sabe(st, 'agente'),
    filas: st => [['Herpesvirus felino tipo 1', pos(st, 'fhv'), '', 'Negativo', st.ver.agente === 'fhv' ? 'hi' : ''], ['Calicivirus felino', pos(st, 'fcv'), '', 'Negativo', st.ver.agente === 'fcv' ? 'hi' : ''], ['Chlamydia felis', pos(st, 'chla'), '', 'Negativo', st.ver.agente === 'chla' ? 'hi' : ''], ['Mycoplasma felis', pos(st, 'myco'), '', 'Negativo', st.ver.agente === 'myco' ? 'hi' : '']],
    concl: st => 'Brote por ' + NOMBRE_AG[st.ver.agente] + ', positivo en tres de tres gatos muestreados.' + (has(st, 'pcr_uno') ? ' Con un solo gato muestreado, el resultado habría sido difícil de interpretar.' : '') },
  { id: 'xPcrUno', t: 'PCR respiratorio de un solo gato', fecha: 'Diciembre', origen: 'resultado del juego', s: ['iscaid', 'abcdfhv'],
    si: st => has(st, 'pcr_uno'),
    filas: st => [['Herpesvirus felino tipo 1', st.ver.agente === 'fhv' ? 'Positivo' : 'Positivo débil', '', 'Negativo', 'hi'], ['Calicivirus felino', pos(st, 'fcv'), '', 'Negativo'], ['Chlamydia felis', pos(st, 'chla'), '', 'Negativo'], ['Mycoplasma felis', pos(st, 'myco'), '', 'Negativo']],
    concl: st => st.ver.agente === 'fhv' ? 'Herpesvirus en el único gato muestreado.' : 'Hay dos positivos en un solo gato: el herpesvirus débil puede ser latencia o una vacuna viva. Con un solo gato no se puede saber qué causa el brote.' },
  { id: 'xOjo', t: 'Tinción con fluoresceína del ojo de Greta', fecha: 'Diciembre', origen: 'informe del juego', s: ['abcdfhv'],
    si: st => sabe(st, 'agente') && st.ver.agente === 'fhv',
    informe: () => 'Ojo derecho: úlcera superficial, fina y ramificada, que capta fluoresceína.\nOjo izquierdo: sin captación.',
    concl: () => 'Úlcera dendrítica, típica del herpesvirus.' },
  { id: 'xCopro', t: 'Coproparasitario y foto de los parásitos', fecha: st => mesInv(st, 'parasito', 'Enero'), origen: 'resultado del juego', s: ['capc', 'invermic'],
    si: st => sabe(st, 'parasito'),
    filas: st => { const d = st.ver.parasito === 'dipy'; const tratado = has(st, 'prazi'); return [['Segmentos o cápsulas de Dipylidium', d && !tratado ? 'Presentes' : 'No se observan', '', 'No se observan', d && !tratado ? 'hi' : ''], ['Huevos de ascáridos', d ? 'No se observan' : 'Escasos', '', 'No se observan', d ? '' : 'hi'], ['Pulgas en la peineta', d ? 'Presentes en dos gatos' : 'No se observan', '', 'No se observan', d ? 'hi' : '']]; },
    concl: st => st.ver.parasito === 'dipy' ? 'Dipylidium con pulgas en la casa: necesita praziquantel y control de pulgas.' : 'Ascáridos: el levamisol estaba indicado, con dosis por peso.' },
  { id: 'xTitoCtrl', t: 'Control de Tito', fecha: 'Enero · control', origen: 'valores del juego', s: ['msdbio', 'irisstage'],
    si: st => paso(st, 'c3'),
    filas: st => { const iRa = has(st, 'ira'); return [['Peso', iRa ? '4,9' : '5,2', 'kg', ''], ['Temperatura', '38,4', '°C', ''], ['Creatinina', iRa ? '3,4' : (st.ver.renal === 'erc' ? '2,1' : '1,3'), 'mg/dL', 'IRIS etapa 1: bajo 1,6', iRa || st.ver.renal === 'erc' ? 'hi' : ''], ['Presión arterial sistólica', '138', 'mm Hg', 'IRIS: normal bajo 140']]; },
    concl: st => has(st, 'ira') ? 'La creatinina subió después del meloxicam: es un daño renal agudo sobre un riñón ya enfermo.' : 'Tito está mejor y sin fiebre.' },
  { id: 'xRecaida', t: 'Examen de la recaída', fecha: 'Marzo · urgencia', origen: 'valores del juego', s: [],
    si: st => paso(st, 'k0'),
    filas: st => [['Gato', st.ver.agente === 'fcv' ? 'Pimienta' : 'Greta', '', ''], ['Temperatura', '39,9', '°C', '', 'hi'], ['Secreción nasal', 'mucopurulenta, bilateral', '', ''], ['Apetito', 'casi nulo hace 2 días', '', '']],
    concl: st => st.ver.agente === 'fhv' ? 'Reactivación del herpesvirus latente después de un período de estrés.' : st.ver.agente === 'fcv' ? 'Pimienta sigue eliminando calicivirus y tiene úlceras otra vez.' : 'La infección volvió: el tratamiento no la eliminó.' },
  { id: 'xControl', t: 'Control de los seis meses', fecha: 'Junio · control', origen: 'valores del juego', s: ['irisstage'],
    si: st => paso(st, 's0'),
    filas: st => [['Tito · peso', '5,2', 'kg', ''], ['Tito · creatinina', st.ver.renal === 'erc' || has(st, 'ira') ? '2,2' : '1,3', 'mg/dL', 'IRIS etapa 1: bajo 1,6', st.ver.renal === 'erc' || has(st, 'ira') ? 'hi' : ''], ['Greta · peso', has(st, 'plan_peso') ? '5,8' : '6,3', 'kg', 'peso ideal cerca de 5,2', 'hi'], ['Signos respiratorios', 'ninguno en los cuatro gatos', '', '']],
    concl: st => 'Los cuatro gatos están sin signos respiratorios.' + (has(st, 'plan_peso') ? ' Greta va bajando de peso.' : '') }
];

/* Cifras de la evidencia, en una tabla */
const METALES = [
  { m: 'Enfermedad en gatos con lisina frente a controles', med: '88 % frente a 60 %', pot: 'Estudio en un refugio', rie: 'Bol y Bunnik 2015', s: ['bol'] },
  { m: 'Excreción de calicivirus después de la infección', med: 'La mayoría al menos 30 días; algunos años', pot: 'Revisión de guías', rie: 'ABCD 2022', s: ['abcdfcv'] },
  { m: 'Mortalidad del calicivirus virulento sistémico', med: 'Alrededor de 30 a 70 %', pot: 'Brotes descritos', rie: 'ABCD 2022', s: ['abcdfcv'] },
  { m: 'Calicivirus en gatos con gingivoestomatitis frente a sanos', med: '54 % frente a 24 %', pot: 'Un estudio; relación no probada', rie: 'ABCD 2022', s: ['abcdfcv'] },
  { m: 'Sobrevida mediana con VIF frente a sin VIF', med: '4,9 frente a 6,0 años', pot: 'Estudio grande', rie: 'AAFP 2020', s: ['aafp2020'] },
  { m: 'Sobrevida con leucemia felina progresiva', med: '2,4 frente a 6,3 años', pot: 'Estudio grande', rie: 'AAFP 2020', s: ['aafp2020'] },
  { m: 'Famciclovir que alcanza las lágrimas', med: 'Solo 90 mg/kg', pot: 'Farmacocinética, 7 gatos sanos', rie: 'Sebbag 2016', s: ['sebbag'] }
];

const PEOPLE = {
  narr: { n: 'Narrador', r: '' },
  tu: { n: 'Tú', r: 'Médico/a veterinario/a de la clínica (cargo que elige el jugador)' },
  val: { n: 'Valentina', r: 'Tutora de Tito, Greta, Nube y Pimienta' },
  ant: { n: 'Dra. Antonia Muñoz', r: 'Médica veterinaria de la clínica. Vio a Tito y a Greta en la primera consulta y dejó la receta' },
  tom: { n: 'Dr. Tomás Henríquez', r: 'Médico veterinario de urgencia y hospitalización' },
  jav: { n: 'Javiera Pino', r: 'Técnica en enfermería veterinaria (TENS)' },
  mar: { n: 'Dra. Marta Rojas', r: 'Directora médica de la clínica' }
};

/* Ayudas de lectura del caso */
const S_ = () => { try { return typeof st !== 'undefined' ? st : null; } catch (e) { return null; } };
const vivo = st => !has(st, 'muerte') && !has(st, 'eutanasia');
const agenteTratado = st => ({
  fhv: has(st, 'famci') || has(st, 'soporte_fhv'),
  fcv: has(st, 'soporte_fcv'),
  chla: has(st, 'doxi_4sem'),
  myco: has(st, 'doxi_myco')
})[st.ver.agente];
/* Riesgo de recaída en la fase 3 (regla del juego, inspirada en las guías) */
function puntosRecaida(st) {
  let p = 0;
  if (st.ver.agente === 'fhv' || st.ver.agente === 'fcv') p += 1;
  if (!agenteTratado(st)) p += 2;
  if (st.ver.estres === 'alto' && !has(st, 'manejo_estres')) p += 1;
  if (has(st, 'pred')) p += 2;
  if (st.ver.externo === 'vuelve' && !has(st, 'ventana')) p += 1;
  if (st.ver.retro === 'felv') p += 2; else if (st.ver.retro === 'vif') p += 1;
  if (has(st, 'lisina')) p += 1;
  if (has(st, 'amoxi') && (st.ver.agente === 'chla' || st.ver.agente === 'myco') && !has(st, 'doxi_4sem') && !has(st, 'doxi_myco')) p += 1;
  if (has(st, 'aisla') && has(st, 'desinf')) p -= 1;
  if (has(st, 'vacuna_plan')) p -= 1;
  return p;
}
const recaida = st => puntosRecaida(st) >= 3;
const meloxTito = st => has(st, 'melox_tito');

/* fase 1: el brote · fase 2: la casa y el agente · fase 3: los meses siguientes */
const NODES = [
  /* ---------- Fase 1 · El brote ---------- */
  { id: 'b0', fase: 1, date: 'Diciembre · el gato de afuera', place: 'casa', vista: 'pixel', real: ['rIscaid'],
    lines: [
      { w: 'val', x: 'Hace una semana se metió un gato de la calle por la ventana del baño. A los pocos días, Nube empezó a estornudar. Ahora también estornudan Tito y Greta.' },
      { w: 'narr', x: 'En la casa viven cuatro gatos. Tito es un macho castrado de 12 años. Greta es una hembra castrada de 7. Nube, una hembra castrada de 3, fue la primera en enfermar. Pimienta es un macho de un año. Hace unos días, Valentina vio parásitos y desparasitó a todos con un antiparasitario en gotas que tenía en casa.' },
      { w: 'val', x: 'Una amiga me dijo que les diera medio antigripal de los míos y lisina, que es natural.' }
    ],
    ask: 'Valentina llama a la clínica. ¿Qué le dice el equipo?',
    opts: [
      { t: 'Pedirle que traiga hoy a los que tengan fiebre, estén decaídos o no coman, y que mientras tanto separe a los enfermos con su propio plato y bebedero', fx: { sab: 4, ani: 4, eco: 4, con: 3 }, set: ['aisla', 'triaje'], ficha: 'soporte' },
      { t: 'Decirle que les dé el antigripal humano a mitad de dosis, como dijo la amiga', fx: { eco: -12, ani: -10, per: -4 }, set: ['paracetamol'], ficha: 'paracetamol' },
      { t: 'Explicarle por qué los antigripales humanos son peligrosos en el gato y por qué la lisina no está recomendada', fx: { eco: 6, con: 4 }, set: ['no_paracetamol', 'no_lisina'], ficha: 'lisina' },
      { t: 'Decirle que compre lisina para los cuatro, por si acaso', fx: { eco: -5, agr: -2 }, set: ['lisina'], ficha: 'lisina' },
      { t: 'Indicar antibiótico a los cuatro desde hoy, para que no se compliquen', fx: { eco: -8, agr: -4 }, set: ['atb_todos'] },
      { t: 'Pedirle que cierre la ventana del baño y no deje entrar al gato de afuera', fx: { ani: 2, sab: 2 }, set: ['ventana'], inv: 'externo' },
      { nivel: 'terreno', t: 'Pedirle a tu supervisor/a que te ayude a decidir a quién citar primero', fx: { coo: 5, sab: 2 }, set: ['triaje'] },
      { nivel: 'fisc', t: 'Citar a Tito y a Greta hoy, preguntar qué antiparasitario usó y pedirle una foto de los parásitos', fx: { sab: 5, eco: 3 }, set: ['triaje'], inv: 'parasito' },
      { nivel: 'reg', t: 'Citar a todos y preguntar por el arenero, las peleas y quién duerme con quién', fx: { sab: 5, con: 2, agr: -2 }, set: ['triaje'], inv: 'estres' },
      { nivel: 'nac', t: 'Ofrecerle a Valentina una consulta para los cuatro gatos, con precio por grupo', fx: { con: 5, agr: 4, coo: 2 }, set: ['triaje'], inv: 'bolsillo' }
    ] },

  { id: 'b1', fase: 1, date: 'Diciembre · la consulta de Tito', place: 'consulta', vista: 'pixel', real: ['rRenal', 'rRetro'],
    lines: [
      { w: 'val', x: 'Lleva tres o cuatro días estornudando en salvas. Anteayer respiró un rato con la boca abierta. Ayer babeaba y dejó la comida seca. Solo acepta snacks húmedos con agua.' },
      { w: 'narr', x: 'Tito pesa 5,3 kilos, con condición corporal 5 de 9 y algo de pérdida de músculo. Tiene 39,7 °C, mucosas rosado pálidas y presión sistólica de 142 mm Hg. El relleno capilar y el pliegue cutáneo tardan más de un segundo. Tiene un linfonodo submandibular aumentado y secreción mucopurulenta en el ojo izquierdo. Solo se vacunó de cachorro y nunca le han hecho un test de retrovirus. Hace años tuvo cálculos urinarios.' },
      { w: 'ant', x: 'Está estable y va mejorando. Le dejo una receta y lo veo en una semana.' }
    ],
    ask: 'Tito tiene fiebre, no come bien y está algo deshidratado. ¿Qué hace el equipo?',
    opts: [
      { t: 'Rehidratarlo hoy, pedir test de retrovirus y perfil renal con orina antes de decidir el meloxicam, y citarlo a control en una semana', fx: { ani: 6, sab: 5, agr: -5, eco: 4 }, inv: 'retro', set: ['hidrata', 'pide_renal'], ficha: 'retro' },
      { t: 'Mandarlo a casa con la receta de la colega y citarlo a control en una semana', fx: { agr: 2, sab: -2 }, set: ['receta_tal_cual_b1'] },
      { t: 'Hospitalizarlo con oxígeno por el episodio de boca abierta', fx: st => (st.ver.bolsillo === 'ajustado' ? { agr: -10, per: -4, ani: 2 } : { agr: -6, per: -3, ani: 3 }), set: ['hosp'] },
      { t: 'Explicarle a Valentina cuándo volver de urgencia: si respira con la boca abierta, se ahoga o deja de comer', fx: { con: 5, ani: 2 }, set: ['alarma'] },
      { t: 'Darle una dosis de corticoide para desinflamar la nariz', fx: { eco: -8, ani: -2 }, set: ['pred'], ficha: 'pred' },
      { nivel: 'terreno', t: 'Pedirle a tu supervisor/a que revise contigo la hidratación de Tito', fx: { coo: 5, sab: 2 }, set: ['hidrata'] },
      { nivel: 'fisc', t: 'Ponerle fluidos subcutáneos hoy, pedir test de retrovirus y explicarle a Valentina los signos de alarma', fx: { ani: 5, con: 3, agr: -3 }, inv: 'retro', set: ['hidrata', 'alarma'] },
      { nivel: 'reg', t: 'Rehidratarlo, pedir perfil renal con SDMA y orina con UPC, y repetir la presión con calma', fx: { ani: 5, sab: 7, agr: -6, eco: 4 }, inv: 'renal', set: ['hidrata', 'pide_renal'] },
      { nivel: 'nac', t: 'Armar un presupuesto por gato y por etapa, con lo urgente de Tito primero', fx: { con: 6, agr: 3 }, inv: 'bolsillo', set: ['hidrata'] }
    ] },

  { id: 'b2', fase: 1, date: 'Diciembre · la receta de Tito', place: 'consulta', vista: 'escena', real: ['rMelox', 'rDoxi', 'rHomeo'],
    lines: [
      { w: 'ant', x: 'Para Tito dejé tres cosas. Doxiciclina: medio comprimido de 100 mg al día por 10 días, con agua. Meloxicam gato: 0,5 mL el primer día y 0,25 mL después, por 5 días. Y un homeopático: un comprimido cada 8 horas por 30 días.' },
      { w: 'jav', get x() { const s = S_(); return s && has(s, 'sabe_renal') ? (s.ver.renal === 'erc' ? 'Llegó el perfil: Tito tiene la creatinina y la SDMA altas.' : 'Llegó el perfil: los riñones de Tito están bien.') : 'Todavía no tenemos la creatinina de Tito.'; } }
    ],
    ask: 'Revisas la receta de Tito antes de entregarla. ¿Qué haces?',
    opts: [
      { t: 'Mantenerla tal cual: la colega lo examinó', fx: st => ({ eco: -6, coo: 2, ani: st.ver.renal === 'erc' ? -4 : -1 }), set: ['melox_tito', 'homeo', 'doxi_agua', 'doxi_tito'], ficha: 'receta' },
      { t: 'Dar la doxiciclina (½ comprimido al día) con comida, suspender el meloxicam hasta que esté hidratado y se conozca su riñón, y quitar el homeopático', fx: { eco: 8, ani: 5, per: 3, coo: -1 }, set: ['doxi_tito', 'doxi_comida', 'sin_melox_tito'], ficha: 'melox' },
      { t: 'Quitar solo el homeopático', fx: st => ({ eco: 2, ani: st.ver.renal === 'erc' ? -3 : 0 }), set: ['melox_tito', 'doxi_tito', 'doxi_agua'], ficha: 'homeo' },
      { t: 'Subir el meloxicam a la dosis de etiqueta, 0,2 mL/kg el primer día, porque está bajo', fx: st => ({ eco: -6, ani: st.ver.renal === 'erc' ? -8 : -3 }), set: ['melox_tito', 'melox_alto'], ficha: 'melox' },
      { t: 'Cambiar la doxiciclina por amoxicilina, que es más barata', fx: st => ({ eco: (st.ver.agente === 'chla' || st.ver.agente === 'myco') ? -6 : 0, agr: 2 }), set: ['amoxi', 'sin_melox_tito'], ficha: 'amoxi' },
      { t: 'Hablar con la Dra. Muñoz para revisar la receta juntos antes de cambiarla', fx: { coo: 6, eco: 3 }, set: ['revisa_colega'] },
      { nivel: 'reg', si: st => has(st, 'sabe_renal'), t: 'Ajustar con el perfil renal: doxiciclina con comida, analgesia sin AINE si tiene ERC y mirtazapina cada 48 horas si no come', fx: st => ({ eco: 8, ani: 5, per: 4, agr: -2 }), set: ['doxi_tito', 'doxi_comida', 'sin_melox_tito', 'mirta'], ficha: 'mirta' }
    ] },

  { id: 'b3', fase: 1, date: 'Diciembre · la receta de Greta', place: 'consulta', vista: 'escena', real: ['rCetir', 'rDoxi'],
    lines: [
      { w: 'val', x: 'Greta estornuda hace una semana, pero come bien y está igual de regalona.' },
      { w: 'narr', x: 'Greta pesa 6,2 kilos, con condición corporal 7 de 9. Está un 20 % sobre su peso ideal, que es de cerca de 5,2 kilos. Tiene 40,3 °C y frecuencia cardíaca de 200. Tiene escamas en el pelo, porque no alcanza a acicalarse bien. No se le midió la presión porque estaba estresada.' },
      { w: 'ant', x: 'A Greta le dejé doxiciclina: tres cuartos de comprimido al día por 15 días, lejos de las comidas. Meloxicam: 1 mL el primer día y 0,6 mL después. Cetirizina de 10 mg al día por 7 días. Y un probiótico.' }
    ],
    ask: '¿Qué hace el equipo con la receta de Greta?',
    opts: [
      { t: 'Mantenerla tal cual', fx: { eco: -5 }, set: ['doxi_lejos', 'cetir10', 'doxi_greta'], ficha: 'receta' },
      { t: 'Dar la doxiciclina con comida, a 10 mg/kg por 7 a 10 días, dejar el meloxicam solo si come y está hidratada, y quitar la cetirizina', fx: { eco: 8, ani: 4, per: 2 }, set: ['doxi_greta', 'doxi_comida', 'melox_greta_ok'], ficha: 'doxi' },
      { t: 'Dejar la doxiciclina en comprimido seco, lejos de la comida, como está', fx: { eco: -4, per: -2 }, set: ['doxi_lejos', 'doxi_seca', 'doxi_greta'], ficha: 'doxi' },
      { t: 'Bajar la cetirizina a 5 mg al día', fx: { eco: 2 }, set: ['cetir5', 'doxi_greta', 'doxi_lejos'], ficha: 'cetir' },
      { t: 'Calcular todo por su peso ideal, sin revisar nada más', fx: { eco: 1, sab: -1 }, set: ['doxi_greta', 'doxi_lejos', 'cetir10'], ficha: 'doxi' },
      { t: 'Sumar a la receta un plan para que Greta baje de peso de a poco, cuando se recupere', fx: { ani: 3, con: 3 }, set: ['plan_peso', 'doxi_greta', 'doxi_lejos'] },
      { nivel: 'fisc', t: 'Enseñarle a Valentina a dar el comprimido con una golosina y una jeringa con agua', fx: { con: 5, per: 3, eco: 4 }, set: ['doxi_greta', 'doxi_comida', 'ensena'], ficha: 'doxi' },
      { nivel: 'nac', t: 'Pedirle a la Dra. Muñoz que las recetas de la clínica pasen por una revisión de dosis antes de entregarse', fx: { coo: 6, eco: 4 }, set: ['revisa_colega', 'doxi_greta', 'doxi_comida'] }
    ] },

  /* ---------- Fase 2 · La casa y el agente ---------- */
  { id: 'c0', fase: 2, date: 'Diciembre · los cuatro gatos', place: 'casa', vista: 'pixel', real: ['rDesinf', 'rSoporte'],
    lines: [
      { w: 'val', get x() { const s = S_(); return 'Ahora Pimienta también estornuda. Limpio con el desinfectante del supermercado, pero no sé si sirve.' + (s && s.ver.estres === 'alto' && has(s, 'sabe_estres') ? ' Y se pelean más que nunca en el arenero.' : ''); } },
      { w: 'jav', x: 'Son cuatro gatos con un arenero, platos compartidos y un catio. Lo que hagamos en la casa pesa tanto como los fármacos.' }
    ],
    ask: '¿Qué hace el equipo con la casa y los cuatro gatos?',
    opts: [
      { t: 'Separar a los enfermos, poner un arenero por gato más uno, lavar a diario platos de cerámica o vidrio, y limpiar con detergente y luego con hipoclorito a 2700 ppm', fx: { ani: 5, eco: 4, per: 3, agr: -2 }, set: ['aisla', 'desinf', 'areneros'], ficha: 'desinf' },
      { t: 'Nebulizar con suero fisiológico, limpiar ojos y nariz, y ofrecer comida tibia y sabrosa', fx: { per: 6, ani: 4 }, set: ['soporte'], ficha: 'soporte' },
      { t: 'Desinfectar solo con el producto que tiene en casa', fx: { sab: -2 }, set: ['desinf_dudoso'] },
      { t: 'Dar antibiótico también a Nube y a Pimienta, sin examinarlos', fx: st => ({ eco: -6, agr: -3, ani: st.ver.agente === 'chla' || st.ver.agente === 'myco' ? 2 : 0 }), set: ['atb_todos'] },
      { t: 'Poner feromonas en enchufe y nada más para el estrés', fx: { per: 1, agr: -2 } },
      { t: 'Preguntar cómo se llevan los gatos y dónde duerme cada uno', fx: { sab: 3, con: 2 }, inv: 'estres' },
      { si: st => !has(st, 'ventana'), t: 'Cerrar la ventana del baño y preguntar si el gato de afuera vuelve', fx: { ani: 2, sab: 2 }, set: ['ventana'], inv: 'externo' },
      { nivel: 'reg', t: 'Escribir un plan por gato (quién recibe qué, cuándo y con qué) con separación, limpieza y control', fx: { coo: 6, eco: 5, ani: 4, agr: -2 }, set: ['aisla', 'desinf', 'soporte', 'plan_gatos'], ficha: 'desinf' }
    ] },

  { id: 'c1', fase: 2, date: 'Diciembre · qué los enfermó', place: 'laboratorio', vista: 'escena', real: ['rFhv', 'rAmoxi'],
    lines: [
      { w: 'ant', x: 'Para saber qué los enfermó, podemos tomar un PCR. Pero en un brote, un solo gato puede engañarnos.' },
      { w: 'val', x: '¿Y no sirve con hacérselo a uno? Son cuatro.' }
    ],
    ask: '¿Cómo busca el equipo el agente del brote?',
    opts: [
      { t: 'Tomar PCR de hisopado conjuntival y orofaríngeo a tres gatos afectados, y hacer test de retrovirus a los cuatro', fx: st => ({ sab: 6, agr: st.ver.bolsillo === 'ajustado' ? -6 : -4 }), inv: 'agente', set: ['pcr_varios', 'retro_todos'], ficha: 'vacuna' },
      { t: 'Tomar PCR a un solo gato, que es lo más barato', fx: { sab: -1, agr: -2 }, set: ['pcr_uno'] },
      { t: 'No tomar PCR y decidir por los signos de cada gato', fx: { agr: 2, sab: -3 }, set: ['sin_pcr'] },
      { si: st => !has(st, 'sabe_retro'), t: 'Hacer test de retrovirus a los cuatro gatos', fx: { sab: 4, agr: -3 }, inv: 'retro', ficha: 'retro' },
      { si: st => !has(st, 'sabe_parasito'), t: 'Pedir una foto de los parásitos y un coproparasitario', fx: { sab: 3, agr: -1 }, inv: 'parasito' },
      { t: 'Presentar el brote en la reunión clínica del equipo', fx: { coo: 8, sab: 1 }, set: ['mesa'] },
      { nivel: 'reg', t: 'Tomar PCR a varios gatos y hacer test de retrovirus a todos y un coproparasitario, en una sola visita', fx: { sab: 8, agr: -6, coo: 2 }, inv: 'agente', set: ['pcr_varios', 'retro_todos'] }
    ] },

  { id: 'c2h', fase: 2, date: 'Diciembre · herpesvirus', place: 'consulta', vista: 'escena', real: ['rFamci', 'rLisina'], solo: st => st.ver.agente === 'fhv',
    lines: [
      { w: 'ant', get x() { const s = S_(); return s && has(s, 'sabe_agente') ? 'Es herpesvirus, y Greta tiene una úlcera en el ojo. Ahora sabemos qué tratar.' : 'No sabemos cuál es el agente, pero el ojo de Greta se ve peor y Nube no para de estornudar.'; } }
    ],
    ask: '¿Cómo trata el equipo a los gatos?',
    opts: [
      { si: st => has(st, 'sabe_agente'), t: 'Dar famciclovir 90 mg/kg cada 12 horas a Greta por la úlcera, y cuidados de enfermería a todos', fx: st => ({ ani: 8, eco: 6, per: 4, agr: st.ver.bolsillo === 'ajustado' ? -6 : -4 }), set: ['famci', 'soporte_fhv'], ficha: 'famci' },
      { t: 'Dar a todos cuidados de enfermería, nebulización y comida tibia, y controlar el ojo de Greta', fx: { ani: 5, per: 5, eco: 4 }, set: ['soporte_fhv'], ficha: 'soporte' },
      { t: 'Dar lisina a los cuatro', fx: { eco: -5, agr: -2 }, set: ['lisina'], ficha: 'lisina' },
      { t: 'Dar prednisolona para bajar la inflamación de la nariz', fx: { eco: -8, ani: -4 }, set: ['pred'], ficha: 'pred' },
      { t: 'Dar interferón a los cuatro', fx: { eco: -3, agr: -5 }, set: ['interferon'] },
      { nivel: 'reg', si: st => has(st, 'sabe_agente'), t: 'Dar famciclovir a 90 mg/kg cada 12 horas a Greta y cuidados a todos, y suspender el antibiótico a quien no tenga secreción mucopurulenta con fiebre', fx: { ani: 8, eco: 8, agr: -4 }, set: ['famci', 'soporte_fhv', 'quita_atb'], ficha: 'famci' }
    ] },

  { id: 'c2c', fase: 2, date: 'Diciembre · calicivirus', place: 'consulta', vista: 'escena', real: ['rFcv', 'rVacuna'], solo: st => st.ver.agente === 'fcv',
    lines: [
      { w: 'val', x: 'Pimienta babea, se le cae la comida de la boca y lleva dos días sin comer casi nada.' },
      { w: 'ant', get x() { const s = S_(); return s && has(s, 'sabe_agente') ? 'Es calicivirus. Pimienta tiene úlceras en la lengua y el paladar.' : 'Pimienta tiene úlceras en la boca. Sin PCR no sabemos qué es, pero así se ve el calicivirus.'; } }
    ],
    ask: '¿Cómo trata el equipo a Pimienta?',
    opts: [
      { t: 'Rehidratarlo con fluidos, darle analgesia y comida blanda y tibia, y ponerle una sonda si no come al tercer día', fx: { ani: 8, per: 6, eco: 5, agr: -4 }, set: ['soporte_fcv', 'soporte'], ficha: 'soporte' },
      { t: 'Darle meloxicam hoy, aunque está deshidratado y no come', fx: { eco: -6, ani: -5 }, set: ['melox_deshid'], ficha: 'melox' },
      { t: 'Darle antibiótico y esperar a que coma solo', fx: { eco: -4, ani: -4 }, set: ['espera_comer'] },
      { t: 'Darle interferón para tratar el virus', fx: { eco: -4, agr: -5 }, set: ['interferon'] },
      { t: 'Ponerle mirtazapina en la oreja y darle comida blanda', fx: { per: 3, ani: 3, eco: 2 }, set: ['mirta'], ficha: 'mirta' },
      { nivel: 'reg', t: 'Rehidratarlo primero, darle meloxicam si ya come, nebulizarlo y ponerle una sonda esofágica si no come al tercer día', fx: { ani: 9, per: 6, eco: 7, agr: -5 }, set: ['soporte_fcv', 'soporte'], ficha: 'melox' }
    ] },

  { id: 'c2l', fase: 2, date: 'Diciembre · Chlamydia', place: 'consulta', vista: 'escena', real: ['rChla'], solo: st => st.ver.agente === 'chla',
    lines: [
      { w: 'ant', get x() { const s = S_(); return s && has(s, 'sabe_agente') ? 'Es Chlamydia felis. Pimienta tiene una conjuntivitis intensa en los dos ojos.' : 'Pimienta tiene los dos ojos rojos e hinchados. Sin PCR no sabemos qué es.'; } }
    ],
    ask: '¿Cómo trata el equipo a los gatos?',
    opts: [
      { t: 'Dar doxiciclina 10 mg/kg una vez al día, con comida, a los cuatro gatos por al menos 4 semanas', fx: { ani: 9, eco: 6, agr: -4 }, set: ['doxi_4sem'], ficha: 'chla' },
      { t: 'Dar doxiciclina solo a Pimienta por 10 días', fx: { ani: 4, eco: 1 }, set: ['doxi_corta'], ficha: 'chla' },
      { t: 'Dar amoxicilina a todos', fx: { eco: -6, ani: -2 }, set: ['amoxi'], ficha: 'amoxi' },
      { t: 'Poner solo colirio en los ojos', fx: { ani: -2, eco: -2 }, set: ['solo_colirio'] },
      { nivel: 'reg', t: 'Dar doxiciclina a los cuatro por 4 semanas, con comida, y citar a control para decidir si sigue', fx: { ani: 9, eco: 7, sab: 3, agr: -4 }, set: ['doxi_4sem', 'control_chla'], ficha: 'chla' }
    ] },

  { id: 'c2m', fase: 2, date: 'Diciembre · Mycoplasma', place: 'consulta', vista: 'escena', real: ['rAmoxi'], solo: st => st.ver.agente === 'myco',
    lines: [
      { w: 'ant', get x() { const s = S_(); return s && has(s, 'sabe_agente') ? 'Es Mycoplasma felis. Ahora sabemos qué antibiótico sirve y cuál no.' : 'Siguen con secreción espesa. Sin PCR no sabemos qué bacteria es.'; } }
    ],
    ask: '¿Cómo trata el equipo a los gatos?',
    opts: [
      { t: 'Dar doxiciclina 10 mg/kg una vez al día con comida, por 7 a 10 días, a los que tengan secreción mucopurulenta con fiebre o decaimiento', fx: { ani: 8, eco: 7 }, set: ['doxi_myco'], ficha: 'doxi' },
      { t: 'Dar amoxicilina a todos', fx: { eco: -6, ani: -3 }, set: ['amoxi'], ficha: 'amoxi' },
      { t: 'Dar doxiciclina a los cuatro por 4 semanas, por si acaso', fx: { ani: 6, eco: -2, agr: -3 }, set: ['doxi_myco'] },
      { t: 'Poner un antibiótico inyectable de larga acción para no tener que dar comprimidos', fx: { eco: -4, con: 2 }, set: ['inyectable'] },
      { nivel: 'reg', t: 'Dar doxiciclina a quien la necesite y, si alguno no responde en 7 a 10 días, estudiar más en vez de cambiar a ciegas', fx: { ani: 8, eco: 8, sab: 3 }, set: ['doxi_myco', 'estudia_mas'], ficha: 'doxi' }
    ] },

  { id: 'c3', fase: 2, date: 'Enero · el control', place: 'consulta', vista: 'escena', real: ['rParasitos', 'rRetro'],
    lines: [
      { w: 'ant', get x() { const s = S_(); if (s && has(s, 'ira')) return 'Tito empeoró después del meloxicam: dejó de comer y la creatinina subió.'; return 'Los gatos están mejor. Nos quedan pendientes los riñones de Tito, los retrovirus y los parásitos.'; } },
      { w: 'val', x: 'Les di a todos las gotas antiparasitarias que tenía, las del gato. ¿Eso no basta?' }
    ],
    ask: '¿Qué hace el equipo en el control de enero?',
    opts: [
      { si: st => !has(st, 'sabe_renal'), t: 'Pedir perfil renal con SDMA y orina con UPC a Tito, ya hidratado', fx: { sab: 5, agr: -4 }, inv: 'renal' },
      { si: st => !has(st, 'sabe_parasito'), t: 'Preguntar qué parásito vio y revisar las gotas que usó', fx: { sab: 4, eco: 3 }, inv: 'parasito', ficha: 'prazi' },
      { si: st => has(st, 'sabe_parasito') && st.ver.parasito === 'dipy', t: 'Dar praziquantel 5 mg/kg a los cuatro y controlar las pulgas de toda la casa', fx: { eco: 6, ani: 3, agr: -2 }, set: ['prazi', 'pulgas'], ficha: 'prazi' },
      { t: 'Repetir las mismas gotas a todos por si quedaron parásitos', fx: st => (st.ver.parasito === 'dipy' ? { eco: -4 } : { eco: 1 }), set: ['repite_gotas'] },
      { si: st => !has(st, 'sabe_retro'), t: 'Hacer test de retrovirus a los cuatro', fx: { sab: 4, agr: -3 }, inv: 'retro', ficha: 'retro' },
      { si: st => has(st, 'ira'), t: 'Hospitalizar a Tito con fluidos y suspender el meloxicam', fx: { ani: 6, agr: -6, eco: 3 }, set: ['hosp_ira'] },
      { t: 'Dar el alta a todos: ya no estornudan', fx: { sab: -3 }, set: ['alta_rapida'] },
      { nivel: 'nac', t: 'Agendar los controles de Tito por su riñón y su presión, y las vacunas de los cuatro cuando estén sanos', fx: { coo: 5, ani: 3, agr: -2 }, set: ['vacuna_plan', 'control_tito'], ficha: 'vacuna' }
    ] },

  /* ---------- Fase 3 · Los meses siguientes ---------- */
  { id: 'm0', fase: 3, date: 'Marzo · una semana difícil', place: 'casa', vista: 'pixel', real: ['rFhv'],
    lines: [
      { w: 'val', x: 'La próxima semana me cambio de departamento y llega mi hermana con su perro por unos días. ¿Cómo lo hago con los cuatro?' }
    ],
    ask: '¿Qué le aconseja el equipo para la mudanza?',
    opts: [
      { t: 'Darle a cada gato una pieza tranquila con su arenero y sus cosas con su olor, hacer la mudanza de a poco y no traer gatos nuevos', fx: { per: 6, ani: 3, con: 3 }, set: ['manejo_estres'] },
      { t: 'Ponerles un corticoide de depósito para que no se enfermen con el estrés', fx: { eco: -10, ani: -4 }, set: ['pred'], ficha: 'pred' },
      { t: 'Darles lisina en la comida durante la mudanza', fx: { eco: -5 }, set: ['lisina'], ficha: 'lisina' },
      { t: 'No hacer nada especial: ya están sanos', fx: { sab: -2 } },
      { t: 'Vacunarlos esa misma semana', fx: { ani: 1, per: -2 }, set: ['vacuna_estres'], ficha: 'vacuna' },
      { nivel: 'reg', t: 'Armar un plan de mudanza por gato, separar al perro de los gatos y pedirle que avise si alguno vuelve a estornudar', fx: { per: 5, ani: 4, coo: 3 }, set: ['manejo_estres', 'alarma'] }
    ] },

  { id: 'k0', fase: 3, date: 'Marzo · otra vez', place: 'urgencia', vista: 'escena', real: ['rFhv', 'rSoporte'], solo: st => has(st, 'recaida') && vivo(st),
    lines: [
      { w: 'tom', get x() { const s = S_(); if (!s) return 'Volvió a enfermar.'; return (s.ver.agente === 'fcv' ? 'Pimienta tiene úlceras otra vez y no come.' : 'Greta tiene fiebre, secreción espesa y no come hace dos días.') + ' Hay que decidir qué hacer.'; } }
    ],
    ask: 'Uno de los gatos recae. ¿Qué hace el equipo?',
    opts: [
      { t: 'Hacerle un examen completo, darle cuidados de enfermería y darle antibiótico solo si tiene fiebre o decaimiento con secreción mucopurulenta', fx: { ani: 7, eco: 6, per: 4, agr: -3 }, set: ['recaida_bien', 'soporte'], ficha: 'soporte' },
      { t: 'Repetir la misma receta del primer brote, sin examinar', fx: { eco: -5, sab: -3 }, set: ['repite_receta'], ficha: 'receta' },
      { t: 'Darle prednisolona para cortar la inflamación', fx: { eco: -8, ani: -6 }, set: ['pred'], ficha: 'pred' },
      { si: st => st.ver.agente === 'fhv', t: 'Darle famciclovir 90 mg/kg cada 12 horas y cuidados de enfermería', fx: { ani: 7, eco: 5, agr: -5 }, set: ['famci', 'recaida_bien'], ficha: 'famci' },
      { t: 'Hospitalizarlo con fluidos, y con sonda de alimentación si no come al tercer día', fx: st => ({ ani: 8, per: -2, agr: st.ver.bolsillo === 'ajustado' ? -10 : -6 }), set: ['recaida_bien', 'hosp'], ficha: 'soporte' },
      { si: st => st.ver.retro === 'felv' && has(st, 'sabe_retro'), t: 'Conversar con Valentina sobre la calidad de vida de Nube y una despedida sin dolor', fx: { con: 3, per: 3 }, set: ['eutanasia'] }
    ] },

  { id: 'k1', fase: 3, date: 'Abril · la nariz que no se seca', place: 'consulta', vista: 'escena', real: ['rIscaid'], solo: st => has(st, 'recaida') && vivo(st),
    lines: [
      { w: 'val', get x() { const s = S_(); return s && s.ind.ani >= 45 ? 'Ya come, pero sigue con un poco de secreción en la nariz.' : 'Lleva más de un mes con la nariz tapada y respira con ruido.'; } }
    ],
    ask: 'La secreción dura más de 10 días. ¿Qué hace el equipo?',
    opts: [
      { t: 'Buscar otras causas de enfermedad crónica (boca, dientes, cuerpo extraño, pólipos) y derivar a estudio si no se encuentra', fx: { sab: 6, eco: 5, agr: -5 }, set: ['estudia_mas', 'alta'] },
      { t: 'Cambiar de antibiótico cada semana hasta que se seque', fx: { eco: -8, agr: -4 }, set: ['rota_atb'] },
      { t: 'Nebulizar con suero y citar a control en un mes', fx: { per: 3, ani: 1 }, set: ['alta'] },
      { t: 'Conversar con Valentina sobre qué significa ser portador y cuándo volver', fx: { con: 5, sab: 2 }, set: ['alta', 'alarma'] }
    ] },

  { id: 's0', fase: 3, date: 'Junio · seis meses después', place: 'consulta', vista: 'pixel', real: ['rVacuna', 'rRenal'], solo: st => !has(st, 'recaida'),
    lines: [
      { w: 'val', x: 'Están todos bien. Tito duerme más, pero come. Greta sigue gordita.' },
      { w: 'ant', x: 'Es el control de los seis meses. ¿Qué revisamos?' }
    ],
    ask: '¿Qué hace el equipo en el control?',
    opts: [
      { t: 'Vacunar a los cuatro contra herpesvirus y calicivirus, medir la presión y pedir el perfil renal de Tito, y pesar a Greta', fx: { ani: 5, sab: 4, eco: 4, agr: -4 }, set: ['vacuna_plan', 'control6'], ficha: 'vacuna' },
      { t: 'No hacer nada: ya pasó', fx: { sab: -4 }, set: ['sin_control'] },
      { si: st => has(st, 'sabe_renal') && st.ver.renal === 'erc', t: 'Armar un plan para la ERC de Tito con su presión y su orina, según el capítulo 21', fx: { ani: 5, eco: 4, agr: -3 }, set: ['plan_erc', 'control6'] },
      { si: st => !has(st, 'plan_peso'), t: 'Armar un plan para que Greta baje de peso de a poco', fx: { ani: 3, con: 2 }, set: ['plan_peso'] },
      { t: 'Revisar la boca de Tito, que tenía cálculo y gingivitis', fx: { ani: 2, per: 2, agr: -2 } }
    ] },

  { id: 'f0', fase: 3, date: 'Diciembre siguiente · un año después', place: 'casa', vista: 'pixel', real: ['rRetro'], solo: st => vivo(st),
    lines: [
      { w: 'val', get x() { const s = S_(); if (s && has(s, 'cuatro_mal')) return 'Tienen días buenos y malos. Greta estornuda cada vez que algo cambia en la casa.'; return s && s.ind.ani >= 55 ? 'Hace un año estaban los cuatro estornudando. Ahora se pelean por el sol del catio.' : 'Están mejor, pero Tito ya no es el mismo.'; } }
    ],
    ask: 'Un año después, ¿qué hace el equipo?',
    opts: [
      { t: 'Hacer el control anual de los cuatro, reforzar las vacunas y repasar con Valentina las señales de alarma', fx: { sab: 4, con: 5, ani: 3 }, set: ['control6'] },
      { t: 'Darles el alta definitiva', fx: { sab: -4, con: -2 }, set: ['sin_control'] },
      { t: 'Escribir el caso para la reunión clínica: qué funcionó y qué no', fx: { coo: 6, eco: 3 } },
      { t: 'Ofrecerle a Valentina una guía para recibir un gato nuevo: cuarentena de 3 semanas y test', fx: { con: 4, ani: 2 }, set: ['guia_nuevo'], ficha: 'desinf' }
    ] },

  { id: 'f1', fase: 3, date: 'Cierre del año', place: 'sala', vista: 'mapa', real: [],
    lines: [
      { w: 'mar', x: 'Este año vimos muchas casas con varios gatos estornudando. ¿Qué aprendemos como clínica?' }
    ],
    ask: '¿Qué deja el caso de los cuatro gatos en la clínica?',
    opts: [
      { t: 'Escribir una pauta: cuándo dar antibiótico, doxiciclina con comida y dosis por gato', fx: { eco: 6, coo: 5 }, set: ['pauta'] },
      { t: 'Revisar las recetas de AINE en gatos mayores antes de entregarlas', fx: { eco: 5, coo: 4 }, set: ['pauta_aine'] },
      { t: 'No cambiar nada: cada caso es distinto', fx: { coo: -4 } },
      { t: 'Dar una charla para tutores con varios gatos', fx: { con: 5, coo: 2 } }
    ] }
];

/* Sucesos: se disparan solos según lo que hiciste o dejaste de hacer. Todos son inventados. */
const EVENTS = [
  { id: 'e_antigripal', after: 'b0', vista: 'escena', cd: 'Valentina le dio un antigripal humano a Nube',
    when: st => has(st, 'paracetamol'), fx: { ani: -6, con: -4 }, set: ['intox'],
    lines: [{ w: 'val', x: 'A Nube se le hinchó la cara y tiene las encías color café. Respira muy mal.' }, { w: 'narr', x: 'Este suceso es inventado para el juego. La intoxicación por paracetamol en el gato sí está descrita (capítulo 32).' }] },
  { id: 'e_externo', after: 'b1', vista: 'escena', cd: 'El gato de afuera volvió a entrar',
    when: st => st.ver.externo === 'vuelve' && !has(st, 'ventana'), fx: { ani: -3 }, set: ['reentra'],
    lines: [{ w: 'val', x: 'Anoche volvió a entrar el gato de afuera. Comió del plato de Pimienta.' }, { w: 'narr', x: 'Este suceso es inventado para el juego.' }] },
  { id: 'e_ahogo', after: 'b1', vista: 'escena', cd: 'Tito volvió a respirar con la boca abierta y nadie le explicó a Valentina cuándo volver',
    when: st => !has(st, 'alarma') && !has(st, 'hosp') && !has(st, 'hidrata'), fx: { ani: -6, con: -4 }, set: ['urgencia_noche'],
    lines: [{ w: 'val', x: 'Son las dos de la mañana. Tito respira con la boca abierta otra vez. ¿Lo llevo a la urgencia?' }, { w: 'narr', x: 'Este suceso es inventado para el juego.' }] },
  { id: 'e_rinon', after: 'b2', vista: 'escena', cd: 'Tito recibió meloxicam con los riñones enfermos y sin hidratar bien',
    when: st => meloxTito(st) && st.ver.renal === 'erc' && (!has(st, 'hidrata') || has(st, 'melox_alto')), fx: { ani: -10, per: -4 }, set: ['ira'],
    lines: [{ w: 'val', x: 'Tito vomita, toma mucha agua y dejó de comer del todo.' }, { w: 'narr', x: 'Este suceso es inventado para el juego. El riesgo renal del meloxicam en el gato deshidratado o con disfunción renal sí está en su etiqueta.' }] },
  { id: 'e_rinon2', after: 'b2', vista: 'escena', cd: 'Tito recibió meloxicam con los riñones enfermos',
    when: st => meloxTito(st) && st.ver.renal === 'erc' && !has(st, 'ira'), fx: { ani: -4 }, set: ['ira'],
    lines: [{ w: 'jav', x: 'Tito está decaído y orina más de lo normal desde que empezó el meloxicam.' }, { w: 'narr', x: 'Este suceso es inventado para el juego.' }] },
  { id: 'e_esofago', after: 'b3', vista: 'escena', cd: 'Greta recibió la doxiciclina en comprimido seco y lejos de la comida',
    when: st => has(st, 'doxi_seca') || (has(st, 'doxi_lejos') && !has(st, 'doxi_comida') && !has(st, 'ensena')), fx: { per: -5, ani: -4 }, set: ['esofagitis'],
    lines: [{ w: 'val', x: 'Greta babea, traga raro y no quiere comer. Parece que le duele.' }, { w: 'narr', x: 'Este suceso es inventado para el juego. La esofagitis por doxiciclina en el gato sí está descrita (ISCAID 2017, capítulo 5).' }] },
  { id: 'e_cetir', after: 'b3', vista: 'escena', cd: 'Greta recibió el doble de la dosis de cetirizina estudiada en gatos',
    when: st => has(st, 'cetir10'), fx: { per: -2 }, set: [],
    lines: [{ w: 'val', x: 'Greta anda medio dormida y sigue estornudando igual.' }, { w: 'narr', x: 'Este suceso es inventado para el juego.' }] },
  { id: 'e_contagio', after: 'c0', vista: 'escena', cd: 'Nadie separó a los gatos ni desinfectó con un producto eficaz',
    when: st => !has(st, 'aisla') && !has(st, 'desinf'), fx: { ani: -6, per: -3 }, set: ['contagio'],
    lines: [{ w: 'val', x: 'Ahora están los cuatro con los ojos pegados y Pimienta casi no come.' }, { w: 'narr', x: 'Este suceso es inventado para el juego. La persistencia del calicivirus en superficies y su resistencia a muchos desinfectantes sí están descritas (ABCD 2022).' }] },
  { id: 'e_pelea', after: 'c0', vista: 'escena', cd: 'Había mucho estrés en la casa y un solo arenero',
    when: st => st.ver.estres === 'alto' && !has(st, 'areneros'), fx: { per: -4 }, set: [],
    lines: [{ w: 'val', x: 'Greta y Pimienta se pelearon en el arenero. Tito no sale del dormitorio.' }, { w: 'narr', x: 'Este suceso es inventado para el juego.' }] },
  { id: 'e_amoxi', after: 'c2m', vista: 'escena', cd: 'Era Mycoplasma y recibieron amoxicilina',
    when: st => has(st, 'amoxi') && !has(st, 'doxi_myco'), fx: { ani: -6, con: -3 }, set: [],
    lines: [{ w: 'val', x: 'Llevan una semana con el antibiótico y siguen igual de mocosos.' }, { w: 'narr', x: 'Este suceso es inventado para el juego. Las guías ISCAID sí dicen que la amoxicilina no sirve contra Mycoplasma.' }] },
  { id: 'e_amoxi2', after: 'c2l', vista: 'escena', cd: 'Era Chlamydia y no recibieron doxiciclina el tiempo suficiente',
    when: st => !has(st, 'doxi_4sem'), fx: { ani: -4 }, set: [],
    lines: [{ w: 'val', x: 'A Pimienta se le enrojecieron los ojos otra vez, y ahora Nube también.' }, { w: 'narr', x: 'Este suceso es inventado para el juego.' }] },
  { id: 'e_ayuno', after: 'c2c', vista: 'escena', cd: 'Pimienta pasó días sin comer y nadie aseguró que comiera',
    when: st => has(st, 'espera_comer') || has(st, 'melox_deshid'), fx: { ani: -7, per: -4 }, set: [],
    lines: [{ w: 'jav', x: 'Pimienta lleva cuatro días sin comer. Bajó 300 gramos y está muy decaído.' }, { w: 'narr', x: 'Este suceso es inventado para el juego.' }] },
  { id: 'e_lisina', after: 'c2h', vista: 'escena', cd: 'Los gatos recibieron lisina',
    when: st => has(st, 'lisina'), fx: { ani: -2 }, set: [],
    lines: [{ w: 'val', x: 'Les di la lisina todos los días, pero siguen estornudando.' }, { w: 'narr', x: 'Este suceso es inventado para el juego. Sí está descrito que la lisina no sirve y que en un refugio se asoció a más enfermedad (Bol y Bunnik 2015).' }] },
  { id: 'e_tenia', after: 'c3', vista: 'escena', cd: 'Era Dipylidium y nadie dio praziquantel ni controló las pulgas',
    when: st => st.ver.parasito === 'dipy' && !has(st, 'prazi'), fx: { ani: -2, con: -2 }, set: ['tenia'],
    lines: [{ w: 'val', x: 'Otra vez esos granitos blancos que se mueven cerca de la cola de Greta.' }, { w: 'narr', x: 'Este suceso es inventado para el juego. Sin praziquantel y control de pulgas, el Dipylidium vuelve (CAPC).' }] },
  { id: 'e_recaida', after: 'm0', vista: 'escena', cd: 'Se sumaron el agente, el tratamiento, el estrés, los corticoides, un retrovirus o el gato de afuera',
    when: st => recaida(st), fx: {}, set: ['recaida'],
    lines: [{ w: 'narr', x: 'Pasa la mudanza. Una semana después, uno de los gatos vuelve a estornudar y deja de comer. Este suceso es del juego.' }] },
  { id: 'e_estable', after: 'm0', vista: 'escena', cd: 'Los gatos se mantuvieron sanos',
    when: st => !recaida(st), fx: { ani: 6 }, set: ['estable'],
    lines: [{ w: 'narr', x: 'Pasa la mudanza. Los cuatro gatos exploran la casa nueva y nadie estornuda. Este suceso es del juego.' }] },
  { id: 'e_rota', after: 'k1', vista: 'escena', cd: 'Se cambió de antibiótico sin estudiar la causa',
    when: st => has(st, 'rota_atb'), fx: { ani: -3, agr: -4 }, set: ['cuatro_mal'],
    lines: [{ w: 'val', x: 'Ya van tres antibióticos y la nariz sigue igual. Ya no sé qué darle.' }, { w: 'narr', x: 'Este suceso es inventado para el juego.' }] },
  { id: 'e_cuenta', after: 'k0', vista: 'escena', cd: 'Se hospitalizó sin plan y Valentina podía gastar poco',
    when: st => has(st, 'hosp') && st.ver.bolsillo === 'ajustado' && !has(st, 'sabe_bolsillo'), fx: { agr: -8, con: -5 }, set: ['deuda'],
    lines: [{ w: 'val', x: 'Me llegó la cuenta. Nadie me dijo cuánto iba a costar.' }] },
  { id: 'e_muere1', after: 'b2', vista: 'escena', cd: 'La salud de los gatos cayó a 20 o menos al empezar el tratamiento',
    when: st => st.ind.ani <= 20, fx: { con: -4 }, set: ['muerte'],
    lines: [{ w: 'tom', x: 'Tito llegó a la urgencia sin orinar. No alcanzamos a sacarlo.' }, { w: 'narr', x: 'Este suceso es del juego.' }] },
  { id: 'e_muere2', after: 'c3', vista: 'escena', cd: 'La salud de los gatos cayó a 20 o menos en la casa',
    when: st => st.ind.ani <= 20 && !has(st, 'muerte'), fx: { con: -4 }, set: ['muerte'],
    lines: [{ w: 'val', get x() { const s = S_(); return s && s.ver.agente === 'fcv' ? 'Pimienta murió anoche. No volvió a comer.' : 'Tito murió esta madrugada. Estaba muy débil.'; } }, { w: 'narr', x: 'Este suceso es del juego.' }] },
  { id: 'e_muere3', after: 'k0', vista: 'escena', cd: 'La salud de los gatos cayó a 20 o menos en la recaída',
    when: st => st.ind.ani <= 20 && !has(st, 'eutanasia') && !has(st, 'muerte'), fx: { con: -4 }, set: ['muerte'],
    lines: [{ w: 'tom', x: 'Hicimos lo que pudimos. No sobrevivió a la recaída.' }, { w: 'narr', x: 'Este suceso es del juego.' }] }
];

/* Finales: se revisan en este orden. Los marcados «pronto» pueden ocurrir antes de terminar. */
const ENDINGS = [
  { id: 'colapso', tipo: 'colapso', pronto: true, t: 'Se nos fue de las manos', cd: 'Dos o más indicadores en 20 o menos, entre salud de los gatos, bienestar, confianza, información clínica, trabajo en equipo y economía de Valentina (se revisa después de cada decisión)',
    when: st => ['ani', 'per', 'con', 'sab', 'coo', 'agr'].filter(k => st.ind[k] <= 20).length >= 2,
    x: 'Cada decisión pendiente se sumó a la siguiente. Cuatro gatos enfermos, recetas que nadie revisó, cuentas y una casa con estrés terminaron decidiendo por todos.' },
  { id: 'murio', tipo: 'triste', pronto: true, t: 'Uno de los gatos murió', cd: 'Uno de los gatos murió durante el brote o la recaída',
    when: st => has(st, 'muerte'),
    x: 'Uno de los gatos de Valentina no sobrevivió. Algunas cosas no se podían cambiar: el gato de afuera, el virus y los años de Tito. Otras sí: el AINE en un gato deshidratado, los días sin comer y el antibiótico que no servía para ese agente.' },
  { id: 'despedida', tipo: 'abierto', pronto: true, t: 'Una despedida sin dolor', cd: 'Eutanasia humanitaria con bienestar en 45 o más y confianza en 50 o más',
    when: st => has(st, 'eutanasia') && st.ind.per >= 45 && st.ind.con >= 50,
    x: 'Nube se fue tranquila, en brazos de Valentina. No hubo un final feliz, pero sí uno cuidado: Valentina entendió qué era la leucemia felina y decidió con la información en la mano.' },
  { id: 'despedida_dura', tipo: 'triste', pronto: true, t: 'Una despedida apurada', cd: 'Eutanasia con bienestar bajo 45 o confianza bajo 50',
    when: st => has(st, 'eutanasia'),
    x: 'Nube se fue en medio de la prisa. Valentina sigue preguntándose si había otra forma.' },
  { id: 'deuda', tipo: 'triste', t: 'Los gatos están bien, pero Valentina quedó endeudada', cd: 'Economía de Valentina en 25 o menos',
    when: st => st.ind.agr <= 25,
    x: 'Los cuatro gatos están en casa, pero Valentina paga la cuenta en cuotas. La próxima vez que estornuden, quizás espere demasiado antes de volver.' },
  { id: 'sin_volver', tipo: 'abierto', t: 'Valentina no volvió', cd: 'Confianza de Valentina en 25 o menos',
    when: st => st.ind.con <= 25,
    x: 'Valentina no volvió a la clínica. Nadie sabe si Tito tiene controlados sus riñones ni si los gatos se vacunaron.' },
  { id: 'rinon', tipo: 'abierto', t: 'Tito y sus riñones', cd: 'Tito tuvo daño renal después del meloxicam y sigue vivo',
    when: st => has(st, 'ira') && vivo(st),
    x: 'El brote pasó, pero Tito quedó con los riñones más dañados que antes del meloxicam. Ahora necesita controles y una dieta renal. Un perfil renal antes del AINE habría cambiado esa receta.' },
  { id: 'cronico', tipo: 'abierto', t: 'Una nariz que no se seca', cd: 'Hubo recaída y se cambió de antibiótico sin estudiar',
    when: st => has(st, 'cuatro_mal'),
    x: 'Greta sigue con la nariz tapada. Cada antibiótico ayudó un poco y después nada. Nadie le miró la nariz por dentro.' },
  { id: 'volvio', tipo: 'feliz', t: 'Volvieron de la recaída', cd: 'Hubo recaída, se manejó bien y la salud de los gatos quedó en 45 o más',
    when: st => has(st, 'recaida') && has(st, 'recaida_bien') && st.ind.ani >= 45,
    x: 'Uno de los gatos recayó con la mudanza, como pasa con los portadores. Esta vez el equipo sabía qué mirar y Valentina sabía cuándo volver. En dos semanas estaba comiendo.' },
  { id: 'cuatro', tipo: 'feliz', t: 'Cuatro gatos y un catio', cd: 'Sin recaída, con el agente tratado como corresponde, salud de los gatos en 55 o más y uso racional de fármacos en 55 o más',
    when: st => !has(st, 'recaida') && agenteTratado(st) && st.ind.ani >= 55 && st.ind.eco >= 55,
    x: 'Los cuatro gatos se recuperaron. Algunos quedarán como portadores, y el equipo se lo explicó a Valentina. Con cada fármaco revisado, un arenero por gato y las vacunas al día, la casa volvió a estar tranquila. Ahora solo se pelean por el sol del catio.' },
  { id: 'sin_saber', tipo: 'abierto', t: 'Sin saber qué los enfermó', cd: 'El equipo nunca supo el agente del brote',
    when: st => !has(st, 'sabe_agente'),
    x: 'Los gatos mejoraron, pero nadie sabe qué los enfermó. Si vuelven a estornudar, el equipo empezará de cero.' },
  { id: 'abierto', tipo: 'abierto', t: 'Siguen en control', cd: 'Ninguno de los anteriores',
    when: () => true,
    x: 'Hubo aciertos y hubo costos. Los cuatro gatos siguen en casa. Lo que no se resolvió esta vez volverá a aparecer en el próximo control.' }
];

/* Reunión clínica: se toma una vez, cuando el equipo presenta el caso */
const MESA_DEC = {
  ask: 'Reunión clínica del equipo: ¿qué acuerdan para los brotes respiratorios en casas con varios gatos?',
  opts: [
    { t: 'Dar antibiótico solo con fiebre, decaimiento o falta de apetito y secreción mucopurulenta, con doxiciclina como primera opción', fx: { eco: 6, sab: 2 }, set: ['pauta'], abre: 'Ningún gato de Valentina recibirá antibiótico sin indicación.' },
    { t: 'Revisar toda receta con AINE en gatos mayores: hidratación y riñón primero', fx: { eco: 5, ani: 2 }, set: ['pauta_aine', 'sin_melox_tito'], abre: 'Tito no recibirá meloxicam hasta conocer su riñón.' },
    { t: 'Tomar PCR a varios gatos en cada brote, no a uno solo', fx: { sab: 4, coo: 3 }, set: ['pcr_varios'], abre: 'El agente del brote se buscará en tres gatos.' },
    { t: 'Entregar una hoja a los tutores: cómo separar, cómo limpiar con un desinfectante eficaz y cuándo volver', fx: { con: 4, coo: 3 }, set: ['aisla', 'desinf', 'alarma'], abre: 'Valentina sabrá cómo limpiar la casa y cuándo volver.' }
  ]
};

/* Ruta de cargos: en ciertos momentos el jugador asume otro cargo de la clínica. Todo es del juego. */
const INST_PRESION = { ani: -1, per: -1, agr: -1 };
const INST = [
  { id: 'iDir', after: 'b1', date: 'Diciembre', rol: 'Director/a médico/a de la clínica', escena: 'sala', hipotetico: true,
    ask: 'En una semana llegan cinco casas con gatos estornudando. ¿Qué cambias en la clínica?',
    opts: [
      { t: 'Habilitar una sala de espera y una jaula aparte para gatos con signos respiratorios, y desinfectar entre pacientes', fx: { coo: 6, ani: 2 } },
      { t: 'Comprar oxígeno y un saturómetro para la urgencia', fx: { sab: 3, agr: -1 } },
      { t: 'No cambiar nada: que cada turno lo resuelva', fx: { coo: -4 } },
      { t: 'Dar antibiótico de rutina a todo gato con estornudos', fx: { eco: -5 } }] },
  { id: 'iplan', after: 'b1', date: 'Diciembre · primera semana', rol: 'Médico/a a cargo del seguimiento de Tito', escena: 'hosp', tipo: 'plan', hipotetico: true,
    ask: 'Arma el plan de seguimiento de Tito para la primera semana: qué observar, qué exámenes pedir, quién lo hace y cada cuánto.' },
  { id: 'iTel', after: 'c0', date: 'Diciembre', rol: 'Recepcionista de la clínica', escena: 'consulta', hipotetico: true,
    ask: 'Llama una vecina de Valentina: «mi gatito de dos meses estornuda y tiene los ojos pegados». ¿Qué haces?',
    opts: [
      { t: 'Darle hora hoy y pedirle que lo traiga en un transportador cerrado', fx: { per: 4, coo: 4 } },
      { t: 'Darle hora para la próxima semana', fx: { per: -3, coo: -3 } },
      { t: 'Decirle que no le dé antigripales ni remedios de personas mientras tanto', fx: { eco: 4 } },
      { t: 'Recomendarle lisina por teléfono', fx: { eco: -3 } }] },
  { id: 'iInt', after: 'c1', date: 'Diciembre', rol: 'Internista de interconsulta', escena: 'laboratorio', hipotetico: true,
    ask: 'Te piden revisar todos los fármacos de los cuatro gatos. ¿Qué haces?',
    opts: [
      { t: 'Revisar uno por uno: indicación, dosis por kilo de cada gato, interacciones y riesgo renal', fx: { eco: 7, coo: 3 }, set: ['revisa_farmacos'] },
      { t: 'Quitar lo que no tenga evidencia', fx: st => (has(st, 'homeo') || has(st, 'lisina') || has(st, 'cetir10') ? { eco: 5, agr: 2 } : { eco: 2 }) },
      { t: 'Sumar un inmunoestimulante a todos', fx: { eco: -3, agr: -2 } },
      { t: 'Decir que no es urgente y verlo en un mes', fx: { coo: -4, sab: -2 } }] },
  { id: 'imedidas', after: 'f0', date: 'Fin de año', rol: 'Director/a médico/a, junto al equipo', escena: 'sala', tipo: 'paquete', hipotetico: true,
    ask: 'Arma el plan de la clínica para el próximo año. Elige una medida para los gatos, una para las familias y una para el uso de fármacos.',
    grupos: [
      { k: 'gat', t: 'Los gatos', opts: [
        { t: 'Mantener al día las vacunas esenciales y hacer test de retrovirus a cada gato nuevo', fx: { ani: 4, sab: 3 }, set: ['vacuna_plan'] },
        { t: 'Hacer controles semestrales de riñón y presión a los gatos mayores', fx: { sab: 5, ani: 3 } },
        { t: 'Dar lisina de rutina a los gatos con herpesvirus', fx: { eco: -4 } },
        { t: 'Ninguna medida nueva para los gatos', fx: { ani: -3 } }] },
      { k: 'fam', t: 'Las familias', opts: [
        { t: 'Entregar una guía para casas con varios gatos: areneros, cuarentena, limpieza y estrés', fx: { con: 5, per: 2 } },
        { t: 'Dar presupuestos por gato y por etapa', fx: { agr: 5, con: 3 } },
        { t: 'Cobrar todo por adelantado', fx: { agr: -2, con: -5 } },
        { t: 'Ninguna medida nueva para las familias', fx: { con: -3 } }] },
      { k: 'far', t: 'El uso de fármacos', opts: [
        { t: 'Seguir la pauta ISCAID: cuándo dar antibiótico, y doxiciclina con comida', fx: { eco: 6, coo: 3 }, set: ['pauta'] },
        { t: 'Revisar los AINE y la dosis por kilo en cada receta felina', fx: { eco: 5, ani: 1 } },
        { t: 'Dar antibiótico a todo gato con estornudos', fx: { eco: -5 } },
        { t: 'Ninguna medida nueva para los fármacos', fx: { eco: -3 } }] }] }
];

/* Plan de seguimiento de Tito. Reglas del juego, inspiradas en las guías ISCAID y ABCD y en la etiqueta del meloxicam. */
const PLAN = {
  puntos: [['temp', 'Temperatura', 'a'], ['resp', 'Respiración: frecuencia y si abre la boca', 'a'], ['hidra', 'Hidratación: mucosas y pliegue', 'a'], ['come', 'Cuánto come y bebe', 'p'], ['peso', 'Peso', 'a']],
  matrices: [['crea', 'Creatinina y SDMA', 'a'], ['pa', 'Presión arterial', 'a'], ['orina', 'Orina con UPC', 'a'], ['hemo', 'Hemograma', 'a'], ['nada', 'Ningún examen: solo observar', 'a']],
  quien: [['tutora', 'Valentina, con una hoja de registro', []], ['tens', 'Técnica en enfermería (TENS)', ['pa', 'hemo']], ['turno', 'Médico/a de la clínica', ['crea', 'pa', 'orina', 'hemo']], ['interno', 'Interno/a sin supervisión', []]],
  cada: [['una', 'Una sola vez'], ['c24', 'Una vez al día en casa, y exámenes en el control'], ['c1', 'Cada hora']],
  maxPuntos: 3, maxMatrices: 3
};

/* Lugares del mapa (todos ficticios) y nodo en que aparecen */
const MAPA = { titulo: 'La casa de los cuatro gatos', sub: 'Una ciudad ficticia', lugares: [['La casa de Valentina', 'b0'], ['La clínica', 'b1'], ['El laboratorio', 'c1'], ['La farmacia', 'b2'], ['La urgencia 24 horas', 'k0'], ['La casa nueva', 'm0']], mide: ['pcr_varios', 'vigilancia', 'sabe_agente', 'sabe_renal', 'aisla', 'control6'] };

const FASES = { 1: 'Fase 1 · El brote', 2: 'Fase 2 · La casa y el agente', 3: 'Fase 3 · Los meses siguientes' };
const TXT = {
  lead: 'El cuarto simulador de Farmacología sigue durante un año a cuatro gatos de una misma casa. Un gato de la calle entra por la ventana y, a los pocos días, Nube, Tito, Greta y Pimienta estornudan. Una colega deja una receta para Tito, de 12 años y con los riñones en duda, y otra para Greta, que tiene sobrepeso. El jugador decide qué mantener, ajustar o quitar. En cada partida el juego sortea el agente (herpesvirus, calicivirus, Chlamydia felis o Mycoplasma felis), si algún gato tiene un retrovirus, cómo están los riñones de Tito, qué parásito vio Valentina, cuánto estrés hay en la casa, si el gato de afuera vuelve y cuánto puede gastar Valentina. Se practica dar antibiótico solo cuando corresponde, elegir el que sirve para ese agente, dosificar por gato, cuidar el riñón antes de un AINE, limpiar la casa con lo que funciona y enseñar a vivir con portadores.',
  vistas: '<b>Mapa:</b> la casa de Valentina, la clínica, el laboratorio, la farmacia, la urgencia y la casa nueva. <b>Escena:</b> conversaciones en la consulta, el laboratorio y la sala. <b>Pixel:</b> la casa, la consulta y la urgencia.',
  revisar: [
    '<b>Caso docente basado en dos consultas reales:</b> las constantes, el peso, la condición corporal y la receta de Tito y de Greta vienen de dos informes reales de una misma casa. No se incluye ningún dato que identifique a los pacientes, a su tutora ni a la clínica. Los nombres, el equipo y los resultados de cada partida son inventados.',
    '<b>La receta para corregir:</b> la deja una colega inventada. Estos son los puntos en discusión: el meloxicam en un gato de 12 años, deshidratado y con sospecha de ERC (su etiqueta lo contraindica con disfunción renal y pide evitarlo en el gato deshidratado); la doxiciclina lejos de las comidas, cuando la ficha pide darla con comida; los ¾ de comprimido, que dan 12 mg/kg en Greta; la cetirizina de 10 mg, cuando el estudio en gatos usó 5 mg; el producto homeopático, y el antiparasitario usado en casa, que es levamisol y no actúa sobre tenias.',
    '<b>Dosis:</b> solo se incluyen las de las fuentes leídas: doxiciclina y amoxicilina (ISCAID 2017, capítulo 22 y ficha del Ronaxan), doxiciclina por 4 semanas en Chlamydia (ABCD), famciclovir (Sebbag 2016), meloxicam (folleto del Meloxivet gato), cetirizina (Papich 2008), praziquantel (CAPC), levamisol (ficha del Invermic Cat), mirtazapina (Quimby 2019) y desinfectantes (ABCD 2022).',
    '<b>Gatos sorteados:</b> en cada partida el juego sortea siete cosas que el equipo no sabe. Según el agente, se abre una decisión distinta en la fase 2.',
    '<b>La recaída llega o no:</b> depende del agente, de si se trató como corresponde, del estrés, de los corticoides, de un retrovirus, de la lisina y del gato de afuera. Es una regla del juego inspirada en las guías, no un cálculo de riesgo real.',
    '<b>Sucesos inventados:</b> la intoxicación por antigripal, el daño renal de Tito, la esofagitis de Greta, el contagio, los días sin comer, la tenia que vuelve, la recaída y las muertes son del juego. Los mecanismos detrás sí están descritos en las fuentes.',
    '<b>Equilibrio:</b> los valores de cada efecto y los umbrales de los finales son una primera propuesta, y son fáciles de ajustar.'
  ]
};

/* ---------- motor VIBRA (copia del motor de los casos de la evaluación 3, adaptada a una clínica) ----------
   Copia del motor de VIBRA: Tromboembolismo felino. Cambios para el juego de complejo respiratorio felino: plan de seguimiento de Tito (hidratación, riñón y respiración). Del juego de VIF: empieza en el primer nodo del caso. Del juego de ERC felina: cargo de internista. Cambios del juego del tromboembolismo: cargos de la clínica, nodos que solo aparecen en un camino (solo),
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

/* Plan de seguimiento de Tito (respiración, hidratación y riñón antes de cualquier AINE): qué observar, qué exámenes, quién y cada cuánto. Reglas del juego. */
function planFx(sel) {
  const P = sel.puntos || [], M = (sel.matrices || []).filter(m => m !== 'nada'), fx = { sab: 0, per: 0, ani: 0, coo: 0, agr: 0 }, notas = [];
  fx.sab += 2 * P.length + 2 * M.length; fx.agr -= M.length;
  if (P.includes('resp')) { fx.ani += 3; notas.push('Tito ya respiró una vez con la boca abierta: si se repite, es motivo de urgencia y de oxígeno.'); } else notas.push('Sin mirar la respiración, un episodio de boca abierta puede pasar inadvertido.');
  if (P.includes('hidra')) { fx.ani += 2; notas.push('Tito llegó deshidratado: la etiqueta del meloxicam pide evitarlo en un gato deshidratado, así que la hidratación decide si se puede usar.'); }
  if (P.includes('come')) { fx.per += 3; notas.push('Si Tito pasa más de tres días sin comer, las guías del calicivirus recomiendan una sonda de alimentación.'); }
  if (P.includes('temp')) fx.ani += 1;
  if (P.includes('peso')) fx.ani += 1;
  if (M.includes('crea')) { fx.ani += 3; notas.push('La creatinina y la SDMA, con Tito ya hidratado, dicen si tiene ERC antes de decidir un AINE (IRIS).'); }
  if (M.includes('pa')) notas.push('La presión de Tito estuvo en el rango prehipertenso: conviene repetirla con calma.');
  if (!M.length) { fx.sab -= 4; notas.push('Sin ningún examen, el equipo decide a ciegas sobre los riñones de Tito.'); }
  const q = (PLAN.quien.find(x => x[0] === sel.quien) || []);
  const fuera = M.filter(m => !(q[2] || []).includes(m));
  if (sel.quien === 'interno') { fx.coo -= 4; fx.sab -= 2; notas.push('Un interno/a sin supervisión no debería quedar solo con el seguimiento de un gato mayor con los riñones en duda.'); }
  else if (sel.quien === 'tutora') { fx.per += 2; fx.coo += 1; notas.push('Valentina puede registrar en casa la respiración, el apetito y la hidratación, pero los exámenes se toman en la clínica.' + (M.length ? ' Hace falta sumar a alguien de la clínica para ' + M.map(m => (PLAN.matrices.find(x => x[0] === m) || [m, m])[1].toLowerCase()).join(', ') + '.' : '')); }
  else if (q.length && M.length && fuera.length === 0) { fx.coo += 3; notas.push('Quien queda a cargo sabe hacer esos exámenes.'); }
  else if (q.length && fuera.length) { fx.coo -= 2; notas.push('Quien queda a cargo no suele hacer ' + fuera.map(m => (PLAN.matrices.find(x => x[0] === m) || [m, m])[1].toLowerCase()).join(', ') + ': conviene sumar a alguien más.'); }
  if (sel.cada === 'una') { fx.sab -= 3; notas.push('Una sola vez no muestra si Tito mejora o empeora.'); }
  else if (sel.cada === 'c1') { fx.per -= 4; fx.coo -= 2; notas.push('Cada hora no tiene sentido en casa y estresa a un gato que se recupera de una infección respiratoria.'); }
  else notas.push('Una vez al día en casa y exámenes en el control permiten ajustar sin estresar a Tito.');
  Object.keys(fx).forEach(k => { if (!fx[k]) delete fx[k]; });
  return { fx, notas };
}
PLAN.revela = [[s => (s.matrices || []).includes('crea') && s.cada !== 'una', 'renal']];
function decidirPlan(st, sel) {
  const m = instPendiente(st); if (!m || m.tipo !== 'plan') return null;
  const r = planFx(sel); const fx = { ...r.fx }; Object.entries(INST_PRESION).forEach(([k, v]) => { fx[k] = (fx[k] || 0) + v; });
  st.instHechos = (st.instHechos || []).concat(m.id);
  apply(st, fx); st.flags.push('vigilancia');
  (PLAN.revela || []).forEach(([cond, k]) => { if (cond(sel)) { investigar(st, k); r.notas.push('Con este plan el equipo descubre algo de Tito: ' + RESULTADOS[k][st.ver[k]].t + '.'); } });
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
