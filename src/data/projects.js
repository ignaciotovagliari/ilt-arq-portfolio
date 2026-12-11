/**
 * ARCHIVO DE PROYECTOS — ILT_ARQ (Ignacio Tovagliari)
 *
 * Cómo actualizar con tus propias imágenes:
 * 1. Colocá tus renders, fotos o láminas dentro de la carpeta `public/images/`
 * 2. Reemplazá la ruta en `image` (por ejemplo: "/images/mi-proyecto.jpg")
 * 3. Podés agregar más imágenes en `gallery` para que aparezcan en la vista de detalle.
 */

export const ARCHIVE_CATEGORIES = [
  { id: 'todos', label: 'Todos' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'remodelaciones', label: 'Remodelaciones' },
  { id: 'renders', label: 'Renders' },
  { id: 'exploraciones', label: 'Exploraciones' },
];

export const PROJECTS = [
  {
    id: 'centro-cultural-libertador',
    code: 'ILT-01',
    title: 'Centro Cultural Libertador',
    subtitle: '1° Premio — Olimpiadas de la Construcción INET 2024',
    category: 'proyectos',
    categoryLabel: 'Proyectos',
    year: '2024',
    location: 'Argentina',
    program: 'Equipamiento Cultural, Educativo y Urbano',
    scale: 'Escala Urbana / Equipamiento',
    collaborators: ['@vasu.arquitectura'],
    institution: 'Olimpiadas de la Construcción INET 2024',
    featured: true,
    image: '/images/centro-cultural.jpg',
    gallery: [
      {
        src: '/images/centro-cultural.jpg',
        caption: 'Perspectiva peatonal de acceso y explanada pública.',
      },
    ],
    summary:
      'Proyecto ganador de las Olimpiadas de la Construcción INET 2024. Propone un polo cultural, educativo y paisajístico articulado a través de una plaza pública permeable que cose el tejido urbano.',
    memoria: [
      'El Centro Cultural Libertador nace como una pieza cívica abierta que busca activar la vida comunitaria mediante la continuidad entre el espacio público exterior y los recintos culturales interiores.',
      'La materialidad combina hormigón visto de encofrado limpio con filtros verticales de madera que tamizan el asoleamiento, generando galerías de transición y recorridos fluidos entre aulas, salas de exposición y auditorio.',
      'El planteo paisajístico integra vegetación nativa y planos de sombra que consolidan un punto de encuentro cotidiano para el barrio.',
    ],
    concepts: ['Espacio Público', 'Hormigón Visto', 'Equipamiento Cívico', '1° Premio INET'],
  },
  {
    id: 'jardin-infantes-barracas',
    code: 'ILT-02',
    title: 'Jardín de Infantes, Barracas',
    subtitle: 'Pabellón educativo de ladrillo y vidrio en torno al patio',
    category: 'proyectos',
    categoryLabel: 'Proyectos',
    year: '2026',
    location: 'Barracas, CABA',
    program: 'Educativo — Nivel Inicial',
    scale: 'Escala Barrial',
    collaborators: ['@jcu_arq'],
    institution: 'Arquitectura 1 — FADU UBA (@a1.explora.fadu.uba)',
    featured: true,
    image: '/images/jardin-barracas.jpg',
    gallery: [
      {
        src: '/images/jardin-barracas.jpg',
        caption: 'Relación entre aulas vidriadas, envolvente de ladrillo y patio arbolado.',
      },
    ],
    summary:
      'Propuesta de jardín de infantes en el barrio de Barracas estructurada a partir de pabellones cálidos de ladrillo visto y amplias expansiones hacia patios de juego protegidos.',
    memoria: [
      'El proyecto aborda la escala infantil a partir de la claridad estructural, la calidez matérica del ladrillo y la entrada controlada de luz natural en cada sala.',
      'Los volúmenes se organizan en torno a un corazón verde central que funciona como extensión pedagógica al aire libre, garantizando ventilación cruzada y visuales serenas desde los interiores.',
      'La documentación técnica articula cortes, vistas y detalles constructivos que enfatizan la lectura honesta de la estructura y la cubierta.',
    ],
    concepts: ['Arquitectura Escolar', 'Ladrillo Visto', 'Patio Pedagógico', 'FADU UBA'],
  },
  {
    id: 'vivienda-interes-social-a1',
    code: 'ILT-03',
    title: 'Vivienda Unifamiliar de Interés Social',
    subtitle: 'Basamento de ladrillo y volumen superior tamizado',
    category: 'proyectos',
    categoryLabel: 'Proyectos',
    year: '2026',
    location: 'CABA, Argentina',
    program: 'Vivienda Unifamiliar',
    scale: 'Escala Doméstica',
    collaborators: [],
    institution: 'Arquitectura 1 — FADU UBA',
    featured: true,
    image: '/images/vivienda-social.jpg',
    gallery: [
      {
        src: '/images/vivienda-social.jpg',
        caption: 'Fachada diurna: zócalo murario de ladrillo y parasoles verticales blancos.',
      },
    ],
    summary:
      'Exploración tipológica de vivienda de interés social que equilibra privacidad urbana, economía constructiva y control climático pasivo mediante un basamento murario y piel de parasoles verticales.',
    memoria: [
      'La vivienda se resuelve en dos registros claramente diferenciados: un basamento sólido en ladrillo visto que dialoga con la vereda y resguarda la intimidad, y un cuerpo superior liviano protegido por lamas verticales blancas.',
      'Esta doble envolvente permite regular la incidencia solar directa y construir espacios intermedios ventilados que amplían el habitar cotidiano sin resignar racionalidad constructiva.',
    ],
    concepts: ['Vivienda Social', 'Control Solar', 'Ladrillo + Parasoles', 'FADU UBA'],
  },
  {
    id: 'proyecto-nexo',
    code: 'ILT-04',
    title: 'Proyecto "NEXO"',
    subtitle: 'Mención Honorífica — Concurso Etapa Facultad',
    category: 'proyectos',
    categoryLabel: 'Proyectos',
    year: '2026',
    location: 'Buenos Aires, Argentina',
    program: 'Intervención Urbana y Espacio Público',
    scale: 'Escala Urbana',
    collaborators: ['@jcu_arq'],
    institution: 'Concurso A1 — FADU UBA (@a1.explora.fadu.uba)',
    featured: false,
    image: '/images/nexo-axonometria.jpg',
    gallery: [
      {
        src: '/images/nexo-axonometria.jpg',
        caption: 'Axonometría isométrica: estructura de pérgola urbana sobre plaza adoquinada.',
      },
    ],
    summary:
      'Intervención urbana distinguida con Mención Honorífica en etapa facultad. Una pérgola modular y plaza adoquinada que articulan recorridos peatonales y zonas de permanencia.',
    memoria: [
      'NEXO opera como una infraestructura ligera capaz de dar sombra, cobijo y jerarquía a un vacío urbano preexistente sin obstruir las circulaciones.',
      'El sistema constructivo se apoya en una grilla ortogonal clara que ordena el solado de adoquines, el equipamiento urbano y la vegetación, representada mediante axonometrías analíticas y visualizaciones peatonales.',
    ],
    concepts: ['Concurso', 'Mención Honorífica', 'Axonometría', 'Espacio Urbano'],
  },
  {
    id: 'edificio-navarro-3430',
    code: 'ILT-05',
    title: 'Edificio Residencial Navarro 3430',
    subtitle: 'Vivienda colectiva en hormigón visto y madera',
    category: 'proyectos',
    categoryLabel: 'Proyectos',
    year: '2025',
    location: 'Villa Devoto, CABA',
    program: 'Vivienda Colectiva en Altura',
    scale: 'Escala Media',
    collaborators: ['@jcu_arq'],
    institution: 'Estudio Independiente',
    featured: false,
    image: '/images/edificio-navarro.jpg',
    gallery: [
      {
        src: '/images/edificio-navarro.jpg',
        caption: 'Fachada principal: losas de hormigón a la vista y tamices verticales de madera.',
      },
    ],
    summary:
      'Edificio de vivienda multifamiliar entre medianeras que jerarquiza los balcones aterrazados mediante hormigón visto y parasoles verticales de madera natural.',
    memoria: [
      'Ubicado sobre la calle Navarro 3430 en CABA, el proyecto propone una fachada profunda donde las expansiones exteriores actúan como verdaderos ambientes semicubiertos.',
      'La combinación de hormigón crudo y listones verticales de madera aporta ritmo, calidez doméstica y protección frente al asoleamiento del oeste.',
    ],
    concepts: ['Vivienda Colectiva', 'Hormigón + Madera', 'CABA', 'Fachada Profunda'],
  },
  {
    id: 'edificio-calderon-remodelacion',
    code: 'ILT-06',
    title: 'Departamento Edificio "Calderón"',
    subtitle: 'Remodelación interior e integración de estar-comedor',
    category: 'remodelaciones',
    categoryLabel: 'Remodelaciones',
    year: '2025',
    location: 'CABA, Argentina',
    program: 'Remodelación Residencial e Interiorismo',
    scale: 'Escala Interior',
    collaborators: [],
    institution: 'By @ilt_arq ~ @nachootova',
    featured: false,
    image: '/images/interior-fader.jpg',
    gallery: [
      {
        src: '/images/interior-fader.jpg',
        caption: 'Vista del estar-comedor: paleta neutra, madera natural y luz rasante.',
      },
    ],
    summary:
      'Intervención de reforma interior en departamento urbano. Se reconfiguró la zona social priorizando la amplitud visual, una paleta neutra atemporal y la entrada de luz natural.',
    memoria: [
      'La remodelación del departamento en Edificio Calderón parte de depurar tabiquerías secundarias para unificar el estar y el comedor en un espacio continuo y sereno.',
      'Se optó por materiales nobles de bajo mantenimiento —pisos de madera clara, revoques mates en tonos piedra y carpinterías esbeltas— que potencian la luminosidad y el confort diario.',
    ],
    concepts: ['Remodelación', 'Interiorismo', 'Paleta Neutra', 'Luz Natural'],
  },
  {
    id: 'render-proyecto-fader',
    code: 'ILT-07',
    title: 'Proyecto FADER — Exterior',
    subtitle: 'Visualización arquitectónica de fachada y entorno urbano',
    category: 'renders',
    categoryLabel: 'Renders',
    year: '2026',
    location: 'Buenos Aires, Argentina',
    program: 'Visualización 3D / Render Exterior',
    scale: 'Escala Media',
    collaborators: [],
    institution: 'Archivo de Renders — ILT_ARQ',
    featured: false,
    image: '/images/edificio-fader.jpg',
    gallery: [
      {
        src: '/images/edificio-fader.jpg',
        caption: 'Estudio atmosférico peatonal: hormigón oscuro, reflejos y movimiento urbano.',
      },
    ],
    summary:
      'Serie de visualización arquitectónica exterior enfocada en la atmósfera peatonal: edificio residencial de tres niveles en hormigón oscuro, iluminación difusa y escala humana en movimiento.',
    memoria: [
      'El ejercicio de renderizado exterior del Proyecto FADER explora una iluminación natural contenida, priorizando la textura del hormigón oscuro, los reflejos sutiles en el vidrio y la relación con la vereda arbolada.',
      'La incorporación de figuras humanas con leve desenfoque de movimiento aporta realismo fotográfico sin distraer la lectura geométrica de la fachada.',
    ],
    concepts: ['Visualización 3D', 'Atmósfera Urbana', 'Hormigón Oscuro', 'Postproducción'],
  },
  {
    id: 'render-interior-fader',
    code: 'ILT-08',
    title: 'Proyecto FADER — Interior',
    subtitle: 'Estudio de iluminación natural y materialidad doméstica',
    category: 'renders',
    categoryLabel: 'Renders',
    year: '2026',
    location: 'Buenos Aires, Argentina',
    program: 'Visualización 3D / Render Interior',
    scale: 'Escala Interior',
    collaborators: [],
    institution: 'Archivo de Renders — ILT_ARQ',
    featured: false,
    image: '/images/interior-fader.jpg',
    gallery: [
      {
        src: '/images/interior-fader.jpg',
        caption: 'Incidencia solar matutina sobre planos neutros y mobiliario de líneas puras.',
      },
    ],
    summary:
      'Visualización de interior residencial centrada en el comportamiento de la luz natural de la mañana, las sombras proyectadas y el equilibrio entre madera, lino y revoque mate.',
    memoria: [
      'Este render interior complementa la serie FADER investigando la calidad espacial de los ambientes principales desde la fotografía de arquitectura editorial.',
      'El encuadre frontal y la composición equilibrada refuerzan la calma espacial y la lectura táctil de cada superficie.',
    ],
    concepts: ['Render Interior', 'Luz Natural', 'Fotografía Editorial', 'Materialidad'],
  },
  {
    id: 'curvas-conicas-srg',
    code: 'ILT-09',
    title: 'Exploración Morfológica: Curvas Cónicas',
    subtitle: 'Estudio geométrico y pabellón paramétrico',
    category: 'exploraciones',
    categoryLabel: 'Exploraciones',
    year: '2026',
    location: 'FADU UBA, Buenos Aires',
    program: 'Investigación Morfológica / Geometría',
    scale: 'Objeto / Pabellón',
    collaborators: [],
    institution: 'SRG — Cátedra Misuraca (@catedramisuraca)',
    featured: true,
    image: '/images/curvas-conicas.jpg',
    gallery: [
      {
        src: '/images/curvas-conicas.jpg',
        caption: 'CONCEPTO — Generación espacial a partir de secciones cónicas continuas.',
      },
    ],
    summary:
      'Investigación morfológica desarrollada en Sistemas de Representación Geométrica (FADU). Traduce la matemática de las curvas cónicas en un pabellón escultórico de superficies continuas.',
    memoria: [
      'A partir del estudio riguroso de parábolas, elipses e hipérbolas, esta exploración analiza cómo una ley geométrica pura puede convertirse en estructura y cobijo.',
      'El trabajo en maqueta monocroma y modelo digital permite verificar las tensiones espaciales, el paso de la luz rasante sobre la curvatura y la continuidad entre cubierta y apoyo.',
    ],
    concepts: ['Curvas Cónicas', 'Morfología', 'SRG FADU', 'Cátedra Misuraca'],
  },
];
