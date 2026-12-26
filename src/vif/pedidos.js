/* Pedir exámenes · VIBRA: VIF y anemia felina (Ramón). Valores inventados, coherentes con lo sorteado (hematocrito de octubre,
   causa de la anemia, FeLV, soplo, riesgo de realimentación) y con los hallazgos del caso docente en abril, agosto y septiembre. */
const VIF_FASE = { r0: 'abril', r1: 'abril', r2: 'agosto', n0: 'oct', n1: 'oct', n2: 'oct', n3: 'oct3', c0: 'nov', c1h: 'nov', c1e: 'nov', c1l: 'nov', c1f: 'nov', c2: 'dic', k0: 'feb', k1: 'feb2', s0: 'control', f0: 'control', f1: 'control' };
const vifOk = st => st.ind.ani >= 55;
function vifHto(st, c) {
  if (c.fase === 'abril') return 28; if (c.fase === 'agosto') return 23;
  if (c.fase === 'oct') return st.ver.hto === 'bajo' ? 14 : 20;
  if (c.fase === 'oct3') return has(st, 'realim_sx') ? 13 : has(st, 'transf') ? 25 : st.ver.hto === 'bajo' ? 15 : 20;
  if (c.fase === 'nov' || c.fase === 'dic') return has(st, 'transf') ? 24 : st.ver.hto === 'bajo' ? 17 : 21;
  if (c.fase === 'feb') return st.ver.felv === 'pos' ? 12 : 16; if (c.fase === 'feb2') return has(st, 'transf') ? 22 : 17;
  return vifOk(st) ? 32 : 26;
}
const vifTarde = c => c.fase !== 'abril' && c.fase !== 'agosto';
const PEDIDOS = {
  quien: 'Camila',
  momento: (st, n) => VIF_FASE[n.id] || 'nov',
  items: [
    { id: 'hemo', g: 'Sangre', t: 'Hemograma completo con reticulocitos y frotis', d: 'Glóbulos rojos, blancos, plaquetas y su forma al microscopio.', c: 1, s: ['msdhem', 'geisen', 'abcdhemo'], a: true,
      filas: (st, c) => { const h = vifHto(st, c), fe = st.ver.causa === 'ferro' && vifTarde(c), hm = st.ver.causa === 'hemo' && vifTarde(c), inf = c.fase !== 'control' || !vifOk(st);
        const fr = c.fase === 'abril' ? 'sin alteraciones relevantes' : (hm ? 'algunos eritrocitos con pequeñas estructuras en el borde, compatibles con hemoplasmas; ' : '') + (fe ? 'eritrocitos pequeños y pálidos; ' : '') + 'cuerpos de Heinz en pocos eritrocitos';
        return HEMO({ hto: h, vcm: c.fase === 'abril' ? 40 : fe ? 33 : c.fase === 'control' && vifOk(st) ? 41 : 35, chcm: fe ? 28 : 32, ret: c.fase === 'control' && vifOk(st) ? 0.4 : c.fase === 'feb2' && has(st, 'transf') ? 0.2 : 0.1,
          leu: c.fase === 'abril' ? 21.4 : c.fase === 'feb' ? 26.1 : inf ? 23.6 : 11.2, neu: c.fase === 'abril' ? 17.1 : c.fase === 'feb' ? 22.4 : inf ? 20.3 : 7.4, lin: inf ? 1.0 : 2.4, eos: 0.3, pla: 340, pp: c.fase === 'abril' ? 8.2 : 7.2, frotis: fr }); },
      concl: (st, c) => { const h = vifHto(st, c); if (c.fase === 'abril') return 'Anemia leve con neutrófilos altos y proteínas altas: esperable en un gato que viene del abandono con infecciones.';
        if (c.fase === 'control') return vifOk(st) ? 'La anemia se corrigió y los reticulocitos muestran que la médula vuelve a producir.' : 'Mejoró, pero sigue con anemia leve y sin regenerar.';
        let x = (h < 15 ? 'Anemia grave' : 'Anemia moderada a grave') + ', no regenerativa (reticulocitos bajos), con leucograma inflamatorio.';
        if (st.ver.causa === 'ferro' && vifTarde(c)) x += ' Glóbulos pequeños y con poca hemoglobina: hace pensar en falta de hierro.';
        if (st.ver.causa === 'hemo' && vifTarde(c)) x += ' En el frotis hay estructuras compatibles con hemoplasmas, pero el frotis no basta: se confirma con PCR.';
        if (c.fase === 'oct3' && has(st, 'realim_sx')) x += ' El hematocrito cayó durante la realimentación.';
        return x; } },
    { id: 'bio', g: 'Sangre', t: 'Perfil bioquímico completo', d: 'Hígado, proteínas, glucosa, riñón y electrolitos.', c: 1, s: ['msdbio'], a: true,
      filas: (st, c) => { const sx = c.fase === 'oct3' && has(st, 'realim_sx'), a = st.ver.realim === 'alto', hm = st.ver.causa === 'hemo' && vifTarde(c), ok = c.fase === 'control' && vifOk(st);
        if (c.fase === 'abril') return BIO({ alt: 62, alb: 2.4, glob: 5.6, glu: 92, crea: 1.4, bun: 24 });
        if (c.fase === 'agosto') return BIO({ alt: 150, ast: 91, alb: 1.8, glob: 5.3, ca: 7.3, glu: 96, crea: 1.3, bun: 26 });
        if (c.fase === 'control') return BIO({ alt: ok ? 70 : 118, ast: ok ? 30 : 52, alb: ok ? 2.9 : 2.3, glob: ok ? 4.6 : 5.2, ca: ok ? 8.9 : 7.9 });
        return BIO({ alt: 140, ast: 85, bil: hm ? 0.4 : 0.1, alb: 1.7, glob: 5.4, glu: 78, col: 88, bun: 30, crea: 1.2, ca: 7.2, p: sx ? 1.4 : c.fase === 'oct' ? (a ? 3.1 : 4.6) : 4.1, k: sx ? 2.8 : c.fase === 'oct' ? (a ? 3.6 : 4.4) : 4.1 }, [['Magnesio', sx ? '1,5' : c.fase === 'oct' && a ? '1,8' : '2,0', 'mg/dL', PR.mg]]); },
      concl: (st, c) => { if (c.fase === 'abril') return 'Albúmina baja y globulinas altas, por la desnutrición y las infecciones. Sirve de base para comparar.';
        if (c.fase === 'control') return vifOk(st) ? 'La albúmina y la ALT volvieron a lo normal.' : 'La albúmina sigue baja y la ALT alta.';
        let x = 'Albúmina muy baja con globulinas altas: inflamación o infección crónica. ALT y AST altas: daño de las células del hígado. El calcio bajo se explica en parte por la albúmina baja.';
        if (c.fase === 'oct3' && has(st, 'realim_sx')) x = 'Fósforo, potasio y magnesio bajos durante la realimentación: síndrome de realimentación.';
        else if (c.fase === 'oct' && st.ver.realim === 'alto') x += ' Fósforo y potasio en el límite bajo en un gato que casi no come: riesgo alto de realimentación.';
        if (st.ver.causa === 'hemo' && vifTarde(c)) x += ' Bilirrubina alta: puede haber destrucción de glóbulos rojos.';
        return x; } },
    { id: 'sdma', g: 'Sangre', t: 'SDMA', d: 'Marcador de la filtración renal.', c: 1, s: ['irisstage'], a: false,
      filas: () => [FILA_SDMA(12)], concl: () => 'Filtración renal normal. Con poca masa muscular, la creatinina sola puede engañar: la SDMA lo confirma.' },
    { id: 'orina', g: 'Orina', t: 'Urianálisis completo con UPC', d: 'Densidad, tira, sedimento y proteína en orina.', c: 1, s: ['isfm2016', 'irisstage'], a: false,
      filas: (st, c) => ORINA({ du: 1.040, ph: 6.5, prot: '+', sangre: 'negativa', sed: 'sin cristales ni bacterias; escasos leucocitos', upc: c.fase === 'abril' ? 0.3 : 0.35 }),
      concl: () => 'Orina concentrada. UPC en el límite (0,2 a 0,4), esperable con inflamación crónica y los riñones de aspecto inflamatorio: se repite cuando esté estable.' },
    { id: 't4', g: 'Hormonas', t: 'T4 total (tiroides)', d: 'Hormona tiroidea.', c: 1, s: ['idexxt4'], a: false,
      filas: (st, c) => [FILA_T4(c.fase === 'abril' ? 1.8 : 1.1)],
      concl: (st, c) => c.fase === 'abril' ? 'T4 normal.' : 'T4 normal baja: una enfermedad que no es de la tiroides la baja. Ramón tiene 6 años y no tiene signos de hipertiroidismo: no aporta.' },
    { id: 'fru', g: 'Hormonas', t: 'Fructosamina', d: 'Promedio de la glucosa de las últimas semanas.', c: 1, s: ['idexxfru'], a: false,
      filas: () => [FILA_FRU(175)], concl: () => 'Fructosamina normal. Ojo: con las proteínas bajas, la fructosamina puede salir más baja de lo real. Sin diabetes.' },
    { id: 'pa', g: 'Otros', t: 'Presión arterial sistólica', d: 'Doppler.', c: 1, s: ['irisstage'], a: false,
      filas: () => [FILA_PA(124)], concl: () => 'Normotenso.' },
    { id: 'rxt', g: 'Imágenes', t: 'Radiografía de tórax', d: 'Tres proyecciones.', c: 2, s: [], a: st => has(st, 'sobrecarga'),
      informe: (st, c) => (st.ver.soplo === 'cardio' && vifTarde(c) ? 'Silueta cardíaca levemente agrandada.' : 'Silueta cardíaca de tamaño normal.') + (has(st, 'sobrecarga') && vifTarde(c) ? '\nPatrón intersticial en los lóbulos caudales, compatible con edema leve, y venas pulmonares distendidas.' : '\nCampos pulmonares sin edema, nódulos ni masas.') + '\nLinfonodos del tórax sin aumento. Sin derrame pleural.',
      concl: (st, c) => has(st, 'sobrecarga') && vifTarde(c) ? 'Edema pulmonar leve: hubo sobrecarga de volumen con los fluidos o la transfusión.' : 'Tórax sin hallazgos: no explica la anemia.' },
    { id: 'rxa', g: 'Imágenes', t: 'Radiografía de abdomen', d: 'Dos proyecciones.', c: 2, s: [], a: false,
      informe: (st, c) => (st.ver.causa === 'hemo' && vifTarde(c) ? 'Bazo de tamaño aumentado.' : 'Bazo e hígado de tamaño normal.') + '\nAsas intestinales con gas y contenido; sin obstrucción ni cuerpos extraños.\nSin cálculos.',
      concl: (st, c) => st.ver.causa === 'hemo' && vifTarde(c) ? 'Bazo grande, sin otra pista. Para ver la pared del intestino y los linfonodos, la ecografía aporta más.' : 'Sin hallazgos. La radiografía no muestra la pared del intestino: para eso sirve la ecografía.' },
    { id: 'ecoa', g: 'Imágenes', t: 'Ecografía abdominal', d: 'Pared del intestino, linfonodos, hígado, bazo y riñones.', c: 2, s: [], a: (st, c) => c.fase === 'agosto' || ((c.fase === 'nov' || c.fase === 'oct') && (st.ver.causa === 'eii' || st.ver.causa === 'linfoma')),
      informe: (st, c) => { if (c.fase === 'abril') return 'Intestino con contenido blando y pared de grosor normal.\nHígado, bazo y riñones sin alteraciones.\nSin líquido libre.';
        const base = 'Hígado: hepatopatía difusa.\nRiñones: nefropatía bilateral de aspecto inflamatorio.\nVejiga con sedimento moderado.\n';
        const ca = st.ver.causa; let x = base;
        if (c.fase === 'agosto') x = 'Intestino: enteritis moderada no generalizada; yeyuno engrosado hasta 3,4 mm. Colon con contenido blando y leve engrosamiento de pared.\n' + base + 'Bazo: aspecto normal. Sin líquido libre abdominal.';
        else if (ca === 'linfoma') x = 'Intestino: pared del yeyuno engrosada en forma difusa, con la capa muscular prominente.\nLinfonodos mesentéricos aumentados de tamaño e hipoecoicos.\n' + base + 'Sin líquido libre.';
        else if (ca === 'eii') x = 'Intestino: pared del yeyuno engrosada, con sus capas conservadas.\nLinfonodos mesentéricos levemente aumentados.\n' + base + 'Sin líquido libre.';
        else if (ca === 'hemo') x = 'Intestino: leve engrosamiento de pared, con sus capas conservadas.\nBazo aumentado de tamaño, de ecogenicidad homogénea.\n' + base + 'Sin líquido libre.';
        else x = 'Intestino: leve engrosamiento de pared, con sus capas conservadas, y contenido abundante.\n' + base + 'Bazo normal. Sin líquido libre.';
        return x; },
      concl: (st, c) => { if (c.fase === 'abril') return 'Abdomen sin hallazgos relevantes.'; if (c.fase === 'agosto') return 'Compromiso intestinal y hepático, con riñones de aspecto inflamatorio. No muestra la causa por sí sola.';
        return ({ linfoma: 'Pared intestinal engrosada con la capa muscular prominente y linfonodos grandes: compatible con linfoma o con enteropatía inflamatoria. Solo la biopsia los distingue.', eii: 'Pared intestinal engrosada con capas conservadas: compatible con enteropatía inflamatoria o linfoma de bajo grado. Solo la biopsia los distingue.', hemo: 'Bazo grande: puede acompañar a una anemia por destrucción de glóbulos rojos, como la de los hemoplasmas.', ferro: 'Intestino con poco engrosamiento. La ecografía no explica la anemia.' })[st.ver.causa]; } },
    { id: 'ecoc', g: 'Imágenes', t: 'Ecocardiograma', d: 'Estructura del corazón y origen del soplo.', c: 3, s: ['acvim'], a: (st, c) => vifTarde(c) && c.fase !== 'control',
      filas: st => [['Pared libre del ventrículo izquierdo en diástole', st.ver.soplo === 'cardio' ? '6,4' : '4,4', 'mm', PR.vi], ['Aurícula izquierda / aorta', st.ver.soplo === 'cardio' ? '1,5' : '1,2', '', 'rango del laboratorio: bajo 1,5', st.ver.soplo === 'cardio' ? 'hi' : '']],
      informe: (st, c) => c.fase === 'abril' && st.ver.soplo !== 'cardio' ? 'Ventrículo izquierdo: grosor de pared y función normales.\nAurícula izquierda: de tamaño normal.\nSin derrame pericárdico ni pleural.' : st.ver.soplo === 'cardio' ? 'Ventrículo izquierdo: pared engrosada en forma difusa, con buena función sistólica.\nAurícula izquierda: levemente aumentada de tamaño, sin contraste espontáneo ni trombos.\nVálvulas: sin alteraciones relevantes.\nSin derrame pericárdico ni pleural.' : 'Ventrículo izquierdo: grosor de pared y función normales.\nAurícula izquierda: de tamaño normal.\nFlujos: velocidad aumentada en el tracto de salida, compatible con un flujo de alto gasto por la anemia.\nSin derrame pericárdico ni pleural.',
      concl: (st, c) => st.ver.soplo === 'cardio' ? 'Cardiomiopatía con pared engrosada. Fluidos y transfusión más lentos.' : c.fase === 'abril' ? 'Corazón normal.' : 'Corazón estructuralmente normal. Soplo funcional por la anemia.' }
  ]
};
