import React, { useState } from 'react';
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  TrendingUp, 
  TrendingDown, 
  Star, 
  Flame, 
  Layers, 
  BarChart2, 
  LayoutGrid, 
  List, 
  Zap, 
  Clock,
  Shield,
  Briefcase
} from 'lucide-react';
import { NSEItem, SortField, SortDirection } from '../types';
import { SMISparkline } from './SMISparkline';
import { formatINR, formatCrores } from '../utils/nseApi';

interface NSEScreenerTableProps {
  items: NSEItem[];
  favorites: string[];
  onToggleFavorite: (symbol: string) => void;
  onSelectTicker: (item: NSEItem) => void;
  sortField: SortField;
  sortDirection: SortDirection;
  onSortChange: (field: SortField) => void;
  isScanning: boolean;
}

export const NSEScreenerTable: React.FC<NSEScreenerTableProps> = ({
  items,
  favorites,
  onToggleFavorite,
  onSelectTicker,
  sortField,
  sortDirection,
  onSortChange,
  isScanning,
}) => {
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');

  const renderSortIndicator = (field: SortField) => {
    if (sortField !== field) {
      return <span className="text-zinc-600 ml-1 opacity-0 group-hover:opacity-100 transition">↕</span>;
    }
    return (
      <span className="text-emerald-400 font-bold ml-1">
        {sortDirection === 'asc' ? '↑' : '↓'}
      </span>
    );
  };

  return (
    <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-sm">
      
      {/* Table Toolbar / Header Count */}
      <div className="p-3 sm:p-4 border-b border-zinc-800 flex flex-wrap items-center justify-between gap-3 bg-zinc-950/40">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
            <span className="text-sm font-bold text-emerald-400">🇮🇳</span>
          </div>
          <div>
            <h2 className="text-sm font-bold text-zinc-100 flex items-center gap-2">
              <span>NSE / BSE Instruments</span>
              <span className="px-2 py-0.5 rounded-full text-xs font-mono font-medium bg-zinc-800 text-zinc-300 border border-zinc-700">
                {items.length} Matches
              </span>
            </h2>
            <p className="text-[11px] text-zinc-400">
              Sorted by <span className="text-emerald-400 font-medium font-mono">{sortField}</span> ({sortDirection.toUpperCase()})
            </p>
          </div>
        </div>

        {/* View switcher for responsive layout */}
        <div className="flex items-center gap-2">
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-1 flex items-center gap-1">
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg text-xs font-medium transition ${
                viewMode === 'table' ? 'bg-zinc-800 text-emerald-400 shadow-sm' : 'text-zinc-400 hover:text-zinc-200'
              }`}
              title="Table View"
              aria-label="Table View"
            >
              <List className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('cards')}
              className={`p-1.5 rounded-lg text-xs font-medium transition ${
                viewMode === 'cards' ? 'bg-zinc-800 text-emerald-400 shadow-sm' : 'text-zinc-400 hover:text-zinc-200'
              }`}
              title="Card Grid View"
              aria-label="Card Grid View"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Card Grid View */}
      {viewMode === 'cards' ? (
        <div className="p-3 sm:p-4 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {items.map((item) => {
            const isFav = favorites.includes(item.symbol);
            const isGapUp = item.gapType === 'GAP_UP' || item.verticalGap > 0;
            const isGapDown = item.gapType === 'GAP_DOWN' || item.verticalGap < 0;

            return (
              <div
                key={item.symbol}
                onClick={() => onSelectTicker(item)}
                className="bg-zinc-900/90 hover:bg-zinc-850 border border-zinc-800 hover:border-zinc-700 rounded-xl p-3.5 transition flex flex-col gap-3 cursor-pointer group shadow-sm hover:shadow-md"
              >
                {/* Card Top: Symbol & Price */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(item.symbol);
                      }}
                      className={`p-1.5 rounded-lg transition ${
                        isFav ? 'text-amber-400 hover:text-amber-300' : 'text-zinc-600 hover:text-zinc-400'
                      }`}
                    >
                      <Star className={`w-4 h-4 ${isFav ? 'fill-amber-400' : ''}`} />
                    </button>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-sm text-zinc-100 group-hover:text-emerald-400 transition truncate">
                          {item.symbol}
                        </span>
                        <span className="px-1.5 py-0.2 rounded text-[10px] font-mono bg-zinc-800 text-zinc-400 border border-zinc-700">
                          {item.sector}
                        </span>
                      </div>
                      <p className="text-[11px] text-zinc-400 truncate max-w-[180px]">{item.companyName}</p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="font-mono font-bold text-sm text-zinc-100">{formatINR(item.lastPrice)}</div>
                    <div
                      className={`font-mono text-xs font-semibold flex items-center justify-end gap-0.5 ${
                        item.priceChangePercent24h >= 0 ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {item.priceChangePercent24h >= 0 ? '+' : ''}
                      {item.priceChangePercent24h.toFixed(2)}%
                    </div>
                  </div>
                </div>

                {/* Card Middle: SMI Candle details & Sparkline */}
                <div className="grid grid-cols-2 gap-2 bg-zinc-950/60 p-2.5 rounded-lg border border-zinc-800/80 text-xs">
                  <div>
                    <div className="text-[10px] text-zinc-400 uppercase font-medium">SMI Float Candle</div>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className={`w-2.5 h-2.5 rounded-sm ${item.isBull ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                      <span className="font-mono font-bold text-zinc-200">{item.cClose.toFixed(1)}</span>
                      <span className="text-[10px] text-zinc-400 font-mono">(sig: {item.cOpen.toFixed(1)})</span>
                    </div>
                    <div className="text-[10px] text-zinc-400 mt-1">
                      Body: <span className={item.bodySpread >= 0 ? 'text-emerald-400 font-mono' : 'text-rose-400 font-mono'}>
                        {item.bodySpread >= 0 ? `+${item.bodySpread.toFixed(1)}` : item.bodySpread.toFixed(1)}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col items-end justify-center">
                    <div className="text-[10px] text-zinc-400 uppercase font-medium mb-1">16-Bar SMI Wave</div>
                    <SMICandleChartMini sparkline={item.sparkline} isBull={item.isBull} />
                  </div>
                </div>

                {/* Card Bottom: Gap status & F&O metrics */}
                <div className="flex items-center justify-between gap-2 pt-1 border-t border-zinc-850">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {item.isFreshGap && (
                        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-400 text-zinc-950 shadow-sm animate-pulse">
                          <Zap className="w-2.5 h-2.5 fill-zinc-950" />
                          FRESH
                        </span>
                      )}

                      {isGapUp ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                          <ArrowUpRight className="w-3 h-3" />
                          +{item.gapRankScore > 0 ? item.gapRankScore.toFixed(2) : item.smiDelta.toFixed(2)} Gap Up
                        </span>
                      ) : isGapDown ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40">
                          <ArrowDownRight className="w-3 h-3" />
                          {item.gapRankScore < 0 ? item.gapRankScore.toFixed(2) : `-${item.smiDelta.toFixed(2)}`} Gap Down
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium bg-zinc-800 text-zinc-300">
                          Overlap ({item.smiDelta >= 0 ? `+${item.smiDelta.toFixed(1)}` : item.smiDelta.toFixed(1)})
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 text-[10px] text-zinc-400 font-mono">
                      <span>Lot: {item.lotSize}</span>
                      <span>•</span>
                      <span>Turnover: {formatCrores(item.turnoverCr)}</span>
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
        /* Full Desktop Table View */
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-950/70 text-zinc-400 font-medium select-none">
                <th className="py-3 px-3 sm:px-4 w-12 text-center">⭐</th>
                
                <th 
                  onClick={() => onSortChange('symbol')}
                  className="py-3 px-4 cursor-pointer hover:text-zinc-200 transition group"
                >
                  <div className="flex items-center gap-1">
                    <span>Instrument & Sector</span>
                    {renderSortIndicator('symbol')}
                  </div>
                </th>

                <th className="py-3 px-4 text-right select-none">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => onSortChange('lastPrice')}
                      className="cursor-pointer hover:text-zinc-200 transition inline-flex items-center gap-1 font-medium"
                      title="Sort by Last Traded Price"
                    >
                      <span>Price (₹)</span>
                      {renderSortIndicator('lastPrice')}
                    </button>
                    <span className="text-zinc-600">/</span>
                    <button
                      onClick={() => onSortChange('priceChangePercent24h')}
                      className="cursor-pointer hover:text-emerald-400 transition inline-flex items-center gap-1 font-medium text-emerald-400/90"
                      title="Sort by Daily Gain / Loss %"
                    >
                      <span>Daily Gain %</span>
                      {renderSortIndicator('priceChangePercent24h')}
                    </button>
                  </div>
                </th>

                <th 
                  onClick={() => onSortChange('currentSMI')}
                  className="py-3 px-4 text-right cursor-pointer hover:text-zinc-200 transition group"
                >
                  <div className="flex items-center justify-end gap-1">
                    <span>SMI Float Candle</span>
                    {renderSortIndicator('currentSMI')}
                  </div>
                </th>

                <th 
                  onClick={() => onSortChange('bodySpread')}
                  className="py-3 px-4 text-right cursor-pointer hover:text-zinc-200 transition group"
                >
                  <div className="flex items-center justify-end gap-1">
                    <span>Body Momentum</span>
                    {renderSortIndicator('bodySpread')}
                  </div>
                </th>

                <th 
                  onClick={() => onSortChange('gapRank')}
                  className="py-3 px-4 text-right cursor-pointer hover:text-zinc-200 transition group"
                >
                  <div className="flex items-center justify-end gap-1">
                    <span>Floating Gap Rank</span>
                    {renderSortIndicator('gapRank')}
                  </div>
                </th>

                <th 
                  onClick={() => onSortChange('lastGapCandlesAgo')}
                  className="py-3 px-4 text-center cursor-pointer hover:text-zinc-200 transition group"
                >
                  <div className="flex items-center justify-center gap-1">
                    <span>Gap Recency</span>
                    {renderSortIndicator('lastGapCandlesAgo')}
                  </div>
                </th>

                <th className="py-3 px-4 text-center">16-Bar Trend</th>

                <th 
                  onClick={() => onSortChange('quoteVolume24h')}
                  className="py-3 px-4 text-right cursor-pointer hover:text-zinc-200 transition group"
                >
                  <div className="flex items-center justify-end gap-1">
                    <span>Turnover / Lot</span>
                    {renderSortIndicator('quoteVolume24h')}
                  </div>
                </th>

                <th className="py-3 px-4 text-center">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-zinc-800/60 font-sans">
              {items.length === 0 ? (
                <tr>
                  <td colSpan={10} className="py-12 text-center text-zinc-500">
                    <p className="text-base font-semibold text-zinc-400">No Indian stocks match the current filter criteria</p>
                    <p className="text-xs text-zinc-500 mt-1">Try selecting a different sector or relaxing gap filters</p>
                  </td>
                </tr>
              ) : (
                items.map((item, idx) => {
                  const isFav = favorites.includes(item.symbol);
                  const isGapUp = item.gapType === 'GAP_UP' || item.verticalGap > 0;
                  const isGapDown = item.gapType === 'GAP_DOWN' || item.verticalGap < 0;

                  return (
                    <tr
                      key={item.symbol}
                      onClick={() => onSelectTicker(item)}
                      className={`hover:bg-zinc-850/70 transition cursor-pointer group ${
                        idx % 2 === 0 ? 'bg-zinc-900/30' : 'bg-transparent'
                      }`}
                    >
                      {/* Favorite Button */}
                      <td className="py-3.5 px-3 sm:px-4 text-center">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleFavorite(item.symbol);
                          }}
                          className={`p-1 rounded transition ${
                            isFav ? 'text-amber-400' : 'text-zinc-600 hover:text-zinc-400'
                          }`}
                        >
                          <Star className={`w-4 h-4 ${isFav ? 'fill-amber-400' : ''}`} />
                        </button>
                      </td>

                      {/* Instrument Symbol & Sector */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2">
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold text-sm text-zinc-100 group-hover:text-emerald-400 transition">
                                {item.symbol}
                              </span>
                              <span className="px-1.5 py-0.2 rounded text-[10px] font-mono bg-zinc-800/80 text-zinc-300 border border-zinc-700">
                                {item.sector}
                              </span>
                              {item.isIndex && (
                                <span className="px-1 py-0.2 rounded text-[9px] font-mono bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                                  INDEX
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] text-zinc-400 truncate max-w-[200px]">
                              {item.companyName}
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Price & Day Change */}
                      <td className="py-3.5 px-4 text-right">
                        <div className="font-mono font-bold text-sm text-zinc-100">
                          {formatINR(item.lastPrice)}
                        </div>
                        <div
                          className={`font-mono text-xs font-semibold flex items-center justify-end gap-0.5 ${
                            item.priceChangePercent24h >= 0 ? 'text-emerald-400' : 'text-rose-400'
                          }`}
                        >
                          {item.priceChangePercent24h >= 0 ? (
                            <TrendingUp className="w-3 h-3 inline" />
                          ) : (
                            <TrendingDown className="w-3 h-3 inline" />
                          )}
                          {item.priceChangePercent24h >= 0 ? '+' : ''}
                          {item.priceChangePercent24h.toFixed(2)}%
                        </div>
                      </td>

                      {/* SMI Candle Levels */}
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <span
                            className={`w-3 h-5 rounded-xs flex items-center justify-center text-[10px] font-bold text-zinc-950 ${
                              item.isBull ? 'bg-emerald-500' : 'bg-rose-500'
                            }`}
                          />
                          <div className="flex flex-col items-end">
                            <span className="font-mono font-bold text-sm text-zinc-100">
                              {item.cClose.toFixed(1)}
                            </span>
                            <span className="text-[10px] text-zinc-400 font-mono">
                              Signal: {item.cOpen.toFixed(1)}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Body Spread */}
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex flex-col items-end">
                          <span
                            className={`font-mono font-bold text-xs px-2 py-0.5 rounded ${
                              item.bodySpread >= 0
                                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                            }`}
                          >
                            {item.bodySpread >= 0 ? `+${item.bodySpread.toFixed(1)}` : item.bodySpread.toFixed(1)}
                          </span>
                          <span className="text-[10px] text-zinc-400 font-mono mt-0.5">
                            {item.isBull ? `${item.consecutiveCandles} Bull Bars` : `${item.consecutiveCandles} Bear Bars`}
                          </span>
                        </div>
                      </td>

                      {/* Floating Gap Rank */}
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
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm">
                                <ArrowUpRight className="w-3.5 h-3.5" />
                                +{item.gapRankScore > 0 ? item.gapRankScore.toFixed(2) : item.smiDelta.toFixed(2)}
                                <span className="text-[10px] uppercase tracking-wider ml-0.5">Gap Up</span>
                              </span>
                            ) : isGapDown ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-xs font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40 shadow-sm">
                                <ArrowDownRight className="w-3.5 h-3.5" />
                                {item.gapRankScore < 0 ? item.gapRankScore.toFixed(2) : `-${item.smiDelta.toFixed(2)}`}
                                <span className="text-[10px] uppercase tracking-wider ml-0.5">Gap Down</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium bg-zinc-800 text-zinc-300 border border-zinc-700">
                                Overlap ({item.smiDelta >= 0 ? `+${item.smiDelta.toFixed(1)}` : item.smiDelta.toFixed(1)})
                              </span>
                            )}
                          </div>
                          <span className="text-[10px] text-zinc-400 font-mono mt-1">
                            cOpen: {item.cOpen.toFixed(1)} → cClose: {item.cClose.toFixed(1)}
                          </span>
                        </div>
                      </td>

                      {/* Gap Recency */}
                      <td className="py-3.5 px-4 text-center">
                        {item.lastGapCandlesAgo >= 0 ? (
                          <div className="flex flex-col items-center">
                            <span
                              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-mono font-semibold ${
                                item.lastGapCandlesAgo === 0
                                  ? 'bg-emerald-500/25 text-emerald-300 border border-emerald-500/50'
                                  : 'bg-zinc-800 text-zinc-300'
                              }`}
                            >
                              <Clock className="w-3 h-3" />
                              {item.lastGapCandlesAgo === 0 ? 'Active Bar' : `${item.lastGapCandlesAgo}b ago`}
                            </span>
                            <span className="text-[10px] text-zinc-400 font-mono mt-0.5">
                              {item.lastGapSize.toFixed(1)} pt gap
                            </span>
                          </div>
                        ) : (
                          <span className="text-[11px] text-zinc-600 font-mono">No gap in 35b</span>
                        )}
                      </td>

                      {/* 16-Bar Sparkline */}
                      <td className="py-3.5 px-4 text-center">
                        <div className="flex justify-center">
                          <SMICandleChartMini sparkline={item.sparkline} isBull={item.isBull} />
                        </div>
                      </td>

                      {/* Turnover / Lot Size */}
                      <td className="py-3.5 px-4 text-right">
                        <div className="font-mono font-bold text-xs text-zinc-200">
                          {formatCrores(item.turnoverCr)}
                        </div>
                        <div className="text-[10px] text-zinc-400 font-mono">
                          Lot: {item.lotSize}
                        </div>
                      </td>

                      {/* Action */}
                      <td className="py-3.5 px-4 text-center">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectTicker(item);
                          }}
                          className="px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-emerald-600 hover:text-white text-zinc-300 transition text-xs font-medium flex items-center gap-1.5 mx-auto active:scale-95 shadow-sm"
                        >
                          <BarChart2 className="w-3.5 h-3.5" />
                          <span>Chart</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

