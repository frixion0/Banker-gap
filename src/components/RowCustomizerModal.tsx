import React, { useState, useMemo } from 'react';
import { 
  X, 
  ArrowUp, 
  ArrowDown, 
  ChevronsUp, 
  ChevronsDown, 
  Pin, 
  PinOff, 
  RotateCcw, 
  Star, 
  Search, 
  ArrowUpDown, 
  SlidersHorizontal,
  Check,
  Sparkles
} from 'lucide-react';

export interface RowCustomizerItem {
  symbol: string;
  name?: string;
  price?: number;
  changePct?: number;
  isBull?: boolean;
}

interface RowCustomizerModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  marketType: 'CRYPTO' | 'NSE';
  items: RowCustomizerItem[];
  customOrder: string[];
  pinnedSymbols: string[];
  favorites: string[];
  onUpdateOrder: (newOrder: string[], newPinned: string[]) => void;
  onResetOrder: () => void;
}

export const RowCustomizerModal: React.FC<RowCustomizerModalProps> = ({
  isOpen,
  onClose,
  title,
  marketType,
  items,
  customOrder,
  pinnedSymbols,
  favorites,
  onUpdateOrder,
  onResetOrder,
}) => {
  const [search, setSearch] = useState('');
  const [workingOrder, setWorkingOrder] = useState<string[]>(() => {
    // Merge existing customOrder with any newly loaded items
    const existing = customOrder.filter((s) => items.some((i) => i.symbol === s));
    const remaining = items.map((i) => i.symbol).filter((s) => !existing.includes(s));
    return [...existing, ...remaining];
  });
  const [workingPinned, setWorkingPinned] = useState<string[]>(pinnedSymbols);

  // Sync if opened
  React.useEffect(() => {
    if (isOpen) {
      const existing = customOrder.filter((s) => items.some((i) => i.symbol === s));
      const remaining = items.map((i) => i.symbol).filter((s) => !existing.includes(s));
      setWorkingOrder([...existing, ...remaining]);
      setWorkingPinned(pinnedSymbols);
      setSearch('');
    }
  }, [isOpen, customOrder, pinnedSymbols, items]);

  // Lookup map for fast data retrieval
  const itemMap = useMemo(() => {
    const map = new Map<string, RowCustomizerItem>();
    items.forEach((it) => map.set(it.symbol, it));
    return map;
  }, [items]);

  // Filtered symbols based on search
  const orderedList = useMemo(() => {
    const list = workingOrder.filter((sym) => itemMap.has(sym));
    if (!search.trim()) return list;
    const q = search.toLowerCase();
    return list.filter((sym) => {
      const it = itemMap.get(sym);
      return sym.toLowerCase().includes(q) || (it?.name && it.name.toLowerCase().includes(q));
    });
  }, [workingOrder, itemMap, search]);

  if (!isOpen) return null;

  // Move a symbol up (towards front)
  const moveUp = (symbol: string) => {
    const idx = workingOrder.indexOf(symbol);
    if (idx <= 0) return;
    const next = [...workingOrder];
    const temp = next[idx - 1];
    next[idx - 1] = next[idx];
    next[idx] = temp;
    setWorkingOrder(next);
  };

  // Move a symbol down (towards back)
  const moveDown = (symbol: string) => {
    const idx = workingOrder.indexOf(symbol);
    if (idx < 0 || idx >= workingOrder.length - 1) return;
    const next = [...workingOrder];
    const temp = next[idx + 1];
    next[idx + 1] = next[idx];
    next[idx] = temp;
    setWorkingOrder(next);
  };

  // Move a symbol directly to the very top (front)
  const moveToFront = (symbol: string) => {
    const next = [symbol, ...workingOrder.filter((s) => s !== symbol)];
    setWorkingOrder(next);
  };

  // Move a symbol directly to the very bottom (back)
  const moveToBack = (symbol: string) => {
    const next = [...workingOrder.filter((s) => s !== symbol), symbol];
    setWorkingOrder(next);
  };

  // Toggle pinned status
  const togglePin = (symbol: string) => {
    let nextPinned: string[];
    if (workingPinned.includes(symbol)) {
      nextPinned = workingPinned.filter((s) => s !== symbol);
    } else {
      nextPinned = [...workingPinned, symbol];
      // Also bring to front of order
      moveToFront(symbol);
    }
    setWorkingPinned(nextPinned);
  };

  // Bring all favorites to the front
  const moveFavoritesToFront = () => {
    const favsInList = workingOrder.filter((s) => favorites.includes(s));
    const nonFavs = workingOrder.filter((s) => !favorites.includes(s));
    setWorkingOrder([...favsInList, ...nonFavs]);
  };

  // Reverse entire order (flip front & back)
  const reverseOrder = () => {
    setWorkingOrder([...workingOrder].reverse());
  };

  const handleApply = () => {
    onUpdateOrder(workingOrder, workingPinned);
    onClose();
  };

  const handleReset = () => {
    onResetOrder();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-zinc-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-150">
      <div className="bg-zinc-900 border border-zinc-800 w-full max-w-2xl max-h-[90vh] rounded-2xl flex flex-col overflow-hidden shadow-2xl">
        
        {/* Header */}
        <div className="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-zinc-800 flex items-center justify-between bg-zinc-950 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center border shrink-0 ${
              marketType === 'NSE' 
                ? 'bg-blue-500/10 border-blue-500/20 text-blue-400' 
                : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
            }`}>
              <SlidersHorizontal className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-bold text-zinc-100 truncate">
                {title}
              </h3>
              <p className="text-xs text-zinc-400 truncate">
                Move items front and back, pin to top, or customize sequence
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-xl flex items-center justify-center hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 transition shrink-0"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Toolbar & Search */}
        <div className="p-3 sm:p-4 border-b border-zinc-800 bg-zinc-900/90 space-y-2.5 shrink-0">
          <div className="relative">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search ticker or company name to jump & move..."
              className="w-full pl-9 pr-4 py-1.5 sm:py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-xs sm:text-sm text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-emerald-500 transition"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={moveFavoritesToFront}
                className="px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-amber-300 border border-amber-500/20 flex items-center gap-1 transition"
                title="Move all Starred Favorites to the Front / Top"
              >
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>Favorites to Front</span>
              </button>
              <button
                type="button"
                onClick={reverseOrder}
                className="px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border border-zinc-700 flex items-center gap-1 transition"
                title="Reverse the current front/back list order"
              >
                <ArrowUpDown className="w-3.5 h-3.5" />
                <span>Reverse Order</span>
              </button>
            </div>

            <div className="text-[11px] font-mono text-zinc-400">
              <span>{orderedList.length} rows</span>
              {workingPinned.length > 0 && (
                <span className="ml-2 text-amber-400">({workingPinned.length} pinned)</span>
              )}
            </div>
          </div>
        </div>

        {/* Scrollable Rows List with Front/Back Actions */}
        <div className="flex-1 overflow-y-auto divide-y divide-zinc-800/60 p-2 sm:p-3 space-y-1">
          {orderedList.map((symbol, index) => {
            const it = itemMap.get(symbol);
            const isFav = favorites.includes(symbol);
            const isPinned = workingPinned.includes(symbol);
            const originalIndex = workingOrder.indexOf(symbol);

            return (
              <div
                key={symbol}
                className={`p-2 sm:p-2.5 rounded-xl border flex items-center justify-between gap-2 transition ${
                  isPinned 
                    ? 'bg-amber-500/5 border-amber-500/30' 
                    : 'bg-zinc-950/60 hover:bg-zinc-850 border-zinc-800/80'
                }`}
              >
                {/* Left: Position Number & Symbol Info */}
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-6 text-center font-mono text-[11px] font-bold text-zinc-400 shrink-0">
                    #{originalIndex + 1}
                  </div>
                  
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-xs sm:text-sm text-zinc-100 truncate">
                        {symbol}
                      </span>
                      {isFav && (
                        <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 shrink-0" />
                      )}
                      {isPinned && (
                        <span className="px-1.5 py-0.2 rounded text-[10px] font-mono font-medium bg-amber-500/20 text-amber-300 border border-amber-500/30 shrink-0">
                          Pinned
                        </span>
                      )}
                    </div>
                    {it?.name && (
                      <p className="text-[11px] text-zinc-400 truncate max-w-[180px] sm:max-w-[280px]">
                        {it.name}
                      </p>
                    )}
                  </div>
                </div>

                {/* Right: Front & Back Action Buttons */}
                <div className="flex items-center gap-1 shrink-0">
                  {/* Pin to Top Toggle */}
                  <button
                    type="button"
                    onClick={() => togglePin(symbol)}
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center border transition ${
                      isPinned 
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' 
                        : 'bg-zinc-900 hover:bg-zinc-800 text-zinc-400 border-zinc-800 hover:text-zinc-200'
                    }`}
                    title={isPinned ? 'Unpin from Top' : 'Pin to Top (Front)'}
                  >
                    {isPinned ? <PinOff className="w-3.5 h-3.5" /> : <Pin className="w-3.5 h-3.5" />}
                  </button>

                  {/* Move to Front / Top (⏫) */}
                  <button
                    type="button"
                    onClick={() => moveToFront(symbol)}
                    disabled={originalIndex === 0}
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-zinc-900 hover:bg-emerald-600/20 disabled:opacity-30 border border-zinc-800 hover:border-emerald-500/30 text-zinc-300 hover:text-emerald-400 flex items-center justify-center transition"
                    title="Jump straight to Front / Top"
                  >
                    <ChevronsUp className="w-3.5 h-3.5" />
                  </button>

                  {/* Move Up / 1 position Front (🔼) */}
                  <button
                    type="button"
                    onClick={() => moveUp(symbol)}
                    disabled={originalIndex === 0}
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-zinc-900 hover:bg-zinc-800 disabled:opacity-30 border border-zinc-800 text-zinc-300 hover:text-zinc-100 flex items-center justify-center transition"
                    title="Move 1 step Front / Up"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>

                  {/* Move Down / 1 position Back (🔽) */}
                  <button
                    type="button"
                    onClick={() => moveDown(symbol)}
                    disabled={originalIndex === workingOrder.length - 1}
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-zinc-900 hover:bg-zinc-800 disabled:opacity-30 border border-zinc-800 text-zinc-300 hover:text-zinc-100 flex items-center justify-center transition"
                    title="Move 1 step Back / Down"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>

                  {/* Move to Back / Bottom (⏬) */}
                  <button
                    type="button"
                    onClick={() => moveToBack(symbol)}
                    disabled={originalIndex === workingOrder.length - 1}
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-zinc-900 hover:bg-rose-600/20 disabled:opacity-30 border border-zinc-800 hover:border-rose-500/30 text-zinc-300 hover:text-rose-400 flex items-center justify-center transition"
                    title="Jump straight to Back / Bottom"
                  >
                    <ChevronsDown className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="px-4 sm:px-6 py-3 bg-zinc-950 border-t border-zinc-800 flex items-center justify-between shrink-0">
          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-medium transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Default Order</span>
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
              onClick={handleApply}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-bold transition shadow-sm ${
                marketType === 'NSE'
                  ? 'bg-blue-600 hover:bg-blue-500 text-white'
                  : 'bg-emerald-500 hover:bg-emerald-400 text-zinc-950'
              }`}
            >
              <Check className="w-4 h-4" />
              <span>Apply Row Order</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
