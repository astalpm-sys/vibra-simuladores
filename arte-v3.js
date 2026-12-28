/* VIBRA · arte v3 (doble resolución) */
window.__V3F=function(RETRATOS){
/* VIBRA · motor de pixel art v3 (320x180, dibujado píxel a píxel en un búfer propio) */
const VX=(()=>{
const W=320,H=180;
let B=new Uint8ClampedArray(W*H*4);const M=new Uint8Array(W*H);
const G={mul:[1,1,1],add:[0,0,0],lit:false};
const C={};
function rgb(h){let c=C[h];if(c)return c;let s=h.slice(1);if(s.length===3)s=s.replace(/./g,m=>m+m);const n=parseInt(s,16);c=[n>>16,(n>>8)&255,n&255];C[h]=c;return c;}
const hx=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
function sh(h,f){const c=rgb(h);return hx(c.map(v=>f>1?v+(255-v)*(f-1):v*f));}
function mix(a,b,k){const A=rgb(a),Bc=rgb(b);return hx(A.map((v,i)=>v+(Bc[i]-v)*k));}
const gc=c=>G.lit?c:[c[0]*G.mul[0]+G.add[0],c[1]*G.mul[1]+G.add[1],c[2]*G.mul[2]+G.add[2]];
function rect(x,y,w,h,col,a){if(!col)return;a=a==null?1:a;x=Math.round(x);y=Math.round(y);w=Math.round(w);h=Math.round(h);
 let x0=Math.max(0,x),y0=Math.max(0,y),x1=Math.min(W,x+w),y1=Math.min(H,y+h);if(x0>=x1||y0>=y1)return;const c=gc(rgb(col));
 const ml=G.lit?1:0;for(let j=y0;j<y1;j++){let i=(j*W+x0)*4;for(let k=x0;k<x1;k++,i+=4){if(a>=1||ml)M[i>>2]=ml;if(a>=1){B[i]=c[0];B[i+1]=c[1];B[i+2]=c[2];}else{B[i]+=(c[0]-B[i])*a;B[i+1]+=(c[1]-B[i+1])*a;B[i+2]+=(c[2]-B[i+2])*a;}}}}
const px=(x,y,c,a)=>rect(x,y,1,1,c,a);
const BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const bay=(x,y)=>(BY[(y&3)*4+(x&3)]+.5)/16;
/* resplandor aditivo con bandas tramadas (luces de noche) */
function glow(cx,cy,r,col,a){const c=rgb(col);const x0=Math.max(0,Math.floor(cx-r)),x1=Math.min(W,Math.ceil(cx+r)),y0=Math.max(0,Math.floor(cy-r)),y1=Math.min(H,Math.ceil(cy+r));
 for(let j=y0;j<y1;j++)for(let k=x0;k<x1;k++){const d=Math.hypot(k-cx,j-cy)/r;if(d>=1)continue;let f=(1-d)*(1-d)*a;f=Math.round(f*20)/20;if(f<=0)continue;const i=(j*W+k)*4;B[i]+=c[0]*f;B[i+1]+=c[1]*f;B[i+2]+=c[2]*f;if(f>.15)M[j*W+k]=1;}}
/* rectángulo con trama entre dos colores, k = proporción del segundo */
function dith(x,y,w,h,c1,c2,k){x=Math.round(x);y=Math.round(y);const A=gc(rgb(c1)),Bc=gc(rgb(c2));for(let j=Math.max(0,y);j<Math.min(H,y+h);j++)for(let i=Math.max(0,x);i<Math.min(W,x+w);i++){const c=bay(i,j)<k?Bc:A;const o=(j*W+i)*4;M[o>>2]=G.lit?1:0;B[o]=c[0];B[o+1]=c[1];B[o+2]=c[2];}}
/* degradado vertical por bandas tramadas */
function vgrad(y0,y1,cols,x0,x1){x0=x0||0;x1=x1==null?W:x1;const n=cols.length-1;const gs=cols.map(h=>gc(rgb(h)));
 for(let j=Math.max(0,y0);j<Math.min(H,y1);j++){const t=(j-y0)/Math.max(1,y1-y0-1)*n;const a=Math.min(n-1,Math.floor(t)),f=t-a;
  for(let i=Math.max(0,x0);i<Math.min(W,x1);i++){const c=bay(i,j)<f?gs[a+1]:gs[a];const o=(j*W+i)*4;M[o>>2]=G.lit?1:0;B[o]=c[0];B[o+1]=c[1];B[o+2]=c[2];}}}
function ellipse(cx,cy,rx,ry,col,a){for(let j=-Math.ceil(ry);j<=Math.ceil(ry);j++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-(j*j)/(ry*ry+.01))));if(w>0)rect(cx-w,cy+j,w*2,1,col,a);}}
function line(x0,y0,x1,y1,col,a){x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);const dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx+dy;for(let n=0;n<600;n++){px(x0,y0,col,a);if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>=dy){e+=dy;x0+=sx;}if(e2<=dx){e+=dx;y0+=sy;}}}
const hash=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s);};
const n1=x=>{const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return hash(i)*(1-u)+hash(i+1)*u;};
const fbm=x=>n1(x)*.6+n1(x*2.1+7)*.28+n1(x*4.3+3)*.12;
/* perfil (montaña, cerro, árboles): columna por columna desde la altura hasta yb */
function ridge(off,yb,hfn,col,top){for(let i=0;i<W;i++){const y=Math.round(hfn(i+off));rect(i,y,1,yb-y,col);if(top)px(i,y,top);}}
/* grilla de colores -> borde suave (sel-out) y sombreado con luz desde arriba a la izquierda */
const SHC={};function shd(c,k){const key=c+k;let v=SHC[key];if(v)return v;
 v=k==='hi'?mix(sh(c,1.14),'#fff0c8',.10):k==='lo'?mix(sh(c,.74),'#2a1d4a',.18):k==='lo2'?mix(sh(c,.9),'#2a1d4a',.07):mix(sh(c,1.07),'#fff6dc',.06);SHC[key]=v;return v;}
/* grilla -> sombreado en tres tonos con cambio de matiz (luz arriba a la izquierda) y borde sel-out */
function finish(g,rim){const h=g.length,w=g[0].length;const o=Array.from({length:h+2},()=>Array(w+2).fill(null));
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const c=g[j][i];if(!c)continue;const L=i>0&&g[j][i-1],R=i<w-1&&g[j][i+1],R2=i<w-2&&g[j][i+2],U=j>0&&g[j-1][i],D=j<h-1&&g[j+1][i];
  let v=c;if(!R)v=shd(c,'lo');else if(!R2&&L&&rim!==false)v=shd(c,'lo2');else if(!L&&rim!==false)v=shd(c,'hi');if(!U&&L&&R)v=shd(v,'top');else if(!D&&L&&R)v=shd(v,'lo2');o[j+1][i+1]=v;}
 const r=o.map(a=>a.slice());for(let j=0;j<h+2;j++)for(let i=0;i<w+2;i++){if(o[j][i])continue;const nb=[[j,i+1,.7],[j+1,i,.72],[j,i-1,.84],[j-1,i,.84]].map(([a,b,k])=>o[a]&&o[a][b]?[o[a][b],k]:null).filter(Boolean);if(nb.length)r[j][i]=mix(nb[0][0],'#120c16',nb[0][1]);}
 return r;}
/* capa de alta resolución (x2): cada sprite se guarda para redibujarlo suavizado y con medio píxel de precisión */
const HI={on:false};let REC=[],FACES=[],SUB=[0,0],RAW=null,GRAW=null,HAIR=null;
function blit(g,x,y,flip){const w=g[0].length;for(let j=0;j<g.length;j++)for(let i=0;i<w;i++){const c=g[j][i];if(c)px(x+(flip?w-1-i:i),y+j,c);}
 if(HI.on&&REC.length<80&&!G.lit){const cl=[];for(let j=0;j<g.length;j++)for(let i=0;i<w;i++){if(!g[j][i])continue;const X=x+(flip?w-1-i:i),Y=y+j;if(X<0||Y<0||X>=W||Y>=H)continue;const o=(Y*W+X)*4;cl.push(i,j,B[o],B[o+1],B[o+2]);}REC.push({g,x,y,flip,cl,sx:SUB[0],sy:SUB[1],raw:RAW&&RAW.length===g.length-2?RAW:null,hair:HAIR});}RAW=null;HAIR=null;}
const mkg=(w,h)=>Array.from({length:h},()=>Array(w).fill(null));
/* ---------- hora del día ---------- */
const TOD={
 amanecer:{sky:['#2c3470','#7a5a8c','#e07a6a','#f6c08a'],mul:[1,.86,.84],add:[18,6,10],noche:.15,sol:'#ffd59a',nombre:'Amanecer'},
 dia:{sky:['#3d7fd0','#62a1e2','#9cc8ee','#d8edf6'],mul:[1,1,1],add:[0,0,0],noche:0,sol:'#fff6d6',nombre:'Día'},
 atardecer:{sky:['#2d2557','#7d3f6e','#df6a4c','#f8b25a'],mul:[1.04,.8,.66],add:[22,6,0],noche:.25,sol:'#ffb15c',nombre:'Atardecer'},
 noche:{sky:['#05081a','#0d1535','#18264f','#2a3b66'],mul:[.36,.43,.66],add:[0,2,12],noche:1,sol:'#e9eef7',nombre:'Noche'}};
const ORD=['amanecer','dia','atardecer','noche'];
let tod=TOD.dia,todPh=.3;
function setTime(mode,T){let a,b,k,ph;
 if(mode&&typeof mode==='object'){a=TOD[mode.a]||TOD.dia;b=TOD[mode.b]||TOD.dia;k=Math.max(0,Math.min(1,mode.k));ph=(ORD.indexOf(k<.5?mode.a:mode.b)/4)+.07;}
 else if(mode==='auto'){ph=(T/64)%1;const s=ph*4,i=Math.floor(s);k=s-i;k=k<.6?0:(k-.6)/.4;a=TOD[ORD[i]];b=TOD[ORD[(i+1)%4]];}
 else{a=b=TOD[mode]||TOD.dia;k=0;ph=ORD.indexOf(mode)/4+.07;}
 const L=(p,q)=>p.map((v,i)=>v+(q[i]-v)*k);
 tod={sky:a.sky.map((c,i)=>mix(c,b.sky[i],k)),mul:L(a.mul,b.mul),add:L(a.add,b.add),noche:a.noche+(b.noche-a.noche)*k,sol:mix(a.sol,b.sol,k),nombre:k>.5?b.nombre:a.nombre};
 todPh=ph;G.mul=tod.mul;G.add=tod.add;return tod;}
const lit=f=>{const p=G.lit;G.lit=true;f();G.lit=p;};
/* cielo con sol o luna, estrellas y nubes en dos capas */
function rayos(y1,sx,sy,T,ya,yb,k){ya=ya||0;yb=yb==null?y1:yb;k=k||.26;if(!POST.on||!POST.rayos||tod.noche>=.6)return;const dia=1-tod.noche/.6;const c=rgb(tod.sol),warm=todPh<.2||(todPh>.4&&todPh<.62)?1.3:.5;for(let y=Math.max(0,ya)&~1;y<Math.min(H,yb);y+=2)for(let x=0;x<W;x+=2){const dx=x-sx,dy=y-sy,d=Math.hypot(dx,dy);if(d<10||d>220)continue;const a=Math.atan2(dy,dx);const b=nf(a*9+T*.12+20)*.6+nf(a*23-T*.2+60)*.4;if(b<.52)continue;const f0=(b-.52)*2.2*(1-d/220)*k*dia*warm;for(let yy=y;yy<y+2;yy++){if(yy<ya||yy>=yb||yy>=H)continue;for(let xx=x;xx<x+2;xx++){const f=Math.floor(f0*40+bay(xx,yy))/40;if(f<=0)continue;const i=(yy*W+xx)*4;B[i]+=(c[0]-B[i]*.3)*f;B[i+1]+=(c[1]-B[i+1]*.3)*f;B[i+2]+=(c[2]-B[i+2]*.3)*f;}}}}
function cielo(y1,T,cam){lit(()=>{vgrad(0,y1,tod.sky);
 if(tod.noche>.3)for(let s=0;s<70;s++){const sx=Math.floor(hash(s)*W),sy=Math.floor(hash(s+99)*y1*.8);const tw=(Math.sin(T*2+s)+1)/2;if(tod.noche>.5||s%3===0)px(sx,sy,tw>.7?'#ffffff':'#9fb0d8',Math.min(1,tod.noche));}
 const p=todPh;const sx=40+((p*2)%1)*240,sy=y1-10-Math.sin(((p*2)%1)*Math.PI)*(y1-24);
 SKY={y1,sx,sy,sol:p<.62||p>.95,T,cam:cam||0};if(p<.62||p>.95){glow(sx,sy,24,tod.sol,.22);ellipse(sx,sy,6,6,tod.sol);ellipse(sx-1,sy-1,4,4,sh(tod.sol,1.15));rayos(y1,sx,sy,T,0,y1,.26);}
 else{const mx=60+((p-.62)/.33)*200;glow(mx,22,22,'#9fb4e6',.25);ellipse(mx,22,6,6,'#eef2fa');ellipse(mx+3,21,5,5,tod.sky[1]);}});
 nubes(T,cam,y1);}
function nubes(T,cam,y1){const nc=mix('#ffffff',tod.sky[2],.25+tod.noche*.4),sc=mix(nc,tod.sky[1],.35);
 for(let k=0;k<7;k++){const f=k<3?.12:.25;const w=18+hash(k+5)*26;const cx=((hash(k)*480+T*(1.2+f*4)-cam*f)%480+480)%480-80;const cy=8+hash(k+11)*(y1*.45);
  lit(()=>{ellipse(cx,cy+2,w*.55,3,sc,.9);ellipse(cx,cy,w*.5,4,nc,.95);ellipse(cx-w*.2,cy-2,w*.25,3,nc,.95);ellipse(cx+w*.15,cy-3,w*.2,3,sh(nc,1.05),.95);});}}
/* ---------- personas (16x30 antes del borde) ---------- */
const DK='#2a1d1a';
function personaGrid(o,s){const g=mkg(16,30);const set=(r,c,v)=>{if(v&&r>=0&&r<30&&c>=0&&c<16)g[r][c]=v;};const box=(r0,r1,c0,c1,v)=>{for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++)set(r,c,v);};
 const S=o.piel,HR=o.pelo,TP=o.ropa,PN=o.pantalon||'#2c3a56',SH=o.zapato||'#2a2224';const ex=o.extra||[];const traje=ex.includes('traje');const bata=ex.includes('bata');
 const pose=s.pose||'parado';let u=0;const wk=s.walk==null?-1:s.walk%4;
 if(pose==='parado')u=(s.breath?-1:0)+(wk===1||wk===3?-1:0);if(pose==='agachado')u=5;if(pose==='sentado')u=3;
 const top=traje?'#eef2f3':TP,arm=traje?'#e4e9eb':bata?'#eef2f4':TP,pan=traje?'#e4e9eb':PN,sho=traje?'#3d4a4e':SH;
 // piernas
 if(pose==='parado'){const lL=wk===0?2:0,lR=wk===2?2:0;box(20+u+1,27-lL,5,7,pan);box(20+u+1,27-lR,8,10,pan);for(let r=21+u;r<=27;r++){set(r,7,sh(pan,.8));}
  box(28-lL,29-lL,4,7,sho);box(28-lR,29-lR,8,11,sho);set(28-lL,4,sh(sho,1.3));set(28-lR,8,sh(sho,1.3));}
 else if(pose==='agachado'){box(25,27,3,12,pan);set(26,7,sh(pan,.8));set(26,8,sh(pan,.8));box(28,29,2,6,sho);box(28,29,9,13,sho);}
 else{box(23,25,4,11,sh(pan,1.08));box(26,27,5,6,pan);box(26,27,9,10,pan);box(28,29,4,7,sho);box(28,29,8,11,sho);}
 const U=r=>r+u;
 if(o.abajo==='short'&&!traje){const r0=pose==='parado'?24+u:26;for(let r=r0;r<=27;r++)for(let c=2;c<=13;c++){if(g[r][c]===pan)g[r][c]=S;else if(g[r][c]===sh(pan,.8))g[r][c]=sh(S,.9);else if(g[r][c]===sh(pan,1.08))g[r][c]=S;}}
 // torso
 box(U(11),U(19),4,11,top);box(U(20),U(20),4,11,traje?top:sh(PN,.6));set(U(15),9,sh(top,.9));set(U(16),9,sh(top,.9));set(U(13),6,sh(top,1.06));set(U(18),7,sh(top,.93));set(U(18),8,sh(top,.93));
 if(!traje&&!bata){set(U(11),7,S);set(U(11),8,S);set(U(12),7,sh(S,.9));}
 if(bata){box(U(11),U(19),4,11,'#eef2f4');box(U(11),U(15),7,8,TP);set(U(11),7,S);set(U(11),8,S);box(U(20),U(23)>27?27:U(23),3,12,'#e8eef0');set(U(17),10,'#9fb4c4');set(U(16),5,'#3b6b9a');set(U(16),6,'#3b6b9a');}
 if(ex.includes('chaleco')){box(U(11),U(19),4,5,'#f08a24');box(U(11),U(19),10,11,'#f08a24');box(U(16),U(16),4,11,'#dfe6ea');}
 if(ex.includes('poncho')){box(U(11),U(19),2,13,TP);for(let c=2;c<=13;c++){set(U(14),c,c%2?sh(TP,.7):'#e9d9b0');set(U(17),c,c%3?sh(TP,1.2):sh(TP,.6));}}
 if(ex.includes('delantal')){box(U(14),U(22)>27?27:U(22),5,10,o.delantal||'#f0c94a');set(U(13),5,o.delantal||'#f0c94a');set(U(13),10,o.delantal||'#f0c94a');}
 if(ex.includes('blazer')){box(U(11),U(19),4,6,TP);box(U(11),U(19),9,11,TP);box(U(11),U(14),7,8,'#e9e4dc');}
 if(ex.includes('chaqueta')){box(U(11),U(19),4,6,TP);box(U(11),U(19),9,11,TP);box(U(11),U(19),7,8,o.polera||'#e9e4dc');}
 // brazos
 const swing=wk<0?0:(wk===0?1:wk===2?-1:0);const aL=s.brazoI||'abajo',aR=s.brazoD||(s.talk&&s.gesto?'gesto':'abajo');
 const hand={};const HD=o.guantes&&!traje?o.guantes:S;const corta=o.manga==='corta'&&!bata&&!traje&&!ex.includes('poncho');
 const armDown=(c0,dy)=>{box(U(12)+dy,U(17)+dy,c0,c0+1,arm);set(U(11),c0===2?3:12,arm);if(corta)box(U(15)+dy,U(17)+dy,c0,c0+1,S);box(U(18)+dy,U(19)+dy,c0,c0+1,traje?'#d6e6ea':HD);return [c0,U(19)+dy];};
 if(!ex.includes('poncho')){
  if(aL==='abajo')hand.L=armDown(2,-swing);else if(aL==='frente'){box(U(12),U(15),2,3,arm);box(U(15),U(16),4,6,corta?S:arm);box(U(15),U(16),7,7,HD);hand.L=[7,U(16)];}
  else if(aL==='arriba'){box(U(6),U(12),1,2,arm);if(corta)box(U(6),U(9),1,2,S);box(U(4),U(5),1,2,HD);hand.L=[1,U(4)];}
  if(aR==='abajo')hand.R=armDown(12,swing);else if(aR==='frente'){box(U(12),U(15),12,13,arm);box(U(15),U(16),9,11,corta?S:arm);box(U(15),U(16),8,8,HD);hand.R=[8,U(16)];}
  else if(aR==='gesto'){box(U(12),U(14),12,13,arm);box(U(13),U(14),14,15,corta?S:arm);box(U(11),U(12),14,15,HD);hand.R=[15,U(11)];}
  else if(aR==='arriba'){box(U(6),U(12),13,14,arm);if(corta)box(U(6),U(9),13,14,S);box(U(4),U(5),13,14,HD);hand.R=[14,U(4)];}
  else if(aR==='oreja'){box(U(12),U(14),12,13,arm);box(U(8),U(11),12,13,corta?S:arm);box(U(6),U(7),12,12,HD);hand.R=[12,U(6)];}
 }else{hand.L=[2,U(19)];hand.R=[13,U(19)];box(U(18),U(19),3,3,S);box(U(18),U(19),12,12,S);}
 // cabeza
 const hb=U(0)+(s.nod?1:0);const Hh=r=>r+hb;
 set(Hh(10),7,sh(S,.85));set(Hh(10),8,sh(S,.85));
 box(Hh(4),Hh(8),4,11,S);box(Hh(9),Hh(9),5,10,S);box(Hh(3),Hh(3),5,10,S);set(Hh(5),3,S);set(Hh(6),3,sh(S,.9));set(Hh(5),12,S);set(Hh(6),12,sh(S,.85));
 const eye=o.ojo||DK;
 if(s.blink){set(Hh(6),6,sh(S,.62));set(Hh(6),9,sh(S,.62));}else{set(Hh(5),6,eye);set(Hh(6),6,sh(eye,.55));set(Hh(5),9,eye);set(Hh(6),9,sh(eye,.55));set(Hh(5),5,'#f7f4f0');set(Hh(5),10,'#f7f4f0');set(Hh(6),5,mix(S,'#f7f4f0',.45));set(Hh(6),10,mix(S,'#f7f4f0',.45));}set(Hh(4),6,sh(HR,.82));set(Hh(4),9,sh(HR,.82));set(Hh(7),5,mix(S,'#e8857a',.28));set(Hh(7),10,mix(S,'#e8857a',.28));
 set(Hh(4),5,sh(HR,.8));set(Hh(4),6,sh(HR,.8));set(Hh(4),9,sh(HR,.8));set(Hh(4),10,sh(HR,.8));
 set(Hh(7),5,mix(S,'#e0626a',.28));set(Hh(7),10,mix(S,'#e0626a',.28));set(Hh(7),8,sh(S,.88));
 if(s.talk){set(Hh(8),7,'#6a2a30');set(Hh(8),8,'#6a2a30');set(Hh(9),7,'#8a3a40');set(Hh(9),8,'#8a3a40');}else{set(Hh(8),7,sh(S,.72));set(Hh(8),8,sh(S,.72));}
 if(ex.includes('lentes')){[5,6,9,10].forEach(c=>set(Hh(5),c,'#3a3f4a'));set(Hh(5),7,'#3a3f4a');set(Hh(5),8,'#3a3f4a');}
 if(ex.includes('barba')){box(Hh(8),Hh(9),4,11,HR);set(Hh(10),6,HR);set(Hh(10),9,HR);box(Hh(10),Hh(10),6,9,HR);if(s.talk){set(Hh(8),7,'#6a2a30');set(Hh(8),8,'#6a2a30');}else{set(Hh(8),7,sh(HR,.7));set(Hh(8),8,sh(HR,.7));}}
 if(ex.includes('candado')){set(Hh(9),7,HR);set(Hh(9),8,HR);set(Hh(10),7,HR);set(Hh(10),8,HR);set(Hh(7),6,sh(HR,.9));set(Hh(7),9,sh(HR,.9));}
 if(ex.includes('mascarilla')||traje){box(Hh(7),Hh(9),4,11,traje?'#cfe6f2':'#bfe0ee');set(Hh(7),3,'#9ab');set(Hh(7),12,'#9ab');}
 // pelo y sombreros
 const st=o.peinado||'corto';
 const hairTop=()=>{box(Hh(1),Hh(1),5,10,HR);box(Hh(2),Hh(2),4,11,HR);box(Hh(3),Hh(3),3,12,HR);set(Hh(4),3,HR);set(Hh(4),12,HR);set(Hh(3),4,HR);set(Hh(4),4,HR);set(Hh(4),5,HR);set(Hh(4),11,HR);set(Hh(2),6,sh(HR,1.35));set(Hh(2),7,sh(HR,1.25));};
 if(traje){box(Hh(1),Hh(1),5,10,'#eef2f3');box(Hh(2),Hh(3),3,12,'#eef2f3');box(Hh(4),Hh(9),3,3,'#eef2f3');box(Hh(4),Hh(9),12,12,'#eef2f3');box(Hh(4),Hh(4),4,11,'#2e3c44');set(Hh(4),6,'#8fd0f0');set(Hh(4),9,'#8fd0f0');}
 else if(st==='rapado'){box(Hh(2),Hh(2),5,10,sh(HR,1.08));box(Hh(3),Hh(3),4,11,HR);set(Hh(4),3,HR);set(Hh(4),12,HR);set(Hh(4),4,HR);set(Hh(4),11,HR);}
 else if(st==='calvo'){box(Hh(2),Hh(2),5,10,S);box(Hh(3),Hh(3),4,11,S);set(Hh(4),3,HR);set(Hh(5),3,HR);set(Hh(4),12,HR);set(Hh(5),12,HR);set(Hh(2),6,sh(S,1.2));}
 else{hairTop();
  if(st==='largo'){box(Hh(4),Hh(12),3,3,HR);box(Hh(4),Hh(12),12,12,HR);set(Hh(13),3,sh(HR,.8));set(Hh(13),12,sh(HR,.8));}
  if(st==='bob'){box(Hh(4),Hh(8),3,3,HR);box(Hh(4),Hh(8),12,12,HR);}
  if(st==='mono'){box(Hh(-1),Hh(0),6,9,HR);set(Hh(-1),7,sh(HR,1.3));}
  if(st==='trenzalarga'){box(Hh(3),Hh(5),13,13,HR);for(let r=6;r<=15;r++){set(Hh(r),13,r%2?HR:sh(HR,.75));set(Hh(r),12,r%2?sh(HR,.8):null);}set(Hh(16),13,'#c75a7a');}
  if(st==='coleta'){box(Hh(3),Hh(9),13,13,HR);set(Hh(10),13,sh(HR,.8));}
  if(st==='rizos'){[[1,4],[1,11],[2,3],[2,12],[3,2],[3,13],[0,6],[0,9]].forEach(([r,c])=>set(Hh(r),c,HR));}}
 if(st==='casco'||o.sombrero==='casco'){const Y='#f2c230';box(Hh(0),Hh(0),5,10,Y);box(Hh(1),Hh(2),4,11,Y);box(Hh(3),Hh(3),2,13,sh(Y,.85));set(Hh(1),6,sh(Y,1.3));set(Hh(0),7,sh(Y,1.2));}
 if(o.sombrero==='jockey'){const J=o.gorro||'#2d5f9a';box(Hh(1),Hh(2),4,11,J);box(Hh(3),Hh(3),3,14,sh(J,.8));set(Hh(1),7,sh(J,1.3));}
 if(o.sombrero==='gorro'){const J=o.gorro||'#c8412f';box(Hh(0),Hh(0),6,9,J);box(Hh(1),Hh(3),4,11,J);box(Hh(3),Hh(3),3,12,sh(J,.8));set(Hh(-1),7,'#f4efe6');set(Hh(-1),8,'#f4efe6');}
 if(o.sombrero==='quirurgico'){const J=o.gorro||'#7fb7d9';box(Hh(1),Hh(1),5,10,J);box(Hh(2),Hh(3),4,11,J);set(Hh(3),3,J);set(Hh(3),12,J);set(Hh(2),6,sh(J,1.25));for(let c=4;c<=11;c+=3)set(Hh(3),c,sh(J,.85));set(Hh(4),13,J);set(Hh(5),13,sh(J,.85));}
 if(o.sombrero==='paja'){const P='#d8bd78';box(Hh(0),Hh(1),5,10,P);box(Hh(2),Hh(2),5,10,'#7a4f2c');box(Hh(3),Hh(3),1,14,P);}
 if(ex.includes('esteto')){set(U(11),5,'#3a5578');set(U(12),5,'#3a5578');set(U(11),10,'#3a5578');set(U(12),10,'#3a5578');set(U(13),6,'#3a5578');set(U(14),6,'#aab4c0');}
 if(ex.includes('campana')){set(U(11),5,'#2b2f38');set(U(12),5,'#2b2f38');set(U(11),10,'#2b2f38');set(U(12),10,'#2b2f38');set(U(13),6,'#2b2f38');set(U(14),6,'#d8dde4');set(U(15),6,'#9aa3ae');set(U(14),5,'#c3c9d2');}
 if(ex.includes('credencial'))set(U(14),10,'#e9eef2');
 if(ex.includes('placa')){set(U(13),10,'#d9b23a');set(U(14),10,'#b8922a');}
 if(ex.includes('bigote')){const b=o.viejo?'#d9d4cc':sh(HR,.9);set(Hh(7),6,b);set(Hh(7),9,b);if(!s.talk){set(Hh(7),7,b);set(Hh(7),8,b);}}
 {const hb2=U(0)+(s.nod?1:0);const at=(r,c)=>r>=0&&r<30&&c>=0&&c<16?g[r][c]:null;
  if(at(hb2+7,8)===S)set(hb2+7,8,sh(S,.86));
  for(let c=5;c<=10;c++)if(at(hb2+10,c)===S||at(hb2+10,c)===sh(S,.85))set(hb2+10,c,mix(sh(S,.72),'#3a2340',.12));
  for(let c=3;c<=12;c++){const v=at(hb2+2,c);if(v===HR&&c>=8)set(hb2+2,c,sh(HR,.86));const w=at(hb2+1,c);if(w===HR&&c<=7)set(hb2+1,c,sh(HR,1.22));}}
 return {g,hand,u};}
function persona(o,x,y,s){s=s||{};const r=personaGrid(o,s);if(o.nino){const cut=[13,16,21,23,25];const keep=r.g.filter((row,j)=>!cut.includes(j));for(const k of ['L','R'])if(r.hand[k])r.hand[k]=[r.hand[k][0],r.hand[k][1]-cut.filter(c=>c<r.hand[k][1]).length];r.g=keep;}const f=finish(r.g);RAW=r.g;HAIR=o.calvo?null:o.pelo;const w=f[0].length;
 ellipse(x+1,y,8,2,'#1a1030',.12*(1-tod.noche*.5));ellipse(x,y,5,1,'#1a1030',.26*(1-tod.noche*.5));const X=Math.round(x-w/2),Y=Math.round(y-f.length+1);SUB=[Math.max(-1,Math.min(1,Math.round((x-w/2)*2)-X*2)),(s.walk!=null&&s.walk%2===1)?-1:Math.max(-1,Math.min(1,Math.round((y-f.length+1)*2)-Y*2))];blit(f,X,Y,s.flip);SUB=[0,0];if(HI.on&&!o.nino&&!s.blink&&REC.length)FACES.push({rec:REC[REC.length-1],r:5+r.u+(s.nod?1:0)+1,c:[7,10],ojo:o.ojo||'#20160f',talk:!!s.talk||!!s.serio,piel:o.piel});
 const hp=k=>{const h=r.hand[k];if(!h)return null;const cx=s.flip?w-1-(h[0]+1):h[0]+1;return [X+cx,Y+h[1]+1];};return {L:hp(s.flip?'R':'L'),R:hp(s.flip?'L':'R'),top:Y};}
/* ritmo de animación por personaje: respirar, parpadear, hablar */
function vida(T,seed,habla){const b=Math.sin(T*2.4+seed)>.35;const bl=((T+seed*1.7)%4.2)<.13;const tk=habla&&Math.floor(T*7+seed)%3!==0;return {breath:b,blink:bl,talk:tk};}
function globo(x,y,T){x=Math.round(x);y=Math.round(y);const O='#1c2240';rect(x-1,y-12,22,11,O);rect(x,y-13,20,13,O);rect(x,y-12,20,11,'#ffffff');rect(x+1,y-13,18,1,'#ffffff');rect(x+5,y-1,4,2,O);rect(x+6,y-1,2,2,'#ffffff');px(x+6,y+1,O);const d=Math.floor(T*3)%4;for(let i=0;i<3;i++)rect(x+4+i*5,y-8,3,3,i<d?O:'#c9cfdc');}
/* ---------- gato procedural (vista lateral, mira a la derecha) ---------- */
function gatoGrid(o,T,modo){const g=mkg(30,20);const set=(r,c,v)=>{if(v&&r>=0&&r<20&&c>=0&&c<30)g[r][c]=v;};const box=(r0,r1,c0,c1,v)=>{for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++)set(r,c,v);};
 const F=o.pelo||'#8d929c',ST=o.raya||'#5c616b',BL=o.panza||'#d9d4cc',EY=o.ojo||'#c9d65a';const brt=Math.sin(T*3)>0?1:0;const bl=(T%3.7)<.12;const ear=(T%5.3)<.25;
 const stripe=(r0,r1,c)=>{for(let r=r0;r<=r1;r++)set(r,c,ST);};
 if(modo==='camina'||modo==='flaco'){const k=Math.floor(T*8)%4;const thin=modo==='flaco';
  box(9,13-(thin?1:0),6,19,F);box(13,13,8,17,BL);[8,11,14,17].forEach(c=>stripe(9,11,c));
  const L=[[7,k%2],[10,(k+1)%2],[15,(k+2)%2],[18,(k+3)%2]];L.forEach(([c,up],q)=>{box(14,17-up,c,c+1,q%2?sh(F,.85):F);set(17-up,c,sh(F,.7));});
  box(4,10,18,24,F);set(3,19,F);set(2,19,F);set(3,20,F);set(ear?3:2,23,F);set(3,23,F);set(3,22,F);set(3,20,'#e8a0a8');set(3,22,'#e8a0a8');
  if(!bl){set(6,21,EY);set(6,23,EY);set(6,22,'#111');}else{set(6,21,sh(F,.6));set(6,23,sh(F,.6));}set(8,24,'#e8909a');set(8,23,BL);set(9,22,BL);set(9,23,BL);
  const tw=Math.round(Math.sin(T*3)*2);for(let i=0;i<6;i++)set(8-Math.round(i*.8)+(i>3?tw:0),5-i,i%2?ST:F);}
 else if(modo==='sentado'){box(8-brt,16,8,16,F);box(10-brt,15,15,17,BL);box(14,16,15,18,F);set(16,18,sh(F,.7));[9,12].forEach(c=>stripe(9,13,c));
  box(2-brt,8-brt,14,20,F);set(1-brt,15,F);set(0-brt,15,F);set(1-brt,16,F);set((ear?1:0)-brt,19,F);set(1-brt,19,F);set(1-brt,18,F);set(1-brt,16,'#e8a0a8');set(1-brt,18,'#e8a0a8');
  if(!bl){set(4-brt,16,EY);set(4-brt,19,EY);set(4-brt,17,'#111');set(4-brt,18,EY);}else{set(5-brt,16,sh(F,.6));set(5-brt,19,sh(F,.6));}
  set(6-brt,17,'#e8909a');set(6-brt,18,'#e8909a');box(7-brt,7-brt,15,19,BL);set(3-brt,15,ST);set(3-brt,19,ST);set(2-brt,17,ST);
  const tw=Math.round(Math.sin(T*1.6)*2);for(let i=0;i<9;i++)set(16,7-i,i%2?ST:F);set(15+(tw>0?-1:0),-1+0,F);set(15-(tw>0?1:0),0,F);box(16,16,0,1,F);set(15,0+Math.max(0,tw),F);}
 else if(modo==='bebe'){const k=Math.floor(T*6)%2;box(8,13,4,16,F);box(13,13,6,14,BL);[7,10,13].forEach(c=>stripe(8,10,c));box(14,17,5,6,F);box(14,17,13,14,F);box(14,17,8,9,sh(F,.85));
  box(10+k,15+k,16,22,F);set(9+k,17,F);set(9+k,20,F);set(10+k,17,'#e8a0a8');set(12+k,19,bl?sh(F,.6):EY);set(12+k,21,bl?sh(F,.6):EY);set(15+k,22,'#e8909a');if(k)set(17,22,'#f08a9a');
  for(let i=0;i<7;i++)set(8-Math.round(Math.sin(T*2)*1)-i%2,3-i/2|0,F);box(5,7,1,2,F);box(3,5,0,1,ST);}
 else if(modo==='echado'){box(11-brt,15,3,20,F);box(14,15,5,18,BL);[6,9,12,15].forEach(c=>stripe(11-brt,13,c));box(9,15,19,25,F);set(8,20,F);set(7,20,F);set(8,24,F);set(7,24,F);set(8,21,'#e8a0a8');
  if(!bl){set(11,21,EY);set(11,23,EY);}else{set(12,21,sh(F,.6));set(12,23,sh(F,.6));}set(13,25,'#e8909a');box(15,15,21,26,F);
  for(let i=0;i<8;i++)set(15,2-i+8>=0?2-i+8-8:0,F);box(14,15,0,2,F);set(13+Math.round(Math.sin(T*1.5)),0,ST);}
 else if(modo==='arrastra'){box(10,14,8,20,F);box(14,14,10,18,BL);[11,14,17].forEach(c=>stripe(10,12,c));box(14,17,17,18,F);box(14,16,19,20,sh(F,.85));
  box(14,16,1,9,mix(F,'#c9b8c0',.35));box(17,17,0,3,'#b0a0b8');set(17,0,'#7d6f8a');set(15,0,'#7d6f8a');
  box(5,11,19,25,F);set(4,20,F);set(3,20,F);set(4,24,F);set(3,24,F);set(4,21,'#e8a0a8');set(7,22,'#111');set(7,24,'#111');set(7,21,EY);set(7,23,EY);set(9,25,'#c86a7a');set(10,25,'#6a2a30');
  stripe(5,6,22);for(let i=0;i<5;i++)set(11+i%2,7-i,ST);}
 else if(modo==='asoma'){const up=Math.sin(T*1.2)>.2?0:3;box(10+up,16,10,18,F);set(9+up,11,F);set(8+up,11,F);set(9+up,17,F);set(8+up,17,F);set(9+up,12,'#e8a0a8');set(9+up,16,'#e8a0a8');
  if(!bl){set(12+up,12,EY);set(12+up,15,EY);set(12+up,13,'#111');set(12+up,16,'#111');}set(14+up,14,'#e8909a');stripe(10+up,10+up,13);stripe(10+up,10+up,15);}
 GRAW=g;return finish(g);}
