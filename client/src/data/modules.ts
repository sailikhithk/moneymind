import { Module } from './types';

export const modules: Module[] = [
  {
    id: 'stock-market-fundamentals',
    title: 'Stock Market Fundamentals',
    icon: 'Landmark',
    color: 'emerald',
    description: 'Learn the basic building blocks of the stock market, what stocks are, and how exchanges function.',
    sections: [
      { id: 'what-is-stock-market', title: 'What is Stock Market', concepts: ['what-is-stock-market'] },
      { id: 'stock-exchanges', title: 'Stock Exchanges', concepts: ['stock-exchanges-usa', 'stock-exchanges-india'] },
      { id: 'market-regulators', title: 'Market Regulators', concepts: ['sec', 'sebi'] },
      { id: 'key-indices', title: 'Key Indices', concepts: ['sp500', 'dow-jones', 'nasdaq-composite', 'nifty50', 'sensex'] },
      { id: 'types-of-stocks', title: 'Types of Stocks', concepts: ['types-of-stocks', 'large-cap-mid-cap-small-cap'] }
    ]
  },
  {
    id: 'trading-mechanics',
    title: 'How Trading Works',
    icon: 'BarChart3',
    color: 'blue',
    description: 'Understand the mechanics of trading, different types of orders, and how to read market data.',
    sections: [
      { id: 'order-types', title: 'Order Types', concepts: ['market-order', 'limit-order', 'stop-loss'] },
      { id: 'trading-mechanics-section', title: 'Trading Mechanics', concepts: ['bid-ask-spread', 'market-hours'] },
      { id: 'account-types', title: 'Account Types', concepts: ['demat-account'] },
      { id: 'reading-quotes', title: 'Reading Stock Quotes', concepts: ['reading-stock-quotes'] }
    ]
  },
  {
    id: 'fundamental-analysis',
    title: 'Fundamental Analysis',
    icon: 'Search',
    color: 'purple',
    description: 'Learn how to evaluate a company\'s financial health and intrinsic value.',
    sections: [
      { id: 'financial-statements', title: 'Financial Statements', concepts: ['income-statement', 'balance-sheet', 'cash-flow-statement'] },
      { id: 'key-ratios', title: 'Key Ratios', concepts: ['pe-ratio', 'roe', 'eps'] },
      { id: 'earnings-reports', title: 'Earnings & Reports', concepts: ['earnings-reports'] },
      { id: 'industry-analysis', title: 'Industry Analysis', concepts: [] }
    ]
  },
  {
    id: 'technical-analysis',
    title: 'Technical Analysis',
    icon: 'TrendingUp',
    color: 'orange',
    description: 'Master the art of reading charts, recognizing patterns, and using indicators to time your trades.',
    sections: [
      { id: 'candlestick-basics', title: 'Candlestick Basics', concepts: ['candlestick-basics'] },
      { id: 'candlestick-patterns', title: 'Candlestick Patterns', concepts: ['candlestick-patterns', 'doji', 'hammer', 'engulfing'] },
      { id: 'chart-patterns', title: 'Chart Patterns', concepts: ['chart-patterns', 'head-and-shoulders'] },
      { id: 'technical-indicators', title: 'Technical Indicators', concepts: ['moving-averages', 'rsi', 'macd', 'bollinger-bands'] },
      { id: 'chart-strategies', title: 'Chart Strategies', concepts: ['support-resistance'] }
    ]
  },
  {
    id: 'derivatives',
    title: 'Futures & Options',
    icon: 'Target',
    color: 'red',
    description: 'Dive into derivatives trading, understanding leverage, hedging, and complex option strategies.',
    sections: [
      { id: 'futures', title: 'Futures', concepts: ['futures-basics'] },
      { id: 'options-basics', title: 'Options Basics', concepts: ['options-basics', 'call-options', 'put-options', 'strike-price-premium'] },
      { id: 'options-greeks', title: 'Options Greeks', concepts: ['options-greeks', 'delta', 'theta'] },
      { id: 'options-strategies', title: 'Options Strategies', concepts: ['covered-call', 'iron-condor'] },
      { id: 'india-f-and-o', title: 'India F&O', concepts: ['nifty-options'] }
    ]
  },
  {
    id: 'mutual-funds-etfs',
    title: 'Mutual Funds & ETFs',
    icon: 'Layers',
    color: 'teal',
    description: 'Explore pooled investment vehicles for diversification and passive investing.',
    sections: [
      { id: 'mutual-funds', title: 'Mutual Funds', concepts: ['mutual-funds', 'sip', 'expense-ratio'] },
      { id: 'etfs', title: 'ETFs', concepts: ['etfs'] },
      { id: 'index-investing', title: 'Index Investing', concepts: ['index-investing'] }
    ]
  },
  {
    id: 'bonds',
    title: 'Bonds & Fixed Income',
    icon: 'Shield',
    color: 'indigo',
    description: 'Understand debt instruments, how they provide regular income, and their role in a portfolio.',
    sections: [
      { id: 'bond-basics', title: 'Bond Basics', concepts: ['bond-basics'] },
      { id: 'types-of-bonds', title: 'Types of Bonds', concepts: ['treasury-bonds'] },
      { id: 'bond-market-dynamics', title: 'Bond Market Dynamics', concepts: ['yield-curve', 'bond-ratings'] }
    ]
  },
  {
    id: 'personal-finance',
    title: 'Personal Finance & Retirement',
    icon: 'Wallet',
    color: 'gold',
    description: 'Learn how to manage your money, optimize taxes, and plan for a secure retirement.',
    sections: [
      { id: 'tax-advantaged-accounts', title: 'Tax-Advantaged Accounts', concepts: ['401k', 'roth-ira', 'traditional-ira', 'hsa', 'backdoor-roth'] },
      { id: 'insurance-products', title: 'Insurance Products', concepts: ['iul', 'term-life'] },
      { id: 'tax-strategies', title: 'Tax Strategies', concepts: ['tax-loss-harvesting', 'section-80c'] },
      { id: 'retirement-planning', title: 'Retirement Planning', concepts: ['fire-movement'] }
    ]
  },
  {
    id: 'crypto',
    title: 'Cryptocurrency',
    icon: 'Bitcoin',
    color: 'amber',
    description: 'Navigate the world of digital assets, blockchain technology, and decentralized finance.',
    sections: [
      { id: 'blockchain-fundamentals', title: 'Blockchain Fundamentals', concepts: ['blockchain'] },
      { id: 'major-cryptos', title: 'Major Cryptos', concepts: ['bitcoin', 'ethereum', 'stablecoins'] },
      { id: 'crypto-trading', title: 'Crypto Trading', concepts: ['defi', 'crypto-wallets'] },
      { id: 'crypto-in-retirement', title: 'Crypto in Retirement', concepts: ['crypto-taxation'] }
    ]
  },
  {
    id: 'advanced-macro',
    title: 'Advanced & Macro',
    icon: 'Globe',
    color: 'slate',
    description: 'Connect the dots between the global economy, market psychology, and advanced portfolio management.',
    sections: [
      { id: 'macroeconomics', title: 'Macroeconomics', concepts: ['gdp-economic-cycles', 'inflation', 'interest-rates'] },
      { id: 'market-psychology', title: 'Market Psychology', concepts: ['fear-greed-index'] },
      { id: 'portfolio-management', title: 'Portfolio Management', concepts: ['modern-portfolio-theory', 'sharpe-ratio', 'dollar-cost-averaging'] },
      { id: 'alternative-investments', title: 'Alternative Investments', concepts: ['reits'] },
      { id: 'global-markets', title: 'Global Markets', concepts: [] }
    ]
  }
];

export const moduleMap: Record<string, Module> = modules.reduce((acc, module) => {
  acc[module.id] = module;
  return acc;
}, {} as Record<string, Module>);
