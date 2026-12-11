export interface ScienceEra {
  id: string;
  period: string;
  title: string;
  keyFigures: string;
  breakthrough: string;
  impactOnHumanity: string;
  curiosity: string;
}

export interface ScienceBranch {
  id: string;
  name: string;
  focus: string;
  examples: string[];
  businessConnection: string;
  accent: 'cyan' | 'blue' | 'purple' | 'emerald';
}

export interface ScienceTechBridge {
  id: string;
  sciencePrinciple: string;
  discipline: string;
  appliedTech: string;
  dailyAndBusinessImpact: string;
}

export const SCIENCE_ERAS: ScienceEra[] = [
  {
    id: 'antiquity',
    period: '3000 a.C. – 400 d.C.',
    title: 'Observación de la naturaleza y geometría',
    keyFigures: 'Tales de Mileto, Hipatia, Aristóteles, Arquímedes',
    breakthrough: 'Paso del mito al logos: geometría euclidiana, principios de palancas, flotación y astronomía básica.',
    impactOnHumanity: 'Bases de la ingeniería civil, la navegación y la medición del tiempo agrícola.',
    curiosity: 'Eratóstenes calculó la circunferencia de la Tierra en el siglo III a.C. usando solo sombras de estacas y geometría con un error menor al 2%.',
  },
  {
    id: 'scientific-rev',
    period: '1543 – 1700',
    title: 'La Revolución Científica y el método experimental',
    keyFigures: 'Copérnico, Galileo Galilei, Kepler, Isaac Newton',
    breakthrough: 'Uso sistemático del telescopio, experimentación controlada y formulación matemática de las leyes del movimiento y la gravedad.',
    impactOnHumanity: 'Nacimiento de la física clásica y la mentalidad basada en evidencia verificable.',
    curiosity: 'Galileo perfeccionó el telescopio no solo para observar Júpiter, sino también para demostrar su utilidad comercial a los mercaderes de Venecia.',
  },
  {
    id: 'industrial-19',
    period: '1760 – 1900',
    title: 'Termodinámica, electromagnetismo y microbiología',
    keyFigures: 'Michael Faraday, Louis Pasteur, Marie Curie, Charles Darwin',
    breakthrough: 'Inducción electromagnética, teoría microbiana de las enfermedades, vacunas y evolución biológica.',
    impactOnHumanity: 'Multiplicó la esperanza de vida mediante antisepsia, pasteurización y redes eléctricas.',
    curiosity: 'Louis Pasteur descubrió la atenuación de vacunas tras un descuido de verano con cultivos debilitados, demostrando que la mente preparada aprovecha el azar.',
  },
  {
    id: 'quantum-20',
    period: '1900 – 1990',
    title: 'Era cuántica, ADN y semiconductores',
    keyFigures: 'Albert Einstein, Rosalind Franklin, Alan Turing, Grace Hopper',
    breakthrough: 'Mecánica cuántica, estructura de doble hélice del ADN y teoría de la computación.',
    impactOnHumanity: 'Hizo posibles los transistores, la resonancia magnética, los satélites GPS y la biotecnología moderna.',
    curiosity: 'Sin la corrección de la relatividad de Einstein, los sistemas GPS acumularían un error de más de 10 kilómetros cada día.',
  },
  {
    id: 'century-21',
    period: '2000 – Actualidad',
    title: 'Genómica, ciencia de datos y energías limpias',
    keyFigures: 'Jennifer Doudna, Emmanuelle Charpentier, equipos interdisciplinarios',
    breakthrough: 'Edición genética CRISPR, telescopios espaciales infrarrojos, materiales bidimensionales y computación a escala masiva.',
    impactOnHumanity: 'Medicina personalizada, agricultura resiliente al clima y transición energética global.',
    curiosity: 'El costo de secuenciar un genoma humano completo cayó de casi 100 millones de dólares en 2001 a menos de 600 dólares hoy.',
  },
];