function gato(o,x,y,T,modo,flip){const f=gatoGrid(o,T,modo);RAW=GRAW;SUB=[Math.max(-1,Math.min(1,Math.round((x-15)*2)-Math.round(x-15)*2)),0];ellipse(x+(flip?-2:2),y,11,1.5,'#000',.22*(1-tod.noche*.5));blit(f,Math.round(x-15),Math.round(y-19),flip);}
/* ---------- aves y otros animales ---------- */
function gaviota(x,y,T,seed,col){const k=Math.floor(T*6+seed)%4;const c=col||'#f4f6f8',w='#9aa6b2';x=Math.round(x);y=Math.round(y);
 rect(x,y,5,2,c);px(x+5,y,'#f2a83a');px(x-1,y,w);
 if(k===0){px(x-1,y-2,w);px(x,y-1,w);px(x+3,y-1,w);px(x+4,y-2,w);px(x-2,y-3,w);px(x+5,y-3,w);}
 else if(k===1||k===3){rect(x-2,y-1,3,1,w);rect(x+3,y-1,3,1,w);}else{px(x-1,y+2,w);px(x+4,y+2,w);px(x-2,y+3,w);px(x+5,y+3,w);}}
function pelicano(x,y,T,seed,flip){const g=mkg(26,14);const set=(r,c,v)=>{if(r>=0&&r<14&&c>=0&&c<26)g[r][c]=v;};const box=(r0,r1,c0,c1,v)=>{for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++)set(r,c,v);};
 const k=Math.floor((T*3+seed))%6;const ph=[0,1,2,2,1,0][k];const B='#6f7884',L='#c9ccd0',N='#3a3f48';
 box(6,8,6,15,B);box(7,8,8,14,L);box(5,6,15,18,'#e9e2c8');set(5,19,'#e9e2c8');box(6,6,19,25,'#d9952f');box(7,8,19,23,'#b8763a');set(5,17,N);box(7,7,3,5,B);set(6,2,N);
 if(ph===0){box(1,5,8,12,B);box(0,2,9,11,N);box(1,1,4,8,N);box(2,3,6,8,B);}else if(ph===1){box(5,6,3,13,B);box(5,5,1,2,N);box(6,6,1,4,N);}else{box(8,11,8,12,B);box(11,13,9,11,N);box(10,12,5,8,N);}
 RAW=g;blit(finish(g),Math.round(x),Math.round(y),flip);}
function pato(x,y,T,seed,modo){const g=mkg(14,10);const set=(r,c,v)=>{if(r>=0&&r<10&&c>=0&&c<14)g[r][c]=v;};const box=(r0,r1,c0,c1,v)=>{for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++)set(r,c,v);};
 const bob=Math.sin(T*3+seed)>0?1:0;const BR='#7a5a3a',GR='#2f6b4a';
 if(modo==='zambulle'){box(4,7,4,8,BR);box(2,4,5,7,sh(BR,.8));set(1,6,'#e9b04a');set(1,5,'#e9b04a');}
 else{box(5+bob,8,2,10,BR);box(6+bob,7,4,8,sh(BR,1.15));set(5+bob,1,BR);box(2+bob,5+bob,9,11,GR);set(3+bob,12,'#e9b04a');set(3+bob,13,'#e9b04a');set(3+bob,10,'#111');box(5+bob,5+bob,9,11,'#f4f1ee');set(7,6,'#3a5f9a');}
 RAW=g;blit(finish(g),Math.round(x),Math.round(y));}
function vaca(x,y,T,seed,col,manchas){const g=mkg(26,16);const set=(r,c,v)=>{if(r>=0&&r<16&&c>=0&&c<26)g[r][c]=v;};const box=(r0,r1,c0,c1,v)=>{for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++)set(r,c,v);};
 const C=col||'#f2efe8',M=manchas||'#2e2622';const gz=Math.sin(T*.7+seed)>.3;const tl=Math.round(Math.sin(T*2.5+seed)*1.5);
 box(4,10,4,19,C);box(6,8,6,9,M);box(4,6,13,16,M);box(9,10,10,12,M);box(11,15,5,6,C);box(11,15,8,9,sh(C,.85));box(11,15,15,16,C);box(11,15,17,18,sh(C,.85));box(15,15,5,6,'#3a3030');box(15,15,15,16,'#3a3030');box(15,15,8,9,'#3a3030');box(15,15,17,18,'#3a3030');
 box(10,11,10,13,'#e8b0b0');const hy=gz?6:1;box(hy,hy+5,19,24,C);box(hy+3,hy+5,22,25,'#d9a0a0');set(hy+1,21,'#111');set(hy-1,19,'#d8cfb8');set(hy-1,23,'#d8cfb8');box(hy,hy,18,18,M);
 for(let i=0;i<6;i++)set(4+i,3+(i>3?tl:0)-(i>2?1:0),C);set(10,2+tl,M);set(11,2+tl,M);
 RAW=g;blit(finish(g),Math.round(x),Math.round(y));}
function pez(x,y,col,muerto){x=Math.round(x);y=Math.round(y);const c=col||'#9fb4c0';rect(x,y,6,2,muerto?'#d8dde0':c);rect(x+1,y-1,4,1,muerto?'#eef0f2':sh(c,1.2));px(x-1,y-1,c);px(x-1,y+2,c);px(x+5,y,muerto?'#333':'#111');}
/* ---------- arranque en un canvas ---------- */
const run=[];
function montar(cv,escena,opt){const ctx=cv.getContext('2d');cv.width=W;cv.height=H;const img=ctx.createImageData(W,H);const st={cv,escena,modo:opt.modo||'auto',vis:true,t0:null,ctx,img,pausa:false,T:0};
 run.push(st);return st;}

/* ---------- posproceso v3: brillo suave en las luces y viñeta tramada ---------- */
const HT=new Float32Array(4096);for(let i=0;i<4096;i++){const q=Math.sin(i*127.1+311.7)*43758.5453;HT[i]=q-Math.floor(q);}
const nf=x=>{const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return HT[i&4095]*(1-u)+HT[(i+1)&4095]*u;};
const POST={trans:true,on:true,bloom:true,vin:.17,rayos:true,sombras:true};let SKY=null,LUZ=[];const luz=(x,y,w,h)=>{if(LUZ.length<6)LUZ.push([x,y,w,h]);};const BW=80,BH=45;const bb=new Float32Array(BW*BH*3),bt=new Float32Array(BW*BH*3);
function blur3(a,b){for(let y=0;y<BH;y++)for(let x=0;x<BW;x++)for(let c=0;c<3;c++){const l=x>0?x-1:x,r=x<BW-1?x+1:x;b[(y*BW+x)*3+c]=(a[(y*BW+l)*3+c]+a[(y*BW+x)*3+c]*2+a[(y*BW+r)*3+c])/4;}
 for(let y=0;y<BH;y++)for(let x=0;x<BW;x++)for(let c=0;c<3;c++){const u=y>0?y-1:y,d=y<BH-1?y+1:y;a[(y*BW+x)*3+c]=(b[(u*BW+x)*3+c]+b[(y*BW+x)*3+c]*2+b[(d*BW+x)*3+c])/4;}}
const VT={v:-1,t:new Float32Array(W*H)};let POSTT=0;function post(){if(!POST.on)return;const n=tod.noche;
 if(POST.bloom){const thr=242-n*100,st=.14+.5*n;bb.fill(0);let any=0;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4;const l=B[i]*.3+B[i+1]*.59+B[i+2]*.11;if(l>(M[i>>2]?thr:252)){const k=((y>>2)*BW+(x>>2))*3,f=(l-thr)/(256-thr)/16;bb[k]+=B[i]*f;bb[k+1]+=B[i+1]*f;bb[k+2]+=B[i+2]*f;any=1;}}
  if(any){blur3(bb,bt);blur3(bb,bt);
  for(let y=0;y<H;y++){const fy=Math.min(BH-1.001,Math.max(0,(y-1.5)/4)),y0=fy|0,ty=fy-y0;for(let x=0;x<W;x++){const fx=Math.min(BW-1.001,Math.max(0,(x-1.5)/4)),x0=fx|0,tx=fx-x0;const a=(y0*BW+x0)*3,b2=a+3,c=a+BW*3,d=c+3;if(bb[a]+bb[a+1]+bb[a+2]+bb[b2]+bb[c]+bb[d]<.6)continue;const i=(y*W+x)*4;
   for(let q=0;q<3;q++){const v=(bb[a+q]*(1-tx)+bb[b2+q]*tx)*(1-ty)+(bb[c+q]*(1-tx)+bb[d+q]*tx)*ty;if(v>.5)B[i+q]=Math.min(255,B[i+q]+Math.round(v*st*4)/4*3);}}}}}

 if(SKY&&SKY.sol&&n<.6){const dia=1-n/.6,T=SKY.T,y1=SKY.y1;
  if(POST.sombras){const sp=T*.05+SKY.cam*.004,f=1-.11*dia;for(let y=Math.round(y1+4)&~1;y<H;y+=2){const dep=(y-y1)/(H-y1+1),q=1/(.3+dep),Y=q*.9,aY=nf(Y*1.3+5)*2.5;for(let x=0;x<W;x+=2){const X=(x-160)*.011/q*2.2+sp;const v=nf(X+aY)*.6+nf(Y*1.1+nf(X*.7+9)*2)*.4;if(v<.6)continue;const k=Math.min(1,(v-.6)*9);for(let yy=y;yy<y+2&&yy<H;yy++)for(let xx=x;xx<x+2;xx++){if(bay(xx,yy)>k)continue;const i=(yy*W+xx)*4;B[i]*=f;B[i+1]*=f*1.01;B[i+2]*=f*1.05;}}}}
  rayos(y1,SKY.sx,SKY.sy,T,Math.round(y1),Math.round(y1)+70,.15);
 }
 if(LUZ.length&&n<.55){const dia=1-n/.55,c=rgb(mix(tod.sol,'#fff2d0',.4)),T=SKY?SKY.T:0;for(const [x0,y0,w0,h0] of LUZ){const len=Math.min(H-y0,h0+78);for(let j=0;j<len;j++){const y=Math.round(y0+j);if(y<0||y>=H)continue;const xs=x0+j*.62,fall=j<h0?.55:Math.max(0,1-(j-h0)/(len-h0+1));
   for(let x=Math.max(0,Math.floor(xs));x<Math.min(W,xs+w0);x++){const edge=Math.min(x-xs,xs+w0-x)/3;let f=.13*dia*fall*Math.min(1,edge);f=Math.floor(f*30+bay(x,y))/30;if(f<=0)continue;const i=(y*W+x)*4;B[i]+=c[0]*f;B[i+1]+=c[1]*f;B[i+2]+=c[2]*f*.9;}}
  for(let k=0;k<7;k++){const j=((hash(k+x0)*len+POSTT*3*(1+hash(k)))%len),xx=x0+j*.62+hash(k+3)*w0+Math.sin(POSTT+k)*2,yy=y0+j;if(xx>=0&&xx<W&&yy>=0&&yy<H){const i=(Math.round(yy)*W+Math.round(xx))*4;B[i]=Math.min(255,B[i]+70*dia);B[i+1]=Math.min(255,B[i+1]+66*dia);B[i+2]=Math.min(255,B[i+2]+56*dia);}}}}
 if(POST.vin>0){const V=POST.vin*(1+n*.6);if(VT.v!==V){VT.v=V;for(let y=0;y<H;y++){const dy=(y-90)/90;for(let x=0;x<W;x++){const dx=(x-160)/160;const r=dx*dx*.75+dy*dy;VT.t[y*W+x]=r<.32?1:1-V*(r-.32);}}}const t=VT.t;for(let p=0,i=0;p<W*H;p++,i+=4){const f=t[p];if(f<1){B[i]*=f;B[i+1]*=f;B[i+2]*=f;}}}}

/* EPX: escala x2 que redondea diagonales; null = transparente */
function epx(g){const h=g.length,w=g[0].length,o=Array.from({length:h*2},()=>Array(w*2).fill(null)),src=Array.from({length:h*2},()=>Array(w*2).fill(null));
 const at=(j,i)=>j>=0&&j<h&&i>=0&&i<w?g[j][i]:null;
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const P=g[j][i],A=at(j-1,i),Bq=at(j,i+1),C=at(j,i-1),D=at(j+1,i);let q=[P,P,P,P],s=[[j,i],[j,i],[j,i],[j,i]];
  if(C&&C===A&&C!==D&&A!==Bq){q[0]=A;s[0]=[j-1,i];}if(A&&A===Bq&&A!==C&&Bq!==D){q[1]=Bq;s[1]=[j,i+1];}if(D&&D===C&&D!==Bq&&C!==A){q[2]=C;s[2]=[j,i-1];}if(Bq&&Bq===D&&Bq!==A&&D!==C){q[3]=D;s[3]=[j+1,i];}
  if(!P){/* un hueco solo se rellena si cierra una esquina entre dos vecinos del mismo color */for(let k=0;k<4;k++)if(q[k]&&!(k===0?C&&A:k===1?A&&Bq:k===2?C&&D:Bq&&D))q[k]=null;}
  o[j*2][i*2]=q[0];o[j*2][i*2+1]=q[1];o[j*2+1][i*2]=q[2];o[j*2+1][i*2+1]=q[3];src[j*2][i*2]=s[0];src[j*2][i*2+1]=s[1];src[j*2+1][i*2]=s[2];src[j*2+1][i*2+1]=s[3];}
 return {o,src};}
/* tras la escena: qué celdas siguen visibles (nada se dibujó encima) */
function hiVis(){for(const r of REC){const n=r.cl.length/5;r.vis=new Uint8Array(n);r.key={};for(let k=0;k<n;k++){const i=r.cl[k*5],j=r.cl[k*5+1];const X=r.x+(r.flip?r.g[0].length-1-i:i),Y=r.y+j,o=(Y*W+X)*4;if(B[o]===r.cl[k*5+2]&&B[o+1]===r.cl[k*5+3]&&B[o+2]===r.cl[k*5+4]){r.vis[k]=1;r.key[j*512+i]=k;}}}}
const PK=new Int32Array(W*H);
function hiCompose(D){for(const r of REC){let n=0;for(let k=0;k<r.vis.length;k++)n+=r.vis[k];if(n<r.vis.length){r.sx=0;r.sy=0;}}const W2=W*2;
 /* fondo: EPX sobre todo el cuadro, redondea diagonales de cerros, techos y bordes sin borrar la trama */
 for(let p=0,i=0;p<W*H;p++,i+=4)PK[p]=(B[i]<<16)|(B[i+1]<<8)|B[i+2];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const p=y*W+x,P=PK[p],A=y>0?PK[p-W]:P,Bq=x<W-1?PK[p+1]:P,C=x>0?PK[p-1]:P,Dd=y<H-1?PK[p+W]:P;let q0=P,q1=P,q2=P,q3=P;
  if(C===A&&C!==Dd&&A!==Bq)q0=A;if(A===Bq&&A!==C&&Bq!==Dd)q1=Bq;if(Dd===C&&Dd!==Bq&&C!==A)q2=C;if(Bq===Dd&&Bq!==A&&Dd!==C)q3=Dd;
  const o=(y*2*W2+x*2)*4,o2=o+W2*4;D[o]=q0>>16;D[o+1]=(q0>>8)&255;D[o+2]=q0&255;D[o+3]=255;D[o+4]=q1>>16;D[o+5]=(q1>>8)&255;D[o+6]=q1&255;D[o+7]=255;D[o2]=q2>>16;D[o2+1]=(q2>>8)&255;D[o2+2]=q2&255;D[o2+3]=255;D[o2+4]=q3>>16;D[o2+5]=(q3>>8)&255;D[o2+6]=q3&255;D[o2+7]=255;}
 for(const r of REC){const w=r.g[0].length,h=r.g.length;const ratio={};const rat=(j,i)=>{const kk=j*512+i;if(kk in ratio)return ratio[kk];const k=r.key[kk];let v=null;if(k!=null){const X=r.x+(r.flip?w-1-i:i),Y=r.y+j,o=(Y*W+X)*4,c=rgb(r.g[j][i]);v=[B[o]/Math.max(1,c[0]),B[o+1]/Math.max(1,c[1]),B[o+2]/Math.max(1,c[2])];}ratio[kk]=v;return v;};
  if(r.raw){const E=epx(r.raw).o,F=finish(E),fh=F.length,fw=F[0].length;for(let b=0;b<fh;b++)for(let a=0;a<fw;a++){const c=F[b][a];if(!c)continue;const fi=Math.min(w-1,a===0?0:((a-1)>>1)+1),fj=Math.min(h-1,b===0?0:((b-1)>>1)+1);
    let R=r.g[fj][fi]?rat(fj,fi):null;if(!R&&r.g[fj][fi])continue;if(!R){const alt=[[fj,fi+(a&1?1:-1)],[fj+(b&1?1:-1),fi]];for(const [jj,ii] of alt)if(jj>=0&&jj<h&&ii>=0&&ii<w&&r.g[jj][ii]){R=rat(jj,ii);if(R)break;}}if(!R)continue;
    let cc=rgb(c);if(r.hair&&b>0&&a>0&&E[b-1]&&E[b-1][a-1]===r.hair&&((a+(b>>1))%3===0))cc=[cc[0]*.84,cc[1]*.84,cc[2]*.86];const fx=r.flip?(fw-1-a):a;const X2=r.x*2+1+fx+r.sx,Y2=r.y*2+1+b+r.sy;if(X2<0||Y2<0||X2>=W2||Y2>=H*2)continue;const o=(Y2*W2+X2)*4;D[o]=Math.min(255,cc[0]*R[0]);D[o+1]=Math.min(255,cc[1]*R[1]);D[o+2]=Math.min(255,cc[2]*R[2]);}continue;}
  const E=epx(r.g);for(let sj=0;sj<h*2;sj++)for(let si=0;si<w*2;si++){const c=E.o[sj][si];if(!c)continue;const j=sj>>1,i=si>>1;const sr=E.src[sj][si];let R=r.g[j][i]?rat(j,i):null;if(!R)continue;if(!r.g[j][i])continue;
   const cc=rgb(c);const fx=r.flip?(w*2-1-si):si;const X2=r.x*2+fx+r.sx,Y2=r.y*2+sj+r.sy;if(X2<0||Y2<0||X2>=W2||Y2>=H*2)continue;const o=(Y2*W2+X2)*4;D[o]=Math.min(255,cc[0]*R[0]);D[o+1]=Math.min(255,cc[1]*R[1]);D[o+2]=Math.min(255,cc[2]*R[2]);}}
 for(const f of FACES){const r=f.rec,w=r.g[0].length;for(const c of f.c){const k=r.key[f.r*512+c];if(k==null)continue;const X=r.x+(r.flip?w-1-c:c),Y=r.y+f.r;const o=(Y*W+X)*4;const lum=(B[o]+B[o+1]+B[o+2])/3;const X2=X*2+r.sx+(r.flip?1:0),Y2=Y*2+r.sy;if(X2<0||Y2<0||X2>=W2||Y2>=H*2)continue;const q=(Y2*W2+X2)*4;const v=Math.min(255,90+lum*2.2);D[q]=v;D[q+1]=v;D[q+2]=v;}
  if(!f.talk){/* boca a medio píxel: comisuras arriba, una sonrisa leve */const j=f.r+3;const k8=r.key[j*512+8],k9=r.key[j*512+9],ks=r.key[j*512+7];if(k8==null||k9==null||ks==null)continue;
   const P=c=>{const X=r.x+(r.flip?w-1-c:c),Y=r.y+j;return (Y*W+X)*4;};const md=P(8),sk=P(7);const X0=Math.min(r.x+(r.flip?w-1-8:8),r.x+(r.flip?w-1-9:9))*2+r.sx,Y0=(r.y+j)*2+r.sy;const pat=[[1,0,0,1],[0,1,1,0]];
   for(let yy=0;yy<2;yy++)for(let xx=0;xx<4;xx++){const X2=X0+xx,Y2=Y0+yy;if(X2<0||Y2<0||X2>=W2||Y2>=H*2)continue;const src=pat[yy][xx]?md:sk;const q=(Y2*W2+X2)*4;D[q]=B[src];D[q+1]=B[src+1];D[q+2]=B[src+2];}}}
 /* partículas finas a medio píxel: polen y semillas al aire libre de día, luciérnagas de noche en el campo */
 if(SKY&&POST.on){const T=SKY.T,n=tod.noche;const N=n<.5?16:(SKY.y1<120?10:0);for(let k=0;k<N;k++){const sp=6+hash(k+3)*10;let x=((hash(k)*W2*1.2+T*sp*(n<.5?2:.6))%(W2+40)+W2+40)%(W2+40)-20,y=SKY.y1*2+20+hash(k+50)*(H*2-SKY.y1*2-30)+Math.sin(T*(1+hash(k)*.8)+k)*10;x=Math.round(x+Math.sin(T*.7+k*2)*6);y=Math.round(y);if(x<1||y<1||x>=W2-1||y>=H*2-1)continue;
  if(n<.5){const a=.55*(1-n*2)*(.6+.4*Math.sin(T*3+k));const o=(y*W2+x)*4;for(let c=0;c<3;c++)D[o+c]=D[o+c]+(255-D[o+c])*a;}
  else{const on=Math.max(0,Math.sin(T*1.6+k*1.9));if(on<.2)continue;for(const [dx,dy,f] of [[0,0,1],[1,0,.45],[-1,0,.45],[0,1,.45],[0,-1,.45]]){const o=((y+dy)*W2+x+dx)*4;D[o]=Math.min(255,D[o]+200*on*f);D[o+1]=Math.min(255,D[o+1]+230*on*f);D[o+2]=Math.min(255,D[o+2]+70*on*f);}}}}
 }
let raf=0;
function cuadro(st,T){B=st.img.data;for(let i=3;i<B.length;i+=4)B[i]=255;G.lit=false;SKY=null;LUZ.length=0;POSTT=T;M.fill(0);setTime(st.modo,T);st.escena(T);post();st.ctx.putImageData(st.img,0,0);}
function loop(ts){for(const st of run){if(!st.vis||st.pausa)continue;if(st.t0==null)st.t0=ts-st.T*1000;st.T=(ts-st.t0)/1000;cuadro(st,st.T);}raf=requestAnimationFrame(loop);}
function iniciar(){if(!raf)raf=requestAnimationFrame(loop);}
/* reproductor de un canvas (juegos): una escena a la vez por canvas */
function tocar(cv,escena,modoFn,opt){opt=opt||{};if(cv._vx&&cv._vx.raf)cancelAnimationFrame(cv._vx.raf);const hi=HI.on;cv.width=hi?W*2:W;cv.height=hi?H*2:H;const ctx=cv.getContext('2d');if(!ctx)return;const img=ctx.createImageData(cv.width,cv.height);const wb=hi?new Uint8ClampedArray(W*H*4):null;const prev=cv._vx&&cv._vx.img&&cv._vx.img.data.length===img.data.length&&POST.trans?new Uint8ClampedArray(cv._vx.img.data):null;const h={raf:0,img};cv._vx=h;
 const pinta=T=>{B=hi?wb:img.data;for(let i=3;i<B.length;i+=4)B[i]=255;G.lit=false;SKY=null;LUZ.length=0;POSTT=T;M.fill(0);REC=[];FACES=[];setTime(modoFn?modoFn(T):'dia',T);escena(T);if(hi){hiVis();post();hiCompose(img.data);}else post();if(prev&&T<.7){const k=T/.7,cw=cv.width,sc=hi?2:1,d=img.data;for(let y=0;y<cv.height;y++)for(let x=0;x<cw;x++){if(bay((x/sc)|0,((y/sc)|0)+((x/sc/4)|0))>=k){const o=(y*cw+x)*4;d[o]=prev[o];d[o+1]=prev[o+1];d[o+2]=prev[o+2];}}}ctx.putImageData(img,0,0);if(opt.onT)opt.onT(T);};
 const still=typeof requestAnimationFrame!=='function'||(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches);
 if(still){pinta(opt.quieto==null?6:opt.quieto);return h;}
 let s0=null;const tick=ts=>{if(s0===null)s0=ts;if(cv.isConnected===false||cv._vx!==h){h.raf=0;return;}pinta((ts-s0)/1000);h.raf=requestAnimationFrame(tick);};h.raf=requestAnimationFrame(tick);return h;}
/* para pruebas fuera del navegador */
function renderHi(escena,T,modo){const p=HI.on;HI.on=true;B=new Uint8ClampedArray(W*H*4);for(let i=3;i<B.length;i+=4)B[i]=255;G.lit=false;SKY=null;LUZ.length=0;POSTT=T;M.fill(0);REC=[];FACES=[];setTime(modo||'dia',T);escena(T);hiVis();post();const D=new Uint8ClampedArray(W*H*16);hiCompose(D);HI.on=p;return D;}
function renderBuf(escena,T,modo){B=new Uint8ClampedArray(W*H*4);for(let i=3;i<B.length;i+=4)B[i]=255;G.lit=false;SKY=null;LUZ.length=0;POSTT=T;M.fill(0);setTime(modo||'dia',T);escena(T);post();return B;}
return {HI,renderHi,luz,POST,post,shd,personaGrid,tocar,globo,W,H,rect,px,glow,dith,vgrad,ellipse,line,ridge,hash,n1,fbm,sh,mix,bay,cielo,nubes,lit,persona,vida,gato,gaviota,pelicano,pato,vaca,pez,finish,blit,mkg,montar,cuadro,iniciar,renderBuf,get tod(){return tod},get buf(){return B},get G(){return G},TOD,setTime};
})();

/* VIBRA · arte v2 para los juegos: misma interfaz que PX (draw, cinePx, mapa, setTu, MP) */
const PX3=(()=>{
/* ---- animales v2 (grillas con borde suave y sombreado) ---- */
const {rect,px,ellipse,line,glow,hash,sh,mix,lit,blit,finish,mkg}=VX;
function grd(w,h,f){const g=mkg(w,h);const set=(r,c,v)=>{if(v&&r>=0&&r<h&&c>=0&&c<w)g[r][c]=v;};const box=(r0,r1,c0,c1,v)=>{for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++)set(r,c,v);};f(set,box);return finish(g);}
function pon(f,x,y,flip,sw){if(sw!==false)ellipse(x+f[0].length/2,y+f.length-1,f[0].length*.4,1.2,'#000',.2*(1-VX.tod.noche*.5));blit(f,Math.round(x),Math.round(y),flip);}
const tw=(T,s,p)=>Math.sin(T*(p||5)+s*1.7)>.85?1:0;
function cabra(x,y,T,s,modo,c){c=c||'#f2efe8';const H='#7a6a58',D=sh(c,.82);
 const f=grd(22,17,(set,box)=>{if(modo==='echada'||modo==='enferma'){const k=modo==='enferma'?tw(T,s):0;box(9,13,3,15,c);box(12,13,4,14,D);box(7+k,11+k,15,19,c);set(6+k,15,H);set(6+k,17,H);set(9+k,20,'#20160f');set(9+k,18,'#20160f');box(12,13,1,2,c);return;}
  const bob=modo==='bebe'?4:Math.sin(T*.8+s)>.3?3:0;box(5,10,3,15,c);box(9,10,4,14,D);[3,6,12,14].forEach((cc,q)=>box(11,16,cc,cc,q%2?D:c));[3,6,12,14].forEach(cc=>set(16,cc,'#3a3030'));
  box(1+bob,6+bob,15,19,c);set(0+bob,15,H);set(-1+bob,14,H);set(0+bob,17,H);set(3+bob,18,'#20160f');set(5+bob,20,sh(c,.7));set(7+bob,17,c);set(8+bob,17,c);box(5,6,2,2,c);set(4,1,c);});
 pon(f,x,y);}
function cisne(x,y,T,s,muerto){const B='#f2f0ea',N='#1d1d22';
 const f=grd(18,14,(set,box)=>{if(muerto){box(9,11,2,13,'#e2dfd6');box(11,11,4,12,sh('#e2dfd6',.85));box(10,10,13,16,N);set(10,17,'#c8412f');return;}
  const b=Math.sin(T*2.4+s)>0?1:0;box(7+b,11,2,13,B);box(6+b,7+b,4,11,B);set(6+b,12,B);box(1+b,7+b,12,13,N);box(0+b,1+b,13,16,N);set(1+b,17,'#c8412f');set(0+b,17,'#c8412f');set(1+b,15,'#f2f0ea');set(8+b,1,B);});
 pon(f,x,y,false,false);if(!muerto)rect(x+1,y+13,16,1,'#ffffff',.25);}
function garza(x,y,T,enferma){const G='#9aa6b2',D='#5b6672';const k=(T*2.2)%6;const strike=!enferma&&k>4.6&&k<5.2;
 const f=grd(16,26,(set,box)=>{box(18,25,6,6,'#d6b44a');box(18,25,9,9,'#d6b44a');box(10,18,4,11,G);box(13,17,5,10,sh(G,.85));box(11,14,3,4,D);
  if(enferma){box(8,10,9,10,G);box(9,10,11,13,G);set(10,14,'#e0b03a');return;}
  if(strike){box(9,13,11,12,G);box(13,14,12,14,'#e0b03a');return;}box(2,9,11,11,G);box(0,2,10,13,'#e9eef2');set(1,12,'#111');box(1,1,14,15,'#e0b03a');box(0,0,8,10,D);});
 pon(f,x,y);}
function tagua(x,y,T,s,muerto){const f=grd(13,9,(set,box)=>{if(muerto){box(5,7,1,10,'#2a2a2e');box(6,6,11,12,'#e9eef2');return;}const b=Math.sin(T*3+s)>0?1:0;box(4+b,7,1,9,'#26262c');box(1+b,4+b,8,10,'#26262c');box(2+b,3+b,11,12,'#f4f1ee');set(2+b,9,'#c8412f');});pon(f,x,y,false,false);rect(x,y+8,13,1,'#ffffff',.22);}
function patoV(x,y,T,s,muerto){if(muerto){const f=grd(14,8,(set,box)=>{box(4,6,2,10,'#7a5a3a');box(4,5,10,12,'#2f6b4a');set(6,12,'#e9b04a');});pon(f,x,y,false,false);return;}VX.pato(x,y,T,s,'nada');}
function gallina(x,y,T,s,c,muerta){c=c||'#f4efe6';const f=grd(14,13,(set,box)=>{if(muerta){box(8,11,1,10,c);box(9,10,10,12,c);set(9,13,'#e8a03a');set(8,11,'#c8412f');return;}
 const pk=Math.sin(T*3+s)>.55;const hy=pk?4:0;box(5,10,2,10,c);box(8,10,3,9,sh(c,.85));box(3,5,1,2,c);set(2,1,sh(c,.8));box(11,12,5,5,'#e8a03a');box(11,12,8,8,'#e8a03a');
 box(1+hy,4+hy,9,11,c);set(0+hy,10,'#c8412f');set(0+hy,9,'#c8412f');set(5+hy,10,'#c8412f');set(2+hy,12,'#e8a03a');set(2+hy,10,'#111');});pon(f,x,y);}
function cerdo(x,y,T,s,enfermo){const P='#f0b0b0',D='#d88a8c';const f=grd(20,13,(set,box)=>{if(enfermo){const k=tw(T,s);box(6,10,2,15,P);box(9,10,3,14,D);box(5+k,9+k,15,18,P);set(7+k,19,D);set(6+k,16,'#5a3a3a');return;}
 box(3,9,2,15,P);box(7,9,3,14,D);[3,6,12,14].forEach((c,q)=>box(10,12,c,c+(q%2),q%2?D:P));box(2,8,15,18,P);box(5,7,19,19,D);set(6,19,'#7a4a4a');set(4,17,'#2a2020');set(1,16,D);set(1,15,P);const tl=Math.sin(T*4+s)>0?1:0;set(3+tl,1,D);set(2,0,D);});pon(f,x,y);}
function perro(x,y,T,s,enfermo,c){c=c||'#a8743a';const f=grd(20,15,(set,box)=>{if(enfermo){box(9,12,2,14,c);box(11,12,3,13,sh(c,.85));box(8,12,14,18,c);set(9,19,'#2a2020');set(9,16,'#111');set(7,15,sh(c,.7));return;}
 box(4,9,3,14,c);box(8,9,4,13,sh(c,.85));const k=Math.floor(T*6+s)%2;[3,6,11,13].forEach((cc,q)=>box(10,13-((q+k)%2),cc,cc,q%2?sh(c,.8):c));box(1,6,13,18,c);box(4,6,18,19,c);set(5,19,'#2a2020');set(3,16,'#111');box(0,3,13,14,sh(c,.7));
 const wg=Math.sin(T*10+s)>0?1:0;set(3-wg,2,c);set(2-wg,1,c);set(4,2,c);});pon(f,x,y);}
function rata(x,y,T,s){const k=Math.floor(T*10+s)%2;const f=grd(14,6,(set,box)=>{box(2,4,4,10,'#6a6460');box(4,4,5,9,'#5a5450');box(1,4,10,12,'#6a6460');set(2,13,'#d08a8a');set(2,11,'#111');set(0,10,'#8a7a78');for(let i=0;i<4;i++)set(3+(i>1?1:0)-k*(i%2),3-i,'#a88a88');set(5,5,'#4a4440');set(5,9,'#4a4440');});pon(f,x,y,false,false);}
function lobo(x,y,T,s,enfermo){const L='#6a4a36',D='#4e3626';const f=grd(26,15,(set,box)=>{if(enfermo){const k=tw(T,s,9);box(9,13,3,20,L);box(12,13,5,19,sh(L,1.15));box(8+k,12+k,20,24,L);set(9+k,23,'#111');box(13,13,1,4,D);box(12,13,15,17,D);return;}
 const up=Math.sin(T*.9+s)>0?0:1;box(7,13,3,18,L);box(10,13,6,16,sh(L,1.15));box(1+up,7+up,16,20,L);set(3+up,19,'#111');box(4+up,5+up,21,22,L);set(5+up,22,'#2a1a10');box(12,13,0,4,D);box(11,13,15,19,D);});pon(f,x,y);}
function pinguino(x,y,T,s,enfermo){const f=grd(11,17,(set,box)=>{if(enfermo){box(11,15,0,10,'#1e1e24');box(12,14,1,8,'#f4f1ee');set(12,10,'#c8412f');return;}const k=Math.sin(T*4+s)>0?1:0;box(1,15,2,8,'#1e1e24');box(5,14,3,7,'#f4f1ee');box(1,3,3,7,'#1e1e24');set(2,6,'#f4f1ee');set(2,5,'#111');box(2,3,8,9,'#2a2a30');set(3,9,'#e9a0a0');box(16,16,2+k,4+k,'#e9a0a0');box(16,16,6-k,7,'#e9a0a0');set(8,1+k,'#1e1e24');});pon(f,x,y);}
function jote(x,y,T,s){const k=Math.floor(T*3+s)%4;x=Math.round(x);y=Math.round(y);rect(x,y,6,2,'#1e1e22');px(x+6,y,'#8a3a3a');if(k<2){rect(x-3,y-1-k,4,1,'#1e1e22');rect(x+5,y-1-k,4,1,'#1e1e22');}else{rect(x-3,y+1,4,1,'#1e1e22');rect(x+5,y+1,4,1,'#1e1e22');}}
function almejas(x,y){for(let k=0;k<5;k++){ellipse(x+k*4,y+(k%2),2,1.2,'#c8b8a8');px(x+k*4,y+(k%2)-1,'#e8dccc');}}
function canasto(x,y){rect(x,y,10,7,'#a8783a');for(let i=0;i<10;i+=2)rect(x+i,y,1,7,'#8a5e2a');rect(x,y,10,1,'#c8984a');}
function pezV(x,y,muerto){VX.pez(x,y,'#a8b8c0',muerto);}
/* gato de los juegos de farmacología: modos de la versión anterior */
function gatoV(o,x,y,T,modo,flip){const m={sano:'sentado',camina:'camina',cae:'arrastra',echado:'echado',flaca:'flaco',bebe:'bebe',asoma:'asoma'}[modo]||modo;VX.gato(o,x,y,T,m,flip);}

/* ---- fondos v2 (320x180). Suelo de los personajes en y=150 ---- */
const {W,H,dith,vgrad,ridge,n1,fbm,cielo,bay}=VX;
const N=()=>VX.tod.noche;
function agua(y0,y1,T,c,vel,off,brillo){const hi=sh(c,1.25),lo=sh(c,.78);for(let j=y0;j<y1;j++){const d=(j-y0)/Math.max(1,y1-y0);rect(0,j,W,1,mix(c,lo,d*.5));}
 {const BB=VX.buf;if(BB&&y0>6){const cw=VX.G;for(let j=y0;j<y1;j++){const d=(j-y0)/Math.max(1,y1-y0);const sr=Math.round(y0-1-(j-y0)*1.4);if(sr<0)break;const a=.34*(1-d*.7);const rip=Math.round(Math.sin(j*1.3+T*2.6)*(.6+d*2.2));
  for(let x=0;x<W;x++){const sx=Math.min(W-1,Math.max(0,x+rip));const si=(sr*W+sx)*4,o=(j*W+x)*4;if(bay(x,j)>.86)continue;BB[o]+=(BB[si]-BB[o])*a;BB[o+1]+=(BB[si+1]-BB[o+1])*a;BB[o+2]+=(BB[si+2]-BB[o+2])*a;}}}}
 for(let j=y0;j<y1;j+=2){const sp=vel*(0.6+(j-y0)/Math.max(1,y1-y0));for(let k=0;k<9;k++){const L=4+hash(k+j)*10;const xx=((hash(k*7+j)*400+T*sp*20+off)%400+400)%400-40;rect(xx,j,L,1,hi,.55);}}
 for(let k=0;k<14;k++){const xx=((hash(k+40)*360+T*vel*14+off*.5)%360+360)%360-20,yy=y0+hash(k+3)*(y1-y0);if(Math.sin(T*4+k*2)>.6)lit(()=>px(xx,yy,brillo||'#ffffff',.6*(1-N()*.6)));}}
function humo(x,y,T,n,col,vx,alto,tam){for(let k=0;k<n;k++){const ph=((T*.25+k/n)%1);const xx=x+ph*vx+Math.sin(T+k)*2,yy=y-ph*alto;ellipse(xx,yy,2+ph*tam,1.5+ph*tam*.6,col,(1-ph)*.45);}}
function lluvia(T,n,inc,col,a,vel){for(let k=0;k<n;k++){const xx=((hash(k)*W*1.3+T*inc*vel*.2)%(W+40)+W+40)%(W+40)-20,yy=((hash(k+77)*H+T*vel)%(H+20))-10;line(xx,yy,xx-inc*.08,yy+4,col,a);}}
function pasto(y,T,f,col,n){for(let k=0;k<n;k++){const xx=((hash(k+500)*W*1.6)%(W*1.6))-20;const h=3+hash(k)*5;const sw=Math.round(Math.sin(T*1.8+k*.7)*1.2);for(let i=0;i<h;i++)px(xx+(i>h/2?sw:0),y-i,i===h-1?sh(col,1.2):col);}}
function polvo(T,n,col,y0,y1){for(let k=0;k<n;k++){const xx=((hash(k+900)*W+T*(3+hash(k)*4))%W+W)%W,yy=y0+((hash(k+930)*(y1-y0)+Math.sin(T*.8+k)*6)+(y1-y0))%(y1-y0);px(xx,yy,col,.3+.25*Math.sin(T*2+k));}}
function aves(T,n,y,col){for(let k=0;k<n;k++){const bx=((T*(9+k*2)+k*110)%400+400)%400-40;VX.gaviota(bx,y+k*8+Math.sin(T+k)*3,T,k,N()>.5?'#3a3f4a':col);}}
const lamp=(x,y,r,a)=>{if(N()>.3)lit(()=>glow(x,y,r,'#ffd27a',(a||.35)*N()));};
function ventanas(x,y,cols,rows,dx,dy,w,h,seed,off,onc){for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const xx=x+c*dx,yy=y+r*dy;const on=hash(seed+r*7+c*3)>.5;if(N()>.3&&on)lit(()=>rect(xx,yy,w,h,'#f2d98a'));else rect(xx,yy,w,h,off||'#7fa8c8');}}
/* cordillera de fondo común */
function cordillera(cam,yb,nieve){ridge(cam*.06,yb,i=>yb-58+fbm(i/46)*40,'#8b9cc6');if(nieve!==false)for(let i=0;i<W;i++){const y=Math.round(yb-58+fbm((i+cam*.06)/46)*40);if(y<yb-40)rect(i,y,1,3+Math.round(n1((i+cam*.06)/7)*3),'#eef2fa');}
 ridge(cam*.12,yb+4,i=>yb-30+fbm(i/30+5)*26,'#7787b0');}
