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
  Briefcase,
  Pin,
  PinOff,
  ArrowUp,
  ArrowDown,
  ChevronsUp,
  ChevronsDown,
  SlidersHorizontal
} from 'lucide-react';
import { NSEItem, SortField, SortDirection, TableColumn } from '../types';
import { SMISparkline } from './SMISparkline';
import { formatINR, formatCrores } from '../utils/nseApi';
import { DEFAULT_NSE_COLUMNS } from '../utils/columnsConfig';

interface NSEScreenerTableProps {
  items: NSEItem[];
  favorites: string[];
  pinnedSymbols: string[];
  columns?: TableColumn[];
  onToggleFavorite: (symbol: string) => void;
  onTogglePin: (symbol: string) => void;
  onMoveUp: (symbol: string) => void;
  onMoveDown: (symbol: string) => void;
  onMoveToFront: (symbol: string) => void;
  onMoveToBack: (symbol: string) => void;
  onOpenCustomizer?: () => void;
  onOpenColumnCustomizer: () => void;
  onSelectTicker: (item: NSEItem) => void;
  sortField: SortField;
  sortDirection: SortDirection;
  onSortChange: (field: SortField) => void;
  isScanning: boolean;
}

export const NSEScreenerTable: React.FC<NSEScreenerTableProps> = ({
  items,
  favorites,
  pinnedSymbols,
  columns = DEFAULT_NSE_COLUMNS,
  onToggleFavorite,
  onTogglePin,
  onMoveUp,
  onMoveDown,
  onMoveToFront,
  onMoveToBack,
  onOpenCustomizer,
  onOpenColumnCustomizer,
  onSelectTicker,
  sortField,
  sortDirection,
  onSortChange,
  isScanning,
}) => {
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');
  const visibleColumns = columns.filter((col) => col.isVisible);

  const renderSortIndicator = (field: SortField) => {
    if (sortField !== field) {
      return <span className="text-zinc-600 ml-1 opacity-0 group-hover:opacity-100 transition">↕</span>;
    }
    return (
      <span className="text-blue-400 font-bold ml-1">
        {sortDirection === 'asc' ? '↑' : '↓'}
      </span>
    );
  };

  return (
    <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-sm">
      
      {/* Table Toolbar / Header Count */}
      <div className="p-3 sm:p-4 border-b border-zinc-800 flex flex-wrap items-center justify-between gap-3 bg-zinc-950/40">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
            <span className="text-sm font-bold text-blue-400">🇮🇳</span>
          </div>
          <div>
            <h2 className="text-sm font-bold text-zinc-100 flex items-center gap-2">
              <span>NSE / BSE Instruments</span>
              <span className="px-2 py-0.5 rounded-full text-xs font-mono font-medium bg-zinc-800 text-zinc-300 border border-zinc-700">
                {items.length} Matches
              </span>
              {pinnedSymbols.length > 0 && (
                <span className="px-2 py-0.5 rounded-full text-xs font-mono font-medium bg-amber-500/15 text-amber-300 border border-amber-500/30">
                  {pinnedSymbols.length} Pinned
                </span>
              )}
            </h2>
            <p className="text-[11px] text-zinc-400">
              Sorted by <span className="text-blue-400 font-medium font-mono">{sortField}</span> ({sortDirection.toUpperCase()})
            </p>
          </div>
        </div>

        {/* View switcher & Column Customizer */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            id="btn-customize-columns-nse"
            onClick={onOpenColumnCustomizer}
            className="px-2.5 py-1 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-200 hover:text-white border border-zinc-700/80 hover:border-blue-500/50 flex items-center gap-1.5 text-xs transition shadow-sm"
            title="Show/Hide and reorder table columns"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-blue-400" />
            <span className="font-medium">Columns</span>
            <span className="px-1.5 py-0.2 rounded bg-zinc-800 text-[10px] font-mono text-blue-400 border border-zinc-700">
              {visibleColumns.length}
            </span>
          </button>

          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-1 flex items-center gap-1">
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg text-xs font-medium transition ${
                viewMode === 'table' ? 'bg-zinc-800 text-blue-400 shadow-sm' : 'text-zinc-400 hover:text-zinc-200'
              }`}
              title="Table View"
              aria-label="Table View"
            >
              <List className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('cards')}
              className={`p-1.5 rounded-lg text-xs font-medium transition ${
                viewMode === 'cards' ? 'bg-zinc-800 text-blue-400 shadow-sm' : 'text-zinc-400 hover:text-zinc-200'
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
          {items.map((item, index) => {
            const isFav = favorites.includes(item.symbol);
            const isPinned = pinnedSymbols.includes(item.symbol);
            const isGapUp = item.gapType === 'GAP_UP' || item.verticalGap > 0;
            const isGapDown = item.gapType === 'GAP_DOWN' || item.verticalGap < 0;

            return (
              <div
                key={item.symbol}
                onClick={() => onSelectTicker(item)}
                className={`border rounded-xl p-3.5 transition flex flex-col gap-3 cursor-pointer group shadow-sm hover:shadow-md ${
                  isPinned
                    ? 'bg-amber-500/[0.04] border-amber-500/30 hover:border-amber-500/50'
                    : 'bg-zinc-900/90 hover:bg-zinc-850 border-zinc-800 hover:border-zinc-700'
                }`}
              >
                {/* Card Top: Symbol & Price */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(item.symbol);
                      }}
                      className={`p-1 rounded-lg transition ${
                        isFav ? 'text-amber-400 hover:text-amber-300' : 'text-zinc-600 hover:text-zinc-400'
                      }`}
                    >
                      <Star className={`w-4 h-4 ${isFav ? 'fill-amber-400' : ''}`} />
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onTogglePin(item.symbol);
                      }}
                      className={`p-1 rounded-lg transition ${
                        isPinned ? 'text-amber-400 bg-amber-500/20' : 'text-zinc-600 hover:text-zinc-400'
                      }`}
                      title={isPinned ? 'Unpin row' : 'Pin row to front'}
                    >
                      <Pin className="w-3.5 h-3.5" />
                    </button>

                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-sm text-zinc-100 group-hover:text-blue-400 transition truncate">
                          {item.symbol}
                        </span>
                        <span className="px-1.5 py-0.2 rounded text-[10px] font-mono bg-zinc-800 text-zinc-400 border border-zinc-700">
                          {item.sector}
                        </span>
                        {isPinned && (
                          <span className="px-1 py-0.2 rounded text-[9px] bg-amber-500/20 text-amber-300 font-mono">
                            PIN
                          </span>
                        )}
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
                    <div className="text-[10px] text-zinc-400 uppercase font-medium mb-1">SMI Wave</div>
                    <SMISparkline candles={item.sparkline} width={130} height={32} showLabels={false} />
                  </div>
                </div>

                {/* Card Bottom: Gap status & Row controls */}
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

                  {/* Row Move Controls & Chart */}
                  <div className="flex items-center gap-1 shrink-0" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={() => onMoveToFront(item.symbol)}
                      disabled={index === 0}
                      className="p-1 rounded bg-zinc-800 hover:bg-blue-600/20 disabled:opacity-30 text-zinc-400 hover:text-blue-400 transition"
                      title="Move to Front (Top)"
                    >
                      <ChevronsUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onMoveUp(item.symbol)}
                      disabled={index === 0}
                      className="p-1 rounded bg-zinc-800 hover:bg-zinc-700 disabled:opacity-30 text-zinc-400 hover:text-zinc-200 transition"
                      title="Move Up 1 position"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onMoveDown(item.symbol)}
                      disabled={index === items.length - 1}
                      className="p-1 rounded bg-zinc-800 hover:bg-zinc-700 disabled:opacity-30 text-zinc-400 hover:text-zinc-200 transition"
                      title="Move Down 1 position"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onMoveToBack(item.symbol)}
                      disabled={index === items.length - 1}
                      className="p-1 rounded bg-zinc-800 hover:bg-rose-600/20 disabled:opacity-30 text-zinc-400 hover:text-rose-400 transition"
                      title="Move to Back (Bottom)"
                    >
                      <ChevronsDown className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectTicker(item);
                      }}
                      className="min-h-[32px] px-2.5 py-1 rounded-xl bg-zinc-800 hover:bg-blue-600 hover:text-white text-zinc-300 transition text-xs font-medium flex items-center gap-1 active:scale-95 shadow-sm ml-1"
                    >
                      <BarChart2 className="w-3.5 h-3.5" />
                      <span>Chart</span>
                    </button>
                  </div>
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
                {visibleColumns.map((col) => {
                  const isSortable = !!col.sortField;
                  const isStickySymbol = col.id === 'symbol';
                  return (
                    <th
                      key={col.id}
                      onClick={isSortable ? () => onSortChange(col.sortField!) : undefined}
                      className={`py-3 px-4 font-medium transition select-none ${
                        isSortable ? 'cursor-pointer hover:text-zinc-200 group' : ''
                      } ${
                        isStickySymbol ? 'sticky left-0 bg-zinc-950 z-10 border-r border-zinc-800/80 shadow-[2px_0_5px_rgba(0,0,0,0.3)]' : ''
                      } ${
                        col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : 'text-left'
                      }`}
                      style={{ minWidth: col.minWidth }}
                    >
                      <div className={`flex items-center gap-1 ${
                        col.align === 'right' ? 'justify-end' : col.align === 'center' ? 'justify-center' : 'justify-start'
                      }`}>
                        <span className={col.id === 'gapRank' ? 'text-blue-400 font-semibold' : ''}>
                          {col.label}
                        </span>
                        {isSortable && renderSortIndicator(col.sortField!)}
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>

            <tbody className="divide-y divide-zinc-800/60 font-mono">
              {items.map((item, idx) => {
                const isFav = favorites.includes(item.symbol);
                const isPinned = pinnedSymbols.includes(item.symbol);
                const isGapUp = item.gapType === 'GAP_UP' || item.verticalGap > 0;
                const isGapDown = item.gapType === 'GAP_DOWN' || item.verticalGap < 0;

                return (
                  <tr
                    key={item.symbol}
                    onClick={() => onSelectTicker(item)}
                    className={`transition cursor-pointer group ${
                      isPinned 
                        ? 'bg-amber-500/[0.04] hover:bg-amber-500/[0.08]' 
                        : 'hover:bg-zinc-800/50'
                    }`}
                  >
                    {visibleColumns.map((col) => {
                      switch (col.id) {
                        case 'symbol':
                          return (
                            <td 
                              key={col.id} 
                              className="py-3 px-4 font-sans sticky left-0 bg-zinc-900 group-hover:bg-zinc-850 z-10 border-r border-zinc-800/80 shadow-[2px_0_5px_rgba(0,0,0,0.3)]"
                            >
                              <div className="flex items-center gap-2">
                                {/* Watchlist & Pin controls */}
                                <div className="flex items-center gap-0.5 shrink-0" onClick={(e) => e.stopPropagation()}>
                                  <button
                                    onClick={() => onToggleFavorite(item.symbol)}
                                    className="w-5 h-5 flex items-center justify-center text-zinc-600 hover:text-amber-400 active:scale-90 transition"
                                    title={isFav ? 'Remove from Watchlist' : 'Add to Watchlist'}
                                  >
                                    <Star className={`w-3.5 h-3.5 ${isFav ? 'text-amber-400 fill-amber-400' : ''}`} />
                                  </button>

                                  <button
                                    onClick={() => onTogglePin(item.symbol)}
                                    className={`w-5 h-5 rounded flex items-center justify-center transition ${
                                      isPinned 
                                        ? 'text-amber-400 bg-amber-500/20' 
                                        : 'text-zinc-600 hover:text-zinc-300'
                                    }`}
                                    title={isPinned ? 'Unpin row' : 'Pin row to top'}
                                  >
                                    <Pin className="w-3 h-3" />
                                  </button>
                                </div>

                                <div className="w-7 h-7 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center font-bold text-[11px] text-blue-400 shrink-0">
                                  {item.symbol.slice(0, 3)}
                                </div>
                                <div className="min-w-0">
                                  <div className="flex items-center gap-1.5">
                                    <span className="font-bold text-zinc-100 group-hover:text-blue-400 transition text-sm">
                                      {item.symbol}
                                    </span>
                                    <span className="px-1.5 py-0.2 rounded text-[10px] font-mono bg-zinc-800 text-zinc-400 border border-zinc-700">
                                      {item.sector}
                                    </span>
                                    {isPinned && (
                                      <span className="px-1 py-0.2 rounded text-[9px] bg-amber-500/20 text-amber-300 font-mono">
                                        PIN
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-[11px] text-zinc-400 truncate max-w-[170px]">{item.companyName}</p>
                                </div>
                              </div>
                            </td>
                          );

                        case 'price':
                          return (
                            <td key={col.id} className="py-3 px-4 text-right">
                              <div className="font-bold text-zinc-100 text-sm">{formatINR(item.lastPrice)}</div>
                              <div
                                className={`text-xs font-semibold flex items-center justify-end gap-0.5 ${
                                  item.priceChangePercent24h >= 0 ? 'text-emerald-400' : 'text-rose-400'
                                }`}
                              >
                                {item.priceChangePercent24h >= 0 ? '+' : ''}
                                {item.priceChangePercent24h.toFixed(2)}%
                              </div>
                            </td>
                          );

                        case 'sparkline':
                          return (
                            <td key={col.id} className="py-3 px-4 text-center">
                              <div className="flex justify-center">
                                <SMISparkline candles={item.sparkline} width={120} height={32} showLabels={false} />
                              </div>
                            </td>
                          );

                        case 'currentSMI':
                          return (
                            <td key={col.id} className="py-3 px-4 text-right">
                              <div className="flex items-center justify-end gap-1.5">
                                <span className={`w-2.5 h-2.5 rounded-sm ${item.isBull ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                                <span className="font-bold text-zinc-100">{item.cClose.toFixed(1)}</span>
                              </div>
                              <div className="text-[11px] text-zinc-500">
                                Sig: <span className="text-zinc-400">{item.cOpen.toFixed(1)}</span>
                              </div>
                            </td>
                          );

                        case 'gapRank':
                          return (
                            <td key={col.id} className="py-3 px-4 text-right">
                              <div className="flex items-center justify-end gap-1">
                                {isGapUp ? (
                                  <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                                    <ArrowUpRight className="w-3 h-3" />
                                    +{item.gapRankScore > 0 ? item.gapRankScore.toFixed(2) : item.smiDelta.toFixed(2)}
                                  </span>
                                ) : isGapDown ? (
                                  <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded text-[11px] font-bold bg-rose-500/15 text-rose-400 border border-rose-500/30">
                                    <ArrowDownRight className="w-3 h-3" />
                                    {item.gapRankScore < 0 ? item.gapRankScore.toFixed(2) : `-${item.smiDelta.toFixed(2)}`}
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[11px] text-zinc-400 bg-zinc-800">
                                    {item.smiDelta >= 0 ? `+${item.smiDelta.toFixed(1)}` : item.smiDelta.toFixed(1)}
                                  </span>
                                )}
                              </div>
                            </td>
                          );

                        case 'lastGap':
                          return (
                            <td key={col.id} className="py-3 px-4 text-center">
                              {item.isFreshGap ? (
                                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-400 text-zinc-950 animate-pulse">
                                  <Zap className="w-2.5 h-2.5 fill-zinc-950" />
                                  0 bars (Fresh)
                                </span>
                              ) : item.lastGapCandlesAgo >= 0 ? (
                                <span className="text-zinc-300 text-xs font-mono">
                                  {item.lastGapCandlesAgo} bars ago
                                </span>
                              ) : (
                                <span className="text-zinc-600 text-xs font-mono">-</span>
                              )}
                            </td>
                          );

                        case 'bodySpread':
                          return (
                            <td key={col.id} className="py-3 px-4 text-right">
                              <span className={`font-semibold text-xs ${item.bodySpread >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                                {item.bodySpread >= 0 ? `+${item.bodySpread.toFixed(1)}` : item.bodySpread.toFixed(1)}
                              </span>
                            </td>
                          );

                        case 'signalState':
                          return (
                            <td key={col.id} className="py-3 px-4 text-center">
                              {item.cClose > 70 ? (
                                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-rose-500/15 text-rose-400 border border-rose-500/30">
                                  Overbought
                                </span>
                              ) : item.cClose < 30 ? (
                                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                                  Oversold
                                </span>
                              ) : item.isBull ? (
                                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-zinc-800 text-emerald-400">
                                  Bullish
                                </span>
                              ) : (
                                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-zinc-800 text-rose-400">
                                  Bearish
                                </span>
                              )}
                            </td>
                          );

                        case 'sector':
                          return (
                            <td key={col.id} className="py-3 px-4 text-center">
                              <span className="px-2 py-0.5 rounded text-xs bg-zinc-800 text-zinc-300 font-sans border border-zinc-700">
                                {item.sector}
                              </span>
                            </td>
                          );

                        case 'turnover':
                          return (
                            <td key={col.id} className="py-3 px-4 text-right">
                              <div className="text-zinc-200 font-semibold">{formatCrores(item.turnoverCr)}</div>
                              <div className="text-zinc-500 text-[10px]">Lot: {item.lotSize}</div>
                            </td>
                          );

                        case 'oi':
                          return (
                            <td key={col.id} className="py-3 px-4 text-center">
                              <span className="text-xs text-zinc-300 font-mono">
                                {item.openInterest ? item.openInterest.toLocaleString() : 'N/A'}
                              </span>
                            </td>
                          );

                        case 'actions':
                          return (
                            <td key={col.id} className="py-3 px-4 text-center">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onSelectTicker(item);
                                }}
                                className="p-1.5 rounded-lg bg-zinc-800 hover:bg-blue-600 hover:text-white text-zinc-400 transition"
                                title={`Open ${item.symbol} Floating SMI Chart`}
                              >
                                <BarChart2 className="w-4 h-4" />
                              </button>
                            </td>
                          );

                        default:
                          return (
                            <td key={col.id} className="py-3 px-4 text-center text-zinc-400">-</td>
                          );
                      }
                    })}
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
