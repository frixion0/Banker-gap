import express, { Request, Response } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { calculateSMICandles, DEFAULT_SMI_CONFIG } from './src/utils/smiCalculator';
import { Kline, ScreenerItem, SMIConfig, Timeframe } from './src/types';

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory cache to prevent upstream rate limiting
const cache = {
  tickers: { data: [] as any[], timestamp: 0 },
  klines: new Map<string, { data: Kline[]; timestamp: number }>(),
  screener: new Map<string, { data: ScreenerItem[]; timestamp: number }>(),
};

const TICKER_CACHE_TTL = 10000; // 10s
const KLINE_CACHE_TTL = 15000;  // 15s
const SCREENER_CACHE_TTL = 15000; // 15s

// Helper to fetch from Binance USDⓈ-M Futures API with fallback
async function fetchBinanceFuturesTickers() {
  const now = Date.now();
  if (cache.tickers.data.length > 0 && now - cache.tickers.timestamp < TICKER_CACHE_TTL) {
    return cache.tickers.data;
  }

  try {
    const res = await fetch('https://fapi.binance.com/fapi/v1/ticker/24hr', {
      headers: { 'User-Agent': 'CryptoScreener/1.0' },
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) throw new Error(`Binance API error: ${res.statusText}`);
    const raw = await res.json();
    
    // Filter for USDT perpetual futures and sort by quoteVolume
    const usdtTickers = (Array.isArray(raw) ? raw : [])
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
      .sort((a: any, b: any) => b.quoteVolume24h - a.quoteVolume24h);

    cache.tickers = { data: usdtTickers, timestamp: now };
    return usdtTickers;
  } catch (err) {
    console.warn('Binance tickers fetch failed, using fallback/cached:', err);
    return cache.tickers.data.length > 0 ? cache.tickers.data : getFallbackTickers();
  }
}

// Fetch klines for a single symbol
async function fetchKlinesForSymbol(symbol: string, interval: string = '15m', limit: number = 80): Promise<Kline[]> {
  const cacheKey = `${symbol}_${interval}_${limit}`;
  const now = Date.now();
  const cached = cache.klines.get(cacheKey);
  if (cached && now - cached.timestamp < KLINE_CACHE_TTL) {
    return cached.data;
  }

  try {
    const url = `https://fapi.binance.com/fapi/v1/klines?symbol=${encodeURIComponent(symbol)}&interval=${encodeURIComponent(interval)}&limit=${limit}`;
    const res = await fetch(url, {
      headers: { 'User-Agent': 'CryptoScreener/1.0' },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error(`Kline error: ${res.statusText}`);
    const raw = await res.json();
    
    if (!Array.isArray(raw)) throw new Error('Invalid klines response');

    const klines: Kline[] = raw.map((k: any) => ({
      time: Number(k[0]),
      open: parseFloat(k[1]),
      high: parseFloat(k[2]),
      low: parseFloat(k[3]),
      close: parseFloat(k[4]),
      volume: parseFloat(k[5]),
    }));

    cache.klines.set(cacheKey, { data: klines, timestamp: now });
    return klines;
  } catch (err) {
    // Generate synthetic realistic klines based on symbol
    return generateSyntheticKlines(symbol, limit);
  }
}

// Fallback tickers for offline / dev demo
function getFallbackTickers() {
  const popular = [
    { symbol: 'BTCUSDT', price: 96420.5, change: 3.42, vol: 18500000000 },
    { symbol: 'ETHUSDT', price: 2740.1, change: -1.85, vol: 9400000000 },
    { symbol: 'SOLUSDT', price: 194.25, change: 8.74, vol: 5200000000 },
    { symbol: 'XRPUSDT', price: 2.68, change: 12.30, vol: 4100000000 },
    { symbol: 'DOGEUSDT', price: 0.264, change: -4.12, vol: 2300000000 },
    { symbol: 'BNBUSDT', price: 682.4, change: 1.15, vol: 1200000000 },
    { symbol: 'SUIUSDT', price: 3.48, change: 14.62, vol: 1800000000 },
    { symbol: 'PEPEUSDT', price: 0.0000185, change: 6.95, vol: 1600000000 },
    { symbol: 'AVAXUSDT', price: 32.8, change: -2.40, vol: 850000000 },
    { symbol: 'LINKUSDT', price: 18.9, change: 4.30, vol: 720000000 },
    { symbol: 'ADAUSDT', price: 0.78, change: 5.10, vol: 650000000 },
    { symbol: 'NEARUSDT', price: 5.82, change: 7.20, vol: 590000000 },
    { symbol: 'APTUSDT', price: 11.45, change: -3.80, vol: 430000000 },
    { symbol: 'SHIBUSDT', price: 0.000024, change: 2.10, vol: 410000000 },
    { symbol: 'DOTUSDT', price: 6.85, change: -0.95, vol: 380000000 },
    { symbol: 'WIFUSDT', price: 2.14, change: 16.40, vol: 920000000 },
    { symbol: 'RENDERUSDT', price: 7.92, change: 9.30, vol: 480000000 },
    { symbol: 'FETUSDT', price: 1.54, change: 8.10, vol: 390000000 },
    { symbol: 'TAOUSDT', price: 584.0, change: -5.40, vol: 320000000 },
    { symbol: 'AAVEUSDT', price: 245.0, change: 6.80, vol: 350000000 },
  ];

  return popular.map(p => ({
    symbol: p.symbol,
    baseAsset: p.symbol.replace('USDT', ''),
    quoteAsset: 'USDT',
    lastPrice: p.price,
    priceChangePercent24h: p.change,
    highPrice24h: p.price * 1.05,
    lowPrice24h: p.price * 0.95,
    volume24h: p.vol / p.price,
    quoteVolume24h: p.vol,
  }));
}

function generateSyntheticKlines(symbol: string, count: number = 80): Kline[] {
  const klines: Kline[] = [];
  const basePrice = symbol.includes('BTC') ? 95000 : symbol.includes('ETH') ? 2700 : symbol.includes('SOL') ? 190 : 10;
  let currentPrice = basePrice;
  const now = Date.now();
  const intervalMs = 15 * 60 * 1000;

  for (let i = count - 1; i >= 0; i--) {
    const time = now - i * intervalMs;
    const change = (Math.random() - 0.49) * 0.02 * currentPrice;
    const open = currentPrice;
    const close = Math.max(0.0001, currentPrice + change);
    const high = Math.max(open, close) + Math.random() * 0.008 * currentPrice;
    const low = Math.min(open, close) - Math.random() * 0.008 * currentPrice;
    const volume = Math.random() * 1000000;

    klines.push({ time, open, high, low, close, volume });
    currentPrice = close;
  }
  return klines;
}

// -------------------------------------------------------------
// API Endpoints
// -------------------------------------------------------------

app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', time: Date.now() });
});

// GET /api/futures/tickers
app.get('/api/futures/tickers', async (req: Request, res: Response) => {
  try {
    const tickers = await fetchBinanceFuturesTickers();
    res.json({ success: true, count: tickers.length, tickers });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/futures/klines?symbol=BTCUSDT&interval=15m&limit=100
app.get('/api/futures/klines', async (req: Request, res: Response) => {
  try {
    const symbol = (req.query.symbol as string) || 'BTCUSDT';
    const interval = (req.query.interval as string) || '15m';
    const limit = Math.min(500, Math.max(20, parseInt(req.query.limit as string) || 100));

    const klines = await fetchKlinesForSymbol(symbol, interval, limit);
    res.json({ success: true, symbol, interval, count: klines.length, klines });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/futures/screener?interval=15m&lengthK=35&lengthD=2&lengthEMA=3&limit=60
app.get('/api/futures/screener', async (req: Request, res: Response) => {
  try {
    const interval = ((req.query.interval as string) || '15m') as Timeframe;
    const lengthK = Math.max(1, parseInt(req.query.lengthK as string) || 35);
    const lengthD = Math.max(1, parseInt(req.query.lengthD as string) || 2);
    const lengthEMA = Math.max(1, parseInt(req.query.lengthEMA as string) || 3);
    const limit = Math.min(120, Math.max(10, parseInt(req.query.limit as string) || 60));

    const config: SMIConfig = {
      lengthK,
      lengthD,
      lengthEMA,
      overbought: 70,
      midLine: 50,
      oversold: 30,
    };

    const cacheKey = `${interval}_${lengthK}_${lengthD}_${lengthEMA}_${limit}`;
    const now = Date.now();
    const cached = cache.screener.get(cacheKey);
    if (cached && now - cached.timestamp < SCREENER_CACHE_TTL) {
      return res.json({ success: true, interval, config, count: cached.data.length, items: cached.data, cached: true });
    }

    const allTickers = await fetchBinanceFuturesTickers();
    const targetTickers = allTickers.slice(0, limit);

    // Fetch klines in parallel batches of 15 to be respectful to rate limits
    const batchSize = 15;
    const results: ScreenerItem[] = [];

    for (let i = 0; i < targetTickers.length; i += batchSize) {
      const batch = targetTickers.slice(i, i + batchSize);
      const batchPromises = batch.map(async (ticker) => {
        try {
          const klines = await fetchKlinesForSymbol(ticker.symbol, interval, Math.max(70, lengthK + 25));
          if (klines.length < 10) return null;

          const smiCandles = calculateSMICandles(klines, config);
          if (smiCandles.length < 2) return null;

          const latestSMI = smiCandles[smiCandles.length - 1];
          const prevSMI = smiCandles[smiCandles.length - 2];
          const prevPrevSMI = smiCandles.length >= 3 ? smiCandles[smiCandles.length - 3] : prevSMI;

          // Technical indicators
          const currentSMI = latestSMI.cClose;
          const prevSmiVal = prevSMI.cClose;
          const currentSignal = latestSMI.cOpen;
          const prevSignal = prevSMI.cOpen;
          
          const smiDelta = currentSMI - prevSmiVal;
          const candleGap = latestSMI.gapFromPrev;
          const verticalGap = latestSMI.verticalGap;
          const gapType = latestSMI.gapType;
          
          // Gap rank score combines vertical gap magnitude and signed SMI momentum
          const gapRankScore = Math.abs(verticalGap) > 0.01 ? verticalGap : smiDelta;

          const bodySpread = latestSMI.bodySpread;
          const bodyAbsSize = Math.abs(bodySpread);

          const isOverbought = currentSMI >= config.overbought;
          const isOversold = currentSMI <= config.oversold;

          // Crossover detection
          const isCrossUp = prevSmiVal <= prevSignal && currentSMI > currentSignal;
          const isCrossDown = prevSmiVal >= prevSignal && currentSMI < currentSignal;

          // Consecutive candle count
          let streak = 0;
          const targetBull = latestSMI.isBull;
          for (let s = smiCandles.length - 1; s >= 0; s--) {
            if (smiCandles[s].isBull === targetBull) streak++;
            else break;
          }

          // Mini sparkline (last 16 candles)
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
            sparkline,
            priceSparkline,
            lastUpdated: now,
          };

          return item;
        } catch (e) {
          return null;
        }
      });

      const batchResults = await Promise.all(batchPromises);
      for (const res of batchResults) {
        if (res) results.push(res);
      }
    }

    cache.screener.set(cacheKey, { data: results, timestamp: now });
    res.json({ success: true, interval, config, count: results.length, items: results, cached: false });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Start Express Server + Vite Middleware
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Crypto Futures SMI Screener Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
