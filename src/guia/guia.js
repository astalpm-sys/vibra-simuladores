/* VIBRA · guía de juego común (diciembre 2026, pedido del profesor).
   - Elegir entre «Usar un personaje listo» y «Crear mi personaje».
   - Editor de personaje con cada ítem desplegable.
   - «Cómo se juega» colapsado.
   - Cuadros de ayuda en las primeras partidas, que explican la mecánica.
   Funciona solo sobre la página (no toca el motor del juego). vibra/build.py la agrega a cada juego. */
(function(){
'use strict';
const CFG=window.VIBRA_GUIA||{};
const FARMA=CFG.cat==='farmacologia';
const KEY='vibraGuia:'+(CFG.id||location.pathname);
const PARTIDAS_CON_AYUDA=3;
let G;try{G=JSON.parse(localStorage.getItem(KEY))||{};}catch(e){G={};}
G.visto=G.visto||{};
const guarda=()=>{try{localStorage.setItem(KEY,JSON.stringify(G));}catch(e){}};
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- estilos ---------- */
const st=document.createElement('style');
st.textContent=`
.gModo{display:grid;gap:8px;margin:10px 0 4px}
.gModo .gSw{display:flex;flex-wrap:wrap;gap:8px}
.gModo .gSw button,.gPre button{font:inherit;font-weight:700;background:var(--panel2,#2a3446);color:var(--ink,#f3efe6);border:1px solid var(--line,#3a4459);border-radius:10px;min-height:44px;padding:8px 14px;cursor:pointer}
.gModo .gSw button.on,.gPre button.on{border-color:var(--acc,#f0a03a);box-shadow:0 0 0 2px var(--acc,#f0a03a) inset}
.gPre[hidden],.edpj[hidden]{display:none!important}
.gPre{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
.gPre button{display:flex;align-items:center;gap:8px;text-align:left;font-weight:400}
.gPre button b{display:block;font-weight:700}
.gPre button small{display:block;color:var(--mute,#b4bccb);font-size:13px;line-height:1.25}
.gPre i{flex:none;width:18px;height:18px;border-radius:50%;border:2px solid rgba(255,255,255,.5)}
.gNota{color:var(--mute,#b4bccb);font-size:14px;margin:0}
.gGrp{margin:8px 0 2px;font-weight:700;font-size:14px;color:var(--mute,#b4bccb);text-transform:uppercase;letter-spacing:.04em}
details.gItem{border:1px solid var(--line,#3a4459);border-radius:10px;margin:6px 0;background:var(--panel2,#2a3446)}
details.gItem>summary{cursor:pointer;list-style:none;display:flex;align-items:center;gap:10px;padding:8px 12px;min-height:44px;font-weight:700}
details.gItem>summary::-webkit-details-marker{display:none}
details.gItem>summary::after{content:'›';margin-left:auto;color:var(--mute,#b4bccb);transition:transform .2s}
details.gItem[open]>summary::after{transform:rotate(90deg)}
details.gItem .gVal{font-weight:400;color:var(--mute,#b4bccb);display:inline-flex;align-items:center;gap:6px}
details.gItem .gVal i{width:16px;height:16px;border-radius:50%;border:1px solid rgba(255,255,255,.5);display:inline-block}
details.gItem>.sw{padding:0 10px 10px}
details.gIns{border:1px solid var(--line,#3a4459);border-radius:12px;margin:12px 0;background:var(--panel2,#2a3446)}
details.gIns>summary{cursor:pointer;list-style:none;display:flex;align-items:center;gap:10px;padding:10px 14px;min-height:44px;font-weight:700}
details.gIns>summary::-webkit-details-marker{display:none}
details.gIns>summary::after{content:'›';margin-left:auto;color:var(--mute,#b4bccb);transition:transform .2s}
details.gIns[open]>summary::after{transform:rotate(90deg)}
details.gIns>.gInsB{padding:0 14px 10px}
.gAyudaLnk{font:inherit;background:none;border:0;color:var(--acc,#f0a03a);text-decoration:underline;cursor:pointer;padding:6px 0;min-height:44px}
#gTour{position:fixed;inset:0;z-index:9000}
#gTour .gHole{position:fixed;border-radius:12px;box-shadow:0 0 0 9999px rgba(8,10,16,.66);outline:3px solid var(--acc,#f0a03a);transition:all .2s;pointer-events:none}
#gTour.sinHole .gHole{box-shadow:0 0 0 9999px rgba(8,10,16,.66);outline:0;width:0!important;height:0!important}
#gTour .gBub{position:fixed;width:min(380px,calc(100vw - 24px));background:var(--panel,#212938);color:var(--ink,#f3efe6);border:2px solid var(--acc,#f0a03a);border-radius:14px;padding:14px 16px;box-shadow:0 10px 30px rgba(0,0,0,.5);font-size:16px;line-height:1.5}
#gTour .gBub h3{margin:0 0 6px;font:700 18px Lexend,sans-serif;color:var(--acc,#f0a03a)}
#gTour .gBub p{margin:0 0 8px}
#gTour .gBub ul{margin:0 0 8px;padding-left:20px}
#gTour .gRow{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px}
#gTour .gRow button{font:inherit;font-weight:700;border-radius:10px;min-height:44px;padding:8px 16px;cursor:pointer}
#gTour .gGo{background:var(--acc,#f0a03a);color:#1b1408;border:0}
#gTour .gSkip{background:transparent;color:var(--ink,#f3efe6);border:1px solid var(--line,#3a4459)}
#gTour .gCnt{margin-left:auto;color:var(--mute,#b4bccb);font-size:13px}
`;
document.head.appendChild(st);

/* ---------- personajes listos (inventados) ---------- */
const PRESETS=[
 {nombre:'Valentina',prof:'Medicina veterinaria',d:'Pelo largo, delantal y fonendoscopio',look:{piel:'#c99a6e',ojos:'#5a3a22',pelo:'#1f1a17',peinado:'largo',barba:'no',lentes:'no',manga:'larga',ropa:'#3f7a4f',abajo:'pantalon',pantalon:'#2c3a56',delantal:'si',gorra:'no',guantes:'no',esteto:'fonendo'}},
 {nombre:'Matías',prof:'Medicina veterinaria',d:'Barba, polera azul y guantes',look:{piel:'#f1c9a5',ojos:'#3b6fb0',pelo:'#8a5a34',peinado:'corto',barba:'barba',lentes:'no',manga:'corta',ropa:'#22345a',abajo:'pantalon',pantalon:'#2a2a30',delantal:'no',gorra:'no',guantes:'#5a8fd8',esteto:'fonendo'}},
 {nombre:'Antonia',prof:'Enfermería',d:'Rizos, lentes y delantal',look:{piel:'#8d5a3b',ojos:'#20160f',pelo:'#1f1a17',peinado:'rizos',barba:'no',lentes:'si',manga:'larga',ropa:'#e08a2a',abajo:'pantalon',pantalon:'#3b5a85',delantal:'si',gorra:'no',guantes:'no',esteto:'no'}},
 {nombre:'Joaquín',prof:'Salud pública',d:'Rapado, lentes y jockey',look:{piel:'#e0b08a',ojos:'#5a3a22',pelo:'#3a2418',peinado:'rapado',barba:'bigote',lentes:'si',manga:'corta',ropa:'#7a2a3a',abajo:'short',pantalon:'#c9b48a',delantal:'no',gorra:'jockey',gorroC:'#3f7a4f',guantes:'no',esteto:'no'}},
];
function aplicaPreset(i){const P=PRESETS[i];const box=$('#box');if(!box||!P)return;
 for(const k in P.look){const b=box.querySelector('.edpj [data-k="'+k+'"][data-v="'+P.look[k]+'"]');if(b&&!b.classList.contains('on'))b.click();}
 const n=$('#pjN');if(n&&(!n.value||PRESETS.some(p=>p.nombre===n.value))){n.value=P.nombre;n.dispatchEvent(new Event('input',{bubbles:true}));}
 const p=$('#pjP');if(p&&(!p.value||PRESETS.some(q=>q.prof===p.value))){const opts=[...p.options].map(o=>o.value||o.textContent);
  const v=opts.includes(P.prof)?P.prof:(opts.includes('Medicina veterinaria')?'Medicina veterinaria':'');
  if(v&&p.value!==v){p.value=v;p.dispatchEvent(new Event('change',{bubbles:true}));}}
 G.preset=i;guarda();marcaPresets();refrescaValores();}
function marcaPresets(){document.querySelectorAll('.gPre [data-pre]').forEach(b=>b.classList.toggle('on',+b.dataset.pre===G.preset));}

/* ---------- editor: cada ítem desplegable ---------- */
function valorDe(sw){const on=sw.querySelector('.on');if(!on)return '';
 if(on.classList.contains('dotc'))return '<i style="background:'+esc(on.dataset.v)+'"></i>';
 return esc(on.textContent);}
function refrescaValores(){document.querySelectorAll('details.gItem').forEach(d=>{const v=d.querySelector('.gVal'),sw=d.querySelector('.sw');if(v&&sw)v.innerHTML=valorDe(sw);});}
function editorDesplegable(ed){if(ed.dataset.g)return;ed.dataset.g='1';
 ed.querySelectorAll('details.edg').forEach(grp=>{const tit=grp.querySelector('summary');const cont=document.createElement('div');cont.className='gGrpB';
  const h=document.createElement('div');h.className='gGrp';h.textContent=tit?tit.textContent:'';cont.appendChild(h);
  const kids=[...grp.children].filter(x=>x.tagName!=='SUMMARY');
  for(let i=0;i<kids.length;i++){const b=kids[i];if(b.tagName==='B'&&kids[i+1]&&kids[i+1].classList.contains('sw')){const sw=kids[i+1];i++;
    const d=document.createElement('details');d.className='gItem';const s=document.createElement('summary');
    s.innerHTML='<span>'+esc(b.textContent)+'</span><span class="gVal">'+valorDe(sw)+'</span>';d.appendChild(s);d.appendChild(sw);cont.appendChild(d);}
   else cont.appendChild(b);}
  grp.replaceWith(cont);});
 ed.addEventListener('click',e=>{if(e.target.closest('[data-k]'))setTimeout(refrescaValores,0);});}

/* ---------- pantalla de inicio ---------- */
function parcheIntro(intro){if(intro.dataset.g)return;intro.dataset.g='1';
 // 1. «Cómo se juega» colapsado
 const ul=[...intro.children].find(x=>x.tagName==='UL');
 if(ul){const d=document.createElement('details');d.className='gIns';
  d.innerHTML='<summary>Cómo se juega (instrucciones)</summary><div class="gInsB"></div>';ul.replaceWith(d);const B=d.querySelector('.gInsB');B.appendChild(ul);
  const p=document.createElement('p');p.className='gNota';p.textContent='En tus primeras partidas aparecerán cuadros de ayuda que te muestran cada parte del juego.';B.appendChild(p);}
 // 2. Personaje listo o propio
 const ed=intro.querySelector('.edpj');
 if(ed){editorDesplegable(ed);
  const m=document.createElement('div');m.className='gModo';
  m.innerHTML='<b>Tu personaje</b><div class="gSw" role="radiogroup" aria-label="Tu personaje"><button type="button" data-gm="listo">Usar un personaje listo</button><button type="button" data-gm="crear">Crear mi personaje</button></div>'+
   '<div class="gPre" role="radiogroup" aria-label="Personajes listos">'+PRESETS.map((p,i)=>'<button type="button" data-pre="'+i+'"><i style="background:'+p.look.ropa+'"></i><span><b>'+esc(p.nombre)+'</b><small>'+esc(p.d)+'</small></span></button>').join('')+'</div>'+
   '<p class="gNota" id="gModoTxt"></p>';
  ed.parentNode.insertBefore(m,ed);
  const pone=modo=>{G.modo=modo;guarda();m.querySelectorAll('[data-gm]').forEach(b=>{b.classList.toggle('on',b.dataset.gm===modo);b.setAttribute('aria-checked',b.dataset.gm===modo);});
   m.querySelector('.gPre').hidden=modo!=='listo';ed.hidden=modo!=='crear';
   $('#gModoTxt').textContent=modo==='listo'?'Elige uno y empieza. Puedes cambiarle el nombre más arriba; la profesión y la dificultad las eliges tú.':'Abre cada ítem para elegir. Tu personaje aparece a la derecha.';};
  m.querySelectorAll('[data-gm]').forEach(b=>b.onclick=()=>{pone(b.dataset.gm);if(b.dataset.gm==='listo'&&G.preset==null)aplicaPreset(0);});
  m.querySelectorAll('[data-pre]').forEach(b=>b.onclick=()=>aplicaPreset(+b.dataset.pre));
  if(!G.modo){const n=$('#pjN');G.modo=(n&&n.value&&!PRESETS.some(p=>p.nombre===n.value))?'crear':'listo';}
  pone(G.modo);if(G.modo==='listo'&&G.preset==null)aplicaPreset(0);marcaPresets();}
 // 3. Volver a ver la ayuda
 const go=intro.querySelector('#bGo');
 if(go&&go.parentNode&&(G.apagado||Object.keys(G.visto).length||(G.partidas||0)>=PARTIDAS_CON_AYUDA)){const l=document.createElement('button');l.type='button';l.className='gAyudaLnk';l.textContent='Volver a ver los cuadros de ayuda';
  l.onclick=()=>{G.visto={};G.apagado=false;G.partidas=0;guarda();l.textContent='Listo: los verás en tu próxima partida.';};go.parentNode.appendChild(l);}}

/* ---------- cuadros de ayuda ---------- */
let tour=null;
function ayudaActiva(){return !G.apagado&&(G.partidas||0)<=PARTIDAS_CON_AYUDA;}
function cierraTour(){if(tour){tour.el.remove();tour=null;window.removeEventListener('resize',ubica);window.removeEventListener('scroll',ubica,true);}}
function ubica(){if(!tour)return;const s=tour.pasos[tour.i];const hole=tour.el.querySelector('.gHole'),bub=tour.el.querySelector('.gBub');
 const t=s.el&&document.contains(s.el)?s.el:null;tour.el.classList.toggle('sinHole',!t);
 const vw=window.innerWidth,vh=window.innerHeight;let r=null;
 if(t){r=t.getBoundingClientRect();const p=6;hole.style.left=(r.left-p)+'px';hole.style.top=(r.top-p)+'px';hole.style.width=(r.width+2*p)+'px';hole.style.height=(r.height+2*p)+'px';}
 const bw=bub.offsetWidth,bh=bub.offsetHeight;let x,y;
 if(!r){x=(vw-bw)/2;y=(vh-bh)/2;}
 else{x=Math.min(Math.max(12,r.left),vw-bw-12);
  if(r.bottom+14+bh<vh)y=r.bottom+14;else if(r.top-14-bh>0)y=r.top-14-bh;else y=Math.max(12,vh-bh-12);}
 bub.style.left=x+'px';bub.style.top=y+'px';}
function muestra(){const s=tour.pasos[tour.i];
 if(s.el&&document.contains(s.el)){const r=s.el.getBoundingClientRect();if(r.top<70||r.bottom>window.innerHeight-60)s.el.scrollIntoView({block:r.height>window.innerHeight*.5?'start':'center'});}
 const bub=tour.el.querySelector('.gBub');const ult=tour.i===tour.pasos.length-1;
 bub.innerHTML='<h3>'+s.t+'</h3>'+s.x+'<div class="gRow"><button class="gGo" type="button">'+(ult?'Entendido':'Siguiente')+'</button>'+(tour.pasos.length>1&&!ult?'<button class="gSkip" type="button">Saltar la ayuda</button>':'')+(tour.pasos.length>1?'<span class="gCnt">'+(tour.i+1)+' de '+tour.pasos.length+'</span>':'')+'</div>';
 bub.querySelector('.gGo').onclick=()=>{if(ult)cierraTour();else{tour.i++;muestra();}};
 const sk=bub.querySelector('.gSkip');if(sk)sk.onclick=()=>{G.apagado=true;guarda();cierraTour();};
 requestAnimationFrame(()=>{ubica();bub.querySelector('.gGo').focus({preventScroll:true});});}
function abre(id,pasos){pasos=pasos.filter(p=>p&&(p.el===null||p.el));if(!pasos.length||tour)return;G.visto[id]=1;guarda();
 const el=document.createElement('div');el.id='gTour';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Ayuda del juego');
 el.innerHTML='<div class="gHole"></div><div class="gBub"></div>';document.body.appendChild(el);
 el.addEventListener('keydown',e=>{if(e.key==='Escape'){cierraTour();}});
 tour={el,pasos,i:0};window.addEventListener('resize',ubica);window.addEventListener('scroll',ubica,true);muestra();}
const P=(el,t,x)=>({el,t,x});
function nombresIndicadores(){return [...document.querySelectorAll('#inds .ind')].map(d=>{const c=d.cloneNode(true);c.querySelectorAll('b,.delta,.bar').forEach(z=>z.remove());return c.textContent.trim();}).filter(Boolean);}
function revisa(){if(!ayudaActiva()||tour)return;const box=$('#box');if(!box)return;
 const ab=box.querySelector('#abGo,#abSig,#abCap');
 if(ab&&!G.visto.abcde){abre('abcde',[P(box,'Urgencia: el ABCDE','<p>Antes de tratar, examinas al paciente en orden: <b>A</b> vía aérea, <b>B</b> respiración, <b>C</b> circulación, <b>D</b> estado neurológico y <b>E</b> exposición y temperatura.</p><p>En Fácil el juego te lleva letra por letra. En Medio y Difícil eliges tú el orden, y revisar tarde lo urgente tiene consecuencias.</p>')]);return;}
 const timer=box.querySelector('.timer');
 if(timer&&!G.visto.timer){abre('timer',[P(timer,'Tiempo para decidir','<p>En Difícil tienes 60 segundos para cada decisión. Si se acaba el tiempo, el equipo se queda sin decidir y eso también tiene consecuencias.</p>')]);return;}
 const ch=box.querySelector('.ch'),ask=box.querySelector('.ask');
 if(ch&&ask&&!ab&&!G.visto.inicio){const ind=nombresIndicadores();const vt=($('#stage .vtag')||{}).textContent||'';const ex=$('#bEx');const tools=$('.tools');
  const extra=(ch.querySelector('.nv')?'<li>Las marcadas con <b>★ Por tu cargo</b> solo aparecen según tu nivel de poder.</li>':'')+(ch.querySelector('.ms')?'<li>Las marcadas con <b>◆ Acuerdo del equipo</b> son decisiones que toma el equipo completo.</li>':'');
  abre('inicio',[
   P($('#etapas'),'Tu avance','<p>Cada punto de esta línea es una estación del caso, y cada color es una fase. Aquí ves en qué estación vas y cuántas te faltan.</p>'),
   P($('#inds'),'Los indicadores','<p>Muestran cómo va el caso'+(ind.length?': '+esc(ind.join(', ').toLowerCase()):'')+'.</p><p>Van de 0 a 100 y cambian con cada decisión. Si dos o más bajan a 20 o menos, la situación se te escapa de las manos y el caso colapsa.</p><p>Para saber qué mide cada uno, toca «¿Qué mide cada indicador?», justo debajo.</p>'),
   P($('#stage'),vt==='Mapa'?'El mapa':'La escena',vt==='Mapa'?'<p>El mapa muestra los lugares del caso. Sus colores cambian según cómo va el caso, para que veas de un vistazo dónde está el problema.</p>':'<p>Aquí ves dónde ocurre cada momento del caso y quién habla. Arriba a la izquierda aparece la fecha.</p>'),
   P(ch,'Tus opciones','<p>Lee la pregunta y toca la opción que elijas. No hay respuestas correctas: cada opción tiene consecuencias, que verás enseguida.</p>'+(extra?'<ul>'+extra+'</ul>':'')),
   ex?P(ex,'Pedir exámenes','<p>Durante una consulta puedes pedir exámenes: hemograma, bioquímica, orina, imágenes y otros. Cada examen tiene un costo para la familia y queda registrado para tu profesor.</p><p>Un examen que no corresponde en ese momento sale normal y no te ayuda a decidir.</p>'):null,
   P(tools,'Herramientas','<ul><li><b>Glosario:</b> siglas y términos. También puedes tocar una sigla en el texto.</li><li><b>Fichas:</b> la información y la evidencia que vas reuniendo.</li><li><b>Fuentes:</b> de dónde viene cada dato real.</li><li><b>Empezar de nuevo:</b> reinicia la partida.</li></ul>')]);return;}
 const del=document.querySelector('#inds .delta');
 if(del&&!G.visto.resultado){abre('resultado',[P($('#inds'),'Las consecuencias','<p>Tu decisión ya cambió el caso. Junto a cada indicador ves cuánto subió (+) o bajó (−).</p><p>Abajo se cuenta qué pasó. Algunas consecuencias se notan recién más adelante.</p>')]);return;}
 const real=box.querySelector('.real .k');
 if(real&&/^(Evidencia|Hecho real)/i.test(real.textContent.trim())&&!G.visto.evidencia){abre('evidencia',[P(box.querySelector('.real'),'Información real','<p>Los recuadros como este traen evidencia o hechos reales, siempre con su fuente. Todo lo demás del caso (personas, diálogos y sucesos) es inventado.</p>')]);return;}
 if(real&&/^Cambio de rol/i.test(real.textContent.trim())&&!G.visto.nivel){abre('nivel',[P(box.querySelector('.real'),'Cambio de cargo','<p>Tu cargo cambió en esta fase. Con otro nivel de poder aparecen decisiones distintas, marcadas con ★.</p>')]);return;}
 const inst=box.querySelector('.instc .rolc');
 if(inst&&!G.visto.inst){abre('inst',[P(box.querySelector('.instc'),'Ruta institucional','<p>Por un momento asumes otro cargo, por ejemplo una autoridad. Lo que decidas desde ahí también mueve los indicadores, mientras el problema sigue avanzando.</p>')]);return;}
 const fin=box.querySelector('.fin');
 if(fin&&!G.visto.fin){abre('fin',[P(fin,'Llegaste a un final','<p>No hay puntaje: este es el resultado de tus decisiones. Abajo ves por qué llegaste aquí y el camino que seguiste.</p><p>Juega otra vez y decide distinto: hay varios finales posibles.</p>')]);return;}
}
/* ---------- observar la página ---------- */
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#bGo')){G.partidas=(G.partidas||0)+1;guarda();}},true);
let pend=0;
function pasa(){pend=0;const intro=document.querySelector('#box .intro');if(intro)parcheIntro(intro);setTimeout(revisa,350);}
const mo=new MutationObserver(()=>{if(!pend)pend=requestAnimationFrame(pasa);});
function arranca(){const box=$('#box');if(!box){setTimeout(arranca,100);return;}mo.observe(box,{childList:true,subtree:true});pasa();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',arranca);else arranca();
window.VIBRA_GUIA_API={estado:()=>JSON.parse(JSON.stringify(G)),presets:PRESETS};
})();
