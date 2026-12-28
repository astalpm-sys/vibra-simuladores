/* VIBRA: Anglo American · escenas propias de los hechos reales (solo arte; no cambia decisiones).
   Se dibujan con el mismo motor de pixel art del juego (VX) y se suman a PX.cinePx sin tocar el arte común. */
const MAPO=(()=>{
 const E=(typeof __V3!=='undefined'&&__V3)?{VX:__V3.VX,P3:__V3.PX3}:((typeof VX!=='undefined'&&typeof PX3!=='undefined')?{VX,P3:PX3}:null);
 if(!E||!E.VX||!E.P3)return {cine:{},VX:null};
 const V=E.VX,U=E.P3.util||{},F=E.P3.FONDOS||{},C0=E.P3.CINE||{};
 const {rect,px,ellipse,line,glow,lit,persona,vida,cielo,nubes,ridge,fbm,W,H}=V;
 const u=n=>U[n]||(()=>{});const sh=(c,f)=>V.sh?V.sh(c,f):c;
 const EV=(T,a,b)=>T<a?0:T>b?1:(T-a)/(b-a);
 const P=(o)=>({piel:'#d9a47e',pelo:'#3a2a1f',ropa:'#2d5f9a',peinado:'corto',extra:[],...o});
 const GENTE=[P({ropa:'#7a4fa0',peinado:'largo'}),P({piel:'#b8805a',pelo:'#222',ropa:'#2f7d4f'}),P({piel:'#e4b894',pelo:'#a2622e',ropa:'#d6452f',peinado:'mono'}),P({piel:'#c98d68',pelo:'#2a1c14',ropa:'#5a5f6e',peinado:'bob'}),P({piel:'#8d5a3b',pelo:'#1f1a17',ropa:'#e57a1e',peinado:'rizos'}),P({piel:'#f1c9a5',pelo:'#5a3b26',ropa:'#3f7a4f',peinado:'coleta'})];
 const SAG=P({piel:'#c99a6e',pelo:'#2a1c14',ropa:'#3f7a4f',sombrero:'jockey',gorro:'#2f6f3a',extra:['chaleco']});
 const PDI=P({piel:'#e0b08a',pelo:'#1f1a17',ropa:'#1d2433',extra:['credencial']});
 const LAB=P({piel:'#f1c9a5',pelo:'#8a5a34',ropa:'#e9eef2',peinado:'coleta',extra:['bata']});
 const AUT=P({piel:'#e0b08a',pelo:'#cfc8bd',ropa:'#2b3550',peinado:'corto',extra:['credencial']});
 const sty=(T,s,talk)=>({...vida(T,s,talk)});
 /* bandera de Chile: mitad de arriba blanca con cuadro azul y estrella blanca, mitad de abajo roja */
 function bandera(x,y,w,T){const h=Math.round(w*2/3),hh=Math.round(h/2),q=Math.round(w/3);rect(x-2,y,2,h+40,'#c9c2b0');
  for(let i=0;i<w;i++){const d=Math.round(Math.sin(T*2.2+i*.35)*1.2);rect(x+i,y+d,1,hh,i<q?'#0039a6':'#f4f4f4');rect(x+i,y+hh+d,1,h-hh,'#d52b1e');}
  const cx=x+Math.round(q/2),cy=y+Math.round(hh/2)+Math.round(Math.sin(T*2.2+q*.17)*1.2);px(cx,cy,'#ffffff');px(cx-1,cy,'#ffffff');px(cx+1,cy,'#ffffff');px(cx,cy-1,'#ffffff');px(cx,cy+1,'#ffffff');}
 function camara(x,y,T,s){rect(x+6,y-24,14,9,'#222');rect(x+18,y-22,4,5,'#333');rect(x+9,y-22,4,4,'#5f8fb5');if(((Math.floor(T*2)+s)%2)===0)lit(()=>px(x+8,y-23,'#ff3030'));}
 function microfono(x,y,c){rect(x,y,1,7,'#2a2a33');rect(x-1,y-3,3,4,c||'#333');}
 function espalda(x,y,c,hair){ellipse(x,y-14,5,5,hair);rect(x-7,y-9,14,10,c);rect(x-8,y-9,1,10,'#14101a');rect(x+7,y-9,1,10,'#14101a');}
 function flash(x,y,T,s){if(((Math.floor(T*8)+s*5)%13)===0)lit(()=>{rect(x-3,y-3,7,7,'#ffffff');glow(x,y,14,'#fff7c2',.6);});}
 function montanas(T,yb){ridge(0,yb,i=>yb-44+fbm(i/40)*34,'#8b9cc6');for(let i=0;i<W;i++){const y=Math.round(yb-44+fbm(i/40)*34);rect(i,y,1,5,'#eef3fa');}}
 function rioCorte(x0,y0,x1,y1,col){for(let i=0;i<=40;i++){const k=i/40,x=x0+(x1-x0)*k,y=y0+(y1-y0)*k+Math.sin(k*9)*3;rect(x-3,y-1,7,3,col);}}
 /* ---- noticiero de televisión: presentador/a en el estudio y una pantalla con imagen del lugar ---- */
 function estudio(T,inset){rect(0,0,W,H,'#14223c');for(let x=0;x<W;x+=20)rect(x,0,1,120,'#1b2c4c');rect(0,118,W,62,'#0e1830');
  rect(150,14,156,92,'#05070c');rect(152,16,152,88,'#0b1220');lit(()=>{inset(152,16,152,88,T);});rect(150,104,156,3,'#2a3a5c');
  for(let k=0;k<4;k++)lit(()=>glow(20+k*44,4,18,'#6aa0ff',.10));
  const v=sty(T,1,true);persona(P({piel:'#c99a6e',pelo:'#2a1c14',ropa:'#7a2f3a',peinado:'bob',extra:['credencial']}),78,156,{...v,brazoD:v.talk?'gesto':'abajo'});
  rect(28,146,104,30,'#1d2a44');rect(28,146,104,3,'#3a5a8a');rect(40,154,80,2,'#3a5a8a');microfono(92,139,'#555');}
 function insetRio(x,y,w,h,T){rect(x,y,w,h*.45,'#86b6e0');for(let i=0;i<w;i++){const yy=y+h*.45-8-Math.round(fbm(i/18+3)*12);rect(x+i,yy,1,y+h*.45-yy,'#8b9cc6');}rect(x,y+h*.45,w,h*.55,'#6f8a58');
  const tint=Math.min(1,T/6);for(let i=0;i<w;i++){const yy=y+h*.55+Math.round(Math.sin(i/14+T*.6)*5)+i*.18;rect(x+i,yy,1,5,tint>.5?'#9a6a2a':'#5a9ac8');}}
 function insetMina(x,y,w,h,T){rect(x,y,w,h*.3,'#9ec4e6');for(let k=0;k<6;k++)rect(x,y+h*.3+k*9,w,9,['#8a7a66','#94836d','#9d8c75','#8a7a66','#7d6e5c','#706252'][k]);
  ellipse(x+w*.7,y+h*.72,22,6,'#4d9a8a');const dx=(T*14)%(w*.6);rect(x+10+dx,y+h*.5,10,5,'#e8b020');rect(x+12+dx,y+h*.5+5,2,2,'#222');rect(x+17+dx,y+h*.5+5,2,2,'#222');}
 function insetGato(x,y,w,h,T){rect(x,y,w,h,'#1a1f1a');for(let k=0;k<18;k++){const rx=x+((k*37)%w),ry=y+h*.55+((k*13)%(h*.4));ellipse(rx,ry,8,4,'#3a403a');}
  const cx=x+w*.15+((T*12)%(w*.75));u('gatoV')({pelo:'#9a9a90',raya:'#4a4a44',panza:'#c8c8bc',ojo:'#e8f0a0'},cx,y+h*.78,T,'camina',false);
  lit(()=>{if(Math.floor(T*2)%2===0){rect(x+6,y+6,4,4,'#ff3030');}for(let i=0;i<w;i+=2)rect(x+i,y+((Math.floor(T*30)+i)%h),1,1,'#ffffff',.04);});
  for(let i=0;i<w;i++){if(i%3===0)rect(x+i,y,1,h,'#000',.06);}}
 function insetMar(x,y,w,h,T){rect(x,y,w,h*.4,'#9ec4e6');rect(x,y+h*.4,w,h*.6,'#2f6f9a');const p=Math.min(1,T/8);for(let j=0;j<h*.5;j++){const ww=Math.round((w*.35+w*.25*p)-Math.abs(j-h*.25)*2);if(ww>0)rect(x,y+h*.45+j,ww,1,'#8a7a3a',.8);}rect(x,y+h*.38,w,3,'#e8dcc0');}
 const tvDe=inset=>({modo:()=>'dia',fn:T=>estudio(T,inset)});
 /* ---- reportero/a en el lugar de los hechos: el fondo es la escena del lugar ---- */
 function reportero(T,dx){const v=sty(T,2,true);persona(P({piel:'#e0b08a',pelo:'#5a3b26',ropa:'#c8412f',peinado:'coleta',extra:['credencial']}),70+(dx||0),152,{...v,brazoD:'gesto'});
  rect(76+(dx||0),126,1,6,'#2a2a33');rect(75+(dx||0),123,3,4,'#d64a3a');
  persona(P({piel:'#8d5a3b',pelo:'#1f1a17',ropa:'#3a3f48',sombrero:'jockey',gorro:'#222'}),30+(dx||0),154,{...vida(T,5,false)});camara(22+(dx||0),132,T,0);}
 const repDe=base=>({modo:()=>'dia',fn:T=>{base(T);reportero(T,0);}});
 const ST={flags:[],ind:{ani:60,eco:45,per:60}};
 /* ---- punto de prensa con banderas de Chile ---- */
 function prensaGob(T){rect(0,0,W,H,'#1e3a6a');for(let x=0;x<W;x+=24)for(let y=0;y<116;y+=24)rect(x+((y/24)%2)*12,y,12,12,'#24467e');
  bandera(46,22,30,T);bandera(244,22,30,T);rect(110,18,100,40,'#f4f1ea');rect(110,18,100,6,'#0039a6');rect(110,52,100,6,'#d52b1e');
  const v=sty(T,1,true);persona(AUT,160,114,{...v,brazoD:v.talk?'gesto':'abajo'});
  rect(134,104,52,44,'#14101a');rect(135,105,50,42,'#2b3550');rect(135,105,50,3,'#3d4b70');rect(150,116,20,10,'#f4f1ea');rect(150,116,7,5,'#0039a6');rect(150,121,20,5,'#d52b1e');
  for(let k=0;k<5;k++){microfono(142+k*9,96,['#d64a3a','#2f6f8f','#f2d23a','#3f7a4f','#e9e9e9'][k]);}
  rect(0,148,W,32,'#3a3226');for(let q=0;q<8;q++){const x=18+q*40,y=170+(q%2)*8;const p=GENTE[q%6];espalda(x,y,p.ropa,p.pelo);if(q%3!==1){rect(x+6,y-24,12,8,'#222');rect(x+10,y-22,4,4,'#5f8fb5');flash(x+12,y-22,T,q);}else{rect(x+10,y-34,1,18,'#2a2a33');rect(x+8,y-37,5,4,'#333');}}}
 function prensaMina(T){(C0.mina?C0.mina.fn:(t=>cielo(100,t,0)))(T);const v=sty(T,3,true);persona(P({...AUT,sombrero:'casco',extra:['chaleco']}),200,152,{...v,brazoD:v.talk?'gesto':'abajo'});
  for(let k=0;k<4;k++){const x=168+k*14;rect(x,124,1,16,'#2a2a33');rect(x-1,121,4,4,['#d64a3a','#2f6f8f','#f2d23a','#e9e9e9'][k]);}
  for(let q=0;q<4;q++){const x=110+q*22;const p=GENTE[q];persona(p,x,154,{...vida(T,q,false)});if(q%2===0){camara(x-8,132,T,q);flash(x+4,128,T,q);}}}
 /* ---- diario: alguien lee la noticia en la mañana ---- */
 function diario(T){rect(0,0,W,H,'#e8dcc4');rect(0,120,W,60,'#9a7a56');for(let i=0;i<W;i+=20)rect(i,120,1,60,'#8a6a48');
  rect(200,16,96,70,'#6a8aa8');lit(()=>{rect(204,20,88,62,'#bcd8f0');for(let k=0;k<5;k++)rect(210+k*16,50-k%3*8,12,32+k%3*8,'#8a96a8');});rect(246,16,4,70,'#e8dcc4');rect(200,48,96,3,'#e8dcc4');
  rect(52,116,72,40,'#7a3a3a');rect(48,108,10,50,'#6a3030');rect(118,108,10,50,'#6a3030');rect(52,104,72,16,'#8a4444');
  persona(GENTE[3],88,152,{...vida(T,2,false),brazoD:'frente',brazoI:'frente'});
  const fl=Math.round(Math.sin(T*1.5)*1);rect(64,128+fl,48,26,'#f4f1ea');rect(64,128+fl,48,1,'#c8c0b0');rect(88,128+fl,1,26,'#c8c0b0');rect(67,131+fl,42,4,'#14101a');
  for(let k=0;k<5;k++){rect(67,138+fl+k*3,18,1,'#7a7a7a');rect(91,138+fl+k*3,18,1,'#7a7a7a');}rect(91,138+fl,18,7,'#8aa0b0');
  rect(140,128,60,6,'#6a4a30');rect(150,134,4,24,'#5a3a24');rect(186,134,4,24,'#5a3a24');rect(160,120,8,8,'#f4f1ea');rect(168,122,2,4,'#f4f1ea');
  for(let k=0;k<3;k++){const ph=(T*.5+k/3)%1;px(163+Math.sin(T*2+k)*1.5,118-ph*12,'#ffffff',(1-ph)*.7);}}
 /* ---- cadena trófica: del agua al sedimento, a los peces y a las aves ---- */
 function cadena(T){const m1=EV(T,0,5),m2=EV(T,6,10),m3=EV(T,12,16),m4=EV(T,18,22);cielo(70,T,0);montanas(T,74);rect(0,74,W,14,'#6f8a58');
  for(let j=88;j<150;j++){const k=(j-88)/62;rect(0,j,W,1,V.mix?V.mix('#5a9ac8','#2a4a6a',k):'#3a6a8a');}
  rect(0,150,W,30,'#5a4a36');for(let i=0;i<W;i+=7)rect(i,150+(i*13)%6,4,2,'#6a5a44');
  for(let k=0;k<60;k++){const x=(k*53+T*22)%W,y=92+((k*29)%56);if(k/60<m1)lit(()=>rect(x,y,2,2,'#f0a030'));}
  for(let k=0;k<40;k++){const x=(k*41)%W,y=152+((k*7)%14);rect(x,y,2,2,k/40<m2?'#7a7a6a':'#9ad06a');if(k/40<m1)rect(x+2,y,2,2,'#f0a030');}
  for(let f=0;f<4;f++){const x=((T*16+f*80)%(W+40))-20,y=104+f*9+Math.sin(T*2+f)*3;const sick=m3>f/4;u('pezV')(x,y,false);if(sick)lit(()=>{px(x+2,y,'#e8901e');px(x+3,y+1,'#e8901e');});if(m3>=1&&f===3){}}
  rect(200,74,120,16,'#6f8a58');const g=u('garza');g(250,88,T,m4>.6);if(m4>0){const fx=226,fy=96-m4*8;u('pezV')(fx,fy,false);lit(()=>{glow(240,72,10*m4,'#e8901e',.35);});}
  if(m4>.3){u('jote')(120+Math.sin(T)*30,40,T,1);}}
 /* ---- fauna: animales que beben del canal o comen forraje regado con él ---- */
 function fauna(T){cielo(84,T,0);montanas(T,88);rect(0,88,W,92,'#7a9a4a');for(let i=0;i<W;i+=9)rect(i,88+((i*17)%60),3,2,'#6a8a3a');
  for(let i=0;i<W;i++){const y=128+Math.round(Math.sin(i/30)*4);rect(i,y,1,10,'#8a6a30');if((i+Math.floor(T*10))%9===0)px(i,y+3,'#c8a050');}
  u('cabra')(90,128,T,1,'bebe');u('cabra')(130,130,T,2,'come');if(V.vaca)V.vaca(200,126,T,1);u('garza')(270,128,T,true);
  for(let k=0;k<3;k++)u('pezV')(30+k*24,133,true);for(let k=0;k<20;k++){const x=(k*47+T*15)%W;lit(()=>px(x,130+(k%3)*2,'#e8901e'));}
  for(let r=0;r<4;r++)for(let i=0;i<W;i+=12)rect(i+(r*6)%12,96+r*6,5,4,'#4e7a2e');}
 /* ---- laguna del club de golf: cancha alrededor, laguna al centro, equipo en la orilla ---- */
 function golf(T){cielo(80,T,0);montanas(T,84);rect(0,84,W,96,'#5f9a3e');for(let i=0;i<W;i+=16)rect(i,84,8,96,'#68a446');
  ellipse(268,104,26,7,'#e8d8a0');ellipse(40,100,20,6,'#e8d8a0');rect(286,74,1,22,'#e8e8e8');const fw=Math.floor(T*4)%2;rect(287,74,8,5,'#d52b1e');rect(287+fw,79,1,1,'#d52b1e');ellipse(286,96,3,1,'#2a2a2a');
  for(let k=0;k<7;k++){const x=20+k*46;rect(x,70,3,16,'#6a4a30');ellipse(x+1,66,9,8,'#3e6e3a');}
  ellipse(176,134,104,24,'#4a6a7a');ellipse(176,134,98,21,'#5a7c8a');for(let i=0;i<6;i++)rect(100+i*26,130+Math.round(Math.sin(T+i)*1),14,1,'#8aaab8');
  for(let k=0;k<5;k++)u('pezV')(120+k*22,134+(k%2)*6,true);u('cisne')(150,128,T,1,true);u('cisne')(210,138,T,2,true);u('cisne')(190+Math.sin(T*.4)*20,124,T,3,false);
  u('patoV')(130,140,T,1,true);u('tagua')(232,128,T,2,true);u('patoV')(244+Math.sin(T*.5)*8,140,T,3,false);
  for(let k=0;k<3;k++){const x=((T*18+k*110)%(W+40))-20;V.gaviota&&V.gaviota(x,30+k*8,T,k,'#ffffff');}
  rect(40,148,22,6,'#c8c0b0');rect(42,154,2,8,'#6a6a6a');rect(58,154,2,8,'#6a6a6a');u('cisne')(50,146,T,4,true);
  persona(SAG,22,166,{...vida(T,1,false),brazoD:'frente'});persona(LAB,74,166,{...vida(T,2,true),brazoD:'frente'});persona(PDI,96,166,{...vida(T,3,false)});u('hielera')(104,156,T);}
 /* ---- Zoológico Nacional: los animales beben agua potable ---- */
 function zoo(T){cielo(90,T,0);montanas(T,92);rect(0,92,W,88,'#8aa05a');rect(0,92,W,2,'#6a8040');
  for(let x=10;x<W;x+=14){rect(x,104,2,40,'#6a5a48');}rect(0,108,W,2,'#7a6a58');rect(0,126,W,2,'#7a6a58');
  ellipse(220,150,40,9,'#5aa0d0');ellipse(220,150,36,7,'#7ac0e8');u('pinguino')(200,148,T,1);u('pinguino')(232,150,T,2);u('pelicanoPie')(260,146,T,1);
  u('cabra')(90,146,T,1,'bebe');rect(70,140,40,8,'#9aa4ae');rect(72,141,36,5,'#7ac0e8');rect(110,118,3,24,'#9aa4ae');rect(104,118,10,3,'#9aa4ae');
  const ph=(T*3)%1;lit(()=>{for(let k=0;k<4;k++)px(105,121+((ph*20+k*5)%18),'#9ad0f0');});
  persona(P({ropa:'#2f6f3a',sombrero:'jockey',gorro:'#2f6f3a'}),130,162,{...vida(T,1,false),brazoD:'frente'});persona(LAB,160,162,{...vida(T,2,true),brazoD:'frente'});u('botella')(166,140,'#2f6f8f');}
 /* ---- bagrecito: corte del río con un pez pequeño con bigotes entre las piedras ---- */
 function bagre(T){for(let j=0;j<H;j++){const k=j/H;rect(0,j,W,1,V.mix?V.mix('#6ab4d8','#1e4a68',k):'#2a5a7a');}
  lit(()=>{for(let k=0;k<6;k++){const x=30+k*55+Math.sin(T*.5+k)*8;for(let j=0;j<120;j+=2)rect(x+j*.2,j,3,2,'#ffffff',.06);}});
  rect(0,150,W,30,'#6a5a44');for(let k=0;k<22;k++){const x=(k*37)%W,y=148+((k*11)%10);ellipse(x,y,9+(k%4)*3,6,['#8a8070','#7a7060','#9a9080'][k%3]);}
  for(let k=0;k<7;k++){const x=20+k*46;for(let j=0;j<40;j+=2)rect(x+Math.round(Math.sin(T*1.5+j*.2+k)*2),150-j,2,2,'#3e7a3a');}
  const bx=40+((T*16)%220),by=138+Math.sin(T*2)*3,dir=1;
  ellipse(bx+12,by+3,14,4,'#8a6a40');rect(bx+2,by-1,20,2,'#9a7a4a');rect(bx-6,by+1,8,4,'#7a5a34');rect(bx-10,by-1,4,8,'#6a4a2a');ellipse(bx+24,by+3,5,3,'#8a6a40');px(bx+26,by+2,'#111');px(bx+27,by+2,'#111');
  for(let k=0;k<6;k++)rect(bx+2+k*4,by+2+(k%2),2,1,'#5a4024');rect(bx+10,by+6,6,2,'#7a5a34');line(bx+28,by+4,bx+38,by+8,'#e8d8b8');line(bx+28,by+3,bx+38,by-1,'#e8d8b8');line(bx+27,by+5,bx+35,by+11,'#e8d8b8');
  lit(()=>glow(bx+12,by+3,22,'#fff0c0',.10));
  for(let k=0;k<6;k++){const ph=((T*.6+k/6)%1);px(bx+16+k*2,by-ph*40,'#dff2ff',(1-ph)*.6);}}
 /* ---- humedal urbano del Mapocho ---- */
 function humedal(T){cielo(70,T,0);for(let k=0;k<12;k++){const x=k*28,h=20+((k*37)%30);rect(x,70-h,22,h,['#8a96a8','#7a8698','#9aa6b8'][k%3]);lit(()=>{for(let j=0;j<h-6;j+=6)rect(x+4,70-h+4+j,3,2,'#f0e8a0',.6);});}
  rect(0,70,W,34,'#6a8a58');for(let i=0;i<W;i++){const y=96+Math.round(Math.sin(i/26+T*.3)*3);rect(i,y,1,40,'#5a8aa8');if((i+Math.floor(T*12))%11===0)px(i,y+5,'#e8f4ff');}
  rect(0,134,W,46,'#5f8a44');for(let k=0;k<40;k++){const x=(k*23)%W;rect(x,128,1,10,'#3e6e2a');rect(x+2,126,1,12,'#4e7a32');}
  u('garza')(70,120,T,false);u('tagua')(150,112,T,1,false);V.pato&&V.pato(190+Math.sin(T*.5)*20,108,T,1);V.pato&&V.pato(220+Math.sin(T*.4)*16,114,T,2);
  const rx=110,ry=146;ellipse(rx,ry,5,3,'#5a7a3a');px(rx-2,ry-3,'#e8e0a0');px(rx+2,ry-3,'#e8e0a0');px(rx-2,ry-3,'#111');if(Math.floor(T*1.5)%5===0)rect(rx-4,ry+1,2,1,'#5a7a3a');
  for(let k=0;k<2;k++){const ph=((T+k*9)%18)/18;persona(GENTE[k+2],-20+ph*360,172,{walk:Math.floor(T*7+k)%4});}}
 /* ---- nieve récord y aviso a la SMA ---- */
 function nieve(T){const s=EV(T,0,7);cielo(90,T,0);rect(0,96,W,84,'#7d6e5c');rect(0,150,W,30,'#6a5d4e');ridge(0,110,i=>60+fbm(i/40)*40,'#8b9cc6');for(let i=0;i<W;i++){const y=Math.round(60+fbm(i/40)*40);rect(i,y,1,Math.round(6+s*16),'#f4f8fc');}
  for(let k=0;k<6;k++){const y=110+k*8;rect(0,y,200,8,['#8a7a66','#94836d','#9d8c75','#8a7a66','#7d6e5c','#706252'][k]);rect(0,y,200,1,'#f4f8fc',s*.8);}
  ellipse(150,150,30,6,'#4d9a8a');ellipse(150,150,30*Math.min(1,.6+s*.5),6,'#4d9a8a');
  for(let k=0;k<70;k++){const x=((k*53.7+T*10)%W),y=((k*97.3+T*30)%H);px(x,y,'#ffffff',.8);}
  rect(240,108,60,40,'#d8dce2');rect(238,104,64,5,'#4a5a70');for(let k=0;k<3;k++)rect(248+k*16,116,10,8,'#9ab4d0');
  if(T>8&&T<14){const k=EV(T,8,13),x=150+k*110,y=120-Math.sin(k*Math.PI)*40;rect(x-6,y-4,12,8,'#f4f1ea');line(x-6,y-4,x,y,'#8a8a8a');line(x+6,y-4,x,y,'#8a8a8a');}
  if(T>14){rect(30,150,14,20,'#c8ccd2');rect(54,150,14,20,'#c8ccd2');rect(30,146,14,4,'#9aa0a8');rect(54,146,14,4,'#9aa0a8');const b=Math.floor(T*3)%2;lit(()=>{line(52,148,70,170,b?'#ff3030':'#b02020');line(70,148,52,170,b?'#ff3030':'#b02020');rect(36,142,2,4,'#50c050');});}}
 const S={
  tv:tvDe(insetRio),tvMina:tvDe(insetMina),tvGato:tvDe(insetGato),tvMar:tvDe(insetMar),
  repMina:repDe(T=>{(C0.mina?C0.mina.fn:(t=>cielo(100,t,0)))(T);}),
  repPlanta:repDe(T=>{(F.planta||F.municipio||(()=>cielo(100,T,0)))(T,ST,0);}),
  repRio:repDe(T=>{(F.rio||F.humedal||(()=>cielo(100,T,0)))(T,ST,0);}),
  prensaGob:{modo:()=>'dia',fn:prensaGob},prensaMina:{modo:()=>'dia',fn:prensaMina},
  diario:{modo:()=>'dia',fn:diario},cadena:{modo:()=>'dia',fn:cadena},fauna:{modo:()=>'dia',fn:fauna},
  golf:{modo:()=>'dia',fn:golf},zoo:{modo:()=>'dia',fn:zoo},bagre:{modo:()=>'dia',fn:bagre},
  humedalUrb:{modo:()=>'dia',fn:humedal},nieve:{modo:()=>'dia',fn:nieve},
  mar:C0.costaMapocho||tvDe(insetMar)};
 return {cine:S,VX:V};
})();
/* qué animación acompaña cada hecho real (lo que no está aquí se muestra como noticiero) */
const FACT_ANIM={
 rDetect:{k:'diario',tit:'La primera alerta vino del agua potable',sub:'Según La Tercera'},
 rAntes:{k:'nieve',pasos:[[0,'9 de noviembre: la nieve en la faena es la mayor en 40 años, y la empresa escribe a la SMA (Superintendencia del Medio Ambiente).'],[8,'Promete limpiar obras, revisar canales y bombas, y derivar excesos al tranque Las Tórtolas.'],[14,'10 de noviembre: queda fuera de servicio una de las dos líneas de cal de la planta de neutralización.']]},
 r0:{k:'repMina',tit:'En vivo · Los Bronces, Lo Barnechea',sub:'Falla eléctrica y rebalse al estero San Francisco'},
 rCadena:{k:'cadena',pasos:[[0,'1. Los metales llegan al agua y se depositan en el sedimento del fondo.'],[6,'2. Matan a los microorganismos que son la base de la cadena.'],[12,'3. Los peces los acumulan en las branquias y el hígado.'],[18,'4. Las aves y mamíferos que comen esos peces también se intoxican.']]},
 rFaunaRiesgo:{k:'fauna',pasos:[[0,'Los animales no necesitan beber del río para estar en riesgo.'],[6,'Los metales pasan al forraje regado y a los peces.'],[12,'Pueden quedar en la carne, la leche o los órganos de los animales.']]},
 rZoo:{k:'zoo',tit:'Zoológico Nacional: solo agua potable',sub:'Parquemet'},
 rFauna:{k:'golf',tit:'SAG y PDI: peritaje en la laguna',sub:'Club de Golf Los Leones'},
 rGolf:{k:'golf',tit:'Mueren cisnes, patos y peces en una laguna',sub:'Club de Golf Los Leones, Las Condes'},
 rCDE30:{k:'tv',tit:'CDE: «daño severo e irreparable»',sub:'Tele13 Radio'},
 rProto30:{k:'tv',tit:'CDE pide aviso de descargas en 30 minutos',sub:'Noticias'},
 rLeg:{k:'tvMina',tit:'SMA formula tres cargos contra Anglo American',sub:'Multas de hasta 16 mil UTA'},
 rCosta:{k:'mar',pasos:[[0,'El agua del Mapocho sigue por el Maipo hasta el mar.'],[6,'En la confluencia se midió pH 4,9 en el Mapocho.'],[12,'Se tomaron muestras de agua y sedimento en la costa.']]},
 rBagre:{k:'bagre',pasos:[[0,'El bagrecito, un pez nativo pequeño con bigotes, había vuelto al Mapocho.'],[8,'Está clasificado como especie vulnerable.']]},
 rHumedal:{k:'humedalUrb',pasos:[[0,'El río Mapocho fue reconocido como humedal urbano en enero de 2026.'],[6,'Más de 600 hectáreas, desde Lo Barnechea hasta Padre Hurtado.'],[12,'Hay especies amenazadas, como la rana chilena.']]},
 rCEO:{k:'ceo'},rMasCEO:{k:'ceo'},
 rProt:{k:'protesta'},
 rPol:{k:'prensaMina',tit:'Ministro de Minería en Los Bronces: «gravísima»',sub:'Visita a la faena'},
 rDebate:{k:'prensaGob',tit:'Punto de prensa',sub:'Gobierno Regional Metropolitano'},
 rOrrego:{k:'prensaGob',tit:'Punto de prensa',sub:'Gobierno Regional Metropolitano'},
 rVoc:{k:'prensaGob',tit:'Vocería de Gobierno',sub:'Punto de prensa'},
 rAgua:{k:'repPlanta',tit:'En vivo · Planta de agua potable',sub:'Seis de ocho plantas detenidas'},
 rGato:{k:'tvGato',tit:'Primer registro del gato andino en Yerba Loca',sub:'Cámaras trampa'},
 r1:{k:'repRio',tit:'En vivo · estero San Francisco',sub:'Descargas desde el 25 de noviembre'}
};
(()=>{if(typeof PX==='undefined'||!PX||!MAPO.VX)return;const orig=PX.cinePx;PX.cinePx=function(cv,kind,onT){const s=MAPO.cine[kind];if(s&&cv&&cv.getContext){MAPO.VX.tocar(cv,s.fn,s.modo,{onT,quieto:16});return;}return orig.apply(this,arguments);};})();
