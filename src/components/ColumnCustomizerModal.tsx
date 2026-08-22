import React, { useState, useEffect } from 'react';
import { 
  X, 
  Eye, 
  EyeOff, 
  ArrowUp, 
  ArrowDown, 
  ChevronsUp, 
  ChevronsDown, 
  RotateCcw, 
  Check, 
  SlidersHorizontal,
  Layers,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { TableColumn, MarketMode } from '../types';
import { DEFAULT_CRYPTO_COLUMNS, DEFAULT_NSE_COLUMNS } from '../utils/columnsConfig';

interface ColumnCustomizerModalProps {
  isOpen: boolean;
  onClose: () => void;
  marketMode: MarketMode;
  columns: TableColumn[];
  onSaveColumns: (updatedColumns: TableColumn[]) => void;
  onResetColumns: () => void;
}

export const ColumnCustomizerModal: React.FC<ColumnCustomizerModalProps> = ({
  isOpen,
  onClose,
  marketMode,
  columns,
  onSaveColumns,
  onResetColumns,
}) => {
  const [workingCols, setWorkingCols] = useState<TableColumn[]>(columns);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setWorkingCols([...columns]);
      setSavedSuccess(false);
    }
  }, [isOpen, columns]);

  if (!isOpen) return null;

  const isNSE = marketMode === 'NSE';
  const visibleCount = workingCols.filter(c => c.isVisible).length;

  const toggleVisibility = (id: string) => {
    setWorkingCols(prev =>
      prev.map(col => {
        if (col.id === id) {
          // Never allow hiding all columns or unhiding sticky symbol
          if (col.id === 'symbol' && col.isVisible) {
            return col; // Keep main symbol column visible
          }
          return { ...col, isVisible: !col.isVisible };
        }
        return col;
      })
    );
  };

  const moveCol = (index: number, direction: 'up' | 'down' | 'top' | 'bottom') => {
    const list = [...workingCols];
    if (direction === 'up' && index > 0) {
      const temp = list[index - 1];
      list[index - 1] = list[index];
      list[index] = temp;
    } else if (direction === 'down' && index < list.length - 1) {
      const temp = list[index + 1];
      list[index + 1] = list[index];
      list[index] = temp;
    } else if (direction === 'top' && index > 0) {
      const item = list.splice(index, 1)[0];
      list.unshift(item);
    } else if (direction === 'bottom' && index < list.length - 1) {
      const item = list.splice(index, 1)[0];
      list.push(item);
    }
    setWorkingCols(list);
  };

  const applyPreset = (presetType: 'default' | 'compact' | 'gap_focused' | 'all') => {
    const defaultCols = isNSE ? DEFAULT_NSE_COLUMNS : DEFAULT_CRYPTO_COLUMNS;
    if (presetType === 'default') {
      setWorkingCols([...defaultCols]);
    } else if (presetType === 'all') {
      setWorkingCols(workingCols.map(c => ({ ...c, isVisible: true })));
    } else if (presetType === 'compact') {
      const compactIds = ['symbol', 'price', 'currentSMI', 'gapRank', 'actions'];
      setWorkingCols(workingCols.map(c => ({
        ...c,
        isVisible: compactIds.includes(c.id)
      })));
    } else if (presetType === 'gap_focused') {
      const gapIds = ['symbol', 'price', 'sparkline', 'currentSMI', 'gapRank', 'lastGap', 'bodySpread', 'actions'];
      setWorkingCols(workingCols.map(c => ({
        ...c,
        isVisible: gapIds.includes(c.id)
      })));
    }
  };

  const handleSave = () => {
    onSaveColumns(workingCols);
    setSavedSuccess(true);
    setTimeout(() => {
      onClose();
    }, 300);
  };

  const filteredCols = workingCols.filter(col => {
    if (activeCategory === 'all') return true;
    return col.category === activeCategory;
  });

  return (
    <div className="fixed inset-0 z-50 bg-zinc-950/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-150">
      <div className="bg-zinc-900 border border-zinc-800 w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]">
        
        {/* Modal Header */}
        <div className="px-5 py-3.5 border-b border-zinc-800 flex items-center justify-between bg-zinc-950 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${
              isNSE 
                ? 'bg-blue-500/10 border-blue-500/20 text-blue-400'
                : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
            }`}>
              <SlidersHorizontal className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-zinc-100">Customize Table Columns</h3>
                <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium border ${
                  isNSE 
                    ? 'bg-blue-500/15 text-blue-300 border-blue-500/30'
                    : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                }`}>
                  {isNSE ? 'NSE / BSE Market' : 'Crypto Futures Market'}
                </span>
              </div>
              <p className="text-xs text-zinc-400">
                Toggle column visibility, reorder positions, and save custom table layouts.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 transition"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Presets & Status Bar */}
        <div className="p-3 bg-zinc-950/60 border-b border-zinc-800 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-semibold text-zinc-300 mr-1">Presets:</span>
            <button
              onClick={() => applyPreset('default')}
              className="px-2.5 py-1 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-medium border border-zinc-700/80 transition"
            >
              Default
            </button>
            <button
              onClick={() => applyPreset('compact')}
              className="px-2.5 py-1 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-medium border border-zinc-700/80 transition"
            >
              Compact
            </button>
            <button
              onClick={() => applyPreset('gap_focused')}
              className="px-2.5 py-1 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-medium border border-zinc-700/80 transition"
            >
              Gap & Momentum
            </button>
            <button
              onClick={() => applyPreset('all')}
              className="px-2.5 py-1 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-medium border border-zinc-700/80 transition"
            >
              Show All
            </button>
          </div>

          <div className="text-xs font-mono text-zinc-400 flex items-center gap-2">
            <span className="px-2 py-0.5 bg-zinc-900 border border-zinc-800 rounded-md">
              <strong className="text-emerald-400">{visibleCount}</strong> of {workingCols.length} Columns Visible
            </span>
          </div>
        </div>

        {/* Column List with Reorder & Visibility Controls */}
        <div className="p-4 space-y-2 overflow-y-auto flex-1 divide-y divide-zinc-850">
          {workingCols.map((col, index) => {
            const isFirst = index === 0;
            const isLast = index === workingCols.length - 1;
            const isRequired = col.id === 'symbol';

            return (
              <div 
                key={col.id} 
                className={`pt-2 first:pt-0 flex items-center justify-between gap-3 p-2 rounded-xl transition ${
                  col.isVisible ? 'bg-zinc-900/90 border border-zinc-800/80' : 'bg-zinc-950/40 border border-transparent opacity-60'
                }`}
              >
                {/* Column details */}
                <div className="flex items-center gap-3 min-w-0">
                  <button
                    type="button"
                    onClick={() => toggleVisibility(col.id)}
                    disabled={isRequired}
                    className={`w-8 h-8 rounded-lg flex items-center justify-center transition shrink-0 ${
                      col.isVisible
                        ? isNSE ? 'bg-blue-500/20 text-blue-400 border border-blue-500/40' : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                        : 'bg-zinc-800 text-zinc-500 border border-zinc-700'
                    } ${isRequired ? 'cursor-not-allowed opacity-80' : 'cursor-pointer hover:scale-105'}`}
                    title={isRequired ? 'Primary column cannot be hidden' : col.isVisible ? 'Hide column' : 'Show column'}
                  >
                    {col.isVisible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </button>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-bold ${col.isVisible ? 'text-zinc-100' : 'text-zinc-400'}`}>
                        {col.label}
                      </span>
                      {col.isSticky && (
                        <span className="px-1.5 py-0.2 rounded bg-zinc-800 text-[10px] font-mono text-zinc-400 border border-zinc-700">
                          Sticky
                        </span>
                      )}
                      <span className="px-1.5 py-0.2 rounded bg-zinc-950 text-[10px] font-mono text-zinc-400 uppercase">
                        {col.category}
                      </span>
                    </div>
                    <p className="text-[11px] text-zinc-400 truncate max-w-sm sm:max-w-md">
                      {col.description}
                    </p>
                  </div>
                </div>

                {/* Reorder Buttons */}
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => moveCol(index, 'top')}
                    disabled={isFirst}
                    className="w-7 h-7 rounded-lg bg-zinc-800 hover:bg-zinc-700 disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center text-zinc-300 hover:text-white transition"
                    title="Move to First Position"
                  >
                    <ChevronsUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveCol(index, 'up')}
                    disabled={isFirst}
                    className="w-7 h-7 rounded-lg bg-zinc-800 hover:bg-zinc-700 disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center text-zinc-300 hover:text-white transition"
                    title="Move Up 1 Position"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveCol(index, 'down')}
                    disabled={isLast}
                    className="w-7 h-7 rounded-lg bg-zinc-800 hover:bg-zinc-700 disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center text-zinc-300 hover:text-white transition"
                    title="Move Down 1 Position"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveCol(index, 'bottom')}
                    disabled={isLast}
                    className="w-7 h-7 rounded-lg bg-zinc-800 hover:bg-zinc-700 disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center text-zinc-300 hover:text-white transition"
                    title="Move to Last Position"
                  >
                    <ChevronsDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal Footer */}
        <div className="px-5 py-3.5 bg-zinc-950 border-t border-zinc-800 flex items-center justify-between shrink-0">
          <button
            type="button"
            onClick={onResetColumns}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-medium transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-medium transition"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-xs font-bold transition shadow-sm"
            >
              {savedSuccess ? <CheckCircle2 className="w-4 h-4 text-zinc-950" /> : <Check className="w-4 h-4" />}
              <span>Save & Apply Columns</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
