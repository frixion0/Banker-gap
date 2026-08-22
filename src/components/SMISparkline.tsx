import React from 'react';
import { SMICandle } from '../types';

interface SMISparklineProps {
  candles: SMICandle[];
  width?: number;
  height?: number;
}

export const SMISparkline: React.FC<SMISparklineProps> = ({
  candles,
  width = 110,
  height = 34,
}) => {
  if (!candles || candles.length === 0) {
    return <div className="w-[110px] h-[34px] bg-zinc-900/50 rounded flex items-center justify-center text-[10px] text-zinc-600">No data</div>;
  }

  const count = candles.length;
  const paddingX = 4;
  const paddingY = 3;
  const drawWidth = width - paddingX * 2;
  const drawHeight = height - paddingY * 2;

  // SMI scale is strict 0 to 100
  const minY = 0;
  const maxY = 100;

  const getY = (val: number) => {
    const clamped = Math.max(0, Math.min(100, val));
    return paddingY + drawHeight - (clamped / (maxY - minY)) * drawHeight;
  };

  const candleSlotWidth = drawWidth / Math.max(1, count);
  const candleBodyWidth = Math.max(2.5, Math.min(6, candleSlotWidth * 0.75));

  // Reference lines: 70 (Overbought), 50 (Mid), 30 (Oversold)
  const y70 = getY(70);
  const y50 = getY(50);
  const y30 = getY(30);

  return (
    <div className="relative inline-flex items-center" title="SMI Wickless Floating Candles Sparkline (0-100)">
      <svg width={width} height={height} className="overflow-visible rounded bg-zinc-950/60 border border-zinc-850/80">
        {/* Reference levels */}
        <line x1={paddingX} y1={y70} x2={width - paddingX} y2={y70} stroke="#f23645" strokeOpacity="0.25" strokeDasharray="2,2" strokeWidth="0.8" />
        <line x1={paddingX} y1={y50} x2={width - paddingX} y2={y50} stroke="#71717a" strokeOpacity="0.2" strokeDasharray="1,2" strokeWidth="0.8" />
        <line x1={paddingX} y1={y30} x2={width - paddingX} y2={y30} stroke="#089981" strokeOpacity="0.25" strokeDasharray="2,2" strokeWidth="0.8" />

        {/* Floating Wickless Candles */}
        {candles.map((candle, idx) => {
          const x = paddingX + idx * candleSlotWidth + (candleSlotWidth - candleBodyWidth) / 2;
          const yOpen = getY(candle.cOpen);
          const yClose = getY(candle.cClose);
          
          const topY = Math.min(yOpen, yClose);
          const bottomY = Math.max(yOpen, yClose);
          const barHeight = Math.max(1.8, bottomY - topY);
          
          const isBull = candle.isBull;
          const color = isBull ? '#089981' : '#f23645';

          return (
            <g key={idx}>
              {/* Floating Wickless Candle Body */}
              <rect
                x={x}
                y={topY}
                width={candleBodyWidth}
                height={barHeight}
                fill={color}
                rx={0.6}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
};
