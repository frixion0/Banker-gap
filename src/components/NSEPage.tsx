import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { 
  Timeframe, 
  SMIConfig, 
  NSEItem, 
  FilterCategory, 
  SortField, 
  SortDirection, 
  GapFilterConfig, 
  NSESector,
  NSEIndexSummary,
  NSEMarketStatus,
  TableColumn
} from '../types';
import { fetchNSEScreenerData, getInstantNSESnapshot } from '../utils/nseApi';
import { NSEIndicesTape } from './NSEIndicesTape';
import { NSESectorPills } from './NSESectorPills';
import { NSEScreenerTable } from './NSEScreenerTable';
import { RankFilters } from './RankFilters';
import { TopStatsBar } from './TopStatsBar';
import { RowCustomizerModal } from './RowCustomizerModal';
import { RefreshCw, Search, ShieldCheck, Flame, Zap, Clock, ArrowUpRight, ArrowDownRight, Filter } from 'lucide-react';
import { DEFAULT_NSE_COLUMNS } from '../utils/columnsConfig';

interface NSEPageProps {
  timeframe: Timeframe;
  config: SMIConfig;
  columns?: TableColumn[];
  onOpenColumnCustomizer: () => void;
  onSelectTicker: (item: any) => void;
  isConfigOpen: boolean;
  onOpenConfig: () => void;
  isPineGuideOpen: boolean;
  onOpenPineGuide: () => void;
}

