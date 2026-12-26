/* Pedir exámenes · VIBRA: Enfermedad renal crónica felina (Mora). Valores inventados, coherentes con lo que se sorteó en la partida
   (etapa IRIS, hidratación, presión, proteinuria, fósforo, potasio, otra enfermedad y anemia) y con el momento del caso. */
const ERC_FASE = { n0: 'ini', n1: 'ini', n2: 'ini', n3: 'ini', m0: 'meses', m2a: 'meses', m2c: 'meses', m2h: 'meses', m1: 'meses', k0: 'crisis', k1: 'crisis', k2: 'post', s0: 'anio', f0: 'tarde', f1: 'tarde', f2: 'tarde' };
const ercDesh = (st, c) => c.fase === 'ini' && st.ver.hidratacion === 'deshidratada' && !has(st, 'hidrata');
const ercOk = st => st.ind.ani >= 55;
function ercRenal(st, c) {
  const E = st.ver.estadio, r = { e2: { cr: 2.3, sdma: 22, bun: 42 }, e3: { cr: 3.6, sdma: 30, bun: 68 }, e4: { cr: 5.8, sdma: 44, bun: 118 } }[E];
  if (ercDesh(st, c)) return { cr: { e2: 2.9, e3: 4.3, e4: 6.6 }[E], sdma: r.sdma + 3, bun: Math.round(r.bun * 1.3) };
  if (c.fase === 'crisis') return { cr: E === 'e4' ? 9.8 : 7.4, sdma: E === 'e4' ? 72 : 55, bun: E === 'e4' ? 210 : 160 };
  if (c.fase === 'post') return { cr: E === 'e4' ? 6.8 : 4.6, sdma: E === 'e4' ? 50 : 38, bun: E === 'e4' ? 128 : 90 };
  if (c.fase === 'anio' || c.fase === 'tarde') { const k = ercOk(st) ? 1.05 : 1.25; return { cr: r.cr * k, sdma: Math.round(r.sdma * k), bun: Math.round(r.bun * k) }; }
  return r;
}
const PEDIDOS = {
  quien: 'la familia de Mora',
  momento: (st, n) => ERC_FASE[n.id] || 'meses',
  items: [
    { id: 'hemo', g: 'Sangre', t: 'Hemograma completo', d: 'Glóbulos rojos, blancos y plaquetas.', c: 1, s: ['msdhem', 'iris2026'], a: true,
      filas: (st, c) => { const T = { ini: { bajo: 30, limite: 32, normal: 37 }, meses: { bajo: 27, limite: 29, normal: 35 }, anio: { bajo: 27, limite: 29, normal: 35 }, crisis: { bajo: 24, limite: 28, normal: 34 }, post: { bajo: 21, limite: 25, normal: 30 }, tarde: { bajo: 22, limite: 27, normal: 34 } }[c.fase] || {};
        const h = T[st.ver.hto] + (ercDesh(st, c) ? 4 : 0) + (has(st, 'darbe') && c.fase === 'tarde' ? 6 : 0); const est = c.fase === 'crisis'; return HEMO({ hto: h, ret: 0.2, leu: est ? 17.8 : 8.9, neu: est ? 15.1 : 5.6, lin: est ? 0.9 : 2.6, eos: est ? 0.1 : 0.4, pla: 320, pp: ercDesh(st, c) ? 8.1 : 7.2 }); },
      concl: (st, c) => { const T = { ini: { bajo: 30, limite: 32, normal: 37 }, meses: { bajo: 27, limite: 29, normal: 35 }, anio: { bajo: 27, limite: 29, normal: 35 }, crisis: { bajo: 24, limite: 28, normal: 34 }, post: { bajo: 21, limite: 25, normal: 30 }, tarde: { bajo: 22, limite: 27, normal: 34 } }[c.fase] || {}; const h = T[st.ver.hto] + (ercDesh(st, c) ? 4 : 0) + (has(st, 'darbe') && c.fase === 'tarde' ? 6 : 0);
        let x = h < 25 ? 'Anemia no regenerativa bajo 25 %: IRIS propone tratarla.' : h <= 28 ? 'Anemia leve no regenerativa, entre 25 y 28 %: IRIS propone tratar si se mantiene.' : h < 30 ? 'Anemia leve no regenerativa: el riñón enfermo produce menos eritropoyetina.' : 'Sin anemia.';
        if (ercDesh(st, c)) x += ' Ojo: está deshidratada, y eso sube el hematocrito y las proteínas; la anemia puede estar escondida.';
        if (c.fase === 'crisis') x += ' Leucograma de estrés (neutrófilos altos y linfocitos bajos).';
        if (has(st, 'darbe') && c.fase === 'tarde') x += ' Con la darbepoetina el hematocrito subió: se sigue midiendo la presión.';
        return x; } },
    { id: 'bio', g: 'Sangre', t: 'Perfil bioquímico completo', d: 'Hígado, proteínas, glucosa, riñón y electrolitos.', c: 1, s: ['msdbio', 'iris2026'], a: true,
      filas: (st, c) => { const r = ercRenal(st, c), d = ercDesh(st, c), hip = st.ver.comorb === 'hiper', cri = c.fase === 'crisis', post = c.fase === 'post';
        const p = cri ? 11.2 : post ? 8.0 : (c.fase === 'anio' || c.fase === 'tarde') ? (ercOk(st) ? 4.4 : 6.0) : st.ver.fosforo === 'alto' ? (has(st, 'quelante') && c.fase !== 'ini' ? 4.9 : 6.4) : 4.2;
        const k = cri ? (st.ver.potasio === 'bajo' ? 2.9 : 5.6) : post ? (st.ver.potasio === 'bajo' ? 3.6 : 4.6) : st.ver.potasio === 'bajo' ? (has(st, 'k_sup') ? 4.0 : 3.2) : 4.4;
        return BIO({ alt: hip ? 138 : 52, ast: hip ? 46 : 26, fa: hip ? 72 : 24, alb: d ? 3.9 : 3.3, glob: d ? 4.5 : 4.0, glu: cri ? 168 : 112, col: 150, bun: r.bun, crea: r.cr, ca: cri ? 8.4 : 9.6, p, na: d || cri ? 158 : 152, k, cl: 121 },
          [['Bicarbonato', cri ? '12' : st.ver.estadio === 'e4' ? '15' : '19', 'mEq/L', PR.bic]]); },
      concl: (st, c) => { const r = ercRenal(st, c); let x = c.fase === 'crisis' ? 'Azotemia grave con fósforo alto y acidosis: crisis urémica sobre la enfermedad renal crónica.' : c.fase === 'post' ? 'La azotemia bajó con el tratamiento, pero no vuelve a donde estaba antes de la crisis.' : 'Azotemia renal' + (ercDesh(st, c) ? ' en un gato deshidratado: la creatinina de hoy sobrestima la etapa. IRIS pide estadificar con el gato hidratado y estable.' : '. Para la etapa IRIS se suma la SDMA y se repite con el gato estable.');
        if (st.ver.comorb === 'hiper') x += ' ALT y fosfatasa alcalina altas: en un gato mayor, sospechar hipertiroidismo.';
        if (c.fase !== 'crisis' && c.fase !== 'post' && st.ver.potasio === 'bajo' && !has(st, 'k_sup')) x += ' Potasio bajo.';
        if (st.ver.fosforo === 'alto' && c.fase !== 'crisis' && c.fase !== 'post' && !(has(st, 'quelante') && c.fase !== 'ini')) x += ' Fósforo alto para su etapa: IRIS propone dieta renal y, si no basta, un quelante.';
        return x; } },
    { id: 'sdma', g: 'Sangre', t: 'SDMA', d: 'Marcador de la filtración renal que usa IRIS.', c: 1, s: ['irisstage'], a: true,
      filas: (st, c) => [FILA_SDMA(ercRenal(st, c).sdma)],
      concl: (st, c) => { const v = ercRenal(st, c).sdma; return 'SDMA alta: la filtración está baja.' + (v >= 26 && st.ver.estadio === 'e2' ? ' En una etapa 2, una SDMA que se mantiene sobre 25 µg/dL hace pensar, según IRIS, que la creatinina subestima el daño.' : '') + ' IRIS usa la creatinina y la SDMA juntas, y si dan etapas distintas se queda con la más alta.'; } },
    { id: 'orina', g: 'Orina', t: 'Urianálisis completo con UPC', d: 'Densidad, tira, sedimento y relación proteína/creatinina.', c: 1, s: ['isfm2016', 'irisstage'], a: true,
      filas: (st, c) => { const du = c.fase === 'crisis' || c.fase === 'post' ? 1.010 : { e2: 1.018, e3: 1.014, e4: 1.012 }[st.ver.estadio]; const pr = st.ver.proteinuria; return ORINA({ du, ph: 6.0, prot: { no: 'negativo', limite: 'trazas', si: '+' }[pr], upc: { no: 0.1, limite: 0.3, si: has(st, 'raas') ? 0.35 : 0.8 }[pr] }); },
      concl: st => 'Orina poco concentrada en un gato con azotemia: el problema es del riñón. ' + ({ no: 'No proteinúrica (UPC bajo 0,2).', limite: 'UPC en el límite (0,2 a 0,4): IRIS pide repetirla.', si: has(st, 'raas') ? 'La UPC bajó a 0,35 con el telmisartán o el benazepril: buena respuesta.' : 'Proteinúrica (UPC sobre 0,4): según IRIS, se trata.' })[st.ver.proteinuria] + ' Sin bacterias en el sedimento.' },
    { id: 't4', g: 'Hormonas', t: 'T4 total (tiroides)', d: 'Hormona tiroidea. El consenso ISFM la pide en gatos mayores.', c: 1, s: ['idexxt4', 'isfm2016'], a: (st, c) => c.fase === 'ini' || c.fase === 'meses' || st.ver.comorb === 'hiper',
      filas: (st, c) => [FILA_T4(st.ver.comorb === 'hiper' ? (has(st, 'metimazol') ? 2.6 : c.fase === 'crisis' ? 5.2 : 6.8) : st.ver.estadio === 'e4' ? 1.4 : 2.0)],
      concl: (st, c) => st.ver.comorb === 'hiper' ? (has(st, 'metimazol') ? 'T4 en la mitad baja del rango: el hipertiroidismo está controlado. Se vigila la función renal.' : 'T4 sobre 4,7 µg/dL: compatible con hipertiroidismo. Al tratarlo, la filtración baja y la azotemia puede aparecer o empeorar.') : 'T4 normal: el hipertiroidismo es poco probable como otra enfermedad de Mora.' },
    { id: 'fru', g: 'Hormonas', t: 'Fructosamina', d: 'Promedio de la glucosa de las últimas semanas, para buscar diabetes.', c: 1, s: ['idexxfru'], a: false,
      filas: () => [FILA_FRU(232)],
      concl: () => 'Fructosamina normal: la diabetes no explica que Mora beba y orine tanto.' },
    { id: 'pa', g: 'Otros', t: 'Presión arterial sistólica', d: 'Doppler, con la gata tranquila; IRIS la pide en toda ERC.', c: 1, s: ['irisstage'], a: true,
      filas: st => { const v = { normo: 135, hta: 170, grave: 195 }[st.ver.presion]; return [FILA_PA(has(st, 'amlo') && v > 140 ? v - 32 : v)]; },
      concl: st => { const v0 = { normo: 135, hta: 170, grave: 195 }[st.ver.presion]; const v = has(st, 'amlo') && v0 > 140 ? v0 - 32 : v0; return (v < 140 ? 'Normotensa.' : v < 160 ? 'Prehipertensa (140 a 159 mm Hg).' : v < 180 ? 'Hipertensa (160 a 179 mm Hg).' : 'Hipertensión grave (180 mm Hg o más): riesgo de daño en ojo, cerebro, corazón y riñón.') + (has(st, 'amlo') && v0 > 140 ? ' Con amlodipino, ya bajo la meta de 160 mm Hg.' : ''); } },
    { id: 'rxt', g: 'Imágenes', t: 'Radiografía de tórax', d: 'Tres proyecciones.', c: 2, s: [], a: st => st.ver.comorb === 'cardio',
      informe: st => st.ver.comorb === 'cardio' ? 'Silueta cardíaca levemente agrandada.\nCampos pulmonares sin edema ni nódulos.\nSin derrame pleural.' : 'Silueta cardíaca de tamaño normal.\nCampos pulmonares sin edema ni nódulos.\nSin derrame pleural.',
      concl: st => st.ver.comorb === 'cardio' ? 'Corazón algo grande: conviene un ecocardiograma antes de dar fluidos.' : 'Tórax normal.' },
    { id: 'rxa', g: 'Imágenes', t: 'Radiografía de abdomen', d: 'Dos proyecciones.', c: 2, s: ['isfm2016'], a: st => st.ver.comorb === 'artrosis',
      informe: st => 'Riñones ' + (st.ver.estadio === 'e2' ? 'en el límite bajo de tamaño' : 'pequeños') + ', de contorno irregular.\nSin cálculos radiopacos en riñones, uréteres ni vejiga.' + (st.ver.comorb === 'artrosis' ? '\nCaderas: osteofitos y esclerosis en ambas articulaciones, compatibles con artrosis.' : '\nCaderas y columna sin cambios relevantes para la edad.'),
      concl: st => (st.ver.comorb === 'artrosis' ? 'Artrosis de caderas: Mora probablemente tiene dolor crónico. ' : '') + 'Sin cálculos. Para ver la estructura del riñón, la ecografía aporta más que la radiografía.' },
    { id: 'ecoa', g: 'Imágenes', t: 'Ecografía abdominal', d: 'Riñones, vías urinarias y resto del abdomen.', c: 2, s: ['isfm2016'], a: (st, c) => c.fase === 'ini' || c.fase === 'crisis',
      informe: st => 'Riñones: ' + (st.ver.estadio === 'e2' ? 'algo pequeños, con la diferenciación corticomedular disminuida' : 'pequeños, de contorno irregular, corteza hiperecoica y pérdida de la diferenciación corticomedular') + '.\nPelvis renales sin dilatación. Sin cálculos ni signos de obstrucción.\nVejiga, hígado, bazo e intestino sin alteraciones.',
      concl: () => 'Compatible con enfermedad renal crónica, sin obstrucción ni otra causa que se pueda corregir.' },
    { id: 'ecoc', g: 'Imágenes', t: 'Ecocardiograma', d: 'Estructura y función del corazón.', c: 3, s: ['acvim'], a: (st, c) => st.ver.comorb === 'cardio' || c.fase === 'crisis',
      filas: st => [['Pared libre del ventrículo izquierdo en diástole', st.ver.comorb === 'cardio' ? '6,8' : '4,6', 'mm', PR.vi], ['Aurícula izquierda / aorta', st.ver.comorb === 'cardio' ? '1,6' : '1,3', '', 'rango del laboratorio: bajo 1,5']],
      informe: st => st.ver.comorb === 'cardio' ? 'Pared del ventrículo izquierdo engrosada, aurícula izquierda levemente agrandada, sin contraste espontáneo ni derrames.' : 'Estructura y función cardíacas dentro de lo normal.',
      concl: st => st.ver.comorb === 'cardio' ? 'Cardiomiopatía oculta: cuidado con los fluidos, que pueden sobrecargar el corazón.' : 'Corazón normal.' }
  ]
};
