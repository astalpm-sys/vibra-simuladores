/* Textos y ajustes de pantalla de VIBRA: VIF y anemia felina */
const UI_X = {
  key: 'vibra-vif-prueba-v1',
  lugarIntro: 'casa',
  equipo: 'Formas parte del equipo de una clínica veterinaria. Trabajas con Paula Reyes (técnica en enfermería veterinaria), el Dr. Andrés Leiva (hospitalización) y la Dra. Francisca Vidal (internista de interconsulta). Tu paciente es Ramón, un gato con VIF rescatado de la calle. Su tutora es Camila, que vive con Diego y con Luna, la gata de Diego. Algunas de tus opciones cambian según tu cargo, y en ciertos momentos asumirás otros cargos de la clínica.',
  intro: '<p><b style="background:#8a5a2b;color:#fff;border-radius:6px;padding:1px 8px">Caso docente</b> Basado en un caso clínico real, con todos los datos que lo identifican cambiados. Ramón, Camila, el equipo y los resultados de cada partida son inventados. Durante un año y medio vas a tomar hasta 15 decisiones. Ramón llega del abandono, mejora y vuelve a caer. Vivirás una noche de anemia grave y una transfusión. Decidirás qué fármacos dar y en qué orden, cómo lograr que vuelva a comer, cuál es la causa y cómo vivir con VIF. En cada partida Ramón es distinto: el juego sortea la causa de su anemia, su grupo sanguíneo, su B12, si tiene FeLV y más. Los recuadros <b>Evidencia</b> y las fichas son reales y citan su fuente: guías AAFP 2020, ABCD, ISFM 2021, el capítulo 32 del libro y otras. Las dosis que aparecen son las de esas fuentes.</p>',
  colorEco: e => e >= 55 ? '#6f9f4f' : e >= 35 ? '#a89a4a' : '#b8694a',
  mapaAria: 'Mapa de una ciudad ficticia con la clínica, el departamento de Camila, el laboratorio, la farmacia, la urgencia 24 horas y la hospitalización',
  mreg: '<span class="mreg" style="left:4%;top:4%">Ciudad ficticia</span>',
  ecoNombre: 'Uso racional de fármacos',
  leyRojo: 'Camino de Ramón a la urgencia',
  siglas: ['VIF', 'FIV', 'FeLV', 'Hto', 'Hb', 'VCM', 'CHr', 'TIBC', 'TSAT', 'A/G', 'ALT', 'AST', 'CC', 'RER', 'B12', 'EII', 'PIF', 'PCR', 'AZT', 'IM', 'SC', 'VO', 'IV', 'AAFP', 'ABCD', 'ISFM', 'TENS'],
  notaMapa: 'En el mapa, el color de la ciudad sigue al indicador «Uso racional de fármacos». Si Ramón recae, verás en rojo el camino de su casa a la urgencia. Debajo de cada decisión verás cuánto subió o bajó cada indicador.',
  pxc: {
    r0: { kind: 'rescate', titulo: 'Ramón, detrás del supermercado', fx: () => 'Animación del caso docente. Ramón, Camila y el equipo son inventados.', caps: [
      [0, 'Abril. Camila ve un gato muy flaco que busca comida entre las cajas.'],
      [6, 'Tiene la cara herida, pus en los ojos y zonas sin pelo. Lleva meses viviendo en la calle.'],
      [12, 'Camila lo envuelve en su chaqueta. Pesa 4 kilos, y debería pesar bastante más.']] },
    mesa: { kind: 'mesa', titulo: 'Reunión clínica del equipo', fx: () => 'Escena del juego: la reunión y sus integrantes son inventados.', notas: ['Muestras', 'Tipificar', 'Donantes', 'Oxidantes', 'Comida'], caps: [
      [0, 'El equipo se reúne: consulta, hospitalización, laboratorio, medicina interna y dirección en la misma sala.'],
      [4, 'Cada uno cuenta lo que ve: fármacos dados antes de las muestras, transfusiones sin tipificar, donantes sin exámenes, gatos que vuelven a comer de golpe.'],
      [9, 'Ahora el equipo tiene que acordar qué priorizar.']] }
  }
};
