/* VIBRA · retratos pixel art 32x32 generados por capas, con sombreado y contorno */
const RETRATOS=(()=>{
const W=32,H=32,OUT='#1a1420';
const sh=(hex,f)=>{const n=parseInt(hex.slice(1),16);let r=n>>16,g=(n>>8)&255,b=n&255;const m=v=>Math.max(0,Math.min(255,Math.round(f>1?v+(255-v)*(f-1):v*f)));return '#'+[m(r),m(g),m(b)].map(v=>v.toString(16).padStart(2,'0')).join('');};
function grid(){return Array.from({length:H},()=>Array(W).fill(null));}
const put=(g,x,y,c)=>{if(x>=0&&x<W&&y>=0&&y<H)g[y][x]=c;};
const ell=(g,cx,cy,rx,ry,c,pred)=>{for(let y=Math.floor(cy-ry);y<=Math.ceil(cy+ry);y++)for(let x=Math.floor(cx-rx);x<=Math.ceil(cx+rx);x++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2;if(d<=1&&(!pred||pred(x,y)))put(g,x,y,c);}};
const rect=(g,x0,y0,w,h,c)=>{for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++)put(g,x,y,c);};
/* p: {piel, pelo, ropa, peinado, extra[], edad, ojos} */
function dibuja(p){const g=grid();const S=p.piel,Hc=p.pelo,C=p.ropa;
 const nino=p.edad==='nino',viejo=p.edad==='viejo';
 const hy=nino?14:13, hrx=nino?7:7, hry=nino?7.5:8;
 /* torso */
 for(let y=24;y<H;y++){const half=8+Math.min(6,(y-24)*1.2);for(let x=Math.round(16-half);x<=Math.round(15+half);x++)put(g,x,y,C);}
 if(p.extra.includes('delantal'))rect(g,11,26,10,6,p.delantal||'#f0c94a');
 if(p.extra.includes('chaleco')){for(let y=24;y<H;y++){put(g,9+(y>27?0:1),y,'#f2d23a');put(g,22-(y>27?0:1),y,'#f2d23a');}rect(g,8,29,16,1,'#e9e9e9');}
 if(p.extra.includes('poncho')){for(let y=24;y<H;y++)for(let x=4;x<28;x++)if((x+y)%6===0&&g[y][x])put(g,x,y,sh(C,0.75));}
 if(p.extra.includes('bata')){for(let y=24;y<H;y++){const half=8+Math.min(6,(y-24)*1.2);for(let x=Math.round(16-half);x<=Math.round(15+half);x++)put(g,x,y,'#f4f4f2');}rect(g,14,24,4,8,C);}
 if(p.extra.includes('blazer')){for(let y=25;y<H;y++){put(g,14,y,'#e9e4dc');put(g,15,y,'#e9e4dc');put(g,16,y,'#e9e4dc');put(g,17,y,'#e9e4dc');}}
 /* cuello */
 rect(g,13,20,6,5,S);
 if(p.extra.includes('bata')||p.extra.includes('blazer')){put(g,12,24,'#d9d9d4');put(g,19,24,'#d9d9d4');put(g,13,25,'#d9d9d4');put(g,18,25,'#d9d9d4');}
 /* cabeza y orejas */
 ell(g,16,hy,hrx,hry,S);put(g,8,hy,S);put(g,24,hy,S);put(g,8,hy+1,sh(S,.85));put(g,24,hy+1,sh(S,.85));
 /* pelo */
 const top=hy-hry;const cap=(yMax)=>ell(g,16,hy-1,hrx+1,hry,Hc,(x,y)=>y<=yMax);
 const st=p.peinado;
 if(st==='corto'||st==='mono'||st==='coletas'||st==='bob'||st==='largo'||st==='trenza'){cap(hy-4);put(g,9,hy-3,Hc);put(g,23,hy-3,Hc);put(g,9,hy-2,Hc);put(g,23,hy-2,Hc);}
 if(st==='calvo'){ell(g,16,hy-1,hrx+1,hry,Hc,(x,y)=>y<=hy-1&&(x<=10||x>=22));}
 if(st==='largo'){rect(g,8,hy-3,2,13,Hc);rect(g,22,hy-3,2,13,Hc);rect(g,7,hy+2,1,8,Hc);rect(g,24,hy+2,1,8,Hc);}
 if(st==='bob'){rect(g,8,hy-3,2,9,Hc);rect(g,22,hy-3,2,9,Hc);}
 if(st==='mono'){ell(g,16,top-1,3.2,2.6,Hc);}
 if(st==='trenza'){rect(g,22,hy-3,2,8,Hc);for(let y=hy+5;y<hy+13;y+=2){put(g,23,y,sh(Hc,.7));put(g,24,y,Hc);put(g,23,y+1,Hc);}}
 if(st==='coletas'){ell(g,6,hy,2.4,3,Hc);ell(g,26,hy,2.4,3,Hc);put(g,8,hy-1,'#e86f8a');put(g,24,hy-1,'#e86f8a');}
 /* sombreros */
 if(st==='gorro'){ell(g,16,hy-4,hrx+1,4,p.gorro||'#2f6f8f',(x,y)=>y<=hy-3);rect(g,7,hy-3,18,2,sh(p.gorro||'#2f6f8f',.8));}
 if(st==='jockey'){ell(g,16,hy-4,hrx+1,4,p.gorro||'#2d5f9a',(x,y)=>y<=hy-3);rect(g,16,hy-3,11,2,sh(p.gorro||'#2d5f9a',.8));}
 if(st==='casco'){ell(g,16,hy-4,hrx+2,5,'#f2d23a',(x,y)=>y<=hy-3);rect(g,6,hy-3,20,2,'#d6b52a');rect(g,15,top-2,2,3,'#d6b52a');}
 if(st==='paja'){rect(g,3,hy-3,26,2,'#d8bd78');ell(g,16,hy-6,6,4,'#d8bd78',(x,y)=>y<=hy-3);rect(g,10,hy-5,12,1,'#6b4a30');}
 /* cara */
 const ey=hy;const eyeC=p.ojos||'#20160f';
 put(g,13,ey,eyeC);put(g,13,ey+1,eyeC);put(g,19,ey,eyeC);put(g,19,ey+1,eyeC);put(g,12,ey,'#ffffff');put(g,18,ey,'#ffffff');
 const ceja=viejo?'#d9d4cc':sh(Hc,.8);rect(g,12,ey-2,3,1,ceja);rect(g,18,ey-2,3,1,ceja);
 put(g,16,ey+2,sh(S,.82));put(g,16,ey+3,sh(S,.82));
 rect(g,14,ey+5,4,1,sh(S,.6));put(g,13,ey+4,sh(S,.75));put(g,18,ey+4,sh(S,.75));
 if(!nino&&!p.extra.includes('sinrubor')){put(g,11,ey+3,sh(S,1.0)==S?sh(S,.93):S);}
 put(g,11,ey+3,'#e59a8a');put(g,21,ey+3,'#e59a8a');
 if(p.extra.includes('lentes')){for(const x0 of [11,17]){rect(g,x0,ey-1,5,1,'#2a2a33');rect(g,x0,ey+2,5,1,'#2a2a33');put(g,x0,ey,'#2a2a33');put(g,x0,ey+1,'#2a2a33');put(g,x0+4,ey,'#2a2a33');put(g,x0+4,ey+1,'#2a2a33');}put(g,16,ey,'#2a2a33');put(g,12,ey,'#cfe3ef');put(g,18,ey,'#cfe3ef');put(g,13,ey,eyeC);put(g,13,ey+1,eyeC);put(g,19,ey,eyeC);put(g,19,ey+1,eyeC);}
 if(p.extra.includes('bigote'))rect(g,13,ey+4,6,1,viejo?'#d9d4cc':sh(Hc,.9));
 if(p.extra.includes('barba')){ell(g,16,ey+5,6,3.2,sh(Hc,.95),(x,y)=>y>=ey+3);rect(g,14,ey+5,4,1,sh(S,.6));}
 if(viejo){put(g,12,ey+2,sh(S,.85));put(g,20,ey+2,sh(S,.85));}
 if(p.extra.includes('esteto')){for(let x=11;x<=20;x++)put(g,x,24+Math.round(Math.abs(x-15.5)*0.5),'#3b5c8c');put(g,20,27,'#9aa7b8');put(g,21,27,'#9aa7b8');}
 if(p.extra.includes('placa'))rect(g,20,27,2,3,'#c9a227');
 if(p.extra.includes('credencial')){rect(g,19,27,4,3,'#e9eef2');put(g,20,28,'#2f6f8f');}
 /* sombreado por luz desde la izquierda */
 const out=grid();
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=g[y][x];if(!c){continue;}
  const r=x+1<W&&g[y][x+1];const l=x>0&&g[y][x-1];const up=y>0&&g[y-1][x];
  let cc=c;if(!r||x>=22&&c===S)cc=sh(c,.8);else if(!l&&!(c===S&&x<11))cc=sh(c,1.12);
  if(!up&&c!==S)cc=sh(c,1.15);out[y][x]=cc;}
 /* contorno */
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(g[y][x])continue;if((x>0&&g[y][x-1])||(x<W-1&&g[y][x+1])||(y>0&&g[y-1][x])||(y<H-1&&g[y+1][x]))out[y][x]=OUT;}
 return out;}
