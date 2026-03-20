import { ConceptRelation } from './types';

export const relations: ConceptRelation[] = [
  // Module 1 Relations
  { source: 'what-is-stock-market', target: 'stock-exchanges-usa', type: 'child', label: 'traded on' },
  { source: 'what-is-stock-market', target: 'stock-exchanges-india', type: 'child', label: 'traded on' },
  { source: 'stock-exchanges-usa', target: 'sec', type: 'related', label: 'regulated by' },
  { source: 'stock-exchanges-india', target: 'sebi', type: 'related', label: 'regulated by' },
  { source: 'stock-exchanges-usa', target: 'stock-exchanges-india', type: 'comparison', label: 'US vs India' },
  { source: 'stock-exchanges-usa', target: 'sp500', type: 'related', label: 'tracks' },
  { source: 'stock-exchanges-usa', target: 'dow-jones', type: 'related', label: 'tracks' },
  { source: 'stock-exchanges-usa', target: 'nasdaq-composite', type: 'related', label: 'tracks' },
  { source: 'stock-exchanges-india', target: 'nifty50', type: 'related', label: 'tracks' },
  { source: 'stock-exchanges-india', target: 'sensex', type: 'related', label: 'tracks' },
  { source: 'sp500', target: 'dow-jones', type: 'comparison', label: '500 vs 30 stocks' },
  { source: 'sp500', target: 'nasdaq-composite', type: 'comparison', label: 'Broad vs Tech' },
  { source: 'nifty50', target: 'sensex', type: 'comparison', label: '50 vs 30 stocks' },
  { source: 'types-of-stocks', target: 'large-cap-mid-cap-small-cap', type: 'child', label: 'categorized by' },
  { source: 'types-of-stocks', target: 'what-is-stock-market', type: 'prerequisite' },

  // Module 2 Relations
  { source: 'what-is-stock-market', target: 'demat-account', type: 'prerequisite', label: 'requires' },
  { source: 'demat-account', target: 'market-order', type: 'prerequisite', label: 'to place' },
  { source: 'market-order', target: 'limit-order', type: 'comparison', label: 'Speed vs Price' },
  { source: 'limit-order', target: 'stop-loss', type: 'related', label: 'price triggers' },
  { source: 'market-order', target: 'bid-ask-spread', type: 'related', label: 'affects price' },
  { source: 'reading-stock-quotes', target: 'bid-ask-spread', type: 'child' },
  { source: 'reading-stock-quotes', target: 'market-hours', type: 'related', label: 'open/close' },
  { source: 'stock-exchanges-usa', target: 'market-hours', type: 'prerequisite' },
  
  // Module 3 Relations
  { source: 'types-of-stocks', target: 'earnings-reports', type: 'related', label: 'releases' },
  { source: 'earnings-reports', target: 'income-statement', type: 'child', label: 'contains' },
  { source: 'earnings-reports', target: 'balance-sheet', type: 'child', label: 'contains' },
  { source: 'earnings-reports', target: 'cash-flow-statement', type: 'child', label: 'contains' },
  { source: 'income-statement', target: 'balance-sheet', type: 'related', label: 'linked statements' },
  { source: 'income-statement', target: 'cash-flow-statement', type: 'related', label: 'profit vs cash' },
  { source: 'income-statement', target: 'eps', type: 'related', label: 'calculates' },
  { source: 'eps', target: 'pe-ratio', type: 'prerequisite', label: 'used to find' },
  { source: 'balance-sheet', target: 'roe', type: 'prerequisite', label: 'used to find' },

  // Module 4 Relations
  { source: 'reading-stock-quotes', target: 'candlestick-basics', type: 'prerequisite' },
  { source: 'candlestick-basics', target: 'candlestick-patterns', type: 'prerequisite' },
  { source: 'candlestick-patterns', target: 'doji', type: 'child' },
  { source: 'candlestick-patterns', target: 'hammer', type: 'child' },
  { source: 'candlestick-patterns', target: 'engulfing', type: 'child' },
  { source: 'hammer', target: 'engulfing', type: 'related', label: 'reversal patterns' },
  { source: 'candlestick-patterns', target: 'chart-patterns', type: 'related', label: 'micro vs macro' },
  { source: 'chart-patterns', target: 'head-and-shoulders', type: 'child' },
  { source: 'chart-patterns', target: 'support-resistance', type: 'related', label: 'built on' },
  { source: 'moving-averages', target: 'macd', type: 'prerequisite', label: 'based on' },
  { source: 'moving-averages', target: 'bollinger-bands', type: 'prerequisite', label: 'based on' },
  { source: 'rsi', target: 'macd', type: 'comparison', label: 'momentum indicators' },

  // Module 5 Relations
  { source: 'what-is-stock-market', target: 'options-basics', type: 'prerequisite' },
  { source: 'options-basics', target: 'futures-basics', type: 'comparison', label: 'Right vs Obligation' },
  { source: 'options-basics', target: 'call-options', type: 'child' },
  { source: 'options-basics', target: 'put-options', type: 'child' },
  { source: 'call-options', target: 'put-options', type: 'opposite', label: 'Bullish vs Bearish' },
  { source: 'options-basics', target: 'strike-price-premium', type: 'child', label: 'key terms' },
  { source: 'strike-price-premium', target: 'options-greeks', type: 'prerequisite', label: 'determines' },
  { source: 'options-greeks', target: 'delta', type: 'child' },
  { source: 'options-greeks', target: 'theta', type: 'child' },
  { source: 'call-options', target: 'covered-call', type: 'prerequisite', label: 'strategy uses' },
  { source: 'options-basics', target: 'iron-condor', type: 'prerequisite', label: 'advanced strategy' },
  { source: 'nifty50', target: 'nifty-options', type: 'prerequisite', label: 'underlying asset' },
  { source: 'options-basics', target: 'nifty-options', type: 'prerequisite' },

  // Module 6 Relations
  { source: 'what-is-stock-market', target: 'mutual-funds', type: 'prerequisite' },
  { source: 'mutual-funds', target: 'etfs', type: 'comparison', label: 'Active vs Passive / End of Day vs Intraday' },
  { source: 'mutual-funds', target: 'expense-ratio', type: 'related', label: 'charges' },
  { source: 'etfs', target: 'expense-ratio', type: 'related', label: 'charges' },
  { source: 'sp500', target: 'index-investing', type: 'prerequisite', label: 'tracks' },
  { source: 'index-investing', target: 'etfs', type: 'related', label: 'often uses' },
  { source: 'mutual-funds', target: 'sip', type: 'related', label: 'method of buying' },

  // Module 7 Relations
  { source: 'what-is-stock-market', target: 'bond-basics', type: 'comparison', label: 'Equity vs Debt' },
  { source: 'bond-basics', target: 'treasury-bonds', type: 'child', label: 'type of bond' },
  { source: 'treasury-bonds', target: 'yield-curve', type: 'prerequisite', label: 'plotted on' },
  { source: 'bond-basics', target: 'bond-ratings', type: 'related', label: 'graded by' },

  // Module 8 Relations
  { source: 'mutual-funds', target: '401k', type: 'prerequisite', label: 'held inside' },
  { source: '401k', target: 'traditional-ira', type: 'comparison', label: 'Employer vs Personal' },
  { source: 'traditional-ira', target: 'roth-ira', type: 'comparison', label: 'Tax Now vs Tax Later' },
  { source: 'traditional-ira', target: 'backdoor-roth', type: 'prerequisite', label: 'step 1' },
  { source: 'roth-ira', target: 'backdoor-roth', type: 'prerequisite', label: 'step 2' },
  { source: 'traditional-ira', target: 'hsa', type: 'comparison', label: 'Tax-Deferred vs Triple-Tax' },
  { source: 'term-life', target: 'iul', type: 'comparison', label: 'Pure Insurance vs Investment' },
  { source: 'index-investing', target: 'fire-movement', type: 'prerequisite', label: 'core strategy' },
  { source: 'mutual-funds', target: 'section-80c', type: 'related', label: 'ELSS' },

  // Module 9 Relations
  { source: 'blockchain', target: 'bitcoin', type: 'prerequisite', label: 'built on' },
  { source: 'blockchain', target: 'ethereum', type: 'prerequisite', label: 'built on' },
  { source: 'bitcoin', target: 'ethereum', type: 'comparison', label: 'Store of Value vs Smart Contracts' },
  { source: 'bitcoin', target: 'stablecoins', type: 'comparison', label: 'Volatile vs Pegged' },
  { source: 'ethereum', target: 'defi', type: 'prerequisite', label: 'hosts' },
  { source: 'bitcoin', target: 'crypto-wallets', type: 'related', label: 'stored in' },
  { source: 'bitcoin', target: 'crypto-taxation', type: 'related', label: 'subject to' },
  
  // Module 10 Relations
  { source: 'gdp-economic-cycles', target: 'inflation', type: 'related', label: 'impacts' },
  { source: 'inflation', target: 'interest-rates', type: 'related', label: 'controlled by' },
  { source: 'yield-curve', target: 'gdp-economic-cycles', type: 'related', label: 'predicts' },
  { source: 'interest-rates', target: 'bond-basics', type: 'related', label: 'prices inversely' },
  { source: 'fear-greed-index', target: 'gdp-economic-cycles', type: 'related', label: 'tracks sentiment' },
  { source: 'mutual-funds', target: 'modern-portfolio-theory', type: 'prerequisite', label: 'application of' },
  { source: 'modern-portfolio-theory', target: 'sharpe-ratio', type: 'related', label: 'measures' },
  { source: 'sip', target: 'dollar-cost-averaging', type: 'related', label: 'is a form of' },
  { source: 'types-of-stocks', target: 'reits', type: 'related', label: 'special category' },

  // Cross-Module Relations
  { source: 'inflation', target: 'bitcoin', type: 'related', label: 'hedge against' },
  { source: 'tax-loss-harvesting', target: 'crypto-taxation', type: 'related', label: 'applies to' },
  { source: 'interest-rates', target: 'treasury-bonds', type: 'related', label: 'sets yield' },
  { source: 'eps', target: 'stock-exchanges-usa', type: 'related', label: 'reports to' }
];
