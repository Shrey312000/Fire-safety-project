export type SafetyAssetType =
  | 'fire_exit'
  | 'sprinkler'
  | 'hydrant'
  | 'gas_shutoff'
  | 'stairwell';

export type AssetStatus = 'operational' | 'maintenance' | 'unknown';

export interface Vector3 {
  x: number;
  y: number;
  z: number;
}

export interface SafetyAsset {
  id: string;
  type: SafetyAssetType;
  floor: number;
  position: Vector3;
  label: string;
  description?: string;
  lastInspection?: Date;
  status: AssetStatus;
  details?: Record<string, any>;
}

export interface Floor {
  number: number;
  name: string;
  area?: number;
  description?: string;
  assets: SafetyAsset[];
}

export interface Building {
  id: string;
  name: string;
  address: string;
  modelPath: string;
  modelUrl?: string;
  floors: Floor[];
  totalFloors: number;
  latitude?: number;
  longitude?: number;
  safetyAssets: SafetyAsset[];
  createdAt?: Date;
  updatedAt?: Date;
  metadata?: Record<string, any>;
}

export interface FireRoute {
  id: string;
  name: string;
  startFloor: number;
  endFloor: number;
  waypoints: Vector3[];
  distance: number;
  estimatedTime: number;
  hazards?: string[];
  difficulty: 'easy' | 'moderate' | 'difficult';
}

export interface Incident {
  id: string;
  buildingId: string;
  timestamp: Date;
  floor: number;
  location: Vector3;
  type: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  respondersCount?: number;
  status: 'active' | 'contained' | 'resolved';
}

export interface ResponderSession {
  id: string;
  responderId: string;
  buildingId: string;
  incidentId?: string;
  viewingFloor: number;
  position?: Vector3;
  joinedAt: Date;
  lastActive: Date;
}

export interface BuildingsResponse {
  buildings: Building[];
  totalCount: number;
  lastUpdated: string;
}

export interface BuildingResponse {
  building: Building;
}

export interface AssetUpdateRequest {
  status: AssetStatus;
  lastInspection?: Date;
  notes?: string;
}

export interface IncidentReportRequest {
  buildingId: string;
  floor: number;
  location: Vector3;
  type: string;
  severity: string;
  description: string;
}