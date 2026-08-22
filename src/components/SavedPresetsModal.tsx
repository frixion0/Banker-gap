import React, { useState } from 'react';
import { 
  X, 
  Save, 
  Bookmark, 
  Sparkles, 
  Check, 
  Clock, 
  Sliders, 
  ArrowUpDown, 
  Layers, 
  Trash2, 
  CheckCircle2,
  Share2,
  FolderOpen
} from 'lucide-react';
import { WorkspacePreset, MarketMode, Timeframe, SMIConfig, SortField, SortDirection, FilterCategory, GapFilterConfig, TableColumn, LayoutWidth, NSESector } from '../types';

interface SavedPresetsModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentSettings: {
    marketMode: MarketMode;
    timeframe: Timeframe;
    smiConfig: SMIConfig;
    sortField: SortField;
    sortDirection: SortDirection;
    activeCategory: FilterCategory;
    gapFilter: GapFilterConfig;
    cryptoColumns: TableColumn[];
    nseColumns: TableColumn[];
    layoutWidth: LayoutWidth;
    autoRefreshInterval: number;
    minVolume: number;
    nseSector?: NSESector;
  };
  savedPresets: WorkspacePreset[];
  onApplyPreset: (preset: WorkspacePreset) => void;
  onSaveNewPreset: (presetName: string, description?: string) => void;
  onDeletePreset: (presetId: string) => void;
  activePresetId?: string | null;
}

