import type {
  RecybotAssemblySlotId,
  RecybotCategory,
  RecybotCompartmentCounts,
  RecybotCompartmentLevels,
  RecybotComponentDef,
  RecybotPerformanceTier,
  RecybotWasteItem,
} from '../types/recybot.ts';

export const COMPARTMENT_MAX_FILL = 100;
export const FILL_STEP_PERCENT = 25;
export const TIMED_CHALLENGE_SECONDS = 60;

export const CATEGORY_META: Record<
  RecybotCategory,
  {
    id: RecybotCategory;
    label: string;
    shortLabel: string;
    keyHint: string;
    description: string;
  }
> = {
  plastico: {
    id: 'plastico',
    label: 'Plástico',
    shortLabel: 'Plástico',
    keyHint: '1',
    description: 'Envases, botellas PET, tapas y empaques plásticos limpios.',
  },
  papel: {
    id: 'papel',
    label: 'Papel',
    shortLabel: 'Papel',
    keyHint: '2',
    description: 'Hojas, cuadernos, periódicos, cartón seco y tubos de cartón.',
  },
  organicos: {
    id: 'organicos',
    label: 'Orgánicos',
    shortLabel: 'Orgánicos',
    keyHint: '3',
    description: 'Cáscaras, restos vegetales, borra de café y residuos compostables.',
  },
};

export const RECYBOT_WASTE_CATALOG: RecybotWasteItem[] = [
  {
    id: 'rw-pet',
    name: 'Botella PET transparente',
    category: 'plastico',
    shortHint: 'Polímero rígido translúcido',
    sensorSignature: 'Firma espectral PET · Baja densidad orgánica',
    educationalFact: 'Las botellas PET limpias se transforman en fibra textil o nuevos envases ahorrando hasta 70% de energía.',
    visualType: 'bottle',
  },
  {
    id: 'rw-yogurt',
    name: 'Envase plástico de yogur',
    category: 'plastico',
    shortHint: 'Polipropileno reciclable limpio',
    sensorSignature: 'Reflejo sintético PP · Superficie impermeable',
    educationalFact: 'Enjuagar envases lácteos evita malos olores y facilita su aprovechamiento industrial.',
    visualType: 'container',
  },
  {
    id: 'rw-cap',
    name: 'Vaso y tapa plástica limpia',
    category: 'plastico',
    shortHint: 'Polímero moldeado ligero',
    sensorSignature: 'Espectro HDPE/PP · Alta reflectividad',
    educationalFact: 'Separar plásticos rígidos limpios reduce la llegada de microplásticos a ríos y rellenos.',
    visualType: 'cup',
  },
  {
    id: 'rw-bag',
    name: 'Bolsa plástica seca',
    category: 'plastico',
    shortHint: 'Película flexible de polietileno',
    sensorSignature: 'Película LDPE · Espesor delgado sintético',
    educationalFact: 'Las bolsas secas y limpias pueden peletizarse para fabricar madera plástica o nuevos empaques.',
    visualType: 'bag',
  },
  {
    id: 'rw-box',
    name: 'Caja de cartón plegada',
    category: 'papel',
    shortHint: 'Fibra celulósica prensada seca',
    sensorSignature: 'Textura fibrosa seca · Celulosa sin humedad',
    educationalFact: 'Reciclar una tonelada de cartón y papel evita talar aproximadamente 17 árboles adultos.',
    visualType: 'box',
  },
  {
    id: 'rw-newspaper',
    name: 'Periódico y revistas',
    category: 'papel',
    shortHint: 'Hojas impresas de celulosa',
    sensorSignature: 'Superficie mate celulósica · Baja humedad',
    educationalFact: 'El papel seco conserva sus fibras para producir papel reciclado hasta 6 o 7 ciclos.',
    visualType: 'newspaper',
  },
  {
    id: 'rw-notebook',
    name: 'Hojas de cuaderno usadas',
    category: 'papel',
    shortHint: 'Papel bond blanco o rayado',
    sensorSignature: 'Alto brillo celulósico · Fibra vegetal tratada',
    educationalFact: 'Reutilizar y reciclar hojas escolares reduce drásticamente el consumo de agua en la industria papelera.',
    visualType: 'notebook',
  },
  {
    id: 'rw-tube',
    name: 'Tubo de cartón limpio',
    category: 'papel',
    shortHint: 'Cilindro de cartón seco',
    sensorSignature: 'Estructura tubular celulósica · Seco',
    educationalFact: 'Los centros de cartón son 100% aprovechables si se mantienen libres de grasa y humedad.',
    visualType: 'tube',
  },
  {
    id: 'rw-fruit',
    name: 'Cáscaras de banano y naranja',
    category: 'organicos',
    shortHint: 'Materia vegetal fresca',
    sensorSignature: 'Alta humedad natural · Compuesto biodegradable',
    educationalFact: 'Al compostarse, las cáscaras devuelven nutrientes al suelo y evitan emisiones de metano.',
    visualType: 'fruit',
  },
  {
    id: 'rw-coffee',
    name: 'Borra de café húmeda',
    category: 'organicos',
    shortHint: 'Residuo orgánico rico en nitrógeno',
    sensorSignature: 'Material granular húmedo · Origen vegetal',
    educationalFact: 'Los residuos de café son excelentes aceleradores de compostaje urbano y huertas.',
    visualType: 'coffee',
  },
  {
    id: 'rw-leaves',
    name: 'Hojas secas y restos de poda',
    category: 'organicos',
    shortHint: 'Biomasa vegetal de jardín',
    sensorSignature: 'Clorofila/lignina natural · Fibra biodegradable',
    educationalFact: 'La biomasa vegetal equilibra el carbono en las pilas de compostaje circular.',
    visualType: 'leaves',
  },
  {
    id: 'rw-veggie',
    name: 'Restos de verduras crudas',
    category: 'organicos',
    shortHint: 'Residuo alimentario compostable',
    sensorSignature: 'Tejido vegetal hidratado · Descomposición rápida',
    educationalFact: 'Separar restos de cocina evita contaminar papel y plástico reciclable en el hogar o empresa.',
    visualType: 'veggie',
  },
];

