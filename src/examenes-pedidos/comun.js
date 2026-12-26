/* ---------- VIBRA · Pedir exámenes (piezas comunes de los juegos de Farmacología) ----------
   Rangos de referencia del gato:
   - Hemograma y bioquímica: tablas del gato del Manual Veterinario MSD (msdhem, msdbio).
   - T4 total: guía de IDEXX para el gato (idexxt4). Fructosamina: IDEXX Reino Unido (idexxfru).
   - Densidad urinaria: consenso ISFM 2016 de ERC felina (bajo 1,035 es inapropiada con azotemia).
   - SDMA, UPC y presión arterial: IRIS.
   - Grosor del ventrículo izquierdo: consenso ACVIM 2020 (bajo 5 mm normal, 6 mm o más es hipertrofia).
   Todos los valores de los pacientes son inventados para el juego. */
const PR = {
  hto: '30–45', hb: '9,8–15,4', gr: '5,0–10,0', vcm: '39–55', chcm: '30–36', ret: '0–0,6', leu: '5,5–19,5', neu: '2,5–12,5', lin: '1,5–7,0', mon: '0–0,9', eos: '0–0,8', pla: '300–800', pp: '6,0–7,5',
  alt: '25–97', ast: '7–38', fa: '0–45', bil: '0–0,1', pt: '6,0–7,9', alb: '2,8–3,9', glob: '2,6–5,1', glu: '60–120', col: '71–156', bun: '19–34', crea: '0,9–2,2', ca: '8,7–11,7', p: '3,0–6,1', na: '146–156', k: '3,7–6,1', cl: '115–130', bic: '17–24', mg: '1,7–2,6', ck: '69–214',
  sdma: '≤ 14', t4: '0,8–4,7', fru: '137–286', upc: '< 0,2', du: '> 1,035', pa: '< 140', vi: '< 6'
};
const fN = (x, d) => { const s = (Math.round(x * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d).split('.'); s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.'); return s.join(','); };
const f0 = x => fN(x, 0), f1 = x => fN(x, 1), f2 = x => fN(x, 2), f3 = x => fN(x, 3);
/* Hemograma completo. o: valores numéricos; lo que falta queda en un valor normal de gato. */
function HEMO(o) {
  o = Object.assign({ hto: 36, vcm: 44, chcm: 33, ret: 0.3, leu: 9.8, neu: 6.1, lin: 2.9, mon: 0.3, eos: 0.4, pla: 340, pp: 7.0 }, o || {});
  const hb = o.hb !== undefined ? o.hb : o.hto / 3, gr = o.hto * 10 / o.vcm;
  const F = [['Hematocrito', f0(o.hto), '%', PR.hto], ['Hemoglobina', f1(hb), 'g/dL', PR.hb], ['Eritrocitos', f1(gr), '×10⁶/µL', PR.gr], ['VCM', f0(o.vcm), 'fL', PR.vcm], ['CHCM', f0(o.chcm), 'g/dL', PR.chcm], ['Reticulocitos', f1(o.ret), '%', PR.ret],
    ['Leucocitos', f1(o.leu), '×10³/µL', PR.leu], ['Neutrófilos', f1(o.neu), '×10³/µL', PR.neu], ['Linfocitos', f1(o.lin), '×10³/µL', PR.lin], ['Monocitos', f1(o.mon), '×10³/µL', PR.mon], ['Eosinófilos', f1(o.eos), '×10³/µL', PR.eos],
    ['Plaquetas', f0(o.pla), '×10³/µL', PR.pla], ['Proteínas plasmáticas', f1(o.pp), 'g/dL', PR.pp]];
  if (o.frotis) F.push(['Frotis', o.frotis, '', '']);
  return F;
}
/* Perfil bioquímico. o: valores numéricos; lo que falta queda normal. extra: filas al final (CK, bicarbonato...). */
function BIO(o, extra) {
  o = Object.assign({ alt: 48, ast: 24, fa: 22, bil: 0.1, alb: 3.3, glob: 3.9, glu: 105, col: 120, bun: 25, crea: 1.4, ca: 9.6, p: 4.4, na: 152, k: 4.3, cl: 120 }, o || {});
  const F = [['ALT', f0(o.alt), 'U/L', PR.alt], ['AST', f0(o.ast), 'U/L', PR.ast], ['Fosfatasa alcalina (FA)', f0(o.fa), 'U/L', PR.fa], ['Bilirrubina total', f1(o.bil), 'mg/dL', PR.bil],
    ['Proteínas totales', f1(o.alb + o.glob), 'g/dL', PR.pt], ['Albúmina', f1(o.alb), 'g/dL', PR.alb], ['Globulinas', f1(o.glob), 'g/dL', PR.glob], ['Glucosa', f0(o.glu), 'mg/dL', PR.glu], ['Colesterol', f0(o.col), 'mg/dL', PR.col],
    ['Urea (BUN)', f0(o.bun), 'mg/dL', PR.bun], ['Creatinina', f1(o.crea), 'mg/dL', PR.crea], ['Calcio total', f1(o.ca), 'mg/dL', PR.ca], ['Fósforo', f1(o.p), 'mg/dL', PR.p], ['Sodio', f0(o.na), 'mEq/L', PR.na], ['Potasio', f1(o.k), 'mEq/L', PR.k], ['Cloro', f0(o.cl), 'mEq/L', PR.cl]];
  return F.concat(extra || []);
}
/* Urianálisis completo con UPC. o: du (número), prot, glu, cet, sangre, ph, sed, upc */
function ORINA(o) {
  o = Object.assign({ du: 1.048, ph: 6.5, prot: 'negativo', glu: 'negativa', cet: 'negativas', sangre: 'negativa', sed: 'sin cristales, bacterias ni cilindros; escasas células epiteliales', upc: 0.1 }, o || {});
  return [['Densidad urinaria (refractómetro)', f3(o.du), '', PR.du], ['pH', f1(o.ph), '', ''], ['Proteínas (tira)', o.prot, '', 'negativo o trazas'], ['Glucosa', o.glu, '', 'negativa', o.glu === 'negativa' ? '' : 'hi'], ['Cetonas', o.cet, '', 'negativas', o.cet === 'negativas' ? '' : 'hi'],
    ['Sangre', o.sangre, '', 'negativa', o.sangre === 'negativa' ? '' : 'hi'], ['Sedimento', o.sed, '', ''], ['UPC (proteína/creatinina)', f2(o.upc), '', PR.upc]];
}
const FILA_T4 = v => ['T4 total', f1(v), 'µg/dL', PR.t4];
const FILA_FRU = v => ['Fructosamina', f0(v), 'µmol/L', PR.fru];
const FILA_SDMA = v => ['SDMA', f0(v), 'µg/dL', PR.sdma];
const FILA_PA = v => ['Presión arterial sistólica (Doppler, promedio de 5 lecturas)', f0(v), 'mm Hg', PR.pa];

const PED_GLOSARIO = [
  ['ALT', 'Alanina aminotransferasa', 'Enzima de las células del hígado. Sube cuando esas células se dañan.'],
  ['AST', 'Aspartato aminotransferasa', 'Enzima del hígado y del músculo. Sube con daño del hígado o del músculo.'],
  ['FA', 'Fosfatasa alcalina', 'Enzima del hígado y del hueso. En el gato su vida media es corta, así que cualquier alza llama la atención. En inglés, ALP.'],
  ['CK', 'Creatina quinasa', 'Enzima del músculo. Sube mucho cuando el músculo se daña, por ejemplo cuando le falta sangre.'],
  ['BUN', 'Nitrógeno ureico en sangre', 'La urea que mide el laboratorio. Sube si el riñón filtra menos, con deshidratación o con sangrado digestivo.'],
  ['SDMA', 'Dimetilarginina simétrica', 'Marcador de cuánto filtra el riñón. Sube antes que la creatinina y depende menos de la masa muscular. IRIS la usa junto a la creatinina.'],
  ['UPC', 'Relación proteína/creatinina en orina', 'Mide cuánta proteína pierde el riñón por la orina. En el gato, sobre 0,4 es proteinuria según IRIS.'],
  ['T4', 'Tiroxina total', 'Hormona de la tiroides. Está alta en el hipertiroidismo, frecuente en gatos mayores. Una enfermedad que no es de la tiroides puede bajarla y esconder un hipertiroidismo leve.'],
  ['VCM', 'Volumen corpuscular medio', 'Tamaño promedio de los glóbulos rojos. Bajo: glóbulos pequeños, como en la falta de hierro.'],
  ['CHCM', 'Concentración de hemoglobina corpuscular media', 'Cuánta hemoglobina lleva, en promedio, cada glóbulo rojo.'],
  ['IRIS', 'International Renal Interest Society', 'Sociedad internacional que publica las guías para clasificar y tratar la enfermedad renal del perro y del gato.']
];
const PED_FUENTES = {
  msdhem: { t: 'MSD Veterinary Manual. Hematology (complete blood count) reference ranges: columna del gato (adaptada de Latimer 2011 y Weiss y Wardrop 2010)', u: 'https://www.msdvetmanual.com/multimedia/table/hematology-complete-blood-count-reference-ranges' },
  msdbio: { t: 'MSD Veterinary Manual. Serum biochemical analysis reference ranges: columna del gato (adaptada de Latimer 2011 y Kaneko 2008)', u: 'https://www.msdvetmanual.com/multimedia/table/serum-biochemical-analysis-reference-ranges' },
  idexxt4: { t: 'IDEXX. Total T4 testing guide, gato: normal 0,8 a 4,7 µg/dL, zona gris 2,3 a 4,7 en gatos mayores o con signos, compatible con hipertiroidismo sobre 4,7', u: 'https://ca.idexx.com/files/total-t4-testing-guide-cat-unified.pdf' },
  idexxfru: { t: 'IDEXX Reino Unido. Canine and feline fructosamine reference intervals: gato 137 a 286 µmol/L', u: 'https://idexx.co.uk/en-gb/veterinary/reference-laboratories/reference-laboratory-support/canine-feline-fructosamine-reference-intervals' },
  isfm2016: { t: 'Sparkes A. H. y col., 2016. ISFM Consensus Guidelines on the Diagnosis and Management of Feline Chronic Kidney Disease. J Feline Med Surg 18(3):219-239. doi:10.1177/1098612X16631234', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11148907' },
  irisstage: { t: 'International Renal Interest Society. IRIS Staging of CKD y guía de bolsillo (tabla para gatos)', u: 'https://www.iris-kidney.com/iris-staging-system' },
  acvim: { t: 'Luis Fuentes V. y col., 2020. ACVIM consensus statement guidelines for the classification, diagnosis, and management of cardiomyopathies in cats. J Vet Intern Med 34(3):1062-1077. doi:10.1111/jvim.15745', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7255676' }
};
function pedUnir() {
  if (typeof PEDIDOS === 'undefined') return;
  const ya = new Set(GLOSARIO.map(g => g[0].toLowerCase()));
  PED_GLOSARIO.concat(PEDIDOS.glosario || []).forEach(g => { if (!ya.has(g[0].toLowerCase())) { GLOSARIO.push(g); ya.add(g[0].toLowerCase()); } });
  Object.entries(Object.assign({}, PED_FUENTES, PEDIDOS.fuentes || {})).forEach(([k, v]) => { if (!SRC[k]) SRC[k] = v; });
}
