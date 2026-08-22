import React from 'react';
import { Layers, Landmark, Cpu, Car, Pickaxe, Flame, HeartPulse, ShoppingBag, PieChart, Building2 } from 'lucide-react';
import { NSESector } from '../types';

interface NSESectorPillsProps {
  activeSector: NSESector;
  onSectorChange?: (sector: NSESector) => void;
  onSelectSector?: (sector: NSESector) => void;
  sectorCounts?: Record<NSESector, number>;
  counts?: Record<NSESector, number>;
}

export const NSESectorPills: React.FC<NSESectorPillsProps> = ({
  activeSector,
  onSectorChange,
  onSelectSector,
  sectorCounts,
  counts,
}) => {
  const handleSectorChange = onSectorChange || onSelectSector || (() => {});
  const effectiveCounts = sectorCounts || counts || ({} as Record<NSESector, number>);

  const sectors: { id: NSESector; label: string; icon: React.ReactNode }[] = [
    { id: 'ALL', label: 'All F&O Stocks', icon: <Layers className="w-3.5 h-3.5 text-zinc-300" /> },
    { id: 'NIFTY50', label: 'Nifty 50 Heavyweights', icon: <PieChart className="w-3.5 h-3.5 text-blue-400" /> },
    { id: 'BANKNIFTY', label: 'Bank Nifty & Financials', icon: <Landmark className="w-3.5 h-3.5 text-emerald-400" /> },
    { id: 'IT', label: 'IT & Software', icon: <Cpu className="w-3.5 h-3.5 text-indigo-400" /> },
    { id: 'AUTO', label: 'Automobiles', icon: <Car className="w-3.5 h-3.5 text-amber-400" /> },
    { id: 'METALS', label: 'Metals & Mining', icon: <Pickaxe className="w-3.5 h-3.5 text-orange-400" /> },
    { id: 'ENERGY', label: 'Oil, Gas & Energy', icon: <Flame className="w-3.5 h-3.5 text-rose-400" /> },
    { id: 'PHARMA', label: 'Pharma & Healthcare', icon: <HeartPulse className="w-3.5 h-3.5 text-teal-400" /> },
    { id: 'FMCG', label: 'FMCG & Consumption', icon: <ShoppingBag className="w-3.5 h-3.5 text-pink-400" /> },
    { id: 'INFRA', label: 'Infra, Defence & Realty', icon: <Building2 className="w-3.5 h-3.5 text-cyan-400" /> },
  ];

  return (
    <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
      {sectors.map((sec) => {
        const isActive = activeSector === sec.id;
        const count = effectiveCounts[sec.id] ?? 0;

        return (
          <button
            key={sec.id}
            onClick={() => handleSectorChange(sec.id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition border ${
              isActive
                ? 'bg-zinc-800 text-zinc-100 border-zinc-700 shadow-sm font-semibold'
                : 'bg-zinc-950/60 hover:bg-zinc-900 text-zinc-400 hover:text-zinc-200 border-zinc-800/80'
            }`}
          >
            {sec.icon}
            <span>{sec.label}</span>
            <span
              className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono font-semibold ${
                isActive ? 'bg-zinc-700 text-zinc-200' : 'bg-zinc-900 text-zinc-500'
              }`}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
};
