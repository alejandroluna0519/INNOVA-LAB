import type { IdeaActivityMode, IdeaProposal, IdeaRatings } from '../types/innova.ts';

export interface GeneratorSlotItem {
  id: string;
  label: string;
  hint: string;
}

export interface GeneratorCombo {
  product: GeneratorSlotItem;
  problem: GeneratorSlotItem;
  condition: GeneratorSlotItem;
}

export const GENERATOR_PRODUCTS: GeneratorSlotItem[] = [
  { id: 'prod-backpack', label: 'Mochila urbana', hint: 'Uso diario en transporte y campus' },
  { id: 'prod-coffee', label: 'Cafetera de barrio', hint: 'Experiencia sensorial y ritual matutino' },
  { id: 'prod-sneakers', label: 'Tenis deportivos', hint: 'Movimiento, energía y desgaste físico' },
  { id: 'prod-packaging', label: 'Caja de envíos', hint: 'Logística de última milla y empaques' },
  { id: 'prod-umbrella', label: 'Paraguas plegable', hint: 'Objeto olvidado que solo brilla bajo lluvia' },
  { id: 'prod-mirror', label: 'Espejo de tienda', hint: 'Decisión de compra y prueba presencial' },
  { id: 'prod-card', label: 'Tarjeta de fidelidad', hint: 'Hábitos de recompra y comunidad' },
  { id: 'prod-desk', label: 'Escritorio portátil', hint: 'Trabajo híbrido en espacios pequeños' },
  { id: 'prod-bottle', label: 'Botella reutilizable', hint: 'Hidratación, salud y sostenibilidad' },
  { id: 'prod-menu', label: 'Menú de restaurante', hint: 'Primer punto de decisión del comensal' },
];

export const GENERATOR_PROBLEMS: GeneratorSlotItem[] = [
  { id: 'prob-wait', label: 'Filas y esperas aburridas', hint: 'El cliente pierde paciencia antes de pagar' },
  { id: 'prob-waste', label: 'Desperdicio al final del día', hint: 'Recursos valiosos terminan en la basura' },
  { id: 'prob-return', label: 'Baja tasa de recompra', hint: 'Compran una vez y olvidan la marca' },
  { id: 'prob-energy', label: 'Consumo excesivo de energía', hint: 'Costos altos e impacto ambiental negativo' },
  { id: 'prob-loneliness', label: 'Desconexión en trabajo remoto', hint: 'Equipos aislados sin sentido de pertenencia' },
  { id: 'prob-trust', label: 'Desconfianza al comprar en línea', hint: 'Miedo a que el producto no cumpla' },
  { id: 'prob-space', label: 'Falta de espacio en hogares pequeños', hint: 'Objetos voluminosos estorban' },
  { id: 'prob-focus', label: 'Distracción constante por pantallas', hint: 'Dificultad para concentrarse 25 minutos' },
  { id: 'prob-rain', label: 'Caos logístico en días de lluvia', hint: 'Entregas lentas y bajas ventas presenciales' },
  { id: 'prob-onboarding', label: 'Curva de aprendizaje lenta', hint: 'Usuarios abandonan antes de entender el valor' },
];

export const GENERATOR_CONDITIONS: GeneratorSlotItem[] = [
  { id: 'cond-zero', label: 'Debe costar $0 extra al usuario final', hint: 'Finánciate con alianzas o ahorro operativo' },
  { id: 'cond-10sec', label: 'Debe usarse en menos de 10 segundos', hint: 'Cero fricción o registros largos' },
  { id: 'cond-no-app', label: 'Sin descargar ninguna aplicación móvil', hint: 'Físico, QR, WhatsApp o web instantánea' },
  { id: 'cond-shared', label: 'Funciona mejor si lo comparten dos desconocidos', hint: 'Efecto red comunitario' },
  { id: 'cond-circular', label: 'Su residuo se convierte en materia prima', hint: 'Economía circular desde el diseño' },
  { id: 'cond-game', label: 'Incluye una mecánica de juego o reto diario', hint: 'Micro-recompensa y sorpresa' },
  { id: 'cond-kids', label: 'Tan simple que un niño de 8 años lo explica', hint: 'Claridad radical según Jack Foster' },
  { id: 'cond-night', label: 'Opera únicamente en horario nocturno', hint: 'Aprovecha infraestructura ociosa' },
  { id: 'cond-rent', label: 'Modelo de suscripción o préstamo, nunca venta', hint: 'Pago por uso en vez de propiedad' },
  { id: 'cond-local', label: 'Hecho 100% con aliados del mismo barrio', hint: 'Cadena hiperlocal de valor' },
];