export const SCIENCE_BRANCHES: ScienceBranch[] = [
  {
    id: 'formales',
    name: 'Ciencias Formales',
    focus: 'Estudian sistemas abstractos, relaciones lógicas y estructuras matemáticas mediante deducción.',
    examples: ['Matemáticas', 'Lógica', 'Estadística', 'Ciencias de la computación teórica'],
    businessConnection: 'Soportan los modelos financieros, la analítica predictiva y el cifrado digital.',
    accent: 'blue',
  },
  {
    id: 'naturales',
    name: 'Ciencias Naturales',
    focus: 'Investigan los fenómenos del universo físico, químico y biológico mediante observación y experimento.',
    examples: ['Física', 'Química', 'Biología', 'Astronomía', 'Geología'],
    businessConnection: 'Impulsan industrias farmacéuticas, agroindustria sostenible y nuevos materiales.',
    accent: 'emerald',
  },
  {
    id: 'sociales',
    name: 'Ciencias Sociales',
    focus: 'Analizan el comportamiento humano, las instituciones, la cultura y las dinámicas económicas.',
    examples: ['Economía', 'Psicología', 'Sociología', 'Antropología', 'Ciencia política'],
    businessConnection: 'Explican el comportamiento del consumidor, la cultura organizacional y el mercadeo.',
    accent: 'purple',
  },
  {
    id: 'aplicadas',
    name: 'Ciencias Aplicadas',
    focus: 'Transfieren conocimiento científico fundamental para resolver problemas prácticos y productivos.',
    examples: ['Ingeniería', 'Biotecnología', 'Medicina clínica', 'Agronomía', 'Ciencia de datos'],
    businessConnection: 'Convierten descubrimientos en productos escalables, patentes y soluciones de mercado.',
    accent: 'cyan',
  },
];

export const SCIENCE_TECH_BRIDGES: ScienceTechBridge[] = [
  {
    id: 'electro',
    sciencePrinciple: 'Inducción electromagnética (Faraday y Maxwell)',
    discipline: 'Física',
    appliedTech: 'Generadores eléctricos, motores sin escobillas y redes inteligentes',
    dailyAndBusinessImpact: 'Permite electrificar fábricas, centros de datos y movilidad eléctrica urbana.',
  },
  {
    id: 'optics',
    sciencePrinciple: 'Refracción y coherencia de fotones (Óptica cuántica)',
    discipline: 'Física',
    appliedTech: 'Fibra óptica y láseres de precisión',
    dailyAndBusinessImpact: 'Transporta el 99% del tráfico global de internet y habilita el comercio electrónico instantáneo.',
  },
  {
    id: 'genetics',
    sciencePrinciple: 'Mecanismos inmunológicos bacterianos (CRISPR)',
    discipline: 'Biología Molecular',
    appliedTech: 'Edición genética de cultivos y terapias celulares',
    dailyAndBusinessImpact: 'Desarrolla variedades agrícolas resistentes a sequías y tratamientos médicos dirigidos.',
  },
  {
    id: 'psychology',
    sciencePrinciple: 'Sesgos cognitivos y toma de decisiones (Kahneman y Tversky)',
    discipline: 'Psicología Cognitiva',
    appliedTech: 'Diseño de experiencia de usuario (UX) y arquitectura de elección',
    dailyAndBusinessImpact: 'Mejora la claridad de plataformas digitales y optimiza estrategias éticas de mercadeo.',
  },
];

export interface ScienceClassifyItem {
  id: string;
  discipline: string;
  correctBranch: 'formales' | 'naturales' | 'sociales' | 'aplicadas';
  explanation: string;
}

export const SCIENCE_CLASSIFY_ITEMS: ScienceClassifyItem[] = [
  {
    id: 'c1',
    discipline: 'Estadística Inferencial',
    correctBranch: 'formales',
    explanation: 'Es una ciencia formal: trabaja con modelos matemáticos abstractos de probabilidad.',
  },
  {
    id: 'c2',
    discipline: 'Ecología Marina',
    correctBranch: 'naturales',
    explanation: 'Es una ciencia natural: estudia seres vivos y ecosistemas físicos.',
  },
  {
    id: 'c3',
    discipline: 'Psicología del Consumidor',
    correctBranch: 'sociales',
    explanation: 'Es una ciencia social: analiza decisiones y conducta humana en contextos de mercado.',
  },
  {
    id: 'c4',
    discipline: 'Ingeniería Biomédica',
    correctBranch: 'aplicadas',
    explanation: 'Es una ciencia aplicada: usa física y biología para crear prótesis y equipos médicos.',
  },
];

export interface ResearchScenarioClassify {
  id: string;
  statement: string;
  kind: 'cotidiana' | 'cientifica';
  feedback: string;
}

