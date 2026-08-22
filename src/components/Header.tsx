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
  Monitor
} from 'lucide-react';
import { Timeframe, SMIConfig, LayoutWidth } from '../types';
import { TIMEFRAMES } from '../utils/cryptoApi';

interface HeaderProps {
  timeframe: Timeframe;
  onTimeframeChange: (tf: Timeframe) => void;
  config: SMIConfig;
  onOpenConfig: () => void;
  onOpenPineGuide: () => void;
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
  timeframe,
  onTimeframeChange,
  config,
  onOpenConfig,
  onOpenPineGuide,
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
      ? 'w-full px-4 sm:px-6 py-3.5' 
      : layoutWidth === 'standard' 
      ? 'max-w-7xl mx-auto px-4 sm:px-6 py-3.5' 
      : 'max-w-[1720px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-3.5';

  return (
    <header className="border-b border-zinc-800 bg-zinc-950/95 backdrop-blur-md sticky top-0 z-30">
      <div className={containerClass}>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          
          {/* Brand & Indicator Title */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/10 border border-emerald-500/30 flex items-center justify-center shadow-inner">
                <Radio className="w-5 h-5 text-emerald-400 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-base sm:text-lg font-bold text-zinc-100 tracking-tight">
                    Crypto Futures SMI Screener
                  </h1>
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    Wickless Floating Candles
                  </span>
                </div>
                <p className="text-xs text-zinc-400 flex items-center gap-2">
                  <span>Pine Script® v6 Math</span>
                  <span className="text-zinc-600">•</span>
                  <span>Rank by Candle Gap Up & Down</span>
                </p>
              </div>
            </div>

            {/* Mobile quick actions */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                id="btn-pine-guide-mobile"
                onClick={onOpenPineGuide}
                className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 transition"
                title="View Pine Script"
              >
                <Code className="w-4 h-4" />
              </button>
              <button
                id="btn-config-mobile"
                onClick={onOpenConfig}
                className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 transition"
                title="Indicator Settings"
              >
                <Sliders className="w-4 h-4" />
              </button>
              <button
                id="btn-refresh-mobile"
                onClick={onRefresh}
                disabled={isScanning}
                className="p-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white transition disabled:opacity-50"
                title="Refresh"
              >
                <RefreshCw className={`w-4 h-4 ${isScanning ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>

          {/* Timeframe & Controls */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            
            {/* Timeframe Selector Pills */}
            <div className="flex items-center p-1 bg-zinc-900/90 border border-zinc-800 rounded-xl">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 px-2 flex items-center gap-1">
                <Clock className="w-3 h-3 text-zinc-400" />
                TF:
              </span>
              <div className="flex items-center gap-0.5 overflow-x-auto">
                {TIMEFRAMES.map((tf) => {
                  const isActive = timeframe === tf.value;
                  return (
                    <button
                      key={tf.value}
                      id={`btn-timeframe-${tf.value}`}
                      onClick={() => onTimeframeChange(tf.value)}
                      className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-all ${
                        isActive
                          ? 'bg-emerald-500 text-zinc-950 font-bold shadow-sm'
                          : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60'
                      }`}
                    >
                      {tf.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Layout Width Mode Toggle (Expanded / Full / Standard) */}
            <div className="hidden sm:flex items-center bg-zinc-900/90 border border-zinc-800 rounded-xl p-1 text-xs">
              <button
                id="btn-view-wide"
                onClick={() => onLayoutWidthChange('wide')}
                className={`px-2.5 py-1 rounded-lg flex items-center gap-1 text-xs transition ${
                  layoutWidth === 'wide'
                    ? 'bg-zinc-800 text-emerald-400 font-semibold shadow-sm'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
                title="Expanded Wide View (Recommended for widescreen)"
              >
                <Monitor className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Wide</span>
              </button>
              <button
                id="btn-view-full"
                onClick={() => onLayoutWidthChange('full')}
                className={`px-2.5 py-1 rounded-lg flex items-center gap-1 text-xs transition ${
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
                className={`px-2.5 py-1 rounded-lg flex items-center gap-1 text-xs transition ${
                  layoutWidth === 'standard'
                    ? 'bg-zinc-800 text-emerald-400 font-semibold shadow-sm'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
                title="Compact Standard View"
              >
                <Minimize2 className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Quick Param Badge / Config Trigger */}
            <button
              id="btn-config-desktop"
              onClick={onOpenConfig}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 text-xs text-zinc-300 transition group"
              title="Click to adjust %K, %D, Signal EMA parameters"
            >
              <Sliders className="w-3.5 h-3.5 text-zinc-400 group-hover:text-emerald-400 transition" />
              <span className="font-mono text-[11px] text-zinc-400">
                K:<span className="text-zinc-200">{config.lengthK}</span> D:<span className="text-zinc-200">{config.lengthD}</span> EMA:<span className="text-zinc-200">{config.lengthEMA}</span>
              </span>
            </button>

            {/* Auto Refresh Dropdown */}
            <div className="flex items-center bg-zinc-900/80 border border-zinc-800 rounded-xl px-2 py-1">
              <span className="text-[11px] text-zinc-400 mr-1.5 hidden md:inline">Auto:</span>
              <select
                id="select-auto-refresh"
                value={autoRefreshInterval}
                onChange={(e) => onAutoRefreshChange(Number(e.target.value))}
                className="bg-transparent text-xs text-zinc-200 focus:outline-none cursor-pointer pr-1"
              >
                <option value={0} className="bg-zinc-900 text-zinc-200">Off</option>
                <option value={5} className="bg-zinc-900 text-zinc-200">5s</option>
                <option value={10} className="bg-zinc-900 text-zinc-200">10s</option>
                <option value={30} className="bg-zinc-900 text-zinc-200">30s</option>
                <option value={60} className="bg-zinc-900 text-zinc-200">60s</option>
              </select>
            </div>

            {/* Pine Script Guide Button */}
            <button
              id="btn-pine-guide-desktop"
              onClick={onOpenPineGuide}
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 text-xs text-zinc-300 transition"
              title="View Pine Script & Formula details"
            >
              <Code className="w-3.5 h-3.5 text-amber-400" />
              <span>Pine Script</span>
            </button>

            {/* Manual Refresh Button */}
            <button
              id="btn-manual-refresh"
              onClick={onRefresh}
              disabled={isScanning}
              className="hidden lg:flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-zinc-950 font-semibold text-xs transition shadow-sm disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isScanning ? 'animate-spin' : ''}`} />
              <span>{isScanning ? 'Scanning...' : 'Scan Now'}</span>
            </button>
          </div>
        </div>

        {/* Sub-bar with Live search and Quick stats */}
        <div className="mt-3 pt-2.5 border-t border-zinc-900 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              id="input-search-futures"
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search crypto futures (e.g., BTC, SOL, DOGE, ETH)..."
              className="w-full pl-9 pr-3 py-1.5 bg-zinc-900/70 hover:bg-zinc-900 focus:bg-zinc-900 border border-zinc-800 focus:border-emerald-500/50 rounded-xl text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none transition"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-zinc-400 hover:text-zinc-200"
              >
                ✕
              </button>
            )}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3 text-xs text-zinc-400">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-zinc-300 font-medium">{totalCount} Futures</span>
              <span className="text-zinc-600">|</span>
              <span className="text-zinc-400">Timeframe: <strong className="text-emerald-400">{timeframe}</strong></span>
            </div>
            {lastUpdated && (
              <span className="text-[11px] text-zinc-400">
                Synced {new Date(lastUpdated).toLocaleTimeString()}
              </span>
            )}
          </div>
        </div>

      </div>
    </header>
  );
};
