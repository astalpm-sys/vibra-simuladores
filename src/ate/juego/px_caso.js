/* ---------- Tromboembolismo felino: fondos, Lucas, mapa y animación especial (pixel art 192x108) ---------- */
const EQUIPO=[['tu',14],['pam',28],['val',42]];
const GATO='#8d929c',RAYA='#5c616b',PANZA='#d9d4cc';
/* Lucas: gato atigrado gris. modo: 'sano' (camina o se sienta), 'cae' (patas traseras arrastradas), 'echado' (acostado) */
function gato(a,b,t,modo){
 const k=(t>>2)%2;
 if(modo==='echado'){R(a,b+4,16,5,GATO);R(a+2,b+4,2,5,RAYA);R(a+7,b+4,2,5,RAYA);R(a+3,b+7,10,2,PANZA);R(a+14,b+1,6,5,GATO);R(a+15,b,1,2,GATO);R(a+19,b,1,2,GATO);R(a+16,b+3,1,1,'#2a2a2a');R(a+18,b+3,1,1,'#2a2a2a');R(a-5,b+7,6,1,GATO);return;}
 if(modo==='cae'){R(a,b+6,14,4,GATO);R(a+3,b+6,2,4,RAYA);R(a+8,b+6,2,4,RAYA);R(a-6,b+9,8,2,GATO);R(a-6,b+10,8,1,'#aeb3ba');R(a+12,b+2,6,5,GATO);R(a+13,b+1,1,2,GATO);R(a+17,b+1,1,2,GATO);R(a+14,b+4,1,1,'#2a2a2a');R(a+16,b+4,1,1,'#2a2a2a');R(a+12,b+10,2,2+k,GATO);R(a+16,b+10,2,3-k,GATO);
  if((t>>3)%2)R(a+20,b-2,6,4,'#ffffff'),R(a+21,b-1,4,1,'#c8412f');return;}
 /* sano */
 R(a,b+3,14,5,GATO);R(a+3,b+3,2,5,RAYA);R(a+8,b+3,2,5,RAYA);R(a+2,b+7,10,1,PANZA);R(a+12,b,6,5,GATO);R(a+13,b-1,1,2,GATO);R(a+17,b-1,1,2,GATO);R(a+14,b+2,1,1,'#2a2a2a');R(a+16,b+2,1,1,'#2a2a2a');R(a+15,b+3,1,1,'#e8a0a0');
 R(a+1,b+8,2,3-k,GATO);R(a+5,b+8,2,2+k,GATO);R(a+9,b+8,2,3-k,GATO);R(a+12,b+8,2,2+k,GATO);
 const cola=((t>>3)%3)-1;R(a-3,b+1+cola,3,1,GATO);R(a-4,b-1+cola,1,3,GATO);}
function piso(c,c2){R(0,90,192,18,c);for(let i=0;i<192;i+=12)R(i,90,1,18,c2);}
function consulta(t,st){R(0,0,192,108,'#dfe7ea');R(0,0,192,6,'#2f6f8f');piso('#b9c4c9','#a9b4b9');
 R(150,14,30,20,'#ffffff');R(152,16,26,16,'#e9f3f6');R(154,20,10,1,'#2f6f8f');R(154,24,18,1,'#9aa0aa');
 R(6,12,22,30,'#c9d3d7');R(8,14,18,6,'#8fb0c0');R(8,22,18,6,'#8fb0c0');R(8,30,18,6,'#8fb0c0');
 R(70,72,48,4,'#c9ced3');R(70,72,48,1,'#eef1f3');R(76,76,3,14,'#8a93a3');R(110,76,3,14,'#8a93a3');
 R(126,40,2,30,'#8a93a3');R(122,38,10,3,'#5b6a80');}
function casa(t,st){R(0,0,192,108,'#f1e3c8');for(let i=0;i<192;i+=24)R(i,0,1,62,'#e6d3b0');piso('#a8784c','#966a42');
 R(140,10,36,26,'#8fc3e6');R(140,10,36,2,'#6b4a30');R(157,10,2,26,'#6b4a30');R(140,22,36,1,'#6b4a30');
 R(60,62,70,18,'#5b7f9e');R(56,58,8,24,'#4d6d88');R(126,58,8,24,'#4d6d88');R(60,58,70,6,'#6f93b2');
 R(10,40,26,50,'#c19a6b');R(12,44,22,10,'#e9dcc2');R(12,58,22,10,'#e9dcc2');R(20,30,10,10,'#3f7a4f');
 R(166,78,14,6,'#d6452f');R(168,76,10,2,'#e8573f');}
function urgencia(t,st){R(0,0,192,108,'#cfd8dc');R(0,0,192,8,'#c8412f');R(86,1,20,6,'#ffffff');R(94,2,4,4,'#c8412f');R(92,3,8,2,'#c8412f');piso('#9aa6ad','#8c98a0');
 const on=(t>>2)%2;R(150,16,30,22,'#1f2a3a');for(let i=0;i<28;i++){const y=26+Math.round(Math.sin((i+t*2)/2.2)*(i%7===0?6:1));R(151+i,y,1,1,on?'#5fd38a':'#3fae6a');}
 R(66,72,56,4,'#c9ced3');R(66,72,56,1,'#eef1f3');R(72,76,3,14,'#8a93a3');R(112,76,3,14,'#8a93a3');
 R(8,20,18,40,'#e9eef2');R(10,24,14,4,'#c8412f');R(10,32,14,2,'#9aa0aa');R(10,38,14,2,'#9aa0aa');}
