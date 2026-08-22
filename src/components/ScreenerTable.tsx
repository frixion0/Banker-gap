import React, { useState } from 'react';
import { 
  Star, 
  ArrowUpRight, 
  ArrowDownRight, 
  TrendingUp, 
  TrendingDown, 
  ExternalLink,
  ChevronUp,
  ChevronDown,
  Sparkles,
  Layers,
  BarChart2,
  LayoutGrid,
  List,
  Zap,
  Clock
} from 'lucide-react';
import { ScreenerItem, SortField, SortDirection } from '../types';
import { SMISparkline } from './SMISparkline';

interface ScreenerTableProps {
  items: ScreenerItem[];
  favorites: string[];
  onToggleFavorite: (symbol: string) => void;
  onSelectTicker: (item: ScreenerItem) => void;
  sortField: SortField;
  sortDirection: SortDirection;
  onSortChange: (field: SortField) => void;
  isScanning: boolean;
}

export const ScreenerTable: React.FC<ScreenerTableProps> = ({
  items,
  favorites,
  onToggleFavorite,
  onSelectTicker,
  sortField,
  sortDirection,
  onSortChange,
  isScanning,
}) => {
  const [viewLayout, setViewLayout] = useState<'table' | 'cards'>('table');

  const formatCurrency = (val: number) => {
    if (val >= 1000) {
      return val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    } else if (val >= 1) {
      return val.toFixed(4);
    } else if (val >= 0.0001) {
      return val.toFixed(6);
    } else {
      return val.toFixed(8);
    }
  };

  const formatVolume = (val: number) => {
    if (val >= 1e9) return `$${(val / 1e9).toFixed(2)}B`;
    if (val >= 1e6) return `$${(val / 1e6).toFixed(2)}M`;
    if (val >= 1e3) return `$${(val / 1e3).toFixed(1)}K`;
    return `$${val.toFixed(0)}`;
  };

  const renderSortArrow = (field: SortField) => {
    if (sortField !== field) {
      return <ChevronDown className="w-3 h-3 text-zinc-600 opacity-0 group-hover:opacity-100 transition" />;
    }
    return sortDirection === 'desc' ? (
      <ChevronDown className="w-3.5 h-3.5 text-emerald-400 font-bold" />
    ) : (
      <ChevronUp className="w-3.5 h-3.5 text-emerald-400 font-bold" />
    );
  };

  if (items.length === 0) {
    return (
      <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-8 sm:p-12 text-center">
        <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center mx-auto mb-3 text-zinc-500">
          <Layers className="w-6 h-6" />
        </div>
        <h3 className="text-sm font-semibold text-zinc-300 mb-1">No Crypto Futures Match Filters</h3>
        <p className="text-xs text-zinc-500 max-w-sm mx-auto">
          Try resetting the search query, lowering the minimum volume filter, or switching to the "All Futures" tab.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-zinc-900/70 border border-zinc-800/90 rounded-2xl overflow-hidden shadow-xl">
      
      {/* Top Bar for View Switcher (Visible on mobile & desktop) */}
      <div className="px-3 sm:px-4 py-2 sm:py-2.5 bg-zinc-950/90 border-b border-zinc-800 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs text-zinc-400">
          <span className="font-semibold text-zinc-200">{items.length} Pairs</span>
          <span className="text-zinc-600">•</span>
          <span className="hidden sm:inline">Pine Script® v6 Wickless Floating Candles</span>
        </div>

        {/* Table vs Grid View Toggle */}
        <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-0.5 text-xs">
          <button
            onClick={() => setViewLayout('table')}
            className={`px-2.5 py-1 rounded-md flex items-center gap-1.5 transition ${
              viewLayout === 'table'
                ? 'bg-zinc-800 text-emerald-400 font-semibold shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
            title="Table View (with sticky columns)"
          >
            <List className="w-3.5 h-3.5" />
            <span className="text-[11px]">Table</span>
          </button>
          <button
            onClick={() => setViewLayout('cards')}
            className={`px-2.5 py-1 rounded-md flex items-center gap-1.5 transition ${
              viewLayout === 'cards'
                ? 'bg-zinc-800 text-emerald-400 font-semibold shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
            title="Mobile Cards Feed (Touch-Optimized)"
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span className="text-[11px]">Cards</span>
          </button>
        </div>
      </div>

      {/* ----------------- VIEW MODE 1: MOBILE CARDS GRID ----------------- */}
      {viewLayout === 'cards' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 p-3 sm:p-4 bg-zinc-950/40">
          {items.map((item, index) => {
            const isFav = favorites.includes(item.symbol);
            const isPriceUp = item.priceChangePercent24h >= 0;
            const isSmiBull = item.isBull;
            const isOverbought = item.isOverbought;
            const isOversold = item.isOversold;
            const isGapUp = item.gapType === 'GAP_UP' || item.gapRankScore > 1.5;
            const isGapDown = item.gapType === 'GAP_DOWN' || item.gapRankScore < -1.5;

            return (
              <div
                key={item.symbol}
                id={`card-${item.symbol.toLowerCase()}`}
                onClick={() => onSelectTicker(item)}
                className="bg-zinc-900/80 hover:bg-zinc-850 border border-zinc-800 hover:border-zinc-700 rounded-xl p-3.5 cursor-pointer transition flex flex-col justify-between group active:scale-[0.99] shadow-sm"
              >
                {/* Card Top: Asset Info, Star, Price */}
                <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-zinc-800/80">
                  <div className="flex items-center gap-2.5">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(item.symbol);
                      }}
                      className="w-8 h-8 flex items-center justify-center -ml-1 text-zinc-600 hover:text-amber-400 active:scale-90 transition"
                      aria-label="Toggle Watchlist"
                    >
                      <Star className={`w-4 h-4 ${isFav ? 'text-amber-400 fill-amber-400' : ''}`} />
                    </button>

                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs shadow-sm shrink-0 ${
                      isSmiBull 
                        ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' 
                        : 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
                    }`}>
                      {item.baseAsset.slice(0, 3)}
                    </div>

                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-zinc-100 text-sm">{item.baseAsset}</span>
                        <span className="text-[10px] text-zinc-400 font-mono">USDT</span>
                      </div>
                      <span className="text-[10px] text-zinc-500 font-mono">#{index + 1} • Perp</span>
                    </div>
                  </div>

                  {/* Price & 24h change */}
                  <div className="text-right">
                    <div className="font-bold font-mono text-zinc-100 text-sm">
                      ${formatCurrency(item.lastPrice)}
                    </div>
                    <div className={`text-xs font-bold font-mono ${isPriceUp ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {isPriceUp ? '+' : ''}{item.priceChangePercent24h.toFixed(2)}%
                    </div>
                  </div>
                </div>

                {/* Card Middle: SMI Sparkline Preview */}
                <div className="py-3 flex flex-col items-center justify-center bg-zinc-950/50 rounded-lg my-2.5 px-2 border border-zinc-850">
                  <div className="w-full flex items-center justify-between text-[11px] text-zinc-400 mb-1 px-1">
                    <span className="flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-emerald-400" />
                      <span>SMI Floating Candles</span>
                    </span>
                    <span className="font-mono text-zinc-300">
                      SMI: <strong className={isOverbought ? 'text-rose-400' : isOversold ? 'text-emerald-400' : 'text-zinc-100'}>{item.currentSMI.toFixed(1)}</strong> / 100
                    </span>
                  </div>
                  <div className="w-full flex justify-center py-1">
                    <SMISparkline candles={item.sparkline} width={220} height={44} showLabels={true} />
                  </div>
                </div>

                {/* Card Bottom: Gap Rank Badge & Action */}
                <div className="flex items-center justify-between gap-2 pt-1">
                  <div>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {item.isFreshGap && (
                        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-400 text-zinc-950 shadow-sm animate-pulse">
                          <Zap className="w-2.5 h-2.5 fill-zinc-950" />
                          FRESH
                        </span>
                      )}
                      
                      {isGapUp ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                          <ArrowUpRight className="w-3.5 h-3.5" />
                          +{item.gapRankScore > 0 ? item.gapRankScore.toFixed(2) : item.smiDelta.toFixed(2)} Gap Up
                        </span>
                      ) : isGapDown ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40">
                          <ArrowDownRight className="w-3.5 h-3.5" />
                          {item.gapRankScore < 0 ? item.gapRankScore.toFixed(2) : `-${item.smiDelta.toFixed(2)}`} Gap Down
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium bg-zinc-800 text-zinc-300 border border-zinc-700">
                          {item.smiDelta >= 0 ? `+${item.smiDelta.toFixed(1)}` : item.smiDelta.toFixed(1)} Overlap
                        </span>
                      )}
                    </div>

                    {/* Gap Recency info */}
                    <div className="flex items-center gap-2 text-[10px] text-zinc-400 font-mono mt-1">
                      {item.lastGapCandlesAgo >= 0 ? (
                        <span className="flex items-center gap-1 text-zinc-300">
                          <Clock className="w-3 h-3 text-zinc-400" />
                          {item.lastGapCandlesAgo === 0 ? '0 bars ago (Active)' : `${item.lastGapCandlesAgo} bar${item.lastGapCandlesAgo > 1 ? 's' : ''} ago`} ({item.lastGapSize.toFixed(1)} pt)
                        </span>
                      ) : (
                        <span>No gap in 30 bars</span>
                      )}
                      <span>•</span>
                      <span>Vol: {formatVolume(item.quoteVolume24h)}</span>
                    </div>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectTicker(item);
                    }}
                    className="min-h-[36px] px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-emerald-600 hover:text-white text-zinc-300 transition text-xs font-medium flex items-center gap-1.5 active:scale-95 shadow-sm shrink-0"
                  >
                    <BarChart2 className="w-3.5 h-3.5" />
                    <span>Chart</span>
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      ) : (
        /* ----------------- VIEW MODE 2: RESPONSIVE TABLE WITH STICKY HEADERS ----------------- */
        <div className="overflow-x-auto no-scrollbar scrollbar-thin">
          <table className="w-full text-left border-collapse text-xs">
            
            {/* Table Header */}
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-950/80 text-zinc-400 font-medium">
                
                {/* Rank & Star (Sticky on left) */}
                <th className="py-3 px-2 sm:px-4 w-12 text-center sticky left-0 bg-zinc-950 z-10 border-r border-zinc-800/80">#</th>

                {/* Pair & Price (Sticky on left) */}
                <th 
                  onClick={() => onSortChange('symbol')}
                  className="py-3 px-3 sm:px-4 cursor-pointer group hover:text-zinc-200 transition sticky left-12 bg-zinc-950 z-10 border-r border-zinc-800/80"
                >
                  <div className="flex items-center gap-1">
                    <span>Crypto Future</span>
                    {renderSortArrow('symbol')}
                  </div>
                </th>

                {/* 24h Price & Change */}
                <th 
                  onClick={() => onSortChange('priceChangePercent24h')}
                  className="py-3 px-3 text-right cursor-pointer group hover:text-zinc-200 transition min-w-[110px]"
                >
                  <div className="flex items-center justify-end gap-1">
                    <span>Price / 24h</span>
                    {renderSortArrow('priceChangePercent24h')}
                  </div>
                </th>

                {/* SMI Sparkline Preview */}
                <th className="py-3.5 px-4 text-center hidden md:table-cell min-w-[180px]">
                  <div className="flex items-center justify-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                    <span>SMI Floating Candles (0–100)</span>
                  </div>
                </th>

                {/* Current SMI Level (0-100) */}
                <th 
                  onClick={() => onSortChange('currentSMI')}
                  className="py-3.5 px-4 text-right cursor-pointer group hover:text-zinc-200 transition min-w-[120px]"
                >
                  <div className="flex items-center justify-end gap-1">
                    <span>SMI Level (0-100)</span>
                    {renderSortArrow('currentSMI')}
                  </div>
                </th>

                {/* Candle Difference / Gap Rank */}
                <th 
                  onClick={() => onSortChange('gapRank')}
                  className="py-3.5 px-4 text-right cursor-pointer group hover:text-zinc-200 transition min-w-[150px]"
                >
                  <div className="flex items-center justify-end gap-1">
                    <span className="text-emerald-400 font-semibold">Candle Gap (Rank)</span>
                    {renderSortArrow('gapRank')}
                  </div>
                </th>

                {/* Body Momentum Spread */}
                <th 
                  onClick={() => onSortChange('bodySpread')}
                  className="py-3.5 px-4 text-right cursor-pointer group hover:text-zinc-200 transition hidden lg:table-cell"
                >
                  <div className="flex items-center justify-end gap-1">
                    <span>Body Spread</span>
                    {renderSortArrow('bodySpread')}
                  </div>
                </th>

                {/* Technical Status */}
                <th className="py-3.5 px-4 text-center hidden xl:table-cell min-w-[130px]">
                  <span>SMI Signal State</span>
                </th>

                {/* 24h Volume */}
                <th 
                  onClick={() => onSortChange('quoteVolume24h')}
                  className="py-3.5 px-4 text-right cursor-pointer group hover:text-zinc-200 transition hidden sm:table-cell min-w-[100px]"
                >
                  <div className="flex items-center justify-end gap-1">
                    <span>24h Vol (USDT)</span>
                    {renderSortArrow('quoteVolume24h')}
                  </div>
                </th>

                {/* Actions */}
                <th className="py-3.5 px-3 sm:px-4 text-right">Chart</th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="divide-y divide-zinc-800/60 font-mono">
              {items.map((item, index) => {
                const isFav = favorites.includes(item.symbol);
                const isPriceUp = item.priceChangePercent24h >= 0;
                const isSmiBull = item.isBull;
                const isOverbought = item.isOverbought;
                const isOversold = item.isOversold;

                // Gap styling & badge
                const isGapUp = item.gapType === 'GAP_UP' || item.gapRankScore > 1.5;
                const isGapDown = item.gapType === 'GAP_DOWN' || item.gapRankScore < -1.5;

                return (
                  <tr
                    key={item.symbol}
                    id={`row-${item.symbol.toLowerCase()}`}
                    className="hover:bg-zinc-800/50 transition group cursor-pointer"
                    onClick={() => onSelectTicker(item)}
                  >
                    
                    {/* Rank & Star (Sticky Left) */}
                    <td 
                      className="py-3 px-2 sm:px-3 text-center font-mono text-zinc-500 sticky left-0 bg-zinc-900 group-hover:bg-zinc-850 z-10 border-r border-zinc-800/80" 
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex items-center justify-center gap-1">
                        <button
                          onClick={() => onToggleFavorite(item.symbol)}
                          className="w-7 h-7 flex items-center justify-center text-zinc-600 hover:text-amber-400 active:scale-90 transition"
                          title={isFav ? 'Remove from Watchlist' : 'Add to Watchlist'}
                          aria-label="Toggle Watchlist"
                        >
                          <Star className={`w-3.5 h-3.5 ${isFav ? 'text-amber-400 fill-amber-400' : ''}`} />
                        </button>
                        <span className="text-[11px] text-zinc-400 font-semibold">{index + 1}</span>
                      </div>
                    </td>

                    {/* Symbol & Base (Sticky Left) */}
                    <td className="py-3 px-3 sm:px-4 font-sans sticky left-12 bg-zinc-900 group-hover:bg-zinc-850 z-10 border-r border-zinc-800/80">
                      <div className="flex items-center gap-2 sm:gap-2.5">
                        <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center font-bold text-xs shadow-sm shrink-0 ${
                          isSmiBull 
                            ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' 
                            : 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
                        }`}>
                          {item.baseAsset.slice(0, 3)}
                        </div>
                        <div>
                          <div className="font-bold text-zinc-100 flex items-center gap-1 text-sm sm:text-[15px] tracking-tight">
                            {item.baseAsset}
                            <span className="text-[10px] sm:text-[11px] text-zinc-400 font-normal">USDT</span>
                          </div>
                          <div className="text-[10px] sm:text-[11px] text-zinc-500 font-mono">
                            Perp
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Price & 24h % */}
                    <td className="py-3.5 px-3 sm:px-4 text-right">
                      <div className="text-zinc-100 font-semibold text-xs sm:text-sm">
                        ${formatCurrency(item.lastPrice)}
                      </div>
                      <div className={`inline-flex items-center gap-0.5 text-[11px] sm:text-xs font-bold ${
                        isPriceUp ? 'text-emerald-400' : 'text-rose-400'
                      }`}>
                        {isPriceUp ? '+' : ''}{item.priceChangePercent24h.toFixed(2)}%
                      </div>
                    </td>

                    {/* SMI Sparkline Preview */}
                    <td className="py-3 px-4 text-center hidden md:table-cell">
                      <div className="flex justify-center">
                        <SMISparkline candles={item.sparkline} width={160} height={42} showLabels={true} />
                      </div>
                    </td>

                    {/* Current SMI (0-100) */}
                    <td className="py-3.5 px-4 text-right font-sans">
                      <div className="flex flex-col items-end">
                        <div className="flex items-center gap-1 font-mono">
                          <span className={`text-sm sm:text-[15px] font-bold ${
                            isOverbought ? 'text-rose-400' : isOversold ? 'text-emerald-400' : 'text-zinc-100'
                          }`}>
                            {item.currentSMI.toFixed(1)}
                          </span>
                          <span className="text-[10px] text-zinc-400">/ 100</span>
                        </div>
                        {/* Mini Bar */}
                        <div className="w-16 sm:w-20 bg-zinc-800/90 h-1.5 sm:h-2 rounded-full overflow-hidden mt-1.5 border border-zinc-700/50">
                          <div 
                            className={`h-full rounded-full ${
                              isOverbought ? 'bg-rose-500' : isOversold ? 'bg-emerald-400' : 'bg-teal-500'
                            }`}
                            style={{ width: `${Math.min(100, Math.max(0, item.currentSMI))}%` }}
                          />
                        </div>
                      </div>
                    </td>

                    {/* Candle Difference / Gap Ranking */}
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex flex-col items-end">
                        <div className="flex items-center gap-1.5 justify-end flex-wrap">
                          {item.isFreshGap && (
                            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-400 text-zinc-950 shadow-sm animate-pulse">
                              <Zap className="w-2.5 h-2.5 fill-zinc-950" />
                              FRESH
                            </span>
                          )}

                          {isGapUp ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 sm:py-1 rounded-lg text-[11px] sm:text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm">
                              <ArrowUpRight className="w-3.5 h-3.5" />
                              +{item.gapRankScore > 0 ? item.gapRankScore.toFixed(2) : item.smiDelta.toFixed(2)}
                              <span className="text-[9px] sm:text-[10px] uppercase tracking-wider font-sans ml-0.5">Gap Up</span>
                            </span>
                          ) : isGapDown ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 sm:py-1 rounded-lg text-[11px] sm:text-xs font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40 shadow-sm">
                              <ArrowDownRight className="w-3.5 h-3.5" />
                              {item.gapRankScore < 0 ? item.gapRankScore.toFixed(2) : `-${item.smiDelta.toFixed(2)}`}
                              <span className="text-[9px] sm:text-[10px] uppercase tracking-wider font-sans ml-0.5">Gap Down</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] sm:text-xs font-medium bg-zinc-800 text-zinc-300 border border-zinc-700">
                              {item.smiDelta >= 0 ? `+${item.smiDelta.toFixed(1)}` : item.smiDelta.toFixed(1)}
                              <span className="text-[9px] sm:text-[10px] text-zinc-400 ml-0.5">Overlap</span>
                            </span>
                          )}
                        </div>

                        {/* Gap recency and candle values */}
                        <div className="flex items-center gap-1 text-[10px] font-mono mt-1 text-zinc-400">
                          {item.lastGapCandlesAgo >= 0 && (
                            <span className="text-zinc-300 font-medium">
                              {item.lastGapCandlesAgo === 0 ? '0b ago (Active)' : `${item.lastGapCandlesAgo}b ago`} ({item.lastGapSize.toFixed(1)} pt) •
                            </span>
                          )}
                          <span>cO: {item.cOpen.toFixed(1)} → cC: {item.cClose.toFixed(1)}</span>
                        </div>
                      </div>
                    </td>

                    {/* Body Spread */}
                    <td className="py-3.5 px-4 text-right hidden lg:table-cell">
                      <div className={`font-bold text-sm ${isSmiBull ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {isSmiBull ? '+' : ''}{item.bodySpread.toFixed(2)}
                      </div>
                      <div className="text-[11px] text-zinc-400">
                        {isSmiBull ? 'Bullish Body' : 'Bearish Body'}
                      </div>
                    </td>

                    {/* Signal Status Badge */}
                    <td className="py-3.5 px-4 text-center hidden xl:table-cell font-sans">
                      {item.isCrossUp ? (
                        <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold bg-teal-500/20 text-teal-300 border border-teal-500/40">
                          🚀 Bullish Cross
                        </span>
                      ) : item.isCrossDown ? (
                        <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                          ⚠️ Bearish Cross
                        </span>
                      ) : isOverbought ? (
                        <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold bg-rose-500/15 text-rose-400 border border-rose-500/30">
                          Overbought ({'>'}70)
                        </span>
                      ) : isOversold ? (
                        <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                          Oversold ({'<'}30)
                        </span>
                      ) : isSmiBull ? (
                        <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          Bull Momentum
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-rose-500/10 text-rose-400 border border-rose-500/20">
                          Bear Momentum
                        </span>
                      )}
                    </td>

                    {/* 24h Volume */}
                    <td className="py-3.5 px-4 text-right hidden sm:table-cell text-zinc-300 font-mono font-medium text-xs sm:text-sm">
                      {formatVolume(item.quoteVolume24h)}
                    </td>

                    {/* Action */}
                    <td className="py-3.5 px-2 sm:px-4 text-right" onClick={(e) => e.stopPropagation()}>
                      <button
                        id={`btn-chart-${item.symbol.toLowerCase()}`}
                        onClick={() => onSelectTicker(item)}
                        className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-xl bg-zinc-800 hover:bg-emerald-600 hover:text-white text-zinc-300 transition shadow-sm ml-auto active:scale-95"
                        title="Open Interactive Chart & SMI Candles"
                        aria-label="Open Interactive Chart"
                      >
                        <BarChart2 className="w-4 h-4" />
                      </button>
                    </td>

                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