export const NSEPage: React.FC<NSEPageProps> = ({
  timeframe,
  config,
  columns = DEFAULT_NSE_COLUMNS,
  onOpenColumnCustomizer,
  onSelectTicker,
}) => {
  // Instant snapshot for 0ms cold-start
  const initialData = useMemo(() => getInstantNSESnapshot(), []);

  // Sector and data state
  const [activeSector, setActiveSector] = useState<NSESector>('ALL');
  const [items, setItems] = useState<NSEItem[]>(() => initialData.items);
  const [indices, setIndices] = useState<NSEIndexSummary[]>(() => initialData.indices || []);
  const [marketStatus, setMarketStatus] = useState<NSEMarketStatus | null>(() => initialData.marketStatus || null);
  const [isScanning, setIsScanning] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<number | null>(() => initialData.lastUpdated || Date.now());
  const [autoRefreshInterval, setAutoRefreshInterval] = useState<number>(10);

  // Strategy Filtering & Sorting state
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState<SortField>('gapRank');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

  // Dedicated Gap Recency & Magnitude filters
  const [gapFilter, setGapFilter] = useState<GapFilterConfig>({
    freshOnly: false,
    maxCandlesAgo: null,
    minGapSize: 0,
    gapDirection: 'ALL',
  });

  // Watchlist favorites for Indian Stocks
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('nse_smi_favorites');
    if (saved) {
      try { 
        const parsed = JSON.parse(saved);
        return parsed.filter((s: string) => s !== 'NIFTY 50' && s !== 'BANKNIFTY' && s !== 'FINNIFTY');
      } catch (e) {}
    }
    return ['RELIANCE', 'HDFCBANK', 'ICICIBANK', 'VEDL', 'HINDZINC', 'TCS', 'TATAMOTORS', 'INFY', 'SBIN', 'BHARTIARTL'];
  });

  // Custom row order and pinned symbols for Indian Stocks
  const [customOrder, setCustomOrder] = useState<string[]>(() => {
    const saved = localStorage.getItem('nse_custom_row_order');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [];
  });

  const [pinnedSymbols, setPinnedSymbols] = useState<string[]>(() => {
    const saved = localStorage.getItem('nse_pinned_rows');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [];
  });

  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);

  const toggleFavorite = useCallback((symbol: string) => {
    setFavorites((prev) => {
      const next = prev.includes(symbol)
        ? prev.filter((s) => s !== symbol)
        : [...prev, symbol];
      localStorage.setItem('nse_smi_favorites', JSON.stringify(next));
      return next;
    });
  }, []);

  // Save pinned symbols
  const togglePin = useCallback((symbol: string) => {
    setPinnedSymbols((prev) => {
      const next = prev.includes(symbol)
        ? prev.filter((s) => s !== symbol)
        : [...prev, symbol];
      localStorage.setItem('nse_pinned_rows', JSON.stringify(next));
      return next;
    });
  }, []);

  // Row reordering functions
  const handleMoveUp = useCallback((symbol: string) => {
    setCustomOrder((prev) => {
      const currentList = prev.length > 0 ? [...prev] : items.map((i) => i.symbol);
      const idx = currentList.indexOf(symbol);
      if (idx <= 0) return currentList;
      const next = [...currentList];
      const temp = next[idx - 1];
      next[idx - 1] = next[idx];
      next[idx] = temp;
      localStorage.setItem('nse_custom_row_order', JSON.stringify(next));
      return next;
    });
  }, [items]);

  const handleMoveDown = useCallback((symbol: string) => {
    setCustomOrder((prev) => {
      const currentList = prev.length > 0 ? [...prev] : items.map((i) => i.symbol);
      const idx = currentList.indexOf(symbol);
      if (idx < 0 || idx >= currentList.length - 1) return currentList;
      const next = [...currentList];
      const temp = next[idx + 1];
      next[idx + 1] = next[idx];
      next[idx] = temp;
      localStorage.setItem('nse_custom_row_order', JSON.stringify(next));
      return next;
    });
  }, [items]);

  const handleMoveToFront = useCallback((symbol: string) => {
    setCustomOrder((prev) => {
      const currentList = prev.length > 0 ? [...prev] : items.map((i) => i.symbol);
      const next = [symbol, ...currentList.filter((s) => s !== symbol)];
      localStorage.setItem('nse_custom_row_order', JSON.stringify(next));
      return next;
    });
  }, [items]);

  const handleMoveToBack = useCallback((symbol: string) => {
    setCustomOrder((prev) => {
      const currentList = prev.length > 0 ? [...prev] : items.map((i) => i.symbol);
      const next = [...currentList.filter((s) => s !== symbol), symbol];
      localStorage.setItem('nse_custom_row_order', JSON.stringify(next));
      return next;
    });
  }, [items]);

  const handleUpdateCustomOrder = useCallback((newOrder: string[], newPinned: string[]) => {
    setCustomOrder(newOrder);
    setPinnedSymbols(newPinned);
    localStorage.setItem('nse_custom_row_order', JSON.stringify(newOrder));
    localStorage.setItem('nse_pinned_rows', JSON.stringify(newPinned));
  }, []);

  const handleResetRowOrder = useCallback(() => {
    setCustomOrder([]);
    setPinnedSymbols([]);
    localStorage.removeItem('nse_custom_row_order');
    localStorage.removeItem('nse_pinned_rows');
  }, []);

  // Fetch NSE Screener Data in background with SWR
  const loadData = useCallback(async (showLoadingIndicator: boolean = false) => {
    if (showLoadingIndicator) setIsScanning(true);
    try {
      const data = await fetchNSEScreenerData(timeframe, config, 'ALL');
      if (data && Array.isArray(data.items) && data.items.length > 0) {
        setItems(data.items);
      }
      if (data.indices && data.indices.length > 0) setIndices(data.indices);
      if (data.marketStatus) setMarketStatus(data.marketStatus);
      setLastUpdated(Date.now());
    } catch (err) {
      console.error('Failed to load NSE screener data:', err);
    } finally {
      setIsScanning(false);
    }
  }, [timeframe, config]);

  // Initial and reactive load on timeframe / config changes
  useEffect(() => {
    loadData(items.length === 0);
  }, [loadData]);

  // Auto-refresh interval (background silent refresh)
  useEffect(() => {
    if (autoRefreshInterval <= 0) return;
    const timer = setInterval(() => {
      loadData(false);
    }, autoRefreshInterval * 1000);
    return () => clearInterval(timer);
  }, [autoRefreshInterval, loadData]);

  // Sector counts
  const sectorCounts = useMemo(() => {
    const counts: Record<NSESector, number> = {
      ALL: items.length,
      NIFTY50: 0,
      BANKNIFTY: 0,
      FINANCIAL: 0,
      IT: 0,
      AUTO: 0,
      METALS: 0,
      ENERGY: 0,
      PHARMA: 0,
      FMCG: 0,
      INFRA: 0,
    };

    items.forEach((item) => {
      const sec = (item.sector || '').toLowerCase();
      if (item.segment === 'NIFTY50' || item.symbol === 'NIFTY 50') counts.NIFTY50++;
      if (item.segment === 'BANKNIFTY' || sec.includes('bank')) counts.BANKNIFTY++;
      if (sec.includes('finan') || sec.includes('bank')) counts.FINANCIAL++;
      if (sec.includes('it') || sec.includes('tech')) counts.IT++;
      if (sec.includes('auto')) counts.AUTO++;
      if (sec.includes('metal') || sec.includes('mining') || item.symbol === 'VEDL' || item.symbol === 'HINDZINC') counts.METALS++;
      if (sec.includes('energy') || sec.includes('oil') || sec.includes('gas') || sec.includes('power')) counts.ENERGY++;
      if (sec.includes('pharma') || sec.includes('health')) counts.PHARMA++;
      if (sec.includes('fmcg') || sec.includes('consumer') || sec.includes('retail')) counts.FMCG++;
      if (sec.includes('infra') || sec.includes('capital') || sec.includes('realty') || sec.includes('defence') || sec.includes('cement') || sec.includes('telecom')) counts.INFRA++;
    });

    return counts;
  }, [items]);

  // Strategy Filter Categories Counts
  const counts = useMemo(() => {
    return {
      ALL: items.length,
      TOP_GAINERS: items.filter((i) => (i.priceChangePercent24h ?? i.spotTodayChangePct ?? 0) > 0).length,
      TOP_LOSERS: items.filter((i) => (i.priceChangePercent24h ?? i.spotTodayChangePct ?? 0) < 0).length,
      LONG_BUILDUP: items.filter((i) => i.buildup === 'Long Buildup' || ((i.priceChangePercent24h ?? 0) > 0 && (i.oiChangePct ?? 0) > 0)).length,
      SHORT_BUILDUP: items.filter((i) => i.buildup === 'Short Buildup' || ((i.priceChangePercent24h ?? 0) < 0 && (i.oiChangePct ?? 0) > 0)).length,
      FRESH_GAP: items.filter(i => i.isFreshGap).length,
      GAP_UP: items.filter((i) => i.gapType === 'GAP_UP' || i.verticalGap > 0).length,
      GAP_DOWN: items.filter((i) => i.gapType === 'GAP_DOWN' || i.verticalGap < 0).length,
      BULL_SPREAD: items.filter((i) => i.bodySpread > 0).length,
      BEAR_SPREAD: items.filter((i) => i.bodySpread < 0).length,
      CROSS_UP: items.filter((i) => i.isCrossUp).length,
      CROSS_DOWN: items.filter((i) => i.isCrossDown).length,
      OVERBOUGHT: items.filter((i) => i.isOverbought).length,
      OVERSOLD: items.filter((i) => i.isOversold).length,
      FAVORITES: items.filter((i) => favorites.includes(i.symbol)).length,
    };
  }, [items, favorites]);

  // Filtered & Sorted Items with Pinning & Custom Order support
  const filteredItems = useMemo(() => {
    let result = [...items];

    // Sector Filter
    if (activeSector !== 'ALL') {
      if (activeSector === 'NIFTY50') {
        result = result.filter((i) => i.segment === 'NIFTY50');
      } else if (activeSector === 'BANKNIFTY') {
        result = result.filter((i) => i.segment === 'BANKNIFTY' || (i.sector || '').toLowerCase().includes('bank'));
      } else if (activeSector === 'FINANCIAL') {
        result = result.filter((i) => (i.sector || '').toLowerCase().includes('finan') || (i.sector || '').toLowerCase().includes('bank'));
      } else if (activeSector === 'IT') {
        result = result.filter((i) => (i.sector || '').toLowerCase().includes('it') || (i.sector || '').toLowerCase().includes('tech'));
      } else if (activeSector === 'AUTO') {
        result = result.filter((i) => (i.sector || '').toLowerCase().includes('auto'));
      } else if (activeSector === 'METALS') {
        result = result.filter((i) => (i.sector || '').toLowerCase().includes('metal') || (i.sector || '').toLowerCase().includes('mining') || i.symbol === 'VEDL' || i.symbol === 'HINDZINC');
      } else if (activeSector === 'ENERGY') {
        result = result.filter((i) => (i.sector || '').toLowerCase().includes('energy') || (i.sector || '').toLowerCase().includes('oil') || (i.sector || '').toLowerCase().includes('gas') || (i.sector || '').toLowerCase().includes('power'));
      } else if (activeSector === 'PHARMA') {
        result = result.filter((i) => (i.sector || '').toLowerCase().includes('pharma') || (i.sector || '').toLowerCase().includes('health'));
      } else if (activeSector === 'FMCG') {
        result = result.filter((i) => (i.sector || '').toLowerCase().includes('fmcg') || (i.sector || '').toLowerCase().includes('consumer') || (i.sector || '').toLowerCase().includes('retail'));
      } else if (activeSector === 'INFRA') {
        result = result.filter((i) => (i.sector || '').toLowerCase().includes('infra') || (i.sector || '').toLowerCase().includes('capital') || (i.sector || '').toLowerCase().includes('realty') || (i.sector || '').toLowerCase().includes('defence') || (i.sector || '').toLowerCase().includes('cement') || (i.sector || '').toLowerCase().includes('telecom'));
      }
    }

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (i) =>
          i.symbol.toLowerCase().includes(q) ||
          i.companyName.toLowerCase().includes(q) ||
          i.sector.toLowerCase().includes(q)
      );
    }

    // Category filter
    switch (activeCategory) {
      case 'TOP_GAINERS':
        result = result.filter((i) => (i.priceChangePercent24h ?? i.spotTodayChangePct ?? 0) > 0);
        break;
      case 'TOP_LOSERS':
        result = result.filter((i) => (i.priceChangePercent24h ?? i.spotTodayChangePct ?? 0) < 0);
        break;
      case 'LONG_BUILDUP':
        result = result.filter((i) => i.buildup === 'Long Buildup' || ((i.priceChangePercent24h ?? 0) > 0 && (i.oiChangePct ?? 0) > 0));
        break;
      case 'SHORT_BUILDUP':
        result = result.filter((i) => i.buildup === 'Short Buildup' || ((i.priceChangePercent24h ?? 0) < 0 && (i.oiChangePct ?? 0) > 0));
        break;
      case 'FRESH_GAP':
        result = result.filter((i) => i.isFreshGap);
        break;
      case 'GAP_UP':
        result = result.filter((i) => i.gapType === 'GAP_UP' || i.verticalGap > 0);
        break;
      case 'GAP_DOWN':
        result = result.filter((i) => i.gapType === 'GAP_DOWN' || i.verticalGap < 0);
        break;
      case 'BULL_SPREAD':
        result = result.filter((i) => i.bodySpread > 0);
        break;
      case 'BEAR_SPREAD':
        result = result.filter((i) => i.bodySpread < 0);
        break;
      case 'CROSS_UP':
        result = result.filter((i) => i.isCrossUp);
        break;
      case 'CROSS_DOWN':
        result = result.filter((i) => i.isCrossDown);
        break;
      case 'OVERBOUGHT':
        result = result.filter((i) => i.isOverbought);
        break;
      case 'OVERSOLD':
        result = result.filter((i) => i.isOversold);
        break;
      case 'FAVORITES':
        result = result.filter((i) => favorites.includes(i.symbol));
        break;
      default:
        break;
    }

    // Dedicated Gap Recency & Magnitude Filtering
    if (gapFilter.freshOnly) {
      result = result.filter((i) => i.isFreshGap);
    }

    if (gapFilter.maxCandlesAgo !== null) {
      result = result.filter(
        (i) => i.lastGapCandlesAgo >= 0 && i.lastGapCandlesAgo <= (gapFilter.maxCandlesAgo as number)
      );
    }

    if (gapFilter.minGapSize > 0) {
      result = result.filter((i) => {
        const gapMagnitude = i.lastGapSize > 0 ? i.lastGapSize : Math.abs(i.verticalGap);
        return gapMagnitude >= gapFilter.minGapSize;
      });
    }

    if (gapFilter.gapDirection === 'GAP_UP') {
      result = result.filter((i) => i.gapType === 'GAP_UP' || i.verticalGap > 0 || i.lastGapType === 'GAP_UP');
    } else if (gapFilter.gapDirection === 'GAP_DOWN') {
      result = result.filter((i) => i.gapType === 'GAP_DOWN' || i.verticalGap < 0 || i.lastGapType === 'GAP_DOWN');
    }

    // Standard sorting
    result.sort((a, b) => {
      let valA: number = 0;
      let valB: number = 0;

      switch (sortField) {
        case 'gapRank':
          valA = a.gapRankScore;
          valB = b.gapRankScore;
          break;
        case 'lastGapCandlesAgo':
          valA = a.lastGapCandlesAgo === -1 ? 999 : a.lastGapCandlesAgo;
          valB = b.lastGapCandlesAgo === -1 ? 999 : b.lastGapCandlesAgo;
          break;
        case 'lastGapSize':
          valA = a.lastGapSize;
          valB = b.lastGapSize;
          break;
        case 'verticalGap':
          valA = a.verticalGap;
          valB = b.verticalGap;
          break;
        case 'candleGap':
          valA = a.candleGap;
          valB = b.candleGap;
          break;
        case 'bodySpread':
          valA = a.bodySpread;
          valB = b.bodySpread;
          break;
        case 'currentSMI':
          valA = a.currentSMI;
          valB = b.currentSMI;
          break;
        case 'smiDelta':
          valA = a.smiDelta;
          valB = b.smiDelta;
          break;
        case 'priceChangePercent24h':
          valA = a.priceChangePercent24h;
          valB = b.priceChangePercent24h;
          break;
        case 'quoteVolume24h':
          valA = a.turnoverCr;
          valB = b.turnoverCr;
          break;
        case 'lastPrice':
          valA = a.lastPrice;
          valB = b.lastPrice;
          break;
        case 'symbol':
          return sortDirection === 'asc'
            ? a.symbol.localeCompare(b.symbol)
            : b.symbol.localeCompare(a.symbol);
        default:
          valA = a.gapRankScore;
          valB = b.gapRankScore;
      }

      if (sortDirection === 'asc') {
        return valA - valB;
      } else {
        return valB - valA;
      }
    });

    // If custom order is active, re-order according to custom sequence
    if (customOrder.length > 0) {
      const orderMap = new Map<string, number>();
      customOrder.forEach((sym, idx) => orderMap.set(sym, idx));
      result.sort((a, b) => {
        const idxA = orderMap.has(a.symbol) ? orderMap.get(a.symbol)! : 9999;
        const idxB = orderMap.has(b.symbol) ? orderMap.get(b.symbol)! : 9999;
        return idxA - idxB;
      });
    }

    // Always elevate pinned symbols to the very top
    if (pinnedSymbols.length > 0) {
      const pinnedSet = new Set(pinnedSymbols);
      const pinnedItems = result.filter((i) => pinnedSet.has(i.symbol));
      const unpinnedItems = result.filter((i) => !pinnedSet.has(i.symbol));
      
      // Keep pinned items in their explicit pinned order
      pinnedItems.sort((a, b) => pinnedSymbols.indexOf(a.symbol) - pinnedSymbols.indexOf(b.symbol));
      return [...pinnedItems, ...unpinnedItems];
    }

    return result;
  }, [items, activeSector, searchQuery, activeCategory, gapFilter, sortField, sortDirection, favorites, customOrder, pinnedSymbols]);

  // Items formatted for row customizer modal
  const customizerItems = useMemo(() => {
    return items.map((i) => ({
      symbol: i.symbol,
      name: `${i.companyName} (${i.sector})`,
      price: i.lastPrice,
      changePct: i.priceChangePercent24h,
      isBull: i.isBull,
    }));
  }, [items]);

  return (
    <div className="space-y-4">
      
      {/* Real-time Indices Tape */}
      <NSEIndicesTape indices={indices} marketStatus={marketStatus} />

      {/* Sector Category Pills */}
      <NSESectorPills
        activeSector={activeSector}
        onSectorChange={setActiveSector}
        sectorCounts={sectorCounts}
      />

      {/* Top Stats Bar */}
      <TopStatsBar
        items={items}
        onSelectTicker={onSelectTicker}
      />

      {/* Pine Script Signal Filters */}
      <RankFilters
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        counts={counts}
        sortField={sortField}
        sortDirection={sortDirection}
        onSortChange={setSortField}
        gapFilter={gapFilter}
        onGapFilterChange={setGapFilter}
        freshGapsCount={counts.FRESH_GAP}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* NSE Screener Table with Customizable Columns and Front/Back Row Movement */}
      <NSEScreenerTable
        items={filteredItems}
        favorites={favorites}
        pinnedSymbols={pinnedSymbols}
        columns={columns}
        onToggleFavorite={toggleFavorite}
        onTogglePin={togglePin}
        onMoveUp={handleMoveUp}
        onMoveDown={handleMoveDown}
        onMoveToFront={handleMoveToFront}
        onMoveToBack={handleMoveToBack}
        onOpenCustomizer={() => setIsCustomizerOpen(true)}
        onOpenColumnCustomizer={onOpenColumnCustomizer}
        onSelectTicker={onSelectTicker}
        sortField={sortField}
        sortDirection={sortDirection}
        onSortChange={(field) => {
          if (sortField === field) {
            setSortDirection((prev) => (prev === 'desc' ? 'asc' : 'desc'));
          } else {
            setSortField(field);
            setSortDirection(field === 'symbol' || field === 'lastGapCandlesAgo' ? 'asc' : 'desc');
          }
          // If sorting by header, clear manual custom order override so the column sort takes effect
          if (customOrder.length > 0) {
            setCustomOrder([]);
            localStorage.removeItem('nse_custom_row_order');
          }
        }}
        isScanning={isScanning}
      />

      {/* Row Customizer Modal */}
      <RowCustomizerModal
        isOpen={isCustomizerOpen}
        onClose={() => setIsCustomizerOpen(false)}
        title="Customize NSE / BSE Row Order"
        marketType="NSE"
        items={customizerItems}
        customOrder={customOrder}
        pinnedSymbols={pinnedSymbols}
        favorites={favorites}
        onUpdateOrder={handleUpdateCustomOrder}
        onResetOrder={handleResetRowOrder}
      />

    </div>
  );
};
