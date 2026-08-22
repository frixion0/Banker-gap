import React, { useState, useEffect } from 'react';
import { X, RotateCcw, Check, Sliders, Sparkles, Building2, Radio } from 'lucide-react';
import { MarketMode, SMIConfig } from '../types';
import { DEFAULT_SMI_CONFIG } from '../utils/smiCalculator';

interface SMIConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeMarketMode: MarketMode;
  cryptoConfig: SMIConfig;
  nseConfig: SMIConfig;
  defaultMarketMode: MarketMode;
  onSaveConfig: (market: MarketMode, newConfig: SMIConfig) => void;
  onSetDefaultMarketMode: (mode: MarketMode) => void;
}

export const SMIConfigModal: React.FC<SMIConfigModalProps> = ({
  isOpen,
  onClose,
  activeMarketMode,
  cryptoConfig,
  nseConfig,
  defaultMarketMode,
  onSaveConfig,
  onSetDefaultMarketMode,
}) => {
  const [selectedMarketTab, setSelectedMarketTab] = useState<MarketMode>(activeMarketMode);
  const [cryptoForm, setCryptoForm] = useState<SMIConfig>({ ...cryptoConfig });
  const [nseForm, setNseForm] = useState<SMIConfig>({ ...nseConfig });
  const [startupMode, setStartupMode] = useState<MarketMode>(defaultMarketMode);

  useEffect(() => {
    if (isOpen) {
      setSelectedMarketTab(activeMarketMode);
      setCryptoForm({ ...cryptoConfig });
      setNseForm({ ...nseConfig });
      setStartupMode(defaultMarketMode);
    }
  }, [isOpen, activeMarketMode, cryptoConfig, nseConfig, defaultMarketMode]);

  if (!isOpen) return null;

  const currentForm = selectedMarketTab === 'CRYPTO' ? cryptoForm : nseForm;
  const setCurrentForm = (updated: SMIConfig) => {
    if (selectedMarketTab === 'CRYPTO') {
      setCryptoForm(updated);
    } else {
      setNseForm(updated);
    }
  };

  const handleResetCurrent = () => {
    setCurrentForm({ ...DEFAULT_SMI_CONFIG });
  };

  const handleSave = () => {
    onSaveConfig('CRYPTO', cryptoForm);
    onSaveConfig('NSE', nseForm);
    onSetDefaultMarketMode(startupMode);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-zinc-950/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-150">
      <div className="bg-zinc-900 border border-zinc-800 w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="px-5 py-3.5 border-b border-zinc-800 flex items-center justify-between bg-zinc-950 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <Sliders className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-zinc-100">Indicator & Market Settings</h3>
              <p className="text-xs text-zinc-400">Independent configurations per market mode</p>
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

        {/* Market Tab Switcher */}
        <div className="p-3 bg-zinc-950/60 border-b border-zinc-800 flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSelectedMarketTab('CRYPTO')}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 border transition ${
              selectedMarketTab === 'CRYPTO'
                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400 shadow-sm'
                : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Crypto Futures Config</span>
          </button>

          <button
            type="button"
            onClick={() => setSelectedMarketTab('NSE')}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 border transition ${
              selectedMarketTab === 'NSE'
                ? 'bg-blue-500/15 border-blue-500/40 text-blue-400 shadow-sm'
                : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>NSE F&O Stocks Config</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-5 space-y-4 overflow-y-auto flex-1">
          
          {/* Default Startup Mode Selection */}
          <div className="p-3 bg-zinc-950/70 border border-zinc-800 rounded-xl space-y-2">
            <div className="text-xs font-semibold text-zinc-200 flex items-center gap-1.5">
              <Radio className="w-3.5 h-3.5 text-zinc-400" />
              <span>Default Market on Startup:</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <label className={`flex items-center gap-2 p-2 rounded-lg border cursor-pointer transition ${
                startupMode === 'CRYPTO'
                  ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300'
                  : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200'
              }`}>
                <input
                  type="radio"
                  name="startupMarket"
                  checked={startupMode === 'CRYPTO'}
                  onChange={() => setStartupMode('CRYPTO')}
                  className="accent-emerald-500"
                />
                <span className="font-medium">Crypto Futures</span>
              </label>

              <label className={`flex items-center gap-2 p-2 rounded-lg border cursor-pointer transition ${
                startupMode === 'NSE'
                  ? 'bg-blue-500/10 border-blue-500/40 text-blue-300'
                  : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200'
              }`}>
                <input
                  type="radio"
                  name="startupMarket"
                  checked={startupMode === 'NSE'}
                  onChange={() => setStartupMode('NSE')}
                  className="accent-blue-500"
                />
                <span className="font-medium">Indian NSE F&O</span>
              </label>
            </div>
          </div>

          <div className="pt-1">
            <div className="text-xs font-bold text-zinc-300 mb-3 flex items-center justify-between">
              <span>{selectedMarketTab === 'CRYPTO' ? 'Crypto SMI Settings' : 'NSE F&O SMI Settings'}</span>
              <span className="text-[11px] font-normal text-zinc-500">Applies immediately</span>
            </div>

            {/* %K Length */}
            <div className="space-y-1.5 mb-4">
              <div className="flex justify-between items-center text-xs">
                <label className="font-medium text-zinc-200">
                  %K Length (Lookback Window)
                </label>
                <span className="font-mono text-emerald-400 font-bold">{currentForm.lengthK}</span>
              </div>
              <input
                type="range"
                min={5}
                max={100}
                value={currentForm.lengthK}
                onChange={(e) => setCurrentForm({ ...currentForm, lengthK: Number(e.target.value) })}
                className="w-full accent-emerald-500 bg-zinc-800 rounded-lg h-1.5 cursor-pointer"
              />
              <p className="text-[11px] text-zinc-400">
                Default: <strong>35</strong>. Window for high/low stochastic calculation.
              </p>
            </div>

            {/* %D Length */}
            <div className="space-y-1.5 mb-4">
              <div className="flex justify-between items-center text-xs">
                <label className="font-medium text-zinc-200">
                  %D Length (Double EMA Smoothing)
                </label>
                <span className="font-mono text-emerald-400 font-bold">{currentForm.lengthD}</span>
              </div>
              <input
                type="range"
                min={1}
                max={15}
                value={currentForm.lengthD}
                onChange={(e) => setCurrentForm({ ...currentForm, lengthD: Number(e.target.value) })}
                className="w-full accent-emerald-500 bg-zinc-800 rounded-lg h-1.5 cursor-pointer"
              />
              <p className="text-[11px] text-zinc-400">
                Default: <strong>2</strong>. Smoothing factor for raw momentum.
              </p>
            </div>

            {/* Signal EMA Length */}
            <div className="space-y-1.5 mb-4">
              <div className="flex justify-between items-center text-xs">
                <label className="font-medium text-zinc-200">
                  Signal EMA Length (Candle Open)
                </label>
                <span className="font-mono text-emerald-400 font-bold">{currentForm.lengthEMA}</span>
              </div>
              <input
                type="range"
                min={1}
                max={20}
                value={currentForm.lengthEMA}
                onChange={(e) => setCurrentForm({ ...currentForm, lengthEMA: Number(e.target.value) })}
                className="w-full accent-emerald-500 bg-zinc-800 rounded-lg h-1.5 cursor-pointer"
              />
              <p className="text-[11px] text-zinc-400">
                Default: <strong>3</strong>. Produces the floating candle open line.
              </p>
            </div>

            {/* Overbought / Oversold Thresholds */}
            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-zinc-800">
              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1">
                  Overbought (0–100)
                </label>
                <input
                  type="number"
                  min={50}
                  max={95}
                  value={currentForm.overbought}
                  onChange={(e) => setCurrentForm({ ...currentForm, overbought: Number(e.target.value) })}
                  className="w-full px-3 py-1.5 bg-zinc-950 border border-zinc-800 rounded-xl text-xs font-mono text-rose-400 focus:outline-none focus:border-rose-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1">
                  Oversold (0–100)
                </label>
                <input
                  type="number"
                  min={5}
                  max={50}
                  value={currentForm.oversold}
                  onChange={(e) => setCurrentForm({ ...currentForm, oversold: Number(e.target.value) })}
                  className="w-full px-3 py-1.5 bg-zinc-950 border border-zinc-800 rounded-xl text-xs font-mono text-emerald-400 focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

          </div>

        </div>

        {/* Footer actions */}
        <div className="px-5 py-3.5 bg-zinc-950 border-t border-zinc-800 flex items-center justify-between shrink-0">
          <button
            type="button"
            onClick={handleResetCurrent}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-medium transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset {selectedMarketTab === 'CRYPTO' ? 'Crypto' : 'NSE'}</span>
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
              <Check className="w-4 h-4" />
              <span>Save & Apply</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
