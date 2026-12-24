const PX=(()=>{
/* Escenas pixel art animadas (192x108). Personajes 12x16 con contorno, generados con los mismos rasgos que los retratos. */
let x,loop=0,lastPlace='',lastW='',t0=0;
const R=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};
const sh=(hex,f)=>{const n=parseInt(hex.slice(1),16);const m=v=>Math.max(0,Math.min(255,Math.round(f>1?v+(255-v)*(f-1):v*f)));return '#'+[n>>16,(n>>8)&255,n&255].map(v=>m(v).toString(16).padStart(2,'0')).join('');};
const OUT='#14101a';
const BASE=['....hhhh....','...hhhhhh...','..hhhhhhhh..','..hssssssh..','..ssessess..','..ssssssss..','...ssmmss...','....ssss....','..cccccccc..','.cccccccccc.','.cccccccccc.','.wccccccccw.','..pppppppp..','..ppp..ppp..','..ppp..ppp..','..kkk..kkk..'];
const WALK=[['..ppp..pp...','.ppp....pp..','.kkk....kk..'],['...pp..ppp..','..pp....ppp.','..kk....kkk.']];
let TU={piel:'#e0b08a',pelo:'#5a3b26',ropa:'#2f6f8f',peinado:'corto',extra:['credencial']};
const P=k=>typeof k==='object'?k:k==='tu'?TU:(typeof RETRATOS!=='undefined'&&RETRATOS.PJ[k])||null;
/* devuelve una grilla 14x21 (con borde) del personaje en un cuadro de animación */
function grid(p,f){const H=19,W=12;const g=Array.from({length:H},()=>Array(W).fill(null));
 const set=(r,c,v)=>{if(r>=0&&r<H&&c>=0&&c<W)g[r][c]=v;};
 let rows=BASE.slice();if(f.walk)rows=rows.slice(0,13).concat(WALK[f.walk-1]);
 if(p.edad==='nino'){rows.splice(13,1);rows.splice(10,1);}
 const S=p.piel,Hc=p.pelo,C=p.ropa,PAN='#2b3550',SHO='#1b1b22';
 const col={h:Hc,s:S,e:f.blink?sh(S,.7):'#20160f',m:f.talk?'#3a1a1a':sh(S,.72),c:C,w:S,p:PAN,k:SHO};
 const off=3+(p.edad==='nino'?2:0);
 rows.forEach((row,j)=>{const hb=(j<=7&&f.nod)?1:0;for(let i=0;i<W;i++){const ch=row[i];if(ch!=='.')set(off+j+hb,i,col[ch]);}});
 const T=(j,i,v)=>set(off+j+((j<=7&&f.nod)?1:0),i,v);
 const st=p.peinado||'corto',ex=p.extra||[],viejo=p.edad==='viejo';
 if(st==='largo'){for(let j=3;j<=10;j++){T(j,1,Hc);T(j,10,Hc);}}
 if(st==='bob'){for(let j=3;j<=6;j++){T(j,1,Hc);T(j,10,Hc);}}
 if(st==='mono'){T(-1,4,Hc);T(-1,5,Hc);T(-1,6,Hc);T(-1,7,Hc);T(-2,5,Hc);T(-2,6,Hc);}
 if(st==='coletas'){for(let j=2;j<=4;j++){T(j,0,Hc);T(j,1,Hc);T(j,10,Hc);T(j,11,Hc);}}
 if(st==='trenza'){for(let j=3;j<=10;j++)T(j,10,j%2?sh(Hc,.75):Hc);}
 if(st==='calvo'){for(let i=0;i<12;i++){T(0,i,null);T(1,i,null);}for(let i=3;i<9;i++)T(2,i,S);}
 const hat=(c,rowsHat)=>rowsHat.forEach(([j,a,b])=>{for(let i=a;i<=b;i++)T(j,i,c);});
 if(st==='gorro'){const c=p.gorro||'#2f6f8f';hat(c,[[-1,4,7],[0,3,8],[1,2,9],[2,2,9]]);}
 if(st==='jockey'){const c=p.gorro||'#2d5f9a';hat(c,[[0,3,8],[1,2,9],[2,2,11]]);}
 if(st==='casco'){hat('#f2d23a',[[-2,4,7],[-1,3,8],[0,2,9],[1,1,10],[2,1,10]]);T(-2,5,'#d6b52a');T(-2,6,'#d6b52a');}
 if(st==='paja'){hat('#d8bd78',[[-2,4,7],[-1,3,8],[0,3,8]]);hat('#6b4a30',[[1,3,8]]);hat('#d8bd78',[[2,0,11]]);}
 if(ex.includes('bata')){for(let j=8;j<=11;j++)for(let i=1;i<=10;i++){const v=rows[j][i];if(v==='c')T(j,i,'#f4f4f2');}T(8,5,C);T(8,6,C);T(9,5,C);T(9,6,C);T(10,5,C);T(10,6,C);}
 if(ex.includes('esteto')){T(9,4,'#3b5c8c');T(10,4,'#3b5c8c');T(10,7,'#3b5c8c');T(9,7,'#3b5c8c');}
 if(ex.includes('chaleco')){for(let j=8;j<=11;j++){T(j,2,'#f2d23a');T(j,9,'#f2d23a');}for(let i=2;i<=9;i++)T(10,i,'#e9e9e9');}
 if(ex.includes('delantal')){for(let j=10;j<=12;j++)for(let i=3;i<=8;i++)T(j,i,p.delantal||'#f0c94a');}
 if(ex.includes('poncho')){for(let i=1;i<=10;i++){T(9,i,i%3?C:sh(C,.7));T(11,i,i%2?sh(C,.8):C);}}
 if(ex.includes('blazer')){T(8,5,'#e9e4dc');T(8,6,'#e9e4dc');T(9,5,'#e9e4dc');T(9,6,'#e9e4dc');}
 if(ex.includes('lentes')){T(4,3,'#2a2a33');T(4,5,'#2a2a33');T(4,6,'#2a2a33');T(4,8,'#2a2a33');}
 if(ex.includes('barba')){T(5,2,Hc);T(5,9,Hc);for(let i=3;i<=8;i++)T(6,i,Hc);T(7,4,Hc);T(7,5,Hc);T(7,6,Hc);T(7,7,Hc);if(f.talk){T(6,5,'#3a1a1a');T(6,6,'#3a1a1a');}}
 if(ex.includes('bigote')){const b=viejo?'#d9d4cc':sh(Hc,.9);T(6,4,b);T(6,7,b);if(!f.talk){T(6,5,b);T(6,6,b);}}
 if(ex.includes('placa')||ex.includes('credencial'))T(9,8,ex.includes('placa')?'#c9a227':'#e9eef2');
 /* sombreado y contorno */
 const o=Array.from({length:H+2},()=>Array(W+2).fill(null));
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){const c=g[j][i];if(!c)continue;const r=i+1<W&&g[j][i+1];o[j+1][i+1]=r?c:sh(c,.78);}
 for(let j=0;j<H+2;j++)for(let i=0;i<W+2;i++){if(o[j][i])continue;const n=(a,b)=>a>=0&&a<H+2&&b>=0&&b<W+2&&o[a][b]&&o[a][b]!==OUT;if(n(j,i-1)||n(j,i+1)||n(j-1,i)||n(j+1,i))o[j][i]=OUT;}
 return o;}
function spr(k,a,b,f){const p=P(k);if(!p)return;const o=grid(p,f||{});const W=o[0].length;
 for(let j=0;j<o.length;j++)for(let i=0;i<W;i++){const c=o[j][i];if(c)R(a+(f&&f.flip?W-1-i:i),b+j,1,1,c);}
 R(a+2,b+o.length-1,W-4,1,'rgba(0,0,0,.22)');}
/* fondo */
function sky(t){R(0,40,192,26,'#f2d9b2');['#5f9fd8','#78b0e0','#93c1e6','#b4d2e8','#d8dfdf','#f2d9b2'].forEach((c,i)=>R(0,i*8,192,8,c));R(150,10,8,8,'#fff4cf');R(148,12,12,4,'#fff4cf');R(152,8,4,12,'#fff4cf');
 [[10,8,.25],[90,15,.15],[150,4,.2]].forEach(([a,b,v])=>{const cx=Math.round(((a+t*v)%240+240)%240)-30;R(cx,b,18,3,'#f7f9fb');R(cx+4,b-2,9,2,'#f7f9fb');R(cx+2,b+3,14,1,'#dde6ee');});}
function mts(){for(let i=0;i<192;i++){const t=Math.abs(((i+20)%64)-32);const h=18+t;R(i,30+h*.6|0,1,70,'#9aa8c4');}for(let i=0;i<192;i++){const t=Math.abs(((i+5)%48)-24);R(i,44+t*.7|0,1,60,'#71809e');}for(let i=0;i<192;i++){const t=Math.abs(((i+40)%64)-32);if(t<4)R(i,30+(18+t)*.6|0,1,2,'#ffffff');}}
let RIO='#a5562a';
function river(y0,t){const hi=sh(RIO,1.3),lo=sh(RIO,.7);for(let i=0;i<192;i++){const y=y0+Math.round(Math.sin((i+t*1.5)/14)*2);R(i,y,1,6,RIO);if(((i+t*3)*7)%23===0)R(i,y+1,2,1,hi);if(((i+t*2)*5)%29===0)R(i,y+4,2,1,lo);}}
function city(t){R(0,62,192,46,'#4b5268');const b=[[2,30],[20,22],[34,38],[52,26],[66,44],[84,24],[100,34],[116,28],[132,40],[150,22],[166,32],[180,26]];b.forEach(([a,h])=>{R(a,72-h,14,h,'#38405a');R(a,72-h,2,h,'#2b3247');for(let y=72-h+3;y<70;y+=5)for(let k=0;k<3;k++)R(a+4+k*3,y,2,2,((a+y+k+(t>>4))%5)?'#5b6580':'#f2d98a');});R(0,94,192,12,'#3a3f52');for(let i=0;i<192;i+=16)R((i+t*2)%200-8,100,8,1,'#c9c9c9');
 const cx=((t*3)%260)-40;R(cx,97,16,5,'#c8412f');R(cx+3,94,9,3,'#c8412f');R(cx+4,95,3,2,'#9cc6e4');R(cx+8,95,3,2,'#9cc6e4');R(cx+2,102,3,2,'#111');R(cx+11,102,3,2,'#111');}
