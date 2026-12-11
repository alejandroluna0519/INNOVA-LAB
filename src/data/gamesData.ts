import type { GameId } from '../types/innova.ts';

export interface GameCatalogItem {
  id: GameId;
  title: string;
  tagline: string;
  educationalGoal: string;
  category: string;
  mechanicsSummary: string;
  accent: 'emerald' | 'cyan' | 'purple' | 'blue';
  instructions: string;
}

export const GAMES_CATALOG: GameCatalogItem[] = [
  {
    id: 'recybot',
    title: 'RECYBOT AI',
    tagline: 'Simulador interactivo de caneca inteligente con separación automática en Plástico, Papel y Orgánicos.',
    educationalGoal: 'Separación automática por sensores simulados, compuertas móviles y ensamblaje tecnológico.',
    category: 'Sostenibilidad y Tecnología',
    mechanicsSummary: 'Simulador · Contrarreloj · Ensamblaje',
    accent: 'emerald',
    instructions: 'Explora los 3 modos: Operador RECYBOT, Desafío Contrarreloj de 60 segundos y Construye tu RECYBOT.',
  },
  {
    id: 'detective',
    title: 'Detective científico',
    tagline: 'Explora casos reales buscando pistas en sopa de letras, escenas visuales, tarjetas de memoria y salto entre plataformas.',
    educationalGoal: 'Método científico, detección de fallos experimentales y relación causa-efecto.',
    category: 'Ciencia e Investigación',
    mechanicsSummary: 'Sopa de letras · Detecta el error · Memoria · Salto',
    accent: 'cyan',
    instructions: 'Elige tu dificultad (Fácil, Medio o Difícil), busca términos ocultos, haz clic en errores del laboratorio, une parejas y salta a las respuestas válidas.',
  },
  {
    id: 'idea-factory',
    title: 'Fábrica de ideas',
    tagline: 'Gira la ruleta creativa, conecta necesidades con soluciones, descifra pistas progresivas y arma propuestas de valor.',
    educationalGoal: 'Pensamiento lateral, diseño de soluciones y construcción estratégica de modelos de negocio.',
    category: 'Creatividad e Innovación',
    mechanicsSummary: 'Ruleta · Conecta · Adivina el concepto · Completa',
    accent: 'purple',
    instructions: 'Pon a girar la ruleta de retos, arrastra parejas de necesidad y tecnología, revela pistas para adivinar conceptos y completa el pitch con fichas.',
  },
  {
    id: 'ceo',
    title: 'CEO por un día',
    tagline: 'Asciende por 4 niveles gerenciales cuidando Capital, Innovación, Talento y Reputación en tiempo real.',
    educationalGoal: 'Gestión estratégica, auditoría de indicadores y toma de decisiones ejecutivas.',
    category: 'Gestión Empresarial',
    mechanicsSummary: 'Clasifica · Detecta el error · Completa · Decisiones',
    accent: 'blue',
    instructions: 'Clasifica iniciativas por departamento, detecta fugas en el tablero gerencial, arma el plan maestro y resuelve dilemas presidenciales.',
  },
  {
    id: 'marketing',
    title: 'Maestro del mercadeo',
    tagline: 'Conecta audiencia con canal, corrige anuncios defectuosos, ordena lanzamientos y domina la memoria del embudo.',
    educationalGoal: 'Segmentación, copywriting efectivo, optimización de campañas y métricas de conversión.',
    category: 'Mercadeo Estratégico',
    mechanicsSummary: 'Conecta · Detecta el error · Ordena · Memoria',
    accent: 'purple',
    instructions: 'Arrastra cada público a su canal ideal, detecta errores en piezas publicitarias, organiza el lanzamiento y empareja métricas de ROI.',
  },
  {
    id: 'mente-visual',
    title: 'Mente Visual: Descifra la Imagen',
    tagline: 'Observa, descifra imágenes ocultas, halla diferencias, detecta la intrusa, ordena procesos y domina la memoria visual.',
    educationalGoal: 'Observación científica, reconocimiento visual de tecnologías, pensamiento lógico y memoria visual.',
    category: 'Observación y Ciencia Visual',
    mechanicsSummary: 'Imagen oculta · Diferencias · Conecta · Intrusa · Secuencia · Memoria',
    accent: 'cyan',
    instructions: 'Supera las 6 modalidades visuales en los 3 niveles progresivos (Observador, Explorador y Experto visual) para desbloquear cada rango.',
  },
  {
    id: 'truth-or-myth',
    title: '¿Verdad o engaño?',
    tagline: 'Rondas rápidas contrarreloj con rachas de aciertos y detección visual de trampas en gráficas y noticias.',
    educationalGoal: 'Verificación de datos, lectura crítica de estadísticas y alfabetización científica.',
    category: 'Verificación de Datos',
    mechanicsSummary: 'Contrarreloj · Rachas · Detecta trampas',
    accent: 'emerald',
    instructions: 'Evalúa afirmaciones científicas antes de que termine el reloj, acumula bonos por racha e inspecciona gráficas con errores ocultos.',
  },
];