export interface CreativeChallengeItem {
  id: string;
  category: 'Cotidiano' | 'Empresarial';
  title: string;
  scenario: string;
  targetGoal: string;
  sparkAngles: string[];
}

export const CREATIVE_CHALLENGES: CreativeChallengeItem[] = [
  {
    id: 'cc-cafe',
    category: 'Empresarial',
    title: 'La cafetería vacía entre 2:00 p. m. y 5:00 p. m.',
    scenario: 'Un café de especialidad vende muy bien en la mañana, pero en la tarde sus mesas quedan vacías aunque sigue pagando arriendo, energía y personal.',
    targetGoal: 'Atraer tráfico rentable en horas valle sin bajar la calidad ni regalar el producto.',
    sparkAngles: [
      'Convertir mesas en micro-salas de enfoque o lectura silenciosa',
      'Pase vespertino con bebida + reto creativo',
      'Alianza con librerías o clubes de idiomas locales',
    ],
  },
  {
    id: 'cc-bus',
    category: 'Cotidiano',
    title: 'Esperar el transporte en hora pico sin frustración',
    scenario: 'Miles de estudiantes y trabajadores pasan 25 minutos diarios esperando transporte bajo incertidumbre, mirando el reloj con estrés.',
    targetGoal: 'Transformar ese tiempo muerto en una experiencia útil, social o relajante.',
    sparkAngles: [
      'Micro-aprendizaje de 3 minutos en pantalla o audio',
      'Intercambio rápido de libros o reseñas de barrio',
      'Semáforo colaborativo en tiempo real de ocupación',
    ],
  },
  {
    id: 'cc-store',
    category: 'Empresarial',
    title: 'Tienda de ropa con demasiadas devoluciones por talla',
    scenario: 'Una marca emergente pierde el 28% de sus envíos en cambios porque los clientes no confían en la guía de tallas en centímetros.',
    targetGoal: 'Reducir devoluciones a la mitad generando confianza desde la primera compra.',
    sparkAngles: [
      'Comparador contra una prenda que ya amas en tu clóset',
      'Prueba grupal en puntos de barrio con embajadores',
      'Video corto con cuerpos reales de distintas estaturas',
    ],
  },
  {
    id: 'cc-super',
    category: 'Cotidiano',
    title: 'Frutas maduras que nadie compra a última hora',
    scenario: 'Cada noche, mercados y fruterías botan kilos de fruta perfectamente comestible solo porque tiene pequeñas manchas visuales.',
    targetGoal: 'Rescatar ese alimento con un formato atractivo que genere ingresos extra.',
    sparkAngles: [
      'Kit sorpresa "listo para batido o postre" a mitad de precio',
      'Alianza con estudiantes que viven solos',
      'Deshidratado o mermelada artesanal hecha en vivo',
    ],
  },
  {
    id: 'cc-team',
    category: 'Empresarial',
    title: 'Reuniones laborales largas sin decisiones claras',
    scenario: 'Una empresa mediana pierde 12 horas semanales por empleado en juntas repetitivas donde todos hablan y casi nada se ejecuta.',
    targetGoal: 'Recortar el tiempo de reunión en 50% manteniendo alineación y energía.',
    sparkAngles: [
      'Reuniones de pie de 12 minutos con reloj visible',
      'Nota de audio previa de 90 segundos antes de entrar',
      'Rol rotativo de "abogado de la simplicidad"',
    ],
  },
  {
    id: 'cc-campus',
    category: 'Cotidiano',
    title: 'Objetos olvidados que se acumulan cada semestre',
    scenario: 'Termos, cargadores, sombrillas y cuadernos terminan en cajas polvorientas de objetos perdidos sin volver a sus dueños.',
    targetGoal: 'Crear un sistema ingenioso para devolver objetos o darles segunda vida útil.',
    sparkAngles: [
      'Etiqueta humorística con micro-recompensa en café',
      'Subasta relámpago solidaria al final de cada mes',
      'Muro fotográfico automático por categoría',
    ],
  },
];