function clinic(t){city(t);R(70,44,52,20,'#eef1f3');R(70,44,52,4,'#2f6f8f');const on=(t>>2)%2;R(93,50,6,2,on?'#e8573f':'#b5402e');R(95,48,2,6,on?'#e8573f':'#b5402e');R(92,56,8,8,'#5b6a80');for(let i=0;i<3;i++){R(74+i*6,52,4,4,'#9cc6e4');R(104+i*6,52,4,4,'#9cc6e4');}}
function farm(t){R(0,62,192,46,'#8fae54');R(0,62,192,3,'#a8c46b');for(let i=0;i<192;i+=16){R(i+2,56,2,10,'#7a5634');}R(0,58,192,1,'#7a5634');R(140,44,30,18,'#e9dcc2');R(138,40,34,4,'#b0472c');R(142,36,26,4,'#b0472c');R(146,32,18,4,'#b0472c');R(152,52,6,10,'#6a4628');
 for(let i=0;i<192;i+=9){const s=Math.round(Math.sin((i+t)/6));R(i+3,64+(i%5),1,2,'#6f8f3e');R(i+4+s,63+(i%5),1,1,'#6f8f3e');}river(96,t);}
function market(t,st){R(0,62,192,46,'#9e978a');[[6,'#c8412f'],[54,'#2f7d4f'],[102,'#2d5f9a'],[150,'#c8412f']].forEach(([a,c])=>{for(let k=0;k<6;k++)R(a+k*6,50+((k+(t>>2))%2),6,5,k%2?'#f4efe6':c);R(a+1,55,1,14,'#5b5145');R(a+34,55,1,14,'#5b5145');R(a,66,36,6,'#a0784c');for(let k=0;k<6;k++)R(a+3+k*5,64,3,3,['#d6452f','#f0c94a','#6aa84f','#e88a2a','#7a4fa0','#6aa84f'][k]);});
 const n=st?(st.ind.con>=60?3:st.ind.con>=40?2:st.ind.con>=25?1:0):2;for(let q=0;q<n;q++){const v=q%2?-1:1;const span=230,pos=((t*(0.8+q*.3)+q*70)%span);const px=v>0?pos-20:span-20-pos;spr(GENTE[q],px,74,{walk:1+((t>>1)%2),flip:v<0});}}
const GENTE=[{piel:'#d9a47e',pelo:'#3a2a1f',ropa:'#7a4fa0',peinado:'largo',extra:[]},{piel:'#b8805a',pelo:'#222',ropa:'#2f7d4f',peinado:'jockey',gorro:'#c8412f',extra:[]},{piel:'#e4b894',pelo:'#a2622e',ropa:'#d6452f',peinado:'mono',extra:['delantal'],delantal:'#f4efe6'}];
function lake(t,st){R(0,62,192,46,'#7f9d5a');const w=st&&st.ind.eco<45?'#7d6a3a':'#5d8fa8';for(let i=20;i<172;i++){const h=Math.round(9*Math.sqrt(1-((i-96)/76)**2));R(i,86-h,1,h*2,w);if(((i+t*2)%17)===0)R(i,86-h+2+(i%5),3,1,sh(w,1.3));}
 for(let i=10;i<192;i+=23){R(i,76,1,8,'#4f6e33');R(i+2,74,1,10,'#4f6e33');R(i+1+((t>>2)%2),73,1,2,'#8a5a34');}}
