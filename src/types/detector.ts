export interface DetectorSettings {
  groundBalance: number;
  sensitivity: number;
  discrimination: number;
  threshold: number;
  volume: number;
}

export interface DetectorFind {
  id: string;
  targetType: string;
  signalStrength: number;
  depth: number;
  conductivity: number;
  ferrous: boolean;
  timestamp: string;
  notes?: string;
}

export interface SignalData {
  strength: number;
  conductivity: number;
  phase: number;
  ferrous: boolean;
}

export type TargetType = 'iron' | 'gold' | 'silver' | 'copper' | 'aluminum' | 'bronze' | 'unknown';
