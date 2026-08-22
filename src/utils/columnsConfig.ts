import { TableColumn, WorkspacePreset, SMIConfig } from '../types';
import { DEFAULT_SMI_CONFIG } from './smiCalculator';

export const DEFAULT_CRYPTO_COLUMNS: TableColumn[] = [
  {
    id: 'symbol',
    label: 'Crypto Future',
    shortLabel: 'Pair',
    isVisible: true,
    isSticky: true,
    sortField: 'symbol',
    description: 'Contract base asset, ticker & watchlist toggle',
    category: 'core',
    minWidth: '150px',
    align: 'left',
  },
  {
    id: 'price',
    label: 'Price / 24h Change',
    shortLabel: 'Price',
    isVisible: true,
    sortField: 'priceChangePercent24h',
    description: 'Last mark price and 24-hour percentage change',
    category: 'market',
    minWidth: '120px',
    align: 'right',
  },
  {
    id: 'sparkline',
    label: 'SMI Floating Candles (0–100)',
    shortLabel: 'Sparkline',
    isVisible: true,
    description: 'Mini candlestick preview of recent floating SMI bars and envelope gaps',
    category: 'smi',
    minWidth: '180px',
    align: 'center',
  },
  {
    id: 'currentSMI',
    label: 'SMI Level (0-100)',
    shortLabel: 'SMI',
    isVisible: true,
    sortField: 'currentSMI',
    description: 'Latest stochastic momentum index level (cClose vs cOpen)',
    category: 'smi',
    minWidth: '115px',
    align: 'right',
  },
  {
    id: 'gapRank',
    label: 'Candle Gap (Rank)',
    shortLabel: 'Gap Rank',
    isVisible: true,
    sortField: 'gapRank',
    description: 'Pine Script floating candle detachment score (Gap Up / Gap Down)',
    category: 'gap',
    minWidth: '145px',
    align: 'right',
  },
  {
    id: 'lastGap',
    label: 'Gap Recency',
    shortLabel: 'Recency',
    isVisible: true,
    sortField: 'lastGapCandlesAgo',
    description: 'How many candles ago the most recent vertical gap occurred (0 = Fresh Active)',
    category: 'gap',
    minWidth: '110px',
    align: 'center',
  },
  {
    id: 'bodySpread',
    label: 'Body Spread',
    shortLabel: 'Spread',
    isVisible: true,
    sortField: 'bodySpread',
    description: 'Signed floating candle body height (cClose - cOpen)',
    category: 'smi',
    minWidth: '110px',
    align: 'right',
  },
  {
    id: 'signalState',
    label: 'SMI Signal State',
    shortLabel: 'Signal',
    isVisible: true,
    description: 'Overbought, Oversold, Crossover, Crossunder or Momentum status',
    category: 'smi',
    minWidth: '130px',
    align: 'center',
  },
  {
    id: 'volume',
    label: '24h Vol (USDT)',
    shortLabel: 'Volume',
    isVisible: true,
    sortField: 'quoteVolume24h',
    description: '24-hour total traded turnover in USDT',
    category: 'market',
    minWidth: '110px',
    align: 'right',
  },
  {
    id: 'highLow',
    label: '24h High / Low',
    shortLabel: '24h Range',
    isVisible: false,
    description: 'Highest and lowest price traded over the past 24 hours',
    category: 'market',
    minWidth: '120px',
    align: 'right',
  },
  {
    id: 'actions',
    label: 'Chart',
    shortLabel: 'Action',
    isVisible: true,
    description: 'Open full interactive SMI Candlestick chart drawer',
    category: 'core',
    minWidth: '70px',
    align: 'right',
  },
];

