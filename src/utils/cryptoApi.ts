import { Kline, ScreenerItem, SMIConfig, Timeframe, CryptoFutureTicker } from '../types';
import { calculateSMICandles } from './smiCalculator';

export const TIMEFRAMES: { label: string; value: Timeframe }[] = [
  { label: '1m', value: '1m' },
  { label: '3m', value: '3m' },
  { label: '5m', value: '5m' },
  { label: '15m', value: '15m' },
  { label: '30m', value: '30m' },
  { label: '1h', value: '1h' },
  { label: '2h', value: '2h' },
  { label: '4h', value: '4h' },
  { label: '8h', value: '8h' },
  { label: '1d', value: '1d' },
];

/**
 * Fetch screener data with fallback
 */
export async function fetchScreenerData(
  interval: Timeframe,
  config: SMIConfig,
  limit: number = 70
): Promise<ScreenerItem[]> {
  try {
    const params = new URLSearchParams({
      interval,
      lengthK: config.lengthK.toString(),
      lengthD: config.lengthD.toString(),
      lengthEMA: config.lengthEMA.toString(),
      limit: limit.toString(),
    });

    const res = await fetch(`/api/futures/screener?${params.toString()}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (data.success && Array.isArray(data.items) && data.items.length > 0) {
      return data.items;
    }
  } catch (err) {
    console.warn('Server screener API failed, falling back to direct client scanning:', err);
  }

  // Direct client-side scan fallback
  return runClientSideScan(interval, config, limit);
}

/**
 * Client-side scan directly calling Binance Futures public REST
 */
export async function runClientSideScan(
  interval: Timeframe,
  config: SMIConfig,
  limit: number = 50
): Promise<ScreenerItem[]> {
  try {
    let rawTickers: any[] = [];
    try {
      const res = await fetch('https://fapi.binance.com/fapi/v1/ticker/24hr', {
        headers: { 'User-Agent': 'CryptoScreener/1.0' },
      });
      if (res.ok) {
        rawTickers = await res.json();
      }
    } catch (e) {
      console.warn('Direct binance ticker fetch failed:', e);
    }

    const tickers: CryptoFutureTicker[] = (Array.isArray(rawTickers) && rawTickers.length > 0 ? rawTickers : [])
      .filter((t: any) => t.symbol && t.symbol.endsWith('USDT') && !t.symbol.includes('_'))
      .map((t: any) => ({
        symbol: t.symbol,
        baseAsset: t.symbol.replace('USDT', ''),
        quoteAsset: 'USDT',
        lastPrice: parseFloat(t.lastPrice) || 0,
        priceChangePercent24h: parseFloat(t.priceChangePercent) || 0,
        highPrice24h: parseFloat(t.highPrice) || 0,
        lowPrice24h: parseFloat(t.lowPrice) || 0,
        volume24h: parseFloat(t.volume) || 0,
        quoteVolume24h: parseFloat(t.quoteVolume) || 0,
      }))
      .sort((a, b) => b.quoteVolume24h - a.quoteVolume24h)
      .slice(0, limit);

    if (tickers.length === 0) {
      return getMockScreenerItems(interval, config);
    }

    const results: ScreenerItem[] = [];
    const now = Date.now();

    // Fetch klines in parallel batches of 10
    const batchSize = 10;
    for (let i = 0; i < tickers.length; i += batchSize) {
      const batch = tickers.slice(i, i + batchSize);
      const promises = batch.map(async (ticker) => {
        try {
          const klines = await fetchKlinesDirect(ticker.symbol, interval, Math.max(70, config.lengthK + 25));
          if (klines.length < 10) return null;

          const smiCandles = calculateSMICandles(klines, config);
          if (smiCandles.length < 2) return null;

          const latestSMI = smiCandles[smiCandles.length - 1];
          const prevSMI = smiCandles[smiCandles.length - 2];

          const currentSMI = latestSMI.cClose;
          const prevSmiVal = prevSMI.cClose;
          const currentSignal = latestSMI.cOpen;
          const prevSignal = prevSMI.cOpen;

          const smiDelta = currentSMI - prevSmiVal;
          const candleGap = latestSMI.gapFromPrev;
          const verticalGap = latestSMI.verticalGap;
          const gapType = latestSMI.gapType;
          const gapRankScore = Math.abs(verticalGap) > 0.01 ? verticalGap : smiDelta;

          const bodySpread = latestSMI.bodySpread;
          const bodyAbsSize = Math.abs(bodySpread);

          const isOverbought = currentSMI >= config.overbought;
          const isOversold = currentSMI <= config.oversold;

          const isCrossUp = prevSmiVal <= prevSignal && currentSMI > currentSignal;
          const isCrossDown = prevSmiVal >= prevSignal && currentSMI < currentSignal;

          let streak = 0;
          const targetBull = latestSMI.isBull;
          for (let s = smiCandles.length - 1; s >= 0; s--) {
            if (smiCandles[s].isBull === targetBull) streak++;
            else break;
          }

          // Compute Gap Recency and Magnitude metrics across lookback window
          let lastGapCandlesAgo = -1;
          let lastGapType: 'GAP_UP' | 'GAP_DOWN' | 'OVERLAP' | 'NONE' = 'NONE';
          let lastGapSize = 0;
          let recentGapsCount = 0;

          const len = smiCandles.length;
          const maxLookback = Math.min(len, 35);
          for (let s = len - 1; s >= Math.max(1, len - maxLookback); s--) {
            const c = smiCandles[s];
            const candlesAgo = (len - 1) - s;
            const isGap = c.gapType === 'GAP_UP' || c.gapType === 'GAP_DOWN' || c.trueGapSize > 0.05;
            if (isGap) {
              recentGapsCount++;
              if (lastGapCandlesAgo === -1) {
                lastGapCandlesAgo = candlesAgo;
                lastGapType = c.gapType;
                lastGapSize = c.trueGapSize > 0 ? c.trueGapSize : Math.abs(c.verticalGap);
              }
            }
          }

          if (latestSMI.gapType === 'GAP_UP' || latestSMI.gapType === 'GAP_DOWN') {
            lastGapCandlesAgo = 0;
            lastGapType = latestSMI.gapType;
            lastGapSize = latestSMI.trueGapSize > 0 ? latestSMI.trueGapSize : Math.abs(latestSMI.verticalGap);
          }

          const isFreshGap = lastGapCandlesAgo === 0;

          const sparkline = smiCandles.slice(-16);
          const priceSparkline = klines.slice(-16).map(k => k.close);

          const item: ScreenerItem = {
            ...ticker,
            currentSMI,
            prevSMI: prevSmiVal,
            currentSignal,
            prevSignal,
            cOpen: latestSMI.cOpen,
            cClose: latestSMI.cClose,
            cHigh: latestSMI.cHigh,
            cLow: latestSMI.cLow,
            isBull: latestSMI.isBull,
            prevCOpen: prevSMI.cOpen,
            prevCClose: prevSMI.cClose,
            prevCHigh: prevSMI.cHigh,
            prevCLow: prevSMI.cLow,
            prevIsBull: prevSMI.isBull,
            smiDelta,
            candleGap,
            verticalGap,
            gapType,
            gapRankScore,
            bodySpread,
            bodyAbsSize,
            isOverbought,
            isOversold,
            isCrossUp,
            isCrossDown,
            consecutiveCandles: streak,
            lastGapCandlesAgo,
            lastGapType,
            lastGapSize,
            isFreshGap,
            recentGapsCount,
            sparkline,
            priceSparkline,
            lastUpdated: now,
          };

          return item;
        } catch (e) {
          return null;
        }
      });

      const batchRes = await Promise.all(promises);
      for (const item of batchRes) {
        if (item) results.push(item);
      }
    }

    return results.length > 0 ? results : getMockScreenerItems(interval, config);
  } catch (err) {
    return getMockScreenerItems(interval, config);
  }
}

/**
 * Fetch detailed klines for chart (Supports both Crypto Futures & Indian NSE Stocks)
 */
export async function fetchKlines(
  symbol: string,
  interval: Timeframe,
  limit: number = 100
): Promise<Kline[]> {
  const isNSE = !symbol.endsWith('USDT') && !symbol.endsWith('BUSD');

  if (isNSE) {
    try {
      const res = await fetch(`/api/nse/klines?symbol=${encodeURIComponent(symbol)}&interval=${encodeURIComponent(interval)}&limit=${limit}`);
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.klines) && data.klines.length > 0) {
          return data.klines;
        }
      }
    } catch (e) {
      console.warn('NSE kline fetch error, falling back:', e);
    }
  } else {
    try {
      const res = await fetch(`/api/futures/klines?symbol=${encodeURIComponent(symbol)}&interval=${encodeURIComponent(interval)}&limit=${limit}`);
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.klines) && data.klines.length > 0) {
          return data.klines;
        }
      }
    } catch (e) {
      // fallback below
    }
  }

  return fetchKlinesDirect(symbol, interval, limit);
}


export async function fetchKlinesDirect(
  symbol: string,
  interval: string,
  limit: number = 100
): Promise<Kline[]> {
  try {
    const url = `https://fapi.binance.com/fapi/v1/klines?symbol=${encodeURIComponent(symbol)}&interval=${encodeURIComponent(interval)}&limit=${limit}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Binance API error: ${res.status}`);
    const raw = await res.json();

    return raw.map((k: any) => ({
      time: Number(k[0]),
      open: parseFloat(k[1]),
      high: parseFloat(k[2]),
      low: parseFloat(k[3]),
      close: parseFloat(k[4]),
      volume: parseFloat(k[5]),
    }));
  } catch (err) {
    // Generate synthetic realistic klines
    const basePrice = symbol.includes('BTC') ? 96000 : symbol.includes('ETH') ? 2750 : symbol.includes('SOL') ? 195 : 10;
    const now = Date.now();
    const intervalMultiplierMap: Record<string, number> = {
      '1m': 60 * 1000,
      '3m': 3 * 60 * 1000,
      '5m': 5 * 60 * 1000,
      '15m': 15 * 60 * 1000,
      '30m': 30 * 60 * 1000,
      '1h': 60 * 60 * 1000,
      '2h': 2 * 60 * 60 * 1000,
      '4h': 4 * 60 * 60 * 1000,
      '8h': 8 * 60 * 60 * 1000,
      '1d': 24 * 60 * 60 * 1000,
    };
    const intervalMs = intervalMultiplierMap[interval] || (15 * 60 * 1000);
    const klines: Kline[] = [];
    let cur = basePrice;
    for (let i = limit - 1; i >= 0; i--) {
      const time = now - i * intervalMs;
      const change = (Math.random() - 0.49) * 0.02 * cur;
      const open = cur;
      const close = Math.max(0.0001, cur + change);
      const high = Math.max(open, close) + Math.random() * 0.008 * cur;
      const low = Math.min(open, close) - Math.random() * 0.008 * cur;
      const volume = Math.random() * 5000000;
      klines.push({ time, open, high, low, close, volume });
      cur = close;
    }
    return klines;
  }
}

/**
 * High-fidelity mock items for instant display / fallback
 */
function getMockScreenerItems(interval: Timeframe, config: SMIConfig): ScreenerItem[] {
  const symbols = [
    { symbol: 'BTCUSDT', price: 96420.5, change: 3.42, vol: 18500000000 },
    { symbol: 'SOLUSDT', price: 194.25, change: 8.74, vol: 5200000000 },
    { symbol: 'XRPUSDT', price: 2.68, change: 12.30, vol: 4100000000 },
    { symbol: 'SUIUSDT', price: 3.48, change: 14.62, vol: 1800000000 },
    { symbol: 'WIFUSDT', price: 2.14, change: 16.40, vol: 920000000 },
    { symbol: 'ETHUSDT', price: 2740.1, change: -1.85, vol: 9400000000 },
    { symbol: 'DOGEUSDT', price: 0.264, change: -4.12, vol: 2300000000 },
    { symbol: 'BNBUSDT', price: 682.4, change: 1.15, vol: 1200000000 },
    { symbol: 'PEPEUSDT', price: 0.0000185, change: 6.95, vol: 1600000000 },
    { symbol: 'AVAXUSDT', price: 32.8, change: -2.40, vol: 850000000 },
    { symbol: 'LINKUSDT', price: 18.9, change: 4.30, vol: 720000000 },
    { symbol: 'ADAUSDT', price: 0.78, change: 5.10, vol: 650000000 },
    { symbol: 'NEARUSDT', price: 5.82, change: 7.20, vol: 590000000 },
    { symbol: 'APTUSDT', price: 11.45, change: -3.80, vol: 430000000 },
    { symbol: 'RENDERUSDT', price: 7.92, change: 9.30, vol: 480000000 },
    { symbol: 'FETUSDT', price: 1.54, change: 8.10, vol: 390000000 },
    { symbol: 'TAOUSDT', price: 584.0, change: -5.40, vol: 320000000 },
    { symbol: 'AAVEUSDT', price: 245.0, change: 6.80, vol: 350000000 },
  ];

  const now = Date.now();
  return symbols.map(s => {
    // Generate synthetic klines
    const klines = [];
    let cur = s.price;
    for (let i = 80; i >= 0; i--) {
      const time = now - i * 15 * 60000;
      const change = (Math.random() - 0.48) * 0.015 * cur;
      const open = cur;
      const close = Math.max(0.0001, cur + change);
      const high = Math.max(open, close) * 1.004;
      const low = Math.min(open, close) * 0.996;
      klines.push({ time, open, high, low, close, volume: s.vol / 100 });
      cur = close;
    }

    const smiCandles = calculateSMICandles(klines, config);
    const latestSMI = smiCandles[smiCandles.length - 1];
    const prevSMI = smiCandles[smiCandles.length - 2];

    const currentSMI = latestSMI.cClose;
    const prevSmiVal = prevSMI.cClose;
    const currentSignal = latestSMI.cOpen;
    const prevSignal = prevSMI.cOpen;

    const smiDelta = currentSMI - prevSmiVal;
    const candleGap = latestSMI.gapFromPrev;
    const verticalGap = latestSMI.verticalGap;
    const gapType = latestSMI.gapType;
    const gapRankScore = Math.abs(verticalGap) > 0.01 ? verticalGap : smiDelta;

    const bodySpread = latestSMI.bodySpread;
    const bodyAbsSize = Math.abs(bodySpread);

    const isOverbought = currentSMI >= config.overbought;
    const isOversold = currentSMI <= config.oversold;
    const isCrossUp = prevSmiVal <= prevSignal && currentSMI > currentSignal;
    const isCrossDown = prevSmiVal >= prevSignal && currentSMI < currentSignal;

    // Look back for gap recency
    let lastGapCandlesAgo = -1;
    let lastGapType: 'GAP_UP' | 'GAP_DOWN' | 'OVERLAP' | 'NONE' = 'NONE';
    let lastGapSize = 0;
    let recentGapsCount = 0;

    const len = smiCandles.length;
    for (let idx = len - 1; idx >= Math.max(1, len - 30); idx--) {
      const c = smiCandles[idx];
      const candlesAgo = (len - 1) - idx;
      if (c.gapType === 'GAP_UP' || c.gapType === 'GAP_DOWN' || c.trueGapSize > 0.05) {
        recentGapsCount++;
        if (lastGapCandlesAgo === -1) {
          lastGapCandlesAgo = candlesAgo;
          lastGapType = c.gapType;
          lastGapSize = c.trueGapSize > 0 ? c.trueGapSize : Math.abs(c.verticalGap);
        }
      }
    }

    if (latestSMI.gapType === 'GAP_UP' || latestSMI.gapType === 'GAP_DOWN') {
      lastGapCandlesAgo = 0;
      lastGapType = latestSMI.gapType;
      lastGapSize = latestSMI.trueGapSize > 0 ? latestSMI.trueGapSize : Math.abs(latestSMI.verticalGap);
    }

    const isFreshGap = lastGapCandlesAgo === 0;

    return {
      symbol: s.symbol,
      baseAsset: s.symbol.replace('USDT', ''),
      quoteAsset: 'USDT',
      lastPrice: s.price,
      priceChangePercent24h: s.change,
      highPrice24h: s.price * 1.04,
      lowPrice24h: s.price * 0.96,
      volume24h: s.vol / s.price,
      quoteVolume24h: s.vol,
      currentSMI,
      prevSMI: prevSmiVal,
      currentSignal,
      prevSignal,
      cOpen: latestSMI.cOpen,
      cClose: latestSMI.cClose,
      cHigh: latestSMI.cHigh,
      cLow: latestSMI.cLow,
      isBull: latestSMI.isBull,
      prevCOpen: prevSMI.cOpen,
      prevCClose: prevSMI.cClose,
      prevCHigh: prevSMI.cHigh,
      prevCLow: prevSMI.cLow,
      prevIsBull: prevSMI.isBull,
      smiDelta,
      candleGap,
      verticalGap,
      gapType,
      gapRankScore,
      bodySpread,
      bodyAbsSize,
      isOverbought,
      isOversold,
      isCrossUp,
      isCrossDown,
      consecutiveCandles: 3,
      lastGapCandlesAgo,
      lastGapType,
      lastGapSize,
      isFreshGap,
      recentGapsCount,
      sparkline: smiCandles.slice(-16),
      priceSparkline: klines.slice(-16).map(k => k.close),
      lastUpdated: now,
    };
  });
}
