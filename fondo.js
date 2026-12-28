/* VIBRA · fondo animado de la portada (28-12, pedido del profesor: «crear un fondo para la página de inicio»).
   Un paisaje en pixel art (arte v3) a pantalla completa, detrás de todo, oscurecido para que el texto se lea.
   Recorre los lugares de los juegos y pasa por amanecer, día, atardecer y noche. Con «reducir movimiento» queda quieto. */
(function(){
'use strict';
if(!window.__V3F)return;
let E;try{E=window.__V3F({PJ:{}});}catch(e){return;}
const VX=E.VX,F=E.PX3&&E.PX3.FONDOS;if(!VX||!F)return;
const quieto=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const st=document.createElement('style');
st.textContent=`
#vbFondo{position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden}
#vbFondo canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;image-rendering:pixelated;filter:saturate(.95) brightness(.62)}
#vbFondo::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(14,18,26,.35) 0%,rgba(14,18,26,.55) 38%,rgba(14,18,26,.86) 70%,rgba(14,18,26,.94) 100%)}
body>.wrap{position:relative;z-index:1}
.hero h1,.hero .sig,.hero .sub,.lead,.foot{text-shadow:0 2px 6px rgba(0,0,0,.85),0 0 2px rgba(0,0,0,.9)}
.lead{background:rgba(20,25,35,.55);border-radius:14px;padding:12px 16px}
.foot{background:rgba(20,25,35,.55);border-radius:12px;padding:8px 12px}
`;
document.head.appendChild(st);
const box=document.createElement('div');box.id='vbFondo';box.setAttribute('aria-hidden','true');
const cv=document.createElement('canvas');box.appendChild(cv);document.body.insertBefore(box,document.body.firstChild);
const gato={pelo:'#c8803e',raya:'#9a5a28',panza:'#f0dcc0',ojo:'#d8c040'};
/* lugares de los juegos: río (Anglo American), costa (influenza aviar), laguna (AHXN-25), caleta (Bahía del Sol), campo (Alto Nevado), casa con gata (Farmacología) */
const L=[
 [T=>F.estero(T,null,0),'amanecer'],
 [T=>F.playa(T,null,0),'dia'],
 [T=>F.humedal(T,null,0),'dia'],
 [T=>F.caleta(T,null,0),'atardecer'],
 [T=>F.campo(T,null,0),'atardecer'],
 [T=>{F.casa(T,null,0);VX.gato(gato,170,152,T,'echado');},'noche'],
].filter(x=>{try{return typeof x[0]==='function';}catch(e){return false;}});
const DUR=14000;let i=0;
function pone(){const k=L[i%L.length];try{VX.tocar(cv,k[0],()=>k[1]);}catch(e){}}
pone();
if(!quieto&&L.length>1)setInterval(()=>{if(document.hidden)return;i++;pone();},DUR);
})();