/* ---------- fondos y animales de VIBRA: H5N1 ---------- */
function sea(y0,t,st){const e=st?st.ind.eco:60,c=e>=55?'#2f6f9f':e>=35?'#3d6f8a':'#4b6a78';R(0,y0,192,108-y0,c);for(let y=y0+2;y<108;y+=4)for(let i=0;i<192;i+=12){const o=(i+t*2+y*3)%24;if(o<6)R((i+o)%192,y,5,1,sh(c,1.35));}}
function sand(y0,h){R(0,y0,192,h,'#d9c79a');R(0,y0,192,2,'#efe0b6');for(let i=0;i<192;i+=9)R(i+((i*7)%5),y0+4+((i*3)%Math.max(2,h-6)),2,1,'#c2ae80');}
function surf(y,t){for(let i=0;i<192;i++){const k=Math.round(Math.sin((i+t*2)/9)*1.5);R(i,y+k,1,1,'#f4f8fb');}}
function boat(a,b,c,t){const by=b+((t>>2)%2);R(a,by+4,26,1,OUT);R(a+1,by,24,4,c);R(a+3,by+3,20,2,sh(c,.7));R(a+11,by-8,1,8,'#3a2a1f');R(a+12,by-7,7,6,'#f4f1ea');}
function caleta(t,st){sea(54,t,st);surf(74,t);sand(76,32);boat(12,62,'#c8412f',t);boat(48,64,'#2d5f9a',t+5);R(150,60,30,16,'#b9a27a');R(148,58,34,3,'#6b4a30');R(160,66,6,10,'#5a3b26');}
function playa(t,st){sea(54,t,st);surf(74,t);sand(76,32);R(160,62,1,14,'#6b4a30');R(154,58,14,6,'#e9eef2');R(156,60,10,1,'#d64a3a');R(156,62,7,1,'#d64a3a');[[12,90],[30,96],[170,94]].forEach(([a,b])=>{R(a,b,10,1,'#e8573f');R(a+4,b-6,1,6,'#5b5145');R(a,b-8,10,3,['#f0c94a','#2f9fd8','#e8573f'][(a>>3)%3]);});}
function costa(t,st){sea(56,t,st);surf(72,t);for(let i=0;i<192;i++){const h=8+Math.round(Math.abs(Math.sin(i/11))*10);R(i,74,1,h,'#8a7a66');R(i,74,1,1,'#a08f78');}R(0,88,192,20,'#d9c79a');}
function shed(a,b,w){R(a,b,w,16,'#e9e4dc');R(a-2,b-4,w+4,4,'#8a93a3');R(a,b-2,w,2,'#a3acba');for(let i=a+4;i<a+w-4;i+=8)R(i,b+5,4,3,'#5b6a80');}
function plantel(t,st){R(0,62,192,46,'#9aa06a');R(0,62,192,2,'#b0b47c');shed(10,46,70);shed(96,46,70);R(0,92,192,16,'#8a8270');for(let i=0;i<192;i+=24)R(i+6,82,1,10,'#6b5844');R(0,84,192,1,'#c9c9c9');const tx=((t*2)%260)-40;R(tx,95,22,7,'#e9e9e9');R(tx+16,92,8,5,'#2f6f8f');R(tx+2,102,4,2,'#111');R(tx+16,102,4,2,'#111');}
function hospital(t,st){clinic(t);R(118,40,22,6,'#e9eef2');R(120,41,18,4,'#2f6f8f');}
function jardin(t,st){R(0,62,192,46,'#6f9a4a');for(let i=0;i<192;i+=26){R(i+4,40,4,24,'#6b4a30');R(i-2,30,16,14,'#3f7a3a');R(i,26,12,6,'#4f8a44');}const w=st&&st.ind.ani<45?'#7d7a5a':'#5d8fa8';for(let i=50;i<150;i++){const h=Math.round(7*Math.sqrt(1-((i-100)/50)**2));R(i,88-h,1,h*2,w);if(((i+t*2)%13)===0)R(i,88-h+2,3,1,sh(w,1.3));}R(10,70,30,3,'#c2ae80');R(150,70,34,3,'#c2ae80');}
function traspatio(t,st){farm(t);R(28,58,30,14,'#a0784c');R(26,55,34,3,'#6b4a30');for(let i=30;i<56;i+=3)R(i,60,1,12,'#5a3b26');R(36,64,10,8,'#3a2a1f');}
function radio(t,st){city(t);R(150,20,2,44,'#c9c9c9');for(let y=20;y<64;y+=6){R(146,y,10,1,'#9aa0aa');}const on=(t>>2)%2;R(149,17,4,3,on?'#e8573f':'#7a2a20');}
function sala(t,st){R(0,0,192,108,'#3a4660');for(let x=0;x<192;x+=16)R(x,0,8,62,'#34405a');R(20,8,60,30,'#2a2f3e');R(22,10,56,26,'#e9eef2');R(26,14,30,2,'#2f6f8f');R(26,20,40,1,'#9aa0aa');R(26,24,36,1,'#9aa0aa');R(60,14,14,14,'#c8412f');R(62,16,10,10,'#f2d23a');R(0,62,192,46,'#5a4a3a');R(30,74,132,8,'#6b4a30');R(30,74,132,2,'#8a6440');}
function hen(a,b,c,t,ph,dead){if(dead){shp([[a,b+3,6,2,c]]);R(a+6,b+4,1,1,'#d64a3a');R(a-1,b+4,1,1,'#e0b03a');return;}const k=((t+ph)>>2)%6,pk=k===0||k===3;R(a,b+6,7,1,'rgba(0,0,0,.18)');shp([[a,b+1,6,4,c],[a+5,b-1+(pk?2:0),2,3,c]]);R(a+5,b-2+(pk?2:0),2,1,'#d64a3a');R(a+7,b+(pk?2:0),1,1,'#e0b03a');R(a+6,b+(pk?2:0),1,1,'#20160f');R(a+1,b+5,1,1,'#e0b03a');R(a+4,b+5,1,1,'#e0b03a');R(a-1,b,1,2,sh(c,.8));}
function duck(a,b,t,ph,dead){if(dead){shp([[a,b+3,7,2,'#8a6a40']]);R(a+7,b+4,2,1,'#e0b03a');return;}const dx=Math.round(Math.sin((t+ph)/14)*6);shp([[a+dx,b+1,7,3,'#8a6a40'],[a+dx+5,b-2,3,3,'#2f6f3f']]);R(a+dx+8,b-1,2,1,'#e0b03a');R(a+dx+6,b-1,1,1,'#111');}
function pelican(a,b,t,ph,dead){if(dead){shp([[a,b+4,10,3,'#8f8c86']]);R(a+10,b+5,5,1,'#e0b03a');R(a-2,b+5,2,1,'#5b5145');return;}const fl=((t+ph)>>2)%2;shp([[a,b,9,5,'#8f8c86'],[a+7,b-4,3,4,'#e9e4dc']]);R(a+10,b-3,6,2,'#e0b03a');R(a+10,b-1,4,2,'#c99a2a');R(a+8,b-3,1,1,'#111');R(a+1,b+5,1,2,'#5b5145');R(a+6,b+5,1,2,'#5b5145');if(fl)R(a+1,b+1,6,1,'#6f6c66');}
function lobo(a,b,t,ph,sick){const br=((t+ph)>>3)%2;R(a,b+8,26,1,'rgba(0,0,0,.2)');if(sick){shp([[a,b+3,22,5,'#6b4a30'],[a+20,b+1,6,4,'#6b4a30']]);R(a+24,b+2,1,1,'#111');R(a+26,b+4,2,1,'#e9eef2');if(br)R(a+4,b+2,14,1,'#7d5a3a');return;}shp([[a,b+2,20,6,'#7d5a3a'],[a+16,b-4,5,7,'#7d5a3a'],[a+19,b-6,6,4,'#7d5a3a'],[a+2,b+7,5,2,'#5a3b26']]);R(a+23,b-5,1,1,'#111');R(a+25,b-4,1,1,'#2a1d16');R(a+20,b-6+br,1,1,'#9a7a5a');}
function penguin(a,b,t,ph,dead){if(dead){shp([[a,b+5,7,2,'#1f1f22']]);R(a+1,b+5,5,1,'#e9e9e9');return;}const w=((t+ph)>>2)%2;shp([[a,b,5,8,'#1f1f22']]);R(a+1,b+2,3,5,'#f4f4f0');R(a+1,b+1,3,1,'#1f1f22');R(a+3,b,2,1,'#e0b03a');R(a+(w?0:4),b+3,1,3,'#2a2a33');R(a+1,b+8,1,1,'#e8a0a0');R(a+3,b+8,1,1,'#e8a0a0');}
/* ---------- AHXN-25: laguna de riego, predios porcinos, CESFAM, laboratorio ---------- */
const semDe=st=>{if(st&&typeof st.node==='string'&&st.node[0]==='_')return +st.node.slice(1);if(!st||typeof NODES==='undefined')return 1;const n=NODES.find(x=>x.id===st.node);return n&&n.sem?n.sem:1;};
const AMB=w=>(typeof DATOS!=='undefined'?DATOS.ambiente[Math.max(1,Math.min(20,w))-1]:[w,20,0,50,400,10,4]);
function coot(a,b,t,ph,dead){if(dead){shp([[a,b+3,6,2,'#2a2a30']]);R(a+6,b+4,1,1,'#e9e9e9');return;}const dx=Math.round(Math.sin((t+ph)/12)*5);shp([[a+dx,b+1,6,3,'#2a2a30'],[a+dx+4,b-2,3,3,'#2a2a30']]);R(a+dx+6,b-1,1,1,'#f2f2f2');R(a+dx+5,b-2,1,1,'#c8412f');}
function pig(a,b,t,ph,sick){const k=((t+ph)>>2)%8;const c=sick?'#d9a29a':'#f0b9b0',d=sh(c,.8);R(a,b+7,12,1,'rgba(0,0,0,.18)');
 const cough=sick&&k===0;shp([[a,b,10,5,c],[a+9,b-1+(cough?1:0),4,4,c]]);R(a+12,b+1+(cough?1:0),2,2,d);R(a+12,b+1+(cough?1:0),1,1,'#7a4a44');R(a+10,b+(cough?1:0),1,1,'#20160f');R(a+9,b-2,2,1,d);
 R(a+1,b+5,1,2,d);R(a+3,b+5,1,2,d);R(a+6,b+5,1,2,d);R(a+8,b+5,1,2,d);R(a-1,b+1,1,1,d);R(a-2,b,1,1,d);
 if(cough){R(a+14,b,1,1,'#e9eef2');R(a+15,b-1,1,1,'#e9eef2');}if(sick&&k>5)R(a+2,b+1,6,1,sh(c,.9));}
function pen(a,b,w){for(let i=a;i<=a+w;i+=4)R(i,b-6,1,8,'#7a5634');R(a,b-5,w,1,'#9a7650');R(a,b-1,w,1,'#9a7650');}
function laguna(t,st){const w=semDe(st),A=AMB(w),lvl=A[3];R(0,62,192,46,'#a7a467');R(0,62,192,2,'#bdb87a');
 const rx=Math.round(22+50*lvl/57.5),ry=Math.round(4+7*lvl/57.5),cx=118,cy=96;
 for(let i=cx-74;i<cx+74;i++){const h=Math.round(12*Math.sqrt(Math.max(0,1-((i-cx)/74)**2)));R(i,cy-h,1,h*2,'#8a7650');if((i*7)%11===0)R(i,cy-h+3+(i%5),2,1,'#6f5d3d');}
 const wc=st&&st.ind.eco<40?'#6f7a4a':st&&st.ind.eco<55?'#55849a':'#4f8fb8';
 for(let i=cx-rx;i<cx+rx;i++){const h=Math.round(ry*Math.sqrt(Math.max(0,1-((i-cx)/rx)**2)));R(i,cy-h,1,h*2,wc);if(((i+t*2)%17)===0)R(i,cy-h+2+(i%4),3,1,sh(wc,1.3));}
 for(let k=0;k<12;k++){const rxk=cx-rx-4+k*((2*rx+8)/11);if(k%3===1)continue;R(rxk|0,cy-ry-6,1,6,'#4d6b3a');R((rxk|0)+2,cy-ry-5,1,5,'#5d7b44');}
 R(176,70,16,4,'#9aa3ad');R(178,66,4,8,'#6b7380');R(184,74,8,34,'#7f9aa8');R(185,74,6,34,wc);
 const nA=Math.min(9,Math.round(A[4]/75)),nM=Math.min(8,Math.round(A[5]/5));
 for(let k=0;k<nA;k++){const x0=cx-rx+10+((k*37)%Math.max(10,2*rx-24)),y0=cy-ry+3+((k*5)%Math.max(2,2*ry-6));if(k%2)duck(x0,y0,t,k*4,false);else coot(x0,y0,t,k*3,false);}
 for(let k=0;k<nM;k++){const side=k%2?1:-1;const x0=cx+side*(rx+4+((k*7)%14)),y0=cy-6+((k*5)%12);if(x0>4&&x0<170){if(k%3)duck(x0,y0,t,k,true);else coot(x0,y0,t,k,true);}}}
function porcino(t,st){farm(t);pen(20,90,60);pen(96,90,50);const sick=st&&st.ind.ani<55;
 pig(26,84,t,0,sick);pig(44,88,t,5,false);pig(62,84,t,9,sick&&st.ind.ani<45);pig(104,86,t,3,sick);pig(124,88,t,7,false);
 hen(160,92,'#c8743a',t,0,st&&st.ind.ani<40);hen(172,96,'#f4efe6',t,5,false);duck(150,98,t,2,false);}
function cesfam(t,st){farm(t);R(66,40,64,26,'#eef1f3');R(64,36,68,5,'#3f7a4f');const on=(t>>2)%2;R(95,44,6,2,on?'#e8573f':'#b5402e');R(97,42,2,6,on?'#e8573f':'#b5402e');R(92,54,12,12,'#5b6a80');for(let i=0;i<3;i++){R(70+i*7,48,5,5,'#9cc6e4');R(108+i*7,48,5,5,'#9cc6e4');}R(66,66,64,2,'#c9c3b2');}
function lab(t,st){R(0,0,192,108,'#dfe6ea');for(let x=0;x<192;x+=24)R(x,0,1,64,'#cfd7dc');R(0,64,192,44,'#b9c3c9');
 R(10,40,80,6,'#8a939b');R(12,46,4,18,'#6f7880');R(84,46,4,18,'#6f7880');
 [[16,34,'#4f8fb8'],[24,32,'#e8573f'],[32,34,'#7ad06b'],[40,33,'#f0c94a']].forEach(([a,b,c],i)=>{R(a,b,4,6,'#e9eef2');R(a,b+3+((t+i)>>3)%2,4,3-((t+i)>>3)%2,c);});
 R(110,20,70,40,'#2a2f3e');R(112,22,66,36,'#0f1a2a');for(let k=0;k<8;k++){const h=4+((k*13+(t>>2))%18);R(116+k*8,54-h,5,h,['#4fb7e8','#e8573f','#7ad06b','#f0c94a'][k%4]);}
 R(140,64,40,10,'#8a939b');R(150,58,20,6,'#e9eef2');}
