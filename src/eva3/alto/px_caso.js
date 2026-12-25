/* ---------- Alto Nevado: fondos, fauna, mapa y animación especial (pixel art 192x108) ---------- */
const EQUIPO=[['tu',14],['jor',28],['pau',42]];
const BARRO='#8a6a3a',AGUA='#4f8fb8';
function aguaEstero(e){return e>=55?AGUA:e>=38?'#6f7f6a':BARRO;}
function rata(a,b,t,ph,dead){if(dead){R(a,b+2,6,2,'#5a4e48');R(a+6,b+3,3,1,'#c99a8a');return;}const k=((t+ph)>>1)%2;R(a,b,6,3,'#5a4e48');R(a+6,b+1,2,2,'#5a4e48');R(a+8,b+1,1,1,'#c99a8a');R(a-3,b+1+k,3,1,'#c99a8a');R(a+1,b+3,1,1,'#3a302c');R(a+4,b+3,1,1,'#3a302c');}
function cerdo(a,b,t,ph,sick){const k=((t+ph)>>3)%2;shp([[a,b,12,6,sick?'#d9a8a0':'#f0b8b0'],[a+11,b+1,4,4,sick?'#d9a8a0':'#f0b8b0']]);R(a+14,b+2,1,2,'#c98a80');R(a+12,b+1,1,1,'#3a2a2a');R(a+1,b+6,2,2+k,'#c98a80');R(a+8,b+6,2,3-k,'#c98a80');}
function perro(a,b,t,ph,sick){const k=((t+ph)>>2)%2;const c=sick?'#c9a640':'#9a6a3a';shp([[a,b,10,4,c],[a+9,b-3,4,4,c]]);R(a+12,b-2,1,1,'#1a1a1a');R(a+1,b+4,1,3,c);R(a+8,b+4,1,3,c);R(a-2,b-1+(sick?2:k),2,1,c);}
function poza(a,b,w,e){R(a,b,w,4,aguaEstero(e));R(a+2,b-1,w-4,1,aguaEstero(e));R(a+3,b+1,3,1,'#cfe0ea');}
function basura(a,b){[['#d64a3a',0,0],['#e9e4dc',3,1],['#2f6f8f',6,0],['#e0b03a',9,2],['#7a7a7a',12,1],['#3f7a4f',4,3]].forEach(([c,x,y])=>R(a+x,b+y,3,2,c));}
function estero(t,st){const e=st?st.ind.eco:60;R(0,62,192,46,'#7f9d5a');R(0,62,192,2,'#97b46b');
 const c=aguaEstero(e);for(let i=0;i<192;i++){const y=74+Math.round(Math.sin((i+t)/16)*3);R(i,y,1,10,c);if(((i+t*2)%9)===0)R(i,y+3,3,1,sh(c,1.3));}
 poza(20,96,22,e);poza(130,98,26,e);poza(70,102,16,e);basura(160,88);basura(40,86);
 R(150,46,26,16,'#a0784c');R(148,43,30,3,'#6b4a30');R(160,52,6,10,'#3a2a1f');}
function predio(t,st){farm(t);}
function planta(t,st){const e=st?st.ind.eco:60;R(0,62,192,46,'#9aa06a');R(0,62,192,2,'#b0b47c');shed(10,44,74);shed(100,44,74);
 R(70,80,40,12,e<45?'#7a5a2a':'#8a6a3a');R(72,80,36,1,'#a8865a');for(let i=0;i<4;i++)R(74+((i*11+t)%34),84+(i%2)*3,3,1,'#6b4a20');
 R(20,66,22,8,'#c9ccd2');R(20,66,22,2,'#3d6f88');}
function vertedero(t,st){R(0,62,192,46,'#8a8a5a');for(let i=0;i<120;i++){const h=Math.round(22*Math.sin(Math.PI*i/120));R(30+i,82-h,1,h+6,'#7a6a52');}
 for(let k=0;k<14;k++)basura(36+k*8,62+((k*7)%14));R(150,70,30,4,'#5f8fb0');poza(146,96,30,st?st.ind.eco:60);}
