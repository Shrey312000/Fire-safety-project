import React from 'react';
import { Search, AlertCircle, Settings } from 'lucide-react';

interface HeaderProps {
  onAddressClick: () => void;
}

export default function Header({ onAddressClick }: HeaderProps) {
  return (
    <header className="bg-slate-800 border-b border-slate-700 px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center font-bold text-white">
          🚒
        </div>
        <div>
          <h1 className="font-bold text-lg">FireResponse</h1>
          <p className="text-xs text-slate-400">Building Safety Intelligence</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex items-center gap-2 px-3 py-2 bg-slate-700/50 rounded-lg">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <p className="text-xs text-slate-300">System Online</p>
        </div>

        <button
          onClick={onAddressClick}
          className="p-2 hover:bg-slate-700 rounded-lg transition-colors flex items-center gap-2"
          title="Search building"
        >
          <Search size={20} />
        </button>

        <button
          className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
          title="Active incidents"
        >
          <AlertCircle size={20} className="text-amber-500" />
        </button>

        <button
          className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
          title="Settings"
        >
          <Settings size={20} />
        </button>
      </div>
    </header>
  );
}