const FONDOS={laguna,porcino,cesfam,lab,municipio:city,clinica:clinic,predio:farm,lecheria:farm,feria:market,humedal:lake,caleta,playa,costa,plantel,hospital,jardin,traspatio,radio,sala};
const shp=L=>{L.forEach(p=>{if(!p[5])R(p[0]-1,p[1]-1,p[2]+2,p[3]+2,OUT);});L.forEach(p=>R(p[0],p[1],p[2],p[3],p[4]));};
const HORN='#6b5844',LEG='#5a4a3a';
function goatShape(a,b,c,mode,t,ph,leg){const L=[[a,b,9,4,c],[a+9,b,1,2,c],[a+1,b+4,1,3,LEG],[a+7,b+4,1,3,LEG]];
 if(mode==='walk'&&leg){L[2]=[a+2,b+4,1,3,LEG];L[3]=[a+6,b+4,1,3,LEG];}
 if(mode==='drink'||mode==='eat')L.push([a-3,b+3,3,3,c]);else L.push([a-3,b-2,3,3,c]);
 R(a,b+8,9,1,'rgba(0,0,0,.18)');shp(L);R(a,b,9,1,sh(c,1.12));R(a+1,b+3,8,1,sh(c,.85));
 if(mode==='drink'||mode==='eat'){R(a-2,b+1,1,2,HORN);R(a-3,b+4,1,1,'#20160f');}else{R(a-2,b-4,1,2,HORN);R(a-3,b-1,1,1,'#20160f');R(a-4,b,1,1,sh(c,.8));}}
function goat(a,b,lie,c,t,ph){if(lie){R(a,b+7,10,1,'rgba(0,0,0,.2)');shp([[a,b+3,10,3,c],[a-3,b+3,3,3,c]]);R(a-2,b+2,1,1,HORN);R(a-3,b+4,1,1,'#20160f');R(a,b+3,10,1,sh(c,1.1));
 const fx=a+3+Math.round(Math.sin((t+ph)/2)*3),fy=b-1+Math.round(Math.cos((t+ph)/3)*2);R(fx,fy,1,1,'#111');R(fx+4,fy+1+((t>>1)%2),1,1,'#111');return;}
 const eat=((t+ph)>>3)%3===0;goatShape(a,b,c,eat?'eat':'stand',t,ph,0);}
function goatDrink(a0,b0,c,t,ph,sick){const P=96,k=((t+ph)%P);let a=a0,b=b0,mode='walk';
 if(k<20){a=a0-k;b=b0+Math.round(k*0.45);}else if(k<64){a=a0-20;b=b0+9;mode='drink';}else if(k<84){const u=k-64;a=a0-20+u;b=b0+9-Math.round(u*0.45);}else mode='stand';
 goatShape(a,b,c,mode,t,ph,(t>>1)%2);
 if(mode==='drink'){const r=((t>>1)%6);R(a-5-r,b+7,1,1,'#e8f2f8');R(a-1+r,b+7,1,1,'#e8f2f8');if(sick&&((t>>3)%2))R(a+2,b-3,1,1,'#ffffff');}}
function cow(a,b,c,t,ph){const sp='#2a2420';R(a,b+10,16,1,'rgba(0,0,0,.18)');const sw=Math.round(Math.sin((t+ph)/2)*1.5);
 shp([[a,b,14,6,c],[a+14,b-2,4,4,c],[a+2,b+6,2,4,'#4a3d32'],[a+10,b+6,2,4,'#4a3d32'],[a-1,b+1,1,4,c]]);R(a,b,14,1,sh(c,1.1));
 if(c!=='#3b2f2a'){R(a+3,b+1,3,2,sp);R(a+9,b+3,3,2,sp);}R(a+15,b-3,1,1,HORN);R(a+17,b-3,1,1,HORN);R(a+16,b-1+((t+ph)>>3)%2,1,1,'#20160f');R(a+16,b+1,2,1,'#e8a0a0');R(a-2+sw,b+5,1,2,sp);}
function swan(a,b,dead,t,ph){if(dead){shp([[a,b+2,8,2,'#e7e4dc']]);R(a+8,b+3,3,1,'#1d1d1d');const fx=a+3+Math.round(Math.sin((t+ph)/2)*3);R(fx,b-1,1,1,'#111');R(fx+3,b,1,1,'#111');return;}
 const dx=Math.round(Math.sin((t+ph)/18)*12),bb=((t+ph)>>3)%2;R(a+dx-1,b+4+bb,10,1,'rgba(255,255,255,.3)');shp([[a+dx,b+bb,8,3,'#f2f0ea'],[a+dx+6,b-5+bb,1,5,'#1d1d1d']]);R(a+dx,b+bb,8,1,'#ffffff');R(a+dx+6,b-6+bb,2,1,'#d43f2a');}
function bubble(a,b,t){R(a-1,b-10,14,8,'#fff');R(a,b-11,12,1,'#fff');R(a+3,b-2,3,2,'#fff');const d=(t>>2)%4;for(let i=0;i<3;i++)R(a+2+i*4,b-7,2,2,i<d?'#1c2240':'#c9cfdc');}
/* animación */
function heron(a,b,sick,t){const k=t%48,st=k<30?0:k<36?1:k<42?2:3;const G='#9aa6b2',D='#5b6672';
 if(sick){shp([[a,b+8,10,3,G]]);R(a+10,b+9,4,1,D);R(a-2,b+9,2,1,'#e0b03a');return;}
 R(a+3,b+8,1,8,'#6b5844');R(a+6,b+8,1,8,'#6b5844');shp([[a,b+2,10,6,G]]);R(a+1,b+3,7,1,D);
 const nx=st===0?a+8:a+9,ny=st===0?b-6:st===1?b-2:st===2?b+3:b-4;R(a+8,Math.min(b+2,ny),2,Math.abs(b+2-ny)+1,G);
 R(nx,ny-2,4,3,'#e9eef2');R(nx+1,ny-2,2,1,'#1d1d1d');R(nx+4,ny-1,4,1,'#e0b03a');
 if(st===3){R(nx+7,ny-1,3,2,'#c0c8cf');R(nx+9,ny,1,1,'#7d8a96');}
 if(st===2){R(nx+3,ny+3,1,1,'#ffffff');R(nx+6,ny+2,1,1,'#ffffff');}}
function frame(cv,place,w,st,ts){const t=Math.floor(ts/120);const el=t-t0;
 sky(t);mts();(FONDOS[place]||city)(t,st);
 const ani=st?st.ind.ani:70;
 const eco=st?st.ind.eco:60,mal=eco<50;
 if(place==='sala'&&st){}
 if(place==='caleta'){pelican(100,84,t,0,true);pelican(122,90,t,5,mal);pelican(150,82,t,9,eco<40);for(let k=0;k<3;k++){const gx=(k*61+t*(2+k))%220-14,gy=20+k*9,up=((t+k*2)>>1)%2===0;R(gx,gy,9,3,'#8f8c86');R(gx+8,gy+1,4,1,'#e0b03a');R(gx+2,gy+(up?-2:2),5,1,'#6f6c66');}}
 if(place==='playa'){lobo(96,86,t,0,true);pelican(150,92,t,3,true);pelican(70,94,t,7,mal);}
 if(place==='costa'){lobo(104,90,t,0,mal);lobo(140,94,t,7,eco<40);penguin(70,86,t,0,eco<45);penguin(80,88,t,5,false);penguin(176,90,t,3,mal);}
 if(place==='plantel'){const d=ani<50;for(let k=0;k<6;k++)hen(18+k*10,88,'#f4efe6',t,k*5,d&&k%2===0);for(let k=0;k<4;k++)hen(150+k*9,86,'#c8743a',t,k*7,d&&k===1);}
 if(place==='traspatio'){const d=ani<50;hen(74,86,'#c8743a',t,0,d);hen(90,90,'#f4efe6',t,6,false);hen(108,84,'#3a2a1f',t,3,d&&ani<40);duck(160,92,t,0,eco<40);duck(176,96,t,9,false);}
 if(place==='jardin'){const d=ani<50;duck(70,84,t,0,d);duck(96,90,t,7,false);duck(120,86,t,3,d&&ani<40);swan(132,88,eco<40,t,5);}
 if(place==='humedal'){const dead=st&&st.ind.eco<55;swan(58,84,dead,t,0);swan(118,88,dead,t,9);swan(88,92,st&&st.ind.eco<40,t,4);heron(150,70,st&&st.ind.eco<35,t);}
 const team=[['tu',14],['cam',28],['ign',42]];const walkIn=el<24&&cv._entra;
 team.forEach(([k,px],q)=>{const dx=walkIn?Math.min(0,-40+el*2+q*2):0;const moving=walkIn&&dx<0;
  const talk=w===k&&((t>>1)%2===0)&&el<30;spr(k,px+dx,66,{walk:moving?1+((t>>1)%2):0,nod:!moving&&((t+q*3)>>3)%2===1,blink:((t+q*7)%37)===0,talk});});
 if(w&&w!=='narr'&&!team.some(([k])=>k===w)&&P(w)){const enter=cv._npc&&el<16;const dx=enter?Math.max(0,40-el*2.5):0;
  spr(w,130+dx,66,{flip:1,walk:enter&&dx>0?1+((t>>1)%2):0,nod:!(enter&&dx>0)&&(t>>3)%2===1,blink:(t%41)===0,talk:(t>>1)%2===0&&el<30});if(!(enter&&dx>0))bubble(131,66,t);}
 else if(w&&team.some(([k])=>k===w)&&!walkIn){const px=team.find(([k])=>k===w)[1];bubble(px+1,66,t);}}