export type ConceptEmblemId =
  | 'bicycle'
  | 'coffee'
  | 'drone'
  | 'cactus'
  | 'book'
  | 'solar'
  | 'headphones'
  | 'umbrella'
  | 'vending'
  | 'compass'
  | 'seed'
  | 'clock'
  | 'backpack'
  | 'mirror'
  | 'honeycomb'
  | 'rocket';

export interface ConceptToken {
  id: string;
  name: string;
  domain: string;
  emblem: ConceptEmblemId;
  accent: 'cyan' | 'purple' | 'emerald' | 'blue';
}

export interface UnimaginablePair {
  id: string;
  left: ConceptToken;
  right: ConceptToken;
  fusionQuestion: string;
}

export const CONCEPT_POOL_LEFT: ConceptToken[] = [
  { id: 'c-bike', name: 'Bicicleta urbana', domain: 'Movilidad limpia', emblem: 'bicycle', accent: 'cyan' },
  { id: 'c-coffee', name: 'Taza de espresso', domain: 'Ritual y energía', emblem: 'coffee', accent: 'purple' },
  { id: 'c-book', name: 'Libro antiguo', domain: 'Memoria y narrativa', emblem: 'book', accent: 'blue' },
  { id: 'c-umbrella', name: 'Paraguas de bolsillo', domain: 'Protección climática', emblem: 'umbrella', accent: 'cyan' },
  { id: 'c-backpack', name: 'Morral escolar', domain: 'Carga cotidiana', emblem: 'backpack', accent: 'emerald' },
  { id: 'c-clock', name: 'Reloj de arena', domain: 'Tiempo tangible', emblem: 'clock', accent: 'purple' },
  { id: 'c-mirror', name: 'Espejo inteligente', domain: 'Identidad y reflejo', emblem: 'mirror', accent: 'blue' },
  { id: 'c-seed', name: 'Semilla nativa', domain: 'Vida que brota', emblem: 'seed', accent: 'emerald' },
];

export const CONCEPT_POOL_RIGHT: ConceptToken[] = [
  { id: 'c-drone', name: 'Enjambre de drones', domain: 'Automatización aérea', emblem: 'drone', accent: 'blue' },
  { id: 'c-cactus', name: 'Cactus del desierto', domain: 'Resiliencia extrema', emblem: 'cactus', accent: 'emerald' },
  { id: 'c-solar', name: 'Panel solar flexible', domain: 'Energía autónoma', emblem: 'solar', accent: 'cyan' },
  { id: 'c-vending', name: 'Máquina expendedora 24/7', domain: 'Autoservicio inmediato', emblem: 'vending', accent: 'purple' },
  { id: 'c-headphones', name: 'Audio binaural 3D', domain: 'Inmersión sonora', emblem: 'headphones', accent: 'purple' },
  { id: 'c-compass', name: 'Brújula magnética', domain: 'Orientación sin GPS', emblem: 'compass', accent: 'cyan' },
  { id: 'c-honey', name: 'Colmena colaborativa', domain: 'Arquitectura modular', emblem: 'honeycomb', accent: 'emerald' },
  { id: 'c-rocket', name: 'Cápsula espacial', domain: 'Ingeniería minimalista', emblem: 'rocket', accent: 'blue' },
];

export const UNIMAGINABLE_PAIRS: UnimaginablePair[] = CONCEPT_POOL_LEFT.map((left, idx) => {
  const right = CONCEPT_POOL_RIGHT[idx % CONCEPT_POOL_RIGHT.length];
  return {
    id: `pair-${left.id}-${right.id}`,
    left,
    right,
    fusionQuestion: `¿Qué producto o servicio nace si combinas "${left.name}" con "${right.name}"?`,
  };
});

