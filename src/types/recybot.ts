export type RecybotCategory = 'plastico' | 'papel' | 'organicos';

export type RecybotMode = 'operador' | 'contrarreloj' | 'construye';

export type MachineStage =
  | 'idle'
  | 'inserting'
  | 'scanning'
  | 'processing'
  | 'routing'
  | 'complete'
  | 'error';

export type RecybotAssemblySlotId =
  | 'abertura'
  | 'camara'
  | 'electronica'
  | 'compuertas'
  | 'comp_plastico'
  | 'comp_papel'
  | 'comp_organicos';

export interface RecybotWasteItem {
  id: string;
  name: string;
  category: RecybotCategory;
  shortHint: string;
  sensorSignature: string;
  educationalFact: string;
  visualType:
    | 'bottle'
    | 'bag'
    | 'cup'
    | 'container'
    | 'newspaper'
    | 'box'
    | 'notebook'
    | 'tube'
    | 'fruit'
    | 'coffee'
    | 'leaves'
    | 'veggie';
}

export interface RecybotCompartmentLevels {
  plastico: number;
  papel: number;
  organicos: number;
}

export interface RecybotCompartmentCounts {
  plastico: number;
  papel: number;
  organicos: number;
}

export interface RecybotComponentDef {
  id: RecybotAssemblySlotId;
  name: string;
  shortLabel: string;
  roleDescription: string;
  locationHint: string;
}

export interface RecybotPerformanceTier {
  title: string;
  summary: string;
  accent: 'emerald' | 'cyan' | 'blue' | 'purple';
}
