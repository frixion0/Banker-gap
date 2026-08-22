import React, { useState } from 'react';
import { X, RotateCcw, Check, Sliders, Info } from 'lucide-react';
import { SMIConfig } from '../types';
import { DEFAULT_SMI_CONFIG } from '../utils/smiCalculator';

interface SMIConfigModalProps {
  config: SMIConfig;
  isOpen: boolean;
  onClose: () => void;
  onSave: (newConfig: SMIConfig) => void;
}

export const SMIConfigModal: React.FC<SMIConfigModalProps> = ({
  config,
  isOpen,
  onClose,
  onSave,
}) => {
  const [form, setForm] = useState<SMIConfig>({ ...config });

  if (!isOpen) return null;

  const handleReset = () => {
    setForm({ ...DEFAULT_SMI_CONFIG });
  };

  const handleSave = () => {
    onSave(form);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-zinc-950/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="bg-zinc-900 border border-zinc-800 w-full max-w-md rounded-2xl overflow-hidden shadow-2xl">
        
        {/* Header */}
        <div className="px-5 py-4 border-b border-zinc-800 flex items-center justify-between bg-zinc-950">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <Sliders className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-zinc-100">Indicator Parameters</h3>
              <p className="text-xs text-zinc-400">Stochastic Momentum Index (SMI)</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 space-y-5">
          
          {/* %K Length */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <label className="font-medium text-zinc-200">
                %K Length (Lookback Window)
              </label>
              <span className="font-mono text-emerald-400 font-bold">{form.lengthK}</span>
            </div>
            <input
              type="range"
              min={5}
              max={100}
              value={form.lengthK}
              onChange={(e) => setForm({ ...form, lengthK: Number(e.target.value) })}
              className="w-full accent-emerald-500 bg-zinc-800 rounded-lg h-1.5 cursor-pointer"
            />
            <p className="text-[11px] text-zinc-400">
              Pine Script default: <strong>35</strong>. Higher values smooth out major trend cycles.
            </p>
          </div>

          {/* %D Length */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <label className="font-medium text-zinc-200">
                %D Length (Double EMA Smoothing)
              </label>
              <span className="font-mono text-emerald-400 font-bold">{form.lengthD}</span>
            </div>
            <input
              type="range"
              min={1}
              max={15}
              value={form.lengthD}
              onChange={(e) => setForm({ ...form, lengthD: Number(e.target.value) })}
              className="w-full accent-emerald-500 bg-zinc-800 rounded-lg h-1.5 cursor-pointer"
            />
            <p className="text-[11px] text-zinc-400">
              Pine Script default: <strong>2</strong>. Applies <code>ema(ema(source, D), D)</code>.
            </p>
          </div>

          {/* Signal EMA Length */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <label className="font-medium text-zinc-200">
                Signal EMA Length (Candle Open)
              </label>
              <span className="font-mono text-emerald-400 font-bold">{form.lengthEMA}</span>
            </div>
            <input
              type="range"
              min={1}
              max={20}
              value={form.lengthEMA}
              onChange={(e) => setForm({ ...form, lengthEMA: Number(e.target.value) })}
              className="w-full accent-emerald-500 bg-zinc-800 rounded-lg h-1.5 cursor-pointer"
            />
            <p className="text-[11px] text-zinc-400">
              Pine Script default: <strong>3</strong>. Fixes candle open to <code>ta.ema(smiClose, EMA)</code>.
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
                value={form.overbought}
                onChange={(e) => setForm({ ...form, overbought: Number(e.target.value) })}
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
                value={form.oversold}
                onChange={(e) => setForm({ ...form, oversold: Number(e.target.value) })}
                className="w-full px-3 py-1.5 bg-zinc-950 border border-zinc-800 rounded-xl text-xs font-mono text-emerald-400 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

        </div>

        {/* Footer actions */}
        <div className="px-5 py-3.5 bg-zinc-950 border-t border-zinc-800 flex items-center justify-between">
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-medium transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>
          
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-3.5 py-1.5 rounded-xl hover:bg-zinc-800 text-zinc-400 text-xs font-medium transition"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition shadow-sm"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Apply & Rescan</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