export type BinType = 'aprovechable' | 'organico' | 'electronico' | 'peligroso';

export interface WasteItemData {
  id: string;
  name: string;
  bin: BinType;
  fact: string;
}

export const RECYBOT_ITEMS: WasteItemData[] = [
  { id: 'w1', name: 'Botella PET limpia', bin: 'aprovechable', fact: 'El PET reciclado puede transformarse en fibra textil o nuevos envases con 70% menos energía.' },
  { id: 'w2', name: 'Caja de cartón seca', bin: 'aprovechable', fact: 'Reciclar una tonelada de cartón evita talar cerca de 17 árboles adultos.' },
  { id: 'w3', name: 'Lata de aluminio', bin: 'aprovechable', fact: 'El aluminio es 100% reciclable indefinidamente sin perder sus propiedades metálicas.' },
  { id: 'w4', name: 'Cáscaras de fruta y café', bin: 'organico', fact: 'Los residuos orgánicos compostados generan abono rico en nutrientes y evitan gas metano en rellenos.' },
  { id: 'w5', name: 'Restos de poda vegetal', bin: 'organico', fact: 'La biomasa vegetal es clave en sistemas urbanos de compostaje circular.' },
  { id: 'w6', name: 'Tarjeta madre dañada', bin: 'electronico', fact: 'Los RAEE contienen oro, cobre y metales recuperables mediante minería urbana segura.' },
  { id: 'w7', name: 'Celular obsoleto sin uso', bin: 'electronico', fact: 'Recuperar materiales de electrónicos reduce la extracción minera primaria.' },
  { id: 'w8', name: 'Cargador dañado con cables', bin: 'electronico', fact: 'Los cables y periféricos deben entregarse en puntos de recolección RAEE.' },
  { id: 'w9', name: 'Batería de litio inflamada', bin: 'peligroso', fact: 'Las baterías dañadas requieren manejo especializado porque pueden generar incendios o fugas tóxicas.' },
  { id: 'w10', name: 'Envase de solvente químico', bin: 'peligroso', fact: 'Los residuos químicos contaminan fuentes hídricas si se mezclan con reciclaje convencional.' },
  { id: 'w11', name: 'Frasco de vidrio limpio', bin: 'aprovechable', fact: 'El vidrio reciclado se funde a menor temperatura, ahorrando energía industrial.' },
  { id: 'w12', name: 'Residuo de aceite usado de cocina (sellado)', bin: 'peligroso', fact: 'Un solo litro de aceite vertido al desagüe puede contaminar hasta 1.000 litros de agua.' },
];

export interface DetectiveCase {
  id: string;
  title: string;
  scene: string;
  clues: string[];
  question: string;
  options: { label: string; correct: boolean; explanation: string }[];
}

