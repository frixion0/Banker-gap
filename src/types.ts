export type Timeframe = '1m' | '3m' | '5m' | '15m' | '30m' | '1h' | '2h' | '4h' | '8h' | '1d';

export interface SMIConfig {
  lengthK: number;       // %K Length (default 35)
  lengthD: number;       // %D Length (default 2)
  lengthEMA: number;     // Signal EMA Length (default 3)
  overbought: number;    // Reference line (default 70)
  midLine: number;       // Mid line (default 50)
  oversold: number;      // Reference line (default 30)
}

export interface Kline {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface SMICandle {
  time: number;
  smiRaw: number;
  smiClose: number;     // Rescaled 0-100 (cClose)
  smiSignal: number;    // EMA(smiClose, lengthEMA) (cOpen)
  cOpen: number;        // smiSignal
  cClose: number;       // smiClose
  cHigh: number;        // max(cOpen, cClose)
  cLow: number;         // min(cOpen, cClose)
  isBull: boolean;      // cClose >= cOpen
  bodySpread: number;   // cClose - cOpen (signed body size)
  gapFromPrev: number;  // cOpen[0] - cClose[1]
  verticalGap: number;  // if gap up: cLow[0] - cHigh[1], if gap down: cHigh[0] - cLow[1]
  gapType: 'GAP_UP' | 'GAP_DOWN' | 'OVERLAP' | 'NONE';
  trueGapSize: number;  // Magnitude of vertical detachment between candles
}

export interface CryptoFutureTicker {
  symbol: string;
  baseAsset: string;
  quoteAsset: string;
  lastPrice: number;
  priceChangePercent24h: number;
  highPrice24h: number;
  lowPrice24h: number;
  volume24h: number;        // Base volume
  quoteVolume24h: number;   // 24h USDT volume
  fundingRate?: number;
  openInterest?: number;
}

export interface ScreenerItem extends CryptoFutureTicker {
  // Current SMI metrics
  currentSMI: number;        // Latest smiClose
  prevSMI: number;           // Previous smiClose
  currentSignal: number;     // Latest smiSignal (cOpen)
  prevSignal: number;        // Previous smiSignal
  
  // Current Floating Candle
  cOpen: number;
  cClose: number;
  cHigh: number;
  cLow: number;
  isBull: boolean;
  
  // Previous Floating Candle
  prevCOpen: number;
  prevCClose: number;
  prevCHigh: number;
  prevCLow: number;
  prevIsBull: boolean;
  
  // Difference & Gap between candles
  smiDelta: number;          // cClose[0] - cClose[1] (change in SMI level)
  candleGap: number;         // cOpen[0] - cClose[1] (open jump relative to last close)
  verticalGap: number;       // True vertical gap between floating bodies (positive = gap up, negative = gap down)
  gapType: 'GAP_UP' | 'GAP_DOWN' | 'OVERLAP' | 'NONE';
  gapRankScore: number;      // Ranking metric for gap significance
  
  // Body Momentum
  bodySpread: number;        // cClose - cOpen
  bodyAbsSize: number;       // |cClose - cOpen|
  
  // Technical status
  isOverbought: boolean;     // > 70
  isOversold: boolean;       // < 30
  isCrossUp: boolean;        // Bullish crossover (just crossed above signal)
  isCrossDown: boolean;      // Bearish crossunder (just crossed below signal)
  consecutiveCandles: number;// Streak count of green/red candles
  
  // Gap Recency & Magnitude Details
  lastGapCandlesAgo: number;  // 0 = active/current candle, 1 = 1 candle ago, etc. -1 if no gap
  lastGapType: 'GAP_UP' | 'GAP_DOWN' | 'OVERLAP' | 'NONE';
  lastGapSize: number;        // Magnitude of the most recent vertical gap
  isFreshGap: boolean;        // True if gap occurred on the latest active candle (0 candles ago)
  recentGapsCount: number;    // Count of gaps in lookback window
  
  // Sparkline data for mini visual chart
  sparkline: SMICandle[];
  priceSparkline: number[];
  