function svg(p,cls,label){const g=dibuja(p);let s='<svg class="'+(cls||'')+'" viewBox="0 0 32 32" shape-rendering="crispEdges" role="img" aria-label="'+(label||'Retrato')+'">';
 for(let y=0;y<H;y++){let x=0;while(x<W){const c=g[y][x];if(!c){x++;continue;}let w=1;while(x+w<W&&g[y][x+w]===c)w++;s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="1" fill="'+c+'"/>';x+=w;}}
 const ey=p.edad==='nino'?14:13,S=p.piel,dk=sh(S,.62);
 s+='<g class="blink" style="animation-delay:-'+(Math.random()*4).toFixed(2)+'s"><rect x="12" y="'+ey+'" width="2" height="2" fill="'+S+'"/><rect x="18" y="'+ey+'" width="2" height="2" fill="'+S+'"/><rect x="12" y="'+(ey+1)+'" width="2" height="1" fill="'+dk+'"/><rect x="18" y="'+(ey+1)+'" width="2" height="1" fill="'+dk+'"/></g>';
 s+='<g class="mouth"><rect x="14" y="'+(ey+5)+'" width="4" height="2" fill="#3a1a1a"/><rect x="15" y="'+(ey+6)+'" width="2" height="1" fill="#c75a5a"/></g>';
 return s+'</svg>';}
const PJ={
 val:{piel:'#d9a47e',pelo:'#2b2320',ropa:'#3b5c8c',peinado:'mono',extra:['bata','esteto','lentes']},
 tom:{piel:'#c58c64',pelo:'#3a2a1f',ropa:'#3f7a4f',peinado:'corto',extra:['barba','credencial']},
 efr:{piel:'#b97a55',pelo:'#cfc8bd',ropa:'#8a5a34',peinado:'paja',extra:['poncho','bigote'],edad:'viejo'},
 ant:{piel:'#c98d68',pelo:'#2a1c14',ropa:'#e86f8a',peinado:'coletas',extra:[],edad:'nino'},
 mar:{piel:'#c78a62',pelo:'#1f1a17',ropa:'#2d5f9a',peinado:'jockey',gorro:'#a4482f',extra:['bigote']},
 ros:{piel:'#cf9b74',pelo:'#4a2e1e',ropa:'#c7563a',peinado:'trenza',extra:['delantal']},
 car:{piel:'#e4b894',pelo:'#a2622e',ropa:'#7a4fa0',peinado:'bob',extra:[]},
 det:{piel:'#bf8862',pelo:'#222222',ropa:'#1f2a3a',peinado:'corto',extra:['blazer','placa']},
 dip:{piel:'#d8a07a',pelo:'#3a2418',ropa:'#5a5f6e',peinado:'bob',extra:['blazer','lentes']},
 jor:{piel:'#b47b56',pelo:'#2a1d16',ropa:'#e57a1e',peinado:'casco',extra:['chaleco','bigote']},
 her:{piel:'#b8805a',pelo:'#5a4a3a',ropa:'#6a7a3a',peinado:'paja',extra:['barba']}
};
const deJugador=pj=>({piel:pj.piel,pelo:pj.pelo,ropa:pj.ropa,peinado:pj.peinado==='gorro'?'gorro':pj.peinado==='mono'?'mono':pj.peinado==='largo'?'largo':'corto',extra:['credencial']});
return {svg,dibuja,PJ,deJugador};
})();