export const DETECTIVE_CASES: DetectiveCase[] = [
  {
    id: 'dc1',
    title: 'El misterio de las fresas oxidadas',
    scene: 'Una exportadora nota que el lote B llegó con moho en 48 horas, mientras el lote A del mismo cultivo llegó intacto.',
    clues: [
      'Lote A fue pre-enfriado a 2 °C inmediatamente tras la cosecha.',
      'Lote B permaneció 5 horas al sol antes de entrar al camión refrigerado.',
      'Ambos lotes usaron las mismas cajas ventiladas.',
    ],
    question: '¿Cuál es la causa científica más probable del deterioro del lote B?',
    options: [
      { label: 'La demora en romper el calor de campo aceleró la respiración celular y proliferación fúngica.', correct: true, explanation: 'Correcto: cada hora sin enfriamiento en frutos finos multiplica la actividad enzimática y microbiana.' },
      { label: 'Las cajas ventiladas atrajeron radiación electromagnética.', correct: false, explanation: 'Las cajas eran idénticas en ambos lotes; no explican la diferencia observada.' },
      { label: 'El color rojo de las fresas genera calor espontáneo.', correct: false, explanation: 'Sin base física: el factor diferencial medido fue el tiempo de exposición previa al calor.' },
    ],
  },
  {
    id: 'dc2',
    title: 'Caída misteriosa de ventas móviles',
    scene: 'Una tienda colombiana perdió 40% de sus compras desde celular en la última semana, aunque el tráfico aumentó.',
    clues: [
      'El rendimiento en computadores de escritorio sigue igual.',
      'Hace 7 días subieron un video promocional de 28 MB en la página de pago.',
      'La mayoría de usuarios móviles navega con datos 4G intermitentes.',
    ],
    question: '¿Qué hipótesis explica el fenómeno con mayor precisión?',
    options: [
      { label: 'Los usuarios móviles dejaron de necesitar el producto de un día para otro.', correct: false, explanation: 'Contradice la pista de que el tráfico móvil de hecho aumentó.' },
      { label: 'El video pesado bloquea o ralentiza la carga del formulario de pago en redes móviles.', correct: true, explanation: 'Exacto: la fricción técnica de latencia en el checkout impacta directamente la tasa de conversión móvil.' },
      { label: 'El color del botón cambió ligeramente de tono.', correct: false, explanation: 'Un ajuste menor de color no explica una caída abrupta del 40% solo en móvil.' },
    ],
  },
  {
    id: 'dc3',
    title: 'Baterías agotadas en la flota eléctrica',
    scene: 'Los repartidores en zona montañosa reportan 25% menos autonomía que en ciudad plana.',
    clues: [
      'Las baterías tienen menos de 3 meses de uso y pasaron pruebas de voltaje.',
      'Las rutas incluyen ascensos pronunciados con carga completa.',
      'El frenado regenerativo estaba desactivado por configuración.',
    ],
    question: '¿Qué principio físico y operativo explica la pérdida de autonomía?',
    options: [
      { label: 'Mayor trabajo contra la gravedad sin recuperación cinética en descensos.', correct: true, explanation: 'Exacto: subir masa requiere energía potencial gravitatoria y sin regeneración esa energía se pierde en calor.' },
      { label: 'La altitud evapora el litio sólido de las celdas.', correct: false, explanation: 'Las celdas selladas de iones de litio no se evaporan por altitud urbana.' },
      { label: 'El aire limpio de montaña frena los motores eléctricos.', correct: false, explanation: 'De hecho, menor densidad del aire reduce ligeramente la resistencia aerodinámica.' },
    ],
  },
  {
    id: 'dc4',
    title: 'Agua turbia tras lluvia intensa',
    scene: 'Un sensor rural reporta picos de turbidez 2 horas después de lluvias, pero solo en la estación río abajo.',
    clues: [
      'La estación río arriba mantiene niveles estables.',
      'Entre ambas estaciones se taló recientemente una franja ribereña.',
      'No hay fábricas químicas en ese tramo.',
    ],
    question: '¿Cuál es la explicación respaldada por la evidencia?',
    options: [
      { label: 'Vertimiento industrial invisible.', correct: false, explanation: 'La pista indica que no hay instalaciones químicas en ese tramo.' },
      { label: 'Erosión del suelo sin cobertura vegetal arrastra sedimentos hacia el cauce al llover.', correct: true, explanation: 'Correcto: sin raíces ribereñas, la escorrentía arrastra partículas sólidas incrementando la turbidez.' },
      { label: 'El sensor se descalibra únicamente cuando llueve río abajo.', correct: false, explanation: 'La correlación temporal con la lluvia y la tala apunta a escorrentía de sedimentos.' },
    ],
  },
];

export interface IdeaFactoryRound {
  id: string;
  need: string;
  technology: string;
  constraint: string;
  options: {
    title: string;
    pitch: string;
    score: number;
    feedback: string;
  }[];
}