function draw(cv,place,w,st){if(!cv||!cv.getContext)return;x=cv.getContext('2d');if(!x)return;x.imageSmoothingEnabled=false;
 RIO='#4f8fb8';
 cv._entra=place!==lastPlace;cv._npc=w!==lastW;lastPlace=place;lastW=w;
 if(loop&&typeof cancelAnimationFrame==='function')cancelAnimationFrame(loop);loop=0;
 const still=typeof requestAnimationFrame!=='function'||(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches);
 if(still){t0=-1000;frame(cv,place,w,st,0);return;}
 let start=null;const tick=ts=>{if(start===null){start=ts;t0=Math.floor(ts/120);}if(cv.isConnected===false){loop=0;return;}frame(cv,place,w,st,ts);loop=requestAnimationFrame(tick);};loop=requestAnimationFrame(tick);}

/* ---------- mapa pixel animado: la laguna y los 20 predios del caso, vistos desde arriba ---------- */
const LX=92,LY=52,ESC=4.9,XF=1.6;
const ANG=i=>i*2.39996;
const MP=(typeof DATOS!=='undefined'?DATOS.predios:[]).map((p,i)=>[Math.round(LX+Math.cos(ANG(i))*p[2]*ESC*XF),Math.round(LY+Math.sin(ANG(i))*p[2]*ESC)]);
let mloop=0;
function mapFrame(t,st,mide){const w=semDe(st),A=AMB(w),lvl=A[3];const e=st.ind.eco;
 R(0,0,192,108,'#b9b07a');for(let y=0;y<108;y+=6)for(let i=(y%12);i<192;i+=12)R(i,y,2,1,'#a9a06a');
 /* campos de cultivo */
 [[6,6,30,18,'#9fae5a'],[150,8,36,20,'#a8b860'],[8,80,34,22,'#98a855'],[146,78,40,24,'#9fae5a'],[40,4,26,12,'#b0b868']].forEach(([a,b,c,d,col])=>{R(a,b,c,d,col);for(let i=a;i<a+c;i+=3)R(i,b,1,d,sh(col,.92));});
 /* radio de 10 km */
 for(let k=0;k<180;k++){const an=k/180*Math.PI*2;const x0=LX+Math.cos(an)*10*ESC*XF,y0=LY+Math.sin(an)*10*ESC;if(k%2===0)R(Math.round(x0),Math.round(y0),1,1,'#7a6f4a');}
 /* canal */
 for(let i=LX;i<192;i++){const y=LY+2+Math.round(Math.sin(i/9)*2);R(i,y,1,2,'#6f9fbf');}
 /* barro seco y laguna (se achica con el nivel de agua de la semana) */
 const rx0=9,ry0=5,rx=Math.max(4,Math.round(rx0*lvl/57.5)),ry=Math.max(3,Math.round(ry0*lvl/57.5));
 for(let y=-ry0;y<=ry0;y++)for(let x=-rx0;x<=rx0;x++){if((x/rx0)**2+(y/ry0)**2<=1)R(LX+x,LY+y,1,1,((x+y)%5)?'#9a8458':'#8a7650');}
 const oc=e>=55?'#4f8fb8':e>=35?'#55849a':'#6f7a4a';
 for(let y=-ry;y<=ry;y++)for(let x=-rx;x<=rx;x++){if((x/rx)**2+(y/ry)**2<=1)R(LX+x,LY+y,1,1,oc);}
 for(let k=0;k<6;k++){const o=(t+k*7)%24;if(o<4)R(LX-rx+3+((k*9)%Math.max(2,2*rx-4)),LY-ry+2+((k*3)%Math.max(2,2*ry-3)),3,1,sh(oc,1.3));}
 /* aves: cuántas según la semana; muertas en el barro si la laguna está mal */
 const nA=Math.min(10,Math.round(A[4]/65));for(let k=0;k<nA;k++){const x0=LX-rx+2+((k*5+((t>>3)%3))%Math.max(2,2*rx-3)),y0=LY-ry+1+((k*3)%Math.max(2,2*ry-1));R(x0,y0,2,1,k%2?'#2a2a30':'#8a6a40');}
 const nM=Math.min(8,Math.round(A[5]/6));for(let k=0;k<nM;k++){const an=k*0.8;R(Math.round(LX+Math.cos(an)*(rx+2)),Math.round(LY+Math.sin(an)*(ry+2)),2,1,'#e9e4dc');}
 /* predios: rojos los que más casos tienen, según cómo va el indicador de cerdos y aves de corral */
 const fase=(typeof NODES!=='undefined'?(NODES.find(n=>n.id===st.node)||{fase:1}).fase:1);
 const orden=(typeof DATOS!=='undefined'?DATOS.predios.map((p,i)=>[p[7],i]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]):[]);
 const nRojos=fase<2?0:Math.round(20*Math.max(0,(100-st.ind.ani))/100);
 MP.forEach(([a,b],i)=>{const p=DATOS.predios[i];const rojo=orden.indexOf(i)<nRojos;R(a-3,b-2,7,5,'#14101a');R(a-2,b-1,5,3,rojo?'#d64a3a':'#e9dcc2');R(a-2,b-2,5,1,rojo?'#8f2a1f':'#b0472c');if(p[1]==='Mixto')R(a+3,b-3,2,2,'#f0c94a');if(rojo&&((t+i)>>2)%2)R(a-1,b-4,3,1,'#ffd166');});
 /* CESFAM */
 R(170,30,12,9,'#14101a');R(171,31,10,7,'#eef1f3');R(175,32,2,5,'#d64a3a');R(173,34,6,1,'#d64a3a');
 /* muestras del equipo */
 if(mide){const bob=(t>>2)%2;[[LX-rx-4,LY-ry-4],[LX+rx+2,LY-2]].forEach(([a,b])=>{R(a,b-6+bob,3,5,'#14101a');R(a+1,b-5+bob,1,3,'#c49aff');});}
}
function mapa(cv,st,mide){if(!cv||!cv.getContext)return;x=cv.getContext('2d');if(!x)return;x.imageSmoothingEnabled=false;
 if(mloop&&typeof cancelAnimationFrame==='function')cancelAnimationFrame(mloop);mloop=0;
 const still=typeof requestAnimationFrame!=='function'||(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches);
 if(still){mapFrame(0,st,mide);return;}
 const tick=ts=>{if(cv.isConnected===false){mloop=0;return;}mapFrame(Math.floor(ts/120),st,mide);mloop=requestAnimationFrame(tick);};mloop=requestAnimationFrame(tick);}

/* animación especial: la laguna se encoge en 20 semanas, con los datos del caso */
function laguna20(T0){const T=Math.min(T0,22),t=Math.floor(T0*8);const w=Math.max(1,Math.min(20,1+Math.floor(T)));const A=AMB(w);
 const hot=A[2]>0;skyMix(0,hot?'#f0c27a':'#7fb3e3',hot?'#f6dfb0':'#f2e0b8');
 if(hot)for(let k=0;k<A[2];k++){R(8+k*10,8,6,6,'#ffcf4a');R(7+k*10,10,8,2,'#ffe28a');}
 const st={node:'',ind:{eco:A[3]>40?60:A[3]>25?45:30,ani:70}};
 laguna(t,{...st,node:'_'+w});
 /* gráfico: nivel de agua y aves muertas, semana a semana */
 R(118,4,72,40,'rgba(16,20,30,.82)');R(122,40,64,1,'#9aa3ad');
 for(let k=1;k<=w;k++){const a=AMB(k);const xx=122+(k-1)*3.2;R(Math.round(xx),40-Math.round(a[3]*0.55),2,Math.round(a[3]*0.55),'#4fb7e8');R(Math.round(xx),40-Math.round(a[5]*0.8)-1,2,1,'#ff8a7a');}
 /* aves muertas acumuladas en la orilla */
 let acc=0;for(let k=1;k<=w;k++)acc+=AMB(k)[5];const nd=Math.min(40,Math.round(acc/11));for(let k=0;k<nd;k++){R(6+((k*23)%110),100+((k*7)%6),3,1,'#e9e4dc');R(9+((k*23)%110),100+((k*7)%6),1,1,'#e0b03a');}
}
/* ---------- escenas especiales (reconstrucciones en pixel art) ---------- */
let cloop=0;
const mini=(a,b,shirt,skin,hair,leg,arm)=>{R(a-1,b-1,6,12,OUT);R(a,b,4,3,skin);R(a,b,4,1,hair);R(a,b+3,4,4,shirt);R(a,b+7,4,2,'#2b3550');
 if(leg){R(a,b+9,1,1,'#1b1b22');R(a+3,b+9,1,1,'#1b1b22');}else{R(a+1,b+9,1,1,'#1b1b22');R(a+2,b+9,1,1,'#1b1b22');}if(arm){R(a-1,b+1,1,3,skin);}};