export const RESEARCH_DAILY_VS_SCIENTIFIC: ResearchScenarioClassify[] = [
  {
    id: 'r1',
    statement: 'Revisar reseñas en internet para decidir qué celular tiene mejor batería antes de comprarlo.',
    kind: 'cotidiana',
    feedback: 'Es investigación cotidiana: busca resolver una decisión práctica personal sin protocolo experimental estandarizado.',
  },
  {
    id: 'r2',
    statement: 'Medir durante 60 días el rendimiento de dos fertilizantes en parcelas aleatorias con grupo de control.',
    kind: 'cientifica',
    feedback: 'Es investigación científica: usa variables controladas, grupo de control y registro sistemático replicable.',
  },
  {
    id: 'r3',
    statement: 'Preguntar a tres amigos por qué prefieren una marca de café colombiana.',
    kind: 'cotidiana',
    feedback: 'Es exploración cotidiana: la muestra es pequeña y no sigue un diseño muestral representativo.',
  },
  {
    id: 'r4',
    statement: 'Realizar una prueba A/B estadística con 2.000 usuarios para comprobar qué diseño web reduce el abandono.',
    kind: 'cientifica',
    feedback: 'Aplica rigor científico (hipótesis, muestra aleatoria, medición controlada y significancia estadística).',
  },
];

export interface ScientificMethodStep {
  step: number;
  title: string;
  question: string;
  example: string;
}

export const SCIENTIFIC_METHOD_STEPS: ScientificMethodStep[] = [
  {
    step: 1,
    title: 'Observación',
    question: '¿Qué fenómeno o patrón real estamos detectando?',
    example: 'Una tienda en línea nota que el 68% de los visitantes abandona el carrito en el paso de envío.',
  },
  {
    step: 2,
    title: 'Pregunta de investigación',
    question: '¿Qué queremos explicar de forma precisa?',
    example: '¿La falta de claridad en el costo de envío antes del pago causa el abandono del carrito?',
  },
  {
    step: 3,
    title: 'Hipótesis',
    question: '¿Cuál es nuestra predicción verificable?',
    example: 'Si mostramos el costo estimado de envío desde la ficha del producto, la tasa de compra completada aumentará.',
  },
  {
    step: 4,
    title: 'Experimentación / Recolección',
    question: '¿Cómo ponemos a prueba la hipótesis sin sesgos?',
    example: 'Dividimos el tráfico 50/50 durante 14 días entre la versión actual (control) y la versión transparente (experimento).',
  },
  {
    step: 5,
    title: 'Análisis de datos',
    question: '¿Qué evidencian los resultados medidos?',
    example: 'La versión transparente logró 4.1% de conversión frente a 2.8% del control con significancia del 95%.',
  },
  {
    step: 6,
    title: 'Conclusión y comunicación',
    question: '¿Se valida la hipótesis y qué decisiones se toman?',
    example: 'Se confirma la hipótesis, se documenta el hallazgo y se implementa en toda la plataforma.',
  },
];

export interface ResearchDecisionCase {
  id: string;
  title: string;
  context: string;
  options: {
    id: string;
    label: string;
    isBest: boolean;
    explanation: string;
  }[];
}

export const RESEARCH_DECISION_CASES: ResearchDecisionCase[] = [
  {
    id: 'case-survey',
    title: 'Caso 1: Encuesta de mercado sesgada',
    context: 'Tu equipo quiere saber si los jóvenes colombianos comprarían una bebida energética natural. Deciden encuestar únicamente a la salida de un gimnasio de lujo.',
    options: [
      {
        id: 'opt-a',
        label: 'Publicar los resultados como válidos para todo el país',
        isBest: false,
        explanation: 'Error de muestreo: encuestar solo en un gimnasio de lujo introduce un sesgo de selección severo.',
      },
      {
        id: 'opt-b',
        label: 'Ampliar la muestra a distintos estratos, ciudades y espacios cotidianos',
        isBest: true,
        explanation: 'Correcto: diversificar el muestreo garantiza representatividad y evita conclusiones distorsionadas.',
      },
      {
        id: 'opt-c',
        label: 'Cambiar las preguntas para que todos respondan que sí',
        isBest: false,
        explanation: 'Inducir respuestas destruye la objetividad y hace inútil la investigación para tomar decisiones reales.',
      },
    ],
  },
  {
    id: 'case-lab',
    title: 'Caso 2: Observación vs. suposición en laboratorio',
    context: 'Un prototipo de bioplástico de almidón de yuca se agrieta al tercer día. Un integrante sugiere culpar a la humedad sin medirla.',
    options: [
      {
        id: 'opt-a',
        label: 'Registrar temperatura, humedad y espesor en lotes de control para aislar la causa',
        isBest: true,
        explanation: 'Exacto: la comprobación empírica requiere medir variables y aislar causas antes de concluir.',
      },
      {
        id: 'opt-b',
        label: 'Descartar el proyecto de inmediato porque falló una vez',
        isBest: false,
        explanation: 'El método científico aprende de los resultados negativos ajustando variables de forma sistemática.',
      },
      {
        id: 'opt-c',
        label: 'Repetir exactamente la misma mezcla esperando que mágicamente funcione',
        isBest: false,
        explanation: 'Sin variar ni medir condiciones, repetir un proceso idéntico no aporta nueva información comprobable.',
      },
    ],
  },
  {
    id: 'case-field',
    title: 'Caso 3: Investigación de campo vs. escritorio',
    context: 'Diseñas una app logística para agricultores en zonas rurales de Boyacá y Antioquia.',
    options: [
      {
        id: 'opt-a',
        label: 'Asumir desde la oficina que todos tienen fibra óptica constante',
        isBest: false,
        explanation: 'Ignorar el entorno real provoca soluciones inviables fuera del laboratorio.',
      },
      {
        id: 'opt-b',
        label: 'Realizar observación de campo directa para medir conectividad y flujos de trabajo reales',
        isBest: true,
        explanation: 'Correcto: la investigación de campo revela restricciones reales (ej. modo offline necesario) que no aparecen en teoría.',
      },
      {
        id: 'opt-c',
        label: 'Copiar exactamente la interfaz de una app europea sin validar contexto',
        isBest: false,
        explanation: 'Cada contexto cultural y técnico requiere validación empírica propia.',
      },
    ],
  },
];

