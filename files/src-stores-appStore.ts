// src/stores/appStore.ts
import { create } from 'zustand';
import { Building, SafetyAsset } from '../types';
import { loadBuildingsData } from '../utils/dataLoader';

interface AppState {
  // Data
  buildings: Building[];
  selectedBuilding: Building | null;
  selectedAsset: SafetyAsset | null;
  
  // UI State
  loading: boolean;
  error: string | null;
  
  // Actions
  setSelectedBuilding: (building: Building | null) => void;
  setSelectedAsset: (asset: SafetyAsset | null) => void;
  loadBuildings: () => Promise<void>;\n  searchBuildings: (query: string) => Building[];
  updateAssetStatus: (buildingId: string, assetId: string, status: string) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  // Initial state
  buildings: [],
  selectedBuilding: null,
  selectedAsset: null,
  loading: false,
  error: null,

  // Actions
  setSelectedBuilding: (building) => set({ selectedBuilding: building }),
  
  setSelectedAsset: (asset) => set({ selectedAsset: asset }),

  loadBuildings: async () => {
    set({ loading: true, error: null });
    try {
      const buildings = await loadBuildingsData();
      set({ buildings, loading: false });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to load buildings';
      set({ error: message, loading: false });
    }
  },

  searchBuildings: (query: string) => {
    const { buildings } = get();
    const lowerQuery = query.toLowerCase();
    return buildings.filter(
      (building) =>
        building.address.toLowerCase().includes(lowerQuery) ||
        building.name.toLowerCase().includes(lowerQuery) ||
        building.id.toLowerCase().includes(lowerQuery)
    );
  },

  updateAssetStatus: (buildingId: string, assetId: string, status: string) => {
    set((state) => ({
      buildings: state.buildings.map((b) =>
        b.id === buildingId
          ? {
              ...b,
              safetyAssets: b.safetyAssets.map((a) =>
                a.id === assetId
                  ? { ...a, status: status as SafetyAsset['status'] }
                  : a
              ),
            }
          : b
      ),
    }));
  },
}));