export interface ImpossibleCompanyCase {
  id: string;
  companyName: string;
  sector: string;
  predicament: string;
  hardConstraint: string;
  lateralShifts: string[];
}

export const IMPOSSIBLE_COMPANY_CASES: ImpossibleCompanyCase[] = [
  {
    id: 'imp-hotel',
    companyName: 'Hotel Mirador Cero',
    sector: 'Turismo sostenible',
    predicament: 'Tiene 40 habitaciones vacías los días lunes y martes, pero su política prohíbe bajar tarifas para no dañar su prestigio.',
    hardConstraint: 'No puedes hacer descuentos en la noche de hotel.',
    lateralShifts: [
      '¿Y si no vendes noches de sueño, sino experiencias creativas de 24 horas?',
      '¿Y si empresas pagan por usar habitaciones como estudios de concentración?',
      '¿Y si el huésped paga el precio completo pero recibe valor aliado de la ciudad?',
    ],
  },
  {
    id: 'imp-cinema',
    companyName: 'Cine Estrella',
    sector: 'Entretenimiento',
    predicament: 'Las plataformas de streaming redujeron su asistencia entre semana al 18%, pero las salas tienen sonido e imagen de nivel mundial.',
    hardConstraint: 'Los estrenos de Hollywood solo llegan los jueves y no puedes cambiar las fechas.',
    lateralShifts: [
      '¿Y si proyectas finales de videojuegos, conciertos o podcasts en vivo?',
      '¿Y si el público vota la película clásica 48 horas antes?',
      '¿Y si la sala se transforma en club de debate interactivo?',
    ],
  },
  {
    id: 'imp-gym',
    companyName: 'Pulso Fit',
    sector: 'Salud y bienestar',
    predicament: 'El 65% de los inscritos abandona el gimnasio al tercer mes por pereza, haciendo caer las renovaciones.',
    hardConstraint: 'No puedes contratar más entrenadores personales ni regalar mensualidades.',
    lateralShifts: [
      '¿Y si entrenar desbloquea donaciones reales o energía para el barrio?',
      '¿Y si vinculas parejas aleatorias de responsabilidad cada semana?',
      '¿Y si los primeros 20 minutos son un reto cooperativo tipo videojuego?',
    ],
  },
  {
    id: 'imp-library',
    companyName: 'Librería Papel Vivo',
    sector: 'Cultura y comercio',
    predicament: 'Los clientes entran, fotografían las portadas de los libros y luego los compran más baratos en línea.',
    hardConstraint: 'No puedes prohibir teléfonos ni igualar precios de gigantes digitales.',
    lateralShifts: [
      '¿Y si vendes libros "a ciegas" con pistas escritas a mano y curaduría humana?',
      '¿Y si el ticket de entrada incluye crédito para libro o bebida?',
      '¿Y si cada libro incluye acceso a una tertulia secreta con lectores locales?',
    ],
  },
  {
    id: 'imp-farm',
    companyName: 'Cosecha Andina',
    sector: 'Agroindustria',
    predicament: 'Una tormenta retrasó el transporte y tienen 2 toneladas de tomates maduros que durarán máximo 48 horas antes de perderse.',
    hardConstraint: 'El mercado mayorista habitual ya cerró pedidos hasta la próxima semana.',
    lateralShifts: [
      '¿Y si lanzas un festival exprés de salsa casera en conjuntos residenciales?',
      '¿Y si restaurantes locales crean un "menú relámpago de rescate" hoy mismo?',
      '¿Y si entregas cajas a oficinas con receta en código QR de 1 minuto?',
    ],
  },
];

export interface RecognitionDefinition {
  id: string;
  title: string;
  description: string;
  accent: 'cyan' | 'purple' | 'emerald' | 'blue';
}

