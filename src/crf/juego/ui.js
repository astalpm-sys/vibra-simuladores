/* Textos y ajustes de pantalla de VIBRA: Complejo respiratorio felino */
const UI_X = {
  key: 'vibra-crf-prueba-v1',
  lugarIntro: 'casa',
  equipo: 'Formas parte del equipo de una clínica veterinaria, junto a Javiera Pino (técnica en enfermería veterinaria), la Dra. Antonia Muñoz (la colega que vio a Tito y a Greta y dejó la receta) y el Dr. Tomás Henríquez (urgencia). Tus pacientes son cuatro gatos de una misma casa: Tito, Greta, Nube y Pimienta, y su tutora, Valentina. Según tu cargo cambian algunas de tus opciones, y en ciertos momentos asumirás otros cargos de la clínica.',
  intro: '<p><b style="background:#3f7a9a;color:#fff;border-radius:6px;padding:1px 8px">Caso docente</b> Basado en dos consultas clínicas reales de una misma casa, con todos los datos que las identifican cambiados: los gatos, Valentina, el equipo y los resultados de cada partida son inventados. En un año vas a tomar hasta 13 decisiones: un gato de la calle que entra por la ventana, cuatro gatos que estornudan, una receta de una colega que tienes que revisar, una casa que hay que limpiar con lo que sirve, el agente que los enfermó y los meses siguientes, con portadores y recaídas. En cada partida los gatos son distintos: el juego sortea el agente, si alguno tiene un retrovirus, cómo están los riñones de Tito y más. Los recuadros <b>Evidencia</b> y las fichas son reales y llevan su fuente: guías ISCAID 2017, guías ABCD, las fichas de los productos, el capítulo 22 del libro y otras. Las dosis que aparecen son las de esas fuentes.</p>',
  colorEco: e => e >= 55 ? '#6f9f4f' : e >= 35 ? '#a89a4a' : '#b8694a',
  mapaAria: 'Mapa de una ciudad ficticia con la casa de Valentina, la clínica, el laboratorio, la farmacia, la urgencia 24 horas y la casa nueva',
  mreg: '<span class="mreg" style="left:4%;top:4%">Ciudad ficticia</span>',
  ecoNombre: 'Uso racional de fármacos',
  leyRojo: 'Camino a la urgencia en la recaída',
  siglas: ['CRF', 'FHV-1', 'FCV', 'VS-FCV', 'C. felis', 'Mycoplasma', 'ISCAID', 'ABCD', 'AAFP', 'IRIS', 'AINE', 'ERC', 'SDMA', 'UPC', 'PA', 'VIF', 'ViLeF', 'FeLV', 'PCR', 'TRC', 'CC', 'VO', 'SC', 'IV', 'c/12 h', 'TENS', 'ppm'],
  notaMapa: 'En el mapa, el color de la ciudad sigue al indicador «Uso racional de fármacos». Si un gato recae verás el camino rojo de la casa a la urgencia. Debajo de cada decisión verás cuánto subió o bajó cada indicador.',
  pxc: {
    b0: { kind: 'brote', titulo: 'El gato de afuera', fx: () => 'Animación del caso docente. Los gatos, Valentina y el equipo son inventados.', caps: [
      [0, 'Diciembre. Una noche, un gato de la calle entra por la ventana del baño.'],
      [6, 'Come del plato de Nube y se va. A los pocos días, Nube estornuda.'],
      [12, 'Después estornudan Tito y Greta. Valentina llama a la clínica.']] },
    mesa: { kind: 'mesa', titulo: 'Reunión clínica del equipo', fx: () => 'Escena del juego: la reunión y sus integrantes son inventados.', notas: ['Antibiótico', 'AINE', 'PCR', 'Limpieza', 'Portadores'], caps: [
      [0, 'El equipo se reúne: consulta, urgencia, laboratorio y dirección en la misma sala.'],
      [4, 'Cada uno cuenta lo que ve: antibióticos para todo, AINE en gatos mayores deshidratados, un PCR de un solo gato, casas que no saben cómo limpiar.'],
      [9, 'Ahora el equipo tiene que acordar qué priorizar.']] }
  }
};
