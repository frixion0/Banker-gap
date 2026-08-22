import React from 'react';
import { TrendingUp, TrendingDown, Clock, ShieldAlert, Sparkles, Activity } from 'lucide-react';
import { NSEIndexSummary, NSEMarketStatus } from '../types';
import { formatINR } from '../utils/nseApi';

interface NSEIndicesTapeProps {
  indices: NSEIndexSummary[];
  marketStatus: NSEMarketStatus | null;
  selectedSymbol: string | null;
  onSelectIndex: (symbol: string) => void;
}

export const NSEIndicesTape: React.FC<NSEIndicesTapeProps> = ({
  indices,
  marketStatus,
  selectedSymbol,
  onSelectIndex,
}) => {
  const isOpen = marketStatus?.isOpen ?? false;

  return (
    <div className="bg-zinc-900/80 border-y border-zinc-800/80 backdrop-blur px-3 sm:px-6 py-2">
      <div className="flex items-center justify-between gap-4 overflow-x-auto no-scrollbar">
        {/* Market Status Pill */}
        <div className="flex items-center gap-2 shrink-0 border-r border-zinc-800 pr-3 sm:pr-4">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-zinc-950 border border-zinc-800 shadow-inner">
            <span className={`w-2 h-2 rounded-full ${isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
            <span className={isOpen ? 'text-emerald-400' : 'text-amber-300 font-mono text-[11px]'}>
              {isOpen ? 'NSE LIVE' : (marketStatus?.marketStatus || 'MARKET CLOSED')}
            </span>
          </div>
          <div className="hidden sm:flex flex-col text-[10px] text-zinc-400 font-mono leading-tight">
            <span>{marketStatus?.timeIST || 'IST (UTC+5:30)'}</span>
            <span className="text-zinc-500 text-[9px]">{marketStatus?.nextSession || '09:15 - 15:30'}</span>
          </div>
        </div>

        {/* Live Index Tickers */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {indices.map((idx) => {
            const isUp = idx.change >= 0;
            const isSelected = selectedSymbol === idx.symbol;

            return (
              <button
                key={idx.symbol}
                onClick={() => onSelectIndex(idx.symbol)}
                className={`flex items-center gap-2 px-3 py-1 rounded-xl text-xs transition border ${
                  isSelected
                    ? 'bg-emerald-500/15 border-emerald-500 text-emerald-300 shadow-sm'
                    : 'bg-zinc-950/60 hover:bg-zinc-800/80 border-zinc-800/80 text-zinc-300'
                }`}
              >
                <span className="font-semibold text-zinc-200 tracking-tight">{idx.name}</span>
                <span className="font-mono font-medium text-zinc-100">{formatINR(idx.lastPrice)}</span>
                <span
                  className={`inline-flex items-center gap-0.5 font-mono text-[11px] font-semibold ${
                    isUp ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {isUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {isUp ? `+${idx.pChange.toFixed(2)}%` : `${idx.pChange.toFixed(2)}%`}
                </span>
              </button>
            );
          })}
        </div>

        {/* F&O Note badge */}
        <div className="hidden xl:flex items-center gap-1 text-[11px] text-zinc-400 shrink-0 font-sans ml-auto">
          <Activity className="w-3.5 h-3.5 text-emerald-400" />
          <span>NSE/BSE Equities & Derivatives (F&O) • Real-Time SMI Scanner</span>
        </div>
      </div>
    </div>
  );
};
