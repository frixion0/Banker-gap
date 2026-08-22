import React from 'react';
import { ArrowUpRight, ArrowDownRight, Zap } from 'lucide-react';
import { ScreenerItem } from '../types';

interface LiveTickerTapeProps {
  items: ScreenerItem[];
  onSelectTicker: (item: ScreenerItem) => void;
}

export const LiveTickerTape: React.FC<LiveTickerTapeProps> = ({ items, onSelectTicker }) => {
  if (!items || items.length === 0) return null;

  // Filter top movers by gap rank score
  const topMovers = [...items]
    .sort((a, b) => Math.abs(b.gapRankScore) - Math.abs(a.gapRankScore))
    .slice(0, 10);

  return (
    <div className="bg-zinc-950 border-b border-zinc-800/80 py-1.5 px-4 overflow-hidden select-none">
      <div className="max-w-7xl mx-auto flex items-center gap-3">
        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-400 shrink-0">
          <Zap className="w-3 h-3 fill-emerald-400/30" />
          <span>Gap Movers:</span>
        </div>
        
        <div className="flex items-center gap-4 overflow-x-auto no-scrollbar scrollbar-none py-0.5">
          {topMovers.map((item) => {
            const isGapUp = item.gapType === 'GAP_UP' || item.gapRankScore > 0;
            return (
              <button
                key={item.symbol}
                onClick={() => onSelectTicker(item)}
                className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-800 text-xs transition group shrink-0"
              >
                <span className="font-bold text-zinc-200 group-hover:text-emerald-400">
                  {item.baseAsset}
                </span>
                <span className={`flex items-center text-[11px] font-mono font-semibold ${
                  isGapUp ? 'text-emerald-400' : 'text-rose-400'
                }`}>
                  {isGapUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                  {isGapUp ? '+' : ''}{item.gapRankScore.toFixed(1)} Gap
                </span>
                <span className="text-[10px] text-zinc-400 font-mono">
                  SMI {item.currentSMI.toFixed(0)}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
