/* Pedir exámenes · VIBRA: Asma felina (Canela, 5 años, 4 kg). Valores inventados, coherentes con lo sorteado
   (causa de la tos, corazón, diabetes oculta) y con el momento del caso: la urgencia, el estudio, el tratamiento y las recaídas. */
const ASMA_FASE = { a1: 'urg', a2: 'lab', m0: 'trat', m2: 'trat', r0: 'sept', k0: 'crisis', k1: 'oct', s0: 'nov' };
const asmaCorti = st => has(st, 'pred_oral') || has(st, 'mpa') || has(st, 'pred_alta_larga');
const asmaTarde = c => c.fase !== 'urg' && c.fase !== 'lab';
const asmaControlada = st => (st.ver.causa === 'asma' && has(st, 'mant_ok')) || (st.ver.causa === 'parasito' && has(st, 'antiparasit')) || (st.ver.causa === 'bronquitis' && has(st, 'doxi_myco'));
function asmaGlu(st, c) {
  const d = st.ver.diabetes === 'oculta', co = asmaTarde(c) && asmaCorti(st);
  if (c.fase === 'urg' || c.fase === 'crisis') return { glu: d ? 310 : 236, fru: d ? 480 : 238 };
  if (co) return { glu: d ? 380 : 152, fru: d ? 560 : 268 };
  return { glu: d ? 268 : 112, fru: d ? 480 : 238 };
}
const PEDIDOS = {
  quien: 'la familia de Canela',
  momento: (st, n) => ASMA_FASE[n.id] || 'trat',
  fxExtra: (st, n, ids) => (n.id === 'a1' || n.id === 'k0') && ids.includes('rxt') && !has(st, 'corti_urg') ? { per: -2, ani: -2 } : {},
  nota: 'Los resultados quedan en la ficha. Para actuar sobre un hallazgo, elige la decisión que corresponde en la escena. En plena crisis, acostar a Canela para una radiografía antes de estabilizarla le cuesta respirar.',
  items: [
    { id: 'hemo', g: 'Sangre', t: 'Hemograma completo', d: 'Glóbulos rojos, blancos y plaquetas.', c: 1, s: ['msdhem', 'msdasma'], a: (st, c) => c.fase === 'lab' || c.fase === 'urg',
      filas: (st, c) => { const ca = st.ver.causa, urg = c.fase === 'urg' || c.fase === 'crisis', co = asmaTarde(c) && asmaCorti(st) && !urg;
        if (co) return HEMO({ hto: 38, leu: 15.6, neu: 13.8, lin: 0.9, eos: 0.1, mon: 0.4 });
        return HEMO({ hto: 37, leu: urg ? 14.9 : 11.8, neu: urg ? 12.1 : ca === 'bronquitis' ? 10.9 : 7.4, lin: urg ? 1.1 : 2.8, eos: ca === 'parasito' ? 1.9 : 0.6, mon: 0.3 }); },
      concl: (st, c) => { const urg = c.fase === 'urg' || c.fase === 'crisis'; if (asmaTarde(c) && asmaCorti(st) && !urg) return 'Leucograma de corticoides: neutrófilos altos, linfocitos y eosinófilos bajos. Es esperable con la prednisolona y no indica infección.';
        return st.ver.causa === 'parasito' ? 'Eosinofilia: puede ser asma o un parásito. No los distingue.' : 'Sin eosinofilia. Un hemograma normal no descarta el asma: la eosinofilia en sangre es poco frecuente.' + (urg ? ' Leucograma de estrés.' : ''); } },
    { id: 'bio', g: 'Sangre', t: 'Perfil bioquímico completo', d: 'Hígado, proteínas, glucosa, riñón y electrolitos.', c: 1, s: ['msdbio'], a: (st, c) => asmaTarde(c) && asmaCorti(st),
      filas: (st, c) => BIO({ glu: asmaGlu(st, c).glu, col: st.ver.diabetes === 'oculta' ? 190 : 130, crea: 1.4, bun: 24, alt: st.ver.diabetes === 'oculta' && asmaTarde(c) && asmaCorti(st) ? 104 : 46 }),
      concl: (st, c) => { const g = asmaGlu(st, c).glu; return g > 250 && st.ver.diabetes === 'oculta' ? 'Glucosa muy alta' + (asmaTarde(c) && asmaCorti(st) ? ' con el corticoide sistémico' : '') + ': hace falta la fructosamina para saber si es diabetes o estrés.' : g > 120 ? (c.fase === 'urg' || c.fase === 'crisis' ? 'Glucosa alta por el estrés de la crisis. El resto, normal.' : 'Glucosa algo alta con el corticoide. El resto, normal.') : 'Perfil bioquímico normal.'; } },
    { id: 'sdma', g: 'Sangre', t: 'SDMA', d: 'Marcador de la filtración renal.', c: 1, s: ['irisstage'], a: false,
      filas: () => [FILA_SDMA(10)], concl: () => 'Filtración renal normal: no aporta al problema respiratorio.' },
    { id: 'orina', g: 'Orina', t: 'Urianálisis completo con UPC', d: 'Densidad, tira, sedimento y proteína en orina.', c: 1, s: ['isfm2016'], a: st => st.ver.diabetes === 'oculta',
      filas: (st, c) => { const d = st.ver.diabetes === 'oculta' && asmaGlu(st, c).glu > 250; return ORINA({ du: d ? 1.030 : 1.044, glu: d ? 'positiva' : 'negativa' }); },
      concl: (st, c) => st.ver.diabetes === 'oculta' && asmaGlu(st, c).glu > 250 ? 'Glucosa en la orina, sin cetonas: el riñón ya no alcanza a retener la glucosa.' : 'Orina normal.' },
    { id: 't4', g: 'Hormonas', t: 'T4 total (tiroides)', d: 'Hormona tiroidea.', c: 1, s: ['idexxt4'], a: false,
      filas: () => [FILA_T4(2.0)], concl: () => 'T4 normal. A los 5 años el hipertiroidismo es muy raro: no aporta.' },
    { id: 'fru', g: 'Hormonas', t: 'Fructosamina', d: 'Promedio de la glucosa de las últimas semanas: separa la diabetes de la glucosa alta por estrés.', c: 1, s: ['idexxfru'], a: (st, c) => st.ver.diabetes === 'oculta' || asmaCorti(st) || c.fase === 'urg',
      filas: (st, c) => [FILA_FRU(asmaGlu(st, c).fru)],
      concl: (st, c) => { const f = asmaGlu(st, c).fru; return f > 286 ? 'Fructosamina alta: la glucosa ha estado alta por semanas. Es diabetes, y un corticoide sistémico largo la empeora.' : 'Fructosamina normal: la glucosa alta era por estrés' + (asmaCorti(st) && asmaTarde(c) ? ' o por el corticoide.' : '.') + ' No hay diabetes.'; } },
    { id: 'pa', g: 'Otros', t: 'Presión arterial sistólica', d: 'Doppler.', c: 1, s: ['acvim', 'irisstage'], a: st => st.ver.corazon === 'cmh',
      filas: () => [FILA_PA(132)], concl: st => 'Normotensa.' + (st.ver.corazon === 'cmh' ? ' La hipertensión no explica el engrosamiento del corazón.' : '') },
    { id: 'rxt', g: 'Imágenes', t: 'Radiografía de tórax', d: 'Tres proyecciones. Hay que acostar y sujetar a Canela.', c: 2, s: ['msdasma', 'msdpulm'], a: (st, c) => c.fase !== 'trat',
      informe: (st, c) => { const ca = st.ver.causa; if (asmaTarde(c) && c.fase !== 'crisis' && asmaControlada(st)) return 'Patrón bronquial leve, menor que en mayo.\nSin líquido pleural. Silueta cardíaca normal.';
        return ca === 'parasito' ? 'Patrón bronquial difuso con algunos nódulos intersticiales pequeños en los lóbulos caudales.\nSin líquido pleural. Silueta cardíaca normal.' : ca === 'bronquitis' ? 'Patrón bronquial difuso, con paredes bronquiales engrosadas.\nSin líquido pleural. Silueta cardíaca normal.' : 'Patrón bronquial difuso y pulmones algo hiperinsuflados.\nSin líquido pleural. Silueta cardíaca normal.'; },
      concl: (st, c) => asmaTarde(c) && c.fase !== 'crisis' && asmaControlada(st) ? 'Mejoría: el tratamiento está funcionando.' : 'Enfermedad de las vías aéreas bajas. La radiografía no distingue asma, parásito pulmonar o bronquitis con Mycoplasma: para eso sirven el lavado broncoalveolar y el Baermann.' + (c.fase === 'urg' || c.fase === 'crisis' ? ' En plena crisis, el estrés de la toma empeora la respiración.' : '') },
    { id: 'rxa', g: 'Imágenes', t: 'Radiografía de abdomen', d: 'Dos proyecciones.', c: 2, s: [], a: false,
      informe: () => 'Abdomen sin alteraciones.', concl: () => 'Normal: no aporta al problema respiratorio.' },
    { id: 'ecoa', g: 'Imágenes', t: 'Ecografía abdominal', d: 'Hígado, riñones, bazo, intestino y vejiga.', c: 2, s: [], a: false,
      informe: () => 'Hígado, vesícula, riñones, bazo, intestino y vejiga sin alteraciones.', concl: () => 'Abdomen normal: no aporta al problema respiratorio.' },
    { id: 'ecoc', g: 'Imágenes', t: 'Ecocardiograma', d: 'Corazón: antes de elegir broncodilatadores y fluidos.', c: 3, s: ['acvim'], a: (st, c) => c.fase === 'urg' || c.fase === 'lab' || st.ver.corazon === 'cmh',
      filas: st => [['Pared libre del ventrículo izquierdo en diástole', st.ver.corazon === 'cmh' ? '7,1' : '4,6', 'mm', PR.vi], ['Aurícula izquierda / aorta', st.ver.corazon === 'cmh' ? '1,5' : '1,3', '', 'rango del laboratorio: bajo 1,5'], ['Líquido pleural o pericárdico', 'no', '', '']],
      informe: st => st.ver.corazon === 'cmh' ? 'Ventrículo izquierdo con la pared engrosada, buena función sistólica.\nAurícula izquierda en el límite alto. Sin contraste espontáneo ni derrames.' : 'Estructura y función cardíacas dentro de lo normal. Sin derrames.',
      concl: st => st.ver.corazon === 'cmh' ? 'Cardiomiopatía hipertrófica sin insuficiencia cardíaca por ahora: evitar la terbutalina.' : 'Corazón normal: la tos y la dificultad para respirar no vienen del corazón.' },
    { id: 'flot', g: 'Específicos', t: 'Coproparasitario por flotación', d: 'Busca huevos en las fecas.', c: 1, s: ['capcael'], a: false,
      filas: () => [['Huevos de parásitos', 'No se observan', '', 'No se observan']],
      concl: st => 'Negativo. La flotación no sirve para buscar las larvas del parásito pulmonar' + (st.ver.causa === 'parasito' ? ', así que un negativo no lo descarta' : '') + ': para eso se usa el Baermann.' }
  ]
};