function escuela(t,st){city(t);R(40,40,110,24,'#e9d8b0');R(36,36,118,5,'#c8412f');for(let i=46;i<144;i+=14)R(i,46,8,7,'#5b6a80');R(88,52,14,12,'#6b4a30');R(92,30,2,10,'#8a93a3');R(94,30,8,5,'#2f6f8f');}
function municipio2(t,st){city(t);R(64,38,64,26,'#eef1f3');R(60,34,72,5,'#5a5f6e');R(92,20,2,14,'#8a93a3');R(94,20,10,6,'#2f6f8f');R(94,23,10,3,'#d64a3a');R(90,52,12,12,'#6b4a30');
 R(30,90,40,8,'#4f8fb8');R(34,86,30,4,'#c9ccd2');}
const FONDOS_X={estero,predio,planta,vertedero,escuela,municipio:municipio2};
function faunaX(place,t,st,ani,eco){
 const mal=eco<50,enf=ani<50;
 if(place==='estero'){rata(60,92,t,0,false);rata(110,95,t,5,mal);rata((t*2)%220-20,100,t,3,false);spr(GENTE[2],132,82,{nod:((t>>3)%2)===1});}
 if(place==='predio'){cow(150,76,'#f4f2ee',t,0);cow(170,82,'#3b2f2a',t,9);perro(120,92,t,0,enf);perro(100,96,t,5,false);}
 if(place==='planta'){for(let k=0;k<4;k++)cerdo(20+k*16,92+(k%2)*4,t,k*5,enf&&k%2===0);cerdo(140,94,t,3,false);}
 if(place==='vertedero'){for(let k=0;k<(mal?5:2);k++)rata(40+k*22,88+((k*5)%8),t,k*4,false);for(let k=0;k<3;k++){const gx=(k*61+t*(2+k))%220-14,gy=18+k*8;R(gx,gy,7,2,'#2a2a2a');R(gx+2,gy+((t+k)%4<2?-2:2),3,1,'#2a2a2a');}}
 if(place==='clinica'){}
}
/* mapa del valle: cordillera arriba, el estero cruza de derecha a izquierda */
const MP_X=[[34,74],[70,40],[120,46],[96,30],[150,62],[176,84]];
const esteroY=i=>Math.round(66+Math.sin(i/22)*8+(i<60?(60-i)*0.08:0));
function mapFrameX(t,st,mide){const e=st.ind.eco,c=aguaEstero(e);
 const idx=(typeof NODES!=='undefined')?NODES.findIndex(n=>n.id===st.node):0;
 R(0,0,192,108,'#8fae54');for(let i=0;i<192;i+=6)for(let y=26;y<108;y+=6)if(((i*3+y*7)%11)===0)R(i,y,2,1,'#7f9d4a');
 for(let i=0;i<192;i++){const h=12+Math.round(Math.abs(Math.sin(i/11))*10);R(i,0,1,h,'#8a7a66');if(Math.abs(Math.sin(i/11))>.8)R(i,0,1,4,'#f2f4f6');}
 /* predios y casas */
 for(let k=0;k<10;k++){const a=10+k*18,b=40+((k*13)%14);R(a,b,5,4,k%3?'#e9e4dc':'#c8743a');R(a,b-1,5,1,'#6b4a30');}
 /* estero y su desborde según el ambiente */
 const desb=e<55?Math.round((55-e)/6):0;for(let i=0;i<192;i++){const y=esteroY(i);R(i,y-1-Math.floor(desb/2),1,4+desb,c);if(((i+t*2)%10)===0)R(i,y,2,1,sh(c,1.3));}
 /* pozas */
 [[30,82],[60,86],[100,84],[140,88]].forEach(([a,b],q)=>{if(e<60||q<2)R(a,b,8,3,c);});
 /* plantel y vertedero */
 R(142,52,18,8,'#c9ccd2');R(142,52,18,2,'#3d6f88');R(150,62,8,4,BARRO);
 for(let k=0;k<6;k++)R(168+((k*5)%14),78+((k*3)%8),3,2,['#d64a3a','#e9e4dc','#2f6f8f','#e0b03a','#7a7a7a','#3f7a4f'][k]);
 /* casos: puntos rojos que crecen si las personas están mal */
 const nc=Math.max(2,Math.round((100-st.ind.per)/7));for(let k=0;k<nc;k++){const a=(k*37+11)%180+6,b=(k*23)%30+58;if(((t+k)>>2)%3)R(a,b,2,2,'#d64a3a');}
 MP.forEach(([a,b],i)=>{const vis=(typeof NODES!=='undefined')&&typeof MAPA!=='undefined'&&NODES.findIndex(n=>n.id===MAPA.lugares[i][1])<=idx;R(a-2,b-2,5,5,'#14101a');R(a-1,b-1,3,3,vis?'#ffd166':'#ffffff');});
 if(mide)[0,4,5].forEach(i=>{const [a,b]=MP[i];const bob=(t>>2)%2;R(a+3,b-9+bob,3,5,'#14101a');R(a+4,b-8+bob,1,3,'#c49aff');R(a+3,b-10+bob,3,1,'#14101a');});
}
/* animación especial: la crecida del estero Las Perdices (n0) */
function crecidaScene(T){const t=Math.floor(T*8);
 const lluvia=T<10;R(0,0,192,62,lluvia?'#5f6f80':'#8fb0cc');if(!lluvia)R(150,10,8,8,'#fff4cf');mts();
 R(0,62,192,46,'#7f9d5a');
 /* el estero sube: de cauce angosto a desborde */
 const sube=Math.min(1,T/9),baja=T>12?Math.min(1,(T-12)/5):0;const ancho=Math.round(6+sube*20-baja*14);
 for(let i=0;i<192;i++){const y=76+Math.round(Math.sin((i+t)/16)*3);R(i,y-Math.floor(ancho/2),1,ancho,i>110?mixc(AGUA,BARRO,Math.min(1,T/7)):mixc(AGUA,'#6f7f6a',sube));}
 /* plantel con pozo de purines que rebalsa */
 shed(122,44,50);R(130,64,30,6,BARRO);if(T>5&&T<12){for(let k=0;k<6;k++){const d=((t+k*4)%20);R(132+k*4,70+d/2,2,2,'#6b4a20');}}
 /* vertedero arrastrado */
 basura(20,60);if(T>6)for(let k=0;k<5;k++){const d=((t*2+k*30)%160);R(180-d,74+((k*3)%5),3,2,['#d64a3a','#e9e4dc','#2f6f8f','#e0b03a','#7a7a7a'][k]);}
 /* lluvia */
 if(lluvia)for(let k=0;k<60;k++){const a=(k*37+t*5)%192,b=(k*53+t*9)%62;R(a,b,1,3,'#cfe0ea');}
 /* al bajar el agua quedan pozas, ratas y niños que juegan */
 if(T>=13){poza(20,96,24,30);poza(90,100,20,30);rata(60,94,t,0,false);rata(140,98,t,4,false);}
 if(T>=15){spr({piel:'#c98d68',pelo:'#2a1c14',ropa:'#3f7a4f',peinado:'corto',edad:'nino',extra:[]},26,82,{nod:((t>>2)%2)===1});spr({piel:'#e0b08a',pelo:'#5a3b26',ropa:'#c7563a',peinado:'largo',edad:'nino',extra:[]},40,84,{walk:1+((t>>1)%2)});}
}
function lugarScene(place){return T=>{const t=Math.floor(T*8);sky(t);mts();(FONDOS[place]||city)(t,null);faunaX(place,t,{ind:{eco:45,ani:45}},45,45);};}
const CINE_X={crecida:crecidaScene,planta:lugarScene('planta'),predio:lugarScene('predio'),municipio:lugarScene('municipio')};
