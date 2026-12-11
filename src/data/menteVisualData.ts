import type {
  DifferenceSceneSpec,
  HiddenImageChallenge,
  ImageConceptRound,
  IntruderRound,
  VisualMemoryPair,
  VisualModalityId,
  VisualSequenceRound,
} from '../types/menteVisual.ts';

export const VISUAL_MODALITIES_META: {
  id: VisualModalityId;
  title: string;
  shortLabel: string;
  description: string;
}[] = [
  {
    id: 'hidden',
    title: '1. ¿Qué esconde la imagen?',
    shortLabel: 'Imagen oculta',
    description: 'Descubre imágenes pixeladas, borrosas o con zoom extremo usando las menos pistas posibles.',
  },
  {
    id: 'differences',
    title: '2. Encuentra las diferencias',
    shortLabel: 'Diferencias',
    description: 'Inspecciona dos escenas paralelas de laboratorio, oficina o fábrica y señala qué cambió.',
  },
  {
    id: 'match',
    title: '3. Une imagen con concepto',
    shortLabel: 'Conecta imagen',
    description: 'Arrastra cada fotografía o ilustración hasta su concepto científico o empresarial.',
  },
  {
    id: 'intruder',
    title: '4. La imagen intrusa',
    shortLabel: 'Imagen intrusa',
    description: 'Analiza el grupo visual y descubre cuál elemento no pertenece a la misma categoría.',
  },
  {
    id: 'sequence',
    title: '5. Ordena la secuencia visual',
    shortLabel: 'Secuencia visual',
    description: 'Organiza visualmente las etapas de un proceso científico, creativo o empresarial.',
  },
  {
    id: 'memory',
    title: '6. Memoria visual',
    shortLabel: 'Memoria visual',
    description: 'Voltea tarjetas ilustradas para emparejar imágenes iguales o relacionar imagen y concepto.',
  },
];

