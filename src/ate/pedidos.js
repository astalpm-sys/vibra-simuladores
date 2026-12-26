/* Pedir exámenes · VIBRA: Tromboembolismo felino (Lucas, 8 años, cardiomiopatía hipertrófica).
   Valores inventados, coherentes con lo sorteado (etapa, insuficiencia cardíaca, cuántas patas, potasio) y con el momento del caso. */
const ATE_FASE = { n0: 'pre', n1: 'pre', n2: 'pre', c0: 'pre', c1: 'pre', u1: 'urg', u3: 'hosp', u4: 'hosp2', c2: 'icc', r0: 'urg' };
const ateUrg = c => c.fase === 'urg', ateHosp = c => c.fase === 'hosp' || c.fase === 'hosp2';
const ATE_AIAO = { b1: 1.3, b2: 1.8, b2sec: 2.2 };
const PEDIDOS = {
  quien: 'la familia de Lucas',
  momento: (st, n) => ATE_FASE[n.id] || 'pre',
  fxExtra: (st, n, ids) => {
    const fx = {};
    if (n.id === 'u1' && !has(st, 'analgesia')) { fx.per = -2; }
    if ((n.id === 'u1' || n.id === 'c2' || n.id === 'r0') && ids.includes('rxt') && (st.ver.icc === 'si' || n.id === 'c2')) { fx.per = (fx.per || 0) - 2; fx.ani = -1; }
    return fx;
  },
  nota: 'Los resultados quedan en la ficha. Para actuar sobre un hallazgo, elige la decisión que corresponde en la escena. En la urgencia, cada examen que se hace antes de la analgesia o que estresa a un gato que respira mal tiene un costo para Lucas.',
  items: [
    { id: 'hemo', g: 'Sangre', t: 'Hemograma completo', d: 'Glóbulos rojos, blancos y plaquetas.', c: 1, s: ['msdhem'], a: false,
      filas: (st, c) => ateUrg(c) || c.fase === 'icc' ? HEMO({ hto: 39, leu: 18.9, neu: 16.2, lin: 0.8, eos: 0.1, pla: 310, pp: 7.6 }) : c.fase === 'hosp' ? HEMO({ hto: 33, leu: 15.2, neu: 12.9, lin: 1.1, eos: 0.2, pla: 290, pp: 6.8 }) : c.fase === 'hosp2' ? HEMO({ hto: 31, leu: 12.4, neu: 9.6, lin: 1.6, pla: 330, pp: 6.6 }) : HEMO({ hto: 37 }),
      concl: (st, c) => ateUrg(c) || c.fase === 'icc' ? 'Leucograma de estrés (neutrófilos altos y linfocitos bajos). No cambia el tratamiento de la urgencia.' : ateHosp(c) ? 'El estrés va cediendo. Hematocrito algo más bajo por la hospitalización y las muestras.' : 'Hemograma normal.' },
    { id: 'bio', g: 'Sangre', t: 'Perfil bioquímico completo, con CK', d: 'Hígado, músculo, proteínas, glucosa, riñón y electrolitos.', c: 1, s: ['msdbio', 'acvim'], a: (st, c) => c.fase !== 'pre',
      filas: (st, c) => {
        const tarde = has(st, 'llega_tarde');
        if (ateUrg(c)) return BIO({ alt: 160, ast: tarde ? 640 : 420, glu: 214, col: 130, bun: 41, crea: 2.0, ca: 8.3, p: 7.1, na: 151, k: tarde ? 5.4 : 4.6, cl: 118 }, [['CK', tarde ? '32.000' : '18.500', 'U/L', PR.ck]]);
        if (c.fase === 'hosp') return BIO({ alt: 210, ast: 610, glu: 140, bun: 46, crea: 2.3, ca: 8.6, p: 6.4, na: 150, k: st.ver.potasio === 'sube' ? (has(st, 'hiperk') ? 5.9 : 6.7) : 4.5, cl: 117 }, [['CK', '42.000', 'U/L', PR.ck]]);
        if (c.fase === 'hosp2') return BIO({ alt: 140, ast: 280, glu: 118, bun: 38, crea: 2.0, p: 5.2, k: 4.6 }, [['CK', '9.800', 'U/L', PR.ck]]);
        if (c.fase === 'icc') return BIO({ glu: 190, bun: 45, crea: 2.1, k: has(st, 'furo_casa') ? 3.6 : 4.2, na: 149 }, [['CK', '260', 'U/L', PR.ck]]);
        return BIO({ bun: 28, crea: 1.6, k: 4.3 }, [['CK', '150', 'U/L', PR.ck]]);
      },
      concl: (st, c) => {
        if (ateUrg(c)) return 'CK y AST muy altas: el músculo de las patas está dañado por la falta de sangre. Glucosa alta por estrés, urea algo alta y fósforo alto. Potasio ' + (has(st, 'llega_tarde') ? 'en el límite alto: tras horas sin sangre, vigilarlo de cerca.' : 'normal al ingreso.');
        if (c.fase === 'hosp') return st.ver.potasio === 'sube' ? 'El potasio subió al volver la sangre a las patas (lesión por reperfusión): riesgo de arritmias. La CK llega a su máximo.' : 'Potasio estable. La CK llega a su máximo y empieza a bajar.';
        if (c.fase === 'hosp2') return 'La CK baja: el daño muscular va cediendo. Potasio normal.';
        if (c.fase === 'icc') return 'Glucosa alta por estrés y urea algo alta.' + (has(st, 'furo_casa') ? ' Potasio en el límite bajo, por la furosemida.' : '');
        return 'Perfil bioquímico normal para la edad.';
      } },
    { id: 'sdma', g: 'Sangre', t: 'SDMA', d: 'Marcador de la filtración renal.', c: 1, s: ['irisstage'], a: false,
      filas: (st, c) => [FILA_SDMA(ateUrg(c) || c.fase === 'icc' ? 16 : ateHosp(c) ? 17 : 11)],
      concl: (st, c) => c.fase === 'pre' ? 'Filtración renal normal.' : 'SDMA levemente alta: durante la crisis el riñón recibe menos sangre. Se repite cuando Lucas esté estable.' },
    { id: 'orina', g: 'Orina', t: 'Urianálisis completo con UPC', d: 'Densidad, tira, sedimento y proteína en orina.', c: 1, s: ['isfm2016', 'irisstage'], a: false,
      filas: (st, c) => ateUrg(c) || ateHosp(c) ? ORINA({ du: 1.038, ph: 6.0, prot: 'trazas', sangre: 'positiva', sed: 'sin glóbulos rojos ni bacterias', upc: 0.2 }) : ORINA({ du: 1.046 }),
      concl: (st, c) => ateUrg(c) || ateHosp(c) ? 'Sangre en la tira sin glóbulos rojos en el sedimento: puede ser mioglobina del músculo dañado. Orina concentrada.' : 'Orina normal y concentrada.' },
    { id: 't4', g: 'Hormonas', t: 'T4 total (tiroides)', d: 'El consenso ACVIM la pide en gatos de 6 años o más con un corazón alterado.', c: 1, s: ['idexxt4', 'acvim'], a: (st, c) => c.fase === 'pre',
      filas: () => [FILA_T4(1.9)],
      concl: () => 'T4 normal: el hipertiroidismo no explica el engrosamiento del corazón. Se descarta una causa tratable de hipertrofia.' },
    { id: 'fru', g: 'Hormonas', t: 'Fructosamina', d: 'Promedio de la glucosa de las últimas semanas.', c: 1, s: ['idexxfru'], a: (st, c) => c.fase !== 'pre',
      filas: () => [FILA_FRU(228)],
      concl: (st, c) => c.fase === 'pre' ? 'Fructosamina normal: sin diabetes.' : 'Fructosamina normal: la glucosa alta de hoy es por estrés, no por diabetes.' },
    { id: 'pa', g: 'Otros', t: 'Presión arterial sistólica', d: 'Doppler. El consenso ACVIM la pide si el ventrículo está engrosado.', c: 1, s: ['acvim', 'irisstage'], a: (st, c) => c.fase === 'pre',
      filas: (st, c) => c.fase === 'pre' ? [FILA_PA(136)] : [['Presión arterial sistólica (Doppler, pata delantera)', '172', 'mm Hg', PR.pa]],
      concl: (st, c) => c.fase === 'pre' ? 'Normotenso: la hipertensión no explica el engrosamiento del corazón.' : 'Alta por dolor y estrés. Medida así, hoy no sirve para diagnosticar hipertensión, y en las patas traseras no se puede medir.' },
    { id: 'rxt', g: 'Imágenes', t: 'Radiografía de tórax', d: 'Tres proyecciones. Hay que acostar y sujetar al gato.', c: 2, s: ['acvim'], a: (st, c) => c.fase !== 'pre' || st.ver.estadio !== 'b1',
      informe: (st, c) => {
        if (c.fase === 'icc') return 'Silueta cardíaca agrandada, sobre todo la aurícula izquierda.\nPatrón intersticial a alveolar compatible con edema pulmonar.\nDerrame pleural leve.\nLucas se agitó y le costó más respirar durante la toma.';
        if (c.fase !== 'pre') return st.ver.icc === 'si' ? 'Silueta cardíaca agrandada, sobre todo la aurícula izquierda.\nPatrón intersticial a alveolar en los campos pulmonares, compatible con edema.\nLeve derrame pleural.' + (ateUrg(c) ? '\nLucas se agitó durante la toma.' : '') : 'Silueta cardíaca levemente agrandada.\nCampos pulmonares sin edema.\nSin derrame pleural.';
        return ({ b1: 'Silueta cardíaca de tamaño normal.\nCampos pulmonares normales.\nSin derrame pleural.', b2: 'Silueta cardíaca levemente agrandada, con la aurícula izquierda algo prominente.\nCampos pulmonares sin edema.\nSin derrame pleural.', b2sec: 'Silueta cardíaca agrandada, con la aurícula izquierda prominente.\nCampos pulmonares sin edema.\nSin derrame pleural.' })[st.ver.estadio];
      },
      concl: (st, c) => c.fase === 'icc' || (c.fase !== 'pre' && st.ver.icc === 'si') ? 'Insuficiencia cardíaca congestiva: edema pulmonar y derrame pleural. En un gato que respira mal, la toma misma lo estresa.' : c.fase !== 'pre' ? 'Sin edema: respira rápido por el dolor.' : st.ver.estadio === 'b1' ? 'Tórax normal. Una radiografía normal no descarta una cardiomiopatía: la etapa la da el ecocardiograma.' : 'La aurícula parece agrandada, pero solo el ecocardiograma mide cuánto.' },
    { id: 'rxa', g: 'Imágenes', t: 'Radiografía de abdomen', d: 'Dos proyecciones.', c: 2, s: [], a: false,
      informe: (st, c) => c.fase === 'pre' ? 'Abdomen sin alteraciones. Columna y caderas normales para la edad.' : 'Abdomen sin alteraciones. Columna y caderas sin lesiones.\nEl trombo no se ve en una radiografía.',
      concl: (st, c) => c.fase === 'pre' ? 'Normal: no aporta al estudio del corazón.' : 'Normal: no confirma ni descarta el trombo. El diagnóstico de la urgencia es clínico y se puede confirmar con ecografía.' },
    { id: 'ecoa', g: 'Imágenes', t: 'Ecografía abdominal con Doppler de la aorta', d: 'Abdomen y flujo de la aorta y las arterias de las patas.', c: 2, s: ['acvim'], a: (st, c) => ateUrg(c),
      informe: (st, c) => c.fase === 'pre' ? 'Hígado, riñones, bazo e intestino sin alteraciones.\nAorta abdominal con flujo normal hasta las arterias ilíacas.' : (st.ver.miembros === 'una' ? 'Aorta abdominal con flujo normal.\nMaterial ecogénico en el inicio de una arteria ilíaca, con flujo muy reducido hacia esa pata.' : 'Material ecogénico en el final de la aorta, en la división hacia las arterias ilíacas, sin flujo Doppler hacia las dos patas traseras.') + '\nRiñones con buen flujo. Resto del abdomen sin alteraciones.',
      concl: (st, c) => c.fase === 'pre' ? 'Abdomen normal: no aporta al estudio del corazón.' : 'Confirma el trombo y muestra cuánto tapa. El tratamiento empieza igual: analgesia primero.' },
    { id: 'ecoc', g: 'Imágenes', t: 'Ecocardiograma completo', d: 'Pared del ventrículo, tamaño de la aurícula y búsqueda de «humo» o trombo.', c: 3, s: ['acvim'], a: (st, c) => c.fase === 'pre' || c.fase === 'icc',
      filas: (st, c) => { const ai = c.fase === 'pre' ? ATE_AIAO[st.ver.estadio] : Math.max(1.9, ATE_AIAO[st.ver.estadio]); return [['Pared libre del ventrículo izquierdo en diástole', '6,6', 'mm', PR.vi], ['Aurícula izquierda / aorta', f1(ai), '', 'rango del laboratorio: bajo 1,5', ai >= 1.5 ? 'hi' : '']]; },
      informe: (st, c) => c.fase === 'pre' ? ({ b1: 'Ventrículo izquierdo: pared engrosada, con buena función sistólica.\nAurícula izquierda: tamaño normal, con buena contracción.\nSin contraste espontáneo ni trombos.\nSin derrame pericárdico ni pleural.', b2: 'Ventrículo izquierdo: pared engrosada.\nAurícula izquierda: moderadamente agrandada, con contracción conservada.\nSin contraste espontáneo ni trombos.\nSin derrame pericárdico ni pleural.', b2sec: 'Ventrículo izquierdo: pared engrosada.\nAurícula izquierda: muy agrandada, con contracción disminuida.\nContraste ecocardiográfico espontáneo («humo») en la aurícula y la orejuela. Sin trombo visible.\nSin derrame pericárdico ni pleural.' })[st.ver.estadio]
        : 'Ventrículo izquierdo: pared engrosada.\nAurícula izquierda: agrandada, con contracción disminuida.\n' + (st.ver.estadio === 'b2sec' ? 'Contraste espontáneo («humo») en la aurícula y la orejuela.\n' : 'Sin contraste espontáneo ni trombo visible.\n') + (c.fase === 'icc' || st.ver.icc === 'si' ? 'Derrame pleural leve.' : 'Sin derrame pericárdico ni pleural.'),
      concl: (st, c) => c.fase === 'pre' ? ({ b1: 'Cardiomiopatía hipertrófica, etapa B1 de la guía ACVIM: bajo riesgo por ahora.', b2: 'Cardiomiopatía hipertrófica, etapa B2: mayor riesgo de insuficiencia cardíaca y de trombo.', b2sec: 'Cardiomiopatía hipertrófica, etapa B2 con contraste espontáneo: riesgo muy alto de trombo.' })[st.ver.estadio] : 'Cardiomiopatía hipertrófica en etapa C: ya tuvo ' + (c.fase === 'icc' ? 'insuficiencia cardíaca.' : 'un trombo. El riesgo de otro es alto.') },
    { id: 'lact', g: 'Específicos', t: 'Lactato y glucosa en una pata trasera y en una delantera', d: 'Gota de sangre de cada pata, en la consulta.', c: 1, s: ['blastt'], a: true, si: (st, n) => n.id === 'u1' || n.id === 'r0',
      filas: st => { const t = has(st, 'llega_tarde'); return [['Lactato, pata trasera', t ? '13,2' : '8,4', 'mmol/L', '', 'hi'], ['Lactato, pata delantera', '2,1', 'mmol/L', ''], ['Glucosa, pata trasera', '38', 'mg/dL', PR.glu, 'lo'], ['Glucosa, pata delantera', '214', 'mg/dL', PR.glu, 'hi']]; },
      concl: st => 'La pata trasera casi no recibe sangre: lactato alto y glucosa muy baja frente a la pata delantera.' + (has(st, 'llega_tarde') ? ' En el ensayo BLASTT, un lactato sobre 11,5 mmol/L en la pata afectada se asoció a peor sobrevida.' : '') }
  ]
};
