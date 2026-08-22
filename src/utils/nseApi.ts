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

export const NSE_INSTRUMENTS: NSEInstrumentMeta[] = [
  // Benchmark & Sector Indices
  { symbol: 'NIFTY 50', companyName: 'Nifty 50 Benchmark Index', sector: 'Indices', segment: 'INDEX', lotSize: 25, exchange: 'NSE', isIndex: true },
  { symbol: 'BANKNIFTY', companyName: 'Nifty Bank Index', sector: 'Banking', segment: 'INDEX', lotSize: 15, exchange: 'NSE', isIndex: true },
  { symbol: 'FINNIFTY', companyName: 'Nifty Financial Services', sector: 'Financials', segment: 'INDEX', lotSize: 25, exchange: 'NSE', isIndex: true },
  { symbol: 'NIFTY IT', companyName: 'Nifty IT Sector Index', sector: 'IT', segment: 'INDEX', lotSize: 50, exchange: 'NSE', isIndex: true },
  { symbol: 'NIFTY AUTO', companyName: 'Nifty Auto Sector Index', sector: 'Auto', segment: 'INDEX', lotSize: 50, exchange: 'NSE', isIndex: true },
  { symbol: 'NIFTY METAL', companyName: 'Nifty Metal Sector Index', sector: 'Metals', segment: 'INDEX', lotSize: 50, exchange: 'NSE', isIndex: true },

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
  { symbol: 'POONAWALLA', companyName: 'Poonawalla Fincorp Ltd', sector: 'Financials', segment: 'FO', lotSize: 1250, exchange: 'NSE' },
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
  { symbol: 'NHPC', companyName: 'NHPC Limited', sector: 'Energy', segment: 'FO', lotSize: 6000, exchange: 'NSE' },
  { symbol: 'SJVN', companyName: 'SJVN Limited', sector: 'Energy', segment: 'FO', lotSize: 4500, exchange: 'NSE' },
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
  { symbol: 'CYIENT', companyName: 'Cyient Limited', sector: 'Information Technology', segment: 'IT', lotSize: 350, exchange: 'NSE' },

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
  { symbol: 'AMARAJABAT', companyName: 'Amara Raja Energy & Mobility', sector: 'Automobile', segment: 'AUTO', lotSize: 600, exchange: 'NSE' },
  { symbol: 'ESCORTS', companyName: 'Escorts Kubota Ltd', sector: 'Automobile', segment: 'AUTO', lotSize: 175, exchange: 'NSE' },
  { symbol: 'SONACOMS', companyName: 'Sona BLW Precision', sector: 'Automobile', segment: 'AUTO', lotSize: 1000, exchange: 'NSE' },
  { symbol: 'TIINDIA', companyName: 'Tube Investments of India', sector: 'Automobile', segment: 'AUTO', lotSize: 150, exchange: 'NSE' },

  // Metals, Steel & Mining
  { symbol: 'TATASTEEL', companyName: 'Tata Steel Ltd', sector: 'Metals & Mining', segment: 'METALS', lotSize: 5500, exchange: 'NSE' },
  { symbol: 'JSWSTEEL', companyName: 'JSW Steel Ltd', sector: 'Metals & Mining', segment: 'METALS', lotSize: 675, exchange: 'NSE' },
  { symbol: 'HINDALCO', companyName: 'Hindalco Industries Ltd', sector: 'Metals & Mining', segment: 'METALS', lotSize: 1400, exchange: 'NSE' },
  { symbol: 'VEDL', companyName: 'Vedanta Limited', sector: 'Metals & Mining', segment: 'METALS', lotSize: 1150, exchange: 'NSE' },
  { symbol: 'JINDALSTEL', companyName: 'Jindal Steel & Power', sector: 'Metals & Mining', segment: 'METALS', lotSize: 625, exchange: 'NSE' },
  { symbol: 'NATIONALUM', companyName: 'National Aluminium Co', sector: 'Metals & Mining', segment: 'METALS', lotSize: 3750, exchange: 'NSE' },
  { symbol: 'SAIL', companyName: 'Steel Authority of India', sector: 'Metals & Mining', segment: 'METALS', lotSize: 4750, exchange: 'NSE' },
  { symbol: 'NMDC', companyName: 'NMDC Limited', sector: 'Metals & Mining', segment: 'METALS', lotSize: 3350, exchange: 'NSE' },
  { symbol: 'HINDZINC', companyName: 'Hindustan Zinc Ltd', sector: 'Metals & Mining', segment: 'METALS', lotSize: 1250, exchange: 'NSE' },
  { symbol: 'HINDCOPPER', companyName: 'Hindustan Copper Ltd', sector: 'Metals & Mining', segment: 'METALS', lotSize: 2650, exchange: 'NSE' },
  { symbol: 'JSL', companyName: 'Jindal Stainless Ltd', sector: 'Metals & Mining', segment: 'METALS', lotSize: 750, exchange: 'NSE' },
  { symbol: 'RATNAMANI', companyName: 'Ratnamani Metals & Tubes', sector: 'Metals & Mining', segment: 'METALS', lotSize: 150, exchange: 'NSE' },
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
  { symbol: 'RADICO', companyName: 'Radico Khaitan Ltd', sector: 'Consumer Goods & FMCG', segment: 'FO', lotSize: 300, exchange: 'NSE' },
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
  { symbol: 'KAYNES', companyName: 'Kaynes Technology India', sector: 'Electronics & Hardware', segment: 'FO', lotSize: 125, exchange: 'NSE' },
  { symbol: 'CONCOR', companyName: 'Container Corp of India', sector: 'Infrastructure & Capital Goods', segment: 'FO', lotSize: 1000, exchange: 'NSE' },
  { symbol: 'GMRINFRA', companyName: 'GMR Airports Infrastructure', sector: 'Infrastructure & Capital Goods', segment: 'FO', lotSize: 10000, exchange: 'NSE' },
  { symbol: 'IRCTC', companyName: 'Indian Railway Catering & Tour', sector: 'Retail & Consumer', segment: 'FO', lotSize: 875, exchange: 'NSE' },
  { symbol: 'RVNL', companyName: 'Rail Vikas Nigam Ltd', sector: 'Infrastructure & Capital Goods', segment: 'FO', lotSize: 1750, exchange: 'NSE' },
  { symbol: 'IRFC', companyName: 'Indian Railway Finance Corp', sector: 'Financials', segment: 'FO', lotSize: 3750, exchange: 'NSE' },
];

/**
 * Fetch Comprehensive Market Snapshot (Endpoint 1: /api/market/quotes)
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
 * Fetch Historical Candles with Intraday VWAP (Endpoint 2: /api/stock/:symbol/history)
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

/**
 * Fetch NSEScreenerData for the table and filters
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
  try {
    // Prefer the new comprehensive /api/market/quotes if interval matches or fallback to /api/nse/screener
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

    return {
      items: data.items,
      lastUpdated: Date.now(),
      cached: data.cached,
      indices: data.indices,
      marketStatus: data.marketStatus,
      sectors: data.sectors,
    };
  } catch (error) {
    console.error('Error fetching NSE screener data:', error);
    throw error;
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

