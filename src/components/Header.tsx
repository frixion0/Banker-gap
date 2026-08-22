import React from 'react';
import { 
  Sliders, 
  RefreshCw, 
  Code, 
  Radio,
  Clock,
  Sparkles,
  Search,
  Maximize2,
  Minimize2,
  Monitor,
  Flame,
  Globe2,
  TrendingUp,
  Bookmark,
  SlidersHorizontal,
  Save
} from 'lucide-react';
import { Timeframe, SMIConfig, LayoutWidth, MarketMode } from '../types';
import { TIMEFRAMES } from '../utils/cryptoApi';

interface HeaderProps {
  marketMode: MarketMode;
  onMarketModeChange: (mode: MarketMode) => void;
  timeframe: Timeframe;
  onTimeframeChange: (tf: Timeframe) => void;
  config: SMIConfig;
  onOpenConfig: () => void;
  onOpenPineGuide: () => void;
  onOpenPresets?: () => void;
  onOpenColumnCustomizer?: () => void;
  activePresetName?: string | null;
  onRefresh: () => void;
  isScanning: boolean;
  lastUpdated: number | null;
  autoRefreshInterval: number; // in seconds, 0 = off
  onAutoRefreshChange: (interval: number) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  totalCount: number;
  layoutWidth: LayoutWidth;
  onLayoutWidthChange: (mode: LayoutWidth) => void;
}