export const HIDDEN_IMAGE_CHALLENGES: HiddenImageChallenge[] = [
  // NIVEL 1 - OBSERVADOR
  {
    id: 'hid-1a',
    level: 1,
    category: 'Herramienta científica',
    revealMode: 'pixel',
    asset: {
      kind: 'photo',
      src: '/src/assets/images/visual_microscope_lab_1796845655625.jpg',
      alt: 'Microscopio óptico de laboratorio con platina iluminada',
    },
    targetName: 'Microscopio óptico de laboratorio',
    clues: [
      'Pista 1: Permite observar estructuras invisibles al ojo humano, como células o microorganismos.',
      'Pista 2: Cuenta con perillas de enfoque de latón, lentes objetivos y una platina iluminada.',
      'Pista 3: Junto al equipo hay una caja de Petri con muestra biológica sobre la mesa.',
    ],
    options: [
      'Microscopio óptico de laboratorio',
      'Telescopio astronómico de observatorio',
      'Impresora 3D de filamento',
      'Balanza analítica digital',
    ],
    explanation:
      'El microscopio óptico amplió la frontera de la biología y la medicina permitiendo observar células, bacterias y tejidos.',
  },
  {
    id: 'hid-1b',
    level: 1,
    category: 'Sostenibilidad y energía',
    revealMode: 'blur',
    asset: {
      kind: 'photo',
      src: '/src/assets/images/visual_solar_turbine_1796845656996.jpg',
      alt: 'Arreglo de paneles solares junto a un aerogenerador eólico',
    },
    targetName: 'Planta híbrida solar y eólica',
    clues: [
      'Pista 1: Transforma fenómenos naturales del clima en electricidad limpia sin combustión.',
      'Pista 2: Combina superficies azules fotovoltaicas en tierra con una torre de aspas altas.',
      'Pista 3: Es un sistema clave de transición energética sostenible en empresas y ciudades.',
    ],
    options: [
      'Planta híbrida solar y eólica',
      'Refinería petroquímica tradicional',
      'Centro de datos subterráneo',
      'Invernadero hidropónico nocturno',
    ],
    explanation:
      'Combinar energía solar y eólica reduce emisiones de carbono y aporta resiliencia energética a proyectos sostenibles.',
  },

  // NIVEL 2 - EXPLORADOR
  {
    id: 'hid-2a',
    level: 2,
    category: 'Tecnología autónoma',
    revealMode: 'blur',
    asset: {
      kind: 'photo',
      src: '/src/assets/images/visual_drone_robotics_1796845656702.jpg',
      alt: 'Dron autónomo equipado con sensores ópticos en estudio tecnológico',
    },
    targetName: 'Dron autónomo con sensores ópticos',
    clues: [
      'Pista 1: Vehículo aéreo no tripulado usado en agricultura de precisión, logística e inspección.',
      'Pista 2: Integra cuatro rotores de fibra de carbono y cámara estabilizada inferior.',
    ],
    options: [
      'Dron autónomo con sensores ópticos',
      'Brazo soldador automotriz fijo',
      'Satélite geoestacionario orbital',
      'Escáner médico de resonancia',
    ],
    explanation:
      'Los drones con sensores ópticos capturan datos geoespaciales en tiempo real para optimizar cultivos, inventarios e inspecciones.',
  },
  {
    id: 'hid-2b',
    level: 2,
    category: 'Historia de la investigación',
    revealMode: 'zoom',
    asset: {
      kind: 'photo',
      src: '/src/assets/images/visual_historic_science_1796845658176.jpg',
      alt: 'Escritorio científico histórico con balanza de platillos, matraces y diario experimental',
    },
    targetName: 'Mesa histórica de química y medición experimental',
    clues: [
      'Pista 1: Reúne instrumentos clásicos para medir masa exacta y registrar observaciones escritas.',
      'Pista 2: Destacan una balanza de dos platillos en latón, matraces de vidrio y lupa de mano.',
    ],
    options: [
      'Mesa histórica de química y medición experimental',
      'Cabina moderna de audio digital',
      'Imprenta automática de periódicos',
      'Estación meteorológica polar',
    ],
    explanation:
      'La medición cuantitativa con balanzas de precisión y cuadernos de laboratorio consolidó la química moderna y la reproducibilidad.',
  },

  // NIVEL 3 - EXPERTO VISUAL
  {
    id: 'hid-3a',
    level: 3,
    category: 'Microelectrónica y cómputo',
    revealMode: 'zoom',
    asset: {
      kind: 'photo',
      src: '/src/assets/images/visual_circuit_microchip_1796845658563.jpg',
      alt: 'Vista macro de microprocesador de silicio y pistas doradas sobre placa de circuito',
    },
    targetName: 'Microprocesador de silicio y pistas conductoras',
    clues: [
      'Pista única: Circuito integrado central rodeado de finas rutas doradas que ejecutan millones de instrucciones por segundo.',
    ],
    options: [
      'Microprocesador de silicio y pistas conductoras',
      'Célula fotovoltaica de silicio policristalino',
      'Tejido muscular observado en tinción',
      'Plano arquitectónico de puente colgante',
    ],
    explanation:
      'Los microprocesadores integran miles de millones de transistores en obleas de silicio, base de la computación y la IA moderna.',
  },
  {
    id: 'hid-3b',
    level: 3,
    category: 'Gestión empresarial e innovación',
    revealMode: 'pixel',
    asset: {
      kind: 'photo',
      src: '/src/assets/images/visual_startup_analytics_1796845656891.jpg',
      alt: 'Espacio de trabajo empresarial con tableta de analítica de crecimiento y maqueta prototipo',
    },
    targetName: 'Centro de analítica de crecimiento y prototipado',
    clues: [
      'Pista única: Combina tablero digital de métricas ascendentes, maqueta física de producto y notas de lluvia de ideas.',
    ],
    options: [
      'Centro de analítica de crecimiento y prototipado',
      'Laboratorio de microbiología clínica',
      'Taller de reparación de motores diésel',
      'Estudio de grabación cinematográfica',
    ],
    explanation:
      'Las organizaciones innovadoras unen prototipado rápido con métricas reales de mercado para validar ideas antes de escalar.',
  },
];

