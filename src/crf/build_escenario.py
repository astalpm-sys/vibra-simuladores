#!/usr/bin/env python3
"""Une el caso con el motor: arbol/scenario.js"""
import os
D = os.path.dirname(os.path.abspath(__file__))
rd = lambda p: open(os.path.join(D, p), encoding='utf-8').read()
open(os.path.join(D, 'arbol', 'scenario.js'), 'w', encoding='utf-8').write(rd('caso.js') + '\n' + rd('motor.js'))
print('ok')