function arbol(x,y,T,s,h){const sw=Math.round(Math.sin(T*1.1+s)*1);rect(x-1,y-h*.4,3,h*.4,'#6a4a30');ellipse(x+sw,y-h*.6,h*.32,h*.3,'#3e6e3a');ellipse(x-2+sw,y-h*.68,h*.2,h*.18,'#4f8a44');px(x+2+sw,y-h*.75,'#6aa84f');}
function auto(T,y,vel,col,per){const k=((T*vel)%per);if(k>W+60)return;const cx=W+30-k;rect(cx,y,34,8,col);rect(cx+6,y-6,18,6,sh(col,.8));rect(cx+8,y-5,7,4,'#9ac0e0');rect(cx+16,y-5,7,4,'#9ac0e0');ellipse(cx+7,y+8,3,3,'#1a1a1a');ellipse(cx+27,y+8,3,3,'#1a1a1a');if(N()>.3)lit(()=>{rect(cx,y+2,2,3,'#fff8d0');glow(cx-6,y+4,14,'#fff6c8',.3*N());});}
/* ===== exteriores ===== */
const EDIF={
 muni:(x,y,T)=>{rect(x,y,96,48,'#e9e2d2');rect(x-4,y-6,104,7,'#b0472c');rect(x+38,y-18,20,13,'#e9e2d2');rect(x+36,y-20,24,3,'#b0472c');rect(x+46,y-30,1,10,'#888');const fl=Math.floor(T*5)%3;rect(x+47,y-30,8,2,'#f4f4f4');rect(x+47,y-30,3,2,'#0039a6');px(x+48,y-30,'#ffffff');rect(x+47,y-28,8,2,'#d52b1e');px(x+55,y-29+fl%2,'#f4f4f4');
  ventanas(x+6,y+6,6,2,15,14,8,9,3);rect(x+40,y+30,16,18,'#6a4a30');rect(x+47,y+30,1,18,'#4a3020');rect(x-4,y+46,104,3,'#c9c0ae');lamp(x+48,y+20,40);},
 clinica:(x,y,T)=>{rect(x,y,90,40,'#eef1f3');rect(x-2,y-5,94,6,'#2f6f8f');const on=Math.floor(T*2)%2;lit(()=>{rect(x+40,y+6,10,3,on?'#e8573f':'#b5402e');rect(x+43,y+3,4,9,on?'#e8573f':'#b5402e');});ventanas(x+6,y+16,3,1,10,0,7,8,5);ventanas(x+58,y+16,3,1,10,0,7,8,6);rect(x+38,y+22,14,18,'#5b6a80');rect(x+39,y+23,5,17,'#9cc6e4');rect(x+46,y+23,5,17,'#9cc6e4');lamp(x+45,y+30,36);},
 hospital:(x,y,T)=>{rect(x,y-14,110,54,'#eef1f3');rect(x-2,y-18,114,5,'#2f6f8f');ventanas(x+6,y-8,8,3,13,13,8,8,9);rect(x+40,y+22,30,18,'#5b6a80');rect(x+42,y+24,12,16,'#9cc6e4');rect(x+56,y+24,12,16,'#9cc6e4');rect(x+36,y+14,38,7,'#e9eef2');rect(x+38,y+15,34,5,'#2f6f8f');lit(()=>{rect(x+50,y+16,10,3,'#ffffff');});lamp(x+55,y+30,46);},
 cesfam:(x,y,T)=>{rect(x,y,100,40,'#eef1f3');rect(x-3,y-6,106,7,'#3f7a4f');const on=Math.floor(T*2)%2;lit(()=>{rect(x+45,y+6,10,3,on?'#e8573f':'#b5402e');rect(x+48,y+3,4,9,on?'#e8573f':'#b5402e');});ventanas(x+6,y+14,4,1,9,0,6,7,11);ventanas(x+64,y+14,4,1,9,0,6,7,12);rect(x+42,y+22,16,18,'#5b6a80');lamp(x+50,y+30,36);},
 escuela:(x,y,T)=>{rect(x,y,110,40,'#e8d8b0');rect(x-3,y-6,116,7,'#3a5f9a');ventanas(x+6,y+8,8,2,13,15,9,9,14);rect(x+48,y+24,14,16,'#6a4a30');rect(x+52,y-16,6,10,'#e8d8b0');rect(x+53,y-14,4,4,'#f2c230');},
 radio:(x,y,T)=>{rect(x,y+10,60,30,'#d8d2c4');rect(x-2,y+6,64,5,'#5a5f6e');ventanas(x+6,y+16,4,1,13,0,8,8,17);rect(x+26,y+28,10,12,'#5b6a80');rect(x+70,y-40,3,80,'#c9c9c9');for(let yy=y-40;yy<y+40;yy+=7){line(x+66,yy,x+77,yy+7,'#9aa0aa');line(x+77,yy,x+66,yy+7,'#9aa0aa');}const on=Math.floor(T*2)%2;lit(()=>{rect(x+69,y-44,5,4,on?'#ff5a3a':'#7a2a20');if(on)glow(x+71,y-42,10,'#ff5a3a',.4);});}};
function ciudad(T,st,cam,o){o=o||{};cielo(108,T,cam);cordillera(cam,104);
 const o1=cam*.2;for(let k=0;k<18;k++){const bx=((k*30-o1)%540+540)%540-40,bh=20+hash(k+3)*36;rect(bx,112-bh,24,bh,'#5c6580');rect(bx,112-bh,3,bh,'#4c5470');for(let y=112-bh+4;y<110;y+=6)for(let c=0;c<3;c++){const on=hash(k*31+y+c)>.6;if(N()>.3&&on)lit(()=>px(bx+7+c*6,y,'#f2d98a'));else px(bx+7+c*6,y,'#8a96b0');}}
 rect(0,112,W,10,'#8a8f80');for(let k=0;k<12;k++)arbol(((k*34-cam*.35)%420+420)%420-40,122,T,k,26);
 (EDIF[o.edif||'muni'])(o.ex||170,o.ey||78,T);
 rect(0,122,W,58,'#7d7f88');rect(0,122,W,2,'#a2a5ae');for(let i=0;i<W;i+=16)rect(i,122,1,22,'#6d7078');rect(0,144,W,36,'#4a4e5a');for(let i=0;i<W;i+=40)rect(i+((T*0)|0),162,20,2,'#d8d8c0');
 auto(T,150,46,'#c8412f',900);auto(T+9,156,34,'#2d5f9a',1100);
 for(let k=0;k<3;k++){const lx=40+k*120;rect(lx,96,2,48,'#3a3e48');rect(lx-5,94,10,3,'#3a3e48');if(N()>.3)lit(()=>{rect(lx-4,97,8,2,'#fff2c0');glow(lx,100,28,'#ffd98a',.35*N());});}
 aves(T,2,30,'#e9eef2');}
function campo(T,st,cam,o){o=o||{};cielo(104,T,cam);cordillera(cam,100,o.nieve);
 const oa=cam*.25;for(let k=0;k<12;k++){const xx=((k*36+hash(k)*12-oa)%432+432)%432-40;const h=26+hash(k+5)*12;const sw=Math.round(Math.sin(T*1.1+k)*1);for(let j=0;j<h;j++){const w=Math.round(Math.sin(Math.PI*Math.min(1,(j+2)/h))*4)+1;rect(xx-w+(j<h*.5?sw:0),108-j,w*2,1,j%3?'#3e6a3a':'#4d7c44');}}
 rect(0,104,W,76,o.suelo||'#8fae54');for(let j=108;j<132;j+=4)rect(0,j,W,1,sh(o.suelo||'#8fae54',1.08));
 const e=o.edif;
 if(e==='granero'||e==='lecheria'){const x=o.ex||212;rect(x,80,64,40,e==='lecheria'?'#e9e2d2':'#b0472c');rect(x-4,74,72,7,e==='lecheria'?'#5a6a7a':'#7a2a1a');rect(x+4,68,56,7,e==='lecheria'?'#5a6a7a':'#7a2a1a');rect(x+12,62,40,7,e==='lecheria'?'#5a6a7a':'#7a2a1a');rect(x+24,96,16,24,'#6a4628');line(x+24,96,x+40,120,'#e9dcc2');line(x+40,96,x+24,120,'#e9dcc2');if(e==='lecheria'){rect(x+70,70,10,50,'#c9ced3');ellipse(x+75,70,5,3,'#c9ced3');}lamp(x+32,100,30);}
 if(e==='galpones'){for(let g=0;g<2;g++){const x=16+g*150;rect(x,84,128,30,'#d8d2c4');rect(x-2,78,132,7,'#8a8f96');for(let i=x+6;i<x+124;i+=12)rect(i,92,7,4,'#6a7a8a');rect(x+56,100,14,14,'#5a4a3a');}const tx=((T*24)%420)-60;rect(tx,128,36,10,'#e9e9e9');rect(tx+26,122,12,8,'#2f6f8f');rect(tx+28,123,6,4,'#9ac0e0');ellipse(tx+7,138,3,3,'#1a1a1a');ellipse(tx+30,138,3,3,'#1a1a1a');}
 if(e==='corrales'){rect(200,86,90,24,'#c8bca0');rect(198,80,94,7,'#8a5a3a');for(let k=0;k<2;k++){const x=104+k*90;rect(x,128,80,2,'#7a5a3a');rect(x,140,80,2,'#7a5a3a');for(let i=0;i<=80;i+=10)rect(x+i,122,2,26,'#6a4a30');}}
 if(e==='casa'){const x=o.ex||40;rect(x,86,56,32,'#e9dcc2');rect(x-4,80,64,7,'#8a3a2a');rect(x+6,74,44,7,'#8a3a2a');rect(x+20,98,12,20,'#6a4628');ventanas(x+6,94,1,1,0,0,9,8,21);ventanas(x+40,94,1,1,0,0,9,8,22);
  rect(x+70,100,40,18,'#a0784c');rect(x+68,96,44,4,'#6b4a30');for(let i=x+72;i<x+108;i+=4)rect(i,102,1,16,'#5a3b26');lamp(x+12,98,22);}
 if(e!=='corrales'){for(let k=0;k<18;k++){const xx=((k*22-cam*.5)%400+400)%400-30;rect(xx,112,2,10,'#7a5a3a');}rect(0,114,W,1,'#9a8a6a');rect(0,118,W,1,'#9a8a6a');}
 pasto(180,T,1,sh(o.suelo||'#8fae54',.75),60);aves(T,2,28,'#e9eef2');}
function feria(T,st,cam){ciudad(T,st,cam,{edif:'radio',ex:-400});
 const col=[['#c8412f','#f4efe6'],['#2f7d4f','#f4efe6'],['#2d5f9a','#f4efe6'],['#e5a21e','#f4efe6']];
 for(let k=0;k<4;k++){const x=10+k*78;const fl=Math.round(Math.sin(T*2+k)*1);for(let i=0;i<8;i++)rect(x+i*8,96+((i+fl)%2),8,10,i%2?col[k][1]:col[k][0]);rect(x+2,106,2,24,'#5b5145');rect(x+60,106,2,24,'#5b5145');rect(x,120,64,12,'#a0784c');rect(x,120,64,2,'#c0986c');
  for(let i=0;i<8;i++){ellipse(x+5+i*7,118,3,2.5,['#d6452f','#f0c94a','#6aa84f','#e88a2a','#7a4fa0','#6aa84f','#e8d050','#c8412f'][(i+k)%8]);}}
 for(let k=0;k<6;k++){const px2=((T*(8+k*2)+k*70)%380)-30;VX.persona([{piel:'#d9a47e',pelo:'#3a2a1f',ropa:'#7a4fa0',peinado:'largo'},{piel:'#b8805a',pelo:'#222',ropa:'#2f7d4f',peinado:'corto'},{piel:'#e4b894',pelo:'#a2622e',ropa:'#c8412f',peinado:'mono'}][k%3],px2,170,{walk:Math.floor(T*7+k)%4,flip:k%2===0});}}
/* lagunas, humedales y esteros */
function laguna(T,st,cam,o){o=o||{};cielo(100,T,cam);ridge(cam*.08,104,i=>70+fbm(i/40+70)*22,'#7d93a6');ridge(cam*.14,108,i=>84+fbm(i/26+90)*14,'#6a8a7a');
 const oa=cam*.25;for(let k=0;k<12;k++){const xx=((k*36+hash(k)*12-oa)%432+432)%432-40;const h=28+hash(k+5)*14;const sw=Math.round(Math.sin(T*1.1+k)*1.2);for(let j=0;j<h;j++){const w=Math.round(Math.sin(Math.PI*Math.min(1,(j+2)/h))*5)+1;rect(xx-w+(j<h*.5?sw:0),110-j,w*2,1,j%3?'#3e6a3a':'#4d7c44');}}
 rect(0,108,W,72,o.suelo||'#8fa860');for(let j=110;j<130;j+=4)rect(0,j,W,1,sh(o.suelo||'#8fa860',1.07));
 const t=VX.tod;const cx=o.cx||170,cy=o.cy||142,rx=o.rx||120,ry=o.ry||22;const wc=o.agua||'#4f7f9a';
 if(o.orilla)for(let j=-ry-5;j<=ry+5;j++){const w=Math.round((rx+12)*Math.sqrt(Math.max(0,1-(j*j)/((ry+5)*(ry+5)))));rect(cx-w,cy+j,w*2,1,o.orilla);}
 for(let j=-ry;j<=ry;j++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-(j*j)/(ry*ry+.5))));const k=(j+ry)/(2*ry);lit(()=>rect(cx-w,cy+j,w*2,1,mix(mix(t.sky[2],t.sky[1],k),wc,.55+t.noche*.2)));}
 for(let j=-ry+2;j<=ry-2;j+=3){const w=Math.round(rx*.9*Math.sqrt(Math.max(0,1-(j*j)/(ry*ry))));for(let k=0;k<4;k++){const xx=cx-w+((hash(k+j*3)*w*2+T*6)%(Math.max(1,w*2)));rect(xx,cy+j,5,1,'#ffffff',.22);}}
 for(let k=0;k<40;k++){const a=k/40*Math.PI*2;const xx=cx+Math.cos(a)*(rx+1),yy=cy+Math.sin(a)*ry;if(yy<cy-3&&k%2)continue;const h=5+hash(k)*7;const sw=Math.round(Math.sin(T*1.6+k)*1.5);for(let j=0;j<h;j++)px(xx+(j>h/2?sw:0),yy-j,j>h-3?'#8a6a3a':'#4e7a3a');}
 if(N()>.4)for(let k=0;k<14;k++){const xx=((hash(k+400)*W+Math.sin(T*.7+k)*20)%W+W)%W,yy=118+hash(k+401)*50+Math.sin(T*1.3+k)*6;if(Math.sin(T*3+k*1.7)>.2)lit(()=>{px(xx,yy,'#e9ff8a');glow(xx,yy,4,'#c8ff5a',.45*N());});}
 if(VX.tod.noche<.6&&VX.tod.noche>.05)for(let k=0;k<5;k++){const xx=((hash(k)*480+T*(3+k))%480)-80,yy=118+k*9;ellipse(xx,yy,60,3,'#eef2f4',.1);}
 pasto(180,T,1,'#4e7a3a',50);aves(T,2,30,'#e9eef2');}
function estero(T,st,cam,o){o=o||{};cielo(104,T,cam);cordillera(cam,100);rect(0,104,W,76,'#7f9d5a');for(let j=106;j<126;j+=4)rect(0,j,W,1,'#8cab64');
 const c=o.agua||'#5d8aa0';const y0=o.y||126,an=o.ancho||16;for(let i=0;i<W;i++){const y=y0+Math.round(Math.sin((i+cam*.3)/26)*5);rect(i,y-2,1,an+4,'#8a7650');}
 for(let i=0;i<W;i++){const y=y0+Math.round(Math.sin((i+cam*.3)/26)*5);rect(i,y,1,an,c);if(((i+Math.floor(T*14))%9)===0)rect(i,y+2+(i%(an-3)),3,1,sh(c,1.3),.8);}
 for(let k=0;k<10;k++){const xx=hash(k+50)*W;arbol(xx,(k%2?112:120),T,k,20+hash(k)*10);}pasto(180,T,1,'#5f7a3a',50);}
function jardin(T,st,cam){campo(T,st,cam,{});rect(0,108,W,72,'#6f9a4a');for(let i=0;i<W;i+=6)rect(i,112,1,10,'#e9e4dc');rect(0,112,W,1,'#e9e4dc');rect(0,116,W,1,'#e9e4dc');
 rect(26,72,40,38,'#f2c97a');rect(22,68,48,5,'#c8412f');for(let k=0;k<3;k++)rect(30+k*12,80,8,8,'#9cc6e4');rect(250,120,3,30,'#6a6a7a');rect(290,120,3,30,'#6a6a7a');rect(248,118,48,3,'#6a6a7a');const sw=Math.sin(T*2)*6;line(262,121,262+sw,140,'#888');line(278,121,278+sw,140,'#888');rect(258+sw,140,24,2,'#c8412f');
 const w=st&&st.ind&&st.ind.ani<45?'#7d7a5a':'#5d8fa8';for(let j=-10;j<=10;j++){const ww=Math.round(70*Math.sqrt(1-(j*j)/121));rect(170-ww,146+j,ww*2,1,mix(w,'#ffffff',(10-Math.abs(j))/60));}for(let k=0;k<5;k++)arbol(110+k*40,110,T,k+30,30);}
function costa(T,st,cam,o){o=o||{};cielo(96,T,cam);ridge(cam*.1,100,i=>80+fbm(i/50+40)*12,'#8a9aae');
 const sea=o.mar||'#2f6f9c';rect(0,96,W,44,sea);for(let j=96;j<140;j++)rect(0,j,W,1,mix('#3b80ad',sea,(j-96)/44));
 for(let j=98;j<140;j+=3){const f=.3+(j-96)/44;for(let k=0;k<8;k++){const xx=((hash(k*3+j)*420-cam*f+Math.sin(T*.8+j)*6)%420+420)%420-50;rect(xx,j,4+hash(k+j)*8,1,'#6aa6cc',.7);}}
 for(let k=0;k<16;k++){const xx=hash(k+40)*W,yy=97+hash(k+3)*40;if(Math.sin(T*3+k*2)>.7)lit(()=>px(xx,yy,'#ffffff',.7*(1-N()*.6)));}
 if(o.marea)marea(T,o.marea,cam);
 const boat=(bx,by,hull,ph)=>{const b=Math.round(Math.sin(T*1.6+ph)*1.2);rect(bx,by+b,22,4,hull);rect(bx+2,by+4+b,18,1,sh(hull,.6));rect(bx+6,by-5+b,8,5,'#f2f2f0');rect(bx+7,by-4+b,2,2,'#7fb0d0');rect(bx+11,by-4+b,2,2,'#7fb0d0');rect(bx+9,by-10+b,1,5,'#5a5a5a');if(N()>.4)lit(()=>{px(bx+9,by-11+b,'#ff5a3a');glow(bx+9,by-11+b,6,'#ff7a4a',.5*N());});};
 (o.botes||[[60,108,'#c8412f',0],[230,116,'#2d5f9a',2]]).forEach(b=>boat(b[0]-cam*.4,b[1],b[2],b[3]));
 rect(0,140,W,40,'#e3c89a');for(let k=0;k<50;k++){const xx=hash(k+70)*W,yy=146+hash(k+71)*32;px(xx,yy,'#cfb184');}
 const sw=Math.sin(T*.9)*3;rect(0,140,W,4+sw,'#c9ad80');for(let i=0;i<W;i++){const y=Math.round(138+sw+Math.sin(i/9+T*2)*1.5);rect(i,y,1,2,o.espuma||'#f4f6f6');}
 if(o.tipo==='caleta'){for(let k=0;k<7;k++){rect(214+k*14,112,3,38,'#5a4430');}rect(206,110,114,4,'#8a6a48');for(let k=0;k<15;k++)rect(206+k*8,110,1,4,'#6a5038');rect(160,118,40,22,'#b9a27a');rect(156,114,48,5,'#6b4a30');rect(174,126,10,14,'#5a3b26');}
 if(o.tipo==='costa'){for(let k=0;k<6;k++){const xx=20+k*55+hash(k)*20;ellipse(xx,148+(k%2)*6,12+hash(k+1)*8,6,'#6a6258');ellipse(xx-3,145+(k%2)*6,6,3,'#8a8278');}}
 aves(T,3,34,'#f4f6f8');}
function marea(T,eco,cam){if(eco>=55)return;const n=eco<38?7:4;for(let k=0;k<n;k++){const bx=((hash(k+10)*420-cam*.4+T*1.5)%420+420)%420-50,by=104+hash(k+11)*30,r=14+hash(k)*18+Math.sin(T*.4+k)*4;
 for(let j=-5;j<=5;j++){const w=Math.round(r*Math.sqrt(1-(j*j)/30));for(let i=-w;i<w;i++){const X=Math.round(bx+i),Y=Math.round(by+j);if(Y<97||Y>138)continue;if(bay(X,Y)<.5+.25*n1(X/6+T*.3+k))px(X,Y,(i+j)%3?'#8a3a2a':'#a44a30',.85);}}}}
function planta(T,st,cam,o){o=o||{};if(o.costa){costa(T,st,cam,{marea:o.marea,botes:[[40,110,'#2e7d6a',1]]});rect(170,70,130,70,'#c8ccd2');rect(168,64,134,7,'#6a7480');rect(280,40,8,30,'#9aa0a8');ventanas(178,80,8,2,14,16,8,8,31,'#5a6a80');rect(214,112,30,28,'#5a6a80');humo(284,40,T*1.4,6,'#c8ccd2',-30,24,8);rect(120,128,60,3,'#6a6a6a');return;}
 campo(T,st,cam,{});rect(150,70,150,50,'#d8d2c4');rect(148,64,154,7,'#8a3a2a');rect(270,36,8,30,'#9aa0a8');ventanas(158,80,9,2,15,16,8,8,33,'#5a6a80');rect(200,100,20,20,'#5a4a3a');humo(274,36,T*1.4,6,'#c8ccd2',-26,24,8);
 rect(20,120,100,26,'#7a5a3a');rect(22,122,96,22,'#8a6a3a');for(let k=0;k<4;k++)ellipse(40+k*24,133,8,2,'#6a4a20');}
function vertedero(T,st,cam){campo(T,st,cam,{suelo:'#8a8a60'});for(let k=0;k<6;k++){const x=20+k*52,h=14+hash(k)*16;for(let j=0;j<h;j++){const w=Math.round(26*Math.sqrt(1-(j/h)**2));rect(x-w,128-j,w*2,1,j%3?'#7a6a5a':'#6a5a4a');}for(let m=0;m<12;m++)rect(x-18+hash(m+k*9)*36,128-hash(m+k)*h*.8,3,2,['#d64a3a','#e9e4dc','#2f6f8f','#e0b03a','#3f7a4f'][m%5]);}
 humo(120,110,T,5,'#9a9a8a',20,30,8);for(let k=0;k<4;k++){const a=T*.5+k*1.5;jote(160+Math.cos(a)*70,40+Math.sin(a)*12+k*5,T,k);}}
/* ===== interiores ===== */
function piso(y,c,c2,paso){rect(0,y,W,H-y,c);for(let i=0;i<W;i+=paso||20)rect(i,y,1,H-y,c2);for(let j=y+12;j<H;j+=14)rect(0,j,W,1,c2);}
function interior(k,lampara){const t=VX.tod,G=VX.G;G.mul=t.mul.map(v=>1+(v-1)*k);G.add=t.add.map(v=>v*k);if(lampara&&t.noche>.3){G.mul=G.mul.map((v,i)=>v+[.18,.12,.02][i]*t.noche);G.add=G.add.map((v,i)=>v+[14,8,0][i]*t.noche);}}
function ventana(x,y,w,h,T,cam,paisaje){const G=VX.G,m=G.mul.slice(),a=G.add.slice();const t=VX.tod;G.mul=t.mul;G.add=t.add;lit(()=>vgrad(y,y+h,t.sky,x,x+w));VX.luz(x,y,w,h);if(paisaje)paisaje(x,y,w,h,T,cam);
 G.mul=m;G.add=a;rect(x-2,y-2,w+4,2,'#e9e4da');rect(x-2,y+h,w+4,3,'#d9d2c4');rect(x-2,y,2,h,'#e9e4da');rect(x+w,y,2,h,'#cfc8ba');rect(x+w/2-1,y,2,h,'#e9e4da');rect(x,y+h/2-1,w,2,'#e9e4da');}
const verde=(x,y,w,h,T,cam)=>{for(let i=x;i<x+w;i++){const yy=Math.round(y+h-14+n1((i-cam*.5)/8)*6);rect(i,yy,1,y+h-yy,'#6a8a5a');}for(let k=0;k<3;k++){const xx=x+6+k*(w/3);ellipse(xx,y+h-12,6,8,'#4a7a3a');}};
const cordV=(x,y,w,h,T,cam)=>{for(let i=x;i<x+w;i++){const yy=Math.round(y+h*.45+n1(i/9)*h*.25);rect(i,yy,1,y+h-yy,'#8fa0bd');}rect(x,y+h-8,w,8,'#8fae54');};
function reloj(cx,cy,T){ellipse(cx,cy,8,8,'#f4f6f7');ellipse(cx,cy,7,7,'#ffffff');line(cx,cy,cx+Math.cos(T*.8)*5,cy+Math.sin(T*.8)*5,'#c8412f');line(cx,cy,cx+Math.cos(T*.07)*3,cy+Math.sin(T*.07)*3,'#2a2a30');}
function techo(x,T){if(N()>.3)lit(()=>{rect(x-10,0,20,3,'#fff4d8');glow(x,6,46,'#ffe8b0',.16*N());});}
function consulta(T,st,cam){interior(.35,true);rect(0,0,W,120,'#dfe7ea');for(let i=0;i<W;i+=16)rect(i,0,1,120,'#d4dde1');rect(0,0,W,8,'#2f6f8f');rect(0,100,W,20,'#c9d6dc');
 ventana(200,22,60,44,T,cam,verde);rect(14,14,40,70,'#c9d3d7');rect(16,16,36,20,'#a8c0cc');for(let k=0;k<5;k++){rect(19+k*6,22,4,12,['#e8f0f4','#f4d0a0','#c8e0f0','#f0c0c0','#d8f0d8'][k]);}rect(16,40,36,42,'#b7c3c8');rect(33,40,1,42,'#9aa6ab');
 reloj(150,26,T);rect(270,20,34,24,'#f4f6f7');rect(273,24,20,1,'#2f6f8f');rect(273,28,26,1,'#9aa0aa');rect(273,32,18,1,'#9aa0aa');
 piso(120,'#b9c4c9','#a9b4b9');rect(150,126,90,5,'#d0d6da');rect(150,126,90,1,'#f0f4f6');rect(156,131,4,28,'#8a93a3');rect(230,131,4,28,'#8a93a3');techo(160,T);}
function urgencia(T,st,cam){interior(.3,true);rect(0,0,W,120,'#cfd8dc');rect(0,0,W,12,'#c8412f');lit(()=>{rect(146,2,28,8,'#ffffff');rect(157,3,6,6,'#c8412f');rect(154,5,12,2,'#c8412f');});
 rect(250,24,50,36,'#1f2a3a');lit(()=>{rect(252,26,46,32,'#0d1a22');for(let i=0;i<46;i++){const ph=(i+Math.floor(T*24))%46;const y=ph===10?-9:ph===11?7:ph===12?-2:ph===18?-3:0;px(252+i,44+y,'#3fd38a');}glow(275,42,30,'#3fd38a',.2);});
 rect(14,26,30,64,'#e9eef2');rect(18,32,22,6,'#c8412f');rect(18,44,22,2,'#9aa0aa');rect(18,52,22,2,'#9aa0aa');rect(236,30,2,70,'#8a93a3');rect(230,28,14,4,'#5b6a80');
 piso(120,'#9aa6ad','#8c98a0');rect(120,126,100,5,'#c9ced3');rect(120,126,100,1,'#eef1f3');rect(128,131,4,28,'#8a93a3');rect(210,131,4,28,'#8a93a3');}
function hosp(T,st,cam,o){interior(.3,true);rect(0,0,W,120,'#dde3e6');for(let c=0;c<3;c++){const a=100+c*60;rect(a,60,54,42,'#eef1f3');for(let i=a+3;i<a+54;i+=6)rect(i,63,1,36,'#9aa0aa');rect(a,60,54,3,'#8a93a3');rect(a,99,54,3,'#8a93a3');}
 rect(100,104,174,16,'#c9d3d7');rect(284,30,2,80,'#8a93a3');rect(278,28,14,16,'#e9f3f6');rect(284,44,1,30,'#c9d3d7');rect(10,20,50,32,'#ffffff');rect(14,26,34,1,'#2f6f8f');rect(14,32,40,1,'#9aa0aa');rect(14,38,28,1,'#9aa0aa');
 piso(120,'#aab4b9','#9ba5aa');techo(80,T);techo(220,T);}
