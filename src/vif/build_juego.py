#!/usr/bin/env python3
"""Arma VIBRA: VIF y anemia felina. arbol/scenario.js, arbol/index.html (árbol para revisar) y juego/index.html (versión de prueba, sin cuentas)."""
import os, subprocess
D = os.path.dirname(os.path.abspath(__file__))
rd = lambda *p: open(os.path.join(D, *p), encoding='utf-8').read()
subprocess.check_call(['python3', os.path.join(D, 'build_escenario.py')])
sc = rd('arbol', 'scenario.js')
META = 'Versión de prueba jugable de VIBRA: VIF y anemia felina, simulador de farmacología veterinaria basado en un caso clínico real con sus datos cambiados: Ramón, un gato rescatado con VIF, desde el rescate hasta un año después, con desnutrición y anemia no regenerativa. En cada partida se sortea la causa de la anemia (hemoplasma, enteropatía inflamatoria, linfoma intestinal o pérdida de hierro por parásitos) y otras cosas que el equipo no sabe. Evidencia y dosis de las guías AAFP 2020, ABCD 2018, ISFM 2021, el capítulo 32 del libro y otras fuentes. Pixel art animado, mapa y glosario.'
titulo = 'VIBRA: VIF y anemia felina'
px = rd('comun', 'px2_base.js').replace('/*PX_CASO*/', rd('juego', 'px_caso.js'))
h = (rd('comun', 'src_base.html').replace('/*TITULO*/', titulo).replace('/*META*/', META)
     .replace('/*ARTE_VN*/', rd('comun', 'arte_vn.js')).replace('/*RETRATOS*/', rd('comun', 'retratos.js') + '\n' + rd('juego', 'retratos_caso.js'))
     .replace('/*PX2*/', px).replace('/*UI_CASO*/', rd('juego', 'ui.js')).replace('/*SCENARIO*/', sc).replace('/*PEDIDOS*/', open(os.path.join(D, '..', 'examenes-pedidos', 'comun.js'), encoding='utf-8').read() + '\n' + rd('pedidos.js') + '\npedUnir();').replace('<!--CUENTAS_GATE-->', ''))
open(os.path.join(D, 'juego', 'index.html'), 'w', encoding='utf-8').write(h)
a = rd('arbol_src.html').replace('/*TIT*/', titulo).replace('/*SCENARIO*/', sc)
open(os.path.join(D, 'arbol', 'index.html'), 'w', encoding='utf-8').write(a)
print('ok', titulo)
