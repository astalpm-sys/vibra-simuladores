/* Textos y ajustes de pantalla de VIBRA: Enfermedad renal crónica felina */
const UI_X = {
  key: 'vibra-erc-prueba-v1',
  lugarIntro: 'casa',
  equipo: 'Formas parte del equipo de una clínica veterinaria, junto a Javiera Muñoz (técnica en enfermería veterinaria) y la Dra. Carolina Fuentes (internista de interconsulta). Tu paciente es Mora, una gata mayor, y su familia: Raúl y su nieta Antonia. Según tu cargo cambian algunas de tus opciones, y en ciertos momentos asumirás otros cargos de la clínica.',
  intro: '<p><b style="background:#2f7a6a;color:#fff;border-radius:6px;padding:1px 8px">Caso docente ficticio</b> Mora, su familia, el equipo y los valores de laboratorio son inventados. En un año y medio vas a tomar hasta 13 decisiones: una gata que bebe más y adelgaza, cómo estadificarla, con qué fármacos partir, cómo enseñar a la familia, qué hacer con otra enfermedad que el juego sortea y, si llega, una crisis urémica. En cada partida Mora es distinta: cambian su edad, su etapa IRIS, su presión y su otra enfermedad. Los recuadros <b>Evidencia</b> y las fichas son reales y llevan su fuente: capítulos 16, 20 y 21 del libro, guías IRIS 2026 y otras. Las dosis que aparecen son las de esas fuentes.</p>',
  colorEco: e => e >= 55 ? '#6f9f4f' : e >= 35 ? '#a89a4a' : '#b8694a',
  mapaAria: 'Mapa de una ciudad ficticia con la clínica, la casa de Mora, el laboratorio, la farmacia, la urgencia 24 horas y la internista',
  mreg: '<span class="mreg" style="left:4%;top:4%">Ciudad ficticia</span>',
  ecoNombre: 'Uso racional de fármacos',
  leyRojo: 'Camino de Mora a la urgencia',
  siglas: ['ERC', 'IRIS', 'SDMA', 'TFG', 'UPC', 'PAS', 'DU', 'SRAA', 'IECA', 'ARA-II', 'PTH', 'EPO', 'Hto', 'AINE', 'LRA', 'T4', 'ISFM', 'AAHA', 'TENS'],
  notaMapa: 'En el mapa, el color de la ciudad sigue al indicador «Uso racional de fármacos». Si Mora tiene una crisis verás el camino rojo de su casa a la urgencia. Debajo de cada decisión verás cuánto subió o bajó cada indicador.',
  pxc: {
    n0: { kind: 'bebe', titulo: 'Mora bebe más que nunca', fx: () => 'Animación del caso docente ficticio. Mora, Raúl y el equipo son inventados.', caps: [
      [0, 'Mayo. Raúl nota que Mora vive junto al plato de agua.'],
      [6, 'La caja de arena está siempre mojada: Mora orina mucho más que antes.'],
      [12, 'Y en la balanza pesa 700 gramos menos que hace un año. Beber y orinar más y bajar de peso son señales tempranas de ERC en gatos mayores.']] },
    mesa: { kind: 'mesa', titulo: 'Reunión clínica del equipo', fx: () => 'Escena del juego: la reunión y sus integrantes son inventados.', notas: ['Estadificar', 'Presión', 'Dosis', 'Crisis', 'Familias'], caps: [
      [0, 'El equipo se reúne: consulta, laboratorio, urgencia, medicina interna y dirección en la misma sala.'],
      [4, 'Cada uno cuenta lo que ve: gatos estadificados deshidratados, presiones que nadie mide, AINE sin control, familias que no saben poner fluidos.'],
      [9, 'Ahora el equipo tiene que acordar qué priorizar.']] }
  }
};
