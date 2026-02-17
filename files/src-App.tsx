// src/App.tsx
import React, { useState, useEffect } from 'react';
import { useAppStore } from './stores/appStore';
import AddressSearch from './components/AddressSearch';
import BuildingViewer from './components/BuildingViewer';
import SafetyAssetPanel from './components/SafetyAssetPanel';
import Header from './components/Header';
import { Building } from './types';

export default function App() {
  const {
    selectedBuilding,
    selectedAsset,
    buildings,
    loading,
    setSelectedBuilding,
    setSelectedAsset,
    loadBuildings,
  } = useAppStore();

  const [showAddressSearch, setShowAddressSearch] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    // Load buildings on mount
    loadBuildings();

    // Handle responsive resize
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [loadBuildings]);

  return (
    <div className="h-screen w-screen flex flex-col bg-slate-900 text-white overflow-hidden">
      {/* Header */}
      <Header onAddressClick={() => setShowAddressSearch(true)} />

      {/* Main Content Layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* 3D Viewer - Always visible on desktop, full width on mobile */}
        <div
          className={`${
            isMobile ? 'w-full' : 'w-7/12'
          } h-full transition-all duration-300 relative`}
        >
          {selectedBuilding ? (
            <BuildingViewer
              building={selectedBuilding}
              onAssetClick={setSelectedAsset}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900">
              <div className="text-center">
                <p className="text-2xl font-bold mb-4">No Building Selected</p>
                <p className="text-slate-400 mb-6">
                  Search for an address to get started
                </p>
                <button
                  onClick={() => setShowAddressSearch(true)}
                  className="px-6 py-3 bg-red-600 hover:bg-red-700 rounded-lg font-semibold transition-colors"
                >
                  Search Building
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Details Panel - Right sidebar on desktop, bottom sheet on mobile */}
        {!isMobile && selectedBuilding && (
          <div className="w-5/12 h-full bg-slate-800 border-l border-slate-700 overflow-y-auto">
            <SafetyAssetPanel
              building={selectedBuilding}
              selectedAsset={selectedAsset}
              onAssetSelect={setSelectedAsset}
              onClose={() => setSelectedAsset(null)}
            />
          </div>
        )}
      </div>

      {/* Mobile Bottom Sheet */}
      {isMobile && selectedBuilding && selectedAsset && (
        <div className="absolute bottom-0 left-0 right-0 bg-slate-800 border-t border-slate-700 rounded-t-2xl shadow-2xl z-50 max-h-1/2 overflow-y-auto">
          <div className="flex justify-center pt-2 pb-4">
            <div className="w-12 h-1 bg-slate-600 rounded-full"></div>
          </div>
          <SafetyAssetPanel
            building={selectedBuilding}
            selectedAsset={selectedAsset}
            onAssetSelect={setSelectedAsset}
            onClose={() => setSelectedAsset(null)}
          />
        </div>
      )}

      {/* Address Search Modal */}
      {showAddressSearch && (
        <AddressSearch
          buildings={buildings}
          onSelect={(building) => {
            setSelectedBuilding(building);
            setShowAddressSearch(false);
          }}
          onClose={() => setShowAddressSearch(false)}
        />
      )}

      {/* Loading Indicator */}
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-slate-800 p-8 rounded-lg">
            <div className="w-12 h-12 border-4 border-slate-600 border-t-red-600 rounded-full animate-spin mx-auto"></div>
            <p className="text-center mt-4">Loading building data...</p>
          </div>
        </div>
      )}
    </div>
  );
}
