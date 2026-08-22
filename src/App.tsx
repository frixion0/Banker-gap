/**
 * Crypto Futures SMI Screener (Wickless Floating Candles)
 * Implementation of Pine Script v6 Stochastic Momentum Index with Gap Up/Down Ranking
 */

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Header } from './components/Header';
import { TopStatsBar } from './components/TopStatsBar';
import { RankFilters } from './components/RankFilters';
import { ScreenerTable } from './components/ScreenerTable';
import { SMICandleChart } from './components/SMICandleChart';
import { SMIConfigModal } from './components/SMIConfigModal';
import { PineScriptGuideModal } from './components/PineScriptGuideModal';
import { LiveTickerTape } from './components/LiveTickerTape';
import { NSEPage } from './components/NSEPage';
import { 
  Timeframe, 
  SMIConfig, 
  ScreenerItem, 
  FilterCategory, 
  SortField, 
  SortDirection, 
  LayoutWidth,
  GapFilterConfig,
  MarketMode
} from './types';
import { DEFAULT_SMI_CONFIG } from './utils/smiCalculator';
import { fetchScreenerData } from './utils/cryptoApi';

export default function App() {
  // Market mode: Crypto vs Indian NSE
  const [marketMode, setMarketMode] = useState<MarketMode>(() => {
    const saved = localStorage.getItem('smi_market_mode');
    return (saved as MarketMode) || 'CRYPTO';
  });

  // Timeframe and configuration state
  const [timeframe, setTimeframe] = useState<Timeframe>('15m');
  const [layoutWidth, setLayoutWidth] = useState<LayoutWidth>(() => {
    const saved = localStorage.getItem('screener_layout_width');
    return (saved as LayoutWidth) || 'wide';
  });
  const [config, setConfig] = useState<SMIConfig>(() => {
    const saved = localStorage.getItem('smi_config');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return DEFAULT_SMI_CONFIG;
  });

  // Data & scanning state for Crypto
  const [items, setItems] = useState<ScreenerItem[]>([]);
  const [isScanning, setIsScanning] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<number | null>(null);
  const [autoRefreshInterval, setAutoRefreshInterval] = useState<number>(10); // 10s default

  // Filtering & Sorting state for Crypto
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [minVolume, setMinVolume] = useState<number>(0);
  const [sortField, setSortField] = useState<SortField>('gapRank');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  
  // Dedicated Gap Recency and Min Gap filter config for Crypto
  const [gapFilter, setGapFilter] = useState<GapFilterConfig>({
    freshOnly: false,
    maxCandlesAgo: null,
    minGapSize: 0,
    gapDirection: 'ALL',
  });

  // Favorites watchlist
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('crypto_smi_favorites');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return ['BTCUSDT', 'SOLUSDT', 'ETHUSDT', 'XRPUSDT', 'DOGEUSDT', 'SUIUSDT'];
  });

  // Modals & Chart Drawer
  const [selectedTicker, setSelectedTicker] = useState<ScreenerItem | null>(null);
  const [isConfigOpen, setIsConfigOpen] = useState(false);
  const [isPineGuideOpen, setIsPineGuideOpen] = useState(false);

  // Save market mode
  const handleMarketModeChange = (mode: MarketMode) => {
    setMarketMode(mode);
    localStorage.setItem('smi_market_mode', mode);
  };

  // Save favorites to localStorage
  const toggleFavorite = useCallback((symbol: string) => {
    setFavorites((prev) => {
      const next = prev.includes(symbol)
        ? prev.filter((s) => s !== symbol)
        : [...prev, symbol];
      localStorage.setItem('crypto_smi_favorites', JSON.stringify(next));
      return next;
    });
  }, []);

  // Save config
  const handleSaveConfig = (newConfig: SMIConfig) => {
    setConfig(newConfig);
    localStorage.setItem('smi_config', JSON.stringify(newConfig));
  };

  // Save layout width mode
  const handleLayoutWidthChange = (mode: LayoutWidth) => {
    setLayoutWidth(mode);
    localStorage.setItem('screener_layout_width', mode);
  };

  // Main scan execution for Crypto
  const performScan = useCallback(async () => {
    if (marketMode !== 'CRYPTO') return;
    setIsScanning(true);
    try {
      const data = await fetchScreenerData(timeframe, config, 70);
      setItems(data);
      setLastUpdated(Date.now());
    } catch (err) {
      console.error('Scan error:', err);
    } finally {
      setIsScanning(false);
    }
  }, [timeframe, config, marketMode]);

  // Initial and trigger scan
  useEffect(() => {
    if (marketMode === 'CRYPTO') {
      performScan();
    }
  }, [performScan, marketMode]);

  // Auto-refresh interval
  useEffect(() => {
    if (marketMode !== 'CRYPTO' || autoRefreshInterval <= 0) return;
    const interval = setInterval(() => {
      performScan();
    }, autoRefreshInterval * 1000);
    return () => clearInterval(interval);
  }, [autoRefreshInterval, performScan, marketMode]);

  // When active category changes, update intelligent default sorting
  const handleCategorySelect = (category: FilterCategory) => {
    setActiveCategory(category);
    if (category === 'FRESH_GAP') {
      setSortField('lastGapSize');
      setSortDirection('desc');
    } else if (category === 'GAP_UP') {
      setSortField('gapRank');
      setSortDirection('desc');
    } else if (category === 'GAP_DOWN') {
      setSortField('gapRank');
      setSortDirection('asc');
    } else if (category === 'BULL_SPREAD') {
      setSortField('bodySpread');
      setSortDirection('desc');
    } else if (category === 'BEAR_SPREAD') {
      setSortField('bodySpread');
      setSortDirection('asc');
    } else if (category === 'OVERBOUGHT') {
      setSortField('currentSMI');
      setSortDirection('desc');
    } else if (category === 'OVERSOLD') {
      setSortField('currentSMI');
      setSortDirection('asc');
    }
  };

  // Toggle sort direction or change sort field
  const handleSortChange = (field: SortField) => {
    if (sortField === field) {
      setSortDirection((prev) => (prev === 'desc' ? 'asc' : 'desc'));
    } else {
      setSortField(field);
      if (field === 'symbol' || field === 'lastGapCandlesAgo') {
        setSortDirection('asc');
      } else {
        setSortDirection('desc');
      }
    }
  };

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<FilterCategory, number> = {
      ALL: items.length,
      TOP_GAINERS: 0,
      TOP_LOSERS: 0,
      LONG_BUILDUP: 0,
      SHORT_BUILDUP: 0,
      FRESH_GAP: 0,
      GAP_UP: 0,
      GAP_DOWN: 0,
      BULL_SPREAD: 0,
      BEAR_SPREAD: 0,
      CROSS_UP: 0,
      CROSS_DOWN: 0,
      OVERBOUGHT: 0,
      OVERSOLD: 0,
      FAVORITES: 0,
    };

    items.forEach((item) => {
      if (item.priceChangePercent24h > 0) counts.TOP_GAINERS++;
      if (item.priceChangePercent24h < 0) counts.TOP_LOSERS++;
      if (item.priceChangePercent24h > 0 && item.bodySpread > 0) counts.LONG_BUILDUP++;
      if (item.priceChangePercent24h < 0 && item.bodySpread < 0) counts.SHORT_BUILDUP++;
      if (item.lastGapCandlesAgo === 0 || item.isFreshGap) counts.FRESH_GAP++;
      if (item.gapType === 'GAP_UP' || item.gapRankScore > 1.0) counts.GAP_UP++;
      if (item.gapType === 'GAP_DOWN' || item.gapRankScore < -1.0) counts.GAP_DOWN++;
      if (item.isBull && item.bodySpread > 0) counts.BULL_SPREAD++;
      if (!item.isBull && item.bodySpread < 0) counts.BEAR_SPREAD++;
      if (item.isCrossUp) counts.CROSS_UP++;
      if (item.isCrossDown) counts.CROSS_DOWN++;
      if (item.isOverbought) counts.OVERBOUGHT++;
      if (item.isOversold) counts.OVERSOLD++;
      if (favorites.includes(item.symbol)) counts.FAVORITES++;
    });

    return counts;
  }, [items, favorites]);

  // Fresh Gaps Count
  const freshGapsCount = useMemo(() => {
    return items.filter((item) => item.lastGapCandlesAgo === 0 || item.isFreshGap).length;
  }, [items]);

  // Filtered and Sorted items for Crypto
  const filteredAndSortedItems = useMemo(() => {
    return items
      .filter((item) => {
        // Search query
        if (searchQuery) {
          const q = searchQuery.toUpperCase();
          const matchSym = item.symbol.includes(q) || item.baseAsset.includes(q);
          if (!matchSym) return false;
        }

        // Min Volume
        if (minVolume > 0 && item.quoteVolume24h < minVolume) {
          return false;
        }

        // Category Tab filter
        switch (activeCategory) {
          case 'TOP_GAINERS':
            if (item.priceChangePercent24h <= 0) return false;
            break;
          case 'TOP_LOSERS':
            if (item.priceChangePercent24h >= 0) return false;
            break;
          case 'LONG_BUILDUP':
            if (!(item.priceChangePercent24h > 0 && item.bodySpread > 0)) return false;
            break;
          case 'SHORT_BUILDUP':
            if (!(item.priceChangePercent24h < 0 && item.bodySpread < 0)) return false;
            break;
          case 'FRESH_GAP':
            if (!(item.lastGapCandlesAgo === 0 || item.isFreshGap)) return false;
            break;
          case 'GAP_UP':
            if (!(item.gapType === 'GAP_UP' || item.gapRankScore > 0.8)) return false;
            break;
          case 'GAP_DOWN':
            if (!(item.gapType === 'GAP_DOWN' || item.gapRankScore < -0.8)) return false;
            break;
          case 'BULL_SPREAD':
            if (!(item.isBull && item.bodySpread > 0.5)) return false;
            break;
          case 'BEAR_SPREAD':
            if (!(!item.isBull && item.bodySpread < -0.5)) return false;
            break;
          case 'CROSS_UP':
            if (!item.isCrossUp) return false;
            break;
          case 'CROSS_DOWN':
            if (!item.isCrossDown) return false;
            break;
          case 'OVERBOUGHT':
            if (!item.isOverbought) return false;
            break;
          case 'OVERSOLD':
            if (!item.isOversold) return false;
            break;
          case 'FAVORITES':
            if (!favorites.includes(item.symbol)) return false;
            break;
          case 'ALL':
          default:
            break;
        }

        // Dedicated Gap Recency & Min Gap Filter Toolbar
        if (gapFilter.freshOnly) {
          if (!(item.lastGapCandlesAgo === 0 || item.isFreshGap)) return false;
        }

        if (gapFilter.maxCandlesAgo !== null) {
          if (item.lastGapCandlesAgo === -1 || item.lastGapCandlesAgo === null || item.lastGapCandlesAgo > gapFilter.maxCandlesAgo) {
            return false;
          }
        }

        if (gapFilter.minGapSize > 0) {
          if (item.lastGapSize < gapFilter.minGapSize) {
            return false;
          }
        }

        if (gapFilter.gapDirection === 'GAP_UP') {
          if (item.lastGapType !== 'GAP_UP' && item.verticalGap <= 0) return false;
        } else if (gapFilter.gapDirection === 'GAP_DOWN') {
          if (item.lastGapType !== 'GAP_DOWN' && item.verticalGap >= 0) return false;
        }

        return true;
      })
      .sort((a, b) => {
        let valA: any = a[sortField as keyof ScreenerItem];
        let valB: any = b[sortField as keyof ScreenerItem];

        // Specific custom sort logic
        if (sortField === 'gapRank') {
          valA = a.gapRankScore;
          valB = b.gapRankScore;
        } else if (sortField === 'lastGapCandlesAgo') {
          valA = a.lastGapCandlesAgo === -1 || a.lastGapCandlesAgo === null ? 999 : a.lastGapCandlesAgo;
          valB = b.lastGapCandlesAgo === -1 || b.lastGapCandlesAgo === null ? 999 : b.lastGapCandlesAgo;
        } else if (sortField === 'lastGapSize') {
          valA = a.lastGapSize ?? 0;
          valB = b.lastGapSize ?? 0;
        }

        if (typeof valA === 'string') {
          return sortDirection === 'asc'
            ? valA.localeCompare(valB)
            : valB.localeCompare(valA);
        }

        if (valA === undefined || isNaN(valA)) valA = 0;
        if (valB === undefined || isNaN(valB)) valB = 0;

        return sortDirection === 'asc' ? valA - valB : valB - valA;
      });
  }, [items, searchQuery, minVolume, activeCategory, gapFilter, sortField, sortDirection, favorites]);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-zinc-950">
      
      {/* Sticky Header with Timeframe, Market Switcher & Scan Controls */}
      <Header
        marketMode={marketMode}
        onMarketModeChange={handleMarketModeChange}
        timeframe={timeframe}
        onTimeframeChange={setTimeframe}
        config={config}
        onOpenConfig={() => setIsConfigOpen(true)}
        onOpenPineGuide={() => setIsPineGuideOpen(true)}
        onRefresh={performScan}
        isScanning={isScanning}
        lastUpdated={lastUpdated}
        autoRefreshInterval={autoRefreshInterval}
        onAutoRefreshChange={setAutoRefreshInterval}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        totalCount={items.length}
        layoutWidth={layoutWidth}
        onLayoutWidthChange={handleLayoutWidthChange}
      />

      {/* Crypto Live Ticker Tape (Only when in Crypto mode) */}
      {marketMode === 'CRYPTO' && (
        <LiveTickerTape
          items={items}
          onSelectTicker={(item) => setSelectedTicker(item)}
        />
      )}

      {/* Main Content Area */}
      <main className={`flex-1 w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-5 transition-all duration-200 ${
        layoutWidth === 'full' 
          ? 'w-full px-3 sm:px-6' 
          : layoutWidth === 'standard' 
          ? 'max-w-7xl' 
          : 'max-w-[1720px]'
      }`}>
        
        {/* Render either the Indian Market Page or Crypto Futures Page */}
        {marketMode === 'NSE' ? (
          <NSEPage
            timeframe={timeframe}
            config={config}
            onSelectTicker={(item) => setSelectedTicker(item)}
            isConfigOpen={isConfigOpen}
            onOpenConfig={() => setIsConfigOpen(true)}
            isPineGuideOpen={isPineGuideOpen}
            onOpenPineGuide={() => setIsPineGuideOpen(true)}
          />
        ) : (
          <>
            {/* Top Summary Stats Bar */}
            <TopStatsBar
              items={items}
              onSelectTicker={(item) => setSelectedTicker(item)}
            />

            {/* Category Tabs, Search & Sorters */}
            <RankFilters
              activeCategory={activeCategory}
              onCategoryChange={handleCategorySelect}
              counts={categoryCounts}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              sortField={sortField}
              sortDirection={sortDirection}
              onSortChange={handleSortChange}
              minVolume={minVolume}
              onMinVolumeChange={setMinVolume}
              gapFilter={gapFilter}
              onGapFilterChange={setGapFilter}
              freshGapsCount={freshGapsCount}
            />

            {/* Screener Data Table */}
            <ScreenerTable
              items={filteredAndSortedItems}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              onSelectTicker={(item) => setSelectedTicker(item)}
              sortField={sortField}
              sortDirection={sortDirection}
              onSortChange={handleSortChange}
              isScanning={isScanning}
            />
          </>
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-900 bg-zinc-950/80 py-4 px-4 sm:px-6 text-center text-xs text-zinc-400 font-mono">
        <div className={`mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 ${
          layoutWidth === 'full' 
            ? 'w-full' 
            : layoutWidth === 'standard' 
            ? 'max-w-7xl' 
            : 'max-w-[1720px]'
        }`}>
          <span>
            Stochastic Momentum Index (Wickless Floating Candles) • {marketMode === 'NSE' ? 'Indian Stock Market (NSE/BSE)' : 'Crypto Futures (USDⓈ-M)'} Screener
          </span>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsPineGuideOpen(true)}
              className="text-zinc-400 hover:text-emerald-400 transition"
            >
              Pine Script Formula
            </button>
            <span>•</span>
            <button 
              onClick={() => setIsConfigOpen(true)}
              className="text-zinc-400 hover:text-emerald-400 transition"
            >
              Adjust Parameters
            </button>
          </div>
        </div>
      </footer>

      {/* Detailed Interactive Chart Modal (Shared between Crypto & NSE) */}
      {selectedTicker && (
        <SMICandleChart
          item={selectedTicker}
          config={config}
          activeTimeframe={timeframe}
          onClose={() => setSelectedTicker(null)}
          onTimeframeChange={setTimeframe}
        />
      )}

      {/* Parameter Configuration Modal */}
      <SMIConfigModal
        config={config}
        isOpen={isConfigOpen}
        onClose={() => setIsConfigOpen(false)}
        onSave={handleSaveConfig}
      />

      {/* Pine Script Guide & Source Modal */}
      <PineScriptGuideModal
        isOpen={isPineGuideOpen}
        onClose={() => setIsPineGuideOpen(false)}
      />

    </div>
  );
}