export const DIFFERENCE_SCENES: DifferenceSceneSpec[] = [
  {
    id: 'diff-1',
    level: 1,
    sceneKey: 'lab-1',
    title: 'Laboratorio Escolar de Ciencias',
    subtitle: 'Encuentra las 3 diferencias visuales entre el laboratorio original (izquierda) y el modificado (derecha).',
    spots: [
      {
        id: 'lab-spot-flask',
        label: 'Matraz con reactivo azul cambiado a verde',
        x: 112,
        y: 168,
        radius: 34,
        explanation: '¡Ojo clínico! El reactivo del matraz pasó de azul cian a verde esmeralda.',
      },
      {
        id: 'lab-spot-clock',
        label: 'Reloj de laboratorio adelantado 3 horas',
        x: 386,
        y: 66,
        radius: 32,
        explanation: '¡Detectado! Las manecillas del reloj de pared marcan una hora distinta.',
      },
      {
        id: 'lab-spot-scope',
        label: 'Falta la placa de muestra iluminada en el microscopio',
        x: 266,
        y: 166,
        radius: 36,
        explanation: '¡Exacto! En la escena derecha desapareció el portaobjetos iluminado del microscopio.',
      },
    ],
  },
  {
    id: 'diff-2',
    level: 2,
    sceneKey: 'office-2',
    title: 'Oficina de Innovación y Estrategia',
    subtitle: 'Localiza las 4 diferencias entre la sala original y la sala modificada de la startup.',
    spots: [
      {
        id: 'off-spot-chart',
        label: 'Tendencia de gráfica invertida a la baja en monitor',
        x: 158,
        y: 120,
        radius: 42,
        explanation: '¡Bien visto! La tercera barra del tablero cayó y la flecha de crecimiento apunta hacia abajo.',
      },
      {
        id: 'off-spot-sticky',
        label: 'Falta una nota adhesiva amarilla en el tablero Kanban',
        x: 362,
        y: 86,
        radius: 32,
        explanation: '¡Correcto! Se retiró una tarjeta crítica de la columna En Progreso.',
      },
      {
        id: 'off-spot-mug',
        label: 'Taza de café cambiada de lugar con portátil cerrado',
        x: 294,
        y: 204,
        radius: 32,
        explanation: '¡Detectada! Desapareció la taza naranja junto al prototipo.',
      },
      {
        id: 'off-spot-lamp',
        label: 'Luz superior de escritorio apagada en la escena derecha',
        x: 72,
        y: 66,
        radius: 32,
        explanation: '¡Excelente observación! El foco de la lámpara superior perdió su haz luminoso.',
      },
    ],
  },
  {
    id: 'diff-3',
    level: 3,
    sceneKey: 'tech-3',
    title: 'Planta Automatizada de Tecnología y Robótica',
    subtitle: 'Nivel experto: identifica las 5 diferencias sutiles en la línea inteligente.',
    spots: [
      {
        id: 'tech-spot-led',
        label: 'Sensor óptico superior cambió de verde seguro a alerta ámbar',
        x: 92,
        y: 72,
        radius: 28,
        explanation: 'El sensor óptico del arco cambió de estado verde operativo a alerta ámbar.',
      },
      {
        id: 'tech-spot-arm',
        label: 'Pinza del brazo robótico girada en ángulo opuesto',
        x: 208,
        y: 126,
        radius: 36,
        explanation: 'El cabezal del brazo robótico rotó su posición de ensamblaje.',
      },
      {
        id: 'tech-spot-box',
        label: 'Falta el microchip azul sobre el tercer paquete de banda',
        x: 282,
        y: 214,
        radius: 30,
        explanation: 'El módulo de silicio sobre la banda transportadora desapareció en el control de calidad.',
      },
      {
        id: 'tech-spot-rack',
        label: 'Indicador rojo de desconexión en el servidor derecho',
        x: 398,
        y: 118,
        radius: 32,
        explanation: 'El servidor del extremo derecho muestra una luz roja de falla.',
      },
      {
        id: 'tech-spot-gear',
        label: 'Engranaje motriz extra removido debajo de la banda',
        x: 138,
        y: 248,
        radius: 28,
        explanation: 'Uno de los engranajes de tracción inferiores fue retirado.',
      },
    ],
  },
];