export interface TechRevolution {
  number: string;
  era: string;
  title: string;
  coreTech: string;
  businessShift: string;
}

export const TECH_REVOLUTIONS: TechRevolution[] = [
  {
    number: '1.ª',
    era: '1760 – 1840',
    title: 'Mecanización y energía de vapor',
    coreTech: 'Máquina de vapor, telares mecánicos y metalurgia.',
    businessShift: 'Nacimiento de la fábrica moderna y producción más allá del taller artesanal.',
  },
  {
    number: '2.ª',
    era: '1870 – 1920',
    title: 'Electricidad y producción en masa',
    coreTech: 'Redes eléctricas, motor de combustión, telégrafo y línea de montaje.',
    businessShift: 'Estandarización industrial, cadenas de suministro globales y publicidad masiva.',
  },
  {
    number: '3.ª',
    era: '1960 – 2000',
    title: 'Electrónica, cómputo e Internet',
    coreTech: 'Microprocesadores, software empresarial, robótica industrial y la Web.',
    businessShift: 'Automatización de oficinas, comercio electrónico inicial y trabajo en red.',
  },
  {
    number: '4.ª',
    era: '2010 – Hoy',
    title: 'Inteligencia artificial y fusión físico-digital',
    coreTech: 'IA generativa y predictiva, IoT, computación en la nube y analítica masiva.',
    businessShift: 'Personalización en tiempo real, modelos de negocio digitales y talento humano analítico.',
  },
  {
    number: '5.ª',
    era: 'En desarrollo',
    title: 'Tecnología centrada en el humano y sostenibilidad',
    coreTech: 'Energías limpias, biotecnología circular y colaboración humano-IA ética.',
    businessShift: 'Competitividad basada en impacto ambiental neto positivo y bienestar laboral.',
  },
];

export interface TechClassifyItem {
  id: string;
  name: string;
  typeNature: 'dura' | 'blanda';
  typeFlex: 'flexible' | 'fija';
  hint: string;
}

export const TECH_CLASSIFY_ITEMS: TechClassifyItem[] = [
  {
    id: 'tc1',
    name: 'Brazo robótico de soldadura automotriz especializado',
    typeNature: 'dura',
    typeFlex: 'fija',
    hint: 'Es maquinaria física tangible (dura) diseñada para una sola tarea específica (fija).',
  },
  {
    id: 'tc2',
    name: 'Metodología ágil Scrum para gestión de equipos',
    typeNature: 'blanda',
    typeFlex: 'flexible',
    hint: 'Es conocimiento organizativo intangible (blanda) adaptable a múltiples industrias (flexible).',
  },
  {
    id: 'tc3',
    name: 'Impresora 3D industrial multifunción',
    typeNature: 'dura',
    typeFlex: 'flexible',
    hint: 'Es hardware físico tangible (dura) capaz de fabricar piezas muy diversas (flexible).',
  },
  {
    id: 'tc4',
    name: 'Protocolo contable tributario específico para un país',
    typeNature: 'blanda',
    typeFlex: 'fija',
    hint: 'Es proceso normativo intangible (blanda) diseñado para un propósito único (fija).',
  },
];