export const IDEA_FACTORY_ROUNDS: IdeaFactoryRound[] = [
  {
    id: 'if1',
    need: 'Reducir filas en comedores universitarios',
    technology: 'Códigos QR + predicción de demanda',
    constraint: 'Sin exigir tarjetas de crédito a los estudiantes',
    options: [
      {
        title: 'Menú anticipado por QR con pago en recarga en efectivo o billetera local',
        pitch: 'Los estudiantes reservan su turno de almuerzo entre clases y retiran en 45 segundos.',
        score: 95,
        feedback: '¡Brillante! Resuelve la restricción de medios de pago y ataca directamente la congestión con predicción.',
      },
      {
        title: 'Comprar un robot humanoide importado para servir sopas',
        pitch: 'Un robot costoso que requiere mantenimiento especializado.',
        score: 35,
        feedback: 'Costo desproporcionado frente al problema; no aprovecha la predicción ni resuelve pagos.',
      },
      {
        title: 'App exclusiva con suscripción anual en dólares',
        pitch: 'Cobra membresía internacional para usar el comedor.',
        score: 20,
        feedback: 'Viola la restricción clave y genera rechazo en el segmento estudiantil.',
      },
    ],
  },
  {
    id: 'if2',
    need: 'Capacitar operarios en seguridad industrial sin detener la planta',
    technology: 'Micro-simulaciones móviles interactivas',
    constraint: 'Turnos de máximo 5 minutos diarios',
    options: [
      {
        title: 'Retos diarios gamificados de 4 minutos en estación de relevo',
        pitch: 'Simula incidentes reales en tablet compartida antes de iniciar turno.',
        score: 95,
        feedback: 'Excelente ajuste: cumple los 5 minutos, no detiene producción y refuerza retención práctica.',
      },
      {
        title: 'Manual PDF de 240 páginas enviado por correo',
        pitch: 'Lectura extensa fuera del horario laboral.',
        score: 25,
        feedback: 'Baja adherencia y nula interacción práctica para roles operativos.',
      },
      {
        title: 'Seminario presencial de 8 horas cada lunes',
        pitch: 'Detiene toda la línea de producción semanalmente.',
        score: 30,
        feedback: 'Incumple directamente la restricción operativa de no detener la planta.',
      },
    ],
  },
  {
    id: 'if3',
    need: 'Impulsar ventas de artesanos rurales en ciudades principales',
    technology: 'Trazabilidad digital y comercio electrónico',
    constraint: 'Presupuesto de mercadeo inicial muy bajo',
    options: [
      {
        title: 'Etiqueta QR con historia del artesano + alianzas con tiendas de diseño locales',
        pitch: 'Cada pieza conecta emocionalmente con su origen y se distribuye en puntos ya visitados.',
        score: 95,
        feedback: 'Gran pensamiento lateral: convierte el origen auténtico en motor orgánico de mercadeo de bajo costo.',
      },
      {
        title: 'Pauta televisiva nacional en horario estelar',
        pitch: 'Comerciales masivos de alto costo.',
        score: 25,
        feedback: 'Agota el presupuesto de inmediato sin segmentación eficiente.',
      },
      {
        title: 'Vender sin fotografías ni historia como producto genérico',
        pitch: 'Publicación simple sin diferenciación.',
        score: 40,
        feedback: 'Pierde el valor cultural que justifica un precio justo para el artesano.',
      },
    ],
  },
];

export interface CeoDilemma {
  id: string;
  quarter: string;
  title: string;
  scenario: string;
  choices: {
    label: string;
    effects: { capital: number; innovation: number; talent: number; reputation: number };
    feedback: string;
  }[];
}

