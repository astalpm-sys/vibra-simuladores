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
 function prensaMina(T){rajo(T,false);const v=sty(T,3,true);persona(P({...AUT,sombrero:'casco',extra:['chaleco']}),200,152,{...v,brazoD:v.talk?'gesto':'abajo'});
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
 /* ================= escenas por noticia (28-12, 2.ª tanda) ================= */
 const ALC=P({piel:'#c99a6e',pelo:'#cfc8bd',ropa:'#3a3f48',extra:['credencial']});
 const TRAJE=P({piel:'#f1c9a5',pelo:'#cfc8bd',ropa:'#1d2433',peinado:'corto'});
 const SMA=P({piel:'#d9a47e',pelo:'#3a2418',ropa:'#e8701e',sombrero:'casco',extra:['chaleco']});
 /* auto: x = parte trasera, y = suelo, dir 1 = mira a la derecha */
 function auto(x,y,c,dir,T,tipo){const w=tipo==='van'?24:tipo==='pick'?22:18;const X=dir>0?x:x-w;
  rect(X,y-8,w,5,c);rect(X,y-4,w,1,sh(c,-.35));
  if(tipo==='van'){rect(X+2,y-14,w-4,6,c);rect(X+(dir>0?w-8:3),y-13,5,3,'#9ec4e6');rect(X+5,y-13,8,3,'#9ec4e6');}
  else if(tipo==='pick'){rect(X+(dir>0?w-11:3),y-13,8,5,c);rect(X+(dir>0?w-9:5),y-12,4,3,'#9ec4e6');rect(X+(dir>0?1:w-10),y-9,9,1,sh(c,-.3));}
  else{rect(X+4,y-12,w-8,4,c);rect(X+5,y-11,4,2,'#9ec4e6');rect(X+w-9,y-11,4,2,'#9ec4e6');}
  for(const wx of [X+4,X+w-4]){ellipse(wx,y-2,2.4,2.4,'#151515');px(wx,y-2,Math.floor(T*8)%2?'#8a8a8a':'#5a5a5a');}
  lit(()=>{px(dir>0?X+w-1:X,y-7,'#fff6c0');glow(dir>0?X+w+2:X-3,y-7,5,'#fff6c0',.25);px(dir>0?X:X+w-1,y-7,'#ff3020');});}
 function trafico(T,y,n,vel,cols){for(let k=0;k<n;k++){const dir=k%2?-1:1,sp=vel*(.8+(k%3)*.2),L=W+60;let x=((T*sp+k*L/n)%L)-30;if(dir<0)x=W-x;
  auto(x,y+(dir<0?-6:0),cols[k%cols.length],dir,T,k%5===3?'van':k%4===2?'pick':'auto');}}
 /* camión minero de extracción */
 function camion(x,y,T,carga,dir,mueve){const X=x;const f=dir>0;rect(X,y-16,38,9,'#e8b020');rect(X,y-8,38,2,'#b8860b');
  rect(f?X+28:X,y-24,10,8,'#e8b020');rect(f?X+30:X+2,y-22,6,4,'#9ec4e6');rect(f?X:X+10,y-22,28,6,'#c09018');
  if(carga){for(let i=0;i<26;i++){const hh=3+Math.round(Math.sin(i*.4)*2);rect((f?X+1:X+11)+i,y-22-hh,1,hh,i%3?'#8a6a4a':'#7a5a3a');}}
  rect(f?X+36:X,y-12,2,3,'#ff9a20');
  for(const wx of [X+8,X+30]){ellipse(wx,y-4,6,6,'#151515');ellipse(wx,y-4,3,3,'#3a3a3a');const a=mueve?T*6:0;px(wx+Math.round(Math.cos(a)*2),y-4+Math.round(Math.sin(a)*2),'#9a9a9a');}
  if(mueve)for(let k=0;k<4;k++){const ph=(T*1.2+k/4)%1;ellipse(f?X-4-ph*20:X+42+ph*20,y-4-ph*8,3+ph*6,2+ph*4,'#c8b8a0',(1-ph)*.5);}}
 function excavadora(x,y,T){rect(x,y-6,30,6,'#3a3a3a');for(let k=0;k<6;k++)px(x+2+k*5,y-3,'#6a6a6a');rect(x+4,y-18,20,12,'#e8b020');rect(x+16,y-24,8,6,'#e8b020');rect(x+18,y-23,4,3,'#9ec4e6');
  const a=Math.sin(T*1.2)*.5;const bx=x+30+Math.round(Math.cos(a)*14),by=y-26+Math.round(Math.sin(a)*10);line(x+22,y-16,bx,by,'#c09018');line(x+23,y-16,bx+1,by,'#c09018');rect(bx-2,by,7,6,'#7a6a4a');}
 /* rajo con bancos escalonados, camiones en la rampa y polvo */
 function rajo(T,activo){cielo(66,T,0);montanas(T,70);rect(0,70,W,110,'#7d6e5c');for(let i=0;i<W;i++){const y=Math.round(60+fbm(i/50+2)*18);rect(i,y,1,10,'#f4f8fc');}
  const cols=['#8a7a66','#94836d','#9d8c75','#8a7a66','#7d6e5c','#706252','#665846'];
  for(let k=0;k<7;k++){const y=74+k*11,ins=k*14;rect(ins,y,W-ins*2,11,cols[k]);rect(ins,y,W-ins*2,1,sh(cols[k],.15));}
  rect(98,150,124,30,'#5e5242');ellipse(160,160,40,7,activo?'#4d9a8a':'#3d7a6a');
  for(let k=0;k<3;k++){const lane=k;const y=106+lane*22;const L=W-lane*28*2;const dir=k%2?-1:1;const t=activo?(T*(14+k*3)+k*90)%(L+60):40+k*70;
   const x=dir>0?lane*28+t-50:W-lane*28-t+12;if(x>-40&&x<W)camion(x,y,T,dir<0,dir,activo);}
  excavadora(124,150,activo?T:0);
  rect(250,112,50,22,'#d8dce2');rect(248,108,54,5,'#4a5a70');for(let k=0;k<3;k++)rect(256+k*15,118,9,7,'#9ab4d0');
  auto(activo?((T*30)%360)-30:262,178,'#f4f4f4',1,T,'pick');
  if(activo)for(let k=0;k<14;k++){const ph=(T*.15+k/14)%1;ellipse((k*61)%W,140-ph*70,8+ph*20,4+ph*8,'#d8c8b0',(1-ph)*.22);}
  else{for(let i=0;i<W;i+=12){rect(i,166,8,3,Math.floor(i/12)%2?'#f2d23a':'#14101a');}rect(30,150,2,18,'#9a9a9a');rect(40,150,2,18,'#9a9a9a');rect(26,148,22,8,'#f4f1ea');rect(26,148,22,2,'#d52b1e');}}
 /* avión que aterriza, rueda a la terminal y luego llega un auto */
 function avion(x,y,T,tren){const _x=x;rect(x,y-6,48,7,'#f4f4f4');ellipse(x+48,y-3,5,3.5,'#f4f4f4');rect(x,y-1,48,1,'#c8ccd2');rect(x+4,y-4,40,1,'#2d5f9a');
  for(let k=0;k<10;k++)px(x+10+k*3,y-5,'#3a5a8a');px(x+48,y-5,'#3a5a8a');px(x+49,y-5,'#3a5a8a');
  for(let j=0;j<10;j++)rect(x-2+j,y-6-j,4,1,'#e4e8ee');rect(x-3,y-16,5,2,'#2d5f9a');
  for(let j=0;j<6;j++)rect(x+18-j*2,y-1+j,16,1,'#d8dce2');ellipse(x+22,y+5,4,2,'#9aa0a8');
  if(tren){rect(x+10,y+1,1,3,'#333');rect(x+40,y+1,1,3,'#333');ellipse(x+10,y+5,1.6,1.6,'#151515');ellipse(x+40,y+5,1.6,1.6,'#151515');}
  lit(()=>{if(Math.floor(T*3)%2)px(x+20,y+6,'#ff3030');px(x+50,y-2,'#fff6c0');});}
 function aeropuerto(T){cielo(110,T,0);montanas(T,116);rect(0,116,W,64,'#6f8a58');rect(0,138,W,16,'#4a4d52');for(let i=0;i<W;i+=24)rect(i+((T*0)|0),145,12,2,'#f4f4f4');
  rect(196,96,124,22,'#d8dce2');rect(196,92,124,5,'#4a5a70');for(let k=0;k<9;k++)rect(202+k*13,100,9,12,'#9ab4d0');rect(290,74,6,22,'#c8ccd2');rect(286,68,14,7,'#9ab4d0');
  const k1=EV(T,0,6),k2=EV(T,6,11);let ax,ay;if(T<6){ax=W+20-k1*260;ay=40+k1*k1*100;}else{ax=80+k2*80;ay=146-(1-k1)*0;}
  if(T<6&&k1>.98)ay=146;avion(Math.round(ax),Math.round(Math.min(146,ay)),T,ay>120);
  if(T>=6&&T<11){for(let k=0;k<3;k++){const ph=(T*2+k/3)%1;ellipse(ax-ph*20,146,2+ph*4,1+ph*2,'#d8dce2',(1-ph)*.5);}}
  rect(0,166,W,14,'#4a4d52');for(let i=0;i<W;i+=24)rect(i,172,12,1,'#f4f4f4');
  if(T>10){const k3=EV(T,10,15);auto(-30+k3*210,178,'#1a1a1f',1,T,'auto');auto(-60+k3*210,178,'#1a1a1f',1,T,'auto');
   if(T>15){persona(TRAJE,196,176,{...vida(T,1,false)});for(let q=0;q<3;q++){persona(GENTE[q],232+q*18,176,{...vida(T,q,false)});camara(226+q*18,154,T,q);flash(238+q*18,150,T,q);}}}}
 /* tribunal: tres ministros/as en el estrado, abogados en las mesas */
 function tribunal(T){(F.concejo||(()=>{rect(0,0,W,H,'#6a4a30');}))(T,ST,0);
  for(let k=0;k<3;k++){persona(P({...TRAJE,ropa:'#14101a',pelo:['#cfc8bd','#3a2418','#8a5a34'][k],peinado:['corto','bob','moño'][k]}),118+k*42,104,{...vida(T,k,k===1&&Math.floor(T/3)%2===0)});}
  rect(70,104,190,22,'#5a3a24');rect(70,104,190,2,'#7a5a3a');
  const g=Math.floor(T*1.5)%6===0;rect(196,g?96:92,8,4,'#3a2414');rect(199,g?100:96,2,6,'#3a2414');if(g)lit(()=>glow(200,103,8,'#fff6c0',.3));
  for(let s=0;s<2;s++){rect(30+s*170,146,90,8,'#6a4a30');rect(34+s*170,154,3,16,'#5a3a24');rect(116+s*170,154,3,16,'#5a3a24');
   for(let q=0;q<2;q++)persona(P({...(s?TRAJE:GENTE[q+2]),ropa:s?'#1d2433':'#3a3f48'}),55+s*170+q*36,150,{...vida(T,q+s*2,s===0&&q===0&&Math.floor(T/3)%2===1),brazoD:'frente'});
   rect(44+s*170,142,12,4,'#f4f1ea');rect(80+s*170,142,10,5,'#f4f1ea');}}
 /* fiscalía: llega un auto negro y alguien entra rodeado de prensa */
 function fiscalia(T){cielo(84,T,0);rect(0,84,W,44,'#b8c4d0');rect(40,40,240,88,'#9aa0a8');for(let r=0;r<5;r++)for(let c=0;c<10;c++)rect(52+c*22,48+r*15,14,9,'#5a7a9a');rect(140,100,40,28,'#3a4a5a');rect(156,100,1,28,'#9aa0a8');
  rect(0,128,W,52,'#7a7a7a');rect(0,150,W,30,'#4a4d52');for(let i=0;i<W;i+=24)rect(i,163,12,1,'#f4f4f4');
  const k=EV(T,0,5);auto(-40+k*170,166,'#1a1a1f',1,T,'van');
  const w=EV(T,6,12);if(T>5)persona(TRAJE,150-0+ (T>6?0:0),148-w*16,{walk:w<1?Math.floor(T*6)%4:0});if(T>5)persona(PDI,134,148-w*16,{walk:w<1?Math.floor(T*6)%4:0});
  for(let q=0;q<6;q++){const x=60+q*34;if(x>120&&x<190)continue;persona(GENTE[q],x,150,{...vida(T,q,false),brazoD:'frente'});if(q%2===0){camara(x-8,128,T,q);}flash(x+4,124,T,q);}}
 /* PDI: peritaje con trajes y maletines en la piscina de la faena */
 function peritaje(T){rajo(T,false);auto(30,176,'#f4f4f4',1,T,'van');rect(34,162,18,2,'#2d5f9a');auto(70,176,'#f4f4f4',1,T,'van');rect(74,162,18,2,'#2d5f9a');
  for(let q=0;q<3;q++){const x=140+q*22;persona(P({...PDI,ropa:'#e9eef2',extra:['bata']}),x,170,{...vida(T,q,false),brazoD:'frente'});}
  u('hielera')(206,164,T);u('botella')(212,152,'#2f6f8f');const s=Math.floor(T*2)%4;lit(()=>{if(s===0)glow(160,150,10,'#fff6c0',.4);});}
 /* laboratorio: alguien analiza muestras y un gráfico que baja (o sube) */
 function labo(T,modo){(F.labamb||F.laboratorio||(()=>rect(0,0,W,H,'#e8ecf0')))(T,ST,0);
  rect(176,34,120,70,'#14181f');rect(178,36,116,66,'#0b1220');lit(()=>{for(let i=0;i<5;i++)rect(180,40+i*14,112,1,'#1e2c44');const k=EV(T,1,10);let px0=184,py0=modo==='baja'?44:92;
   for(let i=0;i<=Math.round(k*100);i++){const x=184+i*1.06,y=modo==='baja'?44+48*(1-Math.exp(-i/22)):modo==='sube'?92-30*(i/100):70+Math.sin(i/8)*10;rect(x,y,2,2,'#f0a030');px0=x;py0=y;}lit(()=>glow(px0,py0,6,'#f0a030',.5));});
  persona(LAB,120,170,{...vida(T,1,false),brazoD:'frente'});for(let k=0;k<8;k++){rect(60+k*10,136,4,12,'#dfe8f0');rect(60+k*10,142,4,6,['#8a6a3a','#9a8a4a','#6a9ac8'][k%3]);}
  const p=(T*.7)%1;rect(134,128-p*4,2,10,'#9ab4d0');if(p>.8)lit(()=>px(135,140,'#6a9ac8'));}
 /* bocatoma: compuerta que se abre (o queda cerrada) y el agua entra al canal */
 function bocatoma(T,abre){cielo(84,T,0);montanas(T,88);rect(0,88,W,92,'#7a9a4a');
  for(let j=0;j<30;j++){const y=96+j;rect(0,y,W,1,j<4?'#6a8a58':(abre||j>18)?'#7a6a3a':'#7a6a3a');}rect(0,100,W,20,'#6a8a9a');for(let i=0;i<W;i+=9)px(i+Math.floor(T*10)%9,106+(i%3)*3,'#c8dcea');
  const k=abre?EV(T,2,8):0;rect(150,120,26,60,'#8a6a40');rect(154,124,18,56,abre&&k>.2?'#5a8aa8':'#6a5a3a');
  for(let i=0;i<Math.round(k*56);i+=3)rect(156+((i+Math.floor(T*12))%14),124+i,2,2,'#c8dcea');
  rect(146,112,34,4,'#6a6a6a');rect(150,116,26,4,'#5a5a5a');rect(152,116-Math.round(k*10),22,10,'#7a7a7a');
  const a=T*(abre?2:0);ellipse(163,104,6,6,'#3a3a3a');ellipse(163,104,4,4,'#7a7a7a');px(163+Math.round(Math.cos(a)*4),104+Math.round(Math.sin(a)*4),'#d0d0d0');
  persona(P({piel:'#b8805a',pelo:'#222',ropa:'#2f7d4f',sombrero:'jockey',gorro:'#8a6a30'}),196,128,{...vida(T,1,false),brazoD:abre?'frente':'abajo'});
  for(let r=0;r<5;r++)for(let i=0;i<120;i+=10){const g=abre?Math.min(1,k*1.4):.2;rect(200+i+(r%2)*5,144+r*7,6,3,V.mix?V.mix('#a08a4a','#4e8a2e',g):'#6a8a3a');}
  persona(LAB,112,130,{...vida(T,2,false),brazoD:'frente'});u('botella')(120,120,'#2f6f8f');}
 /* lechugas: hileras de lechuga y venta detenida */
 function lechugas(T,prohib){cielo(84,T,0);montanas(T,88);rect(0,88,W,92,'#8a6a40');
  for(let r=0;r<6;r++)for(let i=0;i<W;i+=14){const x=i+(r%2)*7,y=100+r*13;ellipse(x,y,6,4,'#5aa83a');ellipse(x,y-1,4,3,'#7ac850');px(x,y-2,'#a8e070');}
  if(prohib){rect(220,116,2,30,'#6a4a30');rect(200,104,42,16,'#f4f1ea');rect(200,104,42,3,'#d52b1e');lit(()=>{line(212,108,230,118,'#d52b1e');line(230,108,212,118,'#d52b1e');});
   for(let k=0;k<6;k++)rect(40+k*12,160,10,8,'#7a5a3a');auto(150,178,'#e8e8e8',1,T,'pick');}
  persona(P({piel:'#8d5a3b',pelo:'#1f1a17',ropa:'#5a5f6e',sombrero:'jockey',gorro:'#3a3a3a'}),110,170,{...vida(T,3,false)});}
 /* feria libre: puestos, gente que duda en comprar */
 function feria(T){(F.feria||(()=>cielo(100,T,0)))(T,ST,0);for(let q=0;q<4;q++){const ph=((T*.07+q/4)%1);persona(GENTE[q],-10+ph*340,176,{walk:Math.floor(T*6+q)%4});}
  persona(P({piel:'#c99a6e',pelo:'#2a1c14',ropa:'#3f7a4f',peinado:'moño'}),110,150,{...vida(T,2,true),brazoD:'gesto'});}
 /* parque cerrado con cinta y letreros */
 function parqueCerrado(T){cielo(84,T,0);montanas(T,88);rect(0,88,W,92,'#6f9a4e');for(let k=0;k<9;k++){const x=10+k*38;rect(x,92,3,18,'#6a4a30');ellipse(x+1,86,10,9,'#3e7a3a');}
  for(let i=0;i<W;i++){const y=124+Math.round(Math.sin(i/30+T*.4)*3);rect(i,y,1,14,'#7a7a5a');}
  for(let i=0;i<W;i+=2){const y=150+Math.round(Math.sin(i/20+T*3)*1);rect(i,y,2,2,Math.floor(i/8)%2?'#f2d23a':'#14101a');}for(let x=10;x<W;x+=60)rect(x,146,2,24,'#9a9a9a');
  rect(140,154,40,16,'#f4f1ea');rect(140,154,40,3,'#d52b1e');rect(158,170,2,10,'#6a4a30');persona(P({ropa:'#2b3550',sombrero:'jockey',gorro:'#2b3550'}),200,176,{...vida(T,1,false)});
  persona(GENTE[0],60,176,{...vida(T,3,false)});persona(GENTE[4]||GENTE[1],80,176,{...vida(T,4,false)});}
 /* reunión de autoridades en una sala con bandera */
 function reunion(T,vacia){rect(0,0,W,H,'#e8dcc4');rect(0,120,W,60,'#7a5a3a');bandera(26,20,30,T);rect(250,20,50,60,'#9ab4d0');rect(274,20,2,60,'#e8dcc4');
  rect(60,112,200,12,'#5a3a24');rect(60,112,200,2,'#7a5a3a');
  for(let k=0;k<6;k++){const x=78+k*33;rect(x-6,92,14,22,'#3a2414');if(!vacia)persona([ALC,AUT,GENTE[0],TRAJE,GENTE[2],GENTE[3]][k],x+1,124,{...vida(T,k,Math.floor(T/2.5)%6===k),brazoD:'frente'});else{rect(x-2,108,10,4,'#f4f1ea');}}
  for(let k=0;k<4;k++)rect(90+k*44,108,10,4,'#f4f1ea');}
 /* Senado: hemiciclo y orador */
 function senado(T){rect(0,0,W,H,'#5a2a2a');for(let x=0;x<W;x+=16)rect(x,0,1,90,'#6a3434');bandera(150,8,22,T);
  for(let r=0;r<3;r++)for(let k=0;k<10;k++){const x=20+k*30+(r%2)*10,y=110+r*22;rect(x-6,y-4,16,6,'#7a5a3a');persona(GENTE[(k+r)%6],x+2,y+4,{...vida(T,k+r,false)});}
  rect(140,150,40,30,'#4a2a1a');persona(AUT,160,154,{...vida(T,1,true),brazoD:'gesto'});microfono(166,140,'#333');}
 /* Londres: lluvia, bus de dos pisos y protesta frente a una oficina */
 function londres(T){rect(0,0,W,H,'#8a9098');cielo(100,T,0);rect(0,0,W,100,'#9aa0a8',.6);for(let k=0;k<9;k++){const h=40+((k*37)%40);rect(k*36,100-h,30,h,['#6a6458','#7a7468','#5a564e'][k%3]);for(let j=0;j<h-8;j+=9)for(let c=0;c<3;c++)rect(k*36+4+c*9,100-h+5+j,5,5,'#c8c8a0');}
  rect(0,100,W,80,'#5a5d62');rect(0,140,W,40,'#4a4d52');const bx=((T*30)%420)-80;rect(bx,118,50,24,'#c8201e');rect(bx,129,50,1,'#8a1010');for(let k=0;k<6;k++){rect(bx+3+k*8,121,6,5,'#9ec4e6');rect(bx+3+k*8,132,6,5,'#9ec4e6');}ellipse(bx+10,143,3,3,'#151515');ellipse(bx+40,143,3,3,'#151515');
  for(let q=0;q<7;q++){const x=30+q*40;persona(GENTE[q%6],x,176,{...vida(T,q,false),brazoD:'arriba'});rect(x-8,140,16,10,'#f4f1ea');rect(x-8,140,16,2,q%2?'#d52b1e':'#14101a');}
  for(let k=0;k<90;k++){const x=((k*53.1+T*20)%W),y=((k*71.3+T*160)%H);px(x,y,'#d8e0f0',.6);px(x,y+1,'#d8e0f0',.4);}}
 /* desembocadura: santuario con aves */
 function santuario(T){cielo(80,T,0);rect(0,76,W,14,'#2f6f9a');rect(0,80,W,8,'#2f6f9a');for(let i=0;i<W;i++){const y=88+Math.round(Math.sin(i/20+T)*2);rect(i,y,1,30,'#4a8aa8');}rect(0,116,W,64,'#c8b888');
  for(let k=0;k<40;k++){const x=(k*23)%W;rect(x,118,1,10,'#6a8a3a');}
  u('garza')(60,124,T,false);u('garza')(240,126,T,false);u('tagua')(120,108,T,1,false);V.pato&&V.pato(170+Math.sin(T*.5)*16,104,T,1);u('pelicanoPie')(280,138,T,1);
  for(let k=0;k<6;k++){const x=((T*22+k*60)%(W+40))-20;V.gaviota&&V.gaviota(x,26+k*7,T,k,'#ffffff');}
  persona(LAB,140,170,{...vida(T,2,false),brazoD:'frente'});u('botella')(148,158,'#2f6f8f');}
 /* pesca artesanal: botes en la caleta y pescadores que piden muestreos */
 function pesca(T){(F.caleta||F.muelle||(()=>cielo(100,T,0)))(T,ST,0);for(let k=0;k<2;k++){const x=((T*10+k*160)%(W+60))-30,y=124+k*6;rect(x,y,26,5,k?'#2d5f9a':'#d52b1e');rect(x+3,y-2,20,2,'#f4f4f4');rect(x+12,y-14,1,12,'#6a4a30');}
  for(let q=0;q<4;q++)persona(P({...GENTE[q],sombrero:'jockey',gorro:'#f2d23a'}),60+q*26,176,{...vida(T,q,q===1),brazoD:q===1?'gesto':'abajo'});u('canasto')(170,170,T);u('pezV')(176,162,true);}
 /* deshielo: sol fuerte, nieve que se derrite y el agua que sube en la faena */
 function deshielo(T){const s=EV(T,0,12);cielo(90,T,0);rect(0,90,W,90,'#706252');lit(()=>glow(270,26,26+s*10,'#fff0a0',.5));
  ridge(0,110,i=>60+fbm(i/40)*40,'#8b9cc6');for(let i=0;i<W;i++){const y=Math.round(60+fbm(i/40)*40);rect(i,y,1,Math.max(1,Math.round(18-s*14)),'#f4f8fc');}
  for(let k=0;k<8;k++){const x=20+k*38;for(let j=0;j<30;j+=3){const ph=((T*.8+j/30+k*.13)%1);px(x+Math.sin(j)*2,74+ph*40,'#9ad0f0',.8);}}
  for(let k=0;k<6;k++){const y=110+k*8;rect(0,y,W,8,['#8a7a66','#94836d','#9d8c75','#8a7a66','#7d6e5c','#706252'][k]);}
  const lv=6+s*7;ellipse(160,152,46,lv,'#4d9a8a');rect(110,156,100,2,'#6a6a6a');if(s>.85)lit(()=>{for(let k=0;k<4;k++){const ph=(T*2+k/4)%1;px(208+ph*30,150+ph*20,'#4d9a8a');}});
  rect(280,110,8,40,'#f4f4f4');rect(282,150-Math.round(s*36),4,Math.round(s*36),'#d52b1e');ellipse(284,152,6,6,'#d52b1e');}
 /* planta de la faena: cañería que se rompe y sale solución al canal */
 function plantaMin(T,noche){cielo(90,T,0);montanas(T,94);rect(0,94,W,16,'#8a7a66');rect(0,110,W,70,'#7d6e5c');
  for(let k=0;k<3;k++){ellipse(60+k*50,96,18,6,'#a8b0b8');rect(42+k*50,96,36,30,'#9aa0a8');ellipse(60+k*50,126,18,5,'#8a9098');}
  rect(200,80,90,46,'#d8dce2');rect(198,76,94,5,'#4a5a70');for(let k=0;k<4;k++)rect(206+k*20,88,12,8,noche&&Math.floor(T*2+k)%2?'#3a4a5a':'#9ab4d0');
  rect(0,132,W,4,'#6a6a6a');rect(0,136,W,1,'#4a4a4a');const k=EV(T,3,6);
  if(k>0){lit(()=>{for(let j=0;j<20;j++){const ph=((T*2+j/20)%1);px(150+Math.sin(j)*4*ph,134+ph*30,'#6ad0b0');}});ellipse(150,170,10+k*40,3+k*4,'#4d9a8a');}
  if(k>0&&Math.floor(T*3)%2)lit(()=>{rect(292,60,4,4,'#ff3030');glow(294,62,10,'#ff3030',.5);});
  persona(P({...SMA,ropa:'#e8701e'}),90,170,{...vida(T,1,false),brazoD:'frente'});auto(250,178,'#f4f4f4',1,T,'pick');}
 /* inspección: la descarga detenida y el agua más clara */
 function inspeccion(T){cielo(84,T,0);montanas(T,88);rect(0,88,W,92,'#7d6e5c');for(let i=0;i<W;i++){const y=128+Math.round(Math.sin(i/30)*3);rect(i,y,1,14,V.mix?V.mix('#4d9a8a','#5a9ac8',EV(T,0,10)):'#5a9ac8');}
  rect(40,112,12,18,'#6a6a6a');rect(52,118,20,6,'#6a6a6a');for(let q=0;q<2;q++)persona(SMA,120+q*24,124,{...vida(T,q,q===0),brazoD:'frente'});rect(126,104,8,10,'#f4f1ea');
  auto(230,170,'#f4f4f4',1,T,'pick');}
 /* agua potable: camión aljibe y fila con bidones */
 function aljibe(T){cielo(80,T,0);rect(0,60,W,40,'#c8d4e0');for(let k=0;k<8;k++){const h=24+((k*37)%30);rect(k*42,96-h,36,h,['#c8b8a0','#b8a890','#d8c8b0'][k%3]);rect(k*42+6,96-h+8,8,8,'#9ab4d0');}
  rect(0,96,W,84,'#9a9a9a');rect(0,150,W,30,'#4a4d52');const k=EV(T,0,5);const x=-80+k*140;
  rect(x,124,50,20,'#2d5f9a');ellipse(x+24,124,24,8,'#2d5f9a');rect(x+50,118,16,26,'#e8e8e8');rect(x+54,121,8,6,'#9ec4e6');ellipse(x+12,146,5,5,'#151515');ellipse(x+56,146,5,5,'#151515');
  for(let q=0;q<5;q++){const px0=150+q*24;persona(GENTE[q%6],px0,150,{...vida(T,q,false),brazoD:'frente'});rect(px0+4,138,6,8,'#dfe8f0');}
  if(k>=1)lit(()=>{for(let j=0;j<10;j++)px(x+30,146+((T*20+j*2)%8),'#9ad0f0');});trafico(T,178,3,40,['#d52b1e','#f4f4f4','#3a6a9a']);}
 /* empresa: vocero/a con fondo neutro, sin logo */
 function empresa(T){rect(0,0,W,H,'#3a4048');for(let x=0;x<W;x+=30)rect(x,0,14,120,'#40464e');rect(110,24,100,30,'#5a6068');
  const v=sty(T,2,true);persona(TRAJE,160,118,{...v,brazoD:v.talk?'gesto':'abajo'});rect(138,108,44,40,'#22262c');
  for(let k=0;k<3;k++)microfono(150+k*9,100,['#d64a3a','#2f6f8f','#e9e9e9'][k]);rect(0,148,W,32,'#2a2a30');
  for(let q=0;q<6;q++){const x=24+q*52;const p=GENTE[q%6];espalda(x,172,p.ropa,p.pelo);if(q%2===0){rect(x+6,148,12,8,'#222');flash(x+12,150,T,q);}}}
 /* lista de exigencias: 16 casillas y solo 4 marcadas */
 function exigencias(T){prensaGob(T);rect(216,64,86,46,'#f4f1ea');rect(216,64,86,4,'#2b3550');const n=Math.min(4,Math.floor(EV(T,1,8)*4.99));
  for(let i=0;i<16;i++){const x=222+(i%8)*10,y=74+Math.floor(i/8)*16;rect(x,y,7,7,'#9aa0a8');rect(x+1,y+1,5,5,'#ffffff');if(i<n){line(x+1,y+3,x+3,y+5,'#2f7d4f');line(x+3,y+5,x+6,y,'#2f7d4f');}else if(T>9&&i<8)lit(()=>rect(x+1,y+1,5,5,'#ffd0d0'));}}
 /* confluencia del Mapocho con el Maipo */
 function confluencia(T){cielo(70,T,0);montanas(T,74);rect(0,74,W,106,'#6f8a58');for(let k=0;k<8;k++){const x=14+k*42;rect(x,80,3,12,'#6a4a30');ellipse(x+1,76,8,7,'#3e7a3a');}
  for(let j=0;j<=60;j++){const k=j/60;const x=20+k*150,y=100+k*40;rect(x-4,y,9,3,'#8a7a4a');}for(let j=0;j<=60;j++){const k=j/60;const x=300-k*130,y=96+k*44;rect(x-6,y,13,3,'#5a8aa8');}
  for(let j=0;j<=40;j++){const k=j/40;const x=170+k*40,y=140+k*36;rect(x-8,y,18,3,V.mix?V.mix('#7a8a7a','#5a8aa8',k):'#6a8a9a');}
  for(let i=0;i<30;i++){const ph=((T*.3+i/30)%1);px(20+ph*150,100+ph*40,'#c8a860');px(300-ph*130,96+ph*44,'#c8dcea');}}
 /* calles de Santiago con tránsito, para noticias de la ciudad */
 function ciudad(T){cielo(70,T,0);rect(0,60,W,50,'#c8d4e0');for(let k=0;k<10;k++){const h=34+((k*41)%44);rect(k*34,110-h,28,h,['#8a96a8','#7a8698','#9aa6b8'][k%3]);for(let j=6;j<h-6;j+=8)for(let c=0;c<3;c++)rect(k*34+4+c*8,110-h+j,4,4,'#d8e4f0');}
  rect(0,110,W,70,'#8a8a8a');rect(0,138,W,30,'#4a4d52');for(let i=0;i<W;i+=24)rect(i,152,12,1,'#f4f4f4');trafico(T,166,6,34,['#d52b1e','#f4f4f4','#3a6a9a','#f2d23a','#2f7d4f','#1a1a1f']);
  for(let q=0;q<3;q++){const ph=((T*.05+q/3)%1);persona(GENTE[q+1],-10+ph*340,134,{walk:Math.floor(T*6+q)%4});}}
 /* marcha por la avenida: gente con lienzos, familias y ciclistas */
 function bici(x,y,T,c){const a=T*8;persona(P({ropa:c,sombrero:'casco',gorro:'#f2d23a'}),x+8,y-3,{walk:0,brazoD:'frente'});for(const wx of [x,x+14]){ellipse(wx,y-4,4,4,'#151515');ellipse(wx,y-4,3,3,'#9aa0a8');px(wx+Math.round(Math.cos(a)*2),y-4+Math.round(Math.sin(a)*2),'#151515');}
  line(x,y-4,x+6,y-10,'#c8412f');line(x+6,y-10,x+14,y-4,'#c8412f');line(x+6,y-10,x+12,y-10,'#c8412f');}
 function marcha(T){ciudad(T);rect(0,138,W,42,'#4a4d52');
  for(let q=0;q<16;q++){const L=W+80;const x=((T*14+q*L/16)%L)-40;const y=150+(q%3)*9;const p=GENTE[q%6];persona(p,x,y,{walk:Math.floor(T*6+q)%4,brazoD:q%4===0?'arriba':'abajo'});
   if(q%4===0){rect(x,y-32,1,8,'#6a4a30');rect(x-10,y-40,22,9,'#f4f1ea');rect(x-10,y-40,22,2,q%8?'#2f7d4f':'#5a9ac8');rect(x-8,y-36,18,1,'#7a7a7a');}}
  for(let k=0;k<3;k++){const x=((T*30+k*120)%(W+60))-30;bici(x,178,T,['#3a6a9a','#d52b1e','#2f7d4f'][k]);}
  rect(30,104,260,3,'#7a7a7a');for(let i=30;i<290;i+=10)rect(i,104,2,10,'#8a8a8a');}
 const S={
  tv:tvDe(insetRio),tvMina:tvDe(insetMina),tvGato:tvDe(insetGato),tvMar:tvDe(insetMar),
  repMina:repDe(T=>{(C0.mina?C0.mina.fn:(t=>cielo(100,t,0)))(T);}),
  repPlanta:repDe(T=>{(F.planta||F.municipio||(()=>cielo(100,T,0)))(T,ST,0);}),
  repRio:repDe(T=>{(F.rio||F.humedal||(()=>cielo(100,T,0)))(T,ST,0);}),
  prensaGob:{modo:()=>'dia',fn:prensaGob},prensaMina:{modo:()=>'dia',fn:prensaMina},
  diario:{modo:()=>'dia',fn:diario},cadena:{modo:()=>'dia',fn:cadena},fauna:{modo:()=>'dia',fn:fauna},
  golf:{modo:()=>'dia',fn:golf},zoo:{modo:()=>'dia',fn:zoo},bagre:{modo:()=>'dia',fn:bagre},
  humedalUrb:{modo:()=>'dia',fn:humedal},nieve:{modo:()=>'dia',fn:nieve},
  mar:C0.costaMapocho||tvDe(insetMar),
  avion:{modo:()=>'dia',fn:aeropuerto},minaActiva:{modo:()=>'dia',fn:T=>rajo(T,true)},minaParada:{modo:()=>'dia',fn:T=>rajo(T,false)},tribunal:{modo:()=>'dia',fn:tribunal},fiscalia:{modo:()=>'dia',fn:fiscalia},peritaje:{modo:()=>'dia',fn:peritaje},labBaja:{modo:()=>'dia',fn:T=>labo(T,'baja')},labSube:{modo:()=>'dia',fn:T=>labo(T,'sube')},labo:{modo:()=>'dia',fn:T=>labo(T,'')},bocaAbre:{modo:()=>'dia',fn:T=>bocatoma(T,true)},bocaCierra:{modo:()=>'dia',fn:T=>bocatoma(T,false)},lechugaNo:{modo:()=>'dia',fn:T=>lechugas(T,true)},feria:{modo:()=>'dia',fn:feria},parqueCerrado:{modo:()=>'dia',fn:parqueCerrado},reunion:{modo:()=>'dia',fn:T=>reunion(T,false)},sillas:{modo:()=>'dia',fn:T=>reunion(T,true)},senado:{modo:()=>'dia',fn:senado},londres:{modo:()=>'dia',fn:londres},santuario:{modo:()=>'dia',fn:santuario},pesca:{modo:()=>'dia',fn:pesca},deshielo:{modo:()=>'dia',fn:deshielo},plantaMin:{modo:()=>'dia',fn:T=>plantaMin(T,false)},inspeccion:{modo:()=>'dia',fn:inspeccion},aljibe:{modo:()=>'dia',fn:aljibe},empresa:{modo:()=>'dia',fn:empresa},exigencias:{modo:()=>'dia',fn:exigencias},confluencia:{modo:()=>'dia',fn:confluencia},ciudad:{modo:()=>'dia',fn:ciudad},
  marcha:{modo:()=>'dia',fn:marcha},  ceo:{modo:()=>'dia',fn:aeropuerto},mina:{modo:()=>'dia',fn:T=>rajo(T,true)},
  plantaNoche:{modo:()=>'noche',fn:T=>plantaMin(T,true)},repMinaN:repDe(T=>plantaMin(T,false)),repRioN:repDe(inspeccion),repCiudad:repDe(ciudad),repBoca:repDe(T=>bocatoma(T,false)),repLech:repDe(T=>lechugas(T,true))};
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
/* 2.ª tanda: cada noticia con la escena de lo que dice */
 FACT_ANIM.rAlcaldes={k:'reunion'};
 FACT_ANIM.rSalud={k:'prensaGob',tit:"Ministra de Salud: «el agua potable es segura»",sub:"Punto de prensa"};
 FACT_ANIM.rMasCEO={k:'reunion'};
 FACT_ANIM.rClaus={k:'minaParada'};
 FACT_ANIM.rImput={k:'fiscalia'};
 FACT_ANIM.rParques={k:'parqueCerrado'};
 FACT_ANIM.rMonit={k:'inspeccion'};
 FACT_ANIM.rCaut={k:'tribunal'};
 FACT_ANIM.rCatast={k:'senado'};
 FACT_ANIM.rManiobra={k:'plantaMin'};
 FACT_ANIM.r241={k:'plantaMin'};
 FACT_ANIM.rEnero={k:'deshielo'};
 FACT_ANIM.rProto30={k:'tvMina',tit:"CDE pide aviso de descargas en 30 minutos",sub:"Noticias"};
 FACT_ANIM.rCDE30={k:'tvMina',tit:"CDE: «daño severo e irreparable»",sub:"Tele13 Radio"};
 FACT_ANIM.rSernapesca={k:'pesca'};
 FACT_ANIM.rSantuario={k:'santuario'};
 FACT_ANIM.rPesca={k:'pesca'};
 FACT_ANIM.rQuerella={k:'prensaGob',tit:"Gobierno anuncia querella contra Anglo American",sub:"Ley de Seguridad del Estado"};
 FACT_ANIM.rClaus24={k:'minaParada'};
 FACT_ANIM.rReyes={k:'parqueCerrado'};
 FACT_ANIM.rMallarauco={k:'bocaAbre'};
 FACT_ANIM.rLechuga={k:'lechugaNo'};
 FACT_ANIM.rCautelares={k:'tribunal'};
 FACT_ANIM.rOnu={k:'reunion'};
 FACT_ANIM.r16={k:'exigencias'};
 FACT_ANIM.rCompensa={k:'empresa'};
 FACT_ANIM.rConsejo={k:'sillas'};
 FACT_ANIM.rLondres={k:'londres'};
 FACT_ANIM.rPDI={k:'peritaje'};
 FACT_ANIM.rMuni={k:'reunion'};
 FACT_ANIM.rBot={k:'plantaMin'};
 FACT_ANIM.rRacion={k:'aljibe'};
 FACT_ANIM.rBocaRe={k:'bocaAbre'};
 FACT_ANIM.rMuestreo2={k:'labo'};
 FACT_ANIM.rLechugaSigue={k:'lechugaNo'};
 FACT_ANIM.rDeshielo25={k:'deshielo'};
 FACT_ANIM.rMn25={k:'labBaja'};
 FACT_ANIM.rRenueva={k:'tribunal'};
 FACT_ANIM.r4de16={k:'exigencias'};
 FACT_ANIM.rMaipoEst={k:'labo'};
 FACT_ANIM.rSabian={k:'diario',tit:"Ejecutivos sabían desde agosto",sub:"Según La Tercera"};
 FACT_ANIM.rMaipo={k:'confluencia'};
 FACT_ANIM.r1={k:'repMinaN',tit:"En vivo · estero San Francisco",sub:"Descargas desde el 25 de noviembre"};
 FACT_ANIM.r0={k:'repMinaN',tit:"En vivo · Los Bronces, Lo Barnechea",sub:"Falla eléctrica y rebalse al estero San Francisco"};
 FACT_ANIM.rDen={k:'fiscalia'};
 FACT_ANIM.rCDE={k:'tribunal'};
 FACT_ANIM.rParal={k:'tribunal'};
 FACT_ANIM.rEco={k:'minaActiva'};
 FACT_ANIM.rAgro={k:'bocaCierra'};
 FACT_ANIM.rCampos={k:'repLech',tit:"En vivo · predio regado con el Mapocho",sub:"Ministro de Agricultura"};
 FACT_ANIM.r2={k:'inspeccion'};
 FACT_ANIM.r3={k:'plantaMin'};
 FACT_ANIM.r4={k:'feria'};
 FACT_ANIM.rCEO={k:'avion'};
/* 26 y 27-12 */
FACT_ANIM.rParal15={k:'tribunal'};FACT_ANIM.rMn27={k:'labBaja'};FACT_ANIM.rPiscinas27={k:'deshielo'};FACT_ANIM.rCompEq={k:'reunion'};FACT_ANIM.rMarcha27={k:'marcha'};
(()=>{if(typeof PX==='undefined'||!PX||!MAPO.VX)return;const orig=PX.cinePx;PX.cinePx=function(cv,kind,onT){const s=MAPO.cine[kind];if(s&&cv&&cv.getContext){MAPO.VX.tocar(cv,s.fn,s.modo,{onT,quieto:16});return;}return orig.apply(this,arguments);};})();
