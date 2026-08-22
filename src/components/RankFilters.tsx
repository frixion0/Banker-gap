import React from 'react';
import { 
  Flame, 
  ArrowUpRight, 
  ArrowDownRight, 
  TrendingUp, 
  TrendingDown, 
  Star, 
  SlidersHorizontal,
  Layers,
  ArrowUpDown
} from 'lucide-react';
import { FilterCategory, SortField, SortDirection } from '../types';

interface RankFiltersProps {
  activeCategory: FilterCategory;
  onSelectCategory: (cat: FilterCategory) => void;
  counts: Record<FilterCategory, number>;
  sortField: SortField;
  sortDirection: SortDirection;
  onSortChange: (field: SortField) => void;
  minVolume: number;
  onMinVolumeChange: (vol: number) => void;
}

export const RankFilters: React.FC<RankFiltersProps> = ({
  activeCategory,
  onSelectCategory,
  counts,
  sortField,
  sortDirection,
  onSortChange,
  minVolume,
  onMinVolumeChange,
}) => {
  const tabs: { id: FilterCategory; label: string; icon: React.ReactNode; color?: string }[] = [
    { id: 'ALL', label: 'All Futures', icon: <Layers className="w-3.5 h-3.5" /> },
    { id: 'GAP_UP', label: 'Top Gap Up', icon: <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400" />, color: 'emerald' },
    { id: 'GAP_DOWN', label: 'Top Gap Down', icon: <ArrowDownRight className="w-3.5 h-3.5 text-rose-400" />, color: 'rose' },
    { id: 'BULL_SPREAD', label: 'Bullish Spread', icon: <TrendingUp className="w-3.5 h-3.5 text-emerald-400" /> },
    { id: 'BEAR_SPREAD', label: 'Bearish Spread', icon: <TrendingDown className="w-3.5 h-3.5 text-rose-400" /> },
    { id: 'CROSS_UP', label: 'Bull Cross', icon: <ArrowUpRight className="w-3.5 h-3.5 text-teal-400" /> },
    { id: 'CROSS_DOWN', label: 'Bear Cross', icon: <ArrowDownRight className="w-3.5 h-3.5 text-amber-400" /> },
    { id: 'OVERBOUGHT', label: 'Overbought >70', icon: <Flame className="w-3.5 h-3.5 text-rose-400" /> },
    { id: 'OVERSOLD', label: 'Oversold <30', icon: <Flame className="w-3.5 h-3.5 text-emerald-400" /> },
    { id: 'FAVORITES', label: 'Watchlist', icon: <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400/30" /> },
  ];

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
      
      {/* Category Pills Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 md:pb-0 scrollbar-thin">
        {tabs.map((tab) => {
          const isActive = activeCategory === tab.id;
          const count = counts[tab.id] ?? 0;
          return (
            <button
              key={tab.id}
              id={`filter-tab-${tab.id.toLowerCase()}`}
              onClick={() => onSelectCategory(tab.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all border ${
                isActive
                  ? 'bg-zinc-100 text-zinc-950 font-bold border-zinc-200 shadow-sm'
                  : 'bg-zinc-900/80 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 border-zinc-800/80'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
              <span className={`text-[11px] px-1.5 py-0.2 rounded-full font-mono ${
                isActive ? 'bg-zinc-300 text-zinc-950 font-semibold' : 'bg-zinc-800 text-zinc-400'
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Right Filters: Volume threshold & Sort Field */}
      <div className="flex items-center gap-2 self-end md:self-auto">
        
        {/* Min 24h Volume Filter */}
        <div className="flex items-center bg-zinc-900/80 border border-zinc-800 rounded-xl px-2.5 py-1 text-xs text-zinc-300">
          <SlidersHorizontal className="w-3 h-3 text-zinc-400 mr-1.5" />
          <span className="text-[11px] text-zinc-400 mr-1">Vol:</span>
          <select
            id="select-min-volume"
            value={minVolume}
            onChange={(e) => onMinVolumeChange(Number(e.target.value))}
            className="bg-transparent text-xs text-zinc-200 focus:outline-none cursor-pointer pr-1 font-mono"
          >
            <option value={0} className="bg-zinc-900">All Volumes</option>
            <option value={10000000} className="bg-zinc-900">&gt; $10M</option>
            <option value={50000000} className="bg-zinc-900">&gt; $50M</option>
            <option value={100000000} className="bg-zinc-900">&gt; $100M</option>
            <option value={500000000} className="bg-zinc-900">&gt; $500M</option>
          </select>
        </div>

        {/* Quick Sort Dropdown */}
        <div className="flex items-center bg-zinc-900/80 border border-zinc-800 rounded-xl px-2.5 py-1 text-xs text-zinc-300">
          <ArrowUpDown className="w-3 h-3 text-zinc-400 mr-1.5" />
          <span className="text-[11px] text-zinc-400 mr-1">Sort:</span>
          <select
            id="select-sort-field"
            value={sortField}
            onChange={(e) => onSortChange(e.target.value as SortField)}
            className="bg-transparent text-xs text-zinc-200 focus:outline-none cursor-pointer pr-1"
          >
            <option value="gapRank" className="bg-zinc-900">Rank: Candle Gap</option>
            <option value="verticalGap" className="bg-zinc-900">Vertical Gap Value</option>
            <option value="bodySpread" className="bg-zinc-900">Body Momentum Spread</option>
            <option value="currentSMI" className="bg-zinc-900">SMI Level (0-100)</option>
            <option value="smiDelta" className="bg-zinc-900">SMI Delta (Step)</option>
            <option value="priceChangePercent24h" className="bg-zinc-900">24h Price Change %</option>
            <option value="quoteVolume24h" className="bg-zinc-900">24h USDT Volume</option>
            <option value="lastPrice" className="bg-zinc-900">Price</option>
          </select>
          <span className="text-[10px] text-zinc-400 font-mono ml-1">
            {sortDirection === 'desc' ? '▼' : '▲'}
          </span>
        </div>

      </div>

    </div>
  );
};