export const SavedPresetsModal: React.FC<SavedPresetsModalProps> = ({
  isOpen,
  onClose,
  currentSettings,
  savedPresets,
  onApplyPreset,
  onSaveNewPreset,
  onDeletePreset,
  activePresetId,
}) => {
  const [newPresetName, setNewPresetName] = useState('');
  const [newPresetDesc, setNewPresetDesc] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSaveCurrent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPresetName.trim()) return;
    onSaveNewPreset(newPresetName.trim(), newPresetDesc.trim());
    setSaveSuccessMsg(`Preset "${newPresetName.trim()}" saved successfully!`);
    setNewPresetName('');
    setNewPresetDesc('');
    setIsCreating(false);
    setTimeout(() => setSaveSuccessMsg(null), 3000);
  };

  const getReadableSortField = (sf: SortField) => {
    switch (sf) {
      case 'gapRank': return 'Candle Gap Rank';
      case 'lastGapCandlesAgo': return 'Gap Recency';
      case 'lastGapSize': return 'Gap Magnitude';
      case 'priceChangePercent24h': return '24h Price Change %';
      case 'currentSMI': return 'SMI Level (0-100)';
      case 'bodySpread': return 'Body Spread';
      case 'quoteVolume24h': return '24h Traded Volume';
      case 'turnoverCr': return 'Turnover (₹ Cr)';
      case 'openInterest': return 'Open Interest';
      default: return sf;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-zinc-950/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-150">
      <div className="bg-zinc-900 border border-zinc-800 w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="px-5 py-3.5 border-b border-zinc-800 flex items-center justify-between bg-zinc-950 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <Bookmark className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-zinc-100">Saved Workspace Views & Presets</h3>
              <p className="text-xs text-zinc-400">
                Instantly restore indicator parameters, ranking choices, timeframes, and column layouts.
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

        {/* Save Current Workspace Quick Action */}
        <div className="p-4 bg-zinc-950/70 border-b border-zinc-800 shrink-0">
          {saveSuccessMsg && (
            <div className="mb-3 p-2.5 bg-emerald-500/15 border border-emerald-500/30 rounded-xl text-xs text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{saveSuccessMsg}</span>
            </div>
          )}

          {!isCreating ? (
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-3 bg-zinc-900/90 border border-zinc-800 rounded-xl">
              <div className="space-y-0.5">
                <div className="text-xs font-bold text-zinc-200 flex items-center gap-1.5">
                  <Save className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Save Current Workspace Setup</span>
                </div>
                <div className="text-[11px] text-zinc-400 flex items-center gap-2 flex-wrap font-mono">
                  <span>Market: <strong className="text-zinc-200">{currentSettings.marketMode}</strong></span>
                  <span>•</span>
                  <span>TF: <strong className="text-emerald-400">{currentSettings.timeframe}</strong></span>
                  <span>•</span>
                  <span>Rank: <strong className="text-zinc-200">{getReadableSortField(currentSettings.sortField)}</strong></span>
                  <span>•</span>
                  <span>Filter: <strong className="text-zinc-200">{currentSettings.activeCategory}</strong></span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsCreating(true)}
                className="px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs flex items-center gap-1.5 transition shrink-0 shadow-sm"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save As Preset</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSaveCurrent} className="p-3 bg-zinc-900 border border-emerald-500/30 rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                  <Save className="w-3.5 h-3.5" />
                  Name this Workspace Preset
                </span>
                <button
                  type="button"
                  onClick={() => setIsCreating(false)}
                  className="text-xs text-zinc-500 hover:text-zinc-300"
                >
                  Cancel
                </button>
              </div>
              <div className="space-y-2">
                <input
                  type="text"
                  required
                  placeholder="Preset Name (e.g. 5m Fresh Gap Scalper, Daily Swing Watchlist)..."
                  value={newPresetName}
                  onChange={(e) => setNewPresetName(e.target.value)}
                  className="w-full px-3 py-1.5 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-emerald-500"
                  autoFocus
                />
                <input
                  type="text"
                  placeholder="Optional description (e.g. For fast morning scalping)..."
                  value={newPresetDesc}
                  onChange={(e) => setNewPresetDesc(e.target.value)}
                  className="w-full px-3 py-1.5 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCreating(false)}
                  className="px-3 py-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs rounded-lg flex items-center gap-1 shadow-sm"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Save Preset</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Preset Cards List */}
        <div className="p-4 space-y-2.5 overflow-y-auto flex-1">
          <div className="text-xs font-semibold text-zinc-400 flex items-center justify-between">
            <span>Available Workspace Presets ({savedPresets.length})</span>
            <span className="text-[11px] text-zinc-500">1-click to restore view</span>
          </div>

          {savedPresets.map((preset) => {
            const isActive = activePresetId === preset.id;
            const isPresetNSE = preset.marketMode === 'NSE';

            return (
              <div
                key={preset.id}
                className={`p-3.5 rounded-xl border transition flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  isActive
                    ? 'bg-emerald-500/10 border-emerald-500/40 shadow-sm'
                    : 'bg-zinc-900/80 hover:bg-zinc-850 border-zinc-800 hover:border-zinc-700'
                }`}
              >
                {/* Preset Details */}
                <div className="space-y-1.5 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-xs text-zinc-100">{preset.name}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium border ${
                      isPresetNSE 
                        ? 'bg-blue-500/15 text-blue-300 border-blue-500/30'
                        : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                    }`}>
                      {isPresetNSE ? 'NSE' : 'Crypto'}
                    </span>
                    {preset.isBuiltIn && (
                      <span className="px-1.5 py-0.2 rounded bg-zinc-800 text-[10px] font-mono text-zinc-400 border border-zinc-700">
                        Built-in
                      </span>
                    )}
                    {isActive && (
                      <span className="px-2 py-0.5 rounded bg-emerald-500 text-zinc-950 text-[10px] font-bold">
                        ACTIVE
                      </span>
                    )}
                  </div>

                  {preset.description && (
                    <p className="text-xs text-zinc-400 line-clamp-1">{preset.description}</p>
                  )}

                  {/* Summary badges */}
                  <div className="flex items-center gap-2 flex-wrap text-[11px] text-zinc-400 font-mono">
                    <span className="flex items-center gap-1 bg-zinc-950 px-2 py-0.5 rounded border border-zinc-800">
                      <Clock className="w-3 h-3 text-zinc-500" />
                      TF: <strong className="text-zinc-200">{preset.timeframe}</strong>
                    </span>
                    <span className="flex items-center gap-1 bg-zinc-950 px-2 py-0.5 rounded border border-zinc-800">
                      <ArrowUpDown className="w-3 h-3 text-zinc-500" />
                      Rank: <strong className="text-zinc-200">{getReadableSortField(preset.sortField)}</strong> ({preset.sortDirection.toUpperCase()})
                    </span>
                    <span className="flex items-center gap-1 bg-zinc-950 px-2 py-0.5 rounded border border-zinc-800">
                      <Sliders className="w-3 h-3 text-zinc-500" />
                      SMI: K{preset.smiConfig.lengthK}/D{preset.smiConfig.lengthD}/EMA{preset.smiConfig.lengthEMA}
                    </span>
                    <span className="flex items-center gap-1 bg-zinc-950 px-2 py-0.5 rounded border border-zinc-800">
                      Filter: <strong className="text-zinc-200">{preset.activeCategory}</strong>
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                  {!preset.isBuiltIn && (
                    <button
                      type="button"
                      onClick={() => onDeletePreset(preset.id)}
                      className="p-2 rounded-lg bg-zinc-800 hover:bg-rose-500/20 text-zinc-400 hover:text-rose-400 border border-zinc-700/80 transition"
                      title="Delete Preset"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      onApplyPreset(preset);
                      onClose();
                    }}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition shadow-sm ${
                      isActive
                        ? 'bg-zinc-800 text-emerald-400 border border-emerald-500/40'
                        : 'bg-emerald-500 hover:bg-emerald-400 text-zinc-950'
                    }`}
                  >
                    <FolderOpen className="w-3.5 h-3.5" />
                    <span>{isActive ? 'Applied' : 'Load Preset'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 bg-zinc-950 border-t border-zinc-800 flex items-center justify-between shrink-0">
          <span className="text-xs text-zinc-500 font-mono">
            Auto-saves changes to your active workspace in browser storage.
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-medium transition"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
