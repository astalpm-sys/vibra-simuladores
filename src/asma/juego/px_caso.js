/* ---------- Complejo respiratorio felino: fondos, los gatos, mapa y animación especial (pixel art 192x108; versión anterior al arte v2) ---------- */
const EQUIPO=[['tu',14],['jav',28],['ant',42]];
const GATO='#d8873a',MANCHA='#a85a24',PANZA='#f4e2c8';
/* Tito: gato naranjo atigrado. modo: 'sano' (camina), 'flaca' (más delgada, cabeza baja), 'echado' (acostada) */
function gato(a,b,t,modo){
 const k=(t>>2)%2;
 if(modo==='echado'){R(a,b+4,16,5,GATO);R(a+3,b+4,3,3,MANCHA);R(a+9,b+5,2,2,MANCHA);R(a+3,b+7,10,2,PANZA);R(a+14,b+2,6,5,GATO);R(a+15,b+1,1,2,GATO);R(a+19,b+1,1,2,GATO);R(a+16,b+4,2,1,'#c9b27a');R(a-5,b+7,6,1,GATO);return;}
 const fl=modo==='flaca';const hb=fl?2:0;
 R(a,b+3+(fl?1:0),14,fl?3:5,GATO);R(a+3,b+3+(fl?1:0),3,2,MANCHA);R(a+9,b+4,2,2,MANCHA);R(a+2,b+(fl?6:7),10,1,PANZA);
 R(a+12,b+hb,6,5,GATO);R(a+13,b-1+hb,1,2,GATO);R(a+17,b-1+hb,1,2,MANCHA);R(a+14,b+2+hb,1,1,'#e8c84a');R(a+16,b+2+hb,1,1,'#e8c84a');R(a+15,b+3+hb,1,1,'#e8a0a0');
 R(a+1,b+8,2,3-k,GATO);R(a+5,b+8,2,2+k,GATO);R(a+9,b+8,2,3-k,GATO);R(a+12,b+8,2,2+k,GATO);
 const cola=((t>>3)%3)-1;R(a-3,b+1+cola,3,1,GATO);R(a-4,b-1+cola,1,3,MANCHA);}
function cuenco(a,b,t){R(a,b,10,3,'#5b86b0');R(a+1,b,8,1,'#a8d4f0');if((t>>2)%2)R(a+4,b-2,1,1,'#a8d4f0');}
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
function laboratorio(t,st){R(0,0,192,108,'#e4eaee');R(0,0,192,6,'#5b7f9e');piso('#c0cad0','#b0bac0');
 R(10,40,70,6,'#9aa6ad');R(10,40,70,1,'#eef1f3');R(14,46,3,44,'#7a858c');R(74,46,3,44,'#7a858c');
 R(18,26,14,14,'#ffffff');R(20,28,10,8,'#1f2a3a');for(let i=0;i<8;i++)R(21+i,31+((i+t)%3===0?-1:0),1,1,'#5fd38a');
 R(40,30,8,10,'#d9e3ea');R(42,26,4,4,'#c8412f');R(52,34,6,6,'#e9eef2');R(53,32,4,2,'#e8c84a');
 R(140,14,40,26,'#ffffff');R(142,18,20,1,'#5b7f9e');R(142,22,30,1,'#9aa0aa');R(142,26,26,1,'#9aa0aa');R(142,30,12,1,'#c8412f');
 R(100,72,48,4,'#c9ced3');R(100,72,48,1,'#eef1f3');R(106,76,3,14,'#8a93a3');R(140,76,3,14,'#8a93a3');}
function pabellon(t,st){R(0,0,192,108,'#d6e2e0');R(0,0,192,6,'#3f7a6f');piso('#aab8b4','#9aa8a4');
 R(86,8,20,6,'#f6f0c8');R(80,14,32,3,'#e8e2b8');
 const on=(t>>2)%2;R(150,16,30,22,'#1f2a3a');for(let i=0;i<28;i++){const y=26+Math.round(Math.sin((i+t*2)/2.2)*(i%7===0?5:1));R(151+i,y,1,1,on?'#5fd38a':'#3fae6a');}
 R(66,72,56,4,'#c9ced3');R(66,72,56,1,'#eef1f3');R(72,76,3,14,'#8a93a3');R(112,76,3,14,'#8a93a3');
 R(130,20,2,48,'#8a93a3');R(126,20,10,12,'#e9f3f6');R(128,32,1,30,'#c9d3d7');}
