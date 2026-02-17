import { Building, SafetyAsset } from '../types';

export async function loadBuildingsData(): Promise<Building[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const buildings: Building[] = [
        {
          id: 'bld_001',
          name: 'Downtown Fire Station',
          address: '123 Main Street, Downtown',
          modelPath: '/models/downtown-station.glb',
          totalFloors: 3,
          floors: [
            { number: 0, name: 'Ground Level', assets: [] },
            { number: 1, name: 'First Floor', assets: [] },
            { number: 2, name: 'Second Floor', assets: [] },
            { number: 3, name: 'Third Floor', assets: [] },
          ],
          safetyAssets: [
            {
              id: 'asset_001',
              type: 'fire_exit',
              floor: 0,
              position: { x: -5, y: 0, z: -8 },
              label: 'Main Entrance Exit',
              status: 'operational',
              lastInspection: new Date('2024-01-15'),
              description: 'Primary egress route from lobby area',
            },
            {
              id: 'asset_002',
              type: 'sprinkler',
              floor: 0,
              position: { x: 3, y: 3, z: 2 },
              label: 'Sprinkler Head - Zone A',
              status: 'operational',
              lastInspection: new Date('2023-12-10'),
            },
            {
              id: 'asset_003',
              type: 'hydrant',
              floor: 0,
              position: { x: -8, y: 0, z: 10 },
              label: 'Exterior Hydrant - North',
              status: 'operational',
              description: 'Located at north building corner',
            },
            {
              id: 'asset_004',
              type: 'gas_shutoff',
              floor: 0,
              position: { x: 5, y: 0.5, z: 5 },
              label: 'Main Gas Valve',
              status: 'maintenance',
              lastInspection: new Date('2024-01-20'),
            },
            {
              id: 'asset_005',
              type: 'stairwell',
              floor: 1,
              position: { x: -3, y: 0, z: 0 },
              label: 'Emergency Stairwell A',
              status: 'operational',
              lastInspection: new Date('2024-01-10'),
              description: 'Main circulation stair, rated 2-hour fire wall',
            },
            {
              id: 'asset_006',
              type: 'fire_exit',
              floor: 1,
              position: { x: 6, y: 0, z: 8 },
              label: 'Side Exit - East Wing',
              status: 'operational',
              lastInspection: new Date('2024-01-15'),
            },
            {
              id: 'asset_007',
              type: 'sprinkler',
              floor: 1,
              position: { x: 1, y: 3, z: -2 },
              label: 'Sprinkler Head - Zone B',
              status: 'operational',
            },
            {
              id: 'asset_008',
              type: 'fire_exit',
              floor: 2,
              position: { x: 6, y: 0, z: 8 },
              label: 'Balcony Exit - South',
              status: 'operational',
              lastInspection: new Date('2024-01-12'),
            },
            {
              id: 'asset_009',
              type: 'sprinkler',
              floor: 2,
              position: { x: -2, y: 3, z: 3 },
              label: 'Sprinkler Head - Zone C',
              status: 'operational',
            },
            {
              id: 'asset_010',
              type: 'stairwell',
              floor: 2,
              position: { x: -3, y: 0, z: 0 },
              label: 'Emergency Stairwell A (Upper)',
              status: 'operational',
            },
          ],
        },
        {
          id: 'bld_002',
          name: 'Central Medical Plaza',
          address: '456 Oak Avenue, Medical District',
          modelPath: '/models/medical-plaza.glb',
          totalFloors: 5,
          floors: [
            { number: 0, name: 'Ground Level', assets: [] },
            { number: 1, name: 'First Floor', assets: [] },
            { number: 2, name: 'Second Floor', assets: [] },
            { number: 3, name: 'Third Floor', assets: [] },
            { number: 4, name: 'Fourth Floor', assets: [] },
            { number: 5, name: 'Fifth Floor', assets: [] },
          ],
          safetyAssets: [
            {
              id: 'asset_011',
              type: 'fire_exit',
              floor: 0,
              position: { x: -4, y: 0, z: -6 },
              label: 'Main Lobby Exit',
              status: 'operational',
              lastInspection: new Date('2024-01-18'),
              description: 'Primary exit for ground floor and lobby',
            },
            {
              id: 'asset_012',
              type: 'sprinkler',
              floor: 0,
              position: { x: 2, y: 3, z: 1 },
              label: 'Sprinkler Zone A',
              status: 'operational',
            },
            {
              id: 'asset_013',
              type: 'hydrant',
              floor: 0,
              position: { x: -10, y: 0, z: 5 },
              label: 'North Hydrant',
              status: 'operational',
            },
            {
              id: 'asset_014',
              type: 'stairwell',
              floor: 1,
              position: { x: 4, y: 0, z: -2 },
              label: 'Main Stairwell',
              status: 'operational',
              description: '4-hour fire-rated stairwell, serves all floors',
            },
          ],
        },
      ];
      resolve(buildings);
    }, 500);
  });
}

export async function geocodeAddress(
  address: string
): Promise<{ lat: number; lng: number } | null> {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
        address
      )}`
    );
    const data = await response.json();
    if (data && data.length > 0) {
      return {
        lat: parseFloat(data[0].lat),
        lng: parseFloat(data[0].lon),
      };
    }
  } catch (error) {
    console.error('Geocoding error:', error);
  }
  return null;
}

export async function loadGLBModel(modelPath: string): Promise<ArrayBuffer> {
  const response = await fetch(modelPath);
  if (!response.ok) {
    throw new Error(`Failed to load model: ${response.statusText}`);
  }
  return response.arrayBuffer();
}

export async function fetchBuildingById(id: string) {
  const buildings = await loadBuildingsData();
  return buildings.find((b) => b.id === id) || null;
}