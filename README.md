# VIBRA · simuladores Una Salud

Serie de simuladores tipo RPG para el Magíster en Una Salud (UST). Sin puntaje: cada partida termina en uno de varios finales según las decisiones.

- `index.html`: **VIBRA: Mapocho** (descargas de Los Bronces al río Mapocho, nov. 2026 a jun. 2027). Cuentas de estudiantes con aprobación docente.
- `docente.html`: panel docente (aprobar cuentas, ver el camino y el final de cada partida, exportar CSV).
- `arbol/`: árbol de decisiones con esquema gráfico y fuentes.
- `src/mapocho/`: fuentes. `scenario.js` tiene el caso (hechos reales con fuente, decisiones, sucesos y finales); `build.py` arma `index.html` y `docente.html` en `src/mapocho/final/`.

Cuentas y partidas: tablas `vibra_*` del proyecto Supabase del laboratorio, protegidas con RLS. La clave que aparece en el código es la clave pública del proyecto.
