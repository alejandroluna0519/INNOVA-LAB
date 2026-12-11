import type {
  ClassifyCategory,
  ClassifyItem,
  ConnectPairItem,
  FillBlankPuzzle,
  GuessConceptPuzzle,
  JumpQuestion,
  MemoryPairDefinition,
  OrderStageItem,
  SpotErrorScene,
  WheelSegment,
} from '../types/games.ts';

/* ============================================================================
 * 1. DETECTIVE CIENTÍFICO (Sopa de letras + Detecta error + Memoria + Salto)
 * ========================================================================== */
export const DETECTIVE_WORD_SEARCH_ENTRIES = [
  { word: 'HIPOTESIS', hint: 'Predicción comprobable mediante experimento' },
  { word: 'MUESTRA', hint: 'Subconjunto representativo de una población' },
  { word: 'CONTROL', hint: 'Grupo de referencia sin intervención' },
  { word: 'SESGO', hint: 'Error sistemático que distorsiona resultados' },
  { word: 'DATOS', hint: 'Registros medidos con rigor empírico' },
  { word: 'PRUEBA', hint: 'Ensayo para verificar una afirmación' },
];

export const DETECTIVE_SPOT_SCENES: SpotErrorScene[] = [
  {
    id: 'det-spot-1',
    title: 'Inspección de laboratorio: Ensayo de fertilizante orgánico',
    prompt: 'Haz clic directamente sobre la falla metodológica en la escena del experimento.',
    sceneType: 'lab',
    hotspots: [
      {
        id: 'hs-sun',
        label: 'Luz solar uniforme (12h/día)',
        x: 24,
        y: 26,
        width: 112,
        height: 64,
        isError: false,
        explanation: 'Ambas parcelas reciben exactamente la misma luz diaria; esa variable está bien controlada.',
      },
      {
        id: 'hs-control-bias',
        label: 'Grupo control sin agua (0 ml) vs Experimento con 500 ml',
        x: 156,
        y: 88,
        width: 126,
        height: 92,
        isError: true,
        explanation: '¡Error detectado! Cambiaron DOS variables a la vez (fertilizante y riego). El grupo control debe recibir el mismo riego sin fertilizante.',
      },
      {
        id: 'hs-scale',
        label: 'Balanza calibrada (0.0 g)',
        x: 300,
        y: 44,
        width: 96,
        height: 74,
        isError: false,
        explanation: 'La balanza está tarada correctamente antes de pesar el cultivo.',
      },
    ],
  },
  {
    id: 'det-spot-2',
    title: 'Auditoría de encuesta ciudadana',
    prompt: 'Identifica en el tablero de campo qué elemento invalida la conclusión estadística.',
    sceneType: 'chart',
    hotspots: [
      {
        id: 'hs-question',
        label: 'Pregunta neutral sin inducción',
        x: 24,
        y: 34,
        width: 118,
        height: 68,
        isError: false,
        explanation: 'La redacción de la pregunta es clara y no fuerza una respuesta positiva.',
      },
      {
        id: 'hs-sample',
        label: 'Muestra: 4 amigos del mismo club',
        x: 156,
        y: 34,
        width: 122,
        height: 82,
        isError: true,
        explanation: '¡Error detectado! Una muestra de 4 conocidos introduce sesgo de selección y no representa a toda la ciudad.',
      },
      {
        id: 'hs-date',
        label: 'Fecha y hora registradas',
        x: 294,
        y: 116,
        width: 102,
        height: 66,
        isError: false,
        explanation: 'Registrar fecha y contexto temporal es una buena práctica de trazabilidad.',
      },
    ],
  },
];

