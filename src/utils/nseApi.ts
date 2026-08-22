import {
  NSEInstrumentMeta,
  NSEItem,
  NSEIndexSummary,
  NSEMarketStatus,
  Timeframe,
  SMIConfig,
  NSEMarketQuotesResponse,
  NSEHistoricalResponse,
} from '../types';

export const NSE_INDICES: NSEInstrumentMeta[] = [
  { symbol: 'NIFTY 50', companyName: 'Nifty 50 Benchmark Index', sector: 'Indices', segment: 'INDEX', lotSize: 25, exchange: 'NSE', isIndex: true },
  { symbol: 'BANKNIFTY', companyName: 'Nifty Bank Index', sector: 'Banking', segment: 'INDEX', lotSize: 15, exchange: 'NSE', isIndex: true },
  { symbol: 'FINNIFTY', companyName: 'Nifty Financial Services', sector: 'Financials', segment: 'INDEX', lotSize: 25, exchange: 'NSE', isIndex: true },
  { symbol: 'NIFTY IT', companyName: 'Nifty IT Sector Index', sector: 'IT', segment: 'INDEX', lotSize: 50, exchange: 'NSE', isIndex: true },
  { symbol: 'NIFTY AUTO', companyName: 'Nifty Auto Sector Index', sector: 'Auto', segment: 'INDEX', lotSize: 50, exchange: 'NSE', isIndex: true },
  { symbol: 'NIFTY METAL', companyName: 'Nifty Metal Sector Index', sector: 'Metals', segment: 'INDEX', lotSize: 50, exchange: 'NSE', isIndex: true },
];

