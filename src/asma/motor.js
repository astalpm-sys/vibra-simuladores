/* ---------- motor VIBRA (copia del motor de los casos de la evaluación 3, adaptada a una clínica) ----------
   Copia del motor de VIBRA: Tromboembolismo felino. Cambios para el juego de asma felina: plan de seguimiento de Canela (respiración, crisis y efectos del corticoide) y la causa que se aclara al juntar Baermann y lavado (revisaCausa). Del juego de complejo respiratorio felino: plan de seguimiento de Tito. Del juego de VIF: empieza en el primer nodo del caso. Del juego de ERC felina: cargo de internista. Cambios del juego del tromboembolismo: cargos de la clínica, nodos que solo aparecen en un camino (solo),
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
  if (typeof revisaCausa === 'function') revisaCausa(st);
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
  if (typeof revisaCausa === 'function') revisaCausa(st);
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

/* Plan de seguimiento de Canela (respiración, crisis y efectos del corticoide): qué observar, qué exámenes, quién y cada cuánto. Reglas del juego. */
function planFx(sel) {
  const P = sel.puntos || [], M = (sel.matrices || []).filter(m => m !== 'nada'), fx = { sab: 0, per: 0, ani: 0, coo: 0, con: 0 }, notas = [];
  fx.sab += 2 * P.length + 2 * M.length; fx.con -= M.length;
  if (P.includes('fr')) { fx.ani += 3; notas.push('Mirar la respiración en reposo en casa ayuda a ver una crisis antes de que Canela llegue con la boca abierta.'); } else notas.push('Sin mirar la respiración en casa, una crisis puede pasar inadvertida hasta que es grave.');
  if (P.includes('tos')) { fx.ani += 2; notas.push('Un diario de tos y crisis muestra si el tratamiento de base alcanza o si hay que ajustarlo.'); }
  if (P.includes('agua')) { fx.ani += 2; notas.push('El corticoide da sed y orina abundantes, y empeora una diabetes que ya existía (Venema 2010): conviene anotarlo.'); }
  if (P.includes('inh')) { fx.per += 3; notas.push('Saber si Canela acepta la mascarilla decide si el inhalado sirve en su casa.'); }
  if (P.includes('peso')) fx.ani += 1;
  if (M.includes('gluc')) { fx.ani += 3; notas.push('La glucosa y la fructosamina antes de un corticoide largo dicen si Canela tiene una diabetes oculta.'); }
  if (M.includes('bal')) { fx.per -= 3; notas.push('Un lavado de control requiere anestesia: tiene sentido antes de bajar mucho la dosis, no cada semana.'); }
  if (M.includes('rx')) notas.push('La radiografía es inespecífica en el asma y puede salir normal (Venema 2010).');
  if (!M.length) { fx.sab -= 4; notas.push('Sin ningún examen, el equipo decide a ciegas sobre los efectos del corticoide.'); }
  const q = (PLAN.quien.find(x => x[0] === sel.quien) || []);
  const fuera = M.filter(m => !(q[2] || []).includes(m));
  if (sel.quien === 'interno') { fx.coo -= 4; fx.sab -= 2; notas.push('Un interno/a sin supervisión no debería quedar solo con el seguimiento de una gata que acaba de salir de una crisis.'); }
  else if (sel.quien === 'tutor') { fx.per += 2; fx.coo += 1; notas.push('Rodrigo puede registrar en casa la respiración, la tos y el agua que toma, pero los exámenes se toman en la clínica.' + (M.length ? ' Hace falta sumar a alguien de la clínica para ' + M.map(m => (PLAN.matrices.find(x => x[0] === m) || [m, m])[1].toLowerCase()).join(', ') + '.' : '')); }
  else if (q.length && M.length && fuera.length === 0) { fx.coo += 3; notas.push('Quien queda a cargo sabe hacer esos exámenes.'); }
  else if (q.length && fuera.length) { fx.coo -= 2; notas.push('Quien queda a cargo no suele hacer ' + fuera.map(m => (PLAN.matrices.find(x => x[0] === m) || [m, m])[1].toLowerCase()).join(', ') + ': conviene sumar a alguien más.'); }
  if (sel.cada === 'una') { fx.sab -= 3; notas.push('Una sola vez no muestra si Canela mejora o empeora.'); }
  else if (sel.cada === 'c1') { fx.per -= 4; fx.coo -= 2; notas.push('Cada hora no tiene sentido en casa y estresa a una gata con asma.'); }
  else notas.push('Una vez al día en casa y exámenes en el control permiten ajustar sin estresar a Canela.');
  Object.keys(fx).forEach(k => { if (!fx[k]) delete fx[k]; });
  return { fx, notas };
}
PLAN.revela = [[s => (s.matrices || []).includes('gluc') && s.cada !== 'una', 'diabetes']];
function decidirPlan(st, sel) {
  const m = instPendiente(st); if (!m || m.tipo !== 'plan') return null;
  const r = planFx(sel); const fx = { ...r.fx }; Object.entries(INST_PRESION).forEach(([k, v]) => { fx[k] = (fx[k] || 0) + v; });
  st.instHechos = (st.instHechos || []).concat(m.id);
  apply(st, fx); st.flags.push('vigilancia');
  (PLAN.revela || []).forEach(([cond, k]) => { if (cond(sel)) { investigar(st, k); r.notas.push('Con este plan el equipo descubre algo de Canela: ' + RESULTADOS[k][st.ver[k]].t + '.'); } });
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
