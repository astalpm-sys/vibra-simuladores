/* Textos y ajustes de pantalla de VIBRA: Tromboembolismo felino */
const UI_X = {
  key: 'vibra-ate-prueba-v1',
  lugarIntro: 'consulta',
  equipo: 'Trabajas en una clínica veterinaria junto a Pamela Leiva, técnica en enfermería veterinaria, y la Dra. Valentina Paredes, cardióloga de interconsulta. Tu paciente es Lucas, un gato de 8 años. Su familia son Sofía y su hijo Tomás. Algunas de tus opciones cambian según tu cargo, y en ciertos momentos asumirás otros cargos de la clínica.',
  intro: '<p><b style="background:#6a4fa0;color:#fff;border-radius:6px;padding:1px 8px">Caso docente ficticio</b> Lucas, su familia y el equipo son inventados. Durante un año y medio tomarás entre 9 y 16 decisiones. Todo empieza con un soplo nuevo en un control. Luego decides cómo estudiar su corazón, si prevenir un trombo y con qué, y cómo enseñar a la familia. Si el trombo llega, vivirás una noche de urgencia, una hospitalización y la vuelta a casa. Lo que decidas hará que el tromboembolismo aparezca o no. Los recuadros <b>Evidencia</b> y las fichas son reales y citan su fuente: las guías ACVIM y CURATIVE y los estudios FAT CAT, BLASTT y otros. Las dosis vienen de esas fuentes. Los analgésicos opioides van «según el formulario».</p>',
  colorEco: e => e >= 55 ? '#6f9f4f' : e >= 35 ? '#a89a4a' : '#b8694a',
  mapaAria: 'Mapa de una ciudad ficticia con la clínica, la casa de Lucas, la urgencia 24 horas, la hospitalización, la farmacia y la cardióloga',
  mreg: '<span class="mreg" style="left:4%;top:4%">Ciudad ficticia</span>',
  ecoNombre: 'Uso racional de fármacos',
  leyRojo: 'Camino de Lucas a la urgencia',
  siglas: ['ATE', 'TEA', 'MCH', 'AI', 'SEC', 'ICC', 'NT-proBNP', 'ACVIM', 'CURATIVE', 'FAT CAT', 'BLASTT', 'tPA', 'HBPM', 'HNF', 'AINE', 'TENS', 'ECG'],
  notaMapa: 'El color de la ciudad en el mapa sigue al indicador «Uso racional de fármacos». Si Lucas tiene un trombo, verás en rojo el camino de su casa a la urgencia. Bajo cada decisión verás cuánto subió o bajó cada indicador.',
  pxc: {
    n0: { kind: 'soplo', titulo: 'Un soplo en el control anual', fx: () => 'Animación del caso docente ficticio. Lucas, Sofía y el equipo son inventados.', caps: [
      [0, 'Marzo. Lucas, de 8 años, llega a su control anual. Sofía dice que está perfecto.'],
      [6, 'Al auscultarlo aparecen un soplo y un ritmo de galope que el año pasado no estaban.'],
      [12, 'En muchos gatos, la cardiomiopatía no da signos hasta que aparece un trombo o una insuficiencia cardíaca. Este soplo es una oportunidad.']] },
    mesa: { kind: 'mesa', titulo: 'Reunión clínica del equipo', fx: () => 'Escena del juego: la reunión y sus integrantes son inventados.', notas: ['Urgencia', 'Ecocardiograma', 'Pastillas', 'Costos', 'Un solo plan'], caps: [
      [0, 'El equipo se reúne. Consulta, urgencia, hospitalización, cardiología y dirección comparten la misma sala.'],
      [4, 'Cada uno cuenta lo que ve desde su puesto: gatos con soplo sin estudiar, urgencias a medianoche y familias que no logran dar la pastilla.'],
      [9, 'Ahora el equipo tiene que acordar qué priorizar.']] }
  }
};