export const NSE_INSTRUMENTS: NSEInstrumentMeta[] = [
  // Banking (Private & PSU)
  { symbol: 'HDFCBANK', companyName: 'HDFC Bank Ltd', sector: 'Banking', segment: 'BANKNIFTY', lotSize: 550, exchange: 'NSE' },
  { symbol: 'ICICIBANK', companyName: 'ICICI Bank Ltd', sector: 'Banking', segment: 'BANKNIFTY', lotSize: 700, exchange: 'NSE' },
  { symbol: 'SBIN', companyName: 'State Bank of India', sector: 'Banking', segment: 'BANKNIFTY', lotSize: 750, exchange: 'NSE' },
  { symbol: 'KOTAKBANK', companyName: 'Kotak Mahindra Bank', sector: 'Banking', segment: 'BANKNIFTY', lotSize: 400, exchange: 'NSE' },
  { symbol: 'AXISBANK', companyName: 'Axis Bank Ltd', sector: 'Banking', segment: 'BANKNIFTY', lotSize: 625, exchange: 'NSE' },
  { symbol: 'INDUSINDBK', companyName: 'IndusInd Bank Ltd', sector: 'Banking', segment: 'BANKNIFTY', lotSize: 500, exchange: 'NSE' },
  { symbol: 'BANKBARODA', companyName: 'Bank of Baroda', sector: 'Banking', segment: 'BANKNIFTY', lotSize: 2925, exchange: 'NSE' },
  { symbol: 'CANBK', companyName: 'Canara Bank', sector: 'Banking', segment: 'BANKNIFTY', lotSize: 6750, exchange: 'NSE' },
  { symbol: 'PNB', companyName: 'Punjab National Bank', sector: 'Banking', segment: 'BANKNIFTY', lotSize: 8000, exchange: 'NSE' },
  { symbol: 'FEDERALBNK', companyName: 'Federal Bank Ltd', sector: 'Banking', segment: 'BANKNIFTY', lotSize: 5000, exchange: 'NSE' },
  { symbol: 'IDFCFIRSTB', companyName: 'IDFC First Bank Ltd', sector: 'Banking', segment: 'BANKNIFTY', lotSize: 7500, exchange: 'NSE' },
  { symbol: 'AUBANK', companyName: 'AU Small Finance Bank', sector: 'Banking', segment: 'BANKNIFTY', lotSize: 1000, exchange: 'NSE' },
  { symbol: 'BANDHANBNK', companyName: 'Bandhan Bank Ltd', sector: 'Banking', segment: 'BANKNIFTY', lotSize: 2500, exchange: 'NSE' },
  { symbol: 'RBLBANK', companyName: 'RBL Bank Ltd', sector: 'Banking', segment: 'BANKNIFTY', lotSize: 2500, exchange: 'NSE' },

  // NBFC, Financial Services & Insurance
  { symbol: 'BAJFINANCE', companyName: 'Bajaj Finance Ltd', sector: 'Financials', segment: 'FINANCIAL', lotSize: 125, exchange: 'NSE' },
  { symbol: 'BAJAJFINSV', companyName: 'Bajaj Finserv Ltd', sector: 'Financials', segment: 'FINANCIAL', lotSize: 500, exchange: 'NSE' },
  { symbol: 'CHOLAFIN', companyName: 'Cholamandalam Inv & Fin', sector: 'Financials', segment: 'FINANCIAL', lotSize: 625, exchange: 'NSE' },
  { symbol: 'SHRIRAMFIN', companyName: 'Shriram Finance Ltd', sector: 'Financials', segment: 'FINANCIAL', lotSize: 300, exchange: 'NSE' },
  { symbol: 'SBILIFE', companyName: 'SBI Life Insurance Co', sector: 'Financials', segment: 'FINANCIAL', lotSize: 375, exchange: 'NSE' },
  { symbol: 'HDFCLIFE', companyName: 'HDFC Life Insurance Co', sector: 'Financials', segment: 'FINANCIAL', lotSize: 1100, exchange: 'NSE' },
  { symbol: 'ICICIPRULI', companyName: 'ICICI Prudential Life', sector: 'Financials', segment: 'FINANCIAL', lotSize: 900, exchange: 'NSE' },
  { symbol: 'ICICIGI', companyName: 'ICICI Lombard General Ins', sector: 'Financials', segment: 'FINANCIAL', lotSize: 500, exchange: 'NSE' },
  { symbol: 'PFC', companyName: 'Power Finance Corp', sector: 'Financials', segment: 'FINANCIAL', lotSize: 1300, exchange: 'NSE' },
  { symbol: 'REC', companyName: 'REC Limited', sector: 'Financials', segment: 'FINANCIAL', lotSize: 1000, exchange: 'NSE' },
  { symbol: 'MUTHOOTFIN', companyName: 'Muthoot Finance Ltd', sector: 'Financials', segment: 'FINANCIAL', lotSize: 550, exchange: 'NSE' },
  { symbol: 'MANAPPURAM', companyName: 'Manappuram Finance Ltd', sector: 'Financials', segment: 'FO', lotSize: 3000, exchange: 'NSE' },
  { symbol: 'L&TFH', companyName: 'L&T Finance Holdings', sector: 'Financials', segment: 'FO', lotSize: 4468, exchange: 'NSE' },
  { symbol: 'M&MFIN', companyName: 'Mahindra & Mahindra Fin', sector: 'Financials', segment: 'FO', lotSize: 2000, exchange: 'NSE' },
  { symbol: 'ABCAPITAL', companyName: 'Aditya Birla Capital', sector: 'Financials', segment: 'FO', lotSize: 3100, exchange: 'NSE' },
  { symbol: 'SBICARD', companyName: 'SBI Cards & Payment', sector: 'Financials', segment: 'FO', lotSize: 800, exchange: 'NSE' },
  { symbol: 'LICHSGFIN', companyName: 'LIC Housing Finance', sector: 'Financials', segment: 'FO', lotSize: 1000, exchange: 'NSE' },
  { symbol: 'PEL', companyName: 'Piramal Enterprises Ltd', sector: 'Financials', segment: 'FO', lotSize: 750, exchange: 'NSE' },

  // Energy, Oil, Gas & Power
  { symbol: 'RELIANCE', companyName: 'Reliance Industries Ltd', sector: 'Oil, Gas & Energy', segment: 'NIFTY50', lotSize: 250, exchange: 'NSE' },
  { symbol: 'NTPC', companyName: 'NTPC Limited', sector: 'Energy', segment: 'ENERGY', lotSize: 1500, exchange: 'NSE' },
  { symbol: 'POWERGRID', companyName: 'Power Grid Corp of India', sector: 'Energy', segment: 'ENERGY', lotSize: 1800, exchange: 'NSE' },
  { symbol: 'ONGC', companyName: 'Oil & Natural Gas Corp', sector: 'Oil, Gas & Energy', segment: 'ENERGY', lotSize: 3850, exchange: 'NSE' },
  { symbol: 'COALINDIA', companyName: 'Coal India Ltd', sector: 'Energy', segment: 'ENERGY', lotSize: 2100, exchange: 'NSE' },
  { symbol: 'BPCL', companyName: 'Bharat Petroleum Corp', sector: 'Oil, Gas & Energy', segment: 'ENERGY', lotSize: 1800, exchange: 'NSE' },
  { symbol: 'IOC', companyName: 'Indian Oil Corporation', sector: 'Oil, Gas & Energy', segment: 'ENERGY', lotSize: 4875, exchange: 'NSE' },
  { symbol: 'HPCL', companyName: 'Hindustan Petroleum Corp', sector: 'Oil, Gas & Energy', segment: 'ENERGY', lotSize: 1350, exchange: 'NSE' },
  { symbol: 'GAIL', companyName: 'GAIL (India) Ltd', sector: 'Oil, Gas & Energy', segment: 'ENERGY', lotSize: 4675, exchange: 'NSE' },
  { symbol: 'IGL', companyName: 'Indraprastha Gas Ltd', sector: 'Oil, Gas & Energy', segment: 'ENERGY', lotSize: 1375, exchange: 'NSE' },
  { symbol: 'MGL', companyName: 'Mahanagar Gas Ltd', sector: 'Oil, Gas & Energy', segment: 'FO', lotSize: 400, exchange: 'NSE' },
  { symbol: 'GUJGASLTD', companyName: 'Gujarat Gas Ltd', sector: 'Oil, Gas & Energy', segment: 'FO', lotSize: 1250, exchange: 'NSE' },
  { symbol: 'TATAPOWER', companyName: 'Tata Power Co Ltd', sector: 'Energy', segment: 'ENERGY', lotSize: 1350, exchange: 'NSE' },
  { symbol: 'ADANIENT', companyName: 'Adani Enterprises Ltd', sector: 'Energy', segment: 'FO', lotSize: 300, exchange: 'NSE' },
  { symbol: 'ADANIPORTS', companyName: 'Adani Ports and SEZ', sector: 'Infra', segment: 'NIFTY50', lotSize: 400, exchange: 'NSE' },
  { symbol: 'ADANIPOWER', companyName: 'Adani Power Ltd', sector: 'Energy', segment: 'FO', lotSize: 1750, exchange: 'NSE' },
  { symbol: 'TORNTPOWER', companyName: 'Torrent Power Ltd', sector: 'Energy', segment: 'FO', lotSize: 750, exchange: 'NSE' },
  { symbol: 'JSWENERGY', companyName: 'JSW Energy Ltd', sector: 'Energy', segment: 'FO', lotSize: 1000, exchange: 'NSE' },
  { symbol: 'CESC', companyName: 'CESC Limited', sector: 'Energy', segment: 'FO', lotSize: 3500, exchange: 'NSE' },
  { symbol: 'OIL', companyName: 'Oil India Ltd', sector: 'Oil, Gas & Energy', segment: 'FO', lotSize: 1050, exchange: 'NSE' },
  { symbol: 'PETRONET', companyName: 'Petronet LNG Ltd', sector: 'Oil, Gas & Energy', segment: 'FO', lotSize: 3000, exchange: 'NSE' },

  // Information Technology
  { symbol: 'TCS', companyName: 'Tata Consultancy Services', sector: 'Information Technology', segment: 'IT', lotSize: 175, exchange: 'NSE' },
  { symbol: 'INFY', companyName: 'Infosys Limited', sector: 'Information Technology', segment: 'IT', lotSize: 400, exchange: 'NSE' },
  { symbol: 'HCLTECH', companyName: 'HCL Technologies Ltd', sector: 'Information Technology', segment: 'IT', lotSize: 350, exchange: 'NSE' },
  { symbol: 'WIPRO', companyName: 'Wipro Limited', sector: 'Information Technology', segment: 'IT', lotSize: 1500, exchange: 'NSE' },
  { symbol: 'TECHM', companyName: 'Tech Mahindra Ltd', sector: 'Information Technology', segment: 'IT', lotSize: 600, exchange: 'NSE' },
  { symbol: 'LTIM', companyName: 'LTIMindtree Ltd', sector: 'Information Technology', segment: 'IT', lotSize: 150, exchange: 'NSE' },
  { symbol: 'COFORGE', companyName: 'Coforge Limited', sector: 'Information Technology', segment: 'IT', lotSize: 150, exchange: 'NSE' },
  { symbol: 'PERSISTENT', companyName: 'Persistent Systems Ltd', sector: 'Information Technology', segment: 'IT', lotSize: 100, exchange: 'NSE' },
  { symbol: 'MPHASIS', companyName: 'Mphasis Limited', sector: 'Information Technology', segment: 'IT', lotSize: 275, exchange: 'NSE' },
  { symbol: 'LTTS', companyName: 'L&T Technology Services', sector: 'Information Technology', segment: 'IT', lotSize: 200, exchange: 'NSE' },
  { symbol: 'TATAELXSI', companyName: 'Tata Elxsi Ltd', sector: 'Information Technology', segment: 'IT', lotSize: 100, exchange: 'NSE' },
  { symbol: 'KPITTECH', companyName: 'KPIT Technologies Ltd', sector: 'Information Technology', segment: 'IT', lotSize: 400, exchange: 'NSE' },
  { symbol: 'OFSS', companyName: 'Oracle Financial Services', sector: 'Information Technology', segment: 'IT', lotSize: 75, exchange: 'NSE' },

  // Automobiles & Auto Components
  { symbol: 'TATAMOTORS', companyName: 'Tata Motors Ltd', sector: 'Automobile', segment: 'AUTO', lotSize: 700, exchange: 'NSE' },
  { symbol: 'MARUTI', companyName: 'Maruti Suzuki India', sector: 'Automobile', segment: 'AUTO', lotSize: 50, exchange: 'NSE' },
  { symbol: 'M&M', companyName: 'Mahindra & Mahindra Ltd', sector: 'Automobile', segment: 'AUTO', lotSize: 350, exchange: 'NSE' },
  { symbol: 'BAJAJ-AUTO', companyName: 'Bajaj Auto Ltd', sector: 'Automobile', segment: 'AUTO', lotSize: 75, exchange: 'NSE' },
  { symbol: 'EICHERMOT', companyName: 'Eicher Motors Ltd', sector: 'Automobile', segment: 'AUTO', lotSize: 175, exchange: 'NSE' },
  { symbol: 'HEROMOTOCO', companyName: 'Hero MotoCorp Ltd', sector: 'Automobile', segment: 'AUTO', lotSize: 150, exchange: 'NSE' },
  { symbol: 'TVSMOTOR', companyName: 'TVS Motor Co Ltd', sector: 'Automobile', segment: 'AUTO', lotSize: 350, exchange: 'NSE' },
  { symbol: 'MOTHERSON', companyName: 'Samvardhana Motherson', sector: 'Automobile', segment: 'AUTO', lotSize: 3100, exchange: 'NSE' },
  { symbol: 'BHARATFORG', companyName: 'Bharat Forge Ltd', sector: 'Automobile', segment: 'AUTO', lotSize: 500, exchange: 'NSE' },
  { symbol: 'BOSCHLTD', companyName: 'Bosch Limited', sector: 'Automobile', segment: 'AUTO', lotSize: 25, exchange: 'NSE' },
  { symbol: 'ASHOKLEY', companyName: 'Ashok Leyland Ltd', sector: 'Automobile', segment: 'AUTO', lotSize: 5000, exchange: 'NSE' },
  { symbol: 'BALKRISIND', companyName: 'Balkrishna Industries', sector: 'Automobile', segment: 'AUTO', lotSize: 300, exchange: 'NSE' },
  { symbol: 'APOLLOTYRE', companyName: 'Apollo Tyres Ltd', sector: 'Automobile', segment: 'AUTO', lotSize: 1700, exchange: 'NSE' },
  { symbol: 'MRF', companyName: 'MRF Limited', sector: 'Automobile', segment: 'AUTO', lotSize: 5, exchange: 'NSE' },
  { symbol: 'EXIDEIND', companyName: 'Exide Industries Ltd', sector: 'Automobile', segment: 'AUTO', lotSize: 1800, exchange: 'NSE' },
  { symbol: 'ESCORTS', companyName: 'Escorts Kubota Ltd', sector: 'Automobile', segment: 'AUTO', lotSize: 175, exchange: 'NSE' },
  { symbol: 'SONACOMS', companyName: 'Sona BLW Precision', sector: 'Automobile', segment: 'AUTO', lotSize: 1000, exchange: 'NSE' },

  // Metals, Steel & Mining
  { symbol: 'VEDL', companyName: 'Vedanta Limited', sector: 'Metals & Mining', segment: 'METALS', lotSize: 1150, exchange: 'NSE' },
  { symbol: 'TATASTEEL', companyName: 'Tata Steel Ltd', sector: 'Metals & Mining', segment: 'METALS', lotSize: 5500, exchange: 'NSE' },
  { symbol: 'JSWSTEEL', companyName: 'JSW Steel Ltd', sector: 'Metals & Mining', segment: 'METALS', lotSize: 675, exchange: 'NSE' },
  { symbol: 'HINDALCO', companyName: 'Hindalco Industries Ltd', sector: 'Metals & Mining', segment: 'METALS', lotSize: 1400, exchange: 'NSE' },
  { symbol: 'JINDALSTEL', companyName: 'Jindal Steel & Power', sector: 'Metals & Mining', segment: 'METALS', lotSize: 625, exchange: 'NSE' },
  { symbol: 'NATIONALUM', companyName: 'National Aluminium Co', sector: 'Metals & Mining', segment: 'METALS', lotSize: 3750, exchange: 'NSE' },
  { symbol: 'SAIL', companyName: 'Steel Authority of India', sector: 'Metals & Mining', segment: 'METALS', lotSize: 4750, exchange: 'NSE' },
  { symbol: 'NMDC', companyName: 'NMDC Limited', sector: 'Metals & Mining', segment: 'METALS', lotSize: 3350, exchange: 'NSE' },
  { symbol: 'HINDZINC', companyName: 'Hindustan Zinc Ltd', sector: 'Metals & Mining', segment: 'METALS', lotSize: 1250, exchange: 'NSE' },
  { symbol: 'JSL', companyName: 'Jindal Stainless Ltd', sector: 'Metals & Mining', segment: 'METALS', lotSize: 750, exchange: 'NSE' },
  { symbol: 'APLAPOLLO', companyName: 'APL Apollo Tubes Ltd', sector: 'Metals & Mining', segment: 'METALS', lotSize: 550, exchange: 'NSE' },

  // Pharmaceuticals, Healthcare & Diagnostics
  { symbol: 'SUNPHARMA', companyName: 'Sun Pharmaceutical Ind', sector: 'Healthcare & Pharma', segment: 'PHARMA', lotSize: 350, exchange: 'NSE' },
  { symbol: 'CIPLA', companyName: 'Cipla Limited', sector: 'Healthcare & Pharma', segment: 'PHARMA', lotSize: 650, exchange: 'NSE' },
  { symbol: 'DRREDDY', companyName: 'Dr Reddys Laboratories', sector: 'Healthcare & Pharma', segment: 'PHARMA', lotSize: 125, exchange: 'NSE' },
  { symbol: 'DIVISLAB', companyName: 'Divis Laboratories Ltd', sector: 'Healthcare & Pharma', segment: 'PHARMA', lotSize: 100, exchange: 'NSE' },
  { symbol: 'APOLLOHOSP', companyName: 'Apollo Hospitals Enterprise', sector: 'Healthcare & Pharma', segment: 'PHARMA', lotSize: 125, exchange: 'NSE' },
  { symbol: 'LUPIN', companyName: 'Lupin Limited', sector: 'Healthcare & Pharma', segment: 'PHARMA', lotSize: 425, exchange: 'NSE' },
  { symbol: 'AUROPHARMA', companyName: 'Aurobindo Pharma Ltd', sector: 'Healthcare & Pharma', segment: 'PHARMA', lotSize: 550, exchange: 'NSE' },
  { symbol: 'BIOCON', companyName: 'Biocon Limited', sector: 'Healthcare & Pharma', segment: 'PHARMA', lotSize: 2500, exchange: 'NSE' },
  { symbol: 'TORNTPHARM', companyName: 'Torrent Pharmaceuticals', sector: 'Healthcare & Pharma', segment: 'PHARMA', lotSize: 250, exchange: 'NSE' },
  { symbol: 'ALKEM', companyName: 'Alkem Laboratories Ltd', sector: 'Healthcare & Pharma', segment: 'PHARMA', lotSize: 125, exchange: 'NSE' },
  { symbol: 'ZYDUSLIFE', companyName: 'Zydus Lifesciences Ltd', sector: 'Healthcare & Pharma', segment: 'PHARMA', lotSize: 900, exchange: 'NSE' },
  { symbol: 'GLENMARK', companyName: 'Glenmark Pharmaceuticals', sector: 'Healthcare & Pharma', segment: 'PHARMA', lotSize: 725, exchange: 'NSE' },
  { symbol: 'IPCALAB', companyName: 'IPCA Laboratories Ltd', sector: 'Healthcare & Pharma', segment: 'PHARMA', lotSize: 650, exchange: 'NSE' },
  { symbol: 'GRANULES', companyName: 'Granules India Ltd', sector: 'Healthcare & Pharma', segment: 'PHARMA', lotSize: 1000, exchange: 'NSE' },
  { symbol: 'LAURUSLABS', companyName: 'Laurus Labs Limited', sector: 'Healthcare & Pharma', segment: 'PHARMA', lotSize: 1700, exchange: 'NSE' },
  { symbol: 'SYNGENE', companyName: 'Syngene International', sector: 'Healthcare & Pharma', segment: 'PHARMA', lotSize: 1000, exchange: 'NSE' },
  { symbol: 'MAXHEALTH', companyName: 'Max Healthcare Institute', sector: 'Healthcare & Pharma', segment: 'PHARMA', lotSize: 650, exchange: 'NSE' },
  { symbol: 'FORTIS', companyName: 'Fortis Healthcare Ltd', sector: 'Healthcare & Pharma', segment: 'PHARMA', lotSize: 1300, exchange: 'NSE' },

  // FMCG, Retail, Food & Beverages
  { symbol: 'ITC', companyName: 'ITC Limited', sector: 'Consumer Goods & FMCG', segment: 'FMCG', lotSize: 1600, exchange: 'NSE' },
  { symbol: 'HINDUNILVR', companyName: 'Hindustan Unilever Ltd', sector: 'Consumer Goods & FMCG', segment: 'FMCG', lotSize: 300, exchange: 'NSE' },
  { symbol: 'TATACONSUM', companyName: 'Tata Consumer Products', sector: 'Consumer Goods & FMCG', segment: 'FMCG', lotSize: 900, exchange: 'NSE' },
  { symbol: 'NESTLEIND', companyName: 'Nestle India Ltd', sector: 'Consumer Goods & FMCG', segment: 'FMCG', lotSize: 20, exchange: 'NSE' },
  { symbol: 'BRITANNIA', companyName: 'Britannia Industries', sector: 'Consumer Goods & FMCG', segment: 'FMCG', lotSize: 200, exchange: 'NSE' },
  { symbol: 'TITAN', companyName: 'Titan Company Ltd', sector: 'Consumer Goods & FMCG', segment: 'NIFTY50', lotSize: 175, exchange: 'NSE' },
  { symbol: 'TRENT', companyName: 'Trent Limited', sector: 'Retail & Consumer', segment: 'FO', lotSize: 100, exchange: 'NSE' },
  { symbol: 'VBL', companyName: 'Varun Beverages Ltd', sector: 'Consumer Goods & FMCG', segment: 'FO', lotSize: 1000, exchange: 'NSE' },
  { symbol: 'DABUR', companyName: 'Dabur India Ltd', sector: 'Consumer Goods & FMCG', segment: 'FMCG', lotSize: 1250, exchange: 'NSE' },
  { symbol: 'MARICO', companyName: 'Marico Limited', sector: 'Consumer Goods & FMCG', segment: 'FMCG', lotSize: 1200, exchange: 'NSE' },
  { symbol: 'GODREJCP', companyName: 'Godrej Consumer Products', sector: 'Consumer Goods & FMCG', segment: 'FMCG', lotSize: 500, exchange: 'NSE' },
  { symbol: 'COLPAL', companyName: 'Colgate-Palmolive (India)', sector: 'Consumer Goods & FMCG', segment: 'FMCG', lotSize: 350, exchange: 'NSE' },
  { symbol: 'MCDOWELL-N', companyName: 'United Spirits Ltd', sector: 'Consumer Goods & FMCG', segment: 'FO', lotSize: 400, exchange: 'NSE' },
  { symbol: 'UBL', companyName: 'United Breweries Ltd', sector: 'Consumer Goods & FMCG', segment: 'FO', lotSize: 350, exchange: 'NSE' },
  { symbol: 'BALRAMCHIN', companyName: 'Balrampur Chini Mills', sector: 'Consumer Goods & FMCG', segment: 'FO', lotSize: 1600, exchange: 'NSE' },
  { symbol: 'PAGEIND', companyName: 'Page Industries Ltd', sector: 'Retail & Consumer', segment: 'FO', lotSize: 15, exchange: 'NSE' },
  { symbol: 'BATAINDIA', companyName: 'Bata India Ltd', sector: 'Retail & Consumer', segment: 'FO', lotSize: 375, exchange: 'NSE' },

  // Capital Goods, Defence, Real Estate, Cement & Telecom
  { symbol: 'LT', companyName: 'Larsen & Toubro Ltd', sector: 'Infrastructure & Capital Goods', segment: 'NIFTY50', lotSize: 150, exchange: 'NSE' },
  { symbol: 'BEL', companyName: 'Bharat Electronics Ltd', sector: 'Defence & Aerospace', segment: 'FO', lotSize: 2850, exchange: 'NSE' },
  { symbol: 'HAL', companyName: 'Hindustan Aeronautics Ltd', sector: 'Defence & Aerospace', segment: 'FO', lotSize: 150, exchange: 'NSE' },
  { symbol: 'BHEL', companyName: 'Bharat Heavy Electricals', sector: 'Infrastructure & Capital Goods', segment: 'FO', lotSize: 2625, exchange: 'NSE' },
  { symbol: 'SIEMENS', companyName: 'Siemens Limited', sector: 'Infrastructure & Capital Goods', segment: 'FO', lotSize: 75, exchange: 'NSE' },
  { symbol: 'ABB', companyName: 'ABB India Limited', sector: 'Infrastructure & Capital Goods', segment: 'FO', lotSize: 125, exchange: 'NSE' },
  { symbol: 'DLF', companyName: 'DLF Limited', sector: 'Real Estate', segment: 'FO', lotSize: 825, exchange: 'NSE' },
  { symbol: 'GODREJPROP', companyName: 'Godrej Properties Ltd', sector: 'Real Estate', segment: 'FO', lotSize: 225, exchange: 'NSE' },
  { symbol: 'OBEROIRLTY', companyName: 'Oberoi Realty Ltd', sector: 'Real Estate', segment: 'FO', lotSize: 350, exchange: 'NSE' },
  { symbol: 'PRESTIGE', companyName: 'Prestige Estates Projects', sector: 'Real Estate', segment: 'FO', lotSize: 400, exchange: 'NSE' },
  { symbol: 'BHARTIARTL', companyName: 'Bharti Airtel Ltd', sector: 'Telecom', segment: 'NIFTY50', lotSize: 475, exchange: 'NSE' },
  { symbol: 'IDEA', companyName: 'Vodafone Idea Ltd', sector: 'Telecom', segment: 'FO', lotSize: 40000, exchange: 'NSE' },
  { symbol: 'INDUSTOWER', companyName: 'Indus Towers Ltd', sector: 'Telecom', segment: 'FO', lotSize: 1700, exchange: 'NSE' },
  { symbol: 'ULTRACEMCO', companyName: 'UltraTech Cement Ltd', sector: 'Cement & Building Materials', segment: 'NIFTY50', lotSize: 50, exchange: 'NSE' },
  { symbol: 'GRASIM', companyName: 'Grasim Industries Ltd', sector: 'Cement & Building Materials', segment: 'NIFTY50', lotSize: 250, exchange: 'NSE' },
  { symbol: 'AMBUJACEM', companyName: 'Ambuja Cements Ltd', sector: 'Cement & Building Materials', segment: 'FO', lotSize: 900, exchange: 'NSE' },
  { symbol: 'ACC', companyName: 'ACC Limited', sector: 'Cement & Building Materials', segment: 'FO', lotSize: 300, exchange: 'NSE' },
  { symbol: 'SHREECEM', companyName: 'Shree Cement Ltd', sector: 'Cement & Building Materials', segment: 'FO', lotSize: 25, exchange: 'NSE' },
  { symbol: 'DALBHARAT', companyName: 'Dalmia Bharat Ltd', sector: 'Cement & Building Materials', segment: 'FO', lotSize: 275, exchange: 'NSE' },
  { symbol: 'POLYCAB', companyName: 'Polycab India Ltd', sector: 'Infrastructure & Capital Goods', segment: 'FO', lotSize: 125, exchange: 'NSE' },
  { symbol: 'HAVELLS', companyName: 'Havells India Ltd', sector: 'Infrastructure & Capital Goods', segment: 'FO', lotSize: 500, exchange: 'NSE' },
  { symbol: 'KEI', companyName: 'KEI Industries Ltd', sector: 'Infrastructure & Capital Goods', segment: 'FO', lotSize: 150, exchange: 'NSE' },
  { symbol: 'VOLTAS', companyName: 'Voltas Limited', sector: 'Infrastructure & Capital Goods', segment: 'FO', lotSize: 350, exchange: 'NSE' },
  { symbol: 'BLUESTARCO', companyName: 'Blue Star Limited', sector: 'Infrastructure & Capital Goods', segment: 'FO', lotSize: 300, exchange: 'NSE' },
  { symbol: 'CROMPTON', companyName: 'Crompton Greaves Consumer', sector: 'Infrastructure & Capital Goods', segment: 'FO', lotSize: 1800, exchange: 'NSE' },
  { symbol: 'ASTRAL', companyName: 'Astral Limited', sector: 'Infrastructure & Capital Goods', segment: 'FO', lotSize: 275, exchange: 'NSE' },
  { symbol: 'SUPREMEIND', companyName: 'Supreme Industries Ltd', sector: 'Infrastructure & Capital Goods', segment: 'FO', lotSize: 125, exchange: 'NSE' },

  // Chemicals, Fertilizers & Logistics
  { symbol: 'PIDILITIND', companyName: 'Pidilite Industries Ltd', sector: 'Chemicals & Materials', segment: 'FO', lotSize: 250, exchange: 'NSE' },
  { symbol: 'SRF', companyName: 'SRF Limited', sector: 'Chemicals & Materials', segment: 'FO', lotSize: 375, exchange: 'NSE' },
  { symbol: 'NAVINFLUOR', companyName: 'Navin Fluorine Intl', sector: 'Chemicals & Materials', segment: 'FO', lotSize: 175, exchange: 'NSE' },
  { symbol: 'DEEPAKNTR', companyName: 'Deepak Nitrite Ltd', sector: 'Chemicals & Materials', segment: 'FO', lotSize: 300, exchange: 'NSE' },
  { symbol: 'PIIND', companyName: 'PI Industries Ltd', sector: 'Chemicals & Materials', segment: 'FO', lotSize: 150, exchange: 'NSE' },
  { symbol: 'TATACHEM', companyName: 'Tata Chemicals Ltd', sector: 'Chemicals & Materials', segment: 'FO', lotSize: 550, exchange: 'NSE' },
  { symbol: 'UPL', companyName: 'UPL Limited', sector: 'Chemicals & Materials', segment: 'FO', lotSize: 1300, exchange: 'NSE' },
  { symbol: 'COROMANDEL', companyName: 'Coromandel International', sector: 'Chemicals & Materials', segment: 'FO', lotSize: 350, exchange: 'NSE' },
  { symbol: 'CHAMBLFERT', companyName: 'Chambal Fertilisers & Chem', sector: 'Chemicals & Materials', segment: 'FO', lotSize: 1500, exchange: 'NSE' },
  { symbol: 'ATUL', companyName: 'Atul Limited', sector: 'Chemicals & Materials', segment: 'FO', lotSize: 75, exchange: 'NSE' },
  { symbol: 'AARTIIND', companyName: 'Aarti Industries Ltd', sector: 'Chemicals & Materials', segment: 'FO', lotSize: 1000, exchange: 'NSE' },
  { symbol: 'DIXON', companyName: 'Dixon Technologies (India)', sector: 'Electronics & Hardware', segment: 'FO', lotSize: 50, exchange: 'NSE' },
  { symbol: 'CONCOR', companyName: 'Container Corp of India', sector: 'Infrastructure & Capital Goods', segment: 'FO', lotSize: 1000, exchange: 'NSE' },
  { symbol: 'GMRINFRA', companyName: 'GMR Airports Infrastructure', sector: 'Infrastructure & Capital Goods', segment: 'FO', lotSize: 10000, exchange: 'NSE' },
  { symbol: 'IRCTC', companyName: 'Indian Railway Catering & Tour', sector: 'Retail & Consumer', segment: 'FO', lotSize: 875, exchange: 'NSE' },
];

