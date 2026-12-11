/**
 * CUADERNO EDITORIAL: EXPLICACIONES DE OBRAS Y ARQUITECTOS — ILT_ARQ
 *
 * Inspirado directamente en las series editoriales de @ilt_arq:
 * - "Arquitectura Histórica" (explicaciones de obras fundamentales)
 * - "Arquitectos" (semblanzas, pensamientos y citas clave)
 */

export const ESSAY_FILTERS = [
  { id: 'todos', label: 'Todos los ensayos' },
  { id: 'obras', label: 'Explicaciones de Obras' },
  { id: 'arquitectos', label: 'Arquitectos' },
];

export const ESSAYS = [
  {
    id: 'casa-sobre-el-arroyo',
    series: 'Arquitectura Histórica',
    number: '04',
    type: 'obras',
    title: 'Casa sobre el Arroyo',
    lead: 'Una obra maestra del Movimiento Moderno suspendida sobre el paisaje,, Amancio Williams y Delfina Gálvez Bunge.',
    year: '1943 — 1945',
    location: 'Mar del Plata, Argentina',
    published: 'Noviembre 2026',
    quote:
      '«La casa puente no se impone al territorio: lo atraviesa con un arco de hormigón para dejar que el arroyo y la arboleda sigan respirando debajo.»',
    excerpt:
      'Concebida para el músico Alberto Williams en Mar del Plata, sintetiza racionalismo estructural, sensibilidad acústica y respeto absoluto por la topografía natural.',
    sections: [
      {
        heading: 'La estructura como gesto poético',
        body: 'El edificio resuelve el cruce del arroyo Las Chacras mediante un gran arco curvo de hormigón armado que trabaja en conjunto con las losas y vigas superiores. Toda la planta habitable flota entre las copas de los árboles, logrando una relación inédita con el parque.',
      },
      {
        heading: 'Modulación y luz natural',
        body: 'La ventana corrida perimetral envuelve los 360 grados de la vivienda, disolviendo el límite entre interior y bosque. Los cerramientos interiores en madera laminada curva demuestran una precisión casi artesanal heredada de la ingeniería y la luthería.',
      },
      {
        heading: 'Legado en la arquitectura argentina',
        body: 'Reconocida internacionalmente como uno de los hitos del siglo XX, la Casa del Puente sigue siendo una lección vigente sobre cómo unir técnica rigurosa, silencio formal y pertenencia al sitio.',
      },
    ],
    keyFacts: [
      { label: 'Autores', value: 'Amancio Williams & Delfina Gálvez Bunge' },
      { label: 'Ubicación', value: 'Mar del Plata, Buenos Aires' },
      { label: 'Sistema', value: 'Arco y estructura laminar de hormigón armado' },
    ],
  },
  {
    id: 'zaha-hadid',
    series: 'Arquitectos',
    number: '03',
    type: 'arquitectos',
    title: 'Zaha Hadid',
    lead: 'Una arquitecta adelantada a su tiempo,, Zaha Hadid.',
    year: '1950 — 2016',
    location: 'Bagdad / Londres',
    published: 'Diciembre 2026',
    quote:
      '«Antes de diseñar edificios, estudiaba las formas que los hacían posible.»',
    excerpt:
      'Pionera del deconstructivismo y la arquitectura paramétrica, expandió los límites de la geometría y la fluidez espacial mucho antes de que el software pudiera calcularla.',
    sections: [
      {
        heading: 'De la pintura a la espacialidad',
        body: 'Antes de construir sus grandes obras, Zaha Hadid investigó la fragmentación y el movimiento mediante pinturas y dibujos inspirados en el suprematismo ruso. Cada trazo era un ensayo sobre gravedad, perspectiva y velocidad.',
      },
      {
        heading: 'Fluidez y continuidad estructural',
        body: 'En obras como el Centro Heydar Aliyev o el Museo MAXXI, los pisos se pliegan en muros y los muros en cubiertas, eliminando la rigidez de la caja ortogonal en favor de espacios dinámicos que guían intuitivamente el recorrido.',
      },
    ],
    keyFacts: [
      { label: 'Distinción', value: 'Primera mujer en recibir el Premio Pritzker (2004)' },
      { label: 'Obras clave', value: 'Estación de Bomberos Vitra, MAXXI, Heydar Aliyev Center' },
      { label: 'Eje conceptual', value: 'Geometría fluida y diseño paramétrico' },
    ],
  },
  {
    id: 'frank-lloyd-wright',
    series: 'Arquitectos',
    number: '02',
    type: 'arquitectos',
    title: 'Frank Lloyd Wright',
    lead: 'El mayor arquitecto estadounidense de todos los tiempos,, Frank Lloyd Wright.',
    year: '1867 — 1959',
    location: 'Estados Unidos',
    published: 'Septiembre 2026',
    quote:
      '«Si inviertes en belleza, permanecerá contigo toda la vida.»',
    excerpt:
      'Padre de la arquitectura orgánica, concibió cada edificio como una extensión natural del paisaje, el clima y los materiales propios del lugar.',
    sections: [
      {
        heading: 'Arquitectura Orgánica',
        body: 'Para Wright, una casa no debía estar simplemente posada sobre una colina, sino pertenecer a ella. Sus planos horizontales, aleros profundos y chimeneas centrales redefinieron la vivienda moderna norteamericana desde las Prairie Houses hasta Fallingwater.',
      },
      {
        heading: 'El espacio interior como realidad del edificio',
        body: 'Inspirado en la filosofía oriental, liberó la planta doméstica de compartimentos rígidos, generando transiciones fluidas donde la luz, la piedra y la madera construyen una atmósfera serena y humana.',
      },
    ],
    keyFacts: [
      { label: 'Movimiento', value: 'Arquitectura Orgánica / Prairie School' },
      { label: 'Obras clave', value: 'Fallingwater, Museo Guggenheim NY, Taliesin' },
      { label: 'Eje conceptual', value: 'Integración entre naturaleza, estructura y habitar' },
    ],
  },
  {
    id: 'antoni-gaudi',
    series: 'Arquitectos',
    number: '01',
    type: 'arquitectos',
    title: 'Antoni Gaudí',
    lead: 'El arquitecto de Dios,, Antoni Gaudí.',
    year: '1852 — 1926',
    location: 'Cataluña, España',
    published: 'Agosto 2026',
    quote:
      '«La línea recta pertenece al hombre, la línea curva, a Dios.»',
    excerpt:
      'Maestro absoluto de la geometría reglada y los arcos catenarios, convirtió la observación directa de la naturaleza en una revolución estructural y simbólica.',
    sections: [
      {
        heading: 'Geometría natural y eficiencia estructural',
        body: 'Lejos de ser un capricho ornamental, las curvas de Gaudí responden a leyes físicas precisas. Mediante maquetas funiculares de cadenas y pesos suspendidos, halló la forma exacta en que las cargas trabajan a compresión pura.',
      },
      {
        heading: 'Luz, oficio y totalidad',
        body: 'En la Sagrada Familia y la Casa Batlló, estructura, color, acústica y artesanía operan como un único organismo indivisible donde la luz natural esculpe permanentemente el espacio interior.',
      },
    ],
    keyFacts: [
      { label: 'Movimiento', value: 'Modernismo Catalán' },
      { label: 'Obras clave', value: 'Sagrada Familia, Casa Milà, Casa Batlló, Park Güell' },
      { label: 'Eje conceptual', value: 'Geometría catenaria y biomímesis estructural' },
    ],
  },
  {
    id: 'torre-eiffel',
    series: 'Arquitectura Histórica',
    number: '03',
    type: 'obras',
    title: 'Torre Eiffel',
    lead: 'Ingeniería como Arquitectura,, Torre Eiffel.',
    year: '1887 — 1889',
    location: 'París, Francia',
    published: 'Julio 2026',
    quote:
      '«Cuando la estructura se desnuda de ornamento innecesario y obedece al viento, el cálculo se vuelve forma arquitectónica.»',
    excerpt:
      'Erigida para la Exposición Universal de 1889, inauguró la era moderna demostrando que el hierro pudelado y el rigor estructural podían redefinir el horizonte urbano.',
    sections: [
      {
        heading: 'La curva dictada por el viento',
        body: 'El perfil curvo de los cuatro pilares no es decorativo: responde exactamente al diagrama de momentos flectores producido por la fuerza del viento, permitiendo alcanzar 300 metros de altura con una ligereza inédita.',
      },
      {
        heading: 'Transparencia y modernidad',
        body: 'Su entramado metálico anticipó los valores del siglo XX: prefabricación, repetición modular, honestidad estructural y conquista del espacio vertical.',
      },
    ],
    keyFacts: [
      { label: 'Equipo', value: 'Gustave Eiffel, Maurice Koechlin, Émile Nouguier, Stephen Sauvestre' },
      { label: 'Material', value: 'Hierro pudelado (18.038 piezas)' },
      { label: 'Altura original', value: '300 metros' },
    ],
  },
  {
    id: 'florencia-renacimiento',
    series: 'Arquitectura Histórica',
    number: '02',
    type: 'obras',
    title: 'Florencia — El Renacimiento',
    lead: 'La cuna del Renacimiento,, Florencia.',
    year: 'Siglo XV',
    location: 'Florencia, Italia',
    published: 'Julio 2026',
    quote:
      '«La proporción matemática y la perspectiva devolvieron al ser humano la medida del espacio arquitectónico.»',
    excerpt:
      'Desde la cúpula autoportante de Brunelleschi en Santa María del Fiore hasta las fachadas armónicas de Alberti, Florencia transformó para siempre el oficio del arquitecto.',
    sections: [
      {
        heading: 'Brunelleschi y el nacimiento del arquitecto moderno',
        body: 'Al proyectar la doble cúpula octogonal sin cimbra de madera, Filippo Brunelleschi separó definitivamente el diseño intelectual de la mera ejecución gremial, fundando la figura moderna del arquitecto-proyectista.',
      },
      {
        heading: 'Orden, módulo y ciudad',
        body: 'El uso sistemático de la perspectiva cónica, los arcos de medio punto y la piedra serena construyó una arquitectura clara, legible y profundamente vinculada con la escala cívica de la plaza italiana.',
      },
    ],
    keyFacts: [
      { label: 'Referentes', value: 'Filippo Brunelleschi, Leon Battista Alberti, Michelozzo' },
      { label: 'Hito', value: 'Cúpula de Santa María del Fiore (1420–1436)' },
      { label: 'Eje conceptual', value: 'Proporción, perspectiva y orden clásico' },
    ],
  },
  {
    id: 'coliseo-romano',
    series: 'Arquitectura Histórica',
    number: '01',
    type: 'obras',
    title: 'Coliseo Romano',
    lead: 'La grandeza del Imperio hecha arquitectura,, Coliseo Romano,, Anfiteatro Flavio.',
    year: '71 — 80 d.C.',
    location: 'Roma, Italia',
    published: 'Mayo 2026',
    quote:
      '«Un edificio capaz de movilizar a cincuenta mil espectadores en minutos es, ante todo, una obra maestra de circulación y estructura.»',
    excerpt:
      'El anfiteatro más grande del mundo antiguo, levantado bajo el emperador Vespasiano, condensa el dominio romano del arco, la bóveda y el hormigón.',
    sections: [
      {
        heading: 'Sistema de circulación y vomitorios',
        body: 'Su planta elíptica y red radial de pasillos, escaleras y 80 accesos numerados permitían llenar y evacuar el recinto con una eficiencia que aún hoy se estudia en el diseño de estadios contemporáneos.',
      },
      {
        heading: 'Superposición de órdenes y materialidad',
        body: 'La fachada en travertino organiza los niveles mediante la superposición clásica —dórico/toscano, jónico y corintio—, mientras el núcleo interior combina ladrillo y opus caementicium para aligerar las cargas a medida que asciende.',
      },
    ],
    keyFacts: [
      { label: 'Nombre original', value: 'Anfiteatro Flavio' },
      { label: 'Inicio de obra', value: 'Alrededor del año 71 d.C. (Emperador Vespasiano)' },
      { label: 'Aporte técnico', value: 'Bóvedas radiales, travertino y hormigón romano' },
    ],
  },
];
