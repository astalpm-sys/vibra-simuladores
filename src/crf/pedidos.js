/* Pedir exámenes · VIBRA: CERIF (cuatro gatos: Tito, Greta, Nube y Pimienta). Valores inventados, coherentes con lo sorteado
   (agente, retrovirus, riñones de Tito) y con el momento del caso: diciembre con Tito deshidratado, el control de enero,
   la recaída de marzo y el control de junio. */
const CRF_FASE = { b0: 'dic', b1: 'dic', b2: 'dic', b3: 'dic', c0: 'dic', c1: 'dic', c2h: 'dic', c2c: 'dic', c2l: 'dic', c2m: 'dic', c3: 'ene', m0: 'mar', k0: 'mar', k1: 'mar', s0: 'jun', f0: 'jun', f1: 'jun' };
const crfDesh = (st, c) => c.fase === 'dic' && !has(st, 'hidrata');
const crfErc = st => st.ver.renal === 'erc';
const crfEnfermo = st => st.ver.agente === 'fcv' ? 'Pimienta' : 'Greta';
const crfTito = (st, c) => c.fase !== 'mar';
function crfRenal(st, c) {
  const e = crfErc(st), d = crfDesh(st, c);
  if (c.fase === 'ene' && has(st, 'ira')) return { cr: 3.4, sdma: 34, bun: 72, p: 6.8, k: 5.0, du: 1.014, upc: 0.25 };
  if (c.fase === 'jun' && has(st, 'ira')) return { cr: 2.2, sdma: 22, bun: 40, p: 5.0, k: 4.2, du: 1.020, upc: 0.2 };
  if (e) return d ? { cr: 2.6, sdma: 23, bun: 48, p: 5.4, k: 3.9, du: 1.024, upc: 0.18 } : { cr: c.fase === 'jun' ? 2.2 : 2.1, sdma: 21, bun: 38, p: 4.9, k: 4.1, du: 1.022, upc: 0.18 };
  return d ? { cr: 1.7, sdma: 15, bun: 37, p: 4.6, k: 4.0, du: 1.052, upc: 0.1 } : { cr: 1.3, sdma: 12, bun: 26, p: 4.2, k: 4.1, du: 1.045, upc: 0.1 };
}
const PEDIDOS = {
  quien: 'Valentina',
  momento: (st, n) => CRF_FASE[n.id] || 'dic',
  fuera: 'En este momento los gatos están en la casa: los exámenes se piden en la próxima consulta.',
  items: [
    { id: 'hemo', g: 'Sangre', t: (st, c) => 'Hemograma completo de ' + (crfTito(st, c) ? 'Tito' : crfEnfermo(st)), d: 'Glóbulos rojos, blancos y plaquetas.', c: 1, s: ['msdhem'], a: (st, c) => c.fase === 'dic' && st.ver.retro === 'vif',
      filas: (st, c) => { if (!crfTito(st, c)) return HEMO({ hto: 37, leu: 17.9, neu: 14.8, lin: 1.4, eos: 0.2 }); const vif = st.ver.retro === 'vif';
        if (c.fase === 'dic') return HEMO({ hto: crfDesh(st, c) ? 44 : 38, leu: vif ? 6.1 : 16.8, neu: vif ? 4.2 : 13.6, lin: vif ? 0.9 : 1.2, eos: 0.1, pp: crfDesh(st, c) ? 8.2 : 7.3 });
        return HEMO({ hto: 37, leu: vif ? 6.4 : 9.6, neu: vif ? 4.1 : 6.0, lin: vif ? 1.3 : 2.7 }); },
      concl: (st, c) => { if (!crfTito(st, c)) return 'Neutrófilos en el límite alto, por la infección. El hemograma no dice qué agente es.'; const vif = st.ver.retro === 'vif';
        if (c.fase === 'dic') return (crfDesh(st, c) ? 'Hematocrito y proteínas altos por la deshidratación. ' : '') + (vif ? 'Leucocitos bajos para un gato con fiebre e infección, con linfocitos bajos: conviene buscar retrovirus.' : 'Leucograma de estrés e infección (neutrófilos altos y linfocitos bajos). No dice qué agente es.');
        return vif ? 'Linfocitos en el límite bajo.' : 'Hemograma normal.'; } },
    { id: 'bio', g: 'Sangre', t: (st, c) => 'Perfil bioquímico completo de ' + (crfTito(st, c) ? 'Tito' : crfEnfermo(st)), d: 'Hígado, proteínas, glucosa, riñón y electrolitos.', c: 1, s: ['msdbio', 'irisstage'], a: (st, c) => crfTito(st, c),
      filas: (st, c) => { if (!crfTito(st, c)) return BIO({ glu: 158, crea: 1.3, bun: 30, alb: 3.4, glob: 4.4 }); const r = crfRenal(st, c), d = crfDesh(st, c);
        return BIO({ alt: 55, alb: d ? 3.9 : 3.3, glob: d ? 4.7 : 4.1, glu: c.fase === 'dic' ? 162 : 110, bun: r.bun, crea: r.cr, p: r.p, k: r.k, na: d ? 158 : 152 }).map(f => f[0] === 'Creatinina' ? [f[0], f[1], f[2], 'IRIS etapa 1: bajo 1,6', r.cr >= 1.6 ? 'hi' : ''] : f); },
      concl: (st, c) => { if (!crfTito(st, c)) return 'Glucosa alta por estrés. El resto, normal.'; const r = crfRenal(st, c);
        if (c.fase === 'ene' && has(st, 'ira')) return 'La creatinina subió después del meloxicam: daño renal agudo sobre su riñón.';
        if (crfDesh(st, c)) return 'Tito está deshidratado: la urea y la creatinina de hoy pueden estar altas solo por eso. Para saber cómo están sus riñones, se repite con Tito hidratado. Glucosa alta por estrés.';
        return r.cr >= 1.6 ? 'Creatinina sobre 1,6 mg/dL ya hidratado: compatible con ERC en etapa 2 de IRIS. Un AINE está contraindicado en un gato con disfunción renal.' : 'Riñón e hígado normales.'; } },
    { id: 'sdma', g: 'Sangre', t: 'SDMA de Tito', d: 'Marcador de la filtración renal que usa IRIS.', c: 1, s: ['irisstage'], a: true, si: (st, n) => CRF_FASE[n.id] !== 'mar',
      filas: (st, c) => [FILA_SDMA(crfRenal(st, c).sdma)],
      concl: (st, c) => { const v = crfRenal(st, c).sdma; return v >= 18 ? 'SDMA de 18 µg/dL o más: según IRIS, la filtración de Tito está baja.' + (crfDesh(st, c) ? ' Ojo: hoy está deshidratado.' : '') : v > 14 ? 'SDMA levemente alta con Tito deshidratado: se repite hidratado.' : 'SDMA normal.'; } },
    { id: 'orina', g: 'Orina', t: 'Urianálisis completo de Tito con UPC', d: 'Densidad, tira, sedimento y proteína en orina. Tito tiene antecedente de cálculos.', c: 1, s: ['isfm2016', 'irisstage'], a: true, si: (st, n) => CRF_FASE[n.id] !== 'mar',
      filas: (st, c) => { const r = crfRenal(st, c); return ORINA({ du: r.du, ph: 6.8, prot: r.upc >= 0.2 ? 'trazas' : 'negativo', sed: 'escasos cristales de estruvita; sin bacterias ni cilindros', upc: r.upc }); },
      concl: (st, c) => { const r = crfRenal(st, c); return (r.du < 1.035 ? 'Orina poco concentrada: Tito no concentra bien, y eso apoya un problema del riñón.' : 'Orina bien concentrada: el riñón concentra.' + (crfDesh(st, c) ? ' Si la creatinina está alta hoy, lo más probable es la deshidratación.' : '')) + ' No proteinúrico. Unos pocos cristales sin cálculo ni infección no piden tratamiento.'; } },
    { id: 't4', g: 'Hormonas', t: 'T4 total de Tito', d: 'Hormona tiroidea. Tito tiene 12 años.', c: 1, s: ['idexxt4', 'isfm2016'], a: (st, c) => c.fase === 'dic' || c.fase === 'ene', si: (st, n) => CRF_FASE[n.id] !== 'mar',
      filas: () => [FILA_T4(2.1)],
      concl: () => 'T4 normal: el hipertiroidismo es poco probable.' },
    { id: 'fruG', g: 'Hormonas', t: 'Glucosa y fructosamina de Greta', d: 'Greta tiene sobrepeso. La fructosamina refleja la glucosa de las últimas semanas.', c: 1, s: ['idexxfru', 'msdbio'], a: false, si: (st, n) => CRF_FASE[n.id] !== 'mar',
      filas: st => [['Glucosa', has(st, 'pred') ? '214' : '182', 'mg/dL', PR.glu], FILA_FRU(251)],
      concl: st => 'Glucosa alta por estrés' + (has(st, 'pred') ? ' y por el corticoide' : '') + ', con fructosamina normal: no es diabetes. Su sobrepeso sí aumenta el riesgo a futuro, y los corticoides también.' },
    { id: 'pa', g: 'Otros', t: 'Presión arterial sistólica de Tito', d: 'Doppler; IRIS la pide en todo gato con sospecha de ERC.', c: 1, s: ['irisstage'], a: (st, c) => crfErc(st), si: (st, n) => CRF_FASE[n.id] !== 'mar',
      filas: (st, c) => [FILA_PA(c.fase === 'dic' ? 142 : c.fase === 'ene' ? 138 : 140)],
      concl: (st, c) => c.fase === 'dic' || c.fase === 'jun' ? 'Prehipertenso (140 a 159 mm Hg): se repite en calma.' : 'Normotenso hoy.' },
    { id: 'rxt', g: 'Imágenes', t: (st, c) => crfTito(st, c) ? 'Radiografía de tórax de Tito y Greta' : 'Radiografía de tórax de ' + crfEnfermo(st), d: 'Tres proyecciones por gato.', c: 2, s: ['iscaid'], a: false,
      informe: (st, c) => crfTito(st, c) ? 'Tito: campos pulmonares y silueta cardíaca normales.\nGreta: ' + (st.ver.agente === 'myco' ? 'leve patrón bronquial, sin consolidación.' : 'campos pulmonares normales; la grasa del tórax disminuye el detalle.') + '\nSin derrame pleural en ninguno.' : 'Campos pulmonares normales. Sin consolidación ni derrame.',
      concl: st => 'Sin neumonía: es una enfermedad de las vías respiratorias altas. La radiografía no dice qué agente la causa.' },
    { id: 'rxa', g: 'Imágenes', t: 'Radiografía de abdomen de Tito', d: 'Busca cálculos, por su antecedente.', c: 2, s: ['isfm2016'], a: (st, c) => c.fase === 'dic', si: (st, n) => CRF_FASE[n.id] !== 'mar',
      informe: st => 'Riñones ' + (crfErc(st) ? 'en el límite bajo de tamaño, de contorno algo irregular' : 'de tamaño y forma normales') + '.\nSin cálculos radiopacos en riñones, uréteres ni vejiga.',
      concl: st => 'Sin cálculos que se vean en la radiografía.' + (crfErc(st) ? ' Para ver la estructura del riñón aporta más la ecografía.' : '') },
    { id: 'ecoa', g: 'Imágenes', t: 'Ecografía abdominal de Tito', d: 'Riñones, vías urinarias y resto del abdomen.', c: 2, s: ['isfm2016'], a: st => crfErc(st), si: (st, n) => CRF_FASE[n.id] !== 'mar',
      informe: st => crfErc(st) ? 'Riñones: algo pequeños, con la corteza hiperecoica y la diferenciación corticomedular disminuida.\nPelvis renales sin dilatación. Sin cálculos ni obstrucción.\nVejiga con sedimento escaso. Hígado, bazo e intestino sin alteraciones.' : 'Riñones de tamaño y estructura normales.\nSin cálculos ni obstrucción.\nVejiga, hígado, bazo e intestino sin alteraciones.',
      concl: st => crfErc(st) ? 'Compatible con enfermedad renal crónica, sin obstrucción.' : 'Abdomen normal.' },
    { id: 'ecoc', g: 'Imágenes', t: 'Ecocardiograma de Tito', d: 'Estructura y función del corazón.', c: 3, s: ['acvim'], a: false, si: (st, n) => CRF_FASE[n.id] !== 'mar',
      filas: () => [['Pared libre del ventrículo izquierdo en diástole', '4,8', 'mm', PR.vi], ['Aurícula izquierda / aorta', '1,3', '', 'rango del laboratorio: bajo 1,5']],
      informe: () => 'Estructura y función cardíacas dentro de lo normal. Sin derrames.',
      concl: () => 'Corazón normal: no aporta al problema respiratorio.' }
  ]
};
