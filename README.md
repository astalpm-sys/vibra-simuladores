# VIBRA · simuladores Una Salud

Serie de simuladores tipo RPG para el Magíster en Una Salud (UST). Sin puntaje: cada partida termina en uno de varios finales según las decisiones. Los estudiantes usan la misma cuenta en todos los juegos.

- `index.html`: portada de VIBRA, donde el estudiante elige el juego.
- `anglo-american-2026-2027/`: **VIBRA: Anglo American 2026-2027** (antes «VIBRA: Mapocho»; descargas de Los Bronces al río Mapocho, nov. 2026 a jun. 2027).
- `influenza-aviar-2022-2026/`: **VIBRA: Influenza aviar 2022-2026** (brote de H5N1 en Chile, dic. 2022 a jun. 2026).
- `docente.html`: panel docente (aprobar cuentas, ver el juego, el camino y el final de cada partida, exportar CSV).
- `arbol/`: árbol de decisiones de Anglo American 2026-2027.
- `src/`: fuentes. `src/mapocho/` y `src/h5n1/` tienen cada juego (`scenario.js` con los hechos reales con fuente, decisiones, sucesos y finales); `src/vibra/` arma la portada y el panel docente (`juegos.json` lista los juegos).

Cuentas y partidas: tablas `vibra_*` del proyecto Supabase del laboratorio, protegidas con RLS; cada juego está en `vibra_simuladores` (`mapocho`, `h5n1`). La clave que aparece en el código es la clave pública del proyecto.