function pabellon(T,st,cam){interior(.25,false);rect(0,0,W,120,'#c8dcd8');rect(0,0,W,6,'#2f8f86');lit(()=>{ellipse(170,22,30,8,'#e9f4f2');ellipse(170,22,24,5,'#ffffff');glow(170,40,70,'#ffffff',.07);});rect(168,0,4,16,'#8a93a3');
 rect(240,40,50,40,'#1f2a3a');lit(()=>{rect(242,42,46,36,'#0d1a22');for(let i=0;i<46;i++){const ph=(i+Math.floor(T*20))%46;const y=ph===10?-8:ph===11?6:0;px(242+i,58+y,'#3fd38a');px(242+i,70+Math.round(Math.sin((i+T*10)/4)*2),'#5fb7e8');}});
 rect(20,50,40,60,'#b8c8c4');rect(24,56,32,10,'#e9eef2');piso(120,'#9ab0ac','#8aa09c');rect(120,124,100,6,'#2f8f86');rect(126,130,4,28,'#8a93a3');rect(210,130,4,28,'#8a93a3');}
function laboratorio(T,st,cam){interior(.3,true);rect(0,0,W,120,'#dfe6ea');for(let i=0;i<W;i+=40)rect(i,0,1,120,'#cfd7dc');ventana(220,18,70,40,T,cam,cordV);
 rect(0,96,W,6,'#5a6a7a');rect(0,102,W,18,'#8a9aaa');for(let k=0;k<6;k++){const x=14+k*30;rect(x,82,6,14,['#e9f4f8','#f4d0d0','#d0e8f4','#e9f4d0','#f4e0b0','#e0d0f4'][k]);rect(x+1,80,4,2,'#ffffff');const lv=8+Math.round(Math.sin(T+k)*1);rect(x+1,96-lv,4,lv-1,['#5fb7e8','#e86a6a','#6ac8a0','#e8c850','#9a7ae8','#e88a4a'][k],.8);}
 rect(196,72,18,24,'#3a4450');rect(200,66,10,8,'#3a4450');ellipse(205,92,7,3,'#2a3440');rect(150,80,30,16,'#e9eef2');const sp=Math.floor(T*10)%4;lit(()=>{rect(158,84,14,8,'#1f2a3a');px(163+sp%2,86+(sp>>1),'#5fd38a');});
 piso(120,'#c8d0d4','#b8c0c4');techo(120,T);}
function sala(T,st,cam){interior(.3,true);rect(0,0,W,120,'#3a4660');for(let x=0;x<W;x+=24)rect(x,0,12,104,'#34405a');rect(30,14,110,56,'#2a2f3e');lit(()=>{rect(33,17,104,50,'#e9eef2');rect(40,24,50,3,'#2f6f8f');rect(40,32,70,2,'#9aa0aa');rect(40,38,60,2,'#9aa0aa');const k=Math.floor(T/3)%4;for(let i=0;i<5;i++){const h=8+((i*7+k*3)%14);rect(100+i*6,60-h,4,h,i===k?'#f08a4a':'#5fb7e8');}if(N()>.3)glow(85,42,60,'#cfe6f2',.15*N());});
 ventana(200,16,90,50,T,cam,cordV);piso(104,'#5a4a3a','#4e4032',24);reloj(176,22,T);techo(120,T);}
function escuela(T,st,cam){interior(.35,true);rect(0,0,W,120,'#e8dcc0');rect(20,14,140,62,'#6a4a30');rect(24,18,132,54,'#2f5a40');for(let k=0;k<4;k++)rect(32,26+k*10,60+((k*31)%50),2,'#e9eef2',.85);rect(24,72,132,3,'#a07850');ventana(200,16,90,52,T,cam,verde);
 piso(110,'#b89a6a','#a88a5a',30);for(let r=0;r<2;r++)for(let c=0;c<4;c++){const x=40+c*68,y=128+r*24;rect(x,y,40,5,'#c8a070');rect(x+2,y+5,3,12,'#7a5a3a');rect(x+35,y+5,3,12,'#7a5a3a');}techo(160,T);}
function casa(T,st,cam){interior(.4,true);rect(0,0,W,118,'#efdfc0');for(let i=0;i<W;i+=22)dith(i,0,11,118,'#efdfc0','#e6d2ae',.35);rect(0,110,W,8,'#c9a070');
 ventana(206,18,74,52,T,cam,(x,y,w,h,T,cam)=>{rect(x,y+h-14,w,14,'#6a9a4a');for(let k=0;k<4;k++){const xx=x+8+k*20;VX.ellipse(xx,y+h-18,7,9,'#3e7a3a');rect(xx,y+h-10,2,6,'#6a4a30');}});
 rect(14,30,44,80,'#9a6a40');for(let s2=0;s2<3;s2++){rect(16,34+s2*24,40,20,'#7a4a2a');for(let k=0;k<7;k++)rect(18+k*5,38+s2*24+(k%3),4,16-(k%3),['#c8412f','#2f6f8f','#e9c36a','#3f7a4f','#7a4f9a','#e9e4dc','#c87a2a'][(k+s2)%7]);}
 rect(84,14,20,60,'#7a4a2a');rect(86,16,16,16,'#f4efe2');ellipse(94,24,6,6,'#fffaf0');line(94,24,94+Math.cos(T*.6)*4,24+Math.sin(T*.6)*4,'#2a2a30');rect(88,36,12,34,'#5a3420');const pa=Math.sin(T*3)*.35;line(94,38,94+Math.sin(pa)*22,38+Math.cos(pa)*22,'#d8b040');ellipse(94+Math.sin(pa)*24,38+Math.cos(pa)*24,2,2,'#e8c050');
 rect(0,118,W,62,'#a87a4c');for(let j=118;j<180;j+=8)rect(0,j,W,1,'#966a42');ellipse(170,160,100,13,'#8a3a3a');ellipse(170,160,90,10,'#a44a44');
 rect(120,96,64,40,'#5b7f9e');rect(114,100,12,38,'#4d6d88');rect(178,100,12,38,'#4d6d88');rect(120,90,64,12,'#6f93b2');
 rect(286,40,3,96,'#3a3a3a');rect(278,30,20,12,'#e9d8b0');if(N()>.3)lit(()=>{rect(279,31,18,10,'#fff0c0');glow(288,40,52,'#ffcf7a',.2*N());});}
const FONDOS={municipio:(T,s,c)=>ciudad(T,s,c,{edif:'muni'}),clinica:(T,s,c)=>ciudad(T,s,c,{edif:'clinica'}),hospital:(T,s,c)=>ciudad(T,s,c,{edif:'hospital'}),radio:(T,s,c)=>ciudad(T,s,c,{edif:'radio',ex:200,ey:70}),escuela_ext:(T,s,c)=>ciudad(T,s,c,{edif:'escuela'}),
 cesfam:(T,s,c)=>{campo(T,s,c,{});EDIF.cesfam(170,78,T);},predio:(T,s,c)=>campo(T,s,c,{edif:'granero'}),lecheria:(T,s,c)=>campo(T,s,c,{edif:'lecheria'}),plantel:(T,s,c)=>campo(T,s,c,{edif:'galpones',suelo:'#9aa06a'}),
 porcino:(T,s,c)=>campo(T,s,c,{edif:'corrales'}),traspatio:(T,s,c)=>campo(T,s,c,{edif:'casa',ex:30}),campo:(T,s,c)=>campo(T,s,c,{}),feria,humedal:(T,s,c)=>laguna(T,s,c,{cx:200,rx:104,agua:s&&s.ind&&s.ind.eco<45?'#7d6a3a':'#4f7f9a'}),
 jardin,caleta:(T,s,c)=>costa(T,s,c,{tipo:'caleta'}),playa:(T,s,c)=>costa(T,s,c,{tipo:'playa'}),costa:(T,s,c)=>costa(T,s,c,{tipo:'costa'}),estero,planta,vertedero,
 consulta,urgencia,hosp,pabellon,laboratorio,lab:laboratorio,sala,escuela,casa};

/* ---- fondos nuevos v3: lugares dibujados desde cero (suelo de los personajes en y=152) ---- */
function lampTecho(xs,y){for(const x of xs){rect(x-6,0,12,y,'#3a3f48');rect(x-8,y,16,3,'#e8eef2');if(N()>.3||true)lit(()=>glow(x,y+3,26,'#fff0c8',.10+.18*N()));}}
function concejo(T,st,cam){interior(.32,true);rect(0,0,W,124,'#7a4e32');for(let x=0;x<W;x+=22){rect(x,10,1,110,'#6a4028');rect(x+2,14,18,40,'#86583a');rect(x+2,58,18,58,'#86583a');}rect(0,0,W,10,'#5a3420');rect(0,120,W,4,'#4a2a18');
 /* bandera y escudo */rect(26,30,2,92,'#c9c2b0');const fl=Math.sin(T*2)*1.5;rect(28,32,20,6,'#ffffff');rect(28,38,20,6,'#d52b1e');rect(28,32,8,6,'#0039a6');px(31,34,'#ffffff');for(let i=0;i<20;i+=4)rect(28+i,44+Math.round(Math.sin(T*2+i*.4)*fl),4,1,'#b0241a',.5);
 ellipse(160,34,14,16,'#c9a44a');ellipse(160,34,11,13,'#2d5f9a');rect(152,26,16,4,'#e8e0c8');rect(158,30,4,14,'#e8e0c8');
 /* estrado curvo con micrófonos y placas */for(let i=0;i<9;i++){const x=40+i*28,y=92+Math.round(Math.abs(i-4)*1.5);rect(x,y,24,4,'#5a3420');rect(x+9,y-8,2,8,'#2a2e36');rect(x+8,y-10,4,2,'#2a2e36');if((Math.floor(T*1.2)+i)%9===0)lit(()=>px(x+10,y-11,'#ff4040'));rect(x+4,y+4,16,3,'#e8e0c8');}
 rect(30,98,260,22,'#6a4028');rect(30,98,260,2,'#8a5a3a');piso(124,'#7a2a2c','#6a2224',26);lampTecho([80,160,240],14);reloj(282,30,T);}
function videollamada(T,st,cam){interior(.3,true);rect(0,0,W,124,'#d6dbe2');rect(0,118,W,6,'#b8c0ca');piso(124,'#5a6270','#4e5664',22);
 rect(66,12,188,92,'#1a1e26');lit(()=>{rect(70,16,180,84,'#0e1420');const C=[['#e0b08a','#3a2418','#7a5aa8'],['#c99a6e','#1f1a17','#2f8a5a'],['#f1c9a5','#a2622e','#c8603a'],['#8d5a3b','#1f1a17','#3b6fb0'],['#e0b08a','#cfc8bd','#4a6a9a'],['#a26d48','#2a1c14','#a8506a']];const hab=Math.floor(T/4)%6;
  C.forEach(([p,h,r],k)=>{const x=72+(k%3)*60,y=18+Math.floor(k/3)*41;rect(x,y,56,38,'#24303e');rect(x+18,y+26,20,12,r);ellipse(x+28,y+18,7,8,p);rect(x+21,y+9,14,4,h);px(x+25,y+18,'#20160f');px(x+31,y+18,'#20160f');if(k===hab){if(Math.floor(T*6)%2)rect(x+26,y+22,4,1,'#6a2a30');rect(x,y,56,1,'#60d080');rect(x,y+37,56,1,'#60d080');rect(x,y,1,38,'#60d080');rect(x+55,y,1,38,'#60d080');}});});
 lit(()=>glow(160,58,90,'#9fc8ff',.08));rect(156,8,8,3,'#2a2e36');lit(()=>px(160,9,'#60ff80'));
 rect(20,40,30,50,'#e8eef2');for(let j=44;j<88;j+=4)rect(22,j,26,1,'#c8d2dc');arbolMaceta(286,118,T);}
function arbolMaceta(x,y,T){rect(x-6,y-10,12,10,'#a85a3a');for(let k=0;k<7;k++){const a=k/7*Math.PI*2+Math.sin(T+k)*.08;ellipse(x+Math.cos(a)*8,y-22+Math.sin(a)*6,5,3,k%2?'#3f7a4f':'#5a9a5a');}rect(x-1,y-20,2,10,'#6a4a2a');}
function carpa(T,st,cam){cielo(104,T,cam);cordillera(cam,100);rect(0,104,W,76,'#8a9a5a');for(let j=108;j<180;j+=6)rect(0,j,W,1,'#96a664');pasto(178,T,1,'#6a7a44',40);
 /* carpa con techo a dos aguas y lona que se mueve con el viento */const fx=Math.round(Math.sin(T*1.7)*1.5);for(let j=0;j<26;j++){const w=40+j*3;rect(160-w,62+j,w*2,1,j%6<3?'#eef0ea':'#e2e5dc');}rect(82,88,156,46,'#e8ebe4');rect(90,92,140,40,'#3a4250');rect(82,88,156,2,'#c8ccc4');
 rect(84+fx,90,10,42,'#d8dcd2');rect(226-fx,90,10,42,'#d8dcd2');rect(96,108,128,4,'#9a7a52');rect(100,112,2,18,'#6a5238');rect(218,112,2,18,'#6a5238');rect(110,100,12,8,'#2f6f8f');rect(140,102,18,6,'#e8e0c8');rect(170,98,14,10,'#2a2e36');lit(()=>{rect(172,100,10,5,Math.floor(T*2)%2?'#60c0ff':'#4090d0');});
 rect(160,40,1,22,'#6a6e76');if(Math.floor(T*3)%3===0)lit(()=>px(160,39,'#ff4040'));rect(161,42,10,6,'#f2c230');
 /* camioneta y conos */rect(252,112,56,20,'#e8ebee');rect(262,102,28,12,'#e8ebee');rect(266,104,20,7,'#7fa8c8');rect(252,120,56,3,'#c8412f');ellipse(264,134,5,5,'#2a2e36');ellipse(296,134,5,5,'#2a2e36');lit(()=>{if(Math.floor(T*4)%2)rect(270,100,6,2,'#ff5040');else rect(278,100,6,2,'#4080ff');});
 for(const x of [40,58,76])rect(x,128,6,6,'#f08a24'),rect(x+1,126,4,2,'#f08a24'),rect(x,130,6,1,'#ffffff');rect(30,118,22,12,'#2f6f8f');rect(30,118,22,2,'#5a8faf');}
function rio(T,st,cam){cielo(96,T,cam);cordillera(cam,92);ridge(cam*.4,112,x=>100+fbm(x*.02)*10,'#6f8a58');agua(112,140,T,'#5a8aa8',1.6,cam,'#e8f4ff');
 for(let k=0;k<9;k++){const x=((k*41+cam*.8)%340)-10,y=128+(k*7)%10;ellipse(x,y,6,3,'#8a8478');ellipse(x-1,y-1,4,2,'#a8a294');rect(x-6,y+2,12,1,'#ffffff',.35);}
 rect(0,140,W,40,'#a89a72');for(let j=142;j<180;j+=5)rect(0,j,W,1,'#b4a67e');for(let k=0;k<30;k++){const x=(k*37)%W,y=144+(k*13)%34;ellipse(x,y,2,1,'#8a7c5a');}
 /* estación de muestreo: trípode, banderín, cooler y frascos */line(268,104,262,140,'#6a6e76');line(268,104,276,140,'#6a6e76');line(268,104,269,140,'#6a6e76');rect(264,100,8,6,'#2a2e36');lit(()=>{if(Math.floor(T*2)%2)px(268,99,'#60ff80');});
 rect(286,132,24,14,'#2f6f8f');rect(286,132,24,3,'#e8eef2');for(let i=0;i<4;i++){rect(240+i*7,138,4,8,'#e8f0f4');rect(240+i*7,136,4,2,['#c8412f','#2f6f8f','#3f8a4f','#f2c230'][i]);}
 rect(40,96,1,46,'#d8d0b8');const fl=Math.sin(T*3);rect(41,96,10,5,'#f08a24');rect(41+10,97+Math.round(fl),2,3,'#f08a24');}
function muelle(T,st,cam){cielo(92,T,cam);agua(92,140,T,'#3f7fa8',1.2,cam,'#ffffff');ridge(cam*.2,92,x=>84+fbm(x*.015+3)*8,'#7a8aa0');
 for(let k=0;k<3;k++){const x=((k*120+40-cam*.5)%380)-30,b=Math.round(Math.sin(T*1.5+k)*1.2);rect(x,112+b,34,7,['#c8412f','#2f6f8f','#3f8a4f'][k]);rect(x+4,108+b,14,5,'#e8eef2');rect(x+18,96+b,1,12,'#6a6e76');rect(x-2,119+b,38,1,'#ffffff',.3);}
 /* muelle de tablas en primer plano */rect(0,136,W,44,'#8a6a46');for(let x=0;x<W;x+=10)rect(x,136,1,44,'#6a4e32');for(let j=140;j<180;j+=11)rect(0,j,W,1,'#76583a');for(const x of [20,120,220,300]){rect(x,124,7,16,'#5a4028');rect(x,122,7,3,'#6a4e32');}
 rect(60,126,26,10,'#a87a4a');rect(60,126,26,2,'#c8945a');rect(92,128,20,8,'#2f6f8f');for(let i=0;i<5;i++)line(240+i*4,126,250+i*3,136,'#d8c8a0');
 VX.pelicano(196,104,T,2,false);VX.gaviota(((T*12)%360)-20,30,T,1,'#ffffff');}
function labamb(T,st,cam){interior(.3,true);rect(0,0,W,124,'#e4eaec');rect(0,0,W,8,'#3f8a6a');rect(0,118,W,6,'#c8d4d8');piso(124,'#b8c4c8','#a8b4b8',24);
 /* campana de extracción */rect(20,22,90,74,'#c8d0d4');rect(26,30,78,48,'#2a3440');lit(()=>{rect(28,32,74,44,'#b8d4de');glow(65,50,34,'#c8f0ff',.04);});rect(24,78,82,4,'#8a96a0');for(let i=0;i<5;i++){rect(36+i*13,58,6,16,'#e8f4f8');rect(36+i*13,66,6,8,['#e0c040','#80c0e0','#c06080','#60b080','#e0a040'][i]);}
 const b=(T*1.5)%1;px(42,60-b*10,'#ffffff');px(56,62-((b+.4)%1)*10,'#ffffff');
 /* estantes con frascos de muestras */for(let s=0;s<3;s++){rect(130,26+s*24,100,2,'#8a96a0');for(let i=0;i<9;i++){const c=['#c8a060','#8ab0c8','#a8c890','#d89070'][(i+s)%4];rect(134+i*11,14+s*24,7,12,'#e8f0f2');rect(134+i*11,20+s*24,7,6,c);rect(135+i*11,12+s*24,5,2,'#3a4250');}}
 /* equipo de análisis con luces */rect(244,62,60,34,'#d8dde2');rect(250,68,26,14,'#1a2230');lit(()=>{for(let i=0;i<10;i++){const h=3+Math.round((Math.sin(T*2+i)+1)*4);rect(252+i*2,80-h,1,h,'#60e0a0');}for(let i=0;i<3;i++)if((Math.floor(T*3)+i)%3===0)px(284+i*6,72,'#ff6040');else px(284+i*6,72,'#40ff80');});
 rect(10,96,300,22,'#e8eef0');rect(10,96,300,3,'#c8d0d4');}
function consulta2(T,st,cam){interior(.35,true);rect(0,0,W,124,'#cfe6e2');for(let x=0;x<W;x+=20)rect(x,0,1,124,'#c2dcd8');rect(0,0,W,8,'#3f8a8a');rect(0,104,W,20,'#bcd4d0');piso(124,'#d8dcd6','#c8ccc6',18);
 /* ventana con persiana */ventana(222,18,70,52,T,cam,null);for(let j=20;j<68;j+=4)rect(222,j,70,2,'#e8ece8',.85);
 /* afiche de anatomía felina */rect(24,18,46,58,'#f4f0e6');ellipse(46,52,14,8,'#e0a070');ellipse(58,44,6,6,'#e0a070');rect(53,36,3,4,'#e0a070');rect(60,36,3,4,'#e0a070');ellipse(44,52,5,3,'#c84a4a');ellipse(38,52,4,3,'#d8c070');for(let j=64;j<74;j+=3)rect(30,j,34,1,'#a0a8b0');
 /* mesa de acero, balanza y lámpara articulada */rect(120,100,96,6,'#c8d0d8');rect(120,100,96,1,'#ffffff');rect(126,106,4,24,'#8a96a0');rect(206,106,4,24,'#8a96a0');rect(84,112,24,6,'#2a2e36');rect(86,108,20,4,'#e8eef2');lit(()=>{rect(92,113,12,4,'#60e0a0');});
 line(250,0,250,30,'#6a6e76');line(250,30,196,62,'#6a6e76');ellipse(194,64,7,3,'#e8eef2');lit(()=>glow(190,74,30,'#fff8e0',.12));
 rect(80,44,30,50,'#e8eef2');rect(82,46,26,22,'#c8e0ea');for(let i=0;i<4;i++)rect(84+i*6,52,4,12,['#e05050','#5090e0','#f0c040','#60b060'][i]);rect(82,70,26,22,'#dfe7ea');}
function imagenes(T,st,cam){interior(.18,true);rect(0,0,W,124,'#3a4250');rect(0,0,W,8,'#2a3240');rect(0,118,W,6,'#2e3644');piso(124,'#4a5260','#404856',22);
 /* negatoscopio con radiografía de tórax felino */rect(22,18,84,60,'#8a96a0');lit(()=>{rect(26,22,76,52,'#e8f4ff');rect(30,26,68,44,'#1a2230');for(let i=0;i<6;i++)rect(40,30+i*6,48,2,'#c8d8e4');rect(62,28,4,40,'#d8e4ec');ellipse(70,50,9,11,'#8aa0b4');glow(64,48,40,'#cfe8ff',.10);});
 /* ecógrafo con cono que se mueve */rect(214,46,64,52,'#d8dde2');rect(220,52,52,34,'#0c1018');lit(()=>{for(let j=0;j<30;j++){const w=Math.round(j*.8);for(let i=-w;i<=w;i++){const v=hash(i*31+j*17+Math.floor(T*8))*.5+.25+(Math.abs(j-16)<3&&Math.abs(i-Math.round(Math.sin(T*3)*4))<4?.4:0);if(v>.45)px(246+i,55+j,v>.75?'#e8f0f4':'#7a8a96');}}rect(230,86,8,2,'#60e0a0');});
 rect(222,98,48,4,'#a8b0b8');rect(246,102,4,24,'#8a96a0');line(276,70,292,96,'#2a2e36');rect(290,94,6,8,'#e8eef2');
 /* mesa acolchada en V */rect(110,104,96,10,'#2f6f8f');rect(112,100,92,4,'#3f8faf');rect(124,114,4,14,'#8a96a0');rect(190,114,4,14,'#8a96a0');lit(()=>glow(160,20,50,'#a0c0ff',.06));}
function farmacia(T,st,cam){interior(.34,true);rect(0,0,W,124,'#eef0ea');rect(0,0,W,10,'#3f8a5a');
 /* letrero de cruz verde que parpadea suave */const on=.7+.3*Math.sin(T*3);lit(()=>{rect(150,14,20,6,'#40c060');rect(157,7,6,20,'#40c060');glow(160,17,26,'#60ff90',.12*on);});
 /* estantes con cajas de colores */for(let s=0;s<4;s++){rect(20,30+s*20,120,2,'#b8a888');rect(180,30+s*20,120,2,'#b8a888');for(let i=0;i<10;i++){const c=['#e05050','#5090e0','#f0c040','#60b060','#c070c0','#e09040'][(i*7+s*3)%6];rect(22+i*12,20+s*20,9,10,c);rect(22+i*12,22+s*20,9,2,'#ffffff',.6);rect(182+i*12,20+s*20,9,10,c);}}
 /* refrigerador de vacunas */rect(272,32,36,78,'#c8d0d8');lit(()=>{rect(276,36,28,60,'#9fd0f0');glow(290,66,30,'#a0e0ff',.08);});for(let j=44;j<94;j+=12)rect(276,j,28,1,'#e8f4ff');
 /* mesón con computador */rect(0,104,W,20,'#a8865a');rect(0,104,W,3,'#c8a070');rect(90,90,24,14,'#2a2e36');lit(()=>rect(92,92,20,10,'#bfe0ff'));rect(130,98,30,6,'#e8e0c8');rect(200,96,10,8,'#e8eef2');rect(200,94,10,2,'#c8412f');piso(124,'#d8d2c4','#c8c2b4',20);}
function casa2(T,st,cam){interior(.4,true);rect(0,0,W,124,'#f0e2c8');for(let x=0;x<W;x+=12)for(let y=40;y<96;y+=12)rect(x,y,12,12,(x/12+y/12)%2?'#e8f0f4':'#dce8ee');rect(0,96,W,28,'#c8a070');
 /* muebles altos, cocina y refrigerador */rect(10,10,150,28,'#a8785a');for(let x=12;x<158;x+=37){rect(x,12,34,24,'#b8886a');rect(x+28,22,2,4,'#e8e0c8');}rect(176,20,40,76,'#e8eef2');rect(176,54,40,1,'#c8d0d8');rect(210,30,2,18,'#a8b0b8');rect(210,60,2,20,'#a8b0b8');
 rect(60,72,40,24,'#d8dde2');for(const x of [68,88])ellipse(x,72,6,2,'#2a2e36');lit(()=>{if(N()>.3||true){const f=Math.sin(T*9)>0;ellipse(68,71,4,1,f?'#4080ff':'#60a0ff');}});const s=(T*.6)%1;px(68,66-s*12,'#ffffff',(1-s)*.6);px(70,64-((s+.5)%1)*12,'#ffffff',(1-((s+.5)%1))*.6);
 /* ventana con plantas */ventana(234,26,64,46,T,cam,null);for(const x of [240,262,284]){rect(x-4,64,9,8,'#a85a3a');ellipse(x,60,5,4,'#4a8a4a');}
 /* mesa, sillas y plato del gato */piso(124,'#a87a52','#966a46',16);rect(120,114,80,6,'#8a5a3a');rect(124,120,4,22,'#6a4028');rect(192,120,4,22,'#6a4028');rect(108,100,8,40,'#7a4a30');rect(204,100,8,40,'#7a4a30');ellipse(250,146,8,2,'#c8412f');ellipse(250,145,6,1,'#a86a3a');}
Object.assign(FONDOS,{concejo,videollamada,carpa,rio,muelle,labamb,consulta2,imagenes,farmacia,casa2});

/* ---- personajes y escenas animadas (cine) ---- */
const {persona,vida,globo,pelicano,gaviota,pato,vaca,gato}=VX;
let TU={piel:'#e0b08a',pelo:'#5a3b26',ropa:'#2f6f8f',peinado:'corto',extra:['credencial']};
function conv(p){if(!p)return null;let pe=p.peinado||'corto',so=p.sombrero||null;if(['gorro','jockey','casco','paja','quirurgico'].includes(pe)){so=pe;pe='corto';}if(pe==='coletas'||pe==='trenza')pe='coleta';
 return {piel:p.piel||'#e0b08a',pelo:p.pelo||'#3a2a1f',ropa:p.ropa||'#2f6f8f',pantalon:p.pantalon,zapato:p.zapato,peinado:pe,sombrero:so,gorro:p.gorro,delantal:p.delantal,ojo:p.ojo,manga:p.manga,abajo:p.abajo,guantes:p.guantes,extra:(p.extra||[]).slice(),nino:p.edad==='nino',viejo:p.edad==='viejo'};}
function P(k){if(k&&typeof k==='object')return conv(k);if(k==='tu')return conv(TU);const r=typeof RETRATOS!=='undefined'&&RETRATOS.PJ&&RETRATOS.PJ[k];return r?conv(r):null;}
function quien(k,x,y,s){const p=P(k);return p?persona(p,x,y,s||{}):null;}
const GENTE=[{piel:'#d9a47e',pelo:'#3a2a1f',ropa:'#7a4fa0',peinado:'largo'},{piel:'#b8805a',pelo:'#222',ropa:'#2f7d4f',peinado:'jockey',gorro:'#c8412f'},{piel:'#e4b894',pelo:'#a2622e',ropa:'#d6452f',peinado:'mono',extra:['delantal'],delantal:'#f4efe6'},
 {piel:'#c98d68',pelo:'#2a1c14',ropa:'#2d5f9a',peinado:'corto'},{piel:'#8d5a3b',pelo:'#1f1a17',ropa:'#e57a1e',peinado:'rizos'},{piel:'#f1c9a5',pelo:'#5a3b26',ropa:'#3f7a4f',peinado:'coleta'},{piel:'#c08a62',pelo:'#cfc8bd',ropa:'#c7563a',peinado:'calvo',edad:'viejo'},{piel:'#d8a07a',pelo:'#3a2418',ropa:'#5a5f6e',peinado:'bob'}];
const mix3=(a,b,k)=>({a,b,k});
const EV=(T,a,b)=>T<a?0:T>b?1:(T-a)/(b-a);
/* cartel de muestra (caja de muestras, hielera) */
function hielera(x,y,T){rect(x,y,22,12,'#1d2a36');rect(x+1,y+1,20,10,'#e9eef2');rect(x+1,y+1,20,3,'#2f6f8f');rect(x+8,y+6,6,2,'#9aa6b2');}
function botella(x,y,col){rect(x,y,4,8,'#e9eef2');rect(x,y,4,1,col||'#2b3550');rect(x+1,y+4,2,3,'#cfe6f2');}
function cartel(x,y,w,h,c1,c2){rect(x+w/2-1,y+h,2,16,'#6a4a30');rect(x-1,y-1,w+2,h+2,'#14101a');rect(x,y,w,h,'#f4f1ea');rect(x,y,w,3,c1||'#c8412f');for(let k=0;k<Math.floor((h-5)/3);k++)rect(x+3,y+6+k*3,w-6-((k*5)%10),1,c2||'#5b6a80');}
function flash(x,y,T,s){if(((Math.floor(T*8)+s*5)%11)===0)lit(()=>{rect(x-3,y-3,7,7,'#ffffff');glow(x,y,14,'#fff7c2',.6);});}
function espalda(x,y,c,hair){ellipse(x,y-14,5,5,hair);rect(x-7,y-9,14,10,c);rect(x-7,y-9,14,1,sh(c,1.2));rect(x-8,y-9,1,10,'#14101a');rect(x+7,y-9,1,10,'#14101a');}
/* ===== escenas ===== */
const CINE={};
CINE.protesta={modo:T=>T<8?'dia':T<9?mix3('dia','atardecer',T-8):T<10?mix3('atardecer','noche',T-9):T<14?'noche':'dia',fn:T=>{const night=T>=9&&T<14,day2=T>=14;
 cielo(108,T,0);cordillera(0,104);
 [[6,40],[46,52],[248,46],[286,36]].forEach(([a,h],q)=>{rect(a,116-h,30,h,'#4c5470');ventanas(a+3,120-h,4,Math.floor(h/7),7,7,3,3,q*9);});
 rect(103,16,116,104,'#3c5f80');rect(103,16,116,3,'#9cc6e4');for(let y=22;y<116;y+=8)for(let x=107;x<216;x+=10){const on=hash(x*3+y)>.8;if(N()>.3)lit(()=>rect(x,y,7,5,on?'#f2d98a':'#2e4a66'));else rect(x,y,7,5,((x+y+Math.floor(T*2))%7)?'#5f8fb5':'#bfe3f7');}
 rect(150,96,24,24,'#2b3550');rect(153,99,7,21,'#9cc6e4');rect(163,99,7,21,'#9cc6e4');
 rect(0,120,W,60,'#6b6f7e');rect(0,120,W,3,'#8a8f9e');for(let i=0;i<W;i+=30)rect(i,155,16,2,'#c9c9c9');
 if(!day2){const n=Math.min(27,Math.floor(T*9));const ord=[];for(let q=0;q<n;q++)ord.push(q);ord.sort((a,b)=>(a%3)-(b%3));
  if(T>4.5){rect(116,106,88,16,'#14101a');rect(117,107,86,14,'#f4efe6');rect(118,109,84,1,'#4fb7e8');rect(118,118,84,1,'#4fb7e8');rect(116,122,2,10,'#7a5634');rect(202,122,2,10,'#7a5634');}
  ord.forEach(q=>{const row=q%3,col=Math.floor(q/3);const gx=16+col*34+row*10,gy=140+row*12;const arr=Math.max(0,1-(T*9-q)/8);const x=Math.round(gx-arr*100);const jump=T>4&&((Math.floor(T*8)+q*3)%8<2)?2:0;
   const h=persona(conv(GENTE[q%GENTE.length]),x,gy-jump,{walk:arr>0?Math.floor(T*8+q)%4:null,blink:(T+q)%3.7<.12,brazoD:T>4&&q%4===0?'arriba':'abajo',brazoI:T>4&&q%3===0?'arriba':'abajo'});
   if(T>4&&q%3===0&&h.L){const sx=h.L[0]-6,sy=h.L[1]-12;rect(h.L[0]-1,sy+8,1,10,'#7a5634');rect(sx-1,sy-1,14,10,'#14101a');rect(sx,sy,12,8,q%2?'#f4efe6':'#ffd166');rect(sx+2,sy+3,8,2,q%2?'#2f6f8f':'#c8412f');}});
  if(T>9){const bx=248,by=146;rect(bx,by,36,10,'#14101a');rect(bx+1,by+1,34,8,'#5a4a3a');const fl=Math.floor(T*8)%2;lit(()=>{rect(bx+10,by-6+fl,5,7,'#e8573f');rect(bx+16,by-8-fl,5,9,'#f2a03a');rect(bx+14,by-4,3,4,'#ffd166');glow(bx+16,by-2,30,'#ff8a3a',.5);});humo(bx+16,by-10,T,10,'#8a8f9e',10,60,10);}
  if(T>10.5){const vx=Math.max(268,Math.round(268+(12-T)*70));rect(vx-1,150,50,22,'#14101a');rect(vx,151,48,18,'#3f6f4f');rect(vx,165,48,3,'#2b4a36');rect(vx+2,154,10,6,'#9cc6e4');rect(vx+16,155,24,4,'#e9eef2');ellipse(vx+10,170,4,4,'#111');ellipse(vx+38,170,4,4,'#111');const b=Math.floor(T*6)%2;lit(()=>{rect(vx+14,147,6,3,b?'#2f6fe8':'#e8573f');rect(vx+24,147,6,3,b?'#e8573f':'#2f6fe8');glow(vx+20,148,24,b?'#2f6fe8':'#e8573f',.45);});}}
 else{for(let x=6;x<314;x+=4)rect(x,120,2,16,'#9aa3ad');rect(6,120,308,2,'#c3cad2');rect(6,128,308,2,'#c3cad2');rect(6,135,308,2,'#c3cad2');auto(T,158,40,'#c8a02a',600);const wx=((T*14)%380)-30;persona(conv(GENTE[7]),wx,150,{walk:Math.floor(T*7)%4});}}};