export interface FosterStepInfo {
  step: number;
  title: string;
  subtitle: string;
  fosterAdvice: string;
  promptLabel: string;
  placeholder: string;
}

export const FOSTER_FIVE_STEPS: FosterStepInfo[] = [
  {
    step: 1,
    title: 'Definir el problema',
    subtitle: 'Replantea el reto con claridad antes de buscar respuestas.',
    fosterAdvice: 'Jack Foster señala que un problema bien definido ya está medio resuelto. Cambia el ángulo: en vez de "¿cómo vendemos más?", pregúntate "¿qué fricción diaria le quitamos al cliente?".',
    promptLabel: '¿Cuál es el problema real formulado como pregunta abierta?',
    placeholder: 'Ej. ¿Cómo lograr que pequeños comercios reduzcan su desperdicio de alimentos perecederos cada tarde?',
  },
  {
    step: 2,
    title: 'Reunir información',
    subtitle: 'Alimenta tu mente con datos reales, observaciones y referencias cruzadas.',
    fosterAdvice: 'Las ideas son combinaciones nuevas de elementos antiguos. Mezcla datos específicos del negocio con ejemplos de industrias totalmente distintas.',
    promptLabel: 'Datos clave, restricciones y referentes de otras industrias',
    placeholder: 'Ej. El 25% del inventario sobra al cierre; en aviación usan precios dinámicos de última hora.',
  },
  {
    step: 3,
    title: 'Buscar la idea',
    subtitle: 'Usa pensamiento lateral, combinaciones forzadas y elimina la autocensura.',
    fosterAdvice: 'En esta fase importa la cantidad y la conexión inesperada. Aplica un disparador creativo para romper patrones obvios.',
    promptLabel: 'Borrador de la idea central combinando los insumos',
    placeholder: 'Ej. Caja sorpresa nocturna con descuento automático del 40% reservable desde WhatsApp o app local.',
  },
  {
    step: 4,
    title: 'Dejar descansar la idea',
    subtitle: 'Permite que el subconsciente trabaje y vuelve con mirada crítica.',
    fosterAdvice: 'Foster explica que cuando dejas reposar el problema tras investigar intensamente, la mente hace asociaciones limpias. Revisa tu idea con distancia: ¿qué sobra y qué la hace más simple?',
    promptLabel: 'Refinamiento tras tomar distancia (¿cómo la simplificas?)',
    placeholder: 'Ej. Eliminar registro complejo: el comercio solo publica "5 paquetes listos" con 2 toques.',
  },
  {
    step: 5,
    title: 'Ponerla en práctica',
    subtitle: 'Convierte la idea en un experimento viable, medible y vendible.',
    fosterAdvice: 'Una idea sin ejecución es solo un pensamiento. Define el público objetivo y el primer piloto de bajo costo para validarla en el mundo real.',
    promptLabel: 'Plan de acción del primer piloto verificable',
    placeholder: 'Ej. Piloto de 2 semanas con 10 panaderías de barrio midiendo % de merma recuperada y recompra.',
  },
];

export const FOSTER_CHALLENGES = [
  {
    id: 'eco-packaging',
    title: 'Empaques sostenibles para comercio electrónico',
    context: 'Las tiendas en línea generan exceso de cartón y plástico de un solo uso en entregas urbanas.',
  },
  {
    id: 'hr-wellbeing',
    title: 'Bienestar y retención de talento joven',
    context: 'Empresas tecnológicas pierden talento valioso por agotamiento y falta de propósito claro.',
  },
  {
    id: 'local-agro',
    title: 'Conexión directa entre campesinos y consumidores urbanos',
    context: 'Intermediarios encarecen alimentos frescos mientras productores locales reciben márgenes bajos.',
  },
  {
    id: 'custom',
    title: 'Reto personalizado (tu propio proyecto o empresa)',
    context: 'Define un desafío real de tu entorno académico, emprendimiento o comunidad.',
  },
];

export const LATERAL_TRIGGERS = [
  '¿Qué pasaría si el cliente pagara solo por el resultado y no por el producto?',
  '¿Cómo resolvería este reto una empresa de videojuegos o una aerolínea?',
  'Invierte el proceso: ¿qué ocurre si eliminas el paso más caro de la cadena?',
  'Combina un recurso digital (IA / QR / WhatsApp) con un hábito físico cotidiano.',
  'Convierte un residuo o tiempo muerto actual en el principal atractivo de la propuesta.',
  'Reduce la solución a la mitad del costo quitando lo que el usuario realmente no valora.',
];