export const DETECTIVE_MEMORY_PAIRS: MemoryPairDefinition[] = [
  {
    id: 'dm1',
    term: 'Pre-enfriado a 2 °C',
    matchText: 'Frena respiración y moho en fresas',
    icon: 'microscope',
    explanation: 'Romper el calor de campo reduce la actividad microbiana y enzimática.',
  },
  {
    id: 'dm2',
    term: 'Video de 28 MB en pago móvil',
    matchText: 'Aumenta abandono en red 4G',
    icon: 'cpu',
    explanation: 'La latencia en el checkout móvil desploma la conversión.',
  },
  {
    id: 'dm3',
    term: 'Tala en ribera del río',
    matchText: 'Eleva turbidez tras lluvias',
    icon: 'atom',
    explanation: 'Sin raíces vegetales, la lluvia arrastra sedimentos al cauce.',
  },
  {
    id: 'dm4',
    term: 'Frenado regenerativo apagado',
    matchText: 'Reduce autonomía en montaña',
    icon: 'rocket',
    explanation: 'Sin recuperación cinética en descensos se pierde energía potencial.',
  },
  {
    id: 'dm5',
    term: 'Grupo de control',
    matchText: 'Línea base sin tratamiento',
    icon: 'shield',
    explanation: 'Permite aislar el efecto real de la variable experimental.',
  },
  {
    id: 'dm6',
    term: 'Prueba A/B aleatoria',
    matchText: 'Compara dos variantes con datos',
    icon: 'chart',
    explanation: 'Evita decidir por corazonadas midiendo comportamiento real.',
  },
  {
    id: 'dm7',
    term: 'Observación sistemática',
    matchText: 'Primer paso del método científico',
    icon: 'microscope',
    explanation: 'Detecta patrones medibles antes de plantear una hipótesis.',
  },
  {
    id: 'dm8',
    term: 'Reproducibilidad',
    matchText: 'Otro equipo obtiene igual resultado',
    icon: 'atom',
    explanation: 'Garantiza que el hallazgo científico no fue una coincidencia.',
  },
];

export const DETECTIVE_JUMP_QUESTIONS: JumpQuestion[] = [
  {
    id: 'dj1',
    prompt: 'Para comprobar si una app educativa mejora notas escolares, ¿sobre qué plataforma saltas?',
    platforms: [
      {
        label: 'Comparar grupo que usa la app vs. grupo control equivalente',
        correct: true,
        explanation: 'Exacto: un grupo de control permite aislar el impacto real de la herramienta.',
      },
      {
        label: 'Preguntar solo al estudiante que sacó la mejor nota',
        correct: false,
        explanation: 'Elegir un único caso exitoso es sesgo de supervivencia.',
      },
      {
        label: 'Publicar sin medir resultados antes y después',
        correct: false,
        explanation: 'Sin línea base previa no puedes demostrar mejora.',
      },
    ],
  },
  {
    id: 'dj2',
    prompt: '¿Qué afirmación científica es realmente verificable y libre de mito?',
    platforms: [
      {
        label: 'El aluminio puede reciclarse múltiples veces ahorrando energía',
        correct: true,
        explanation: 'Correcto: está respaldado por física de materiales e industria circular.',
      },
      {
        label: 'Los humanos solo usan el 10% del cerebro cada día',
        correct: false,
        explanation: 'Es un mito clásico desmentido por estudios de neuroimagen.',
      },
      {
        label: 'Las cajas ventiladas emiten radiación térmica mágica',
        correct: false,
        explanation: 'Afirmación sin sustento físico ni evidencia experimental.',
      },
    ],
  },
  {
    id: 'dj3',
    prompt: 'Un sensor rural marca error solo después de tormentas eléctricas. ¿Cuál es la mejor verificación?',
    platforms: [
      {
        label: 'Inspeccionar aislamiento y calibración con patrón conocido',
        correct: true,
        explanation: 'Correcto: verificar el instrumento contra una referencia descarta fallas técnicas.',
      },
      {
        label: 'Apagar el sensor cada vez que llueva',
        correct: false,
        explanation: 'Oculta los datos justamente cuando más se necesitan.',
      },
      {
        label: 'Inventar valores promedio sin medir',
        correct: false,
        explanation: 'Falsificar registros destruye la integridad científica.',
      },
    ],
  },
];

