/* Lee cada escenario y devuelve lo que necesitan la portada y el panel docente. Uso: node datos.js */
const fs=require('fs'),path=require('path');
const J=JSON.parse(fs.readFileSync(path.join(__dirname,'juegos.json'),'utf8'));
const out=J.map(j=>{const src=fs.readFileSync(path.join(__dirname,j.escenario),'utf8');
 const S=new Function(src+';return {NODES,ENDINGS,IND,NIVELES};')();
 return {id:j.id,categoria:j.categoria||'una-salud',ruta:j.ruta,titulo:j.titulo,corto:j.corto,periodo:j.periodo,resumen:j.resumen,color:j.color,arte:j.arte,
  decisiones:S.NODES.length,nfinales:S.ENDINGS.length,
  finales:S.ENDINGS.map(e=>({id:e.id,t:e.t,tipo:e.tipo,x:e.x})),ind:S.IND.map(i=>({k:i.k,n:i.n})),niveles:S.NIVELES};});
process.stdout.write(JSON.stringify(out));
