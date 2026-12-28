/* VIBRA · botón «Volver atrás» común a los diez juegos (28-12, pedido del profesor).
   Guarda en esta pestaña cada pantalla por la que pasa el juego (decisión, animación, noticia, resultado)
   y deja volver a la anterior. vibra/build.py agrega al motor de cada juego un enlace mínimo (window.__VIBRA)
   para leer y reponer el estado; no cambia decisiones ni textos. */
(function(){
'use strict';
const V=window.__VIBRA;if(!V)return;
const HK='vibraAtras:'+location.pathname,MAX=60;
let H=[];try{H=JSON.parse(sessionStorage.getItem(HK)||'[]');if(!Array.isArray(H))H=[];}catch(e){H=[];}
const snap=()=>{try{if(!V.st||!V.ui)return null;const u={...V.ui};if('undo' in u)u.undo=null;return JSON.stringify({st:V.st,ui:u});}catch(e){return null;}};
const sig=j=>{try{const d=JSON.parse(j);const s=d.st||{},u=d.ui||{};return [s.node,u.stage,u.ri==null?'':u.ri,s.end||'',JSON.stringify(s.ind||''),(s.path||s.hist||s.dec||[]).length,u.instRes?1:0,u.mesaElegida||''].join('|');}catch(e){return '';}};
const guardar=()=>{try{sessionStorage.setItem(HK,JSON.stringify(H));}catch(e){}};
let last=null,quieto=false;
const css=document.createElement('style');
css.textContent='#vibraAtras{position:fixed;left:14px;bottom:14px;z-index:55;display:none;align-items:center;gap:6px;padding:10px 14px;border-radius:12px;border:2px solid #0f131b;box-shadow:0 0 0 2px #4a5673,0 6px 18px rgba(0,0,0,.35);background:#1b2230;color:#e8eef6;font:600 15px/1.2 Lexend,system-ui,sans-serif;cursor:pointer}#vibraAtras:hover{background:#243049}#vibraAtras:focus-visible{outline:3px solid #f0a030;outline-offset:2px}@media(max-width:640px){#vibraAtras{left:8px;bottom:8px;padding:8px 11px;font-size:14px}}';
document.head.appendChild(css);
const b=document.createElement('button');b.id='vibraAtras';b.type='button';b.innerHTML='<span aria-hidden="true">◀</span> Volver atrás';b.title='Volver a la pantalla anterior';
document.body.appendChild(b);
function upd(){let stg='';try{stg=V.ui&&V.ui.stage;}catch(e){}b.style.display=(H.length&&stg&&stg!=='intro'&&stg!=='rol')?'inline-flex':'none';}
V.onSave=()=>{if(quieto)return;const cur=snap();if(!cur)return;
 try{if(V.ui.stage==='intro'){H=[];guardar();}}catch(e){}
 if(last&&sig(cur)!==sig(last)){H.push(last);if(H.length>MAX)H.shift();guardar();}
 last=cur;setTimeout(upd,0);upd();};
V.onRender=()=>{if(!last)last=snap();upd();};
b.addEventListener('click',()=>{const cs=sig(snap());let prev=null;while(H.length){const p=H.pop();if(sig(p)!==cs){prev=p;break;}}guardar();if(!prev){upd();return;}
 const d=JSON.parse(prev);V.st=d.st;V.ui=d.ui;last=prev;quieto=true;try{V.save();}catch(e){}quieto=false;
 try{const co=document.getElementById('capOut');if(co)co.innerHTML='';}catch(e){}
 V.render();window.scrollTo({top:0,behavior:'smooth'});upd();});
last=snap();upd();
})();