export const Header: React.FC<HeaderProps> = ({
  marketMode,
  onMarketModeChange,
  timeframe,
  onTimeframeChange,
  config,
  onOpenConfig,
  onOpenPineGuide,
  onOpenPresets,
  onOpenColumnCustomizer,
  activePresetName,
  onRefresh,
  isScanning,
  lastUpdated,
  autoRefreshInterval,
  onAutoRefreshChange,
  searchQuery,
  onSearchChange,
  totalCount,
  layoutWidth,
  onLayoutWidthChange,
}) => {
  const containerClass = 
    layoutWidth === 'full' 
      ? 'w-full px-3 sm:px-6 py-3 sm:py-3.5' 
      : layoutWidth === 'standard' 
      ? 'max-w-7xl mx-auto px-3 sm:px-6 py-3 sm:py-3.5' 
      : 'max-w-[1720px] w-full mx-auto px-3 sm:px-6 lg:px-8 py-3 sm:py-3.5';

  const isNSE = marketMode === 'NSE';

  return (
    <header className="border-b border-zinc-800 bg-zinc-950/95 backdrop-blur-md sticky top-0 z-30">
      <div className={containerClass}>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 sm:gap-4">
          
          {/* Brand & Market Switcher */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 min-w-0">
              <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl border flex items-center justify-center shadow-inner shrink-0 ${
                isNSE
                  ? 'bg-gradient-to-br from-blue-500/20 via-emerald-500/10 to-amber-500/20 border-emerald-500/30'
                  : 'bg-gradient-to-br from-emerald-500/20 to-teal-500/10 border-emerald-500/30'
              }`}>
                {isNSE ? (
                  <span className="text-base sm:text-lg">🇮🇳</span>
                ) : (
                  <Radio className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400 animate-pulse" />
                )}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <h1 className="text-sm sm:text-base md:text-lg font-bold text-zinc-100 tracking-tight truncate">
                    {isNSE ? 'Indian Equities & F&O SMI Screener' : 'Crypto Futures SMI Screener'}
                  </h1>
                  <span className={`inline-flex items-center px-1.5 sm:px-2 py-0.5 rounded text-[10px] sm:text-[11px] font-medium whitespace-nowrap border ${
                    isNSE
                      ? 'bg-blue-500/10 text-blue-300 border-blue-500/20'
                      : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                  }`}>
                    {isNSE ? 'NSE / BSE Derivatives' : 'Wickless Floating Candles'}
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs text-zinc-400 flex items-center gap-1.5 sm:gap-2 truncate">
                  <span>Pine Script® v6 Floating Gaps</span>
                  <span className="text-zinc-600">•</span>
                  <span className="truncate">{isNSE ? 'Nifty 50, Bank Nifty & Top F&O Stocks' : 'USDⓈ-M Perpetual Futures'}</span>
                </p>
              </div>
            </div>

            {/* Mobile quick actions */}
            <div className="flex items-center gap-1.5 lg:hidden shrink-0">
              {onOpenPresets && (
                <button
                  id="btn-presets-mobile"
                  onClick={onOpenPresets}
                  className="w-10 h-10 flex items-center justify-center rounded-xl bg-zinc-900 hover:bg-zinc-800 text-amber-400 border border-zinc-800 transition active:scale-95"
                  title="Saved Presets & Workspace Views"
                  aria-label="Saved Presets"
                >
                  <Bookmark className="w-4 h-4 fill-amber-400/20" />
                </button>
              )}
              {onOpenColumnCustomizer && (
                <button
                  id="btn-columns-mobile"
                  onClick={onOpenColumnCustomizer}
                  className="w-10 h-10 flex items-center justify-center rounded-xl bg-zinc-900 hover:bg-zinc-800 text-blue-400 border border-zinc-800 transition active:scale-95"
                  title="Customize Columns"
                  aria-label="Customize Columns"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                </button>
              )}
              <button
                id="btn-pine-guide-mobile"
                onClick={onOpenPineGuide}
                className="w-10 h-10 flex items-center justify-center rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 transition active:scale-95"
                title="View Pine Script"
                aria-label="View Pine Script"
              >
                <Code className="w-4 h-4 text-amber-400" />
              </button>
              <button
                id="btn-config-mobile"
                onClick={onOpenConfig}
                className="w-10 h-10 flex items-center justify-center rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 transition active:scale-95"
                title="Indicator Settings"
                aria-label="Indicator Settings"
              >
                <Sliders className="w-4 h-4 text-emerald-400" />
              </button>
              <button
                id="btn-refresh-mobile"
                onClick={onRefresh}
                disabled={isScanning}
                className="w-10 h-10 flex items-center justify-center rounded-xl bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-zinc-950 transition disabled:opacity-50 active:scale-95 shadow-sm"
                title="Refresh"
                aria-label="Refresh screener"
              >
                <RefreshCw className={`w-4 h-4 ${isScanning ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>

          {/* Timeframe & Controls Toolbar */}
          <div className="flex flex-wrap items-center justify-between sm:justify-start gap-2 sm:gap-3">
            
            {/* Primary Market Switcher Tabs */}
            <div className="flex items-center p-1 bg-zinc-900 border border-zinc-800 rounded-xl">
              <button
                id="btn-switch-crypto"
                onClick={() => onMarketModeChange('CRYPTO')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  marketMode === 'CRYPTO'
                    ? 'bg-emerald-500 text-zinc-950 shadow-sm'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <span>⚡</span>
                <span className="hidden xs:inline">Crypto Futures</span>
              </button>
              <button
                id="btn-switch-nse"
                onClick={() => onMarketModeChange('NSE')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  marketMode === 'NSE'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <span>🇮🇳</span>
                <span>Indian Stocks (NSE)</span>
              </button>
            </div>

            {/* Timeframe Selector Pills */}
            <div className="flex items-center p-1 bg-zinc-900/90 border border-zinc-800 rounded-xl overflow-x-auto max-w-full no-scrollbar">
              <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-zinc-400 px-1.5 sm:px-2 flex items-center gap-1 shrink-0">
                <Clock className="w-3 h-3 text-zinc-400" />
                TF:
              </span>
              <div className="flex items-center gap-0.5 shrink-0">
                {TIMEFRAMES.map((tf) => {
                  const isActive = timeframe === tf.value;
                  return (
                    <button
                      key={tf.value}
                      id={`btn-timeframe-${tf.value}`}
                      onClick={() => onTimeframeChange(tf.value)}
                      className={`min-w-[32px] sm:min-w-[36px] min-h-[30px] sm:min-h-[32px] px-2 sm:px-2.5 py-1 text-xs font-medium rounded-lg transition-all flex items-center justify-center ${
                        isActive
                          ? isNSE ? 'bg-blue-500 text-white font-bold shadow-sm' : 'bg-emerald-500 text-zinc-950 font-bold shadow-sm'
                          : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60 active:bg-zinc-800'
                      }`}
                    >
                      {tf.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Layout Width Mode Toggle */}
            <div className="hidden sm:flex items-center bg-zinc-900/90 border border-zinc-800 rounded-xl p-1 text-xs">
              <button
                id="btn-view-wide"
                onClick={() => onLayoutWidthChange('wide')}
                className={`min-h-[32px] px-2.5 py-1 rounded-lg flex items-center gap-1 text-xs transition ${
                  layoutWidth === 'wide'
                    ? 'bg-zinc-800 text-emerald-400 font-semibold shadow-sm'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
                title="Expanded Wide View (1720px)"
              >
                <Monitor className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Wide</span>
              </button>
              <button
                id="btn-view-full"
                onClick={() => onLayoutWidthChange('full')}
                className={`min-h-[32px] px-2.5 py-1 rounded-lg flex items-center gap-1 text-xs transition ${
                  layoutWidth === 'full'
                    ? 'bg-zinc-800 text-emerald-400 font-semibold shadow-sm'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
                title="Full Screen Edge-to-Edge"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Full</span>
              </button>
              <button
                id="btn-view-standard"
                onClick={() => onLayoutWidthChange('standard')}
                className={`min-h-[32px] px-2.5 py-1 rounded-lg flex items-center gap-1 text-xs transition ${
                  layoutWidth === 'standard'
                    ? 'bg-zinc-800 text-emerald-400 font-semibold shadow-sm'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
                title="Standard Max Width"
              >
                <Minimize2 className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Saved Presets Button */}
            {onOpenPresets && (
              <button
                id="btn-presets-desktop"
                onClick={onOpenPresets}
                className="hidden sm:flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-xl bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 text-xs text-zinc-200 hover:text-white transition group shadow-sm"
                title="Saved Presets & Workspace Views"
              >
                <Bookmark className="w-3.5 h-3.5 text-amber-400 fill-amber-400/20 group-hover:scale-110 transition" />
                <span className="font-semibold">Presets & Save</span>
                {activePresetName && (
                  <span className="px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 text-[10px] font-mono border border-amber-500/30 truncate max-w-[90px]">
                    {activePresetName}
                  </span>
                )}
              </button>
            )}

            {/* Column Customizer Button */}
            {onOpenColumnCustomizer && (
              <button
                id="btn-columns-desktop"
                onClick={onOpenColumnCustomizer}
                className="hidden md:flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-xl bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 text-xs text-zinc-300 hover:text-white transition group shadow-sm"
                title="Customize table columns"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-blue-400 group-hover:scale-110 transition" />
                <span className="font-medium">Columns</span>
              </button>
            )}

            {/* Quick Param Badge / Config Trigger */}
            <button
              id="btn-config-desktop"
              onClick={onOpenConfig}
              className="hidden sm:flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-xl bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 text-xs text-zinc-300 transition group"
              title="Click to adjust %K, %D, Signal EMA parameters"
            >
              <Sliders className="w-3.5 h-3.5 text-zinc-400 group-hover:text-emerald-400 transition" />
              <span className="font-mono text-[11px] text-zinc-400">
                K:<span className="text-zinc-200">{config.lengthK}</span> D:<span className="text-zinc-200">{config.lengthD}</span> EMA:<span className="text-zinc-200">{config.lengthEMA}</span>
              </span>
            </button>

            {/* Auto Refresh Dropdown */}
            <div className="flex items-center min-h-[36px] bg-zinc-900/80 border border-zinc-800 rounded-xl px-2.5 py-1">
              <span className="text-[11px] text-zinc-400 mr-1.5 hidden md:inline">Auto:</span>
              <select
                id="select-auto-refresh"
                value={autoRefreshInterval}
                onChange={(e) => onAutoRefreshChange(Number(e.target.value))}
                className="bg-transparent text-xs text-zinc-200 focus:outline-none cursor-pointer pr-1"
                aria-label="Auto refresh interval"
              >
                <option value={0} className="bg-zinc-900 text-zinc-200">Off</option>
                <option value={5} className="bg-zinc-900 text-zinc-200">5s</option>
                <option value={10} className="bg-zinc-900 text-zinc-200">10s</option>
                <option value={30} className="bg-zinc-900 text-zinc-200">30s</option>
                <option value={60} className="bg-zinc-900 text-zinc-200">60s</option>
              </select>
            </div>

            {/* Pine Script Guide Button (Desktop) */}
            <button
              id="btn-pine-guide-desktop"
              onClick={onOpenPineGuide}
              className="hidden md:flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-xl bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 text-xs text-zinc-300 transition"
              title="View Pine Script & Formula details"
            >
              <Code className="w-3.5 h-3.5 text-amber-400" />
              <span>Pine Script</span>
            </button>

            {/* Manual Refresh Button (Desktop) */}
            <button
              id="btn-manual-refresh"
              onClick={onRefresh}
              disabled={isScanning}
              className={`hidden lg:flex items-center gap-1.5 min-h-[36px] px-3.5 py-1.5 rounded-xl font-semibold text-xs transition shadow-sm disabled:opacity-50 ${
                isNSE 
                  ? 'bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white'
                  : 'bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-zinc-950'
              }`}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isScanning ? 'animate-spin' : ''}`} />
              <span>{isScanning ? 'Scanning...' : 'Scan Now'}</span>
            </button>
          </div>
        </div>

        {/* Sub-bar with Live search and Quick stats */}
        <div className="mt-2.5 sm:mt-3 pt-2.5 border-t border-zinc-900 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 sm:gap-2.5">
          <div className="relative flex-1 max-w-full sm:max-w-md">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="input-search-futures"
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={isNSE ? "Search Indian stocks & F&O (e.g. RELIANCE, NIFTY, TCS, HDFC)..." : "Search crypto futures (e.g., BTC, SOL, DOGE, ETH)..."}
              className="w-full pl-9 pr-8 py-2 sm:py-1.5 bg-zinc-900/70 hover:bg-zinc-900 focus:bg-zinc-900 border border-zinc-800 focus:border-emerald-500/50 rounded-xl text-xs sm:text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none transition min-h-[38px] sm:min-h-0"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center text-xs text-zinc-400 hover:text-zinc-200"
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3 text-[11px] sm:text-xs text-zinc-400">
            <div className="flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full animate-pulse ${isNSE ? 'bg-blue-400' : 'bg-emerald-400'}`}></span>
              <span className="text-zinc-300 font-medium">{totalCount} Instruments</span>
              <span className="text-zinc-600">|</span>
              <span className="text-zinc-400">TF: <strong className={isNSE ? 'text-blue-400' : 'text-emerald-400'}>{timeframe}</strong></span>
            </div>
            {lastUpdated && (
              <span className="text-[10px] sm:text-[11px] text-zinc-500 font-mono">
                {new Date(lastUpdated).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              </span>
            )}
          </div>
        </div>

      </div>
    </header>
  );
};