const PAL=[['#c8412f','#d9a47e','#3a2a1f'],['#2f7d4f','#b8805a','#222222'],['#2d5f9a','#e4b894','#a2622e'],['#7a4fa0','#c98d68','#2a1c14'],['#e57a1e','#8d5a3b','#1f1a17'],['#3f7a4f','#f1c9a5','#5a3b26'],['#c7563a','#c08a62','#cfc8bd'],['#5a5f6e','#d8a07a','#3a2418']];
function skyMix(k,top,bot){R(0,48,192,20,mixc(top,bot,1));for(let i=0;i<8;i++)R(0,i*7,192,7,mixc(top,bot,i/7*0.9+k*0.1));}
function mixc(a,b,k){const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16);const m=(s)=>Math.round(((A>>s)&255)*(1-k)+((B>>s)&255)*k);return 'rgb('+m(16)+','+m(8)+','+m(0)+')';}
function protesta(T){const t=Math.floor(T*8);const night=T>=9&&T<14,day2=T>=14;
 if(day2)skyMix(0,'#9fc3e6','#f2d9b2');else if(night)skyMix(0,'#2b3157','#c9744a');else skyMix(0,'#6fa6da','#f2d0a0');
 mts();
 /* edificios de Las Condes */
 R(0,40,192,30,'#51597a');[[6,26],[30,34],[150,30],[172,22]].forEach(([a,h])=>{R(a,70-h,18,h,'#454d68');for(let y=72-h;y<68;y+=4)for(let k=0;k<4;k++)R(a+2+k*4,y,2,2,((a+y+k)%3)?'#6c7898':'#f2d98a');});
 /* torre de oficinas de vidrio (sin logo) */
 R(62,10,70,62,'#3c5f80');R(62,10,70,2,'#9cc6e4');for(let y=14;y<70;y+=5)for(let x=65;x<130;x+=6)R(x,y,4,3,((x+y+(t>>4))%7)?'#5f8fb5':'#bfe3f7');R(90,58,14,14,'#2b3550');R(92,60,4,12,'#9cc6e4');R(98,60,4,12,'#9cc6e4');
 /* calle */
 R(0,72,192,36,'#6b6f7e');R(0,72,192,2,'#8a8f9e');for(let i=0;i<192;i+=18)R(i,92,10,1,'#c9c9c9');
 if(!day2){
  /* multitud: llega entre 0 y 4 s */
  const n=Math.min(27,Math.floor(T*9));
  for(let q=0;q<n;q++){const row=q%3,col=Math.floor(q/3);const gx=8+col*16+row*5,gy=76+row*8;const arr=Math.max(0,1-(T*9-q)/8);const px=Math.round(gx-arr*60);
   const p=PAL[q%PAL.length];const jump=T>4&&((t+q*3)%8<2)?1:0;mini(px,gy-jump,p[0],p[1],p[2],arr>0?(t+q)%2:0,T>4&&q%4===0);
   if(T>4&&q%3===0){const sx=px-1,sy=gy-8-jump;R(sx+2,sy+4,1,5,'#7a5634');R(sx-1,sy,8,5,OUT);R(sx,sy+1,6,3,q%2?'#f4efe6':'#ffd166');R(sx+1,sy+2,4,1,q%2?'#2f6f8f':'#c8412f');}}
  /* lienzo */
  if(T>4.5){R(70,64,52,9,OUT);R(71,65,50,7,'#f4efe6');R(72,66,48,1,'#4fb7e8');R(72,70,48,1,'#4fb7e8');R(70,73,1,6,'#7a5634');R(121,73,1,6,'#7a5634');}
  /* barricada y humo */
  if(T>9){R(150,84,22,6,OUT);R(151,85,20,4,'#5a4a3a');R(153,83,3,2,'#7a6a5a');R(163,83,4,2,'#7a6a5a');const fl=(t>>1)%2;R(156,80+fl,3,4,'#e8573f');R(160,79-fl,3,5,'#f2a03a');R(158,81,2,2,'#ffd166');
   for(let k=0;k<10;k++){const age=((t+k*5)%40);R(158+Math.round(Math.sin((k+age)/4)*3)+(age>>3),78-age,3+(age>>4),2,age<20?'#8a8f9e':'#b3b7c2');}}
  /* furgón policial con balizas */
  if(T>10.5){const vx=Math.max(164,Math.round(164+(12-T)*40));R(vx-1,91,30,13,OUT);R(vx,92,28,10,'#3f6f4f');R(vx,100,28,2,'#2b4a36');R(vx+1,94,6,4,'#9cc6e4');R(vx+10,94,14,3,'#e9eef2');R(vx+3,103,5,3,'#111');R(vx+20,103,5,3,'#111');const b=(t>>1)%2;R(vx+8,90,4,2,b?'#2f6fe8':'#e8573f');R(vx+14,90,4,2,b?'#e8573f':'#2f6fe8');}
 } else {
  /* a la mañana siguiente: vallas */
  for(let x=4;x<188;x+=2)R(x,72,1,10,'#9aa3ad');R(4,72,184,1,'#c3cad2');R(4,77,184,1,'#c3cad2');R(4,81,184,1,'#c3cad2');
  for(let k=0;k<6;k++){const a=((t*2+k*40)%220)-20;R(a,96,3,1,'#c9c9c9');}
  const px=((t*1.5)%230)-20;mini(Math.round(px),88,'#5a5f6e','#d8a07a','#3a2418',(t>>1)%2,0);}
}
function ceo(T){const t=Math.floor(T*8);
 const eve=T>=11;if(eve)skyMix(0,'#3b4a7a','#e9a26a');else skyMix(0,'#7fb3e3','#f2e0b8');
 mts();R(0,64,192,44,'#7f8a73');R(0,74,192,14,'#5c6170');for(let i=0;i<192;i+=14)R(i,80,8,1,'#e9e9e9');
 /* terminal */
 R(120,44,72,22,'#c9ced6');R(120,44,72,3,'#8a93a3');for(let x=124;x<190;x+=7)R(x,50,5,10,'#5f8fb5');
 /* avión: baja y aterriza */
 const land=Math.min(1,T/5);const ax=Math.round(-50+land*120),ay=Math.round(18+land*50);const taxi=T>5?Math.min(30,(T-5)*10):0;const px=ax+Math.round(taxi);
 const pl=(a,b)=>{R(a-1,b-1,44,9,OUT);R(a,b,42,7,'#eef1f4');R(a,b+5,42,2,'#c9ced6');R(a+40,b+1,4,4,'#eef1f4');R(a+2,b-5,6,6,'#2d5f9a');R(a+14,b+5,14,3,'#aeb6c2');for(let k=0;k<7;k++)R(a+10+k*4,b+2,2,2,'#5f8fb5');R(a+38,b+2,3,2,'#2b3550');};
 pl(px,ay);
 /* escalera y figura de espaldas, pequeña y sin rostro */
 if(T>8){const sx=px+30,sy=ay+7;for(let k=0;k<5;k++)R(sx+k*2,sy+k*2,3,1,'#8a93a3');R(sx+1,sy,1,11,'#6b7380');
  const d=Math.min(1,(T-8.5)/2.5);const d2=T>11?Math.min(1,(T-11)/1.5):0;const fx=Math.round(sx+2+d*10+d2*10),fy=Math.round(sy-6+d*10);
  if(T>8.5){R(fx-1,fy-1,5,11,OUT);R(fx,fy,3,2,'#4a3a2e');R(fx,fy+2,3,5,'#1f2433');R(fx,fy+7,3,2,'#1f2433');}}
 /* prensa con cámaras y flashes */
 if(T>9.5){for(let q=0;q<5;q++){const gx=154+q*8,gy=70;const p=PAL[(q+2)%PAL.length];mini(gx,gy,p[0],p[1],p[2],0,1);R(gx-3,gy+1,3,2,'#222');if(((t+q*5)%11)===0){R(gx-4,gy-1,5,5,'#ffffff');R(gx-6,gy+1,9,1,'#fff7c2');}}
  if(T>12){R(136,54,16,8,'#fff');R(140,62,3,2,'#fff');const dd=(t>>2)%4;for(let i=0;i<3;i++)R(139+i*4,57,2,2,i<dd?'#1c2240':'#c9cfdc');}}
}

function mesaScene(T){const t=Math.floor(T*8);
 R(0,0,192,108,'#c9b99a');R(0,0,192,4,'#a8977a');for(let x=0;x<192;x+=24)R(x,4,1,60,'#bba98a');
 /* ventana con cordillera */
 R(150,10,36,26,OUT);R(151,11,34,24,'#9cc6e4');for(let i=0;i<34;i++){const h=Math.abs(((i+4)%16)-8);R(151+i,24+h*0.6|0,1,11-(h*0.6|0),'#8fa0bd');}R(151,30,34,5,'#8fae54');R(167,11,1,24,OUT);
 /* pizarra */
 R(14,8,126,40,OUT);R(15,9,124,38,'#f4f6f7');R(15,46,124,2,'#9aa3ad');R(60,48,30,1,'#7a8590');
 const notas=[[19,12,'#ffd166'],[60,12,'#9be3a3'],[101,12,'#a9cfff'],[39,30,'#ffb3c1'],[80,30,'#d9c8ff']];
 notas.forEach(([a,b,c],i)=>{if(T>3+i*2){R(a-1,b-1,34,14,'#b8bec6');R(a,b,32,12,c);R(a,b,32,1,sh(c,.85));}});
 /* piso y mesa */
 R(0,64,192,44,'#8a6f55');for(let x=0;x<192;x+=16)R(x,64,1,44,'#7d6449');
 const gente=['cam','ign','tu','rem',{piel:'#c78a62',pelo:'#222222',ropa:'#3f7a4f',peinado:'corto',extra:['chaleco']},{piel:'#e4b894',pelo:'#a2622e',ropa:'#2d5f9a',peinado:'bob',extra:['credencial']},{piel:'#d8a07a',pelo:'#3a2418',ropa:'#7a4fa0',peinado:'largo',extra:[]}];
 const habla=Math.floor(T/1.6)%gente.length;
 gente.forEach((k,i)=>{const px=16+i*24;spr(k,px,58,{nod:((t+i*3)>>3)%2===1,blink:((t+i*7)%37)===0,talk:i===habla&&(t>>1)%2===0});});
 R(8,74,176,4,OUT);R(9,75,174,3,'#6b4a30');R(9,75,174,1,'#8a6440');R(10,78,172,10,'#5a3e28');R(12,88,4,14,'#3d2a1b');R(176,88,4,14,'#3d2a1b');
 for(let i=0;i<7;i++){const px=20+i*24;R(px,73,6,2,'#f4f4f2');if(i%2)R(px+8,72,3,3,'#e9eef2');}
 const hp=16+habla*24;R(hp-2,46,16,9,OUT);R(hp-1,47,14,7,'#fff');R(hp+4,55,3,2,'#fff');const dd=(t>>2)%4;for(let j=0;j<3;j++)R(hp+1+j*4,50,2,2,j<dd?'#1c2240':'#c9cfdc');
}

