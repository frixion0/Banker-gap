import React, { useState } from 'react';
import { X, Copy, Check, Code, BookOpen, Sparkles, TrendingUp, TrendingDown } from 'lucide-react';

interface PineScriptGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PINE_SCRIPT_SOURCE = `// This Pine Script® code is subject to the terms of the Mozilla Public License 2.0 at https://mozilla.org/MPL/2.0/
// © ravishankerannem

//@version=6
indicator("Stochastic Momentum Index (Wickless Floating Candles)", "SMI Candles", timeframe = "", timeframe_gaps = true)

// Inputs
lengthK   = input.int(35, "%K Length",          minval = 1, maxval = 15000)
lengthD   = input.int(2,  "%D Length",          minval = 1, maxval = 4999)
lengthEMA = input.int(3,  "Signal EMA Length", minval = 1, maxval = 4999)

// Double EMA smoothing
emaEma(source, length) =>
    ta.ema(ta.ema(source, length), length)

// SMI calculation rescaled to a strict 0–100 range
calcSMI(src) =>
    hh = ta.highest(high, lengthK)
    ll = ta.lowest(low, lengthK)
    hlRange = hh - ll
    relativeRange = src - (hh + ll) / 2
    hlRangeEma = emaEma(hlRange, lengthD)
    smiRaw = hlRangeEma != 0 ? 200 * (emaEma(relativeRange, lengthD) / hlRangeEma) : 0.0
    
    // Normalizes [-100, +100] to [0, 100] and floors hard at 0.0
    math.max(0.0, (smiRaw + 100.0) / 2.0)

// Values
smiClose  = calcSMI(close)
smiSignal = ta.ema(smiClose, lengthEMA)

// Candle Open & Close (Fixed to SMI vs Signal EMA)
float cOpen  = smiSignal
float cClose = smiClose
float cHigh  = math.max(cOpen, cClose)
float cLow   = math.min(cOpen, cClose)

// Bar coloring
isBull = cClose >= cOpen
barCol = isBull ? #089981 : #f23645

// Plot wickless floating candles with clean vertical gaps
plotcandle(cOpen, cHigh, cLow, cClose, "SMI Floating Candles",
           color       = barCol,
           wickcolor   = na,
           bordercolor = barCol)

// Reference lines for the 0–100 scale
hline(70, "Overbought", color = color.new(#f23645, 50), linestyle = hline.style_dashed)
hline(50, "Mid Line",   color = color.new(color.gray, 60), linestyle = hline.style_dotted)
hline(30, "Oversold",   color = color.new(#089981, 50), linestyle = hline.style_dashed)
hline(0,  "Zero Base",  color = color.new(color.gray, 80), linestyle = hline.style_solid)
`;

export const PineScriptGuideModal: React.FC<PineScriptGuideModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(PINE_SCRIPT_SOURCE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-zinc-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="bg-zinc-900 border border-zinc-800 w-full max-w-3xl max-h-[90vh] rounded-2xl flex flex-col overflow-hidden shadow-2xl">
        
        {/* Header */}
        <div className="px-5 py-4 border-b border-zinc-800 flex items-center justify-between bg-zinc-950">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <Code className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-zinc-100">Pine Script® v6 Documentation</h3>
              <p className="text-xs text-zinc-400">Stochastic Momentum Index (Wickless Floating Candles)</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-5 overflow-y-auto space-y-5 text-xs text-zinc-300">
          
          {/* Key Principles Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-zinc-950/70 border border-zinc-800 rounded-xl p-3.5 space-y-1.5">
              <div className="flex items-center gap-1.5 font-bold text-emerald-400">
                <TrendingUp className="w-4 h-4" />
                <span>Wickless Floating Candles</span>
              </div>
              <p className="text-zinc-400 leading-relaxed">
                Unlike standard candlesticks, the floating candles plot between <strong>cOpen (Signal EMA)</strong> and <strong>cClose (SMI)</strong> with wicks stripped (<code>wickcolor = na</code>). This eliminates false noise and isolates pure momentum state.
              </p>
            </div>

            <div className="bg-zinc-950/70 border border-zinc-800 rounded-xl p-3.5 space-y-1.5">
              <div className="flex items-center gap-1.5 font-bold text-teal-400">
                <Sparkles className="w-4 h-4" />
                <span>Candle Gap Up & Down Ranking</span>
              </div>
              <p className="text-zinc-400 leading-relaxed">
                When a new floating candle detaches vertically above or below the prior candle (<code>cLow[0] &gt; cHigh[1]</code> or <code>cHigh[0] &lt; cLow[1]</code>), it signals violent momentum acceleration in the crypto futures order flow.
              </p>
            </div>
          </div>

          {/* Mathematical Formula Breakdown */}
          <div className="bg-zinc-950/60 border border-zinc-800 rounded-xl p-4 space-y-2">
            <h4 className="font-bold text-zinc-200 text-xs">Mathematical Formulation</h4>
            <div className="font-mono text-[11px] text-zinc-300 space-y-1 bg-zinc-900/90 p-3 rounded-lg border border-zinc-800">
              <p>1. Relative Range = Close - (Highest(High, K) + Lowest(Low, K)) / 2</p>
              <p>2. HL Range = Highest(High, K) - Lowest(Low, K)</p>
              <p>3. SMI Raw = 200 * ( EMA(EMA(Relative, D), D) / EMA(EMA(HL Range, D), D) )</p>
              <p>4. Rescaled SMI (0–100) = max(0.0, (SMI Raw + 100.0) / 2.0)</p>
              <p>5. Candle: Open = EMA(SMI, EMA_Length), Close = SMI</p>
            </div>
          </div>

          {/* Code Section */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-zinc-200">Pine Script v6 Code</span>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs transition"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy Script'}</span>
              </button>
            </div>
            <pre className="p-4 bg-zinc-950 rounded-xl border border-zinc-800 text-[11px] font-mono text-emerald-400/90 overflow-x-auto max-h-56 scrollbar-thin">
              {PINE_SCRIPT_SOURCE}
            </pre>
          </div>

        </div>

        {/* Footer */}
        <div className="px-5 py-3 bg-zinc-950 border-t border-zinc-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-medium transition"
          >
            Close Guide
          </button>
        </div>

      </div>
    </div>
  );
};