export const CEO_DILEMMAS: CeoDilemma[] = [
  {
    id: 'ceo1',
    quarter: 'Trimestre 1',
    title: 'Presupuesto de Transformación Digital',
    scenario: 'Tu empresa mediana tiene utilidades estables, pero sus procesos de inventario siguen en hojas manuales lentas.',
    choices: [
      {
        label: 'Invertir en automatización en la nube y capacitar al equipo actual',
        effects: { capital: -12, innovation: 22, talent: 15, reputation: 8 },
        feedback: 'Inversión inteligente: aunque baja el capital a corto plazo, eleva innovación y compromiso del talento.',
      },
      {
        label: 'No cambiar nada y repartir todo el excedente este mes',
        effects: { capital: 12, innovation: -18, talent: -10, reputation: -5 },
        feedback: 'Liquidez inmediata, pero la deuda tecnológica comienza a frenar tu competitividad.',
      },
    ],
  },
  {
    id: 'ceo2',
    quarter: 'Trimestre 2',
    title: 'Crisis de rotación en Talento Humano',
    scenario: 'El área de desarrollo y mercadeo reporta sobrecarga por metas agresivas.',
    choices: [
      {
        label: 'Implementar analítica de bienestar, horarios flexibles y metas realistas',
        effects: { capital: -8, innovation: 10, talent: 24, reputation: 14 },
        feedback: 'La retención sube y mejora tu marca empleadora para atraer talento clave.',
      },
      {
        label: 'Aumentar presión y exigir horas extra obligatorias sin compensación',
        effects: { capital: 8, innovation: -10, talent: -28, reputation: -18 },
        feedback: 'Dos líderes clave renuncian; el clima laboral y la reputación sufren un golpe fuerte.',
      },
    ],
  },
  {
    id: 'ceo3',
    quarter: 'Trimestre 3',
    title: 'Alianza de Economía Circular',
    scenario: 'Una startup de reciclaje propone rediseñar tus empaques para hacerlos 100% reutilizables.',
    choices: [
      {
        label: 'Lanzar piloto sostenible con sello transparente para consumidores',
        effects: { capital: -10, innovation: 18, talent: 10, reputation: 22 },
        feedback: 'Los clientes valoran la coherencia ambiental y las ventas orgánicas crecen.',
      },
      {
        label: 'Hacer una campaña publicitaria "verde" sin cambiar el empaque real',
        effects: { capital: -4, innovation: -5, talent: -8, reputation: -26 },
        feedback: 'Los consumidores detectan el greenwashing rápidamente; la confianza cae drásticamente.',
      },
    ],
  },
  {
    id: 'ceo4',
    quarter: 'Trimestre 4',
    title: 'Adopción de Inteligencia Artificial',
    scenario: 'Un competidor lanzó atención asistida por IA. Tu junta exige una respuesta.',
    choices: [
      {
        label: 'Implementar IA como copiloto supervisado por humanos con ética de datos',
        effects: { capital: -10, innovation: 24, talent: 12, reputation: 14 },
        feedback: 'Combinas eficiencia tecnológica con criterio humano y protección de datos.',
      },
      {
        label: 'Reemplazar sin pruebas a todo el equipo de servicio por un bot genérico',
        effects: { capital: 10, innovation: 5, talent: -22, reputation: -22 },
        feedback: 'Los errores sin supervisión frustran a los clientes y dañan la cultura interna.',
      },
    ],
  },
  {
    id: 'ceo5',
    quarter: 'Trimestre 5',
    title: 'Expansión a Comercio Electrónico Regional',
    scenario: 'Recibes pedidos frecuentes desde otras ciudades de Colombia.',
    choices: [
      {
        label: 'Optimizar logística local, pagos seguros y seguimiento en tiempo real',
        effects: { capital: 18, innovation: 12, talent: 6, reputation: 16 },
        feedback: 'Expansión sólida respaldada por cumplimiento confiable y experiencia de cliente.',
      },
      {
        label: 'Abrir ventas masivas sin resolver tiempos de entrega ni soporte',
        effects: { capital: 14, innovation: -4, talent: -10, reputation: -20 },
        feedback: 'Los retrasos generan reclamos masivos y devoluciones costosas.',
      },
    ],
  },
];

export interface MarketingChallenge {
  id: string;
  product: string;
  segment: string;
  budget: string;
  channels: { id: string; label: string; score: number; reason: string }[];
  messages: { id: string; label: string; score: number; reason: string }[];
}

