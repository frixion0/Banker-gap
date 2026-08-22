import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  Clock, 
  Maximize2, 
  TrendingUp, 
  TrendingDown, 
  ArrowUpRight, 
  ArrowDownRight,
  Layers,
  Zap,
  Info,
  RefreshCw
} from 'lucide-react';
import { Kline, ScreenerItem, SMICandle, SMIConfig, Timeframe } from '../types';
import { calculateSMICandles } from '../utils/smiCalculator';
import { fetchKlines, TIMEFRAMES } from '../utils/cryptoApi';

interface SMICandleChartProps {
  item: ScreenerItem | null;
  config: SMIConfig;
  activeTimeframe: Timeframe;
  onClose: () => void;
  onTimeframeChange: (tf: Timeframe) => void;
}

export const SMICandleChart: React.FC<SMICandleChartProps> = ({
  item,
  config,
  activeTimeframe,
  onClose,
  onTimeframeChange,
}) => {
  const [klines, setKlines] = useState<Kline[]>([]);
  const [smiCandles, setSmiCandles] = useState<SMICandle[]>([]);
  const [loading, setLoading] = useState(true);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 500 });

  // Handle container resize
  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setDimensions({
          width: Math.max(320, entry.contentRect.width),
          height: Math.max(400, entry.contentRect.height),
        });
      }
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // Fetch klines whenever item or timeframe changes
  useEffect(() => {
    if (!item) return;

    let isMounted = true;
    setLoading(true);

    async function loadData() {
      if (!item) return;
      try {
        const data = await fetchKlines(item.symbol, activeTimeframe, 90);
        if (isMounted) {
          setKlines(data);
          const computed = calculateSMICandles(data, config);
          setSmiCandles(computed);
          setLoading(false);
          setHoverIndex(computed.length - 1);
        }
      } catch (err) {
        if (isMounted) setLoading(false);
      }
    }

    loadData();
    return () => {
      isMounted = false;
    };
  }, [item?.symbol, activeTimeframe, config]);

  if (!item) return null;

  const currentHoverSmi = hoverIndex !== null && smiCandles[hoverIndex] 
    ? smiCandles[hoverIndex] 
    : smiCandles[smiCandles.length - 1];

  const currentHoverKline = hoverIndex !== null && klines[hoverIndex]
    ? klines[hoverIndex]
    : klines[klines.length - 1];

  // Chart Layout Sizing
  const topPadding = 25;
  const rightAxisWidth = 60;
  const bottomAxisHeight = 30;
  const middleGap = 35;

  const chartWidth = Math.max(100, dimensions.width - rightAxisWidth);
  const totalChartHeight = dimensions.height - bottomAxisHeight - topPadding;
  
  // 55% height for Price, 45% for SMI Wickless Floating Candles
  const priceHeight = Math.floor(totalChartHeight * 0.52);
  const smiHeight = totalChartHeight - priceHeight - middleGap;
  const smiTopY = topPadding + priceHeight + middleGap;

  // Compute Scales
  const candleCount = klines.length;
  const slotWidth = candleCount > 0 ? chartWidth / candleCount : 10;
  const barWidth = Math.max(2.5, Math.min(14, slotWidth * 0.75));

  // Price Extents
  let minPrice = Infinity;
  let maxPrice = -Infinity;
  klines.forEach((k) => {
    if (k.low < minPrice) minPrice = k.low;
    if (k.high > maxPrice) maxPrice = k.high;
  });
  if (minPrice === Infinity) {
    minPrice = item.lastPrice * 0.95;
    maxPrice = item.lastPrice * 1.05;
  }
  const priceRange = Math.max(0.000001, maxPrice - minPrice);
  const pricePadding = priceRange * 0.08;
  const adjMinPrice = minPrice - pricePadding;
  const adjMaxPrice = maxPrice + pricePadding;
  const adjPriceRange = adjMaxPrice - adjMinPrice;

  const getPriceY = (p: number) => {
    return topPadding + priceHeight - ((p - adjMinPrice) / adjPriceRange) * priceHeight;
  };

  // SMI scale is strict 0 to 100
  const getSmiY = (val: number) => {
    const clamped = Math.max(0, Math.min(100, val));
    return smiTopY + smiHeight - (clamped / 100) * smiHeight;
  };

  // Handle Mouse Hover & Touch Drag
  const handlePointerPosition = (clientX: number, targetRect: DOMRect) => {
    const x = clientX - targetRect.left;
    if (x >= 0 && x <= chartWidth && candleCount > 0) {
      const idx = Math.floor(x / slotWidth);
      const clampedIdx = Math.max(0, Math.min(candleCount - 1, idx));
      setHoverIndex(clampedIdx);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    handlePointerPosition(e.clientX, rect);
  };

  const handleTouchMove = (e: React.TouchEvent<SVGSVGElement>) => {
    if (e.touches.length > 0) {
      const touch = e.touches[0];
      const rect = e.currentTarget.getBoundingClientRect();
      handlePointerPosition(touch.clientX, rect);
    }
  };

  const handleMouseLeave = () => {
    setHoverIndex(smiCandles.length - 1);
  };

  const isNSE = !item.symbol.endsWith('USDT') && !item.symbol.endsWith('BUSD');

  const formatPrice = (p: number) => {
    if (isNSE) {
      return p.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
    if (p >= 1000) return p.toFixed(2);
    if (p >= 1) return p.toFixed(4);
    return p.toFixed(6);
  };

  const formatTime = (ts: number) => {
    const d = new Date(ts);
    if (activeTimeframe === '1d') {
      return d.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
    }
    return `${d.getMonth() + 1}/${d.getDate()} ${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 z-50 bg-zinc-950/85 backdrop-blur-md flex items-center justify-center p-1 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-zinc-900 border border-zinc-800 w-full max-w-6xl h-[96vh] sm:h-[90vh] max-h-[850px] rounded-xl sm:rounded-2xl flex flex-col overflow-hidden shadow-2xl">
        
        {/* Modal Top Header */}
        <div className="px-3 sm:px-6 py-2.5 sm:py-3.5 border-b border-zinc-800 bg-zinc-950 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
          
          {/* Symbol info */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl border flex items-center justify-center font-bold text-xs sm:text-sm shrink-0 ${
              isNSE 
                ? 'bg-blue-500/10 border-blue-500/20 text-blue-400' 
                : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
            }`}>
              {isNSE ? '🇮🇳' : item.baseAsset.slice(0, 3)}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <h2 className="text-sm sm:text-base md:text-lg font-bold text-zinc-100 truncate">
                  {item.symbol}
                </h2>
                <span className="text-[10px] sm:text-xs px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-400 font-mono">
                  {isNSE ? 'NSE F&O' : 'Perp'}
                </span>
                <span className={`text-[10px] sm:text-xs font-semibold px-1.5 sm:px-2 py-0.5 rounded ${
                  item.priceChangePercent24h >= 0 
                    ? 'bg-emerald-500/15 text-emerald-400' 
                    : 'bg-rose-500/15 text-rose-400'
                }`}>
                  {item.priceChangePercent24h >= 0 ? '+' : ''}{item.priceChangePercent24h.toFixed(2)}%
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-zinc-400 font-mono flex items-center gap-1.5 sm:gap-2 truncate">
                <span>Mark: <strong className="text-zinc-200">{isNSE ? '₹' : '$'}{formatPrice(item.lastPrice)}</strong></span>
                <span>•</span>
                <span>Vol: <strong className="text-zinc-200">{isNSE ? `₹${(item.quoteVolume24h / 1e7).toFixed(1)} Cr` : `$${(item.quoteVolume24h / 1e6).toFixed(1)}M`}</strong></span>
              </p>
            </div>
          </div>

          {/* Timeframe Switcher & Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div className="flex items-center p-0.5 sm:p-1 bg-zinc-900 border border-zinc-800 rounded-xl overflow-x-auto max-w-[280px] sm:max-w-none no-scrollbar">
              <span className="text-[10px] sm:text-[11px] font-semibold text-zinc-400 px-1 sm:px-2 flex items-center gap-1">
                <Clock className="w-3 h-3 text-zinc-400" />
                TF:
              </span>
              <div className="flex items-center gap-0.5">
                {TIMEFRAMES.map((tf) => (
                  <button
                    key={tf.value}
                    onClick={() => onTimeframeChange(tf.value)}
                    className={`min-w-[28px] sm:min-w-[32px] px-1.5 sm:px-2 py-0.5 sm:py-1 text-[10px] sm:text-xs font-medium rounded-lg transition ${
                      activeTimeframe === tf.value
                        ? isNSE ? 'bg-blue-500 text-white font-bold' : 'bg-emerald-500 text-zinc-950 font-bold'
                        : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 active:bg-zinc-800'
                    }`}
                  >
                    {tf.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100 border border-zinc-800 transition active:scale-95"
              title="Close chart"
              aria-label="Close chart"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>

        </div>

        {/* Hover Stats Bar (Scrollable / Wrap on mobile) */}
        <div className="px-3 sm:px-6 py-1.5 sm:py-2 bg-zinc-950/80 border-b border-zinc-800/80 flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-xs font-mono overflow-x-auto no-scrollbar">
          {/* Price OHLC */}
          {currentHoverKline && (
            <div className="flex items-center gap-2 sm:gap-3 text-zinc-400 shrink-0">
              <span className="text-zinc-400">{formatTime(currentHoverKline.time)}</span>
              <span>O: <strong className="text-zinc-200">{isNSE ? '₹' : '$'}{formatPrice(currentHoverKline.open)}</strong></span>
              <span>H: <strong className="text-zinc-200">{isNSE ? '₹' : '$'}{formatPrice(currentHoverKline.high)}</strong></span>
              <span>L: <strong className="text-zinc-200">{isNSE ? '₹' : '$'}{formatPrice(currentHoverKline.low)}</strong></span>
              <span>C: <strong className="text-zinc-200">{isNSE ? '₹' : '$'}{formatPrice(currentHoverKline.close)}</strong></span>
            </div>
          )}

          {/* SMI Floating Candle Metrics */}
          {currentHoverSmi && (
            <div className="flex items-center gap-2 sm:gap-3.5 shrink-0">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: currentHoverSmi.isBull ? '#089981' : '#f23645' }} />
                <span className="text-zinc-400">SMI:</span>
                <strong className={currentHoverSmi.isBull ? 'text-emerald-400' : 'text-rose-400'}>
                  {currentHoverSmi.cClose.toFixed(1)}
                </strong>
              </span>
              <span>Signal: <strong className="text-zinc-200">{currentHoverSmi.cOpen.toFixed(1)}</strong></span>
              <span>Gap: <strong className={currentHoverSmi.verticalGap > 0 ? 'text-emerald-400' : currentHoverSmi.verticalGap < 0 ? 'text-rose-400' : 'text-zinc-400'}>
                {currentHoverSmi.verticalGap > 0 ? '+' : ''}{currentHoverSmi.verticalGap.toFixed(1)}
              </strong></span>
            </div>
          )}
        </div>

        {/* Chart Canvas / SVG Container */}
        <div ref={containerRef} className="flex-1 relative bg-zinc-950 p-1 sm:p-2 overflow-hidden select-none touch-none">
          {loading ? (
            <div className="absolute inset-0 flex items-center justify-center gap-2 text-zinc-400 text-sm">
              <RefreshCw className="w-5 h-5 animate-spin text-emerald-400" />
              <span>Computing SMI Floating Candles for {activeTimeframe}...</span>
            </div>
          ) : (
            <svg
              width={dimensions.width}
              height={dimensions.height}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              onTouchStart={handleTouchMove}
              onTouchMove={handleTouchMove}
              className="w-full h-full cursor-crosshair touch-none"
            >
              <defs>
                <linearGradient id="bullGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#089981" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#089981" stopOpacity="0.3" />
                </linearGradient>
                <linearGradient id="bearGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f23645" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#f23645" stopOpacity="0.3" />
                </linearGradient>
              </defs>

              {/* ----------------- PANE 1: PRICE CANDLESTICKS ----------------- */}
              
              {/* Price Gridlines & Labels */}
              {[0, 0.25, 0.5, 0.75, 1].map((pct, i) => {
                const p = adjMinPrice + pct * adjPriceRange;
                const y = topPadding + priceHeight - pct * priceHeight;
                return (
                  <g key={`pgrid-${i}`}>
                    <line x1={0} y1={y} x2={chartWidth} y2={y} stroke="#27272a" strokeDasharray="3,3" strokeWidth="0.8" />
                    <text x={chartWidth + 6} y={y + 3.5} fill="#71717a" fontSize="10" fontFamily="monospace">
                      {isNSE ? '₹' : '$'}{formatPrice(p)}
                    </text>
                  </g>
                );
              })}

              {/* Price Candlesticks */}
              {klines.map((k, idx) => {
                const x = idx * slotWidth + (slotWidth - barWidth) / 2;
                const centerX = idx * slotWidth + slotWidth / 2;
                const isBull = k.close >= k.open;
                const color = isBull ? '#089981' : '#f23645';

                const yHigh = getPriceY(k.high);
                const yLow = getPriceY(k.low);
                const yOpen = getPriceY(k.open);
                const yClose = getPriceY(k.close);

                const candleTop = Math.min(yOpen, yClose);
                const candleBottom = Math.max(yOpen, yClose);
                const candleHeight = Math.max(1.5, candleBottom - candleTop);

                return (
                  <g key={`kline-${idx}`}>
                    {/* Wick */}
                    <line x1={centerX} y1={yHigh} x2={centerX} y2={yLow} stroke={color} strokeWidth="1.2" />
                    {/* Body */}
                    <rect x={x} y={candleTop} width={barWidth} height={candleHeight} fill={color} />
                  </g>
                );
              })}

              {/* Price Pane Label */}
              <text x={10} y={topPadding + 14} fill="#a1a1aa" fontSize="11" fontWeight="bold">
                {item.symbol} Price ({activeTimeframe})
              </text>

              {/* Divider between Price and SMI */}
              <line x1={0} y1={smiTopY - 18} x2={dimensions.width} y2={smiTopY - 18} stroke="#3f3f46" strokeWidth="1" />
              
              {/* ----------------- PANE 2: SMI WICKLESS FLOATING CANDLES ----------------- */}
              
              {/* SMI Reference Levels */}
              
              {/* 70 Overbought (Dashed Red) */}
              <g>
                <line x1={0} y1={getSmiY(70)} x2={chartWidth} y2={getSmiY(70)} stroke="#f23645" strokeOpacity="0.6" strokeDasharray="4,4" strokeWidth="1" />
                <text x={chartWidth + 6} y={getSmiY(70) + 3} fill="#f23645" fontSize="10" fontFamily="monospace" fontWeight="bold">
                  70 OB
                </text>
              </g>

              {/* 50 Mid Line (Dotted Gray) */}
              <g>
                <line x1={0} y1={getSmiY(50)} x2={chartWidth} y2={getSmiY(50)} stroke="#71717a" strokeOpacity="0.5" strokeDasharray="2,3" strokeWidth="1" />
                <text x={chartWidth + 6} y={getSmiY(50) + 3} fill="#71717a" fontSize="10" fontFamily="monospace">
                  50 Mid
                </text>
              </g>

              {/* 30 Oversold (Dashed Green) */}
              <g>
                <line x1={0} y1={getSmiY(30)} x2={chartWidth} y2={getSmiY(30)} stroke="#089981" strokeOpacity="0.6" strokeDasharray="4,4" strokeWidth="1" />
                <text x={chartWidth + 6} y={getSmiY(30) + 3} fill="#089981" fontSize="10" fontFamily="monospace" fontWeight="bold">
                  30 OS
                </text>
              </g>

              {/* 0 Zero Base (Solid Gray) */}
              <g>
                <line x1={0} y1={getSmiY(0)} x2={chartWidth} y2={getSmiY(0)} stroke="#52525b" strokeOpacity="0.7" strokeWidth="1" />
                <text x={chartWidth + 6} y={getSmiY(0) + 3} fill="#71717a" fontSize="10" fontFamily="monospace">
                  0 Base
                </text>
              </g>

              {/* SMI Wickless Floating Candles */}
              {smiCandles.map((sc, idx) => {
                const x = idx * slotWidth + (slotWidth - barWidth) / 2;
                const centerX = idx * slotWidth + slotWidth / 2;

                const yOpen = getSmiY(sc.cOpen);
                const yClose = getSmiY(sc.cClose);

                const topY = Math.min(yOpen, yClose);
                const bottomY = Math.max(yOpen, yClose);
                const barHeight = Math.max(2, bottomY - topY);

                const isBull = sc.isBull;
                const color = isBull ? '#089981' : '#f23645';

                // Gap connector line to previous candle if vertical gap exists
                const prevCandle = idx > 0 ? smiCandles[idx - 1] : null;
                let gapLine = null;
                if (prevCandle && sc.gapType !== 'OVERLAP' && sc.gapType !== 'NONE') {
                  const prevCenterX = (idx - 1) * slotWidth + slotWidth / 2;
                  const prevYClose = getSmiY(prevCandle.cClose);
                  gapLine = (
                    <line
                      x1={prevCenterX}
                      y1={prevYClose}
                      x2={centerX}
                      y2={yOpen}
                      stroke={sc.gapType === 'GAP_UP' ? '#089981' : '#f23645'}
                      strokeOpacity="0.4"
                      strokeDasharray="1,2"
                      strokeWidth="1"
                    />
                  );
                }

                return (
                  <g key={`smi-${idx}`}>
                    {gapLine}
                    {/* WICKLESS FLOATING CANDLE BODY */}
                    <rect
                      x={x}
                      y={topY}
                      width={barWidth}
                      height={barHeight}
                      fill={color}
                      stroke={color}
                      strokeWidth="0.8"
                      rx={0.5}
                    />
                  </g>
                );
              })}

              {/* SMI Pane Label */}
              <text x={10} y={smiTopY - 4} fill="#10b981" fontSize="11" fontWeight="bold">
                Stochastic Momentum Index (Wickless Floating Candles) [%K={config.lengthK}, %D={config.lengthD}, EMA={config.lengthEMA}]
              </text>

              {/* Crosshair Cursor */}
              {hoverIndex !== null && (
                <g>
                  {/* Vertical cursor line across both panes */}
                  <line
                    x1={hoverIndex * slotWidth + slotWidth / 2}
                    y1={topPadding}
                    x2={hoverIndex * slotWidth + slotWidth / 2}
                    y2={smiTopY + smiHeight}
                    stroke="#a1a1aa"
                    strokeOpacity="0.4"
                    strokeDasharray="2,2"
                    strokeWidth="1"
                  />
                </g>
              )}

            </svg>
          )}
        </div>

        {/* Footer Interpretation Guide */}
        <div className="px-4 sm:px-6 py-2.5 bg-zinc-950 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-400">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-[#089981] rounded-sm" />
              <span>Bullish Candle (cClose &gt;= cOpen)</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-[#f23645] rounded-sm" />
              <span>Bearish Candle (cClose &lt; cOpen)</span>
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 text-zinc-400">
              <Info className="w-3.5 h-3.5 text-zinc-400" />
              <span>Vertical gaps between floating candles rank momentum bursts</span>
            </span>
          </div>

          <div className="font-mono text-zinc-400">
            Pine Script® v6 Math • Rescaled 0–100
          </div>
        </div>

      </div>
    </div>
  );
};
