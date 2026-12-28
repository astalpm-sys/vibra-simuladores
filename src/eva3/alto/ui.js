/* Textos y ajustes de pantalla de VIBRA: Alto Nevado */
const UI_X = {
  key: 'vibra-alto-prueba-v1',
  lugarIntro: 'estero',
  equipo: 'Formas parte de un equipo Una Salud de Alto Nevado. Te acompañan el Dr. Jorge Llanos, médico del Cesfam, y Paula Fuentes, médica veterinaria del SAG. Cada integrante aporta desde su profesión y su cargo. Tu cargo cambia algunas de tus opciones, y en ciertos momentos asumirás otros cargos de la cadena institucional.',
  intro: '<p><b style="background:#c2571f;color:#fff;border-radius:6px;padding:1px 8px">Caso docente ficticio</b> Alto Nevado es una comuna inventada que viene del enunciado de la evaluación 3 del curso. Durante doce semanas tomarás 14 decisiones después de unas lluvias extremas. Habrá 12 casos de leptospirosis, perros y bovinos enfermos, un estero con E. coli y antibióticos, el plantel porcino BioPork bajo sospecha y un niño de 9 años grave. Los recuadros <b>dato real de contexto</b> son ciertos y llevan su fuente. La comuna, las personas y los sucesos son inventados.</p>',
  colorEco: e => e >= 55 ? '#4f8fb8' : e >= 38 ? '#6f7f6a' : '#8a6a3a',
  mapaAria: 'Mapa del valle ficticio con las pozas, el Cesfam, los predios, el agua potable rural, el plantel y el vertedero, y el estero Las Perdices',
  mreg: '<span class="mreg" style="left:40%;top:3%">Cordillera</span><span class="mreg" style="left:4%;top:56%">Estero Las Perdices</span>',
  ecoNombre: 'Agua y ambiente',
  leyRojo: 'Casos en personas',
  siglas: ['MAT', 'PCR', 'UFC', 'BLEE (ESBL)', 'SHU', 'Seremi', 'SAG', 'SMA', 'RCA', 'DGA', 'APR', 'DS 7', 'DS 90', 'UCI'],
  notaMapa: 'En el mapa del valle, el color y el ancho del estero siguen al indicador «Agua y ambiente». Si el indicador empeora, el agua se pone café y se desborda. Los puntos rojos son casos en personas. Debajo de cada decisión verás cuánto subió o bajó cada indicador.',
  pxc: {
    n0: { kind: 'crecida', titulo: 'La crecida del estero Las Perdices', fx: () => 'Animación del caso docente ficticio. Las personas y el valle son inventados.', caps: [
      [0, 'Alto Nevado. Llueve tres días seguidos, más de lo que nadie recuerda.'],
      [4, 'El estero Las Perdices sube y se desborda. El pozo de purines del plantel BioPork rebalsa.'],
      [8, 'El agua arrastra barro y basura del vertedero informal hacia los potreros y las casas.'],
      [12, 'Cuando el agua baja, quedan pozas por todas partes. Las ratas salen de sus madrigueras inundadas.'],
      [15, 'Y los niños salen a jugar al agua. Nadie sabe todavía qué trae esa agua.']] },
    mesa: { kind: 'mesa', titulo: 'Primera sesión de la mesa Una Salud', fx: () => 'Escena del juego: la mesa y sus integrantes son inventados.', notas: ['Personas', 'Vacíos del caso', 'Animales', 'El estero', 'Un solo vocero'], caps: [
      [0, 'La mesa se reúne por primera vez. En la misma sala están la Seremi de Salud, el SAG, la SMA, la DGA, el municipio, BioPork, los agricultores y los vecinos.'],
      [4, 'Cada integrante cuenta lo que ve desde su lugar: pacientes con fiebre, vacas que abortan, un estero café. De la discusión salen propuestas.'],
      [9, 'Ahora la mesa tiene que decidir qué priorizar.']] }
  }
};
