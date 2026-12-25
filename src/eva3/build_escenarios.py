#!/usr/bin/env python3
"""Une cada caso con el motor: bahia/arbol/scenario.js y alto/arbol/scenario.js."""
import os
D = os.path.dirname(os.path.abspath(__file__))
motor = open(os.path.join(D, 'motor.js'), encoding='utf-8').read()
for c in ('bahia', 'alto'):
    s = open(os.path.join(D, c, 'caso.js'), encoding='utf-8').read() + '\n' + motor
    open(os.path.join(D, c, 'arbol', 'scenario.js'), 'w', encoding='utf-8').write(s)
print('ok')