CINE.ceo={modo:T=>T<11?'dia':mix3('dia','atardecer',(T-11)/1.5),fn:T=>{cielo(108,T,0);cordillera(0,104);rect(0,106,W,74,'#7f8a73');rect(0,124,W,24,'#5c6170');for(let i=0;i<W;i+=24)rect(i,135,14,2,'#e9e9e9');
 rect(200,74,120,36,'#c9ced6');rect(200,74,120,5,'#8a93a3');for(let x=206;x<316;x+=12)rect(x,84,8,16,N()>.3?'#f2d98a':'#5f8fb5');
 const land=Math.min(1,T/5);const ax=Math.round(-90+land*200),ay=Math.round(28+land*86);const px2=ax+Math.round(T>5?Math.min(50,(T-5)*16):0);
 const pl=(a,b)=>{rect(a-1,b-1,74,15,'#14101a');rect(a,b,72,13,'#eef1f4');rect(a,b+9,72,4,'#c9ced6');ellipse(a+71,b+6,4,6,'#eef1f4');rect(a+2,b-10,12,11,'#2d5f9a');rect(a+24,b+9,26,5,'#aeb6c2');for(let k=0;k<11;k++)rect(a+16+k*5,b+4,3,3,'#5f8fb5');rect(a+64,b+4,5,3,'#2b3550');if(N()>.3)lit(()=>{px(a+72,b+7,'#ffffff');glow(a+74,b+7,10,'#fff6c8',.4);});};
 pl(px2,ay);if(T<5)humo(px2,ay+8,T,4,'#d8dce2',-20,4,4);
 if(T>8){const sx=px2+50,sy=ay+12;for(let k=0;k<6;k++)rect(sx+k*3,sy+k*3,5,1,'#8a93a3');line(sx+1,sy,sx+17,sy+18,'#6b7380');
  const d=Math.min(1,(T-8.5)/2.5),d2=T>11?Math.min(1,(T-11)/1.5):0;const fx=Math.round(sx+3+d*14+d2*16),fy=Math.round(sy-9+d*16);if(T>8.5){rect(fx-1,fy-1,7,19,'#14101a');rect(fx,fy,5,4,'#4a3a2e');rect(fx,fy+4,5,9,'#1f2433');rect(fx,fy+13,2,4,'#1f2433');rect(fx+3,fy+13,2,4,'#1f2433');}}
 if(T>9.5){for(let q=0;q<5;q++){const gx=252+q*14;persona(conv(GENTE[(q+2)%8]),gx,150,{blink:(T+q)%3<.1,brazoI:'frente'});rect(gx-12,134,7,5,'#222');px(gx-10,136,'#5f8fb5');flash(gx-10,135,T,q);}
  if(T>12)globo(226,118,T);}}};
CINE.mesa=null;/* se arma en crear() con la gente de cada juego */
function mesaFn(gente){return {modo:()=>'dia',fn:T=>{interior(.3,true);rect(0,0,W,120,'#c9b99a');rect(0,0,W,6,'#a8977a');for(let x=0;x<W;x+=40)rect(x,6,1,100,'#bba98a');
 ventana(252,16,58,42,T,0,cordV);rect(22,13,212,68,'#14101a');rect(24,15,208,64,'#f4f6f7');rect(24,77,208,3,'#9aa3ad');
 [[32,20,'#ffd166'],[100,20,'#9be3a3'],[168,20,'#a9cfff'],[65,50,'#ffb3c1'],[133,50,'#d9c8ff']].forEach(([a,b,c],i)=>{if(T>3+i*2){rect(a-1,b-1,55,22,'#b8bec6');rect(a,b,53,20,c);rect(a,b,53,2,sh(c,.85));}});
 piso(106,'#8a6f55','#7d6449',26);const habla=Math.floor(T/1.6)%gente.length;let hp=null;
 gente.forEach((k,i)=>{const x=34+i*42;const v=vida(T,i*1.7,i===habla);const h=quien(k,x,133,{...v,talk:i===habla&&v.talk});if(i===habla&&h)hp=[x,h.top];});
 rect(12,122,296,6,'#14101a');rect(13,123,294,4,'#6b4a30');rect(13,123,294,1,'#8a6440');rect(15,128,290,16,'#5a3e28');rect(20,144,6,24,'#3d2a1b');rect(294,144,6,24,'#3d2a1b');
 gente.forEach((k,i)=>{const x=34+i*42;rect(x-6,121,10,3,'#f4f4f2');if(i%2)rect(x+6,119,5,5,'#e9eef2');});if(hp)globo(hp[0]-8,hp[1]-1,T);}};}
CINE.aviso={modo:()=>'noche',fn:T=>{interior(.2,true);rect(0,0,W,108,'#1d2440');for(let x=0;x<W;x+=40)rect(x,0,1,104,'#232b4a');
 ventana(30,16,86,52,T,0,(x,y,w,h)=>{for(let i=x;i<x+w;i++){const yy=Math.round(y+h*.5+n1(i/8)*h*.3);rect(i,yy,1,y+h-yy,'#2b3557');}});
 piso(106,'#3a3f55','#343850',30);const v=vida(T,1,T>3);const h=quien('tu',156,124,{...v,brazoD:T<3?'oreja':'frente',brazoI:'frente'});
 rect(100,110,150,8,'#14101a');rect(101,111,148,6,'#6b4a30');rect(106,118,5,34,'#4a3220');rect(240,118,5,34,'#4a3220');
 rect(176,80,44,30,'#14101a');lit(()=>{rect(178,82,40,24,'#0f1a2a');const al=Math.floor(T*3)%2;rect(181,85,34,5,al?'#e8573f':'#7a2a20');for(let k=0;k<3;k++)rect(181,93+k*4,14+((Math.floor(T*8)+k*3)%20),1,'#7fd1ff');glow(198,94,34,'#7fd1ff',.25);});rect(194,110,8,4,'#2b3550');
 const ring=T<3&&Math.floor(T*8)%2;rect(120+(ring?1:0),104,16,6,'#2b3550');rect(121+(ring?1:0),103,14,1,'#3d4a6a');
 if(T<3){globo(118,96,T);lit(()=>{rect(127,85,3,5,'#e8573f');rect(127,91,3,2,'#e8573f');});}
 lit(()=>{rect(240,96,4,14,'#2a2a2a');rect(234,92,14,5,'#e9d8b0');glow(240,100,40,'#ffcf7a',.35);});}};
CINE.terreno={modo:()=>'dia',fn:T=>{const cam=Math.sin(T*.07)*14;cielo(100,T,cam);cordillera(cam,100);rect(0,104,W,76,'#9aa26a');for(let j=106;j<140;j+=4)rect(0,j,W,1,'#a8af78');
 for(let k=0;k<14;k++){const xx=hash(k+120)*W,yy=110+hash(k+121)*30;ellipse(xx,yy,3,1.5,'#6f7d4f');}
 agua(156,172,T,'#9d6a3a',-2.2,cam,'#f4e2c2');rect(0,155,W,1,'#6e5838');rect(0,172,W,8,'#7f7a48');pasto(180,T,1,'#5f6a34',50);
 const tec={piel:'#c78a62',pelo:'#222222',ropa:'#2d5f9a',peinado:'jockey',gorro:'#2d5f9a',extra:['chaleco']},tec2={piel:'#e4b894',pelo:'#a2622e',ropa:'#3f7a4f',peinado:'mono',extra:['chaleco']};
 const v=vida(T,1,T<6);quien('tu',66,150,{...v,brazoD:v.talk?'gesto':'abajo'});
 const dip=Math.sin(T*1.3)>0;const h=quien(tec,142,152,{...vida(T,2),pose:'agachado',brazoD:'frente'});if(h&&h.R){botella(h.R[0]-1,h.R[1]+(dip?4:0));if(dip)for(let s=0;s<3;s++)px(h.R[0]-2+s*2,h.R[1]+13+((Math.floor(T*8)+s)%2),'#f1e6d0');}
 quien(tec2,200,150,{...vida(T,3),nod:Math.floor(T*2)%2===1,brazoD:'frente',brazoI:'frente'});rect(193,134,6,8,'#20262e');
 hielera(232,140,T);for(let k=0;k<4;k++){const on=(Math.floor(T*8)+k*3)%12<6;lit(()=>rect(236+k*4,137,2,3,on?'#7fffb0':'#3a6a4a'));}aves(T,2,30,'#e9eef2');polvo(T,24,'#f3e6c4',100,170);}};
CINE.mina={modo:()=>'dia',fn:T=>{cielo(60,T,0);for(let k=0;k<7;k++){const y=34+k*12;rect(0,y,W,12,['#8a7a66','#94836d','#9d8c75','#8a7a66','#7d6e5c','#706252','#68594a'][k]);rect(0,y,W,1,'#b3a38c');rect(0,y+11,W,1,'#5d574f');}
 humo(120,40,T,6,'#c9b79a',30,20,8);const tk=(T*10)%300;rect(tk-30,54,14,5,'#e8b62a');rect(tk-20,51,4,3,'#e8b62a');
 rect(0,118,W,62,'#7d6e5c');for(let k=0;k<20;k++)px(hash(k)*W,124+hash(k+1)*50,'#6a5d4c');rect(250,66,50,22,'#c9ced6');rect(250,66,50,3,'#8a93a3');rect(260,74,7,7,'#5f8fb5');rect(277,74,7,7,'#5f8fb5');
 const trk=(a,b)=>{rect(a-1,b-1,44,20,'#14101a');rect(a,b,42,12,'#f2b33a');rect(a+28,b-6,14,7,'#f2b33a');rect(a+31,b-4,7,4,'#9cc6e4');ellipse(a+8,b+15,5,5,'#111');ellipse(a+33,b+15,5,5,'#111');};trk(20,112);
 const ins={piel:'#b47b56',pelo:'#2a1d16',ropa:'#e57a1e',peinado:'casco',extra:['chaleco']},ger={piel:'#e4b894',pelo:'#3a2418',ropa:'#1f2433',peinado:'casco',extra:['blazer']};
 quien({...TU,peinado:'casco'},140,150,{...vida(T,1,T<8)});const hi=quien(ins,172,150,{...vida(T,2),brazoD:'frente'});quien(ger,206,150,{...vida(T,3),flip:true});
 if(hi)globo(164,hi.top-1,T);cartel(66,124,26,16,'#d64a3a');polvo(T,30,'#e0cfa8',60,170);}};
CINE.prensa={modo:()=>'dia',fn:T=>{interior(.3,true);rect(0,0,W,110,'#24345a');for(let x=0;x<W;x+=26)for(let y=0;y<110;y+=26)rect(x+((y/26)%2)*13,y,13,13,'#2b3d68');
 const v=vida(T,1,true);quien('tu',160,112,{...v,brazoD:v.talk?'gesto':'abajo'});rect(130,102,60,40,'#14101a');rect(131,103,58,38,'#6b4a30');rect(131,103,58,3,'#8a6440');rect(150,114,20,10,'#e9eef2');
 for(let k=0;k<5;k++){rect(140+k*10,94,1,10,'#2a2a33');rect(138+k*10,90,5,5,['#d64a3a','#2f6f8f','#f2d23a','#3f7a4f','#e9e9e9'][k]);}
 piso(142,'#5a4a3a','#4e4032',30);
 for(let q=0;q<8;q++){const x=18+q*40,y=166+(q%2)*10;const p=GENTE[q%8];espalda(x,y,p.ropa,p.pelo);if(q%3!==1){rect(x+6,y-24,12,8,'#222');rect(x+10,y-22,4,4,'#5f8fb5');flash(x+12,y-22,T,q);}else{rect(x+10,y-34,1,18,'#2a2a33');rect(x+8,y-37,5,4,'#333');}}}};
CINE.costaMapocho={modo:()=>'dia',fn:T=>{costa(T,null,0,{botes:[[216,104,'#c8412f',0]]});
 const pl=Math.min(1,T/6);for(let y=100;y<132;y++){const w=Math.floor((118+34*pl)-Math.abs(y-116)*5);for(let i=0;i<w;i++){if(((i+y+Math.floor(T*8))%5)===0&&i>w-24)continue;px(i,y,i<w-24?'#8a7a3a':'#6f8a5a',.85);}}
 cartel(268,112,30,12,'#6b4a30','#e9eef2');const pes={piel:'#b47b56',pelo:'#2a1d16',ropa:'#e5a21e',peinado:'jockey',gorro:'#d64a3a',extra:['chaleco']},mue={piel:'#e4b894',pelo:'#5a3b26',ropa:'#3f7a4f',peinado:'mono',extra:['chaleco']};
 const v=vida(T,1,T<6);quien('tu',56,162,{...v});quien(pes,100,162,{...vida(T,2),flip:true});const bend=Math.floor(T)%2;const h=quien(mue,152,164,{...vida(T,3),pose:bend?'agachado':'parado',brazoD:'frente'});if(h&&h.R)botella(h.R[0]-1,h.R[1]);hielera(186,152,T);}};
CINE.playa={modo:()=>'dia',fn:T=>{costa(T,null,0,{tipo:'playa'});lobo(192,140,T,0,T>4);pelicanoPie(258,138,T,3,true);pelicanoPie(130,144,T,7,T>8);
 const tec={piel:'#c78a62',pelo:'#222222',ropa:'#e9eef2',peinado:'gorro',gorro:'#e9eef2',extra:['chaleco']};const v=vida(T,1,T<6);quien({...TU,ropa:'#e9eef2'},50,164,{...v});quien(tec,92,164,{...vida(T,2),nod:Math.floor(T*2)%2===1});hielera(110,152,T);botella(100,150,'#c49aff');}};
CINE.humedal={modo:()=>'dia',fn:T=>{laguna(T,null,0,{agua:'#6a7a5a'});cisne(80,132,T,0,true);cisne(190,140,T,9,T>6);cisne(140,146,T,4,false);
 const gp={piel:'#b8805a',pelo:'#3a2a1f',ropa:'#5f7a3a',peinado:'jockey',gorro:'#5f7a3a',extra:['chaleco']};quien('tu',30,170,{...vida(T,1,T<6)});quien(gp,60,170,{...vida(T,2)});}};
function pelicanoPie(x,y,T,seed,enfermo,flip){const B='#6f7884',L='#d4d6da',Y='#e9e2c8',O='#d9952f';
 const f=grd(22,22,(set,box)=>{if(!enfermo){const bob=Math.sin(T*1.5+seed)>.6?1:0;box(8,15,5,13,B);box(9,14,7,12,L);box(16,19,8,8,'#4a4a4a');box(16,19,11,11,'#4a4a4a');box(20,20,7,9,'#4a4a4a');box(20,20,10,12,'#4a4a4a');box(2+bob,8,12,13,Y);box(1+bob,3+bob,12,15,Y);set(2+bob,14,'#222');box(2+bob,2+bob,16,21,O);box(3+bob,5+bob,16,19,'#b8763a');box(8,10,3,4,B);}
  else{const k=Math.sin(T*5+seed)>.85?1:0;box(13,18,3,13,B);box(14,17,5,12,L);box(16,18,13,15,Y);box(17+k,19,15,17,Y);set(18+k,16,'#222');box(19+k,19+k,17,21,O);box(18,18,2,3,'#4a4a4a');}});pon(f,x,y,flip);}
CINE.arica={modo:()=>'dia',fn:T0=>{const T=Math.min(T0,24);costa(T0,null,0,{botes:[[116,103,'#c8412f',0],[166,107,'#2d5f9a',2]]});
 for(let i=0;i<W;i++){let y=i<90?46+Math.round(n1(i/9)*3):i<150?46+(i-90)*1.0+Math.round(n1(i/5)*3):999;if(y<104){rect(i,y,1,104-y,'#a0703e');px(i,y,'#c4925a');if(i%17<2)rect(i,y+6,1,Math.max(0,98-y),'#8a5e32');}}
 rect(70,30,1,17,'#d8d8d8');const fl=Math.floor(T0*5)%3;rect(71,30,8,3,'#ffffff');rect(71,33,8,3,'#d52b1e');rect(71,30,3,3,'#0039a6');px(79,31+fl%2,'#ffffff');
 const land=[[197,143],[233,150],[267,140],[160,153],[293,153],[217,160],[250,163],[180,163],[280,167]];
 for(let k=0;k<9;k++){const ft=T-k*.35;if(ft<0)continue;const [tx,ty]=land[k];
  if(ft<6){const sx=353+(k%3)*16,sy=16+(k%4)*8;const f=Math.min(1,ft/6),e=f*f;pelicano(Math.round(sx+(tx-sx)*f)-10,Math.round(sy+(ty-20-sy)*e),T0,k*3,true);continue;}
  const die=k<5?8.5+k*1.1:99;pelicanoPie(tx-11,ty-20,T0,k,T>=die,true);}
 if(T>=6)for(let k=0;k<4;k++){const gx=((T0*24+k*100)%430)-60;pelicano(gx,22+k*8,T0,k,false);}
 quien('art',104,162,{...vida(T0,1,T>9&&T<13),flip:true});
 if(T>12.5){const wx=T<15?Math.round(333-(T-12.5)*46):217;const suit={piel:'#d9a47e',pelo:'#2b2320',ropa:'#f4f6f7',peinado:'corto',extra:['traje']};const down=T>15.5&&T<18;
  quien(suit,wx,164,{...vida(T0,4),walk:T<15?Math.floor(T0*7)%4:null,pose:down?'agachado':'parado',flip:true});if(T>15.5){rect(wx-26,150,14,12,'#f2d64b');rect(wx-25,151,12,10,'#e8c43a');rect(wx-23,154,8,2,'#c8412f');cartel(wx+16,128,10,8,'#c8412f');}}
 const k=T-15;if(k>=0){lit(()=>{rect(243,7,70,93,'#10141e');rect(245,9,66,89,'#1d2a3c');for(let y=10;y<97;y++){const xx=276+Math.round(Math.sin(y/11)*3)+(y>50?3:0);rect(245,y,xx-245,1,'#2f5f86');rect(xx,y,311-xx,1,'#c9b58a');}
  [[20,0],[40,1.2],[60,2.4],[90,2.4]].forEach(p=>{if(k>=p[1]){const on=(Math.floor(T0*4)%2)===0||k-p[1]>1.5;rect(272,p[0]-2,6,5,on?'#ff5a4a':'#8f2a1f');if(on)glow(275,p[0],8,'#ff5a4a',.4);}});if(k>.3)for(let y=13;y<13+Math.min(77,Math.floor(k*23));y+=4)rect(281,y,2,3,'#ff8a7a');});}}};
const AMB=w=>(typeof DATOS!=='undefined'&&DATOS.ambiente?DATOS.ambiente[Math.max(1,Math.min(20,w))-1]:[w,20,0,50,400,10,4]);
const semDe=st=>{if(st&&typeof st.node==='string'&&st.node[0]==='_')return +st.node.slice(1);if(!st||typeof NODES==='undefined')return 1;const n=NODES.find(x=>x.id===st.node);return n&&n.sem?n.sem:1;};
function lagunaSem(T,w,st){const A=AMB(w),lvl=A[3];const eco=st&&st.ind?st.ind.eco:A[3]>40?60:A[3]>25?45:30;const wc=eco<40?'#6f7a4a':eco<55?'#55849a':'#4f8fb8';
 laguna(T,st,0,{cx:197,cy:150,rx:Math.round(36+84*lvl/57.5),ry:Math.round(7+13*lvl/57.5),agua:wc,orilla:'#8a7650',suelo:'#a7a467'});
 rect(293,117,27,6,'#9aa3ad');rect(297,110,6,13,'#6b7380');
 const rx=36+84*lvl/57.5,ry=7+13*lvl/57.5;const nA=Math.min(9,Math.round(A[4]/75)),nM=Math.min(8,Math.round(A[5]/5));
 for(let k=0;k<nA;k++){const x0=197-rx+16+((k*53)%Math.max(16,2*rx-40)),y0=150-ry+2+((k*7)%Math.max(2,2*ry-10));if(k%2)pato(x0,y0,T,k*4,'nada');else tagua(x0,y0,T,k*3,false);}
 for(let k=0;k<nM;k++){const side=k%2?1:-1;const x0=197+side*(rx+8+((k*11)%22)),y0=144+((k*7)%18);if(x0>6&&x0<290){if(k%3)patoV(x0,y0,T,k,true);else tagua(x0,y0,T,k,true);}}return A;}
CINE.laguna20={modo:()=>'dia',fn:T0=>{const T=Math.min(T0,22);const w=Math.max(1,Math.min(20,1+Math.floor(T)));const A=lagunaSem(T0,w,{node:'_'+w,ind:{eco:A0(w),ani:70}});
 if(A[2]>0)lit(()=>{for(let k=0;k<A[2];k++){ellipse(18+k*18,16,6,6,'#ffcf4a');glow(18+k*18,16,10,'#ffe28a',.4);}});
 lit(()=>{rect(197,7,120,66,'#10141e');rect(203,66,108,1,'#9aa3ad');for(let k=1;k<=w;k++){const a=AMB(k);const xx=Math.round(203+(k-1)*5.3);const h=Math.round(a[3]*.92);rect(xx,66-h,3,h,'#4fb7e8');rect(xx,66-Math.round(a[5]*1.3)-1,3,2,'#ff8a7a');}});
 let acc=0;for(let k=1;k<=w;k++)acc+=AMB(k)[5];const nd=Math.min(40,Math.round(acc/11));for(let k=0;k<nd;k++){const x=10+((k*37)%180),y=168+((k*7)%8);rect(x,y,5,2,'#e9e4dc');px(x+5,y,'#e0b03a');}}};
const A0=w=>{const a=AMB(w);return a[3]>40?60:a[3]>25?45:30;};
CINE.soplo={modo:()=>'dia',fn:T=>{consulta(T,null,0);const fase=T<6?0:T<12?1:2;
 rect(96,40,40,28,'#2a3440');lit(()=>{rect(98,42,36,22,'#0d1a22');for(let i=0;i<36;i++){const ph=(i+Math.floor(T*16))%36;const y=(ph===8||ph===26?-7:ph===9||ph===27?5:0)+(fase>0&&ph===16?-4:0);px(98+i,54+y,'#5fd38a');}glow(116,52,22,'#3fd38a',.18);});
 const lucas={pelo:'#8d929c',raya:'#5c616b',panza:'#d9d4cc',ojo:'#c9d65a'};gato(lucas,196,126,T,'sentado',false);
 if(fase>0)lit(()=>{for(let k=0;k<3;k++){const r=((T*8+k*4)%12)*1.6;px(206+r,112-r/2,'#c49aff');px(206+r,118+r/2,'#c49aff');px(206+r+1,112-r/2,'#c49aff',.5);}});
 if(fase===2){const p=Math.floor(T*4)%2;rect(212,48,66,18,'#ffffff');rect(215,53,60,2,p?'#c8412f':'#e8573f');rect(215,58,42,1,'#9aa0aa');rect(215,61,50,1,'#9aa0aa');}
 quien('tu',100,166,{...vida(T,1),nod:Math.floor(T/1.2)%2===1});quien('sof',266,166,{...vida(T,2),flip:true});}};
CINE.bebe={modo:()=>'atardecer',fn:T=>{casa(T,null,0);const fase=T<6?0:T<12?1:2;
 rect(172,156,16,5,'#3f6fa0');rect(173,155,14,1,'#8fc8f0');const r=Math.floor(T*6)%3;ellipse(180,155,2+r,1,'#ffffff',.4);
 for(let k=0;k<3;k++){const y=((T*8+k*5)%14)*1.4;lit(()=>px(186+k*3,140+y,'#a8d4f0'));}
 const mora={pelo:'#d8873a',raya:'#a85a24',panza:'#f4e2c8',ojo:'#7ac84a'};gato(mora,164,162,T,fase===2?'flaco':'bebe',false);
 rect(246,146,34,10,'#d8c7a0');rect(246,146,34,2,'#b8a780');if(fase>0){rect(252,149,8,4,'#a8946a');rect(266,150,6,3,'#a8946a');}
 if(fase===2){rect(30,96,40,20,'#ffffff');rect(33,100,34,2,'#c8412f');rect(33,106,24,1,'#9aa0aa');}
 quien('rau',236,168,{...vida(T,2),flip:true});}};
CINE.rescate={modo:()=>'noche',fn:T=>{const fase=T<6?0:T<12?1:2;cielo(50,T,0);interior(.6,false);rect(0,50,W,100,'#3a4458');for(let x=0;x<W;x+=20)rect(x,50,1,100,'#34405a');
 rect(16,66,100,84,'#8a7a66');rect(22,72,88,10,'#c8412f');rect(32,75,66,3,'#ffffff');rect(28,90,30,40,'#e9e4da');rect(30,92,26,3,'#2f6f8f');rect(66,92,34,30,'#f2d06a');
 rect(0,150,W,30,'#5a5a5e');for(let i=0;i<W;i+=26)rect(i,150,1,30,'#4a4a4e');
 const lx=150;rect(lx,40,3,110,'#2a2e36');rect(lx-8,38,14,3,'#2a2e36');lit(()=>{rect(lx-8,41,10,3,'#fff2c0');glow(lx-3,46,46,'#ffd98a',.4);});
 rect(200,117,44,33,'#a8865a');rect(200,117,44,3,'#8a6a42');rect(250,127,34,23,'#b8966a');rect(250,127,34,3,'#98764a');
 const ram={pelo:'#6a6a6a',raya:'#3a3a3a',panza:'#b8b0a8',ojo:'#e8d040'};
 if(fase<2){const d=Math.max(0,40-T*8)*1.67;gato(ram,160+d,152,T,d>0?'flaco':'sentado',true);}else gato(ram,167,152,T,'echado',true);
 if(fase>0){const h=quien('cam',233,152,{...vida(T,2),flip:true,pose:fase===2?'agachado':'parado',brazoD:fase===2?'frente':'abajo'});}
 lluvia(T,70,14,'#b8c8e0',.3,140);}};
CINE.brote={modo:T=>T<12?'noche':'atardecer',fn:T=>{casa(T,null,0);const fase=T<6?0:T<12?1:2;
 const calle={pelo:'#5a5a5e',raya:'#3a3a3e',panza:'#8a8a8e',ojo:'#e8d040'},nube={pelo:'#e8e4dc',raya:'#c8c0b4',panza:'#f6f2ea',ojo:'#7ab8e0'},tito={pelo:'#d8873a',raya:'#a85a24',panza:'#f4e2c8',ojo:'#7ac84a'},greta={pelo:'#8d929c',raya:'#5c616b',panza:'#d9d4cc',ojo:'#c9d65a'};
 rect(150,158,14,4,'#3f6fa0');rect(151,157,12,1,'#8fc8f0');
 if(fase===0){const d=Math.min(T*14,90);gato(calle,250-d,T<2?86:162,T,'flaco',false);gato(nube,110,162,T,'sentado',true);}
 else{gato(nube,150,162,T,fase===2?'echado':'sentado',true);if(Math.floor(T*3)%4===0)lit(()=>{px(176,150,'#ffffff');px(178,149,'#ffffff');px(180,151,'#ffffff');});}
 if(fase>0){gato(tito,70,162,T,'sentado',false);if(fase===2&&Math.floor(T*3)%5===1)lit(()=>{px(92,150,'#ffffff');px(94,149,'#ffffff');});}
 if(fase===2){gato(greta,200,162,T,'sentado',true);quien('val',280,168,{...vida(T,2),flip:true});}}};
CINE.crecida={modo:T=>T<10?'dia':'dia',fn:T=>{const llueve=T<10;const t=VX.tod;
 if(llueve){lit(()=>vgrad(0,104,['#3a4250','#4f5866','#6a7280','#8a8f96']));for(let k=0;k<8;k++){const cx=((hash(k)*480+T*(5+k%3*3))%480+480)%480-80;lit(()=>VX.ellipse(cx,10+hash(k+2)*40,44,9,'#4a5260',.8));}}else cielo(104,T,0);
 cordillera(0,100);rect(0,104,W,76,'#7f9d5a');for(let j=106;j<126;j+=4)rect(0,j,W,1,'#8cab64');
 const sube=Math.min(1,T/9),baja=T>12?Math.min(1,(T-12)/5):0;const an=Math.round(10+sube*34-baja*24);
 for(let i=0;i<W;i++){const y=128+Math.round(Math.sin((i+T*8)/26)*5);const c=i>183?mix('#5d8aa0','#7a5a36',Math.min(1,T/7)):mix('#5d8aa0','#6f7f6a',sube);rect(i,y-Math.floor(an/2),1,an,c);if(((i+Math.floor(T*20))%9)===0)px(i,y-Math.floor(an/2)+2+(i%Math.max(1,an-3)),sh(c,1.3));}
 rect(203,73,83,32,'#d8d2c4');rect(201,68,87,6,'#8a8f96');for(let i=209;i<282;i+=12)rect(i,82,7,4,'#6a7a8a');rect(217,107,50,10,'#6b4a20');
 if(T>5&&T<12)for(let k=0;k<6;k++){const d=((T*8+k*4)%20)*1.6;rect(220+k*7,117+d/2,3,3,'#6b4a20');}
 for(let j=0;j<14;j++){const w=Math.round(22*Math.sqrt(1-(j/14)**2));rect(33-w,114-j,w*2,1,j%3?'#7a6a5a':'#6a5a4a');}for(let m=0;m<10;m++)rect(14+hash(m)*36,104+hash(m+3)*8,3,2,['#d64a3a','#e9e4dc','#2f6f8f','#e0b03a','#3f7a4f'][m%5]);
 if(T>6)for(let k=0;k<5;k++){const d=((T*16+k*50)%266);rect(300-d,124+((k*5)%8),5,3,['#d64a3a','#e9e4dc','#2f6f8f','#e0b03a','#7a7a7a'][k]);}
 if(llueve){lluvia(T,160,40,'#cfe0ea',.55,220);if((T%5.7)<.1)VX.rect(0,0,W,H,'#e8eeff',.16);}
 if(T>=13){ellipse(33,160,24,4,'#5d8aa0');ellipse(150,166,20,4,'#5d8aa0');rata(90,154,T,0);rata(230,160,T,4);}
 if(T>=15){persona(conv({piel:'#c98d68',pelo:'#2a1c14',ropa:'#3f7a4f',peinado:'corto',edad:'nino'}),43,166,{...vida(T,1),nod:Math.floor(T*2)%2===1});persona(conv({piel:'#e0b08a',pelo:'#5a3b26',ropa:'#c7563a',peinado:'largo',edad:'nino'}),67,168,{walk:Math.floor(T*7)%4});}
 pasto(180,T,1,'#4e6a32',50);}};
CINE.floracion={modo:()=>'dia',fn:T=>{const e=Math.max(25,70-T*2.2);costa(T,null,0,{tipo:'playa',mar:mix('#2f6c8a','#4a5a4a',(70-e)/45),botes:[[233,103,'#c8412f',0]]});
 const fr=Math.min(1,T/14);for(let y=97;y<138;y+=2)for(let i=0;i<W;i+=3){const lim=W-fr*W*(1-(y-97)/66);if(i>lim&&((i*5+y*3+Math.floor(T*8))%4)<2)rect(i,y,3,2,((i+y)%3)?'#b4432e':'#c8603e',.85);}
 const np=Math.min(9,Math.floor(Math.max(0,T-6)*.8));for(let k=0;k<np;k++)pezV(33+k*30,150+((k*7)%10)*1.6,true);
 [[100,0],[160,5],[200,2]].forEach(([a,g],q)=>{const nod=(Math.floor(T*1.2)+q)%2===1;persona(conv(GENTE[g]),a,164,{...vida(T,q),pose:nod?'agachado':'parado',brazoD:'frente'});canasto(a+12,154);});
 almejas(118,166);almejas(184,170);
 lit(()=>{rect(283,10,14,50,'#14101a');rect(285,12,10,46,'#e9eef2');const th=Math.min(42,13+Math.floor(T*2));rect(287,56-th,6,th,'#d64a3a');ellipse(290,60,5,5,'#d64a3a');});
 if(T>=15)lobo(240,146,T,0,true);}};

/* ---- mapas v2: misma geografía y mismos puntos (MP) que la versión anterior, a 320x180 ---- */
const K=5/3,S=v=>Math.round(v*K);
function textura(c1,c2,dens){rect(0,0,W,H,c1);for(let y=0;y<H;y+=3)for(let x=(y%6);x<W;x+=6)if(hash(x*7+y*13)<(dens||.5))px(x,y,c2);}
function marca(a,b,vis,T,i,dorada){const x=S(a),y=S(b);if(vis||dorada){const p=(Math.sin(T*3+i)+1)/2;lit(()=>glow(x,y,7+p*3,'#ffd166',.35));}rect(x-4,y-4,9,9,'#14101a');rect(x-3,y-3,7,7,vis||dorada?'#ffd166':'#ffffff');rect(x-3,y-3,7,1,vis||dorada?'#fff0b8':'#ffffff');rect(x-3,y+3,7,1,vis||dorada?'#d8a83a':'#c9cfd8');}
function muestra(a,b,T){const x=S(a)+6,y=S(b)-14+(Math.floor(T*4)%2);rect(x-1,y-1,6,11,'#14101a');rect(x,y,4,9,'#e9eef2');rect(x,y+4,4,5,'#c49aff');rect(x,y,4,1,'#2b3550');}
function casita(x,y,c,tc){rect(x-1,y-1,9,8,'#14101a');rect(x,y+2,7,5,c||'#e9e4dc');rect(x,y,7,2,tc||'#8a3a2a');px(x+3,y+4,'#5a4a3a');}
function arbolito(x,y){ellipse(x,y,3,3,'#3e6e3a');px(x-1,y-1,'#5a9a4a');}
const visto=(st,nodo)=>{if(typeof NODES==='undefined')return false;const idx=NODES.findIndex(n=>n.id===st.node);return NODES.findIndex(n=>n.id===nodo)<=idx;};
const lugarVisto=(st,i)=>typeof MAPA!=='undefined'&&MAPA.lugares&&MAPA.lugares[i]?visto(st,MAPA.lugares[i][1]):false;
const MAPAS={};
/* Anglo American: el agua desde la mina Los Bronces hasta El Monte */
MAPAS.mapocho=(MP)=>{const pts=[];for(let k=0;k<MP.length-1;k++){const [a,b]=MP[k],[c,d]=MP[k+1];const n=Math.max(Math.abs(c-a),Math.abs(d-b))*2;for(let i=0;i<n;i++)pts.push([S(a+(c-a)*i/n),S(b+(d-b)*i/n)]);}pts.push([S(MP[MP.length-1][0]),S(MP[MP.length-1][1])]);
 return (T,st,mide,tort)=>{const e=st.ind.eco,rc=e>=60?'#4fb7e8':e>=40?'#b9963f':'#c0582c';textura('#8fa865','#82995a',.6);
 for(let x=S(58);x<W;x++){const X=x/K;const h=S((X-58)*.6+Math.sin(X/5)*3);rect(x,0,1,h,'#8a7a66');rect(x,h,1,2,'#6f6252');const h2=S((X-92)*.42+Math.sin(X/4)*2);if(h2>0){rect(x,0,1,h2,'#a08f78');px(x,h2,'#8a7a66');}const h3=S((X-125)*.3+Math.sin(X/3)*2);if(h3>0){rect(x,0,1,h3,'#b3a38c');}if((x+Math.floor(h))%9===0)rect(x,h-6,1,6,'#7d6e5c');}
 [[120,3],[133,7],[142,2],[176,22],[186,16],[184,30],[110,8]].forEach(([a,b])=>{ellipse(S(a)+5,S(b)+2,6,2,'#f2f4f6');rect(S(a)+2,S(b),6,1,'#ffffff');});
 for(let r=14;r>0;r-=3)ellipse(S(176),S(8)+2,r*1.3,r*.6,r%2?'#6b5b4d':'#7d6b5a');rect(S(172),S(6),12,4,'#4d4036');const tk=(T*8)%30;rect(S(160)+tk*.5,S(5)+3,4,2,'#e8b62a');
 rect(S(150),S(4),22,10,'#a08f7c');rect(S(150),S(4),22,2,'#b3a28d');rect(S(158),S(10),10,5,'#c7c2b8');rect(S(159),S(8),3,3,'#5b6a80');rect(S(160),S(14),14,3,'#3d4550');
 lit(()=>{rect(S(128),0,16,5,'#e9eef2');});for(let y=5;y<S(45);y++){const xx=Math.round(S(130)-(y-5)*.26);rect(xx,y,3,1,'#5aa6d6');if(((y+Math.floor(T*8)))%9===0)px(xx+1,y,'#bfe3f7');}
 for(let i=0;i<40;i++){const bx=S(58)+((i*23)%80),by=S(76)+((i*11)%36),h=4+(i%4)*3;rect(bx,by-h,6,h,'#6d7385');rect(bx,by-h,2,h,'#5a5f70');rect(bx,by-h,6,1,'#8a90a2');if((i+Math.floor(T))%5===0)lit(()=>px(bx+3,by-h+2,'#f2d98a'));}
 for(let i=0;i<10;i++){const fx=S(4+(i%5)*10),fy=S(86+Math.floor(i/5)*10);rect(fx,fy,13,11,i%2?'#6f9a3e':'#a5b34e');for(let k=1;k<11;k+=2)rect(fx,fy+k,13,1,i%2?'#5f8833':'#95a245');}
 const fl=st.flags||[];const canal=!fl.includes('bocatomas')||fl.includes('riego_ya')||fl.includes('reabrir')||fl.includes('reapertura_tramos');rect(S(46),S(84),2,S(14),canal?rc:'#7d6a50');rect(S(14),S(97),S(33),2,canal?rc:'#7d6a50');if(!canal){rect(S(45),S(83)-1,5,4,'#14101a');rect(S(46),S(83),3,2,'#d64a3a');}
 const lo=sh(rc,.72),hi=sh(rc,1.35);pts.forEach(([a,b])=>{rect(a-2,b-2,5,5,lo);rect(a-1,b-2,3,3,rc);});for(let k=0;k<12;k++){const i=Math.floor(((T*16+k*pts.length/12)%pts.length));const [a,b]=pts[i];rect(a,b-1,2,1,hi);}
 if(tort){rect(S(70),S(6),24,12,'#b9b39a');rect(S(71),S(7),22,10,'#cfc9b0');for(let x=S(84);x<S(150);x+=6)rect(x,S(8),3,1,'#d6cfb6');}
 MP.forEach(([a,b],i)=>marca(a,b,false,T,i,i===0));if(mide)[3,5,7].forEach(i=>muestra(MP[i][0],MP[i][1],T));
 if(e<45){const k=Math.floor(T*8)%Math.max(1,pts.length-180);const p=pts[Math.min(pts.length-1,180+k)];rect(p[0],p[1]-3,4,2,'#e7e4dc');}};};