/* escenas de la ruta institucional */
function avisoScene(T){const t=Math.floor(T*8);
 R(0,0,192,108,'#1d2440');for(let x=0;x<192;x+=24)R(x,0,1,64,'#232b4a');
 R(18,10,52,32,OUT);R(19,11,50,30,'#0e1530');for(let i=0;i<50;i++){const h=Math.abs(((i+6)%20)-10);R(19+i,28+(h*0.7|0),1,13-(h*0.7|0),'#2b3557');}R(58,14,5,5,'#f2f0d8');for(let k=0;k<6;k++)R(22+k*8,14+(k*7)%9,1,1,'#ffffff');R(43,11,1,30,OUT);
 R(0,64,192,44,'#3a3f55');
 spr('tu',90,50,{nod:(t>>3)%2===1,blink:(t%37)===0,talk:T>3&&(t>>1)%2===0});
 R(60,66,90,5,OUT);R(61,67,88,3,'#6b4a30');R(64,71,3,20,'#4a3220');R(144,71,3,20,'#4a3220');
 R(106,48,26,18,OUT);R(107,49,24,14,'#0f1a2a');const al=(t>>2)%2;R(109,51,20,3,al?'#e8573f':'#7a2a20');for(let k=0;k<3;k++)R(109,56+k*2,8+((t+k*3)%12),1,'#7fd1ff');R(117,63,4,3,'#2b3550');
 const ring=T<3&&(t>>1)%2;R(72+(ring?1:0),62,10,4,'#2b3550');R(73+(ring?1:0),61,8,1,'#3d4a6a');if(T<3){R(70,52,12,8,'#fff');R(74,60,3,2,'#fff');R(75,54,2,3,'#e8573f');R(75,58,2,1,'#e8573f');}
 R(100,56,12,6,'rgba(127,209,255,.08)');}
function terrenoScene(T){const t=Math.floor(T*8);
 sky(t);mts();R(0,62,192,46,'#8f9a6a');R(0,62,192,2,'#a3ad7a');RIO='#a5562a';river(86,t);river(90,t+7);
 for(let i=0;i<192;i+=11)R(i+3,70+(i%7),2,2,'#6f7d4f');
 const tec={piel:'#c78a62',pelo:'#222222',ropa:'#2d5f9a',peinado:'jockey',gorro:'#2d5f9a',extra:['chaleco']},tec2={piel:'#e4b894',pelo:'#a2622e',ropa:'#3f7a4f',peinado:'mono',extra:['chaleco']};
 spr('tu',40,62,{nod:(t>>3)%2===1,blink:(t%41)===0,talk:(t>>1)%2===0&&T<6});
 const bend=((t>>3)%2);spr(tec,84,62+bend,{blink:(t%29)===0});spr(tec2,120,62,{nod:(t>>2)%2===1});
 R(92,82,3,5,'#e9eef2');R(92,81,3,1,'#2b3550');if(bend)R(93,86,1,2,RIO);
 R(140,74,14,8,OUT);R(141,75,12,6,'#e9eef2');R(141,75,12,2,'#2f6f8f');
 for(let k=0;k<4;k++){const on=(t+k*3)%12<6;R(143+k*3,72,2,3,on?'#e9eef2':'#cfd6de');}
 const fx=((t*2)%60);R(60+fx,58-((fx/10)|0),2,1,'#ffffff');}
function minaScene(T){const t=Math.floor(T*8);
 sky(t);for(let k=0;k<6;k++){R(0,20+k*8,192,8,['#8a7a66','#94836d','#9d8c75','#8a7a66','#7d6e5c','#706252'][k]);R(0,20+k*8,192,1,'#b3a38c');}
 R(0,68,192,40,'#7d6e5c');R(150,40,30,12,'#c9ced6');R(150,40,30,2,'#8a93a3');R(156,44,4,4,'#5f8fb5');R(166,44,4,4,'#5f8fb5');
 const trk=(a,b)=>{R(a-1,b-1,26,12,OUT);R(a,b,24,7,'#f2b33a');R(a+16,b-3,8,4,'#f2b33a');R(a+18,b-2,4,2,'#9cc6e4');R(a+2,b+7,5,4,'#111');R(a+17,b+7,5,4,'#111');};trk(14,58);
 const insp={piel:'#b47b56',pelo:'#2a1d16',ropa:'#e57a1e',peinado:'casco',extra:['chaleco']};
 spr({...TU,peinado:'casco'},80,62,{nod:(t>>3)%2===1,blink:(t%37)===0,talk:(t>>1)%2===0&&T<8});spr(insp,100,62,{blink:(t%29)===0});spr({piel:'#e4b894',pelo:'#3a2418',ropa:'#1f2433',peinado:'casco',extra:['blazer']},122,62,{flip:1,nod:(t>>2)%2===1});
 R(104,56,16,9,'#fff');R(108,65,3,2,'#fff');const dd=(t>>2)%4;for(let j=0;j<3;j++)R(107+j*4,59,2,2,j<dd?'#1c2240':'#c9cfdc');
 R(40,74,16,10,OUT);R(41,75,14,8,'#f4f6f7');R(42,76,12,1,'#d64a3a');for(let k=0;k<3;k++)R(42,78+k*2,6+((t+k)%6),1,'#5b6a80');}
function prensaScene(T){const t=Math.floor(T*8);
 R(0,0,192,108,'#24345a');for(let x=0;x<192;x+=16)for(let y=0;y<70;y+=16)R(x+((y/16)%2)*8,y,8,8,'#2b3d68');R(0,64,192,44,'#5a4a3a');
 spr('tu',90,46,{nod:(t>>3)%2===1,blink:(t%37)===0,talk:(t>>1)%2===0});
 R(78,62,36,24,OUT);R(79,63,34,22,'#6b4a30');R(79,63,34,2,'#8a6440');R(90,70,12,6,'#e9eef2');
 for(let k=0;k<5;k++){R(84+k*6,58,1,6,'#2a2a33');R(83+k*6,56,3,3,['#d64a3a','#2f6f8f','#f2d23a','#3f7a4f','#e9e9e9'][k]);}
 for(let q=0;q<8;q++){const px=8+q*23,py=90+(q%2)*6;const p=[['#c8412f','#d9a47e','#3a2a1f'],['#2f7d4f','#b8805a','#222222'],['#2d5f9a','#e4b894','#a2622e'],['#7a4fa0','#c98d68','#2a1c14']][q%4];
  R(px-1,py-1,10,10,OUT);R(px,py,8,4,p[2]);R(px,py+4,8,5,p[0]);if(q%3!==1){R(px+6,py-4,6,4,'#222');R(px+8,py-3,2,2,'#5f8fb5');if(((t+q*7)%13)===0){R(px+4,py-8,10,10,'#ffffff');R(px+2,py-4,14,2,'#fff7c2');}}else{R(px+7,py-6,1,6,'#2a2a33');R(px+6,py-7,3,2,'#333');}}}