export const ASSEMBLY_COMPONENTS: RecybotComponentDef[] = [
  {
    id: 'abertura',
    name: 'Abertura superior única',
    shortLabel: 'Abertura superior',
    roleDescription: 'Recibe un residuo a la vez en un conducto único y alinea la caída hacia la zona de lectura.',
    locationHint: 'Parte superior central de la carcasa.',
  },
  {
    id: 'camara',
    name: 'Cámara y sensores ópticos',
    shortLabel: 'Cámara y sensores',
    roleDescription: 'Captura forma, color y características visuales simuladas del residuo ingresado.',
    locationHint: 'Cámara de inspección justo debajo de la abertura superior.',
  },
  {
    id: 'electronica',
    name: 'Sistema electrónico de control',
    shortLabel: 'Sistema electrónico',
    roleDescription: 'Procesa la señal del sensor y envía la orden de giro a las compuertas automáticas.',
    locationHint: 'Módulo lateral de control conectado a la cámara y a las compuertas.',
  },
  {
    id: 'compuertas',
    name: 'Compuertas automáticas',
    shortLabel: 'Compuertas automáticas',
    roleDescription: 'Mecanismo desviador que orienta la caída hacia Plástico, Papel u Orgánicos.',
    locationHint: 'Nodo distribuidor entre la cámara de lectura y los tres compartimentos.',
  },
  {
    id: 'comp_plastico',
    name: 'Compartimento de Plástico',
    shortLabel: 'Compartimento Plástico',
    roleDescription: 'Depósito inferior izquierdo que almacena botellas, bolsas y envases plásticos.',
    locationHint: 'Base inferior izquierda de la caneca.',
  },
  {
    id: 'comp_papel',
    name: 'Compartimento de Papel',
    shortLabel: 'Compartimento Papel',
    roleDescription: 'Depósito inferior central protegido de humedad para papel y cartón.',
    locationHint: 'Base inferior central de la caneca.',
  },
  {
    id: 'comp_organicos',
    name: 'Compartimento de Orgánicos',
    shortLabel: 'Compartimento Orgánicos',
    roleDescription: 'Depósito inferior derecho para restos vegetales y residuos compostables.',
    locationHint: 'Base inferior derecha de la caneca.',
  },
];