/* Influenza aviar: la costa de Chile y el avance del virus */
MAPAS.h5n1=(MP)=>(T,st,mide)=>{const e=st.ind.eco,oc=e>=55?'#2f6f9f':e>=35?'#3d6f8a':'#4b6a78';const costaY=x=>Math.round(60+x*.12+Math.sin(x/9)*1.5);const cY=i=>S(costaY(i/K));
 const LUG=['n0','n3','n19','n5','n11','n10','n13','n13'];const FR={n0:14,n1:20,n2:34,n3:44,n4:150,n5:150,n6:150,n7:150,n8:150,n9:150,n10:160,n11:160,n12:160,n13:192};
 const idx=(typeof NODES!=='undefined')?NODES.findIndex(n=>n.id===st.node):0;const fr=(typeof NODES!=='undefined')?Math.max(...NODES.slice(0,idx+1).map(n=>FR[n.id]||(idx>=13?192:14))):14;
 rect(0,0,W,H,oc);for(let y=0;y<H;y+=4)for(let i=0;i<W;i+=14){const o=((i+T*16+y*3)%28);if(o<6)rect(i+o,y,5,1,sh(oc,1.25));}
 for(let i=0;i<W;i++){const cy=cY(i),X=i/K;const land=X<40?'#c9b18a':X<70?'#b8b07a':X<120?'#8fae54':X<150?'#5f8f4a':'#7f9a6a';rect(i,0,1,cy,land);if(hash(i)<.3)px(i,Math.floor(hash(i+1)*cy),sh(land,.9));rect(i,cy,1,2,'#efe0b6');
  const and=S(10+Math.abs(Math.sin(X/6))*6);rect(i,0,1,and,'#8a7a66');px(i,and,'#6f6252');if(Math.abs(Math.sin(X/6))>.85)rect(i,0,1,5,'#f2f4f6');}
 for(let i=0;i<Math.min(S(fr),W);i++){const cy=cY(i);if(((i+Math.floor(T*8))%3)!==0)rect(i,cy-3,1,3,'#d64a3a');}
 for(let k=0;k<14;k++){const X=6+k*13;if(X>190)break;const i=S(X),cy=cY(i);const muerto=X<fr&&(e<50?k%2===0:e<65?k%4===0:false);
  if(k%2){rect(i,cy+5,6,3,muerto?'#bdb8ae':'#7d5a3a');if(!muerto)px(i+5,cy+4,'#7d5a3a');}else{const fy=cy+9+(Math.floor(T*2+k)%2);rect(i,fy,6,2,muerto?'#bdb8ae':'#e9e4dc');if(!muerto)px(i+6,fy,'#e0b03a');}}
 MP.forEach(([a,b],i)=>marca(a,b,visto(st,LUG[i]),T,i));if(mide)[0,1,5].forEach(i=>muestra(MP[i][0],MP[i][1],T));};
/* AHXN-25: la laguna, los predios y el radio de 10 km */
MAPAS.ahxn25=(MP)=>(T,st,mide)=>{const LX=92,LY=52,ESC=4.9,XF=1.6;const AMBf=w=>(typeof DATOS!=='undefined'&&DATOS.ambiente?DATOS.ambiente[Math.max(1,Math.min(20,w))-1]:[w,20,0,50,400,10,4]);const w=semDe(st),A=AMBf(w),lvl=A[3];const e=st.ind.eco;
 textura('#b9b07a','#a9a06a',.55);[[6,6,30,18,'#9fae5a'],[150,8,36,20,'#a8b860'],[8,80,34,22,'#98a855'],[146,78,40,24,'#9fae5a'],[40,4,26,12,'#b0b868']].forEach(([a,b,c,d,col])=>{rect(S(a),S(b),S(c),S(d),col);for(let i=S(a);i<S(a+c);i+=4)rect(i,S(b),1,S(d),sh(col,.9));});
 for(let k=0;k<300;k++){const an=k/300*Math.PI*2;if(k%3)continue;px(S(LX+Math.cos(an)*10*ESC*XF),S(LY+Math.sin(an)*10*ESC),'#7a6f4a');}
 for(let i=S(LX);i<W;i++){const y=S(LY+2)+Math.round(Math.sin(i/15)*3);rect(i,y,1,3,'#6f9fbf');if((i+Math.floor(T*10))%11===0)px(i,y+1,'#bfe0f2');}
 const rx0=S(9),ry0=S(5),rx=Math.max(6,Math.round(rx0*lvl/57.5)),ry=Math.max(4,Math.round(ry0*lvl/57.5));ellipse(S(LX),S(LY),rx0,ry0,'#9a8458');ellipse(S(LX),S(LY),rx0-2,ry0-1,'#8a7650');
 const oc=e>=55?'#4f8fb8':e>=35?'#55849a':'#6f7a4a';ellipse(S(LX),S(LY),rx,ry,oc);for(let k=0;k<6;k++){const o=(T*8+k*7)%24;if(o<4)rect(S(LX)-rx+4+((k*9)%Math.max(2,2*rx-8)),S(LY)-ry+2+((k*3)%Math.max(2,2*ry-4)),4,1,sh(oc,1.3));}
 const nA=Math.min(10,Math.round(A[4]/65));for(let k=0;k<nA;k++){const x0=S(LX)-rx+3+((k*7+Math.floor(T)%3)%Math.max(2,2*rx-6)),y0=S(LY)-ry+2+((k*3)%Math.max(2,2*ry-3));rect(x0,y0,3,2,k%2?'#2a2a30':'#8a6a40');}
 const nM=Math.min(8,Math.round(A[5]/6));for(let k=0;k<nM;k++){const an=k*.8;rect(Math.round(S(LX)+Math.cos(an)*(rx+4)),Math.round(S(LY)+Math.sin(an)*(ry+4)),3,1,'#e9e4dc');}
 const fase=(typeof NODES!=='undefined'?(NODES.find(n=>n.id===st.node)||{fase:1}).fase:1);const P=typeof DATOS!=='undefined'&&DATOS.predios?DATOS.predios:[];const orden=P.map((p,i)=>[p[7],i]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]);const nR=fase<2?0:Math.round(20*Math.max(0,(100-st.ind.ani))/100);
 MP.forEach(([a,b],i)=>{const p=P[i]||[];const rojo=orden.indexOf(i)<nR;const x=S(a),y=S(b);rect(x-5,y-4,11,8,'#14101a');rect(x-4,y-3,9,6,rojo?'#d64a3a':'#e9dcc2');rect(x-4,y-3,9,2,rojo?'#8f2a1f':'#b0472c');if(p[1]==='Mixto')rect(x+5,y-5,3,3,'#f0c94a');if(rojo&&Math.floor(T*2+i)%2)lit(()=>{rect(x-2,y-7,5,1,'#ffd166');glow(x,y,8,'#ff5a4a',.3);});});
 rect(S(170),S(30),20,15,'#14101a');rect(S(170)+1,S(30)+1,18,13,'#eef1f3');rect(S(170)+8,S(30)+3,3,9,'#d64a3a');rect(S(170)+5,S(30)+6,9,3,'#d64a3a');
 if(mide)[[LX-9-4,LY-5-4],[LX+9+2,LY-2]].forEach(([a,b])=>muestra(a,b+4,T));};
/* Alto Nevado: el valle, el estero, el plantel y el vertedero */
MAPAS.alto=(MP)=>(T,st,mide)=>{const e=st.ind.eco;const c=e>=55?'#4f8fb8':e>=38?'#6f7f6a':'#8a6a3a';const esteroY=i=>Math.round(66+Math.sin(i/22)*8+(i<60?(60-i)*0.08:0));
 textura('#8fae54','#7f9d4a',.35);for(let i=0;i<W;i++){const X=i/K;const h=S(12+Math.abs(Math.sin(X/11))*10);rect(i,0,1,h,'#8a7a66');px(i,h,'#6f6252');if(Math.abs(Math.sin(X/11))>.8)rect(i,0,1,6,'#f2f4f6');}
 for(let k=0;k<10;k++){const a=S(10+k*18),b=S(40+((k*13)%14));casita(a,b,k%3?'#e9e4dc':'#c8743a','#6b4a30');}for(let k=0;k<12;k++)arbolito(hash(k+5)*W,S(28)+hash(k+9)*40);
 const desb=e<55?S((55-e)/6):0;for(let i=0;i<W;i++){const y=S(esteroY(i/K));rect(i,y-2-Math.floor(desb/2),1,6+desb,c);if(((i+Math.floor(T*16))%12)===0)rect(i,y,3,1,sh(c,1.3));}
 [[30,82],[60,86],[100,84],[140,88]].forEach(([a,b],q)=>{if(e<60||q<2)ellipse(S(a)+6,S(b)+2,7,2,c);});
 rect(S(142),S(52),30,13,'#14101a');rect(S(142)+1,S(52)+1,28,11,'#c9ccd2');rect(S(142)+1,S(52)+1,28,3,'#3d6f88');rect(S(150),S(62),13,6,'#8a6a3a');
 for(let k=0;k<8;k++)rect(S(168)+((k*7)%22),S(78)+((k*5)%13),4,3,['#d64a3a','#e9e4dc','#2f6f8f','#e0b03a','#7a7a7a','#3f7a4f'][k%6]);
 const nc=Math.max(2,Math.round((100-(st.ind.per==null?60:st.ind.per))/7));for(let k=0;k<nc;k++){const a=S((k*37+11)%180+6),b=S((k*23)%30+58);if(Math.floor(T*2+k)%3)lit(()=>{rect(a,b,3,3,'#d64a3a');});}
 MP.forEach(([a,b],i)=>marca(a,b,lugarVisto(st,i),T,i));if(mide)[0,4,5].forEach(i=>muestra(MP[i][0],MP[i][1],T));};
/* Bahía del Sol: la bahía, la planta y la floración */
MAPAS.bahia=(MP)=>(T,st,mide)=>{const e=st.ind.eco;const oc=e>=55?'#2f6f9f':e>=35?'#3d6f8a':'#4b6a78';const bY=i=>Math.round(52+Math.sin((i-96)/60)*-10+((i>150)?(i-150)*0.5:0));const cY=i=>S(bY(i/K));
 rect(0,0,W,H,oc);for(let y=0;y<H;y+=4)for(let i=0;i<W;i+=14){const o=((i+T*16+y*3)%28);if(o<6)rect(i+o,y,5,1,sh(oc,1.25));}
 for(let i=0;i<W;i++){const cy=cY(i),X=i/K;rect(i,0,1,cy,X<30?'#8fae54':'#9aa06a');rect(i,cy,1,3,'#e8d6a8');if(X>60&&X<110)rect(i,cy-10,1,10,'#b8a27a');const h=S(6+Math.abs(Math.sin(X/9))*7);rect(i,0,1,h,'#6f8a5a');px(i,h,'#5a7448');}
 for(let k=0;k<10;k++)casita(S(34)+k*8,S(24)+((k*3)%6),k%2?'#e9e4dc':'#d8a07a');for(let y=0;y<S(56);y++){const xx=S(18)+Math.round(Math.sin(y/10)*5);rect(xx,y,4,1,e<45?'#7d6a3a':'#4f8fb8');}
 rect(S(104),S(46),28,14,'#14101a');rect(S(104)+1,S(46)+1,26,12,'#c9ccd2');rect(S(104)+1,S(46)+1,26,3,'#3d6f88');rect(S(112),S(54),2,S(8),'#2f3a46');
 const k=Math.max(.15,Math.min(1,(75-e)/45));const r=16+k*40;for(let y=0;y<H;y++)for(let i=0;i<W;i++){if(y<=cY(i)+4)continue;const X=i/K,Y=y/K;const w=Math.sin(X/7+T/1.2)*.12+Math.cos(Y/5-T/1.6)*.12;const dx=(X-110)/(r*1.6),dy=(Y-84)/(r*.6);const d=dx*dx+dy*dy+w;if(d<1&&VX.bay(i,y)<(d<.5?.85:.45))px(i,y,d<.45?'#a8452f':'#8e5a4c');}
 for(let q=0;q<10;q++){const X=40+q*14;if(e<50&&q%2===0){const i=S(X);rect(i,cY(i)+1,5,2,'#bdb8ae');}}
 MP.forEach(([a,b],i)=>marca(a,b,lugarVisto(st,i),T,i));if(mide)[0,3,5].forEach(i=>muestra(MP[i][0],MP[i][1],T));};
/* Farmacología: la ciudad con los lugares del gato */
MAPAS.ciudad=(MP,o)=>(T,st,mide)=>{const e=st.ind.eco;const base=e>=55?'#9cc07a':e>=35?'#b8b27a':'#c49a7a';textura(base,sh(base,.92),.4);
 for(let y=0;y<108;y+=24){rect(0,S(y+10),W,7,'#d9d4c8');for(let i=0;i<W;i+=12)rect(i,S(y+10)+3,6,1,'#f4f1ea');}for(let i=0;i<192;i+=32){rect(S(i+14),0,7,H,'#d9d4c8');}
 for(let k=0;k<24;k++){const a=(k*41)%180+4,b=(k*29)%96+2;if(((a-14)%32)>6&&((b-10)%24)>6){const x=S(a),y=S(b);rect(x-1,y-1,12,10,'#14101a');rect(x,y+2,10,7,['#e9e4dc','#c8743a','#a8c4d8','#e0d0a8'][k%4]);rect(x,y,10,2,['#8a3a2a','#6b4a30','#3d5f88','#7a5a3a'][k%4]);px(x+2,y+4,'#5f8fb5');px(x+6,y+4,'#5f8fb5');}}
 for(let k=0;k<14;k++)arbolito(S((k*53)%188+2),S((k*37)%100+4));
 const fl=st.flags||[];if(o.camino&&fl.includes(o.camino[0])&&!(o.camino[1]&&fl.includes(o.camino[1]))){const [a,b,c,d]=o.ruta;for(let i=0;i<30;i++){const k=i/29,x=S(a+(c-a)*k),y=S(b+(d-b)*k);if(((i+Math.floor(T*8))>>1)%3===0)lit(()=>rect(x,y,3,3,'#d64a3a'));}}
 MP.forEach(([a,b],i)=>marca(a,b,lugarVisto(st,i),T,i));const g=Math.round(Math.sin(T*.8)*8);VX.gato(o.gato,S(34)+g+15,S(88)+12,T,'camina',Math.cos(T*.8)<0);
 if(mide)o.mide.forEach(i=>muestra(MP[i][0],MP[i][1],T));};

function lugar(place,cfg){return {modo:()=>'dia',fn:T=>{(FONDOS[place]||FONDOS.municipio)(T,{flags:[],ind:{ani:70,eco:60}},Math.sin(T*.07)*10);if(cfg.fauna)cfg.fauna(place,T,{flags:[],ind:{ani:70,eco:60}});}};}

/* ---- vida de fondo y ánimo según cómo va el caso (solo arte, no cambia decisiones) ---- */
const INTERIOR=new Set(['consulta','urgencia','hosp','hospital','pabellon','laboratorio','lab','sala','escuela','casa','clinica','radio','cesfam']);
function animo(st){const v=st&&st.ind?Object.values(st.ind).filter(x=>typeof x==='number'&&isFinite(x)):[];return v.length?v.reduce((a,b)=>a+b,0)/v.length:60;}
const ROPAS=[{piel:'#c99a6e',pelo:'#2a1c14',ropa:'#7a5aa8',peinado:'largo',extra:[]},{piel:'#f1c9a5',pelo:'#8a5a34',ropa:'#3b8a6a',peinado:'corto',extra:['barba']},{piel:'#8d5a3b',pelo:'#1f1a17',ropa:'#c8603a',peinado:'mono',extra:[]},{piel:'#e0b08a',pelo:'#cfc8bd',ropa:'#4a6a9a',peinado:'corto',extra:['bigote'],viejo:true}];
const STAFF=[{piel:'#e0b08a',pelo:'#3a2418',ropa:'#3b6fb0',peinado:'coleta',extra:['bata']},{piel:'#a26d48',pelo:'#1f1a17',ropa:'#2f8a7a',peinado:'corto',extra:['bata']}];
const CALLE=new Set(['municipio','clinica','hospital','radio','escuela_ext','feria']);
const AGUA_FONDO=new Set(['humedal','estero','rio','caleta','costa','playa','muelle','laguna','arica']);
function fondoVivo(place,T,dentro,m){const {persona,gato,lit,rect,line,ellipse}=VX;
 if(!dentro){/* paseantes y un perro o gato que cruzan al fondo; con el caso mal, lluvia y cielo gris. Donde hay agua al fondo no cruza nadie, para que nadie camine sobre el agua */
  const agua=AGUA_FONDO.has(place);
  if(!agua)for(let k=0;k<2;k++){const per=26+k*11,ph=((T+k*13)%per)/per;if(ph>.62)continue;const dir=k%2?-1:1;const x=dir>0?-20+ph/.62*360:340-ph/.62*360;persona(ROPAS[(k+Math.floor(T/per))%ROPAS.length],x,138-k*3,{walk:Math.floor(T*7+k)%4,flip:dir<0});}
  if(CALLE.has(place)){/* a veces pasa alguien paseando a su perro por la vereda */const per=34,ph=((T+17)%per)/per;if(ph<.5){const dir=1;const x=dir>0?-30+ph/.5*390:350-ph/.5*390;const y=142;
   persona(ROPAS[(2+Math.floor(T/per))%ROPAS.length],x,y,{walk:Math.floor(T*6)%4,flip:dir<0});const dx=x+dir*22;perro(dx-10,y-14,T,1,false,['#a8743a','#2a2420','#e8e0d0'][Math.floor(T/per)%3]);
   line(x+dir*5,y-14,dx+(dir>0?-4:4),y-9,'#5a3a2a');}}
  if(!agua){const ph=((T+5)%31)/31;if(ph<.4){const x=-30+ph/.4*380;gato({pelo:'#6a5040',raya:'#4a3830',panza:'#d8c8b0',ojo:'#c9d65a'},x,146,T,'camina');}}
  if(m<35){rect(0,0,VX.W,VX.H,'#3a4250',.22);for(let k=0;k<70;k++){const x=((k*53.7+T*40)%(VX.W+30))-15,y=((k*97.3+T*190)%(VX.H+20))-10;line(x,y,x-2,y+5,'#c8d4e4',.45);}}}
 else{/* en interiores pasa alguien del equipo de salud o de la casa; con el caso mal, la luz parpadea */
  if(place!=='casa'&&place!=='sala'){const per=19,ph=(T%per)/per;if(ph<.45){const x=340-ph/.45*380;persona(STAFF[Math.floor(T/per)%2],x,140,{walk:Math.floor(T*7)%4,flip:true});}}
  if(m<35){const f=(Math.sin(T*13)>.85||Math.sin(T*3.1)>.97)?.18:.06;rect(0,0,VX.W,VX.H,'#101420',f);}}
 if(m>72&&!dentro){for(let k=0;k<3;k++){const x=((T*(14+k*3)+k*120)%380)-30;VX.gaviota(x,28+k*9+Math.sin(T+k)*3,T,k,'#ffffff');}}}
/* gestos de reposo: revisar la tablet, hablar por teléfono, cruzarse de brazos; con el caso bien, alguien celebra */
function gesto(T,q,m,dentro){const ph=(T+q*3.7)%10;if(m>72&&q===1&&(T%12)<1.1)return {d:'arriba',i:'arriba'};if(ph<1.6)return q%3===0?{d:'frente'}:q%3===1?{d:'oreja'}:{d:'frente',i:'frente'};return null;}
/* variantes de escenas que se repiten: cada vez que el juego vuelve a la reunión o al terreno, cambia el momento del día y lo que pasa */
const VAR={};
function variar(C,cfg){cfg=cfg||{};const gente=(cfg.mesa||['val','tom','tu']).slice(0,5);const base={sala:C.sala,mesa:C.mesa,terreno:C.terreno};const out={};
 if(base.sala){const S=base.sala;out.sala=cfg.farma?[S,{modo:()=>'noche',fn:T=>{S.fn(T);proyector(T,'#1c2a40');}},{modo:()=>'atardecer',fn:T=>{S.fn(T);proyector(T,'#20343a');tazas(T);}}]:[S,conGente('concejo',gente),conGente('videollamada',gente),{modo:()=>'noche',fn:T=>{S.fn(T);proyector(T,'#1c2a40');}}];out.mesa=out.sala;}
 if(base.terreno){const R=base.terreno;out.terreno=[R,conGente('rio',gente),conGente('carpa',gente),{modo:()=>'atardecer',fn:T=>{R.fn(T);dron(T);}}];}
 return out;}
function proyector(T,bg){const {rect,lit}=VX;rect(128,16,92,52,'#9aa4ae');lit(()=>{rect(130,18,88,48,bg);for(let i=0;i<6;i++){const h=Math.max(2,Math.round((10+((i*37)%28))*Math.min(1,(T-i*.3)/1.5)));rect(136+i*13,60-h,8,h,['#4a90c0','#c08a38','#50a070'][i%3]);}rect(134,60,80,1,'#8a96a4');});}
function tazas(T){const {rect,ellipse}=VX;for(const x of [96,170]){rect(x,118,5,5,'#f0ece4');rect(x+5,119,2,3,'#f0ece4');for(let k=0;k<3;k++){const ph=(T*.5+k/3)%1;VX.px(x+2+Math.sin(T*2+k)*1.5,116-ph*10,'#ffffff',(1-ph)*.6);}}}
function dron(T){const {rect,px}=VX;const x=160+Math.sin(T*.5)*90,y=40+Math.sin(T*1.3)*8;rect(x-6,y,12,3,'#2a2e36');rect(x-8,y-1,4,1,'#5a6070');rect(x+4,y-1,4,1,'#5a6070');if(Math.floor(T*6)%2)px(x,y+3,'#ff4040');}

/* ---- lugares nuevos: cuando un lugar se repite en nodos seguidos, alterna con un lugar dibujado desde cero del mismo tipo ---- */
const ROT_US={municipio:['municipio','concejo'],sala:['sala','videollamada'],predio:['predio','carpa'],estero:['estero','rio'],humedal:['humedal','rio'],caleta:['caleta','muelle'],costa:['costa','muelle'],playa:['playa','muelle'],lab:['lab','labamb'],planta:['planta','labamb']};
const ROT_FA={consulta:['consulta','imagenes','consulta2','farmacia'],casa:['casa','casa2']};
const ROTI={},ROTN={};
function elegirFondo(place,st,cfg){const R=(cfg.farma?ROT_FA:ROT_US)[place];let name=place;if(R){const nodo=st&&st.node;if(ROTN[place]!==nodo){ROTN[place]=nodo;ROTI[place]=ROTI[place]==null?0:ROTI[place]+1;}name=R[ROTI[place]%R.length];}
 if(name===place)return (cfg.fondos&&cfg.fondos[place])||FONDOS[place]||FONDOS.municipio;return FONDOS[name]||FONDOS[place]||FONDOS.municipio;}
function conGente(nombre,gente,modo){return {modo:()=>modo||'dia',fn:T=>{const cam=Math.sin(T*.07)*10;FONDOS[nombre](T,null,cam);const n=gente.length,hab=Math.floor(T/3.5)%n;let bub=null;
 gente.forEach((k,q)=>{const x=n>1?44+q*(232/(n-1)):160;const v=vida(T,q*1.3,q===hab);const h=quien(k,x,152,{...v,talk:q===hab&&v.talk,flip:x>160,brazoD:q===hab&&v.talk&&q%2===0?'gesto':'abajo'});if(q===hab&&h)bub=[x-8,h.top-1];});if(bub)globo(bub[0],bub[1],T);}};}
function crear(viejo,cfg){cfg=cfg||{};const EQ=cfg.equipo||[['tu'],['val'],['tom']];let lastPlace='',lastW='';const C=Object.assign({},CINE,{mesa:mesaFn(cfg.mesa||['val','tom','tu']),sala:mesaFn(cfg.mesa||['val','tom','tu'])},cfg.cine||{});const VV=variar(C,cfg);
 function draw(cv,place,w,st){if(!cv||!cv.getContext)return;const entra=place!==lastPlace,npc=w!==lastW;lastPlace=place;lastW=w;const fondo=elegirFondo(place,st,cfg);
  const m=animo(st),dentro=INTERIOR.has(place);
  VX.tocar(cv,T=>{const cam=Math.sin(T*.07)*10;fondo(T,st,cam);if(cfg.fauna)cfg.fauna(place,T,st);fondoVivo(place,T,dentro,m);
   let bub=null;const enTeam=EQ.some(e=>e[0]===w);
   EQ.forEach(([k],q)=>{const x0=30+q*26;const walk=entra&&T<2.4;const dx=walk?Math.min(0,-80+T*36+q*6):0;const moving=dx<0;const v=vida(T,q*1.3,w===k&&T<4);
    const hablaK=w===k&&!moving&&v.talk;const ges=moving||hablaK?null:gesto(T,q,m,dentro);const h=quien(k,x0+dx,152,{...v,walk:moving?Math.floor(T*8+q)%4:null,talk:hablaK,brazoD:hablaK&&q===0?'gesto':(ges&&ges.d)||'abajo',brazoI:(ges&&ges.i)||undefined,nod:m<35&&!hablaK,serio:m<35});if(w===k&&!moving&&h)bub=[x0-8,h.top-1];});
   if(w&&w!=='narr'&&!enTeam&&P(w)){const enter=npc&&T<1.8;const dx=enter?Math.max(0,80-T*48):0;const v=vida(T,7,T<4);const h=quien(w,232+dx,152,{...v,flip:true,walk:dx>0?Math.floor(T*8)%4:null,talk:dx<=0&&v.talk,serio:m<35,nod:m<35&&!(dx<=0&&v.talk)});if(dx<=0&&h)bub=[224,h.top-1];}
   if(bub)globo(bub[0],bub[1],T);},()=>(cfg.hora&&cfg.hora[place])||'dia',{quieto:6});}
 function cinePx(cv,kind,onT){if(!cv||!cv.getContext)return;const vs=VV[kind];if(vs){VAR[kind]=(VAR[kind]||0);const c=vs[VAR[kind]++%vs.length];VX.tocar(cv,c.fn,c.modo,{onT,quieto:16});return;}const c=C[kind]||(FONDOS[kind]?lugar(kind,cfg):C.protesta);VX.tocar(cv,c.fn,c.modo,{onT,quieto:16});}
 function setTu(pj){if(typeof EDPJ!=='undefined'&&EDPJ.on){TU=EDPJ.toPixel(pj);if(viejo&&viejo.setTu)viejo.setTu(pj);return;}TU={piel:pj.piel,pelo:pj.pelo,ropa:pj.ropa,peinado:pj.peinado==='gorro'?'gorro':pj.peinado,gorro:'#2f6f8f',extra:['credencial']};if(viejo&&viejo.setTu)viejo.setTu(pj);}
 const mapaF=cfg.mapa&&viejo&&viejo.MP?cfg.mapa(viejo.MP):null;
 function mapa(cv,st,mide,tort){if(!mapaF)return viejo&&viejo.mapa?viejo.mapa(cv,st,mide,tort):undefined;VX.tocar(cv,T=>mapaF(T,st,mide,tort),()=>'dia',{quieto:0});}
 return {draw,cinePx,setTu,mapa,MP:viejo&&viejo.MP,v2:true};}
const util={costaF:costa,plantaF:planta,cabra,cisne,garza,tagua,patoV,gallina,cerdo,perro,rata,lobo,pinguino,jote,almejas,canasto,pezV,gatoV,pelicanoPie,marea,lagunaSem,semDe,AMB,quien,vaca,pato,gaviota,pelicano,hielera,botella,cartel,rect,px,ellipse,lit,glow,sh,mix,hash,N};
return {crear,util,FONDOS,CINE,MAPAS};
})();