export const IMAGE_CONCEPT_ROUNDS: ImageConceptRound[] = [
  {
    id: 'icr-1',
    level: 1,
    title: 'Une cada herramienta visual con su función',
    instruction: 'Arrastra cada imagen (o haz clic en imagen y luego en concepto) hasta su definición correcta.',
    pairs: [
      {
        id: 'ic1-scope',
        asset: {
          kind: 'photo',
          src: '/src/assets/images/visual_microscope_lab_1796845655625.jpg',
          alt: 'Microscopio óptico',
        },
        conceptTitle: 'Observación microscópica',
        conceptDescription: 'Amplía células, bacterias y estructuras invisibles al ojo humano.',
        explanation: 'El microscopio permite inspeccionar muestras biológicas con alta precisión óptica.',
      },
      {
        id: 'ic1-solar',
        asset: {
          kind: 'photo',
          src: '/src/assets/images/visual_solar_turbine_1796845656996.jpg',
          alt: 'Paneles solares y turbina eólica',
        },
        conceptTitle: 'Energía limpia y sostenible',
        conceptDescription: 'Aprovecha radiación solar y viento para generar electricidad sin combustibles fósiles.',
        explanation: 'Las energías renovables impulsan la sostenibilidad industrial y ambiental.',
      },
      {
        id: 'ic1-magnet',
        asset: {
          kind: 'illustration',
          sceneId: 'magnet-field',
          alt: 'Imán y líneas de campo magnético',
        },
        conceptTitle: 'Electromagnetismo aplicado',
        conceptDescription: 'Principio físico detrás de motores eléctricos, generadores y sensores industriales.',
        explanation: 'Los campos magnéticos permiten convertir energía eléctrica en movimiento mecánico y viceversa.',
      },
      {
        id: 'ic1-calc',
        asset: {
          kind: 'illustration',
          sceneId: 'calculator-finance',
          alt: 'Calculadora financiera y monedas de presupuesto',
        },
        conceptTitle: 'Viabilidad financiera',
        conceptDescription: 'Evalúa costos, ingresos y retorno antes de ejecutar un proyecto innovador.',
        explanation: 'Una gran idea necesita números viables para sostenerse en el mercado.',
      },
    ],
  },
  {
    id: 'icr-2',
    level: 2,
    title: 'Conecta tecnología, ciencia histórica y gestión',
    instruction: 'Asocia cada representación visual con su concepto clave dentro de INNOVA LAB.',
    pairs: [
      {
        id: 'ic2-drone',
        asset: {
          kind: 'photo',
          src: '/src/assets/images/visual_drone_robotics_1796845656702.jpg',
          alt: 'Dron autónomo con cámara óptica',
        },
        conceptTitle: 'Sensores aéreos y automatización',
        conceptDescription: 'Captura imágenes térmicas o multiespectrales para agricultura y logística.',
        explanation: 'Los drones integran hardware robótico con analítica de datos en campo.',
      },
      {
        id: 'ic2-dna',
        asset: {
          kind: 'illustration',
          sceneId: 'dna-helix',
          alt: 'Doble hélice de ADN',
        },
        conceptTitle: 'Biotecnología y genética',
        conceptDescription: 'Estudia el código hereditario para medicina preventiva y cultivos resistentes.',
        explanation: 'Comprender el ADN revolucionó los diagnósticos y terapias del siglo XXI.',
      },
      {
        id: 'ic2-kanban',
        asset: {
          kind: 'illustration',
          sceneId: 'kanban-board',
          alt: 'Tablero visual de tareas Kanban',
        },
        conceptTitle: 'Tecnología blanda de gestión',
        conceptDescription: 'Metodología ágil que organiza flujos de trabajo en columnas visuales.',
        explanation: 'No toda tecnología es hardware: los métodos organizacionales multiplican productividad.',
      },
      {
        id: 'ic2-historic',
        asset: {
          kind: 'photo',
          src: '/src/assets/images/visual_historic_science_1796845658176.jpg',
          alt: 'Balanza clásica y diario experimental',
        },
        conceptTitle: 'Rigor experimental histórico',
        conceptDescription: 'Registro sistemático y medición exacta para validar hipótesis reproducibles.',
        explanation: 'Medir y documentar con rigor distingue la ciencia de la simple opinión.',
      },
    ],
  },
  {
    id: 'icr-3',
    level: 3,
    title: 'Relaciona sistemas avanzados de innovación',
    instruction: 'Empareja cada tecnología o herramienta estratégica con su impacto en el ecosistema productivo.',
    pairs: [
      {
        id: 'ic3-chip',
        asset: {
          kind: 'photo',
          src: '/src/assets/images/visual_circuit_microchip_1796845658563.jpg',
          alt: 'Microchip procesador de silicio',
        },
        conceptTitle: 'Procesamiento e Inteligencia Artificial',
        conceptDescription: 'Ejecuta operaciones masivas necesarias para cómputo en la nube y modelos de IA.',
        explanation: 'La densidad de transistores en silicio habilita la computación moderna.',
      },
      {
        id: 'ic3-analytics',
        asset: {
          kind: 'photo',
          src: '/src/assets/images/visual_startup_analytics_1796845656891.jpg',
          alt: 'Tableta de analítica y prototipo físico',
        },
        conceptTitle: 'Validación con métricas y prototipos',
        conceptDescription: 'Mide adopción real y refina el producto antes de invertir a gran escala.',
        explanation: 'Decidir con datos reales reduce el riesgo financiero de los lanzamientos.',
      },
      {
        id: 'ic3-3d',
        asset: {
          kind: 'illustration',
          sceneId: 'printer-3d',
          alt: 'Impresora 3D fabricando pieza',
        },
        conceptTitle: 'Manufactura aditiva rápida',
        conceptDescription: 'Materializa prototipos funcionales capa por capa en cuestión de horas.',
        explanation: 'La impresión 3D acorta drásticamente el ciclo entre idea y prueba física.',
      },
      {
        id: 'ic3-funnel',
        asset: {
          kind: 'illustration',
          sceneId: 'sales-funnel',
          alt: 'Embudo de mercadeo y conversión',
        },
        conceptTitle: 'Embudo de mercadeo y retención',
        conceptDescription: 'Convierte desconocidos en compradores leales midiendo cada etapa del viaje.',
        explanation: 'El mercadeo moderno optimiza atracción, conversión y fidelización.',
      },
      {
        id: 'ic3-cloud',
        asset: {
          kind: 'illustration',
          sceneId: 'cloud-network',
          alt: 'Red distribuida en la nube',
        },
        conceptTitle: 'Infraestructura en la nube',
        conceptDescription: 'Permite escalar servicios digitales globalmente sin servidores físicos locales.',
        explanation: 'La nube democratizó herramientas de cómputo antes reservadas a grandes corporaciones.',
      },
    ],
  },
];

