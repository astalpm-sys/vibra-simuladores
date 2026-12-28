#!/usr/bin/env python3
"""Arma VIBRA con portada para elegir el juego.
prueba/: versión de prueba (sin cuentas; panel docente con datos de ejemplo).
final/: lo que iría al repo vibra-simuladores (con cuentas y panel docente real). Publicar espera el sí del profesor.
Antes: python3 ../vibra-mapocho/juego/build.py, python3 ../vibra-h5n1/juego/build.py, python3 ../vibra-ahxn25/juego/build.py, python3 ../vibra-eva3/comun/build_juego.py python3 ../vibra-ate/build_juego.py, python3 ../vibra-erc/build_juego.py python3 ../vibra-vif/build_juego.py python3 ../vibra-crf/build_juego.py y python3 ../vibra-asma/build_juego.py"""
import os, json, subprocess, re
D = os.path.dirname(os.path.abspath(__file__))
P = lambda *a: os.path.join(D, *a)
rd = lambda p: open(p, encoding='utf-8').read()
def wr(p, s):
    os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'w', encoding='utf-8').write(s)
J = json.loads(subprocess.check_output(['node', P('datos.js')]))
JS = 'const JUEGOS=' + json.dumps(J, ensure_ascii=False) + ';'
LISTA = [{k: j[k] for k in ('id', 'categoria', 'ruta', 'titulo', 'corto', 'periodo', 'resumen', 'arte', 'decisiones', 'nfinales')} for j in J]
JSL = 'const JUEGOS=' + json.dumps(LISTA, ensure_ascii=False) + ';'
VOLVER = '<div class="tools"><a class="tbtn" href="../index.html" style="display:inline-flex;align-items:center;text-decoration:none;color:var(--ink)">Elegir otro juego</a>'
NUEVA_FINAL = True  # redacción nueva, portada con categorías cerradas y guía de juego: solo en prueba/ hasta su sí
ABCDE_FINAL = True  # publicado el 25-12 con su sí
EDITOR2_FINAL = True  # publicado el 25-12 con su sí
JUEGO = {'mapocho': '../vibra-mapocho/juego', 'h5n1': '../vibra-h5n1/juego', 'ahxn25': '../vibra-ahxn25/juego', 'bahia': '../vibra-eva3/bahia/juego', 'alto': '../vibra-eva3/alto/juego', 'ate': '../vibra-ate/juego', 'erc': '../vibra-erc/juego', 'vif': '../vibra-vif/juego', 'crf': '../vibra-crf/juego', 'asma': '../vibra-asma/juego'}
CSS = """<style>
body.gated .wrap{filter:blur(3px);pointer-events:none;user-select:none}
#gate{position:fixed;inset:0;z-index:50;display:grid;place-items:center;background:rgba(10,14,22,.72);padding:16px}
#gate[hidden]{display:none}
.gbox{background:var(--panel);border:1px solid var(--line);border-radius:16px;padding:18px 20px;width:min(440px,100%);max-height:94vh;overflow:auto}
.gbox h2{font:700 26px Lexend,sans-serif;margin:0 0 6px;color:var(--acc)}
.gbox label{display:grid;gap:4px;font-weight:700;font-size:14px;margin:10px 0}
.gbox input{font:inherit;font-weight:400;background:var(--bg);color:var(--ink);border:1px solid var(--line);border-radius:10px;padding:10px 12px;min-height:44px}
.gmsg{min-height:1.4em;color:var(--mute);font-size:14px}.gmsg.bad{color:var(--bad)}
#cuenta{display:flex;gap:8px;align-items:center}#cuenta a{color:var(--acc)}
</style>"""
inicio = rd(P('inicio_src.html')).replace('/*JUEGOS*/', JSL)
# Juegos con "final": false en juegos.json quedan solo en prueba/ hasta que el profesor diga que sí.
EN_FINAL = {x['id'] for x in json.loads(rd(P('juegos.json'))) if x.get('final', True)}
JF = [j for j in J if j['id'] in EN_FINAL]
_LISTAF = [dict(l) for l in LISTA if l['id'] in EN_FINAL]
if not NUEVA_FINAL:
    _ant = {x['id']: x for x in json.loads(rd(P('juegos.antes_redaccion.json')))}
    for l in _LISTAF:
        if l['id'] in _ant: l['resumen'], l['periodo'] = _ant[l['id']]['resumen'], _ant[l['id']]['periodo']
