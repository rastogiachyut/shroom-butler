// ===== Core Identifiers =====
export type SlotId = string;
export type TentId = string;
export type GrowId = string;

// ===== Tent =====
export interface Tent {
  id: TentId;
  name: string;
  photoUri: string;
  rows: number;
  columns: number;
  slots: Slot[];
  createdAt: string; // ISO timestamp
  updatedAt: string;
}

// ===== Slot =====
export interface Slot {
  id: SlotId;
  tentId: TentId;
  row: number;      // 0-indexed
  column: number;   // 0-indexed
  status: SlotStatus;
  grow?: Grow;      // undefined = empty slot
}

export type SlotStatus =
  | 'empty'
  | 'colonizing'
  | 'pinning'
  | 'fruiting'
  | 'harvesting'
  | 'harvested'
  | 'flush-waiting'  // between flushes
  | 'contaminated'
  | 'failed'
  | 'dormant';       // microgreens: waiting to be planted

// ===== Grow =====
export interface Grow {
  id: GrowId;
  slotId: SlotId;
  organismType: OrganismType;
  variety: MushroomVariety | MicrogreenVariety;
  substrate: Substrate;
  stage: GrowStage;
  startDate: string;          // when inoculation/planting happened
  stageHistory: StageEntry[];
  notes: Note[];
  flushCount: number;
  flushHistory: FlushRecord[];
}

export type OrganismType = 'mushroom' | 'microgreen';

// ===== Mushroom Varieties =====
export interface MushroomVariety {
  id: string;
  name: string;           // e.g., "Oyster - Pink"
  scientificName: string; // e.g., "Pleurotus djamor"
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  temperatureRange: [number, number]; // °C
  humidityRange: [number, number];    // %
  colonizationDays: [number, number]; // min-max
  fruitingDays: [number, number];     // min-max per flush
  expectedFlushes: number;
  faeRequirement: 'low' | 'moderate' | 'high';
  lightRequirement: 'minimal' | 'indirect' | 'moderate';
  description: string;
}

// ===== Microgreen Varieties =====
export interface MicrogreenVariety {
  id: string;
  name: string;
  soakHours: number;
  growDays: [number, number];     // harvest window
  blackoutDays: number;
  lightRequirement: 'indirect' | 'moderate' | 'full';
  temperatureRange: [number, number];
  description: string;
}

// ===== Substrate =====
export interface Substrate {
  id: string;
  name: string;           // e.g., "Straw", "HWFP", "Coco Coir"
  type: 'straw' | 'hwfp' | 'coco-coir' | 'grain' | 'sawdust' | 'compost' | 'soil-mix' | 'hemp';
  preparationMethod: string;
  pasteurizationRequired: boolean;
  notes: string;
}

// ===== Grow Stages =====
export type GrowStage =
  | 'inoculation'
  | 'colonization'
  | 'pinning'
  | 'fruiting'
  | 'harvest'
  | 'flush-rest'
  | 'contamination'
  | 'complete'
  | 'failed';

export interface StageEntry {
  stage: GrowStage;
  enteredAt: string; // ISO timestamp
  notes?: string;
}

// ===== Flush =====
export interface FlushRecord {
  flushNumber: number;
  harvestDate: string;
  estimatedWeightGrams?: number;
  notes?: string;
}

// ===== Notes =====
export interface Note {
  id: string;
  text: string;
  photoUri?: string;
  createdAt: string;
}

// ===== Troubleshooting =====
export interface TroubleSymptom {
  id: string;
  name: string;           // e.g., "Green mold on substrate"
  description: string;
  possibleCauses: TroubleCause[];
  organismType: OrganismType;
  stage: GrowStage[];     // which stages this can appear in
}

export interface TroubleCause {
  cause: string;
  solution: string;
  urgency: 'low' | 'medium' | 'high' | 'critical';
  preventable: boolean;
  preventionTip?: string;
}

// ===== Guidance =====
export interface GuidanceAction {
  id: string;
  title: string;          // e.g., "Mist the tent walls"
  description: string;
  frequency: 'once' | 'daily' | 'twice-daily' | 'every-2h' | 'weekly' | 'as-needed';
  stage: GrowStage;
  organismType: OrganismType;
  importance: 'required' | 'recommended' | 'optional';
}

// ===== Notifications =====
export interface SlotReminder {
  id: string;
  slotId: SlotId;
  type: 'stage-change' | 'maintenance' | 'alert';
  message: string;
  scheduledFor: string;   // ISO timestamp
  dismissed: boolean;
}