export const INTRUDER_ROUNDS: IntruderRound[] = [
  {
    id: 'int-1',
    level: 1,
    title: 'Detecta la imagen intrusa · Instrumentos ópticos',
    prompt: 'Tres de estas imágenes son instrumentos para observar y ampliar la realidad. ¿Cuál NO pertenece al grupo?',
    items: [
      {
        id: 'int1-scope',
        label: 'Microscopio',
        asset: { kind: 'illustration', sceneId: 'microscope', alt: 'Microscopio de laboratorio' },
        isIntruder: false,
      },
      {
        id: 'int1-tele',
        label: 'Telescopio',
        asset: { kind: 'illustration', sceneId: 'telescope', alt: 'Telescopio astronómico' },
        isIntruder: false,
      },
      {
        id: 'int1-lupa',
        label: 'Lupa de campo',
        asset: { kind: 'illustration', sceneId: 'magnifying-glass', alt: 'Lupa óptica' },
        isIntruder: false,
      },
      {
        id: 'int1-coffee',
        label: 'Taza de café',
        asset: { kind: 'illustration', sceneId: 'coffee-cup', alt: 'Taza de café caliente' },
        isIntruder: true,
      },
    ],
    explanation:
      'El microscopio, el telescopio y la lupa usan lentes ópticas para ampliar objetos pequeños o lejanos; la taza de café es un objeto cotidiano de descanso.',
  },
  {
    id: 'int-2',
    level: 2,
    title: 'Detecta la imagen intrusa · Energías limpias vs. fósiles',
    prompt: 'Tres tecnologías generan energía renovable con bajo impacto ambiental. ¿Cuál es la intrusa?',
    items: [
      {
        id: 'int2-solar',
        label: 'Panel fotovoltaico',
        asset: { kind: 'illustration', sceneId: 'solar-panel', alt: 'Panel solar azul' },
        isIntruder: false,
      },
      {
        id: 'int2-wind',
        label: 'Turbina eólica',
        asset: { kind: 'illustration', sceneId: 'wind-turbine', alt: 'Aerogenerador eólico' },
        isIntruder: false,
      },
      {
        id: 'int2-battery',
        label: 'Almacenamiento eléctrico',
        asset: { kind: 'illustration', sceneId: 'battery-cell', alt: 'Batería recargable limpia' },
        isIntruder: false,
      },
      {
        id: 'int2-oil',
        label: 'Barril de crudo fósil',
        asset: { kind: 'illustration', sceneId: 'oil-barrel', alt: 'Barril de combustible fósil' },
        isIntruder: true,
      },
    ],
    explanation:
      'La energía solar, eólica y el almacenamiento eléctrico forman el ecosistema de transición limpia; el barril de petróleo representa combustible fósil no renovable.',
  },
  {
    id: 'int-3',
    level: 3,
    title: 'Detecta la imagen intrusa · Tecnología blanda vs. tecnología dura',
    prompt: 'Reto experto: tres imágenes muestran tecnologías blandas (métodos de gestión y mercadeo). ¿Cuál corresponde a tecnología dura?',
    items: [
      {
        id: 'int3-kanban',
        label: 'Tablero Kanban',
        asset: { kind: 'illustration', sceneId: 'kanban-board', alt: 'Tablero Kanban de gestión' },
        isIntruder: false,
      },
      {
        id: 'int3-funnel',
        label: 'Embudo de conversión',
        asset: { kind: 'illustration', sceneId: 'sales-funnel', alt: 'Gráfico de embudo comercial' },
        isIntruder: false,
      },
      {
        id: 'int3-calc',
        label: 'Presupuesto y ROI',
        asset: { kind: 'illustration', sceneId: 'calculator-finance', alt: 'Calculadora financiera' },
        isIntruder: false,
      },
      {
        id: 'int3-robot',
        label: 'Brazo robótico industrial',
        asset: { kind: 'illustration', sceneId: 'robot-arm', alt: 'Brazo robótico de manufactura' },
        isIntruder: true,
      },
    ],
    explanation:
      'Kanban, el embudo de conversión y el presupuesto son tecnologías blandas (procesos y gestión); el brazo robótico es una máquina física de tecnología dura.',
  },
];