/* ============================================================================
 * 2. FÁBRICA DE IDEAS (Ruleta + Conecta + Adivina concepto + Completa frase)
 * ========================================================================== */
export const IDEA_WHEEL_SEGMENTS: WheelSegment[] = [
  {
    id: 'iw1',
    label: 'Filas en campus',
    color: '#06b6d4',
    challengeTitle: 'Reto: Comedor universitario congestionado',
    challengePrompt: 'Cuentas con QR y predicción de demanda, pero está prohibido exigir tarjeta de crédito.',
    options: [
      {
        label: 'Menú anticipado por QR con pago en efectivo/billetera local y retiro en 45 s',
        correct: true,
        explanation: '¡Exacto! Cumple la restricción de pago y elimina la fila en hora pico.',
      },
      {
        label: 'Suscripción obligatoria anual en dólares con tarjeta internacional',
        correct: false,
        explanation: 'Viola directamente la restricción clave para estudiantes.',
      },
      {
        label: 'Comprar un robot humanoide de alto costo para servir bandejas',
        correct: false,
        explanation: 'Desproporcionado en costo frente al problema operativo.',
      },
    ],
  },
  {
    id: 'iw2',
    label: 'Planta industrial',
    color: '#8b5cf6',
    challengeTitle: 'Reto: Seguridad laboral sin frenar producción',
    challengePrompt: 'Debes entrenar operarios en turnos máximos de 5 minutos al día.',
    options: [
      {
        label: 'Micro-simulaciones de 4 minutos en estación de relevo con puntaje',
        correct: true,
        explanation: '¡Acertaste! Se integra al cambio de turno sin detener la línea.',
      },
      {
        label: 'Seminario obligatorio de 8 horas cada lunes',
        correct: false,
        explanation: 'Detiene toda la producción semanalmente.',
      },
      {
        label: 'PDF técnico de 240 páginas enviado a medianoche',
        correct: false,
        explanation: 'Baja retención práctica para roles operativos.',
      },
    ],
  },
  {
    id: 'iw3',
    label: 'Artesanos rurales',
    color: '#10b981',
    challengeTitle: 'Reto: Vender artesanía en ciudades con bajo presupuesto',
    challengePrompt: 'Tienes trazabilidad digital, pero muy poco presupuesto publicitario.',
    options: [
      {
        label: 'Etiqueta QR con historia del artesano + vitrina en tiendas aliadas locales',
        correct: true,
        explanation: '¡Brillante! Convierte el origen auténtico en motor orgánico sin gastar en pauta cara.',
      },
      {
        label: 'Comercial televisivo nacional en horario estelar',
        correct: false,
        explanation: 'Agota el presupuesto de inmediato sin segmentación.',
      },
      {
        label: 'Vender piezas sin foto ni historia como objeto genérico',
        correct: false,
        explanation: 'Destruye la diferenciación y el margen justo.',
      },
    ],
  },
  {
    id: 'iw4',
    label: 'Desperdicio tarde',
    color: '#3b82f6',
    challengeTitle: 'Reto: Panadería con excedente fresco al cierre',
    challengePrompt: 'A las 7:00 p. m. sobra 25% de producto perfecto que no puede guardarse para mañana.',
    options: [
      {
        label: 'Cajas sorpresa nocturnas con 40% de descuento reservables en 2 clics',
        correct: true,
        explanation: '¡Excelente! Recupera margen, evita desperdicio y atrae clientes nuevos al barrio.',
      },
      {
        label: 'Subir el precio un 50% al final del día',
        correct: false,
        explanation: 'Reduce aún más la rotación del inventario perecedero.',
      },
      {
        label: 'Imprimir folletos que llegan tres días después',
        correct: false,
        explanation: 'La oportunidad perecedera exige acción inmediata del mismo día.',
      },
    ],
  },
];

