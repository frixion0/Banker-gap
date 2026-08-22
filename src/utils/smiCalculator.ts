import { Kline, SMICandle, SMIConfig } from '../types';

export const DEFAULT_SMI_CONFIG: SMIConfig = {
  lengthK: 35,
  lengthD: 2,
  lengthEMA: 3,
  overbought: 70,
  midLine: 50,
  oversold: 30,
};

/**
 * Exponential Moving Average (EMA) matching Pine Script ta.ema
 */
export function calculateEMA(source: number[], length: number): number[] {
  const result: number[] = new Array(source.length);
  if (source.length === 0) return result;
  
  const alpha = 2 / (length + 1);
  
  // Seed with first value
  result[0] = source[0];
  
  for (let i = 1; i < source.length; i++) {
    const val = source[i];
    if (isNaN(val) || val === null || val === undefined) {
      result[i] = result[i - 1];
    } else {
      result[i] = alpha * val + (1 - alpha) * result[i - 1];
    }
  }
  
  return result;
}

/**
 * Double EMA smoothing: ema(ema(source, length), length)
 */
export function emaEma(source: number[], length: number): number[] {
  const ema1 = calculateEMA(source, length);
  return calculateEMA(ema1, length);
}

/**
 * Full calculation of Stochastic Momentum Index (Wickless Floating Candles)
 * Following the Pine Script v6 algorithm
 */
export function calculateSMICandles(
  klines: Kline[],
  config: SMIConfig = DEFAULT_SMI_CONFIG
): SMICandle[] {
  const n = klines.length;
  if (n === 0) return [];

  const { lengthK, lengthD, lengthEMA } = config;

  const hhArr: number[] = new Array(n);
  const llArr: number[] = new Array(n);
  const hlRangeArr: number[] = new Array(n);
  const relativeRangeArr: number[] = new Array(n);

  // 1. Calculate highest high and lowest low over lengthK window
  for (let i = 0; i < n; i++) {
    const startIdx = Math.max(0, i - lengthK + 1);
    let hh = -Infinity;
    let ll = Infinity;

    for (let j = startIdx; j <= i; j++) {
      if (klines[j].high > hh) hh = klines[j].high;
      if (klines[j].low < ll) ll = klines[j].low;
    }

    hhArr[i] = hh;
    llArr[i] = ll;
    const hlRange = hh - ll;
    hlRangeArr[i] = hlRange;
    
    const src = klines[i].close;
    const midPoint = (hh + ll) / 2;
    relativeRangeArr[i] = src - midPoint;
  }

  // 2. Double EMA smoothing for hlRange and relativeRange with lengthD
  const hlRangeEmaArr = emaEma(hlRangeArr, lengthD);
  const relativeRangeEmaArr = emaEma(relativeRangeArr, lengthD);

  // 3. Raw SMI & Rescaling to strict 0-100 range
  const smiCloseArr: number[] = new Array(n);
  const smiRawArr: number[] = new Array(n);

  for (let i = 0; i < n; i++) {
    const hlEma = hlRangeEmaArr[i];
    const relEma = relativeRangeEmaArr[i];
    
    let smiRaw = 0;
    if (hlEma !== 0 && !isNaN(hlEma) && isFinite(hlEma)) {
      smiRaw = 200 * (relEma / hlEma);
    }
    smiRawArr[i] = smiRaw;

    // Normalizes [-100, +100] to [0, 100] and floors hard at 0.0
    const normalized = (smiRaw + 100.0) / 2.0;
    smiCloseArr[i] = Math.max(0.0, Math.min(100.0, normalized));
  }

  // 4. Signal EMA line: ta.ema(smiClose, lengthEMA)
  const smiSignalArr = calculateEMA(smiCloseArr, lengthEMA);

  // 5. Construct Wickless Floating Candles & Candle Gaps
  const result: SMICandle[] = new Array(n);

  for (let i = 0; i < n; i++) {
    const cOpen = smiSignalArr[i];
    const cClose = smiCloseArr[i];
    const cHigh = Math.max(cOpen, cClose);
    const cLow = Math.min(cOpen, cClose);
    const isBull = cClose >= cOpen;
    const bodySpread = cClose - cOpen;

    let gapFromPrev = 0;
    let verticalGap = 0;
    let gapType: 'GAP_UP' | 'GAP_DOWN' | 'OVERLAP' | 'NONE' = 'NONE';
    let trueGapSize = 0;

    if (i > 0) {
      const prevCandle = result[i - 1];
      gapFromPrev = cOpen - prevCandle.cClose;

      // Vertical gap calculation:
      // Gap Up: current candle's bottom is higher than previous candle's top
      if (cLow > prevCandle.cHigh) {
        verticalGap = cLow - prevCandle.cHigh;
        gapType = 'GAP_UP';
        trueGapSize = verticalGap;
      }
      // Gap Down: current candle's top is lower than previous candle's bottom
      else if (cHigh < prevCandle.cLow) {
        verticalGap = -(prevCandle.cLow - cHigh);
        gapType = 'GAP_DOWN';
        trueGapSize = prevCandle.cLow - cHigh;
      }
      // Overlap or touching
      else {
        gapType = 'OVERLAP';
        // Signed open-to-close difference as relative gap metric
        verticalGap = cClose - prevCandle.cClose;
        trueGapSize = 0;
      }
    }

    result[i] = {
      time: klines[i].time,
      smiRaw: smiRawArr[i],
      smiClose: cClose,
      smiSignal: cOpen,
      cOpen,
      cClose,
      cHigh,
      cLow,
      isBull,
      bodySpread,
      gapFromPrev,
      verticalGap,
      gapType,
      trueGapSize,
    };
  }

  return result;
}