function hosp(t,st){R(0,0,192,108,'#dde3e6');piso('#aab4b9','#9ba5aa');
 for(let c=0;c<3;c++){const a=58+c*36;R(a,40,32,26,'#eef1f3');R(a,40,32,26,'#eef1f3');for(let i=a+2;i<a+32;i+=4)R(i,42,1,22,'#9aa0aa');R(a,40,32,2,'#8a93a3');R(a,64,32,2,'#8a93a3');}
 R(58,68,104,22,'#c9d3d7');R(58,68,104,2,'#eef1f3');for(let d=0;d<3;d++)R(64+d*36,72,20,10,'#b3bec3');
 R(170,20,2,48,'#8a93a3');R(166,20,10,12,'#e9f3f6');R(168,32,1,20,'#c9d3d7');
 R(6,14,30,20,'#ffffff');R(8,18,20,1,'#2f6f8f');R(8,22,24,1,'#9aa0aa');R(8,26,16,1,'#9aa0aa');}
const FONDOS_X={consulta,casa,urgencia,hosp};
/* dónde está Lucas en cada escena, y cómo se ve según su salud */
function faunaX(place,t,st,ani,eco){
 const s=st||{flags:[],ind:{ani:70}};const fl=s.flags||[];const ate=fl.includes('ate'),muerto=fl.includes('muerte')||fl.includes('eutanasia');
 if(muerto&&place!=='consulta')return;
 const modo=(ate&&!fl.includes('alta'))?'cae':((s.ind&&s.ind.ani<40)?'echado':'sano');
 if(place==='consulta')gato(86,62,t,modo==='cae'?'echado':modo);
 if(place==='casa'){if(modo==='sano'){const d=(t*1)%120;gato(150-d,82,t,'sano');}else gato(96,80,t,modo);}
 if(place==='urgencia')gato(84,62,t,'cae');
 if(place==='hosp')gato(98,58,t,'echado');
 if(place==='sala'){R(150,70,22,14,'#6b6f7a');R(152,72,18,10,'#3a3f4a');R(156,74,10,6,'#8d929c');}
}
/* mapa: una ciudad ficticia con los lugares de Lucas */
const MP_X=[[40,40],[30,82],[120,30],[150,58],[84,70],[168,86]];
function mapFrameX(t,st,mide){const e=st.ind.eco;const base=e>=55?'#9cc07a':e>=35?'#b8b27a':'#c49a7a';
 const idx=(typeof NODES!=='undefined')?NODES.findIndex(n=>n.id===st.node):0;
 R(0,0,192,108,base);
 for(let y=0;y<108;y+=24)R(0,y+10,192,4,'#d9d4c8');for(let i=0;i<192;i+=32)R(i+14,0,4,108,'#d9d4c8');
 for(let k=0;k<24;k++){const a=(k*41)%180+4,b=(k*29)%96+2;if(((a-14)%32)>6&&((b-10)%24)>6)R(a,b,6,5,['#e9e4dc','#c8743a','#a8c4d8','#e0d0a8'][k%4]);}
 /* camino de Lucas: de la casa a la urgencia, y de vuelta */
 const ate=st.flags.includes('ate');if(ate){for(let i=0;i<20;i++){const k=i/19,a=Math.round(30+(120-30)*k),b=Math.round(82+(30-82)*k);if(((i+t)>>1)%3===0)R(a,b,2,2,'#d64a3a');}}
 MP.forEach(([a,b],i)=>{const vis=(typeof NODES!=='undefined')&&typeof MAPA!=='undefined'&&NODES.findIndex(n=>n.id===MAPA.lugares[i][1])<=idx;R(a-2,b-2,5,5,'#14101a');R(a-1,b-1,3,3,vis?'#ffd166':'#ffffff');});
 /* Lucas en el mapa: un punto gris que camina cerca de su casa */
 const g=((t>>1)%10)-5;R(34+g,88,3,2,'#5c616b');
 if(mide)[0,3].forEach(i=>{const [a,b]=MP[i];const bob=(t>>2)%2;R(a+3,b-9+bob,3,5,'#14101a');R(a+4,b-8+bob,1,3,'#c49aff');R(a+3,b-10+bob,3,1,'#14101a');});
}
/* animación especial del inicio: el soplo (n0) */
function soploScene(T){const t=Math.floor(T*8);consulta(t,null);
 gato(86,62,t,'sano');
 /* el estetoscopio y las ondas del corazón */
 const fase=T<6?0:T<12?1:2;
 R(60,40,20,14,'#1f2a3a');for(let i=0;i<18;i++){const ph=(i+t*2)%18;const y=47+(ph===4||ph===13?-5:ph===5||ph===14?3:0)+(fase>0&&(ph===8)?-3:0);R(61+i,y,1,1,'#5fd38a');}
 if(fase>0){for(let k=0;k<3;k++){const r=((t+k*4)%12);R(104+r,60-r/2,1,1,'#c49aff');R(104+r,66+r/2,1,1,'#c49aff');}}
 if(fase===2){const p=(t>>1)%2;R(110,30,40,10,'#ffffff');R(112,33,36,1,p?'#c8412f':'#e8573f');R(112,36,26,1,'#9aa0aa');}
 spr('tu',60,66,{nod:((t>>3)%2)===1});spr('sof',140,66,{flip:1,blink:(t%41)===0});}
function lugarScene(place){return T=>{const t=Math.floor(T*8);(FONDOS[place]||consulta)(t,null);faunaX(place,t,{flags:[],ind:{ani:70}},70,60);};}
const CINE_X={soplo:soploScene,casa:lugarScene('casa'),urgencia:lugarScene('urgencia'),hosp:lugarScene('hosp')};
