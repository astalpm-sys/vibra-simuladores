/* Textos y ajustes de pantalla de VIBRA: Tromboembolismo felino */
const UI_X = {
  key: 'vibra-ate-prueba-v1',
  lugarIntro: 'consulta',
  equipo: 'Formas parte del equipo de una clínica veterinaria, junto a Pamela Leiva (técnica en enfermería veterinaria) y la Dra. Valentina Paredes (cardióloga de interconsulta). Tu paciente es Lucas, un gato de 8 años, y su familia: Sofía y su hijo Tomás. Según tu cargo cambian algunas de tus opciones, y en ciertos momentos asumirás otros cargos de la clínica.',
  intro: '<p><b style="background:#6a4fa0;color:#fff;border-radius:6px;padding:1px 8px">Caso docente ficticio</b> Lucas, su familia y el equipo son inventados. En un año y medio vas a tomar entre 9 y 16 decisiones: un soplo nuevo en un control, cómo estudiar su corazón, si prevenir un trombo y con qué, cómo enseñar a la familia y, si el trombo llega, una noche de urgencia, una hospitalización y la vuelta a casa. El tromboembolismo aparece o no según lo que decidas. Los recuadros <b>Evidencia</b> y las fichas son reales y llevan su fuente: guías ACVIM y CURATIVE, y los estudios FAT CAT, BLASTT y otros. Las dosis que aparecen son las de esas fuentes; los analgésicos opioides van «según el formulario».</p>',
  colorEco: e => e >= 55 ? '#6f9f4f' : e >= 35 ? '#a89a4a' : '#b8694a',
  mapaAria: 'Mapa de una ciudad ficticia con la clínica, la casa de Lucas, la urgencia 24 horas, la hospitalización, la farmacia y la cardióloga',
  mreg: '<span class="mreg" style="left:4%;top:4%">Ciudad ficticia</span>',
  ecoNombre: 'Uso racional de fármacos',
  leyRojo: 'Camino de Lucas a la urgencia',
  siglas: ['ATE', 'TEA', 'MCH', 'AI', 'SEC', 'ICC', 'NT-proBNP', 'ACVIM', 'CURATIVE', 'FAT CAT', 'BLASTT', 'tPA', 'HBPM', 'HNF', 'AINE', 'TENS', 'ECG'],
  notaMapa: 'En el mapa, el color de la ciudad sigue al indicador «Uso racional de fármacos». Si Lucas tiene un trombo verás el camino rojo de su casa a la urgencia. Debajo de cada decisión verás cuánto subió o bajó cada indicador.',
  pxc: {
    n0: { kind: 'soplo', titulo: 'Un soplo en el control anual', fx: () => 'Animación del caso docente ficticio. Lucas, Sofía y el equipo son inventados.', caps: [
      [0, 'Marzo. Lucas, 8 años, llega a su control anual. Sofía dice que está perfecto.'],
      [6, 'Al auscultarlo aparece un soplo y un ritmo de galope que el año pasado no estaban.'],
      [12, 'En muchos gatos la cardiomiopatía no da signos hasta que aparece un trombo o la insuficiencia cardíaca. Este soplo es una oportunidad.']] },
    mesa: { kind: 'mesa', titulo: 'Reunión clínica del equipo', fx: () => 'Escena del juego: la reunión y sus integrantes son inventados.', notas: ['Urgencia', 'Ecocardiograma', 'Pastillas', 'Costos', 'Un solo plan'], caps: [
      [0, 'El equipo se reúne: consulta, urgencia, hospitalización, cardiología y dirección en la misma sala.'],
      [4, 'Cada uno cuenta lo que ve desde su lugar: gatos con soplo sin estudiar, urgencias a medianoche, familias que no logran dar la pastilla.'],
      [9, 'Ahora el equipo tiene que acordar qué priorizar.']] }
  }
};