// Mini visualizer component for sparklines
const SMICandleChartMini: React.FC<{ sparkline: any[]; isBull: boolean }> = ({ sparkline, isBull }) => {
  if (!sparkline || sparkline.length === 0) {
    return <div className="w-20 h-6 bg-zinc-850 rounded" />;
  }

  const width = 84;
  const height = 24;
  const minVal = 0;
  const maxVal = 100;

  return (
    <svg width={width} height={height} className="overflow-visible">
      {/* 50 Midline reference */}
      <line
        x1={0}
        y1={height / 2}
        x2={width}
        y2={height / 2}
        stroke="#3f3f46"
        strokeDasharray="2 2"
        strokeWidth={1}
      />
      {sparkline.map((c, i) => {
        const x = (i / (sparkline.length - 1)) * (width - 6);
        const yOpen = height - ((c.cOpen - minVal) / (maxVal - minVal)) * height;
        const yClose = height - ((c.cClose - minVal) / (maxVal - minVal)) * height;
        const yTop = Math.min(yOpen, yClose);
        const barHeight = Math.max(2, Math.abs(yClose - yOpen));
        const color = c.isBull ? '#10b981' : '#f43f5e';

        return (
          <rect
            key={i}
            x={x}
            y={yTop}
            width={4}
            height={barHeight}
            fill={color}
            rx={1}
            opacity={i === sparkline.length - 1 ? 1 : 0.75}
          />
        );
      })}
    </svg>
  );
};