export const DEFAULT_NSE_COLUMNS: TableColumn[] = [
  {
    id: 'symbol',
    label: 'Instrument & Sector',
    shortLabel: 'Stock',
    isVisible: true,
    isSticky: true,
    sortField: 'symbol',
    description: 'Company name, NSE symbol, sector & watchlist toggle',
    category: 'core',
    minWidth: '180px',
    align: 'left',
  },
  {
    id: 'price',
    label: 'Price & Daily %',
    shortLabel: 'Price (₹)',
    isVisible: true,
    sortField: 'priceChangePercent24h',
    description: 'Spot/Future price in INR and day percentage gain/loss',
    category: 'market',
    minWidth: '125px',
    align: 'right',
  },
  {
    id: 'sparkline',
    label: '16-Bar Trend',
    shortLabel: 'Trend',
    isVisible: true,
    description: 'Mini candlestick preview of recent floating SMI candles',
    category: 'smi',
    minWidth: '160px',
    align: 'center',
  },
  {
    id: 'currentSMI',
    label: 'SMI Float Candle',
    shortLabel: 'SMI Level',
    isVisible: true,
    sortField: 'currentSMI',
    description: 'Current SMI Close (0–100 rescaled momentum value)',
    category: 'smi',
    minWidth: '115px',
    align: 'right',
  },
  {
    id: 'gapRank',
    label: 'Floating Gap Rank',
    shortLabel: 'Gap Rank',
    isVisible: true,
    sortField: 'gapRank',
    description: 'Pine Script v6 algorithmic gap ranking score',
    category: 'gap',
    minWidth: '140px',
    align: 'right',
  },
  {
    id: 'lastGap',
    label: 'Gap Recency',
    shortLabel: 'Recency',
    isVisible: true,
    sortField: 'lastGapCandlesAgo',
    description: 'Candles ago when gap detachment occurred (0 = Fresh Active)',
    category: 'gap',
    minWidth: '110px',
    align: 'center',
  },
  {
    id: 'bodySpread',
    label: 'Body Momentum',
    shortLabel: 'Spread',
    isVisible: true,
    sortField: 'bodySpread',
    description: 'Candle body width (cClose - cOpen) showing directional thrust',
    category: 'smi',
    minWidth: '115px',
    align: 'right',
  },
  {
    id: 'signalState',
    label: 'Signal State',
    shortLabel: 'Signal',
    isVisible: true,
    description: 'Bull/Bear cross, Overbought (>70), Oversold (<30)',
    category: 'smi',
    minWidth: '115px',
    align: 'center',
  },
  {
    id: 'sector',
    label: 'Sector & Segment',
    shortLabel: 'Sector',
    isVisible: false,
    description: 'Nifty 50, Bank Nifty, IT, Auto, Metals, Pharma category',
    category: 'market',
    minWidth: '110px',
    align: 'center',
  },
  {
    id: 'turnover',
    label: 'Turnover / Lot',
    shortLabel: 'Turnover',
    isVisible: true,
    sortField: 'quoteVolume24h',
    description: 'Estimated traded turnover in Crores (₹ Cr) & lot contract size',
    category: 'derivatives',
    minWidth: '120px',
    align: 'right',
  },
  {
    id: 'oi',
    label: 'OI & Buildup',
    shortLabel: 'OI Buildup',
    isVisible: false,
    sortField: 'openInterest',
    description: 'Open Interest change and derivative buildup (Long/Short Buildup)',
    category: 'derivatives',
    minWidth: '130px',
    align: 'center',
  },
  {
    id: 'actions',
    label: 'Interactive Chart',
    shortLabel: 'Chart',
    isVisible: true,
    description: 'Open full interactive candlestick chart modal',
    category: 'core',
    minWidth: '70px',
    align: 'right',
  },
];

