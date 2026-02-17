import React, { useState, useMemo } from 'react';
import { Search, X, MapPin } from 'lucide-react';
import { Building } from '../types';

interface AddressSearchProps {
  buildings: Building[];
  onSelect: (building: Building) => void;
  onClose: () => void;
}

export default function AddressSearch({
  buildings,
  onSelect,
  onClose,
}: AddressSearchProps) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(true);

  const filteredBuildings = useMemo(() => {
    if (!query.trim()) return buildings;
    const lower = query.toLowerCase();
    return buildings.filter(
      (b) =>
        b.address.toLowerCase().includes(lower) ||
        b.name.toLowerCase().includes(lower)
    );
  }, [query, buildings]);

  const handleSelect = (building: Building) => {
    onSelect(building);
    setIsOpen(false);
  };

  const handleClose = () => {
    setIsOpen(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-start justify-center pt-20 z-50 animate-in fade-in duration-200">
      <div className="bg-slate-800 rounded-xl shadow-2xl w-96 max-h-96 flex flex-col border border-slate-700">
        <div className="p-4 border-b border-slate-700 flex items-center justify-between">
          <h2 className="text-lg font-bold">Find Building</h2>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-4 border-b border-slate-700">
          <div className="flex items-center gap-2 bg-slate-700 rounded-lg px-3 py-2">
            <Search size={18} className="text-slate-400" />
            <input
              type="text"
              placeholder="Search by address or building name..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
              className="flex-1 bg-transparent outline-none placeholder-slate-500 text-white"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {filteredBuildings.length > 0 ? (
            filteredBuildings.map((building) => (
              <button
                key={building.id}
                onClick={() => handleSelect(building)}
                className="w-full p-4 border-b border-slate-700 hover:bg-slate-700/50 transition-colors text-left group"
              >
                <div className="flex items-start gap-3">
                  <MapPin
                    size={20}
                    className="text-red-500 flex-shrink-0 mt-0.5"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold group-hover:text-red-400 transition-colors">
                      {building.name}
                    </p>
                    <p className="text-sm text-slate-400">{building.address}</p>
                    <p className="text-xs text-slate-500 mt-1">
                      {building.totalFloors} floors •{' '}
                      {building.safetyAssets.length} safety assets
                    </p>
                  </div>
                </div>
              </button>
            ))
          ) : (
            <div className="p-8 text-center">
              <p className="text-slate-400">No buildings found</p>
              <p className="text-sm text-slate-500 mt-2">Try a different search</p>
            </div>
          )}
        </div>

        {filteredBuildings.length > 0 && (
          <div className="p-3 border-t border-slate-700 bg-slate-700/20 text-xs text-slate-400 text-center">
            {filteredBuildings.length} building{filteredBuildings.length !== 1 ? 's' : ''} found
          </div>
        )}
      </div>
    </div>
  );
}