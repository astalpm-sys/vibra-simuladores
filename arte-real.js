/* VIBRA · estilo realista (arte-real). Archivo armado por arte-real/armar.py: no editar a mano. */
/* VIBRA · estilo «realista» (ilustración pintada con luz, relieve, texturas y profundidad).
   Motor propio en Canvas 2D a 960×540 lógicos, escalado a la pantalla. Solo arte: no toca decisiones.
   Lo que no cambia (montañas, suelo, salas) se pinta una vez píxel a píxel con relieve e iluminación y queda en caché;
   cada cuadro solo dibuja lo que se mueve. API: RE.tocar(cv, escena(ctx,T), {quieto,onT}). */
const RE=(()=>{
const W=960,H=540;
/* ---------- ruido ---------- */
function hash(n){n|=0;n=Math.imul(n^(n>>>16),0x45d9f3b);n=Math.imul(n^(n>>>16),0x45d9f3b);n^=n>>>16;return (n&0x7fffffff)/1073741823.5-1;}
const h01=n=>hash(n)*.5+.5;
function h2(x,y){return hash(Math.imul(x|0,374761)^Math.imul(y|0,668265)^0x5bd1e995);}
function n1(x){const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return hash(i)*(1-u)+hash(i+1)*u;}
function n2(x,y){const i=Math.floor(x),j=Math.floor(y),fx=x-i,fy=y-j,ux=fx*fx*(3-2*fx),uy=fy*fy*(3-2*fy);
 const a=h2(i,j),b=h2(i+1,j),c=h2(i,j+1),d=h2(i+1,j+1);return (a*(1-ux)+b*ux)*(1-uy)+(c*(1-ux)+d*ux)*uy;}
function fbm(x,o){let s=0,a=.5,f=1;for(let k=0;k<(o||5);k++){s+=a*n1(x*f+k*17.3);a*=.5;f*=2.03;}return s;}
function fbm2(x,y,o){let s=0,a=.5,f=1;for(let k=0;k<(o||4);k++){s+=a*n2(x*f+k*7.1,y*f-k*3.7);a*=.5;f*=2.02;}return s;}
function ridged(x,y,o){let s=0,a=.55,f=1;for(let k=0;k<(o||4);k++){const v=1-Math.abs(n2(x*f+k*5.3,y*f+k*2.9));s+=a*v*v;a*=.5;f*=2.1;}return s;}
function rnd(seed){let s=(seed>>>0)||1;return ()=>{s^=s<<13;s^=s>>>17;s^=s<<5;return ((s>>>0)%100000)/100000;};}
const cl=(v,a,b)=>v<a?a:v>b?b:v;const ss=(a,b,v)=>{const t=cl((v-a)/(b-a),0,1);return t*t*(3-2*t);};
/* ---------- color ---------- */
const HXC={};
function hx(c){if(Array.isArray(c))return c;if(HXC[c])return HXC[c];let r;if(c[0]==='#'){let s=c.slice(1);if(s.length===3)s=s.split('').map(x=>x+x).join('');const n=parseInt(s,16);r=[n>>16&255,n>>8&255,n&255];}
 else{const m=c.match(/[\d.]+/g)||[0,0,0];r=[+m[0],+m[1],+m[2]];}HXC[c]=r;return r;}
const toHex=A=>'#'+A.map(v=>Math.round(cl(v,0,255)).toString(16).padStart(2,'0')).join('');
function mix(a,b,k){const A=hx(a),B=hx(b);k=cl(k,0,1);return toHex(A.map((v,i)=>v+(B[i]-v)*k));}
function rgba(c,a){const A=hx(c);return 'rgba('+A[0]+','+A[1]+','+A[2]+','+a+')';}
function sh(c,f){const A=hx(c);return toHex(A.map(v=>f>0?v+(255-v)*f:v*(1+f)));}
/* ---------- lienzos fuera de pantalla ---------- */
const mk=(w,h)=>{if(RE_CANVAS)return RE_CANVAS(w,h);if(typeof document!=='undefined'){const c=document.createElement('canvas');c.width=w;c.height=h;return c;}return new OffscreenCanvas(w,h);};
let RE_CANVAS=null,RES=1;const CACHE={};
/* capa en caché a RES veces la resolución lógica; se dibuja con dib(ctx,capa) */
function capa(key,w,h,fn){const k=key+'@'+RES;if(CACHE[k])return CACHE[k];const c=mk(Math.round(w*RES),Math.round(h*RES));c._w=w;c._h=h;const x=c.getContext('2d');x.setTransform(RES,0,0,RES,0,0);fn(x,w,h,c);CACHE[k]=c;return c;}
function dib(ctx,c,x,y){ctx.drawImage(c,x||0,y||0,c._w||c.width,c._h||c.height);}
function setRes(r){RES=r;}
/* pintar píxel a píxel (relieve e iluminación); fn(x,y,out) deja r,g,b,a en out */
function pixeles(x,w,h,fn){const r=x.getTransform?x.getTransform().a:1;const pw=Math.round(w*r),ph=Math.round(h*r);x.save();x.setTransform(1,0,0,1,0,0);const id=x.getImageData(0,0,pw,ph),d=id.data,o=[0,0,0,0];for(let y=0;y<ph;y++)for(let i=0;i<pw;i++){o[3]=0;fn(i/r,y/r,o);if(o[3]<=0)continue;const p=(y*pw+i)*4,a=o[3];
 if(a>=1){d[p]=o[0];d[p+1]=o[1];d[p+2]=o[2];d[p+3]=255;}else{const b=d[p+3]/255,oa=a+b*(1-a);d[p]=(o[0]*a+d[p]*b*(1-a))/oa;d[p+1]=(o[1]*a+d[p+1]*b*(1-a))/oa;d[p+2]=(o[2]*a+d[p+2]*b*(1-a))/oa;d[p+3]=oa*255;}}x.putImageData(id,0,0);x.restore();}
/* manchas suaves de luz o sombra, con sprites en caché (rápido) */
function sprite(c){return capa('sp_'+c,128,128,(x)=>{const g=x.createRadialGradient(64,64,0,64,64,64);const A=hx(c);
 for(let k=0;k<=8;k++){const t=k/8;g.addColorStop(t,'rgba('+A[0]+','+A[1]+','+A[2]+','+Math.pow(1-t,1.8)+')');}x.fillStyle=g;x.fillRect(0,0,128,128);});}
function blob(ctx,x,y,r,c,a){if(r<=0||a<=0)return;const ga=ctx.globalAlpha;ctx.globalAlpha=ga*cl(a,0,1);ctx.drawImage(sprite(c),x-r,y-r,r*2,r*2);ctx.globalAlpha=ga;}
function blobE(ctx,x,y,rx,ry,c,a){if(rx<=0||ry<=0||a<=0)return;const ga=ctx.globalAlpha;ctx.globalAlpha=ga*cl(a,0,1);ctx.drawImage(sprite(c),x-rx,y-ry,rx*2,ry*2);ctx.globalAlpha=ga;}
/* ---------- primitivas ---------- */
function lg(ctx,x0,y0,x1,y1,stops){const g=ctx.createLinearGradient(x0,y0,x1,y1);stops.forEach(([o,c])=>g.addColorStop(o,c));return g;}
function rg(ctx,x,y,r0,r1,stops){const g=ctx.createRadialGradient(x,y,r0,x,y,r1);stops.forEach(([o,c])=>g.addColorStop(o,c));return g;}
function elipse(ctx,x,y,rx,ry,fill){ctx.beginPath();ctx.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),0,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill();}
function sombraPiso(ctx,x,y,rx,a){blobE(ctx,x,y,rx,rx*.2,'#0a0806',a||.5);}
function poly(ctx,pts){ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();}
function rr(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
function texto(ctx,t,x,y,size,color,peso,al){ctx.font=(peso||600)+' '+size+'px system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';ctx.fillStyle=color;ctx.textAlign=al||'center';ctx.textBaseline='alphabetic';ctx.fillText(t,x,y);}
/* ---------- cielo, sol, nubes ---------- */
const MODOS={
 dia:{top:'#2f66ad',mid:'#78a6d6',hor:'#dfe9f0',sol:'#fff8e4',luz:'#fff1d6',nube:'#ffffff',nubeS:'#9aa8bc'},
 manana:{top:'#3e6aa6',mid:'#9ab5d2',hor:'#f3dcc0',sol:'#ffe7b8',luz:'#ffe2b8',nube:'#fff0e0',nubeS:'#a89cb0'},
 atardecer:{top:'#25355f',mid:'#b9745e',hor:'#f6b36a',sol:'#ffd08a',luz:'#ffb878',nube:'#ffc890',nubeS:'#7a5a7a'},
 noche:{top:'#050916',mid:'#0f1830',hor:'#26304c',sol:'#dfe6ff',luz:'#7a88b8',nube:'#3a4460',nubeS:'#141a2c'},
 gris:{top:'#68737f',mid:'#929ca8',hor:'#c3c9cf',sol:'#eef0f2',luz:'#e4e8ec',nube:'#d0d4da',nubeS:'#7a828e'}};
function cieloFondo(hor,modo,sx,sy){return capa('cielo_'+hor+modo+sx+'_'+sy,W,Math.min(H,hor+40),(x,w,h)=>{const M=MODOS[modo]||MODOS.dia;
 x.fillStyle=lg(x,0,0,0,hor,[[0,M.top],[.6,M.mid],[1,M.hor]]);x.fillRect(0,0,w,h);
 /* dispersión de luz alrededor del sol */
 x.globalCompositeOperation='screen';x.fillStyle=rg(x,sx,sy,0,520,[[0,rgba(M.sol,.55)],[.18,rgba(M.sol,.22)],[1,rgba(M.sol,0)]]);x.fillRect(0,0,w,h);x.globalCompositeOperation='source-over';
 if(modo!=='gris'){x.fillStyle=rg(x,sx,sy,0,modo==='noche'?18:26,[[0,'#ffffff'],[.7,M.sol],[1,rgba(M.sol,0)]]);x.fillRect(sx-30,sy-30,60,60);}
 if(modo==='noche'){const r=rnd(3);for(let k=0;k<300;k++){const a=.25+r()*.75;x.fillStyle='rgba(255,255,255,'+a+')';x.fillRect(r()*w,r()*hor*.92,r()<.08?2:1,r()<.08?2:1);}}});}
/* cúmulos: sprite con base en sombra y cima iluminada */
function nubeSprite(seed,modo){return capa('nube_'+seed+modo,420,170,(x)=>{const M=MODOS[modo]||MODOS.dia;const r=rnd(seed*31+7);
 const bs=[];for(let k=0;k<26;k++){const t=r();bs.push([60+t*300,96-Math.sin(t*Math.PI)*46*(.5+r()*.6)+r()*14,22+r()*30*Math.sin(t*Math.PI+.3)]);}
 bs.forEach(([bx,by,br])=>blob(x,bx,by+10,br*1.25,M.nubeS,.55));
 bs.forEach(([bx,by,br])=>blob(x,bx,by,br,M.nube,.9));
 bs.forEach(([bx,by,br])=>blob(x,bx-br*.2,by-br*.35,br*.6,'#ffffff',modo==='noche'?.1:.55));
 x.globalCompositeOperation='source-atop';x.fillStyle=lg(x,0,40,0,150,[[0,'rgba(255,255,255,0)'],[.6,'rgba(0,0,0,0)'],[1,rgba(M.nubeS,.6)]]);x.fillRect(0,0,420,170);x.globalCompositeOperation='source-over';});}
function cielo(ctx,hor,modo,T,o){o=o||{};const sx=o.solX==null?720:o.solX,sy=o.solY==null?hor*.32:o.solY;dib(ctx,cieloFondo(hor,modo||'dia',sx,sy));
 const cant=o.nubes==null?1:o.nubes;const r=rnd(19+(o.semilla||0));for(let k=0;k<Math.round(6*cant);k++){const base=r()*(W+500),y=10+r()*hor*.42,sc=.45+r()*.75,vel=3+r()*5;
  const x=((base+T*vel)%(W+500))-450;const ga=ctx.globalAlpha;ctx.globalAlpha=.55+.45*(1-y/hor);ctx.drawImage(nubeSprite(k%5,modo||'dia'),x,y,420*sc,170*sc);ctx.globalAlpha=ga;}}
/* ---------- cordillera: relieve con quebradas, iluminación, nieve y bruma por distancia ---------- */
function cordillera(key,o){return capa('cord_'+key,W,H,(x)=>{const yb=o.yb,amp=o.amp,seed=o.seed||1,dist=o.dist||0;
 const P=new Float32Array(W+12);for(let i=-6;i<W+6;i++){P[i+6]=yb-amp*(.32+.95*fbm(i/o.esc+seed,6))-(o.pico?Math.max(0,1-Math.abs(i-o.pico)/(o.anchoPico||240))**1.5*amp*.6:0);}
 const per=i=>P[cl(i,-6,W+5)+6];const fondo=o.fondo||H;const sx=o.rx||16,sy=o.ry||70;
 const roca1=hx(o.roca1),roca2=hx(o.roca2),nb=hx(o.nieveLuz||'#fbfdff'),ns=hx(o.nieveSombra||'#8e9ec4'),br=hx(o.bruma||'#c9d6e6');
 const HF=(i,y)=>{const t=per(i);return .55*ridged(i/sx+seed*13,(y-t*.35)/sy,4)+.35*fbm2(i/55+seed,y/38,3)+.1*fbm2(i/5,y/5,2);};
 pixeles(x,W,H,(i,y,out)=>{const t=per(i);if(y<t-1||y>fondo)return;const depth=y-t;
  const c=HF(i,y),dx=HF(i+1,y)-HF(i-1,y),dy=HF(i,y+1)-HF(i,y-1);const macro=cl((per(i+5)-per(i-5))/10,-1.2,1.2);
  let s=.52-dx*3.2*(o.luzX||1)-dy*.9+macro*.42-ss(0,220,depth)*.18;s=cl(s,0,1);
  const v=fbm2(i/90+seed,y/60,3)*.5+.5;let r=roca1[0]+(roca2[0]-roca1[0])*v,g=roca1[1]+(roca2[1]-roca1[1])*v,b=roca1[2]+(roca2[2]-roca1[2])*v;
  const k=.45+s*1.05;r*=k;g*=k;b*=k*.98+.02*k;
  if(o.nieve!=null){const sn=(o.nieve-y)/44+(c-.45)*1.6+n2(i/6,y/6)*.35-cl(Math.abs(dx)*6,0,1)*.6+(o.nieveExtra||0);if(sn>0){const a=ss(0,.35,sn);const ls=cl(s*1.15,0,1);
   const sr=ns[0]+(nb[0]-ns[0])*ls,sg=ns[1]+(nb[1]-ns[1])*ls,sb=ns[2]+(nb[2]-ns[2])*ls;r+= (sr-r)*a;g+=(sg-g)*a;b+=(sb-b)*a;}}
  const hz=cl(dist*(.75+.35*ss(0,160,depth)),0,1);r+=(br[0]-r)*hz;g+=(br[1]-g)*hz;b+=(br[2]-b)*hz;
  out[0]=r;out[1]=g;out[2]=b;out[3]=y<t?(1-(t-y)):1;});});}
/* suelo con textura (pasto seco, tierra, ripio) */
function suelo(key,o){return capa('suelo_'+key,W,H,(x)=>{const a=hx(o.c1),b=hx(o.c2),c=hx(o.c3||o.c2);const y0=o.y0;
 pixeles(x,W,H,(i,y,out)=>{if(y<y0-2)return;const z=(y-y0)/(H-y0);const top=y0+fbm(i/80+3,4)*(o.ondula||10);if(y<top)return;
  const v=fbm2(i/(30+z*40),y/(12+z*20),4)*.5+.5,f=n2(i/2.5,y/1.8)*.5+.5,m=fbm2(i/160,y/90,2)*.5+.5;
  let r=a[0]+(b[0]-a[0])*v,g=a[1]+(b[1]-a[1])*v,bl=a[2]+(b[2]-a[2])*v;r+=(c[0]-r)*m*.5;g+=(c[1]-g)*m*.5;bl+=(c[2]-bl)*m*.5;
  const l=.82+f*.32+(o.luzZ||0)*z;out[0]=r*l;out[1]=g*l;out[2]=bl*l;out[3]=cl(y-top+1,0,1);
  if(o.bruma){const hz=(1-z)*o.bruma;const B=hx(o.colBruma||'#c9d6e6');out[0]+=(B[0]-out[0])*hz;out[1]+=(B[1]-out[1])*hz;out[2]+=(B[2]-out[2])*hz;}});});}
/* ---------- agua con reflejo del paisaje (espejo ondulado), color propio y brillos ---------- */
function agua(ctx,fondo,y0,y1,T,o){o=o||{};const c1=o.c1||'#5d8fae';const amp=o.amp||3;
 if(fondo){const fr=fondo.width/W,ref=o.reflejo||(y=>2*y0-y-6);for(let y=y0;y<y1;y+=2){const z=(y-y0)/(y1-y0);const src=ref(y);if(src<0||src>H-2)continue;const off=Math.sin(y*.35+T*2.2)*amp*(.4+z)+Math.sin(y*.11-T*1.3)*amp*.6;ctx.drawImage(fondo,0,src*fr,W*fr,2*fr,off,y,W,2);}}
 const ga=ctx.globalAlpha;ctx.fillStyle=lg(ctx,0,y0,0,y1,[[0,rgba(c1,o.tinte1==null?.45:o.tinte1)],[1,rgba(o.c2||'#24485e',o.tinte2==null?.82:o.tinte2)]]);ctx.fillRect(0,y0,W,y1-y0);
 const vel=o.vel||40,n=o.n||240;for(let k=0;k<n;k++){const yy=y0+(y1-y0)*Math.pow(h01(k*7),1.3);const z=(yy-y0)/(y1-y0);
  const x=(h01(k*13)*W*1.3+T*vel*(.35+z))%(W+80)-40;const len=6+z*42,a=.06+.18*z;
  ctx.strokeStyle='rgba(255,255,255,'+(a*(.55+.45*Math.sin(T*3+k)))+')';ctx.lineWidth=.5+z*1.5;ctx.beginPath();ctx.moveTo(x,yy);ctx.quadraticCurveTo(x+len/2,yy-1.2*z,x+len,yy);ctx.stroke();
  if(k%3===0){ctx.strokeStyle='rgba(8,22,34,'+(a*.9)+')';ctx.beginPath();ctx.moveTo(x+3,yy+1.5+z*2);ctx.lineTo(x+len*.8,yy+1.5+z*2);ctx.stroke();}}
 if(o.brillo!=null){for(let k=0;k<80;k++){const x=o.brillo+h01(k*5)*130+Math.sin(T*2+k)*6,y=y0+3+h01(k*9)*(y1-y0)*.55;const a=Math.max(0,Math.sin(T*4.2+k*1.7));blobE(ctx,x,y,4+h01(k)*6,1.2,'#fff6dc',a*.9);}}
 ctx.globalAlpha=ga;}
/* ---------- personas: proporción real, ropa con volumen, luz lateral, cara con rasgos ---------- */
function miembro(ctx,x0,y0,x1,y1,w0,w1,col,luz){const a=Math.atan2(y1-y0,x1-x0),L=Math.hypot(x1-x0,y1-y0);ctx.save();ctx.translate(x0,y0);ctx.rotate(a);
 ctx.fillStyle=lg(ctx,0,-w0,0,w0,[[0,sh(col,luz?.18:-.1)],[.45,col],[1,sh(col,-.45)]]);ctx.beginPath();ctx.moveTo(0,-w0/2);ctx.lineTo(L,-w1/2);ctx.arc(L,0,w1/2,-Math.PI/2,Math.PI/2);ctx.lineTo(0,w0/2);ctx.arc(0,0,w0/2,Math.PI/2,Math.PI*1.5);ctx.fill();ctx.restore();}
function persona(ctx,p,x,y,h,o){o=o||{};const s=h/170;ctx.save();ctx.translate(x,y);ctx.scale(o.flip?-s:s,s);
 const T=o.T||0,ph=o.fase||0;const resp=Math.sin(T*2.1+ph)*.8;const walk=o.walk;
 const piel=p.piel||'#d6a47c',pelo=p.pelo||'#2d2018',ropa=p.ropa||'#2f5f9a',pant=p.pant||'#2a2e38',zap=p.zap||'#1c1a1a';const mang=p.bata?'#e8ecef':(p.chaqueta||ropa);
 sombraPiso(ctx,0,0,40,.55);
 /* piernas con rodilla */
 const sw=walk!=null?Math.sin(walk):0;
 const pierna=(dx,fase,c,luz)=>{const a=sw*fase*.42;const kx=dx+Math.sin(a)*44,ky=-88+Math.cos(a)*44;const b=a+(walk!=null?Math.max(0,-Math.sin(walk*fase+.6))*.5:0);const fx=kx+Math.sin(a-b*.6)*44,fy=ky+Math.cos(a-b*.6)*44;
  miembro(ctx,dx,-88,kx,ky,17,14,c,luz);miembro(ctx,kx,ky,fx,fy-4,14,11,c,luz);ctx.fillStyle=lg(ctx,0,fy-8,0,fy+2,[[0,sh(zap,.25)],[1,zap]]);rr(ctx,fx-8,fy-9,24,10,5);ctx.fill();};
 pierna(-8,1,sh(pant,-.12),false);pierna(8,-1,pant,true);
 ctx.save();ctx.translate(0,resp*.4);
 /* brazo de atrás */
 const brazo=(lado,pose,atras)=>{let a1=lado*.1,a2=lado*.08;
  if(pose==='gesto'){a1=lado*-(.32+.15*Math.sin(T*2.6+ph));a2=lado*-(2.0+.35*Math.sin(T*2.1+ph));}else if(pose==='frente'){a1=lado*.12;a2=lado*1.25;}else if(pose==='arriba'){a1=lado*-2.6;a2=lado*-.15;}
  else if(pose==='muestra'){a1=lado*.05;a2=lado*2.15;}else if(pose==='oreja'){a1=lado*-.25;a2=lado*2.75;}else if(pose==='senala'){a1=lado*-1.25;a2=lado*-.15;}else if(walk!=null){a1=lado*.06-Math.sin(walk)*.38*lado*(atras?-1:1);a2=a1-lado*.25;}
  const sx=lado*19,sy=-138;const ex=sx+Math.sin(-a1)*-34*(-1),ey=sy+Math.cos(a1)*34;const ex2=sx-Math.sin(a1)*34,ey2=sy+Math.cos(a1)*34;
  const hx2=ex2-Math.sin(a1+a2)*30,hy2=ey2+Math.cos(a1+a2)*30;miembro(ctx,sx,sy,ex2,ey2,14,12,mang,lado>0);miembro(ctx,ex2,ey2,hx2,hy2,12,10,mang,lado>0);
  ctx.fillStyle=rg(ctx,hx2-2,hy2-2,1,9,[[0,sh(piel,.1)],[1,sh(piel,-.25)]]);ctx.beginPath();ctx.ellipse(hx2,hy2+3,5.5,7,a1+a2,0,Math.PI*2);ctx.fill();
  if(pose==='muestra'&&p.frasco&&lado>0){ctx.fillStyle='rgba(225,238,246,.75)';rr(ctx,hx2-5,hy2+4,10,20,2);ctx.fill();ctx.fillStyle=p.frasco;ctx.fillRect(hx2-4,hy2+11,8,12);ctx.fillStyle='#ececec';ctx.fillRect(hx2-5,hy2+1,10,4);}
  if(pose==='oreja'){ctx.fillStyle='#1a1a1e';rr(ctx,hx2-3,hy2-6,6,13,2);ctx.fill();}};
 /* torso */
 const tor=lg(ctx,-26,0,26,0,[[0,sh(ropa,-.42)],[.3,sh(ropa,-.08)],[.62,sh(ropa,.1)],[.85,ropa],[1,sh(ropa,-.3)]]);
 ctx.beginPath();ctx.moveTo(-20,-143);ctx.bezierCurveTo(-27,-140,-25,-118,-20,-100);ctx.lineTo(-17,-84);ctx.lineTo(17,-84);ctx.lineTo(20,-100);ctx.bezierCurveTo(25,-118,27,-140,20,-143);ctx.quadraticCurveTo(0,-149,-20,-143);ctx.fillStyle=tor;ctx.fill();
 ctx.fillStyle=lg(ctx,0,-100,0,-82,[[0,sh(pant,-.1)],[1,pant]]);ctx.fillRect(-17,-92,34,9);ctx.fillStyle='#1a1410';ctx.fillRect(-17,-93,34,2.5);
 /* pliegues */
 ctx.strokeStyle=rgba(sh(ropa,-.5),.35);ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(-12,-120);ctx.quadraticCurveTo(-6,-112,-10,-100);ctx.moveTo(10,-126);ctx.quadraticCurveTo(14,-116,9,-104);ctx.stroke();
 if(p.chaqueta){ctx.fillStyle=lg(ctx,-26,0,26,0,[[0,sh(p.chaqueta,-.4)],[.6,sh(p.chaqueta,.06)],[1,sh(p.chaqueta,-.3)]]);ctx.beginPath();ctx.moveTo(-21,-143);ctx.bezierCurveTo(-28,-120,-24,-100,-20,-82);ctx.lineTo(-3,-82);ctx.lineTo(-5,-128);ctx.lineTo(-9,-146);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.moveTo(21,-143);ctx.bezierCurveTo(28,-120,24,-100,20,-82);ctx.lineTo(3,-82);ctx.lineTo(5,-128);ctx.lineTo(9,-146);ctx.closePath();ctx.fill();}
 if(p.chaleco){ctx.fillStyle=lg(ctx,-24,0,24,0,[[0,sh(p.chaleco,-.25)],[.6,p.chaleco],[1,sh(p.chaleco,-.2)]]);ctx.beginPath();ctx.moveTo(-21,-142);ctx.lineTo(-9,-145);ctx.lineTo(-6,-86);ctx.lineTo(-19,-86);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(21,-142);ctx.lineTo(9,-145);ctx.lineTo(6,-86);ctx.lineTo(19,-86);ctx.closePath();ctx.fill();
  ctx.fillStyle='rgba(232,238,244,.92)';ctx.fillRect(-21,-114,15,3.5);ctx.fillRect(6,-114,15,3.5);ctx.fillRect(-20,-102,14,3);ctx.fillRect(6,-102,14,3);}
 if(p.bata){ctx.fillStyle=lg(ctx,-30,0,30,0,[[0,'#b4bcc4'],[.55,'#f3f6f8'],[1,'#c4ccd4']]);ctx.beginPath();ctx.moveTo(-21,-143);ctx.bezierCurveTo(-30,-110,-28,-80,-26,-52);ctx.lineTo(-5,-52);ctx.lineTo(-4,-132);ctx.lineTo(-9,-146);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.moveTo(21,-143);ctx.bezierCurveTo(30,-110,28,-80,26,-52);ctx.lineTo(5,-52);ctx.lineTo(4,-132);ctx.lineTo(9,-146);ctx.closePath();ctx.fill();}
 if(p.corbata){ctx.fillStyle='#ecece8';poly(ctx,[[-8,-146],[8,-146],[4,-130],[-4,-130]]);ctx.fill();ctx.fillStyle=lg(ctx,-4,0,4,0,[[0,sh(p.corbata,-.3)],[1,p.corbata]]);poly(ctx,[[-2.5,-144],[2.5,-144],[4.5,-106],[0,-100],[-4.5,-106]]);ctx.fill();}
 if(p.credencial){ctx.strokeStyle='#26365e';ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(-8,-146);ctx.lineTo(-3,-118);ctx.lineTo(5,-146);ctx.stroke();ctx.fillStyle='#f4f4f0';ctx.fillRect(-8,-118,10,13);ctx.fillStyle='#3a6ab0';ctx.fillRect(-8,-118,10,3.5);}
 ctx.strokeStyle='rgba(255,244,220,.28)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(20,-142);ctx.bezierCurveTo(25,-120,23,-102,18,-86);ctx.stroke();
 brazo(-1,o.brazoI||'abajo',true);brazo(1,o.brazoD||'abajo',false);
 /* cuello y cabeza */
 ctx.fillStyle=lg(ctx,-6,0,6,0,[[0,sh(piel,-.35)],[1,sh(piel,-.12)]]);ctx.fillRect(-5,-152,10,11);blobE(ctx,0,-143,9,3,'#000000',.25);
 const nod=o.habla?Math.sin(T*4.7+ph)*.035:0;ctx.translate(0,-158);ctx.rotate(nod+(o.mira||0));ctx.scale(.84,.84);ctx.translate(0,-2);
 if(p.peinado==='largo'){ctx.fillStyle=lg(ctx,0,-10,0,24,[[0,sh(pelo,.1)],[1,sh(pelo,-.2)]]);rr(ctx,-13.5,-6,27,30,9);ctx.fill();}
 ctx.fillStyle=rg(ctx,3,-4,1,17,[[0,sh(piel,.14)],[.6,piel],[1,sh(piel,-.3)]]);ctx.beginPath();ctx.moveTo(0,-14);ctx.bezierCurveTo(12,-14,12,-2,11,4);ctx.bezierCurveTo(9,11,4,14,0,14);ctx.bezierCurveTo(-4,14,-9,11,-11,4);ctx.bezierCurveTo(-12,-2,-12,-14,0,-14);ctx.fill();
 elipse(ctx,-11,0,2.6,4,sh(piel,-.18));elipse(ctx,11,0,2.6,4,sh(piel,-.1));
 /* pelo con volumen y brillo */
 if(p.peinado!=='calvo'){ctx.fillStyle=lg(ctx,-10,-16,10,-2,[[0,sh(pelo,-.1)],[.5,sh(pelo,.22)],[1,pelo]]);ctx.beginPath();ctx.moveTo(-12.5,1);ctx.bezierCurveTo(-14,-12,-8,-17,0,-17);ctx.bezierCurveTo(9,-17,14,-12,12.5,1);
  ctx.bezierCurveTo(10,-7,4,-9,-1,-9);ctx.bezierCurveTo(-6,-9,-10,-6,-12.5,1);ctx.fill();
  if(p.peinado==='coleta'){elipse(ctx,-12,-4,5,7,pelo);}}else{ctx.fillStyle=rgba(pelo,.6);ctx.beginPath();ctx.ellipse(0,-1,12,6,0,Math.PI,Math.PI*2);ctx.fill();}
 /* cara */
 const parp=((T+ph*3)%4.3)<.12;if(parp){ctx.fillStyle='#2a1e18';ctx.fillRect(-7,-1.5,5,1);ctx.fillRect(2,-1.5,5,1);}else{elipse(ctx,-4.5,-1.5,2.6,1.6,'#f4efe8');elipse(ctx,4.5,-1.5,2.6,1.6,'#f4efe8');elipse(ctx,-4.2,-1.5,1.5,1.5,p.ojos||'#3a2a1e');elipse(ctx,4.8,-1.5,1.5,1.5,p.ojos||'#3a2a1e');elipse(ctx,-4.2,-1.5,.7,.7,'#0e0a08');elipse(ctx,4.8,-1.5,.7,.7,'#0e0a08');}
 ctx.strokeStyle=rgba(sh(pelo,-.2),.85);ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(-7.5,-5);ctx.quadraticCurveTo(-4.5,-6.5,-2,-5.5);ctx.moveTo(2,-5.5);ctx.quadraticCurveTo(4.5,-6.5,7.5,-5);ctx.stroke();
 ctx.fillStyle=rgba(sh(piel,-.4),.5);ctx.beginPath();ctx.moveTo(.5,-2);ctx.lineTo(-1.5,5);ctx.lineTo(1.8,5.5);ctx.closePath();ctx.fill();
 blob(ctx,-6,4,4,'#d06050',.15);blob(ctx,6,4,4,'#d06050',.15);
 const boca=o.habla?Math.abs(Math.sin(T*8.5+ph))*2.2:0;elipse(ctx,0,9,3.8,.8+boca,o.habla&&boca>.6?'#4a2220':sh(piel,-.4));
 if(p.barba){ctx.fillStyle=rgba(pelo,.6);ctx.beginPath();ctx.moveTo(-11,3);ctx.bezierCurveTo(-9,15,9,15,11,3);ctx.bezierCurveTo(6,10,-6,10,-11,3);ctx.fill();}
 if(p.lentes){ctx.strokeStyle='#1a1a1a';ctx.lineWidth=1;rr(ctx,-8.5,-4,7,5,1.5);ctx.stroke();rr(ctx,1.5,-4,7,5,1.5);ctx.stroke();ctx.beginPath();ctx.moveTo(-1.5,-2);ctx.lineTo(1.5,-2);ctx.stroke();}
 if(p.casco){ctx.fillStyle=lg(ctx,-14,-20,14,-4,[[0,sh(p.casco,.3)],[1,sh(p.casco,-.25)]]);ctx.beginPath();ctx.ellipse(0,-6,15,12,0,Math.PI,Math.PI*2);ctx.fill();ctx.fillStyle=sh(p.casco,-.1);ctx.fillRect(-17,-7,34,3.5);}
 if(p.jockey){ctx.fillStyle=lg(ctx,0,-18,0,-4,[[0,sh(p.jockey,.2)],[1,sh(p.jockey,-.2)]]);ctx.beginPath();ctx.ellipse(0,-7,13.5,10,0,Math.PI,Math.PI*2);ctx.fill();ctx.fillStyle=sh(p.jockey,-.25);ctx.beginPath();ctx.ellipse(7,-6.5,12,2.5,0,0,Math.PI*2);ctx.fill();}
 ctx.restore();ctx.restore();}
/* alguien de espaldas en primer plano (público, periodistas) */
function espalda(ctx,p,x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);p={...p,ropa:mix(p.ropa,'#0c0c12',.55),pelo:mix(p.pelo,'#0a0a0e',.4),piel:mix(p.piel||'#c99a6e','#0c0c12',.6)};
 ctx.fillStyle=lg(ctx,-60,0,60,0,[[0,sh(p.ropa,-.55)],[.5,sh(p.ropa,-.15)],[1,sh(p.ropa,-.6)]]);ctx.beginPath();ctx.moveTo(-66,60);ctx.bezierCurveTo(-64,-20,-48,-38,-24,-42);ctx.lineTo(24,-42);ctx.bezierCurveTo(48,-38,64,-20,66,60);ctx.closePath();ctx.fill();
 ctx.fillStyle=sh(p.piel||'#c99a6e',-.35);ctx.fillRect(-10,-58,20,18);
 elipse(ctx,-21,-76,4,7,p.piel);elipse(ctx,21,-76,4,7,p.piel);ctx.fillStyle=rg(ctx,-8,-84,3,34,[[0,sh(p.pelo,.12)],[1,sh(p.pelo,-.3)]]);ctx.beginPath();ctx.ellipse(0,-80,22,26,0,0,Math.PI*2);ctx.fill();
 ctx.strokeStyle='rgba(255,230,190,.35)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,-80,21,25,0,Math.PI*1.15,Math.PI*1.85);ctx.stroke();ctx.beginPath();ctx.moveTo(-60,-10);ctx.bezierCurveTo(-50,-32,-40,-38,-24,-41);ctx.moveTo(60,-10);ctx.bezierCurveTo(50,-32,40,-38,24,-41);ctx.stroke();ctx.restore();}
/* ---------- bandera de Chile con tela que flamea ---------- */
function bandera(ctx,x,y,w,T,o){o=o||{};const h=w*2/3,q=w/3,vi=o.viento||1;ctx.save();
 ctx.fillStyle=lg(ctx,x-4,0,x+3,0,[[0,'#6a6a66'],[.5,'#ecebe4'],[1,'#6a6a66']]);ctx.fillRect(x-4,y-6,6,(o.mastil||h+160));elipse(ctx,x-1,y-8,5,5,'#d8b860');
 const N=48,D=t=>Math.sin(T*3.1-t*7)*(2+t*9)*vi+Math.sin(T*5.3-t*13)*t*2*vi;
 for(let i=0;i<N;i++){const t=i/N,t2=(i+1)/N;const d=D(t),d2=D(t2);const lum=(d2-d)*.09;const fold=v=>lum>0?sh(v,cl(lum,0,.3)):sh(v,cl(lum*1.5,-.4,0));
  const xa=x+t*w*(1-.04*Math.abs(Math.sin(T*3.1-t*7))),xb=x+t2*w*(1-.04*Math.abs(Math.sin(T*3.1-t2*7)))+.7;
  ctx.beginPath();ctx.moveTo(xa,y+d);ctx.lineTo(xb,y+d2);ctx.lineTo(xb,y+d2+h/2);ctx.lineTo(xa,y+d+h/2);ctx.closePath();ctx.fillStyle=fold(t<1/3?'#0039a6':'#f3f3ef');ctx.fill();
  ctx.beginPath();ctx.moveTo(xa,y+d+h/2);ctx.lineTo(xb,y+d2+h/2);ctx.lineTo(xb,y+d2+h);ctx.lineTo(xa,y+d+h);ctx.closePath();ctx.fillStyle=fold('#d52b1e');ctx.fill();}
 const tc=1/6,cx=x+q/2,cy=y+h/4+D(tc);ctx.fillStyle='#ffffff';ctx.beginPath();for(let k=0;k<10;k++){const r=k%2?h*.045:h*.115,a=-Math.PI/2+k*Math.PI/5;ctx.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);}ctx.closePath();ctx.fill();ctx.restore();}
/* ---------- camión minero de extracción (vista lateral) ---------- */
function camion(ctx,x,y,s,T,o){o=o||{};ctx.save();ctx.translate(x,y);ctx.scale(o.flip?-s:s,s);const am=o.color||'#e0a21c';
 sombraPiso(ctx,0,2,140,.6);
 ctx.fillStyle=lg(ctx,0,-128,0,-58,[[0,sh(am,.2)],[.5,am],[1,sh(am,-.35)]]);ctx.beginPath();ctx.moveTo(-104,-112);ctx.lineTo(58,-124);ctx.lineTo(70,-104);ctx.lineTo(76,-62);ctx.lineTo(-96,-58);ctx.closePath();ctx.fill();
 ctx.strokeStyle=rgba(sh(am,-.5),.8);ctx.lineWidth=2.5;for(let k=0;k<5;k++){ctx.beginPath();ctx.moveTo(-86+k*34,-113+k*-2);ctx.lineTo(-84+k*34,-60);ctx.stroke();}
 ctx.strokeStyle=rgba('#fff4d0',.5);ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-104,-112);ctx.lineTo(58,-124);ctx.stroke();
 if(o.carga){ctx.fillStyle=lg(ctx,0,-152,0,-112,[[0,'#a8987e'],[1,'#6e6050']]);ctx.beginPath();ctx.moveTo(-100,-112);ctx.bezierCurveTo(-60,-150,10,-160,56,-123);ctx.closePath();ctx.fill();
  for(let k=0;k<30;k++){const px=-90+h01(k*7)*140,py=-118-h01(k*3)*28*Math.sin((px+100)/160*Math.PI);elipse(ctx,px,py,3+h01(k)*3,2+h01(k*5)*2,['#8a7a64','#b0a08a','#6a5c4a'][k%3]);}}
 ctx.fillStyle=lg(ctx,0,-100,0,-56,[[0,sh(am,.05)],[1,sh(am,-.3)]]);ctx.fillRect(48,-100,44,44);
 ctx.fillStyle=lg(ctx,52,-96,84,-74,[[0,'#1e2c3a'],[.6,'#5a7a92'],[1,'#a8c4d6']]);ctx.fillRect(54,-96,30,20);ctx.fillStyle='rgba(255,255,255,.35)';poly(ctx,[[60,-96],[68,-96],[58,-76],[54,-76]]);ctx.fill();
 ctx.fillStyle='#24201c';ctx.fillRect(-100,-60,196,22);ctx.fillStyle='#3a3430';ctx.fillRect(-100,-60,196,4);
 ctx.fillStyle='#f0e8c8';ctx.fillRect(90,-56,6,7);if(o.luces)blob(ctx,96,-52,50,'#fff4c0',.6);
 ctx.strokeStyle='#e8e4da';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(48,-100);ctx.lineTo(40,-112);ctx.lineTo(92,-112);ctx.stroke();
 const rueda=(cx)=>{ctx.save();ctx.translate(cx,-20);ctx.fillStyle=rg(ctx,-8,-8,3,38,[[0,'#3e3a36'],[.85,'#1a1816'],[1,'#0e0c0a']]);ctx.beginPath();ctx.arc(0,0,37,0,Math.PI*2);ctx.fill();
  ctx.rotate(o.giro||0);ctx.strokeStyle='#2c2824';ctx.lineWidth=5;for(let k=0;k<14;k++){ctx.rotate(Math.PI/7);ctx.beginPath();ctx.moveTo(29,0);ctx.lineTo(37,0);ctx.stroke();}
  ctx.fillStyle=rg(ctx,-3,-3,1,16,[[0,'#d8d0c0'],[1,'#8a8272']]);ctx.beginPath();ctx.arc(0,0,15,0,Math.PI*2);ctx.fill();for(let k=0;k<6;k++){ctx.rotate(Math.PI/3);elipse(ctx,9,0,1.6,1.6,'#5a5248');}elipse(ctx,0,0,5,5,'#4a4238');ctx.restore();};
 rueda(-62);rueda(58);
 /* tierra pegada en el chasis */
 for(let k=0;k<20;k++){blob(ctx,-100+h01(k*11)*196,-40+h01(k)*10,6,'#8a7458',.35);}
 ctx.restore();}
/* polvo que levantan las máquinas */
function polvo(ctx,x,y,T,dens,color,dir){dir=dir||-1;for(let k=0;k<dens;k++){const ph=(T*.55+k/dens)%1;const r=8+ph*70;blob(ctx,x+dir*ph*110+Math.sin(k*2.3)*12,y-ph*38-Math.sin(k)*6,r,color||'#b8a588',.22*(1-ph));}}
/* ---------- acabado: luz cálida, viñeta y grano (en caché) ---------- */
function grano(){return capa('grano',W,H,(x)=>{const id=x.createImageData(Math.round(W*RES),Math.round(H*RES));const r=rnd(7);for(let i=0;i<id.data.length;i+=4){const v=118+(r()-.5)*44;id.data[i]=id.data[i+1]=id.data[i+2]=v;id.data[i+3]=255;}x.putImageData(id,0,0);});}
function vineta(v){return capa('vin'+v,W,H,(x)=>{x.fillStyle=rg(x,W/2,H/2,H*.38,W*.7,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,'+v+')']]);x.fillRect(0,0,W,H);});}
function acabado(ctx,o){o=o||{};if(o.luz){ctx.globalCompositeOperation='soft-light';dib(ctx,capa('luz_'+o.luz,W,H,(x)=>{x.fillStyle=lg(x,W,0,0,H,[[0,rgba(o.luz,.6)],[.6,'rgba(128,128,128,0)'],[1,'rgba(0,0,30,.35)']]);x.fillRect(0,0,W,H);}));ctx.globalCompositeOperation='source-over';}
 dib(ctx,vineta(o.vin==null?.42:o.vin));ctx.globalAlpha=o.grano==null?.1:o.grano;ctx.globalCompositeOperation='overlay';dib(ctx,grano());ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;}
/* ---------- bucle de animación ---------- */
function tocar(cv,escena,opt){opt=opt||{};if(cv._re&&cv._re.raf)cancelAnimationFrame(cv._re.raf);const dpr=Math.min(2,(typeof devicePixelRatio==='number'?devicePixelRatio:1));
 const cw=Math.round(((cv.getBoundingClientRect&&cv.getBoundingClientRect().width)||W)*dpr);cv.width=cl(cw,640,1920);cv.height=Math.round(cv.width*H/W);if(cv.style)cv.style.imageRendering='auto';
 const ctx=cv.getContext('2d');if(!ctx)return;const sc=cv.width/W;RES=sc>1.3?2:1;const h={raf:0};cv._re=h;ctx.imageSmoothingQuality='high';
 const pinta=T=>{ctx.setTransform(sc,0,0,sc,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';escena(ctx,T);if(T<.6){ctx.fillStyle='rgba(8,10,14,'+(1-T/.6)+')';ctx.fillRect(0,0,W,H);}if(opt.onT)opt.onT(T);};
 const still=typeof requestAnimationFrame!=='function'||(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches);
 if(still){pinta(opt.quieto==null?6:opt.quieto);return h;}
 let s0=null,ema=0,n=0;const now=()=>(typeof performance!=='undefined'?performance.now():Date.now());const tick=ts=>{if(s0===null)s0=ts;if(cv.isConnected===false||cv._re!==h){h.raf=0;return;}
 /* si el equipo es lento, se dibuja cada 2 o 3 cuadros para no trabar la página */const salto=ema>30?3:ema>15?2:1;if((n++%salto)===0){const t0=now();pinta((ts-s0)/1000);ema=ema*.9+(now()-t0)*.1;}h.raf=requestAnimationFrame(tick);};h.raf=requestAnimationFrame(tick);return h;}
function usarCanvas(f){RE_CANVAS=f;}
/* placas pintadas de antemano (imágenes); se registran por nombre */
const PLACAS={};function placa(n){return PLACAS[n]||null;}function dibPlaca(ctx,n){const p=PLACAS[n];if(p)ctx.drawImage(p,0,0,W,H);return !!p;}
return {PLACAS,placa,dibPlaca,get RES(){return RES},setRes,dib,W,H,hash,h01,n1,n2,fbm,fbm2,ridged,rnd,cl,ss,mix,rgba,sh,hx,mk,capa,pixeles,sprite,blob,blobE,lg,rg,elipse,sombraPiso,poly,rr,texto,cielo,cieloFondo,nubeSprite,cordillera,suelo,agua,miembro,persona,espalda,bandera,camion,polvo,acabado,tocar,usarCanvas,MODOS,CACHE};
})();
if(typeof module!=='undefined')module.exports=RE;

/* VIBRA · estilo realista: personas con proporción adulta real (7,5 cabezas), ropa con volumen,
   luz principal desde arriba a la izquierda y luz de borde a la derecha, cara con párpados, iris, labios y sombras,
   y animación suave: respiración, peso que cambia de pierna, mirada, parpadeo, habla con gestos y caminata con rodilla y pie.
   RE.gente(ctx,p,x,y,h,o): p = {piel,pelo,ropa,pant,zap,peinado,cuerpo:'f'|'m',edad,barba,bigote,lentes,casco,jockey,chaleco,bata,chaqueta,corbata,credencial,frasco,ojos}
   o = {T,fase,habla,walk(velocidad>0),flip,gesto:'habla'|'brazos'|'frente'|'muestra'|'telefono'|'senala'|'arriba'|'cruzados'|'tablet',mira,serio,animo} */
(function(R){const {lg,rg,blobE,sh,mix,rgba,cl}=R;const PI=Math.PI;
const ease=t=>t<0?0:t>1?1:t*t*(3-2*t);
/* curva suave de gestos: cambia de pose cada pocos segundos con transición */
function suave(T,per,sem){const k=Math.floor(T/per),f=(T/per)-k;const a=R.h01(k*31+sem),b=R.h01((k+1)*31+sem);return a+(b-a)*ease(Math.min(1,f*3));}
function seg(ctx,x0,y0,x1,y1,w0,w1,c,ilum){const a=Math.atan2(y1-y0,x1-x0),L=Math.hypot(x1-x0,y1-y0);ctx.save();ctx.translate(x0,y0);ctx.rotate(a);
 ctx.fillStyle=lg(ctx,0,-w0/2,0,w0/2,[[0,sh(c,.16*ilum)],[.35,sh(c,.05*ilum)],[.7,c],[1,sh(c,-.42)]]);ctx.beginPath();ctx.moveTo(0,-w0/2);ctx.bezierCurveTo(L*.4,-w0/2-1,L*.7,-w1/2,L,-w1/2);ctx.arc(L,0,w1/2,-PI/2,PI/2);ctx.bezierCurveTo(L*.7,w1/2,L*.4,w0/2+1,0,w0/2);ctx.arc(0,0,w0/2,PI/2,PI*1.5);ctx.fill();ctx.restore();}
function mano(ctx,x,y,a,piel,abierta){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle=lg(ctx,-4,0,4,0,[[0,sh(piel,.08)],[1,sh(piel,-.3)]]);ctx.beginPath();ctx.ellipse(0,4,4.2,5.6,0,0,PI*2);ctx.fill();
 ctx.lineCap='round';if(abierta){for(let k=0;k<4;k++){ctx.strokeStyle=sh(piel,-.05-k*.03);ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-2.4+k*1.6,8);ctx.lineTo(-3+k*2,12.5-Math.abs(k-1.5)*.8);ctx.stroke();}}else{for(let k=0;k<4;k++){ctx.fillStyle=sh(piel,-.04-k*.04);ctx.beginPath();ctx.ellipse(-2.7+k*1.8,8.4,1.15,2,0,0,PI*2);ctx.fill();}ctx.strokeStyle=rgba(sh(piel,-.45),.55);ctx.lineWidth=.45;for(let k=1;k<4;k++){ctx.beginPath();ctx.moveTo(-3.6+k*1.8,7);ctx.lineTo(-3.6+k*1.8,9.8);ctx.stroke();}}ctx.strokeStyle=sh(piel,-.22);ctx.lineWidth=2.2;
 ctx.beginPath();ctx.moveTo(3.5,3);ctx.lineTo(5.5,7);ctx.stroke();ctx.restore();}
function gente(ctx,p,x,y,h,o){o=o||{};const s=h/170;const T=o.T||0,ph=o.fase||0;const fem=p.cuerpo?p.cuerpo==='f':['largo','coleta','bob','mono','trenza'].includes(p.peinado);
 const piel=p.piel||'#d6a47c',pelo=p.pelo||'#2d2018',ropa=p.ropa||'#3a5f8a',pant=p.pant||(fem?'#2e3442':'#2a2e38'),zap=p.zap||'#1c1814';
 const chaq=p.chaqueta||null,manga=p.bata?'#e9edf0':(chaq||ropa);const viejo=p.edad==='viejo';
 ctx.save();ctx.translate(x,y);ctx.scale(o.flip?-s:s,s);
 /* ---- postura ---- */
 const camina=o.walk!=null&&o.walk!==false;const fase=camina?(typeof o.walk==='number'?o.walk:T*7):0;
 const resp=Math.sin(T*1.9+ph)*.9;const peso=camina?0:Math.sin(T*.45+ph)*1.6;const bob=camina?Math.abs(Math.sin(fase))*-2.2:0;
 const hx=peso,hy=-90+bob;/* cadera */const sx=hx*.4,sy=-140+bob+resp*.3;/* hombros */
 R.blobE(ctx,0,0,30,6,'#000000',.45);
 /* ---- piernas: muslo, rodilla, canilla, pie ---- */
 const pierna=(lado,atras)=>{const ph2=fase+(lado>0?PI:0);let th=0,kn=0;if(camina){th=Math.sin(ph2)*.42;kn=Math.max(0,Math.sin(ph2-PI/2))*.75+.06;}else{th=lado*.04+(lado>0?peso*.01:0);kn=lado*peso>0?.08:.02;}
  const L1=46,L2=44;const ax=hx+(camina?lado*1.5:lado*(fem?7:8)),ay=hy;const kx=ax+Math.sin(th)*L1,ky=ay+Math.cos(th)*L1;const a2=th-kn;const fx=kx+Math.sin(a2)*L2,fy=Math.min(-3,ky+Math.cos(a2)*L2);
  const c=atras?sh(pant,-.18):pant;seg(ctx,ax,ay,kx,ky,fem?17:18,13,c,atras?.3:1);seg(ctx,kx,ky,fx,fy,13,10.5,c,atras?.3:1);/* raya del pantalón y pliegues en la rodilla y el tobillo */ctx.strokeStyle=rgba('#ffffff',atras?.04:.09);ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(ax+1,ay+6);ctx.lineTo(kx+1,ky);ctx.lineTo(fx+1,fy-6);ctx.stroke();ctx.strokeStyle=rgba('#000000',.18);ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(kx-5,ky-3);ctx.quadraticCurveTo(kx,ky-1,kx+5,ky-4);ctx.moveTo(kx-4,ky+3);ctx.quadraticCurveTo(kx,ky+5,kx+4,ky+2);ctx.moveTo(fx-5,fy-9);ctx.quadraticCurveTo(fx,fy-7,fx+5,fy-10);ctx.stroke();
  /* pie con talón y punta; se apoya plano */const pa=camina?Math.max(-.35,Math.min(.25,-Math.cos(ph2)*.35)):0;ctx.save();ctx.translate(fx,fy);ctx.rotate(pa);
  ctx.fillStyle=lg(ctx,0,-5,0,5,[[0,sh(zap,.25)],[1,zap]]);ctx.beginPath();ctx.moveTo(-6,-4);ctx.lineTo(10,-3);ctx.quadraticCurveTo(17,-1,16,4);ctx.lineTo(-7,4);ctx.quadraticCurveTo(-9,0,-6,-4);ctx.fill();ctx.fillStyle='rgba(255,255,255,.12)';ctx.fillRect(-5,-3,14,1.2);ctx.restore();};
 pierna(-1,true);pierna(1,false);
 /* ---- brazos: ángulos según el gesto, con transición suave ---- */
 const g=o.gesto||(o.habla?'habla':null);const perfil=camina;
 /* ángulos del brazo derecho (afuera = negativo); el izquierdo se refleja */
 const brazoAng=(lado)=>{const der=lado>0;let t1=-.1,t2=-.02;
  if(perfil){const sw=Math.sin(fase+(der?0:PI))*.5;return [sw,sw+.3];}
  if(g==='habla'){const t=suave(T,1.7,ph+(der?3:9));if(der){t1=-.18-.18*t;t2=2.2+.55*t+Math.sin(T*3.1+ph)*.08;}else{t1=-.08;t2=.15+.9*t;}}
  else if(g==='frente'||g==='cruzados'){t1=.12;t2=1.8;}
  else if(g==='muestra'){if(der){t1=.04;t2=2.55;}else{t1=.1;t2=1.5;}}
  else if(g==='telefono'){if(der){t1=-.18;t2=2.95;}}
  else if(g==='tablet'){t1=.2;t2=1.62;}
  else if(g==='senala'){if(der){t1=-1.4+Math.sin(T*1.5)*.05;t2=-1.5;}}
  else if(g==='arriba'){t1=-2.7+Math.sin(T*6+(der?0:1))*.12;t2=-2.95;}
  else if(g==='brazos'){const t=suave(T,2.1,ph+5);t1=-.3-.15*t;t2=-.7-.5*t;}
  return der?[t1,t2]:[-t1,-t2];};
 const brazo=(lado,atras)=>{const [a1,a2]=brazoAng(lado);const bx=sx+(perfil?lado*2:lado*(fem?18:20.5)),by=sy+3;
  const ex2=bx-Math.sin(a1)*33,ey2=by+Math.cos(a1)*33;const wx=ex2-Math.sin(a2)*31,wy=ey2+Math.cos(a2)*31;
  const c=atras?sh(manga,-.2):manga;seg(ctx,bx,by,ex2,ey2,13.5,11.5,c,atras?.3:1);seg(ctx,ex2,ey2,wx,wy,11.5,9,c,atras?.3:1);
  mano(ctx,wx,wy,a2,piel,g==='habla'&&lado>0);
  if(g==='muestra'&&lado>0&&p.frasco){ctx.fillStyle='rgba(225,238,246,.85)';R.rr(ctx,wx-5,wy-12,10,22,2);ctx.fill();ctx.fillStyle=p.frasco;ctx.fillRect(wx-4,wy-4,8,13);ctx.fillStyle='#2a6a9a';ctx.fillRect(wx-5,wy-15,10,4);}
  if(g==='muestra'&&lado>0&&p.micro){ctx.fillStyle='#1a1a1e';R.rr(ctx,wx-3,wy-6,6,22,2);ctx.fill();ctx.fillStyle=p.micro;ctx.fillRect(wx-5,wy-12,10,8);ctx.fillStyle=R.rg(ctx,wx-2,wy-20,1,8,[[0,'#9a9aa0'],[1,'#2a2a30']]);ctx.beginPath();ctx.arc(wx,wy-18,7,0,PI*2);ctx.fill();}
  if(g==='telefono'&&lado>0){ctx.fillStyle='#16161a';R.rr(ctx,wx-3,wy-6,7,15,2);ctx.fill();}
  if(g==='tablet'&&lado>0){ctx.fillStyle='#1a1c22';R.rr(ctx,wx-6,wy-4,36,24,3);ctx.fill();ctx.fillStyle='#5a8ab0';R.rr(ctx,wx-4,wy-2,32,20,2);ctx.fill();}
  return [wx,wy];};
 brazo(-1,true);
 /* ---- torso con pecho, cintura y cadera; luz arriba a la izquierda ---- */
 const pf=camina?.62:1;const W1=(fem?17:20)*pf,W2=(fem?13.5:16)*pf,W3=(fem?17:16.5)*pf;ctx.save();ctx.translate(sx*.5,0);
 const tor=lg(ctx,-W1-4,0,W1+4,0,[[0,sh(ropa,.1)],[.4,ropa],[.75,sh(ropa,-.22)],[1,sh(ropa,-.45)]]);
 ctx.beginPath();ctx.moveTo(-W1+2,sy-2);ctx.quadraticCurveTo(-W1-3,sy+2,-W1-1,sy+14);ctx.bezierCurveTo(-W1+1,sy+30,-W2-1,sy+38,-W2,hy-10);ctx.quadraticCurveTo(-W3-1,hy-2,-W3,hy+6);ctx.lineTo(W3,hy+6);ctx.quadraticCurveTo(W3+1,hy-2,W2,hy-10);ctx.bezierCurveTo(W2+1,sy+38,W1-1,sy+30,W1+1,sy+14);ctx.quadraticCurveTo(W1+3,sy+2,W1-2,sy-2);ctx.quadraticCurveTo(0,sy-7,-W1+2,sy-2);ctx.fillStyle=tor;ctx.fill();
 ctx.save();ctx.clip();/* pliegues y sombra bajo el pecho */ctx.strokeStyle=rgba(sh(ropa,-.5),.35);ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(-9,sy+24);ctx.quadraticCurveTo(-4,sy+30,-8,sy+40);ctx.moveTo(10,sy+20);ctx.quadraticCurveTo(13,sy+30,8,sy+42);ctx.stroke();
 R.blobE(ctx,-W1,sy+16,8,14,'#000000',.18);R.blobE(ctx,W1,sy+16,8,14,'#000000',.25);if(fem)R.blobE(ctx,0,sy+22,14,5,'#000000',.12);ctx.restore();
 /* cinturón */if(!p.bata){ctx.fillStyle=sh(pant,-.35);ctx.fillRect(-W3,hy-1,W3*2,4);ctx.fillStyle='#b8a070';ctx.fillRect(-2.5,hy-1,5,4);}
 if(chaq){/* chaqueta abierta con solapas */const C=chaq;ctx.fillStyle=lg(ctx,-W1-4,0,W1+4,0,[[0,sh(C,.12)],[.5,C],[1,sh(C,-.45)]]);
  for(const L of [-1,1]){ctx.beginPath();ctx.moveTo(L*(W1-1),sy-2);ctx.quadraticCurveTo(L*(W1+3),sy+14,L*(W1+1),sy+30);ctx.bezierCurveTo(L*(W2+2),sy+42,L*(W3+2),hy,L*(W3+1),hy+14);ctx.lineTo(L*2,hy+14);ctx.lineTo(L*3,sy+28);ctx.lineTo(L*9,sy-3);ctx.closePath();ctx.fill();
   ctx.fillStyle=sh(C,-.2);ctx.beginPath();ctx.moveTo(L*9,sy-3);ctx.lineTo(L*3,sy+28);ctx.lineTo(L*10,sy+12);ctx.closePath();ctx.fill();ctx.fillStyle=lg(ctx,-W1-4,0,W1+4,0,[[0,sh(C,.12)],[.5,C],[1,sh(C,-.45)]]);}}
 if(p.chaleco){const C=p.chaleco;for(const L of [-1,1]){ctx.fillStyle=lg(ctx,L*-4,0,L*20,0,[[0,sh(C,.05)],[1,sh(C,-.25)]]);ctx.beginPath();ctx.moveTo(L*(W1-2),sy-1);ctx.lineTo(L*9,sy-3);ctx.lineTo(L*3,hy+2);ctx.lineTo(L*(W3+.5),hy+2);ctx.quadraticCurveTo(L*(W1+1),sy+20,L*(W1-2),sy-1);ctx.fill();
  ctx.fillStyle='rgba(232,238,244,.95)';ctx.fillRect(Math.min(L*3.5,L*(W1)),sy+30,Math.abs(W1-3.5),3.2);ctx.fillRect(Math.min(L*3.5,L*(W2+1)),sy+40,Math.abs(W2-2.5),3);}}
 if(p.bata){for(const L of [-1,1]){ctx.fillStyle=lg(ctx,L*-2,0,L*24,0,[[0,'#f6f8fa'],[1,'#b8c0c8']]);ctx.beginPath();ctx.moveTo(L*(W1-1),sy-2);ctx.quadraticCurveTo(L*(W1+4),sy+30,L*(W3+5),hy+40);ctx.lineTo(L*3,hy+40);ctx.lineTo(L*3,sy+30);ctx.lineTo(L*9,sy-3);ctx.closePath();ctx.fill();}
  ctx.fillStyle='rgba(0,0,0,.12)';ctx.fillRect(-W1+4,sy+44,10,1.2);}
 if(p.corbata){ctx.fillStyle='#ecebe6';ctx.beginPath();ctx.moveTo(-7,sy-4);ctx.lineTo(7,sy-4);ctx.lineTo(0,sy+10);ctx.closePath();ctx.fill();ctx.fillStyle=lg(ctx,-4,0,4,0,[[0,sh(p.corbata,.1)],[1,sh(p.corbata,-.35)]]);ctx.beginPath();ctx.moveTo(-2.6,sy+1);ctx.lineTo(2.6,sy+1);ctx.lineTo(4,sy+38);ctx.lineTo(0,sy+43);ctx.lineTo(-4,sy+38);ctx.closePath();ctx.fill();}
 if(p.credencial){ctx.strokeStyle='#26365e';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(-7,sy-3);ctx.lineTo(-2,sy+28);ctx.lineTo(5,sy-3);ctx.stroke();ctx.fillStyle='#f4f4f0';ctx.fillRect(-7,sy+28,10,13);ctx.fillStyle='#3a6ab0';ctx.fillRect(-7,sy+28,10,3.5);}
 /* luz de borde (contraluz suave) */ctx.strokeStyle='rgba(255,240,215,.22)';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(W1-1,sy+2);ctx.quadraticCurveTo(W1+2,sy+18,W2+1,hy-6);ctx.stroke();
 ctx.restore();
 brazo(1,false);
 /* ---- cuello y cabeza ---- */
 ctx.fillStyle=lg(ctx,-6,0,6,0,[[0,sh(piel,-.05)],[1,sh(piel,-.35)]]);ctx.beginPath();ctx.moveTo(sx*.5-5.5,sy-14);ctx.lineTo(sx*.5+5.5,sy-14);ctx.lineTo(sx*.5+6.5,sy+1);ctx.lineTo(sx*.5-6.5,sy+1);ctx.closePath();ctx.fill();
 R.blobE(ctx,sx*.5,sy-2,8,3,'#000000',.22);
 const hablaAhora=!!o.habla;const mira=(o.mira||0)+(suave(T,3.3,ph*5+11)-.5)*.12;const asiente=hablaAhora?Math.sin(T*3.7+ph)*.035:(o.serio?.05:0);
 ctx.save();ctx.translate(sx*.5+mira*10,sy-24);ctx.rotate(asiente+mira*.15);if(camina)cabezaPerfil(ctx,p,T,ph,fem,viejo,piel,pelo);else cabeza(ctx,p,T,ph,hablaAhora,o,fem,viejo,piel,pelo);ctx.restore();
 ctx.restore();}
function cabeza(ctx,p,T,ph,habla,o,fem,viejo,piel,pelo){
 const peinado=p.peinado||'corto';
 /* pelo de atrás (largo) */
 if(['largo','coleta','trenza','bob','rizos'].includes(peinado)){ctx.fillStyle=lg(ctx,0,-12,0,30,[[0,sh(pelo,.12)],[1,sh(pelo,-.25)]]);ctx.beginPath();
  const largo=peinado==='largo'||peinado==='rizos'?27:peinado==='bob'?13:6;ctx.moveTo(-13,-4);ctx.quadraticCurveTo(-15.5,largo*.6,-13,largo);ctx.lineTo(-7.5,largo-2);ctx.quadraticCurveTo(-8.5,10,-5,7);ctx.lineTo(5,7);ctx.quadraticCurveTo(8.5,10,7.5,largo-2);ctx.lineTo(13,largo);ctx.quadraticCurveTo(15.5,largo*.6,13,-4);ctx.closePath();ctx.fill();}
 /* cara: cráneo y mandíbula */
 const cara=rg(ctx,-4,-5,2,19,[[0,sh(piel,.14)],[.55,piel],[1,sh(piel,-.32)]]);ctx.fillStyle=cara;ctx.beginPath();ctx.moveTo(0,-15);ctx.bezierCurveTo(10,-15,11.5,-6,11,1);ctx.bezierCurveTo(10.5,7,7,12,2.5,13.5);ctx.quadraticCurveTo(0,14.2,-2.5,13.5);ctx.bezierCurveTo(-7,12,-10.5,7,-11,1);ctx.bezierCurveTo(-11.5,-6,-10,-15,0,-15);ctx.fill();
 /* orejas */for(const L of [-1,1]){ctx.fillStyle=sh(piel,L<0?-.05:-.2);ctx.beginPath();ctx.ellipse(L*11,0,2.4,4.2,L*.15,0,PI*2);ctx.fill();ctx.fillStyle=sh(piel,-.35);ctx.beginPath();ctx.ellipse(L*11.2,.5,1,2.2,0,0,PI*2);ctx.fill();}
 /* modelado de la piel: cuencas, frente, punta de nariz, pómulos, surcos y sombra del mentón */R.blobE(ctx,-4.4,-2.6,4.2,2.6,'#3a1a10',.16);R.blobE(ctx,4.4,-2.6,4.2,2.6,'#3a1a10',.2);R.blobE(ctx,-2,-11,7,3.5,'#fff4e8',.16);R.blobE(ctx,1,4,2.6,1.8,'#c8604a',.12);R.blobE(ctx,-7,2,3,4,'#fff0e0',.08);R.blobE(ctx,0,13,8,2.2,'#2a140c',.16);ctx.strokeStyle=rgba(sh(piel,-.35),.28);ctx.lineWidth=.55;ctx.beginPath();ctx.moveTo(-2.6,5.2);ctx.quadraticCurveTo(-4.6,6.6,-4.8,8.6);ctx.moveTo(2.8,5.2);ctx.quadraticCurveTo(4.8,6.6,5,8.6);ctx.stroke();R.blobE(ctx,8,3,4,7,'#5a2a1a',.12);R.blobE(ctx,-6,5,3.5,2.5,'#d0605a',.12);R.blobE(ctx,6,5,3.5,2.5,'#d0605a',.1);
 if(viejo){ctx.strokeStyle=rgba(sh(piel,-.4),.4);ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(-6,-9);ctx.lineTo(6,-9);ctx.moveTo(-5,-7.5);ctx.lineTo(5,-7.5);ctx.moveTo(-8.5,1);ctx.lineTo(-9.5,2.5);ctx.moveTo(8.5,1);ctx.lineTo(9.5,2.5);ctx.stroke();}
 /* ojos: párpado, blanco, iris, pupila, brillo; parpadeo */
 const parp=((T+ph*2.7)%4.1)<.13;const mx=(o.mira||0)*1.2;for(const L of [-1,1]){const ex=L*4.4,ey=-1.5;
  if(parp){ctx.strokeStyle=sh(piel,-.45);ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(ex-2.6,ey);ctx.quadraticCurveTo(ex,ey+.8,ex+2.6,ey);ctx.stroke();continue;}
  ctx.fillStyle='#e4ddd2';ctx.beginPath();ctx.moveTo(ex-2.8,ey);ctx.quadraticCurveTo(ex,ey-2.1,ex+2.8,ey);ctx.quadraticCurveTo(ex,ey+1.6,ex-2.8,ey);ctx.fill();
  ctx.save();ctx.clip();ctx.fillStyle=p.ojos||'#4a3224';ctx.beginPath();ctx.arc(ex+mx,ey-.1,1.45,0,PI*2);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.45)';ctx.lineWidth=.35;ctx.stroke();ctx.fillStyle='rgba(0,0,0,.28)';ctx.fillRect(ex-3,ey-2.2,6,1.1);ctx.fillStyle='#0c0806';ctx.beginPath();ctx.arc(ex+mx,ey-.1,.65,0,PI*2);ctx.fill();ctx.fillStyle='rgba(255,255,255,.8)';ctx.fillRect(ex+mx+.2,ey-.9,.6,.6);ctx.restore();
  ctx.strokeStyle='#2a1a14';ctx.lineWidth=.75;ctx.beginPath();ctx.moveTo(ex-2.9,ey+.1);ctx.quadraticCurveTo(ex,ey-2.4,ex+2.9,ey+.1);ctx.stroke();ctx.strokeStyle=rgba(sh(piel,-.35),.5);ctx.lineWidth=.45;ctx.beginPath();ctx.moveTo(ex-2.4,ey-2.4);ctx.quadraticCurveTo(ex,ey-3.6,ex+2.6,ey-2.2);ctx.stroke();ctx.strokeStyle=rgba(sh(piel,-.25),.45);ctx.beginPath();ctx.moveTo(ex-2.2,ey+.9);ctx.quadraticCurveTo(ex,ey+1.7,ex+2.4,ey+.8);ctx.stroke();}
 /* cejas: se levantan al hablar */const ceja=habla?Math.max(0,Math.sin(T*2.3+ph))*.9:0;ctx.strokeStyle=rgba(sh(pelo,-.1),.9);ctx.lineWidth=1.25;ctx.lineCap='round';
 ctx.beginPath();ctx.moveTo(-7.3,-5.4-ceja*.6);ctx.quadraticCurveTo(-4.6,-6.8-ceja,-1.9,-5.6-ceja*.4);ctx.moveTo(1.9,-5.6-ceja*.4);ctx.quadraticCurveTo(4.6,-6.8-ceja,7.3,-5.4-ceja*.6);ctx.stroke();
 /* nariz con sombra a la derecha */ctx.fillStyle=rgba(sh(piel,-.4),.45);ctx.beginPath();ctx.moveTo(.6,-3);ctx.quadraticCurveTo(2.4,2.5,2,4.4);ctx.quadraticCurveTo(.6,5.3,-1.4,4.6);ctx.quadraticCurveTo(.2,3.6,.6,-3);ctx.fill();ctx.fillStyle=rgba(sh(piel,.25),.5);ctx.fillRect(-.6,-1,1,4);
 /* boca: la mandíbula se abre al hablar con formas distintas */const ab=habla?Math.max(0,Math.sin(T*9.3+ph)*.6+Math.sin(T*14.1+ph*2)*.4):0;const lab=mix(piel,'#9a5048',fem?.42:.26);
 ctx.fillStyle=sh(lab,-.1);ctx.beginPath();ctx.moveTo(-4,8.4);ctx.quadraticCurveTo(-1.5,7.3,0,7.9);ctx.quadraticCurveTo(1.5,7.3,4,8.4);ctx.quadraticCurveTo(0,9,-4,8.4);ctx.fill();
 if(ab>.08){ctx.fillStyle='#3a1a18';ctx.beginPath();ctx.ellipse(0,9.2+ab*.6,3.4,ab*1.9,0,0,PI*2);ctx.fill();ctx.fillStyle='#eae4da';ctx.fillRect(-2.4,8.6,4.8,.8);}
 ctx.fillStyle=lab;ctx.beginPath();ctx.moveTo(-3.8,8.8+ab*1.5);ctx.quadraticCurveTo(0,11+ab*2.2,3.8,8.8+ab*1.5);ctx.quadraticCurveTo(0,9.6+ab*1.6,-3.8,8.8+ab*1.5);ctx.fill();
 if(o.animo!=null&&!habla){const sonr=(o.animo-50)/50;ctx.strokeStyle=rgba(sh(piel,-.45),.5);ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(-4,8.5);ctx.quadraticCurveTo(0,8.5+sonr*1.6,4,8.5);ctx.stroke();}
 if(p.barba){ctx.fillStyle=rgba(pelo,.7);ctx.beginPath();ctx.moveTo(-11,1);ctx.bezierCurveTo(-10,12,-5,15.5,0,15.5);ctx.bezierCurveTo(5,15.5,10,12,11,1);ctx.bezierCurveTo(8,6,4,7,4,7.5);ctx.quadraticCurveTo(0,11,-4,7.5);ctx.bezierCurveTo(-4,7,-8,6,-11,1);ctx.fill();}
 if(p.barba||p.bigote){ctx.fillStyle=rgba(pelo,.8);ctx.beginPath();ctx.moveTo(-4.5,7.6);ctx.quadraticCurveTo(0,5.4,4.5,7.6);ctx.quadraticCurveTo(0,6.8,-4.5,7.6);ctx.fill();}
 if(p.lentes){ctx.strokeStyle='#1c1c1e';ctx.lineWidth=.9;R.rr(ctx,-8,-3.8,6.6,4.6,1.6);ctx.stroke();R.rr(ctx,1.4,-3.8,6.6,4.6,1.6);ctx.stroke();ctx.beginPath();ctx.moveTo(-1.4,-2);ctx.lineTo(1.4,-2);ctx.moveTo(-8,-2.5);ctx.lineTo(-11,-2);ctx.moveTo(8,-2.5);ctx.lineTo(11,-2);ctx.stroke();ctx.fillStyle='rgba(200,230,255,.12)';ctx.fillRect(-7.6,-3.4,5.8,3.8);ctx.fillRect(1.8,-3.4,5.8,3.8);}
 /* pelo de adelante con volumen, mechones y brillo */
 if(peinado!=='calvo'){const g=lg(ctx,-12,-17,12,-3,[[0,sh(pelo,.22)],[.45,pelo],[1,sh(pelo,-.3)]]);ctx.fillStyle=g;ctx.beginPath();
  if(peinado==='rizos'){for(let k=0;k<11;k++){const a=PI*(1.02+k/10*.96);ctx.moveTo(Math.cos(a)*12,Math.sin(a)*13-3);ctx.arc(Math.cos(a)*12,Math.sin(a)*13-3,4.5,0,PI*2);}}
  else{ctx.moveTo(-11.8,2);ctx.bezierCurveTo(-13.5,-12,-7,-18.5,1,-18);ctx.bezierCurveTo(9,-17.5,13.5,-11,11.8,2);ctx.bezierCurveTo(10.6,-4,9,-8.5,5,-9.6);
   if(fem||peinado==='largo'||peinado==='bob'||peinado==='coleta'){ctx.quadraticCurveTo(-2,-11,-6,-6.5);ctx.quadraticCurveTo(-9.5,-3,-11.8,2);}else{ctx.quadraticCurveTo(0,-11,-5,-10);ctx.quadraticCurveTo(-10,-8,-11.8,2);}}
  ctx.fill();ctx.strokeStyle=rgba(sh(pelo,.35),.35);ctx.lineWidth=.7;for(let k=0;k<6;k++){ctx.beginPath();ctx.moveTo(-8+k*3,-16+Math.abs(k-2.5));ctx.quadraticCurveTo(-7+k*3,-12,-9+k*3.2,-8);ctx.stroke();}
  if(R.textura){ctx.save();ctx.clip();const pt=ctx.createPattern(R.textura('pelo'),'repeat');if(pt){ctx.globalAlpha=.12;ctx.globalCompositeOperation='overlay';ctx.fillStyle=pt;ctx.save();ctx.scale(.25,.25);ctx.fillRect(-80,-90,160,120);ctx.restore();}ctx.restore();}
  if(peinado==='coleta'){ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(-12,-8,4,5,.4,0,PI*2);ctx.fill();}
  if(viejo){ctx.fillStyle='rgba(220,220,220,.25)';ctx.fill();}}
 else{ctx.fillStyle=rgba(pelo,.55);ctx.beginPath();ctx.moveTo(-11.5,1);ctx.quadraticCurveTo(-12,-6,-9,-9);ctx.lineTo(-8,-2);ctx.closePath();ctx.moveTo(11.5,1);ctx.quadraticCurveTo(12,-6,9,-9);ctx.lineTo(8,-2);ctx.closePath();ctx.fill();R.blobE(ctx,-3,-11,5,3,'#ffffff',.15);}
 if(p.casco){ctx.fillStyle=lg(ctx,-14,-24,14,-6,[[0,sh(p.casco,.35)],[.5,p.casco],[1,sh(p.casco,-.3)]]);ctx.beginPath();ctx.moveTo(-13,-6);ctx.bezierCurveTo(-14,-22,14,-22,13,-6);ctx.closePath();ctx.fill();ctx.fillStyle=sh(p.casco,-.12);R.rr(ctx,-16,-7.5,32,3.6,1.5);ctx.fill();ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(-1,-20,2,13);}
 if(p.jockey){ctx.fillStyle=lg(ctx,0,-20,0,-5,[[0,sh(p.jockey,.25)],[1,sh(p.jockey,-.25)]]);ctx.beginPath();ctx.moveTo(-12.5,-6);ctx.bezierCurveTo(-13,-20,13,-20,12.5,-6);ctx.closePath();ctx.fill();ctx.fillStyle=sh(p.jockey,-.3);ctx.beginPath();ctx.ellipse(5,-6.2,12,2.6,-.05,0,PI*2);ctx.fill();}}
/* cabeza de perfil (mira hacia +x) para quien camina */
function cabezaPerfil(ctx,p,T,ph,fem,viejo,piel,pelo){const pe=p.peinado||'corto';
 if(['largo','coleta','bob','rizos'].includes(pe)){ctx.fillStyle=sh(pelo,-.1);ctx.beginPath();ctx.moveTo(-10,-6);ctx.quadraticCurveTo(-14,pe==='bob'?10:22,-6,pe==='bob'?12:24);ctx.lineTo(0,10);ctx.closePath();ctx.fill();}
 ctx.fillStyle=rg(ctx,2,-4,2,18,[[0,sh(piel,.12)],[.6,piel],[1,sh(piel,-.3)]]);ctx.beginPath();ctx.moveTo(-9,-8);ctx.bezierCurveTo(-9,-17,8,-17,10,-7);ctx.lineTo(11,-2);ctx.lineTo(13.5,3);ctx.lineTo(11,4.5);ctx.lineTo(11.5,7.5);ctx.quadraticCurveTo(10,13,4,13.5);ctx.quadraticCurveTo(-2,14,-5,10);ctx.quadraticCurveTo(-10,5,-9,-8);ctx.fill();
 ctx.fillStyle=sh(piel,-.15);ctx.beginPath();ctx.ellipse(-2,0,2.4,4,0,0,PI*2);ctx.fill();
 if(((T+ph*2.7)%4.1)>.13){ctx.fillStyle='#f3efe8';ctx.beginPath();ctx.ellipse(6.5,-1.5,1.8,1.2,0,0,PI*2);ctx.fill();ctx.fillStyle=p.ojos||'#4a3224';ctx.beginPath();ctx.arc(7.3,-1.5,1,0,PI*2);ctx.fill();}
 ctx.strokeStyle=rgba(pelo,.9);ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(4.5,-5.2);ctx.lineTo(8.8,-5.6);ctx.stroke();ctx.fillStyle=mix(piel,'#9a4a44',.4);ctx.fillRect(8.6,8,3,1.4);
 if(p.barba){ctx.fillStyle=rgba(pelo,.7);ctx.beginPath();ctx.moveTo(-4,4);ctx.quadraticCurveTo(0,15,8,13);ctx.lineTo(11,9);ctx.quadraticCurveTo(4,9,-4,4);ctx.fill();}
 if(pe!=='calvo'){ctx.fillStyle=lg(ctx,-8,-17,8,-4,[[0,sh(pelo,.2)],[1,sh(pelo,-.25)]]);ctx.beginPath();ctx.moveTo(-9.5,2);ctx.bezierCurveTo(-12,-14,2,-20,10,-9);ctx.quadraticCurveTo(4,-11,1,-8);ctx.quadraticCurveTo(-3,-6,-5,0);ctx.closePath();ctx.fill();
  if(pe==='coleta'){ctx.beginPath();ctx.ellipse(-11,-5,4,6,.5,0,PI*2);ctx.fill();}}
 if(p.casco){ctx.fillStyle=lg(ctx,0,-22,0,-6,[[0,sh(p.casco,.3)],[1,sh(p.casco,-.25)]]);ctx.beginPath();ctx.moveTo(-11,-6);ctx.bezierCurveTo(-12,-22,12,-22,12,-6);ctx.closePath();ctx.fill();ctx.fillRect(-12,-7.5,28,3);}
 if(p.jockey){ctx.fillStyle=p.jockey;ctx.beginPath();ctx.moveTo(-10,-6);ctx.bezierCurveTo(-11,-20,11,-20,11,-6);ctx.closePath();ctx.fill();ctx.fillRect(8,-8,10,2.6);}}
/* conversión desde los retratos del juego (pixel) a este estilo */
function desdeRetrato(r){if(!r)return null;const ex=r.extra||[];let pe=r.peinado||'corto',casco=null,jockey=null;
 if(pe==='casco'){casco=r.gorro||'#f2d23a';pe='corto';}if(pe==='jockey'||pe==='gorro'){jockey=r.gorro||'#2f6f8f';pe='corto';}if(pe==='mono'||pe==='trenza'||pe==='coletas')pe='coleta';if(pe==='paja'){jockey='#d8c080';pe='corto';}
 return {piel:r.piel,pelo:r.pelo,ropa:r.ropa,pant:r.pantalon,zap:r.zapato,peinado:pe,edad:r.edad,casco,jockey,ojos:r.ojo,
  chaleco:ex.includes('chaleco')?'#d8f03a':null,bata:ex.includes('bata'),chaqueta:ex.includes('blazer')?sh(r.ropa||'#333',-.35):null,corbata:ex.includes('corbata')?'#7a1e2a':null,
  credencial:ex.includes('credencial'),barba:ex.includes('barba'),bigote:ex.includes('bigote'),lentes:ex.includes('lentes')};}
R.gente=gente;R.desdeRetrato=desdeRetrato;R.suave=suave;})(RE);

/* VIBRA · estilo realista: «pasada de material» para personas, vehículos y animales.
   Cada figura se dibuja primero en una capa aparte; encima se le pone volumen (sombra interior del lado opuesto a la luz),
   luz de borde del lado de la luz, una textura fina (tela, pelo, metal) y un suavizado leve, para que deje de verse plana.
   R.material(ctx,x0,y0,w,h,dibuja,o)  o = {luz:[dx,dy], sombra, brillo, textura, tex:'tela'|'pelo'|'metal', suave} */
(function(R){const POOL={};
const SIN_POOL=typeof document==='undefined';/* en node el lienzo se dibuja diferido: sin reutilizar */
function lienzo(n,w,h){if(SIN_POOL){const c=R.mk(w,h);return [c,c.getContext('2d')];}let c=POOL[n];if(!c||c.width<w||c.height<h){c=R.mk(Math.max(w,c?c.width:0),Math.max(h,c?c.height:0));POOL[n]=c;}const x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,c.width,c.height);return [c,x];}
/* texturas en mosaico */
const TEX={};function tex(nombre){if(TEX[nombre])return TEX[nombre];const N=128;const c=R.mk(N,N),x=c.getContext('2d');const id=x.createImageData(N,N),d=id.data;
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){let v;const a=i/N*Math.PI*2,b=j/N*Math.PI*2;
  if(nombre==='pelo')v=.5+.5*Math.sin(i*1.7+Math.sin(j*.21)*3)*.6+R.n2(i/3,j/14)*.25;
  else if(nombre==='metal')v=.5+R.n2(i/40,j/1.5)*.18+R.n2(i/2,j/2)*.06;
  else v=.5+.16*Math.sin(i*2.1)*Math.sin(j*2.1)+R.n2(i/1.2,j/1.2)*.14+R.fbm2(Math.cos(a)*3+9,Math.sin(b)*3+4,3)*.18;
  const k=(j*N+i)*4;const g=Math.max(0,Math.min(255,v*255));d[k]=d[k+1]=d[k+2]=g;d[k+3]=255;}x.putImageData(id,0,0);TEX[nombre]=c;return c;}
/* desenfoque barato y portátil: achicar y volver a agrandar con suavizado */
let FILTRO=null;function hayFiltro(){if(FILTRO===null){try{const x=R.mk(4,4).getContext('2d');x.filter='blur(2px)';FILTRO=x.filter==='blur(2px)';}catch(e){FILTRO=false;}}return FILTRO;}
function difuso(src,w,h,r){if(hayFiltro()){const [c,x]=lienzo('dif',w,h);x.filter='blur('+Math.max(1,r).toFixed(1)+'px)';x.drawImage(src,0,0,w,h,0,0,w,h);x.filter='none';return [c,w,h];}
 /* sin filtro: achicar en pasos y volver a agrandar con suavizado */let cur=src,cw=w,ch=h;const meta=Math.max(1,r/2);let k=0;while(cw>4&&ch>4&&(w/cw)<meta&&k<5){const nw=Math.max(2,Math.round(cw/2)),nh=Math.max(2,Math.round(ch/2));const [c,x]=lienzo('dif'+k,nw,nh);x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(cur,0,0,cw,ch,0,0,nw,nh);cur=c;cw=nw;ch=nh;k++;}return [cur,cw,ch];}
function material(ctx,x0,y0,w,h,dibuja,o){o=o||{};const m=ctx.getTransform?ctx.getTransform():{a:1};const sc=Math.min(3,Math.max(.5,Math.hypot(m.a,m.b||0)));
 const pw=Math.ceil(w*sc),ph=Math.ceil(h*sc);if(pw<8||ph<8||pw*ph>2.6e6){dibuja(ctx);return;}
 const [F,fx]=lienzo('fig',pw,ph);fx.setTransform(sc,0,0,sc,-x0*sc,-y0*sc);dibuja(fx);fx.setTransform(1,0,0,1,0,0);
 /* silueta borrosa */const [B,bw,bh]=difuso(F,pw,ph,(o.suaveSombra||Math.max(2,h/60))*sc);
 const L=o.luz||[-1,-1.2];const d=(o.dist||.022)*ph;
 /* sombra interior: todo oscuro menos la silueta corrida hacia la luz */
 const [S,sx]=lienzo('som',pw,ph);sx.fillStyle=o.colSombra||'#0a0c14';sx.fillRect(0,0,pw,ph);sx.globalCompositeOperation='destination-out';sx.drawImage(B,0,0,bw,bh,L[0]*d,L[1]*d,pw,ph);
 fx.globalCompositeOperation='source-atop';fx.globalAlpha=o.sombra==null?.5:o.sombra;fx.drawImage(S,0,0,pw,ph,0,0,pw,ph);
 /* luz de borde del lado de la luz */
 const [Lb,lx]=lienzo('luz',pw,ph);lx.fillStyle=o.colLuz||'#fff6e6';lx.fillRect(0,0,pw,ph);lx.globalCompositeOperation='destination-out';lx.drawImage(B,0,0,bw,bh,-L[0]*d*.7,-L[1]*d*.7,pw,ph);
 fx.globalAlpha=o.brillo==null?.22:o.brillo;fx.drawImage(Lb,0,0,pw,ph,0,0,pw,ph);
 /* oclusión: se oscurece hacia los pies, donde llega menos luz */
 if(o.ocl!==0){fx.globalAlpha=1;const g=fx.createLinearGradient(0,0,0,ph);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.62,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,'+(o.ocl||.28)+')');fx.fillStyle=g;fx.fillRect(0,0,pw,ph);}
 /* textura fina, recortada a la figura */
 if(o.textura!==0){const [Tc,tx]=lienzo('tex',pw,ph);const pat=tx.createPattern(tex(o.tex||'tela'),'repeat');if(pat){tx.save();tx.scale(sc*.5,sc*.5);tx.fillStyle=pat;tx.fillRect(0,0,pw*2/sc,ph*2/sc);tx.restore();
  tx.globalCompositeOperation='destination-in';tx.drawImage(F,0,0);fx.globalCompositeOperation='overlay';fx.globalAlpha=o.textura||.22;fx.drawImage(Tc,0,0,pw,ph,0,0,pw,ph);}}
 fx.globalCompositeOperation='source-over';fx.globalAlpha=1;
 /* sombra proyectada en el suelo, alargada hacia atrás y a la derecha (luz baja de adelante a la izquierda) */
 if(o.pie&&o.proyecta!==0){const [K,kx]=lienzo('cast',pw,ph);kx.drawImage(B,0,0,bw,bh,0,0,pw,ph);kx.globalCompositeOperation='source-in';kx.fillStyle='#06080c';kx.fillRect(0,0,pw,ph);
  ctx.save();ctx.translate(o.pie[0],o.pie[1]);ctx.transform(1,0,o.sesgo==null?-.9:o.sesgo,o.alto==null?.3:o.alto,0,0);ctx.globalAlpha=(o.proyecta||.26)*ctx.globalAlpha;ctx.drawImage(K,0,0,pw,ph,x0-o.pie[0],y0-o.pie[1],w,h);ctx.restore();}
 const ga=ctx.globalAlpha;ctx.save();ctx.imageSmoothingEnabled=true;
 if(o.suave){ctx.globalAlpha=ga*.35;ctx.drawImage(B,0,0,bw,bh,x0,y0,w,h);ctx.globalAlpha=ga;}
 ctx.drawImage(F,0,0,pw,ph,x0,y0,w,h);ctx.restore();}
R.material=material;R.textura=tex;
/* personas: la pasada se aplica a todas */
const gente0=R.gente;
R.gente=function(ctx,p,x,y,h,o){if(R.MATERIAL===false||h<40)return gente0(ctx,p,x,y,h,o);const w=h*.9,hh=h*1.12;
 material(ctx,x-w/2,y-h*1.06,w,hh,c=>gente0(c,p,x,y,h,o),{tex:'tela',textura:.18,sombra:.45,brillo:.14,ocl:.22,suaveSombra:Math.max(3,h/34),pie:[x,y],proyecta:(o&&o.proyecta!=null)?o.proyecta:.24});};
/* camión minero */
const camion0=R.camion;R.camion=function(ctx,x,y,s,T,o){if(R.MATERIAL===false||s<.12)return camion0(ctx,x,y,s,T,o);material(ctx,x-150*s,y-175*s,300*s,185*s,c=>camion0(c,x,y,s,T,o),{tex:'metal',textura:.08,sombra:.38,brillo:.2,ocl:.12,pie:[x,y],proyecta:.2,suaveSombra:5});};
})(RE);

/* las escenas de muestra usaban RE.persona: ahora dibujan con las personas realistas (RE.gente) */
(function(R){const G={muestra:'muestra',gesto:'habla',frente:'frente',abajo:null,arriba:'arriba',oreja:'telefono'};
 R.persona=function(ctx,p,x,y,h,o){o=o||{};const g=o.brazoD&&G[o.brazoD]!==undefined?G[o.brazoD]:(o.habla?'habla':null);
  R.gente(ctx,p,x,y,h,{T:o.T,fase:o.fase,habla:o.habla,walk:o.walk!=null&&o.walk!==false?o.walk:undefined,flip:o.flip,gesto:g||undefined,mira:o.mira});};})(RE);

const RE_META={"bocatoma":{"hor":230,"piso":510,"compuerta":[420,290,180,120]},"calle":{"hor":250,"piso":510},"clinica":{"piso":400},"costa":{"hor":230,"mar":[230,330],"piso":510},"estudio":{"piso":420,"pantalla":[300,60,600,300]},"feria":{"hor":190,"piso":510},"fiscalia":{"piso":400,"panel":[520,90,330,200]},"golf":{"hor":250,"piso":500,"laguna":[520,330,440,90]},"lab":{"piso":405},"lecheria":{"hor":240,"piso":500},"londres":{"piso":400,"ventana":[0,0,960,330]},"mina":{"bermas":[[[764.7,412.3,0.2737],[762.6,410.3,0.272],[759.9,408.2,0.2703],[756.5,405.9,0.2687],[752.8,403.9,0.2672],[749.1,402,0.2657],[745.8,400.1,0.2641],[743.1,398.1,0.2626],[740.5,396.2,0.2611],[737.8,394.2,0.2595],[734.8,392.1,0.258],[731.7,390.1,0.2566],[728.2,388.1,0.2551],[724.5,386.2,0.2537],[720.6,384.3,0.2524],[716.8,382.6,0.2511],[712.7,380.9,0.2498],[708.5,379,0.2485],[703.9,377.4,0.2473],[699.1,375.8,0.2462],[694.7,374.2,0.245],[690.4,372.5,0.2439],[686.1,370.9,0.2427],[681.6,369.1,0.2416],[676.7,367.5,0.2405],[671.4,366.1,0.2396],[665.7,364.9,0.2389],[659.8,363.7,0.2381],[653.9,362.5,0.2375],[648.2,361.5,0.2368],[642.8,360.7,0.2361],[637.7,359.7,0.2353],[633.1,358.2,0.2343],[628.7,356.6,0.2333],[624.4,355,0.2323],[620.1,353.4,0.2312],[615.4,352,0.2303],[610.3,351,0.2295],[605.2,350.2,0.2287],[599.9,349.7,0.228],[594.6,349.3,0.2273],[589.3,348.6,0.2266],[584.1,347.8,0.2259],[578.9,347,0.2251],[573.7,346.3,0.2243],[568.5,345.7,0.2235],[563.1,345.5,0.2228],[557.7,344.8,0.2221],[552,343.9,0.2215],[546.1,343.3,0.2211],[540,343,0.221],[533.7,343,0.2211],[527.5,343.3,0.2212],[521.3,343.6,0.2213],[515.3,344,0.2213],[509.5,344.2,0.2211],[503.7,344.1,0.2208],[497.8,344.1,0.2204],[492,344.2,0.22],[486,344.2,0.2198],[480,344.1,0.2197],[474,344.1,0.2198],[468,344.4,0.22],[462.1,345.1,0.2201],[456.1,345.8,0.2203],[450.2,346.3,0.2205],[444.3,346.1,0.2207],[438.6,346.1,0.2212],[433.1,346.5,0.2219],[427.8,346.9,0.2228],[422.6,347.7,0.2237],[417.4,348.6,0.2244],[411.9,349.3,0.2248],[405.9,349.5,0.2249],[399.6,349.4,0.2248],[393.1,348.9,0.2246],[386.4,348.6,0.2244],[379.8,348.5,0.2244],[373.6,348.9,0.2247],[368.1,349.8,0.2253],[363.1,351,0.2262],[358.4,352.4,0.2272],[353.8,353.5,0.2283],[348.9,354.4,0.2291],[343.4,354.9,0.2298],[337.5,355.4,0.2303],[331.2,355.9,0.2308],[324.8,356.5,0.2312],[318.5,357.1,0.2317],[312.5,357.5,0.2323],[306.9,358,0.2331],[301.4,358.7,0.2339],[295.5,359.6,0.2347],[289.7,360.8,0.2355],[284.1,362.2,0.2364],[279.1,363.6,0.2375],[274.7,365.1,0.2387],[270.8,366.7,0.24],[267.2,368.3,0.2414],[263.7,369.9,0.2428],[260.3,371.6,0.2441],[256.9,373.3,0.2455],[253.5,375.1,0.2469],[250.9,377.2,0.2484],[249,379.6,0.25],[247.3,382.2,0.2516],[245.3,384.8,0.2531],[242.7,387,0.2546],[238.9,389,0.2559],[234,390.8,0.2571],[228.2,392.6,0.2583],[221.9,394.7,0.2595],[215.7,397,0.2607],[210.1,399.1,0.2621],[205.7,401.1,0.2635],[203.1,403.2,0.2652],[201.7,405.4,0.2669],[200.6,407.7,0.2686],[199.2,410,0.2703],[196.7,412.2,0.2719],[192.3,414.2,0.2736]],[[676.1,439,0.2765],[675,437.3,0.2753],[673.5,435.7,0.2742],[671.5,434.1,0.273],[669.2,432.6,0.272],[667,431.2,0.2709],[665,429.7,0.2698],[663.5,428.2,0.2687],[662,426.7,0.2676],[660.4,425.1,0.2665],[658.7,423.4,0.2654],[656.7,421.9,0.2644],[654.6,420.4,0.2633],[652.2,418.8,0.2623],[649.8,417.1,0.2613],[647.3,415.6,0.2604],[644.7,414,0.2594],[642,412.5,0.2585],[639,411.1,0.2576],[635.8,409.7,0.2568],[632.8,408.4,0.2559],[629.9,407,0.255],[627.1,405.6,0.2542],[624.1,404.2,0.2533],[620.8,402.7,0.2526],[617.1,401.3,0.2519],[613.1,399.9,0.2513],[609,398.6,0.2507],[604.9,397.5,0.2502],[600.9,396.6,0.2497],[597.1,395.7,0.2492],[593.5,395,0.2486],[590.3,394.2,0.2479],[587.3,393.4,0.2471],[584.4,392.6,0.2463],[581.3,391.9,0.2455],[578.1,391.4,0.2447],[574.5,390.9,0.2441],[570.8,390.4,0.2435],[567.1,390,0.243],[563.3,389.5,0.2425],[559.6,389,0.2419],[555.8,388.5,0.2414],[552.1,388,0.2408],[548.4,387.4,0.2401],[544.6,387,0.2395],[540.8,386.7,0.2389],[536.8,386.5,0.2384],[532.7,386.2,0.2379],[528.4,386,0.2376],[523.9,386,0.2375],[519.3,386.1,0.2376],[514.8,386.3,0.2377],[510.3,386.6,0.2378],[505.9,386.7,0.2378],[501.6,386.5,0.2376],[497.3,385.9,0.2374],[493.1,385.5,0.2371],[488.8,385.1,0.2368],[484.4,384.9,0.2366],[480,385,0.2365],[475.6,385.2,0.2366],[471.2,385.2,0.2367],[466.9,385.3,0.2368],[462.5,385.3,0.237],[458.2,385,0.2371],[453.8,384.7,0.2373],[449.6,384.9,0.2377],[445.7,385.7,0.2383],[441.8,386.8,0.2389],[438.1,387.9,0.2396],[434.3,388.9,0.2402],[430.3,389.6,0.2405],[426,390.1,0.2406],[421.4,390.2,0.2405],[416.6,390.2,0.2403],[411.7,390,0.2402],[406.9,390,0.2402],[402.4,390.3,0.2404],[398.5,391,0.2409],[394.9,391.8,0.2416],[391.6,392.7,0.2424],[388.3,393.7,0.2432],[384.9,394.6,0.2439],[381,395.2,0.2444],[376.8,395.8,0.2448],[372.3,396.3,0.2451],[367.7,396.9,0.2454],[363.2,397.6,0.2458],[358.9,398.4,0.2463],[355.1,399.5,0.2469],[351.2,400.6,0.2476],[347.1,401.7,0.2482],[343,402.9,0.2488],[339.2,404.1,0.2495],[335.7,405.3,0.2502],[332.8,406.6,0.2512],[330.2,408.1,0.2522],[327.9,409.8,0.2532],[325.6,411.4,0.2542],[323.4,413,0.2552],[321.3,414.5,0.2563],[319.1,415.8,0.2573],[317.6,417.2,0.2584],[316.5,418.7,0.2596],[315.6,420.2,0.2607],[314.5,421.7,0.2619],[312.9,423.1,0.2629],[310.6,424.3,0.2639],[307.3,425.5,0.2648],[303.5,426.6,0.2656],[299.4,427.7,0.2665],[295.3,428.8,0.2674],[291.6,430.1,0.2683],[288.9,431.5,0.2694],[287.5,433.1,0.2705],[286.9,434.8,0.2717],[286.5,436.4,0.2729],[285.9,438,0.2741],[284.5,439.5,0.2753],[281.9,440.8,0.2764]],[[585.5,463,0.2794],[585.1,461.9,0.2787],[584.6,460.9,0.2781],[583.7,459.9,0.2775],[582.6,459,0.2769],[581.6,458,0.2763],[580.7,457.1,0.2757],[580.1,456.2,0.2751],[579.4,455.3,0.2745],[578.8,454.4,0.2739],[578,453.5,0.2732],[577.1,452.7,0.2726],[576.1,451.8,0.2721],[575,451,0.2715],[573.8,450.2,0.2709],[572.6,449.4,0.2704],[571.3,448.6,0.2698],[569.9,447.9,0.2693],[568.4,447.2,0.2688],[566.7,446.5,0.2683],[565.2,445.7,0.2678],[563.7,444.9,0.2673],[562.2,444.1,0.2668],[560.7,443.4,0.2663],[558.9,442.7,0.2658],[556.9,442.1,0.2654],[554.8,441.5,0.2651],[552.6,441,0.2647],[550.3,440.5,0.2644],[548.1,439.9,0.2641],[546,439.4,0.2638],[544.1,438.8,0.2635],[542.4,438.3,0.263],[540.8,437.7,0.2626],[539.2,437.1,0.2621],[537.5,436.6,0.2616],[535.7,436.1,0.2612],[533.8,435.6,0.2608],[531.7,435.2,0.2604],[529.7,434.8,0.2601],[527.6,434.3,0.2598],[525.4,433.9,0.2594],[523.3,433.5,0.2591],[521.3,433.1,0.2587],[519.2,432.6,0.2583],[517.1,432.2,0.258],[514.9,431.7,0.2576],[512.7,431.2,0.2572],[510.3,430.7,0.257],[507.9,430.4,0.2568],[505.3,430.3,0.2567],[502.7,430.5,0.2568],[500,430.8,0.2568],[497.4,431,0.2569],[494.9,431.2,0.2569],[492.4,431.3,0.2568],[490,431.3,0.2566],[487.5,431.3,0.2564],[485.1,431.3,0.2562],[482.5,431.4,0.2561],[480,431.5,0.2561],[477.5,431.8,0.2561],[474.9,432,0.2562],[472.4,432.2,0.2563],[469.9,432.5,0.2564],[467.4,432.8,0.2565],[464.9,433.2,0.2566],[462.5,433.6,0.2568],[460.3,434.1,0.2572],[458.1,434.7,0.2576],[456,435.2,0.258],[453.8,435.6,0.2584],[451.6,435.9,0.2586],[449.1,435.9,0.2586],[446.4,435.8,0.2586],[443.7,435.6,0.2584],[440.9,435.4,0.2584],[438.1,435.3,0.2583],[435.6,435.4,0.2585],[433.3,435.7,0.2588],[431.4,436.3,0.2592],[429.5,436.9,0.2597],[427.7,437.6,0.2602],[425.9,438.2,0.2606],[423.7,438.6,0.2609],[421.3,439,0.2612],[418.8,439.3,0.2614],[416.3,439.7,0.2616],[413.7,440.1,0.2618],[411.4,440.7,0.2621],[409.3,441.4,0.2625],[407.1,442,0.2628],[404.9,442.7,0.2632],[402.7,443.4,0.2636],[400.6,444.2,0.264],[398.8,445.1,0.2645],[397.3,446.1,0.265],[396,447.2,0.2656],[394.8,448.2,0.2662],[393.7,449.3,0.2668],[392.6,450.3,0.2674],[391.6,451.4,0.268],[390.5,452.4,0.2686],[389.9,453.4,0.2692],[389.4,454.5,0.2699],[389.1,455.6,0.2706],[388.7,456.5,0.2712],[388,457.4,0.2718],[386.8,458.2,0.2724],[385.2,459,0.2729],[383.2,459.6,0.2734],[381.1,460.3,0.2738],[379,460.9,0.2743],[377.2,461.6,0.2749],[375.9,462.4,0.2755],[375.3,463.2,0.2761],[375.2,464.2,0.2768],[375.2,465.1,0.2774],[375.1,466,0.2781],[374.6,466.9,0.2787],[373.3,467.8,0.2794]]],"pala":[561.1345646437994,448.7424351496432,0.2704485488126649]},"municipio":{"hor":260,"piso":510},"oficina":{"piso":400,"pantalla":[640,110,230,130]},"predio":{"hor":250,"piso":500},"prensa":{},"pueblo":{"hor":250,"piso":510},"rio":{"HR":215},"sala":{"piso":395,"pantalla":[640,92,250,140],"ventana":[40,70,330,250]},"tribunal":{"piso":410},"vabc":{"piso":330},"vbiopork":{"hor":210},"vcaleta":{"hor":205,"mar":[205,360]},"vcallejon":{"piso":420,"hor":210},"vcasa":{"piso":400,"estufa":[150,300],"cuenco":[690,512],"cama":[820,500],"ventana":[540,70,260,200],"sofa":[300,330]},"vciudad":{},"vconsulta":{"piso":392,"mesa":[560,330,300],"ventana":[60,70,250,190]},"vescuela":{"hor":210},"vestero":{"hor":226},"vhosp":{"piso":420,"jaula":[290,250,172,142]},"vhospital":{"piso":400,"monitor":[620,110,130,84]},"vhumedal":{"hor":240},"vjardin":{"hor":200},"vlaguna":{"hor":236,"cubeta":[480,390,420,96]},"vmahxn":{"laguna":[460,260,45,25]},"vmalto":{},"vmbahia":{},"vpabellon":{"piso":405,"mesa":[480,330,300],"monitor":[700,110,150,92]},"vplantel":{"hor":226},"vplaya":{"hor":210,"mar":[210,330]},"vporcino":{"hor":180,"piso":330},"vradio":{"piso":420},"vsalmonera":{"hor":200,"mar":[200,330]},"vtraspatio":{"hor":220},"vurgencia":{"piso":398,"mesa":[500,332,320],"monitor":[680,120,150,92]},"vvertedero":{"hor":220},"zoo":{"hor":240,"piso":510}};
/* VIBRA · muestra del estilo realista: río Mapocho, rajo con camiones y punto de prensa.
   El fondo quieto viene de las placas pintadas de antemano; aquí se anima lo que se mueve. */
const RE_MUESTRA=(()=>{const R=RE,{W,H,lg,rg,blob,blobE,elipse,persona,sh,mix,rgba,h01,poly,rr,cl}=R;
const META=(typeof RE_META!=='undefined')?RE_META:{};
/* ---------------- 1. Río Mapocho con la cordillera nevada ---------------- */
const HR=215;const cauce=i=>[HR+150+Math.sin(i/130)*9-i*.025,HR+238+Math.sin(i/95+1)*7+i*.035];
/* lo que el agua refleja: cielo y montañas */
const reflejo=()=>R.placa('rio')?R.capa('rio_ref',W,H,(x)=>{R.dib(x,R.cieloFondo(HR,'dia',760,70));x.drawImage(R.placa('rio'),0,0,W,H);}):null;
function rio(ctx,T,o){o=o||{};R.cielo(ctx,HR,'dia',T,{solX:760,solY:70,nubes:.8});R.dibPlaca(ctx,'rio');
 for(let k=0;k<5;k++)blobE(ctx,((k*260+T*6)%(W+400))-200,HR+36,280,20,'#e2e8ee',.22);
 const k=cl((T-2)/9,0,1);ctx.save();ctx.beginPath();ctx.moveTo(0,cauce(0)[0]);for(let i=0;i<=W;i+=8)ctx.lineTo(i,cauce(i)[0]);for(let i=W;i>=0;i-=8)ctx.lineTo(i,cauce(i)[1]);ctx.closePath();ctx.clip();
 R.agua(ctx,reflejo(),HR+120,HR+268,T,{c1:mix('#6f9ab4','#8a6a3a',k),c2:mix('#2c4c60','#4a3a22',k),tinte1:.3+k*.35,tinte2:.62+k*.15,vel:70,brillo:620,amp:2.5,reflejo:y=>HR-6-(y-(HR+130))*.55});
 /* el agua turbia entra por la izquierda y avanza río abajo */
 const fx=-300+k*(W+600);ctx.fillStyle=lg(ctx,fx-420,0,fx,0,[[0,'rgba(128,88,38,.5)'],[.75,'rgba(140,98,42,.3)'],[1,'rgba(140,98,42,0)']]);ctx.fillRect(0,HR+120,Math.max(0,fx),170);
 for(let s=0;s<30;s++){const sx=((h01(s*5)*W+T*70)%W),sy=cauce(sx)[0]+8+h01(s*9)*74;if(sx<fx)blobE(ctx,sx,sy,34,6,'#a87a3a',.22);}
 ctx.restore();
 /* espuma en las orillas y piedras que asoman */
 for(let i=0;i<W;i+=5){const [a,b]=cauce(i);const f=.5+.5*Math.sin(T*3+i*.2);blobE(ctx,i,a+2,9,2,'#f4f0e8',.32*f);blobE(ctx,i,b-2,9,2.4,'#f4f0e8',.3*f);}
 /* pastos del borde que se mecen con el viento */
 for(let q=0;q<180;q++){const bx=h01(q*19)*W,by=cauce(bx)[1]+16+h01(q*3)*44,hh=20+h01(q*7)*46;const ws=Math.sin(T*1.6+bx/70)*6+Math.sin(T*3.1+q)*1.5;
  ctx.strokeStyle=['#8c8a4c','#a8a060','#6e7838','#b4a86a','#7a6a3a'][q%5];ctx.lineWidth=1.2+h01(q)*1.2;ctx.beginPath();ctx.moveTo(bx,by);ctx.quadraticCurveTo(bx+ws*.4,by-hh*.6,bx+ws,by-hh);ctx.stroke();}
 sauce(ctx,80,HR+138,T,.95,1);sauce(ctx,900,HR+126,T,.72,2);
 /* técnica y técnico que toman una muestra en la orilla */
 if(!o.sinGente){ const fr=mix('#a8d0e0','#9a7434',k);
 persona(ctx,{piel:'#d7a882',pelo:'#3a2618',peinado:'coleta',ropa:'#2c4a6e',pant:'#38383e',chaleco:'#d6f43a',jockey:'#1d3a5a',frasco:fr},560,HR+306,156,{T,brazoD:'muestra',fase:1});
 persona(ctx,{piel:'#b7825c',pelo:'#1e1612',ropa:'#3d5a3a',pant:'#2a2a2e',chaleco:'#ff8a1e',casco:'#f4f4f0',lentes:true},648,HR+312,164,{T,brazoD:'frente',brazoI:'frente',fase:2,mira:-.04,habla:(T%6)<3});
 maletin(ctx,606,HR+312);}
 for(let g=0;g<2;g++){const gx=((T*36+g*300)%(W+300))-150,gy=104+g*30+Math.sin(T*1.1+g)*6;garzaVuela(ctx,gx,gy,T*5.5+g*2,.95-g*.25);}
 R.acabado(ctx,{luz:'#fff0d0',vin:.4});}
function maletin(ctx,x,y){R.sombraPiso(ctx,x,y,22,.5);ctx.fillStyle=lg(ctx,0,y-24,0,y,[[0,'#ececE4'],[1,'#a8a8a0']]);rr(ctx,x-18,y-22,36,22,3);ctx.fill();ctx.fillStyle='#2a6a9a';ctx.fillRect(x-18,y-14,36,3);ctx.fillStyle='#3a3a3a';ctx.fillRect(x-6,y-26,12,4);}
/* árbol de copa ancha: racimos de hojas con luz arriba a la derecha; la copa se mece */
const ARBOL={};
function arbolSprite(seed){return R.capa('arbol'+seed,260,300,(x)=>{const G=['#2a3c18','#3a5222','#4c6a2c','#62843a','#7ea04c','#9cb866'];
 x.fillStyle=lg(x,118,0,142,0,[[0,'#22180f'],[.6,'#5a4632'],[1,'#20160e']]);x.beginPath();x.moveTo(116,300);x.bezierCurveTo(124,240,112,200,124,150);x.lineTo(138,150);x.bezierCurveTo(146,210,136,250,144,300);x.closePath();x.fill();
 for(let k=0;k<6;k++){const a=-Math.PI/2+(k/5-.5)*2.2;x.strokeStyle='#33271a';x.lineWidth=6-k%3;x.beginPath();x.moveTo(130,170);x.quadraticCurveTo(130+Math.cos(a)*40,150+Math.sin(a)*30,130+Math.cos(a)*90,120+Math.sin(a)*40);x.stroke();}
 const r=R.rnd(seed*13+5);const cl2=[];for(let k=0;k<70;k++){const a=r()*Math.PI*2,d=Math.sqrt(r());cl2.push([130+Math.cos(a)*d*110,110+Math.sin(a)*d*80,16+r()*18]);}
 cl2.sort((p,q)=>p[1]-q[1]);
 for(const [cx,cy,cr] of cl2){blob(x,cx+4,cy+8,cr*1.1,'#1c2810',.55);}
 for(const [cx,cy,cr] of cl2){const luz=cl(.5+(cx-130)/220-(cy-110)/160+r()*.25,0,.999);
  for(let j=0;j<14;j++){const lx=cx+(r()-.5)*cr*1.4,ly=cy+(r()-.5)*cr*1.1;const ll=cl(luz+(130-ly+cy-110)/300+(r()-.5)*.3,0,.999);x.fillStyle=G[Math.floor(ll*G.length)];x.beginPath();x.ellipse(lx,ly,3+r()*4,2+r()*3,r()*3,0,Math.PI*2);x.fill();}}});}
function sauce(ctx,x,y,T,s,seed){const sp=arbolSprite(seed||1);ctx.save();ctx.translate(x,y);ctx.scale(s,s);R.sombraPiso(ctx,0,0,100,.5);
 /* tronco quieto y copa que se mece: dos tramos del mismo dibujo */
 ctx.drawImage(sp,0,170,260,130,-130,-130,260,130);ctx.translate(0,-130);ctx.rotate(Math.sin(T*1.1+x)*.012);ctx.drawImage(sp,0,0,260,172,-130,-172+2,260,172);ctx.restore();}
function garzaVuela(ctx,x,y,f,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);const a=Math.sin(f);
 ctx.fillStyle='#e6e8e2';ctx.beginPath();ctx.moveTo(-2,-2);ctx.quadraticCurveTo(4,-26*a-2,16,-34*a-4);ctx.lineTo(12,-1);ctx.closePath();ctx.fill();
 ctx.fillStyle=lg(ctx,0,-6,0,6,[[0,'#ffffff'],[1,'#c8ccc4']]);ctx.beginPath();ctx.ellipse(0,0,17,5,0,0,Math.PI*2);ctx.fill();
 ctx.beginPath();ctx.moveTo(14,-2);ctx.quadraticCurveTo(22,-9,27,-5);ctx.lineTo(37,-4);ctx.lineTo(27,-2);ctx.quadraticCurveTo(20,-4,14,2);ctx.fill();
 ctx.strokeStyle='#2a2a22';ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(-15,1);ctx.lineTo(-32,3);ctx.stroke();
 ctx.fillStyle='#f6f6f2';ctx.beginPath();ctx.moveTo(-4,-1);ctx.quadraticCurveTo(-2,-22*a,10,-28*a-2);ctx.lineTo(9,-1);ctx.closePath();ctx.fill();ctx.restore();}
/* ---------------- 2. Rajo abierto con camiones ---------------- */
function enCamino(pts,u){const n=pts.length-1,f=u*n,i=Math.min(n-1,Math.floor(f)),t=f-i;const a=pts[i],b=pts[i+1];return {x:a[0]+(b[0]-a[0])*t,y:a[1]+(b[1]-a[1])*t,s:a[2]+(b[2]-a[2])*t,dx:b[0]-a[0]};}
function mina(ctx,T,activo){R.cielo(ctx,90,'dia',T,{solX:200,solY:40,nubes:.5,semilla:3});R.dibPlaca(ctx,'mina');const M=META.mina||{bermas:[],pala:[560,450,.27]};
 /* brillo de la laguna del fondo */
 for(let k=0;k<14;k++){const a=Math.max(0,Math.sin(T*3+k*2));blobE(ctx,452+h01(k*7)*56,488+h01(k)*8,5,1,'#ffffff',a*.8);}
 const lista=[];if(activo&&M.bermas.length){for(let c=0;c<6;c++){const pts=M.bermas[c%3];const dir=c%2?1:-1;const u=((T*.018*dir+c*.29)%1+1)%1;const p=enCamino(pts,u);lista.push({...p,flip:(p.dx*dir)<0,carga:dir<0,c});}}
 else if(M.bermas.length){[[0,.3],[1,.7]].forEach(([b,u],c)=>{const p=enCamino(M.bermas[b],u);lista.push({...p,flip:c===1,carga:false,c});});}
 lista.sort((a,b)=>a.s-b.s).forEach(q=>{const z=q.s*.62;if(activo)R.polvo(ctx,q.x+(q.flip?60:-60)*z,q.y-10*z,T+q.c,6,'#c8b496',q.flip?1:-1);R.camion(ctx,q.x,q.y,z,T,{flip:q.flip,carga:q.carga,giro:activo?T*2.4*(q.flip?-1:1):0});});
 const [px,py,ps]=M.pala;pala(ctx,px,py,ps*.9,T,activo);if(activo)R.polvo(ctx,px+40,py-20,T*.7,5,'#c8b496',1);
 if(activo)for(let k=0;k<6;k++)blobE(ctx,((k*190+T*12)%(W+300))-150,300+k*16,200,44,'#cdbd9f',.12);
 R.acabado(ctx,{luz:'#fff4dc',vin:.42});}
function pala(ctx,x,y,s,T,activo){ctx.save();ctx.translate(x,y);ctx.scale(s,s);R.sombraPiso(ctx,0,0,120,.55);
 ctx.fillStyle='#24201c';rr(ctx,-100,-34,200,34,12);ctx.fill();for(let k=0;k<10;k++){ctx.fillStyle='#3a3430';ctx.fillRect(-94+k*20,-30,10,26);}
 ctx.fillStyle=lg(ctx,0,-140,0,-34,[[0,'#f4ecd8'],[1,'#a49c8a']]);ctx.fillRect(-76,-130,140,96);ctx.fillStyle='#c4401e';ctx.fillRect(-76,-70,140,12);ctx.fillStyle='#2a3a4a';ctx.fillRect(30,-120,26,18);
 const a=activo?Math.sin(T*.7)*.28:0;ctx.save();ctx.translate(40,-110);ctx.rotate(-.75+a);ctx.fillStyle=lg(ctx,0,-8,0,8,[[0,'#ece4d0'],[1,'#a8a090']]);ctx.fillRect(0,-7,220,14);
 ctx.strokeStyle='#4a4a4a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,-7);ctx.lineTo(220,-7);ctx.stroke();ctx.translate(220,0);ctx.rotate(1.5-a*1.6);ctx.fillStyle='#8a8070';ctx.fillRect(0,-6,100,12);ctx.fillStyle=lg(ctx,80,-30,130,20,[[0,'#5a5246'],[1,'#2a2620']]);rr(ctx,80,-30,56,52,6);ctx.fill();ctx.restore();ctx.restore();}
/* ---------------- 3. Punto de prensa con banderas ---------------- */
function prensa(ctx,T,o){o=o||{};R.dibPlaca(ctx,'prensa');
 ctx.globalCompositeOperation='screen';blobE(ctx,480,250,320,270,'#ffe8c8',.32);ctx.globalCompositeOperation='source-over';
 R.bandera(ctx,140,64,124,T,{mastil:300});R.bandera(ctx,716,64,124,T+1.3,{mastil:300});
 const hab=(T%7)<5;persona(ctx,o.p||{piel:'#d8aa86',pelo:'#bdb5a8',peinado:'corto',ropa:'#f0f0ec',chaqueta:'#262c3e',pant:'#1e222e',corbata:'#7a1e2a',lentes:true},480,380,250,{T,habla:hab,brazoD:hab?'gesto':'abajo',fase:.5});
 ctx.fillStyle=lg(ctx,400,0,560,0,[[0,'#24180e'],[.45,'#5e4028'],[1,'#1e140c']]);poly(ctx,[[402,300],[558,300],[548,476],[412,476]]);ctx.fill();
 ctx.fillStyle='rgba(255,230,200,.12)';ctx.fillRect(402,300,156,5);ctx.fillStyle='#f3f3ef';rr(ctx,452,332,56,38,3);ctx.fill();ctx.fillStyle='#0039a6';ctx.fillRect(452,332,19,19);ctx.fillStyle='#d52b1e';ctx.fillRect(452,351,56,19);
 ['#c8302a','#2a6a9a','#e8c42a','#2f7a4a','#e9e9e9','#6a2a8a'].forEach((c,i)=>{const mx=428+i*21,my=282+Math.abs(i-2.5)*4;ctx.strokeStyle='#141418';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(mx,my);ctx.lineTo(480+(i-2.5)*6,304);ctx.stroke();
  ctx.fillStyle=lg(ctx,mx-7,0,mx+7,0,[[0,sh(c,-.35)],[.5,c],[1,sh(c,-.45)]]);rr(ctx,mx-7,my-16,14,18,4);ctx.fill();ctx.fillStyle=lg(ctx,mx-5,0,mx+5,0,[[0,'#111111'],[.5,'#3a3a3a'],[1,'#111111']]);rr(ctx,mx-5,my-32,10,17,5);ctx.fill();});
 const pub=[{ropa:'#5a5f6e',pelo:'#1f1a17'},{ropa:'#7a4fa0',pelo:'#5a3b26'},{ropa:'#2f5f3a',pelo:'#2a1c14'},{ropa:'#8a3a2a',pelo:'#a2622e'},{ropa:'#3a3f48',pelo:'#222222'},{ropa:'#4a6a9a',pelo:'#cfc8bd'}];
 for(let q=0;q<7;q++){const x=60+q*140,y=548+(q%2)*14;R.espalda(ctx,pub[q%6],x,y,1.15);
  if(q%2===0)camaraTV(ctx,x+26,y-160,T,q);else{const fl=((Math.floor(T*6)+q*7)%17)===0;ctx.fillStyle='#141418';rr(ctx,x-24,y-170,46,30,4);ctx.fill();elipse(ctx,x,y-155,10,10,'#2a3a4a');elipse(ctx,x+3,y-158,3,3,'rgba(255,255,255,.4)');if(fl){R.blob(ctx,x,y-160,260,'#ffffff',.6);}}}
 ctx.fillStyle=lg(ctx,0,430,0,H,[[0,'rgba(8,10,16,0)'],[1,'rgba(8,10,16,.55)']]);ctx.fillRect(0,430,W,110);
 R.acabado(ctx,{vin:.5,grano:.12});}
function camaraTV(ctx,x,y,T,q){ctx.fillStyle=lg(ctx,0,y-26,0,y+22,[[0,'#2a2a30'],[1,'#101014']]);rr(ctx,x-42,y-24,84,44,6);ctx.fill();ctx.fillStyle='#202026';rr(ctx,x+32,y-15,26,28,4);ctx.fill();elipse(ctx,x+58,y,11,13,'#0e0e12');elipse(ctx,x+58,y,6.5,8,'#2a4a6a');elipse(ctx,x+60,y-3,2,2,'rgba(255,255,255,.5)');
 R.texto(ctx,['CANAL 1','NOTICIAS','24 HORAS','TV'][q%4],x-8,y-6,10,'#f0f0f0',700);if(Math.floor(T*1.5+q)%2===0){elipse(ctx,x-32,y+10,3,3,'#ff3030');R.blob(ctx,x-32,y+10,12,'#ff3030',.6);}}
return {rio,mina:(c,T)=>mina(c,T,true),minaParada:(c,T)=>mina(c,T,false),prensa};})();
if(typeof module!=='undefined')module.exports=RE_MUESTRA;

/* VIBRA · muestra con fotos reales de fondo (licencia libre) y animación dibujada encima.
   Fotos: placas 'f_mapocho', 'f_losbronces', 'f_moneda' (RE.PLACAS). Créditos en CREDITOS. */
const RE_FOTOS=(()=>{const R=RE,{W,H,lg,rg,blob,blobE,elipse,persona,sh,mix,rgba,h01,poly,rr,cl}=R;
const CREDITOS={
 f_mapocho:'Río Mapocho con descoloración verde (24-12-2026). Foto: Gatotienesueño, Wikimedia Commons, CC BY-SA 4.0. Recortada.',
 f_losbronces:'Campamento minero en Los Bronces. Foto: ErwinWoenckhaus, Wikimedia Commons, CC BY-SA 3.0. Recortada.',
 f_moneda:'Patio de los Naranjos, Palacio de La Moneda (08-07-2026). Foto: Carlos Figueroa Rojas, Wikimedia Commons, CC BY-SA 4.0. Recortada.'};
/* foto de fondo con un acercamiento lento (efecto documental) */
function foto(ctx,n,T,o){o=o||{};const p=R.placa(n);if(!p){ctx.fillStyle='#222';ctx.fillRect(0,0,W,H);return 1;}
 const z=1+(o.zoom==null?.035:o.zoom)*(.5-.5*Math.cos(Math.min(1,T/(o.dur||24))*Math.PI));const cx=o.cx==null?W/2:o.cx,cy=o.cy==null?H/2:o.cy;
 ctx.save();ctx.translate(cx,cy);ctx.scale(z,z);ctx.translate(-cx,-cy);ctx.drawImage(p,0,0,W,H);return z;}
function finFoto(ctx){ctx.restore();}
/* recorte con forma de polígono */
function enMascara(ctx,pts,fn){ctx.save();poly(ctx,pts);ctx.clip();fn();ctx.restore();}
/* ---------------- Río Mapocho (foto real del 24-12-2026) ---------------- */
const RIO=[[640,320],[776,318],[792,362],[804,420],[822,480],[842,540],[0,540],[0,530],[60,522],[160,488],[300,440],[420,398],[560,350]];
const borde=t=>{/* punto de la orilla izquierda, t de 0 (lejos) a 1 (cerca) */const L=[[640,322],[560,350],[420,398],[300,440],[160,488],[60,522],[0,536]];const f=t*(L.length-1),i=Math.min(L.length-2,Math.floor(f)),k=f-i;return [L[i][0]+(L[i+1][0]-L[i][0])*k,L[i][1]+(L[i+1][1]-L[i][1])*k];};
const bordeD=t=>{const L=[[776,318],[792,362],[804,420],[822,480],[842,540]];const f=t*(L.length-1),i=Math.min(L.length-2,Math.floor(f)),k=f-i;return [L[i][0]+(L[i+1][0]-L[i][0])*k,L[i][1]+(L[i+1][1]-L[i][1])*k];};
function rio(ctx,T,o){o=o||{};foto(ctx,'f_mapocho',T,{cx:700,cy:360});
 /* el agua corre hacia quien mira: espuma y brillos que bajan con la corriente */
 enMascara(ctx,RIO,()=>{const n=170;for(let k=0;k<n;k++){const t=((h01(k*7)+T*(.05+h01(k)*.03))%1);const tt=t*t;const a=borde(tt),b=bordeD(tt);const u=.08+h01(k*13)*.84;
   const x=a[0]+(b[0]-a[0])*u,y=a[1]+(b[1]-a[1])*u+Math.sin(T*3+k)*1.5;const s=.25+tt*1.8;const al=(.22+.3*h01(k*3))*Math.min(1,t*6)*(1-Math.max(0,t-.92)/.08);
   ctx.strokeStyle='rgba(250,248,240,'+al+')';ctx.lineWidth=.7*s+.3;ctx.beginPath();ctx.moveTo(x-9*s,y);ctx.quadraticCurveTo(x,y-2*s,x+9*s,y+.5*s);ctx.stroke();}
  /* destellos del agua y un leve tono verde que va y viene, como la «traza verde» de la foto */
  const g=.10+.06*Math.sin(T*.6);ctx.fillStyle='rgba(110,150,90,'+g+')';ctx.fillRect(0,300,W,240);
  for(let k=0;k<50;k++){const t=h01(k*5),a=borde(t),b=bordeD(t),u=h01(k*11);const x=a[0]+(b[0]-a[0])*u,y=a[1]+(b[1]-a[1])*u;const v=Math.max(0,Math.sin(T*4+k*1.9));blobE(ctx,x,y,3+t*6,1+t,'#ffffff',v*.5);}});
 /* gente que pasea por el parque, detrás de la reja */
 for(let q=0;q<4;q++){const per=30+q*7,ph=((T+q*9)%per)/per;const dir=q%2?-1:1;const x=dir>0?-20+ph*560:540-ph*560;const y=338+q*2;
  persona(ctx,[{ropa:'#c04a3a',pelo:'#2a1c14'},{ropa:'#3a5a8a',pelo:'#1e1612',peinado:'largo'},{ropa:'#e8e4da',pelo:'#5a3b26'},{ropa:'#2f5f3a',pelo:'#141010'}][q],x,y,22,{T,walk:T*7+q,flip:dir<0,fase:q});}
 /* dos técnicos toman una muestra en la orilla de arena */
 if(!o.sinGente){ persona(ctx,{piel:'#d7a882',pelo:'#3a2618',peinado:'coleta',ropa:'#2c4a6e',pant:'#38383e',chaleco:'#d6f43a',jockey:'#1d3a5a',frasco:'#8a9a6a'},846,488,80,{T,brazoD:'muestra',fase:1});
 persona(ctx,{piel:'#b7825c',pelo:'#1e1612',ropa:'#3d5a3a',pant:'#2a2a2e',chaleco:'#ff8a1e',casco:'#f4f4f0',lentes:true},884,494,86,{T,brazoD:'frente',brazoI:'frente',fase:2,habla:(T%6)<3});}
 /* aves sobre el río */
 for(let g=0;g<3;g++){const gx=((T*30+g*330)%(W+300))-150,gy=150+g*24+Math.sin(T*1.1+g)*5;ave(ctx,gx,gy,T*7+g*2,.5-g*.1);}
 finFoto(ctx);R.acabado(ctx,{vin:.35,grano:.07});}
function ave(ctx,x,y,f,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);const a=Math.sin(f);ctx.strokeStyle='#2a2a2a';ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(-14,-a*8);ctx.quadraticCurveTo(-6,-2-a*4,0,0);ctx.quadraticCurveTo(6,-2-a*4,14,-a*8);ctx.stroke();ctx.restore();}
/* ---------------- Los Bronces (foto real del campamento) ---------------- */
const CAMINO=t=>{const P=[[868,348],[820,382],[760,420],[680,470],[580,540]];const f=t*(P.length-1),i=Math.min(P.length-2,Math.floor(f)),k=f-i;return [P[i][0]+(P[i+1][0]-P[i][0])*k,P[i][1]+(P[i+1][1]-P[i][1])*k];};
function bronces(ctx,T){foto(ctx,'f_losbronces',T,{cx:600,cy:300,zoom:.04});
 /* nubes que pasan por el valle y nieve que el viento levanta de las cumbres */
 for(let k=0;k<6;k++){const x=((k*230+T*9)%(W+500))-250,y=170+(k%3)*26;blobE(ctx,x,y,200,46,'#f4f8fc',.22);}
 for(let k=0;k<5;k++){const ph=((T*.18+k/5)%1);const x=40+k*90+ph*260,y=40+k*22-ph*40;blobE(ctx,x,y,60+ph*140,22+ph*40,'#ffffff',.32*(1-ph));}
 /* vehículos del campamento que bajan por el camino hacia la cámara */
 for(let c=0;c<2;c++){const t=((T*.06+c*.5)%1);const [x,y]=CAMINO(t);const s=.1+t*.5;const col=c?'#f4f4f0':'#e2a21b';
  R.polvo(ctx,x,y-4*s,T+c,4,'#c8b496',0);(R.material?R.material(ctx,x-60*s,y-130*s,120*s,136*s,cc=>vehiculoFrente(cc,x,y,s,col,T,c===0),{tex:'metal',textura:.08,sombra:.38,brillo:.2,ocl:.12,pie:[x,y],proyecta:.18,suaveSombra:3}):vehiculoFrente(ctx,x,y,s,col,T,c===0));}
 /* un trabajador camina por la pasarela */
 const tw=((T*.035)%1);persona(ctx,{piel:'#c99a6e',pelo:'#2a1c14',ropa:'#2b3a52',pant:'#2a2a30',chaleco:'#ff8a1e',casco:'#f4f4f0'},905+tw*20,430+tw*110,40+tw*90,{T,walk:T*6});
 /* copos de nieve que vuelan con el viento */
 for(let k=0;k<160;k++){const z=h01(k*3);const x=((h01(k*7)*W+T*(60+z*160))%(W+40))-20,y=((h01(k*11)*H+T*(14+z*30)+Math.sin(T*2+k)*6)%H);ctx.fillStyle='rgba(255,255,255,'+(.35+z*.5)+')';ctx.beginPath();ctx.arc(x,y,.6+z*1.8,0,Math.PI*2);ctx.fill();}
 finFoto(ctx);R.acabado(ctx,{vin:.32,grano:.06});}
/* camioneta o camión visto de frente */
function vehiculoFrente(ctx,x,y,s,col,T,carga){ctx.save();ctx.translate(x,y);ctx.scale(s,s);R.sombraPiso(ctx,0,0,64,.55);
 ctx.fillStyle='#1a1816';rr(ctx,-50,-22,22,24,5);ctx.fill();rr(ctx,28,-22,22,24,5);ctx.fill();
 ctx.fillStyle=lg(ctx,-52,0,52,0,[[0,sh(col,-.35)],[.5,col],[1,sh(col,-.4)]]);rr(ctx,-52,-74,104,58,8);ctx.fill();
 ctx.fillStyle=lg(ctx,0,-110,0,-74,[[0,'#2a3a4a'],[1,'#7a98b0']]);poly(ctx,[[-40,-74],[40,-74],[34,-108],[-34,-108]]);ctx.fill();
 ctx.fillStyle=sh(col,-.15);poly(ctx,[[-44,-74],[-36,-112],[36,-112],[44,-74],[40,-74],[34,-108],[-34,-108],[-40,-74]]);ctx.fill();
 ctx.fillStyle='#202022';ctx.fillRect(-30,-46,60,16);for(let k=0;k<5;k++){ctx.fillStyle='#3a3a3c';ctx.fillRect(-28+k*12,-44,8,12);}
 elipse(ctx,-38,-52,7,5,'#fff6d0');elipse(ctx,38,-52,7,5,'#fff6d0');blob(ctx,-38,-52,30,'#fff2c0',.55);blob(ctx,38,-52,30,'#fff2c0',.55);
 if(Math.floor(T*3)%2===0){elipse(ctx,0,-116,6,4,'#ff9a1e');blob(ctx,0,-116,24,'#ffa030',.7);}else elipse(ctx,0,-116,6,4,'#a0601e');
 ctx.fillStyle='#e8e8e0';ctx.fillRect(-12,-28,24,8);ctx.restore();}
/* ---------------- Punto de prensa en La Moneda (foto real del patio) ---------------- */
function prensa(ctx,T,o){o=o||{};const hay=!!R.placa('f_moneda');foto(ctx,hay?'f_moneda':'prensa',T,{zoom:.02});
 R.bandera(ctx,34,258,96,T,{mastil:300,viento:.8});R.bandera(ctx,700,150,92,T+1.3,{mastil:300,viento:.8});
 const hab=(T%7)<5;persona(ctx,o.p||{piel:'#d8aa86',pelo:'#bdb5a8',peinado:'corto',ropa:'#f0f0ec',chaqueta:'#262c3e',pant:'#1e222e',corbata:'#7a1e2a',lentes:true},480,560,330,{T,habla:hab,brazoD:hab?'gesto':'abajo',fase:.5});
 ctx.fillStyle=lg(ctx,400,0,560,0,[[0,'#24180e'],[.45,'#5e4028'],[1,'#1e140c']]);poly(ctx,[[404,392],[556,392],[546,540],[414,540]]);ctx.fill();ctx.fillStyle='rgba(255,230,200,.15)';ctx.fillRect(404,392,152,5);
 ctx.fillStyle='#f3f3ef';rr(ctx,452,420,56,38,3);ctx.fill();ctx.fillStyle='#0039a6';ctx.fillRect(452,420,19,19);ctx.fillStyle='#d52b1e';ctx.fillRect(452,439,56,19);
 ['#c8302a','#2a6a9a','#e8c42a','#2f7a4a','#e9e9e9','#6a2a8a'].forEach((c,i)=>{const mx=428+i*21,my=376+Math.abs(i-2.5)*4;ctx.strokeStyle='#141418';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(mx,my);ctx.lineTo(480+(i-2.5)*6,396);ctx.stroke();
  ctx.fillStyle=lg(ctx,mx-7,0,mx+7,0,[[0,sh(c,-.35)],[.5,c],[1,sh(c,-.45)]]);rr(ctx,mx-7,my-16,14,18,4);ctx.fill();ctx.fillStyle='#1a1a1a';rr(ctx,mx-5,my-32,10,17,5);ctx.fill();});
 const pub=[{ropa:'#5a5f6e',pelo:'#1f1a17'},{ropa:'#7a4fa0',pelo:'#5a3b26'},{ropa:'#2f5f3a',pelo:'#2a1c14'},{ropa:'#8a3a2a',pelo:'#a2622e'},{ropa:'#3a3f48',pelo:'#222222'},{ropa:'#4a6a9a',pelo:'#cfc8bd'}];
 [[70,0],[200,1],[320,2],[640,3],[760,4],[890,5]].forEach(([x,q])=>{const y=574+(q%2)*10;R.espalda(ctx,pub[q],x,y,1.05);
  if(q%2===0){ctx.fillStyle='#16161a';rr(ctx,x-14,y-170,70,38,5);ctx.fill();elipse(ctx,x+58,y-151,9,11,'#0e0e12');elipse(ctx,x+58,y-151,5,7,'#2a4a6a');if(Math.floor(T*1.5+q)%2===0)elipse(ctx,x-8,y-140,2.5,2.5,'#ff3030');}
  else{const fl=((Math.floor(T*6)+q*7)%17)===0;ctx.fillStyle='#141418';rr(ctx,x-22,y-170,42,28,4);ctx.fill();elipse(ctx,x,y-156,9,9,'#2a3a4a');if(fl)blob(ctx,x,y-160,240,'#ffffff',.6);}});
 finFoto(ctx);R.acabado(ctx,{vin:.42,grano:.07});}
return {rio,bronces,prensa,CREDITOS};})();
if(typeof module!=='undefined')module.exports=RE_FOTOS;

/* VIBRA · estilo realista del juego Anglo American 2026-2027.
   Mismas escenas que el pixel art (mismos nombres), dibujadas con fotos libres, imágenes satelitales,
   lugares pintados y personas con proporción real. RE_JUEGO.escena(kind) y RE_JUEGO.lugar(place,w,st) devuelven
   una función (ctx,T) o null si no hay versión realista (entonces el juego usa el pixel art). */
const RE_JUEGO=(()=>{
const AR0=()=>(typeof window!=='undefined'&&window.__ARTE)||{RETRATOS:typeof RETRATOS!=='undefined'?RETRATOS:null,EDPJ:typeof EDPJ!=='undefined'?EDPJ:null};const R=RE,{W,H,lg,rg,blob,blobE,elipse,sh,mix,rgba,h01,poly,rr,cl}=R;const M=RE_MUESTRA,F=RE_FOTOS;
const META=(typeof RE_META!=='undefined')?RE_META:{};const PI=Math.PI;
const ease=t=>t<0?0:t>1?1:t*t*(3-2*t);

/* ================= personas ================= */
let TU={piel:'#d6a47c',pelo:'#2d2018',ropa:'#3a5f8a',peinado:'corto',credencial:true};
function setTu(pj){try{const n=(AR0().EDPJ&&AR0().EDPJ.norm)?AR0().EDPJ.norm(pj):(pj||{});let pe=n.peinado||'corto';
 if(pe==='mono'||pe==='trenza'||pe==='trenzalarga'||pe==='coletas')pe='coleta';if(!['corto','largo','coleta','bob','rizos','calvo'].includes(pe))pe='corto';
 const g=n.gorra;TU={piel:n.piel,pelo:n.pelo,ropa:n.ropa,pant:n.pantalon,peinado:pe,credencial:true,lentes:n.lentes==='si',bata:n.delantal==='si',
  barba:n.barba&&n.barba!=='no'&&n.barba!=='bigote',bigote:n.barba==='bigote',jockey:(g&&g!=='no'&&g!=='quirurgico')?(n.gorroC||'#2f6f8f'):null};}catch(e){}}
const GEN={
 presentadora:{piel:'#e0b08a',pelo:'#3a2418',peinado:'bob',ropa:'#f2f0ea',chaqueta:'#8a2a3a',cuerpo:'f'},
 periodista:{piel:'#c99a6e',pelo:'#2a1c14',peinado:'coleta',ropa:'#2c3a52',chaqueta:'#3a4a62',cuerpo:'f',micro:'#c8302a'},
 periodista2:{piel:'#d8aa86',pelo:'#5a3b26',peinado:'corto',ropa:'#dfe6ea',chaqueta:'#4a5a6a',micro:'#2a6a9a',barba:true},
 juez:{piel:'#d8aa86',pelo:'#bdb5a8',peinado:'corto',ropa:'#e8e8e4',chaqueta:'#141418',corbata:'#2a2a3a',lentes:true,edad:'viejo'},
 abogada:{piel:'#e4b894',pelo:'#2a1c14',peinado:'coleta',ropa:'#f0f0ec',chaqueta:'#2a2e3a',cuerpo:'f'},
 abogado:{piel:'#c99a6e',pelo:'#1f1a17',ropa:'#e8eef2',chaqueta:'#1e222e',corbata:'#2a4a7a'},
 ministra:{piel:'#d8a07a',pelo:'#3a2418',peinado:'bob',ropa:'#f0f0ec',chaqueta:'#2a3a5a',cuerpo:'f',credencial:true},
 autoridad:{piel:'#d8aa86',pelo:'#bdb5a8',peinado:'corto',ropa:'#f0f0ec',chaqueta:'#262c3e',pant:'#1e222e',corbata:'#7a1e2a',lentes:true},
 gerente:{piel:'#e0b896',pelo:'#8a8478',ropa:'#e8eef2',chaqueta:'#22262e',corbata:'#3a3a5a',edad:'viejo'},
 gerenta:{piel:'#e4b894',pelo:'#5a3b26',peinado:'largo',ropa:'#f0f0ec',chaqueta:'#3a3e48',cuerpo:'f'},
 minero:{piel:'#b47b56',pelo:'#2a1d16',ropa:'#2b3a52',chaleco:'#ff8a1e',casco:'#f4f4f0',bigote:true},
 minera:{piel:'#c99a6e',pelo:'#2a1c14',peinado:'coleta',ropa:'#2b3a52',chaleco:'#ff8a1e',casco:'#f4f4f0',cuerpo:'f'},
 inspectora:{piel:'#d7a882',pelo:'#3a2618',peinado:'coleta',ropa:'#2c4a6e',chaleco:'#d6f43a',jockey:'#1d3a5a',cuerpo:'f',frasco:'#8a9a6a'},
 inspector:{piel:'#b7825c',pelo:'#1e1612',ropa:'#3d5a3a',chaleco:'#d6f43a',casco:'#f4f4f0',lentes:true},
 cientifica:{piel:'#f1c9a5',pelo:'#8a5a34',peinado:'largo',ropa:'#e9eef2',bata:true,lentes:true,cuerpo:'f',frasco:'#c8a050'},
 cientifico:{piel:'#b7825c',pelo:'#2a1c14',ropa:'#e9eef2',bata:true,barba:true,frasco:'#8ab0c0'},
 detective:{piel:'#bf8862',pelo:'#222222',peinado:'corto',ropa:'#e8e8e4',chaqueta:'#1f2a3a',credencial:true},
 agricultor:{piel:'#b8805a',pelo:'#5a4a3a',ropa:'#6a7a3a',jockey:'#d8c080',barba:true,edad:'viejo'},
 pescador:{piel:'#a8704a',pelo:'#2a2420',ropa:'#2a4a6a',jockey:'#c84a2a',bigote:true},
 vendedora:{piel:'#cf9b74',pelo:'#4a2e1e',peinado:'coleta',ropa:'#c7563a',cuerpo:'f'},
 guardaparque:{piel:'#c78a62',pelo:'#1f1a17',ropa:'#5a6a3a',jockey:'#4a5a2a'},
 cuidadora:{piel:'#d8a07a',pelo:'#3a2418',peinado:'coleta',ropa:'#3a6a3a',cuerpo:'f',jockey:'#2a4a2a'}};
const PIELES=['#f1c9a5','#e0b08a','#d8a07a','#c99a6e','#b7825c','#8d5a3b','#d7a882','#e4b894'];
const PELOS=['#1f1a17','#2a1c14','#3a2618','#5a3b26','#8a5a34','#bdb5a8','#141010','#a2622e'];
const ROPAS=['#c04a3a','#3a5a8a','#e8e4da','#2f5f3a','#7a4fa0','#d8a020','#2a2e38','#8a3a2a','#4a6a9a','#5a5f6e','#e07a8a','#2a7a8a'];
const PEIN=['corto','largo','coleta','bob','rizos','corto','calvo','largo'];
function azar(k){const pe=PEIN[Math.floor(h01(k*13+1)*PEIN.length)];const fem=['largo','coleta','bob'].includes(pe)||(pe==='rizos'&&h01(k*3)>.5);
 return {piel:PIELES[Math.floor(h01(k*7+2)*PIELES.length)],pelo:PELOS[Math.floor(h01(k*11+3)*PELOS.length)],ropa:ROPAS[Math.floor(h01(k*17+4)*ROPAS.length)],
  pant:['#2a2e38','#3a4a6a','#4a3a2a','#2e3442','#5a5a5e'][Math.floor(h01(k*19)*5)],peinado:pe,cuerpo:fem?'f':'m',barba:!fem&&h01(k*29)>.75,lentes:h01(k*31)>.8,edad:h01(k*37)>.85?'viejo':null,
  chaqueta:h01(k*41)>.7?mix(ROPAS[Math.floor(h01(k*43)*ROPAS.length)],'#202020',.5):null};}
function pj(k){if(!k)return null;if(typeof k==='object')return k;if(k==='tu')return TU;if(GEN[k])return GEN[k];
 const RT=AR0().RETRATOS;const r=RT&&RT.PJ&&RT.PJ[k];if(!r)return null;const p=R.desdeRetrato(r);const ex=r.extra||[];
 if(ex.includes('poncho'))p.chaqueta=sh(r.ropa||'#8a5a34',-.12);if(ex.includes('placa'))p.credencial=true;if(ex.includes('blazer'))p.chaqueta=sh(r.ropa||'#333',-.3);
 if(['mono','trenza','coletas','bob','largo'].includes(r.peinado))p.cuerpo='f';if(r.edad==='nino')p.nino=true;return p;}
const existe=k=>!!pj(k);
function fig(ctx,k,x,y,h,o){const p=pj(k);if(!p)return;if(p.nino)h*=.6;R.gente(ctx,p,x,y,h,o||{});}
/* quien habla se mueve: gesto de habla que alterna con pausas; los demás escuchan, asienten o cruzan los brazos */
function vida(T,q,habla,animo){const hab=habla&&((T+q*1.3)%6)<4.2;const g=hab?'habla':(['frente','cruzados','frente','brazos'][Math.floor(R.suave(T,5,q*17)*3.99)]);
 return {T,fase:q*1.7,habla:hab,gesto:animo<35&&!hab?'cruzados':g,serio:animo<35,animo,mira:Math.sin(T*.4+q)*.05};}
function animo(st){if(!st||!st.ind)return 60;const v=Object.values(st.ind).filter(x=>typeof x==='number');return v.length?v.reduce((a,b)=>a+b,0)/v.length:60;}

/* ================= fondos ================= */
/* foto que llena el cuadro (recorta lo que sobra), con un acercamiento lento */
function foto(ctx,n,T,o){o=o||{};const p=R.placa(n);const bh=o.h||H;if(!p){ctx.fillStyle='#1c2026';ctx.fillRect(0,0,W,bh);return false;}
 const iw=p.naturalWidth||p.width,ih=p.naturalHeight||p.height;const sc=Math.max(W/iw,bh/ih);const z=1+(o.zoom==null?.035:o.zoom)*(.5-.5*Math.cos(Math.min(1,T/(o.dur||24))*PI));
 const cx=o.cx==null?W/2:o.cx,cy=o.cy==null?bh/2:o.cy;ctx.save();ctx.beginPath();ctx.rect(0,0,W,bh);ctx.clip();ctx.translate(cx,cy);ctx.scale(z,z);ctx.translate(-cx,-cy);
 const dw=iw*sc,dh=ih*sc;ctx.drawImage(p,(W-dw)/2,(bh-dh)*(o.ay==null?.5:o.ay),dw,dh);ctx.restore();return true;}
const MODO_PLACA={predio:'dia',lecheria:'manana',feria:'dia',golf:'dia',costa:'manana',calle:'dia',municipio:'dia',bocatoma:'dia',pueblo:'dia',zoo:'dia'};
function placa(ctx,T,n,o){o=o||{};const m=META[n]||{};if(m.hor!=null&&MODO_PLACA[n]){R.cielo(ctx,Math.min(H,m.hor+30),o.modo||MODO_PLACA[n],T,{nubes:.7,solX:o.solX||760,solY:o.solY||60,semilla:n.length});}
 if(!R.dibPlaca(ctx,n)){ctx.fillStyle='#22262c';ctx.fillRect(0,0,W,H);}}
function noche(ctx,k){ctx.fillStyle='rgba(6,10,30,'+(k==null?.55:k)+')';ctx.fillRect(0,0,W,H);}
function luzInterior(ctx,T){ctx.globalCompositeOperation='screen';blobE(ctx,480,120,520,260,'#fff2dc',.12+.02*Math.sin(T*.7));ctx.globalCompositeOperation='source-over';}
/* agua que corre en una zona (polígono) */
function corriente(ctx,T,pts,dir,col){ctx.save();poly(ctx,pts);ctx.clip();for(let k=0;k<90;k++){const t=(h01(k*7)+T*(.06+h01(k)*.04))%1;const x=pts[0][0]+(dir[0])*t+h01(k*13)*120-60,y=pts[0][1]+dir[1]*t+h01(k*5)*30-15;
  ctx.strokeStyle=rgba(col||'#f4f0e8',.25*(1-Math.abs(t-.5)*1.6));ctx.lineWidth=1+t*2;ctx.beginPath();ctx.moveTo(x-8-t*10,y);ctx.quadraticCurveTo(x,y-2,x+8+t*10,y+1);ctx.stroke();}ctx.restore();}
function mar(ctx,T,y0,y1){for(let k=0;k<120;k++){const z=h01(k*3),y=y0+(y1-y0)*z*z;const x=((h01(k*7)*W+T*(8+z*20))%(W+60))-30;const len=8+z*60;ctx.strokeStyle=rgba('#e8f0f4',.15+z*.3);ctx.lineWidth=.6+z*1.6;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+len,y+Math.sin(T+k)*.6);ctx.stroke();}
 const ola=(T*.25)%1;ctx.fillStyle=rgba('#ffffff',.5*(1-ola));ctx.fillRect(0,y1-4+ola*8,W,3);}
function aves(ctx,T,n,y,s){for(let g=0;g<n;g++){const gx=((T*(26+g*4)+g*310)%(W+300))-150,gy=y+g*22+Math.sin(T*1.1+g)*6,f=T*7+g*2,a=Math.sin(f),k=(s||.6)-g*.06;
 ctx.save();ctx.translate(gx,gy);ctx.scale(k,k);ctx.strokeStyle='#2a2a2a';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(-16,-a*9);ctx.quadraticCurveTo(-7,-2-a*4,0,0);ctx.quadraticCurveTo(7,-2-a*4,16,-a*9);ctx.stroke();ctx.restore();}}
function nieve(ctx,T,n,v){for(let k=0;k<(n||180);k++){const z=h01(k*3);const x=((h01(k*7)*W+T*(20+z*60)*(v||1))%(W+40))-20,y=((h01(k*11)*H+T*(30+z*50)+Math.sin(T*2+k)*6)%H);ctx.fillStyle='rgba(255,255,255,'+(.4+z*.5)+')';ctx.beginPath();ctx.arc(x,y,.7+z*2,0,PI*2);ctx.fill();}}
function enVivo(ctx,T,txt){ctx.fillStyle='#c8202a';rr(ctx,22,20,94,26,4);ctx.fill();if(Math.floor(T*1.4)%2===0)elipse(ctx,36,33,5,5,'#ffffff');R.texto(ctx,txt||'EN VIVO',78,39,14,'#ffffff',800);}
/* mesa o podio en primer plano que tapa las piernas */
function podio(ctx,x,y,w){ctx.fillStyle=lg(ctx,x-w/2,0,x+w/2,0,[[0,'#24180e'],[.45,'#5e4028'],[1,'#1e140c']]);poly(ctx,[[x-w/2,y],[x+w/2,y],[x+w/2-10,H],[x-w/2+10,H]]);ctx.fill();ctx.fillStyle='rgba(255,230,200,.15)';ctx.fillRect(x-w/2,y,w,5);}
function micros(ctx,x,y,n){const C=['#c8302a','#2a6a9a','#e8c42a','#2f7a4a','#e9e9e9','#6a2a8a'];for(let i=0;i<n;i++){const mx=x-(n-1)*10.5+i*21,my=y+Math.abs(i-(n-1)/2)*4;ctx.strokeStyle='#141418';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(mx,my);ctx.lineTo(x+(i-(n-1)/2)*6,y+24);ctx.stroke();
  ctx.fillStyle=lg(ctx,mx-7,0,mx+7,0,[[0,sh(C[i%6],-.35)],[.5,C[i%6]],[1,sh(C[i%6],-.45)]]);rr(ctx,mx-7,my-16,14,18,4);ctx.fill();ctx.fillStyle='#1a1a1a';rr(ctx,mx-5,my-32,10,17,5);ctx.fill();}}
function camara(ctx,x,y,T,q){ctx.fillStyle='#16161a';rr(ctx,x-14,y-40,70,38,5);ctx.fill();elipse(ctx,x+58,y-21,9,11,'#0e0e12');elipse(ctx,x+58,y-21,5,7,'#2a4a6a');if(Math.floor(T*1.5+q)%2===0)elipse(ctx,x-8,y-10,2.5,2.5,'#ff3030');}
function publico(ctx,T,n,y,o){o=o||{};for(let q=0;q<n;q++){const x=(o.x0||60)+q*((o.paso)||((W-120)/(n-1||1))),yy=y+(q%2)*12;R.espalda(ctx,azar(q+(o.sem||0)),x,yy,o.s||1.05);
  if(o.camaras&&q%2===0)camara(ctx,x,yy-130,T,q);else if(o.camaras){const fl=((Math.floor(T*6)+q*7)%17)===0;ctx.fillStyle='#141418';rr(ctx,x-22,yy-170,42,28,4);ctx.fill();elipse(ctx,x,yy-156,9,9,'#2a3a4a');if(fl)blob(ctx,x,yy-160,240,'#ffffff',.55);}}}
function acabado(ctx,o){R.acabado(ctx,Object.assign({vin:.38,grano:.06},o||{}));}

/* ================= animales ================= */
/* vaca lechera de perfil, armada con volúmenes que se superponen (paleta, barril, anca), como se ven en una vaca real */
function vaca0(ctx,x,y,s,T,o){o=o||{};ctx.save();ctx.translate(x,y);ctx.scale(o.flip?-s:s,s);const c=o.color||'#f2efe8',m=o.mancha||'#26201c';const ph=x*.013;
 const pasta=o.pasta!==false;const baja=pasta?ease((Math.sin(T*.35+ph)+.2)*1.2):0;
 const vol=(cx,cy,rx,ry,col,a)=>{ctx.fillStyle=R.rg(ctx,cx-rx*.35,cy-ry*.45,rx*.1,Math.max(rx,ry)*1.1,[[0,sh(col,.16)],[.6,col],[1,sh(col,-.32)]]);ctx.beginPath();ctx.ellipse(cx,cy,rx,ry,a||0,0,PI*2);ctx.fill();};
 const pata=(px,py,atras,f)=>{const sw=Math.sin(T*.4+ph+f)*.025;ctx.save();ctx.translate(px,py);ctx.rotate(sw);const col=atras?sh(c,-.3):c;const g=lg(ctx,-6,0,6,0,[[0,sh(col,.1)],[1,sh(col,-.35)]]);ctx.fillStyle=g;ctx.beginPath();
  if(f>1.5){ctx.moveTo(-10,-14);ctx.bezierCurveTo(-11,6,-4,20,-1,28);ctx.quadraticCurveTo(-4,34,-2.6,42);ctx.lineTo(-2.4,58);ctx.lineTo(2,58);ctx.lineTo(2,42);ctx.quadraticCurveTo(2.6,35,4,28);ctx.bezierCurveTo(7,16,8,2,7,-14);}
  else{ctx.moveTo(-6,-10);ctx.bezierCurveTo(-5,8,-3.4,20,-3.2,30);ctx.quadraticCurveTo(-4,34,-2.8,38);ctx.lineTo(-2.4,58);ctx.lineTo(2,58);ctx.lineTo(2.4,38);ctx.quadraticCurveTo(3.4,34,2.8,30);ctx.bezierCurveTo(3,20,4.6,8,5,-10);}
  ctx.closePath();ctx.fill();ctx.fillStyle='rgba(0,0,0,.18)';ctx.fillRect(-3,50,5.5,8);
  ctx.fillStyle='#1e1a16';ctx.beginPath();ctx.moveTo(-4,57);ctx.lineTo(3.5,57);ctx.lineTo(5,64);ctx.lineTo(-5,64);ctx.closePath();ctx.fill();ctx.restore();};
 pata(-50,-14,true,2.1);pata(24,-14,true,.6);pata(-36,-16,false,2.6);pata(42,-16,false,1.2);
 /* volúmenes del cuerpo */
 const cuerpo=()=>{ctx.beginPath();ctx.ellipse(0,-46,50,25,0,0,PI*2);ctx.ellipse(-44,-50,23,28,.1,0,PI*2);ctx.ellipse(36,-50,22,27,-.1,0,PI*2);ctx.ellipse(-4,-30,44,14,0,0,PI*2);};
 vol(-4,-30,44,14,c);vol(0,-46,50,25,c);vol(36,-50,22,27,c,-.1);vol(-44,-50,23,28,c,.1);
 ctx.save();cuerpo();ctx.clip();for(let k=0;k<6;k++){const bx=-60+k*24+R.h01(k*7+ph)*12,by=-60+R.h01(k*3+ph)*30;ctx.fillStyle=m;ctx.beginPath();for(let a=0;a<14;a++){const ang=a/14*PI*2,r=(13+R.h01(k*5)*11)*(.72+.45*R.h01(k*13+a));const px=bx+Math.cos(ang)*r*1.3,py=by+Math.sin(ang)*r*.8;a?ctx.quadraticCurveTo(bx+Math.cos(ang-.2)*r*1.4,by+Math.sin(ang-.2)*r*.9,px,py):ctx.moveTo(px,py);}ctx.closePath();ctx.fill();}
  ctx.fillStyle=lg(ctx,0,-76,0,-16,[[0,'rgba(255,250,240,.18)'],[.45,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.32)']]);ctx.fillRect(-80,-80,150,70);
  ctx.restore();
 /* ubre */ctx.fillStyle=R.rg(ctx,-38,-18,2,14,[[0,'#f4d0c8'],[1,'#b07870']]);ctx.beginPath();ctx.ellipse(-34,-14,12,9,0,0,PI*2);ctx.fill();ctx.fillStyle='#c08880';for(const tx of [-40,-30])R.rr(ctx,tx,-7,3,6,1.5),ctx.fill();

 /* cola */const sw=Math.sin(T*1.6+ph)*10;ctx.strokeStyle=sh(c,-.25);ctx.lineWidth=2.6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-64,-70);ctx.quadraticCurveTo(-72+sw*.3,-40,-69+sw,-16);ctx.stroke();R.blobE(ctx,-69+sw,-13,3.5,7,m,1);
 /* cuello y cabeza */ctx.save();ctx.translate(50,-62);ctx.rotate(-.2+baja*1.1);
 ctx.fillStyle=lg(ctx,0,-14,0,26,[[0,sh(c,.06)],[1,sh(c,-.3)]]);ctx.beginPath();ctx.moveTo(-8,-12);ctx.bezierCurveTo(8,-18,22,-14,30,-8);ctx.lineTo(32,12);ctx.bezierCurveTo(22,20,10,26,-4,28);ctx.closePath();ctx.fill();
 ctx.fillStyle='rgba(0,0,0,.12)';ctx.beginPath();ctx.moveTo(4,22);ctx.quadraticCurveTo(14,26,24,16);ctx.lineTo(20,12);ctx.closePath();ctx.fill();
 ctx.translate(30,-4);ctx.rotate(.55);const hc=o.cara||c;ctx.fillStyle=lg(ctx,-8,0,14,0,[[0,sh(hc,.12)],[1,sh(hc,-.25)]]);ctx.beginPath();ctx.moveTo(-8,-6);ctx.bezierCurveTo(-2,-12,10,-12,14,-6);ctx.bezierCurveTo(14,8,12,20,10,30);ctx.quadraticCurveTo(8,40,1,40);ctx.quadraticCurveTo(-7,40,-8,30);ctx.bezierCurveTo(-10,18,-9,6,-8,-6);ctx.fill();
 if(m!==c){ctx.save();ctx.clip();ctx.fillStyle=m;ctx.beginPath();ctx.moveTo(-10,-10);ctx.lineTo(16,-10);ctx.lineTo(14,12);ctx.quadraticCurveTo(4,16,-10,10);ctx.closePath();ctx.fill();ctx.restore();}
 ctx.fillStyle=R.rg(ctx,1,34,1,11,[[0,'#e2b4ac'],[1,'#b0807a']]);ctx.beginPath();ctx.ellipse(2,35,10,6.5,0,0,PI*2);ctx.fill();R.elipse(ctx,-2,36,1.6,1.1,'#4a2a26');R.elipse(ctx,6,36,1.6,1.1,'#4a2a26');
 R.elipse(ctx,11,7,2.4,2.8,'#120e0c');R.elipse(ctx,11.7,6,.8,.8,'rgba(255,255,255,.75)');ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=.8;ctx.beginPath();ctx.arc(11,7,3.6,PI*1.1,PI*1.9);ctx.stroke();
 const or=Math.sin(T*2.1+ph)*.18;ctx.fillStyle=lg(ctx,-22,0,-6,0,[[0,sh(hc,-.2)],[1,sh(hc,.05)]]);ctx.save();ctx.translate(-6,-4);ctx.rotate(-.6+or);ctx.beginPath();ctx.ellipse(-8,0,10,4.2,0,0,PI*2);ctx.fill();ctx.fillStyle='rgba(200,140,130,.5)';ctx.beginPath();ctx.ellipse(-8,.4,6,2,0,0,PI*2);ctx.fill();ctx.restore();
 ctx.fillStyle='#e6dcc8';ctx.beginPath();ctx.moveTo(2,-9);ctx.quadraticCurveTo(4,-17,9,-17);ctx.lineTo(6,-8);ctx.closePath();ctx.fill();
 ctx.restore();ctx.restore();}
function vaca(ctx,x,y,s,T,o){R.material(ctx,x-110*s,y-130*s,220*s,150*s,c=>vaca0(c,x,y,s,T,o),{tex:'pelo',textura:.14,sombra:.4,brillo:.16,ocl:.18,pie:[x,y],proyecta:.22,suaveSombra:6});}
/* cisne de cuello negro (o blanco) flotando; muerto: de lado, con el cuello estirado sobre el agua */
function cisne0(ctx,x,y,s,T,muerto,negro){ctx.save();ctx.translate(x,y+Math.sin(T*1.5+x)*1.2);ctx.scale(s,s);const cu=negro?'#1a1a1e':'#f2f2ee';
 if(muerto){ctx.rotate(.12);ctx.fillStyle=lg(ctx,0,-10,0,8,[[0,'#ffffff'],[1,'#b8b8b0']]);ctx.beginPath();ctx.ellipse(0,0,36,10,0,0,PI*2);ctx.fill();
  ctx.strokeStyle=cu;ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(30,0);ctx.quadraticCurveTo(48,6,62,4);ctx.stroke();ctx.fillStyle='#d84a3a';ctx.beginPath();ctx.ellipse(66,4,6,2.6,0,0,PI*2);ctx.fill();
  ctx.fillStyle='rgba(40,60,60,.35)';ctx.beginPath();ctx.ellipse(10,6,46,5,0,0,PI*2);ctx.fill();}
 else{ctx.fillStyle=lg(ctx,0,-26,0,4,[[0,'#ffffff'],[1,'#c4c4bc']]);ctx.beginPath();ctx.moveTo(-34,-6);ctx.quadraticCurveTo(-40,-22,-26,-24);ctx.quadraticCurveTo(0,-30,22,-14);ctx.quadraticCurveTo(28,-4,18,2);ctx.lineTo(-28,2);ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(160,160,150,.6)';ctx.lineWidth=1;for(let k=0;k<4;k++){ctx.beginPath();ctx.moveTo(-26+k*10,-20+k);ctx.quadraticCurveTo(-14+k*10,-12,-20+k*10,-4);ctx.stroke();}
  ctx.strokeStyle=cu;ctx.lineWidth=7;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(18,-12);ctx.bezierCurveTo(30,-26,14,-44,26,-58);ctx.stroke();ctx.fillStyle=cu;ctx.beginPath();ctx.ellipse(29,-60,7,5,.2,0,PI*2);ctx.fill();
  ctx.fillStyle='#d84a3a';ctx.beginPath();ctx.moveTo(34,-62);ctx.lineTo(46,-58);ctx.lineTo(34,-56);ctx.closePath();ctx.fill();R.elipse(ctx,30,-61,1.2,1.2,'#0a0a0a');
  ctx.fillStyle='rgba(255,255,255,.25)';ctx.beginPath();ctx.ellipse(-4,4,40,3,0,0,PI*2);ctx.fill();}ctx.restore();}
function cisne(ctx,x,y,s,T,muerto){R.material(ctx,x-50*s,y-72*s,130*s,86*s,c=>cisne0(c,x,y,s,T,muerto,true),{tex:'pelo',textura:.08,sombra:.35,brillo:.18,ocl:0,proyecta:0,suaveSombra:3});}
/* auto visto de frente o de atrás, con carrocería curva, vidrios con reflejo, focos y ruedas */
function auto0(ctx,x,y,s,col,atras,T){ctx.save();ctx.translate(x,y);ctx.scale(s,s);R.sombraPiso(ctx,0,0,66,.55);
 ctx.fillStyle='#141414';R.rr(ctx,-52,-24,18,24,5);ctx.fill();R.rr(ctx,34,-24,18,24,5);ctx.fill();
 ctx.fillStyle=lg(ctx,-60,0,60,0,[[0,sh(col,-.45)],[.18,sh(col,-.05)],[.5,sh(col,.12)],[.82,sh(col,-.1)],[1,sh(col,-.5)]]);ctx.beginPath();ctx.moveTo(-58,-22);ctx.quadraticCurveTo(-60,-52,-50,-56);ctx.lineTo(50,-56);ctx.quadraticCurveTo(60,-52,58,-22);ctx.quadraticCurveTo(0,-16,-58,-22);ctx.fill();
 ctx.fillStyle=lg(ctx,0,-92,0,-56,[[0,sh(col,.05)],[1,sh(col,-.2)]]);ctx.beginPath();ctx.moveTo(-48,-56);ctx.quadraticCurveTo(-42,-88,-32,-90);ctx.lineTo(32,-90);ctx.quadraticCurveTo(42,-88,48,-56);ctx.closePath();ctx.fill();
 ctx.fillStyle=lg(ctx,0,-86,0,-58,[[0,'#2a3644'],[.5,'#5a7088'],[1,'#1a222c']]);ctx.beginPath();ctx.moveTo(-42,-58);ctx.quadraticCurveTo(-37,-82,-29,-84);ctx.lineTo(29,-84);ctx.quadraticCurveTo(37,-82,42,-58);ctx.closePath();ctx.fill();
 ctx.fillStyle='rgba(255,255,255,.22)';R.poly(ctx,[[-20,-84],[-4,-84],[-22,-58],[-36,-58]]);ctx.fill();
 if(atras){for(const L of [-1,1]){ctx.fillStyle='#b81a1a';R.rr(ctx,L*48-(L>0?14:0),-48,14,9,3);ctx.fill();R.blob(ctx,L*41,-44,16,'#ff4030',.35);}ctx.fillStyle='#e8e8e0';ctx.fillRect(-14,-38,28,9);}
 else{for(const L of [-1,1]){ctx.fillStyle='#f4f0e0';R.rr(ctx,L*46-(L>0?16:0),-48,16,8,3);ctx.fill();R.blob(ctx,L*38,-44,22,'#fff6d8',.45);}ctx.fillStyle='#1a1a1c';R.rr(ctx,-20,-44,40,12,3);ctx.fill();for(let k=0;k<5;k++){ctx.fillStyle='#3a3a3e';ctx.fillRect(-17+k*7,-42,4,8);}ctx.fillStyle='#e8e8e0';ctx.fillRect(-12,-28,24,7);}
 ctx.fillStyle='rgba(255,255,255,.3)';ctx.fillRect(-50,-55,100,1.5);ctx.fillStyle=sh(col,-.55);ctx.fillRect(-56,-26,112,5);ctx.restore();}
function auto(ctx,x,y,s,col,atras,T){R.material(ctx,x-70*s,y-100*s,140*s,106*s,c=>auto0(c,x,y,s,col,atras,T),{tex:'metal',textura:.08,sombra:.38,brillo:.22,ocl:.12,pie:[x,y],proyecta:.18,suaveSombra:4});}
function trafico(ctx,T){for(let k=0;k<4;k++){const t=((T*.08+k/4)%1);const y=340+t*t*200,s=.15+t*.9,x=480+(k%2?1:-1)*(10+t*170);auto(ctx,x,y,s,['#b03024','#e8e8e4','#2a4a7a','#3a3a3e'][k],k%2===0,T);}}
/* camión aljibe de perfil: cabina con vidrios, estanque cilíndrico con bandas y reflejos, chasis, ruedas con llanta */
function aljibe0(ctx,x,y,s,T){ctx.save();ctx.translate(x,y);ctx.scale(s,s);R.sombraPiso(ctx,0,4,200,.5);
 ctx.fillStyle='#202022';ctx.fillRect(-190,-52,350,14);
 ctx.fillStyle=lg(ctx,0,-150,0,-52,[[0,'#f8fafc'],[.25,'#dfe4ea'],[.6,'#aab2bc'],[1,'#6a727c']]);R.rr(ctx,-184,-146,240,94,46);ctx.fill();
 for(const bx of [-150,-90,-30,30]){ctx.fillStyle=lg(ctx,0,-146,0,-52,[[0,'#c8ced6'],[1,'#5a626c']]);ctx.fillRect(bx,-146,6,94);}
 ctx.fillStyle='rgba(255,255,255,.55)';ctx.fillRect(-160,-136,190,5);R.texto(ctx,'AGUA POTABLE',-64,-88,20,'#1d4f94',800);
 ctx.fillStyle='#3a3e44';ctx.fillRect(-176,-56,10,20);for(let k=0;k<2;k++)R.rr(ctx,-60+k*30,-50,20,10,3);
 /* cabina */ctx.fillStyle=lg(ctx,60,0,170,0,[[0,'#2a5ca8'],[.6,'#3c74c4'],[1,'#1c3c74']]);ctx.beginPath();ctx.moveTo(66,-52);ctx.lineTo(66,-138);ctx.quadraticCurveTo(68,-146,80,-146);ctx.lineTo(124,-146);ctx.quadraticCurveTo(136,-146,142,-124);ctx.lineTo(150,-96);ctx.lineTo(166,-92);ctx.quadraticCurveTo(172,-90,172,-80);ctx.lineTo(172,-52);ctx.closePath();ctx.fill();
 ctx.fillStyle=lg(ctx,80,-140,140,-100,[[0,'#1a2632'],[.5,'#6a88a4'],[1,'#c8dce8']]);ctx.beginPath();ctx.moveTo(78,-100);ctx.lineTo(78,-134);ctx.lineTo(124,-134);ctx.quadraticCurveTo(130,-132,134,-118);ctx.lineTo(140,-100);ctx.closePath();ctx.fill();
 ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(104,-134);ctx.lineTo(104,-58);ctx.stroke();ctx.fillStyle='#d8dce0';ctx.fillRect(96,-92,8,3);
 ctx.fillStyle='#f4eed8';R.rr(ctx,164,-86,8,10,2);ctx.fill();R.blob(ctx,172,-80,24,'#fff4c8',.4);ctx.fillStyle='#2a2a2c';ctx.fillRect(160,-64,16,10);
 const rueda=cx=>{ctx.save();ctx.translate(cx,-26);ctx.fillStyle=R.rg(ctx,-6,-6,2,26,[[0,'#3a3836'],[.85,'#1a1816'],[1,'#0a0a0a']]);ctx.beginPath();ctx.arc(0,0,26,0,PI*2);ctx.fill();
  ctx.fillStyle=R.rg(ctx,-3,-3,1,14,[[0,'#e8eaec'],[1,'#7a8088']]);ctx.beginPath();ctx.arc(0,0,13,0,PI*2);ctx.fill();ctx.fillStyle='#4a4e54';for(let k=0;k<6;k++){const a=k/6*PI*2;R.elipse(ctx,Math.cos(a)*8,Math.sin(a)*8,1.6,1.6,'#4a4e54');}R.elipse(ctx,0,0,4,4,'#5a5e64');ctx.restore();};
 rueda(-140);rueda(-84);rueda(128);ctx.restore();}
function aljibe(ctx,x,y,s,T){R.material(ctx,x-200*s,y-160*s,390*s,170*s,c=>aljibe0(c,x,y,s,T),{tex:'metal',textura:.07,sombra:.36,brillo:.2,ocl:.12,pie:[x,y],proyecta:.2,suaveSombra:5});}

function pez(ctx,x,y,s,a,col,muerto){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(s,muerto?-s:s);ctx.fillStyle=lg(ctx,0,-8,0,8,[[0,sh(col,-.3)],[.5,col],[1,sh(col,.4)]]);ctx.beginPath();ctx.ellipse(0,0,22,7,0,0,PI*2);ctx.fill();
 poly(ctx,[[-18,0],[-32,-9],[-30,9]]);ctx.fill();elipse(ctx,13,-2,2,2,'#141414');ctx.restore();}
function bagre(ctx,x,y,s,T,dir){ctx.save();ctx.translate(x,y);ctx.scale(dir*s,s);const ond=Math.sin(T*8+x)*.15;ctx.fillStyle=lg(ctx,0,-9,0,9,[[0,'#3a3428'],[.6,'#6a5e48'],[1,'#c8bca0']]);
 ctx.beginPath();ctx.moveTo(26,0);ctx.quadraticCurveTo(20,-9,0,-8);ctx.quadraticCurveTo(-22,-6,-30,0+ond*10);ctx.quadraticCurveTo(-22,6,0,7);ctx.quadraticCurveTo(20,8,26,0);ctx.fill();
 poly(ctx,[[-28,ond*10],[-40,-8+ond*14],[-40,8+ond*14]]);ctx.fill();ctx.strokeStyle='#3a3428';ctx.lineWidth=1;for(const k of [-1,1]){ctx.beginPath();ctx.moveTo(24,1);ctx.quadraticCurveTo(32,k*6,36+Math.sin(T*3)*2,k*10);ctx.stroke();}elipse(ctx,18,-3,1.6,1.6,'#0a0a0a');ctx.restore();}
function gatoAndino(ctx,x,y,s,T){ctx.save();ctx.translate(x,y);ctx.scale(s,s);const c='#b8b0a0';ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(0,-30,40,16,0,0,PI*2);ctx.fill();
 for(const lx of [-26,-14,20,30]){ctx.fillRect(lx-3,-26,7,26);}ctx.beginPath();ctx.arc(44,-40,13,0,PI*2);ctx.fill();poly(ctx,[[36,-50],[40,-62],[46,-52]]);ctx.fill();poly(ctx,[[46,-52],[52,-62],[54,-48]]);ctx.fill();
 ctx.strokeStyle=c;ctx.lineWidth=11;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-38,-32);ctx.quadraticCurveTo(-70,-30+Math.sin(T*2)*6,-78,-6);ctx.stroke();
 ctx.strokeStyle='#5a5448';ctx.lineWidth=4;for(let k=0;k<5;k++){ctx.beginPath();ctx.arc(-58+k*-4,-22+k*4,6,0,PI*2);ctx.stroke();}for(let k=0;k<8;k++)blobE(ctx,-24+k*8,-34+(k%2)*6,4,3,'#6a6050',.9);
 elipse(ctx,48,-42,2.6,2.6,(Math.floor(T*2)%5)?'#e8f8e0':'#1a1a1a');ctx.restore();}
function camion(ctx,x,y,s,T,o){R.camion(ctx,x,y,s,T,o);}

/* ================= escenas ================= */
const S={};
/* reportaje en terreno: fondo, periodista con micrófono y su camarógrafo */
function reporte(fondo,o){o=o||{};return (ctx,T)=>{fondo(ctx,T);if(o.noche)noche(ctx,.5);
 fig(ctx,o.quien||'periodista',o.x||720,528,o.h||330,{T,fase:1,habla:(T%6)<4.5,gesto:'muestra',mira:-.05});
 if(o.mas)o.mas(ctx,T);enVivo(ctx,T);acabado(ctx,{vin:.42});};}
const fRio=(ctx,T)=>F.rio(ctx,T,{sinGente:true}),fRio3=(ctx,T)=>M.rio(ctx,T,{sinGente:true}),fMina=(ctx,T)=>F.bronces(ctx,T);
const fTort=(ctx,T)=>{foto(ctx,'f_tortolas',T,{zoom:.05,cx:480,cy:300});for(let k=0;k<6;k++){const x=((k*230+T*7)%(W+500))-250;blobE(ctx,x,160+(k%3)*30,220,40,'#f0ece4',.15);}};
S.repMina=reporte(fMina);S.repMinaN=reporte(fMina,{noche:true});S.repRio=reporte(fRio);S.repRioN=reporte(fRio,{noche:true});
S.repPlanta=reporte(fTort);S.repCiudad=reporte((c,T)=>{placa(c,T,'calle');trafico(c,T);});S.repBoca=reporte((c,T)=>bocatoma(c,T,.5));S.repLech=reporte((c,T)=>lecheria(c,T),{quien:'periodista2'});
/* noticiero: presentadora en el estudio y la pantalla con la nota */
function tv(inset,txt){return (ctx,T)=>{R.dibPlaca(ctx,'estudio');const m=META.estudio||{pantalla:[300,60,600,300]};const [px,py,pw,ph]=m.pantalla;
 ctx.save();ctx.beginPath();ctx.rect(px,py,pw,ph);ctx.clip();ctx.translate(px,py);ctx.scale(pw/W,ph/H);inset(ctx,T);ctx.restore();
 ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(px,py+ph-36,pw,36);R.texto(ctx,txt||'',px+pw-16,py+ph-12,17,'#ffffff',700,'right');
 fig(ctx,'presentadora',300,600,360,{T,fase:2,habla:(T%7)<5,gesto:'habla',mira:.06});
 /* el escritorio tapa a la presentadora de la cintura para abajo */
 const p=R.placa('estudio');if(p){ctx.save();ctx.beginPath();ctx.moveTo(40,400);ctx.quadraticCurveTo(300,368,560,392);ctx.lineTo(560,480);ctx.lineTo(40,480);ctx.closePath();ctx.rect(0,478,W,62);ctx.clip();ctx.drawImage(p,0,0,W,H);ctx.restore();}
 ctx.fillStyle='#0a2a6a';ctx.fillRect(0,H-40,W,40);ctx.fillStyle='#c8202a';ctx.fillRect(0,H-40,150,40);R.texto(ctx,'ÚLTIMA HORA',75,H-14,16,'#ffffff',800);
 const cinta='Río Mapocho · seguimiento de la calidad del agua · Región Metropolitana · ';ctx.save();ctx.beginPath();ctx.rect(150,H-40,W-150,40);ctx.clip();const off=(T*60)%900;for(let k=0;k<3;k++)R.texto(ctx,cinta,160-off+k*900,H-14,16,'#e8eef8',600,'left');ctx.restore();
 luzInterior(ctx,T);acabado(ctx,{vin:.3,grano:.05});};}
function trampa(ctx,T){ctx.fillStyle='#0c140c';ctx.fillRect(0,0,W,H);R.dib(ctx,R.capa('trampa',W,H,(x)=>{R.pixeles(x,W,H,(i,y,out)=>{const v=R.fbm2(i/60,y/40,4)*.5+.5+(y/H)*.3;out[0]=40*v;out[1]=90*v+20;out[2]=40*v;out[3]=1;});}));
 const t=(T*.07)%1.4;gatoAndino(ctx,-120+t*900,420,2.2,T);ctx.fillStyle='rgba(180,255,180,.08)';for(let y=0;y<H;y+=4)ctx.fillRect(0,y,W,1);
 R.texto(ctx,'CÁMARA TRAMPA · YERBA LOCA',30,40,22,'#d8f8d0',700,'left');R.texto(ctx,'03:42',W-30,40,22,'#d8f8d0',700,'right');}
S.tv=tv(fRio,'Mapocho: tonalidad verde y espuma');S.tvMina=tv(fMina,'Los Bronces: la empresa informa');S.tvGato=tv(trampa,'Primer registro del gato andino');S.tvMar=tv((c,T)=>{placa(c,T,'costa');mar(c,T,232,330);},'El agua llega al mar');
/* puntos de prensa */
S.prensaGob=(ctx,T)=>F.prensa(ctx,T,{p:GEN.ministra});S.prensaMina=(ctx,T)=>M.prensa(ctx,T,{p:{...GEN.gerente}});
/* diario: un ejemplar sobre la mesa con la noticia */
S.diario=(ctx,T)=>{ctx.fillStyle=lg(ctx,0,0,0,H,[[0,'#6a4a32'],[1,'#3a2618']]);ctx.fillRect(0,0,W,H);for(let i=0;i<W;i+=3){ctx.fillStyle=rgba('#000000',.04+.04*h01(i));ctx.fillRect(i,0,1,H);}
 const z=1+.04*ease(T/16);ctx.save();ctx.translate(480,280);ctx.scale(z,z);ctx.rotate(-.04);ctx.fillStyle='rgba(0,0,0,.4)';ctx.fillRect(-300,-230,620,490);
 ctx.fillStyle=lg(ctx,-320,0,320,0,[[0,'#e8e2d2'],[.5,'#f4efe2'],[1,'#ddd6c4']]);ctx.fillRect(-320,-250,620,490);ctx.fillStyle='#1a1a1a';ctx.fillRect(-300,-206,580,2);
 R.texto(ctx,'EL DIARIO',-10,-216,34,'#141414',900);R.texto(ctx,'Agua potable: alerta por el Mapocho',-10,-166,30,'#141414',800);
 ctx.save();ctx.beginPath();ctx.rect(-290,-146,340,220);ctx.clip();ctx.translate(-290,-146);ctx.scale(340/W,220/H);ctx.filter='grayscale(1) contrast(1.1)';foto(ctx,'f_mapocho',0,{zoom:0});ctx.filter='none';ctx.restore();
 ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(-290,-146,340,220);for(let c=0;c<2;c++)for(let l=0;l<20;l++){ctx.fillStyle='#6a6a66';ctx.fillRect(66+c*112,-146+l*11,100-(l%5===4?40:0),3);}
 for(let c=0;c<5;c++)for(let l=0;l<12;l++){ctx.fillStyle='#7a7a74';ctx.fillRect(-290+c*116,92+l*11,104-(l%4===3?30:0),3);}ctx.restore();
 blob(ctx,760,90,260,'#fff4d8',.15);acabado(ctx,{vin:.5});};
/* cadena: corte del río, del sedimento al pez y a la garza */
S.cadena=(ctx,T)=>{const step=Math.min(4,Math.floor(T/6));ctx.fillStyle=lg(ctx,0,0,0,140,[[0,'#7fa6cf'],[1,'#d8e4ec']]);ctx.fillRect(0,0,W,140);
 ctx.fillStyle=lg(ctx,0,140,0,420,[[0,'#5a8a92'],[1,'#26464e']]);ctx.fillRect(0,140,W,280);ctx.fillStyle=lg(ctx,0,420,0,H,[[0,'#6a5a42'],[1,'#3a2e22']]);ctx.fillRect(0,420,W,120);
 for(let k=0;k<70;k++){const y=150+((h01(k*3)*270+T*14)%270),x=h01(k*7)*W+Math.sin(T+k)*6;elipse(ctx,x,y,2,2,rgba(mix('#a8a8a0','#c8a038',h01(k)),.7));}
 for(let k=0;k<160;k++)blobE(ctx,h01(k*11)*W,428+h01(k*5)*100,6+h01(k)*10,3,step>=0?'#8a7a3a':'#6a5a42',.5);
 if(step>=1)for(let k=0;k<50;k++){const x=h01(k*13)*W,y=410+h01(k*17)*20;elipse(ctx,x,y,2.5,1.6,step>=1&&T>9?'#6a6a5a':'#7ad06a');}
 if(step>=2)for(let k=0;k<6;k++){const x=((h01(k*3)*W+T*(30+k*6))%(W+80))-40,y=260+k*24;pez(ctx,x,y,.9,Math.sin(T*2+k)*.08,k%2?'#8a9a8a':'#a8a07a',step>=3&&k%3===0);}
 if(step>=3){fig(ctx,{piel:'#d7a882',pelo:'#3a2618',ropa:'#5a6a3a',peinado:'corto'},120,150,110,{T});}
 if(step>=3){ctx.save();ctx.translate(820,140);ctx.fillStyle='#8a92a0';ctx.beginPath();ctx.ellipse(0,-40,26,14,-.3,0,PI*2);ctx.fill();ctx.strokeStyle='#8a92a0';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(18,-48);ctx.quadraticCurveTo(30,-80,40,-70);ctx.stroke();ctx.strokeStyle='#c8a038';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(40,-70);ctx.lineTo(58,-62);ctx.stroke();ctx.strokeStyle='#4a4a4a';ctx.beginPath();ctx.moveTo(-4,-28);ctx.lineTo(-6,0);ctx.moveTo(6,-28);ctx.lineTo(8,0);ctx.stroke();ctx.restore();}
 ctx.fillStyle='rgba(255,255,255,.1)';for(let k=0;k<5;k++){poly(ctx,[[120+k*190,140],[170+k*190,140],[120+k*190+80,420],[70+k*190+80,420]]);ctx.fill();}acabado(ctx,{vin:.3});};
/* fauna en riesgo: vacas que pastan forraje regado con agua del río */
function lecheria(ctx,T){placa(ctx,T,'lecheria');const V=[[640,470,1.2,'#f2efe8','#2a2420',false],[840,500,1.35,'#8a5a3a','#f0ece4',true],[420,440,.9,'#f2efe8','#2a2420',true],[230,490,1.25,'#2a2420','#f2efe8',false]];
 V.forEach(([x,y,s,c,m,f])=>vaca(ctx,x,y,s,T,{color:c,mancha:m,flip:f}));}
S.fauna=(ctx,T)=>{lecheria(ctx,T);aves(ctx,T,2,90);acabado(ctx);};S.repLech=S.repLech;
/* golf: cisnes, patos y peces muertos en la laguna; personal y peritos */
S.golf=(ctx,T)=>{placa(ctx,T,'golf');const m=META.golf||{laguna:[520,330,440,90]};const [lx,ly,lw,lh]=m.laguna;
 ctx.save();ctx.beginPath();ctx.ellipse(lx+lw/2,ly+lh/2,lw/2,lh/2,0,0,PI*2);ctx.clip();mar(ctx,T,ly,ly+lh);ctx.fillStyle='rgba(120,140,60,.25)';ctx.fillRect(lx,ly,lw,lh);ctx.restore();
 cisne(ctx,640,372,.9,T,true);cisne(ctx,820,360,.7,T,true);cisne(ctx,720,392,.8,T,false);for(let k=0;k<7;k++)pez(ctx,560+k*48,ly+lh-10+(k%2)*6,.5,.2,'#c8c8b8',true);
 fig(ctx,'inspectora',300,520,300,{T,fase:1,gesto:'muestra'});fig(ctx,'detective',430,526,312,{T,fase:2,habla:(T%6)<3,gesto:'senala'});
 aves(ctx,T,2,80,.5);acabado(ctx);};
S.zoo=(ctx,T)=>{placa(ctx,T,'zoo');ctx.fillStyle=lg(ctx,0,440,0,470,[[0,'#8a9aa8'],[1,'#5a6a78']]);rr(ctx,420,440,220,30,6);ctx.fill();corriente(ctx,T,[[424,442],[636,442],[636,468],[424,468]],[200,0],'#e8f4ff');
 ctx.strokeStyle='#2a6a3a';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(380,500);ctx.quadraticCurveTo(420,470,460,446);ctx.stroke();for(let k=0;k<8;k++){const t=(T*1.5+k/8)%1;elipse(ctx,462+t*20,446+t*t*20,2,2,'rgba(200,230,255,.8)');}
 fig(ctx,'cuidadora',340,520,300,{T,fase:1,gesto:'frente'});fig(ctx,'guardaparque',760,524,310,{T,fase:2,habla:(T%6)<3,gesto:'habla'});aves(ctx,T,3,90,.5);acabado(ctx);};
/* bagrecito bajo el agua */
S.bagre=(ctx,T)=>{ctx.fillStyle=lg(ctx,0,0,0,H,[[0,'#4a7a7a'],[.6,'#2a4a4a'],[1,'#1a2a28']]);ctx.fillRect(0,0,W,H);
 ctx.globalCompositeOperation='screen';for(let k=0;k<6;k++){const x=100+k*170+Math.sin(T*.5+k)*20;ctx.fillStyle=lg(ctx,x,0,x+60,H,[[0,'rgba(200,240,220,.18)'],[1,'rgba(200,240,220,0)']]);poly(ctx,[[x,0],[x+40,0],[x+140,H],[x+60,H]]);ctx.fill();}ctx.globalCompositeOperation='source-over';
 for(let k=0;k<70;k++){const x=h01(k*3)*W,y=430+h01(k*7)*120,r=12+h01(k)*30;ctx.fillStyle=lg(ctx,x-r,y-r,x+r,y+r,[[0,mix('#9a8e78','#5a5242',h01(k*5))],[1,'#2a261e']]);ctx.beginPath();ctx.ellipse(x,y,r*1.3,r*.7,0,0,PI*2);ctx.fill();}
 for(let k=0;k<3;k++){const t=((T*.04+k*.33)%1);bagre(ctx,-80+t*(W+160),380+k*40+Math.sin(T+k)*8,1.6-k*.3,T,1);}
 for(let k=0;k<30;k++){const y=H-((T*20+h01(k)*H)%H),x=h01(k*9)*W+Math.sin(T+k)*4;ctx.strokeStyle='rgba(220,240,240,.35)';ctx.lineWidth=1;ctx.beginPath();ctx.arc(x,y,1.5+h01(k)*2,0,PI*2);ctx.stroke();}acabado(ctx,{vin:.55});};
/* humedal urbano y costa */
S.humedalUrb=(ctx,T)=>{fRio(ctx,T);fig(ctx,'inspectora',700,520,240,{T,fase:1,gesto:'muestra'});fig(ctx,'cientifico',800,526,252,{T,fase:2,gesto:'tablet'});acabado(ctx);};
function costa(ctx,T,o){o=o||{};placa(ctx,T,'costa');mar(ctx,T,234,328);aves(ctx,T,o.aves||3,70,.6);}
S.mar=(ctx,T)=>{costa(ctx,T);fig(ctx,'inspectora',620,520,290,{T,fase:1,gesto:'muestra'});fig(ctx,'cientifica',760,526,300,{T,fase:2,habla:(T%6)<3,gesto:'tablet'});acabado(ctx);};
S.santuario=(ctx,T)=>{costa(ctx,T,{aves:6});for(let k=0;k<5;k++)cisne(ctx,90+k*60,470+(k%2)*14,.55,T,false);fig(ctx,'guardaparque',760,524,300,{T,fase:2,habla:(T%6)<3,gesto:'habla'});acabado(ctx);};
S.pesca=(ctx,T)=>{costa(ctx,T);const bx=620+Math.sin(T*.3)*20;ctx.save();ctx.translate(bx,300+Math.sin(T*1.4)*2);ctx.fillStyle='#c84a2a';poly(ctx,[[-70,-10],[70,-10],[50,12],[-50,12]]);ctx.fill();ctx.fillStyle='#e8e4da';ctx.fillRect(-70,-14,140,5);ctx.restore();
 fig(ctx,'pescador',360,522,310,{T,fase:1,habla:(T%7)<4,gesto:'habla',serio:true});ctx.fillStyle='#4a6a8a';rr(ctx,440,480,70,40,4);ctx.fill();for(let k=0;k<3;k++)pez(ctx,454+k*20,484,.45,0,'#a8b0b0',true);acabado(ctx);};
/* nieve y deshielo en la cordillera */
S.nieve=(ctx,T)=>{fMina(ctx,T);nieve(ctx,T,240,1.6);ctx.fillStyle='rgba(230,236,244,.2)';ctx.fillRect(0,0,W,H);};
S.deshielo=(ctx,T)=>{fRio3(ctx,T);fig(ctx,'inspector',690,532,250,{T,fase:1,gesto:'senala'});acabado(ctx);};
S.confluencia=(ctx,T)=>{fRio3(ctx,T);fig(ctx,'inspectora',600,530,250,{T,fase:1,gesto:'muestra'});fig(ctx,'cientifico',700,536,262,{T,fase:2,gesto:'tablet'});acabado(ctx);};
/* mina */
S.minaActiva=(ctx,T)=>M.mina(ctx,T);S.minaParada=(ctx,T)=>M.minaParada(ctx,T);S.mina=S.minaActiva;
S.inspeccion=(ctx,T)=>{fMina(ctx,T);fig(ctx,'inspectora',360,526,320,{T,fase:1,gesto:'tablet'});fig(ctx,'minero',500,530,330,{T,fase:2,habla:(T%6)<3.5,gesto:'habla'});fig(ctx,'inspector',640,528,322,{T,fase:3,gesto:'senala'});acabado(ctx);};
S.plantaMin=(ctx,T)=>{fTort(ctx,T);R.polvo(ctx,300,520,T,6,'#d8ccb8',1);fig(ctx,'minera',760,528,320,{T,fase:1,habla:(T%6)<3.5,gesto:'habla'});acabado(ctx);};
S.plantaNoche=(ctx,T)=>{fTort(ctx,T);noche(ctx,.62);for(let k=0;k<14;k++){const x=h01(k*3)*W,y=330+h01(k*7)*120;blob(ctx,x,y,14+Math.sin(T*3+k)*2,'#ffd890',.8);}acabado(ctx,{vin:.6});};
/* tribunal, fiscalía, peritaje */
S.tribunal=(ctx,T)=>{R.dibPlaca(ctx,'tribunal');luzInterior(ctx,T);fig(ctx,'juez',480,300,190,{T,fase:1,habla:(T%9)<3,gesto:'frente',serio:true});
 const p=R.placa('tribunal');if(p){ctx.save();ctx.beginPath();ctx.rect(232,222,496,120);ctx.clip();ctx.drawImage(p,0,0,W,H);ctx.restore();}
 fig(ctx,'abogada',170,560,330,{T,fase:2,habla:((T+3)%9)<3,gesto:'habla'});fig(ctx,'abogado',800,560,330,{T,fase:3,habla:((T+6)%9)<3,gesto:'habla',flip:true});
 publico(ctx,T,3,640,{x0:330,paso:150,s:1.1,sem:4});acabado(ctx,{vin:.45});};
S.fiscalia=(ctx,T)=>{R.dibPlaca(ctx,'fiscalia');luzInterior(ctx,T);fig(ctx,'detective',640,540,330,{T,fase:1,gesto:'senala',habla:(T%6)<3});fig(ctx,'abogada',300,546,320,{T,fase:2,gesto:'cruzados',serio:true});acabado(ctx);};
function lab(ctx,T,dir){R.dibPlaca(ctx,'lab');luzInterior(ctx,T);/* monitor con el resultado que sube o baja */
 ctx.fillStyle='#1a1e24';rr(ctx,150,226,160,110,6);ctx.fill();ctx.fillStyle='#0e1a26';ctx.fillRect(158,234,144,88);ctx.fillStyle='#2a2e34';ctx.fillRect(222,336,16,12);
 for(let i=0;i<6;i++){const v=dir>0?(.25+i*.12):(.9-i*.12);const k=ease((T-1-i*.5)/1.5);const hh=70*v*k;ctx.fillStyle=dir>0?'#e8703a':'#3ab070';ctx.fillRect(168+i*22,316-hh,14,hh);}
 ctx.strokeStyle='#e84a3a';ctx.setLineDash([4,3]);ctx.beginPath();ctx.moveTo(160,268);ctx.lineTo(300,268);ctx.stroke();ctx.setLineDash([]);}
S.labBaja=(ctx,T)=>{lab(ctx,T,-1);fig(ctx,'cientifica',560,548,330,{T,fase:1,gesto:'tablet',habla:(T%6)<3});acabado(ctx);};
S.labSube=(ctx,T)=>{lab(ctx,T,1);fig(ctx,'cientifica',560,548,330,{T,fase:1,gesto:'muestra',serio:true,habla:(T%6)<3});acabado(ctx);};
S.labo=(ctx,T)=>{lab(ctx,T,1);fig(ctx,'cientifico',480,548,330,{T,fase:1,gesto:'muestra'});fig(ctx,'cientifica',680,552,330,{T,fase:2,gesto:'tablet',habla:(T%6)<3});acabado(ctx);};
S.peritaje=(ctx,T)=>{lab(ctx,T,1);fig(ctx,'detective',480,548,330,{T,fase:1,gesto:'cruzados'});fig(ctx,'cientifico',680,552,330,{T,fase:2,gesto:'muestra',habla:(T%6)<3});acabado(ctx);};
/* bocatoma: la compuerta se abre o se cierra */
function bocatoma(ctx,T,abre){placa(ctx,T,'bocatoma');const m=META.bocatoma||{compuerta:[420,290,180,120]};const [cx,cy,cw,ch]=m.compuerta;
 const a=abre===.5?.5:abre?ease((T-1)/6):1-ease((T-1)/6);/* agua del canal: corre más mientras más abierta */
 ctx.save();poly(ctx,[[430,300],[590,300],[760,H],[260,H]]);ctx.clip();ctx.globalAlpha=.25+a*.6;corriente(ctx,T*(.4+a*1.4),[[480,300],[540,300],[700,H],[320,H]],[0,240],'#f4f8f8');ctx.globalAlpha=1;ctx.restore();
 const gy=cy-a*(ch*.85);ctx.fillStyle=lg(ctx,cx,0,cx+cw,0,[[0,'#5a6068'],[.5,'#8a929c'],[1,'#4a5058']]);ctx.fillRect(cx,gy,cw,ch);for(let k=1;k<5;k++){ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(cx,gy+k*ch/5,cw,2);}
 ctx.fillStyle='#3a3a36';ctx.fillRect(cx+cw/2-3,gy-200,6,200);}
S.bocaAbre=(ctx,T)=>{bocatoma(ctx,T,1);fig(ctx,'agricultor',760,528,300,{T,fase:1,gesto:'senala'});acabado(ctx);};
S.bocaCierra=(ctx,T)=>{bocatoma(ctx,T,0);fig(ctx,'agricultor',760,528,300,{T,fase:1,gesto:'cruzados',serio:true});fig(ctx,'inspectora',220,530,300,{T,fase:2,gesto:'tablet',habla:(T%6)<3});acabado(ctx);};
/* predio: no se cosecha */
S.lechugaNo=(ctx,T)=>{placa(ctx,T,'predio');/* cinta de advertencia */ctx.save();ctx.translate(0,420);for(let i=-20;i<W+20;i+=40){ctx.fillStyle=(Math.floor(i/40)%2)?'#f2c81e':'#141414';poly(ctx,[[i,Math.sin((i+T*30)/80)*4],[i+40,Math.sin((i+40+T*30)/80)*4],[i+40,10+Math.sin((i+40+T*30)/80)*4],[i,10+Math.sin((i+T*30)/80)*4]]);ctx.fill();}ctx.restore();
 fig(ctx,'agricultor',300,530,320,{T,fase:1,gesto:'cruzados',serio:true,habla:(T%7)<4});fig(ctx,'inspectora',720,532,316,{T,fase:2,gesto:'tablet'});acabado(ctx);};
S.feria=(ctx,T)=>{placa(ctx,T,'feria');for(let q=0;q<5;q++){const per=26+q*5,ph=((T+q*7)%per)/per,dir=q%2?-1:1;const x=dir>0?-60+ph*(W+120):W+60-ph*(W+120);fig(ctx,azar(q+20),x,500+q*8,250+q*10,{T,walk:true,flip:dir<0,fase:q});}
 fig(ctx,'vendedora',240,470,250,{T,fase:1,habla:(T%6)<3,gesto:'habla'});acabado(ctx);};
S.parqueCerrado=(ctx,T)=>{fRio(ctx,T);ctx.save();ctx.translate(0,470);for(let i=-20;i<W+20;i+=40){ctx.fillStyle=(Math.floor(i/40)%2)?'#f2c81e':'#141414';ctx.fillRect(i,Math.sin((i+T*30)/80)*4,40,12);}ctx.restore();
 ctx.fillStyle='#f4f2ea';rr(ctx,640,330,200,110,6);ctx.fill();ctx.fillStyle='#c8202a';ctx.fillRect(640,330,200,30);R.texto(ctx,'ACCESO CERRADO',740,352,17,'#ffffff',800);R.texto(ctx,'No tocar el agua',740,394,18,'#2a2a2a',700);R.texto(ctx,'Autoridad sanitaria',740,420,14,'#5a5a5a',600);
 ctx.fillStyle='#5a5a5a';ctx.fillRect(734,440,12,100);fig(ctx,'guardaparque',300,532,320,{T,fase:1,gesto:'frente'});acabado(ctx);};
/* agua en camión aljibe */
S.aljibe=(ctx,T)=>{placa(ctx,T,'pueblo');const t=ease(T/5);aljibe(ctx,240+t*120,470,1.1,T);for(let q=0;q<3;q++)fig(ctx,azar(q+40),620+q*110,500+q*10,270,{T,fase:q,gesto:q===1?'habla':'frente',habla:q===1&&(T%6)<3});
 for(let q=0;q<3;q++){ctx.fillStyle='#e8f0f8';rr(ctx,600+q*110,470+q*10,22,30,4);ctx.fill();ctx.fillStyle='#2a6ab0';ctx.fillRect(605+q*110,466+q*10,12,5);}acabado(ctx);};
/* reuniones, directorio, Londres, Senado */
function mesaGente(set,gente,o){o=o||{};return (ctx,T)=>{R.dibPlaca(ctx,set);luzInterior(ctx,T);if(o.pantalla)o.pantalla(ctx,T);const n=gente.length,hab=Math.floor(T/4)%n;
 gente.forEach((k,q)=>{const x=n>1?150+q*(660/(n-1)):480;fig(ctx,k,x,540+(q%2)*8,330,{...vida(T,q,q===hab,60),flip:x>480});});acabado(ctx);};}
function grafico(ctx,T,box,titulo,sube){const [px,py,pw,ph]=box;ctx.fillStyle='#1e2a38';ctx.fillRect(px,py,pw,ph);R.texto(ctx,titulo,px+10,py+22,14,'#e8eef4',700,'left');
 for(let i=0;i<7;i++){const k=ease((T-.5-i*.3)/1.2);const v=sube?(.2+i*.1):(.85-i*.1);ctx.fillStyle=sube?'#e8703a':'#3ab0d0';ctx.fillRect(px+14+i*(pw-28)/7,py+ph-10-v*(ph-44)*k,(pw-28)/7-6,v*(ph-44)*k);}}
S.reunion=mesaGente('sala',['val','tom','tu','efr']);S.mesa=S.reunion;S.sala=S.reunion;
S.sillas=(ctx,T)=>{R.dibPlaca(ctx,'sala');luzInterior(ctx,T);fig(ctx,'tu',700,540,330,{T,fase:1,gesto:'cruzados',serio:true});acabado(ctx,{vin:.5});};
S.empresa=mesaGente('oficina',['gerenta','gerente','minero'],{pantalla:(c,T)=>grafico(c,T,(META.oficina||{}).pantalla||[640,110,230,130],'Producción de cobre',true)});S.ceo=S.empresa;
S.exigencias=mesaGente('sala',['ministra','gerente','abogada'],{pantalla:(c,T)=>{const [px,py,pw,ph]=(META.sala||{}).pantalla||[640,92,250,140];c.fillStyle='#f4f2ec';c.fillRect(px,py,pw,ph);R.texto(c,'Exigencias',px+pw/2,py+26,17,'#1a2a4a',800);
 for(let l=0;l<5;l++){const k=ease((T-1-l*.8)/.6);c.fillStyle='#2a6ab0';c.fillRect(px+16,py+42+l*18,8,8);c.fillStyle='#8a8a8a';c.fillRect(px+30,py+44+l*18,(pw-50)*k,4);}}});
S.londres=mesaGente('londres',['gerente','gerenta','abogado']);
S.senado=(ctx,T)=>{foto(ctx,'f_congreso',T,{h:420,zoom:.03,ay:.4});ctx.fillStyle=lg(ctx,0,380,0,H,[[0,'#6a6a66'],[1,'#3a3a38']]);ctx.fillRect(0,410,W,130);
 fig(ctx,'ministra',480,560,320,{T,fase:1,habla:(T%7)<5,gesto:'habla'});podio(ctx,480,430,150);micros(ctx,480,400,5);publico(ctx,T,6,600,{camaras:true,sem:9});acabado(ctx);};
/* marcha y protesta */
function marcha(fondo,lemas){return (ctx,T)=>{fondo(ctx,T);const N=9;for(let q=0;q<N;q++){const fila=q%3,y=440+fila*44,h=210+fila*50;const x=((q*130+T*(14+fila*3))%(W+260))-130;
  fig(ctx,azar(q+60),x,y,h,{T,walk:T*5+q,fase:q,gesto:'arriba'});if(q%3===1){const L=lemas[Math.floor(q/3)%lemas.length];ctx.save();ctx.translate(x,y-h*1.08);ctx.rotate(Math.sin(T*2+q)*.04);ctx.fillStyle='#f4f2ea';rr(ctx,-80,-34,160,48,4);ctx.fill();ctx.strokeStyle='#5a4a3a';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(0,14);ctx.lineTo(0,60);ctx.stroke();R.texto(ctx,L,0,-4,16,'#2a5a9a',800);ctx.restore();}}
 acabado(ctx);};}
S.marcha=marcha((c,T)=>{foto(c,'f_congreso',T,{h:420,zoom:.02,ay:.4});c.fillStyle=lg(c,0,400,0,H,[[0,'#6a6a66'],[1,'#3a3a38']]);c.fillRect(0,410,W,130);},['¡Agua limpia!','Mapocho vivo','Justicia ambiental']);
S.protesta=marcha((c,T)=>placa(c,T,'calle'),['¡Agua limpia!','Mapocho vivo','Queremos respuestas']);
/* el avión que sobrevuela y la ciudad vista desde el satélite */
S.avion=(ctx,T)=>{foto(ctx,'f_satelite',T,{zoom:.08,cx:480,cy:300});const t=(T*.05)%1.3;const x=-100+t*900,y=480-t*360;ctx.save();ctx.translate(x+40,y+50);ctx.rotate(-.42);ctx.fillStyle='rgba(0,0,0,.25)';avionSil(ctx,.9);ctx.restore();
 ctx.save();ctx.translate(x,y);ctx.rotate(-.42);ctx.fillStyle='#f4f4f2';avionSil(ctx,1);ctx.restore();acabado(ctx,{vin:.3});};
function avionSil(ctx,s){ctx.scale(s,s);ctx.beginPath();ctx.ellipse(0,0,60,8,0,0,PI*2);ctx.fill();poly(ctx,[[-6,0],[14,-52],[24,-52],[16,0]]);ctx.fill();poly(ctx,[[-6,0],[14,52],[24,52],[16,0]]);ctx.fill();poly(ctx,[[-50,0],[-44,-18],[-38,-18],[-40,0]]);ctx.fill();poly(ctx,[[-50,0],[-44,18],[-38,18],[-40,0]]);ctx.fill();}
S.ciudad=(ctx,T)=>{foto(ctx,'f_satelite',T,{zoom:.12,cx:470,cy:420,dur:20});acabado(ctx,{vin:.3});};
/* mensaje que corre por el celular (aviso) */
S.aviso=(ctx,T)=>{R.dibPlaca(ctx,'sala');ctx.filter='blur(6px)';R.dibPlaca(ctx,'sala');ctx.filter='none';ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(0,0,W,H);
 ctx.save();ctx.translate(480,300);ctx.rotate(-.05);ctx.fillStyle='#111214';rr(ctx,-130,-260,260,520,34);ctx.fill();ctx.fillStyle='#e8e2d8';rr(ctx,-118,-244,236,488,24);ctx.fill();ctx.fillStyle='#2a7a5a';ctx.fillRect(-118,-244,236,52);R.texto(ctx,'Vecinos río Mapocho',0,-212,16,'#ffffff',700);
 const MS=[['Alerta: no usar agua del canal',1],['¿Alguien sabe qué pasó?',0],['Dicen que viene de la mina',1],['La municipalidad avisará hoy',0]];MS.forEach(([t,lado],i)=>{const k=ease((T-.8-i*1.6)/.4);if(k<=0)return;const y=-170+i*64;ctx.globalAlpha=k;ctx.fillStyle=lado?'#d8f8c8':'#ffffff';
  rr(ctx,lado?-24:-108,y,132,48,10);ctx.fill();ctx.fillStyle='#2a2a2a';ctx.font='600 11px system-ui,sans-serif';ctx.textAlign='left';const pal=t.split(' ');let l='',yy=y+18;for(const w of pal){if(ctx.measureText(l+w).width>118){ctx.fillText(l,(lado?-24:-108)+8,yy);l='';yy+=14;}l+=w+' ';}ctx.fillText(l,(lado?-24:-108)+8,yy);ctx.globalAlpha=1;});
 ctx.restore();fig(ctx,'tu',150,620,320,{T,gesto:'telefono'});acabado(ctx,{vin:.5});};
/* trabajo en terreno del equipo */
S.terreno=(ctx,T)=>{M.rio(ctx,T);};S.costa=(ctx,T)=>{costa(ctx,T);fig(ctx,'val',600,520,290,{T,fase:1,gesto:'muestra'});fig(ctx,'tom',740,524,300,{T,fase:2,gesto:'tablet',habla:(T%6)<3});acabado(ctx);};

/* ================= lugares del juego (draw): el equipo a la izquierda y quien habla a la derecha ================= */
const LUGAR={municipio:['municipio','sala'],predio:['predio','rio3'],lecheria:['lecheria'],humedal:['rioFoto','costa'],feria:['feria'],clinica:['clinica'],
 sala:['sala','oficina'],rio:['rio3','rioFoto'],estero:['rio3','rioFoto'],lab:['lab'],laboratorio:['lab'],planta:['tortolas'],costa:['costa'],caleta:['costa'],playa:['costa'],
 campo:['predio'],hospital:['clinica'],cesfam:['clinica'],radio:['estudio'],escuela_ext:['calle'],mina:['minaFoto'],ciudad:['calle']};
const INTER=new Set(['sala','oficina','clinica','lab','estudio']);
function fondoSet(ctx,T,set){switch(set){
 case 'rio3':return M.rio(ctx,T,{sinGente:true});case 'rioFoto':return F.rio(ctx,T,{sinGente:true});case 'minaFoto':return F.bronces(ctx,T);case 'tortolas':return fTort(ctx,T);
 case 'costa':return costa(ctx,T);case 'lecheria':return lecheria(ctx,T);
 default:if(INTER.has(set)){R.dibPlaca(ctx,set);luzInterior(ctx,T);}else placa(ctx,T,set);}}
const ROTI={},ROTN={};let ultimo='',ultimoW='',t0Lugar=0;
function lugar(place,w,st){const L=LUGAR[place];if(!L)return null;let i=0;if(L.length>1){const nodo=st&&st.node;if(ROTN[place]!==nodo){ROTN[place]=nodo;ROTI[place]=ROTI[place]==null?0:ROTI[place]+1;}i=ROTI[place]%L.length;}
 const set=L[i];const entra=place!==ultimo,npc=w!==ultimoW;ultimo=place;ultimoW=w;const m=animo(st);const EQ=['tu','val','tom'];const enEq=EQ.includes(w);const dentro=INTER.has(set);
 const yb=dentro?548:528,hh=dentro?340:312;
 return (ctx,T)=>{fondoSet(ctx,T,set);
  EQ.forEach((k,q)=>{const x0=110+q*128;const camina=entra&&T<2.6;const dx=camina?Math.min(0,-420+T*170+q*20):0;const v=vida(T,q,w===k&&!camina,m);
   fig(ctx,k,x0+dx,yb+(q%2)*6,hh,camina?{T,walk:T*7+q,fase:q}:v);});
  if(w&&w!=='narr'&&!enEq&&existe(w)){const ent=npc&&T<2;const dx=ent?Math.max(0,300-T*160):0;fig(ctx,w,800+dx,yb+4,hh,ent&&dx>0?{T,walk:T*7,flip:true}:{...vida(T,7,true,m),flip:true});}
  if(m<35){ctx.fillStyle='rgba(20,24,36,.18)';ctx.fillRect(0,0,W,H);}acabado(ctx,{vin:dentro?.42:.36});};}

/* ================= mapa: imagen satelital con el recorrido del agua ================= */
function mapa(MP,st,mide,tort){const P=(MP||[]).map(([x,y])=>[x*5,y*5]);const e=st&&st.ind?st.ind.eco:60;const rc=e>=60?'#4fb7e8':e>=40?'#d8b040':'#e0602c';
 return (ctx,T)=>{foto(ctx,'f_satelite',T,{zoom:0});ctx.fillStyle='rgba(10,16,24,.22)';ctx.fillRect(0,0,W,H);
  if(P.length>1){ctx.lineCap='round';ctx.lineJoin='round';for(const [w,a] of [[16,.18],[8,.4],[4,1]]){ctx.strokeStyle=rgba(rc,a);ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(P[0][0],P[0][1]);for(let i=1;i<P.length;i++){const a0=P[i-1],b=P[i];ctx.quadraticCurveTo(a0[0],a0[1],(a0[0]+b[0])/2,(a0[1]+b[1])/2);}ctx.lineTo(P[P.length-1][0],P[P.length-1][1]);ctx.stroke();}
   /* el agua baja: puntos que viajan por el trazado */
   const seg=[];let tot=0;for(let i=1;i<P.length;i++){const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);seg.push(d);tot+=d;}
   for(let k=0;k<26;k++){let u=((k/26+T*.04)%1)*tot,i=0;while(i<seg.length-1&&u>seg[i]){u-=seg[i];i++;}const f=u/seg[i];const x=P[i][0]+(P[i+1][0]-P[i][0])*f,y=P[i][1]+(P[i+1][1]-P[i][1])*f;blob(ctx,x,y,7,'#ffffff',.7);}
   P.forEach(([x,y],i)=>{elipse(ctx,x,y,9,9,'#ffffff');elipse(ctx,x,y,6,6,rc);if(mide&&i>0&&i<P.length-1&&i%2===1){ctx.fillStyle='#3a3a3a';ctx.fillRect(x+6,y-30,2.5,28);ctx.fillStyle='#ffd83a';poly(ctx,[[x+8.5,y-30],[x+26,y-24+Math.sin(T*3+i)*2],[x+8.5,y-18]]);ctx.fill();}});}
  if(tort){const x=288,y=70;ctx.strokeStyle='rgba(255,220,120,'+(.6+.3*Math.sin(T*2))+')';ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y,22,0,PI*2);ctx.stroke();}
  acabado(ctx,{vin:.28,grano:.03});};}

/* créditos de las fotos */
const CREDITOS=Object.assign({},F.CREDITOS,{
 f_tortolas:'Embalse Las Tórtolas (31-10-2019). Foto: WeHaKa, Wikimedia Commons, CC BY-SA 4.0. Recortada.',
 f_satelite:'Santiago y la cordillera desde el espacio. Imagen: Agencia Espacial Europea (ESA), Wikimedia Commons, uso con atribución. Recortada.',
 f_congreso:'Edificio del Congreso Nacional, Valparaíso (03-09-2023). Foto: Carlos Figueroa Rojas, Wikimedia Commons, CC BY-SA 4.0. Recortada.',
 f_cuenca:'Cuenca alta del Mapocho vista desde el espacio: Sentinel-2 cloudless 2016 de EOX IT Services GmbH (contiene datos modificados de Copernicus Sentinel 2016), CC BY 4.0 (creativecommons.org/licenses/by/4.0). Recortada, con el recorrido del agua dibujado encima.'});
const CORTO={f_mapocho:'Foto: Gatotienesueño · CC BY-SA 4.0',f_losbronces:'Foto: ErwinWoenckhaus · CC BY-SA 3.0',f_moneda:'Foto: Carlos Figueroa Rojas · CC BY-SA 4.0',
 f_tortolas:'Foto: WeHaKa · CC BY-SA 4.0',f_satelite:'Imagen: ESA · con atribución',f_congreso:'Foto: Carlos Figueroa Rojas · CC BY-SA 4.0',f_cuenca:'Imagen: Sentinel-2 cloudless 2016 de EOX · datos Copernicus · CC BY 4.0'};
function escena(kind){return S[kind]||null;}
return {escena,lugar,mapa,setTu,tu:()=>TU,CREDITOS,CORTO,S,GEN,fig,vaca,cisne,podio,micros,camara,publico,aves,mar,azar};})();
if(typeof module!=='undefined')module.exports=RE_JUEGO;

/* VIBRA · estilo realista: gato doméstico dibujado con volúmenes, pelaje con atigrado, ojos con pupila vertical.
   RE_GATO.gato(ctx,x,y,s,T,col,modo,o) dibuja de perfil mirando a la derecha (o.flip para la izquierda).
   col={pelo,raya,panza,ojo}; modo: sentado | camina | parado | echado | flaca | cae | tose | lado | come.
   Devuelve puntos útiles en pantalla: nariz, boca, ojo, pecho, pata (mano delantera), lomo. */
const RE_GATO=(()=>{const R=RE,{lg,rg,blob,blobE,sh,mix,rgba,h01}=R;const PI=Math.PI;
const ease=t=>t<0?0:t>1?1:t*t*(3-2*t);
/* una parte del cuerpo: elipse rotada con luz de arriba a la izquierda, rayas y borde de pelo */
function vol(ctx,cx,cy,rx,ry,a,col,o){o=o||{};const c=o.c||col.pelo;
 ctx.save();ctx.translate(cx,cy);ctx.rotate(a||0);
 ctx.beginPath();ctx.ellipse(0,0,rx,ry,0,0,PI*2);
 ctx.fillStyle=rg(ctx,-rx*.35,-ry*.5,Math.min(rx,ry)*.1,Math.max(rx,ry)*1.15,[[0,sh(c,.22)],[.55,c],[1,sh(c,-.35)]]);ctx.fill();
 ctx.save();ctx.clip();
 if(o.panza&&col.panza){ctx.fillStyle=rg(ctx,o.panza[0]*rx,o.panza[1]*ry,1,Math.max(rx,ry)*.9,[[0,col.panza],[.6,rgba(col.panza,.75)],[1,rgba(col.panza,0)]]);ctx.fillRect(-rx,-ry,rx*2,ry*2);}
 if(col.raya&&o.rayas!==false){const n=o.n||Math.max(3,Math.round(rx/7));ctx.strokeStyle=rgba(col.raya,.55);ctx.lineCap='round';
  for(let k=0;k<n;k++){const u=-rx+(k+.6)*(2*rx/n);ctx.lineWidth=Math.max(1.4,rx/n*.42);ctx.beginPath();ctx.moveTo(u+ry*.15,-ry*1.05);ctx.quadraticCurveTo(u-ry*.25+Math.sin(k*1.7)*2,0,u+ry*.05,ry*(.2+h01(k*7)*.35));ctx.stroke();}}
 /* pelo fino */
 ctx.globalAlpha=.18;for(let k=0;k<Math.round(rx*ry/9);k++){const px=(h01(k*13+rx)*2-1)*rx,py=(h01(k*7+ry)*2-1)*ry;if((px*px)/(rx*rx)+(py*py)/(ry*ry)>1)continue;
  ctx.strokeStyle=h01(k*3)>.5?sh(c,.4):sh(c,-.4);ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px-1.5,py+2.4);ctx.stroke();}ctx.globalAlpha=1;
 /* sombra inferior y luz de borde */
 ctx.fillStyle=lg(ctx,0,-ry,0,ry,[[0,'rgba(255,255,255,.12)'],[.55,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.28)']]);ctx.fillRect(-rx,-ry,rx*2,ry*2);
 ctx.restore();ctx.restore();}
/* pata de dos segmentos con mano o pie redondeado */
function pata(ctx,x0,y0,x1,y1,x2,y2,w,col,atras){const c=atras?sh(col.pelo,-.28):col.pelo;
 const seg=(a,b,c0,d,wa,wb)=>{const ang=Math.atan2(d-b,c0-a),nx=-Math.sin(ang),ny=Math.cos(ang);ctx.beginPath();ctx.moveTo(a+nx*wa,b+ny*wa);ctx.lineTo(c0+nx*wb,d+ny*wb);ctx.lineTo(c0-nx*wb,d-ny*wb);ctx.lineTo(a-nx*wa,b-ny*wa);ctx.closePath();
  ctx.fillStyle=lg(ctx,a+nx*wa,b+ny*wa,a-nx*wa,b-ny*wa,[[0,sh(c,.15)],[1,sh(c,-.3)]]);ctx.fill();ctx.beginPath();ctx.arc(c0,d,wb,0,PI*2);ctx.fill();};
 seg(x0,y0,x1,y1,w,w*.72);seg(x1,y1,x2,y2,w*.72,w*.58);
 if(col.raya&&!atras){ctx.strokeStyle=rgba(col.raya,.45);ctx.lineWidth=w*.35;for(let k=1;k<3;k++){const t=k/3;const px=x1+(x2-x1)*t,py=y1+(y2-y1)*t;ctx.beginPath();ctx.moveTo(px-w*.6,py-1);ctx.lineTo(px+w*.6,py+1);ctx.stroke();}}
 ctx.fillStyle=rg(ctx,x2-w*.2,y2-w*.2,1,w*1.1,[[0,sh(col.panza||c,atras?-.2:.05)],[1,sh(col.panza||c,-.3)]]);ctx.beginPath();ctx.ellipse(x2+w*.35,y2,w*.95,w*.62,0,0,PI*2);ctx.fill();}
/* cola: trazo grueso que se afina, con anillos */
function cola(ctx,pts,w,col,T,mov){const P=pts.map(([px,py],i)=>[px+Math.sin(T*1.6+i)*mov*i,py+Math.cos(T*1.3+i*.7)*mov*i*.5]);
 const N=24;const bez=t=>{const [a,b,c,d]=P;const u=1-t;return [u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*c[0]+t*t*t*d[0],u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*c[1]+t*t*t*d[1]];};
 for(let i=0;i<N;i++){const t=i/(N-1),p=bez(t);const ww=w*(1-t*.45);ctx.fillStyle=(col.raya&&i%5>2&&i>3)?sh(col.raya,.05):(i>N-4&&col.raya?col.raya:mix(sh(col.pelo,-.12),col.pelo,.5+.5*Math.sin(t*3)));
  ctx.beginPath();ctx.arc(p[0],p[1],ww,0,PI*2);ctx.fill();}
 const pe=bez(.1);blob(ctx,pe[0],pe[1]-w*.3,w*.8,'#ffffff',.06);}
/* cabeza de perfil 3/4: cráneo, mejilla, hocico, orejas, ojo, nariz y bigotes */
function cabeza(ctx,hx0,hy0,r,col,T,o){o=o||{};ctx.save();ctx.translate(hx0,hy0);ctx.rotate(o.ang||0);
 const c=col.pelo;
 /* orejas */
 for(const [ox,lean,atras] of [[-.42,-.35,true],[.18,.12,false]]){ctx.save();ctx.translate(ox*r,-r*.72);ctx.rotate(lean+(o.orejas||0));const cc=atras?sh(c,-.25):c;
  ctx.fillStyle=lg(ctx,-r*.35,0,r*.35,0,[[0,sh(cc,.1)],[1,sh(cc,-.3)]]);ctx.beginPath();ctx.moveTo(-r*.36,r*.12);ctx.quadraticCurveTo(-r*.18,-r*.55,r*.02,-r*.78);ctx.quadraticCurveTo(r*.22,-r*.4,r*.34,r*.14);ctx.closePath();ctx.fill();
  if(!atras){ctx.fillStyle=rgba('#e8a6a0',.8);ctx.beginPath();ctx.moveTo(-r*.2,r*.06);ctx.quadraticCurveTo(-r*.08,-r*.4,r*.02,-r*.6);ctx.quadraticCurveTo(r*.14,-r*.32,r*.2,r*.08);ctx.closePath();ctx.fill();
   ctx.strokeStyle=rgba('#ffffff',.5);ctx.lineWidth=.8;for(let k=0;k<4;k++){ctx.beginPath();ctx.moveTo(-r*.05+k*2,r*.02);ctx.lineTo(-r*.1+k*3,-r*.3);ctx.stroke();}}ctx.restore();}
 /* cráneo y mejilla */
 vol(ctx,0,0,r,r*.9,0,col,{n:4,panza:[.5,.7]});vol(ctx,r*.35,r*.3,r*.62,r*.5,.1,col,{rayas:false,panza:[.2,.4]});
 if(col.raya){ctx.strokeStyle=rgba(col.raya,.6);ctx.lineWidth=r*.07;ctx.lineCap='round';for(let k=0;k<3;k++){ctx.beginPath();ctx.moveTo(-r*.1+k*r*.18,-r*.85);ctx.lineTo(-r*.02+k*r*.14,-r*.45);ctx.stroke();}
  ctx.beginPath();ctx.moveTo(r*.05,r*.05);ctx.quadraticCurveTo(-r*.3,r*.1,-r*.6,r*.05);ctx.stroke();}
 /* hocico */
 const mx=r*.86,my=r*.32;ctx.fillStyle=rg(ctx,mx-r*.1,my-r*.15,1,r*.42,[[0,sh(col.panza||c,.15)],[1,sh(col.panza||c,-.18)]]);ctx.beginPath();ctx.ellipse(mx,my,r*.34,r*.27,.1,0,PI*2);ctx.fill();
 /* nariz */
 ctx.fillStyle=o.nariz||'#c87a7a';ctx.beginPath();ctx.moveTo(mx+r*.26,my-r*.14);ctx.lineTo(mx+r*.38,my-r*.06);ctx.lineTo(mx+r*.28,my+r*.04);ctx.closePath();ctx.fill();
 /* boca: cerrada, o abierta al toser, maullar o respirar con dificultad */
 const ab=o.boca||0;if(ab>0){ctx.fillStyle='#4a1a1e';ctx.beginPath();ctx.moveTo(mx+r*.2,my+r*.12);ctx.quadraticCurveTo(mx+r*.3,my+r*(.14+ab*.35),mx+r*.02,my+r*(.1+ab*.32));ctx.quadraticCurveTo(mx-r*.12,my+r*.18,mx+r*.2,my+r*.12);ctx.fill();
  ctx.fillStyle='#d8707a';ctx.beginPath();ctx.ellipse(mx+r*.08,my+r*(.14+ab*.24),r*.1,r*.04*ab+1,0,0,PI*2);ctx.fill();if(o.lengua){ctx.fillStyle='#e8808a';ctx.beginPath();ctx.ellipse(mx+r*.28,my+r*(.2+ab*.3),r*.12,r*.06,.4,0,PI*2);ctx.fill();}}
 else{ctx.strokeStyle=rgba('#3a2a2a',.6);ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(mx+r*.28,my+r*.04);ctx.quadraticCurveTo(mx+r*.22,my+r*.18,mx+r*.06,my+r*.16);ctx.stroke();}
 /* ojo almendrado */
 const ex=r*.38,ey=-r*.1,er=r*.24;const cierre=Math.max(o.cierra||0,((T*.37+(o.fase||0))%5)<.12?1:0);const hh=er*.62*(1-cierre*.9);
 ctx.fillStyle='#1a1410';ctx.beginPath();ctx.ellipse(ex,ey,er*1.08,hh+1.3,-.15,0,PI*2);ctx.fill();
 if(hh>1.2){ctx.save();ctx.beginPath();ctx.ellipse(ex,ey,er,hh,-.15,0,PI*2);ctx.clip();ctx.fillStyle=rg(ctx,ex,ey,1,er,[[0,sh(col.ojo||'#c8b83a',.25)],[.75,col.ojo||'#c8b83a'],[1,sh(col.ojo||'#c8b83a',-.4)]]);ctx.fillRect(ex-er,ey-er,er*2,er*2);
  const pw=er*(o.pupila||.22);ctx.fillStyle='#0a0806';ctx.beginPath();ctx.ellipse(ex+er*.18,ey,pw,er*.85,0,0,PI*2);ctx.fill();blob(ctx,ex-er*.15,ey-hh*.35,er*.28,'#ffffff',.85);ctx.restore();}
 ctx.strokeStyle=rgba(sh(c,-.5),.6);ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(ex,ey-1,er*1.1,hh+2,-.15,PI*1.08,PI*1.92);ctx.stroke();
 /* bigotes */
 ctx.strokeStyle='rgba(250,248,240,.75)';ctx.lineWidth=.8;for(let k=0;k<4;k++){const yy=my+r*(-.02+k*.07);ctx.beginPath();ctx.moveTo(mx+r*.1,yy);ctx.quadraticCurveTo(mx+r*.7,yy-r*.08+k*r*.06,mx+r*1.15,yy-r*.12+k*r*.14+Math.sin(T*.8+k)*1);ctx.stroke();}
 ctx.restore();
 const ca=Math.cos(o.ang||0),sa=Math.sin(o.ang||0),P=(px,py)=>[hx0+px*ca-py*sa,hy0+px*sa+py*ca];
 return {nariz:P(mx+r*.36,my-r*.06),boca:P(mx+r*.15,my+r*.18),ojo:P(ex,ey),cabeza:P(0,0)};}

/* ---------- el gato completo ---------- */
/* curva cerrada suave por los puntos (Catmull-Rom) */
function curva(ctx,P,cerrada){const n=P.length;ctx.beginPath();ctx.moveTo(P[0][0],P[0][1]);const g=i=>P[cerrada?(i+n)%n:Math.max(0,Math.min(n-1,i))];
 for(let i=0;i<(cerrada?n:n-1);i++){const p0=g(i-1),p1=g(i),p2=g(i+1),p3=g(i+2);ctx.bezierCurveTo(p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6,p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6,p2[0],p2[1]);}if(cerrada)ctx.closePath();}
/* torso: una sola silueta con luz, vientre claro, atigrado y pelo */
function torso(ctx,P,col,o){o=o||{};const c=col.pelo;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;P.forEach(([a,b])=>{x0=Math.min(x0,a);x1=Math.max(x1,a);y0=Math.min(y0,b);y1=Math.max(y1,b);});
 const w=x1-x0,h=y1-y0;curva(ctx,P,true);ctx.fillStyle=lg(ctx,0,y0,0,y1,[[0,sh(c,.14)],[.55,c],[1,sh(c,-.22)]]);ctx.fill();
 ctx.save();curva(ctx,P,true);ctx.clip();
 if(col.panza){ctx.fillStyle=lg(ctx,0,y0+h*.45,0,y1,[[0,rgba(col.panza,0)],[.6,rgba(col.panza,.8)],[1,col.panza]]);ctx.fillRect(x0,y0+h*.45,w,h*.6);
  if(o.pecho){ctx.fillStyle=rg(ctx,o.pecho[0],o.pecho[1],1,h*.5,[[0,rgba(col.panza,.95)],[1,rgba(col.panza,0)]]);ctx.fillRect(x0,y0,w,h);}}
 if(col.raya){ctx.lineCap='round';const n=Math.max(4,Math.round(w/8.5));for(let k=0;k<n;k++){const u=x0+(k+.5)*w/n;const L=h*(.45+h01(k*7+n)*.25);ctx.strokeStyle=rgba(col.raya,.5+h01(k*3)*.2);ctx.lineWidth=2.2+h01(k*5)*1.8;
   ctx.beginPath();ctx.moveTo(u+2,y0-2);ctx.bezierCurveTo(u-3,y0+L*.35,u+3,y0+L*.7,u-2+Math.sin(k)*2,y0+L);ctx.stroke();}
  ctx.strokeStyle=rgba(col.raya,.55);ctx.lineWidth=3;ctx.beginPath();P.slice(0,Math.ceil(P.length/2)).forEach(([a,b],i)=>i?ctx.lineTo(a,b+2.5):ctx.moveTo(a,b+2.5));ctx.stroke();}
 ctx.globalAlpha=.07;for(let k=0;k<Math.round(w*h/9);k++){const px=x0+h01(k*13+w)*w,py=y0+h01(k*7+h)*h;ctx.strokeStyle=h01(k*3)>.5?sh(c,.45):sh(c,-.45);ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px-1.6,py+2.6);ctx.stroke();}ctx.globalAlpha=1;
 ctx.fillStyle=rg(ctx,x0+w*.35,y0+h*.1,1,w*.6,[[0,'rgba(255,250,240,.16)'],[1,'rgba(255,250,240,0)']]);ctx.fillRect(x0,y0,w,h);
 ctx.fillStyle=lg(ctx,0,y0,0,y1,[[0,'rgba(0,0,0,0)'],[.7,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.22)']]);ctx.fillRect(x0,y0,w,h);ctx.restore();
 curva(ctx,P,true);ctx.strokeStyle=rgba(sh(c,-.5),.3);ctx.lineWidth=1;ctx.stroke();}
/* pata afinada por puntos [x,y,ancho] */
function miembro(ctx,Q,col,atras,mano){const c=atras?sh(col.pelo,-.26):col.pelo;const L=[],Rr=[];
 for(let i=0;i<Q.length;i++){const a=Q[Math.max(0,i-1)],b=Q[Math.min(Q.length-1,i+1)];const ang=Math.atan2(b[1]-a[1],b[0]-a[0]),nx=-Math.sin(ang),ny=Math.cos(ang),w=Q[i][2];L.push([Q[i][0]+nx*w,Q[i][1]+ny*w]);Rr.push([Q[i][0]-nx*w,Q[i][1]-ny*w]);}
 const pts=L.concat(Rr.reverse());curva(ctx,pts,true);const A=Q[0],B=Q[Q.length-1];ctx.fillStyle=lg(ctx,A[0]-A[2],A[1],A[0]+A[2],A[1],[[0,sh(c,.12)],[1,sh(c,-.25)]]);ctx.fill();
 if(col.raya&&!atras){ctx.save();curva(ctx,pts,true);ctx.clip();ctx.strokeStyle=rgba(col.raya,.45);ctx.lineWidth=2;for(let k=1;k<4;k++){const t=k/4.5,i=Math.floor(t*(Q.length-1)),f=t*(Q.length-1)-i,p=Q[i],q=Q[Math.min(Q.length-1,i+1)];const px=p[0]+(q[0]-p[0])*f,py=p[1]+(q[1]-p[1])*f;ctx.beginPath();ctx.moveTo(px-8,py-1.5);ctx.lineTo(px+8,py+1.5);ctx.stroke();}ctx.restore();}
 const pc=col.panza&&!atras?mix(c,col.panza,.55):sh(c,-.05);ctx.fillStyle=rg(ctx,B[0]-1,B[1]-2,1,B[2]*2.4,[[0,sh(pc,.12)],[1,sh(pc,-.25)]]);ctx.beginPath();ctx.ellipse(B[0]+(mano==null?1:mano)*B[2]*.6,B[1]-B[2]*.3,B[2]*1.55,B[2]*.95,0,0,PI*2);ctx.fill();}
/* cola afinada por una curva de 4 puntos */
function cola(ctx,P0,w,col,T,mov){const P=P0.map(([px,py],i)=>[px+Math.sin(T*1.5+i*.8)*mov*i,py+Math.cos(T*1.2+i*.7)*mov*i*.6]);
 const bez=t=>{const [a,b,c,d]=P;const u=1-t;return [u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*c[0]+t*t*t*d[0],u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*c[1]+t*t*t*d[1]];};
 const Q=[];for(let i=0;i<=14;i++){const t=i/14,p=bez(t);Q.push([p[0],p[1],w*(1-t*.55)]);}
 const L=[],Rr=[];for(let i=0;i<Q.length;i++){const a=Q[Math.max(0,i-1)],b=Q[Math.min(Q.length-1,i+1)];const ang=Math.atan2(b[1]-a[1],b[0]-a[0]),nx=-Math.sin(ang),ny=Math.cos(ang);L.push([Q[i][0]+nx*Q[i][2],Q[i][1]+ny*Q[i][2]]);Rr.push([Q[i][0]-nx*Q[i][2],Q[i][1]-ny*Q[i][2]]);}
 const e=Q[Q.length-1];const pts=L.concat([[e[0]+(e[0]-Q[12][0])*.8,e[1]+(e[1]-Q[12][1])*.8]],Rr.reverse());curva(ctx,pts,true);
 ctx.fillStyle=lg(ctx,P[0][0],P[0][1]-w,P[0][0],P[0][1]+w,[[0,sh(col.pelo,.1)],[1,sh(col.pelo,-.25)]]);ctx.fill();
 if(col.raya){ctx.save();curva(ctx,pts,true);ctx.clip();for(let k=2;k<=14;k+=2.6){const i=Math.floor(k),p=Q[i];ctx.fillStyle=rgba(col.raya,.75);ctx.beginPath();ctx.arc(p[0],p[1],p[2]*1.3,0,PI*2);ctx.fill();ctx.fillStyle=lg(ctx,p[0],p[1]-p[2],p[0],p[1]+p[2],[[0,sh(col.pelo,.1)],[1,sh(col.pelo,-.25)]]);
   const q=Q[Math.min(14,i+1)];ctx.beginPath();ctx.arc((p[0]+q[0])/2+(q[0]-p[0]),(p[1]+q[1])/2+(q[1]-p[1]),p[2]*1.3,0,PI*2);ctx.fill();}
  ctx.fillStyle=rgba(col.raya,.85);const pe=Q[13];ctx.beginPath();ctx.arc(pe[0],pe[1],pe[2]*2,0,PI*2);ctx.fill();ctx.restore();}}
function gato(ctx,x,y,s,T,col,modo,o){o=o||{};col=col||{pelo:'#8d929c',raya:'#5c616b',panza:'#d9d4cc',ojo:'#c9d65a'};modo=modo||'sentado';
 const r=Math.sin(T*(o.fr||1.6)*PI)*(o.amp||1);/* respiración */
 ctx.save();ctx.translate(x,y);if(o.flip)ctx.scale(-s,s);else ctx.scale(s,s);
 const bajo=['echado','tose','lado','cae','come'].includes(modo);blobE(ctx,0,1,bajo?48:36,6,'#000000',.32);
 let pts={},pec=[10,-32],pa=[20,-4];const fl=modo==='flaca';
 if(modo==='sentado'){
  cola(ctx,[[-24,-4],[-30,4],[0,6],[24,2]],3.6,col,T,.2);
  miembro(ctx,[[9,-26,4.5],[10,-13,3.6],[11,-2,3.2]],col,true);
  torso(ctx,[[6,-56],[17,-50],[21,-38],[20,-22],[17,-8],[14,-2],[-2,-1],[-20,-1],[-30,-9],[-30,-22],[-22,-33],[-10,-42],[-2,-52]].map(([a,b])=>[a,b+(b<-30?r*.5:0)]),col,{pecho:[17,-36]});
  miembro(ctx,[[-6,-6,4],[-2,-3,3.5],[2,-2,3.2]],col,false);
  miembro(ctx,[[15,-26,4.8],[16,-13,3.8],[17,-2,3.4]],col,false);
  pts=cabeza(ctx,13,-60,12,col,T,{...o,ang:o.mira||0});pec=[16,-34];pa=[17,-2];}
 else if(modo==='camina'||modo==='parado'||fl){
  const cam=modo==='camina',w=cam?T*(o.vel||5):0,sw=k=>cam?Math.sin(w+k):0,f=fl?1:0;
  cola(ctx,[[-36,-44],[-52,-48],[-60,-70],[-50,-86]],3.6,col,T,cam?.5:.25);
  const del=(bx,by,ph,atras)=>{const a=sw(ph)*.35;const ex=bx+Math.sin(a)*9,ey=by+14,px=bx+Math.sin(a)*17,py=Math.min(-1,-1-Math.max(0,Math.cos(w+ph))*(cam?4:0));miembro(ctx,[[bx,by,6.2-f],[ex,ey,4],[px,py+.5,3.3]],col,atras);};
  const tra=(bx,by,ph,atras)=>{const a=sw(ph)*.35;const kx=bx+6+Math.sin(a)*6,ky=by+12,hx=bx-6+Math.sin(a)*12,hy=by+25,px=bx-2+Math.sin(a)*16,py=Math.min(-1,-1-Math.max(0,Math.cos(w+ph))*(cam?4:0));miembro(ctx,[[bx,by,8.5-f*2],[kx,ky,5.2-f],[hx,hy,3.4],[px,py+.5,3.2]],col,atras);};
  tra(-24,-36,PI,true);del(16,-34,0,true);
  torso(ctx,[[34,-54],[20,-56],[2,-53+f*2],[-16,-53+f*3],[-30,-52],[-39,-44],[-37,-31],[-26,-27+f*3],[-4,-24-f*6],[14,-25-f*3],[28,-29],[36,-40]].map(([a,b])=>[a,b+(b<-40?r*.4:0)]),col,{pecho:[32,-38]});
  tra(-28,-36,0,false);del(22,-34,PI,false);
  if(fl){ctx.strokeStyle=rgba(sh(col.pelo,-.55),.32);ctx.lineWidth=1.3;for(let k=0;k<4;k++){ctx.beginPath();ctx.arc(2+k*6,-37,10,PI*.25,PI*.75);ctx.stroke();}ctx.beginPath();ctx.arc(-28,-44,8,PI*1.1,PI*1.7);ctx.stroke();}
  pts=cabeza(ctx,40,fl?-48:-58,12,col,T,{...o,ang:fl?.35:(o.mira||0)+(cam?Math.sin(w*2)*.03:0),cierra:fl?.45:o.cierra});pec=[30,-38];pa=[24,-2];}
 else if(modo==='echado'||modo==='tose'||modo==='come'){
  const tos=modo==='tose',come=modo==='come';
  cola(ctx,[[-38,-6],[-46,4],[-10,7],[22,3]],3.6,col,T,.1);
  torso(ctx,[[32,-6],[36,-18],[30,-30],[12,-33+r*.5],[-10,-32+r*.5],[-28,-28],[-41,-17],[-38,-4],[-20,-1],[10,-1]],col,{pecho:[30,-14]});
  if(come){miembro(ctx,[[28,-18,5],[34,-9,3.8],[38,-1,3.2]],col,false);}
  else if(o.estira){ctx.fillStyle=rg(ctx,31,-3,1,9,[[0,sh(col.panza||col.pelo,.1)],[1,sh(col.panza||col.pelo,-.22)]]);ctx.beginPath();ctx.ellipse(31,-2.5,9,4.2,0,0,PI*2);ctx.fill();miembro(ctx,[[24,-12,5.4],[44,-6,4],[62,-2.5,3.3]],col,false);}
  else{ctx.fillStyle=rg(ctx,38,-6,1,10,[[0,sh(col.panza||col.pelo,.12)],[1,sh(col.panza||col.pelo,-.22)]]);ctx.beginPath();ctx.ellipse(37,-4,10,4.8,0,0,PI*2);ctx.fill();ctx.beginPath();ctx.ellipse(31,-2.5,9,4.2,0,0,PI*2);ctx.fill();}
  ctx.fillStyle=rgba(sh(col.pelo,-.3),.5);ctx.beginPath();ctx.ellipse(-24,-6,9,4,0,0,PI*2);ctx.fill();
  if(tos)pts=cabeza(ctx,46,-19,11.5,col,T,{...o,ang:.2,boca:o.boca==null?.7:o.boca,cierra:.55,orejas:-.25});
  else if(come)pts=cabeza(ctx,44,-12,11.5,col,T,{...o,ang:.75,cierra:.3});
  else pts=cabeza(ctx,34,-38,12,col,T,{...o,ang:o.mira||0});pec=[22,-18];pa=o.estira?[62,-3]:[36,-3];}
 else if(modo==='cae'){/* tromboembolismo: patas traseras extendidas y sin movimiento, se sostiene con las delanteras */
  cola(ctx,[[-34,-6],[-48,-1],[-64,1],[-80,3]],3.4,col,T,0);
  miembro(ctx,[[-26,-8,6],[-44,-4,4.2],[-60,-2,3.2]],col,true,-1);
  miembro(ctx,[[24,-26,5],[25,-12,3.8],[26,-1.5,3.2]],col,true);
  torso(ctx,[[30,-48],[36,-36],[32,-22],[16,-12],[-6,-5],[-26,-3],[-38,-7],[-36,-16],[-18,-20],[0,-28+r*.5],[14,-40+r*.5]],col,{pecho:[32,-32]});
  miembro(ctx,[[-24,-6,6.5],[-42,-1,4.4],[-58,1,3.4]],col,false,-1);
  miembro(ctx,[[30,-26,5.2],[31,-12,4],[32,-1.5,3.4]],col,false);
  pts=cabeza(ctx,36,-56,12,col,T,{...o,ang:-.12,boca:o.boca==null?(Math.sin(T*1.4)>.3?.8:.25):o.boca,cierra:.1,pupila:.6,orejas:-.3});pec=[28,-30];pa=[32,-2];}
 else if(modo==='lado'){/* acostado de lado, muy débil */
  cola(ctx,[[-36,-6],[-52,-3],[-64,1],[-78,3]],3.4,col,T,.03);
  miembro(ctx,[[-24,-8,6],[-38,-4,4],[-50,-1,3.2]],col,true,-1);miembro(ctx,[[22,-8,4.6],[34,-4,3.6],[46,-1,3]],col,true);
  torso(ctx,[[38,-10],[30,-22],[10,-27+r*.6],[-16,-26+r*.6],[-34,-20],[-40,-8],[-30,-2],[0,-1],[26,-2]],col,{pecho:[30,-12]});
  miembro(ctx,[[-20,-6,6.4],[-34,-1,4.2],[-48,2,3.3]],col,false,-1);miembro(ctx,[[26,-6,4.8],[38,-2,3.8],[50,1,3.1]],col,false);
  pts=cabeza(ctx,44,-14,11.5,col,T,{...o,ang:.35,cierra:.75});pec=[24,-14];pa=[50,1];}
 ctx.restore();
 const M=p=>p?[x+(o.flip?-1:1)*p[0]*s,y+p[1]*s]:null;const out={};for(const k in pts)out[k]=M(pts[k]);
 out.pecho=M(pec);out.pata=M(pa);out.lomo=M([-4,bajo?-30:-54]);return out;}
/* jaula de transporte con el gato adentro (vista de frente) */
function transportadora(ctx,x,y,s,T,col,dentro){ctx.save();ctx.translate(x,y);ctx.scale(s,s);blobE(ctx,0,2,60,8,'#000000',.3);
 ctx.fillStyle=lg(ctx,-56,0,56,0,[[0,'#6a6e78'],[.4,'#9aa0aa'],[1,'#5a5e68']]);R.rr(ctx,-56,-70,112,70,12);ctx.fill();ctx.fillStyle='#4a4e58';ctx.fillRect(-56,-38,112,4);
 ctx.fillStyle='#1a1c20';R.rr(ctx,-36,-60,72,54,8);ctx.fill();if(dentro){gato(ctx,0,-10,.7,T,col,'echado',{});}
 ctx.strokeStyle='#c8ccd2';ctx.lineWidth=2;for(let k=0;k<7;k++){ctx.beginPath();ctx.moveTo(-32+k*10.6,-58);ctx.lineTo(-32+k*10.6,-8);ctx.stroke();}ctx.beginPath();ctx.moveTo(-34,-34);ctx.lineTo(34,-34);ctx.stroke();
 ctx.fillStyle='#3a3e46';R.rr(ctx,-20,-82,40,12,5);ctx.fill();ctx.restore();}
return {gato,cabeza,transportadora,miembro,torso,curva};})();
if(typeof module!=='undefined')module.exports=RE_GATO;

/* VIBRA · estilo realista de los juegos de Farmacología (ATE, ERC, VIF, CERIF y asma).
   Lugares pintados de la clínica y la casa, el gato de cada caso dibujado con volumen, el ABCDE de cerca y el mapa de la ciudad.
   Misma interfaz que RE_JUEGO: escena(kind), lugar(place,w,st), mapa(MP,st,mide), setTu, tu, CREDITOS, CORTO. */
const RE_FARMA=(()=>{const R=RE,{W,H,lg,rg,blob,blobE,elipse,sh,mix,rgba,h01,poly,rr}=R;const G=RE_GATO,J=RE_JUEGO;const PI=Math.PI;
const META=(typeof RE_META!=='undefined')?RE_META:{};
const ease=t=>t<0?0:t>1?1:t*t*(3-2*t),ss=(a,b,v)=>ease((v-a)/(b-a));
const AR0=()=>(typeof window!=='undefined'&&window.__ARTE)||{};
const fig=(ctx,k,x,y,h,o)=>J.fig(ctx,k,x,y,h,o);
const existe=k=>{if(!k||k==='narr')return false;if(k==='tu')return true;const RT=(AR0().RETRATOS)||(typeof RETRATOS!=='undefined'?RETRATOS:null);return !!(RT&&RT.PJ&&RT.PJ[k]);};
function vida(T,q,habla,animo){const hab=habla&&((T+q*1.3)%6)<4.2;const g=hab?'habla':(['frente','cruzados','frente','brazos'][Math.floor(R.suave(T,5,q*17)*3.99)]);
 return {T,fase:q*1.7,habla:hab,gesto:animo<35&&!hab?'cruzados':g,serio:animo<35,animo,mira:Math.sin(T*.4+q)*.05};}
function animo(st){if(!st||!st.ind)return 60;const v=Object.values(st.ind).filter(x=>typeof x==='number');return v.length?v.reduce((a,b)=>a+b,0)/v.length:60;}
function acabado(ctx,o){R.acabado(ctx,Object.assign({vin:.38,grano:.05},o||{}));}
function luz(ctx,T){ctx.globalCompositeOperation='screen';blobE(ctx,480,110,540,250,'#fff4e0',.1+.02*Math.sin(T*.7));ctx.globalCompositeOperation='source-over';}
const fondo=(ctx,n)=>{if(!R.dibPlaca(ctx,n)){ctx.fillStyle='#2a2e34';ctx.fillRect(0,0,W,H);}};
const noche=(ctx,k)=>{ctx.fillStyle='rgba(8,12,34,'+(k==null?.5:k)+')';ctx.fillRect(0,0,W,H);};

/* ---------- los gatos de cada caso ---------- */
const C={greta:{pelo:'#8d929c',raya:'#5c616b',panza:'#d9d4cc',ojo:'#c9d65a'},tito:{pelo:'#d8873a',raya:'#a85a24',panza:'#f4e2c8',ojo:'#7ac84a'},
 ramon:{pelo:'#6a6a6a',raya:'#3a3a3a',panza:'#b8b0a8',ojo:'#e8d040'},nube:{pelo:'#e8e4dc',raya:'#cfc6b8',panza:'#f6f2ea',ojo:'#7ab8e0'},
 pim:{pelo:'#2a2624',raya:'#1a1614',panza:'#4a4440',ojo:'#e8d040'},canela:{pelo:'#c8803e',raya:'#9a5a28',panza:'#f0dcc0',ojo:'#d8c040'},
 calle:{pelo:'#7a6248',raya:'#3a2c1e',panza:'#b8a488',ojo:'#d8b83a'}};
const JUEGOS={
 ate:{eq:['tu','pam','val'],gato:C.greta,ateUrg:true,modo:(fl,a)=>(fl.includes('ate')&&!fl.includes('alta'))?'cae':(a<40?'echado':'sano'),ruta:[30,82,120,30],camino:['ate'],mide:[0,3]},
 erc:{eq:['tu','jav','car'],gato:C.tito,cuenco:true,modo:(fl,a)=>a<35?'echado':a<55?'flaca':'sano',ruta:[30,82,150,58],camino:['crisis'],mide:[0,2]},
 vif:{eq:['tu','pau','fra'],gato:C.ramon,cuenco:true,modo:(fl,a)=>a<35?'echado':a<55?'flaca':'sano',ruta:[30,82,150,58],camino:['recaida'],mide:[0,2]},
 crf:{eq:['tu','jav','ant'],gato:C.tito,varios:true,modo:(fl,a)=>a<35?'echado':a<50?'flaca':'sano',ruta:[40,40,150,58],camino:['recaida'],mide:[0,2]},
 asma:{eq:['tu','fer','iso'],gato:C.canela,cuenco:true,estufa:true,modo:(fl,a)=>a<35?'echado':a<55?'flaca':'sano',ruta:[30,82,150,58],camino:['recaida'],mide:[0,2]}};
const ID=(typeof window!=='undefined'&&window.VIBRA_GUIA&&window.VIBRA_GUIA.id)||'ate';const CF=JUEGOS[ID]||JUEGOS.ate;

/* objetos de la casa */
function cuenco(ctx,x,y,s,T,agua){ctx.save();ctx.translate(x,y);ctx.scale(s,s);blobE(ctx,0,3,26,5,'#000',.3);ctx.fillStyle=lg(ctx,-22,0,22,0,[[0,'#2a4a7a'],[.4,'#5a8ac8'],[1,'#22406a']]);
 ctx.beginPath();ctx.moveTo(-22,-8);ctx.lineTo(22,-8);ctx.lineTo(17,2);ctx.lineTo(-17,2);ctx.closePath();ctx.fill();ctx.fillStyle='#8ac0e8';ctx.beginPath();ctx.ellipse(0,-8,22,4.5,0,0,PI*2);ctx.fill();
 if(agua!==false){ctx.fillStyle=rgba('#cfe8f6',.9);ctx.beginPath();ctx.ellipse(0,-7.5,18,3.4,0,0,PI*2);ctx.fill();for(let k=0;k<2;k++){const ph=(T*.8+k*.5)%1;ctx.strokeStyle=rgba('#ffffff',.6*(1-ph));ctx.lineWidth=.8;ctx.beginPath();ctx.ellipse(4,-7.5,4+ph*12,1+ph*2.4,0,0,PI*2);ctx.stroke();}}ctx.restore();}
function camaGato(ctx,x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);blobE(ctx,0,4,62,10,'#000',.3);ctx.fillStyle=lg(ctx,0,-26,0,4,[[0,'#b8946a'],[1,'#7a5a3a']]);ctx.beginPath();ctx.ellipse(0,-8,60,18,0,0,PI*2);ctx.fill();
 ctx.fillStyle=lg(ctx,0,-20,0,0,[[0,'#e8dcc8'],[1,'#c8b89c']]);ctx.beginPath();ctx.ellipse(0,-12,46,11,0,0,PI*2);ctx.fill();ctx.restore();}
function arenero(ctx,x,y,s,T,mojado){ctx.save();ctx.translate(x,y);ctx.scale(s,s);blobE(ctx,0,3,60,7,'#000',.3);ctx.fillStyle=lg(ctx,-56,0,56,0,[[0,'#3a6a5a'],[.5,'#5a9a84'],[1,'#2e5a4a']]);
 ctx.beginPath();ctx.moveTo(-56,-26);ctx.lineTo(56,-26);ctx.lineTo(50,2);ctx.lineTo(-50,2);ctx.closePath();ctx.fill();ctx.fillStyle='#d8ccb0';ctx.beginPath();ctx.ellipse(0,-26,54,9,0,0,PI*2);ctx.fill();
 for(let k=0;k<40;k++){ctx.fillStyle=rgba('#a89a7a',.5);ctx.fillRect(-46+h01(k*7)*92,-30+h01(k*3)*8,1.5,1.5);}
 if(mojado)for(let k=0;k<6;k++){const px=-36+k*15+h01(k)*6,py=-27+h01(k*5)*4;ctx.fillStyle=rgba('#8a7650',.85);ctx.beginPath();ctx.ellipse(px,py,7+h01(k*9)*4,3,0,0,PI*2);ctx.fill();}ctx.restore();}
function estufa(ctx,T,prendida){const m=META.vcasa||{};const [ex,ey]=m.estufa||[150,300];if(!prendida)return;
 const f=.8+.2*Math.sin(T*9)+.1*Math.sin(T*23);ctx.save();ctx.beginPath();R.rr(ctx,ex-42,ey+26,84,64,6);ctx.clip();ctx.fillStyle='#1a0a04';ctx.fillRect(ex-42,ey+26,84,64);
 for(let k=0;k<7;k++){const fx=ex-30+k*10,hh=30+18*Math.sin(T*7+k*1.7);ctx.fillStyle=rg(ctx,fx,ey+86,1,hh,[[0,'#fff0a0'],[.4,'#ff9a2a'],[1,'rgba(200,40,10,0)']]);ctx.beginPath();ctx.ellipse(fx,ey+86-hh*.4,8,hh*.6,0,0,PI*2);ctx.fill();}ctx.restore();
 ctx.globalCompositeOperation='screen';blobE(ctx,ex,ey+120,170,60,'#ff8a30',.22*f);blob(ctx,ex,ey+58,90,'#ff9a40',.12*f);ctx.globalCompositeOperation='source-over';}
function humo(ctx,x,y,T,n,c,alto,ancho,a){for(let k=0;k<n;k++){const ph=((T*.18+k/n)%1);const e=Math.sin(ph*PI);blob(ctx,x+Math.sin(T*.7+k*1.3)*14*ph+ph*(ancho||30),y-ph*alto,12+ph*46,c,e*(a||.38));}}
function bruma(ctx,a){ctx.fillStyle=lg(ctx,0,0,0,H,[[0,'rgba(150,154,162,'+a+')'],[.6,'rgba(150,154,162,'+(a*.5)+')'],[1,'rgba(150,154,162,0)']]);ctx.fillRect(0,0,W,H);}
function ventanaNoche(ctx){const m=META.vcasa||{};const [vx,vy,vw,vh]=m.ventana||[540,70,260,200];ctx.fillStyle=lg(ctx,0,vy,0,vy+vh,[[0,'#0a1230'],[1,'#1a2448']]);ctx.fillRect(vx,vy,vw,vh);for(let k=0;k<14;k++)blob(ctx,vx+h01(k*7)*vw,vy+h01(k*3)*vh*.6,1.8,'#ffffff',.7);ctx.fillStyle='rgba(6,10,20,.6)';for(let k=0;k<4;k++)blob(ctx,vx+30+k*70,vy+vh-10,50,'#050810',.8);}
/* puntero de quien escucha o examina */
function fonendo(ctx,de,a,T){ctx.strokeStyle='#2a2e34';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(de[0],de[1]);ctx.bezierCurveTo(de[0]+30,de[1]+40,a[0]-40,a[1]-10,a[0],a[1]);ctx.stroke();
 ctx.fillStyle=lg(ctx,a[0]-7,a[1]-7,a[0]+7,a[1]+7,[[0,'#f0f2f4'],[1,'#8a929a']]);ctx.beginPath();ctx.arc(a[0],a[1],7,0,PI*2);ctx.fill();ctx.fillStyle='#2a2e34';ctx.beginPath();ctx.arc(a[0],a[1],3.5,0,PI*2);ctx.fill();}
/* mano con guante de nitrilo que entra desde el borde */
function mano(ctx,x,y,ang,o){o=o||{};const c=o.c||'#7a6ad0';ctx.save();ctx.translate(x,y);ctx.rotate(ang);
 ctx.fillStyle=lg(ctx,0,-22,0,22,[[0,o.manga||'#3b6fb0'],[1,sh(o.manga||'#3b6fb0',-.3)]]);ctx.fillRect(-600,-24,560,48);
 ctx.fillStyle=lg(ctx,0,-18,0,18,[[0,sh(c,.2)],[1,sh(c,-.25)]]);R.rr(ctx,-60,-17,40,34,10);ctx.fill();
 ctx.beginPath();ctx.ellipse(-8,0,24,19,0,0,PI*2);ctx.fill();
 for(let k=0;k<4;k++){const yy=-13+k*8.5,L=(o.pinza&&k>1?14:26)-Math.abs(k-1.5)*3;R.rr(ctx,8,yy-3.6,L,7.4,3.7);ctx.fill();}
 R.rr(ctx,-14,-26,10,24,5);ctx.fill();ctx.fillStyle='rgba(255,255,255,.25)';ctx.beginPath();ctx.ellipse(-12,-8,14,5,-.2,0,PI*2);ctx.fill();ctx.restore();}
/* lupa circular con detalle de cerca */
function lupa(ctx,cx,cy,r,dib,tit){ctx.save();blob(ctx,cx+6,cy+10,r*1.15,'#000',.35);ctx.beginPath();ctx.arc(cx,cy,r,0,PI*2);ctx.clip();ctx.fillStyle='#2a2024';ctx.fillRect(cx-r,cy-r,r*2,r*2);dib(cx,cy,r);ctx.restore();
 ctx.lineWidth=6;ctx.strokeStyle='#f4f2ec';ctx.beginPath();ctx.arc(cx,cy,r,0,PI*2);ctx.stroke();if(tit){ctx.font='700 15px system-ui,sans-serif';const w=ctx.measureText(tit).width+18;ctx.fillStyle='rgba(10,14,20,.7)';R.rr(ctx,cx-w/2,cy+r+8,w,24,12);ctx.fill();R.texto(ctx,tit,cx,cy+r+25,15,'#ffffff',700);}}

/* ---------- lugares ---------- */
const PLACA={consulta:'vconsulta',urgencia:'vurgencia',hosp:'vhosp',pabellon:'vpabellon',casa:'vcasa',laboratorio:'lab',lab:'lab',sala:'sala',hospital:'vhosp',clinica:'vconsulta'};
const DENTRO=new Set(Object.keys(PLACA));
/* puestos del equipo y de quien habla en cada lugar (x de pantalla) */
const PUESTOS={consulta:{eq:[100,215,330],npc:860},urgencia:{eq:[90,195,300],npc:860},hosp:{eq:[620,735,850],npc:100},pabellon:{eq:[140,250,820],npc:900},
 casa:{eq:[300,410,520],npc:880},laboratorio:{eq:[640,755,870],npc:520},lab:{eq:[640,755,870],npc:520},sala:{eq:[150,370,590],npc:820}};
function gatoEn(ctx,place,T,st){const s=st||{flags:[],ind:{ani:70}};const fl=s.flags||[];const a=(s.ind&&s.ind.ani)||70;const muerto=fl.includes('muerte')||fl.includes('eutanasia');
 if(muerto&&place!=='consulta')return;const cg=CF.gato;let modo=CF.modo(fl,a);const sano=modo==='sano';
 const mesaG=(set,x,y,sc,m)=>{const md=META[set]||{};const mm=md.mesa||[x,y];G.gato(ctx,mm[0]+(x||0),mm[1],sc,T,cg,m,{});};
 if(CF.varios&&place==='casa'){const enf=a<50,grave=a<35;const m=META.vcasa||{};cuenco(ctx,690,512,1.3,T);
  if(!grave){const d=(T*22)%1100;G.gato(ctx,1000-d,522,1.45,T,C.pim,'camina',{flip:true});}else{camaGato(ctx,820,520,1.4);G.gato(ctx,820,510,1.35,T,C.pim,'echado',{});}
  G.gato(ctx,640,502,1.4,T,C.greta,enf?'echado':'sentado',{flip:true});G.gato(ctx,240,514,1.45,T,C.tito,grave?'echado':enf?'flaca':'sentado',{});
  if(!(muerto&&fl.includes('eutanasia')))G.gato(ctx,470,404,1.2,T,C.nube,enf?'echado':'sentado',{});return;}
 if(CF.varios){const tito=C.tito,greta=C.greta,nube=C.nube;const enf=a<50,grave=a<35;
  if(place==='consulta'||place==='laboratorio'){if(place==='laboratorio')G.gato(ctx,360,346,1.5,T,tito,grave?'echado':'sentado',{});else mesaG('vconsulta',-10,0,1.75,grave?'echado':enf?'flaca':'sentado');}
  else if(place==='urgencia'||place==='pabellon')mesaG(place==='urgencia'?'vurgencia':'vpabellon',-20,0,1.75,place==='pabellon'?'lado':'echado');
  else if(place==='hosp'){const j=(META.vhosp||{}).jaula||[290,250,172,142];G.gato(ctx,j[0]+j[2]/2,j[1]+j[3]-30,1.35,T,tito,'echado',{});}
  else if(place==='sala')G.transportadora(ctx,860,522,1.5,T,nube,true);return;}
 if(place==='consulta')mesaG('vconsulta',-10,0,1.75,muerto?'lado':sano?'sentado':modo);
 else if(place==='laboratorio'||place==='lab')G.gato(ctx,360,346,1.5,T,cg,sano?'sentado':modo==='cae'?'echado':modo,{});
 else if(place==='casa'){if(CF.cuenco)cuenco(ctx,700,514,1.3,T);if(sano){const d=(T*22)%1150;G.gato(ctx,1020-d,524,1.55,T,cg,'camina',{flip:true});}else{camaGato(ctx,720,522,1.45);G.gato(ctx,720,512,1.4,T,cg,modo==='flaca'?'echado':modo,{});}}
 else if(place==='urgencia')mesaG('vurgencia',-20,0,1.75,CF.ateUrg?'cae':(modo==='sano'?'echado':modo==='flaca'?'echado':modo));
 else if(place==='pabellon')mesaG('vpabellon',-20,0,1.75,'lado');
 else if(place==='hosp'){const j=(META.vhosp||{}).jaula||[290,250,172,142];G.gato(ctx,j[0]+j[2]/2,j[1]+j[3]-30,1.35,T,cg,a<35?'lado':'echado',{});}
 else if(place==='sala')G.transportadora(ctx,860,522,1.5,T,cg,true);}
const ROTI={};let ultimo='',ultimoW='';
function lugar(place,w,st){const n=PLACA[place];if(!n)return null;const P=PUESTOS[place]||PUESTOS.consulta;const entra=place!==ultimo,npc=w!==ultimoW;ultimo=place;ultimoW=w;const m=animo(st);
 const EQ=CF.eq;const enEq=EQ.includes(w);const fl=(st&&st.flags)||[];const yb=548,hh=340;
 return (ctx,T)=>{fondo(ctx,n);luz(ctx,T);
  if(place==='casa'&&CF.estufa){estufa(ctx,T,!fl.includes('estufa_ok')||true);if(!fl.includes('sin_humo'))humo(ctx,170,300,T,7,'#8a8f9e',260,60);if(!fl.includes('estufa_ok'))humo(ctx,190,330,T,4,'#9a9aa0',90,40);}
  const gatoDelante=place==='casa';if(!gatoDelante)gatoEn(ctx,place,T,st);
  EQ.forEach((k,q)=>{const x0=P.eq[q];const camina=entra&&T<2.6;const dir=x0>480?1:-1;const dx=camina?(dir<0?Math.min(0,-420+T*170+q*20):Math.max(0,420-T*170-q*20)):0;const v=vida(T,q,w===k&&!camina,m);
   fig(ctx,k,x0+dx,yb+(q%2)*6,hh,camina?{T,walk:T*7+q,fase:q,flip:dir>0}:{...v,flip:x0>480});});
  if(w&&!enEq&&existe(w)){const ent=npc&&T<2;const xn=P.npc;const dir=xn>480?1:-1;const dx=ent?dir*Math.max(0,300-T*160):0;fig(ctx,w,xn+dx,yb+4,hh,ent&&dx!==0?{T,walk:T*7,flip:dir>0}:{...vida(T,7,true,m),flip:xn>480});}
  if(gatoDelante)gatoEn(ctx,place,T,st);
  if(m<35){ctx.fillStyle='rgba(20,24,36,.18)';ctx.fillRect(0,0,W,H);}acabado(ctx,{vin:.42});};}

/* ---------- reunión del equipo ---------- */
function mesa(ctx,T){fondo(ctx,'sala');luz(ctx,T);const md=META.sala||{};const [px,py,pw,ph]=md.pantalla||[640,92,250,140];
 ctx.fillStyle='#f4f2ec';ctx.fillRect(px,py,pw,ph);R.texto(ctx,'Prioridades',px+pw/2,py+24,16,'#1a2a4a',800);
 const col=['#ffe27a','#9ad8f0','#c8f0a0','#f8b8c8','#ffc890'];for(let k=0;k<5;k++){const t=ease((T-1-k*.9)/.6);if(t<=0)continue;const nx=px+14+(k%3)*78,ny=py+36+Math.floor(k/3)*50;
  ctx.save();ctx.translate(nx+30,ny+20);ctx.rotate((h01(k*7)-.5)*.12);ctx.scale(t,t);blob(ctx,2,4,30,'#000',.12);ctx.fillStyle=col[k];ctx.fillRect(-30,-20,60,40);ctx.fillStyle='rgba(60,60,60,.5)';ctx.fillRect(-22,-8,40,3);ctx.fillRect(-22,0,30,3);ctx.restore();}
 const g=[...CF.eq.slice(1),'tu',...['die','mar','rau','isa','eli','dav','car','and','cam'].filter(existe).slice(0,2)];const n=g.length,hab=Math.floor(T/4)%n;
 g.forEach((k,q)=>{const x=150+q*(660/(n-1));fig(ctx,k,x,540+(q%2)*8,330,{...vida(T,q,q===hab,60),flip:x>480});});acabado(ctx);}

/* ---------- animación de entrada de cada caso ---------- */
/* ATE: un soplo en el control anual */
function soplo(ctx,T){const md=META.vconsulta||{};const [mx,my]=md.mesa||[560,330];fondo(ctx,'vconsulta');luz(ctx,T);
 fig(ctx,'sof',860,552,340,{...vida(T,1,T<5,60),flip:true});
 const g=G.gato(ctx,mx-10,my,1.75,T,C.greta,'sentado',{mira:T>3&&T<9?.15:0});
 const escucha=T>3;fig(ctx,'tu',300,548,340,{T,fase:.4,gesto:escucha?'muestra':'frente',mira:.05});
 if(escucha){fonendo(ctx,[370,300],[g.pecho[0]-2,g.pecho[1]+2],T);}
 if(T>6){const a=ss(6,7,T);ctx.globalAlpha=a;lupa(ctx,170,150,104,(cx,cy,r)=>{ctx.fillStyle='#0c141c';ctx.fillRect(cx-r,cy-r,2*r,2*r);ctx.strokeStyle='rgba(60,120,90,.35)';ctx.lineWidth=1;for(let k=-4;k<=4;k++){ctx.beginPath();ctx.moveTo(cx-r,cy+k*22);ctx.lineTo(cx+r,cy+k*22);ctx.stroke();}
   ctx.strokeStyle='#5af0a0';ctx.lineWidth=2.4;ctx.beginPath();for(let i=0;i<=2*r;i+=2){const t=((i/2/r)*2+T*.8)%1;let v=0;if(t<.06)v=-30*Math.sin(t/.06*PI);else if(t>.1&&t<.42)v=(Math.sin(t*90)*7)*(t<.4?1:0);else if(t>.42&&t<.48)v=-22*Math.sin((t-.42)/.06*PI);else if(t>.62&&t<.68)v=-14*Math.sin((t-.62)/.06*PI);
    const yy=cy+v;i?ctx.lineTo(cx-r+i,yy):ctx.moveTo(cx-r+i,yy);}ctx.stroke();
   R.texto(ctx,'S1',cx-r+18,cy-44,13,'#9af0c0',700,'left');R.texto(ctx,'soplo',cx-24,cy-30,13,'#ffd08a',700);R.texto(ctx,'galope',cx+56,cy-26,13,'#ffb0a0',700);},'Lo que se oye: soplo y galope');ctx.globalAlpha=1;}
 if(T>12){const a=ss(12,13,T);blob(ctx,g.pecho[0],g.pecho[1],40,'#ff5a5a',.22*a*(1+.3*Math.sin(T*6)));}
 acabado(ctx);}
/* ERC: Mora bebe y orina mucho, y baja de peso */
function bebe(ctx,T){fondo(ctx,'vcasa');luz(ctx,T);const f=T<6?0:T<12?1:2;
 fig(ctx,'rau',f===2?620:860,552,340,{...vida(T,1,T>1&&T<4,55),flip:f!==2,gesto:f===1?'senala':undefined});
 if(f===0){cuenco(ctx,600,514,1.5,T);G.gato(ctx,530,514,1.35,T,C.tito,'come',{});const k=Math.floor(T*4)%2;if(k)blob(ctx,598,503,6,'#e8808a',.8);}
 else if(f===1){arenero(ctx,560,520,1.6,T,true);G.gato(ctx,380,520,1.25,T,C.tito,'sentado',{flip:true});cuenco(ctx,240,516,1.3,T);}
 else{const bx=430,by=520;ctx.fillStyle='#2a2e34';rr(ctx,bx-110,by-18,220,24,7);ctx.fill();ctx.fillStyle=lg(ctx,0,by-28,0,by-14,[[0,'#eef2f4'],[1,'#a8b0b8']]);rr(ctx,bx-104,by-30,208,16,6);ctx.fill();
  G.gato(ctx,bx,by-30,1.3,T,C.tito,'sentado',{});ctx.fillStyle='#10202a';rr(ctx,bx+30,by-14,80,18,4);ctx.fill();const kg=(4.5-.7*ss(12.5,15,T)).toFixed(1).replace('.',',');R.texto(ctx,kg+' kg',bx+70,by,14,'#5af0a0',700);
  if(T>15){ctx.font='800 22px system-ui,sans-serif';const t='700 g menos que hace un año';const w=ctx.measureText(t).width+28;ctx.fillStyle='rgba(10,14,20,.72)';rr(ctx,bx-w/2,by-280,w,40,20);ctx.fill();R.texto(ctx,t,bx,by-252,22,'#ffd08a',800);}}
 acabado(ctx);}
/* VIF: Ramón, detrás del supermercado */
function rescate(ctx,T){fondo(ctx,'vcallejon');const f=T<6?0:T<12?1:2;ctx.fillStyle='rgba(30,20,40,.18)';ctx.fillRect(0,0,W,H);
 if(f===0){const x=880-ss(.3,5.5,T)*420;G.gato(ctx,x,470,1.25,T,C.ramon,'flaca',{flip:true,vel:3});fig(ctx,'cam',120,560,350,{...vida(T,1,false,50),flip:false,gesto:'frente'});}
 else if(f===1){ctx.fillStyle='rgba(10,10,16,.55)';ctx.fillRect(0,0,W,H);ctx.save();const k=ss(6,7.2,T);ctx.globalAlpha=k;
  const g=G.gato(ctx,400,640,6.2,T,C.ramon,'sentado',{cierra:.35});const c=g.cabeza,o=g.ojo;/* heridas, legañas y zonas sin pelo */
  blobE(ctx,c[0]-30,c[1]-28,34,22,'#c89a8a',.85);blobE(ctx,c[0]-30,c[1]-28,24,14,'#9a5a50',.55);blobE(ctx,c[0]+10,c[1]+56,26,16,'#c89a8a',.8);
  blob(ctx,o[0]+14,o[1]+12,11,'#e8d070',.95);blob(ctx,o[0]+20,o[1]+22,7,'#c8a840',.95);
  ctx.strokeStyle='#7a2a26';ctx.lineCap='round';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(c[0]+30,c[1]+30);ctx.lineTo(c[0]+64,c[1]+20);ctx.stroke();ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(c[0]+36,c[1]+42);ctx.lineTo(c[0]+70,c[1]+34);ctx.stroke();ctx.restore();}
 else{fig(ctx,'cam',470,560,350,{T,fase:1,gesto:'frente',mira:.1});const by=380;ctx.fillStyle=lg(ctx,0,by-50,0,by+50,[[0,'#4a6a9a'],[1,'#2a4a7a']]);ctx.beginPath();ctx.ellipse(470,by,72,48,.1,0,PI*2);ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.15)';ctx.lineWidth=2;for(let k=0;k<4;k++){ctx.beginPath();ctx.arc(470,by,30+k*10,PI*.1,PI*.9);ctx.stroke();}G.cabeza(ctx,500,by-40,26,C.ramon,T,{ang:.1,cierra:.4});
  if(T>15){ctx.font='800 22px system-ui,sans-serif';const t='Pesa 4 kilos';const w=ctx.measureText(t).width+28;ctx.fillStyle='rgba(10,14,20,.72)';rr(ctx,470-w/2,90,w,40,20);ctx.fill();R.texto(ctx,t,470,118,22,'#ffd08a',800);}}
 acabado(ctx,{vin:.5});}
/* CERIF: el gato de afuera entra de noche y el contagio pasa a los cuatro */
function estornudo(ctx,p,T,t0){if(T<t0)return;const t=(T-t0)%2.4;if(t>.9)return;for(let k=0;k<26;k++){const a=-.6+h01(k*7)*1.2,d=t*170*(.3+h01(k*3)*.7);blob(ctx,p[0]+Math.cos(a)*d,p[1]+Math.sin(a)*d*.6,2.5+h01(k)*4,'#f4f8fa',.85*(1-t/.9));}
 if(t<.5){R.texto(ctx,'¡achís!',p[0]+50,p[1]-40,20,'rgba(255,255,255,'+(1-t*2)+')',800);}}
function brote(ctx,T){fondo(ctx,'vcasa');const f=T<6?0:T<12?1:2;const m=META.vcasa||{};const [vx,vy,vw,vh]=m.ventana||[540,70,260,200];ventanaNoche(ctx);noche(ctx,f===0?.55:.42);ctx.globalCompositeOperation='screen';blob(ctx,910,300,180,'#ffd890',.18);ctx.globalCompositeOperation='source-over';
 cuenco(ctx,620,514,1.3,T,false);ctx.fillStyle='#8a5a2a';ctx.beginPath();ctx.ellipse(620,504,14,3,0,0,PI*2);ctx.fill();
 if(f===0){let x,y,md='camina',fl=true;if(T<1.6){x=vx+vw*.6;y=vy+vh+6-ss(0,1.6,T)*8;md='parado';}else if(T<3){x=vx+vw*.6-(T-1.6)*40;y=520;}else if(T<4.6){x=574;y=520;md='come';fl=false;}else{x=574+(T-4.6)*260;y=520;fl=false;}
  if(T<1.6)G.gato(ctx,x,y,.95,T,C.calle,md,{flip:fl});else G.gato(ctx,x,y,1.2,T,C.calle,md,{flip:fl});G.gato(ctx,240,512,1.1,T,C.nube,'echado',{cierra:.8});}
 else{const g1=G.gato(ctx,300,512,1.15,T,C.nube,'sentado',{});estornudo(ctx,g1.nariz,T,6.3);
  if(f===2){const g2=G.gato(ctx,520,516,1.15,T,C.tito,'sentado',{flip:true});const g3=G.gato(ctx,700,512,1.1,T,C.greta,'echado',{});estornudo(ctx,g2.nariz,T,12.5);estornudo(ctx,g3.nariz,T,13.4);
   fig(ctx,'val',880,552,340,{T,fase:1,gesto:'telefono',flip:true});}}
 acabado(ctx,{vin:.5});}
/* asma: una noche de mayo, humo de la estufa y del cigarro */
function asma(ctx,T){fondo(ctx,'vcasa');ventanaNoche(ctx);noche(ctx,.48);estufa(ctx,T,true);bruma(ctx,.14);humo(ctx,165,320,T,9,'#6e727c',240,90,.5);humo(ctx,190,330,T,5,'#7a7a82',110,60,.45);const fase=T<6?0:T<12?1:2;
 fig(ctx,'rod',820,552,340,{T,fase:1,gesto:fase===2?'telefono':'frente',flip:true,mira:-.05});if(fase<2){humo(ctx,778,372,T,6,'#b8bcc6',150,-30,.55);blob(ctx,780,374,5,'#ff7a2a',.95);ctx.fillStyle='#f4f2ea';ctx.fillRect(780,372,16,3);}
 fig(ctx,'ben',930,556,330,{...vida(T,2,false,50),flip:true});
 const md=fase===0?'sentado':fase===1?'tose':'echado';const g=G.gato(ctx,460,514,1.3,T,C.canela,md,{boca:fase===2?.55:undefined,fr:fase===2?3.2:1.6,amp:fase===2?2.2:1,lengua:false});
 if(fase===1&&Math.floor(T*3)%3===0)for(let k=0;k<6;k++)blob(ctx,g.nariz[0]+8+k*6,g.nariz[1]-4+Math.sin(k)*6,3,'#ffffff',.5);
 if(fase===2){ctx.strokeStyle='rgba(255,220,200,.55)';ctx.lineWidth=2;for(let k=0;k<3;k++){const ph=(T*2+k/3)%1;ctx.beginPath();ctx.arc(g.pecho[0],g.pecho[1],14+ph*30,PI*.9,PI*1.6);ctx.stroke();}}
 ctx.fillStyle='rgba(255,180,90,.08)';ctx.fillRect(0,0,W,H);acabado(ctx,{vin:.55});}

/* ---------- ABCDE de cerca ---------- */
const GX=420,GY=486,GS=4.1;
function baseABC(ctx,T,o){o=o||{};fondo(ctx,'vabc');ctx.fillStyle='rgba(255,255,255,.03)';ctx.fillRect(0,0,W,H);
 const g=G.gato(ctx,GX,GY,GS,T,CF.gato,o.modo||'echado',{fr:o.fr||1.8,amp:o.amp||1.1,mira:o.mira||0,estira:o.estira,cierra:o.cierra,boca:o.boca});return g;}
function panelTxt(ctx,t,x,y){ctx.font='700 17px system-ui,sans-serif';const w=ctx.measureText(t).width+26;ctx.fillStyle='rgba(10,14,20,.72)';rr(ctx,x-w/2,y-16,w,32,16);ctx.fill();R.texto(ctx,t,x,y+6,17,'#ffffff',700);}
function tubo(ctx,P,col){ctx.strokeStyle=rgba(col||'#cfe8f2',.85);ctx.lineWidth=7;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(P[0][0],P[0][1]);for(let i=1;i<P.length;i+=2)ctx.quadraticCurveTo(P[i][0],P[i][1],P[i+1][0],P[i+1][1]);ctx.stroke();ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=2;ctx.stroke();}
function niebla(ctx,p,T,dir,n){for(let k=0;k<(n||10);k++){const ph=(T*.9+k/(n||10))%1;blob(ctx,p[0]+dir*ph*60,p[1]-ph*20+Math.sin(k)*8,6+ph*18,'#eef6fa',.35*(1-ph));}}
function jeringa(ctx,x,y,ang,k,col){ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.fillStyle=rgba('#f4f8fa',.85);rr(ctx,0,-9,120,18,4);ctx.fill();ctx.fillStyle=rgba(col||'#f0e8a0',.8);ctx.fillRect(6,-6,104*(1-k*.8),12);
 ctx.fillStyle='#d8dde2';ctx.fillRect(120-k*84,-11,10,22);ctx.fillRect(130-k*84,-3,60,6);ctx.fillRect(186-k*84,-12,8,24);ctx.fillStyle='#b8c0c8';ctx.fillRect(-16,-2.5,16,5);ctx.fillStyle='#8a929a';ctx.fillRect(-40,-1,26,2);ctx.restore();}
const AB={};
AB.A=(ctx,T)=>{const g=baseABC(ctx,T,{boca:.9,mira:-.15});mano(ctx,g.nariz[0]-20,g.nariz[1]-70,1.2,{});
 lupa(ctx,780,150,112,(cx,cy,r)=>{ctx.fillStyle='#5a1a22';ctx.fillRect(cx-r,cy-r,2*r,2*r);ctx.fillStyle=rg(ctx,cx,cy+10,4,r,[[0,'#1a0408'],[.35,'#7a2430'],[1,'#e88a94']]);ctx.beginPath();ctx.ellipse(cx,cy,r*.85,r*.7,0,0,PI*2);ctx.fill();
  ctx.fillStyle='#e8909a';ctx.beginPath();ctx.ellipse(cx,cy+r*.45,r*.55,r*.28,0,0,PI*2);ctx.fill();for(let k=0;k<6;k++){ctx.fillStyle='#f8f4ec';ctx.beginPath();ctx.moveTo(cx-r*.7+k*r*.28,cy-r*.62);ctx.lineTo(cx-r*.62+k*r*.28,cy-r*.4);ctx.lineTo(cx-r*.54+k*r*.28,cy-r*.62);ctx.fill();}
  ctx.fillStyle='#0a0204';ctx.beginPath();ctx.ellipse(cx,cy-4,r*.16,r*.12,0,0,PI*2);ctx.fill();blob(ctx,cx-r*.3,cy-r*.3,20,'#ffffff',.25);},'A · Vía aérea');}
AB.B=(ctx,T)=>{const g=baseABC(ctx,T,{fr:3.2,amp:2.2});fonendo(ctx,[g.pecho[0]-160,40],[g.pecho[0],g.pecho[1]+6],T);mano(ctx,g.pecho[0]-10,g.pecho[1]-40,1.4,{});
 for(let k=0;k<3;k++){const ph=(T*1.6+k/3)%1;ctx.strokeStyle=rgba('#ffffff',.6*(1-ph));ctx.lineWidth=3;ctx.beginPath();ctx.arc(g.pecho[0],g.pecho[1],60+ph*60,PI*1.1,PI*1.5);ctx.stroke();}
 panelTxt(ctx,'B · Respiraciones por minuto: '+(56+Math.floor(T*1.3)%8),780,70);}
AB.C=(ctx,T)=>{const g=baseABC(ctx,T,{mira:-.1});mano(ctx,g.boca[0]+10,g.boca[1]+40,-2.2,{pinza:true});
 lupa(ctx,780,160,112,(cx,cy,r)=>{const t=(T%4)/4;const pal=t<.25?0:t<.55?1-ss(.25,.55,t):0;ctx.fillStyle='#f0c8c0';ctx.fillRect(cx-r,cy-r,2*r,2*r);ctx.fillStyle=mix('#e07a86','#f6e6e2',pal);ctx.beginPath();ctx.ellipse(cx,cy+r*.15,r*.95,r*.55,0,0,PI*2);ctx.fill();
  for(let k=0;k<5;k++){ctx.fillStyle='#f8f4ec';rr(ctx,cx-r*.8+k*r*.34,cy-r*.75,r*.26,r*.45,8);ctx.fill();}if(t<.25){ctx.fillStyle=rgba('#e8c0b0',.9);ctx.beginPath();ctx.ellipse(cx+10,cy+r*.25,30,20,0,0,PI*2);ctx.fill();}
  R.texto(ctx,'Llenado capilar',cx,cy+r*.72,14,'#4a2a2a',700);},'C · Encías y pulso');}
AB.D=(ctx,T)=>{const g=baseABC(ctx,T,{mira:-.05});const lx=g.ojo[0]+150,ly=g.ojo[1]-90;ctx.save();ctx.translate(lx,ly);ctx.rotate(2.6);ctx.fillStyle='#2a2e34';rr(ctx,0,-7,90,14,6);ctx.fill();ctx.fillStyle='#f8f4d0';ctx.fillRect(-4,-6,6,12);ctx.restore();
 ctx.fillStyle='rgba(255,250,210,.18)';poly(ctx,[[lx-6,ly+4],[g.ojo[0]+16,g.ojo[1]-30],[g.ojo[0]-16,g.ojo[1]+30]]);ctx.fill();
 lupa(ctx,780,160,112,(cx,cy,r)=>{const luzK=(Math.sin(T*1.5)+1)/2;ctx.fillStyle=sh(CF.gato.pelo,-.1);ctx.fillRect(cx-r,cy-r,2*r,2*r);ctx.fillStyle='#1a1410';ctx.beginPath();ctx.ellipse(cx,cy,r*.82,r*.56,0,0,PI*2);ctx.fill();
  ctx.fillStyle=rg(ctx,cx,cy,4,r*.75,[[0,sh(CF.gato.ojo,.3)],[1,sh(CF.gato.ojo,-.3)]]);ctx.beginPath();ctx.ellipse(cx,cy,r*.75,r*.5,0,0,PI*2);ctx.fill();ctx.fillStyle='#050403';ctx.beginPath();ctx.ellipse(cx,cy,r*(.12+.35*(1-luzK)),r*.46,0,0,PI*2);ctx.fill();blob(ctx,cx-r*.25,cy-r*.2,14,'#ffffff',.8);},'D · Pupilas y conciencia');}
AB.E=(ctx,T)=>{const g=baseABC(ctx,T,{});const tx=g.lomo[0]-210,ty=g.lomo[1]+40;ctx.save();ctx.translate(tx,ty);ctx.rotate(.25);ctx.fillStyle='#f4f6f8';rr(ctx,-10,-11,130,22,9);ctx.fill();ctx.fillStyle='#2a6ab0';rr(ctx,30,-9,60,18,4);ctx.fill();ctx.fillStyle='#d8f0e0';ctx.fillRect(36,-6,48,12);
 R.texto(ctx,(37.2+Math.min(1,T/3)*.4).toFixed(1).replace('.',',')+' °C',60,5,11,'#1a3a2a',800);ctx.restore();mano(ctx,g.lomo[0]-120,g.lomo[1]-10,.6,{});panelTxt(ctx,'E · Temperatura y revisión de todo el cuerpo',W/2,60);}
AB.o2flow=(ctx,T)=>{const g=baseABC(ctx,T,{fr:2.6,amp:1.8});const n=g.nariz;tubo(ctx,[[W+20,140],[820,180],[n[0]+40,n[1]-10]]);ctx.fillStyle='#e8f4fa';rr(ctx,n[0]+28,n[1]-18,22,14,5);ctx.fill();niebla(ctx,[n[0]+24,n[1]-6],T,-1,10);
 ctx.fillStyle='#2e8a4a';rr(ctx,850,40,40,90,8);ctx.fill();ctx.fillStyle='#eef6fa';rr(ctx,858,50,24,62,6);ctx.fill();const b=60+Math.sin(T*2)*3;blob(ctx,870,b+20,7,'#2a6ab0',1);panelTxt(ctx,'Oxígeno a flujo libre: 2 a 3 L/min',480,60);}
AB.o2mask=(ctx,T)=>{const g=baseABC(ctx,T,{fr:2.4,amp:1.6});const n=g.nariz;tubo(ctx,[[W+20,160],[820,200],[n[0]+40,n[1]+4]]);ctx.fillStyle=rgba('#dcecf4',.45);ctx.beginPath();ctx.ellipse(n[0]-10,n[1]+6,60,48,-.1,0,PI*2);ctx.fill();
 ctx.strokeStyle='rgba(120,160,190,.9)';ctx.lineWidth=3;ctx.stroke();ctx.fillStyle=rgba('#ffffff',.15+.1*Math.sin(T*5));ctx.beginPath();ctx.ellipse(n[0]-14,n[1]+8,40,30,0,0,PI*2);ctx.fill();mano(ctx,n[0]-40,n[1]-70,1.3,{});panelTxt(ctx,'Mascarilla de oxígeno',480,60);}
AB.o2jaula=(ctx,T)=>{const g=baseABC(ctx,T,{fr:2.2,amp:1.5});ctx.fillStyle=rgba('#dcecf4',.28);rr(ctx,70,130,820,410,20);ctx.fill();ctx.strokeStyle='rgba(150,180,200,.85)';ctx.lineWidth=6;rr(ctx,70,130,820,410,20);ctx.stroke();
 ctx.fillStyle='rgba(255,255,255,.12)';poly(ctx,[[90,140],[300,140],[160,530],[90,530]]);ctx.fill();for(let k=0;k<12;k++){const ph=(T*.15+k/12)%1;blob(ctx,100+h01(k*7)*760,140+ph*380,20,'#ffffff',.08);}
 tubo(ctx,[[W+20,100],[930,160],[890,220]]);panelTxt(ctx,'Jaula de oxígeno: 50 a 70 %',480,60);}
AB.via=(ctx,T)=>{const t=T%10;const g=baseABC(ctx,T,{estira:true});const p=g.pata;const vx=p[0]-120,vy=p[1]-14;
 if(t>=0){ctx.fillStyle=rgba('#f0d8cc',ss(0,1.4,t));ctx.beginPath();ctx.ellipse(vx,vy,52,15,0,0,PI*2);ctx.fill();}
 if(t<1.6){ctx.save();ctx.translate(vx+40-t*40,vy-34);ctx.fillStyle='#2a2e34';rr(ctx,0,0,80,30,8);ctx.fill();ctx.fillStyle='#c8ccd2';ctx.fillRect(-10,18,14,10);ctx.restore();}
 else if(t<3.2){ctx.fillStyle=rgba('#e8a050',.5);ctx.beginPath();ctx.ellipse(vx,vy,46,12,0,0,PI*2);ctx.fill();mano(ctx,vx+20,vy-70,1.5,{pinza:true});}
 if(t>=2.4){const k=ss(2.4,3.2,t);ctx.save();ctx.translate(vx+90-k*60,vy-6);ctx.rotate(.12);ctx.fillStyle='#f0f4f6';ctx.fillRect(0,-4,70,8);ctx.fillStyle='#e8c02a';rr(ctx,-24,-9,26,18,4);ctx.fill();ctx.fillStyle='#c8ccd2';ctx.fillRect(-40,-1.5,18,3);ctx.restore();}
 if(t>=3.2&&t<5)jeringa(ctx,vx+130,vy-40,.35,ss(3.4,4.8,t),'#f0f6fa');
 if(t>=5){ctx.fillStyle='#f6f2e8';rr(ctx,vx-40,vy-14,110,28,5);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.12)';for(let k=0;k<6;k++){ctx.beginPath();ctx.moveTo(vx-30+k*18,vy-14);ctx.lineTo(vx-30+k*18,vy+14);ctx.stroke();}}
 if(t>=6.6){ctx.fillStyle='#e8c02a';rr(ctx,vx+60,vy-12,26,20,4);ctx.fill();}}
AB.bolo=(ctx,T)=>{const g=baseABC(ctx,T,{estira:true});const p=g.pata;const vx=p[0]-120,vy=p[1]-14;ctx.fillStyle='#f6f2e8';rr(ctx,vx-40,vy-14,110,28,5);ctx.fill();ctx.fillStyle='#e8c02a';rr(ctx,vx+60,vy-12,26,20,4);ctx.fill();
 jeringa(ctx,vx+90,vy-30,.35,((T*.2)%1),'#f0e8a0');panelTxt(ctx,'Dosis por la vía venosa, lento',480,60);}
AB.manta=(ctx,T)=>{const g=baseABC(ctx,T,{cierra:.4});const k=ss(.3,2,T);ctx.save();ctx.globalAlpha=k;ctx.fillStyle=lg(ctx,0,300,0,520,[[0,'#c87a4a'],[1,'#8a4a2a']]);ctx.beginPath();ctx.moveTo(170,520);ctx.bezierCurveTo(160,330,300,300,470,330);ctx.bezierCurveTo(560,350,580,420,560,520);ctx.closePath();ctx.fill();
 ctx.strokeStyle='rgba(255,230,190,.35)';ctx.lineWidth=4;for(let k2=0;k2<6;k2++){ctx.beginPath();ctx.moveTo(200+k2*60,330+k2*4);ctx.lineTo(190+k2*62,520);ctx.stroke();}ctx.restore();panelTxt(ctx,'Abrigar con una manta, sin calor directo',480,60);}
AB.guatero=(ctx,T)=>{const g=baseABC(ctx,T,{});ctx.fillStyle=lg(ctx,0,420,0,520,[[0,'#f0ece0'],[1,'#c8c0b0']]);rr(ctx,640,430,220,70,20);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.1)';for(let k=0;k<8;k++){ctx.beginPath();ctx.moveTo(650+k*26,434);ctx.lineTo(650+k*26,496);ctx.stroke();}
 ctx.fillStyle='#c84a3a';rr(ctx,850,446,26,34,6);ctx.fill();for(let k=0;k<4;k++){const ph=(T*.4+k/4)%1;ctx.strokeStyle=rgba('#ffb090',.5*(1-ph));ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(700+k*40,420-ph*50);ctx.quadraticCurveTo(710+k*40,400-ph*50,700+k*40,380-ph*50);ctx.stroke();}
 panelTxt(ctx,'Guatero envuelto en una toalla, sin tocar la piel',480,60);}
AB.limpia=(ctx,T)=>{const g=baseABC(ctx,T,{cierra:.5});const k=Math.sin(T*2.2)*16;ctx.fillStyle='#ffffff';rr(ctx,g.ojo[0]+20+k,g.ojo[1]+10,36,26,4);ctx.fill();mano(ctx,g.ojo[0]+40+k,g.ojo[1]+40,-2.6,{pinza:true});panelTxt(ctx,'Limpiar ojos y nariz con suero',480,60);}
AB.nebu=(ctx,T)=>{const g=baseABC(ctx,T,{fr:2.4,amp:1.6});const n=g.nariz;tubo(ctx,[[W+20,220],[860,260],[n[0]+70,n[1]+4]],'#e8eef2');ctx.fillStyle='#f4f8fa';rr(ctx,n[0]+60,n[1]-20,50,46,10);ctx.fill();
 ctx.fillStyle=rgba('#dcecf4',.45);ctx.beginPath();ctx.ellipse(n[0]-10,n[1]+6,58,46,-.1,0,PI*2);ctx.fill();ctx.strokeStyle='rgba(120,160,190,.9)';ctx.lineWidth=3;ctx.stroke();niebla(ctx,[n[0]-10,n[1]],T,-1,16);panelTxt(ctx,'Nebulización',480,60);}
AB.dolor=(ctx,T)=>{const k=ss(2,6,T);const g=baseABC(ctx,T,{estira:true,cierra:.2+k*.5,fr:2.4-k*.8,amp:1.6-k*.5});const p=g.pata;const vx=p[0]-120,vy=p[1]-14;ctx.fillStyle='#f6f2e8';rr(ctx,vx-40,vy-14,110,28,5);ctx.fill();ctx.fillStyle='#e8c02a';rr(ctx,vx+60,vy-12,26,20,4);ctx.fill();
 if(T<3.5)jeringa(ctx,vx+90,vy-30,.35,ss(.5,3,T),'#e8f0ff');panelTxt(ctx,'Analgesia por la vía',480,60);}
AB.intuba=(ctx,T)=>{const g=baseABC(ctx,T,{boca:1,mira:-.4});const b=g.boca;ctx.save();ctx.translate(b[0]+20,b[1]-10);ctx.rotate(-.5);ctx.fillStyle='#c8ccd2';rr(ctx,0,-6,120,12,4);ctx.fill();ctx.fillStyle='#3a3e44';rr(ctx,110,-14,40,28,6);ctx.fill();blob(ctx,0,0,16,'#fffbe0',.9);ctx.restore();
 const k=ss(1,4,T%6);ctx.strokeStyle=rgba('#f0f6fa',.9);ctx.lineWidth=9;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(b[0]+200,b[1]-140);ctx.quadraticCurveTo(b[0]+100,b[1]-60,b[0]+10+(1-k)*40,b[1]+(1-k)*-10);ctx.stroke();
 mano(ctx,b[0]+150,b[1]-80,-2.7,{});panelTxt(ctx,'Intubación',480,60);}
AB.nada=(ctx,T)=>{baseABC(ctx,T,{fr:1.4,amp:1});};
const ESC={mesa,soplo,bebe,rescate,brote,asma};
function escena(kind){if(ESC[kind])return (ctx,T)=>ESC[kind](ctx,T);if(kind&&kind.startsWith('abc_')){const k=kind.slice(4);const f=AB[k];if(f)return (ctx,T)=>{f(ctx,T);acabado(ctx,{vin:.32});};}
 if(PLACA[kind])return lugar(kind,null,null);return null;}

/* ---------- mapa: ciudad ficticia desde arriba ---------- */
function pin(ctx,x,y,vis,T,i,nom){const p=(Math.sin(T*3+i)+1)/2;if(vis)blob(ctx,x,y-18,34+p*10,'#ffd166',.3);blobE(ctx,x,y+3,12,4,'#000',.35);
 ctx.fillStyle=vis?'#f2b830':'#ffffff';ctx.beginPath();ctx.moveTo(x,y);ctx.bezierCurveTo(x-18,y-18,x-16,y-40,x,y-40);ctx.bezierCurveTo(x+16,y-40,x+18,y-18,x,y);ctx.fill();ctx.strokeStyle='rgba(20,20,30,.6)';ctx.lineWidth=2;ctx.stroke();
 R.texto(ctx,String(i+1),x,y-21,15,'#1a1a24',800);if(nom){ctx.font='700 13px system-ui,sans-serif';const w=ctx.measureText(nom).width+14;ctx.fillStyle='rgba(10,14,20,.68)';rr(ctx,x-w/2,y+6,w,20,10);ctx.fill();R.texto(ctx,nom,x,y+20,13,'#ffffff',700);}}
function visto(st,nodo){const A=AR0();let N=null;try{N=A.NODES;}catch(e){}if(!N||!st)return false;const idx=N.findIndex(n=>n.id===st.node);return N.findIndex(n=>n.id===nodo)<=idx;}
function mapa(MP,st,mide){const P=(MP||[]).map(([x,y])=>[x*5,y*5]);let MAPA=null;try{MAPA=AR0().MAPA;}catch(e){}
 return (ctx,T)=>{fondo(ctx,'vciudad');const e=st&&st.ind?st.ind.eco:60;if(e<45){ctx.fillStyle='rgba(60,40,20,'+((45-e)/120)+')';ctx.fillRect(0,0,W,H);}
  const fl=(st&&st.flags)||[];const o=CF;if(o.camino&&fl.includes(o.camino[0])&&!(o.camino[1]&&fl.includes(o.camino[1]))){const [a,b,c,d]=o.ruta.map(v=>v*5);
   ctx.strokeStyle='rgba(214,74,58,.35)';ctx.lineWidth=14;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke();
   for(let i=0;i<24;i++){const k=((i/24)+T*.12)%1;blob(ctx,a+(c-a)*k,b+(d-b)*k,6,'#ff5a40',.9);}}
  P.forEach(([x,y],i)=>pin(ctx,x,y,MAPA&&MAPA.lugares&&MAPA.lugares[i]?visto(st,MAPA.lugares[i][1]):false,T,i,MAPA&&MAPA.lugares&&MAPA.lugares[i]?MAPA.lugares[i][0]:null));
  if(mide&&o.mide)o.mide.forEach(i=>{if(!P[i])return;const [x,y]=P[i];ctx.fillStyle='#f4f6f8';rr(ctx,x+16,y-60,12,34,4);ctx.fill();ctx.fillStyle='#c49aff';ctx.fillRect(x+18,y-44,8,16);ctx.fillStyle='#2b3550';ctx.fillRect(x+16,y-62,12,6);});
  const gx=170+Math.sin(T*.5)*60;G.gato(ctx,gx,452,.55,T,CF.gato,'camina',{flip:Math.cos(T*.5)<0,vel:6});
  acabado(ctx,{vin:.3,grano:.03});};}
const CREDITOS={dib:'Los lugares, las personas y los gatos de los juegos de Farmacología son dibujos hechos para VIBRA: no retratan a nadie.'};
return {escena,lugar,mapa,setTu:J.setTu,tu:J.tu,CREDITOS,CORTO:{},ID};})();
if(typeof module!=='undefined')module.exports=RE_FARMA;

/* VIBRA · estilo realista: animales de los juegos de Una Salud, con la misma técnica que el gato (silueta suave con luz, vientre y textura).
   Todos de perfil mirando a la derecha (o.flip a la izquierda), con el suelo en y. o.mal = enfermo o débil; o.muerto = tendido. */
const RE_ANIMAL=(()=>{const R=RE,{lg,rg,blob,blobE,sh,mix,rgba,h01}=R;const G=RE_GATO;const PI=Math.PI;const {curva,torso,miembro}=G;
function base(ctx,x,y,s,o){ctx.save();ctx.translate(x,y);ctx.scale(o.flip?-s:s,s);}
function ojo(ctx,x,y,r,c,cerrado){ctx.fillStyle='#120c08';ctx.beginPath();ctx.arc(x,y,r,0,PI*2);ctx.fill();if(cerrado){ctx.fillStyle=c||'#5a4a3a';ctx.fillRect(x-r-.5,y-r-.5,r*2+1,r+.5);return;}blob(ctx,x-r*.3,y-r*.35,r*.45,'#ffffff',.9);}
function pico(ctx,P,c){curva(ctx,P,true);ctx.fillStyle=lg(ctx,P[0][0],P[0][1]-4,P[0][0],P[0][1]+4,[[0,sh(c,.2)],[1,sh(c,-.25)]]);ctx.fill();}
function pata(ctx,x0,y0,x1,y1,c){ctx.strokeStyle=c;ctx.lineWidth=1.6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();ctx.beginPath();ctx.moveTo(x1-4,y1);ctx.lineTo(x1+5,y1);ctx.moveTo(x1,y1);ctx.lineTo(x1+3,y1-.5);ctx.stroke();}
/* gallina */
function gallina(ctx,x,y,s,T,o){o=o||{};const c=o.color||'#c8743a';const ph=x*.01;const pic=!o.mal&&!o.muerto&&((T*.5+ph)%3)<.6;const col={pelo:c,panza:sh(c,.15)};
 base(ctx,x,y,s,o);blobE(ctx,0,1,16,3,'#000',.3);
 if(o.muerto){torso(ctx,[[-14,-4],[0,-10],[14,-6],[16,-1],[-12,0]],col);ctx.restore();return;}
 const baja=o.mal?6:0;if(!o.mal){pata(ctx,-2,-10,-3,0,'#d8a030');pata(ctx,4,-10,5,0,'#c89028');}
 /* cola */ctx.fillStyle=lg(ctx,-22,-30,-10,-14,[[0,sh(c,-.35)],[1,sh(c,-.05)]]);ctx.beginPath();ctx.moveTo(-12,-18+baja);ctx.quadraticCurveTo(-24,-30+baja*1.5,-20,-34+baja*2);ctx.quadraticCurveTo(-12,-28+baja,-6,-20+baja);ctx.fill();
 torso(ctx,[[10,-24+baja],[2,-22+baja],[-10,-22+baja],[-16,-16+baja],[-12,-9+(o.mal?8:0)],[0,-7+(o.mal?8:0)],[10,-10+baja],[14,-16+baja]],col);
 ctx.fillStyle=rgba(sh(c,-.25),.6);ctx.beginPath();ctx.ellipse(-2,-15+baja,9,5,-.2,0,PI*2);ctx.fill();
 const hx0=o.mal?14:(pic?18:12),hy0=o.mal?-14:(pic?-6:-30);vol(ctx,hx0,hy0,5.5,5,c);
 ctx.fillStyle='#d83a2a';for(let k=0;k<3;k++){ctx.beginPath();ctx.arc(hx0-2+k*2.4,hy0-5.5,1.8,0,PI*2);ctx.fill();}ctx.beginPath();ctx.ellipse(hx0+3,hy0+5,1.4,2.4,0,0,PI*2);ctx.fill();
 pico(ctx,[[hx0+4,hy0-1],[hx0+9,hy0+.5],[hx0+4,hy0+2]],'#e0b040');ojo(ctx,hx0+1.5,hy0-1,1.2,c,o.mal);ctx.restore();}
function vol(ctx,cx,cy,rx,ry,c){ctx.fillStyle=rg(ctx,cx-rx*.3,cy-ry*.4,1,Math.max(rx,ry)*1.2,[[0,sh(c,.2)],[1,sh(c,-.3)]]);ctx.beginPath();ctx.ellipse(cx,cy,rx,ry,0,0,PI*2);ctx.fill();}
/* pato (con o.agua flota) */
function pato(ctx,x,y,s,T,o){o=o||{};const c=o.color||'#8a7a62';const cab=o.cabeza||'#2a6a3a';const col={pelo:c,panza:sh(c,.2)};base(ctx,x,y,s,o);const b=o.agua?Math.sin(T*1.5+x)*.8:0;
 if(!o.agua)blobE(ctx,0,1,16,3,'#000',.3);if(o.muerto){torso(ctx,[[-16,-4],[0,-9],[16,-5],[16,0],[-14,0]],col);vol(ctx,20,-3,5,4,cab);ctx.restore();return;}
 if(!o.agua&&!o.mal){pata(ctx,-2,-8,-2,0,'#e08a30');pata(ctx,3,-8,4,0,'#d07a28');}
 torso(ctx,[[12,-18+b],[0,-19+b],[-14,-18+b],[-20,-14+b],[-16,-7+b],[0,-5+b],[12,-7+b],[16,-12+b]],col);ctx.fillStyle=rgba(sh(c,-.3),.5);ctx.beginPath();ctx.ellipse(-4,-13+b,10,4,0,0,PI*2);ctx.fill();
 const hy=o.mal?-14:-26;vol(ctx,16,-18+b+(o.mal?4:0),4,6,c);vol(ctx,18,hy+b,5.5,5,cab);pico(ctx,[[22,hy+b-1],[29,hy+b+1],[22,hy+b+2.5]],'#e8b030');ojo(ctx,19,hy+b-1.5,1.1,cab,o.mal);
 if(o.agua){ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(0,-5,22,2.4,0,0,PI*2);ctx.stroke();}ctx.restore();}
/* pelícano peruano: cuerpo pardo grisáceo, cuello largo, pico enorme con bolsa */
function pelicano(ctx,x,y,s,T,o){o=o||{};const c='#7a746a',col={pelo:c,panza:'#9a9488'};base(ctx,x,y,s,o);blobE(ctx,0,1,22,4,'#000',.3);
 if(o.muerto){torso(ctx,[[-26,-5],[-6,-14],[16,-10],[22,-3],[-20,0]],col);ctx.strokeStyle='#e8e0cc';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(18,-6);ctx.quadraticCurveTo(34,-10,46,-2);ctx.stroke();pico(ctx,[[44,-6],[80,0],[44,1]],'#b8a070');ctx.restore();return;}
 const tam=o.mal?Math.sin(T*2.2+x)*.12:0;ctx.rotate(tam);
 pata(ctx,-4,-16,-5,0,'#3a3a3a');pata(ctx,4,-16,5,0,'#3a3a3a');
 torso(ctx,[[14,-46],[0,-48],[-16,-44],[-30,-30],[-24,-18],[-6,-14],[10,-18],[18,-30]],col);
 ctx.fillStyle=lg(ctx,-20,-46,0,-20,[[0,'#3a3632'],[1,'#5a544c']]);ctx.beginPath();ctx.moveTo(-28,-30);ctx.quadraticCurveTo(-10,-48,10,-38);ctx.quadraticCurveTo(0,-26,-24,-22);ctx.fill();
 for(let k=0;k<6;k++){ctx.strokeStyle='rgba(230,226,214,.35)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-22+k*5,-28);ctx.lineTo(-18+k*5,-38);ctx.stroke();}
 const cae=o.mal?1:0;const nx=14,ny=-40,hx0=o.mal?30:22,hy0=o.mal?-36:-74;ctx.strokeStyle='#ece6d6';ctx.lineWidth=7;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(nx,ny);ctx.bezierCurveTo(nx+10-cae*6,ny-14+cae*10,hx0-12,hy0+16,hx0,hy0);ctx.stroke();
 ctx.strokeStyle='#5a3a2a';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(nx+3,ny-2);ctx.bezierCurveTo(nx+13-cae*6,ny-16+cae*10,hx0-9,hy0+16,hx0+3,hy0+2);ctx.stroke();
 vol(ctx,hx0,hy0,6,5.5,'#e8e2d2');ctx.fillStyle='#d8d0b0';ctx.fillRect(hx0-6,hy0-6,6,3);ojo(ctx,hx0+2,hy0-1,1.2,'#e8e2d2',o.mal);
 const pa=o.mal?.35:.05;ctx.save();ctx.translate(hx0+4,hy0);ctx.rotate(pa);pico(ctx,[[0,-2],[30,0],[44,3],[30,4],[0,3]],'#c8a060');ctx.fillStyle=rgba('#a88a5a',.9);ctx.beginPath();ctx.moveTo(2,3);ctx.quadraticCurveTo(20,14,38,4);ctx.lineTo(2,4);ctx.fill();ctx.restore();ctx.restore();}
/* lobo marino común: cuerpo alargado, se apoya en las aletas delanteras */
function lobo(ctx,x,y,s,T,o){o=o||{};const c=o.color||'#6a4a32',col={pelo:c,panza:sh(c,.15)};base(ctx,x,y,s,o);blobE(ctx,0,1,44,5,'#000',.3);
 const tre=o.mal?Math.sin(T*28)*.8:0;ctx.translate(tre,0);
 if(o.muerto||o.mal&&o.echado){torso(ctx,[[40,-8],[20,-16],[-10,-15],[-36,-10],[-50,-4],[-30,0],[20,0]],col);vol(ctx,44,-8,8,7,c);ctx.fillStyle='#2a1c14';ctx.beginPath();ctx.ellipse(52,-7,4,3,0,0,PI*2);ctx.fill();ojo(ctx,46,-11,1.3,c,true);ctx.restore();return;}
 ctx.fillStyle=sh(c,-.25);ctx.beginPath();ctx.moveTo(-40,-6);ctx.lineTo(-62,-10);ctx.lineTo(-58,2);ctx.closePath();ctx.fill();
 torso(ctx,[[26,-38],[14,-30],[-10,-20],[-36,-14],[-46,-6],[-30,0],[0,0],[20,-6],[30,-20]],col,{pecho:[24,-20]});
 ctx.fillStyle=sh(c,-.2);ctx.beginPath();ctx.moveTo(18,-14);ctx.quadraticCurveTo(28,-4,34,0);ctx.lineTo(18,0);ctx.closePath();ctx.fill();
 if(o.macho){ctx.fillStyle=rgba('#a8783a',.7);ctx.beginPath();ctx.ellipse(22,-30,12,12,0,0,PI*2);ctx.fill();}
 const ang=o.mal?.6:Math.sin(T*.4+x)*.1;ctx.save();ctx.translate(28,-40);ctx.rotate(ang);vol(ctx,4,-4,9,8,c);ctx.fillStyle=sh(c,.1);ctx.beginPath();ctx.ellipse(13,-1,6,4.5,0,0,PI*2);ctx.fill();ctx.fillStyle='#1a120c';ctx.beginPath();ctx.ellipse(18,-2,2,1.6,0,0,PI*2);ctx.fill();
 ojo(ctx,6,-7,1.6,c,o.mal);ctx.strokeStyle='rgba(240,236,220,.6)';ctx.lineWidth=.6;for(let k=0;k<3;k++){ctx.beginPath();ctx.moveTo(14,0+k);ctx.lineTo(24,-2+k*2);ctx.stroke();}ctx.restore();ctx.restore();}
/* pingüino de Humboldt */
function pinguino(ctx,x,y,s,T,o){o=o||{};base(ctx,x,y,s,o);blobE(ctx,0,1,10,2.4,'#000',.3);const bal=o.mal?0:Math.sin(T*3+x)*.06;ctx.rotate(bal+(o.mal?.25:0));
 if(o.muerto){torso(ctx,[[-14,-4],[0,-9],[14,-5],[16,0],[-12,0]],{pelo:'#2a2a2e',panza:'#e8e4dc'});ctx.restore();return;}
 ctx.fillStyle='#e8a070';ctx.fillRect(-4,-2,4,2);ctx.fillRect(2,-2,4,2);
 torso(ctx,[[2,-34],[-6,-30],[-9,-16],[-7,-4],[2,-1],[8,-6],[9,-20],[7,-30]],{pelo:'#222226',panza:'#ece8e0'},{pecho:[6,-14]});
 ctx.strokeStyle='#1a1a1e';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(4,-20,7,-1,1.4);ctx.stroke();ctx.fillStyle='#2a2a2e';ctx.beginPath();ctx.ellipse(-5,-18,3,9,.2,0,PI*2);ctx.fill();
 vol(ctx,4,-36,5.5,5,'#222226');ctx.fillStyle='#e88a7a';ctx.beginPath();ctx.ellipse(6,-36,2.4,1.6,0,0,PI*2);ctx.fill();ctx.strokeStyle='#f4f0e8';ctx.lineWidth=1;ctx.beginPath();ctx.arc(3,-36,4.6,-.9,1.2);ctx.stroke();
 pico(ctx,[[8,-37],[15,-35],[8,-34]],'#2a2a2a');ojo(ctx,6,-37.5,.9,'#222226',o.mal);ctx.restore();}
/* gaviota */
function gaviota(ctx,x,y,s,T,o){o=o||{};base(ctx,x,y,s,o);if(o.vuela){const a=Math.sin(T*6+x);ctx.fillStyle='#f4f4f0';ctx.beginPath();ctx.ellipse(0,0,10,3,0,0,PI*2);ctx.fill();ctx.strokeStyle='#8a929a';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(-16,-a*8);ctx.quadraticCurveTo(-6,-4,0,0);ctx.quadraticCurveTo(6,-4,16,-a*8);ctx.stroke();ctx.restore();return;}
 blobE(ctx,0,1,10,2,'#000',.3);pata(ctx,0,-6,0,0,'#e0a040');torso(ctx,[[8,-16],[-4,-15],[-14,-11],[-8,-6],[6,-6],[10,-10]],{pelo:'#f2f2ee',panza:'#ffffff'});ctx.fillStyle='#8a929a';ctx.beginPath();ctx.ellipse(-3,-13,10,3.4,.05,0,PI*2);ctx.fill();
 vol(ctx,10,-19,4,3.6,'#f6f6f2');pico(ctx,[[13,-20],[19,-19],[13,-18]],'#e8c030');ojo(ctx,11,-20,.8,'#f6f6f2',o.mal);ctx.restore();}
/* cerdo */
function cerdo(ctx,x,y,s,T,o){o=o||{};const c=o.color||'#e8b4a4',col={pelo:c,panza:sh(c,.08)};base(ctx,x,y,s,o);blobE(ctx,0,1,26,4,'#000',.3);
 if(o.mal&&o.echado||o.muerto){torso(ctx,[[26,-8],[10,-20],[-16,-20],[-30,-12],[-28,-2],[20,-1]],col);vol(ctx,30,-10,10,8,c);ctx.fillStyle=sh(c,-.15);ctx.beginPath();ctx.ellipse(40,-8,4,4.6,0,0,PI*2);ctx.fill();ojo(ctx,30,-13,1.2,c,true);ctx.restore();
  if(o.tos&&!o.muerto&&(T%2.5)<.5)for(let k=0;k<6;k++)blob(ctx,x+(o.flip?-1:1)*(44+k*5)*s,y-10*s,2.5*s,'#ffffff',.5);return;}
 const w=o.camina?T*4:0;for(const [px,f,at] of [[-18,0,1],[14,PI,1],[-14,PI,0],[18,0,0]]){const a=Math.sin(w+f)*.3;miembro(ctx,[[px,-14,4],[px+Math.sin(a)*4,-6,3],[px+Math.sin(a)*6,-1,2.6]],{pelo:c},!!at);}
 torso(ctx,[[22,-26],[0,-30],[-22,-28],[-32,-18],[-26,-10],[0,-9],[20,-11],[30,-18]],col);
 ctx.strokeStyle=sh(c,-.2);ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(-31,-22);ctx.bezierCurveTo(-38,-26,-36,-18,-40,-20);ctx.stroke();
 vol(ctx,30,-22,10,9,c);ctx.fillStyle=lg(ctx,0,-24,0,-14,[[0,sh(c,.05)],[1,sh(c,-.15)]]);R.rr(ctx,38,-24,6,9,2);ctx.fill();ctx.fillStyle='#8a4a4a';ctx.beginPath();ctx.arc(43,-21,.8,0,PI*2);ctx.arc(43,-17,.8,0,PI*2);ctx.fill();
 ctx.fillStyle=sh(c,-.12);ctx.beginPath();ctx.moveTo(24,-29);ctx.lineTo(30,-38);ctx.lineTo(33,-28);ctx.closePath();ctx.fill();ojo(ctx,33,-25,1.1,c,o.mal);ctx.restore();
 if(o.tos&&(T%2.5)<.5)for(let k=0;k<6;k++)blob(ctx,x+(o.flip?-1:1)*(46+k*5)*s,y-20*s,2.5*s,'#ffffff',.5);}
/* perro mestizo */
function perro(ctx,x,y,s,T,o){o=o||{};const c=o.color||'#a87a4a',col={pelo:c,panza:sh(c,.25)};base(ctx,x,y,s,o);blobE(ctx,0,1,30,4,'#000',.3);
 if(o.mal){torso(ctx,[[30,-10],[12,-22],[-16,-22],[-32,-12],[-30,-2],[20,-1]],col);vol(ctx,34,-14,10,8,c);ctx.fillStyle=sh(c,-.2);ctx.beginPath();ctx.ellipse(28,-20,4,8,.6,0,PI*2);ctx.fill();ctx.fillStyle='#1a120c';ctx.beginPath();ctx.ellipse(44,-12,2.4,2,0,0,PI*2);ctx.fill();ojo(ctx,36,-16,1.2,c,true);ctx.restore();return;}
 const w=o.camina?T*6:0;for(const [px,f,at] of [[-22,0,1],[16,PI,1],[-18,PI,0],[20,0,0]]){const a=Math.sin(w+f)*.35;miembro(ctx,[[px,-26,4.6],[px+Math.sin(a)*6,-12,3.4],[px+Math.sin(a)*10,-1,3]],{pelo:c,panza:sh(c,.25)},!!at);}
 torso(ctx,[[26,-42],[10,-40],[-14,-38],[-28,-34],[-30,-24],[-14,-20],[10,-22],[24,-26],[30,-34]],col,{pecho:[26,-30]});
 ctx.strokeStyle=c;ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-28,-36);ctx.quadraticCurveTo(-40,-46+Math.sin(T*8)*4,-36,-56);ctx.stroke();
 const hy=-50;vol(ctx,32,hy,10,9,c);ctx.fillStyle=sh(c,.1);R.rr(ctx,36,hy-2,14,9,4);ctx.fill();ctx.fillStyle='#1a120c';ctx.beginPath();ctx.ellipse(50,hy,2.6,2.2,0,0,PI*2);ctx.fill();
 ctx.fillStyle=sh(c,-.25);ctx.beginPath();ctx.ellipse(26,hy-4,4,9,.5,0,PI*2);ctx.fill();ojo(ctx,36,hy-4,1.4,c,false);if(o.camina||o.jadea){ctx.fillStyle='#d8707a';ctx.beginPath();ctx.ellipse(46,hy+8,2.4,4,0,0,PI*2);ctx.fill();}ctx.restore();}
/* rata */
function rata(ctx,x,y,s,T,o){o=o||{};const c='#6a6258',col={pelo:c,panza:'#8a8278'};base(ctx,x,y,s,o);blobE(ctx,0,1,12,2,'#000',.3);const w=T*12;
 ctx.strokeStyle='#b89a8a';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(-12,-4);ctx.quadraticCurveTo(-24,-2+Math.sin(w)*2,-32,-6);ctx.stroke();
 torso(ctx,[[8,-10],[-4,-11],[-12,-8],[-13,-3],[0,-1],[10,-3],[13,-6]],col);vol(ctx,13,-7,4,3.4,c);ctx.fillStyle='#c8a0a0';ctx.beginPath();ctx.arc(10,-11,2,0,PI*2);ctx.fill();ojo(ctx,14,-8,.8,c);
 ctx.fillStyle='#c8a0a0';ctx.beginPath();ctx.arc(18,-6.5,.8,0,PI*2);ctx.fill();ctx.restore();}
/* pez muerto en la arena */
function pez(ctx,x,y,s,o){o=o||{};ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.rotate(o.ang||0);const c=o.color||'#b8c4cc';blobE(ctx,0,2,18,3,'#000',.25);
 ctx.fillStyle=lg(ctx,0,-6,0,4,[[0,sh(c,-.2)],[.4,sh(c,.25)],[1,'#e8ecf0']]);ctx.beginPath();ctx.moveTo(-16,-1);ctx.quadraticCurveTo(0,-8,14,-1);ctx.quadraticCurveTo(0,4,-16,0);ctx.fill();
 ctx.beginPath();ctx.moveTo(-15,-1);ctx.lineTo(-22,-5);ctx.lineTo(-21,3);ctx.closePath();ctx.fill();ctx.fillStyle='#1a1a1a';ctx.beginPath();ctx.arc(10,-2,1,0,PI*2);ctx.fill();ctx.restore();}
function almejas(ctx,x,y,s,n){for(let k=0;k<(n||8);k++){const px=x+(h01(k*7)-.5)*30*s,py=y+(h01(k*3)-.5)*8*s;ctx.fillStyle=lg(ctx,px-5*s,py-4*s,px+5*s,py+3*s,[[0,'#e8dcc8'],[1,'#8a7a62']]);ctx.beginPath();ctx.ellipse(px,py,5*s,3.4*s,h01(k)*1.5,0,PI*2);ctx.fill();
 ctx.strokeStyle='rgba(90,70,50,.5)';ctx.lineWidth=.6;for(let j=0;j<3;j++){ctx.beginPath();ctx.ellipse(px,py,(5-j*1.4)*s,(3.4-j*.9)*s,h01(k)*1.5,PI,PI*2);ctx.stroke();}}}
return {gallina,pato,pelicano,lobo,pinguino,gaviota,cerdo,perro,rata,pez,almejas};})();
if(typeof module!=='undefined')module.exports=RE_ANIMAL;

/* VIBRA · estilo realista de los juegos de Una Salud: influenza aviar (h5n1), AHXN-25 (ahxn25), Bahía del Sol (bahia) y Alto Nevado (alto).
   Lugares pintados con cielo que se mueve, animales con volumen, animaciones de inicio y mapas (satelital donde el lugar es real).
   Misma interfaz que RE_JUEGO: escena(kind), lugar(place,w,st), mapa(MP,st,mide), setTu, tu, CREDITOS, CORTO. */
const RE_SALUD=(()=>{const R=RE,{W,H,lg,rg,blob,blobE,sh,mix,rgba,h01,poly,rr}=R;const A=RE_ANIMAL,J=RE_JUEGO,G=RE_GATO;const PI=Math.PI;
const META=(typeof RE_META!=='undefined')?RE_META:{};
const ease=t=>t<0?0:t>1?1:t*t*(3-2*t),ss=(a,b,v)=>ease((v-a)/(b-a));
const AR0=()=>(typeof window!=='undefined'&&window.__ARTE)||{};
const fig=(ctx,k,x,y,h,o)=>J.fig(ctx,k,x,y,h,o);
const existe=k=>{if(!k||k==='narr')return false;if(k==='tu'||J.GEN[k])return true;const RT=(AR0().RETRATOS)||(typeof RETRATOS!=='undefined'?RETRATOS:null);return !!(RT&&RT.PJ&&RT.PJ[k]);};
function vida(T,q,habla,animo){const hab=habla&&((T+q*1.3)%6)<4.2;const g=hab?'habla':(['frente','cruzados','frente','brazos'][Math.floor(R.suave(T,5,q*17)*3.99)]);
 return {T,fase:q*1.7,habla:hab,gesto:animo<35&&!hab?'cruzados':g,serio:animo<35,animo,mira:Math.sin(T*.4+q)*.05};}
function animo(st){if(!st||!st.ind)return 60;const v=Object.values(st.ind).filter(x=>typeof x==='number');return v.length?v.reduce((a,b)=>a+b,0)/v.length:60;}
const ind=(st,k,d)=>st&&st.ind&&typeof st.ind[k]==='number'?st.ind[k]:d;
function acabado(ctx,o){R.acabado(ctx,Object.assign({vin:.36,grano:.05},o||{}));}
function luz(ctx,T){ctx.globalCompositeOperation='screen';blobE(ctx,480,110,540,250,'#fff4e0',.1+.02*Math.sin(T*.7));ctx.globalCompositeOperation='source-over';}
const ID=(typeof window!=='undefined'&&window.VIBRA_GUIA&&window.VIBRA_GUIA.id)||'h5n1';
const JUEGOS={h5n1:{eq:['tu','cam','ign'],mesa:['cam','ign','tu','rut'],fuera:'vplaya'},ahxn25:{eq:['tu','cam','ign'],mesa:['cam','ign','tu','rem'],fuera:'vlaguna'},
 bahia:{eq:['tu','bel','tom'],mesa:['bel','tom','tu','rut'],fuera:'vcaleta'},alto:{eq:['tu','jor','pau'],mesa:['jor','pau','tu','rut'],fuera:'vestero'}};
const CF=JUEGOS[ID]||JUEGOS.h5n1;
const PLACA=Object.assign({sala:'sala',radio:'vradio',hospital:'vhospital',cesfam:'vhospital',clinica:'vhospital',lab:'lab',laboratorio:'lab',feria:'feria',municipio:'municipio',
 plantel:'vplantel',playa:'vplaya',costa:'vplaya',caleta:'vcaleta',humedal:'vhumedal',jardin:'vjardin',traspatio:'vtraspatio',laguna:'vlaguna',porcino:'vporcino',
 planta:'vsalmonera',estero:'vestero',vertedero:'vvertedero',escuela:'vescuela',predio:'lecheria',campo:'predio'},ID==='alto'?{planta:'vbiopork'}:{});
const DENTRO=new Set(['sala','vradio','vhospital','lab']);
const MODO_EXT={feria:'dia',municipio:'dia',lecheria:'manana',predio:'dia'};
function fondo(ctx,n,T,o){o=o||{};const m=META[n]||{};if(!DENTRO.has(n)){const hor=m.hor!=null?m.hor:220;R.cielo(ctx,Math.min(H,hor+30),o.modo||(o.gris?'gris':MODO_EXT[n]||'dia'),T,{nubes:.7,solX:760,solY:60,semilla:n.length});}
 if(!R.dibPlaca(ctx,n)){ctx.fillStyle='#2a2e34';ctx.fillRect(0,0,W,H);}
 if(m.mar){const [y0,y1]=m.mar;for(let k=0;k<70;k++){const z=h01(k*3),y=y0+4+(y1-y0-8)*z*z;const x=((h01(k*7)*W+T*(6+z*18))%(W+80))-40;ctx.strokeStyle=rgba('#f4f8fa',.1+z*.3*(.5+.5*Math.sin(T*2+k)));ctx.lineWidth=.8+z*1.4;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+10+z*50,y);ctx.stroke();}}
 if(DENTRO.has(n))luz(ctx,T);}
function lluvia(ctx,T,n){ctx.strokeStyle='rgba(200,214,230,.45)';ctx.lineWidth=1.2;for(let k=0;k<(n||220);k++){const x=(h01(k*7)*W+T*60)%W,y=(h01(k*3)*H+T*(500+h01(k)*200))%H;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-6,y+18);ctx.stroke();}ctx.fillStyle='rgba(40,50,70,.18)';ctx.fillRect(0,0,W,H);}
function cartel(ctx,x,y,s,tit,lin){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#5a4a3a';ctx.fillRect(-4,-120,8,120);ctx.fillStyle='#f4f0e2';rr(ctx,-70,-170,140,90,6);ctx.fill();ctx.strokeStyle='#c8302a';ctx.lineWidth=4;rr(ctx,-70,-170,140,90,6);ctx.stroke();
 ctx.fillStyle='#c8302a';ctx.fillRect(-70,-170,140,24);R.texto(ctx,tit,0,-153,13,'#ffffff',900);(lin||[]).forEach((t,i)=>R.texto(ctx,t,0,-128+i*15,10,'#2a2a2a',700));ctx.restore();}

/* ---------- animales de cada lugar ---------- */
function fauna(ctx,place,T,st,o){o=o||{};const a=ind(st,'ani',70),e=ind(st,'eco',60),mal=e<50;
 if(place==='caleta'){if(ID==='bahia'){for(let k=0;k<(mal?9:3);k++)A.pez(ctx,470+k*34+h01(k)*12,490+(k%3)*14,1.5,{ang:h01(k*3)-.5});A.almejas(ctx,660,500,2.2,10);if(!o.sinGente)fig(ctx,'pescador',740,520,300,{...vida(T,4,false,60),flip:true});}
  else{A.pelicano(ctx,500,440,1.6,T,{mal:mal});A.pelicano(ctx,600,452,1.6,T+3,{mal:e<40});A.pelicano(ctx,700,438,1.5,T+5,{});A.gaviota(ctx,300+((T*40)%700),120,2.2,T,{vuela:true});}}
 if(place==='playa'){A.lobo(ctx,600,480,1.7,T,{mal:a<55,echado:a<40});A.pelicano(ctx,470,460,1.5,T,{mal:mal});A.pelicano(ctx,770,468,1.5,T+2,{muerto:e<40});for(let k=0;k<(mal?6:1);k++)A.pez(ctx,420+k*60,505+(k%2)*10,1.4,{ang:h01(k)*.6-.3});A.gaviota(ctx,200+((T*50)%800),110,2,T,{vuela:true});}
 if(place==='costa'){A.lobo(ctx,540,470,1.6,T,{mal:mal});A.lobo(ctx,720,486,1.7,T+4,{mal:e<40,echado:e<40});A.pinguino(ctx,430,452,1.6,T,{mal:e<45});A.pinguino(ctx,462,458,1.6,T+1,{});A.pinguino(ctx,820,460,1.6,T+2,{mal:mal});}
 if(place==='plantel'){const d=a<50;for(let k=0;k<6;k++)A.gallina(ctx,440+k*44,486+(k%2)*10,1.6,T+k,{color:'#f4efe6',mal:d&&k%2===0,muerto:a<35&&k===4});for(let k=0;k<4;k++)A.gallina(ctx,470+k*50,516,1.7,T+k*2,{color:'#c8743a',mal:d&&k===1});}
 if(place==='traspatio'){const d=a<50;A.gallina(ctx,480,490,1.7,T,{color:'#c8743a',mal:d});A.gallina(ctx,540,500,1.7,T+2,{color:'#f4efe6'});A.gallina(ctx,600,486,1.7,T+3,{color:'#3a2a1f',mal:d&&a<40});A.pato(ctx,680,506,1.7,T,{mal:e<40});A.pato(ctx,740,512,1.7,T+1,{color:'#f0ece0',cabeza:'#f0ece0'});}
 if(place==='jardin'){const d=a<50;A.pato(ctx,450,432,1.6,T,{agua:true,mal:d});A.pato(ctx,530,438,1.6,T+3,{agua:true,color:'#f0ece0',cabeza:'#f0ece0'});A.pato(ctx,600,428,1.5,T+5,{agua:true,mal:d&&a<40});J.cisne(ctx,690,436,1.3,T,e<40);}
 if(place==='humedal'){const dead=e<55;J.cisne(ctx,330,392,1.2,T,dead);J.cisne(ctx,560,402,1.2,T+3,dead);J.cisne(ctx,450,420,1.3,T+6,e<40);A.pato(ctx,680,396,1.4,T,{agua:true});}
 if(place==='porcino'){const sick=a<55;for(let k=0;k<3;k++)A.cerdo(ctx,420+k*90,470,1.5,T+k,{mal:sick&&k%2===0,echado:sick&&k===0,tos:sick});for(let k=0;k<3;k++)A.cerdo(ctx,460+k*90,520,1.6,T+k*2,{flip:true,camina:!sick});}
 if(place==='laguna')laguna(ctx,T,st);
 if(place==='estero'){A.rata(ctx,460,500,1.8,T,{});A.rata(ctx,560,512,1.8,T+2,{flip:true});A.rata(ctx,((T*80)%1100)-80,530,1.8,T,{});}
 if(place==='predio'&&ID==='alto'){J.vaca(ctx,560,450,1.3,T,{});J.vaca(ctx,720,470,1.4,T+4,{color:'#3b2f2a',mancha:'#f0ece4',flip:true});A.perro(ctx,470,510,1.6,T,{mal:a<50});A.perro(ctx,640,520,1.6,T+3,{flip:true});}
 if(place==='planta'&&ID==='alto'){for(let k=0;k<4;k++)A.cerdo(ctx,560+k*80,500+(k%2)*14,1.4,T+k,{mal:a<50&&k%2===0,tos:a<50});}
 if(place==='planta'&&ID==='bahia'){for(let k=0;k<3;k++)A.gaviota(ctx,((T*40+k*300)%1100)-60,90+k*30,2,T+k,{vuela:true});}
 if(place==='vertedero'){for(let k=0;k<(mal?5:2);k++)A.rata(ctx,300+k*110,470+h01(k)*40,1.8,T+k,{flip:k%2===1});}
 if(place==='escuela'){fig(ctx,{piel:'#c98d68',pelo:'#2a1c14',ropa:'#3f7a4f',pant:'#2a3a5a',peinado:'corto',nino:true},560,520,320,{T,walk:T*6,fase:1});fig(ctx,{piel:'#e0b08a',pelo:'#5a3b26',ropa:'#e86f8a',pant:'#3a3a4a',peinado:'coleta',cuerpo:'f',nino:true},640,524,320,{T,fase:2,gesto:'arriba'});}}
/* laguna con el nivel de agua de la semana: el agua y las aves cambian con el caso */
function semana(st){let N=null,D=null;try{N=AR0().NODES;D=AR0().DATOS;}catch(e){}const n=N&&st?N.find(x=>x.id===st.node):null;return {w:(n&&n.sem)||1,D};}
function laguna(ctx,T,st,w0){const m=META.vlaguna||{};const [cx,cy,rx,ry]=m.cubeta||[480,390,420,96];const {w,D}=w0?{w:w0,D:(AR0().DATOS)}:semana(st);const amb=D&&D.ambiente&&D.ambiente[w-1];
 const lvl=amb?amb[3]:50,aves=amb?amb[4]:300,muertas=amb?amb[5]:4;const k=Math.max(.18,lvl/60);const e=ind(st,'eco',60);
 ctx.fillStyle=lg(ctx,0,cy-ry*k,0,cy+ry*k,[[0,e>=50?'#7aa8c0':'#8a9a7a'],[1,e>=50?'#3a6a80':'#5a6a4a']]);ctx.beginPath();ctx.ellipse(cx,cy+ry*(1-k)*.3,rx*k,ry*k,0,0,PI*2);ctx.fill();
 ctx.strokeStyle='rgba(255,255,255,.25)';ctx.lineWidth=1.4;for(let j=0;j<12;j++){const ph=(T*.2+j/12)%1;ctx.beginPath();ctx.moveTo(cx-rx*k*.8+h01(j*7)*rx*k*1.6,cy+ry*(1-k)*.3+(h01(j*3)-.5)*ry*k*1.2);ctx.lineTo(cx-rx*k*.8+h01(j*7)*rx*k*1.6+20+ph*20,cy+ry*(1-k)*.3+(h01(j*3)-.5)*ry*k*1.2);ctx.stroke();}
 const nA=Math.min(14,Math.round(aves/50));for(let j=0;j<nA;j++){const px=cx+(h01(j*7)-.5)*rx*k*1.5,py=cy+ry*(1-k)*.3+(h01(j*3)-.5)*ry*k*1.1;A.pato(ctx,px,py,.8+(py-cy)/400,T+j,{agua:true,color:j%3?'#3a3a3a':'#8a7a62',cabeza:j%3?'#2a2a2a':'#2a6a3a',flip:j%2===0});}
 const nM=Math.min(10,Math.round(muertas/4));for(let j=0;j<nM;j++){const an=j*.7+.3;A.pato(ctx,cx+Math.cos(an)*rx*(k+.12),cy+Math.sin(an)*ry*(k+.2)+10,.9,T,{muerto:true,color:'#8a7a62',cabeza:'#4a4a3a'});}
 return {lvl,aves,muertas};}

/* ---------- lugares ---------- */
const PUESTOS_IN={eq:[120,240,360],npc:840};const PUESTOS_EXT={eq:[110,230,350],npc:860};
let ultimo='',ultimoW='';
function lugar(place,w,st){const n=PLACA[place];if(!n)return null;const dentro=DENTRO.has(n);const P=dentro?PUESTOS_IN:PUESTOS_EXT;const entra=place!==ultimo,npc=w!==ultimoW;ultimo=place;ultimoW=w;const m=animo(st);
 const EQ=CF.eq;const enEq=EQ.includes(w);const yb=dentro?548:532,hh=dentro?340:316;const e=ind(st,'eco',60);
 return (ctx,T)=>{fondo(ctx,n,T,{gris:!dentro&&m<38});if(place==='estero'&&e<45){ctx.fillStyle=rgba('#7a6a42',.35);ctx.fillRect(0,260,W,H-260);}
  fauna(ctx,place,T,st);
  EQ.forEach((k,q)=>{const x0=P.eq[q];const camina=entra&&T<2.6;const dx=camina?Math.min(0,-420+T*170+q*20):0;const v=vida(T,q,w===k&&!camina,m);
   fig(ctx,k,x0+dx,yb+(q%2)*6,hh,camina?{T,walk:T*7+q,fase:q}:{...v,flip:false});});
  if(w&&!enEq&&existe(w)){const ent=npc&&T<2;const dx=ent?Math.max(0,300-T*160):0;fig(ctx,w,P.npc+dx,yb+4,hh,ent&&dx>0?{T,walk:T*7,flip:true}:{...vida(T,7,true,m),flip:true});}
  if(!dentro&&m<38)lluvia(ctx,T,90);if(m<35){ctx.fillStyle='rgba(20,24,36,.18)';ctx.fillRect(0,0,W,H);}acabado(ctx,{vin:dentro?.42:.34});};}

/* ---------- escenas comunes ---------- */
function mesa(ctx,T){fondo(ctx,'sala',T);const g=[...CF.mesa,'autoridad','agricultor'].filter(existe).slice(0,6);const n=g.length,hab=Math.floor(T/4)%n;
 g.forEach((k,q)=>{const x=130+q*(700/(n-1));fig(ctx,k,x,540+(q%2)*8,330,{...vida(T,q,q===hab,60),flip:x>480});});acabado(ctx);}
function prensa(ctx,T){fondo(ctx,'municipio',T);J.podio(ctx,480,430,150);J.micros(ctx,480,400,5);fig(ctx,'tu',480,560,320,{T,fase:1,habla:(T%7)<5,gesto:'habla'});
 J.publico(ctx,T,6,600,{camaras:true,sem:ID.length*3});acabado(ctx);}
function aviso(ctx,T){const n=CF.fuera;fondo(ctx,n,T);if(n==='vlaguna')laguna(ctx,T,null,12);cartel(ctx,520,520,1.5,'AVISO SANITARIO',['No toque animales','enfermos o muertos.','Avise al SAG.']);
 fig(ctx,'inspectora',380,540,320,{T,fase:1,gesto:'muestra'});fig(ctx,J.azar(12),720,540,310,{...vida(T,2,false,55),flip:true});fig(ctx,J.azar(15),820,548,316,{...vida(T,3,false,55),flip:true});acabado(ctx);}
function terreno(ctx,T){const n=CF.fuera;const pl={vplaya:'playa',vlaguna:'laguna',vcaleta:'caleta',vestero:'estero'}[n];fondo(ctx,n,T);fauna(ctx,pl,T,{ind:{eco:45,ani:50}},{sinGente:true});
 fig(ctx,'inspectora',300,540,320,{T,fase:1,gesto:'muestra'});fig(ctx,'inspector',180,548,320,{T,fase:2,gesto:'tablet'});fig(ctx,'cientifica',880,546,316,{T,fase:3,gesto:'muestra',flip:true});acabado(ctx);}

/* ---------- animaciones de inicio ---------- */
/* influenza aviar: el virus baja por la costa de Perú a Chile (imagen satelital real) */
const ARI={top:-14.6864,bot:-32.7086,x0:-98.4733,x1:-63.2817};
const merc=l=>Math.log(Math.tan(PI/4+l*PI/360));
const geo=(lat,lon)=>[(lon-ARI.x0)/(ARI.x1-ARI.x0)*W,(merc(ARI.top)-merc(lat))/(merc(ARI.top)-merc(ARI.bot))*H];
const COSTA_N=[[-14.7,-75.9],[-15.4,-75.1],[-16.3,-73.6],[-17.0,-72.1],[-17.7,-71.3],[-18.48,-70.32],[-19.6,-70.2],[-20.21,-70.15],[-21.5,-70.1],[-22.1,-70.2],[-23.65,-70.4],[-25.4,-70.5],[-27.1,-70.9],[-29.9,-71.35],[-32.7,-71.6]];
function rotuloT(ctx,txt,x,y,a,c){ctx.save();ctx.globalAlpha=a;ctx.font='700 15px system-ui,sans-serif';ctx.lineWidth=4;ctx.strokeStyle='rgba(8,12,20,.85)';ctx.textAlign='right';ctx.strokeText(txt,x,y);ctx.fillStyle=c||'#ffffff';ctx.fillText(txt,x,y);ctx.restore();}
function arica(ctx,T){const img=R.placa('f_arica');const z=1+.06*ss(0,20,T);ctx.save();ctx.translate(W*.8,H*.35);ctx.scale(z,z);ctx.translate(-W*.8,-H*.35);if(img)ctx.drawImage(img,0,0,W,H);else{ctx.fillStyle='#14243a';ctx.fillRect(0,0,W,H);}
 const P=COSTA_N.map(([la,lo])=>geo(la,lo));const L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const tot=L[L.length-1];
 const hasta=tot*Math.min(1,.12+ss(4,17,T)*.6);ctx.lineCap='round';ctx.lineJoin='round';
 for(const [lw,a] of [[16,.18],[8,.4],[4,.95]]){ctx.strokeStyle=rgba('#e8402a',a);ctx.lineWidth=lw;ctx.beginPath();ctx.moveTo(P[0][0],P[0][1]);for(let i=1;i<P.length;i++){if(L[i]>hasta){const f=(hasta-L[i-1])/(L[i]-L[i-1]);ctx.lineTo(P[i-1][0]+(P[i][0]-P[i-1][0])*f,P[i-1][1]+(P[i][1]-P[i-1][1])*f);break;}ctx.lineTo(P[i][0],P[i][1]);}ctx.stroke();}
 for(let k=0;k<40;k++){const u=h01(k*7)*hasta;let i=1;while(i<L.length-1&&L[i]<u)i++;const f=(u-L[i-1])/(L[i]-L[i-1]);const px=P[i-1][0]+(P[i][0]-P[i-1][0])*f-4-h01(k*3)*10,py=P[i-1][1]+(P[i][1]-P[i-1][1])*f+(h01(k*5)-.5)*8;blob(ctx,px,py,2.4,'#ffffff',.7*(.5+.5*Math.sin(T*3+k)));}
 [[-16.3,-73.6,0],[-18.48,-70.32,15],[-20.21,-70.15,17.4],[-23.65,-70.4,17.4]].forEach(([la,lo,t0])=>{const [x,y]=geo(la,lo);const a=t0?ss(t0,t0+.6,T):1;blob(ctx,x,y,16+4*Math.sin(T*4),'#ff5a40',.4*a);ctx.fillStyle=rgba('#ffffff',a);ctx.beginPath();ctx.arc(x,y,4,0,PI*2);ctx.fill();});
 ctx.restore();
 /* en la orilla: aves que caminan torcidas (9 s) y personal con protección (13 s) */
 if(T>8.6){const a=ss(8.6,9.4,T);ctx.globalAlpha=a;const cx=250,cy=360,r=170;ctx.save();ctx.beginPath();ctx.arc(cx,cy,r,0,PI*2);ctx.clip();R.dibPlaca(ctx,'vplaya');ctx.save();ctx.translate(cx-r-480*.2,cy-r-160);ctx.scale(.75,.75);
   A.pelicano(ctx,420,470,1.9,T,{mal:true});A.pelicano(ctx,560,490,1.9,T+2,{muerto:true});A.pelicano(ctx,300,480,1.8,T+5,{mal:true});
   if(T>12.6){fig(ctx,{piel:'#d8a07a',pelo:'#2a1c14',ropa:'#f4f4f4',pant:'#f4f4f4',peinado:'corto',bata:true},700,560,330,{T,fase:1,gesto:'muestra',flip:true});}ctx.restore();ctx.restore();
  ctx.lineWidth=6;ctx.strokeStyle='#f4f2ec';ctx.beginPath();ctx.arc(cx,cy,r,0,PI*2);ctx.stroke();ctx.globalAlpha=1;}
 ctx.save();ctx.globalAlpha=.85;ctx.fillStyle='#fff';ctx.font='700 13px system-ui,sans-serif';ctx.textAlign='center';ctx.fillText('N',W-30,30);ctx.beginPath();ctx.moveTo(W-30,36);ctx.lineTo(W-36,52);ctx.lineTo(W-24,52);ctx.closePath();ctx.fill();ctx.restore();
 acabado(ctx,{vin:.3,grano:.03});}
/* AHXN-25: la laguna en 20 semanas (un segundo por semana) */
function laguna20(ctx,T){const w=Math.min(20,Math.floor(T)+1);fondo(ctx,'vlaguna',T,{modo:T>14?'atardecer':'dia'});const r=laguna(ctx,T,null,w);
 const sol=T>=14?Math.min(6,Math.floor(T-13)):0;for(let k=0;k<sol;k++){const x=650+k*48,y=74;blob(ctx,x,y,22,'#ffd060',.5);ctx.fillStyle='#ffd84a';ctx.beginPath();ctx.arc(x,y,10,0,PI*2);ctx.fill();}
 ctx.fillStyle='rgba(10,14,20,.66)';rr(ctx,W-260,H-132,236,108,12);ctx.fill();R.texto(ctx,'Agua: '+String(r.lvl).replace('.',',')+' %',W-142,H-100,17,'#8ad0ff',800);R.texto(ctx,'Aves: '+r.aves,W-142,H-72,17,'#ffffff',700);R.texto(ctx,'Muertas: '+r.muertas,W-142,H-44,17,'#ff8a7a',800);
 acabado(ctx,{vin:.3});}
/* Bahía del Sol: la floración avanza desde mar adentro hasta la orilla */
function floracion(ctx,T){if(T<12){R.dibPlaca(ctx,'vmbahia')||(ctx.fillStyle='#2a5a7a',ctx.fillRect(0,0,W,H));const bY=X=>(52-Math.sin((X-96)/60)*10+(X>150?(X-150)*.5:0))*5;
  ctx.globalCompositeOperation='screen';blobE(ctx,480,420,600,200,'#ff9a5a',.08+.04*ss(0,3,T));ctx.globalCompositeOperation='source-over';
  if(T>3.6){const k=ss(4,8,T);for(let j=0;j<26;j++){const ph=(T*.15+j/26)%1;blob(ctx,90+Math.sin(j)*30*ph+ph*90,bY(18)+10+ph*120*k,10+ph*30,'#8a6a3a',.35*(1-ph)*k);}
   for(let j=0;j<20;j++){const ph=(T*.2+j/20)%1;blob(ctx,612+ph*30,bY(122)+40+ph*90*k,8+ph*22,'#c8b090',.3*(1-ph)*k);}}
  if(T>7.6){const k=ss(8,12,T);const cx=550,cy=520-k*120,rx=160+k*200,ry=40+k*50;ctx.save();ctx.beginPath();ctx.rect(0,0,W,H);ctx.clip();
   for(let j=0;j<60;j++){const a=h01(j*7)*PI*2,d=Math.sqrt(h01(j*3));blob(ctx,cx+Math.cos(a)*rx*d,cy+Math.sin(a)*ry*d+Math.sin(T+j)*4,24+h01(j)*30,j%3?'#a8452f':'#8e3a2a',.28);}ctx.restore();
   rotuloT(ctx,'Alexandrium catenella',cx+rx*.4,cy-ry-10,ss(8,9,T),'#ffb0a0');}
  ctx.fillStyle='#fff';ctx.font='700 14px system-ui,sans-serif';ctx.textAlign='left';
  if(T>3.6&&T<8)rotuloT(ctx,'Nutrientes del río',220,bY(18)+70,ss(4,5,T),'#ffe0b0');if(T>3.6&&T<8)rotuloT(ctx,'RILES de la planta',760,bY(122)+86,ss(4.4,5.4,T),'#e8e0d0');
  acabado(ctx,{vin:.3,grano:.03});return;}
 fondo(ctx,'vplaya',T);ctx.fillStyle=rgba('#a8452f',.35);ctx.fillRect(0,214,W,100);for(let k=0;k<9;k++)A.pez(ctx,380+k*52+h01(k)*20,470+(k%3)*18,1.6,{ang:h01(k*3)-.5});
 if(T<16){fig(ctx,'ros',560,532,316,{T,fase:1,gesto:'muestra'});fig(ctx,{piel:'#b8805a',pelo:'#2a1c14',ropa:'#3a6a8a',peinado:'coleta',cuerpo:'f',delantal:true},700,536,316,{T,fase:2,gesto:'frente',flip:true});A.almejas(ctx,630,520,2.4,10);}
 else{A.lobo(ctx,560,488,2,T,{mal:true});rotuloT(ctx,'Temblores',700,330,ss(16,17,T),'#ffd0a0');}
 acabado(ctx);}
/* Alto Nevado: la crecida del estero Las Perdices */
function crecida(ctx,T){if(T<4||T>=12){fondo(ctx,'vestero',T,{modo:'gris'});const m=META.vestero||{};
  if(T<4){lluvia(ctx,T,300);}else{ctx.fillStyle=rgba('#6a5a3a',.45);ctx.beginPath();ctx.ellipse(300,470,160,30,0,0,PI*2);ctx.fill();ctx.beginPath();ctx.ellipse(700,500,200,34,0,0,PI*2);ctx.fill();
   for(let k=0;k<3;k++)A.rata(ctx,((T*70+k*300)%1000)-40,486+k*16,1.9,T+k,{});
   if(T>=15){fig(ctx,{piel:'#c98d68',pelo:'#2a1c14',ropa:'#d6452f',pant:'#2a3a5a',peinado:'corto',nino:true},620,520,320,{T,fase:1,gesto:'arriba'});fig(ctx,{piel:'#e0b08a',pelo:'#5a3b26',ropa:'#3f7a4f',pant:'#3a3a4a',peinado:'coleta',cuerpo:'f',nino:true},760,526,320,{T,walk:T*5,fase:2});
    for(let k=0;k<8;k++){const ph=(T*1.5+k/8)%1;blob(ctx,640+Math.cos(k)*40*ph,470-ph*40,3,'#c8d8e8',.7*(1-ph));}}}
  acabado(ctx,{vin:.4});return;}
 R.dibPlaca(ctx,'vmalto');const eY=X=>(66+Math.sin(X/22)*8+(X<60?(60-X)*.08:0))*5;const k=ss(4,8,T);
 ctx.fillStyle=rgba('#6a7a6a',.7);ctx.beginPath();ctx.moveTo(0,eY(0)-8-k*40);for(let i=0;i<=W;i+=8)ctx.lineTo(i,eY(i/5)-8-k*(30+Math.sin(i/40)*14));for(let i=W;i>=0;i-=8)ctx.lineTo(i,eY(i/5)+8+k*(60+Math.sin(i/50)*20));ctx.closePath();ctx.fill();
 if(T>5){const k2=ss(5,9,T);blobE(ctx,780,345,46+k2*80,18+k2*40,'#6a5232',.8);rotuloT(ctx,'Rebalsa el pozo de purines',W-20,430,ss(5.5,6.5,T),'#ffd0a0');}
 if(T>8){const k3=ss(8,12,T);for(let j=0;j<50;j++){const ph=(T*.25+j/50)%1;blob(ctx,900-ph*500*k3+Math.sin(j)*30,400+Math.cos(j*2)*40-ph*80*k3,5+h01(j)*6,['#d64a3a','#e9e4dc','#2f6f8f','#7a6a4a','#1a1a1a'][j%5],.8*(1-ph));}rotuloT(ctx,'Barro y basura hacia los potreros',W-20,470,ss(8.5,9.5,T),'#ffe0b0');}
 lluvia(ctx,T,140);acabado(ctx,{vin:.3,grano:.03});}

const ESC={mesa,prensa,aviso,terreno,arica,laguna20,floracion,crecida};
function escena(kind){if(ESC[kind])return (ctx,T)=>ESC[kind](ctx,T);if(PLACA[kind])return lugar(kind,null,null);return null;}

/* ---------- mapas ---------- */
function pin(ctx,x,y,vis,T,i){const p=(Math.sin(T*3+i)+1)/2;if(vis)blob(ctx,x,y,22+p*8,'#ffd166',.35);blobE(ctx,x+1,y+3,9,3,'#000',.35);
 ctx.fillStyle='rgba(20,16,26,.9)';ctx.beginPath();ctx.arc(x,y,8,0,PI*2);ctx.fill();ctx.fillStyle=vis?'#ffd166':'#ffffff';ctx.beginPath();ctx.arc(x,y,5,0,PI*2);ctx.fill();}
function nodos(){try{return AR0().NODES;}catch(e){return null;}}
function visto(st,nodo){const N=nodos();if(!N||!st)return false;const idx=N.findIndex(n=>n.id===st.node);return N.findIndex(n=>n.id===nodo)<=idx;}
function muestra(ctx,x,y){ctx.fillStyle='#f4f6f8';rr(ctx,x+14,y-56,12,32,4);ctx.fill();ctx.fillStyle='#c49aff';ctx.fillRect(x+16,y-42,8,15);ctx.fillStyle='#2b3550';ctx.fillRect(x+14,y-58,12,6);}
const FRENTE={n0:14,n1:20,n2:34,n3:44,n4:150,n5:150,n6:150,n7:150,n8:150,n9:150,n10:160,n11:160,n12:160,n13:192};const LN=['n0','n3','n19','n5','n11','n10','n13','n13'];
function mapa(MP,st,mide){const P=(MP||[]).map(([x,y])=>[x*5,y*5]);let MAPA=null;try{MAPA=AR0().MAPA;}catch(e){}const e=ind(st,'eco',60),a=ind(st,'ani',70);
 if(ID==='h5n1')return (ctx,T)=>{if(!R.dibPlaca(ctx,'f_chile')){ctx.fillStyle='#1a2a44';ctx.fillRect(0,0,W,H);}if(e<50){ctx.fillStyle='rgba(60,40,20,'+((50-e)/140)+')';ctx.fillRect(0,0,W,H);}
  const N=nodos();const idx=N?N.findIndex(n=>n.id===st.node):0;const fr=N?Math.max(...N.slice(0,idx+1).map(n=>FRENTE[n.id]||(idx>=13?192:14))):14;const cy=x=>(60+x*.12+Math.sin(x/9)*1.5)*5;
  for(const [lw,al] of [[14,.2],[6,.5],[3,1]]){ctx.strokeStyle=rgba('#e8402a',al);ctx.lineWidth=lw;ctx.lineCap='round';ctx.beginPath();for(let i=0;i<=Math.min(fr,192);i+=1){const x=i*5;i?ctx.lineTo(x,cy(i)+4):ctx.moveTo(x,cy(i)+4);}ctx.stroke();}
  for(let k=0;k<14;k++){const i=6+k*13;if(i>190)break;const muerto=i<fr&&(e<50?k%2===0:e<65?k%4===0:false);if(muerto){const x=i*5,y=cy(i)+14;ctx.fillStyle='#e9e4dc';ctx.beginPath();ctx.ellipse(x,y,6,2.4,.3,0,PI*2);ctx.fill();}}
  P.forEach(([x,y],i)=>pin(ctx,x,y,N?N.findIndex(n=>n.id===LN[i])<=idx:false,T,i));if(mide)[0,1,5].forEach(i=>P[i]&&muestra(ctx,P[i][0],P[i][1]));
  acabado(ctx,{vin:.25,grano:.02});};
 if(ID==='ahxn25')return (ctx,T)=>{R.dibPlaca(ctx,'vmahxn');const {w,D}=semana(st);const am=D&&D.ambiente&&D.ambiente[w-1];const lvl=am?am[3]:50;const m=(META.vmahxn||{}).laguna||[460,260,45,25];const k=Math.max(.2,lvl/57.5);
  ctx.fillStyle=e>=55?'#4f8fb8':e>=35?'#55849a':'#6f7a4a';ctx.beginPath();ctx.ellipse(m[0],m[1],m[2]*k,m[3]*k,0,0,PI*2);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=1;ctx.stroke();
  ctx.setLineDash([4,6]);ctx.strokeStyle='rgba(60,50,30,.6)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(460,260,10*4.9*1.6*5,10*4.9*5,0,0,PI*2);ctx.stroke();ctx.setLineDash([]);
  const N=nodos();const fase=N?((N.find(n=>n.id===st.node)||{fase:1}).fase):1;const pr=D&&D.predios?D.predios:[];const orden=pr.map((p,i)=>[p[7],i]).sort((x,y)=>y[0]-x[0]).map(x=>x[1]);const nR=fase<2?0:Math.round(20*Math.max(0,(100-a))/100);
  P.forEach(([x,y],i)=>{const rojo=orden.indexOf(i)<nR;blobE(ctx,x+2,y+3,12,5,'#000',.3);ctx.fillStyle=rojo?'#d64a3a':'#efe4cc';rr(ctx,x-11,y-8,22,15,3);ctx.fill();ctx.fillStyle=rojo?'#8f2a1f':'#b0472c';ctx.fillRect(x-11,y-8,22,4);
   if(pr[i]&&pr[i][1]==='Mixto'){ctx.fillStyle='#f0c94a';ctx.beginPath();ctx.arc(x+12,y-9,4,0,PI*2);ctx.fill();}if(rojo)blob(ctx,x,y,16+4*Math.sin(T*3+i),'#ff5a40',.25);});
  acabado(ctx,{vin:.25,grano:.02});};
 const base=ID==='bahia'?'vmbahia':'vmalto';
 return (ctx,T)=>{R.dibPlaca(ctx,base);
  if(ID==='bahia'){const k=Math.max(.15,Math.min(1,(75-e)/45));const cx=550,cy=420,rx=100+k*200,ry=40+k*80;for(let j=0;j<40;j++){const an=h01(j*7)*PI*2,d=Math.sqrt(h01(j*3));blob(ctx,cx+Math.cos(an)*rx*d+Math.sin(T*.6+j)*6,cy+Math.sin(an)*ry*d,22+h01(j)*24,j%3?'#a8452f':'#8e3a2a',.22);}
   if(e<50)for(let q=0;q<10;q++){const X=(40+q*14)*5,bY=(52-Math.sin((X/5-96)/60)*10+(X/5>150?(X/5-150)*.5:0))*5;ctx.fillStyle='#e9e4dc';ctx.beginPath();ctx.ellipse(X,bY+12,6,2.4,0,0,PI*2);ctx.fill();}}
  else{const eY=X=>(66+Math.sin(X/22)*8+(X<60?(60-X)*.08:0))*5;const desb=e<55?(55-e)/6*5:0;if(desb>0){ctx.strokeStyle=rgba('#6a7a6a',.6);ctx.lineWidth=12+desb*2;ctx.beginPath();for(let i=0;i<=W;i+=6)i?ctx.lineTo(i,eY(i/5)):ctx.moveTo(i,eY(i/5));ctx.stroke();}
   [[150,410],[300,430],[500,420],[700,440]].forEach(([x,y],q)=>{if(e<60||q<2){ctx.fillStyle=rgba('#5a8aa8',.8);ctx.beginPath();ctx.ellipse(x,y,34,10,0,0,PI*2);ctx.fill();}});
   const nc=Math.max(2,Math.round((100-ind(st,'per',60))/7));for(let k=0;k<nc;k++){const x=((k*37+11)%180+6)*5,y=((k*23)%30+58)*5;blob(ctx,x,y,10+3*Math.sin(T*2+k),'#d64a3a',.55);}}
  P.forEach(([x,y],i)=>pin(ctx,x,y,MAPA&&MAPA.lugares&&MAPA.lugares[i]?visto(st,MAPA.lugares[i][1]):false,T,i));
  const md=ID==='bahia'?[0,3,5]:[0,4,5];if(mide)md.forEach(i=>P[i]&&muestra(ctx,P[i][0],P[i][1]));acabado(ctx,{vin:.25,grano:.02});};}

const CREDITOS=ID==='h5n1'?{f_chile:'Costa de Chile vista desde el espacio: Sentinel-2 cloudless 2016 de EOX IT Services GmbH (contiene datos modificados de Copernicus Sentinel 2016), CC BY 4.0 (creativecommons.org/licenses/by/4.0). Girada y ajustada a los lugares del juego, con el avance del virus dibujado encima.',
  f_arica:'Costa de Perú y del norte de Chile vista desde el espacio: Sentinel-2 cloudless 2016 de EOX IT Services GmbH (contiene datos modificados de Copernicus Sentinel 2016), CC BY 4.0. Recortada, con el avance del virus dibujado encima.',
  dib:'Los lugares, las personas y los animales son dibujos hechos para VIBRA: no retratan a nadie.'}:{dib:'Los lugares, las personas y los animales son dibujos hechos para VIBRA: no retratan a nadie. '+(ID==='ahxn25'?'La laguna y los predios del caso son hipotéticos.':'La comuna y sus lugares son ficticios.')};
const CORTO={f_chile:'Imagen: Sentinel-2 cloudless 2016 de EOX · datos Copernicus · CC BY 4.0',f_arica:'Imagen: Sentinel-2 cloudless 2016 de EOX · datos Copernicus · CC BY 4.0'};
return {escena,lugar,mapa,setTu:J.setTu,tu:J.tu,CREDITOS,CORTO,ID};})();
if(typeof module!=='undefined')module.exports=RE_SALUD;

/* VIBRA · selector de estilo de arte (pixel o realista). Se carga al final de la página del juego,
   envuelve PX.draw, PX.cinePx, PX.mapa y PX.setTu, y si el jugador eligió «realista» dibuja con JG.
   Si una escena no tiene versión realista, se ve en pixel art como siempre. Elección guardada en localStorage. */
(function(){
const AR=(typeof window!=='undefined'&&window.__ARTE)||{};
const PX=AR.PX||(typeof globalThis!=='undefined'&&globalThis.PX)||null,RETRATOS=AR.RETRATOS||(typeof globalThis!=='undefined'&&globalThis.RETRATOS)||undefined;
if(!PX||typeof RE==='undefined'||typeof RE_JUEGO==='undefined')return;
const ID=(typeof window!=='undefined'&&window.VIBRA_GUIA&&window.VIBRA_GUIA.id)||'mapocho';
const FARMA=['ate','erc','vif','crf','asma'].includes(ID)&&typeof RE_FARMA!=='undefined';const SALUD=['h5n1','ahxn25','bahia','alto'].includes(ID)&&typeof RE_SALUD!=='undefined';const JG=FARMA?RE_FARMA:SALUD?RE_SALUD:RE_JUEGO;
if(ID!=='mapocho'&&!FARMA&&!SALUD)return;
const CLAVE='vibraArte',BASE=(typeof window!=='undefined'&&window.__ARTE_REAL_BASE)||'../arte-real/';
const SRC={};['rio','mina','prensa','sala','estudio','tribunal','fiscalia','lab','oficina','clinica','predio','lecheria','feria','golf','costa','calle','municipio','bocatoma','pueblo','londres','zoo','vconsulta','vurgencia','vhosp','vpabellon','vcasa','vcallejon','vabc','vciudad','vradio','vhospital','vplantel','vplaya','vcaleta','vhumedal','vjardin','vtraspatio','vlaguna','vporcino','vsalmonera','vbiopork','vestero','vvertedero','vescuela','vmbahia','vmalto','vmahxn'].forEach(n=>SRC[n]='placas/'+n+'.webp');
['mapocho','losbronces','moneda','tortolas','satelite','congreso','cuenca','arica','chile'].forEach(n=>SRC['f_'+n]='fotos/'+n+'.webp');
const pend={};let usadas=new Set();
function cargar(n){if(RE.PLACAS[n]||pend[n]||!SRC[n])return;const im=new Image();pend[n]=im;im.decoding='async';im.onload=()=>{RE.PLACAS[n]=im;delete pend[n];};im.onerror=()=>{pend[n]='error';};im.src=BASE+SRC[n];}
RE.placa=n=>{usadas.add(n);const p=RE.PLACAS[n];if(!p)cargar(n);return p||null;};
RE.dibPlaca=(ctx,n)=>{const p=RE.placa(n);if(p)ctx.drawImage(p,0,0,RE.W,RE.H);return !!p;};
let precargado=false;function precargar(){if(precargado)return;precargado=true;const L=Object.keys(SRC).filter(n=>FARMA?(['vconsulta','vurgencia','vhosp','vpabellon','vcasa','vcallejon','vabc','vciudad','lab','sala'].includes(n)):SALUD?(['sala','lab','feria','municipio','lecheria','predio','vradio','vhospital','vescuela'].includes(n)||(ID==='h5n1'&&['vplantel','vplaya','vcaleta','vhumedal','vjardin','vtraspatio','f_arica','f_chile'].includes(n))||(ID==='ahxn25'&&['vlaguna','vporcino','vmahxn'].includes(n))||(ID==='bahia'&&['vplaya','vcaleta','vsalmonera','vmbahia'].includes(n))||(ID==='alto'&&['vestero','vbiopork','vvertedero','vmalto'].includes(n))):(n[0]!=='v'));let i=0;const sig=()=>{if(i>=L.length)return;cargar(L[i++]);setTimeout(sig,400);};setTimeout(sig,2500);}

const real=()=>{try{return localStorage.getItem(CLAVE)==='realista';}catch(e){return false;}};
/* encima de cada cuadro: créditos de las fotos que se ven y aviso de carga */
function capa(fn){return (ctx,T)=>{usadas=new Set();fn(ctx,T);const W=RE.W,H=RE.H;
 const fotos=[...usadas].filter(n=>n.startsWith('f_')&&RE.PLACAS[n]);if(fotos.length){const t=fotos.map(n=>JG.CORTO[n]||'').filter(Boolean).join('  ·  ');
  ctx.font='600 12px system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';const w=ctx.measureText(t).width+16;ctx.fillStyle='rgba(10,14,20,.55)';RE.rr(ctx,W/2-w/2,H-24,w,18,9);ctx.fill();RE.texto(ctx,t,W/2,H-11,12,'rgba(255,255,255,.88)',600);}
 if([...usadas].some(n=>pend[n]&&pend[n]!=='error')){ctx.fillStyle='rgba(10,14,20,.6)';RE.rr(ctx,W/2-90,H/2-18,180,36,18);ctx.fill();RE.texto(ctx,'Cargando imagen…',W/2,H/2+6,16,'#ffffff',600);}};}
function tomar(cv,etiqueta,ajuste){if(cv._vx&&cv._vx.raf)cancelAnimationFrame(cv._vx.raf);cv._vx={};cv.style.objectFit=ajuste||'cover';if(cv.setAttribute)cv.setAttribute('data-real','1');if(etiqueta)cv.setAttribute('aria-label',etiqueta);precargar();}
function soltar(cv){if(cv&&cv._re){if(cv._re.raf)cancelAnimationFrame(cv._re.raf);cv._re=null;}if(cv&&cv.style){cv.style.objectFit='';cv.style.imageRendering='';}if(cv&&cv.removeAttribute)cv.removeAttribute('data-real');}
const O={draw:PX.draw,cinePx:PX.cinePx,mapa:PX.mapa,setTu:PX.setTu};
PX.draw=function(cv,place,w,st){if(real()&&cv&&cv.getContext){let fn=null;try{fn=JG.lugar(place,w,st);}catch(e){fn=null;}if(fn){tomar(cv,'Escena ilustrada');RE.tocar(cv,capa(fn),{quieto:6});return;}}soltar(cv);return O.draw.apply(this,arguments);};
PX.cinePx=function(cv,kind,onT){if(real()&&cv&&cv.getContext){const fn=JG.escena(kind);if(fn){tomar(cv);RE.tocar(cv,capa(fn),{onT,quieto:16});return;}}soltar(cv);return O.cinePx.apply(this,arguments);};
PX.mapa=function(cv,st,mide,tort){if(real()&&cv&&cv.getContext&&PX.MP){tomar(cv,FARMA?'Mapa ilustrado de la ciudad del caso, con los lugares numerados':SALUD?(ID==='h5n1'?'Imagen satelital de la costa de Chile, de norte a sur, con el avance del virus':ID==='ahxn25'?'Mapa ilustrado de la laguna y los 20 predios del caso':'Mapa ilustrado de la comuna, con los lugares numerados'):'Imagen satelital con el recorrido del agua desde la mina Los Bronces hasta El Monte','fill');RE.tocar(cv,capa(JG.mapa(PX.MP,st,mide,tort)),{quieto:0});return;}soltar(cv);return O.mapa&&O.mapa.apply(this,arguments);};
PX.setTu=function(pj){try{JG.setTu(pj);}catch(e){}return O.setTu&&O.setTu.apply(this,arguments);};

/* retratos de los diálogos: en estilo realista se dibuja el busto de la misma persona */
if(RETRATOS&&RETRATOS.svg){const svg0=RETRATOS.svg,CACHE={};
 RETRATOS.svg=function(p,cls,label){if(!real()||!p)return svg0.apply(this,arguments);try{const t=JG.tu&&JG.tu();
  const q=(t&&p.piel===t.piel&&p.pelo===t.pelo&&p.ropa===t.ropa)?t:Object.assign(RE.desdeRetrato(p),['mono','trenza','coletas','bob','largo'].includes(p.peinado)?{cuerpo:'f'}:{});
  const k=JSON.stringify(q);if(!CACHE[k]){const c=document.createElement('canvas');c.width=c.height=192;const x=c.getContext('2d');x.scale(1.5,1.5);
   x.fillStyle=RE.lg(x,0,0,0,128,[[0,'#3a4a62'],[1,'#1c2230']]);x.fillRect(0,0,128,128);RE.blob(x,44,30,70,'#8aa0c0',.35);RE.gente(x,q,64,q.nino?196:272,q.nino?160:228,{T:1.2,gesto:'frente'});CACHE[k]=c.toDataURL('image/png');}
  return '<svg class="'+(cls||'')+'" viewBox="0 0 32 32" role="img" aria-label="'+esc(label||'Retrato')+'"><image href="'+CACHE[k]+'" x="0" y="0" width="32" height="32"/></svg>';}catch(e){return svg0.apply(this,arguments);}};}
/* ---------- la descarga (n0 y n5): imagen satelital real con el avance de la mancha ---------- */
const RUTA=[[520,112],[510,140],[506,175],[502,210],[499,250],[496,290],[488,330],[480,370],[470,410],[455,440],[438,462],[410,461],[380,460],[350,457],[320,455],[290,452],[262,452],[230,460],[200,470],[170,477],[142,483],[128,505],[121,540]];
const MOLINA=[[700,512],[640,505],[600,500],[560,490],[523,485],[490,476],[460,468],[438,462]];
function largo(P){const L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));return L;}
const LR=largo(RUTA),LM=largo(MOLINA);
function en(P,L,u){u=Math.max(0,Math.min(L[L.length-1],u));let i=1;while(i<L.length-1&&L[i]<u)i++;const f=(u-L[i-1])/((L[i]-L[i-1])||1);return [P[i-1][0]+(P[i][0]-P[i-1][0])*f,P[i-1][1]+(P[i][1]-P[i-1][1])*f];}
function trazo(ctx,P,L,hasta,M){ctx.beginPath();let first=true;for(let i=0;i<P.length;i++){if(L[i]>hasta){const q=en(P,L,hasta);const s=M(q);ctx.lineTo(s[0],s[1]);break;}const s=M(P[i]);if(first){ctx.moveTo(s[0],s[1]);first=false;}else ctx.lineTo(s[0],s[1]);}}
const ss=(a,b,v)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t);},lerp=(a,b,k)=>a+(b-a)*k;
function rotulo(ctx,txt,x,y,o){o=o||{};ctx.save();ctx.globalAlpha*=o.a==null?1:o.a;ctx.font='700 '+(o.t||15)+'px system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';ctx.textAlign=o.al||'left';ctx.textBaseline='middle';
 const dx=o.al==='right'?-10:o.al==='center'?0:10;ctx.fillStyle=o.punto||'#ffffff';ctx.beginPath();ctx.arc(x,y,3.5,0,Math.PI*2);ctx.fill();
 ctx.lineWidth=4;ctx.lineJoin='round';ctx.strokeStyle='rgba(8,12,20,.85)';ctx.strokeText(txt,x+dx,y+(o.dy||0));ctx.fillStyle=o.c||'#ffffff';ctx.fillText(txt,x+dx,y+(o.dy||0));ctx.restore();}
function descarga(c,id){const N=!!c.noche,lento=c.lento||1,fu=c.fuerza||1;
 return (ctx,T)=>{const t=T/lento,W=RE.W,H=RE.H;
  /* cámara: empieza cerca de la mina y se abre hasta ver el Mapocho entrando a Santiago */
  const k=ss(5,15,t);let w=lerp(380,860,k),h=w*9/16,cx=lerp(525,430,k),cy=lerp(160,298,k);cx=Math.max(w/2,Math.min(960-w/2,cx));cy=Math.max(h/2,Math.min(540-h/2,cy));
  const x0=cx-w/2,y0=cy-h/2,s=960/w,M=p=>[(p[0]-x0)*s,(p[1]-y0)*s];
  const img=RE.placa('f_cuenca');if(img){const f=img.width/960;ctx.drawImage(img,x0*f,y0*f,w*f,h*f,0,0,W,H);}else{ctx.fillStyle='#3a3026';ctx.fillRect(0,0,W,H);}
  if(N){ctx.fillStyle='rgba(6,12,34,.52)';ctx.fillRect(0,0,W,H);
   for(let i=0;i<70;i++){const p=M([120+RE.h01(i*7)*200,440+RE.h01(i*13)*100]);RE.blob(ctx,p[0],p[1],(3+RE.h01(i)*4)*Math.sqrt(s),'#ffd890',.35+.25*Math.sin(T*2+i));}}
  else{ctx.fillStyle='rgba(255,240,220,.05)';ctx.fillRect(0,0,W,H);}
  ctx.lineCap='round';ctx.lineJoin='round';
  /* agua limpia: estero San Francisco, Mapocho y Molina */
  const turb=ss(11,16,t)*fu;const agua=turb>0?RE.mix('#6ec3ee','#8f7a46',turb):'#6ec3ee';
  for(const [P,L,col] of [[RUTA,LR,agua],[MOLINA,LM,'#6ec3ee']]){ctx.strokeStyle=RE.rgba(col,.35);ctx.lineWidth=7;trazo(ctx,P,L,1e9,M);ctx.stroke();ctx.strokeStyle=col;ctx.lineWidth=2.6;trazo(ctx,P,L,1e9,M);ctx.stroke();
   const tot=L[L.length-1];for(let q=0;q<Math.round(tot/22);q++){const u=((q/(tot/22))+T*.035)%1*tot;const p=M(en(P,L,u));RE.blob(ctx,p[0],p[1],3.2,'#ffffff',.65);}}
  /* planta: luces que se apagan con la falla eléctrica */
  const pl=M([528,104]),apag=t>3.5;RE.blob(ctx,pl[0],pl[1],(apag?10:22)*Math.min(2.2,Math.sqrt(s)),apag?'#6a6a6a':'#ffd56a',apag?.25+.15*Math.sin(T*9):(N?.9:.55));
  if(apag&&t<9)rotulo(ctx,'Falla eléctrica',pl[0],pl[1]-24,{c:'#ffb3a8',punto:'#ff5a4a',t:14});
  /* rebalse y mancha que baja por el cauce */
  if(t>7){const cut=M(RUTA[0]);const r=(10+8*Math.sin(T*4))*Math.min(2,Math.sqrt(s));RE.blob(ctx,cut[0],cut[1],r*2.2,'#e0702a',.55);
   const p=ss(7,14+(id==='n5'?2:0),t)*fu,hasta=p*LR[LR.length-1];const col=RE.mix('#e0782e','#9a4f22',ss(11,16,t));
   for(const [lw,a] of [[16,.18],[9,.4],[5,1]]){ctx.strokeStyle=RE.rgba(col,a);ctx.lineWidth=lw;trazo(ctx,RUTA,LR,hasta,M);ctx.stroke();}
   const cab=M(en(RUTA,LR,hasta));RE.blob(ctx,cab[0],cab[1],18,'#ff9a4a',.55+.3*Math.sin(T*6));}
  /* rótulos */
  const R=(txt,p,t0,o)=>{if(t<t0)return;const q=M(p);if(q[0]<-40||q[0]>W+40||q[1]<-20||q[1]>H+20)return;rotulo(ctx,txt,q[0],q[1],Object.assign({a:ss(t0,t0+.8,t)},o||{}));};
  R('Mina Los Bronces',[600,76],0);R('Planta de cátodos y piscinas',[528,104],1.5,{al:'right'});R('Muro Cut Off',[520,118],6,{al:'right',dy:12,c:'#ffd0a0'});
  R('Estero San Francisco',[500,240],0,{al:'right'});R('Río Molina',[590,498],8.5,{dy:14});R('La Ermita: aquí nace el Mapocho',[438,462],9.5,{al:'right',dy:-16});
  R('Río Mapocho',[250,455],12,{dy:16});R('Lo Barnechea',[318,414],12.5);R('Santiago',[60,470],13,{c:'#ffe9b0'});
  if(id==='n5'){R('340 litros por segundo · pH 3,6',[526,128],7.5,{c:'#ffd0a0',t:14});if(t>16)R('Bocatomas de riego cerradas aguas abajo',[142,483],16,{c:'#ffb3a8',punto:'#ff5a4a',dy:18});}
  /* norte y escala aproximada */
  ctx.save();ctx.globalAlpha=.85;ctx.fillStyle='#ffffff';ctx.font='700 13px system-ui,sans-serif';ctx.textAlign='center';ctx.fillText('N',W-32,30);ctx.beginPath();ctx.moveTo(W-32,36);ctx.lineTo(W-38,52);ctx.lineTo(W-26,52);ctx.closePath();ctx.fill();
  const km=5,px=km*1000/((70.6895-70.0305)*111320*Math.cos(33.26*Math.PI/180)/960)*s;ctx.fillRect(24,H-44,px,4);ctx.textAlign='left';ctx.fillText(km+' km',24,H-52);ctx.restore();
  RE.acabado(ctx,{vin:N?.4:.25,grano:.03});};}
const esc0=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
AR.cine=function(id,done,c){if(FARMA||SALUD||!real()||!c||!c.caps)return false;const el=document.getElementById('stage');if(!el)return false;
 el.innerHTML='<div class="cine" style="position:absolute;inset:0;aspect-ratio:auto;max-height:none"><canvas style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover" role="img" aria-label="Imagen satelital real de la cuenca alta del Mapocho con el avance de la descarga dibujado encima"></canvas><span class="ph">'+esc0(c.titulo)+'</span><span class="clock">▶</span></div>';
 const cv=el.querySelector('canvas'),ck=el.querySelector('.clock'),cap=document.getElementById('capOut');let last=-1,fin=false;const lento=c.lento||1;precargar();cargar('f_cuenca');
 RE.tocar(cv,capa(descarga(c,id)),{quieto:c.dur*lento,onT:T=>{const t=T/lento;let ci=0;c.caps.forEach((x,i)=>{if(t>=x[0])ci=i;});
  if(ck)ck.textContent=t<c.dur?Math.floor(T)+' s':'Fin';
  if(t>=c.dur){if(!fin){fin=true;if(cap)cap.innerHTML=c.caps.map(x=>esc0(x[1])).join(' ')+'<small>'+esc0(c.fx||'')+'</small>';done&&done(true);}return;}
  if(ci!==last&&cap){last=ci;cap.innerHTML=esc0(c.caps[ci][1])+(ci===c.caps.length-1?'<small>'+esc0(c.fx||'')+'</small>':'');}}});
 return true;};
if(typeof window!=='undefined'){window.__ARTE=AR;}

/* ---------- elección del estilo ---------- */
const css=document.createElement('style');css.textContent=
'.arte-fondo{position:fixed;inset:0;background:rgba(6,8,14,.72);display:grid;place-items:center;z-index:9999;padding:16px}'+
'.arte-dlg{background:#151a24;color:#e8edf5;border:1px solid #2e3850;border-radius:16px;max-width:620px;width:100%;padding:22px;font:15px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;max-height:90vh;overflow:auto}'+
'.arte-dlg h2{margin:0 0 6px;font-size:21px}.arte-dlg p{margin:6px 0;color:#b8c2d4}.arte-ops{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:14px 0}'+
'.arte-op{background:#1e2533;border:2px solid #2e3850;border-radius:12px;padding:14px;text-align:left;color:inherit;font:inherit;cursor:pointer}.arte-op:hover,.arte-op.on{border-color:#5aa0ff}'+
'.arte-op b{display:block;font-size:17px;margin-bottom:4px}.arte-op span{color:#aab4c6;font-size:14px}.arte-dlg details{margin-top:10px;color:#aab4c6;font-size:13px}.arte-dlg li{margin:4px 0}'+
'.arte-cerrar{margin-top:12px;background:none;border:1px solid #3a465e;color:#cfd8e6;border-radius:8px;padding:6px 14px;font:inherit;cursor:pointer}'+
'@media(max-width:560px){.arte-ops{grid-template-columns:1fr}}canvas[data-real]~#pBan{display:none}';
document.head.appendChild(css);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function elegir(v){try{localStorage.setItem(CLAVE,v);}catch(e){}cerrar();marcar();try{if(window.__VIBRA&&window.__VIBRA.render)window.__VIBRA.render();}catch(e){}}
function cerrar(){const d=document.querySelector('.arte-fondo');if(d)d.remove();}
function abrir(primera){cerrar();const v=real()?'realista':'pixel';const f=document.createElement('div');f.className='arte-fondo';
 f.innerHTML='<div class="arte-dlg" role="dialog" aria-modal="true" aria-labelledby="arteT"><h2 id="arteT">Elige el estilo de arte</h2><p>Cambia solo cómo se ve el juego. La historia, las decisiones y tu avance son los mismos.</p>'+
  '<div class="arte-ops"><button class="arte-op'+(v==='pixel'&&!primera?' on':'')+'" data-v="pixel"><b>Pixel art</b><span>El estilo clásico, con dibujos de píxeles grandes.</span></button>'+
  '<button class="arte-op'+(v==='realista'&&!primera?' on':'')+'" data-v="realista"><b>Realista</b><span>'+(FARMA?'Clínica y casas pintadas con luz real, personas con proporción real y gatos con volumen y pelaje. Necesita más del equipo.':SALUD?'Lugares pintados con luz real, personas con proporción real, animales con volumen'+(ID==='h5n1'?' y la costa de Chile vista desde el espacio':'')+'. Necesita más del equipo.':'Fotos reales, vistas satelitales, lugares pintados y personas con proporción real. Necesita más del equipo.')+'</span></button></div>'+
  '<p>Puedes cambiarlo cuando quieras con el botón «Arte» de arriba.</p>'+
  ((FARMA||(SALUD&&ID!=='h5n1'))?'<details><summary>Sobre los dibujos</summary><ul>'+Object.values(JG.CREDITOS).map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul></details>':'<details><summary>Créditos de las fotos</summary><ul>'+Object.values(JG.CREDITOS).map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>'+(SALUD?'':'<p>Las fotos con licencia CC BY-SA se usan recortadas, con la misma licencia. Las personas y los vehículos son dibujos y no retratan a nadie.</p>')+'</details>')+
  (primera?'':'<button class="arte-cerrar">Cerrar</button>')+'</div>';
 f.addEventListener('click',e=>{const b=e.target.closest('.arte-op');if(b)return elegir(b.dataset.v);if(e.target.closest('.arte-cerrar')||(e.target===f&&!primera))cerrar();});
 document.body.appendChild(f);const b=f.querySelector('.arte-op');if(b)b.focus();}
function marcar(){const b=document.getElementById('bArte');if(b)b.textContent='Arte: '+(real()?'realista':'pixel');}
function boton(){const t=document.querySelector('.tools');if(!t||document.getElementById('bArte'))return;const b=document.createElement('button');b.className='tbtn';b.id='bArte';b.type='button';b.addEventListener('click',()=>abrir(false));
 const r=document.getElementById('bReset');if(r)t.insertBefore(b,r);else t.appendChild(b);marcar();}
function iniciar(){boton();let elegido=null;try{elegido=localStorage.getItem(CLAVE);}catch(e){}if(!elegido)abrir(true);else if(real())try{if(window.__VIBRA&&window.__VIBRA.render)window.__VIBRA.render();}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',iniciar);else iniciar();
window.__ARTEREAL={abrir,real,elegir};
})();