function costaScene(T){const t=Math.floor(T*8);
 sky(t);R(0,54,192,28,'#2f6f9f');for(let y=56;y<80;y+=4)for(let i=0;i<192;i+=12){const o=(i+t*2+y*3)%24;if(o<6)R((i+o)%192,y,5,1,'#5c9ccc');}
 const pl=Math.min(1,T/6);for(let y=60;y<78;y++){const w=Math.floor((70+20*pl)-Math.abs(y-69)*3);for(let i=0;i<w;i++){if(((i+y+t)%5)===0&&i>w-14)continue;R(i,y,1,1,i<w-14?'#8a7a3a':'#6f8a5a');}}
 R(0,78,192,30,'#d9c79a');R(0,78,192,2,'#efe0b6');for(let i=0;i<192;i+=9)R(i+((i*7)%5),88+((i*3)%14),2,1,'#c2ae80');
 const by=64+((t>>2)%2);R(128,by+4,30,1,OUT);R(129,by,28,4,'#c8412f');R(131,by+3,24,2,'#8f2a1f');R(140,by-6,9,6,'#f4f1ea');R(141,by-5,3,2,'#5f8fb5');R(144,by-12,1,6,'#3a2a1f');
 for(let k=0;k<12;k++){const gx=(k*29+t*(2+(k%3)))%220-14,gy=18+((k*13)%26)+((t+k)%6<3?0:1),up=((t+k*2)>>1)%2===0;
  R(gx,gy,4,2,'#f4f4f0');R(gx+3,gy-1,2,2,'#1f1f22');R(gx-3,gy+(up?-2:1),3,1,'#8f969c');R(gx+1,gy+(up?-2:1),3,1,'#8f969c');}
 R(168,74,1,10,'#6b4a30');R(160,68,18,7,'#6b4a30');R(161,69,16,5,'#8a6440');R(162,70,12,1,'#e9eef2');R(162,72,8,1,'#e9eef2');
 const pes={piel:'#b47b56',pelo:'#2a1d16',ropa:'#e5a21e',peinado:'jockey',gorro:'#d64a3a',extra:['chaleco']},mue={piel:'#e4b894',pelo:'#5a3b26',ropa:'#3f7a4f',peinado:'mono',extra:['chaleco']};
 spr('tu',30,66,{nod:(t>>3)%2===1,blink:(t%41)===0,talk:(t>>1)%2===0&&T<6});
 spr(pes,58,66,{flip:1,blink:(t%33)===0,nod:(t>>2)%2===1});
 const bend=((t>>3)%2);spr(mue,92,66+bend,{blink:(t%29)===0});R(100,80,3,5,'#e9eef2');R(100,79,3,1,'#2b3550');if(bend)R(101,84,1,2,'#6f8a5a');
 R(112,80,12,7,OUT);R(113,81,10,5,'#f4f6f7');R(113,81,10,1,'#2f6f8f');R(76,84,8,5,'#5b6a80');R(77,85,6,3,'#9cc6e4');}
function playaScene(T){const t=Math.floor(T*8);sky(t);sea(54,t,null);surf(74,t);sand(76,32);
 lobo(120,86,t,0,T>4);pelican(160,92,t,3,true);pelican(80,96,t,7,T>8);
 const tec={piel:'#c78a62',pelo:'#222222',ropa:'#e9eef2',peinado:'gorro',gorro:'#e9eef2',extra:['chaleco']};
 spr({...TU,ropa:'#e9eef2'},30,62,{nod:(t>>3)%2===1,blink:(t%41)===0,talk:(t>>1)%2===0&&T<6});spr(tec,56,62,{blink:(t%29)===0,nod:(t>>2)%2===1});
 R(70,80,12,7,OUT);R(71,81,10,5,'#f4f6f7');R(71,81,10,1,'#2f6f8f');R(60,82,3,5,'#e9eef2');R(60,81,3,1,'#c49aff');}
function humedalScene(T){const t=Math.floor(T*8);sky(t);mts();lake(t,{ind:{eco:40}});swan(58,84,true,t,0);swan(118,88,T>6,t,9);swan(90,90,false,t,4);
 const gp={piel:'#b8805a',pelo:'#3a2a1f',ropa:'#5f7a3a',peinado:'jockey',gorro:'#5f7a3a',extra:['chaleco']};spr('tu',20,64,{nod:(t>>3)%2===1,blink:(t%41)===0,talk:(t>>1)%2===0&&T<6});spr(gp,40,64,{blink:(t%33)===0});}
function flyP(a,b,t,ph,sick){const up=((t+ph)>>1)%2===0;const dy=sick?Math.round(Math.sin((t+ph)/3)*2):0;b+=dy;
 R(a,b,10,3,'#8f8c86');R(a+1,b,8,1,'#b4b0a8');R(a-6,b,6,2,'#e0b03a');R(a-6,b+2,4,1,'#c99a2a');R(a-1,b-1,2,2,'#e9e4dc');R(a-1,b,1,1,'#111');
 if(up){R(a+2,b-3,6,3,'#6f6c66');R(a+3,b-5,4,2,'#5b5145');}else{R(a+2,b+3,6,3,'#6f6c66');R(a+3,b+5,4,2,'#5b5145');}R(a+10,b+1,3,1,'#5b5145');}
function walkP(a,b,t,ph,tilt){const k=tilt?(((t+ph)>>2)%2?1:-1):0;shp([[a,b+k,9,5,'#8f8c86'],[a+(k>0?6:7),b-4+k,3,4,'#e9e4dc']]);R(a+(k>0?9:10),b-3+k,6,2,'#e0b03a');R(a+(k>0?9:10),b-1+k,4,2,'#c99a2a');R(a+8,b-3+k,1,1,'#111');R(a+1,b+5,1,2,'#5b5145');R(a+6,b+5,1,2,'#5b5145');}
function morro(){for(let i=0;i<64;i++){const top=i<40?22+((i*7)%3===0?1:0):22+Math.round((i-40)*1.6);R(i,top,1,80-top,i<40?'#a07a55':'#8c6747');R(i,top,1,2,'#c49a6c');if(i>40&&(i%5)===0)R(i,top+4,1,30,'#7a5a3e');}
 R(18,12,1,10,'#3a2a1f');R(19,12,7,2,'#f4f4f0');R(19,12,2,2,'#2d5f9a');R(20,12,1,1,'#ffffff');R(19,14,7,2,'#c8412f');}
function aricaInset(T){const k=T-15;if(k<0)return;R(146,4,42,56,'rgba(16,20,30,.86)');R(147,5,40,54,'#1d2a3c');
 for(let y=6;y<58;y++){const xx=166+Math.round(Math.sin(y/7)*2)+(y>30?2:0);R(147,y,xx-147,1,'#2f5f86');R(xx,y,187-xx,1,'#c9b58a');}
 const pts=[[12,0],[24,1.2],[36,2.4],[54,2.4]];pts.forEach(p=>{if(k>=p[1]){const on=((Math.floor(T*4))%2)===0||k-p[1]>1.5;R(164,p[0]-1,4,3,on?'#ff5a4a':'#8f2a1f');}});
 if(k>0.3){for(let y=8;y<8+Math.min(46,Math.floor(k*14));y+=3)R(169,y,1,2,'#ff8a7a');}}
function aricaScene(T0){const T=Math.min(T0,24),t=Math.floor(T0*8);sky(t);sea(54,t,null);surf(74,t);sand(76,32);morro();
 boat(70,62,'#c8412f',t);boat(100,64,'#2d5f9a',t+5);
 const N=9,land=[[118,86],[140,90],[160,84],[96,92],[176,92],[130,96],[150,98],[108,98],[168,100]];
 for(let k=0;k<N;k++){const t0=k*0.35,ft=T-t0;const sick=k%2===0;
  if(ft<0)continue;
  if(ft<6){const sx=212+(k%3)*10,sy=10+(k%4)*5;const tx=land[k][0],ty=land[k][1]-4;const f=Math.min(1,ft/6);const e=f*f;
   const gx=Math.round(sx+(tx-sx)*f),gy=Math.round(sy+(ty-sy)*e);flyP(gx,gy,t,k*3,sick);continue;}
  const die=k<5?8.5+k*1.1:99;
  if(T>=die)pelican(land[k][0],land[k][1],t,k,true);else walkP(land[k][0]+((T>7&&k<5)?Math.round(Math.sin((T+k)*2)):0),land[k][1],t,k,k<5);}
 for(let k=0;k<4;k++){const gx=(Math.floor(T0*14)+k*61)%260-40,gy=14+k*5;if(T<6)continue;flyP(gx,gy,t,k,false);}
 spr('art',62,64,{nod:(t>>3)%2===1,blink:(t%37)===0,talk:T>9&&T<13&&(t>>1)%2===0,flip:1});
 if(T>12.5){const wx=T<15?Math.round(200-(T-12.5)*28):130;const suit={piel:'#d9a47e',pelo:'#2b2320',ropa:'#f4f6f7',peinado:'gorro',gorro:'#f4f6f7',extra:['credencial']};
  spr(suit,wx,64+(T>15.5&&T<18?2:0),{blink:(t%31)===0,nod:T>15&&(t>>2)%2===1});R(wx+3,70,6,2,'#cfe6f2');
  if(T>15.5){R(wx-8,82,8,7,'#f2d64b');R(wx-7,83,6,5,'#e8c43a');R(wx-6,84,4,1,'#c8412f');R(wx+14,80,2,6,'#e9eef2');R(wx+14,79,2,1,'#c8412f');}}
 aricaInset(T);}
function cinePx(cv,kind,onT){if(!cv||!cv.getContext)return;x=cv.getContext('2d');if(!x)return;x.imageSmoothingEnabled=false;
 if(cloop&&typeof cancelAnimationFrame==='function')cancelAnimationFrame(cloop);cloop=0;const f={laguna20:laguna20,ceo:ceo,mesa:mesaScene,sala:mesaScene,aviso:avisoScene,terreno:terrenoScene,costa:playaScene,playa:playaScene,humedal:humedalScene,arica:aricaScene,mina:minaScene,prensa:prensaScene}[kind]||protesta;
 const still=typeof requestAnimationFrame!=='function'||(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches);
 if(still){f(16);onT&&onT(16);return;}
 let s0=null;const tick=ts=>{if(s0===null)s0=ts;if(cv.isConnected===false){cloop=0;return;}const T=(ts-s0)/1000;f(T);onT&&onT(T);cloop=requestAnimationFrame(tick);};cloop=requestAnimationFrame(tick);}
const setTu=pj=>{TU={piel:pj.piel,pelo:pj.pelo,ropa:pj.ropa,peinado:pj.peinado==='gorro'?'gorro':pj.peinado,gorro:'#2f6f8f',extra:['credencial']};};
return {draw,setTu,mapa,MP,cinePx};
})();