export const VISUAL_SEQUENCE_ROUNDS: VisualSequenceRound[] = [
  {
    id: 'seq-1',
    level: 1,
    title: 'Ordena cómo nace y crece una idea creativa',
    instruction: 'Arrastra las 4 tarjetas visuales desde el hallazgo inicial hasta la puesta en marcha.',
    steps: [
      {
        id: 's1-1',
        title: 'Observar una necesidad real',
        detail: 'Detectar un problema cotidiano con atención y curiosidad.',
        asset: { kind: 'illustration', sceneId: 'magnifying-glass', alt: 'Lupa de observación' },
        correctOrder: 1,
      },
      {
        id: 's1-2',
        title: 'Combinar conceptos e imaginar',
        detail: 'Unir ideas previas para proponer una solución original.',
        asset: { kind: 'illustration', sceneId: 'lightbulb-idea', alt: 'Bombilla de idea creativa' },
        correctOrder: 2,
      },
      {
        id: 's1-3',
        title: 'Construir un prototipo rápido',
        detail: 'Pasar de la mente a una versión tangible para probar.',
        asset: { kind: 'illustration', sceneId: 'printer-3d', alt: 'Impresora 3D prototipando' },
        correctOrder: 3,
      },
      {
        id: 's1-4',
        title: 'Lanzar y validar con personas',
        detail: 'Medir utilidad real y mejorar con retroalimentación.',
        asset: { kind: 'illustration', sceneId: 'rocket-launch', alt: 'Cohete de lanzamiento' },
        correctOrder: 4,
      },
    ],
    explanation:
      'Las ideas útiles siguen un flujo lógico: observar primero, idear combinaciones, prototipar y validar en el mundo real.',
  },
  {
    id: 'seq-2',
    level: 2,
    title: 'Ordena visualmente el Método Científico',
    instruction: 'Organiza estas 5 imágenes en la secuencia exacta de una investigación científica rigurosa.',
    steps: [
      {
        id: 's2-1',
        title: 'Observación sistemática',
        detail: 'Identificar un fenómeno medible en campo o laboratorio.',
        asset: { kind: 'illustration', sceneId: 'magnifying-glass', alt: 'Observación inicial' },
        correctOrder: 1,
      },
      {
        id: 's2-2',
        title: 'Formulación de hipótesis',
        detail: 'Plantear una explicación verificable antes de probar.',
        asset: { kind: 'illustration', sceneId: 'lightbulb-idea', alt: 'Hipótesis comprobable' },
        correctOrder: 2,
      },
      {
        id: 's2-3',
        title: 'Experimento controlado',
        detail: 'Comparar grupo de prueba y grupo control sin sesgos.',
        asset: { kind: 'illustration', sceneId: 'flask-reaction', alt: 'Matraz de experimento' },
        correctOrder: 3,
      },
      {
        id: 's2-4',
        title: 'Análisis microscópico y datos',
        detail: 'Recopilar mediciones objetivas y revisar evidencia.',
        asset: { kind: 'illustration', sceneId: 'microscope', alt: 'Análisis científico' },
        correctOrder: 4,
      },
      {
        id: 's2-5',
        title: 'Conclusión y aplicación',
        detail: 'Confirmar o refutar la hipótesis y compartir hallazgos.',
        asset: { kind: 'illustration', sceneId: 'seed-sprout', alt: 'Resultado aplicado' },
        correctOrder: 5,
      },
    ],
    explanation:
      'El método científico exige observar, formular hipótesis comprobable, experimentar con control, analizar datos y concluir con evidencia.',
  },
  {
    id: 'seq-3',
    level: 3,
    title: 'Del laboratorio al lanzamiento empresarial',
    instruction: 'Ordena las 5 etapas visuales para transformar una innovación tecnológica en producto viable.',
    steps: [
      {
        id: 's3-1',
        title: 'Investigación y viabilidad',
        detail: 'Calcular costos, demanda y oportunidad técnica.',
        asset: { kind: 'illustration', sceneId: 'calculator-finance', alt: 'Evaluación financiera' },
        correctOrder: 1,
      },
      {
        id: 's3-2',
        title: 'Ingeniería del microchip y diseño',
        detail: 'Desarrollar la arquitectura técnica central.',
        asset: { kind: 'illustration', sceneId: 'microchip', alt: 'Arquitectura de chip' },
        correctOrder: 2,
      },
      {
        id: 's3-3',
        title: 'Producción piloto automatizada',
        detail: 'Validar calidad y ensamblaje en lote pequeño.',
        asset: { kind: 'illustration', sceneId: 'robot-arm', alt: 'Línea piloto' },
        correctOrder: 3,
      },
      {
        id: 's3-4',
        title: 'Estrategia de embudo y mercadeo',
        detail: 'Comunicar valor al segmento objetivo correcto.',
        asset: { kind: 'illustration', sceneId: 'sales-funnel', alt: 'Embudo comercial' },
        correctOrder: 4,
      },
      {
        id: 's3-5',
        title: 'Escalamiento en nube y métricas',
        detail: 'Expandir operación midiendo retención y ROI.',
        asset: { kind: 'illustration', sceneId: 'cloud-network', alt: 'Escalamiento digital' },
        correctOrder: 5,
      },
    ],
    explanation:
      'Un producto tecnológico exitoso integra investigación financiera, ingeniería, piloto controlado, mercadeo segmentado y escalamiento medido.',
  },
];