export const BUILTIN_WORKSPACE_PRESETS: WorkspacePreset[] = [
  {
    id: 'preset-fresh-gap-scalper',
    name: '⚡ Fresh Gap Scalper (5m)',
    description: 'Focuses on newly formed active candle gaps with high momentum for fast execution.',
    isBuiltIn: true,
    createdAt: 1700000000000,
    marketMode: 'CRYPTO',
    timeframe: '5m',
    smiConfig: { ...DEFAULT_SMI_CONFIG, lengthK: 35, lengthD: 2, lengthEMA: 3 },
    sortField: 'gapRank',
    sortDirection: 'desc',
    activeCategory: 'FRESH_GAP',
    gapFilter: {
      freshOnly: true,
      maxCandlesAgo: 1,
      minGapSize: 0,
      gapDirection: 'ALL',
    },
    cryptoColumns: DEFAULT_CRYPTO_COLUMNS.map(c => ({
      ...c,
      isVisible: ['symbol', 'price', 'sparkline', 'currentSMI', 'gapRank', 'lastGap', 'bodySpread', 'actions'].includes(c.id)
    })),
    nseColumns: DEFAULT_NSE_COLUMNS,
    layoutWidth: 'wide',
    autoRefreshInterval: 10,
    minVolume: 0,
  },
  {
    id: 'preset-momentum-breakout',
    name: '📈 Bullish Momentum (15m)',
    description: 'Ranks instruments by strong positive body spread (cClose >> cOpen) and upward gaps.',
    isBuiltIn: true,
    createdAt: 1700000000001,
    marketMode: 'CRYPTO',
    timeframe: '15m',
    smiConfig: { ...DEFAULT_SMI_CONFIG, lengthK: 35, lengthD: 2, lengthEMA: 3 },
    sortField: 'bodySpread',
    sortDirection: 'desc',
    activeCategory: 'BULL_SPREAD',
    gapFilter: {
      freshOnly: false,
      maxCandlesAgo: 3,
      minGapSize: 0.5,
      gapDirection: 'GAP_UP',
    },
    cryptoColumns: DEFAULT_CRYPTO_COLUMNS,
    nseColumns: DEFAULT_NSE_COLUMNS,
    layoutWidth: 'wide',
    autoRefreshInterval: 10,
    minVolume: 0,
  },
  {
    id: 'preset-reversal-hunter',
    name: '🎯 Overbought/Oversold Reversals (1H)',
    description: 'Scans for exhaustion extremes (>70 Overbought, <30 Oversold) with impending crossovers.',
    isBuiltIn: true,
    createdAt: 1700000000002,
    marketMode: 'CRYPTO',
    timeframe: '1h',
    smiConfig: { ...DEFAULT_SMI_CONFIG, lengthK: 35, lengthD: 2, lengthEMA: 3, overbought: 70, oversold: 30 },
    sortField: 'currentSMI',
    sortDirection: 'desc',
    activeCategory: 'OVERBOUGHT',
    gapFilter: {
      freshOnly: false,
      maxCandlesAgo: null,
      minGapSize: 0,
      gapDirection: 'ALL',
    },
    cryptoColumns: DEFAULT_CRYPTO_COLUMNS,
    nseColumns: DEFAULT_NSE_COLUMNS,
    layoutWidth: 'wide',
    autoRefreshInterval: 30,
    minVolume: 0,
  },
  {
    id: 'preset-nse-heavyweights',
    name: '🇮🇳 NSE F&O Heavyweight Leaders (Daily)',
    description: 'Analyzes Nifty 50 and F&O heavyweight stocks with daily timeframe and volume turnover.',
    isBuiltIn: true,
    createdAt: 1700000000003,
    marketMode: 'NSE',
    timeframe: '1d',
    smiConfig: { ...DEFAULT_SMI_CONFIG, lengthK: 35, lengthD: 2, lengthEMA: 3 },
    sortField: 'quoteVolume24h',
    sortDirection: 'desc',
    activeCategory: 'ALL',
    gapFilter: {
      freshOnly: false,
      maxCandlesAgo: null,
      minGapSize: 0,
      gapDirection: 'ALL',
    },
    cryptoColumns: DEFAULT_CRYPTO_COLUMNS,
    nseColumns: DEFAULT_NSE_COLUMNS.map(c => ({
      ...c,
      isVisible: ['symbol', 'price', 'sparkline', 'currentSMI', 'gapRank', 'turnover', 'oi', 'actions'].includes(c.id)
    })),
    layoutWidth: 'wide',
    autoRefreshInterval: 10,
    minVolume: 0,
    nseSector: 'NIFTY50',
  }
];