export const IDEA_CONNECT_PAIRS: ConnectPairItem[] = [
  {
    id: 'ic1',
    leftLabel: 'Bolsa textil con QR retornable',
    leftSubtitle: 'Logística urbana',
    rightLabel: 'Reduce cartón desechado en domicilios',
    explanation: 'Aplica economía circular reemplazando empaques de un solo uso.',
  },
  {
    id: 'ic2',
    leftLabel: 'Botón de tarifa dinámica nocturna',
    leftSubtitle: 'Comercio perecedero',
    rightLabel: 'Convierte merma alimentaria en ingresos',
    explanation: 'Conecta oferta excedente con compradores sensibles al precio.',
  },
  {
    id: 'ic3',
    leftLabel: 'Prueba física de talla en puntos aliados',
    leftSubtitle: 'Moda e-commerce',
    rightLabel: 'Disminuye devoluciones por talla incorrecta',
    explanation: 'Combina confianza presencial con agilidad digital.',
  },
  {
    id: 'ic4',
    leftLabel: 'Micro-retos de 4 min en relevo',
    leftSubtitle: 'Gestión humana',
    rightLabel: 'Eleva cultura de seguridad sin parar planta',
    explanation: 'Aprende haciendo en cápsulas cortas integradas al flujo laboral.',
  },
];

export const IDEA_GUESS_PUZZLES: GuessConceptPuzzle[] = [
  {
    id: 'ig1',
    answer: 'ECONOMÍA CIRCULAR',
    clues: [
      'Pista 1 (+60 pts): Un residuo deja de ser basura para convertirse en materia prima del mismo ciclo.',
      'Pista 2 (+45 pts): Empaques retornables, reciclaje infinito del aluminio y compostaje lo aplican.',
      'Pista 3 (+30 pts): Opuesto al modelo lineal de "producir, usar y botar".',
    ],
    options: ['ECONOMÍA CIRCULAR', 'MONOPOLIO LINEAL', 'OBSOLESCENCIA', 'PUBLICIDAD MASIVA'],
    explanation: 'La economía circular diseña productos y empaques para reutilizarse, repararse o regenerarse.',
  },
  {
    id: 'ig2',
    answer: 'PENSAMIENTO LATERAL',
    clues: [
      'Pista 1 (+60 pts): Busca soluciones rompiendo suposiciones obvias o combinando elementos lejanos.',
      'Pista 2 (+45 pts): Jack Foster lo impulsa cuando dice que una idea es una nueva combinación.',
      'Pista 3 (+30 pts): En vez de competir en precio, reencuadra el problema desde otro ángulo.',
    ],
    options: ['PENSAMIENTO LATERAL', 'COPIA LITERAL', 'CENSURA PREVIA', 'INVENTARIO FIJO'],
    explanation: 'El pensamiento lateral explora caminos no evidentes para resolver retos creativos y empresariales.',
  },
];

export const IDEA_FILL_BLANKS: FillBlankPuzzle[] = [
  {
    id: 'ifb1',
    prompt: 'Completa el principio clave de Jack Foster y la validación ágil de ideas:',
    segments: ['Una idea surge al ', ' elementos existentes para resolver una ', ' real mediante un ', ' verificable.'],
    expectedTokens: ['combinar', 'necesidad', 'piloto'],
    distractorTokens: ['ocultar', 'suerte'],
    explanation: 'Según Foster, combinar insumos previos dirigidos a una necesidad real y probar un piloto rápido transforma la creatividad en valor.',
  },
];

/* ============================================================================
 * 3. CEO POR UN DÍA (Niveles: Clasifica + Detecta error + Completa + Decisiones)
 * ========================================================================== */