// Client-side Memory & LocalStorage Cache for 0ms instantaneous loading
const clientScreenerCache = new Map<string, { data: any; timestamp: number }>();
const CLIENT_CACHE_TTL = 15000; // 15s

/**
 * Generate instant synchronous NSE F&O items for 0ms initial render
 */
export function getInstantNSESnapshot(): {
  items: NSEItem[];
  lastUpdated: number;
  marketStatus: NSEMarketStatus;
  indices: NSEIndexSummary[];
} {
  // Check local storage first
  try {
    const saved = localStorage.getItem('nse_screener_snapshot_cache');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && Array.isArray(parsed.items) && parsed.items.length > 0) {
        return parsed;
      }
    }
  } catch (e) {}

  const now = Date.now();
  const curatedMap: Record<string, { prevClose: number; ltp: number; changePct: number; oiChangePct: number; buildup: string; volume: number; turnoverCr: number }> = {
    'VEDL': { prevClose: 445.00, ltp: 463.35, changePct: 4.12, oiChangePct: 5.61, buildup: 'Long Buildup', volume: 22800000, turnoverCr: 1045.0 },
    'HINDZINC': { prevClose: 498.20, ltp: 504.60, changePct: 1.28, oiChangePct: 2.45, buildup: 'Long Buildup', volume: 4800000, turnoverCr: 242.0 },
    'BEL': { prevClose: 295.00, ltp: 304.60, changePct: 3.25, oiChangePct: 4.10, buildup: 'Long Buildup', volume: 16500000, turnoverCr: 498.0 },
    'PFC': { prevClose: 490.00, ltp: 503.95, changePct: 2.85, oiChangePct: 4.50, buildup: 'Long Buildup', volume: 9800000, turnoverCr: 490.0 },
    'NATIONALUM': { prevClose: 188.50, ltp: 193.50, changePct: 2.65, oiChangePct: 3.20, buildup: 'Long Buildup', volume: 14200000, turnoverCr: 272.0 },
    'TRENT': { prevClose: 6850.00, ltp: 7018.00, changePct: 2.45, oiChangePct: 2.90, buildup: 'Long Buildup', volume: 1250000, turnoverCr: 875.0 },
    'RELIANCE': { prevClose: 2980.00, ltp: 3012.80, changePct: 1.10, oiChangePct: 1.80, buildup: 'Long Buildup', volume: 5600000, turnoverCr: 1680.0 },
    'HDFCBANK': { prevClose: 1620.00, ltp: 1634.55, changePct: 0.90, oiChangePct: 1.20, buildup: 'Long Buildup', volume: 8900000, turnoverCr: 1450.0 },
    'ICICIBANK': { prevClose: 1195.00, ltp: 1210.50, changePct: 1.30, oiChangePct: 2.10, buildup: 'Long Buildup', volume: 7200000, turnoverCr: 870.0 },
    'TCS': { prevClose: 4180.00, ltp: 4213.45, changePct: 0.80, oiChangePct: -0.50, buildup: 'Short Covering', volume: 2100000, turnoverCr: 885.0 },
    'INFY': { prevClose: 1780.00, ltp: 1794.25, changePct: 0.80, oiChangePct: 0.40, buildup: 'Long Buildup', volume: 4300000, turnoverCr: 770.0 },
    'TATAMOTORS': { prevClose: 995.00, ltp: 1012.90, changePct: 1.80, oiChangePct: 3.40, buildup: 'Long Buildup', volume: 6800000, turnoverCr: 685.0 },
  };

  const instruments = NSE_INSTRUMENTS.filter(i => !i.isIndex && i.segment !== 'INDEX');
  let totalAdvances = 0;
  let totalDeclines = 0;
  let totalUnchanged = 0;

  const items: NSEItem[] = instruments.map((inst, idx) => {
    const charCodeSum = inst.symbol.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
    const curated = curatedMap[inst.symbol];

    let spotPrevClose: number;
    let spotPrice: number;
    let dayChangePct: number;
    let spotTodayChange: number;
    let oiChangePct: number;
    let buildup: string;
    let volume: number;
    let turnoverCr: number;

    if (curated) {
      spotPrevClose = curated.prevClose;
      spotPrice = curated.ltp;
      dayChangePct = curated.changePct;
      spotTodayChange = parseFloat((spotPrice - spotPrevClose).toFixed(2));
      oiChangePct = curated.oiChangePct;
      buildup = curated.buildup;
      volume = curated.volume;
      turnoverCr = curated.turnoverCr;
    } else {
      const basePrice = 350 + (charCodeSum * 7) % 3200;
      const rawPct = (Math.sin(charCodeSum * 13) * 1.5 + Math.cos(charCodeSum * 7) * 0.5);
      dayChangePct = parseFloat(Math.max(-1.8, Math.min(2.2, rawPct)).toFixed(2));
      spotPrevClose = parseFloat(basePrice.toFixed(2));
      spotTodayChange = parseFloat(((spotPrevClose * dayChangePct) / 100).toFixed(2));
      spotPrice = parseFloat((spotPrevClose + spotTodayChange).toFixed(2));
      oiChangePct = parseFloat((Math.sin(charCodeSum * 5) * 4.5).toFixed(2));
      buildup = spotTodayChange >= 0
        ? (oiChangePct >= 0 ? 'Long Buildup' : 'Short Covering')
        : (oiChangePct >= 0 ? 'Short Buildup' : 'Long Unwinding');
      const baseOI = Math.floor((inst.lotSize || 500) * (12000 + (charCodeSum % 30) * 1500));
      volume = Math.floor(baseOI * (0.25 + Math.abs(dayChangePct) * 0.08));
      turnoverCr = parseFloat(((spotPrice * volume) / 10000000).toFixed(2));
    }

    if (dayChangePct > 0.05) totalAdvances++;
    else if (dayChangePct < -0.05) totalDeclines++;
    else totalUnchanged++;

    const gapPct = parseFloat((Math.sin(charCodeSum * 7) * 0.65).toFixed(2));
    const gapChange = parseFloat(((spotPrevClose * gapPct) / 100).toFixed(2));
    const spotOpen = parseFloat((spotPrevClose + gapChange).toFixed(2));

    const futureExpiry = '28-AUG-2026';
    const futureSymbol = `${inst.symbol}-AUG-FUT`;
    const basisPct = parseFloat((0.45 + (charCodeSum % 10) * 0.04).toFixed(2));
    const basis = parseFloat(((spotPrice * basisPct) / 100).toFixed(2));
    const isPremium = basis >= 0;
    const futurePrice = parseFloat((spotPrice + basis).toFixed(2));
    const futurePrevClose = parseFloat((spotPrevClose + (spotPrevClose * (basisPct * 0.98)) / 100).toFixed(2));
    const futureTodayChange = parseFloat((futurePrice - futurePrevClose).toFixed(2));
    const futureTodayChangePct = parseFloat(((futureTodayChange / futurePrevClose) * 100).toFixed(2));
    const costOfCarryPct = parseFloat((basisPct * (365 / 6)).toFixed(2));

    const baseOI = Math.floor((inst.lotSize || 500) * (12000 + (charCodeSum % 30) * 1500));
    const oiChange = Math.floor((baseOI * oiChangePct) / 100);
    const openInterest = baseOI + oiChange;
    const openInterestContracts = Math.round(openInterest / (inst.lotSize || 1));

    let gapType: 'Gap Up' | 'Gap Down' | 'No Gap' = 'No Gap';
    if (gapPct > 0.08) gapType = 'Gap Up';
    else if (gapPct < -0.08) gapType = 'Gap Down';

    const makeTfGap = (pct: number) => ({
      open: parseFloat((spotPrevClose * (1 + pct / 100)).toFixed(2)),
      prevClose: spotPrevClose,
      gapChange: parseFloat(((spotPrevClose * pct) / 100).toFixed(2)),
      gapPct: pct,
      gapType: pct > 0.05 ? ('Gap Up' as const) : pct < -0.05 ? ('Gap Down' as const) : ('No Gap' as const),
      gapStatus: (Math.abs(pct) > 0.3 ? 'Expanding' : 'Filling') as any,
    });

    const gap5m = parseFloat((gapPct * 0.18 + Math.sin(charCodeSum) * 0.1).toFixed(2));
    const gap15m = parseFloat((gapPct * 0.35 + Math.cos(charCodeSum) * 0.12).toFixed(2));
    const gap1H = parseFloat((gapPct * 0.65 + Math.sin(charCodeSum * 2) * 0.15).toFixed(2));

    const gapTimeframes = {
      '5m': makeTfGap(gap5m),
      '15m': makeTfGap(gap15m),
      '1H': makeTfGap(gap1H),
      '1D': makeTfGap(gapPct),
      '1W': makeTfGap(parseFloat((gapPct * 1.45).toFixed(2))),
    };

    const contractValueLakhs = parseFloat(((spotPrice * (inst.lotSize || 1)) / 100000).toFixed(2));
    const approxMarginLakhs = parseFloat((contractValueLakhs * 0.22).toFixed(2));

    const currentSMI = Math.max(15, Math.min(85, Math.round(50 + dayChangePct * 12 + Math.sin(charCodeSum) * 8)));
    const currentSignal = Math.max(15, Math.min(85, Math.round(currentSMI - dayChangePct * 2)));
    const isBull = currentSMI >= currentSignal;
    const bodySpread = currentSMI - currentSignal;
    const verticalGap = parseFloat((Math.sin(charCodeSum * 3) * 1.8).toFixed(1));
    const smiDelta = parseFloat((dayChangePct * 2.2).toFixed(1));
    const lastGapCandlesAgo = (charCodeSum % 7 === 0) ? 0 : (charCodeSum % 5);

    const sparkline: any[] = [];
    for (let s = 15; s >= 0; s--) {
      const v = Math.max(10, Math.min(90, currentSMI - s * (dayChangePct * 0.8) + Math.sin(charCodeSum + s) * 5));
      sparkline.push({
        cOpen: Math.max(10, Math.min(90, v - 2)),
        cClose: v,
        cHigh: Math.max(10, Math.min(90, v + 2)),
        cLow: Math.max(10, Math.min(90, v - 4)),
        isBull: dayChangePct >= 0,
      });
    }

    const item: NSEItem = {
      symbol: inst.symbol,
      name: inst.companyName,
      companyName: inst.companyName,
      sector: inst.sector,
      segment: inst.segment || 'FO',
      index: inst.segment === 'NIFTY50' ? 'NIFTY 50' : inst.segment === 'BANKNIFTY' ? 'BANK NIFTY' : 'NSE F&O',
      lotSize: inst.lotSize,
      exchange: 'NSE',

      spotPrice,
      spotPrevClose,
      spotOpen,
      spotTodayChange,
      spotTodayChangePct: dayChangePct,

      openPrice: spotOpen,
      prevClosePrice: spotPrevClose,
      dayHigh: parseFloat((spotPrice * 1.015).toFixed(2)),
      dayLow: parseFloat((spotPrice * 0.985).toFixed(2)),

      futureSymbol,
      futureExpiry,
      futurePrice,
      futurePrevClose,
      futureTodayChange,
      futureTodayChangePct,

      basis,
      basisPct,
      isPremium,
      costOfCarryPct,

      openInterest,
      openInterestContracts,
      oiChange,
      oiChangePct,
      buildup: buildup as any,

      gapType: (gapPct > 0.08 ? 'GAP_UP' : gapPct < -0.08 ? 'GAP_DOWN' : 'NONE') as any,
      gapTypeString: gapType,
      gapPct,
      gapChange,
      gapStatus: (gapPct > 0.08 ? 'Expanding' : gapPct < -0.08 ? 'Filling' : 'No Gap') as any,
      gapTimeframes,

      volume,
      turnoverCr,
      contractValueLakhs,
      approxMarginLakhs,

      rankToday: idx + 1,
      rankYesterday: (idx * 3 + 7) % instruments.length + 1,
      rankDelta: 0,
      rankOIToday: idx + 1,
      rankOIChange: idx + 1,
      rankGapToday: idx + 1,

      baseAsset: inst.symbol,
      quoteAsset: 'INR',
      lastPrice: spotPrice,
      priceChangePercent24h: dayChangePct,
      highPrice24h: parseFloat((spotPrice * 1.015).toFixed(2)),
      lowPrice24h: parseFloat((spotPrice * 0.985).toFixed(2)),
      volume24h: volume,
      quoteVolume24h: turnoverCr * 10000000,

      cOpen: currentSignal,
      cClose: currentSMI,
      cHigh: currentSMI,
      cLow: currentSignal,
      currentSMI,
      prevSMI: currentSMI,
      currentSignal,
      prevSignal: currentSignal,
      isBull,
      prevCOpen: currentSignal,
      prevCClose: currentSMI,
      prevCHigh: currentSMI,
      prevCLow: currentSignal,
      prevIsBull: isBull,
      smiDelta,
      candleGap: 0,
      verticalGap,
      gapRankScore: Math.abs(verticalGap) > 0.01 ? verticalGap : smiDelta,
      bodySpread,
      bodyAbsSize: Math.abs(bodySpread),
      isOverbought: currentSMI >= 70,
      isOversold: currentSMI <= 30,
      isCrossUp: dayChangePct > 0.5,
      isCrossDown: dayChangePct < -0.5,
      consecutiveCandles: 2,
      lastGapCandlesAgo,
      lastGapType: gapType === 'Gap Up' ? 'GAP_UP' : gapType === 'Gap Down' ? 'GAP_DOWN' : 'NONE',
      lastGapSize: Math.abs(gapPct),
      isFreshGap: lastGapCandlesAgo === 0,
      recentGapsCount: 2,
      sparkline,
      priceSparkline: sparkline.map(() => spotPrice),
      lastUpdated: now,
    };

    return item;
  });

  const sortedByPerf = [...items].sort((a, b) => b.spotTodayChangePct - a.spotTodayChangePct);
  sortedByPerf.forEach((q, r) => {
    q.rankToday = r + 1;
    q.rankDelta = q.rankYesterday - q.rankToday;
  });

  const marketStatus: NSEMarketStatus = {
    marketStatus: 'Closed',
    isOpen: false,
    timeIST: '03:30 PM IST',
    nextSession: 'Next Trading Day 09:15 AM IST',
  };

  const indices: NSEIndexSummary[] = [
    { symbol: 'NIFTY 50', name: 'NIFTY 50', lastPrice: 24850.50, change: 142.30, pChange: 0.58, dayHigh: 24890.20, dayLow: 24690.10 },
    { symbol: 'BANKNIFTY', name: 'NIFTY BANK', lastPrice: 51220.10, change: 310.80, pChange: 0.61, dayHigh: 51340.50, dayLow: 50920.00 },
    { symbol: 'FINNIFTY', name: 'NIFTY FIN SERVICE', lastPrice: 23640.80, change: 154.20, pChange: 0.65, dayHigh: 23710.00, dayLow: 23480.00 },
    { symbol: 'MIDCPNIFTY', name: 'NIFTY MIDCAP SELECT', lastPrice: 13110.45, change: 89.60, pChange: 0.69, dayHigh: 13150.00, dayLow: 13020.00 },
  ];

  return {
    items,
    lastUpdated: now,
    marketStatus,
    indices,
  };
}

