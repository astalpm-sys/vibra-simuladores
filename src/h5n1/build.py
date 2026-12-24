#!/usr/bin/env python3
"""Arma VIBRA: Influenza aviar 2022-2026 (versión de prueba, sin cuentas)."""
import os
D = os.path.dirname(os.path.abspath(__file__))
rd = lambda p: open(os.path.join(D, p), encoding='utf-8').read()
base = (rd('src.html').replace('/*ARTE_VN*/', rd('arte_vn.js')).replace('/*RETRATOS*/', rd('retratos.js'))
        .replace('/*PX2*/', rd('px2.js')).replace('/*SCENARIO*/', rd('../arbol/scenario.js')))
open(os.path.join(D, 'index.html'), 'w', encoding='utf-8').write(base.replace('<!--CUENTAS_GATE-->', ''))
print('ok')
