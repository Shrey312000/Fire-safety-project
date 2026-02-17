import React from 'react';
import { Building, SafetyAsset } from '../types';
import { CheckCircle, AlertCircle, Clock, ChevronRight, X } from 'lucide-react';

interface SafetyAssetPanelProps {
  building: Building;
  selectedAsset: SafetyAsset | null;
  onAssetSelect: (asset: SafetyAsset | null) => void;
  onClose: () => void;
}

const ASSET_LABELS: Record<string, { label: string; icon: string; color: string }> = {
  fire_exit: { label: 'Fire Exit', icon: '🚪', color: 'text-red-500' },
  sprinkler: { label: 'Sprinkler', icon: '💧', color: 'text-blue-500' },
  hydrant: { label: 'Fire Hydrant', icon: '🔴', color: 'text-cyan-500' },
  gas_shutoff: { label: 'Gas Shutoff', icon: '⚙️', color: 'text-orange-500' },
  stairwell: { label: 'Stairwell', icon: '🪜', color: 'text-green-500' },
};

export default function SafetyAssetPanel({
  building,
  selectedAsset,
  onAssetSelect,
  onClose,
}: SafetyAssetPanelProps) {
  const assetsByFloor = React.useMemo(() => {
    const grouped: Record<number, SafetyAsset[]> = {};
    building.safetyAssets.forEach((asset) => {
      if (!grouped[asset.floor]) grouped[asset.floor] = [];
      grouped[asset.floor].push(asset);
    });
    return grouped;
  }, [building]);

  const statusConfig = {
    operational: { icon: CheckCircle, color: 'text-green-500', label: 'Operational' },
    maintenance: { icon: AlertCircle, color: 'text-yellow-500', label: 'Maintenance' },
    unknown: { icon: Clock, color: 'text-slate-400', label: 'Unknown' },
  };

  return (
    <div className="h-full flex flex-col bg-slate-800">
      <div className="p-4 border-b border-slate-700 flex items-center justify-between">
        <h2 className="text-lg font-bold">Safety Assets</h2>
        <button
          onClick={() => onAssetSelect(null)}
          className="p-1 hover:bg-slate-700 rounded transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {selectedAsset ? (
          <div className="p-4 space-y-4">
            <button
              onClick={() => onAssetSelect(null)}
              className="w-full flex items-center justify-between p-2 hover:bg-slate-700 rounded transition-colors mb-2"
            >
              <span className="text-sm font-semibold text-slate-300">← Back to List</span>
            </button>

            <div className="bg-slate-700/50 p-4 rounded-lg">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl">
                  {ASSET_LABELS[selectedAsset.type].icon}
                </span>
                <div>
                  <h3 className="font-bold text-lg">
                    {ASSET_LABELS[selectedAsset.type].label}
                  </h3>
                  <p className="text-sm text-slate-400">{selectedAsset.label}</p>
                </div>
              </div>
            </div>

            <div className="grid gap-3">
              <div className="bg-slate-700/30 p-3 rounded-lg">
                <p className="text-xs text-slate-400 mb-1">Asset ID</p>
                <p className="font-mono text-sm">{selectedAsset.id}</p>
              </div>

              <div className="bg-slate-700/30 p-3 rounded-lg">
                <p className="text-xs text-slate-400 mb-1">Floor</p>
                <p className="text-lg font-bold">
                  {selectedAsset.floor === 0 ? 'Ground Level' : `Floor ${selectedAsset.floor}`}
                </p>
              </div>

              <div className="bg-slate-700/30 p-3 rounded-lg">
                <p className="text-xs text-slate-400 mb-2">Status</p>
                <div className="flex items-center gap-2">
                  {React.createElement(
                    statusConfig[selectedAsset.status].icon,
                    {
                      size: 18,
                      className: statusConfig[selectedAsset.status].color,
                    }
                  )}
                  <span className="font-semibold">
                    {statusConfig[selectedAsset.status].label}
                  </span>
                </div>
              </div>

              {selectedAsset.lastInspection && (
                <div className="bg-slate-700/30 p-3 rounded-lg">
                  <p className="text-xs text-slate-400 mb-1">Last Inspection</p>
                  <p className="text-sm">
                    {new Date(selectedAsset.lastInspection).toLocaleDateString()}
                  </p>
                </div>
              )}

              {selectedAsset.description && (
                <div className="bg-slate-700/30 p-3 rounded-lg">
                  <p className="text-xs text-slate-400 mb-1">Description</p>
                  <p className="text-sm text-slate-300">
                    {selectedAsset.description}
                  </p>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2 pt-4">
              <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold text-sm transition-colors">
                View Route
              </button>
              <button className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg font-semibold text-sm transition-colors">
                Report Issue
              </button>
            </div>
          </div>
        ) : (
          <div className="divide-y divide-slate-700">
            {Object.keys(assetsByFloor)
              .map(Number)
              .sort((a, b) => a - b)
              .map((floor) => (
                <div key={floor}>
                  <div className="p-3 bg-slate-700/30 font-semibold sticky top-0">
                    {floor === 0 ? '🏢 Ground Level' : `🔢 Floor ${floor}`}
                  </div>
                  <div className="divide-y divide-slate-700">
                    {assetsByFloor[floor].map((asset) => (
                      <button
                        key={asset.id}
                        onClick={() => onAssetSelect(asset)}
                        className="w-full p-3 hover:bg-slate-700/50 transition-colors text-left group"
                      >
                        <div className="flex items-start gap-3">
                          <span className="text-xl mt-0.5">
                            {ASSET_LABELS[asset.type].icon}
                          </span>
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold group-hover:text-red-400 transition-colors">
                              {asset.label}
                            </p>
                            <div className="flex items-center gap-2 mt-1">
                              {React.createElement(
                                statusConfig[asset.status].icon,
                                {
                                  size: 14,
                                  className: statusConfig[asset.status].color,
                                }
                              )}
                              <p className="text-xs text-slate-400">
                                {statusConfig[asset.status].label}
                              </p>
                            </div>
                          </div>
                          <ChevronRight
                            size={18}
                            className="text-slate-500 group-hover:text-slate-300 transition-colors"
                          />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}