  lastUpdated: number;
}

export interface GapFilterConfig {
  freshOnly: boolean;           // Show only fresh gaps (0 candles ago)
  maxCandlesAgo: number | null; // Maximum candles ago a gap occurred (e.g. 0, 1, 2, 3, 5, 10, or custom X; null = any)
  minGapSize: number;           // Minimum gap magnitude in SMI points (optional, 0 = no min)
  gapDirection: 'ALL' | 'GAP_UP' | 'GAP_DOWN'; // Direction constraint
}

export type FilterCategory =
  | 'ALL'
  | 'TOP_GAINERS'
  | 'TOP_LOSERS'
  | 'LONG_BUILDUP'
  | 'SHORT_BUILDUP'
  | 'FRESH_GAP'
  | 'GAP_UP'
  | 'GAP_DOWN'
  | 'BULL_SPREAD'
  | 'BEAR_SPREAD'
  | 'CROSS_UP'
  | 'CROSS_DOWN'
  | 'OVERBOUGHT'
  | 'OVERSOLD'
  | 'FAVORITES';

export type SortField =
  | 'gapRank'
  | 'lastGapCandlesAgo'
  | 'lastGapSize'
  | 'verticalGap'
  | 'candleGap'
  | 'bodySpread'
  | 'currentSMI'
  | 'smiDelta'
  | 'priceChangePercent24h'
  | 'quoteVolume24h'
  | 'lastPrice'
  | 'symbol'
  | 'oiChangePct'
  | 'basis'
  | 'turnoverCr'
  | 'openInterest';

export type SortDirection = 'asc' | 'desc';

export type LayoutWidth = 'wide' | 'full' | 'standard';

export type MarketMode = 'CRYPTO' | 'NSE';

// Column Management Types
export type CryptoColumnId =
  | 'symbol'
  | 'price'
  | 'sparkline'
  | 'currentSMI'
  | 'gapRank'
  | 'lastGap'
  | 'bodySpread'
  | 'signalState'
  | 'volume'
  | 'highLow'
  | 'actions';

export type NSEColumnId =
  | 'symbol'
  | 'price'
  | 'sparkline'
  | 'currentSMI'
  | 'gapRank'
  | 'lastGap'
  | 'bodySpread'
  | 'signalState'
  | 'sector'
  | 'lotSize'
  | 'turnover'
  | 'oi'
  | 'actions';

export type ColumnId = CryptoColumnId | NSEColumnId;

export interface TableColumn {
  id: string;
  label: string;
  shortLabel?: string;
  isVisible: boolean;
  isSticky?: boolean;
  sortField?: SortField;
  description: string;
  category: 'core' | 'smi' | 'gap' | 'market' | 'derivatives';
  minWidth?: string;
  align?: 'left' | 'center' | 'right';
}

// Complete Workspace Preset saving indicator parameters, ranking choice, timeframe, columns, and filters
export interface WorkspacePreset {
  id: string;
  name: string;
  description?: string;
  isBuiltIn?: boolean;
  createdAt: number;
  marketMode: MarketMode;
  timeframe: Timeframe;
  smiConfig: SMIConfig;
  sortField: SortField;
  sortDirection: SortDirection;
  activeCategory: FilterCategory;
  gapFilter: GapFilterConfig;
  cryptoColumns: TableColumn[];
  nseColumns: TableColumn[];
  layoutWidth: LayoutWidth;
  autoRefreshInterval: number;
  minVolume: number;
  nseSector?: NSESector;
}


export type NSESector = 
  | 'ALL'
  | 'NIFTY50'
  | 'BANKNIFTY'
  | 'FINANCIAL'
  | 'IT'
  | 'AUTO'
  | 'METALS'
  | 'ENERGY'
  | 'PHARMA'
  | 'FMCG'
  | 'INFRA';

export type BuildupType = 'Long Buildup' | 'Short Buildup' | 'Long Unwinding' | 'Short Covering' | 'Neutral';

export type GapStatusType = 'Expanding' | 'Filling' | 'Filled' | 'Tested';

export interface GapTimeframeItem {
  open: number;
  prevClose: number;
  gapChange: number;
  gapPct: number;
  gapType: 'Gap Up' | 'Gap Down' | 'No Gap' | 'Flat';
  gapStatus: GapStatusType;
}

export interface NSEInstrumentMeta {
  symbol: string;
  companyName: string;
  sector: string;
  segment: 'NIFTY50' | 'BANKNIFTY' | 'FINANCIAL' | 'IT' | 'AUTO' | 'METALS' | 'ENERGY' | 'PHARMA' | 'FMCG' | 'INDEX' | 'FO';
  lotSize: number;
  isin?: string;
  exchange: 'NSE' | 'BSE';
  isIndex?: boolean;
}

export interface NSEQuoteItem extends ScreenerItem {
  name: string;
  sector: string;
  index: string;
  lotSize: number;
  