inicioF = rd(P('inicio_src.html' if NUEVA_FINAL else 'inicio_src.antes_redaccion.html')).replace('/*JUEGOS*/', 'const JUEGOS=' + json.dumps(_LISTAF, ensure_ascii=False) + ';')
docF = rd(P('docente_src.html')).replace('/*JUEGOS*/', 'const JUEGOS=' + json.dumps(JF, ensure_ascii=False) + ';')
doc = rd(P('docente_src.html')).replace('/*JUEGOS*/', JS)
DEMO_CUENTA = """<div class="gbox"><h2>Tu cuenta</h2><p>Inicia sesión para jugar. Tus partidas quedan guardadas para tu profesor.</p><label>Correo<input type="email" disabled placeholder="tu correo"></label><label>Contraseña<input type="password" disabled></label><div class="row"><button class="go" type="button" disabled>Entrar</button><button class="ghost" type="button" disabled>Crear cuenta</button></div><p class="gmsg">Versión de prueba: aquí no se crean cuentas. En la versión publicada, este panel sirve para entrar o crear la cuenta, que tu profesor aprueba.</p></div>"""
CUENTA_RAW = rd(P('..', 'vibra-mapocho', 'juego', 'cuentas.js')).replace('<div class="gbox"><h2>VIBRA</h2>', '<div class="gbox"><h2>Tu cuenta</h2>')
FINAL_CUENTA = '<div id="gate" hidden></div>\n<script type="module">\n' + CUENTA_RAW + '\n</script>'
inicio = inicio.replace('<!--CUENTA-->', DEMO_CUENTA)
inicioF = inicioF.replace('<!--CUENTA-->', FINAL_CUENTA).replace('</style>', '#gate[hidden]{display:none}\n</style>', 1)
# Arte v3 (doble resolución): en prueba/ y, desde el 26-12 con su sí, también en final/.
import importlib.util as _ilu
_sp = _ilu.spec_from_file_location('armar_v3', os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'arte-v3', 'armar.py'))
_a3 = _ilu.module_from_spec(_sp); _sp.loader.exec_module(_a3)
# ---------- prueba ----------
PORTADA_V3 = """<script src="arte-v3.js"></script>
<script>
(function(){if(!window.__V3F)return;const E=window.__V3F({PJ:{}}),VX=E.VX,PX3=E.PX3;const F=PX3.FONDOS,gris={pelo:'#8d929c',raya:'#5c616b',panza:'#d9d4cc',ojo:'#c9d65a'},nar={pelo:'#c8803e',raya:'#9a5a28',panza:'#f0dcc0',ojo:'#d8c040'},bla={pelo:'#e8e4dc',raya:'#b8b0a4',panza:'#f6f2ea',ojo:'#7ab8e0'},neg={pelo:'#3a3a40',raya:'#2a2a30',panza:'#5a5a60',ojo:'#d8c040'};
const ES={rio:[T=>F.estero(T,null,0),'dia'],costa:[T=>F.playa(T,null,0),'dia'],laguna:[T=>F.humedal(T,null,0),'dia'],bahia:[T=>F.caleta(T,null,0),'atardecer'],valle:[T=>F.campo(T,null,0),'amanecer'],
 gato:[T=>{F.consulta(T,null,0);VX.gato(gris,170,150,T,'sentado');},'dia'],renal:[T=>{F.casa(T,null,0);VX.gato(nar,150,150,T,'echado');},'atardecer'],vif:[T=>{F.urgencia(T,null,0);VX.gato(neg,((T*14)%360)-30,150,T,'camina');},'dia'],
 crf:[T=>{F.consulta(T,null,0);VX.gato(bla,130,150,T,'sentado');VX.gato(gris,200,150,T,'echado',true);},'dia'],asma:[T=>{F.casa(T,null,0);VX.gato(nar,160,150,T,'sentado');},'noche']};
const io=new IntersectionObserver(es=>{for(const e of es){const cv=e.target;if(e.isIntersecting){if(!cv._on){cv._on=1;const k=ES[cv.dataset.arte]||ES.costa;try{VX.tocar(cv,k[0],()=>k[1]);}catch(err){}}}else if(cv._on){cv._on=0;cv._vx={};}}},{rootMargin:'60px'});
document.querySelectorAll('canvas[data-arte]').forEach(cv=>io.observe(cv));})();
</script>"""
inicio_prueba = inicio.replace("const cvs=[...document.querySelectorAll('canvas[data-arte]')];", "const cvs=[];", 1).replace('</body>', PORTADA_V3 + '\n</body>', 1)
if inicio_prueba == inicio: raise SystemExit('portada v3: no se aplicó')
wr(P('prueba', 'index.html'), inicio_prueba.replace('<!--FOOT-->', 'Versión de prueba privada: las partidas se guardan solo en este navegador. <a href="docente.html">Ver el panel docente con datos de ejemplo</a>.'))
ARTE_V3_JS = '/* VIBRA · arte v3 (doble resolución) */\nwindow.__V3F=function(RETRATOS){\n' + _a3.nucleo() + '\nVX.HI.on=true;\nreturn {PX3,ARTE_V2,VX};};\n'
import re as _re
def arte_v3(g):
    m = _re.search(r"\nconst PX=\(/\*ARTE_V2\*/true&&typeof PX3!=='undefined'\)\?PX3\.crear\(PXV1,ARTE_V2\['([a-z0-9]+)'\]\):PXV1;\n", g)
    if not m or g.count('</head>') != 1: raise SystemExit('arte v3: no encuentro el bloque de arte')
    jid = m.group(1)
    nuevo = ("\nconst __V3=(typeof window!=='undefined'&&window.__V3F)?window.__V3F(RETRATOS):null;\nconst PX=__V3?__V3.PX3.crear(PXV1,__V3.ARTE_V2['%s']):(/*ARTE_V2*/true&&typeof PX3!=='undefined')?PX3.crear(PXV1,ARTE_V2['%s']):PXV1;\n" % (jid, jid))
    g = g[:m.start()] + nuevo + g[m.end():]
    return g.replace('</head>', '<script src="../arte-v3.js"></script>\n</head>', 1)