export const CEO_CLASSIFY_CATEGORIES: ClassifyCategory[] = [
  { id: 'talento', label: 'Talento y Capacitación', description: 'Contratación, bienestar y habilidades' },
  { id: 'mercadeo', label: 'Mercadeo y Cliente', description: 'Posicionamiento, servicio y retención' },
  { id: 'finanzas', label: 'Presupuesto y Operación', description: 'Flujo de caja, procesos y eficiencia' },
];

export const CEO_CLASSIFY_ITEMS: ClassifyItem[] = [
  {
    id: 'ci1',
    label: 'Formar al equipo actual en automatización en la nube',
    categoryId: 'talento',
    explanation: 'Desarrolla competencias internas y reduce brecha digital del personal.',
  },
  {
    id: 'ci2',
    label: 'Lanzar programa de seguimiento posventa en 24 horas',
    categoryId: 'mercadeo',
    explanation: 'Fortalece la satisfacción del cliente y la recompra.',
  },
  {
    id: 'ci3',
    label: 'Reasignar 15% de gasto ocioso hacia inventario de alta rotación',
    categoryId: 'finanzas',
    explanation: 'Optimiza el capital de trabajo y la liquidez mensual.',
  },
  {
    id: 'ci4',
    label: 'Diseñar horarios flexibles con metas claras de bienestar',
    categoryId: 'talento',
    explanation: 'Reduce la rotación en áreas clave de desarrollo.',
  },
  {
    id: 'ci5',
    label: 'Probar empaque retornable con sello transparente al consumidor',
    categoryId: 'mercadeo',
    explanation: 'Diferencia la marca con sostenibilidad verificable frente al comprador.',
  },
  {
    id: 'ci6',
    label: 'Implementar tablero diario de flujo de caja y margen por canal',
    categoryId: 'finanzas',
    explanation: 'Da visibilidad financiera antes de expandir operaciones.',
  },
];

export const CEO_SPOT_SCENE: SpotErrorScene = {
  id: 'ceo-spot-1',
  title: 'Nivel 2 · Auditoría del tablero gerencial',
  prompt: 'Detecta en el tablero visual de la empresa qué decisión está destruyendo la rentabilidad y cultura.',
  sceneType: 'dashboard',
  hotspots: [
    {
      id: 'ceo-hs-1',
      label: 'Presupuesto de capacitación (+12% retención)',
      x: 24,
      y: 36,
      width: 118,
      height: 76,
      isError: false,
      explanation: 'Invertir en capacitación reduce la rotación costosa y eleva productividad.',
    },
    {
      id: 'ceo-hs-2',
      label: 'Recortar soporte a 0 y duplicar pauta sin stock',
      x: 152,
      y: 36,
      width: 132,
      height: 86,
      isError: true,
      explanation: '¡Falla crítica detectada! Atraer compradores con pauta cuando no hay inventario ni soporte dispara reclamos y desploma la reputación.',
    },
    {
      id: 'ceo-hs-3',
      label: 'Reserva de liquidez para 4 meses',
      x: 296,
      y: 36,
      width: 102,
      height: 76,
      isError: false,
      explanation: 'Mantener reserva operativa protege la empresa frente a imprevistos.',
    },
  ],
};

export const CEO_FILL_PLAN: FillBlankPuzzle = {
  id: 'ceo-fill-1',
  prompt: 'Completa la fórmula de crecimiento empresarial sostenible:',
  segments: ['Antes de escalar ', ' masivas, asegura ', ' confiable y equipo ', ' con datos reales.'],
  expectedTokens: ['ventas', 'logística', 'capacitado'],
  distractorTokens: ['multas', 'azar'],
  explanation: 'Crecer sin logística ni talento preparado colapsa la experiencia del cliente.',
};

/* ============================================================================
 * 4. MAESTRO DEL MERCADEO (Conecta público + Error anuncio + Organiza + Memoria)
 * ========================================================================== */