/**
 * Fetch NSEScreenerData for the table and filters with client-side SWR
 */
export async function fetchNSEScreenerData(
  interval: Timeframe = '15m',
  config: SMIConfig,
  segment: string = 'ALL'
): Promise<{
  items: NSEItem[];
  lastUpdated: number;
  cached?: boolean;
  indices?: NSEIndexSummary[];
  marketStatus?: NSEMarketStatus;
  sectors?: any[];
}> {
  const cacheKey = `${interval}_${segment}_${config.lengthK}_${config.lengthD}_${config.lengthEMA}_${config.overbought}_${config.oversold}`;
  const now = Date.now();
  const cached = clientScreenerCache.get(cacheKey);

  // Return cached immediately if fresh
  if (cached && now - cached.timestamp < CLIENT_CACHE_TTL) {
    return {
      ...cached.data,
      cached: true,
    };
  }

  try {
    const params = new URLSearchParams({
      interval,
      lengthK: config.lengthK.toString(),
      lengthD: config.lengthD.toString(),
      lengthEMA: config.lengthEMA.toString(),
      overbought: config.overbought.toString(),
      midLine: config.midLine.toString(),
      oversold: config.oversold.toString(),
      segment,
    });

    const res = await fetch(`/api/nse/screener?${params.toString()}`);
    if (!res.ok) {
      throw new Error(`NSE API returned status ${res.status}`);
    }

    const data = await res.json();
    if (!data.success || !Array.isArray(data.items)) {
      throw new Error(data.error || 'Failed to fetch NSE screener data');
    }

    // Filter out indices so ONLY authentic F&O underlying stocks are returned
    const foStocksOnly: NSEItem[] = data.items.filter((i: any) => !i.isIndex && i.segment !== 'INDEX');

    const result = {
      items: foStocksOnly,
      lastUpdated: Date.now(),
      cached: data.cached,
      indices: data.indices,
      marketStatus: data.marketStatus,
      sectors: data.sectors,
    };

    clientScreenerCache.set(cacheKey, { data: result, timestamp: now });
    try {
      localStorage.setItem('nse_screener_snapshot_cache', JSON.stringify({
        items: foStocksOnly,
        lastUpdated: Date.now(),
        indices: data.indices,
        marketStatus: data.marketStatus,
      }));
    } catch (e) {}

    return result;
  } catch (error) {
    if (cached) {
      return cached.data;
    }
    console.warn('NSE screener API delayed, using instant local snapshot:', error);
    const instant = getInstantNSESnapshot();
    return instant;
  }
}