export const VISUAL_MEMORY_POOLS: Record<1 | 2 | 3, VisualMemoryPair[]> = {
  // Nivel 1: 4 parejas (8 cartas) Imagen - Imagen
  1: [
    {
      id: 'vm1-scope',
      label: 'Microscopio',
      asset: {
        kind: 'photo',
        src: '/src/assets/images/visual_microscope_lab_1796845655625.jpg',
        alt: 'Microscopio óptico',
      },
      explanation: 'Microscopio óptico de precisión.',
    },
    {
      id: 'vm1-drone',
      label: 'Dron autónomo',
      asset: {
        kind: 'photo',
        src: '/src/assets/images/visual_drone_robotics_1796845656702.jpg',
        alt: 'Dron autónomo',
      },
      explanation: 'Dron aéreo con sensores ópticos.',
    },
    {
      id: 'vm1-solar',
      label: 'Energía limpia',
      asset: {
        kind: 'photo',
        src: '/src/assets/images/visual_solar_turbine_1796845656996.jpg',
        alt: 'Paneles solares y turbina eólica',
      },
      explanation: 'Generación solar y eólica sostenible.',
    },
    {
      id: 'vm1-chip',
      label: 'Microchip',
      asset: {
        kind: 'photo',
        src: '/src/assets/images/visual_circuit_microchip_1796845658563.jpg',
        alt: 'Microprocesador de silicio',
      },
      explanation: 'Procesador de silicio de alta velocidad.',
    },
  ],
  // Nivel 2: 6 parejas (12 cartas) Imagen - Concepto
  2: [
    {
      id: 'vm2-scope',
      label: 'Microscopio',
      conceptText: 'Observación celular y microbiológica',
      asset: {
        kind: 'photo',
        src: '/src/assets/images/visual_microscope_lab_1796845655625.jpg',
        alt: 'Microscopio óptico',
      },
      explanation: 'Microscopio ↔ Observación celular.',
    },
    {
      id: 'vm2-drone',
      label: 'Dron sensor',
      conceptText: 'Monitoreo aéreo y agricultura de precisión',
      asset: {
        kind: 'photo',
        src: '/src/assets/images/visual_drone_robotics_1796845656702.jpg',
        alt: 'Dron con cámara',
      },
      explanation: 'Dron ↔ Monitoreo aéreo de precisión.',
    },
    {
      id: 'vm2-historic',
      label: 'Balanza clásica',
      conceptText: 'Medición rigurosa y cuaderno experimental',
      asset: {
        kind: 'photo',
        src: '/src/assets/images/visual_historic_science_1796845658176.jpg',
        alt: 'Mesa científica clásica',
      },
      explanation: 'Balanza ↔ Medición rigurosa.',
    },
    {
      id: 'vm2-dna',
      label: 'Doble hélice',
      conceptText: 'Genética y biotecnología molecular',
      asset: { kind: 'illustration', sceneId: 'dna-helix', alt: 'Hélice de ADN' },
      explanation: 'ADN ↔ Biotecnología molecular.',
    },
    {
      id: 'vm2-kanban',
      label: 'Tablero Kanban',
      conceptText: 'Tecnología blanda de flujo ágil',
      asset: { kind: 'illustration', sceneId: 'kanban-board', alt: 'Tablero Kanban' },
      explanation: 'Kanban ↔ Gestión visual ágil.',
    },
    {
      id: 'vm2-solar',
      label: 'Solar + Eólica',
      conceptText: 'Transición energética renovable',
      asset: {
        kind: 'photo',
        src: '/src/assets/images/visual_solar_turbine_1796845656996.jpg',
        alt: 'Energía solar y eólica',
      },
      explanation: 'Solar + Eólica ↔ Transición renovable.',
    },
  ],
  // Nivel 3: 8 parejas (16 cartas) Imagen - Concepto experto
  3: [
    {
      id: 'vm3-chip',
      label: 'Silicio y oro',
      conceptText: 'Arquitectura de cómputo e IA',
      asset: {
        kind: 'photo',
        src: '/src/assets/images/visual_circuit_microchip_1796845658563.jpg',
        alt: 'Microchip de silicio',
      },
      explanation: 'Microchip ↔ Arquitectura de cómputo e IA.',
    },
    {
      id: 'vm3-analytics',
      label: 'Analítica startup',
      conceptText: 'Métricas de crecimiento y prototipo',
      asset: {
        kind: 'photo',
        src: '/src/assets/images/visual_startup_analytics_1796845656891.jpg',
        alt: 'Tablero analítico empresarial',
      },
      explanation: 'Analítica ↔ Validación de crecimiento.',
    },
    {
      id: 'vm3-3d',
      label: 'Impresión 3D',
      conceptText: 'Prototipado rápido por manufactura aditiva',
      asset: { kind: 'illustration', sceneId: 'printer-3d', alt: 'Impresora 3D' },
      explanation: 'Impresora 3D ↔ Prototipado aditivo.',
    },
    {
      id: 'vm3-funnel',
      label: 'Embudo comercial',
      conceptText: 'Conversión de audiencia y retención ROI',
      asset: { kind: 'illustration', sceneId: 'sales-funnel', alt: 'Embudo de mercadeo' },
      explanation: 'Embudo ↔ Conversión y retención.',
    },
    {
      id: 'vm3-cloud',
      label: 'Nube distribuida',
      conceptText: 'Escalabilidad digital global sin servidores locales',
      asset: { kind: 'illustration', sceneId: 'cloud-network', alt: 'Nube digital' },
      explanation: 'Nube ↔ Escalabilidad digital.',
    },
    {
      id: 'vm3-robot',
      label: 'Brazo robótico',
      conceptText: 'Tecnología dura de automatización física',
      asset: { kind: 'illustration', sceneId: 'robot-arm', alt: 'Brazo robótico' },
      explanation: 'Robótica ↔ Automatización industrial.',
    },
    {
      id: 'vm3-gutenberg',
      label: 'Imprenta clásica',
      conceptText: 'Difusión escrita masiva del conocimiento',
      asset: { kind: 'illustration', sceneId: 'gutenberg-press', alt: 'Imprenta clásica' },
      explanation: 'Imprenta ↔ Difusión científica.',
    },
    {
      id: 'vm3-steam',
      label: 'Motor térmico',
      conceptText: 'Primera Revolución Industrial mecanizada',
      asset: { kind: 'illustration', sceneId: 'steam-engine', alt: 'Máquina de vapor' },
      explanation: 'Vapor ↔ Primera Revolución Industrial.',
    },
  ],
};
