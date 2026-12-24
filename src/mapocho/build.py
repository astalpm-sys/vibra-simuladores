#!/usr/bin/env python3
"""Arma VIBRA: Anglo American 2026-2027 (antes Mapocho).
- index.html: versión de prueba sin cuentas (artefacto privado)
- final/index.html: versión final con cuentas de estudiantes (para publicar)
- final/docente.html: panel docente
"""
import os, re
D = os.path.dirname(os.path.abspath(__file__))
rd = lambda p: open(os.path.join(D, p), encoding='utf-8').read()
src = rd('src.html')
scen = rd('../arbol/scenario.js')
base = (src.replace('/*ARTE_VN*/', rd('arte_vn.js'))
           .replace('/*RETRATOS*/', rd('retratos.js'))
           .replace('/*PX2*/', rd('px2.js'))
           .replace('/*SCENARIO*/', scen)
           .replace("['Metal','Medido','Agua potable','Riego']", "['Metal','Medido (mg/L)','Agua potable (NCh409)','Riego (NCh1333)']"))
# prueba
open(os.path.join(D, 'index.html'), 'w', encoding='utf-8').write(base.replace('<!--CUENTAS_GATE-->', ''))
# final
css = """<style>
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
final = (base.replace('</head>', css + '\n</head>', 1)
             .replace('<!--CUENTAS_GATE-->', '<div id="gate" hidden></div>\n<script type="module">\n' + rd('cuentas.js') + '\n</script>')
             .replace('<title>VIBRA: Anglo American 2026-2027</title>', '<title>VIBRA: Anglo American 2026-2027</title>')
             .replace('<small>Versión de prueba · Equipo Una Salud</small>', '<small>Simulador Una Salud · Magíster en Una Salud</small>')
             .replace('<p class="note">Versión de prueba privada: todavía sin cuentas de estudiantes ni panel docente. El avance se guarda en este navegador.</p>',
                      '<p class="note">Los hechos marcados como reales llevan su fuente; los personajes son inventados. Desde el 24 de diciembre de 2026 el caso es un escenario hipotético.</p>'))
os.makedirs(os.path.join(D, 'final'), exist_ok=True)
open(os.path.join(D, 'final', 'index.html'), 'w', encoding='utf-8').write(final)
doc = rd('docente_src.html').replace('/*SCENARIO_ENDINGS*/', scen)
open(os.path.join(D, 'final', 'docente.html'), 'w', encoding='utf-8').write(doc)
print('ok')