export const IDEA_LAB_RECOGNITIONS: RecognitionDefinition[] = [
  {
    id: 'first_spark',
    title: 'Chispa Inicial',
    description: 'Guarda tu primera propuesta en el Laboratorio de Ideas.',
    accent: 'emerald',
  },
  {
    id: 'combo_alchemist',
    title: 'Alquimista de Conceptos',
    description: 'Crea una propuesta en Generador de Ideas o Combina lo Inimaginable.',
    accent: 'cyan',
  },
  {
    id: 'lateral_solver',
    title: 'Mente Disruptiva',
    description: 'Resuelve un Reto Creativo o un caso de Empresa Imposible.',
    accent: 'purple',
  },
  {
    id: 'foster_architect',
    title: 'Arquitecto Foster',
    description: 'Completa y guarda un recorrido de los Cinco Pasos para Crear.',
    accent: 'blue',
  },
  {
    id: 'sprint_thinker',
    title: 'Velocista Creativo',
    description: 'Guarda una propuesta mientras el temporizador opcional está activo.',
    accent: 'cyan',
  },
  {
    id: 'idea_critic',
    title: 'Curador de Impacto',
    description: 'Califica al menos 2 propuestas según Creatividad, Utilidad y Viabilidad.',
    accent: 'emerald',
  },
];

export interface CreativeRankInfo {
  title: string;
  minPoints: number;
  nextPoints: number | null;
}

export const CREATIVE_RANKS: CreativeRankInfo[] = [
  { title: 'Observador Curioso', minPoints: 0, nextPoints: 100 },
  { title: 'Explorador Lateral', minPoints: 100, nextPoints: 250 },
  { title: 'Inventor Ágil', minPoints: 250, nextPoints: 450 },
  { title: 'Estratega Creativo', minPoints: 450, nextPoints: 700 },
  { title: 'Maestro Jack Foster', minPoints: 700, nextPoints: null },
];

export function rollRandomItem<T extends { id: string }>(pool: T[], excludeId?: string): T {
  const candidates = excludeId && pool.length > 1 ? pool.filter((item) => item.id !== excludeId) : pool;
  return candidates[Math.floor(Math.random() * candidates.length)] ?? pool[0];
}

export function rollGeneratorCombo(
  current?: GeneratorCombo,
  locks?: { product?: boolean; problem?: boolean; condition?: boolean }
): GeneratorCombo {
  return {
    product:
      locks?.product && current
        ? current.product
        : rollRandomItem(GENERATOR_PRODUCTS, current?.product.id),
    problem:
      locks?.problem && current
        ? current.problem
        : rollRandomItem(GENERATOR_PROBLEMS, current?.problem.id),
    condition:
      locks?.condition && current
        ? current.condition
        : rollRandomItem(GENERATOR_CONDITIONS, current?.condition.id),
  };
}

export function normalizeRatings(ratings: IdeaRatings): IdeaRatings {
  const clamp = (n: number) => Math.max(0, Math.min(5, Math.round(n)));
  return {
    creativity: clamp(ratings.creativity),
    utility: clamp(ratings.utility),
    viability: clamp(ratings.viability),
  };
}

export function evaluateIdeaRatings(ratings?: IdeaRatings): {
  isComplete: boolean;
  hasAnyRating: boolean;
  average: number;
  percent: number;
  verdict: string;
} {
  if (!ratings) {
    return { isComplete: false, hasAnyRating: false, average: 0, percent: 0, verdict: 'Sin calificar' };
  }
  const { creativity, utility, viability } = normalizeRatings(ratings);
  const hasAnyRating = creativity > 0 || utility > 0 || viability > 0;
  const isComplete = creativity > 0 && utility > 0 && viability > 0;

  if (!hasAnyRating) {
    return { isComplete: false, hasAnyRating: false, average: 0, percent: 0, verdict: 'Sin calificar' };
  }

  const activeCount = [creativity, utility, viability].filter((v) => v > 0).length;
  const sum = creativity + utility + viability;
  const average = Number((sum / (isComplete ? 3 : activeCount)).toFixed(1));
  const percent = Math.round((average / 5) * 100);

  let verdict = 'Idea en evolución';
  if (average >= 4.4) verdict = 'Alto potencial innovador';
  else if (average >= 3.5) verdict = 'Propuesta sólida';
  else if (average >= 2.5) verdict = 'Necesita refinamiento';

  return { isComplete, hasAnyRating, average, percent, verdict };
}