export function createInitialLevels(): RecybotCompartmentLevels {
  return { plastico: 0, papel: 0, organicos: 0 };
}

export function createInitialCounts(): RecybotCompartmentCounts {
  return { plastico: 0, papel: 0, organicos: 0 };
}

export function evaluateOperatorPlacement(params: {
  item: RecybotWasteItem | null;
  targetCategory?: RecybotCategory;
  levels: RecybotCompartmentLevels;
}): {
  ok: boolean;
  routedCategory: RecybotCategory | null;
  reason: string;
} {
  if (!params.item) {
    return {
      ok: false,
      routedCategory: null,
      reason: 'Selecciona primero una tarjeta de residuo antes de colocarla en la abertura de RECYBOT.',
    };
  }

  const chosenCategory = params.targetCategory ?? params.item.category;

  if (chosenCategory !== params.item.category) {
    return {
      ok: false,
      routedCategory: null,
      reason: `Error de compuerta: "${params.item.name}" corresponde a ${CATEGORY_META[params.item.category].label}, no a ${CATEGORY_META[chosenCategory].label}.`,
    };
  }

  if (params.levels[chosenCategory] >= COMPARTMENT_MAX_FILL) {
    return {
      ok: false,
      routedCategory: null,
      reason: `Compartimento de ${CATEGORY_META[chosenCategory].label} lleno al 100%. Vacíalo para continuar clasificando.`,
    };
  }

  return {
    ok: true,
    routedCategory: chosenCategory,
    reason: `Clasificación exitosa: "${params.item.name}" identificado y enviado al compartimento de ${CATEGORY_META[chosenCategory].label}.`,
  };
}

export function applyCompartmentDeposit(
  levels: RecybotCompartmentLevels,
  counts: RecybotCompartmentCounts,
  category: RecybotCategory
): {
  nextLevels: RecybotCompartmentLevels;
  nextCounts: RecybotCompartmentCounts;
} {
  return {
    nextLevels: {
      ...levels,
      [category]: Math.min(COMPARTMENT_MAX_FILL, levels[category] + FILL_STEP_PERCENT),
    },
    nextCounts: {
      ...counts,
      [category]: counts[category] + 1,
    },
  };
}

export function calculateTimedRoundResult(params: {
  currentScore: number;
  currentStreak: number;
  correctCount: number;
  attemptsCount: number;
  item: RecybotWasteItem;
  selectedCategory: RecybotCategory;
}): {
  isCorrect: boolean;
  pointsDelta: number;
  nextScore: number;
  nextStreak: number;
  nextCorrectCount: number;
  nextAttemptsCount: number;
  accuracyPct: number;
  feedbackText: string;
} {
  const isCorrect = params.item.category === params.selectedCategory;
  const nextAttemptsCount = params.attemptsCount + 1;

  if (isCorrect) {
    const nextStreak = params.currentStreak + 1;
    const bonus = Math.min(nextStreak - 1, 4) * 5;
    const pointsDelta = 25 + bonus;
    const nextScore = params.currentScore + pointsDelta;
    const nextCorrectCount = params.correctCount + 1;
    const accuracyPct = Math.round((nextCorrectCount / nextAttemptsCount) * 100);
    return {
      isCorrect: true,
      pointsDelta,
      nextScore,
      nextStreak,
      nextCorrectCount,
      nextAttemptsCount,
      accuracyPct,
      feedbackText: `+${pointsDelta} pts · "${params.item.name}" enviado a ${CATEGORY_META[params.item.category].label}.`,
    };
  }

  const penalty = 15;
  const nextScore = Math.max(0, params.currentScore - penalty);
  const accuracyPct = Math.round((params.correctCount / nextAttemptsCount) * 100);
  return {
    isCorrect: false,
    pointsDelta: -penalty,
    nextScore,
    nextStreak: 0,
    nextCorrectCount: params.correctCount,
    nextAttemptsCount,
    accuracyPct,
    feedbackText: `-${penalty} pts · "${params.item.name}" pertenece a ${CATEGORY_META[params.item.category].label}, no a ${CATEGORY_META[params.selectedCategory].label}.`,
  };
}