const FONDOS_X={consulta,casa,urgencia,hosp,laboratorio,pabellon};
/* dónde están los gatos en cada escena, y cómo se ve según su salud */
function faunaX(place,t,st,ani,eco){
 const s=st||{flags:[],ind:{ani:70}};const fl=s.flags||[];const muerto=fl.includes('muerte')||fl.includes('eutanasia');
 if(muerto&&place!=='consulta')return;
 const a=(s.ind&&s.ind.ani)||70;const modo=a<35?'echado':a<55?'flaca':'sano';
 if(place==='consulta'||place==='laboratorio')gato(110,62,t,modo==='sano'?'sano':modo);
 if(place==='casa'){cuenco(150,86,t);if(modo==='sano'){const d=(t*1)%110;gato(140-d,80,t,'sano');}else gato(96,80,t,modo);}
 if(place==='urgencia')gato(84,62,t,'echado');
 if(place==='pabellon')gato(84,62,t,'echado');
 if(place==='hosp')gato(98,58,t,'echado');
 if(place==='sala'){R(150,70,22,14,'#6b6f7a');R(152,72,18,10,'#3a3f4a');R(156,74,10,6,GATO);R(158,74,3,2,MANCHA);}
}
/* mapa: una ciudad ficticia con los lugares del caso */
const MP_X=[[40,40],[30,82],[84,28],[84,70],[150,58],[168,86]];
function mapFrameX(t,st,mide){const e=st.ind.eco;const base=e>=55?'#9cc07a':e>=35?'#b8b27a':'#c49a7a';
 const idx=(typeof NODES!=='undefined')?NODES.findIndex(n=>n.id===st.node):0;
 R(0,0,192,108,base);
 for(let y=0;y<108;y+=24)R(0,y+10,192,4,'#d9d4c8');for(let i=0;i<192;i+=32)R(i+14,0,4,108,'#d9d4c8');
 for(let k=0;k<24;k++){const a=(k*41)%180+4,b=(k*29)%96+2;if(((a-14)%32)>6&&((b-10)%24)>6)R(a,b,6,5,['#e9e4dc','#c8743a','#a8c4d8','#e0d0a8'][k%4]);}
 /* camino a la urgencia, si hubo recaída */
 const cr=st.flags.includes('recaida');if(cr){for(let i=0;i<20;i++){const k=i/19,a=Math.round(30+(150-30)*k),b=Math.round(82+(58-82)*k);if(((i+t)>>1)%3===0)R(a,b,2,2,'#d64a3a');}}
 MP.forEach(([a,b],i)=>{const vis=(typeof NODES!=='undefined')&&typeof MAPA!=='undefined'&&NODES.findIndex(n=>n.id===MAPA.lugares[i][1])<=idx;R(a-2,b-2,5,5,'#14101a');R(a-1,b-1,3,3,vis?'#ffd166':'#ffffff');});
 const g=((t>>1)%10)-5;R(34+g,88,3,2,GATO);R(35+g,88,1,1,MANCHA);
 if(mide)[0,2].forEach(i=>{const [a,b]=MP[i];const bob=(t>>2)%2;R(a+3,b-9+bob,3,5,'#14101a');R(a+4,b-8+bob,1,3,'#c49aff');R(a+3,b-10+bob,3,1,'#14101a');});
}
/* animación especial del inicio: el gato de afuera entra por la ventana (b0) */
function broteScene(T){const t=Math.floor(T*8);
 R(0,0,192,108,'#2a3346');R(0,0,192,62,'#f1e3c8');for(let i=0;i<192;i+=24)R(i,0,1,62,'#e6d3b0');piso('#a8784c','#966a42');
 R(120,12,44,30,'#1f2a3a');for(let i=0;i<10;i++)R(122+(i*13)%40,14+(i*7)%26,1,1,'#e8e2b8');R(120,12,44,2,'#6b4a30');R(141,12,2,30,'#6b4a30');R(120,26,44,1,'#6b4a30');
 const fase=T<6?0:T<12?1:2;
 if(fase===0){const d=Math.min(30,t);R(150-d,30+Math.round(Math.abs(Math.sin(t/3))*3),12,5,'#5a5a5e');R(160-d,28,5,4,'#5a5a5e');}
 else gato(40,80,t,fase===2?'echado':'sano');
 if(fase>0){R(90,80,14,5,'#e8e4dc');R(100,77,5,5,'#e8e4dc');if((t>>2)%3===0)R(106,76,2,1,'#ffffff');}
 if(fase===2)spr('val',150,60,{flip:1,blink:(t%41)===0});}
function lugarScene(place){return T=>{const t=Math.floor(T*8);(FONDOS[place]||consulta)(t,null);faunaX(place,t,{flags:[],ind:{ani:70}},70,60);};}
const CINE_X={brote:broteScene,casa:lugarScene('casa'),urgencia:lugarScene('urgencia'),hosp:lugarScene('hosp')};