export function calculateIdeaLabPoints(params: {
  mode: IdeaActivityMode;
  timedActive: boolean;
  timeLeftSeconds: number;
  ideaLength: number;
}): { total: number; base: number; sprintBonus: number; depthBonus: number } {
  const baseByMode: Record<IdeaActivityMode, number> = {
    generator: 50,
    challenge: 55,
    combine: 60,
    impossible: 65,
    'five-steps': 75,
  };
  const base = baseByMode[params.mode];
  const sprintBonus = params.timedActive && params.timeLeftSeconds > 0 ? 25 : 0;
  const depthBonus = params.ideaLength >= 65 ? 15 : 0;
  return {
    base,
    sprintBonus,
    depthBonus,
    total: base + sprintBonus + depthBonus,
  };
}

export function computeLabStatsFromIdeas(savedIdeas: IdeaProposal[]): {
  totalPoints: number;
  rank: CreativeRankInfo;
  rankProgressPercent: number;
  unlockedRecognitions: string[];
  ratedCount: number;
  averageQuality: number;
} {
  let totalPoints = 0;
  let ratedCount = 0;
  let qualitySum = 0;

  const modesUsed = new Set<IdeaActivityMode>();
  let usedTimer = false;

  for (const idea of savedIdeas) {
    const mode: IdeaActivityMode = idea.activityMode ?? 'five-steps';
    modesUsed.add(mode);
    if (idea.timedBonus) usedTimer = true;

    const evalResult = evaluateIdeaRatings(idea.ratings);
    if (evalResult.isComplete) {
      ratedCount += 1;
      qualitySum += evalResult.average;
    }

    const basePoints = idea.earnedPoints ?? 50;
    const ratingPoints = evalResult.isComplete ? 15 : 0;
    totalPoints += basePoints + ratingPoints;
  }

  let rank = CREATIVE_RANKS[0];
  for (const r of CREATIVE_RANKS) {
    if (totalPoints >= r.minPoints) rank = r;
  }

  const rankProgressPercent =
    rank.nextPoints === null
      ? 100
      : Math.min(
          100,
          Math.round(((totalPoints - rank.minPoints) / (rank.nextPoints - rank.minPoints)) * 100)
        );

  const unlockedRecognitions: string[] = [];
  if (savedIdeas.length >= 1) unlockedRecognitions.push('first_spark');
  if (modesUsed.has('generator') || modesUsed.has('combine')) {
    unlockedRecognitions.push('combo_alchemist');
  }
  if (modesUsed.has('challenge') || modesUsed.has('impossible')) {
    unlockedRecognitions.push('lateral_solver');
  }
  if (modesUsed.has('five-steps')) {
    unlockedRecognitions.push('foster_architect');
  }
  if (usedTimer) unlockedRecognitions.push('sprint_thinker');
  if (ratedCount >= 2) unlockedRecognitions.push('idea_critic');

  return {
    totalPoints,
    rank,
    rankProgressPercent,
    unlockedRecognitions,
    ratedCount,
    averageQuality: ratedCount > 0 ? Number((qualitySum / ratedCount).toFixed(1)) : 0,
  };
}

export function getActivityModeLabel(mode?: IdeaActivityMode): string {
  switch (mode) {
    case 'generator':
      return 'Generador de Ideas';
    case 'challenge':
      return 'Reto Creativo';
    case 'combine':
      return 'Combina lo Inimaginable';
    case 'impossible':
      return 'Empresa Imposible';
    case 'five-steps':
    default:
      return 'Cinco Pasos para Crear';
  }
}

export function pickRandomActivityMode(current?: IdeaActivityMode): IdeaActivityMode {
  const modes: IdeaActivityMode[] = ['generator', 'challenge', 'combine', 'impossible', 'five-steps'];
  const pool = current ? modes.filter((m) => m !== current) : modes;
  return pool[Math.floor(Math.random() * pool.length)];
}
