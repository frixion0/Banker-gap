import React from 'react';
import { TrendingUp, TrendingDown, Zap, ShieldAlert, Activity, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { ScreenerItem } from '../types';

interface TopStatsBarProps {
  items: ScreenerItem[];
  onSelectTicker: (item: ScreenerItem) => void;
}

export const TopStatsBar: React.FC<TopStatsBarProps> = ({ items, onSelectTicker }) => {
  if (!items || items.length === 0) return null;

  const total = items.length;
  const bullCandles = items.filter(i => i.isBull).length;
  const bearCandles = total - bullCandles;
  const bullPercent = total > 0 ? Math.round((bullCandles / total) * 100) : 50;

  // Top Gap Up (highest positive vertical gap or candle gap)
  const topGapUp = [...items]
    .sort((a, b) => b.gapRankScore - a.gapRankScore)[0];

  // Top Gap Down (lowest negative vertical gap or candle gap)
  const topGapDown = [...items]
    .sort((a, b) => a.gapRankScore - b.gapRankScore)[0];

  // Largest Candle Spread (momentum body)
  const topSpread = [...items]
    .sort((a, b) => b.bodyAbsSize - a.bodyAbsSize)[0];

  // Overbought / Oversold counts
  const overboughtCount = items.filter(i => i.isOverbought).length;
  const oversoldCount = items.filter(i => i.isOversold).length;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
      
      {/* 1. Market Sentiment / SMI Candle Ratio */}
      <div className="bg-zinc-900/70 border border-zinc-800/90 rounded-xl p-3.5 flex flex-col justify-between">
        <div className="flex items-center justify-between text-xs text-zinc-400 mb-2">
          <span className="flex items-center gap-1.5 font-medium text-zinc-300">
            <Activity className="w-3.5 h-3.5 text-cyan-400" />
            SMI Floating Sentiment
          </span>
          <span className="font-mono text-zinc-400">{bullCandles}G / {bearCandles}R</span>
        </div>
        <div className="space-y-1.5">
          <div className="flex justify-between items-baseline">
            <span className="text-lg font-bold text-zinc-100 font-mono">{bullPercent}% <span className="text-xs font-normal text-emerald-400">Bullish</span></span>
            <span className="text-xs text-zinc-400">{100 - bullPercent}% Bearish</span>
          </div>
          <div className="w-full bg-rose-950/60 h-2 rounded-full overflow-hidden flex">
            <div 
              className="bg-emerald-500 h-full transition-all duration-500 rounded-l-full"
              style={{ width: `${bullPercent}%` }}
            />
            <div 
              className="bg-rose-500 h-full transition-all duration-500 rounded-r-full"
              style={{ width: `${100 - bullPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* 2. Top Gap Up */}
      {topGapUp && (
        <div 
          onClick={() => onSelectTicker(topGapUp)}
          className="bg-zinc-900/70 hover:bg-zinc-850 border border-emerald-900/30 hover:border-emerald-500/40 rounded-xl p-3.5 cursor-pointer transition flex flex-col justify-between group"
        >
          <div className="flex items-center justify-between text-xs text-zinc-400 mb-1">
            <span className="flex items-center gap-1.5 font-medium text-emerald-400">
              <Zap className="w-3.5 h-3.5 fill-emerald-500/20" />
              #1 Top Gap Up
            </span>
            <span className="text-[11px] font-mono text-zinc-400 group-hover:text-emerald-300 flex items-center">
              View <ArrowUpRight className="w-3 h-3 ml-0.5" />
            </span>
          </div>
          <div className="flex items-baseline justify-between">
            <div>
              <span className="font-bold text-zinc-100 text-base">{topGapUp.baseAsset}</span>
              <span className="text-xs text-zinc-400 ml-1">USDT</span>
            </div>
            <div className="text-right">
              <div className="text-sm font-bold font-mono text-emerald-400">
                +{topGapUp.gapRankScore > 0 ? topGapUp.gapRankScore.toFixed(2) : Math.abs(topGapUp.smiDelta).toFixed(2)} Gap
              </div>
              <div className="text-[11px] text-zinc-400 font-mono">
                SMI: {topGapUp.currentSMI.toFixed(1)}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. Top Gap Down */}
      {topGapDown && (
        <div 
          onClick={() => onSelectTicker(topGapDown)}
          className="bg-zinc-900/70 hover:bg-zinc-850 border border-rose-900/30 hover:border-rose-500/40 rounded-xl p-3.5 cursor-pointer transition flex flex-col justify-between group"
        >
          <div className="flex items-center justify-between text-xs text-zinc-400 mb-1">
            <span className="flex items-center gap-1.5 font-medium text-rose-400">
              <TrendingDown className="w-3.5 h-3.5" />
              #1 Top Gap Down
            </span>
            <span className="text-[11px] font-mono text-zinc-400 group-hover:text-rose-300 flex items-center">
              View <ArrowDownRight className="w-3 h-3 ml-0.5" />
            </span>
          </div>
          <div className="flex items-baseline justify-between">
            <div>
              <span className="font-bold text-zinc-100 text-base">{topGapDown.baseAsset}</span>
              <span className="text-xs text-zinc-400 ml-1">USDT</span>
            </div>
            <div className="text-right">
              <div className="text-sm font-bold font-mono text-rose-400">
                {topGapDown.gapRankScore < 0 ? topGapDown.gapRankScore.toFixed(2) : `-${topGapDown.smiDelta.toFixed(2)}`} Gap
              </div>
              <div className="text-[11px] text-zinc-400 font-mono">
                SMI: {topGapDown.currentSMI.toFixed(1)}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. Extremes (Overbought / Oversold / Max Spread) */}
      <div className="bg-zinc-900/70 border border-zinc-800/90 rounded-xl p-3.5 flex flex-col justify-between">
        <div className="flex items-center justify-between text-xs text-zinc-400 mb-1">
          <span className="flex items-center gap-1.5 font-medium text-amber-400">
            <ShieldAlert className="w-3.5 h-3.5" />
            SMI Extremes
          </span>
          <span className="text-[11px] text-zinc-400">0–100 Scale</span>
        </div>
        <div className="flex items-center justify-between pt-1">
          <div>
            <div className="text-[11px] text-zinc-400">Overbought ({'>'}70)</div>
            <div className="text-sm font-bold font-mono text-rose-400">{overboughtCount} Pairs</div>
          </div>
          <div className="h-7 w-px bg-zinc-800" />
          <div className="text-right">
            <div className="text-[11px] text-zinc-400">Oversold ({'<'}30)</div>
            <div className="text-sm font-bold font-mono text-emerald-400">{oversoldCount} Pairs</div>
          </div>
        </div>
      </div>

    </div>
  );
};
