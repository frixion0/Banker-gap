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
  
  // Sparkline data for mini visual chart
  sparkline: SMICandle[];
  priceSparkline: number[];
  
  lastUpdated: number;
}

export type FilterCategory =
  | 'ALL'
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
  | 'verticalGap'
  | 'candleGap'
  | 'bodySpread'
  | 'currentSMI'
  | 'smiDelta'
  | 'priceChangePercent24h'
  | 'quoteVolume24h'
  | 'lastPrice'
  | 'symbol';

export type SortDirection = 'asc' | 'desc';

export type LayoutWidth = 'wide' | 'full' | 'standard';