  // Spot
  spotPrice: number;
  spotPrevClose: number;
  spotOpen: number;
  spotTodayChange: number;
  spotTodayChangePct: number;

  // Active Future
  futureSymbol: string;
  futureExpiry: string;
  futurePrice: number;
  futurePrevClose: number;
  futureTodayChange: number;
  futureTodayChangePct: number;

  // Gap Metrics
  openPrice: number;
  prevClosePrice: number;
  gapChange: number;
  gapPct: number;
  gapTypeString: 'Gap Up' | 'Gap Down' | 'No Gap' | 'Flat';
  gapStatus: GapStatusType;
  gapTimeframes: {
    '5m': GapTimeframeItem;
    '15m': GapTimeframeItem;
    '1H': GapTimeframeItem;
    '1D': GapTimeframeItem;
    '1W': GapTimeframeItem;
  };

  // Derivatives & Basis
  basis: number;
  basisPct: number;
  isPremium: boolean;
  costOfCarryPct: number;

  // Open Interest
  openInterest: number;
  openInterestContracts: number;
  oiChange: number;
  oiChangePct: number;
  buildup: BuildupType;

  // Turnover & Margin
  volume: number;
  turnoverCr: number;
  contractValueLakhs: number;
  approxMarginLakhs: number;

  // Rankings
  rankToday: number;
  rankYesterday: number;
  rankDelta: number;
  rankOIToday: number;
  rankOIChange: number;
  rankGapToday: number;

  // Legacy compatibility fields
  companyName: string;
  segment: string;
  dayHigh: number;
  dayLow: number;
  yearHigh?: number;
  yearLow?: number;
  changeOI?: number;
  exchange: 'NSE' | 'BSE';
  isIndex?: boolean;
}

export type NSEItem = NSEQuoteItem;

export interface NSESectorSummary {
  sector: string;
  stockCount: number;
  advanceCount: number;
  declineCount: number;
  avgChangePct: number;
  topGainer: string;
  topLoser: string;
}

export interface NSEMarketQuotesResponse {
  marketStatus: {
    market: string;
    marketState: string;
    timestamp: string;
    advances: number;
    declines: number;
    unchanged: number;
    nifty50Ltp: number;
    nifty50Change: number;
    nifty50ChangePct: number;
    bankNiftyLtp: number;
    bankNiftyChange: number;
    bankNiftyChangePct: number;
  };
  quotes: NSEQuoteItem[];
  sectors: NSESectorSummary[];
}

export interface NSEHistoricalCandle {
  timestamp: number;
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  vwap: number;
}

export interface NSEHistoricalResponse {
  symbol: string;
  interval: string;
  candles: NSEHistoricalCandle[];
}

export interface NSEIndexSummary {
  name: string;
  symbol: string;
  lastPrice: number;
  change: number;
  pChange: number;
  dayHigh: number;
  dayLow: number;
}

export interface NSEMarketStatus {
  marketStatus: 'Open' | 'Closed' | 'Pre-Open' | 'Post-Closing';
  isOpen: boolean;
  timeIST: string;
  nextSession: string;
}
