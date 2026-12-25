/* Textos y ajustes de pantalla de VIBRA: Asma felina */
const UI_X = {
  key: 'vibra-asma-prueba-v1',
  lugarIntro: 'casa',
  equipo: 'Formas parte del equipo de una clínica veterinaria, junto a Fernanda Rivas (técnica en enfermería veterinaria), la Dra. Isidora Fuentes (urgencia) y el Dr. David Lagos (médico de turno). Tu paciente es Canela, una gata de 5 años, y su familia: Rodrigo y su hijo Benja, que también tiene asma. Según tu cargo cambian algunas de tus opciones, y en ciertos momentos asumirás otros cargos de la clínica.',
  intro: '<p><b style="background:#5a7a3a;color:#fff;border-radius:6px;padding:1px 8px">Caso docente ficticio</b> Canela, su familia, el equipo y los resultados de cada partida son inventados. En un año vas a tomar hasta 11 decisiones: una crisis de noche en la urgencia, con el manejo inicial ABCDE; la búsqueda de la causa de la tos; el tratamiento de base; el aire de una casa con humo de cigarro, estufa a leña y un niño con asma; el inhalador; la reducción del corticoide y, si Canela recae, la receta de un colega que tienes que revisar. En cada partida el juego sortea la causa de la tos (asma, un parásito pulmonar o una bronquitis con Mycoplasma), si Canela tiene una cardiopatía o una diabetes ocultas, si acepta el inhalador y cómo está el asma de Benja. Los recuadros <b>Evidencia</b> y las fichas son reales y llevan su fuente: el capítulo 22 del libro, el Manual Veterinario MSD, Venema y Patterson 2010, la guía CAPC, la OMS y otras. Las dosis que aparecen son las de esas fuentes.</p>',
  colorEco: e => e >= 55 ? '#6f9f4f' : e >= 35 ? '#a89a4a' : '#b8694a',
  mapaAria: 'Mapa de una ciudad ficticia del sur con la casa de Rodrigo, la urgencia, el laboratorio, la clínica, el consultorio de Benja y la farmacia',
  mreg: '<span class="mreg" style="left:4%;top:4%">Ciudad ficticia del sur</span>',
  ecoNombre: 'Uso racional de fármacos',
  leyRojo: 'Camino a la urgencia en la recaída',
  siglas: ['β2', 'BAL', 'A. abstrusus', 'Mycoplasma', 'CMH', 'ICC', 'Eje HHS', 'MP2,5', 'OMS', 'TENS', 'VO', 'SC', 'IV', 'IM', 'c/12 h', 'FR', 'CC'],
  notaMapa: 'En el mapa, el color de la ciudad sigue al indicador «Uso racional de fármacos». Si Canela recae verás el camino rojo de la casa a la urgencia. Debajo de cada decisión verás cuánto subió o bajó cada indicador.',
  pxc: {
    a0: { kind: 'asma', titulo: 'Una noche de mayo', fx: () => 'Animación del caso docente. Canela, su familia y el equipo son inventados.', caps: [
      [0, 'Mayo. La estufa a leña está prendida y Rodrigo fuma en el living.'],
      [6, 'Canela tose agachada, con el cuello estirado, como si quisiera botar una bola de pelo.'],
      [12, 'Ahora respira con la boca abierta y empuja con la barriga. Rodrigo llama a la urgencia.']] },
    mesa: { kind: 'mesa', titulo: 'Reunión clínica del equipo', fx: () => 'Escena del juego: la reunión y sus integrantes son inventados.', notas: ['Corticoide', 'Rescate', 'Baermann', 'Corazón', 'Humo'], caps: [
      [0, 'El equipo se reúne: urgencia, consulta, laboratorio y dirección en la misma sala.'],
      [4, 'Cada uno cuenta lo que ve: gatos con salbutamol solo, parásitos que nadie buscó, terbutalina sin mirar el corazón, casas llenas de humo.'],
      [9, 'Ahora el equipo tiene que acordar qué priorizar.']] }
  }
};
