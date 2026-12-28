/* Textos y ajustes de pantalla de VIBRA: Asma felina */
const UI_X = {
  key: 'vibra-asma-prueba-v1',
  lugarIntro: 'casa',
  equipo: 'Trabajas en una clínica veterinaria junto a Fernanda Rivas (técnica en enfermería veterinaria), la Dra. Isidora Fuentes (urgencia) y el Dr. David Lagos (médico de turno). Tu paciente es Canela, una gata de 5 años. Su familia son Rodrigo y su hijo Benja, que también tiene asma. Tu cargo cambia algunas de tus opciones. En ciertos momentos asumirás otros cargos de la clínica.',
  intro: '<p><b style="background:#5a7a3a;color:#fff;border-radius:6px;padding:1px 8px">Caso docente ficticio</b> Canela, su familia, el equipo y los resultados de cada partida son inventados. Durante un año tomarás hasta 11 decisiones. Empiezas con una crisis de noche en la urgencia, donde aplicas el manejo inicial ABCDE. Luego buscas la causa de la tos y eliges el tratamiento de base. También decides qué hacer con el aire de una casa con humo de cigarro, estufa a leña y un niño con asma. Después enseñas el inhalador y reduces el corticoide. Si Canela recae, revisas la receta de un colega. En cada partida, el juego sortea la causa de la tos: asma, un parásito pulmonar o una bronquitis con Mycoplasma. También sortea si Canela tiene una cardiopatía o una diabetes ocultas, si acepta el inhalador y cómo está el asma de Benja. Los recuadros <b>Evidencia</b> y las fichas son reales y llevan su fuente: el capítulo 22 del libro, el Manual Veterinario MSD, Venema y Patterson 2010, la guía CAPC, la OMS y otras. Las dosis que aparecen son las de esas fuentes.</p>',
  colorEco: e => e >= 55 ? '#6f9f4f' : e >= 35 ? '#a89a4a' : '#b8694a',
  mapaAria: 'Mapa de una ciudad ficticia del sur con la casa de Rodrigo, la urgencia, el laboratorio, la clínica, el consultorio de Benja y la farmacia',
  mreg: '<span class="mreg" style="left:4%;top:4%">Ciudad ficticia del sur</span>',
  ecoNombre: 'Uso racional de fármacos',
  leyRojo: 'Camino a la urgencia en la recaída',
  siglas: ['β2', 'BAL', 'A. abstrusus', 'Mycoplasma', 'CMH', 'ICC', 'Eje HHS', 'MP2,5', 'OMS', 'TENS', 'VO', 'SC', 'IV', 'IM', 'c/12 h', 'FR', 'CC'],
  notaMapa: 'El color de la ciudad en el mapa sigue al indicador «Uso racional de fármacos». Si Canela recae, verás un camino rojo de la casa a la urgencia. Bajo cada decisión verás cuánto subió o bajó cada indicador.',
  pxc: {
    a0: { kind: 'asma', titulo: 'Una noche de mayo', fx: () => 'Animación del caso docente. Canela, su familia y el equipo son inventados.', caps: [
      [0, 'Mayo. La estufa a leña está prendida y Rodrigo fuma en el living.'],
      [6, 'Canela tose agachada y con el cuello estirado, como si quisiera botar una bola de pelo.'],
      [12, 'Ahora respira con la boca abierta y empuja con la barriga. Rodrigo llama a la urgencia.']] },
    mesa: { kind: 'mesa', titulo: 'Reunión clínica del equipo', fx: () => 'Escena del juego: la reunión y sus integrantes son inventados.', notas: ['Corticoide', 'Rescate', 'Baermann', 'Corazón', 'Humo'], caps: [
      [0, 'El equipo se reúne: urgencia, consulta, laboratorio y dirección en la misma sala.'],
      [4, 'Cada uno cuenta lo que ve: gatos tratados solo con salbutamol, parásitos que nadie buscó, terbutalina sin revisar el corazón y casas llenas de humo.'],
      [9, 'Ahora el equipo debe acordar qué va primero.']] }
  }
};