/* configuración de arte v2 por juego. Se incluye después de px3.js; define ARTE_V2[id] */
const ARTE_V2=(()=>{const U=PX3.util;const {cabra,cisne,garza,tagua,patoV,gallina,cerdo,perro,rata,lobo,pinguino,jote,almejas,canasto,pezV,gatoV,pelicanoPie,quien,vaca,rect,lagunaSem,semDe}=U;
const ani=st=>st&&st.ind?st.ind.ani:70,eco=st=>st&&st.ind?st.ind.eco:60;
const gp=(T,o)=>o;
const aves=(place,T,st)=>{const a=ani(st),e=eco(st),mal=e<50;
 if(place==='caleta'){pelicanoPie(160,128,T,0,true);pelicanoPie(196,136,T,5,mal);pelicanoPie(244,126,T,9,e<40);}
 if(place==='playa'){lobo(152,140,T,0,true);pelicanoPie(244,140,T,3,true);pelicanoPie(112,144,T,7,mal);}
 if(place==='costa'){lobo(166,146,T,0,mal);lobo(226,152,T,7,e<40);pinguino(112,136,T,0,e<45);pinguino(130,140,T,5,false);pinguino(286,142,T,3,mal);}
 if(place==='plantel'){const d=a<50;for(let k=0;k<6;k++)gallina(118+k*16,140,T,k*5,'#f4efe6',d&&k%2===0);for(let k=0;k<4;k++)gallina(240+k*15,138,T,k*7,'#c8743a',d&&k===1);}
 if(place==='traspatio'){const d=a<50;gallina(124,140,T,0,'#c8743a',d);gallina(150,146,T,6,'#f4efe6',false);gallina(178,138,T,3,'#3a2a1f',d&&a<40);patoV(256,148,T,0,e<40);patoV(282,154,T,9,false);}
 if(place==='jardin'){const d=a<50;patoV(116,138,T,0,d);patoV(160,146,T,7,false);patoV(200,140,T,3,d&&a<40);cisne(220,140,T,5,e<40);}
 if(place==='humedal'){const dead=st&&st.ind&&st.ind.eco<55;cisne(96,132,T,0,dead);cisne(196,138,T,9,dead);cisne(146,148,T,4,st&&st.ind&&st.ind.eco<40);garza(250,116,T,st&&st.ind&&st.ind.eco<35);}};
const gatoFarma=(base)=>(place,T,st)=>{const s=st||{flags:[],ind:{ani:70}};const fl=s.flags||[];const muerto=fl.includes('muerte')||fl.includes('eutanasia');if(muerto&&place!=='consulta')return;
 const o=base.color;const a=(s.ind&&s.ind.ani)||70;let modo=base.modo(fl,a);
 if(place==='consulta'||place==='laboratorio')gatoV(o,place==='laboratorio'?120:196,place==='laboratorio'?96:126,T,modo==='cae'?'echado':modo==='camina'?'sano':modo);
 if(place==='casa'){if(base.cuenco){rect(246,156,14,4,'#3f6fa0');rect(247,155,12,1,'#8fc8f0');}if(modo==='sano'){const d=(T*14)%220;gatoV(o,260-d,162,T,'camina',true);}else gatoV(o,170,162,T,modo);}
 if(place==='urgencia'||place==='pabellon')gatoV(o,180,126,T,place==='urgencia'&&base.ateUrg?'cae':'echado');
 if(place==='hosp'){gatoV(o,152,100,T,'echado');}
 if(place==='sala'){rect(250,118,36,22,'#6b6f7a');rect(253,121,30,16,'#3a3f4a');gatoV(o,276,140,T,'echado');}};
const eq3=(a,b)=>[['tu'],[a],[b]];
return {
 mapocho:{mapa:PX3.MAPAS.mapocho,equipo:eq3('val','tom'),mesa:['val','tom','tu','efr',{piel:'#c78a62',pelo:'#222222',ropa:'#3f7a4f',peinado:'corto',extra:['chaleco']},{piel:'#e4b894',pelo:'#a2622e',ropa:'#2d5f9a',peinado:'bob',extra:['credencial']},{piel:'#d8a07a',pelo:'#3a2418',ropa:'#7a4fa0',peinado:'largo',extra:[]}],
  cine:{costa:PX3.CINE.costaMapocho},
  fauna:(place,T,st)=>{const a=ani(st);if(place==='predio'){cabra(110,124,T,11,a<35?'echada':'pie');cabra(170,136,T,0,a<55?'bebe':'pie','#d9c3a0');if(a>=45)cabra(204,132,T,40,'pie');else cabra(204,132,T,5,'enferma');}
   if(place==='lecheria'){vaca(130,120,T,0,'#f4f2ee','#2e2622');vaca(186,126,T,7,'#3b2f2a','#1e1612');}
   if(place==='humedal'){const dead=st&&st.ind&&st.ind.eco<45;cisne(96,132,T,0,dead);cisne(196,140,T,9,dead);garza(250,116,T,st&&st.ind&&st.ind.eco<35&&a<45);}}},
 h5n1:{mapa:PX3.MAPAS.h5n1,equipo:eq3('cam','ign'),mesa:['cam','ign','tu','rut',{piel:'#c78a62',pelo:'#222222',ropa:'#3f7a4f',peinado:'corto',extra:['chaleco']},{piel:'#e4b894',pelo:'#a2622e',ropa:'#2d5f9a',peinado:'bob',extra:['credencial']},{piel:'#d8a07a',pelo:'#3a2418',ropa:'#7a4fa0',peinado:'largo',extra:[]}],fauna:aves},
 ahxn25:{mapa:PX3.MAPAS.ahxn25,equipo:eq3('cam','ign'),mesa:['cam','ign','tu','rem',{piel:'#c78a62',pelo:'#222222',ropa:'#3f7a4f',peinado:'corto',extra:['chaleco']},{piel:'#e4b894',pelo:'#a2622e',ropa:'#2d5f9a',peinado:'bob',extra:['credencial']},{piel:'#d8a07a',pelo:'#3a2418',ropa:'#7a4fa0',peinado:'largo',extra:[]}],
  fondos:{laguna:(T,st,cam)=>lagunaSem(T,semDe(st),st)},
  fauna:(place,T,st)=>{aves(place,T,st);const a=ani(st);if(place==='porcino'){const sick=a<55;for(let k=0;k<3;k++)cerdo(110+k*24,128,T,k*5,sick&&k%2===0);for(let k=0;k<3;k++)cerdo(196+k*24,124,T,k*3+9,false);}}},
 bahia:{mapa:PX3.MAPAS.bahia,equipo:eq3('bel','tom'),mesa:['bel','tom','tu','rut',{piel:'#c78a62',pelo:'#222222',ropa:'#3f7a4f',peinado:'corto',extra:['chaleco']},{piel:'#e4b894',pelo:'#a2622e',ropa:'#2d5f9a',peinado:'bob',extra:['credencial']},{piel:'#d8a07a',pelo:'#3a2418',ropa:'#7a4fa0',peinado:'largo',extra:[]}],
  fondos:{caleta:(T,st,c)=>coste(T,st,c,'caleta'),playa:(T,st,c)=>coste(T,st,c,'playa'),costa:(T,st,c)=>coste(T,st,c,'costa'),planta:(T,st,c)=>PX3.FONDOS.planta(T,st,c,{costa:true,marea:eco(st)})},
  cine:{caleta:{modo:()=>'dia',fn:T=>{coste(T,{ind:{eco:60}},0,'caleta');}},planta:{modo:()=>'dia',fn:T=>PX3.FONDOS.planta(T,null,0,{costa:true,marea:60})}},
  fauna:(place,T,st)=>{const e=eco(st),mal=e<50,a=ani(st);
   if(place==='caleta'){for(let k=0;k<(mal?6:2);k++)pezV(116+k*24,150+((k*7)%8),true);almejas(234,160);canasto(214,152);quien({piel:'#a86f4c',pelo:'#2b2320',ropa:'#e5a21e',peinado:'gorro',gorro:'#c8412f',extra:['barba']},256,152,{nod:Math.floor(T)%2===1});}
   if(place==='playa'){lobo(152,140,T,0,a<55);pelicanoPie(96,140,T,0,true);pelicanoPie(244,142,T,3,mal);for(let k=0;k<(mal?4:1);k++)pezV(50+k*22,164,true);}
   if(place==='costa'){lobo(166,146,T,0,a<55);lobo(230,152,T,7,a<45);}}},
 alto:{mapa:PX3.MAPAS.alto,equipo:eq3('jor','pau'),mesa:['jor','pau','tu','rut',{piel:'#c78a62',pelo:'#222222',ropa:'#3f7a4f',peinado:'corto',extra:['chaleco']},{piel:'#e4b894',pelo:'#a2622e',ropa:'#2d5f9a',peinado:'bob',extra:['credencial']},{piel:'#d8a07a',pelo:'#3a2418',ropa:'#7a4fa0',peinado:'largo',extra:[]}],
  cine:{municipio:{modo:()=>'dia',fn:T=>PX3.FONDOS.municipio(T,null,0)}},
  fauna:(place,T,st)=>{const e=eco(st),mal=e<50,a=ani(st),enf=a<50;
   if(place==='estero'){rata(100,148,T,0);rata(180,154,T,5);rata(((T*24)%360)-20,164,T,3);quien({piel:'#e4b894',pelo:'#a2622e',ropa:'#d6452f',peinado:'mono',extra:['delantal'],delantal:'#f4efe6'},226,150,{nod:Math.floor(T)%2===1});}
   if(place==='predio'){vaca(236,118,T,0,'#f4f2ee','#2e2622');vaca(270,128,T,9,'#3b2f2a','#1e1612');perro(196,140,T,0,enf);perro(160,148,T,5,false);}
   if(place==='planta'){for(let k=0;k<4;k++)cerdo(26+k*24,140+(k%2)*6,T,k*5,enf&&k%2===0);}
   if(place==='vertedero'){for(let k=0;k<(mal?5:2);k++)rata(70+k*36,140+((k*5)%8)*1.6,T,k*4);}}},
 ate:{mapa:MP=>PX3.MAPAS.ciudad(MP,{gato:{pelo:'#8d929c',raya:'#5c616b',panza:'#d9d4cc',ojo:'#c9d65a'},camino:['ate'],ruta:[30,82,120,30],mide:[0,3]}),equipo:[['tu'],['pam'],['val']],mesa:['cam','ign','tu','rut',{piel:'#c78a62',pelo:'#222222',ropa:'#3f7a4f',peinado:'corto',extra:['chaleco']},{piel:'#e4b894',pelo:'#a2622e',ropa:'#2d5f9a',peinado:'bob',extra:['credencial']},{piel:'#d8a07a',pelo:'#3a2418',ropa:'#7a4fa0',peinado:'largo',extra:[]}],
  fauna:gatoFarma({color:{pelo:'#8d929c',raya:'#5c616b',panza:'#d9d4cc',ojo:'#c9d65a'},ateUrg:true,modo:(fl,a)=>(fl.includes('ate')&&!fl.includes('alta'))?'cae':(a<40?'echado':'sano')})},
 erc:{mapa:MP=>PX3.MAPAS.ciudad(MP,{gato:{pelo:'#d8873a',raya:'#a85a24',panza:'#f4e2c8',ojo:'#7ac84a'},camino:['crisis'],ruta:[30,82,150,58],mide:[0,2]}),equipo:[['tu'],['jav'],['car']],mesa:['cam','ign','tu','rut',{piel:'#c78a62',pelo:'#222222',ropa:'#3f7a4f',peinado:'corto',extra:['chaleco']},{piel:'#e4b894',pelo:'#a2622e',ropa:'#2d5f9a',peinado:'bob',extra:['credencial']},{piel:'#d8a07a',pelo:'#3a2418',ropa:'#7a4fa0',peinado:'largo',extra:[]}],
  fauna:gatoFarma({color:{pelo:'#d8873a',raya:'#a85a24',panza:'#f4e2c8',ojo:'#7ac84a'},cuenco:true,modo:(fl,a)=>a<35?'echado':a<55?'flaca':'sano'})},
 vif:{mapa:MP=>PX3.MAPAS.ciudad(MP,{gato:{pelo:'#6a6a6a',raya:'#3a3a3a',panza:'#b8b0a8',ojo:'#e8d040'},camino:['recaida'],ruta:[30,82,150,58],mide:[0,2]}),equipo:[['tu'],['pau'],['fra']],mesa:['cam','ign','tu','rut',{piel:'#c78a62',pelo:'#222222',ropa:'#3f7a4f',peinado:'corto',extra:['chaleco']},{piel:'#e4b894',pelo:'#a2622e',ropa:'#2d5f9a',peinado:'bob',extra:['credencial']},{piel:'#d8a07a',pelo:'#3a2418',ropa:'#7a4fa0',peinado:'largo',extra:[]}],
  fauna:gatoFarma({color:{pelo:'#6a6a6a',raya:'#3a3a3a',panza:'#b8b0a8',ojo:'#e8d040'},cuenco:true,modo:(fl,a)=>a<35?'echado':a<55?'flaca':'sano'})},
 crf:{mapa:MP=>PX3.MAPAS.ciudad(MP,{gato:{pelo:'#e8e4dc',raya:'#b8b0a4',panza:'#f6f2ea',ojo:'#7ab8e0'},camino:['recaida'],ruta:[40,40,150,58],mide:[0,2]}),equipo:[['tu'],['jav'],['ant']],mesa:['val','ant','tu','tom',{piel:'#c78a62',pelo:'#222222',ropa:'#3f7a4f',peinado:'corto',extra:['chaleco']},{piel:'#e4b894',pelo:'#a2622e',ropa:'#2d5f9a',peinado:'bob',extra:['credencial']},{piel:'#d8a07a',pelo:'#3a2418',ropa:'#7a4fa0',peinado:'largo',extra:[]}],
  fauna:(place,T,st)=>{const s=st||{flags:[],ind:{ani:70}};const fl=s.flags||[];const a=(s.ind&&s.ind.ani)||70;
   const tito={pelo:'#d8873a',raya:'#a85a24',panza:'#f4e2c8',ojo:'#7ac84a'},greta={pelo:'#8d929c',raya:'#5c616b',panza:'#d9d4cc',ojo:'#c9d65a'},nube={pelo:'#e8e4dc',raya:'#c8c0b4',panza:'#f6f2ea',ojo:'#7ab8e0'},pim={pelo:'#2a2624',raya:'#1a1614',panza:'#4a4440',ojo:'#e8d040'};
   const muerto=fl.includes('muerte')||fl.includes('eutanasia');const enf=a<50,grave=a<35;
   if(place==='casa'){rect(246,156,14,4,'#3f6fa0');rect(247,155,12,1,'#8fc8f0');
    if(!grave){const d=(T*14)%220;gatoV(pim,260-d,162,T,'camina',true);}else gatoV(pim,210,162,T,'echado');
    gatoV(greta,120,160,T,enf?'echado':'sano');gatoV(tito,64,162,T,grave?'echado':enf?'flaca':'sano');if(!(muerto&&fl.includes('eutanasia')))gatoV(nube,170,150,T,enf?'echado':'sano');}
   if(place==='consulta'||place==='laboratorio')gatoV(tito,place==='laboratorio'?120:196,place==='laboratorio'?96:126,T,grave?'echado':enf?'flaca':'sano');
   if(place==='urgencia'||place==='pabellon')gatoV(greta,180,126,T,'echado');
   if(place==='hosp')gatoV(tito,152,100,T,'echado');
   if(place==='sala'){rect(250,118,36,22,'#6b6f7a');rect(253,121,30,16,'#3a3f4a');gatoV(nube,276,140,T,'echado');}}},
 asma:(()=>{const can={pelo:'#c8803e',raya:'#9a5a28',panza:'#f0dcc0',ojo:'#d8c040'};const {ellipse,lit,px}=U;
  const humo=(x,y,T,n,c,alto)=>{for(let k=0;k<n;k++){const ph=((T*.3+k/n)%1);ellipse(x+Math.sin(T+k)*2+ph*6,y-ph*alto,2+ph*5,1.5+ph*3,c,(1-ph)*.45);}};
  const estufa=(T,x,y)=>{rect(x,y,22,30,'#3a3a40');rect(x+2,y-24,6,24,'#4a4a52');rect(x+3,y+8,16,12,'#1a1a1e');lit(()=>{const f=Math.floor(T*8)%2;rect(x+6,y+12+f,5,6,'#e8573f');rect(x+11,y+11-f,4,7,'#f2a03a');});};
  const base=gatoFarma({color:can,cuenco:true,modo:(fl,a)=>a<35?'echado':a<55?'flaca':'sano'});
  return {mapa:MP=>PX3.MAPAS.ciudad(MP,{gato:can,camino:['recaida'],ruta:[30,82,150,58],mide:[0,2]}),equipo:[['tu'],['fer'],['iso']],
   mesa:['rod','iso','tu','dav',{piel:'#c78a62',pelo:'#222222',ropa:'#3f7a4f',peinado:'corto',extra:['chaleco']},{piel:'#e4b894',pelo:'#a2622e',ropa:'#2d5f9a',peinado:'bob',extra:['credencial']},{piel:'#d8a07a',pelo:'#3a2418',ropa:'#7a4fa0',peinado:'largo',extra:[]}],
   cine:{asma:{modo:()=>'noche',fn:T=>{PX3.FONDOS.casa(T,null,0);const fase=T<6?0:T<12?1:2;estufa(T,28,112);humo(34,84,T,6,'#8a8f9e',30);
    const r=quien('rod',236,168,{...VX.vida(T,2),flip:true});humo(222,132,T,4,'#c8ccd2',18);quien('ben',276,170,{...VX.vida(T,2),flip:true});
    VX.gato(can,150,162,T,fase<2?'sentado':'echado',false);
    if(fase===1&&Math.floor(T*3)%3===0)lit(()=>{px(172,150,'#ffffff');px(174,149,'#ffffff');px(176,151,'#ffffff');});
    if(fase===2&&Math.floor(T*2)%2===0)lit(()=>{px(174,158,'#ffffff');px(176,157,'#ffffff');});}}},
   fauna:(place,T,st)=>{base(place,T,st);const fl=(st&&st.flags)||[];if(place==='casa'){estufa(T,28,112);if(!fl.includes('sin_humo'))humo(34,84,T,6,'#8a8f9e',30);if(!fl.includes('estufa_ok'))humo(40,110,T,3,'#9a9aa0',12);}}};})()};
function coste(T,st,c,tipo){U.costaF(T,st,c,{tipo,marea:eco(st)});}
})();

['ate','erc','vif','crf','asma'].forEach(k=>{if(ARTE_V2[k])ARTE_V2[k].farma=true;});

/* VIBRA · editor de personaje ampliado, común a todos los juegos.
   ON se apaga en la versión publicada (vibra/build.py cambia la marca EDITOR2) hasta que el profesor diga que sí. */
