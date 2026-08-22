import React, { useState } from 'react';
import { 
  Flame, 
  ArrowUpRight, 
  ArrowDownRight, 
  TrendingUp, 
  TrendingDown, 
  Star, 
  SlidersHorizontal, 
  Layers, 
  ArrowUpDown,
  Zap,
  Clock,
  Ruler,
  X,
  Filter,
  Activity,
  ShieldAlert
} from 'lucide-react';
import { FilterCategory, SortField, SortDirection, GapFilterConfig } from '../types';

interface RankFiltersProps {
  activeCategory: FilterCategory;
  onSelectCategory?: (cat: FilterCategory) => void;
  onCategoryChange?: (cat: FilterCategory) => void;
  counts: Record<FilterCategory, number>;
  sortField?: SortField;
  sortDirection?: SortDirection;
  onSortChange?: (field: SortField) => void;
  minVolume?: number;
  onMinVolumeChange?: (vol: number) => void;
  gapFilter: GapFilterConfig;
  onGapFilterChange: (config: GapFilterConfig) => void;
  freshGapsCount: number;
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
}

export const RankFilters: React.FC<RankFiltersProps> = ({
  activeCategory,
  onSelectCategory,
  onCategoryChange,
  counts = {} as Record<FilterCategory, number>,
  sortField = 'gapRank',
  sortDirection = 'desc',
  onSortChange,
  minVolume = 0,
  onMinVolumeChange,
  gapFilter,
  onGapFilterChange,
  freshGapsCount,
}) => {
  const [isCustomAge, setIsCustomAge] = useState<boolean>(
    gapFilter.maxCandlesAgo !== null && ![0, 1, 2, 3, 5, 10].includes(gapFilter.maxCandlesAgo)
  );
  const [isCustomMinGap, setIsCustomMinGap] = useState<boolean>(
    gapFilter.minGapSize > 0 && ![0.5, 1.0, 2.0, 3.0, 5.0].includes(gapFilter.minGapSize)
  );

  const handleSelectTab = (cat: FilterCategory) => {
    if (onCategoryChange) {
      onCategoryChange(cat);
    } else if (onSelectCategory) {
      onSelectCategory(cat);
    }
  };

  const tabs: { id: FilterCategory; label: string; icon: React.ReactNode; color?: string }[] = [
    { id: 'ALL', label: 'All Futures', icon: <Layers className="w-3.5 h-3.5" /> },
    { id: 'TOP_GAINERS', label: '🔥 Top Gainers', icon: <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />, color: 'emerald' },
    { id: 'TOP_LOSERS', label: '🔻 Top Losers', icon: <TrendingDown className="w-3.5 h-3.5 text-rose-400" />, color: 'rose' },
    { id: 'LONG_BUILDUP', label: '📈 Long Buildup', icon: <Activity className="w-3.5 h-3.5 text-emerald-400" />, color: 'emerald' },
    { id: 'SHORT_BUILDUP', label: '📉 Short Buildup', icon: <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />, color: 'rose' },
    { id: 'FRESH_GAP', label: '⚡ Fresh Gaps', icon: <Zap className="w-3.5 h-3.5 text-emerald-400" />, color: 'emerald' },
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

  const isGapFilterActive = 
    gapFilter.freshOnly || 
    gapFilter.maxCandlesAgo !== null || 
    gapFilter.minGapSize > 0 || 
    gapFilter.gapDirection !== 'ALL';

  const handleResetGapFilter = () => {
    setIsCustomAge(false);
    setIsCustomMinGap(false);
    onGapFilterChange({
      freshOnly: false,
      maxCandlesAgo: null,
      minGapSize: 0,
      gapDirection: 'ALL',
    });
  };

  const handleToggleFreshOnly = () => {
    if (gapFilter.freshOnly) {
      onGapFilterChange({ ...gapFilter, freshOnly: false });
    } else {
      onGapFilterChange({
        ...gapFilter,
        freshOnly: true,
        maxCandlesAgo: 0,
      });
      setIsCustomAge(false);
    }
  };

  const handleAgePresetChange = (val: string) => {
    if (val === 'any') {
      setIsCustomAge(false);
      onGapFilterChange({
        ...gapFilter,
        freshOnly: false,
        maxCandlesAgo: null,
      });
    } else if (val === 'custom') {
      setIsCustomAge(true);
      if (gapFilter.maxCandlesAgo === null) {
        onGapFilterChange({ ...gapFilter, maxCandlesAgo: 3 });
      }
    } else {
      const num = parseInt(val, 10);
      setIsCustomAge(false);
      onGapFilterChange({
        ...gapFilter,
        freshOnly: num === 0,
        maxCandlesAgo: num,
      });
    }
  };

  const handleMinGapPresetChange = (val: string) => {
    if (val === 'any') {
      setIsCustomMinGap(false);
      onGapFilterChange({ ...gapFilter, minGapSize: 0 });
    } else if (val === 'custom') {
      setIsCustomMinGap(true);
      if (gapFilter.minGapSize === 0) {
        onGapFilterChange({ ...gapFilter, minGapSize: 1.5 });
      }
    } else {
      const num = parseFloat(val);
      setIsCustomMinGap(false);
      onGapFilterChange({ ...gapFilter, minGapSize: num });
    }
  };

  return (
    <div className="flex flex-col gap-2.5 mb-3 sm:mb-4">
      
      {/* Row 1: Category Pills Tabs & Standard Volume / Sort */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5 sm:gap-3">
        
        {/* Category Pills Tabs (Smooth touch scroll) */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 no-scrollbar touch-pan-x max-w-full">
          {tabs.map((tab) => {
            const isActive = activeCategory === tab.id;
            const count = (counts && counts[tab.id]) ?? 0;
            return (
              <button
                key={tab.id}
                id={`filter-tab-${tab.id.toLowerCase()}`}
                onClick={() => handleSelectTab(tab.id)}
                className={`flex items-center gap-1.5 min-h-[34px] sm:min-h-[32px] px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all border shrink-0 active:scale-95 ${
                  isActive
                    ? 'bg-zinc-100 text-zinc-950 font-bold border-zinc-200 shadow-sm'
                    : 'bg-zinc-900/80 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 border-zinc-800/80 active:bg-zinc-800'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                <span className={`text-[10px] sm:text-[11px] px-1.5 py-0.2 rounded-full font-mono ${
                  isActive ? 'bg-zinc-300 text-zinc-950 font-semibold' : 'bg-zinc-800 text-zinc-400'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Filters: Volume threshold & Sort Field */}
        <div className="flex items-center justify-between sm:justify-end gap-2 w-full md:w-auto shrink-0">
          
          {/* Min 24h Volume Filter */}
          <div className="flex-1 sm:flex-initial flex items-center min-h-[34px] sm:min-h-[32px] bg-zinc-900/80 border border-zinc-800 rounded-xl px-2.5 py-1 text-xs text-zinc-300">
            <SlidersHorizontal className="w-3 h-3 text-zinc-400 mr-1.5 shrink-0" />
            <span className="text-[11px] text-zinc-400 mr-1 shrink-0">Vol:</span>
            <select
              id="select-min-volume"
              value={minVolume}
              onChange={(e) => onMinVolumeChange?.(Number(e.target.value))}
              className="w-full bg-transparent text-xs text-zinc-200 focus:outline-none cursor-pointer pr-1 font-mono"
              aria-label="Filter minimum 24h volume"
            >
              <option value={0} className="bg-zinc-900">All Vol</option>
              <option value={10000000} className="bg-zinc-900">&gt;$10M</option>
              <option value={50000000} className="bg-zinc-900">&gt;$50M</option>
              <option value={100000000} className="bg-zinc-900">&gt;$100M</option>
              <option value={500000000} className="bg-zinc-900">&gt;$500M</option>
            </select>
          </div>

          {/* Quick Sort Dropdown */}
          <div className="flex-1 sm:flex-initial flex items-center min-h-[34px] sm:min-h-[32px] bg-zinc-900/80 border border-zinc-800 rounded-xl px-2.5 py-1 text-xs text-zinc-300">
            <ArrowUpDown className="w-3 h-3 text-zinc-400 mr-1.5 shrink-0" />
            <span className="text-[11px] text-zinc-400 mr-1 shrink-0">Sort:</span>
            <select
              id="select-sort-field"
              value={sortField}
              onChange={(e) => onSortChange?.(e.target.value as SortField)}
              className="w-full bg-transparent text-xs text-zinc-200 focus:outline-none cursor-pointer pr-1"
              aria-label="Sort screener table"
            >
              <option value="gapRank" className="bg-zinc-900">Gap Rank</option>
              <option value="verticalGap" className="bg-zinc-900">Vertical Gap</option>
              <option value="bodySpread" className="bg-zinc-900">Body Spread</option>
              <option value="currentSMI" className="bg-zinc-900">SMI Level</option>
              <option value="smiDelta" className="bg-zinc-900">SMI Delta</option>
              <option value="priceChangePercent24h" className="bg-zinc-900">24h Change %</option>
              <option value="quoteVolume24h" className="bg-zinc-900">24h Volume</option>
              <option value="lastPrice" className="bg-zinc-900">Price</option>
            </select>
            <span className="text-[10px] text-zinc-400 font-mono ml-1 shrink-0">
              {sortDirection === 'desc' ? '▼' : '▲'}
            </span>
          </div>

        </div>

      </div>

      {/* Row 2: Dedicated Gap Recency & Magnitude Scanner Toolbar */}
      <div className={`flex flex-wrap items-center justify-between gap-2.5 px-3 py-2 sm:py-2.5 rounded-xl border transition-all ${
        isGapFilterActive 
          ? 'bg-emerald-950/25 border-emerald-500/30 shadow-sm' 
          : 'bg-zinc-900/60 border-zinc-800/80'
      }`}>
        
        {/* Left Side: Gap Age & Freshness Controls */}
        <div className="flex flex-wrap items-center gap-2">
          
          {/* Quick Fresh Gaps Toggle */}
          <button
            id="btn-filter-fresh-gaps"
            onClick={handleToggleFreshOnly}
            className={`flex items-center gap-1.5 min-h-[32px] px-3 py-1 rounded-lg text-xs font-semibold transition border active:scale-95 ${
              gapFilter.freshOnly || (gapFilter.maxCandlesAgo === 0)
                ? 'bg-emerald-500 text-zinc-950 border-emerald-400 shadow-md shadow-emerald-500/20 font-bold'
                : 'bg-zinc-850 hover:bg-zinc-800 text-zinc-300 hover:text-zinc-100 border-zinc-700/80'
            }`}
            title="Filter tokens where a gap occurred on the active candle (0 candles ago)"
          >
            <Zap className={`w-3.5 h-3.5 ${gapFilter.freshOnly ? 'text-zinc-950 fill-zinc-950' : 'text-emerald-400'}`} />
            <span>⚡ Fresh Gaps Only</span>
            <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono font-bold ${
              gapFilter.freshOnly ? 'bg-zinc-900 text-emerald-300' : 'bg-zinc-800 text-zinc-400'
            }`}>
              {freshGapsCount}
            </span>
          </button>

          {/* Gap Recency (Candles Ago) Filter */}
          <div className="flex items-center min-h-[32px] bg-zinc-900 border border-zinc-800 rounded-lg px-2.5 py-1 text-xs text-zinc-300">
            <Clock className="w-3.5 h-3.5 text-zinc-400 mr-1.5 shrink-0" />
            <span className="text-[11px] text-zinc-400 mr-1.5 shrink-0 font-medium">Gap Age:</span>
            <select
              id="select-gap-candles-ago"
              value={
                isCustomAge 
                  ? 'custom' 
                  : gapFilter.maxCandlesAgo === null 
                    ? 'any' 
                    : String(gapFilter.maxCandlesAgo)
              }
              onChange={(e) => handleAgePresetChange(e.target.value)}
              className="bg-transparent text-xs text-zinc-200 focus:outline-none cursor-pointer pr-1 font-mono"
              aria-label="Filter gap recency by candles ago"
            >
              <option value="any" className="bg-zinc-900">Any Age (All Bars)</option>
              <option value="0" className="bg-zinc-900">0 bars (Fresh Active Bar)</option>
              <option value="1" className="bg-zinc-900">≤ 1 bar ago</option>
              <option value="2" className="bg-zinc-900">≤ 2 bars ago</option>
              <option value="3" className="bg-zinc-900">≤ 3 bars ago</option>
              <option value="5" className="bg-zinc-900">≤ 5 bars ago</option>
              <option value="10" className="bg-zinc-900">≤ 10 bars ago</option>
              <option value="custom" className="bg-zinc-900">Custom (X bars ago)...</option>
            </select>
          </div>

          {/* Custom X Candles Ago Input (Appears when Custom is selected) */}
          {isCustomAge && (
            <div className="flex items-center min-h-[32px] bg-zinc-900 border border-emerald-500/50 rounded-lg px-2 py-0.5 text-xs text-zinc-200 animate-in fade-in zoom-in-95 duration-150">
              <span className="text-[11px] text-zinc-400 mr-1.5">≤</span>
              <input
                id="input-custom-gap-candles-ago"
                type="number"
                min="0"
                max="50"
                value={gapFilter.maxCandlesAgo ?? 3}
                onChange={(e) => {
                  const val = parseInt(e.target.value, 10);
                  onGapFilterChange({
                    ...gapFilter,
                    freshOnly: val === 0,
                    maxCandlesAgo: isNaN(val) ? 0 : Math.max(0, Math.min(50, val)),
                  });
                }}
                className="w-12 bg-zinc-950 border border-zinc-700 rounded px-1.5 py-0.5 text-xs text-emerald-400 font-mono font-bold text-center focus:outline-none focus:border-emerald-400"
                placeholder="X"
                aria-label="Custom X candles ago"
              />
              <span className="text-[11px] text-zinc-400 ml-1.5">bars ago</span>
            </div>
          )}

          {/* Minimum Gap Size Filter (Optional) */}
          <div className="flex items-center min-h-[32px] bg-zinc-900 border border-zinc-800 rounded-lg px-2.5 py-1 text-xs text-zinc-300">
            <Ruler className="w-3.5 h-3.5 text-zinc-400 mr-1.5 shrink-0" />
            <span className="text-[11px] text-zinc-400 mr-1.5 shrink-0 font-medium">Min Gap:</span>
            <select
              id="select-min-gap-size"
              value={
                isCustomMinGap 
                  ? 'custom' 
                  : gapFilter.minGapSize === 0 
                    ? 'any' 
                    : String(gapFilter.minGapSize)
              }
              onChange={(e) => handleMinGapPresetChange(e.target.value)}
              className="bg-transparent text-xs text-zinc-200 focus:outline-none cursor-pointer pr-1 font-mono"
              aria-label="Filter minimum gap detachment size"
            >
              <option value="any" className="bg-zinc-900">Any Size (Optional)</option>
              <option value="0.5" className="bg-zinc-900">≥ 0.5 SMI pt</option>
              <option value="1.0" className="bg-zinc-900">≥ 1.0 SMI pt</option>
              <option value="2.0" className="bg-zinc-900">≥ 2.0 SMI pt</option>
              <option value="3.0" className="bg-zinc-900">≥ 3.0 SMI pt</option>
              <option value="5.0" className="bg-zinc-900">≥ 5.0 SMI pt</option>
              <option value="custom" className="bg-zinc-900">Custom Min Pt...</option>
            </select>
          </div>

          {/* Custom Min Gap Input */}
          {isCustomMinGap && (
            <div className="flex items-center min-h-[32px] bg-zinc-900 border border-emerald-500/50 rounded-lg px-2 py-0.5 text-xs text-zinc-200 animate-in fade-in zoom-in-95 duration-150">
              <span className="text-[11px] text-zinc-400 mr-1">≥</span>
              <input
                id="input-custom-min-gap-size"
                type="number"
                step="0.1"
                min="0.1"
                max="50"
                value={gapFilter.minGapSize}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  onGapFilterChange({
                    ...gapFilter,
                    minGapSize: isNaN(val) ? 0 : Math.max(0, val),
                  });
                }}
                className="w-14 bg-zinc-950 border border-zinc-700 rounded px-1.5 py-0.5 text-xs text-emerald-400 font-mono font-bold text-center focus:outline-none focus:border-emerald-400"
                placeholder="1.5"
                aria-label="Custom minimum gap size in SMI points"
              />
              <span className="text-[11px] text-zinc-400 ml-1">pt</span>
            </div>
          )}

          {/* Gap Direction Filter */}
          <div className="flex items-center min-h-[32px] bg-zinc-900 border border-zinc-800 rounded-lg px-2 py-1 text-xs text-zinc-300">
            <span className="text-[11px] text-zinc-400 mr-1.5 shrink-0">Dir:</span>
            <select
              id="select-gap-direction"
              value={gapFilter.gapDirection}
              onChange={(e) => onGapFilterChange({ ...gapFilter, gapDirection: e.target.value as any })}
              className="bg-transparent text-xs text-zinc-200 focus:outline-none cursor-pointer pr-1 font-medium"
              aria-label="Filter gap direction"
            >
              <option value="ALL" className="bg-zinc-900">All Gaps (Up & Down)</option>
              <option value="GAP_UP" className="bg-zinc-900">🟢 Gap Up Only</option>
              <option value="GAP_DOWN" className="bg-zinc-900">🔴 Gap Down Only</option>
            </select>
          </div>

        </div>

        {/* Right Side: Reset Gap Filters Button & Status */}
        {isGapFilterActive && (
          <div className="flex items-center gap-2 ml-auto shrink-0 animate-in fade-in duration-150">
            <span className="text-[11px] text-emerald-400 font-mono font-semibold hidden sm:inline">
              Gap Filters Active
            </span>
            <button
              id="btn-reset-gap-filters"
              onClick={handleResetGapFilter}
              className="min-h-[28px] px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-rose-500/20 text-zinc-300 hover:text-rose-300 border border-zinc-700 hover:border-rose-500/40 text-xs font-medium flex items-center gap-1 transition active:scale-95"
              title="Reset all gap filters back to default"
            >
              <X className="w-3.5 h-3.5" />
              <span>Reset Gap Filter</span>
            </button>
          </div>
        )}

      </div>

    </div>
  );
};
