import React, { useState } from 'react';
import { 
  Star, 
  ArrowUpRight, 
  ArrowDownRight, 
  ChevronUp, 
  ChevronDown, 
  Sparkles, 
  Layers, 
  BarChart2, 
  LayoutGrid, 
  List, 
  Zap, 
  Clock,
  Pin,
  PinOff,
  ArrowUp,
  ArrowDown,
  ChevronsUp,
  ChevronsDown,
  SlidersHorizontal
} from 'lucide-react';
import { ScreenerItem, SortField, SortDirection, TableColumn } from '../types';
import { SMISparkline } from './SMISparkline';
import { DEFAULT_CRYPTO_COLUMNS } from '../utils/columnsConfig';

interface ScreenerTableProps {
  items: ScreenerItem[];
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
  onSelectTicker: (item: ScreenerItem) => void;
  sortField: SortField;
  sortDirection: SortDirection;
  onSortChange: (field: SortField) => void;
  isScanning: boolean;
}

export const ScreenerTable: React.FC<ScreenerTableProps> = ({
  items,
  favorites,
  pinnedSymbols,
  columns = DEFAULT_CRYPTO_COLUMNS,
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
  const [viewLayout, setViewLayout] = useState<'table' | 'cards'>('table');
  const visibleColumns = columns.filter((col) => col.isVisible);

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
      
      {/* Top Bar for View Switcher & Row Customizer */}
      <div className="px-3 sm:px-4 py-2 sm:py-2.5 bg-zinc-950/90 border-b border-zinc-800 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs text-zinc-400">
          <span className="font-semibold text-zinc-200">{items.length} Pairs</span>
          {pinnedSymbols.length > 0 && (
            <span className="px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-300 border border-amber-500/30 text-[11px] font-mono">
              {pinnedSymbols.length} Pinned
            </span>
          )}
          <span className="text-zinc-600 hidden sm:inline">•</span>
          <span className="hidden md:inline">Pine Script® v6 Wickless Floating Candles</span>
        </div>

        <div className="flex items-center gap-2">
          {/* Column Customizer Button */}
          <button
            type="button"
            id="btn-customize-columns-crypto"
            onClick={onOpenColumnCustomizer}
            className="px-2.5 py-1 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-200 hover:text-white border border-zinc-700/80 hover:border-emerald-500/50 flex items-center gap-1.5 text-xs transition shadow-sm"
            title="Show/Hide and reorder table columns"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-400" />
            <span className="font-medium">Columns</span>
            <span className="px-1.5 py-0.2 rounded bg-zinc-800 text-[10px] font-mono text-emerald-400 border border-zinc-700">
              {visibleColumns.length}
            </span>
          </button>

          {/* Table vs Grid View Toggle */}
          <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-0.5 text-xs">
            <button
              onClick={() => setViewLayout('table')}
              className={`px-2.5 py-1 rounded-md flex items-center gap-1.5 transition ${
                viewLayout === 'table'
                  ? 'bg-zinc-800 text-emerald-400 font-semibold shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
              title="Table View (with sticky columns & row controls)"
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
      </div>

      {/* ----------------- VIEW MODE 1: MOBILE CARDS GRID ----------------- */}
      {viewLayout === 'cards' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 p-3 sm:p-4 bg-zinc-950/40">
          {items.map((item, index) => {
            const isFav = favorites.includes(item.symbol);
            const isPinned = pinnedSymbols.includes(item.symbol);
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
                className={`border rounded-xl p-3.5 cursor-pointer transition flex flex-col justify-between group active:scale-[0.99] shadow-sm ${
                  isPinned
                    ? 'bg-amber-500/[0.04] border-amber-500/30 hover:border-amber-500/50'
                    : 'bg-zinc-900/80 hover:bg-zinc-850 border-zinc-800 hover:border-zinc-700'
                }`}
              >
                {/* Card Top: Asset Info, Star, Price & Row Controls */}
                <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-zinc-800/80">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(item.symbol);
                      }}
                      className="w-7 h-7 flex items-center justify-center -ml-1 text-zinc-600 hover:text-amber-400 active:scale-90 transition"
                      aria-label="Toggle Watchlist"
                    >
                      <Star className={`w-4 h-4 ${isFav ? 'text-amber-400 fill-amber-400' : ''}`} />
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onTogglePin(item.symbol);
                      }}
                      className={`w-7 h-7 rounded-lg flex items-center justify-center transition border ${
                        isPinned 
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' 
                          : 'text-zinc-600 hover:text-zinc-300 border-transparent hover:border-zinc-700'
                      }`}
                      title={isPinned ? 'Unpin from Top' : 'Pin to Top (Front)'}
                    >
                      {isPinned ? <PinOff className="w-3.5 h-3.5" /> : <Pin className="w-3.5 h-3.5" />}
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
                      <span className="text-[10px] text-zinc-400 font-mono">#{index + 1} • Perp</span>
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
                <div className="py-2.5 flex flex-col items-center justify-center bg-zinc-950/50 rounded-lg my-2 px-2 border border-zinc-850">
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
                    <SMISparkline candles={item.sparkline} width={220} height={42} showLabels={true} />
                  </div>
                </div>

                {/* Card Bottom: Gap Rank Badge, Quick Row Move Buttons & Chart Action */}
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
                  </div>

                  {/* Row Move Controls */}
                  <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={() => onMoveToFront(item.symbol)}
                      disabled={index === 0}
                      className="p-1 rounded bg-zinc-800 hover:bg-emerald-600/20 disabled:opacity-30 text-zinc-400 hover:text-emerald-400 transition"
                      title="Move to Front (Top)"
                    >
                      <ChevronsUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onMoveUp(item.symbol)}
                      disabled={index === 0}
                      className="p-1 rounded bg-zinc-800 hover:bg-zinc-700 disabled:opacity-30 text-zinc-400 hover:text-zinc-200 transition"
                      title="Move Up 1 row"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onMoveDown(item.symbol)}
                      disabled={index === items.length - 1}
                      className="p-1 rounded bg-zinc-800 hover:bg-zinc-700 disabled:opacity-30 text-zinc-400 hover:text-zinc-200 transition"
                      title="Move Down 1 row"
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
                      className="p-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500 hover:text-zinc-950 text-emerald-400 border border-emerald-500/30 transition text-xs font-semibold ml-1"
                      title="Open Interactive Chart"
                    >
                      <BarChart2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      ) : (
        /* ----------------- VIEW MODE 2: DESKTOP TABLE ----------------- */
        <div className="overflow-x-auto relative">
          <table className="w-full text-left border-collapse text-xs">
            
            {/* Table Header */}
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-950/80 text-zinc-400 font-medium">
                {visibleColumns.map((col) => {
                  const isSortable = !!col.sortField;
                  const isStickySymbol = col.id === 'symbol';
                  return (
                    <th
                      key={col.id}
                      onClick={isSortable ? () => onSortChange(col.sortField!) : undefined}
                      className={`py-3 px-3 sm:px-4 font-medium transition select-none ${
                        isSortable ? 'cursor-pointer group hover:text-zinc-200' : ''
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
                        {col.id === 'sparkline' && (
                          <Sparkles className="w-3.5 h-3.5 text-emerald-400 shrink-0 mr-0.5" />
                        )}
                        <span className={col.id === 'gapRank' ? 'text-emerald-400 font-semibold' : ''}>
                          {col.label}
                        </span>
                        {isSortable && renderSortArrow(col.sortField!)}
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="divide-y divide-zinc-800/60 font-mono">
              {items.map((item, index) => {
                const isFav = favorites.includes(item.symbol);
                const isPinned = pinnedSymbols.includes(item.symbol);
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
                    className={`transition group cursor-pointer ${
                      isPinned 
                        ? 'bg-amber-500/[0.04] hover:bg-amber-500/[0.08]' 
                        : 'hover:bg-zinc-800/50'
                    }`}
                    onClick={() => onSelectTicker(item)}
                  >
                    {visibleColumns.map((col) => {
                      switch (col.id) {
                        case 'symbol':
                          return (
                            <td 
                              key={col.id} 
                              className="py-3 px-3 sm:px-4 font-sans sticky left-0 bg-zinc-900 group-hover:bg-zinc-850 z-10 border-r border-zinc-800/80 shadow-[2px_0_5px_rgba(0,0,0,0.3)]"
                            >
                              <div className="flex items-center gap-2 sm:gap-2.5">
                                {/* Favorite & Pin buttons */}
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
                                    {isPinned && (
                                      <span className="px-1 py-0.2 rounded text-[9px] bg-amber-500/20 text-amber-300 font-mono">
                                        PIN
                                      </span>
                                    )}
                                  </div>
                                  <div className="text-[10px] sm:text-[11px] text-zinc-500 font-mono">
                                    #{index + 1} • Perp
                                  </div>
                                </div>
                              </div>
                            </td>
                          );

                        case 'price':
                          return (
                            <td key={col.id} className="py-3.5 px-3 sm:px-4 text-right">
                              <div className="text-zinc-100 font-semibold text-xs sm:text-sm">
                                ${formatCurrency(item.lastPrice)}
                              </div>
                              <div className={`inline-flex items-center gap-0.5 text-[11px] sm:text-xs font-bold ${
                                isPriceUp ? 'text-emerald-400' : 'text-rose-400'
                              }`}>
                                {isPriceUp ? '+' : ''}{item.priceChangePercent24h.toFixed(2)}%
                              </div>
                            </td>
                          );

                        case 'sparkline':
                          return (
                            <td key={col.id} className="py-3 px-4 text-center">
                              <div className="flex justify-center">
                                <SMISparkline candles={item.sparkline} width={160} height={42} showLabels={true} />
                              </div>
                            </td>
                          );

                        case 'currentSMI':
                          return (
                            <td key={col.id} className="py-3.5 px-4 text-right">
                              <div className="flex items-center justify-end gap-1.5">
                                <span 
                                  className="w-2.5 h-2.5 rounded-full inline-block shadow-sm"
                                  style={{ backgroundColor: isSmiBull ? '#089981' : '#f23645' }}
                                />
                                <span className={`font-bold text-sm ${
                                  isOverbought ? 'text-rose-400' : isOversold ? 'text-emerald-400' : 'text-zinc-100'
                                }`}>
                                  {item.currentSMI.toFixed(1)}
                                </span>
                              </div>
                              <div className="text-[11px] text-zinc-500">
                                Sig: <span className="text-zinc-400">{item.signalEMA.toFixed(1)}</span>
                              </div>
                            </td>
                          );

                        case 'gapRank':
                          return (
                            <td key={col.id} className="py-3.5 px-4 text-right">
                              <div className="flex items-center justify-end gap-1">
                                {isGapUp ? (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                                    <ArrowUpRight className="w-3.5 h-3.5" />
                                    +{item.gapRankScore > 0 ? item.gapRankScore.toFixed(2) : item.smiDelta.toFixed(2)}
                                  </span>
                                ) : isGapDown ? (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-bold bg-rose-500/15 text-rose-400 border border-rose-500/30">
                                    <ArrowDownRight className="w-3.5 h-3.5" />
                                    {item.gapRankScore < 0 ? item.gapRankScore.toFixed(2) : `-${item.smiDelta.toFixed(2)}`}
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium bg-zinc-800 text-zinc-400">
                                    {item.smiDelta >= 0 ? `+${item.smiDelta.toFixed(1)}` : item.smiDelta.toFixed(1)}
                                  </span>
                                )}
                              </div>
                              <div className="text-[10px] text-zinc-400 mt-0.5 flex items-center justify-end gap-1">
                                {item.lastGapCandlesAgo >= 0 ? (
                                  <span className="flex items-center gap-1">
                                    <Clock className="w-2.5 h-2.5 text-zinc-400" />
                                    {item.lastGapCandlesAgo === 0 ? (
                                      <strong className="text-emerald-400">Fresh (0 bars)</strong>
                                    ) : (
                                      <span>{item.lastGapCandlesAgo} bars ago</span>
                                    )}
                                  </span>
                                ) : (
                                  <span className="text-zinc-500">No gap</span>
                                )}
                              </div>
                            </td>
                          );

                        case 'lastGap':
                          return (
                            <td key={col.id} className="py-3.5 px-4 text-center">
                              {item.lastGapCandlesAgo === 0 ? (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                                  <Zap className="w-3 h-3 text-emerald-400" />
                                  0 bars (Active)
                                </span>
                              ) : item.lastGapCandlesAgo > 0 ? (
                                <span className="text-xs text-zinc-300 font-mono">
                                  {item.lastGapCandlesAgo} bars ago
                                </span>
                              ) : (
                                <span className="text-xs text-zinc-600 font-mono">No gap</span>
                              )}
                            </td>
                          );

                        case 'bodySpread':
                          return (
                            <td key={col.id} className="py-3.5 px-4 text-right">
                              <span className={`text-xs font-semibold ${
                                item.bodySpread >= 0 ? 'text-emerald-400' : 'text-rose-400'
                              }`}>
                                {item.bodySpread >= 0 ? `+${item.bodySpread.toFixed(1)}` : item.bodySpread.toFixed(1)}
                              </span>
                            </td>
                          );

                        case 'signalState':
                          return (
                            <td key={col.id} className="py-3.5 px-4 text-center">
                              {isOverbought ? (
                                <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-rose-500/15 text-rose-400 border border-rose-500/30">
                                  Overbought
                                </span>
                              ) : isOversold ? (
                                <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                                  Oversold
                                </span>
                              ) : isSmiBull ? (
                                <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-zinc-800 text-emerald-400">
                                  Bullish Mom
                                </span>
                              ) : (
                                <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-zinc-800 text-rose-400">
                                  Bearish Mom
                                </span>
                              )}
                            </td>
                          );

                        case 'volume':
                          return (
                            <td key={col.id} className="py-3.5 px-4 text-right text-zinc-300 text-xs">
                              {formatVolume(item.quoteVolume24h)}
                            </td>
                          );

                        case 'highLow':
                          return (
                            <td key={col.id} className="py-3.5 px-4 text-right text-xs">
                              <div className="text-emerald-400/90 font-mono">${formatCurrency(item.highPrice24h || item.lastPrice * 1.02)}</div>
                              <div className="text-rose-400/90 font-mono">${formatCurrency(item.lowPrice24h || item.lastPrice * 0.98)}</div>
                            </td>
                          );

                        case 'actions':
                          return (
                            <td key={col.id} className="py-3.5 px-3 sm:px-4 text-right">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onSelectTicker(item);
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-emerald-600 hover:text-zinc-950 text-zinc-300 font-sans text-xs font-medium transition active:scale-95 shadow-sm"
                              >
                                <BarChart2 className="w-3.5 h-3.5" />
                                <span className="hidden sm:inline">Chart</span>
                              </button>
                            </td>
                          );

                        default:
                          return (
                            <td key={col.id} className="py-3 px-4 text-zinc-400 text-center">-</td>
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