export const MARKETING_CONNECT_PAIRS: ConnectPairItem[] = [
  {
    id: 'mkc1',
    leftLabel: 'Café de origen por suscripción mensual',
    leftSubtitle: 'Ticket recurrente',
    rightLabel: 'Teletrabajadores 24–38 años en grandes ciudades',
    explanation: 'Valoran conveniencia matutina, frescura y suscripción directa.',
  },
  {
    id: 'mkc2',
    leftLabel: 'Software de facturación y nómina PyME',
    leftSubtitle: 'Solución B2B',
    rightLabel: 'Contadores y gerentes que ahorran 6 h/semana',
    explanation: 'Deciden por confiabilidad, cumplimiento normativo y ahorro de tiempo.',
  },
  {
    id: 'mkc3',
    leftLabel: 'Tenis urbanos con caucho reciclado',
    leftSubtitle: 'Moda circular',
    rightLabel: 'Jóvenes 18–32 años conscientes del impacto ambiental',
    explanation: 'Buscan prueba verificable de sostenibilidad sin sacrificar estilo.',
  },
  {
    id: 'mkc4',
    leftLabel: 'Taller presencial de finanzas para familias',
    leftSubtitle: 'Educación local',
    rightLabel: 'Padres y emprendedores de barrio cercanos',
    explanation: 'La cercanía física y confianza comunitaria impulsan asistencia.',
  },
];

export const MARKETING_SPOT_SCENES: SpotErrorScene[] = [
  {
    id: 'mk-spot-1',
    title: 'Auditoría de pieza publicitaria: Tenis sostenibles',
    prompt: 'Haz clic sobre el error grave dentro de la pieza creativa antes de publicarla.',
    sceneType: 'ad',
    hotspots: [
      {
        id: 'mk-hs-img',
        label: 'Foto real mostrando suela de caucho recuperado',
        x: 24,
        y: 34,
        width: 118,
        height: 110,
        isError: false,
        explanation: 'Mostrar el material real refuerza la credibilidad y transparencia del producto.',
      },
      {
        id: 'mk-hs-claim',
        label: 'Promesa: "Cura el estrés y 100% gratis para todos"',
        x: 152,
        y: 34,
        width: 134,
        height: 80,
        isError: true,
        explanation: '¡Error publicitario! Prometer beneficios falsos y "gratis" engañoso viola la ética comercial y destruye la confianza.',
      },
      {
        id: 'mk-hs-cta',
        label: 'Botón claro "Ver tallas disponibles"',
        x: 152,
        y: 128,
        width: 134,
        height: 54,
        isError: false,
        explanation: 'Un llamado a la acción directo facilita el siguiente paso del usuario.',
      },
    ],
  },
];

export const MARKETING_CAMPAIGN_ORDER: OrderStageItem[] = [
  {
    id: 'mko1',
    title: '1. Investigar necesidades del segmento',
    subtitle: 'Escuchar dolores reales antes de diseñar mensajes.',
    correctOrder: 1,
  },
  {
    id: 'mko2',
    title: '2. Definir propuesta de valor y mensaje clave',
    subtitle: 'Comunicar el beneficio diferencial claro y verificable.',
    correctOrder: 2,
  },
  {
    id: 'mko3',
    title: '3. Seleccionar canales donde está la audiencia',
    subtitle: 'Elegir puntos de contacto efectivos acorde al presupuesto.',
    correctOrder: 3,
  },
  {
    id: 'mko4',
    title: '4. Medir conversión, ROI y fidelizar clientes',
    subtitle: 'Optimizar con pruebas A/B y cultivar recompra.',
    correctOrder: 4,
  },
];