const EDPJ=(()=>{
const ON=/*EDITOR2*/true;
const ROPA=['#2f6f8f','#22345a','#6fa8d6','#3f7a4f','#4fb3a0','#7a4fa0','#7a2a3a','#c7563a','#e08a2a','#e8c547','#e07a9a','#6b6f7a','#2a2a30','#eef0f2'];
const ABAJO=['#2c3a56','#3b5a85','#2a2a30','#6b6f7a','#6b4a30','#c9b48a','#3f7a4f','#7a2a3a','#7a4fa0','#e8c547','#eef0f2'];
const O={
 piel:['#f6d7bf','#f1c9a5','#e0b08a','#c99a6e','#c08a62','#a26d48','#8d5a3b','#5e3a25'],
 ojos:['#20160f','#5a3a22','#8a6a2a','#3f7a4f','#3b6fb0','#7a8792'],
 pelo:['#1f1a17','#3a2418','#5a3b26','#8a5a34','#a2622e','#d6b26a','#cfc8bd','#efe9dd','#3f6fd0','#c75a9a'],
 peinado:[['corto','Corto'],['rapado','Rapado'],['largo','Largo'],['bob','Melena'],['mono','Moño'],['coleta','Cola'],['trenza','Trenza'],['rizos','Rizos'],['calvo','Calvo']],
 barba:[['no','Sin barba'],['barba','Barba'],['bigote','Bigote'],['candado','Candado']],
 lentes:[['no','Sin lentes'],['si','Con lentes']],
 manga:[['corta','Manga corta'],['larga','Manga larga']],
 ropa:ROPA,
 abajo:[['pantalon','Pantalón'],['short','Short']],
 pantalon:ABAJO,
 delantal:[['no','Sin delantal'],['si','Delantal blanco']],
 gorra:[['no','Sin gorra'],['jockey','Jockey'],['gorro','Gorro de lana'],['quirurgico','Gorro quirúrgico'],['paja','Sombrero de paja'],['casco','Casco']],
 gorroC:ROPA,
 guantes:[['no','Sin guantes'],['#5a8fd8','Nitrilo azul'],['#8a6fc8','Nitrilo morado'],['#efe6d2','Látex']],
 esteto:[['no','Sin'],['fonendo','Fonendoscopio'],['campana','Estetoscopio de campana']]
};
const D={piel:'#e0b08a',ojos:'#20160f',pelo:'#5a3b26',peinado:'corto',barba:'no',lentes:'no',manga:'larga',ropa:'#2f6f8f',abajo:'pantalon',pantalon:'#2c3a56',delantal:'no',gorra:'no',gorroC:'#2f6f8f',guantes:'no',esteto:'no'};
const PEIN=O.peinado.map(x=>x[0]);
/* acepta partidas guardadas con el editor antiguo (peinado «gorro», sin las claves nuevas) */
function norm(pj){pj=pj||{};const n={...D};for(const k in D)if(pj[k]!=null&&pj[k]!=='')n[k]=pj[k];
 if(pj.gorra==null&&pj.peinado==='gorro')n.gorra='gorro';if(!PEIN.includes(n.peinado))n.peinado='corto';return n;}
function completa(pj){const n=norm(pj);for(const k in n)pj[k]=n[k];}
function extras(n,pixel){const ex=['credencial'];if(n.delantal==='si')ex.push('bata');if(n.barba!=='no')ex.push(n.barba);if(n.lentes==='si')ex.push('lentes');
 if(n.esteto==='fonendo')ex.push('esteto');if(n.esteto==='campana')ex.push(pixel?'campana':'esteto');return ex;}
/* figura de cuerpo entero para las escenas en pixel art */
function toPixel(pj){const n=norm(pj);return {piel:n.piel,pelo:n.pelo,ropa:n.ropa,pantalon:n.pantalon,peinado:n.peinado==='trenza'?'trenzalarga':n.peinado,sombrero:n.gorra==='no'?null:n.gorra,
 gorro:n.gorra==='quirurgico'||n.gorra==='jockey'||n.gorra==='gorro'?n.gorroC:undefined,ojo:n.ojos,manga:n.manga,abajo:n.abajo,guantes:n.guantes==='no'?null:n.guantes,extra:extras(n,true)};}
/* ---------- retrato 32x32 del jugador: retrato base + capas nuevas ---------- */
const OUT='#1a1420';
const shc=(hex,f)=>{const v=parseInt(hex.slice(1),16);const m=x=>Math.max(0,Math.min(255,Math.round(f>1?x+(255-x)*(f-1):x*f)));return '#'+[m(v>>16),m((v>>8)&255),m(v&255)].map(x=>x.toString(16).padStart(2,'0')).join('');};
function capa(out,dib){const L=Array.from({length:32},()=>Array(32).fill(null));const put=(x,y,c)=>{if(x>=0&&x<32&&y>=0&&y<32)L[y][x]=c;};
 const ell=(cx,cy,rx,ry,c,pred)=>{for(let y=Math.floor(cy-ry);y<=Math.ceil(cy+ry);y++)for(let x=Math.floor(cx-rx);x<=Math.ceil(cx+rx);x++){if(((x-cx)/rx)**2+((y-cy)/ry)**2<=1&&(!pred||pred(x,y)))put(x,y,c);}};
 const rect=(x0,y0,w,h,c)=>{for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++)put(x,y,c);};
 dib(put,ell,rect);
 for(let y=0;y<32;y++)for(let x=0;x<32;x++){const c=L[y][x];if(!c)continue;const r=x<31&&L[y][x+1],up=y>0&&L[y-1][x];out[y][x]=!r?shc(c,.8):!up?shc(c,1.12):c;}
 for(let y=0;y<32;y++)for(let x=0;x<32;x++){if(L[y][x]||out[y][x])continue;if((x>0&&L[y][x-1])||(x<31&&L[y][x+1])||(y>0&&L[y-1][x])||(y<31&&L[y+1][x]))out[y][x]=OUT;}}
function retratoGrid(pj){const n=norm(pj);const hy=13,ey=13,top=5;
 const base={piel:n.piel,pelo:n.pelo,ropa:n.ropa,ojos:n.ojos,extra:extras(n,false).filter(e=>e!=='candado'),
  peinado:{corto:'corto',rapado:'calvo',largo:'largo',bob:'bob',mono:'mono',coleta:'trenza',trenza:'trenza',rizos:'corto',calvo:'calvo'}[n.peinado]||'corto'};
 const out=RETRATOS.dibuja(base);const H=n.pelo;
 if(n.peinado==='rapado')for(let y=top;y<=hy-5;y++)for(let x=9;x<=23;x++){if(out[y][x]&&out[y][x]!==OUT&&((x-16)/7.5)**2+((y-hy)/8.5)**2<=1)out[y][x]=(x+y)%2?H:shc(H,1.15);}
 if(n.peinado==='rizos')capa(out,(put,ell)=>{[9,12,15,18,21,23].forEach((x,i)=>ell(x,top-(i%2),1.7,1.6,i%2?H:shc(H,1.1)));ell(8,hy-2,1.5,2,H);ell(24,hy-2,1.5,2,H);});
 if(n.barba==='candado')capa(out,(put,ell,rect)=>{rect(13,ey+4,6,1,shc(H,.9));rect(15,ey+5,2,2,shc(H,.95));});
 if(n.esteto==='campana')capa(out,(put,ell,rect)=>{for(let x=11;x<=20;x++)put(x,24+Math.round(Math.abs(x-15.5)*.5),'#2b2f38');ell(21,28,1.6,1.6,'#c3c9d2');put(21,28,'#eef1f4');});
 const g=n.gorra,J=n.gorroC;
 if(g!=='no')capa(out,(put,ell,rect)=>{
  if(g==='gorro'){ell(16,hy-4,8,4,J,(x,y)=>y<=hy-3);rect(7,hy-3,18,2,shc(J,.8));ell(16,hy-9,2,1.5,'#f4efe6');}
  if(g==='jockey'){ell(16,hy-4,8,4,J,(x,y)=>y<=hy-3);rect(16,hy-3,11,2,shc(J,.8));}
  if(g==='quirurgico'){ell(16,hy-3,8,4.5,J,(x,y)=>y<=hy-2);for(let x=10;x<=22;x+=3)put(x,hy-3,shc(J,.85));put(24,hy-1,J);put(25,hy,J);}
  if(g==='casco'){ell(16,hy-4,9,5,'#f2d23a',(x,y)=>y<=hy-3);rect(6,hy-3,20,2,'#d6b52a');rect(15,top-2,2,3,'#d6b52a');}
  if(g==='paja'){rect(3,hy-3,26,2,'#d8bd78');ell(16,hy-6,6,4,'#d8bd78',(x,y)=>y<=hy-3);rect(10,hy-5,12,1,'#6b4a30');}});
 return out;}
function svgJ(pj,cls,label){const g=retratoGrid(pj);const n=norm(pj);let s='<svg class="'+(cls||'')+'" viewBox="0 0 32 32" shape-rendering="crispEdges" role="img" aria-label="'+(label||'Retrato')+'">';
 for(let y=0;y<32;y++){let x=0;while(x<32){const c=g[y][x];if(!c){x++;continue;}let w=1;while(x+w<32&&g[y][x+w]===c)w++;s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="1" fill="'+c+'"/>';x+=w;}}
 const ey=13,S=n.piel,dk=shc(S,.62);
 if(n.lentes!=='si')s+='<g class="blink" style="animation-delay:-'+(Math.random()*4).toFixed(2)+'s"><rect x="12" y="'+ey+'" width="2" height="2" fill="'+S+'"/><rect x="18" y="'+ey+'" width="2" height="2" fill="'+S+'"/><rect x="12" y="'+(ey+1)+'" width="2" height="1" fill="'+dk+'"/><rect x="18" y="'+(ey+1)+'" width="2" height="1" fill="'+dk+'"/></g>';
 s+='<g class="mouth"><rect x="14" y="'+(ey+5)+'" width="4" height="2" fill="#3a1a1a"/><rect x="15" y="'+(ey+6)+'" width="2" height="1" fill="#c75a5a"/></g>';
 return s+'</svg>';}
/* ---------- vista de cuerpo entero, animada, dentro del editor ---------- */
let cur=null,loop=0;
function pinta(){const cv=document.getElementById('edpjCv');if(!cv||!cur){loop=0;return;}const ctx=cv.getContext('2d');const T=performance.now()/1000;
 const v=VX.vida(T,0,false);const o=toPixel(cur);o.nino=false;o.viejo=false;const r=VX.personaGrid(o,{breath:v.breath,blink:v.blink});const f=VX.finish(r.g);
 ctx.clearRect(0,0,cv.width,cv.height);const k=4,ox=Math.round((cv.width/k-f[0].length)/2),oy=cv.height/k-f.length-1;
 ctx.fillStyle='rgba(0,0,0,.22)';ctx.fillRect((ox+3)*k,(oy+f.length-1)*k,(f[0].length-6)*k,k);
 for(let y=0;y<f.length;y++)for(let x=0;x<f[0].length;x++){const c=f[y][x];if(!c)continue;ctx.fillStyle=c;ctx.fillRect((ox+x)*k,(oy+y)*k,k,k);}
 loop=setTimeout(pinta,140);}
const CSS='<style id="edpjCss">.edpj{margin-top:6px}.edpj canvas{float:right;image-rendering:pixelated;width:80px;height:144px;margin:0 0 6px 10px;background:var(--bg);border:1px solid var(--line);border-radius:12px}.edg{margin:4px 0;clear:none}.edg>summary{cursor:pointer;font-weight:700;padding:6px 0;list-style-position:inside}.edg b{display:block;margin-top:6px;font-size:14px}</style>';
const T={piel:'Color de piel',ojos:'Color de ojos',pelo:'Color de pelo',peinado:'Peinado',barba:'Barba',lentes:'Lentes',manga:'Polera',ropa:'Color de la polera',abajo:'Abajo',pantalon:'Color del pantalón o short',delantal:'Delantal',gorra:'Gorra',gorroC:'Color de la gorra',guantes:'Guantes',esteto:'Para auscultar'};
function html(sw,pj){completa(pj);cur=pj;if(!loop)loop=setTimeout(pinta,0);
 const fila=k=>'<b>'+T[k]+'</b>'+sw(k,O[k]);
 const grupo=(t,ks,abierto)=>'<details class="edg"'+(abierto?' open':'')+'><summary>'+t+'</summary>'+ks.map(fila).join('')+'</details>';
 return (document.getElementById('edpjCss')?'':CSS)+'<div class="edpj"><b>Tu apariencia</b><canvas id="edpjCv" width="80" height="144" role="img" aria-label="Tu personaje de cuerpo entero"></canvas>'+
  grupo('Cara y pelo',['piel','ojos','pelo','peinado','barba','lentes'],true)+grupo('Ropa',['manga','ropa','abajo','pantalon','delantal'],false)+grupo('Gorra y equipo clínico',['gorra','gorroC','guantes','esteto'],false)+'</div>';}
if(ON&&typeof RETRATOS!=='undefined'){const _svg=RETRATOS.svg;RETRATOS.svg=(p,c,l)=>p&&p._ed?svgJ(p._ed,c,l):_svg(p,c,l);
 RETRATOS.deJugador=pj=>{const n=norm(pj);return {_ed:pj,piel:n.piel,pelo:n.pelo,ropa:n.ropa,peinado:'corto',extra:['credencial']};};}
return {on:ON,html,toPixel,norm,svg:svgJ,O};
})();

/* VIBRA · manejo inicial ABCDE en las urgencias de los juegos de Farmacología, con acciones animadas.
   ON se apaga en la versión publicada (vibra/build.py cambia la marca ABCDE) hasta que el profesor diga que sí.
   En Fácil el juego guía A, B, C, D, E en orden; en Medio y Difícil el jugador elige el orden y carga con las consecuencias. */
const ABCDE=(()=>{
const ON=/*ABCDE*/true;
const {rect,px,ellipse,line,glow,sh,mix,lit}=VX;
const UT=PX3.util;
/* ---------- fuentes verificadas ---------- */
const SRC={
 msd:{t:'Linklater A. Initial Triage and Resuscitation of Small Animal Emergency Patients. Manual Veterinario MSD (revisión dic. 2025)',u:'https://www.merckvetmanual.com/emergency-medicine-and-critical-care/evaluation-and-initial-treatment-of-small-animal-emergency-patients/initial-triage-and-resuscitation-of-small-animal-emergency-patients'},
 temp:{t:'Manual Veterinario MSD. Normal Rectal Temperature Ranges (gato: 38,1 a 39,2 °C)',u:'https://www.msdvetmanual.com/multimedia/table/normal-rectal-temperature-ranges'},
 lynch:{t:'Lynch A. Providing Supplemental Oxygen to Patients. Today\'s Veterinary Practice, 2018 (act. 2024)',u:'https://todaysveterinarypractice.com/respiratory-medicine/providing-supplemental-oxygen-to-patients/'},
 waddell:{t:'Waddell LS. Oxygen Therapy in Dogs & Cats. Clinician\'s Brief, 2016',u:'https://www.cliniciansbrief.com/article/oxygen-therapy'},
 aherne:{t:'Aherne M. Feline Arterial Thromboembolism. Today\'s Veterinary Practice, ene-feb 2021',u:'https://todaysveterinarypractice.com/wp-content/uploads/sites/4/2020/12/TVP-2021-0102_Feline_Arterial_Thromboembolism.pdf'},
 rishniw:{t:'Rishniw M. An Overview of Feline Aortic Thromboembolism. Clinician\'s Brief, 2006',u:'https://www.cliniciansbrief.com/article/feline-aortic-thromboembolism'},
 leefowler:{t:'Lee-Fowler T. Asthma in Cats: Acute and Long-Term Management Guidelines. Today\'s Veterinary Practice, 2018 (act. 2022)',u:'https://todaysveterinarypractice.com/respiratory-medicine/the-asthmatic-cat-management-guidelines/'},
 msd22:{t:'Dowling PM. Systemic Treatment of Inflammatory Airway Disease in Animals. Manual Veterinario MSD (mod. sep. 2024)',u:'https://www.msdvetmanual.com/pharmacology/systemic-pharmacotherapeutics-of-the-respiratory-system/systemic-treatment-of-inflammatory-airway-disease-in-animals'},
 uq:{t:'UQ VETS. SOP FEL_002 Intravenous Catheterisation in Cats. Universidad de Queensland, 2022',u:'https://research-support.uq.edu.au/files/76490/FEL_002%20-%20Intravenous%20Catheterisation%20in%20Cats.pdf'}
};
const LET={A:['Vía aérea','Airway'],B:['Respiración','Breathing'],C:['Circulación','Circulation'],D:['Estado neurológico','Disability'],E:['Exposición y temperatura','Exposure']};
const ORDEN=['A','B','C','D','E'];
/* ---------- arte: escena de urgencia con el gato en la camilla y tu personaje detrás ---------- */
let X={gato:{pelo:'#8d929c',raya:'#5c616b',panza:'#d9d4cc',ojo:'#c9d65a'},temp:'38,5',tllc:2,muc:'#e8a0a8',crep:false,fr:40,dolor:false};
const ST0={flags:[],ind:{ani:60,eco:60}};
const DIG={'0':['111','101','101','101','111'],'1':['010','110','010','010','111'],'2':['111','001','111','100','111'],'3':['111','001','111','001','111'],'4':['101','101','111','001','001'],'5':['111','100','111','001','111'],'6':['111','100','111','101','111'],'7':['111','001','010','010','010'],'8':['111','101','111','101','111'],'9':['111','101','111','001','111'],',':['000','000','000','010','100']};
function num(s,x,y,c,k){k=k||2;for(const ch of String(s)){const g=DIG[ch];if(!g){x+=2*k;continue;}g.forEach((row,j)=>[...row].forEach((v,i)=>{if(v==='1')rect(x+i*k,y+j*k,k,k,c);}));x+=(ch===','?2:4)*k;}}
function base(T,pxX,brazos){const F=PX3.FONDOS.urgencia;F(T,ST0,0);
 const v=VX.vida(T,1,false);const h=UT.quien('tu',pxX,132,{...v,brazoD:brazos||'frente',brazoI:brazos==='abajo'?'abajo':'frente'});
 rect(120,126,100,7,'#c9ced3');rect(120,126,100,1,'#eef1f3');rect(120,132,100,1,'#9aa3ae');
 UT.gatoV(X.gato,176,126,T,'echado');return h;}
function panel(T,f){rect(5,15,98,66,'#1c2240');rect(7,17,94,62,'#f4f6f8');f(8,18);}
const NARIZ=[188,119],PECHO=[175,117],ANCA=[163,119],PATA=[186,124],OJO=[185,115];
function manguera(x0,y0,x1,y1,c){const mx=(x0+x1)/2,my=Math.max(y0,y1)+8;for(let i=0;i<=20;i++){const t=i/20;const x=(1-t)*(1-t)*x0+2*(1-t)*t*mx+t*t*x1,y=(1-t)*(1-t)*y0+2*(1-t)*t*my+t*t*y1;px(x,y,c||'#c9b48a');}}
function balon(){rect(222,96,9,44,'#2f8f4f');rect(223,96,2,44,sh('#2f8f4f',1.25));rect(222,92,9,4,'#9aa3ae');rect(224,86,5,6,'#d8dde4');rect(228,88,3,2,'#3a5578');}
function niebla(x,y,T,dir,n){for(let i=0;i<(n||6);i++){const ph=((T*1.4+i/(n||6))%1);px(x+dir*ph*12+Math.sin(T*3+i)*1.5,y-ph*3+Math.cos(T*2+i),'#dff3ff',1-ph);}}
function atril(){rect(206,62,2,64,'#8a93a3');rect(200,62,14,2,'#8a93a3');rect(201,64,10,16,'#eef3f8');rect(202,66,8,10,'#bfe0f2');rect(205,80,2,4,'#d8dde4');}
function gota(T,rapido){const ph=(T*(rapido?4:1.6))%1;rect(205,84,2,6,'#d8f0ff');if(ph<.8)px(206,85+Math.floor(ph*5),'#5aa8e0');}
/* evaluaciones */
const EV={
 A:T=>{const h=base(T,196);if(h.R)line(h.R[0],h.R[1],NARIZ[0]-1,NARIZ[1],'#e0b08a');niebla(NARIZ[0]+1,NARIZ[1],T,1,5);
  panel(T,(x,y)=>{ellipse(x+46,y+30,30,20,'#d86a7a');ellipse(x+46,y+32,22,13,'#8a2a3a');ellipse(x+46,y+34,9,6,'#2a0e16');rect(x+20,y+12,52,4,'#f4f1ee');rect(x+20,y+46,52,4,'#f4f1ee');ellipse(x+46,y+44,10,4,'#e88a9a');
   for(let i=0;i<4;i++){const ph=(T*.9+i/4)%1;px(x+46,y+34-ph*14,'#7fd0ff');px(x+47,y+34-ph*14,'#7fd0ff');}});},
 B:T=>{const h=base(T,174);line(174,(h.top||110)+12,PECHO[0],PECHO[1],'#2b2f38');rect(PECHO[0]-1,PECHO[1]-1,3,3,'#c3c9d2');
  panel(T,(x,y)=>{rect(x+2,y+2,86,40,'#0d1a22');const rapido=X.fr>45;for(let i=0;i<84;i++){const v=Math.sin((i+T*30)*(rapido?.32:.16));px(x+3+i,y+22-Math.round(v*(rapido?6:9)),'#3fd38a');}
   num(X.fr,x+4,y+46,'#1c2240',2);if(X.crep&&Math.floor(T*3)%2===0){for(let k=0;k<5;k++)px(x+40+k*8,y+48+(k%2)*4,'#c8412f');}});},
 C:T=>{const h=base(T,170);if(h.R)line(h.R[0],h.R[1],ANCA[0],ANCA[1]+4,'#e0b08a');
  panel(T,(x,y)=>{rect(x+6,y+8,76,26,X.muc);rect(x+6,y+4,76,4,'#f4f1ee');for(let i=0;i<6;i++)rect(x+10+i*12,y+4,8,6,'#f4f1ee');
   const ciclo=3+X.tllc;const t=T%ciclo;const k=t<1?1:Math.max(0,1-(t-1)/X.tllc);if(t<1)rect(x+36,y+30,12,10,'#e0b08a');ellipse(x+42,y+22,7,6,mix(X.muc,'#ffffff',k*.85));
   num(String(X.tllc).replace('.',','),x+6,y+44,'#1c2240',2);});},
 D:T=>{const h=base(T,194);if(h.R){line(h.R[0],h.R[1],OJO[0],OJO[1],'#f2e48a');glow(OJO[0],OJO[1],6,'#fff2a0',.35);}
  panel(T,(x,y)=>{ellipse(x+46,y+30,34,20,X.gato.ojo);const luz=(T%3)<1.6;const r=luz?3:9;ellipse(x+46,y+30,r,16,'#120c16');px(x+38,y+22,'#ffffff');px(x+39,y+22,'#ffffff');if(X.dolor)for(let i=0;i<3;i++){rect(x+70+i*6,y+4,2,6,'#c8412f');}});},
 E:T=>{const h=base(T,156);if(h.R)line(h.R[0],h.R[1],ANCA[0],ANCA[1],'#eef1f4');rect(ANCA[0]-1,ANCA[1]-1,3,2,'#3b6fb0');
  panel(T,(x,y)=>{rect(x+8,y+8,76,40,'#3a5578');rect(x+12,y+12,68,32,'#cfe3c8');const lis=T%4>1.2;if(lis)num(X.temp,x+16,y+18,'#1c2a1c',4);else if(Math.floor(T*4)%2)rect(x+16,y+26,6,4,'#1c2a1c');});}
};
/* acciones */
const ACC={
 o2flow:T=>{const h=base(T,196);balon();manguera(226,92,NARIZ[0]+4,NARIZ[1],'#9fd0e8');niebla(NARIZ[0]+3,NARIZ[1],T,-1,7);
  panel(T,(x,y)=>{rect(x+34,y+4,20,48,'#e9eef2');rect(x+38,y+8,12,40,'#d8f0ff');const b=y+30+Math.round(Math.sin(T*2));ellipse(x+44,b,3,3,'#2f8f4f');for(let i=0;i<5;i++)rect(x+52,y+12+i*8,4,1,'#1c2240');num('2',x+60,y+26,'#1c2240',2);num('3',x+60,y+18,'#1c2240',2);
   for(let i=0;i<5;i++){const ph=(T*.8+i/5)%1;px(x+20,y+54-ph*20,'#7fd0ff');}});},
 o2jaula:T=>{base(T,206);balon();manguera(226,92,198,108,'#9fd0e8');lit(()=>{rect(156,98,44,28,'#bfe6f4',.22);});rect(156,98,44,1,'#e9f6fb');rect(156,98,1,28,'#e9f6fb');rect(199,98,1,28,'#e9f6fb');
  for(let i=0;i<10;i++){const ph=(T*.5+i/10)%1;px(160+((i*13)%36),124-ph*24,'#ffffff',.5*(1-ph));}},
 o2mask:T=>{const h=base(T,196);balon();manguera(226,92,NARIZ[0]+5,NARIZ[1],'#9fd0e8');rect(NARIZ[0]-1,NARIZ[1]-3,6,6,'#e9eef2');rect(NARIZ[0],NARIZ[1]-2,4,4,'#c3d6e2');
  if(Math.floor(T*5)%2){rect(176,104,2,4,'#c8412f');rect(180,102,2,4,'#c8412f');}},
 via:T=>{const h=base(T,192);atril();const t=T%10;if(t>6){manguera(206,90,PATA[0],PATA[1],'#d8f0ff');gota(T,false);}
  panel(T,(x,y)=>{const P=X.gato.pelo;rect(x+2,y+18,88,22,P);for(let i=0;i<88;i+=6)rect(x+2+i,y+18,2,22,sh(P,.85));
   if(t>1)rect(x+30,y+18,30,22,'#f0c4b0');if(t<1.6)for(let i=0;i<6;i++){const ph=(T*2+i/6)%1;px(x+30+i*5,y+16-ph*10,P);}
   rect(x+32,y+27,26,3,'#6a7fd0');
   if(t>1.6&&t<3.2){const k=(t-1.6)/1.6;rect(x+30+Math.round(k*24),y+20,6,6,'#6fb3e0');}
   if(t>3.2){const k=Math.min(1,(t-3.2)/1.4);rect(x+66-Math.round(k*16),y+27,22,3,'#e9e4dc');rect(x+84-Math.round(k*16),y+25,8,7,'#f2c230');if(t>4.4&&t<5.4)rect(x+60,y+27,4,3,'#c8412f');}
   if(t>5.6)rect(x+44,y+17,22,24,'#f4f1ee',.85);if(t>6)rect(x+66,y+27,22,3,'#d8f0ff');});},
 bolo:T=>{base(T,192);atril();manguera(206,90,PATA[0],PATA[1],'#d8f0ff');gota(T,true);if(Math.floor(T*4)%2)for(let i=0;i<3;i++)rect(156+i*6,104,2,4,'#c8412f');},
 manta:T=>{base(T,170);const M='#5a7fb0';rect(160,112,26,14,M);for(let i=0;i<26;i+=4)rect(160+i,112,2,14,sh(M,1.15));rect(160,112,26,1,sh(M,1.3));},
 guatero:T=>{base(T,160);rect(158,116,10,8,'#c8412f');rect(160,114,4,2,'#8a2a20');if(Math.floor(T*5)%2){rect(160,104,2,4,'#c8412f');rect(166,102,2,4,'#c8412f');}},
 limpia:T=>{const h=base(T,196);const ph=Math.sin(T*3);const x=NARIZ[0]+Math.round(ph*2),y=NARIZ[1]-3;if(h.R)line(h.R[0],h.R[1],x,y,'#e0b08a');ellipse(x,y,2,2,'#ffffff');},
 nebu:T=>{base(T,200);rect(196,112,10,12,'#e9eef2');rect(198,110,6,2,'#9aa3ae');for(let i=0;i<14;i++){const ph=(T*.7+i/14)%1;px(196-ph*10+Math.sin(T+i)*2,112-ph*8,'#ffffff',.8*(1-ph));}},
 dolor:T=>{const h=base(T,190);if(h.L){rect(h.L[0]-3,h.L[1]-4,6,8,'#8a5a34');rect(h.L[0]-2,h.L[1]-3,4,6,'#f4f1ee');}for(let i=0;i<3;i++)if(Math.floor(T*3+i)%2)rect(170+i*6,104,2,4,'#c8412f');},
 intuba:T=>{const h=base(T,198);line(NARIZ[0],NARIZ[1]+1,NARIZ[0]+12,NARIZ[1]-6,'#e9f6fb');rect(NARIZ[0]+11,NARIZ[1]-8,3,3,'#3b6fb0');if(Math.floor(T*5)%2){rect(172,104,2,4,'#c8412f');rect(178,102,2,4,'#c8412f');}},
 nada:T=>{base(T,194,'abajo');}
};
if(typeof PX3!=='undefined'&&PX3.CINE){Object.entries(EV).forEach(([k,f])=>PX3.CINE['abc_'+k]={modo:()=>'dia',fn:f});Object.entries(ACC).forEach(([k,f])=>PX3.CINE['abc_'+k]={modo:()=>'dia',fn:f});}
const PASOS={via:[[0,'Rasurar la piel sobre la vena cefálica'],[1.6,'Limpiar con clorhexidina e insertar el catéter'],[3.2,'Lavar el catéter para confirmar que está en la vena'],[4.4,'Fijar con tela adhesiva'],[6,'Conectar la línea: vía venosa permeable']],
 A:[[0,'Miras, palpas y escuchas: ¿pasa el aire?']],B:[[0,'Cuentas la respiración y auscultas el tórax']],C:[[0,'Pulso, color de mucosas y tiempo de llenado capilar']],D:[[0,'Estado mental, respuesta y pupilas']],E:[[0,'Temperatura rectal y revisión de todo el cuerpo']],
 o2flow:[[0,'Oxígeno a flujo libre frente a la nariz, sin sujetarlo']],o2jaula:[[0,'Jaula de oxígeno: menos manipulación']],o2mask:[[0,'Mascarilla sujeta a la fuerza']],bolo:[[0,'Bolo de cristaloide a goteo rápido']],manta:[[0,'Manta, sin calor directo']],guatero:[[0,'Guatero caliente sobre las patas']],limpia:[[0,'Limpiar ojos y nariz con suero tibio']],nebu:[[0,'Nebulización con suero fisiológico']],dolor:[[0,'Escala de dolor en la ficha']],intuba:[[0,'Tubo endotraqueal en un gato despierto']],nada:[[0,'Sigues con la próxima letra']]};
/* ---------- casos: hallazgos y acciones por urgencia ---------- */
const has=(st,f)=>st.flags.includes(f);
const O2FLOW={t:'Oxígeno a flujo libre, 2 a 3 L/min frente a la nariz, sin sujetarlo',anim:'o2flow',set:['abc_o2'],nota:'Con 2 a 3 L/min el flujo libre da cerca de 25 a 40 % de oxígeno inspirado, y suele estresar poco, aunque no todos lo toleran.',s:['lynch','waddell']};
const O2JAULA={t:'Jaula de oxígeno, y examinarlo cuando respire mejor',anim:'o2jaula',set:['abc_o2'],nota:'La jaula da cerca de 50 a 70 % de oxígeno y deja que el paciente se estabilice con poco estrés, pero al abrir la puerta la concentración cae casi de inmediato.',s:['msd','waddell']};
const O2MASK={t:'Mascarilla apretada, aunque se resista',anim:'o2mask',nota:'La mascarilla se evita en pacientes angustiados, y el manejo estresante puede descompensar a un paciente con dificultad respiratoria.',s:['waddell','lynch']};
const VIA={t:'Canular la vena cefálica de una pata delantera: rasurar, limpiar, insertar, lavar y fijar',anim:'via',set:['abc_via'],nota:'Son los pasos del protocolo de catéter intravenoso en gatos de la Universidad de Queensland. Con la vía permeable se puede dar la analgesia y los fármacos por vena.',s:['uq']};
const MANTA={t:'Abrigar con una manta, sin calor directo',anim:'manta',set:['abc_manta']};
const NADA_A={t:'La vía aérea está permeable: sigues con la respiración',anim:'nada',fx:{}};
const INTUBA={t:'Intubarlo por si acaso',anim:'intuba',fx:{per:-6,eco:-3},nota:'La intubación es para la obstrucción completa de la vía aérea. Este paciente respira y vocaliza: la vía aérea está permeable.',s:['msd']};
const tN=(st,a,b)=>a;
const CFG={
 ate:{
  gato:()=>({pelo:'#8d929c',raya:'#5c616b',panza:'#d9d4cc',ojo:'#c9d65a'}),
  u1:{critico:'B',X:st=>({temp:has(st,'llega_tarde')?'36,1':'37,6',tllc:2,muc:'#e8b0b4',crep:st.ver.icc==='si',fr:64,dolor:true}),
   A:{h:()=>'Lucas grita y maúlla: el aire pasa. No hay ruidos de obstrucción ni nada en la boca.',acc:[NADA_A,INTUBA]},
   B:{h:()=>'Respira 64 veces por minuto con la boca abierta. Puede ser por el dolor o por líquido en los pulmones: a simple vista no se distingue.',
    acc:[{...O2FLOW,fx:st=>st.ver.icc==='si'?{ani:5,per:2}:{ani:1,per:2},nota:'Todo gato con dificultad respiratoria necesita oxígeno. '+O2FLOW.nota,s:['aherne','lynch','waddell']},{...O2JAULA,fx:st=>st.ver.icc==='si'?{ani:6,per:3,sab:-1}:{per:2,sab:-1}},{...O2MASK,fx:st=>({per:-5,ani:st.ver.icc==='si'?-2:-3})}]},
   C:{h:()=>'El corazón late a 220 por minuto, con galope. Al menos una pata trasera está fría, sin pulso femoral y con la almohadilla pálida; las delanteras tienen pulso. Mucosas rosado pálido, llenado capilar de 2 segundos.',
    acc:[{...VIA,fx:{coo:2,eco:2}},{t:'Bolo de cristaloide de 20 mL/kg para que vuelva el pulso de las patas',anim:'bolo',set:['abc_bolo'],fx:st=>st.ver.icc==='si'?{ani:-8,eco:-6}:{ani:-2,eco:-4},nota:'Los fluidos intravenosos se dan con mucho cuidado en un gato con cardiopatía, y la mayoría de los gatos con trombo tiene una cardiopatía importante. La pata no tiene pulso por el trombo.',s:['aherne','rishniw']},{t:'Todavía no: la analgesia va primero',anim:'nada',fx:{per:1}}]},
   D:{h:()=>'Consciente y alerta, con dolor intenso al tocarlo. No mueve bien las patas traseras. Dolor, parálisis, falta de pulso, palidez y frío en la pata son los cinco signos del trombo.',
    acc:[{t:'Anotar el dolor con una escala compuesta y avisar que la analgesia va primero',anim:'dolor',set:['abc_dolor'],fx:{sab:2,per:2},nota:'La analgesia con un opioide agonista mu se da lo antes posible. El MSD recomienda medir el dolor con una escala compuesta.',s:['aherne','msd']},{t:'Revisar pupilas y reflejos uno por uno antes de la analgesia',anim:'nada',fx:{per:-4,sab:2}}]},
   E:{h:st=>'Temperatura rectal '+(has(st,'llega_tarde')?'36,1':'37,6')+' °C. En el gato la normal es de 38,1 a 39,2 °C.',ref:['temp','aherne'],
    acc:[{...MANTA,fx:{per:2},nota:'El calentamiento activo se evita hasta corregir la perfusión. Una temperatura rectal bajo 37 °C se asocia a no sobrevivir.',s:['aherne']},{t:'Guatero caliente sobre las patas traseras',anim:'guatero',fx:{per:-3,ani:-3},nota:'El calentamiento activo se evita hasta corregir la perfusión.',s:['aherne']},{t:'No abrigar por ahora',anim:'nada',fx:{}}]}},
  c2:{critico:'B',X:()=>({temp:'37,4',tllc:2,muc:'#e8b0b4',crep:true,fr:56}),
   A:{h:()=>'Respira con la boca abierta, pero el aire pasa sin ruidos de obstrucción.',acc:[NADA_A,INTUBA]},
   B:{h:()=>'Respira 56 veces por minuto, con esfuerzo y la boca abierta. Se oyen crepitaciones en los pulmones.',
    acc:[{...O2FLOW,fx:{ani:5,per:2},nota:'Todo gato con dificultad respiratoria necesita oxígeno. '+O2FLOW.nota,s:['aherne','lynch','waddell']},{...O2JAULA,fx:{ani:7,per:3}},{...O2MASK,fx:{per:-6,ani:-4}},{t:'Sin oxígeno: primero la radiografía',anim:'nada',fx:{ani:-6,per:-3},nota:'Todo gato con dificultad respiratoria necesita oxígeno, y la estabilidad del paciente no se sacrifica para hacer exámenes.',s:['aherne']}]},
   C:{h:()=>'Corazón a 240 por minuto, con galope. Las patas están tibias y con pulso. Mucosas algo pálidas, llenado capilar de 2 segundos.',
    acc:[{t:'Esperar a que el oxígeno lo calme y canular la vena cefálica después',anim:'via',set:['abc_via'],fx:{coo:2,per:2},nota:'Un paciente con dificultad respiratoria puede descompensarse con el manejo estresante. Los pasos del catéter son los del protocolo de la Universidad de Queensland.',s:['lynch','uq']},{t:'Canular ya, sujetándolo fuerte',anim:'via',set:['abc_via'],fx:{per:-4,ani:-3},nota:'Un paciente con dificultad respiratoria puede descompensarse con el manejo estresante.',s:['lynch']},{t:'Bolo de cristaloide de 20 mL/kg',anim:'bolo',fx:{ani:-9,eco:-6},nota:'Los fluidos intravenosos se dan con mucho cuidado en un gato con cardiopatía.',s:['aherne','rishniw']}]},
   D:{h:()=>'Alerta y ansioso. No se quiere acostar.',acc:[{t:'Manejo suave: luz baja, poco ruido y pocas personas',anim:'nada',fx:{per:3}},{t:'Examen neurológico completo ahora',anim:'nada',fx:{per:-3,sab:1}}]},
   E:{h:()=>'Temperatura rectal 37,4 °C (en el gato la normal es de 38,1 a 39,2 °C). El edema pulmonar cardiogénico suele venir con una hipotermia leve.',ref:['temp','msd'],acc:[{...MANTA,fx:{per:2}},{t:'No abrigar por ahora',anim:'nada',fx:{}}]}}},
 erc:{
  gato:()=>({pelo:'#d8873a',raya:'#a85a24',panza:'#f4e2c8',ojo:'#7ac84a'}),
  k0:{critico:'C',X:st=>{const g=!(has(st,'alarma')||has(st,'seguimiento'));return {temp:g?'36,8':'37,9',tllc:g?3:2,muc:g?'#e8c8c8':'#e8a0a8',fr:36};},
   A:{h:()=>'Respira por la nariz sin ruidos. Tiene úlceras en la boca y aliento a orina, pero la vía aérea está libre.',acc:[{...NADA_A},INTUBA]},
   B:{h:()=>'Respira 36 veces por minuto, sin esfuerzo, con los pulmones limpios.',acc:[{t:'Sin oxígeno: respira bien',anim:'nada',fx:{}},{t:'Oxígeno con mascarilla por si acaso',anim:'o2mask',fx:{per:-3,agr:-1},nota:'La mascarilla puede no tolerarse en pacientes ansiosos.',s:['lynch']}]},
   C:{h:st=>(has(st,'alarma')||has(st,'seguimiento'))?'Mucosas pegajosas, llenado capilar de 2 segundos y pulso firme: deshidratada, sin signos de shock.':'Pulso débil y rápido, mucosas secas y pálidas, llenado capilar de 3 segundos: muy deshidratada y con poca perfusión.',
    acc:[{...VIA,t:'Canular la vena cefálica y sacar la muestra de sangre antes de los fluidos',set:['abc_via','abc_muestra'],fx:{sab:3,coo:2}},{...VIA,t:'Canular y conectar los fluidos sin sacar muestra',fx:{sab:-2,coo:1}}]},
   D:{h:()=>'Deprimida y débil. Responde cuando la llamas.',acc:[{t:'Anotar el estado mental para compararlo después',anim:'dolor',fx:{sab:1}},{t:'Seguir sin anotar',anim:'nada',fx:{}}]},
   E:{h:st=>'Temperatura rectal '+((has(st,'alarma')||has(st,'seguimiento'))?'37,9':'36,8')+' °C. En el gato la normal es de 38,1 a 39,2 °C.',ref:['temp'],acc:[{...MANTA,t:'Abrigar con una manta y un ambiente tibio mientras se rehidrata',fx:{per:3}},{t:'No abrigar por ahora',anim:'nada',fx:{}}]}}},
 vif:{
  gato:()=>({pelo:'#6a6a6a',raya:'#3a3a3a',panza:'#b8b0a8',ojo:'#e8d040'}),
  n0:{critico:'C',X:()=>({temp:'37,8',tllc:2,muc:'#f0dcdc',fr:44}),
   A:{h:()=>'La vía aérea está libre. Tiene secreción en los ojos y algo en la nariz.',acc:[NADA_A,INTUBA]},
   B:{h:()=>'Respira 44 veces por minuto, algo rápido, sin crepitaciones.',acc:[{...O2FLOW,t:'Oxígeno a flujo libre mientras lo examinas',fx:{per:1}},{t:'Sin oxígeno por ahora',anim:'nada',fx:{}}]},
   C:{h:()=>'Mucosas muy pálidas, casi blancas. El corazón late a 210 por minuto, con un soplo. Pulso rápido y débil.',
    acc:[{...VIA,t:'Canular la vena cefálica y guardar sangre para el hemograma y la tipificación antes de los fluidos',set:['abc_via','abc_muestra'],fx:{sab:3,coo:2}},{t:'Bolo rápido de cristaloide para levantarlo',anim:'bolo',fx:st=>st.ver.soplo==='cardio'?{ani:-8,eco:-4}:{ani:-3,eco:-3},nota:'Ramón tiene un soplo que nadie ha caracterizado; si es cardíaco, los fluidos rápidos lo sobrecargan.'}]},
   D:{h:()=>'Decaído, pero responde y camina un poco.',acc:[{t:'Anotar el estado mental para compararlo después',anim:'dolor',fx:{sab:1}},{t:'Seguir sin anotar',anim:'nada',fx:{}}]},
   E:{h:()=>'Temperatura rectal 37,8 °C. En el gato la normal es de 38,1 a 39,2 °C.',ref:['temp'],acc:[{...MANTA,fx:{per:3}},{t:'No abrigar por ahora',anim:'nada',fx:{}}]}},
  k0:{critico:'C',X:()=>({temp:'39,9',tllc:2,muc:'#f0d0d0',fr:40}),
   A:{h:()=>'Babea y tiene la boca roja por la estomatitis, pero el aire pasa.',acc:[NADA_A,INTUBA]},
   B:{h:()=>'Respira 40 veces por minuto, sin esfuerzo.',acc:[{t:'Sin oxígeno: respira bien',anim:'nada',fx:{}},{...O2FLOW,t:'Oxígeno a flujo libre mientras lo examinas',fx:{per:1}}]},
   C:{h:()=>'Mucosas pálidas y corazón rápido.',acc:[{...VIA,t:'Canular la vena cefálica y guardar sangre para el hemograma antes de tratar',set:['abc_via','abc_muestra'],fx:{sab:3,coo:2}},{t:'Sin vía por ahora',anim:'nada',fx:{}}]},
   D:{h:()=>'Muy decaído.',acc:[{t:'Anotar el estado mental para compararlo después',anim:'dolor',fx:{sab:1}},{t:'Seguir sin anotar',anim:'nada',fx:{}}]},
   E:{h:()=>'Temperatura rectal 39,9 °C: tiene fiebre. En el gato la normal es de 38,1 a 39,2 °C.',ref:['temp'],acc:[{t:'No abrigar y buscar la causa de la fiebre',anim:'nada',fx:{sab:2}},{...MANTA,fx:{per:-2}}]}}},
 crf:{
  gato:st=>st.ver.agente==='fcv'?{pelo:'#2a2624',raya:'#1a1614',panza:'#4a4440',ojo:'#e8d040'}:{pelo:'#8d929c',raya:'#5c616b',panza:'#d9d4cc',ojo:'#c9d65a'},
  k0:{critico:'B',X:st=>({temp:'40,1',tllc:2.5,muc:'#e8a0a8',fr:40}),
   A:{h:st=>st.ver.agente==='fcv'?'Pimienta tiene úlceras en la lengua y babea, pero el aire pasa.':'Greta tiene la nariz tapada con secreción espesa y respira por la boca.',
    acc:[{t:'Limpiar con suavidad ojos y nariz con suero tibio',anim:'limpia',set:['abc_limpia'],fx:{per:3},nota:'Limpiar ojos y nariz es parte del cuidado de enfermería que recomiendan las guías ABCD que cita el juego.'},{...NADA_A,t:'La vía aérea está permeable: sigues con la respiración'}]},
   B:{h:()=>'Respira 40 veces por minuto, con algo de esfuerzo.',acc:[{...O2FLOW,fx:{per:2,ani:1}},{t:'Nebulizar con suero fisiológico',anim:'nebu',set:['abc_nebu'],fx:{per:3},nota:'Nebulizar con suero fisiológico hidrata la vía aérea y suelta las secreciones (guías ABCD que cita el juego).'},{...O2MASK,fx:{per:-4}}]},
   C:{h:()=>'Mucosas secas y llenado capilar de 2,5 segundos: está deshidratada.',acc:[{...VIA,t:'Canular la vena cefálica para dar fluidos',fx:{ani:2,coo:1}},{t:'Sin vía por ahora',anim:'nada',fx:{}}]},
   D:{h:()=>'Decaída, pero alerta.',acc:[{t:'Anotar el estado mental para compararlo después',anim:'dolor',fx:{sab:1}},{t:'Seguir sin anotar',anim:'nada',fx:{}}]},
   E:{h:()=>'Temperatura rectal 40,1 °C: tiene fiebre. En el gato la normal es de 38,1 a 39,2 °C.',ref:['temp'],acc:[{t:'No abrigar',anim:'nada',fx:{}},{...MANTA,fx:{per:-2}}]}}},
 asma:(()=>{const crisis=(fr,temp)=>({critico:'B',X:st=>({temp,tllc:1.5,muc:has(st,'tarde')?'#c8a0b8':'#e8a0a8',fr}),
   A:{h:()=>'Respira con la boca abierta, pero el aire pasa: no hay ruidos en la garganta ni nada en la boca. El problema está más abajo, en los bronquios.',acc:[NADA_A,INTUBA]},
   B:{h:()=>'Respira '+fr+' veces por minuto con la boca abierta. Le cuesta botar el aire, empuja con la barriga y se oyen sibilancias. Así se ve una crisis de asma.',
    acc:[{...O2FLOW,fx:{ani:5,per:2},nota:'En la crisis de asma el gato se estabiliza primero con oxígeno y poca manipulación. '+O2FLOW.nota,s:['leefowler','lynch']},{...O2JAULA,fx:{ani:6,per:3,sab:-1},s:['leefowler','waddell']},{...O2MASK,fx:{per:-6,ani:-4},nota:'Se prefiere una mascarilla suelta a una ajustada, por la reinhalación de CO2, y el manejo estresante puede descompensar a un gato con dificultad respiratoria.',s:['leefowler','lynch']},{t:'Sin oxígeno: primero la radiografía',anim:'nada',fx:{ani:-6,per:-3},nota:'Se estabiliza con oxígeno antes de cualquier examen.',s:['leefowler']}]},
   C:{h:st=>'El corazón late a 210 por minuto'+(st.ver.corazon==='cmh'?', y se oye un ritmo de galope suave':', con ritmo regular y sin soplos')+'. Mucosas '+(has(st,'tarde')?'algo moradas':'rosadas')+', llenado capilar de 1,5 segundos.',
    acc:[{t:'Esperar a que el oxígeno la calme y canular la vena cefálica después',anim:'via',set:['abc_via'],fx:{coo:2,per:2},nota:'Lee-Fowler pide estabilizar con oxígeno y una sedación suave y poner una vía venosa si se puede. Los pasos del catéter son los del protocolo de la Universidad de Queensland.',s:['leefowler','uq']},{t:'Canular ya, sujetándola fuerte',anim:'via',set:['abc_via'],fx:{per:-5,ani:-3},nota:'Un gato con dificultad respiratoria puede descompensarse con el manejo estresante.',s:['lynch']},{t:'Sin vía por ahora: la terbutalina va bajo la piel',anim:'nada',fx:{},nota:'La terbutalina de la crisis se puede dar SC o IM, con efecto en unos 15 minutos.',s:['leefowler']}]},
   D:{h:()=>'Alerta y muy ansiosa. No se quiere acostar.',acc:[{t:'Manejo suave: luz baja, poco ruido y pocas personas',anim:'nada',fx:{per:3}},{t:'Examen neurológico completo ahora',anim:'nada',fx:{per:-3,sab:1}}]},
   E:{h:()=>'Temperatura rectal '+temp+' °C. En el gato la normal es de 38,1 a 39,2 °C.',ref:['temp'],acc:[{t:'No abrigar: la temperatura está normal',anim:'nada',fx:{}},{...MANTA,fx:{per:-1}}]}});
  return {gato:()=>({pelo:'#c8803e',raya:'#9a5a28',panza:'#f0dcc0',ojo:'#d8c040'}),a1:crisis(64,'38,6'),k0:crisis(58,'38,4')};})()
};
/* ---------- pantalla ---------- */
const fxDe=(a,st)=>typeof a.fx==='function'?a.fx(st):(a.fx||{});
function activo(caso,nodo,st){return ON&&!!(CFG[caso]&&CFG[caso][nodo])&&!(st.abcde&&st.abcde[nodo]&&st.abcde[nodo].fin);}
function srcs(ks,esc){return (ks||[]).map(k=>SRC[k]?'<a href="'+esc(SRC[k].u)+'" target="_blank" rel="noopener">'+esc(SRC[k].t)+'</a>':'').filter(Boolean).join(' · ');}
function efecto(fx,esc){const ks=Object.keys(fx||{}).filter(k=>fx[k]);if(!ks.length)return '';const nom=k=>{const i=(typeof IND!=='undefined'?IND:[]).find(x=>x.k===k);return i?i.n:k;};
 return '<div class="note">Efecto: '+ks.map(k=>esc(nom(k))+' '+(fx[k]>0?'+':'')+fx[k]).join(' · ')+'</div>';}
function escena(el,kind,titulo,pasos){el.innerHTML='<canvas width="192" height="108" role="img" aria-label="'+titulo+'"></canvas><span class="when">'+titulo+'</span><div class="cap" id="abCap"></div>';
 const cap=el.querySelector('#abCap');let last=-1;const P=pasos||[[0,'']];PX.cinePx(el.querySelector('canvas'),kind,T=>{const t=kind==='abc_via'?T%10:T;let ci=0;P.forEach((p,i)=>{if(t>=p[0])ci=i;});if(ci!==last){last=ci;cap.textContent=P[ci][1];}});}
function pantalla(h){const {b,el,st,n,esc}=h;const caso=h.caso;const C=CFG[caso][n.id];
 st.abcde=st.abcde||{};const S=st.abcde[n.id]=st.abcde[n.id]||{orden:[],acc:{},fase:'intro'};
 X=Object.assign({},X,{gato:CFG[caso].gato(st)},C.X?C.X(st):{});
 const guiado=(st.modo||'facil')==='facil';const quedan=ORDEN.filter(l=>!S.orden.includes(l));
 const tit=l=>l+' · '+LET[l][0]+' ('+LET[l][1]+')';
 const ir=()=>{h.save();pantalla(h);};
 if(S.fase==='intro'){escena(el,'abc_nada','Manejo inicial ABCDE',[[0,'Llega a la urgencia. Antes de decidir, lo examinas en orden.']]);
  b.innerHTML='<div class="who">Manejo inicial ABCDE</div><p class="txt">Antes de decidir el tratamiento, examinas al paciente con el ABCDE: <b>A</b> vía aérea (<i>airway</i>), <b>B</b> respiración (<i>breathing</i>), <b>C</b> circulación, <b>D</b> estado neurológico (<i>disability</i>) y <b>E</b> exposición y temperatura. El orden importa: primero lo que mata más rápido.</p><p class="note">'+(guiado?'En Fácil el juego te lleva letra por letra.':'En '+(st.modo==='dificil'?'Difícil':'Medio')+' eliges tú el orden. Revisar tarde lo urgente, o saltarte una letra, tiene consecuencias.')+' El Manual Veterinario MSD agrega una X al comienzo (XABCDE) por las hemorragias que hay que controlar antes que todo.</p><p class="note">Fuente: '+srcs(['msd'],esc)+'</p><div class="row"><button class="go" id="abGo">Empezar el ABCDE</button></div>';
  b.querySelector('#abGo').onclick=()=>{if(guiado){S.cur='A';S.orden.push('A');S.fase='eval';}else S.fase='elige';ir();};return;}
 if(S.fase==='elige'){escena(el,'abc_nada','Manejo inicial ABCDE',[[0,'¿Qué revisas ahora?']]);
  b.innerHTML='<div class="who">¿Qué revisas ahora?</div><p class="note">Ya revisaste: '+(S.orden.length?S.orden.map(l=>esc(LET[l][0])).join(', '):'nada todavía')+'.</p><div class="ch">'+quedan.map(l=>'<button data-l="'+l+'"><span class="l">'+l+'</span><span>'+esc(LET[l][0])+' <span class="note">('+LET[l][1]+')</span></span></button>').join('')+'</div>'+(S.orden.length?'<div class="row" style="margin-top:10px"><button class="ghost" id="abSalta">Pasar a decidir sin revisar lo que falta</button></div>':'');
  b.querySelectorAll('[data-l]').forEach(x=>x.onclick=()=>{S.cur=x.dataset.l;S.orden.push(S.cur);S.fase='eval';ir();});
  const sa=b.querySelector('#abSalta');if(sa)sa.onclick=()=>{S.fase='resumen';ir();};return;}
 if(S.fase==='eval'){const l=S.cur,L=C[l];escena(el,'abc_'+l,tit(l),PASOS[l]);
  b.innerHTML='<div class="who">'+esc(tit(l))+'</div><p class="txt">'+esc(L.h(st))+'</p>'+(L.ref?'<p class="note">Fuente: '+srcs(L.ref,esc)+'</p>':'')+'<div class="ask">¿Qué haces?</div><div class="ch">'+L.acc.map((a,i)=>'<button data-i="'+i+'"><span class="l">'+(i+1)+'</span><span>'+esc(a.t)+'</span></button>').join('')+'</div>';
  b.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>{const a=L.acc[+x.dataset.i];const fx=fxDe(a,st);h.apply(st,fx);(a.set||[]).forEach(f=>st.flags.push(f));S.acc[l]=+x.dataset.i;S.fx=fx;S.fase='accion';ir();});return;}
 if(S.fase==='accion'){const l=S.cur,a=C[l].acc[S.acc[l]];escena(el,'abc_'+(a.anim||l),esc(a.t),PASOS[a.anim]||[[0,a.t]]);
  const sig=guiado?ORDEN.find(x=>!S.orden.includes(x)):null;
  b.innerHTML='<div class="who">'+esc(tit(l))+'</div><p class="txt">'+esc(a.t)+'.</p>'+(a.nota?'<div class="real"><div class="k">Evidencia</div><div class="txt" style="margin:6px 0 0">'+esc(a.nota)+'</div>'+(a.s?'<div class="srcs">Fuente: '+srcs(a.s,esc)+'</div>':'')+'</div>':'')+efecto(S.fx,esc)+'<div class="row"><button class="go" id="abSig">'+(quedan.length?(guiado?'Seguir con '+sig+' · '+esc(LET[sig][0]):'Elegir lo que revisas ahora'):'Ver el resumen del ABCDE')+'</button><button class="ghost" id="abRep">Ver de nuevo</button></div>';
  b.querySelector('#abRep').onclick=()=>escena(el,'abc_'+(a.anim||l),esc(a.t),PASOS[a.anim]||[[0,a.t]]);
  b.querySelector('#abSig').onclick=()=>{if(!quedan.length)S.fase='resumen';else if(guiado){S.cur=sig;S.orden.push(sig);S.fase='eval';}else S.fase='elige';ir();};return;}
 if(S.fase==='resumen'){escena(el,'abc_nada','Resumen del ABCDE',[[0,'Con esto decides el tratamiento.']]);
  let msg=[];if(!S.pen){S.pen=true;let pf={};const pos=S.orden.indexOf(C.critico);
   if(!guiado&&C.critico&&(pos<0||pos>ORDEN.indexOf(C.critico))){const f=C.critico==='B'?{ani:-4,per:-2}:{ani:-3};Object.keys(f).forEach(k=>pf[k]=(pf[k]||0)+f[k]);S.msgOrden=pos<0?'No revisaste '+LET[C.critico][0].toLowerCase()+', que en este paciente era lo urgente.':'Revisaste '+LET[C.critico][0].toLowerCase()+' en el lugar '+(pos+1)+', y en este paciente era lo urgente.';}
   const falt=ORDEN.filter(x=>!S.orden.includes(x));if(falt.length){pf.sab=(pf.sab||0)-2*falt.length;S.msgFalta='Te saltaste: '+falt.map(x=>LET[x][0].toLowerCase()).join(', ')+'.';}
   if(Object.keys(pf).length){h.apply(st,pf);S.pfx=pf;}st.flags.push(falt.length?'abcde_incompleto':'abcde_completo');}
  const filas=S.orden.map(l=>'<li><b>'+l+' · '+esc(LET[l][0])+':</b> '+esc(C[l].acc[S.acc[l]]?C[l].acc[S.acc[l]].t:'sin acción')+'</li>').join('');
  b.innerHTML='<div class="who">Resumen del ABCDE</div><ul>'+filas+'</ul>'+(S.msgOrden?'<p class="txt">'+esc(S.msgOrden)+'</p>':'')+(S.msgFalta?'<p class="txt">'+esc(S.msgFalta)+'</p>':'')+(S.pfx?efecto(S.pfx,esc):'')+'<div class="row"><button class="go" id="abFin">Seguir con la decisión</button></div>';
  b.querySelector('#abFin').onclick=()=>{S.fin=true;h.save();h.sigue();};return;}}
return {on:ON,activo,pantalla,CFG,SRC};
})();

VX.HI.on=true;
return {PX3,ARTE_V2,VX};};
