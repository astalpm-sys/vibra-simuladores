/* Partidas de ejemplo para el panel docente de la versión de prueba (estudiantes inventados). */
const fs=require('fs'),path=require('path');
const J=JSON.parse(fs.readFileSync(path.join(__dirname,'juegos.json'),'utf8'));
let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const est=[['e1','Estudiante de ejemplo 1','Magíster en Una Salud 2027','aprobado'],['e2','Estudiante de ejemplo 2','Magíster en Una Salud 2027','aprobado'],['e3','Estudiante de ejemplo 3','Magíster en Una Salud 2027','pendiente']];
const perfiles=est.map(([id,n,c,e],i)=>({id,nombre:n,curso:c,estado:e,rol:'estudiante',correo:'ejemplo'+(i+1)+'@ejemplo.cl',creado_en:'2026-12-24T12:0'+i+':00Z'}));
const partidas=[];let k=0;
J.forEach(j=>{const S=new Function(fs.readFileSync(path.join(__dirname,j.escenario),'utf8')+';return this;'.replace('this','{startState,NODES,visibles,choose,mesaPendiente,decidirMesa,MESA_DEC,instPendiente,decidirInst,decidirPlan,decidirPaquete,planAzar}'))();
 for(let r=0;r<3;r++){const modo=['facil','medio','dificil'][r];const st=S.startState('terreno',modo);let g=0;
  while(!st.end&&g++<300){if(S.mesaPendiente(st)){S.decidirMesa(st,Math.floor(rnd()*S.MESA_DEC.opts.length));continue;}const m=S.instPendiente(st);if(m){if(m.tipo==='plan')S.decidirPlan(st,S.planAzar(rnd));else if(m.tipo==='paquete'){const sel={};m.grupos.forEach(q=>sel[q.k]=Math.floor(rnd()*q.opts.length));S.decidirPaquete(st,sel);}else S.decidirInst(st,Math.floor(rnd()*m.opts.length));continue;}
   const n=S.NODES.find(x=>x.id===st.node);const v=S.visibles(n,st);S.choose(st,v[Math.floor(rnd()*v.length)].i);}
  partidas.push({id:'p'+(++k),usuario:est[r%2][0],simulador:j.id,final:st.end,indicadores:st.ind,iniciada:'2026-12-24T1'+(4+r)+':00:00Z',terminada:'2026-12-24T1'+(4+r)+':35:00Z',camino:{modo,nivel:st.nivel,profesion:['Médico/a veterinario/a','Enfermero/a','Médico/a'][r],cargo:'Sin cargo directivo',pasos:st.path}});}});
process.stdout.write(JSON.stringify({perfiles,partidas}));