export const MARKETING_MEMORY_PAIRS: MemoryPairDefinition[] = [
  {
    id: 'mm1',
    term: 'Segmentación',
    matchText: 'Dividir mercado según necesidades reales',
    icon: 'target',
    explanation: 'Evita mensajes genéricos dirigiendo cada oferta a quien la valora.',
  },
  {
    id: 'mm2',
    term: 'ROI de campaña',
    matchText: 'Retorno neto frente a inversión',
    icon: 'chart',
    explanation: 'Mide si la campaña generó más valor que su costo.',
  },
  {
    id: 'mm3',
    term: 'Greenwashing',
    matchText: 'Fingir ser ecológico sin evidencia',
    icon: 'shield',
    explanation: 'Acarrea sanciones y pérdida severa de reputación.',
  },
  {
    id: 'mm4',
    term: 'Prueba A/B',
    matchText: 'Comparar dos anuncios con datos reales',
    icon: 'cpu',
    explanation: 'Permite elegir el mensaje ganador con evidencia estadística.',
  },
  {
    id: 'mm5',
    term: 'Propuesta de valor',
    matchText: 'Razón única por la que te eligen',
    icon: 'lightbulb',
    explanation: 'Resume el beneficio tangible frente a la competencia.',
  },
  {
    id: 'mm6',
    term: 'Retención',
    matchText: 'Clientes que vuelven y recomiendan',
    icon: 'rocket',
    explanation: 'Es más rentable conservar un cliente feliz que captar uno frío.',
  },
];

/* ============================================================================
 * 5. ¿VERDAD O ENGAÑO? (Rondas contrarreloj + Escenas visuales Detecta el error)
 * ========================================================================== */
export const TRUTH_VISUAL_TRAPS: SpotErrorScene[] = [
  {
    id: 'tvt-1',
    title: 'Trampa visual #1: Gráfico publicitario engañoso',
    prompt: 'Antes de compartir este gráfico, haz clic en la manipulación visual que engaña al lector.',
    sceneType: 'chart',
    hotspots: [
      {
        id: 'tvt-hs-title',
        label: 'Título: "Ventas por trimestre"',
        x: 24,
        y: 26,
        width: 140,
        height: 44,
        isError: false,
        explanation: 'El título describe la métrica medida sin problema.',
      },
      {
        id: 'tvt-hs-axis',
        label: 'Eje Y cortado (inicia en 98% para exagerar 1%)',
        x: 24,
        y: 84,
        width: 156,
        height: 108,
        isError: true,
        explanation: '¡Engaño visual detectado! Truncar el eje Y en 98% hace que una diferencia mínima de 1% parezca el triple de grande.',
      },
      {
        id: 'tvt-hs-source',
        label: 'Periodo: Ene – Mar 2026',
        x: 210,
        y: 132,
        width: 170,
        height: 54,
        isError: false,
        explanation: 'Indicar el rango temporal es transparente y necesario.',
      },
    ],
  },
  {
    id: 'tvt-2',
    title: 'Trampa visual #2: Noticia viral en redes',
    prompt: 'Inspecciona la tarjeta de noticia y señala qué elemento delata que es un engaño.',
    sceneType: 'ad',
    hotspots: [
      {
        id: 'tvt2-hs-1',
        label: 'Foto genérica sin autor ni fecha',
        x: 24,
        y: 36,
        width: 120,
        height: 112,
        isError: false,
        explanation: 'Aunque falta crédito, el mayor indicio científico está en el dato sin respaldo.',
      },
      {
        id: 'tvt2-hs-2',
        label: '"Estudio con 3 personas prueba cura instantánea 100%"',
        x: 156,
        y: 36,
        width: 148,
        height: 86,
        isError: true,
        explanation: '¡Engaño detectado! Muestra diminuta (n=3) y promesa absoluta "100% instantánea" sin revisión científica son señales claras de desinformación.',
      },
      {
        id: 'tvt2-hs-3',
        label: 'Botón "Leer verificación"',
        x: 156,
        y: 134,
        width: 148,
        height: 48,
        isError: false,
        explanation: 'Consultar fuentes verificadas antes de compartir es la acción correcta.',
      },
    ],
  },
];
