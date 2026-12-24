const R=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};
function sky(){['#5f9fd8','#78b0e0','#93c1e6','#b4d2e8','#d8dfdf','#f2d9b2'].forEach((c,i)=>R(0,i*8,192,8,c));R(150,10,8,8,'#fff4cf');R(148,12,12,4,'#fff4cf');R(152,8,4,12,'#fff4cf');}
function mts(){for(let i=0;i<192;i++){const t=Math.abs(((i+20)%64)-32);const h=18+t;R(i,30+h*.6|0,1,70,'#9aa8c4');}for(let i=0;i<192;i++){const t=Math.abs(((i+5)%48)-24);R(i,44+t*.7|0,1,60,'#71809e');}for(let i=0;i<192;i++){const t=Math.abs(((i+40)%64)-32);if(t<4)R(i,30+(18+t)*.6|0,1,2,'#ffffff');}}
function river(y0){for(let i=0;i<192;i++){const y=y0+Math.round(Math.sin(i/14)*2);R(i,y,1,6,'#a5562a');if((i*7)%11===0)R(i,y+1,1,1,'#d88a4a');if((i*5)%13===0)R(i,y+4,1,1,'#6e3518');}}
function city(){R(0,62,192,46,'#4b5268');const b=[[2,30],[20,22],[34,38],[52,26],[66,44],[84,24],[100,34],[116,28],[132,40],[150,22],[166,32],[180,26]];b.forEach(([a,h])=>{R(a,72-h,14,h,'#38405a');R(a,72-h,2,h,'#2b3247');for(let y=72-h+3;y<70;y+=5)for(let k=0;k<3;k++)R(a+4+k*3,y,2,2,((a+y+k)%4)?'#5b6788':'#ffd77a');});river(88);}
function farm(){R(0,62,192,46,'#8fae54');R(0,62,192,3,'#a8c46b');for(let i=0;i<192;i+=16){R(i+2,56,2,10,'#7a5634');}R(0,58,192,1,'#7a5634');R(140,44,30,18,'#e9dcc2');R(138,40,34,4,'#b0472c');R(142,36,26,4,'#b0472c');R(146,32,18,4,'#b0472c');R(152,52,6,10,'#6a4628');river(94);}
function market(){R(0,62,192,46,'#9e978a');[[6,'#c8412f'],[54,'#2f7d4f'],[102,'#2d5f9a'],[150,'#c8412f']].forEach(([a,c])=>{for(let k=0;k<6;k++)R(a+k*6,50,6,5,k%2?'#f4efe6':c);R(a+1,55,1,14,'#5b5145');R(a+34,55,1,14,'#5b5145');R(a,66,36,6,'#a0784c');for(let k=0;k<6;k++)R(a+3+k*5,64,3,3,(a%96)?'#d6452b':'#6fae3f');});river(96);}
const T=['..hhhh..','.hhhhhh.','.hssssh.','.sesses.','.ssssss.','..ssss..','.cccccc.','cccccccc','s.cccc.s','..pppp..','..p..p..','.kk..kk.'];
const SP={
 tu:{h:'#5a3b26',s:'#e0b08a',c:'#2f8fa8',p:'#2b3550',k:'#1b1b22'},
 val:{h:'#2b2320',s:'#d9a47e',c:'#f2f2ee',p:'#3b4a6a',k:'#1b1b22',mod:{7:'cccxcccc'},x:'#3b5c8c'},
 tom:{h:'#3a2a1f',s:'#c58c64',c:'#3f7a4f',p:'#4a3d2c',k:'#1b1b22',mod:{5:'..hhhh..'}},
 efr:{h:'#cfc8bd',s:'#b97a55',c:'#8a5a34',p:'#4a3d2c',k:'#2a1d14',mod:{0:'.xxxxxx.',1:'xxxxxxxx'},x:'#c9a86a'},
 ros:{h:'#4a2e1e',s:'#cf9b74',c:'#c7563a',p:'#f0c94a',k:'#2a1d14',mod:{8:'s.xxxx.s'},x:'#f0c94a'}
};
function spr(k,a,b){const p=SP[k];T.forEach((row,j)=>{const r=(p.mod&&p.mod[j])||row;for(let i=0;i<8;i++){const ch=r[i];if(ch==='.')continue;const c=ch==='e'?'#20160f':p[ch];if(c)R(a+i,b+j,1,1,c);}});R(a+1,b+12,6,1,'rgba(0,0,0,.25)');}
function goat(a,b,lie,c){if(lie){R(a,b+3,10,3,c);R(a-3,b+2,3,3,c);R(a-3,b,1,2,'#6b5844');R(a+1,b+6,9,1,'rgba(0,0,0,.2)');}else{R(a,b,9,4,c);R(a+9,b-2,3,3,c);R(a+10,b-4,1,2,'#6b5844');R(a+1,b+4,1,3,'#6b5844');R(a+7,b+4,1,3,'#6b5844');}}
function bubble(a,b,phone){R(a-1,b-9,10,7,'#fff');R(a+2,b-2,3,2,'#fff');if(phone){R(a+2,b-8,4,5,'#1c2240');R(a+3,b-7,2,2,'#7ad06b');}else{R(a+3,b-8,2,3,'#1c2240');R(a+3,b-4,2,1,'#1c2240');}}
const ROS={ciudad:{tu:[24,72],val:[36,72],tom:[48,72]},predio:{tu:[20,70],val:[32,70],tom:[44,70],efr:[112,68]},feria:{tu:[20,74],val:[32,74],tom:[44,74],ros:[124,72],efr:[164,74]}};