export function calculateAccuracyPercent(correct: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((correct / total) * 100);
}

export function classifyTimedPerformance(score: number, accuracyPct: number): RecybotPerformanceTier {
  if (score >= 280 && accuracyPct >= 90) {
    return {
      title: 'Ingeniero Maestro de Economía Circular',
      summary: 'Precisión sobresaliente y velocidad óptima operando la lógica de clasificación de RECYBOT.',
      accent: 'emerald',
    };
  }
  if (score >= 180 && accuracyPct >= 75) {
    return {
      title: 'Especialista en Separación Inteligente',
      summary: 'Excelente dominio identificando plásticos, papel y orgánicos bajo presión de tiempo.',
      accent: 'cyan',
    };
  }
  if (score >= 90) {
    return {
      title: 'Operador en Entrenamiento',
      summary: 'Buen ritmo inicial. Cuida los errores para evitar penalizaciones y proteger tu precisión.',
      accent: 'blue',
    };
  }
  return {
    title: 'Aprendiz Inicial de Clasificación',
    summary: 'Usa el Modo Operador para repasar qué material va en cada compartimento e inténtalo de nuevo.',
    accent: 'purple',
  };
}

export function evaluateAssemblyPlacement(
  selectedComponentId: RecybotAssemblySlotId,
  targetSlotId: RecybotAssemblySlotId,
  alreadyInstalled: RecybotAssemblySlotId[]
): {
  ok: boolean;
  alreadyDone: boolean;
  explanation: string;
  allComplete: boolean;
} {
  if (alreadyInstalled.includes(targetSlotId)) {
    return {
      ok: false,
      alreadyDone: true,
      explanation: 'Esta posición ya cuenta con su componente instalado.',
      allComplete: alreadyInstalled.length >= ASSEMBLY_COMPONENTS.length,
    };
  }

  const chosenComp = ASSEMBLY_COMPONENTS.find((c) => c.id === selectedComponentId);
  const targetComp = ASSEMBLY_COMPONENTS.find((c) => c.id === targetSlotId);

  if (selectedComponentId === targetSlotId) {
    const nextCount = alreadyInstalled.length + 1;
    return {
      ok: true,
      alreadyDone: false,
      explanation: `¡Instalación correcta! ${chosenComp?.name ?? ''}: ${chosenComp?.roleDescription ?? ''}`,
      allComplete: nextCount >= ASSEMBLY_COMPONENTS.length,
    };
  }

  return {
    ok: false,
    alreadyDone: false,
    explanation: `Ubicación incorrecta: "${chosenComp?.shortLabel ?? 'Este componente'}" va en "${chosenComp?.locationHint ?? ''}", mientras que este espacio corresponde a "${targetComp?.shortLabel ?? 'otro módulo'}" (${targetComp?.roleDescription ?? ''})`,
    allComplete: false,
  };
}

export function pickRandomWasteItem(
  excludeId?: string,
  rng: () => number = Math.random
): RecybotWasteItem {
  const pool = excludeId
    ? RECYBOT_WASTE_CATALOG.filter((item) => item.id !== excludeId)
    : RECYBOT_WASTE_CATALOG;
  const idx = Math.floor(rng() * pool.length);
  return pool[idx] ?? RECYBOT_WASTE_CATALOG[0];
}
