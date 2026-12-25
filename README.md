# VIBRA · simuladores Una Salud

Serie de simuladores tipo RPG para el Magíster en Una Salud (UST). Sin puntaje: cada partida termina en uno de varios finales según las decisiones. Los estudiantes usan la misma cuenta en todos los juegos.

- `index.html`: portada de VIBRA, donde el estudiante elige el juego.
- `anglo-american-2026-2027/`: **VIBRA: Anglo American 2026-2027** (antes «VIBRA: Mapocho»; descargas de Los Bronces al río Mapocho, nov. 2026 a jun. 2027).
- `influenza-aviar-2022-2026/`: **VIBRA: Influenza aviar 2022-2026** (brote de H5N1 en Chile, dic. 2022 a jun. 2026).
- `bahia-del-sol/`: **VIBRA: Bahía del Sol** (caso docente ficticio de la evaluación 3: floración algal nociva en una comuna costera del Biobío). Lo que el caso no informa se investiga dentro del juego y cambia en cada partida.
- `alto-nevado/`: **VIBRA: Alto Nevado** (caso docente ficticio de la evaluación 3: leptospirosis tras lluvias extremas, estero y plantel porcino). Lo que el caso no informa, como el serovar, se investiga dentro del juego.
- `tromboembolismo-felino/`: **VIBRA: Tromboembolismo felino** (categoría Farmacología; caso docente ficticio: Lucas, un gato con cardiomiopatía, desde un soplo nuevo hasta un año y medio después; el tromboembolismo arterial aparece o no según las decisiones; evidencia y dosis de ACVIM 2020, CURATIVE, FAT CAT y BLASTT). Árbol en `arbol-tromboembolismo/`.
- `enfermedad-renal-cronica-felina/`: **VIBRA: Enfermedad renal crónica felina** (categoría Farmacología; caso docente ficticio: Mora, una gata mayor, durante un año y medio; cada partida sortea su edad, etapa IRIS, presión, proteinuria y otra enfermedad, y la crisis urémica aparece o no según las decisiones; evidencia y dosis de los capítulos 16, 20 y 21 del libro del curso, IRIS 2026, ISFM 2016 y AAHA 2024). Árbol en `arbol-enfermedad-renal/`.
- `vif-y-anemia-felina/`: **VIBRA: VIF y anemia felina** (categoría Farmacología; caso docente basado en un caso clínico real con sus datos cambiados: Ramón, un gato rescatado con VIF, desde el rescate hasta un año después; cada partida sortea la causa de la anemia entre hemoplasma, enteropatía inflamatoria, linfoma intestinal de bajo grado o pérdida de hierro por parásitos). Fuentes en `src/vif/`; árbol en `arbol-vif-y-anemia-felina/`.
- `docente.html`: panel docente (aprobar cuentas, ver el juego, el camino y el final de cada partida, exportar CSV).
- `arbol/`: árbol de decisiones de Anglo American 2026-2027.
- `src/`: fuentes. `src/mapocho/` y `src/h5n1/` tienen cada juego (`scenario.js` con los hechos reales con fuente, decisiones, sucesos y finales); `src/eva3/` tiene los dos casos de la evaluación 3 (`motor.js` compartido, `comun/build_juego.py` arma cada juego); `src/ate/` tiene el juego del tromboembolismo felino (`caso.js` y `motor.js`; `build_juego.py` lo arma); `src/erc/` tiene el juego de la enfermedad renal crónica felina, con la misma estructura; `src/vibra/` arma la portada y el panel docente (`juegos.json` lista los juegos).

Cuentas y partidas: tablas `vibra_*` del proyecto Supabase del laboratorio, protegidas con RLS; cada juego está en `vibra_simuladores` (`mapocho`, `h5n1`, `ahxn25`, `bahia`, `alto`, `ate`, `erc`, `vif`). La clave que aparece en el código es la clave pública del proyecto.

Los tres juegos de Farmacología tienen un botón «Exámenes» con la ficha clínica de cada partida: los exámenes pedidos, con fecha, valores y rango de referencia (tablas del gato del Manual MSD; SDMA, UPC y presión según IRIS), y los informes de imagen escritos. Los exámenes de cada juego están en `EXAMENES` de su `caso.js`.