export function getSavedCryptoColumns(): TableColumn[] {
  try {
    const saved = localStorage.getItem('crypto_custom_columns');
    if (saved) {
      const parsed: TableColumn[] = JSON.parse(saved);
      // Merge with default columns in case new columns were added
      const existingIds = new Set(parsed.map(c => c.id));
      const missing = DEFAULT_CRYPTO_COLUMNS.filter(c => !existingIds.has(c.id));
      return [...parsed, ...missing];
    }
  } catch (e) {
    console.error('Failed to load saved crypto columns', e);
  }
  return DEFAULT_CRYPTO_COLUMNS;
}

export function getSavedNSEColumns(): TableColumn[] {
  try {
    const saved = localStorage.getItem('nse_custom_columns');
    if (saved) {
      const parsed: TableColumn[] = JSON.parse(saved);
      const existingIds = new Set(parsed.map(c => c.id));
      const missing = DEFAULT_NSE_COLUMNS.filter(c => !existingIds.has(c.id));
      return [...parsed, ...missing];
    }
  } catch (e) {
    console.error('Failed to load saved nse columns', e);
  }
  return DEFAULT_NSE_COLUMNS;
}

export function saveCryptoColumns(columns: TableColumn[]): void {
  try {
    localStorage.setItem('crypto_custom_columns', JSON.stringify(columns));
  } catch (e) {
    console.error('Failed to save crypto columns', e);
  }
}

export function saveNSEColumns(columns: TableColumn[]): void {
  try {
    localStorage.setItem('nse_custom_columns', JSON.stringify(columns));
  } catch (e) {
    console.error('Failed to save nse columns', e);
  }
}

export function getSavedPresets(): WorkspacePreset[] {
  try {
    const saved = localStorage.getItem('smi_saved_workspace_presets');
    if (saved) {
      const userPresets: WorkspacePreset[] = JSON.parse(saved);
      return [...BUILTIN_WORKSPACE_PRESETS, ...userPresets];
    }
  } catch (e) {
    console.error('Failed to load saved presets', e);
  }
  return BUILTIN_WORKSPACE_PRESETS;
}

export function saveCustomPreset(
  name: string,
  settings: {
    marketMode: any;
    timeframe: any;
    smiConfig: any;
    sortField: any;
    sortDirection: any;
    activeCategory: any;
    gapFilter: any;
    cryptoColumns: TableColumn[];
    nseColumns: TableColumn[];
    layoutWidth: any;
    autoRefreshInterval: number;
    minVolume: number;
    nseSector?: any;
  },
  description?: string
): WorkspacePreset {
  const newPreset: WorkspacePreset = {
    id: `preset-custom-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    name,
    description: description || `Saved ${settings.marketMode} view with ${settings.timeframe} TF and custom settings`,
    isBuiltIn: false,
    createdAt: Date.now(),
    marketMode: settings.marketMode,
    timeframe: settings.timeframe,
    smiConfig: { ...settings.smiConfig },
    sortField: settings.sortField,
    sortDirection: settings.sortDirection,
    activeCategory: settings.activeCategory,
    gapFilter: { ...settings.gapFilter },
    cryptoColumns: [...settings.cryptoColumns],
    nseColumns: [...settings.nseColumns],
    layoutWidth: settings.layoutWidth,
    autoRefreshInterval: settings.autoRefreshInterval,
    minVolume: settings.minVolume,
    nseSector: settings.nseSector,
  };

  try {
    const existingStr = localStorage.getItem('smi_saved_workspace_presets');
    const existing: WorkspacePreset[] = existingStr ? JSON.parse(existingStr) : [];
    const updated = [newPreset, ...existing];
    localStorage.setItem('smi_saved_workspace_presets', JSON.stringify(updated));
  } catch (e) {
    console.error('Failed to persist custom preset', e);
  }

  return newPreset;
}

export function deleteCustomPreset(presetId: string): void {
  try {
    const existingStr = localStorage.getItem('smi_saved_workspace_presets');
    if (existingStr) {
      const existing: WorkspacePreset[] = JSON.parse(existingStr);
      const filtered = existing.filter(p => p.id !== presetId);
      localStorage.setItem('smi_saved_workspace_presets', JSON.stringify(filtered));
    }
  } catch (e) {
    console.error('Failed to delete custom preset', e);
  }
}

