/* VIBRA · cuentas de estudiantes (Supabase, proyecto del laboratorio, tablas vibra_*) */
(function(){
const URL_SB='https://ftbpwebfduylulqxdbcp.supabase.co';
const KEY_SB='sb_publishable_z5_UG7jZcRCEfYV87aaqIw_MxtluwyJ'; /* clave pública: los permisos los controlan las reglas RLS */
const $=i=>document.getElementById(i);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let sb=null,perfil=null,offline=false;
const gate=$('gate');
function show(html){gate.hidden=false;document.body.classList.add('gated');gate.innerHTML='<div class="gbox"><h2>VIBRA</h2>'+html+'</div>';}
function hide(){gate.hidden=true;document.body.classList.remove('gated');}
function msg(t,bad){const m=$('gMsg');if(m){m.textContent=t;m.className='gmsg'+(bad?' bad':'');}}
function cuentaBar(){const c=$('cuenta');if(!c)return;c.innerHTML=offline?'<span class="note">Sin conexión: esta partida no se guardará</span>':perfil?'<span class="note">'+esc(perfil.nombre)+(perfil.rol==='docente'?' · <a href="docente.html">Panel docente</a>':'')+'</span> <button class="tbtn" id="bSalir">Salir</button>':'';const s=$('bSalir');if(s)s.onclick=async()=>{await sb.auth.signOut();perfil=null;cuentaBar();login();};}
function login(){show('<p>Inicia sesión para jugar. Tus partidas quedan guardadas para tu profesor.</p><label>Correo<input id="gE" type="email" autocomplete="email"></label><label>Contraseña<input id="gP" type="password" autocomplete="current-password"></label><div class="row"><button class="go" id="gIn">Entrar</button><button class="ghost" id="gReg">Crear cuenta</button></div><p class="gmsg" id="gMsg"></p>');
 $('gIn').onclick=async()=>{msg('Entrando…');const {error}=await sb.auth.signInWithPassword({email:$('gE').value.trim(),password:$('gP').value});if(error){msg(error.message==='Invalid login credentials'?'Correo o contraseña incorrectos.':error.message==='Email not confirmed'?'Falta confirmar tu correo: revisa tu bandeja de entrada.':error.message,true);return;}await despues();};
 $('gReg').onclick=registro;}
function registro(){show('<p>Crea tu cuenta. Tu profesor debe aprobarla antes de que puedas jugar.</p><label>Nombre y apellido<input id="gN" autocomplete="name" maxlength="120"></label><label>Curso o cohorte<input id="gC" maxlength="120" placeholder="Por ejemplo, Magíster en Una Salud 2027"></label><label>Correo<input id="gE" type="email" autocomplete="email"></label><label>Contraseña (mínimo 8 caracteres)<input id="gP" type="password" autocomplete="new-password" minlength="8"></label><div class="row"><button class="go" id="gOk">Crear cuenta</button><button class="ghost" id="gVol">Ya tengo cuenta</button></div><p class="gmsg" id="gMsg"></p>');
 $('gVol').onclick=login;
 $('gOk').onclick=async()=>{const nombre=$('gN').value.trim(),curso=$('gC').value.trim(),email=$('gE').value.trim(),password=$('gP').value;
  if(nombre.length<3){msg('Escribe tu nombre y apellido.',true);return;}if(password.length<8){msg('La contraseña debe tener al menos 8 caracteres.',true);return;}
  msg('Creando la cuenta…');const {data,error}=await sb.auth.signUp({email,password,options:{data:{app:'vibra',full_name:nombre,curso}}});
  if(error){msg(error.message,true);return;}
  if(!data.session){show('<p>Te enviamos un correo para confirmar tu cuenta. Después de confirmarla, vuelve aquí e inicia sesión.</p><div class="row"><button class="go" id="gVol">Iniciar sesión</button></div>');$('gVol').onclick=login;return;}
  await despues();};}
async function cargarPerfil(){const {data:{user}}=await sb.auth.getUser();if(!user)return null;
 let {data}=await sb.from('vibra_perfiles').select('*').eq('id',user.id).maybeSingle();
 if(!data){const md=user.user_metadata||{};await sb.rpc('vibra_registrar',{p_nombre:md.full_name||user.email,p_curso:md.curso||''});({data}=await sb.from('vibra_perfiles').select('*').eq('id',user.id).maybeSingle());}
 return data;}
async function despues(){perfil=await cargarPerfil();cuentaBar();
 if(!perfil){login();return;}
 if(perfil.estado==='aprobado'){hide();if(window.VIBRA_PJ_NOMBRE)window.VIBRA_PJ_NOMBRE(perfil.nombre);return;}
 if(perfil.estado==='rechazado'){show('<p>Tu cuenta no fue aprobada. Si crees que es un error, escribe a tu profesor.</p><div class="row"><button class="ghost" id="gOut">Salir</button></div>');$('gOut').onclick=async()=>{await sb.auth.signOut();login();};return;}
 show('<p>Hola, '+esc(perfil.nombre)+'. Tu cuenta está esperando la aprobación de tu profesor.</p><div class="row"><button class="go" id="gRe">Ya me aprobaron</button><button class="ghost" id="gOut">Salir</button></div><p class="gmsg" id="gMsg"></p>');
 $('gRe').onclick=async()=>{msg('Revisando…');await despues();if(perfil&&perfil.estado==='pendiente')msg('Todavía está pendiente.');};
 $('gOut').onclick=async()=>{await sb.auth.signOut();perfil=null;cuentaBar();login();};}
window.VIBRA_GUARDAR=async payload=>{if(!sb||!perfil||perfil.estado!=='aprobado')return {ok:false,motivo:offline?'sin conexión':'sin sesión'};
 const {error}=await sb.from('vibra_partidas').insert({...payload,usuario:perfil.id});return error?{ok:false,motivo:error.message}:{ok:true};};
async function init(){show('<p>Cargando…</p>');
 try{const m=await import('https://esm.sh/@supabase/supabase-js@2.49.4');sb=m.createClient(URL_SB,KEY_SB,{auth:{persistSession:true,storageKey:'vibra-sesion'}});}
 catch(e){offline=true;cuentaBar();show('<p>No se pudo conectar con el servidor de cuentas. Puedes jugar igual, pero esta partida no quedará guardada para tu profesor.</p><div class="row"><button class="go" id="gOff">Jugar sin guardar</button></div>');$('gOff').onclick=hide;return;}
 const {data:{session}}=await sb.auth.getSession();if(session)await despues();else login();}
init();
})();