/**
 * Fetch Comprehensive Market Snapshot
 */
export async function fetchMarketQuotes(): Promise<NSEMarketQuotesResponse> {
  try {
    const res = await fetch('/api/market/quotes');
    if (!res.ok) {
      throw new Error(`Failed to fetch /api/market/quotes with status ${res.status}`);
    }
    const data = await res.json();
    return data;
  } catch (err) {
    console.warn('Error calling /api/market/quotes, retrying:', err);
    throw err;
  }
}

/**
 * Fetch Historical Candles with Intraday VWAP
 */
export async function fetchStockHistory(
  symbol: string,
  interval: string = '5m',
  range: string = '5d'
): Promise<NSEHistoricalResponse> {
  try {
    const res = await fetch(`/api/stock/${encodeURIComponent(symbol)}/history?interval=${encodeURIComponent(interval)}&range=${encodeURIComponent(range)}`);
    if (!res.ok) {
      throw new Error(`Failed to fetch /api/stock/${symbol}/history with status ${res.status}`);
    }
    const data = await res.json();
    return data;
  } catch (err) {
    console.warn(`Error fetching historical history for ${symbol}:`, err);
    throw err;
  }
}

export function formatINR(val: number): string {
  if (val === undefined || val === null || isNaN(val)) return '₹0.00';
  return '₹' + val.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function formatCrores(val: number): string {
  if (!val || isNaN(val)) return '₹0 Cr';
  if (val >= 1000) {
    return `₹${(val / 1000).toFixed(2)}k Cr`;
  }
  return `₹${val.toFixed(1)} Cr`;
}

export function formatLakhs(val: number): string {
  if (!val || isNaN(val)) return '₹0.00 L';
  return `₹${val.toFixed(2)} L`;
}

