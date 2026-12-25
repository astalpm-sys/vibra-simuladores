/* ---------- Bahía del Sol: fondos, fauna, mapa y animación especial (pixel art 192x108) ---------- */
const EQUIPO=[['tu',14],['bel',28],['tom',42]];
/* la floración tiñe el mar: más fuerte cuanto peor está «Mar y bahía» */
function marea(y0,t,eco,y1){const k=Math.max(0,Math.min(1,(70-eco)/45));if(k<=0)return;for(let y=y0+1;y<(y1||74);y+=3)for(let i=0;i<192;i+=5){const n=((i*13+y*7+t)%17);if(n<k*9)R((i+((y*3+t)%5))%192,y,3,1,n%2?'#a8402e':'#c25a3a');}}
function pez(a,b,dead){if(dead){R(a,b,5,2,'#9aa4ad');R(a+5,b-1,2,1,'#9aa4ad');R(a+5,b+2,2,1,'#9aa4ad');R(a+1,b,1,1,'#2a2a2a');}else{R(a,b,5,2,'#6f8fa8');R(a+5,b,2,2,'#6f8fa8');}}
function almejas(a,b){for(let i=0;i<5;i++){R(a+i*4,b+((i*5)%3),3,2,'#e8dcc8');R(a+i*4,b+((i*5)%3),3,1,'#cdbfa6');}}
function canasto(a,b){R(a,b,8,6,'#8a6a40');R(a,b,8,1,'#a8865a');for(let i=1;i<8;i+=2)R(a+i,b+1,1,5,'#6b4a30');}
function ave(a,b,dead,t,ph){if(dead){shp([[a,b+3,8,2,'#d9d6cf']]);R(a+8,b+4,2,1,'#e0b03a');return;}const up=((t+ph)>>1)%2===0;R(a,b,8,3,'#e9e4dc');R(a+8,b+1,3,1,'#e0b03a');R(a+2,b+(up?-2:3),5,1,'#bdb8ae');}
function planta(t,st){sea(56,t,st);surf(66,t);sand(68,40);R(96,36,70,30,'#c9ccd2');R(96,36,70,4,'#3d6f88');for(let i=100;i<162;i+=10)R(i,44,6,5,'#5b6a80');R(150,22,6,16,'#8a93a3');const fumo=(t>>2)%3;R(150,14-fumo,6,4,'#e9eef2');R(60,56,4,4,'#2f3a46');R(22,62,40,2,'#2f3a46');
 const eco=st?st.ind.eco:60;R(14,60,10,3,eco<45?'#8a6a3a':'#5f8fb0');for(let k=0;k<4;k++){const d=((t+k*6)%24);R(18-d,61+((k*3)%2),2,1,eco<45?'#a07a40':'#8fb8d0');}
 R(110,54,10,12,'#3d6f88');R(112,56,6,2,'#e9eef2');}
