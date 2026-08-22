import React from 'react';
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
  BarChart2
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
      <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-12 text-center">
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
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          
          {/* Table Header */}
          <thead>
            <tr className="border-b border-zinc-800 bg-zinc-950/70 text-zinc-400 font-medium">
              
              {/* Rank & Star */}
              <th className="py-3 px-3 sm:px-4 w-12 text-center">#</th>

              {/* Pair & Price */}
              <th 
                onClick={() => onSortChange('symbol')}
                className="py-3 px-3 sm:px-4 cursor-pointer group hover:text-zinc-200 transition"
              >
                <div className="flex items-center gap-1">
                  <span>Crypto Future</span>
                  {renderSortArrow('symbol')}
                </div>
              </th>

              {/* 24h Price & Change */}
              <th 
                onClick={() => onSortChange('priceChangePercent24h')}
                className="py-3 px-3 text-right cursor-pointer group hover:text-zinc-200 transition"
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
                className="py-3.5 px-4 text-right cursor-pointer group hover:text-zinc-200 transition"
              >
                <div className="flex items-center justify-end gap-1">
                  <span>SMI Level (0-100)</span>
                  {renderSortArrow('currentSMI')}
                </div>
              </th>

              {/* Candle Difference / Gap Rank */}
              <th 
                onClick={() => onSortChange('gapRank')}
                className="py-3.5 px-4 text-right cursor-pointer group hover:text-zinc-200 transition min-w-[160px]"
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
              <th className="py-3.5 px-4 text-center hidden xl:table-cell">
                <span>SMI Signal State</span>
              </th>

              {/* 24h Volume */}
              <th 
                onClick={() => onSortChange('quoteVolume24h')}
                className="py-3.5 px-4 text-right cursor-pointer group hover:text-zinc-200 transition hidden sm:table-cell"
              >
                <div className="flex items-center justify-end gap-1">
                  <span>24h Vol (USDT)</span>
                  {renderSortArrow('quoteVolume24h')}
                </div>
              </th>

              {/* Actions */}
              <th className="py-3.5 px-4 text-right">Chart</th>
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
                  
                  {/* Rank & Star */}
                  <td className="py-3.5 px-3 sm:px-4 text-center font-mono text-zinc-500" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center justify-center gap-1.5">
                      <button
                        onClick={() => onToggleFavorite(item.symbol)}
                        className="text-zinc-600 hover:text-amber-400 transition"
                        title={isFav ? 'Remove from Watchlist' : 'Add to Watchlist'}
                      >
                        <Star className={`w-4 h-4 ${isFav ? 'text-amber-400 fill-amber-400' : ''}`} />
                      </button>
                      <span className="text-xs text-zinc-400 font-semibold">{index + 1}</span>
                    </div>
                  </td>

                  {/* Symbol & Base */}
                  <td className="py-3.5 px-3 sm:px-4 font-sans">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs shadow-sm ${
                        isSmiBull 
                          ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' 
                          : 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
                      }`}>
                        {item.baseAsset.slice(0, 3)}
                      </div>
                      <div>
                        <div className="font-bold text-zinc-100 flex items-center gap-1.5 text-[15px] tracking-tight">
                          {item.baseAsset}
                          <span className="text-[11px] text-zinc-400 font-normal">USDT</span>
                        </div>
                        <div className="text-[11px] text-zinc-400 font-mono">
                          Perp Future
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Price & 24h % */}
                  <td className="py-3.5 px-4 text-right">
                    <div className="text-zinc-100 font-semibold text-sm sm:text-[15px]">
                      ${formatCurrency(item.lastPrice)}
                    </div>
                    <div className={`inline-flex items-center gap-0.5 text-xs font-bold ${
                      isPriceUp ? 'text-emerald-400' : 'text-rose-400'
                    }`}>
                      {isPriceUp ? '+' : ''}{item.priceChangePercent24h.toFixed(2)}%
                    </div>
                  </td>

                  {/* SMI Sparkline Preview (Expanded) */}
                  <td className="py-3 px-4 text-center hidden md:table-cell">
                    <div className="flex justify-center">
                      <SMISparkline candles={item.sparkline} width={160} height={42} showLabels={true} />
                    </div>
                  </td>

                  {/* Current SMI (0-100) */}
                  <td className="py-3.5 px-4 text-right font-sans">
                    <div className="flex flex-col items-end">
                      <div className="flex items-center gap-1 font-mono">
                        <span className={`text-[15px] font-bold ${
                          isOverbought ? 'text-rose-400' : isOversold ? 'text-emerald-400' : 'text-zinc-100'
                        }`}>
                          {item.currentSMI.toFixed(1)}
                        </span>
                        <span className="text-[11px] text-zinc-400">/ 100</span>
                      </div>
                      {/* Mini Bar */}
                      <div className="w-20 bg-zinc-800/90 h-2 rounded-full overflow-hidden mt-1.5 border border-zinc-700/50">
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
                      {isGapUp ? (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm">
                          <ArrowUpRight className="w-3.5 h-3.5" />
                          +{item.gapRankScore > 0 ? item.gapRankScore.toFixed(2) : item.smiDelta.toFixed(2)}
                          <span className="text-[10px] uppercase tracking-wider font-sans ml-0.5">Gap Up</span>
                        </span>
                      ) : isGapDown ? (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40 shadow-sm">
                          <ArrowDownRight className="w-3.5 h-3.5" />
                          {item.gapRankScore < 0 ? item.gapRankScore.toFixed(2) : `-${item.smiDelta.toFixed(2)}`}
                          <span className="text-[10px] uppercase tracking-wider font-sans ml-0.5">Gap Down</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-zinc-800 text-zinc-300 border border-zinc-700">
                          {item.smiDelta >= 0 ? `+${item.smiDelta.toFixed(2)}` : item.smiDelta.toFixed(2)}
                          <span className="text-[10px] text-zinc-400 ml-0.5">Overlap</span>
                        </span>
                      )}
                      <span className="text-[11px] text-zinc-400 font-mono mt-1">
                        cOpen: {item.cOpen.toFixed(1)} → cClose: {item.cClose.toFixed(1)}
                      </span>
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
                  <td className="py-3.5 px-3 sm:px-4 text-right" onClick={(e) => e.stopPropagation()}>
                    <button
                      id={`btn-chart-${item.symbol.toLowerCase()}`}
                      onClick={() => onSelectTicker(item)}
                      className="p-2 rounded-xl bg-zinc-800 hover:bg-emerald-600 hover:text-white text-zinc-300 transition shadow-sm"
                      title="Open Interactive Chart & SMI Candles"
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
    </div>
  );
};
