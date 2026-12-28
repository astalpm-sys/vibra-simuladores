/* Textos y ajustes de pantalla de VIBRA: Bahía del Sol */
const UI_X = {
  key: 'vibra-bahia-prueba-v1',
  lugarIntro: 'caleta',
  equipo: 'Formas parte de un equipo Una Salud de Bahía del Sol. Te acompañan la Dra. Beatriz Sáez, médica de urgencia del hospital, y Tomás Catrileo, biólogo marino del municipio. Cada integrante aporta desde su profesión y su cargo. Tu cargo cambia algunas de tus opciones, y en ciertos momentos asumirás otros cargos de la cadena institucional.',
  intro: '<p><b style="background:#c2571f;color:#fff;border-radius:6px;padding:1px 8px">Caso docente ficticio</b> Bahía del Sol es una comuna inventada de la Región del Biobío. Viene del enunciado de la evaluación 3 del curso. Durante doce semanas tomarás 14 decisiones en plena floración algal nociva. Habrá intoxicaciones por toxina paralizante, una niña de 7 años grave, 300 familias de pesca artesanal sin trabajo y una planta salmonera bajo sospecha. Los recuadros <b>dato real de contexto</b> son ciertos en Chile y llevan su fuente. La comuna, las personas y los sucesos son inventados.</p>',
  colorEco: e => e >= 55 ? '#2f6f9f' : e >= 35 ? '#3d6f8a' : '#4b6a78',
  mapaAria: 'Mapa de la bahía ficticia con la caleta, el hospital, la planta, la roquería, la playa y el río, y la mancha de la floración',
  mreg: '<span class="mreg" style="left:4%;top:4%">Cerros</span><span class="mreg" style="left:70%;top:90%">Océano Pacífico</span>',
  ecoNombre: 'Mar y bahía',
  leyRojo: 'Mancha de la floración',
  siglas: ['FAN', 'VPM', 'AITP', 'RILES', 'DS 90', 'PSMB', 'Seremi', 'Sernapesca', 'Subpesca', 'SMA', 'MMA', 'IFOP', 'ISP', 'UCI'],
  notaMapa: 'En el mapa de la bahía, el color del mar sigue al indicador «Mar y bahía». La mancha roja muestra la floración y crece si el mar empeora. Si la bahía está muy dañada, verás fauna varada en la orilla. Debajo de cada decisión verás cuánto subió o bajó cada indicador.',
  pxc: {
    n0: { kind: 'floracion', titulo: 'La floración llega a Bahía del Sol', fx: () => 'Animación del caso docente ficticio. Las personas y la bahía son inventadas.', caps: [
      [0, 'Bahía del Sol, Región del Biobío. Es verano y el agua está 3 °C más caliente que lo normal.'],
      [4, 'Tras las lluvias, los ríos arrastran nutrientes desde los campos. Y la planta salmonera descarga sus RILES.'],
      [8, 'Mar adentro, Alexandrium catenella se multiplica y la mancha avanza hacia la orilla.'],
      [12, 'Aparecen peces muertos en la arena. Las recolectoras de orilla siguen sacando almejas: se ven igual que siempre.'],
      [16, 'Un lobo marino llega con temblores. Lo que pasa en el agua ya llega a los animales, y pronto llegará a las mesas.']] },
    mesa: { kind: 'mesa', titulo: 'Primera sesión de la mesa Una Salud', fx: () => 'Escena del juego: la mesa y sus integrantes son inventados.', notas: ['Personas', 'Vacíos del caso', 'Familias del mar', 'El mar', 'Un solo vocero'], caps: [
      [0, 'La mesa se reúne por primera vez. En la misma sala están la Seremi de Salud, Sernapesca, la SMA, Medio Ambiente, el municipio, la planta, los pescadores y las recolectoras.'],
      [4, 'Cada integrante cuenta lo que ve desde su lugar: intoxicados en urgencias, peces muertos en la orilla, familias sin ingreso. De la discusión salen propuestas.'],
      [9, 'Ahora la mesa tiene que decidir qué priorizar.']] }
  }
};