function campo(t,st){farm(t);const eco=st?st.ind.eco:60;R(0,88,192,6,eco<45?'#7d6a3a':'#4f8fb8');for(let i=0;i<192;i+=8)R(i+((t>>1)%8),90,3,1,'#9fc4dc');R(150,70,14,8,'#c8b25a');R(152,68,10,2,'#a0784c');}
const FONDOS_X={planta,campo};
function faunaX(place,t,st,ani,eco){
 const mal=eco<50,muy=eco<38;
 if(['caleta','playa','costa','planta'].includes(place))marea(56,t,eco,place==='planta'?66:74);
 if(place==='caleta'){for(let k=0;k<(mal?6:2);k++)pez(70+k*17,84+((k*7)%8),true);almejas(140,96);canasto(128,92);spr(GENTE[0],150,72,{nod:((t>>3)%2)===1});}
 if(place==='playa'){lobo(96,84,t,0,ani<55);ave(60,92,true,t,0);ave(150,94,mal,t,3);for(let k=0;k<(mal?4:1);k++)pez(30+k*14,98,true);}
 if(place==='costa'){lobo(100,88,t,0,ani<55);lobo(140,92,t,7,ani<45);ave(60,86,ani<50,t,2);ave(170,90,false,t,5);for(let k=0;k<3;k++){const gx=(k*61+t*(2+k))%220-14,gy=18+k*8;ave(gx,gy,false,t,k);}}
 if(place==='hospital'){}
}
/* mapa de la bahía: tierra arriba, mar abajo; MP = lugares en el orden de MAPA.lugares */
const MP_X=[[60,62],[40,30],[112,58],[150,70],[172,82],[20,54]];
const bahiaY=i=>Math.round(52+Math.sin((i-96)/60)*-10+((i>150)?(i-150)*0.5:0));
function mapFrameX(t,st,mide){const e=st.ind.eco;const oc=e>=55?'#2f6f9f':e>=35?'#3d6f8a':'#4b6a78';
 const idx=(typeof NODES!=='undefined')?NODES.findIndex(n=>n.id===st.node):0;
 R(0,0,192,108,oc);for(let y=0;y<108;y+=4)for(let i=0;i<192;i+=12){const o=(i+t*2+y*3)%24;if(o<5&&y>bahiaY(i)+2)R((i+o)%192,y,4,1,sh(oc,1.3));}
 for(let i=0;i<192;i++){const cy=bahiaY(i);R(i,0,1,cy,i<30?'#8fae54':'#9aa06a');R(i,cy,1,2,'#e8d6a8');if(i>60&&i<110)R(i,cy-6,1,6,'#b8a27a');}
 /* cerros, pueblo y río */
 for(let i=0;i<192;i++){const h=6+Math.round(Math.abs(Math.sin(i/9))*7);R(i,0,1,h,'#6f8a5a');}
 for(let k=0;k<8;k++)R(34+k*5,24+((k*3)%4),4,4,k%2?'#e9e4dc':'#d8a07a');
 for(let y=0;y<56;y++){const xx=18+Math.round(Math.sin(y/6)*3);R(xx,y,3,1,e<45?'#7d6a3a':'#4f8fb8');}
 /* planta y su emisario */
 R(104,46,16,8,'#c9ccd2');R(104,46,16,2,'#3d6f88');R(112,54,1,8,'#2f3a46');
 /* floración: mancha roja que crece cuando el mar está mal */
 const k=Math.max(0.15,Math.min(1,(75-e)/45));const r=Math.round(16+k*40);
 for(let y=0;y<108;y++)for(let i=0;i<192;i++){if(y<=bahiaY(i)+3)continue;const w=Math.sin(i/7+t/6)*.12+Math.cos(y/5-t/9)*.12;const dx=(i-110)/(r*1.6),dy=(y-84)/(r*0.6);const d=dx*dx+dy*dy+w;if(d<1&&((i+y*2)%4)!==0&&(d<.55||((i*3+y*5)%3)===0))R(i,y,1,1,d<.45?'#a8452f':'#8e5a4c');}
 /* fauna varada si el mar está mal */
 for(let q=0;q<10;q++){const i=40+q*14,cy=bahiaY(i);if(e<50&&q%2===0)R(i,cy+1,3,1,'#bdb8ae');}
 MP.forEach(([a,b],i)=>{const vis=(typeof NODES!=='undefined')&&typeof MAPA!=='undefined'&&NODES.findIndex(n=>n.id===MAPA.lugares[i][1])<=idx;R(a-2,b-2,5,5,'#14101a');R(a-1,b-1,3,3,vis?'#ffd166':'#ffffff');});
 if(mide)[0,3,5].forEach(i=>{const [a,b]=MP[i];const bob=(t>>2)%2;R(a+3,b-9+bob,3,5,'#14101a');R(a+4,b-8+bob,1,3,'#c49aff');R(a+3,b-10+bob,3,1,'#14101a');});
}
/* animación especial: la floración llega a la bahía (n0) */
function floracionScene(T){const t=Math.floor(T*8);sky(t);mts();
 const e=Math.max(25,70-T*2.2);sea(54,t,{ind:{eco:e}});
 /* la mancha avanza desde mar adentro hacia la orilla */
 const fr=Math.min(1,T/14);for(let y=56;y<76;y+=2)for(let i=0;i<192;i+=3){const lim=192-fr*192*(1-(y-56)/40);if(i>lim&&((i*5+y*3+t)%4)<2)R(i,y,3,2,((i+y)%3)?'#b4432e':'#c8603e');}
 surf(74,t);sand(76,32);boat(140,62,'#c8412f',t);
 /* peces muertos que van llegando a la arena */
 const np=Math.min(9,Math.floor(Math.max(0,T-6)*0.8));for(let k=0;k<np;k++)pez(20+k*18,80+((k*7)%10),true);
 /* recolectoras con canasto: se agachan a sacar almejas */
 [[60,0],[96,1],[120,2]].forEach(([a,g],q)=>{const nod=((t+q*5)>>3)%2===1;spr(GENTE[g],a,70,{nod});canasto(a+12,86);});
 almejas(70,96);almejas(110,98);
 /* termómetro del agua */
 R(170,6,8,30,'#14101a');R(171,7,6,28,'#e9eef2');const th=Math.min(26,8+Math.floor(T*1.2));R(172,34-th,4,th,'#d64a3a');R(171,35,6,4,'#d64a3a');
 /* lobo marino que llega con temblores al final */
 if(T>=15)lobo(150,90,t,0,true);
}
function lugarScene(place){return T=>{const t=Math.floor(T*8);sky(t);mts();(FONDOS[place]||city)(t,null);faunaX(place,t,{ind:{eco:45,ani:45}},45,45);};}
const CINE_X={floracion:floracionScene,planta:lugarScene('planta'),caleta:lugarScene('caleta')};