export const MARKETING_CHALLENGES: MarketingChallenge[] = [
  {
    id: 'mk1',
    product: 'Café de especialidad colombiano por suscripción',
    segment: 'Profesionales jóvenes en Bogotá y Medellín (24–38 años) que teletrabajan',
    budget: 'Moderado · Enfoque en conversión y retención',
    channels: [
      { id: 'c1', label: 'Contenido corto en redes + comunidad de creadores + WhatsApp Business', score: 50, reason: 'Canal ideal para demostrar preparación en casa y facilitar suscripción directa.' },
      { id: 'c2', label: 'Vallas en autopistas rurales sin código ni sitio web', score: 15, reason: 'Alto costo y difícil medición para una suscripción digital.' },
      { id: 'c3', label: 'Volantes impresos repartidos al azar en centros comerciales', score: 20, reason: 'Baja segmentación frente a compradores habituales de café de origen.' },
    ],
    messages: [
      { id: 'm1', label: '"Recibe cada mes café recién tostado de fincas locales listo para tus mañanas de enfoque"', score: 50, reason: 'Conecta origen, frescura y beneficio concreto para su rutina diaria.' },
      { id: 'm2', label: '"El café más barato del mercado sin importar el sabor"', score: 15, reason: 'Contradice el posicionamiento de especialidad y destruye margen.' },
    ],
  },
  {
    id: 'mk2',
    product: 'Software de facturación y nómina simplificada para PyMEs',
    segment: 'Gerentes y contadores de pequeñas empresas comerciales',
    budget: 'Medio · Enfoque B2B de confianza',
    channels: [
      { id: 'c1', label: 'Webinars prácticos + LinkedIn + alianzas con cámaras de comercio', score: 50, reason: 'Construye autoridad técnica donde los tomadores de decisión B2B buscan soluciones.' },
      { id: 'c2', label: 'Transmisiones de videojuegos en vivo', score: 10, reason: 'Desajuste total entre audiencia y necesidad empresarial.' },
      { id: 'c3', label: 'Solo carteles en paradas de bus', score: 20, reason: 'Un software B2B requiere demostración de confianza y prueba guiada.' },
    ],
    messages: [
      { id: 'm1', label: '"Ahorra 6 horas semanales en cierres contables y cumple normativa al día"', score: 50, reason: 'Cuantifica ahorro de tiempo y reduce riesgo operativo, claves en B2B.' },
      { id: 'm2', label: '"Tenemos botones de muchos colores"', score: 15, reason: 'Irrelevante frente al dolor real del contador o gerente.' },
    ],
  },
  {
    id: 'mk3',
    product: 'Tenis urbanos fabricados con caucho reciclado',
    segment: 'Consumidores conscientes de moda sostenible (18–32 años)',
    budget: 'Ajustado · Enfoque en prueba social y propósito',
    channels: [
      { id: 'c1', label: 'Video documental del proceso circular + embajadores locales + tienda online ágil', score: 50, reason: 'La transparencia del impacto real genera credibilidad y viralidad orgánica.' },
      { id: 'c2', label: 'Directorio telefónico impreso', score: 5, reason: 'Canal obsoleto para este segmento.' },
    ],
    messages: [
      { id: 'm1', label: '"Cada par recupera 400 g de caucho industrial con diseño durable y verificable"', score: 50, reason: 'Combina dato verificable de sostenibilidad con estilo y durabilidad.' },
      { id: 'm2', label: '"Compra estos tenis porque sí"', score: 10, reason: 'Carece de propuesta de valor y diferenciación.' },
    ],
  },
];

export interface TruthOrMythItem {
  id: string;
  claim: string;
  category: string;
  isTrue: boolean;
  explanation: string;
}

export const TRUTH_OR_MYTH_ITEMS: TruthOrMythItem[] = [
  {
    id: 'tm1',
    claim: 'Los seres humanos solo utilizamos el 10% de nuestro cerebro en la vida diaria.',
    category: 'Neurociencia',
    isTrue: false,
    explanation: 'Engaño/Mito: estudios de neuroimagen muestran que casi todas las áreas cerebrales están activas incluso en tareas simples o durante el sueño.',
  },
  {
    id: 'tm2',
    claim: 'Las pruebas A/B permiten comparar dos versiones de un producto midiendo comportamiento real en lugar de suposiciones.',
    category: 'Investigación y Mercadeo',
    isTrue: true,
    explanation: 'Verdad: son experimentos controlados estándar en transformación digital y comercio electrónico.',
  },
  {
    id: 'tm3',
    claim: 'En ciencia, una "teoría" significa simplemente una corazonada sin pruebas.',
    category: 'Método Científico',
    isTrue: false,
    explanation: 'Engaño/Mito: en ciencia, una teoría (como la relatividad o la teoría microbiana) es una explicación robusta respaldada por miles de evidencias.',
  },
  {
    id: 'tm4',
    claim: 'La inteligencia artificial actual requiere datos de calidad; datos sesgados producen decisiones sesgadas.',
    category: 'Tecnología e IA',
    isTrue: true,
    explanation: 'Verdad: los modelos aprenden patrones de sus datos de entrenamiento, por eso la auditoría y calidad de datos son esenciales.',
  },
  {
    id: 'tm5',
    claim: 'Un estudio con 5 encuestados elegidos al azar garantiza 99% de precisión nacional.',
    category: 'Estadística',
    isTrue: false,
    explanation: 'Engaño/Mito: muestras diminutas generan márgenes de error enormes y no representan una población diversa.',
  },
  {
    id: 'tm6',
    claim: 'Las tecnologías blandas incluyen metodologías de gestión, organización y formación, no solo máquinas.',
    category: 'Tecnología Empresarial',
    isTrue: true,
    explanation: 'Verdad: la tecnología abarca tanto artefactos físicos (dura) como saberes organizacionales y procesos (blanda).',
  },
];
