#!/usr/bin/env python3
"""Arma la versión de prueba de un caso: python3 comun/build_juego.py bahia|alto → <caso>/juego/index.html"""
import os, sys, subprocess
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rd = lambda *p: open(os.path.join(D, *p), encoding='utf-8').read()
META = {
 'bahia': 'Versión de prueba jugable de VIBRA: Bahía del Sol, simulador de Una Salud para el Magíster en Una Salud basado en un caso docente ficticio: una floración algal nociva en una comuna costera del Biobío. El jugador toma 14 decisiones en un equipo Una Salud, investiga los datos que el caso no informa y ve cambiar siete indicadores hasta uno de 11 finales. Pixel art animado, mapa de la bahía y glosario.',
 'alto': 'Versión de prueba jugable de VIBRA: Alto Nevado, simulador de Una Salud para el Magíster en Una Salud basado en un caso docente ficticio: un brote de leptospirosis tras lluvias extremas en una comuna rural con un plantel porcino. El jugador toma 14 decisiones en un equipo Una Salud, investiga los datos que el caso no informa y ve cambiar siete indicadores hasta uno de 11 finales. Pixel art animado, mapa del valle y glosario.'}
def build(c):
    subprocess.check_call(['python3', os.path.join(D, 'build_escenarios.py')])
    sc = rd(c, 'arbol', 'scenario.js')
    titulo = [l for l in sc.splitlines() if l.startswith('const CASO')][0].split("titulo: '")[1].split("'")[0]
    px = rd('comun', 'px2_base.js').replace('/*PX_CASO*/', rd(c, 'juego', 'px_caso.js'))
    h = (rd('comun', 'src_base.html').replace('/*TITULO*/', titulo).replace('/*META*/', META[c])
         .replace('/*ARTE_VN*/', rd('comun', 'arte_vn.js')).replace('/*RETRATOS*/', rd('comun', 'retratos.js') + '\n' + rd(c, 'juego', 'retratos_caso.js'))
         .replace('/*PX2*/', px).replace('/*UI_CASO*/', rd(c, 'juego', 'ui.js')).replace('/*SCENARIO*/', sc).replace('<!--CUENTAS_GATE-->', ''))
    open(os.path.join(D, c, 'juego', 'index.html'), 'w', encoding='utf-8').write(h)
    print('ok', c, titulo)
for c in (sys.argv[1:] or ['bahia', 'alto']):
    if os.path.exists(os.path.join(D, c, 'juego', 'px_caso.js')): build(c)
