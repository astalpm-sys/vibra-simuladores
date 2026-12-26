#!/usr/bin/env python3
"""Arma VIBRA: CERIF (Complejo de Enfermedades Respiratorias Infecciosas Felinas). arbol/scenario.js, arbol/index.html (árbol para revisar) y juego/index.html (versión de prueba, sin cuentas)."""
import os, subprocess
import sys as _s, os as _o; _s.path.insert(0, _o.path.join(_o.path.dirname(_o.path.abspath(__file__)), '../arte-v2')); from armar import bloque as _arte_v2

D = os.path.dirname(os.path.abspath(__file__))
rd = lambda *p: open(os.path.join(D, *p), encoding='utf-8').read()
subprocess.check_call(['python3', os.path.join(D, 'build_escenario.py')])
sc = rd('arbol', 'scenario.js')
META = 'Versión de prueba jugable de VIBRA: CERIF (Complejo de Enfermedades Respiratorias Infecciosas Felinas), simulador de farmacología veterinaria basado en dos consultas clínicas reales con sus datos cambiados: cuatro gatos de una casa se enferman de las vías respiratorias después de que entra un gato de la calle. El jugador revisa la receta que dejó una colega y decide qué mantener, ajustar o quitar. En cada partida se sortea el agente (herpesvirus, calicivirus, Chlamydia felis o Mycoplasma felis), si algún gato tiene un retrovirus y otras cosas que el equipo no sabe. Evidencia y dosis de las guías ISCAID 2017 y ABCD, las fichas de los productos, el capítulo 22 del libro y otras fuentes. Pixel art animado, mapa y glosario.'
titulo = 'VIBRA: CERIF'
subt = 'Complejo de Enfermedades Respiratorias Infecciosas Felinas'
px = rd('comun', 'px2_base.js').replace('/*PX_CASO*/', rd('juego', 'px_caso.js'))
h = (rd('comun', 'src_base.html').replace('<h1>/*TITULO*/', '<h1>/*TITULO*/<span class="h1s">' + subt + '</span>').replace('/*TITULO*/', titulo).replace('/*META*/', META)
     .replace('/*ARTE_VN*/', rd('comun', 'arte_vn.js')).replace('/*RETRATOS*/', rd('comun', 'retratos.js') + '\n' + rd('juego', 'retratos_caso.js'))
     .replace('/*PX2*/', _arte_v2('crf', px)).replace('/*UI_CASO*/', rd('juego', 'ui.js')).replace('/*SCENARIO*/', sc).replace('/*PEDIDOS*/', open(os.path.join(D, '..', 'examenes-pedidos', 'comun.js'), encoding='utf-8').read() + '\n' + rd('pedidos.js') + '\npedUnir();').replace('<!--CUENTAS_GATE-->', ''))
open(os.path.join(D, 'juego', 'index.html'), 'w', encoding='utf-8').write(h)
a = rd('arbol_src.html').replace('<h1>Árbol de /*TIT*/</h1>', '<h1>Árbol de /*TIT*/</h1><p class="h1s">' + subt + '</p>').replace('/*TIT*/', titulo).replace('/*SCENARIO*/', sc)
open(os.path.join(D, 'arbol', 'index.html'), 'w', encoding='utf-8').write(a)
print('ok', titulo)