GUIA_JS = open(os.path.join(os.path.dirname(D), 'guia', 'guia.js'), encoding='utf-8').read()
ATRAS_JS = open(os.path.join(os.path.dirname(D), 'atras', 'atras.js'), encoding='utf-8').read()
ATRAS_FINAL = False  # botón «Volver atrás» común: solo en prueba/ hasta su sí (28-12)
def atras(g, j):
    if g.count('</body>') != 1: raise SystemExit('atrás: no encuentro </body> en ' + j['id'])
    return g.replace('</body>', '<script src="../atras.js"></script>\n</body>', 1)
def guia(g, j):
    if g.count('</body>') != 1: raise SystemExit('guía: no encuentro </body> en ' + j['id'])
    return g.replace('</body>', '<script>window.VIBRA_GUIA=' + json.dumps({'cat': j['categoria'], 'id': j['id']}) + ';</script>\n<script src="../guia.js"></script>\n</body>', 1)
for j in J:
    g = atras(guia(arte_v3(rd(P(JUEGO[j['id']], 'index.html'))).replace('<div class="tools">', VOLVER, 1), j), j)
    wr(P('prueba', j['ruta'], 'index.html'), g)
demo = subprocess.check_output(['node', P('demo.js')]).decode('utf-8')
wr(P('prueba', 'arte-v3.js'), ARTE_V3_JS)
wr(P('prueba', 'guia.js'), GUIA_JS)
wr(P('prueba', 'atras.js'), ATRAS_JS)
wr(P('prueba', 'docente.html'), doc.replace('/*DEMO*/', 'window.VIBRA_DEMO=' + demo + ';'))
# ---------- final ----------
cuentas = rd(P('..', 'vibra-mapocho', 'juego', 'cuentas.js')).replace("href=\"docente.html\"", "href=\"../docente.html\"")
wr(P('final', 'index.html'), inicioF.replace("const cvs=[...document.querySelectorAll('canvas[data-arte]')];", "const cvs=[];", 1).replace('</body>', PORTADA_V3 + '\n</body>', 1).replace('<!--FOOT-->', 'Usas la misma cuenta en todos los juegos. Si eres docente: <a href="docente.html">panel docente</a>.'))
NOTA = {'mapocho': None, 'h5n1': 'Los hechos marcados como reales llevan su fuente; los personajes, los diálogos y los sucesos son inventados, y lo hipotético va rotulado.', 'ahxn25': 'Caso hipotético de docencia: el virus, los predios, las cifras y los personajes son inventados. Solo los estudios y la ley citados como hechos reales llevan fuente.', 'bahia': 'Caso docente ficticio de la evaluación 3: la comuna, las personas y los sucesos son inventados. Los datos reales de contexto llevan su fuente.', 'alto': 'Caso docente ficticio de la evaluación 3: la comuna, las personas y los sucesos son inventados. Los datos reales de contexto llevan su fuente.', 'ate': 'Caso docente ficticio de farmacología: Lucas, su familia y el equipo son inventados. La evidencia y las dosis llevan su fuente.', 'erc': 'Caso docente ficticio de farmacología: Mora, su familia, el equipo y los valores de laboratorio son inventados. La evidencia y las dosis llevan su fuente.', 'vif': 'Caso docente de farmacología basado en un caso clínico real, con sus datos cambiados: Ramón, su tutora, el equipo y los valores de cada partida son inventados. La evidencia y las dosis llevan su fuente.', 'crf': 'Caso docente de farmacología basado en dos consultas clínicas reales, con sus datos cambiados: los gatos, su tutora, el equipo y los valores de cada partida son inventados. La evidencia y las dosis llevan su fuente.', 'asma': 'Caso docente ficticio de farmacología: Canela, su familia, el equipo y los valores de laboratorio son inventados. La evidencia y las dosis llevan su fuente.'}
for j in JF:
    if j['id'] == 'mapocho':
        g = rd(P(JUEGO['mapocho'], 'final', 'index.html')).replace('href="docente.html"', 'href="../docente.html"')
        if 'cuentas' not in g: raise SystemExit('falta cuentas en mapocho final')
        g = g.replace("href=\\\"docente.html\\\"", "href=\\\"../docente.html\\\"").replace('href="docente.html"', 'href="../docente.html"')
        g = re.sub(r"'docente\.html'", "'../docente.html'", g)
        g = g.replace("<a href=\"docente.html\">", "<a href=\"../docente.html\">")
        g = g.replace('<div class="tools">', VOLVER, 1)
    else:
        g = rd(P(JUEGO[j['id']], 'index.html'))
        g = (g.replace('</head>', CSS + '\n</head>', 1)
              .replace('<small>Versión de prueba · Equipo Una Salud</small>', '<small>Simulador Una Salud · Magíster en Una Salud</small>')
              .replace('<small>Versión de prueba · Farmacología</small>', '<small>Simulador de farmacología veterinaria</small>')
              .replace('<p class="note">Versión de prueba privada: todavía sin cuentas de estudiantes ni panel docente. El avance se guarda en este navegador.</p>', '<p class="note">' + NOTA[j['id']] + '</p>')
              .replace('<div class="tools">', VOLVER, 1))
        g = g.replace('<div id="gate" hidden></div>', '')
        g = g.replace('<dialog id="dlg">', '<div id="gate" hidden></div>\n<script type="module">\n' + cuentas + '\n</script>\n<dialog id="dlg">', 1)
    # El editor de personaje ampliado queda apagado en lo publicado hasta el sí del profesor (cambiar a True para publicarlo).
    if not EDITOR2_FINAL: g = g.replace('/*EDITOR2*/true', '/*EDITOR2*/false')
    # El ABCDE de las urgencias queda apagado en lo publicado hasta el sí del profesor (cambiar a True para publicarlo).
    if not ABCDE_FINAL: g = g.replace('/*ABCDE*/true', '/*ABCDE*/false')
    g = arte_v3(g)  # arte v3 publicado el 26-12 con su sí
    if NUEVA_FINAL: g = guia(g, j)
    if ATRAS_FINAL: g = atras(g, j)
    wr(P('final', j['ruta'], 'index.html'), g)
# final/ lleva la copia ya publicada del arte (arte-v3/publicado.js); lo nuevo de arte-v3/ va solo a prueba/ hasta su sí.
wr(P('final', 'arte-v3.js'), open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'arte-v3', 'publicado.js'), encoding='utf-8').read())
wr(P('final', 'docente.html'), docF.replace('/*DEMO*/', ''))
if NUEVA_FINAL: wr(P('final', 'guia.js'), GUIA_JS)
if ATRAS_FINAL: wr(P('final', 'atras.js'), ATRAS_JS)
print('ok', [j['titulo'] for j in J])
