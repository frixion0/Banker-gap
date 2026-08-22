import React, { useState } from 'react';
import { SMICandle } from '../types';

interface SMISparklineProps {
  candles: SMICandle[];
  width?: number;
  height?: number;
  showLabels?: boolean;
}

export const SMISparkline: React.FC<SMISparklineProps> = ({
  candles,
  width = 150,
  height = 42,
  showLabels = true,
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  if (!candles || candles.length === 0) {
    return (
      <div 
        style={{ width: `${width}px`, height: `${height}px` }} 
        className="bg-zinc-900/50 rounded-lg flex items-center justify-center text-[10px] text-zinc-600 border border-zinc-800/60"
      >
        No data
      </div>
    );
  }

  const count = candles.length;
  const paddingX = 6;
  const paddingRight = showLabels ? 22 : 6;
  const paddingY = 4;
  const drawWidth = width - paddingX - paddingRight;
  const drawHeight = height - paddingY * 2;

  // SMI scale is strict 0 to 100
  const minY = 0;
  const maxY = 100;

  const getY = (val: number) => {
    const clamped = Math.max(0, Math.min(100, val));
    return paddingY + drawHeight - (clamped / (maxY - minY)) * drawHeight;
  };

  const candleSlotWidth = drawWidth / Math.max(1, count);
  const candleBodyWidth = Math.max(3.2, Math.min(7, candleSlotWidth * 0.75));

  // Reference lines: 70 (Overbought), 50 (Mid), 30 (Oversold)
  const y70 = getY(70);
  const y50 = getY(50);
  const y30 = getY(30);

  const hoveredCandle = hoveredIndex !== null ? candles[hoveredIndex] : null;

  return (
    <div 
      className="relative inline-flex items-center group/sparkline select-none" 
      title="SMI Wickless Floating Candles (0-100)"
    >
      <svg 
        width={width} 
        height={height} 
        className="overflow-visible rounded-lg bg-zinc-950/80 border border-zinc-800 shadow-inner"
        onMouseLeave={() => setHoveredIndex(null)}
      >
        {/* Background Zone Shading */}
        {/* Overbought zone > 70 */}
        <rect 
          x={paddingX} 
          y={paddingY} 
          width={drawWidth} 
          height={Math.max(0, y70 - paddingY)} 
          fill="#f43f5e" 
          fillOpacity="0.06" 
        />
        {/* Oversold zone < 30 */}
        <rect 
          x={paddingX} 
          y={y30} 
          width={drawWidth} 
          height={Math.max(0, (paddingY + drawHeight) - y30)} 
          fill="#10b981" 
          fillOpacity="0.06" 
        />

        {/* Reference levels */}
        {/* 70 Level */}
        <line 
          x1={paddingX} 
          y1={y70} 
          x2={paddingX + drawWidth} 
          y2={y70} 
          stroke="#f43f5e" 
          strokeOpacity="0.35" 
          strokeDasharray="2,2" 
          strokeWidth="0.9" 
        />
        {/* 50 Level */}
        <line 
          x1={paddingX} 
          y1={y50} 
          x2={paddingX + drawWidth} 
          y2={y50} 
          stroke="#71717a" 
          strokeOpacity="0.3" 
          strokeDasharray="1,2" 
          strokeWidth="0.8" 
        />
        {/* 30 Level */}
        <line 
          x1={paddingX} 
          y1={y30} 
          x2={paddingX + drawWidth} 
          y2={y30} 
          stroke="#10b981" 
          strokeOpacity="0.35" 
          strokeDasharray="2,2" 
          strokeWidth="0.9" 
        />

        {/* Right side labels */}
        {showLabels && (
          <g className="text-[8px] font-mono select-none" fill="#71717a">
            <text x={width - 18} y={y70 + 2.5} fill="#f43f5e" fillOpacity="0.7">70</text>
            <text x={width - 18} y={y50 + 2.5} fill="#71717a" fillOpacity="0.6">50</text>
            <text x={width - 18} y={y30 + 2.5} fill="#10b981" fillOpacity="0.7">30</text>
          </g>
        )}

        {/* Floating Wickless Candles */}
        {candles.map((candle, idx) => {
          const x = paddingX + idx * candleSlotWidth + (candleSlotWidth - candleBodyWidth) / 2;
          const yOpen = getY(candle.cOpen);
          const yClose = getY(candle.cClose);
          
          const topY = Math.min(yOpen, yClose);
          const bottomY = Math.max(yOpen, yClose);
          const barHeight = Math.max(2.2, bottomY - topY);
          
          const isBull = candle.isBull;
          const color = isBull ? '#10b981' : '#f43f5e';
          const isHovered = hoveredIndex === idx;

          return (
            <g 
              key={idx}
              onMouseEnter={() => setHoveredIndex(idx)}
              className="cursor-crosshair"
            >
              {/* Invisible touch/hover target */}
              <rect
                x={paddingX + idx * candleSlotWidth}
                y={paddingY}
                width={candleSlotWidth}
                height={drawHeight}
                fill="transparent"
              />

              {/* Floating Wickless Candle Body */}
              <rect
                x={x}
                y={topY}
                width={candleBodyWidth}
                height={barHeight}
                fill={color}
                opacity={hoveredIndex === null || isHovered ? 1 : 0.45}
                rx={1}
                className="transition-opacity"
              />

              {/* Highlight outline if hovered */}
              {isHovered && (
                <rect
                  x={x - 1}
                  y={topY - 1}
                  width={candleBodyWidth + 2}
                  height={barHeight + 2}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="1"
                  rx={1.5}
                />
              )}
            </g>
          );
        })}
      </svg>

      {/* Floating Mini Tooltip when hovering over a specific bar */}
      {hoveredCandle && (
        <div 
          className="absolute -top-7 left-1/2 -translate-x-1/2 bg-zinc-900/95 border border-zinc-700 text-zinc-100 text-[10px] font-mono px-2 py-0.5 rounded shadow-lg pointer-events-none whitespace-nowrap z-20 flex items-center gap-1.5"
        >
          <span className={hoveredCandle.isBull ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
            {hoveredCandle.isBull ? '▲ Bull' : '▼ Bear'}
          </span>
          <span className="text-zinc-400">O:{hoveredCandle.cOpen.toFixed(1)}</span>
          <span className="text-zinc-300">C:{hoveredCandle.cClose.toFixed(1)}</span>
        </div>
      )}
    </div>
  );
};
