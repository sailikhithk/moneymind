import { Concept } from './types';

export const concepts: Concept[] = [
  // Module 1: Stock Market Fundamentals
  {
    id: 'what-is-stock-market',
    title: 'What is the Stock Market?',
    module: 'stock-market-fundamentals',
    section: 'What is Stock Market',
    oneLiner: 'A global marketplace where buyers and sellers trade shares of ownership in public companies.',
    content: 'Imagine you want to start a huge business, like building electric cars, but you don\'t have billions of dollars. Instead of trying to find one super-rich person to give you all the money, you slice your company into tiny pieces called "shares" and sell them to thousands of regular people. These people are now part-owners of your company. This is exactly what the stock market is!\n\nWhen a company does this for the first time, it\'s called an Initial Public Offering (IPO). After the IPO, these shares are traded on a stock exchange. If the company does well and makes a profit, the value of those shares goes up, and the people who bought them make money. If the company struggles, the share value goes down.\n\nThe stock market isn\'t just a place to buy and sell; it\'s an engine for economic growth. It allows companies to raise money to build factories, hire workers, and invent new things, while allowing everyday people to grow their wealth by sharing in the company\'s success.',
    keyTakeaways: [
      'The stock market lets companies raise money by selling pieces of themselves (shares).',
      'When you buy a stock, you become a part-owner of that company.',
      'Prices go up and down based on supply and demand, and how well the company is doing.',
      'It is a key driver of economic growth and wealth creation.'
    ],
    market: 'both',
    difficulty: 'beginner',
    icon: 'Landmark',
    visualType: 'mindmap',
    relatedConcepts: ['stock-exchanges-usa', 'stock-exchanges-india', 'types-of-stocks'],
    tags: ['basics', 'intro', 'shares', 'equity', 'market']
  },
  {
    id: 'stock-exchanges-usa',
    title: 'US Stock Exchanges (NYSE & NASDAQ)',
    module: 'stock-market-fundamentals',
    section: 'Stock Exchanges',
    oneLiner: 'The physical and digital marketplaces where US stocks are bought and sold.',
    content: 'Think of a stock exchange like a giant supermarket, but instead of groceries, it sells pieces of companies. In the United States, there are two main "supermarkets" you need to know about: the New York Stock Exchange (NYSE) and the NASDAQ.\n\nThe NYSE is the oldest and largest in the world. It\'s the classic Wall Street image you see in movies, with traders yelling on a busy floor. It lists huge, established companies like Walmart, Coca-Cola, and Disney.\n\nThe NASDAQ, on the other hand, is completely digital—there is no physical trading floor. It\'s known for being the home of massive technology companies like Apple, Microsoft, and Amazon. When you want to buy a stock, your broker goes to one of these exchanges to find a seller for you.',
    keyTakeaways: [
      'Exchanges are where the actual buying and selling of stocks happens.',
      'The NYSE is the traditional, largest exchange listing established companies.',
      'The NASDAQ is a digital exchange famous for tech and growth companies.'
    ],
    market: 'us',
    difficulty: 'beginner',
    icon: 'Building2',
    visualType: 'comparison',
    relatedConcepts: ['what-is-stock-market', 'sec', 'sp500'],
    tags: ['nyse', 'nasdaq', 'usa', 'exchanges', 'wall-street']
  },
  {
    id: 'stock-exchanges-india',
    title: 'Indian Stock Exchanges (BSE & NSE)',
    module: 'stock-market-fundamentals',
    section: 'Stock Exchanges',
    oneLiner: 'The primary marketplaces for buying and selling shares in India.',
    content: 'In India, the stock market revolves around two giant exchanges: the Bombay Stock Exchange (BSE) and the National Stock Exchange (NSE). These are the platforms where millions of investors trade shares of Indian companies every day.\n\nThe BSE is the oldest stock exchange in Asia, established way back in 1875. It has thousands of companies listed on it, making it one of the largest in the world by the sheer number of companies. Its famous benchmark index is the Sensex.\n\nThe NSE is much newer, started in 1992, but it revolutionized the Indian market by introducing fully automated, electronic trading. Today, the NSE handles a massive volume of trades and is the preferred exchange for most active traders. Its main benchmark index is the Nifty 50.',
    keyTakeaways: [
      'BSE is Asia\'s oldest stock exchange, known for the Sensex index.',
      'NSE pioneered electronic trading in India and is known for the Nifty 50 index.',
      'Most major Indian companies are listed on both exchanges.'
    ],
    market: 'india',
    difficulty: 'beginner',
    icon: 'Building2',
    visualType: 'comparison',
    relatedConcepts: ['what-is-stock-market', 'sebi', 'nifty50', 'sensex'],
    tags: ['bse', 'nse', 'india', 'exchanges', 'dalal-street']
  },
  {
    id: 'sec',
    title: 'SEC (Securities and Exchange Commission)',
    module: 'stock-market-fundamentals',
    section: 'Market Regulators',
    oneLiner: 'The US government agency that protects investors and maintains fair markets.',
    content: 'Imagine playing a sport with no referee—people would cheat, the rules wouldn\'t matter, and it would be chaos. The Securities and Exchange Commission (SEC) is the referee of the US stock market. Created after the Great Depression, its main job is to protect everyday investors from fraud and manipulation.\n\nThe SEC requires public companies to tell the truth about their businesses. They must regularly publish detailed financial reports so investors know exactly what they are buying. If a company lies about its profits, or if a CEO uses secret information to trade stocks illegally (insider trading), the SEC steps in to investigate and punish them.\n\nWithout the SEC, trust in the financial markets would collapse. When you know there\'s a tough cop on the beat, you feel much more confident putting your hard-earned money into the market.',
    keyTakeaways: [
      'The SEC protects investors against fraud and market manipulation in the US.',
      'They force public companies to disclose accurate financial information.',
      'They investigate illegal activities like insider trading and accounting fraud.'
    ],
    market: 'us',
    difficulty: 'beginner',
    icon: 'ShieldCheck',
    visualType: 'flow-diagram',
    relatedConcepts: ['stock-exchanges-usa', 'earnings-reports'],
    tags: ['regulation', 'sec', 'usa', 'protection', 'government']
  },
  {
    id: 'sebi',
    title: 'SEBI (Securities and Exchange Board of India)',
    module: 'stock-market-fundamentals',
    section: 'Market Regulators',
    oneLiner: 'The regulatory body that oversees and protects the Indian securities market.',
    content: 'Just like the police maintain law and order in a city, the Securities and Exchange Board of India (SEBI) maintains order in the Indian stock markets. Established in 1992, SEBI\'s core mission is to protect the interests of investors and ensure that the market operates fairly and transparently.\n\nSEBI keeps a watchful eye on everyone involved in the market: stock exchanges (like BSE and NSE), stockbrokers, mutual funds, and the companies issuing shares. They create the rules that everyone must follow. For example, if a company wants to launch an IPO to raise money from the public, SEBI scrutinizes their paperwork to ensure they aren\'t hiding any critical risks from investors.\n\nSEBI also works to educate investors and crack down on scams, insider trading, and price manipulation, making the Indian market a safer place for wealth creation.',
    keyTakeaways: [
      'SEBI is the primary regulator for the Indian stock market.',
      'Its main goal is to protect investors and promote fair market practices.',
      'It regulates exchanges, brokers, mutual funds, and companies raising capital.'
    ],
    market: 'india',
    difficulty: 'beginner',
    icon: 'ShieldCheck',
    visualType: 'flow-diagram',
    relatedConcepts: ['stock-exchanges-india', 'mutual-funds'],
    tags: ['sebi', 'regulation', 'india', 'protection', 'government']
  },
  {
    id: 'sp500',
    title: 'S&P 500 Index',
    module: 'stock-market-fundamentals',
    section: 'Key Indices',
    oneLiner: 'A stock market index tracking the performance of 500 of the largest US companies.',
    content: 'If you want to know "how the stock market is doing," you don\'t look at all 4,000+ public companies—you look at the S&P 500. It\'s like taking the temperature of the US economy. The S&P 500 is a list of 500 of the largest, most successful companies in the United States, including giants like Apple, Amazon, Microsoft, and Johnson & Johnson.\n\nIt is "market-cap weighted," which means bigger companies have a bigger impact on the index. If Apple has a great day, the S&P 500 goes up more than if a smaller company has a great day. Because it includes 500 companies across all different industries (tech, healthcare, finance, retail), it is considered the best single indicator of large-cap US equities.\n\nMost importantly, you don\'t have to buy all 500 stocks individually. You can buy an "Index Fund" or ETF that tracks the S&P 500, giving you a tiny piece of all 500 companies in one easy purchase. This is widely considered one of the smartest, safest ways to invest for the long term.',
    keyTakeaways: [
      'Tracks 500 of the largest public companies in the United States.',
      'It is widely used as a benchmark for the overall health of the US stock market.',
      'You can easily invest in it through index funds and ETFs.'
    ],
    market: 'us',
    difficulty: 'beginner',
    icon: 'LineChart',
    visualType: 'pie-chart',
    relatedConcepts: ['dow-jones', 'nasdaq-composite', 'index-investing', 'etfs'],
    tags: ['sp500', 'index', 'usa', 'benchmark', 'large-cap']
  },
  {
    id: 'dow-jones',
    title: 'Dow Jones Industrial Average (DJIA)',
    module: 'stock-market-fundamentals',
    section: 'Key Indices',
    oneLiner: 'One of the oldest indices, tracking 30 prominent large-cap US companies.',
    content: 'When you watch the evening news and the anchor says, "The market was up 200 points today," they are almost always talking about the Dow Jones Industrial Average (often just called "The Dow"). Created in 1896, it is the oldest widely followed stock index in the world.\n\nUnlike the S&P 500, which tracks 500 companies, the Dow only tracks 30 companies. These are hand-picked, "blue-chip" companies that are considered leaders in their industries—think Boeing, McDonald\'s, Home Depot, and Goldman Sachs. Another quirk of the Dow is that it is "price-weighted." This means a stock with a higher price tag (like a $300 stock) moves the index more than a lower-priced stock, regardless of the company\'s actual total size.\n\nWhile it is the most famous index among the general public, many professional investors prefer the S&P 500 because 500 companies provide a much broader, more accurate picture of the economy than just 30.',
    keyTakeaways: [
      'The oldest and most famous US stock index, tracking only 30 major companies.',
      'It is price-weighted, meaning higher-priced stocks influence it more.',
      'While famous, professionals often prefer the broader S&P 500.'
    ],
    market: 'us',
    difficulty: 'beginner',
    icon: 'Activity',
    visualType: 'comparison',
    relatedConcepts: ['sp500', 'nasdaq-composite'],
    tags: ['dow', 'djia', 'index', 'usa', 'blue-chip']
  },
  {
    id: 'nasdaq-composite',
    title: 'NASDAQ Composite',
    module: 'stock-market-fundamentals',
    section: 'Key Indices',
    oneLiner: 'An index heavily weighted towards technology and growth companies.',
    content: 'The NASDAQ Composite is the third major US stock index you need to know. It tracks almost every single stock listed on the NASDAQ exchange—over 3,000 companies! However, what really defines the NASDAQ index is its heavy concentration in technology.\n\nIf you want to know how the tech sector is doing, you look at the NASDAQ. It is dominated by massive tech titans like Apple, Microsoft, Google (Alphabet), Amazon, and NVIDIA. Because tech companies tend to grow faster (but also crash harder), the NASDAQ index is usually much more volatile than the S&P 500 or the Dow. It goes up faster in good times, and drops faster in bad times.\n\nInvestors often look at all three indices together to get a complete picture: The Dow for the 30 mega-giants, the S&P 500 for the broad economy, and the NASDAQ for tech and innovation.',
    keyTakeaways: [
      'Tracks over 3,000 stocks listed on the NASDAQ exchange.',
      'Heavily weighted towards the technology sector and tech giants.',
      'Tends to be more volatile (bigger swings up and down) than the S&P 500.'
    ],
    market: 'us',
    difficulty: 'beginner',
    icon: 'Cpu',
    visualType: 'bar-chart',
    relatedConcepts: ['sp500', 'dow-jones', 'stock-exchanges-usa'],
    tags: ['nasdaq', 'tech', 'index', 'usa', 'growth']
  },
  {
    id: 'nifty50',
    title: 'Nifty 50',
    module: 'stock-market-fundamentals',
    section: 'Key Indices',
    oneLiner: 'The benchmark index of the NSE, tracking the 50 largest Indian companies.',
    content: 'The Nifty 50 is the pulse of the Indian stock market. Managed by the National Stock Exchange (NSE), it tracks the performance of the 50 largest and most actively traded companies across various sectors of the Indian economy. It\'s the Indian equivalent of the S&P 500.\n\nThese 50 companies cover huge sectors like banking (HDFC Bank), IT (TCS, Infosys), energy (Reliance Industries), and consumer goods (HUL). Because it represents the biggest companies across 13 different sectors, the Nifty 50 is considered the most accurate barometer of how the overall Indian economy is performing.\n\nJust like in the US, millions of Indian investors buy Nifty 50 index funds or ETFs. By investing in the Nifty 50, you are essentially making a bet that the top 50 companies in India will grow over time, which is a very popular long-term wealth-building strategy.',
    keyTakeaways: [
      'Tracks the top 50 largest companies listed on the NSE.',
      'Represents a diverse mix of sectors across the Indian economy.',
      'The most popular benchmark for mutual funds and index investors in India.'
    ],
    market: 'india',
    difficulty: 'beginner',
    icon: 'TrendingUp',
    visualType: 'pie-chart',
    relatedConcepts: ['sensex', 'stock-exchanges-india', 'index-investing'],
    tags: ['nifty', 'nse', 'index', 'india', 'benchmark']
  },
  {
    id: 'sensex',
    title: 'BSE Sensex',
    module: 'stock-market-fundamentals',
    section: 'Key Indices',
    oneLiner: 'India\'s oldest stock index, tracking 30 well-established companies on the BSE.',
    content: 'The Sensex (short for Sensitive Index) is the oldest and most famous stock market index in India. Managed by the Bombay Stock Exchange (BSE), it tracks 30 of the largest, most financially sound, and well-established companies in India. It is similar to the Dow Jones in the US.\n\nBecause it only tracks 30 companies compared to the Nifty\'s 50, it is slightly less broad, but these 30 companies are massive heavyweights that dominate the Indian economy. When you hear news anchors in India say "The market crashed today" or "The market hit a new all-time high," they are almost always referring to the points on the Sensex.\n\nWhile the Nifty 50 is more popular for index investing today due to its broader coverage, the Sensex remains a deeply respected historical indicator of India\'s economic journey over the last few decades.',
    keyTakeaways: [
      'India\'s oldest stock index, tracking 30 massive "blue-chip" companies.',
      'Managed by the Bombay Stock Exchange (BSE).',
      'A key historical indicator of the Indian economy\'s performance.'
    ],
    market: 'india',
    difficulty: 'beginner',
    icon: 'History',
    visualType: 'comparison',
    relatedConcepts: ['nifty50', 'stock-exchanges-india'],
    tags: ['sensex', 'bse', 'index', 'india', 'blue-chip']
  },
  {
    id: 'types-of-stocks',
    title: 'Types of Stocks',
    module: 'stock-market-fundamentals',
    section: 'Types of Stocks',
    oneLiner: 'Categorizing stocks by characteristics: Growth, Value, and Dividend stocks.',
    content: 'Not all stocks are created equal. Just like cars come as sports cars, minivans, or trucks, stocks generally fall into three main categories based on what kind of return an investor expects: Growth, Value, and Dividend stocks.\n\n**Growth Stocks** are the sports cars. These are companies (often in tech) that are growing their revenues and profits very fast. They usually don\'t pay you cash while you hold them; instead, you make money because the stock price shoots up. They are exciting but risky. (Think: Tesla or Amazon in their early days).\n\n**Value Stocks** are like buying a used car at a massive discount. These are companies that are currently unpopular or facing temporary problems, so their stock price is cheaper than what the company is actually worth. Investors buy them hoping the market will realize their true value and the price will bounce back.\n\n**Dividend Stocks** are the reliable minivans. These are usually older, stable companies (like Coca-Cola or utility companies) that don\'t grow very fast anymore. Instead of reinvesting all their profits, they pay a portion of their profits directly to shareholders in cash every few months. This cash payment is called a dividend.',
    keyTakeaways: [
      'Growth stocks focus on rapid price appreciation and rarely pay dividends.',
      'Value stocks are believed to be priced lower than their true worth.',
      'Dividend stocks provide regular cash payouts to investors.'
    ],
    market: 'both',
    difficulty: 'beginner',
    icon: 'Layers',
    visualType: 'comparison',
    relatedConcepts: ['large-cap-mid-cap-small-cap', 'pe-ratio'],
    tags: ['growth', 'value', 'dividends', 'categories', 'strategy']
  },
  {
    id: 'large-cap-mid-cap-small-cap',
    title: 'Market Capitalization (Caps)',
    module: 'stock-market-fundamentals',
    section: 'Types of Stocks',
    oneLiner: 'Grouping companies by their total size and market value.',
    content: 'Market Capitalization (or "Market Cap") is simply a measure of how big a company is. You calculate it by multiplying the current stock price by the total number of shares that exist. Based on this total value, companies are sorted into three main buckets: Large-Cap, Mid-Cap, and Small-Cap.\n\n**Large-Cap** companies are the giants. Usually, these are companies worth more than $10 billion. They are stable, well-known household names (like Microsoft or Reliance Industries). They are generally considered safer investments, but because they are already so huge, they probably won\'t double in size very quickly.\n\n**Mid-Cap** companies are the middle ground, usually worth between $2 billion and $10 billion. They are established but still have plenty of room to grow. They offer a balance of growth potential and stability.\n\n**Small-Cap** companies are the little guys, worth less than $2 billion. These are often young companies or niche businesses. They are much riskier because they could easily go bankrupt during tough times, but they also offer the highest reward—if you find the next big thing while it\'s still a small-cap, your investment could multiply many times over.',
    keyTakeaways: [
      'Market Cap = Stock Price × Total Number of Shares.',
      'Large-caps are giant, stable companies with lower risk and lower growth potential.',
      'Small-caps are smaller companies with high risk but high growth potential.'
    ],
    market: 'both',
    difficulty: 'beginner',
    icon: 'Maximize',
    visualType: 'bar-chart',
    relatedConcepts: ['types-of-stocks', 'sp500'],
    tags: ['market-cap', 'large-cap', 'mid-cap', 'small-cap', 'risk']
  },

  // Module 2: Trading Mechanics
  {
    id: 'market-order',
    title: 'Market Order',
    module: 'trading-mechanics',
    section: 'Order Types',
    oneLiner: 'An instruction to buy or sell a stock immediately at the best available current price.',
    content: 'When you are trading stocks, you have to tell your broker exactly how you want to buy or sell. A "Market Order" is the simplest and fastest way to do this. When you place a market order, you are telling your broker: "I don\'t care exactly what the price is, just get me these shares right now!"\n\nIf you want to buy 10 shares of Apple with a market order, your broker will instantly buy them at the lowest price any seller is currently offering. If you are selling, they will sell to whoever is offering the highest price at that exact second.\n\nThe advantage of a market order is speed and certainty—your trade is almost guaranteed to execute instantly. The disadvantage is that you don\'t control the exact price. In fast-moving markets, the price you actually get might be slightly different than the price you saw on your screen when you clicked "Buy."',
    keyTakeaways: [
      'Executes instantly at the best available current market price.',
      'Guarantees the trade will happen, but does not guarantee the exact price.',
      'Best for highly liquid stocks when you want to get in or out immediately.'
    ],
    market: 'both',
    difficulty: 'beginner',
    icon: 'Zap',
    visualType: 'flow-diagram',
    relatedConcepts: ['limit-order', 'stop-loss', 'bid-ask-spread'],
    tags: ['orders', 'buying', 'selling', 'execution', 'market-order']
  },
  {
    id: 'limit-order',
    title: 'Limit Order',
    module: 'trading-mechanics',
    section: 'Order Types',
    oneLiner: 'An instruction to buy or sell a stock only at a specific price or better.',
    content: 'If a market order is saying "Buy it now at any price," a Limit Order is saying "I will only buy this stock if I can get it for exactly this price or cheaper." It gives you complete control over the price you pay.\n\nImagine a stock is currently trading at $105, but you think that\'s too expensive. You only want to buy it if it drops to $100. You can place a "Buy Limit Order" at $100. Your broker will wait. If the stock drops to $100, your broker buys it. If the stock never drops to $100 and instead goes up to $120, your order simply never executes, and you don\'t buy the stock.\n\nThe same works for selling. If you own a stock at $50 and want to sell it when it hits $60, you place a "Sell Limit Order" at $60. The major advantage is price protection. The disadvantage is that if the stock never reaches your target price, your trade will never happen, and you might miss out on an opportunity.',
    keyTakeaways: [
      'Sets a specific maximum price you are willing to pay, or minimum price you will sell for.',
      'Guarantees the price, but does not guarantee the trade will ever execute.',
      'Great for patient investors trying to get a specific entry or exit point.'
    ],
    market: 'both',
    difficulty: 'intermediate',
    icon: 'Crosshair',
    visualType: 'calculator',
    relatedConcepts: ['market-order', 'stop-loss'],
    tags: ['orders', 'limit', 'price-control', 'trading']
  },
  {
    id: 'stop-loss',
    title: 'Stop-Loss Order',
    module: 'trading-mechanics',
    section: 'Order Types',
    oneLiner: 'An automatic trigger to sell a stock if the price drops to a certain level to prevent massive losses.',
    content: 'A Stop-Loss is your emergency parachute in the stock market. It is a defensive tool used to limit your potential losses on a trade. \n\nLet\'s say you buy a stock at $100. You are hoping it goes to $150, but you want to protect yourself in case the company reports terrible news and the stock crashes. You can place a Stop-Loss order at $90. If the stock goes up, great! The stop-loss does nothing. But if the stock starts dropping and hits $90, your stop-loss is "triggered." It immediately turns into a Market Order and sells your shares automatically, stopping your bleeding.\n\nBy using a stop-loss, you ensured that the worst you could do was lose $10 per share. Without it, you might have gone to sleep, woken up to terrible news, and found the stock at $50. It removes the emotional difficulty of panic-selling by automating your risk management.',
    keyTakeaways: [
      'Acts as an automatic safety net to limit losses on a falling stock.',
      'Once the stock drops to your target price, it triggers an automatic sell order.',
      'Crucial tool for risk management and protecting your capital.'
    ],
    market: 'both',
    difficulty: 'intermediate',
    icon: 'ShieldAlert',
    visualType: 'payoff',
    relatedConcepts: ['market-order', 'limit-order'],
    tags: ['risk-management', 'stop-loss', 'protection', 'orders']
  },
  {
    id: 'bid-ask-spread',
    title: 'Bid-Ask Spread',
    module: 'trading-mechanics',
    section: 'Trading Mechanics',
    oneLiner: 'The difference between the highest price a buyer is willing to pay and the lowest price a seller will accept.',
    content: 'Whenever you look at a stock quote, you will see two different prices: the Bid and the Ask. Understanding them is crucial. \n\nThe **Bid** is the highest price someone is currently willing to pay to BUY the stock. The **Ask** is the lowest price someone is willing to SELL the stock for. The difference between these two numbers is the Bid-Ask Spread.\n\nImagine you want to sell your used car to a dealership. The dealer says "I will BUY your car for $10,000" (This is the Bid). Then you look at the dealer\'s lot, and they are SELLING the exact same car for $11,000 (This is the Ask). The $1,000 difference is the spread—it\'s the profit the middleman (or market maker) keeps for facilitating the trade. In highly traded stocks like Apple, the spread might only be 1 penny. In rare, small-company stocks, the spread could be huge, meaning you lose money immediately just by crossing the spread.',
    keyTakeaways: [
      'Bid = Highest price buyers will pay. Ask = Lowest price sellers will accept.',
      'The Spread is the difference between the Bid and the Ask.',
      'A tight (small) spread means the stock is heavily traded and easy to buy/sell (highly liquid).'
    ],
    market: 'both',
    difficulty: 'intermediate',
    icon: 'ArrowLeftRight',
    visualType: 'comparison',
    relatedConcepts: ['market-order', 'reading-stock-quotes'],
    tags: ['bid', 'ask', 'spread', 'liquidity', 'quotes']
  },
  {
    id: 'market-hours',
    title: 'Stock Market Hours',
    module: 'trading-mechanics',
    section: 'Trading Mechanics',
    oneLiner: 'The official times when major stock exchanges are open for normal trading.',
    content: 'Unlike the cryptocurrency market, which is open 24/7, traditional stock markets have very specific opening and closing bells. You can generally only trade stocks during these official hours.\n\nIn the **United States**, the major exchanges (NYSE and NASDAQ) are open from 9:30 AM to 4:00 PM Eastern Time, Monday through Friday. They are closed on weekends and major US holidays (like Thanksgiving or Christmas).\n\nIn **India**, the BSE and NSE are open from 9:15 AM to 3:30 PM Indian Standard Time, Monday through Friday, and are similarly closed on weekends and Indian public holidays.\n\nThere is also something called "Pre-Market" and "After-Hours" trading. These are special sessions before the market opens and after it closes where you can still trade, but there are far fewer buyers and sellers, making prices jumpy and much more dangerous for beginners.',
    keyTakeaways: [
      'US Markets (Eastern Time): 9:30 AM to 4:00 PM.',
      'Indian Markets (IST): 9:15 AM to 3:30 PM.',
      'Trading outside these hours (After-Hours) is possible but riskier due to low volume.'
    ],
    market: 'both',
    difficulty: 'beginner',
    icon: 'Clock',
    visualType: 'timeline',
    relatedConcepts: ['stock-exchanges-usa', 'stock-exchanges-india'],
    tags: ['hours', 'time', 'pre-market', 'after-hours', 'trading']
  },
  {
    id: 'demat-account',
    title: 'Demat & Brokerage Accounts',
    module: 'trading-mechanics',
    section: 'Account Types',
    oneLiner: 'The digital accounts required to buy, sell, and hold shares electronically.',
    content: 'Decades ago, when you bought a stock, you received a physical paper certificate proving you owned it. You had to lock it in a safe so it wouldn\'t burn in a fire or get stolen. Today, everything is digital. To hold shares digitally, you need a Dematerialized (Demat) account.\n\nIn **India**, the term "Demat Account" is extremely common. You open a Trading Account with a broker (like Zerodha, Upstox, or an old-school bank) to execute the buy/sell orders, and the shares you buy are deposited into your Demat account, which safely stores them electronically.\n\nIn the **US**, people just call this a "Brokerage Account" (like Robinhood, Fidelity, or Charles Schwab). The concept is identical. You deposit cash into the account, use the broker\'s app to buy shares, and the broker holds those digital shares safely in your account. You cannot trade stocks without opening one of these accounts first.',
    keyTakeaways: [
      'Demat stands for Dematerialized—converting paper shares into digital format.',
      'A Trading/Brokerage account lets you place orders; the Demat stores the assets.',
      'You must open an account with a registered broker to trade stocks.'
    ],
    market: 'both',
    difficulty: 'beginner',
    icon: 'Briefcase',
    visualType: 'flow-diagram',
    relatedConcepts: ['what-is-stock-market'],
    tags: ['demat', 'brokerage', 'account', 'zerodha', 'robinhood']
  },
  {
    id: 'reading-stock-quotes',
    title: 'Reading a Stock Quote',
    module: 'trading-mechanics',
    section: 'Reading Stock Quotes',
    oneLiner: 'Understanding the dashboard of numbers (Ticker, Open, High, Low, Close) for a stock.',
    content: 'When you look up a stock on Yahoo Finance or your broker\'s app, you are bombarded with numbers. Here is how to decode the basic stock quote:\n\n**Ticker Symbol:** A 1-to-5 letter abbreviation for the company. Apple is AAPL. Reliance is RELIANCE. Microsoft is MSFT.\n**Last Price:** The price at which the very last trade happened. This is the big number flashing on the screen.\n**Open:** The price of the very first trade when the market opened at 9:30 AM.\n**High & Low:** The highest and lowest prices the stock has hit so far today.\n**Volume:** How many total shares have been traded today. High volume means lots of interest and easy trading; low volume means few people care today.\n**52-Week High/Low:** The highest and lowest price the stock has hit over the entire past year, giving you context on whether the stock is currently expensive or cheap historically.',
    keyTakeaways: [
      'Ticker Symbols are unique abbreviations used to identify companies on an exchange.',
      'Open, High, Low, and Close show the price action for the current day.',
      'Volume shows the total number of shares traded, indicating market interest.'
    ],
    market: 'both',
    difficulty: 'beginner',
    icon: 'Monitor',
    visualType: 'infographic',
    relatedConcepts: ['bid-ask-spread', 'market-order'],
    tags: ['quote', 'ticker', 'volume', 'open', 'close']
  },

  // Module 3: Fundamental Analysis
  {
    id: 'income-statement',
    title: 'Income Statement (P&L)',
    module: 'fundamental-analysis',
    section: 'Financial Statements',
    oneLiner: 'A financial report showing how much money a company made and spent over a period of time.',
    content: 'The Income Statement (also called the Profit & Loss or P&L statement) is like a company\'s report card for a specific quarter or year. It answers the ultimate question: Did the company make a profit, or did it lose money?\n\nIt reads like a simple math problem from top to bottom. \n1. **Top Line (Revenue/Sales):** This is all the money that came in the door from selling products or services.\n2. **Middle (Expenses):** Then, you subtract all the costs of running the business—paying employees, buying raw materials, paying rent, and taxes.\n3. **Bottom Line (Net Income/Profit):** After you subtract all expenses from the revenue, what is left over is the net income. This is the "bottom line." \n\nIf the bottom line is positive, the company is profitable. If it\'s negative, they are burning cash. Investors obsess over the Income Statement because a company that consistently grows its revenue and profit will almost always see its stock price go up over time.',
    keyTakeaways: [
      'Revenue (Top Line) is total money brought in before any costs are subtracted.',
      'Net Income (Bottom Line) is the actual profit left over after all expenses are paid.',
      'Investors look for companies with consistently growing revenue and net income.'
    ],
    market: 'both',
    difficulty: 'intermediate',
    icon: 'FileText',
    visualType: 'flow-diagram',
    relatedConcepts: ['balance-sheet', 'cash-flow-statement', 'eps'],
    tags: ['p-and-l', 'profit', 'revenue', 'income', 'fundamentals']
  },
  {
    id: 'balance-sheet',
    title: 'Balance Sheet',
    module: 'fundamental-analysis',
    section: 'Financial Statements',
    oneLiner: 'A snapshot of everything a company owns (assets) and everything it owes (liabilities).',
    content: 'If the Income Statement is a video showing what happened over the whole year, the Balance Sheet is a photograph showing exactly what the company looks like at one specific moment in time (usually the last day of the year). \n\nIt is divided into two main sides that must perfectly balance each other out:\n**Assets:** Everything of value the company owns. This includes cash in the bank, factories, inventory in warehouses, and even patents.\n**Liabilities:** Everything the company owes to others. This includes bank loans, unpaid bills to suppliers, and mortgages.\n\nThe difference between the two is called **Shareholders\' Equity** (Assets - Liabilities = Equity). This is the theoretical true net worth of the company. If the company sold everything it owned and paid off all its debts, Equity is what would be left over for the shareholders. A healthy company has far more assets than liabilities.',
    keyTakeaways: [
      'Provides a snapshot of financial health at a specific point in time.',
      'Assets (what you own) must equal Liabilities (what you owe) + Equity (net worth).',
      'Investors use it to see if a company has too much debt and could go bankrupt.'
    ],
    market: 'both',
    difficulty: 'intermediate',
    icon: 'Scale',
    visualType: 'comparison',
    relatedConcepts: ['income-statement', 'cash-flow-statement', 'roe'],
    tags: ['assets', 'liabilities', 'equity', 'debt', 'fundamentals']
  },
  {
    id: 'cash-flow-statement',
    title: 'Statement of Cash Flows',
    module: 'fundamental-analysis',
    section: 'Financial Statements',
    oneLiner: 'A report showing exactly how actual cash moved into and out of the company\'s bank accounts.',
    content: 'You might wonder, "If I already have the Income Statement showing profit, why do I need a Cash Flow Statement?" Because in accounting, "profit" isn\'t always real cash. A company can record a huge sale on the Income Statement today, but the customer might not actually pay the cash for 90 days. You can\'t pay your employees with "recorded sales," you need hard cash.\n\nThe Cash Flow Statement strips away all the accounting tricks and shows only real, hard cash entering and leaving the bank accounts. It tracks cash from three sources:\n1. **Operations:** Cash generated from selling the core product.\n2. **Investing:** Cash spent on buying new factories or equipment.\n3. **Financing:** Cash from taking out loans, or cash paid out as dividends.\n\n"Cash is King" in business. Many companies have gone bankrupt while showing a "profit" on their income statement simply because they ran out of actual cash to pay their bills. This statement protects investors from accounting illusions.',
    keyTakeaways: [
      'Tracks the actual movement of hard cash in and out of the business.',
      'Profit on an income statement doesn\'t always mean the company has cash on hand.',
      'Positive free cash flow is a massive indicator of a healthy, sustainable business.'
    ],
    market: 'both',
    difficulty: 'advanced',
    icon: 'Banknote',
    visualType: 'flow-diagram',
    relatedConcepts: ['income-statement', 'balance-sheet'],
    tags: ['cash', 'liquidity', 'operations', 'fundamentals']
  },
  {
    id: 'pe-ratio',
    title: 'P/E Ratio (Price-to-Earnings)',
    module: 'fundamental-analysis',
    section: 'Key Ratios',
    oneLiner: 'A valuation metric measuring how much you are paying for every $1 of a company\'s profit.',
    content: 'The P/E ratio is the most famous metric in stock investing. It helps answer the ultimate question: "Is this stock too expensive?" \n\nYou calculate it by taking the Stock Price and dividing it by the Earnings Per Share (profit). For example, if a stock costs $100 and the company makes $5 in profit per share, the P/E ratio is 20 ($100 / $5). \n\nWhat does a P/E of 20 mean? It means you are paying $20 for every $1 of profit the company makes. Alternatively, it means if the company never grows, it would take 20 years for the company to earn back your purchase price. \n\nA low P/E (like 10) usually means the stock is "cheap" or a Value stock. A high P/E (like 50 or 100) means the stock is "expensive," but investors are willing to pay that high price because they expect the company to grow its profits massively in the future (like a hot tech Growth stock).',
    keyTakeaways: [
      'P/E = Stock Price divided by Earnings Per Share.',
      'Tells you how much you are paying for $1 of current earnings.',
      'High P/E means investors expect fast growth; Low P/E means it might be undervalued (or dying).'
    ],
    market: 'both',
    difficulty: 'intermediate',
    icon: 'Percent',
    visualType: 'calculator',
    relatedConcepts: ['eps', 'types-of-stocks', 'earnings-reports'],
    tags: ['pe-ratio', 'valuation', 'expensive', 'cheap', 'ratios']
  },
  {
    id: 'roe',
    title: 'ROE (Return on Equity)',
    module: 'fundamental-analysis',
    section: 'Key Ratios',
    oneLiner: 'A measure of how efficiently a company uses shareholders\' money to generate profit.',
    content: 'Imagine you give two different friends $1,000 to start a lemonade stand. At the end of the year, Friend A makes $100 in profit. Friend B makes $250 in profit. Friend B is much better at turning your invested money into profit. Return on Equity (ROE) measures exactly this for giant public companies.\n\nROE is calculated by taking Net Income (profit) and dividing it by Shareholders\' Equity (the money investors put in plus retained earnings). It is expressed as a percentage. An ROE of 15% means for every $100 of shareholder equity, the company generated $15 in profit that year.\n\nLegendary investor Warren Buffett loves ROE. He looks for companies that consistently have a high ROE (usually above 15%) because it shows the company\'s management is incredibly efficient at using capital to grow the business without needing to constantly borrow money from banks.',
    keyTakeaways: [
      'ROE = Net Income divided by Shareholders\' Equity.',
      'Measures how effectively management is using investors\' money to generate profits.',
      'A consistently high ROE (15%+) is the hallmark of a great business with a competitive advantage.'
    ],
    market: 'both',
    difficulty: 'advanced',
    icon: 'TrendingUp',
    visualType: 'calculator',
    relatedConcepts: ['balance-sheet', 'income-statement', 'pe-ratio'],
    tags: ['roe', 'profitability', 'efficiency', 'management', 'ratios']
  },
  {
    id: 'eps',
    title: 'EPS (Earnings Per Share)',
    module: 'fundamental-analysis',
    section: 'Key Ratios',
    oneLiner: 'The total profit of a company divided by the number of outstanding shares.',
    content: 'When a giant company announces they made $10 Billion in profit, it sounds impressive. But if that company has 10 billion shares floating around, it means they only made $1 of profit per share. Earnings Per Share (EPS) breaks down giant corporate profits into a bite-sized number that relates directly to the single share you hold in your hand.\n\nTo calculate it, you take Total Net Income and divide it by the Total Number of Shares. If a company makes $100 million in profit, and there are 20 million shares, the EPS is $5.00.\n\nEPS is the single most heavily watched number on Wall Street. When companies release their quarterly earnings reports, analysts predict what the EPS will be. If the company "beats" the estimate (they report an EPS of $5.50 when analysts expected $5.00), the stock usually shoots up. If they "miss," the stock crashes. Growing EPS year over year is the #1 driver of a rising stock price.',
    keyTakeaways: [
      'EPS = Total Profit divided by Number of Shares.',
      'Shows exactly how much profit is allocated to each single share of stock.',
      'Consistent growth in EPS is the primary engine that drives stock prices higher over time.'
    ],
    market: 'both',
    difficulty: 'intermediate',
    icon: 'PieChart',
    visualType: 'calculator',
    relatedConcepts: ['pe-ratio', 'income-statement', 'earnings-reports'],
    tags: ['eps', 'earnings', 'profit', 'shares', 'ratios']
  },
  {
    id: 'earnings-reports',
    title: 'Earnings Reports & Seasons',
    module: 'fundamental-analysis',
    section: 'Earnings & Reports',
    oneLiner: 'The quarterly events where public companies reveal their financial results to the world.',
    content: 'Four times a year, every public company must legally open its books and show the world how much money it made (or lost). These events are called Earnings Reports, and the few weeks when most companies report is known as "Earnings Season." It is the most volatile and exciting time in the stock market.\n\nDuring an earnings report, a company will publish its latest Income Statement, Balance Sheet, and Cash Flow Statement. The CEO and CFO will also host a public phone call (Earnings Call) to explain the results and give "Guidance"—their prediction of how the company will perform in the next quarter.\n\nStock prices often gap up or crash wildly immediately after an earnings report. This doesn\'t just depend on whether the numbers were good, but whether they were *better than expected*. If a company announces record profits, but Wall Street was expecting even *higher* profits, the stock might crash anyway. Trading right before earnings is basically gambling.',
    keyTakeaways: [
      'Public companies must report their financial results every 3 months (quarterly).',
      'Guidance (predictions for the future) often impacts the stock price more than past results.',
      'Stock prices are highly volatile around earnings dates based on meeting or missing analyst expectations.'
    ],
    market: 'both',
    difficulty: 'intermediate',
    icon: 'Megaphone',
    visualType: 'timeline',
    relatedConcepts: ['eps', 'sec', 'pe-ratio'],
    tags: ['earnings', 'quarterly', 'guidance', 'volatility', 'reports']
  },

  // Module 4: Technical Analysis
  {
    id: 'candlestick-basics',
    title: 'How to Read a Candlestick',
    module: 'technical-analysis',
    section: 'Candlestick Basics',
    oneLiner: 'A visual way to display the high, low, open, and close prices of a stock for a specific time period.',
    content: 'When looking at a stock chart, beginners usually look at a simple line going up or down. Professionals use Candlestick charts because they pack way more information into the same space. A single "candle" represents all the price action for a specific time frame (like 1 day, or 1 hour).\n\nA candlestick has two main parts: the "Body" (the thick middle part) and the "Wicks" or "Shadows" (the thin lines sticking out top and bottom).\n\nIf the candle is GREEN (or white), the stock went UP. The bottom of the thick body is the Open price, and the top of the body is the Close price. \nIf the candle is RED (or black), the stock went DOWN. The top of the body is the Open price, and the bottom is the Close price.\n\nThe thin Wicks sticking out show the absolute Highest and Lowest prices the stock hit during that time period. By just glancing at a green candle with a very long top wick, a trader instantly knows: "Buyers pushed the price way up, but sellers fought back and pushed it down before the day ended."',
    keyTakeaways: [
      'The thick Body shows the Open and Close prices.',
      'Green/White means the price closed higher than it opened (Bullish).',
      'Red/Black means the price closed lower than it opened (Bearish).',
      'The thin Wicks show the absolute highest and lowest prices reached.'
    ],
    market: 'both',
    difficulty: 'beginner',
    icon: 'CandlestickChart',
    visualType: 'candlestick',
    relatedConcepts: ['reading-stock-quotes', 'candlestick-patterns'],
    tags: ['candlestick', 'charts', 'open-close', 'wicks', 'technical']
  },
  {
    id: 'candlestick-patterns',
    title: 'Introduction to Candlestick Patterns',
    module: 'technical-analysis',
    section: 'Candlestick Patterns',
    oneLiner: 'Specific shapes formed by one or multiple candlesticks that hint at what the price might do next.',
    content: 'Once you know how to read a single candlestick, you start noticing that certain shapes, or combinations of 2-3 candles in a row, repeat themselves over and over again in the market. Technical traders believe these repeating patterns reveal the psychology of buyers and sellers, and can be used to predict future price moves.\n\nCandlestick patterns are generally divided into Reversal patterns and Continuation patterns. A "Bullish Reversal" pattern appearing after a long downtrend signals that sellers are exhausted and the price might be about to shoot up. A "Bearish Reversal" appearing at the top of a rally warns that buyers are running out of steam and the price might crash.\n\nWhile patterns are incredibly popular, they are not magic crystals. They deal in probabilities, not certainties. A smart trader never blindly buys just because they see a pattern; they use it as one clue among many.',
    keyTakeaways: [
      'Patterns are repeating shapes that reflect human psychology (fear and greed).',
      'They are used to predict if a trend will reverse or continue.',
      'They indicate probabilities, not guarantees.'
    ],
    market: 'both',
    difficulty: 'intermediate',
    icon: 'Shapes',
    visualType: 'candlestick',
    relatedConcepts: ['candlestick-basics', 'doji', 'hammer', 'engulfing'],
    tags: ['patterns', 'psychology', 'reversal', 'continuation', 'technical']
  },
  {
    id: 'doji',
    title: 'The Doji Pattern',
    module: 'technical-analysis',
    section: 'Candlestick Patterns',
    oneLiner: 'A candlestick with almost no body, representing total indecision in the market.',
    content: 'A Doji (pronounced doe-jee) is one of the easiest candlestick patterns to spot. It looks like a plus sign (+) or a cross. It happens when a stock\'s Open price and Close price are exactly the same (or extremely close).\n\nWhat is the story behind a Doji? Imagine a brutal tug-of-war. The buyers pull the price way up (creating a high top wick). Then the sellers pull the price way down (creating a low bottom wick). But by the end of the day, neither side wins, and the price closes exactly where it started.\n\nA Doji signifies total indecision in the market. By itself, it doesn\'t tell you which way the market will go. But if you see a Doji after a massive, multi-day stock rally, it acts as a massive warning sign. It means the buyers who were driving the price up have suddenly lost their momentum. A reversal downward might be coming soon.',
    keyTakeaways: [
      'Looks like a cross or plus sign because the open and close prices are nearly identical.',
      'Represents a fierce battle between buyers and sellers ending in a tie (indecision).',
      'Often acts as a warning sign of a potential trend reversal.'
    ],
    market: 'both',
    difficulty: 'intermediate',
    icon: 'Cross',
    visualType: 'candlestick',
    relatedConcepts: ['candlestick-patterns', 'hammer'],
    tags: ['doji', 'indecision', 'reversal', 'candlestick']
  },
  {
    id: 'hammer',
    title: 'The Hammer Pattern',
    module: 'technical-analysis',
    section: 'Candlestick Patterns',
    oneLiner: 'A bullish reversal candlestick with a long lower wick that looks like a hammer.',
    content: 'The Hammer is a powerful "Bullish Reversal" pattern. You look for it at the very bottom of a downtrend when a stock has been dropping for days. It looks exactly like its name: a small body at the top, and a very long lower wick (the handle), with little to no upper wick.\n\nThe psychology behind the Hammer is dramatic. The market opens, and panicked sellers immediately dump the stock, driving the price deep into the basement (creating the long lower wick). It looks like a bloodbath. But then, suddenly, massive buyers step in. They buy up all the cheap shares, overpowering the sellers, and push the price all the way back up to close near the top.\n\nThis dramatic rejection of lower prices shows that the "bears" (sellers) are exhausted and the "bulls" (buyers) have taken control. Traders often buy immediately after seeing a hammer, anticipating a new uptrend.',
    keyTakeaways: [
      'Found at the bottom of a downtrend.',
      'Has a small body at the top and a long lower wick (at least twice the length of the body).',
      'Shows a dramatic rejection of lower prices as buyers step in to rescue the stock.'
    ],
    market: 'both',
    difficulty: 'intermediate',
    icon: 'Hammer',
    visualType: 'candlestick',
    relatedConcepts: ['candlestick-patterns', 'doji'],
    tags: ['hammer', 'bullish', 'reversal', 'support', 'candlestick']
  },
  {
    id: 'engulfing',
    title: 'Engulfing Patterns',
    module: 'technical-analysis',
    section: 'Candlestick Patterns',
    oneLiner: 'A two-candle pattern where a massive second candle completely swallows the first one.',
    content: 'An Engulfing pattern is a powerful two-candle signal that screams "A massive shift in momentum just happened." It comes in two flavors: Bullish and Bearish.\n\nIn a **Bullish Engulfing**, you have a small red (down) candle on Monday. On Tuesday, a massive green (up) candle forms. The green body of Tuesday is so big that it completely covers (engulfs) the entire red body from Monday. This means buyers have violently ripped control away from sellers. It\'s a great signal to buy.\n\nIn a **Bearish Engulfing**, the opposite happens at the top of an uptrend. You have a small green candle, followed the next day by a giant red candle that completely swallows it. This means the buyers pushed a little, but then a massive wave of sellers dumped their shares, entirely erasing the previous day\'s progress. It\'s a huge warning sign to sell and get out.',
    keyTakeaways: [
      'A two-candle pattern showing a total shift in momentum.',
      'Bullish Engulfing (Green swallowing Red) happens at the bottom and signals a buy.',
      'Bearish Engulfing (Red swallowing Green) happens at the top and signals a sell.'
    ],
    market: 'both',
    difficulty: 'intermediate',
    icon: 'Maximize',
    visualType: 'candlestick',
    relatedConcepts: ['candlestick-patterns', 'chart-patterns'],
    tags: ['engulfing', 'momentum', 'bullish', 'bearish', 'candlestick']
  },
  {
    id: 'chart-patterns',
    title: 'Macro Chart Patterns',
    module: 'technical-analysis',
    section: 'Chart Patterns',
    oneLiner: 'Large visual shapes drawn over weeks or months of price action to predict major breakouts.',
    content: 'While candlestick patterns focus on 1 or 2 days of action, Chart Patterns zoom out. These are massive formations that take weeks, months, or even years to form. Traders draw lines connecting the highs and lows to find recognizable shapes like Triangles, Flags, Channels, and Wedges.\n\nThink of a chart pattern like a coiled spring. For months, the price bounces between an invisible ceiling (resistance) and an invisible floor (support), getting tighter and tighter (like in a Triangle pattern). Tension builds as buyers and sellers fight to a standstill.\n\nEventually, the price has to break out of the shape. When it finally breaks through that ceiling or floor, the coiled spring releases, resulting in a massive, explosive price movement. Traders study these macro shapes so they can place their trades right before the explosion happens.',
    keyTakeaways: [
      'Chart patterns take weeks or months to form, revealing the long-term battle between buyers and sellers.',
      'Prices consolidate inside shapes (like triangles) building up tension.',
      'Traders look for "breakouts" when the price explodes out of the pattern.'
    ],
    market: 'both',
    difficulty: 'intermediate',
    icon: 'TrendingUp',
    visualType: 'line-chart',
    relatedConcepts: ['head-and-shoulders', 'support-resistance'],
    tags: ['chart-patterns', 'breakout', 'triangles', 'macro', 'technical']
  },
  {
    id: 'head-and-shoulders',
    title: 'Head and Shoulders Pattern',
    module: 'technical-analysis',
    section: 'Chart Patterns',
    oneLiner: 'One of the most famous bearish patterns, signaling the end of a long uptrend.',
    content: 'The Head and Shoulders is arguably the most famous chart pattern in all of technical analysis. It is a massive bearish reversal pattern that looks exactly like a human outline: a smaller peak (left shoulder), a higher peak (the head), and then another smaller peak (the right shoulder).\n\nThe story it tells is the slow death of a bull market. \n1. **Left Shoulder:** The stock goes up, hits a peak, and pulls back. Normal.\n2. **Head:** Buyers push it up again to a massive new all-time high, but then sellers force it all the way back down to the baseline (the "Neckline").\n3. **Right Shoulder:** Buyers try one last desperate time to push the price up, but they are too weak. They can\'t reach the previous high (the head), and the price falls back down.\n\nOnce the price drops below the "Neckline" connecting the bottoms, the pattern is confirmed. It triggers a massive sell-off as everyone realizes the uptrend is officially dead.',
    keyTakeaways: [
      'A massive bearish reversal pattern signaling the end of an uptrend.',
      'Consists of three peaks: a high peak in the middle surrounded by two lower peaks.',
      'The "Neckline" is the support level; when it breaks, a major crash often follows.'
    ],
    market: 'both',
    difficulty: 'advanced',
    icon: 'User',
    visualType: 'line-chart',
    relatedConcepts: ['chart-patterns', 'support-resistance'],
    tags: ['head-and-shoulders', 'bearish', 'reversal', 'chart-patterns']
  },
  {
    id: 'moving-averages',
    title: 'Moving Averages (SMA & EMA)',
    module: 'technical-analysis',
    section: 'Technical Indicators',
    oneLiner: 'A squiggly line on the chart that smooths out wild daily price swings to show the true trend.',
    content: 'Stock prices are incredibly noisy, jumping up and down erratically every single day. A Moving Average is a mathematical tool that cuts through this noise to show you the actual, underlying trend of the stock.\n\nA 50-day Simple Moving Average (SMA) simply takes the closing price of the last 50 days, adds them up, and divides by 50. It plots that average as a smooth line on your chart. As each new day happens, the oldest day is dropped off, so the average "moves."\n\nThere are two main rules traders use: \n1. **Trend Identification:** If the stock price is above the Moving Average line, it\'s in an uptrend (buy). If it\'s below the line, it\'s in a downtrend (sell).\n2. **Support/Resistance:** The line often acts as a bouncy floor. In a strong uptrend, a stock will often drop down, "touch" the 50-day moving average, and bounce right back up. \nThe most famous moving averages are the 50-day (medium trend) and the 200-day (massive long-term trend).',
    keyTakeaways: [
      'Smooths out daily price volatility to reveal the true underlying trend.',
      'Price above the MA line indicates an uptrend; below indicates a downtrend.',
      'The 50-day and 200-day are the most widely watched moving averages by institutions.'
    ],
    market: 'both',
    difficulty: 'intermediate',
    icon: 'Activity',
    visualType: 'line-chart',
    relatedConcepts: ['macd', 'support-resistance'],
    tags: ['sma', 'ema', 'moving-average', 'trend', 'indicators']
  },
  {
    id: 'rsi',
    title: 'RSI (Relative Strength Index)',
    module: 'technical-analysis',
    section: 'Technical Indicators',
    oneLiner: 'An indicator that tells you if a stock has gone up or down too fast and is due for a snapback.',
    content: 'Imagine stretching a rubber band. You can pull it pretty far, but eventually, it gets overstretched and snaps violently back. The Relative Strength Index (RSI) is an indicator that measures how stretched the rubber band of a stock\'s price has become.\n\nRSI is a momentum oscillator, meaning it is a line that wiggles back and forth on a scale from 0 to 100.\n\n**Overbought (Above 70):** If a stock shoots straight up for 10 days in a row, the RSI will climb above 70. This means the stock is "Overbought." Buyers have gotten too greedy, the rubber band is stretched to the max, and a pullback or crash is highly likely soon.\n**Oversold (Below 30):** If a stock crashes brutally for days, the RSI will drop below 30. It is "Oversold." Panic has pushed the price artificially low, and it is ripe for a "bounce" back upward as bargain hunters step in.',
    keyTakeaways: [
      'An oscillator scaling from 0 to 100 measuring the speed of price movements.',
      'RSI > 70 means Overbought (price went up too fast, due for a drop).',
      'RSI < 30 means Oversold (price dropped too fast, due for a bounce).'
    ],
    market: 'both',
    difficulty: 'intermediate',
    icon: 'Activity',
    visualType: 'line-chart',
    relatedConcepts: ['macd', 'bollinger-bands'],
    tags: ['rsi', 'momentum', 'overbought', 'oversold', 'indicators']
  },
  {
    id: 'macd',
    title: 'MACD (Moving Average Convergence Divergence)',
    module: 'technical-analysis',
    section: 'Technical Indicators',
    oneLiner: 'A popular indicator used to spot changes in a stock\'s momentum and trend direction.',
    content: 'The MACD (often pronounced "Mac-Dee") looks complicated, but it\'s simply a tool that compares two different moving averages (usually a fast 12-day and a slow 26-day average) to see if a stock is speeding up or slowing down.\n\nIt consists of two wobbly lines at the bottom of your screen. The magical moment traders look for is the "Crossover."\n\n**Bullish Crossover (Buy):** When the fast MACD line crosses UP and over the slower signal line. This means recent momentum is suddenly stronger than older momentum—the stock is waking up and starting a new uptrend.\n**Bearish Crossover (Sell):** When the fast MACD line crosses DOWN under the slow line. This means the stock is running out of gas. The uptrend is dying, and a downward move is likely starting.\nThe MACD is brilliant at confirming trends but is a "lagging" indicator, meaning it only triggers after the move has already started.',
    keyTakeaways: [
      'Measures the relationship between a fast and slow moving average.',
      'A cross upward signals bullish momentum (Buy).',
      'A cross downward signals bearish momentum (Sell).'
    ],
    market: 'both',
    difficulty: 'advanced',
    icon: 'TrendingUp',
    visualType: 'comparison',
    relatedConcepts: ['moving-averages', 'rsi'],
    tags: ['macd', 'momentum', 'crossover', 'trend', 'indicators']
  },
  {
    id: 'bollinger-bands',
    title: 'Bollinger Bands',
    module: 'technical-analysis',
    section: 'Technical Indicators',
    oneLiner: 'A set of lines drawn around the price that act like a dynamic envelope to measure volatility.',
    content: 'Bollinger Bands look like an invisible tunnel drawn around a stock\'s price on the chart. There is a middle line (a simple moving average), an Upper Band, and a Lower Band. These bands expand and contract automatically based on how wild the stock is acting (volatility).\n\nThey offer two massive clues to traders:\n1. **The Squeeze:** When the stock is boring, the Upper and Lower bands squeeze tightly together. Traders know that a long period of quiet is almost always followed by a massive explosion in price (though the bands don\'t tell you which direction!).\n2. **The Rubber Band Effect:** 95% of all price action happens INSIDE the bands. If a stock suddenly spikes and pierces outside the Upper Band, it is considered historically extreme. Often, the price will snap back inside the bands toward the middle line, creating a trading opportunity for "mean reversion" traders.',
    keyTakeaways: [
      'Bands expand during wild, volatile markets and squeeze tight during quiet markets.',
      'A "Squeeze" (tight bands) often precedes a massive, explosive price move.',
      'Prices touching or piercing the outer bands are extreme and often revert to the middle.'
    ],
    market: 'both',
    difficulty: 'advanced',
    icon: 'CircleDashed',
    visualType: 'line-chart',
    relatedConcepts: ['moving-averages', 'rsi'],
    tags: ['bollinger', 'volatility', 'bands', 'squeeze', 'indicators']
  },
  {
    id: 'support-resistance',
    title: 'Support and Resistance',
    module: 'technical-analysis',
    section: 'Chart Strategies',
    oneLiner: 'Invisible floors (support) and ceilings (resistance) where stock prices frequently stop and reverse.',
    content: 'If you only learn one thing in technical analysis, it should be Support and Resistance. They are the foundation of almost all trading strategies. They represent psychological levels where massive crowds of buyers and sellers are waiting.\n\n**Support (The Floor):** Imagine a stock falling from $50 down to $40. At $40, it stops and bounces back up. Months later, it falls to $40 again, and magically bounces up again. $40 is a Support Level. It\'s a price where thousands of investors think, "This is dirt cheap!" and rush in to buy, creating a floor that prevents the price from falling further.\n\n**Resistance (The Ceiling):** The opposite is Resistance. A stock climbs to $100 and drops. It climbs back to $100 and drops again. $100 is a Resistance Level. Every time the price hits $100, investors think, "This is too expensive, I\'m taking my profits!" Their massive selling pushes the price back down.\nThe magic rule: When a ceiling (resistance) is finally broken and the price shoots through, that old ceiling usually becomes the new floor (support).',
    keyTakeaways: [
      'Support is a price floor where buying pressure prevents further drops.',
      'Resistance is a price ceiling where selling pressure prevents further gains.',
      'When price breaks through Resistance, that level often flips to become new Support.'
    ],
    market: 'both',
    difficulty: 'beginner',
    icon: 'ArrowUpFromLine',
    visualType: 'line-chart',
    relatedConcepts: ['chart-patterns', 'moving-averages', 'limit-order'],
    tags: ['support', 'resistance', 'levels', 'psychology', 'technical']
  },

  // Module 5: Derivatives
  {
    id: 'futures-basics',
    title: 'Futures Contracts Basics',
    module: 'derivatives',
    section: 'Futures',
    oneLiner: 'A legal agreement to buy or sell an asset at a predetermined price at a specific time in the future.',
    content: 'To understand futures, step away from the stock market and imagine a farmer growing wheat. In May, the farmer plants his wheat, hoping to sell it for $5 a bushel in September. But he is terrified the price might crash to $3 by September, bankrupting him. A bread factory is terrified the price might rocket to $8, bankrupting them. \n\nSo, they sign a Futures Contract today. The factory agrees to buy the wheat in September for exactly $5, no matter what happens in the real world. Both sides have "locked in" their price and eliminated their risk. This is the original purpose of futures: hedging.\n\nToday, you don\'t need to be a farmer to trade futures. Speculators trade futures on Gold, Oil, and the S&P 500 index. You never actually receive barrels of oil; you just bet on whether the price will be higher or lower than the contract price when it expires. Futures require massive leverage, meaning you can control huge amounts of money with very little upfront cash, making them incredibly risky for beginners.',
    keyTakeaways: [
      'A legally binding contract to buy/sell an asset in the future at a price agreed upon today.',
      'Originally designed for producers and corporations to hedge against price swings.',
      'Highly leveraged, meaning you can make or lose massive amounts of money very quickly.'
    ],
    market: 'both',
    difficulty: 'advanced',
    icon: 'CalendarClock',
    visualType: 'timeline',
    relatedConcepts: ['options-basics'],
    tags: ['futures', 'derivatives', 'hedging', 'leverage', 'contracts']
  },
  {
    id: 'options-basics',
    title: 'Introduction to Options',
    module: 'derivatives',
    section: 'Options Basics',
    oneLiner: 'A contract giving you the right, but not the obligation, to buy or sell a stock at a specific price.',
    content: 'Options are derivatives, meaning they derive their value from an underlying stock. While a Futures contract FORCES you to buy or sell, an Option simply gives you the RIGHT (or option) to do so.\n\nImagine you see a house you want to buy for $300,000, but you need 3 months to get the money. You pay the seller a non-refundable $5,000 fee for a contract giving you the "Option" to buy the house for $300,000 anytime in the next 3 months. \n\nIf a new highway is announced next door and the house value skyrockets to $500,000, you are thrilled! You exercise your option, buy the house for the agreed $300,000, and make a massive profit. \nIf the house turns out to be haunted and the value drops to $100,000, you simply walk away. You aren\'t forced to buy it. You only lose the $5,000 fee you paid for the contract.\nThis is exactly how stock options work. They allow you to control 100 shares of a stock for a fraction of the cost, defining your maximum risk while offering massive upside.',
    keyTakeaways: [
      'Gives you the right, but not the obligation, to buy/sell a stock at a set price.',
      '1 Option contract always controls exactly 100 shares of the underlying stock.',
      'The most you can lose when buying an option is the price you paid for the contract.'
    ],
    market: 'both',
    difficulty: 'advanced',
    icon: 'ToggleRight',
    visualType: 'payoff',
    relatedConcepts: ['call-options', 'put-options', 'strike-price-premium'],
    tags: ['options', 'derivatives', 'leverage', 'contracts']
  },
  {
    id: 'call-options',
    title: 'Call Options',
    module: 'derivatives',
    section: 'Options Basics',
    oneLiner: 'A contract that profits when the underlying stock price goes UP.',
    content: 'When you buy a Call Option, you are making a bullish bet. You are buying the right to BUY 100 shares of a stock at a specific price (the strike price) before a specific expiration date.\n\nLet\'s say Apple is currently trading at $150. You think they are going to announce a revolutionary new iPhone next month and the stock will explode to $200. You could buy 100 shares of Apple for $15,000, which is very expensive. \n\nInstead, you buy a Call Option with a strike price of $160 expiring next month, which might only cost you $500. \nIf Apple shoots to $200, your option gives you the right to buy those 100 shares for only $160. You instantly make a massive profit, having only risked $500. But if Apple stays flat or drops to $140, your option expires entirely worthless, and you lose your $500. You buy calls when you are very confident a stock is going UP.',
    keyTakeaways: [
      'A Call Option gives you the right to BUY shares at a set price.',
      'You buy a Call when you believe the stock price will go UP.',
      'Offers massive leverage: controlling 100 shares for a small fraction of the stock price.'
    ],
    market: 'both',
    difficulty: 'advanced',
    icon: 'TrendingUp',
    visualType: 'payoff',
    relatedConcepts: ['options-basics', 'put-options', 'strike-price-premium'],
    tags: ['call', 'bullish', 'options', 'leverage']
  },
  {
    id: 'put-options',
    title: 'Put Options',
    module: 'derivatives',
    section: 'Options Basics',
    oneLiner: 'A contract that profits when the underlying stock price goes DOWN.',
    content: 'A Put Option is the exact opposite of a Call Option. It is a bearish bet. When you buy a Put, you are buying the right to SELL 100 shares of a stock at a specific price, no matter how far the actual stock price falls.\n\nImagine you own 100 shares of Tesla at $200. You are terrified the market is going to crash next week, but you don\'t want to sell your shares. You can buy a Put Option with a strike price of $190. \n\nIf Tesla drops to $100, you don\'t care! Your Put Option gives you the legal right to force someone to buy your shares for $190. You are protected. This is called using a put as "insurance."\nAlternatively, speculators just buy Puts on companies they hate. If a company goes bankrupt and drops to $0, a Put Option holder becomes incredibly rich. You buy puts when you think a stock is going DOWN.',
    keyTakeaways: [
      'A Put Option gives you the right to SELL shares at a set price.',
      'You buy a Put when you believe the stock price will go DOWN.',
      'Can be used as an aggressive bearish bet, or as an insurance policy for stocks you already own.'
    ],
    market: 'both',
    difficulty: 'advanced',
    icon: 'TrendingDown',
    visualType: 'payoff',
    relatedConcepts: ['options-basics', 'call-options', 'strike-price-premium'],
    tags: ['put', 'bearish', 'options', 'insurance', 'shorting']
  },
  {
    id: 'strike-price-premium',
    title: 'Strike Price & Premium',
    module: 'derivatives',
    section: 'Options Basics',
    oneLiner: 'The core mechanics of an option: The target price (Strike) and the cost to buy the contract (Premium).',
    content: 'When you look at an options chain, two terms dictate everything: Strike Price and Premium.\n\n**The Strike Price:** This is the exact price at which your contract allows you to buy (Call) or sell (Put) the stock. If a stock is currently at $100, you might buy a $110 Strike Call Option. This means you are making a bet that the stock will blast past $110 before the contract expires. The further away the strike price is from the current price, the cheaper the option is, because it\'s less likely to happen.\n\n**The Premium:** This is the actual price tag of the option contract. It is the money that leaves your account when you hit "Buy." Because one contract always controls 100 shares, premiums are quoted on a per-share basis. If you see a premium listed as $2.50, the contract will actually cost you $250 ($2.50 x 100 shares). The premium is entirely based on time and volatility. If the stock is crazy volatile and the expiration is 6 months away, the premium will be very expensive.',
    keyTakeaways: [
      'Strike Price: The predetermined price at which the option allows you to buy or sell the stock.',
      'Premium: The cost to purchase the option contract.',
      'Premium displayed is multiplied by 100 to get the actual total cost of the contract.'
    ],
    market: 'both',
    difficulty: 'advanced',
    icon: 'Tag',
    visualType: 'calculator',
    relatedConcepts: ['options-basics', 'call-options', 'options-greeks'],
    tags: ['strike', 'premium', 'options', 'pricing']
  },
  {
    id: 'options-greeks',
    title: 'The Options Greeks',
    module: 'derivatives',
    section: 'Options Greeks',
    oneLiner: 'Mathematical variables (Delta, Theta, Gamma, Vega) used to measure the risks and pricing of an option.',
    content: 'Stock pricing is simple: supply and demand. Option pricing involves complex mathematics because an option\'s price is racing against a ticking clock and changing volatility. Wall Street uses Greek letters to measure exactly how an option\'s price will behave. \n\nIf you don\'t understand the Greeks, trading options is literally blind gambling. \n\nHere is a quick overview:\n**Delta:** Measures how much the option\'s price will move if the stock moves by $1.\n**Theta:** Measures how much value the option loses every single day just because time is passing (time decay).\n**Vega:** Measures how much the option\'s price will change if the market suddenly becomes more volatile or panicked.\n**Gamma:** Measures how fast Delta itself is changing (the acceleration of the option).\nUnderstanding these numbers allows professional traders to engineer highly specific trades that can profit even if the stock price goes completely flat.',
    keyTakeaways: [
      'The Greeks are risk measures that dictate how an option\'s premium will change.',
      'They are essential for understanding why an option is priced the way it is.',
      'Delta (Price), Theta (Time), and Vega (Volatility) are the three most important.'
    ],
    market: 'both',
    difficulty: 'advanced',
    icon: 'Sigma',
    visualType: 'mindmap',
    relatedConcepts: ['delta', 'theta', 'strike-price-premium'],
    tags: ['greeks', 'math', 'risk', 'options', 'pricing']
  },
  {
    id: 'delta',
    title: 'Delta (Directional Risk)',
    module: 'derivatives',
    section: 'Options Greeks',
    oneLiner: 'Measures how much an option\'s price will change for every $1 move in the underlying stock.',
    content: 'Delta is the most important Greek. It tells you exactly how sensitive your option is to the movement of the actual stock.\n\nImagine you own a Call Option with a Delta of 0.50. If the underlying stock goes up by exactly $1.00, the price of your option will go up by $0.50. If the stock drops by $1.00, your option loses $0.50.\n\nDelta ranges from 0 to 1.00 for Call options (and 0 to -1.00 for Puts). \nIf you buy an option where the strike price is deeply "In The Money" (meaning the stock has already passed your strike price), the Delta will be close to 1.00. This means the option moves almost dollar-for-dollar identically with the stock.\nIf you buy a cheap, lottery-ticket option far away from the current price, the Delta might be 0.10. It is barely sensitive to small stock movements. Traders also use Delta as a rough probability: A 0.20 Delta implies there is only a 20% chance the option will be profitable at expiration.',
    keyTakeaways: [
      'Tells you how much your option price changes when the stock moves by $1.',
      'Call Deltas are positive (0 to 1); Put Deltas are negative (0 to -1).',
      'It is widely used as an estimate of the probability that the option will expire profitable.'
    ],
    market: 'both',
    difficulty: 'advanced',
    icon: 'ArrowUpRight',
    visualType: 'calculator',
    relatedConcepts: ['options-greeks', 'call-options'],
    tags: ['delta', 'greeks', 'probability', 'direction']
  },
  {
    id: 'theta',
    title: 'Theta (Time Decay)',
    module: 'derivatives',
    section: 'Options Greeks',
    oneLiner: 'Measures how much value an option loses every single day as it gets closer to expiration.',
    content: 'Theta is the silent killer of option buyers, and the best friend of option sellers. \n\nUnlike stocks, which you can hold forever, options expire on a specific date. Because of this, options are essentially melting ice cubes. Every single day that passes, the option loses a tiny bit of its value. This phenomenon is called "Time Decay," and Theta measures exactly how much money you lose per day.\n\nIf you buy an option with a Theta of -0.05, it means that even if the stock price doesn\'t move a single inch today, your option will be worth $5 less tomorrow ($0.05 x 100 shares). \nThe most brutal part about Theta is that it accelerates. When you are 6 months away from expiration, Theta is very small. But in the final 7 days before expiration, Theta becomes massive, rapidly draining the value of the option to zero if the stock hasn\'t hit your target.',
    keyTakeaways: [
      'Theta represents "Time Decay"—the daily loss in value as the option approaches expiration.',
      'Option buyers fight against Theta (losing money daily); option sellers profit from it.',
      'Time decay accelerates massively in the final weeks and days before expiration.'
    ],
    market: 'both',
    difficulty: 'advanced',
    icon: 'Hourglass',
    visualType: 'line-chart',
    relatedConcepts: ['options-greeks', 'covered-call'],
    tags: ['theta', 'time-decay', 'greeks', 'expiration']
  },
  {
    id: 'covered-call',
    title: 'Covered Call Strategy',
    module: 'derivatives',
    section: 'Options Strategies',
    oneLiner: 'An income-generating strategy where you sell call options against 100 shares of a stock you already own.',
    content: 'Most beginners think options are only for risky gambling, but the Covered Call is a highly conservative strategy used to generate extra income (like collecting rent) on stocks you already plan to hold long-term.\n\nHere is how it works: You must already own 100 shares of a stock, let\'s say Apple at $150. You go to the options market and SELL a Call Option to someone else with a strike price of $160, expiring in one month. The buyer pays you a $200 Premium. That $200 goes straight into your bank account immediately. It\'s yours to keep.\n\n**Scenario 1:** Apple stays flat or goes down. The option expires worthless. You keep your 100 shares AND the $200 premium. You can do it again next month.\n**Scenario 2:** Apple rockets to $180. The buyer exercises the option. You are FORCED to sell your shares for $160. You missed out on the extra $20 profit, but you still made $10 per share profit, plus the $200 premium. \nIt is a great strategy for flat or slowly rising markets.',
    keyTakeaways: [
      'Requires you to own 100 shares of the underlying stock.',
      'You act as the casino, selling an option to collect the premium upfront as cash income.',
      'Your risk is capped upside: if the stock explodes higher, you are forced to sell at the strike price.'
    ],
    market: 'both',
    difficulty: 'advanced',
    icon: 'ShieldCheck',
    visualType: 'payoff',
    relatedConcepts: ['call-options', 'theta'],
    tags: ['covered-call', 'income', 'selling', 'strategies']
  },
  {
    id: 'iron-condor',
    title: 'Iron Condor',
    module: 'derivatives',
    section: 'Options Strategies',
    oneLiner: 'A complex, 4-part options strategy designed to profit when a stock goes absolutely nowhere.',
    content: 'What if you look at a stock and think, "I have no idea if it\'s going up or down, but I think it\'s going to stay relatively flat for the next month"? The Iron Condor is an advanced strategy designed specifically for this boring scenario.\n\nAn Iron Condor involves buying and selling 4 different options (both Calls and Puts) at the exact same time, creating a "wing" on the top and a "wing" on the bottom of the current stock price. \n\nFor example, if a stock is at $100, you construct an Iron Condor that establishes a ceiling at $110 and a floor at $90. You collect a premium upfront for opening this trade. \nAs long as the stock price stays bouncing around inside that $90 to $110 channel until expiration, you get to keep all the premium and win the trade. If the stock violently crashes below $90 or rockets above $110, you lose money, but because of the way you structured the wings, your maximum loss is strictly capped. It is a classic "range-bound" strategy.',
    keyTakeaways: [
      'A multi-leg strategy involving 4 simultaneous option contracts.',
      'Profits when the stock price stays flat and remains inside a defined range.',
      'Strictly limits both maximum potential profit and maximum potential loss.'
    ],
    market: 'both',
    difficulty: 'advanced',
    icon: 'Maximize',
    visualType: 'payoff',
    relatedConcepts: ['options-strategies', 'theta'],
    tags: ['iron-condor', 'neutral', 'strategies', 'advanced']
  },
  {
    id: 'nifty-options',
    title: 'Nifty Options (India F&O)',
    module: 'derivatives',
    section: 'India F&O',
    oneLiner: 'Trading options contracts based on the Nifty 50 Index, the most popular derivatives market in India.',
    content: 'In India, the most liquid and heavily traded instruments are not individual stocks, but Options on the Nifty 50 and Bank Nifty indices. The F&O (Futures & Options) segment on the NSE is massive, seeing millions of retail traders placing bets every day.\n\nInstead of buying options on a single company like Reliance, you buy Calls or Puts on the entire Nifty 50 index. If you think the overall Indian economy/market is going up this week, you buy a Nifty Call option. \n\nThe NSE introduced "Weekly Expiries" for index options (expiring every Thursday). This changed the game. Because the options expire so quickly, the premiums are very cheap, and the price swings (volatility) are incredibly violent. You can double your money in 10 minutes, or lose 100% of it just as fast. \nWhile extremely popular among Indian retail traders, SEBI (the regulator) frequently warns that 9 out of 10 retail F&O traders lose money due to the brutal nature of weekly time decay and high leverage.',
    keyTakeaways: [
      'The most heavily traded segment of the Indian stock market.',
      'Allows traders to bet on the direction of the entire Nifty 50 or Bank Nifty index.',
      'Weekly expiries make them incredibly volatile, highly risky, and prone to massive losses for beginners.'
    ],
    market: 'india',
    difficulty: 'advanced',
    icon: 'TrendingUp',
    visualType: 'comparison',
    relatedConcepts: ['nifty50', 'options-basics', 'sebi'],
    tags: ['nifty', 'fno', 'options', 'india', 'weekly']
  },

  // Module 6: Mutual Funds & ETFs
  {
    id: 'mutual-funds',
    title: 'What is a Mutual Fund?',
    module: 'mutual-funds-etfs',
    section: 'Mutual Funds',
    oneLiner: 'A massive pool of money collected from thousands of investors and managed by a professional.',
    content: 'Imagine trying to build a perfectly diversified portfolio by buying 100 different stocks individually. It would take massive amounts of cash and hundreds of hours of research. A Mutual Fund solves this problem perfectly.\n\nA mutual fund is a giant pool of money collected from thousands of everyday people. This massive pool is handed over to a professional "Fund Manager." The manager\'s full-time job is to use that money to buy a huge basket of stocks, bonds, or other assets according to a specific strategy.\n\nWhen you invest $500 into a mutual fund, you aren\'t buying one specific stock; you are buying a tiny slice of that giant basket. Instantly, you are diversified across hundreds of companies. If one company in the basket goes bankrupt, your portfolio barely notices because the other 99 are fine. Mutual funds are the cornerstone of long-term retirement planning because they make investing incredibly easy and hands-off.',
    keyTakeaways: [
      'Pools money from thousands of investors to buy a massive basket of stocks/bonds.',
      'Provides instant diversification, dramatically lowering your risk.',
      'Usually actively managed by a professional who tries to pick the best stocks.'
    ],
    market: 'both',
    difficulty: 'beginner',
    icon: 'Users',
    visualType: 'pie-chart',
    relatedConcepts: ['etfs', 'expense-ratio', 'index-investing'],
    tags: ['mutual-fund', 'pooling', 'diversification', 'funds']
  },
  {
    id: 'etfs',
    title: 'ETFs (Exchange Traded Funds)',
    module: 'mutual-funds-etfs',
    section: 'ETFs',
    oneLiner: 'A basket of stocks that trades on the stock exchange exactly like a single, regular stock.',
    content: 'An Exchange Traded Fund (ETF) is essentially the modern, upgraded version of a mutual fund. Like a mutual fund, it holds a massive basket of stocks to give you instant diversification. But HOW you buy it is completely different.\n\nMutual funds can only be bought or sold once a day, directly from the mutual fund company, at a price calculated after the market closes. \nETFs, however, trade on the open stock market exactly like shares of Apple or Tesla. You can buy or sell an ETF at 10:15 AM, watch the price wiggle around all day, and sell it at 2:00 PM if you want. \n\nFurthermore, ETFs are almost always "passive." Instead of paying a highly-paid Wall Street manager to guess which stocks will go up, most ETFs simply use a computer algorithm to blindly track an index, like the S&P 500. Because computers are cheap and humans are expensive, ETFs charge incredibly low fees compared to old-school mutual funds.',
    keyTakeaways: [
      'Holds a basket of stocks but trades exactly like a single stock on an exchange.',
      'Usually passive, simply tracking an index rather than paying a manager to pick stocks.',
      'Generally have much lower fees and more tax efficiency than mutual funds.'
    ],
    market: 'both',
    difficulty: 'beginner',
    icon: 'Package',
    visualType: 'comparison',
    relatedConcepts: ['mutual-funds', 'index-investing', 'sp500'],
    tags: ['etf', 'passive', 'index', 'funds', 'trading']
  },
  {
    id: 'index-investing',
    title: 'Index Investing',
    module: 'mutual-funds-etfs',
    section: 'Index Investing',
    oneLiner: 'The strategy of buying all the stocks in a market rather than trying to pick the winners.',
    content: 'For decades, Wall Street sold the lie that you needed to pay them high fees to "beat the market" by picking the absolute best stocks. Index Investing is the realization that almost no one—not even the smartest Harvard hedge fund managers—can consistently beat the market over a 20-year period.\n\nInstead of trying to find the needle in the haystack, Index Investing says: "Just buy the entire haystack."\nWhen you buy an S&P 500 Index Fund, you are buying a tiny piece of the 500 largest US companies. You are guaranteeing that your wealth will grow at the exact same rate as the overall economy. Over the last 100 years, the US stock market has averaged about a 10% return per year. By simply buying an index fund every month and doing absolutely nothing else, you will historically outperform 90% of professional traders and become a millionaire over a few decades.',
    keyTakeaways: [
      'A passive strategy that aims to match the market, not beat it.',
      'Statistically outperforms almost all actively managed funds over a 10+ year horizon.',
      'Warren Buffett\'s #1 recommendation for 99% of normal people.'
    ],
    market: 'both',
    difficulty: 'beginner',
    icon: 'LineChart',
    visualType: 'bar-chart',
    relatedConcepts: ['etfs', 'sp500', 'nifty50'],
    tags: ['index', 'passive', 'bogleheads', 'strategy']
  },
  {
    id: 'sip',
    title: 'SIP (Systematic Investment Plan)',
    module: 'mutual-funds-etfs',
    section: 'Mutual Funds',
    oneLiner: 'An automated way of investing a fixed amount of money into a mutual fund every month.',
    content: 'A Systematic Investment Plan (SIP) is arguably the most powerful wealth-building tool available to the average person, and it is a massive cultural phenomenon in India.\n\nInstead of waiting until you have a huge lump sum of $10,000 to invest, an SIP automatically deducts a small, fixed amount (say, $100 or ₹5,000) from your bank account on the 5th of every month and buys a mutual fund. \n\nThis solves two massive problems:\n1. **Emotion:** You don\'t try to "time the market" or get scared when the news is bad. It happens automatically on autopilot.\n2. **Dollar-Cost Averaging:** When the market is high, your ₹5,000 buys fewer units of the fund. When the market crashes and is cheap, your same ₹5,000 magically buys MORE units. Over time, this averages out your purchase price perfectly, making market crashes actually benefit you while you are young.\nStarting an SIP in your 20s and letting the magic of compounding work for 30 years is how normal, salaried people become incredibly wealthy.',
    keyTakeaways: [
      'Automates your investments by moving a fixed amount monthly.',
      'Removes the stress and emotion of trying to "time" when the market is low.',
      'Utilizes Dollar-Cost Averaging to naturally buy more shares when prices are cheap.'
    ],
    market: 'india',
    difficulty: 'beginner',
    icon: 'Repeat',
    visualType: 'timeline',
    relatedConcepts: ['mutual-funds', 'dollar-cost-averaging'],
    tags: ['sip', 'automation', 'dca', 'compounding', 'india']
  },
  {
    id: 'expense-ratio',
    title: 'The Expense Ratio',
    module: 'mutual-funds-etfs',
    section: 'Mutual Funds',
    oneLiner: 'The annual fee charged by a mutual fund or ETF for managing your money.',
    content: 'Nothing on Wall Street is free. When you put your money into a Mutual Fund or ETF, the company running it (like Vanguard, BlackRock, or an Indian AMC) takes a small slice of your money every year to pay for their staff, computers, and yachts. This fee is called the Expense Ratio.\n\nIt is expressed as a percentage of your total investment. \nIf you have $10,000 in a fund with an Expense Ratio of 1.00%, they will quietly deduct $100 from your account over the year. \n\nWhile 1% sounds tiny, it is actually incredibly destructive over 30 years. Thanks to compound interest, paying a 1% fee vs a 0.10% fee could easily cost you $100,000+ in lost retirement wealth. \nActively managed Mutual Funds usually have high expense ratios (0.75% to 2.00%). Passive ETFs usually have incredibly low expense ratios (0.03% to 0.10%). Always check the expense ratio before buying a fund—keeping fees low is the only "free lunch" in investing.',
    keyTakeaways: [
      'The annual fee you pay just for holding the fund.',
      'Deducted automatically behind the scenes; you won\'t see a bill for it.',
      'Even small differences (0.5%) compound into massive losses over 30 years.'
    ],
    market: 'both',
    difficulty: 'beginner',
    icon: 'Percent',
    visualType: 'calculator',
    relatedConcepts: ['mutual-funds', 'etfs', 'index-investing'],
    tags: ['fees', 'expense-ratio', 'costs', 'funds']
  },

  // Module 7: Bonds
  {
    id: 'bond-basics',
    title: 'What is a Bond?',
    module: 'bonds',
    section: 'Bond Basics',
    oneLiner: 'A loan you make to a government or corporation, which pays you regular interest in return.',
    content: 'When you buy a STOCK, you are buying a tiny piece of ownership in a company. When you buy a BOND, you are becoming a bank. You are lending your money to a company or a government.\n\nLet\'s say the US Government needs money to build a bridge. They issue a 10-year Bond for $1,000 with a 5% interest rate. \nYou pay them $1,000 today. In return, they promise to do two things:\n1. Pay you $50 (5% interest) every single year for the next 10 years. (This is called the Coupon).\n2. At the end of the 10 years (Maturity Date), they give you your original $1,000 back.\n\nBonds are considered much safer than stocks because legally, a company must pay its bondholders their interest before they can pay any profits to stockholders. If a company goes bankrupt, bondholders are first in line to get their money back. Because they are safer, bonds generally offer lower returns than stocks. Investors use them to add stability and guaranteed income to their portfolios.',
    keyTakeaways: [
      'A bond is simply an I.O.U. or a loan where you are the lender.',
      'Provides regular, fixed interest payments (the Coupon) over a set period of time.',
      'Safer than stocks, but historically provide lower long-term returns.'
    ],
    market: 'both',
    difficulty: 'beginner',
    icon: 'ScrollText',
    visualType: 'flow-diagram',
    relatedConcepts: ['treasury-bonds', 'types-of-stocks'],
    tags: ['bonds', 'debt', 'fixed-income', 'interest']
  },
  {
    id: 'treasury-bonds',
    title: 'Government Treasury Bonds',
    module: 'bonds',
    section: 'Types of Bonds',
    oneLiner: 'Bonds issued by a national government, considered the safest investments on earth.',
    content: 'Anyone can issue a bond—a risky startup, a massive corporation like Apple, or a city building a school. But the most important bonds in the world are those issued by national governments, specifically the US Government.\n\nIn the US, these are called Treasuries. They come in different lengths:\n- **T-Bills (Treasury Bills):** Very short term (1 month to 1 year).\n- **T-Notes:** Medium term (2 to 10 years). The 10-Year Treasury Note is the most watched interest rate in the global economy.\n- **T-Bonds:** Long term (20 to 30 years).\n\nTreasuries are considered "Risk-Free." Why? Because if the US government ever runs out of money to pay you back, they legally have the power to just print more money to pay you. They literally cannot default. Because they carry zero risk of bankruptcy, they pay the lowest interest rates in the market. Every other interest rate in the world (like your home mortgage) is priced based on the current yield of US Treasury bonds.',
    keyTakeaways: [
      'Issued by the federal government to fund government spending.',
      'Considered virtually "Risk-Free" because the government can print money to repay the debt.',
      'The 10-Year US Treasury yield is the benchmark for global interest rates.'
    ],
    market: 'us',
    difficulty: 'intermediate',
    icon: 'Landmark',
    visualType: 'comparison',
    relatedConcepts: ['bond-basics', 'yield-curve'],
    tags: ['treasury', 't-bills', 'government', 'risk-free']
  },
  {
    id: 'yield-curve',
    title: 'The Yield Curve',
    module: 'bonds',
    section: 'Bond Market Dynamics',
    oneLiner: 'A graph showing the interest rates of bonds across different maturity lengths, used to predict recessions.',
    content: 'Under normal circumstances, if you lock your money away for 10 years, you demand a higher interest rate than if you lock it away for just 1 year. Because of this, a normal "Yield Curve" (a line graph showing the interest rates of 1-month to 30-year bonds) slopes cleanly UP and to the right.\n\nBut sometimes, the bond market gets terrified about the near-term future. Investors panic and rush to buy long-term 10-year bonds for safety. This massive demand forces the long-term interest rate DOWN. \n\nSuddenly, the 2-year bond pays a HIGHER interest rate than the 10-year bond. This freak occurrence is called an **Inverted Yield Curve**. \nWhy does it matter? An inverted yield curve is the most accurate recession predictor in economic history. Almost every single time the US yield curve has inverted over the last 50 years, a major economic recession has followed shortly after. It is the bond market screaming that something is fundamentally broken in the economy.',
    keyTakeaways: [
      'Normally, long-term bonds pay higher interest rates than short-term bonds.',
      'An Inverted Yield Curve happens when short-term rates become higher than long-term rates.',
      'An inverted curve is widely considered the ultimate warning sign of an upcoming recession.'
    ],
    market: 'us',
    difficulty: 'advanced',
    icon: 'TrendingDown',
    visualType: 'line-chart',
    relatedConcepts: ['treasury-bonds', 'gdp-economic-cycles'],
    tags: ['yield-curve', 'recession', 'macro', 'bonds', 'indicator']
  },
  {
    id: 'bond-ratings',
    title: 'Bond Credit Ratings',
    module: 'bonds',
    section: 'Bond Market Dynamics',
    oneLiner: 'A grading system (like AAA or Junk) given to bonds to show how likely the issuer is to default.',
    content: 'If you want to lend money to a company by buying their bond, how do you know if they will actually pay you back? You check their Credit Rating. Just like individuals have a personal credit score (like FICO or CIBIL), companies and governments receive credit ratings from independent agencies like S&P, Moody\'s, and Fitch.\n\nThe ratings read like a school report card:\n- **AAA to BBB- :** These are "Investment Grade" bonds. They belong to massive, rock-solid companies (like Microsoft or Johnson & Johnson). They are very safe, and therefore pay a low interest rate.\n- **BB+ and below:** These are "High-Yield" or **Junk Bonds**. These belong to struggling companies or risky startups that might easily go bankrupt. To convince anyone to lend them money, they must offer massive, tempting interest rates (like 10% or 12%). \nIf a company\'s business starts failing, agencies will "downgrade" their rating to Junk, causing their bond prices to plummet violently.',
    keyTakeaways: [
      'Agencies grade bonds on their risk of default (bankruptcy).',
      'Investment Grade (AAA to BBB) is safe and pays lower interest.',
      'Junk Bonds (High Yield) carry high bankruptcy risk but pay massive interest rates to compensate.'
    ],
    market: 'both',
    difficulty: 'intermediate',
    icon: 'CheckCircle',
    visualType: 'comparison',
    relatedConcepts: ['bond-basics', 'interest-rates'],
    tags: ['ratings', 'junk-bonds', 'risk', 'credit', 'bonds']
  },

  // Module 8: Personal Finance
  {
    id: '401k',
    title: 'The 401(k) Plan',
    module: 'personal-finance',
    section: 'Tax-Advantaged Accounts',
    oneLiner: 'An employer-sponsored retirement account that offers massive tax breaks to help you save for old age.',
    content: 'The 401(k) is the foundation of retirement in the United States. It is a special investing account offered by your employer. \n\nHere is the magic: The money you contribute is taken directly out of your paycheck *before* the government taxes it. If you make $100,000 and put $10,000 into a 401(k), the IRS taxes you as if you only made $90,000 that year. This saves you thousands in immediate taxes. The money then grows inside the account completely tax-free for decades.\n\nEven better is the "Employer Match." Most companies will match your contribution up to a certain percentage (e.g., if you put in 5%, they give you an extra 5% for free). This is literal free money. \nThe catch? Because the government gave you these tax breaks for retirement, you cannot touch the money until you are 59½ years old. If you withdraw it early, you get hit with massive penalty fees and taxes.',
    keyTakeaways: [
      'Contributions lower your taxable income for the current year (Pre-tax).',
      'Always contribute at least enough to get the full Employer Match (it\'s free money).',
      'Money is locked away; early withdrawals before age 59½ trigger massive penalties.'
    ],
    market: 'us',
    difficulty: 'beginner',
    icon: 'Briefcase',
    visualType: 'flow-diagram',
    relatedConcepts: ['traditional-ira', 'roth-ira'],
    tags: ['401k', 'retirement', 'taxes', 'employer', 'usa']
  },
  {
    id: 'roth-ira',
    title: 'The Roth IRA',
    module: 'personal-finance',
    section: 'Tax-Advantaged Accounts',
    oneLiner: 'A personal retirement account where you pay taxes today, but all future growth and withdrawals are completely tax-free.',
    content: 'The Roth IRA is considered by many financial planners to be the single greatest account in the American tax code. While a 401(k) gives you a tax break *today*, the Roth IRA gives you an infinitely better tax break *tomorrow*.\n\nYou fund a Roth IRA with "after-tax" money—meaning the money in your bank account that has already been taxed from your paycheck. Because the government already got their cut, they make a deal with you: Any money you make inside this account from buying and selling stocks will NEVER be taxed again.\n\nImagine you invest $10,000 today. Over 30 years, it grows to $200,000. If that was in a normal account, you would owe massive taxes on that $190,000 profit. In a Roth IRA, you can withdraw the entire $200,000 when you retire and pay exactly $0 in taxes to the IRS. It is a cheat code for tax-free wealth, especially for young people in low tax brackets.',
    keyTakeaways: [
      'Funded with money that has already been taxed.',
      'All investments grow tax-free, and all withdrawals in retirement are 100% tax-free.',
      'Highly recommended for young investors who expect their taxes to be higher in the future.'
    ],
    market: 'us',
    difficulty: 'beginner',
    icon: 'Sun',
    visualType: 'comparison',
    relatedConcepts: ['traditional-ira', '401k', 'backdoor-roth'],
    tags: ['roth', 'ira', 'tax-free', 'retirement', 'usa']
  },
  {
    id: 'traditional-ira',
    title: 'Traditional IRA',
    module: 'personal-finance',
    section: 'Tax-Advantaged Accounts',
    oneLiner: 'A personal retirement account that offers an immediate tax deduction, but taxes you when you withdraw in retirement.',
    content: 'An Individual Retirement Account (IRA) is an account you open on your own (at Vanguard, Fidelity, etc.), completely independent of your employer. \n\nThe Traditional IRA works exactly like a standard 401(k). If you deposit $6,000 into it this year, you get to deduct that $6,000 from your taxes when you file in April. The money then grows tax-free for decades.\n\nHowever, the tax bill is only delayed, not erased. When you turn 60 and start withdrawing money to pay for groceries and vacations, every single dollar you withdraw is taxed as regular income by the IRS. \nYou choose a Traditional IRA over a Roth IRA if you are currently in your peak earning years (paying very high taxes today) and expect to be in a much lower tax bracket when you retire and stop working.',
    keyTakeaways: [
      'Provides an immediate tax deduction in the year you contribute.',
      'The money grows tax-deferred, meaning no taxes on trades made inside the account.',
      'You will pay ordinary income taxes on every dollar you withdraw in retirement.'
    ],
    market: 'us',
    difficulty: 'beginner',
    icon: 'Umbrella',
    visualType: 'comparison',
    relatedConcepts: ['roth-ira', '401k'],
    tags: ['traditional-ira', 'ira', 'taxes', 'retirement', 'usa']
  },
  {
    id: 'hsa',
    title: 'HSA (Health Savings Account)',
    module: 'personal-finance',
    section: 'Tax-Advantaged Accounts',
    oneLiner: 'The ultimate "Triple Tax-Advantaged" account, designed for medical expenses but secretly a powerful retirement tool.',
    content: 'The Health Savings Account (HSA) is a rare unicorn in the US tax system. To get one, you must have a High Deductible Health Plan (HDHP) for your medical insurance. It is designed to help you save for doctor visits, but smart investors use it as a super-retirement account.\n\nIt is the only account that offers a "Triple Tax Advantage":\n1. **Tax-Free In:** Money you put in is tax-deductible (like a 401k).\n2. **Tax-Free Growth:** You can invest the money in the stock market, and it grows tax-free.\n3. **Tax-Free Out:** If you withdraw the money to pay for ANY qualified medical expense (glasses, surgery, prescriptions), you pay absolutely zero taxes on the withdrawal.\n\nSecret trick: You don\'t have to reimburse your medical expenses immediately. You can pay your medical bills with cash today, save the receipts for 30 years, let the HSA money grow hugely in the stock market, and then withdraw the money tax-free 30 years later by redeeming those old receipts.',
    keyTakeaways: [
      'The only account with triple tax benefits: tax-deductible contributions, tax-free growth, tax-free withdrawals.',
      'Must be used for qualified medical expenses to avoid penalties.',
      'Savvy investors invest the funds and keep receipts for decades to withdraw tax-free later.'
    ],
    market: 'us',
    difficulty: 'intermediate',
    icon: 'Stethoscope',
    visualType: 'flow-diagram',
    relatedConcepts: ['roth-ira', 'traditional-ira'],
    tags: ['hsa', 'medical', 'taxes', 'triple-tax', 'usa']
  },
  {
    id: 'backdoor-roth',
    title: 'The Backdoor Roth IRA',
    module: 'personal-finance',
    section: 'Tax-Advantaged Accounts',
    oneLiner: 'A legal loophole that allows high-income earners to put money into a Roth IRA despite income limits.',
    content: 'The Roth IRA is so powerful that the government put rules on it: If you make too much money (e.g., over $150,000 a year), you are legally banned from contributing directly to a Roth IRA. They don\'t want rich people getting too many tax-free benefits.\n\nHowever, high-income earners found a perfectly legal loophole called the "Backdoor Roth" strategy. \nHere is the 2-step process:\n1. You put $7,000 into a Traditional IRA (which has NO income limits). You explicitly do *not* claim a tax deduction for this.\n2. The very next day, you click a button on your broker\'s website to "Convert" that Traditional IRA into a Roth IRA.\n\nBecause you didn\'t take the tax deduction in step 1, you owe no taxes on the conversion in step 2. You have successfully snuck your money through the "back door" into the tax-free Roth IRA, completely bypassing the government\'s income limits.',
    keyTakeaways: [
      'A completely legal loophole used by high-income earners.',
      'Step 1: Contribute after-tax money to a Traditional IRA.',
      'Step 2: Immediately convert those funds into a Roth IRA before they grow.'
    ],
    market: 'us',
    difficulty: 'advanced',
    icon: 'DoorOpen',
    visualType: 'timeline',
    relatedConcepts: ['roth-ira', 'traditional-ira'],
    tags: ['backdoor', 'roth', 'loophole', 'taxes', 'usa']
  },
  {
    id: 'iul',
    title: 'Indexed Universal Life (IUL) vs Term Life',
    module: 'personal-finance',
    section: 'Insurance Products',
    oneLiner: 'Understanding the massive difference between simple Term insurance and complex Permanent insurance.',
    content: 'When buying life insurance, there is a massive debate: Term vs Permanent (Whole Life / IUL). \n\n**Term Life Insurance** is simple and cheap. You pay $30 a month. If you die in the next 20 years, your family gets $1 Million. If you don\'t die, the policy expires and you get nothing. It is pure insurance. Almost all independent financial advisors recommend buying Term life, and taking the money you saved and investing it yourself in index funds.\n\n**Indexed Universal Life (IUL)** is "permanent" insurance mixed with an investing account. The salesman will tell you it grows your money tied to the S&P 500, offers tax-free loans, and covers you until death. It sounds perfect. \nHowever, IULs are insanely expensive. You might pay $500 a month instead of $30. The salesman makes a massive commission off selling it to you. The "investing" portion is heavily capped (if the market goes up 20%, they might cap your gain at 9%), and riddled with hidden fees that eat away your wealth over time.',
    keyTakeaways: [
      'Term Life is cheap, pure insurance for a set period of time (Highly Recommended).',
      'IUL mixes insurance with investing, but is extremely expensive and complex.',
      'The golden rule of personal finance: "Buy Term and Invest the Difference."'
    ],
    market: 'us',
    difficulty: 'intermediate',
    icon: 'Shield',
    visualType: 'comparison',
    relatedConcepts: ['term-life', 'index-investing'],
    tags: ['insurance', 'iul', 'term', 'scams', 'commissions']
  },
  {
    id: 'term-life',
    title: 'Term Life Insurance',
    module: 'personal-finance',
    section: 'Insurance Products',
    oneLiner: 'Pure life insurance that covers you for a specific period of time at a very low cost.',
    content: 'Term Life Insurance is the purest and most cost-effective way to protect your family from financial ruin if you die unexpectedly. \n\nIt works exactly like car insurance. You buy a "Term" (usually 10, 20, or 30 years). You pay a flat monthly premium (often very cheap, like $25-$50 a month if you are young and healthy). If you die during that 20-year term, the insurance company hands your family a massive tax-free check for $1,000,000 to replace your income and pay off the mortgage.\n\nIf you survive the 20 years, the term ends, and you get absolutely nothing back. \nWhy is this good? Because in 20 years, your kids will be adults, your mortgage will be mostly paid off, and you will have hundreds of thousands of dollars saved in your 401(k) and Roth IRA. You are "self-insured" by your own wealth at that point, and no longer need to pay an insurance company.',
    keyTakeaways: [
      'Provides a massive death benefit for a very low monthly cost.',
      'It only lasts for a specific "term" (e.g., 20 years) and then vanishes.',
      'The cheapest and best way to protect young families while they build wealth.'
    ],
    market: 'both',
    difficulty: 'beginner',
    icon: 'HeartPulse',
    visualType: 'timeline',
    relatedConcepts: ['iul', 'fire-movement'],
    tags: ['insurance', 'term', 'protection', 'family']
  },
  {
    id: 'tax-loss-harvesting',
    title: 'Tax-Loss Harvesting',
    module: 'personal-finance',
    section: 'Tax Strategies',
    oneLiner: 'A tax trick where you intentionally sell a losing stock to lower your tax bill on your winning stocks.',
    content: 'Nobody likes losing money in the stock market, but smart investors use their losses to get a discount from the government. This is called Tax-Loss Harvesting.\n\nIf you buy a stock for $10,000 and it skyrockets to $15,000, and you sell it, you owe taxes to the government on that $5,000 profit (Capital Gains Tax). \nBut let\'s say you also bought a terrible stock that dropped from $10,000 down to $6,000. You are down $4,000. \nIf you intentionally hit "Sell" on that terrible stock, you realize a $4,000 loss. The IRS allows you to use that $4,000 loss to cancel out your $5,000 gain. Suddenly, you only owe taxes on $1,000 of profit instead of $5,000!\n\nYou can even immediately take that remaining $6,000 and invest it into a different, better stock. You turned a painful loss into a massive tax deduction.',
    keyTakeaways: [
      'Selling losing investments to offset the taxes owed on winning investments.',
      'Can be used to lower your capital gains tax, or even deduct up to $3,000 against your normal salary.',
      'You cannot buy the exact same stock back within 30 days (The Wash-Sale Rule).'
    ],
    market: 'us',
    difficulty: 'advanced',
    icon: 'Scissors',
    visualType: 'calculator',
    relatedConcepts: ['401k', 'etfs'],
    tags: ['taxes', 'harvesting', 'losses', 'capital-gains']
  },
  {
    id: 'fire-movement',
    title: 'The FIRE Movement',
    module: 'personal-finance',
    section: 'Retirement Planning',
    oneLiner: 'Financial Independence, Retire Early: A lifestyle movement of aggressive saving to quit working in your 30s or 40s.',
    content: 'For decades, the standard path was: work until you are 65, then retire and play golf. The FIRE (Financial Independence, Retire Early) movement completely rejected that script. \n\nFIRE is based on simple math: If you can drastically cut your expenses and save 50% to 70% of your income, you can amass enough wealth to never work again within just 10 to 15 years. \n\nThe movement relies on the "4% Rule." This mathematical rule states that if you invest your money in index funds, you can safely withdraw 4% of your total portfolio every single year to live on, and the money will theoretically never run out. \nSo, if you calculate that you need $40,000 a year to live comfortably, you simply multiply that by 25. You need a portfolio of $1,000,000. Once your investments hit $1,000,000, you are completely financially independent. You can quit your corporate job at 35 and spend the rest of your life traveling, painting, or starting a passion business without caring if it makes money.',
    keyTakeaways: [
      'FIRE = Financial Independence, Retire Early.',
      'Requires saving and investing a massive percentage (50%+) of your income.',
      'Relies on the 4% Rule: Multiply your yearly living expenses by 25 to find your "FIRE Number."'
    ],
    market: 'both',
    difficulty: 'beginner',
    icon: 'Flame',
    visualType: 'calculator',
    relatedConcepts: ['index-investing', 'roth-ira', 'mutual-funds'],
    tags: ['fire', 'retirement', 'independence', 'savings']
  },
  {
    id: 'section-80c',
    title: 'Section 80C Deductions',
    module: 'personal-finance',
    section: 'Tax Strategies',
    oneLiner: 'The most popular clause in the Indian tax code allowing individuals to reduce their taxable income by investing.',
    content: 'In India, Section 80C of the Income Tax Act is every salaried employee\'s best friend. It is the government\'s way of legally bribing you to save for your future.\n\nUnder Section 80C, you can deduct up to ₹1.5 Lakhs from your total taxable income every year by putting your money into specific government-approved investments or expenses. If you earn ₹10 Lakhs a year and fully utilize 80C, you are only taxed as if you earned ₹8.5 Lakhs, instantly saving you tens of thousands of rupees in taxes.\n\nWhere can you put this money? The most popular options include:\n- **ELSS (Equity Linked Savings Scheme):** A mutual fund with a 3-year lock-in period.\n- **PPF (Public Provident Fund):** A super-safe, 15-year government backed savings scheme.\n- **EPF (Employees\' Provident Fund):** Your mandatory retirement deduction.\n- Life insurance premiums, and even your children\'s school tuition fees.\nFully maximizing your ₹1.5L 80C limit is step number one of financial planning in India.',
    keyTakeaways: [
      'Allows Indian taxpayers to deduct up to ₹1.5 Lakhs from their taxable income.',
      'Popular investment vehicles include ELSS (Mutual funds), PPF, and EPF.',
      'Designed to encourage long-term savings and retirement planning.'
    ],
    market: 'india',
    difficulty: 'beginner',
    icon: 'FileCheck',
    visualType: 'infographic',
    relatedConcepts: ['mutual-funds', 'term-life'],
    tags: ['80c', 'taxes', 'india', 'deductions', 'elss', 'ppf']
  },

  // Module 9: Crypto
  {
    id: 'blockchain',
    title: 'What is a Blockchain?',
    module: 'crypto',
    section: 'Blockchain Fundamentals',
    oneLiner: 'A digital, unbreakable, public ledger distributed across thousands of computers that records transactions without needing a bank.',
    content: 'If you want to send $100 to your friend, you usually need a bank. The bank is the "middleman." They check your account to ensure you have the $100, they deduct it, and they add it to your friend\'s account. But what if the bank goes bankrupt, freezes your account, or charges a huge fee? \n\nA Blockchain replaces the bank with math and thousands of interconnected computers. \n\nImagine a massive Excel spreadsheet that everyone in the world has a copy of. When you send money to your friend, you announce it to the network. Thousands of computers instantly verify you have the money, and they all simultaneously write the transaction into a "Block." Once the block is full, it is permanently chained to the previous block using unbreakable cryptography. \nBecause every single computer has a copy of the exact same chain, it is impossible for a hacker to fake a transaction unless they hack thousands of computers at the exact same second. It creates total trust without needing a central authority.',
    keyTakeaways: [
      'A decentralized ledger maintained by a global network of computers, not a central bank.',
      'Transactions are verified by cryptography and permanently locked into "blocks".',
      'It is practically impossible to hack, alter, or fake past transactions.'
    ],
    market: 'both',
    difficulty: 'intermediate',
    icon: 'Link',
    visualType: 'flow-diagram',
    relatedConcepts: ['bitcoin', 'ethereum'],
    tags: ['blockchain', 'crypto', 'decentralized', 'ledger', 'tech']
  },
  {
    id: 'bitcoin',
    title: 'Bitcoin (BTC)',
    module: 'crypto',
    section: 'Major Cryptos',
    oneLiner: 'The first and largest cryptocurrency, created as a decentralized digital alternative to traditional money and gold.',
    content: 'Created in 2009 by an anonymous person named Satoshi Nakamoto, Bitcoin was the very first successful cryptocurrency. It was born out of anger during the 2008 financial crisis, designed to be money that no government could print and no bank could control.\n\nBitcoin has two defining characteristics that give it value:\n1. **Scarcity:** There is hard math coded into Bitcoin that dictates there will never, ever be more than 21 Million Bitcoins in existence. Unlike the US Dollar or Indian Rupee, which governments can print infinitely, Bitcoin is absolutely scarce. \n2. **Decentralization:** No CEO, no company, and no government runs Bitcoin. It is just software running on thousands of independent computers globally.\n\nToday, very few people actually buy coffee with Bitcoin because the price swings too wildly. Instead, Wall Street and everyday investors treat it like "Digital Gold"—a store of value to protect their wealth against government inflation.',
    keyTakeaways: [
      'The first and most famous cryptocurrency, entirely decentralized.',
      'Capped at 21 Million coins forever, creating absolute mathematical scarcity.',
      'Increasingly viewed by institutions as "Digital Gold" and an inflation hedge.'
    ],
    market: 'both',
    difficulty: 'beginner',
    icon: 'Bitcoin',
    visualType: 'mindmap',
    relatedConcepts: ['blockchain', 'ethereum', 'inflation'],
    tags: ['bitcoin', 'btc', 'digital-gold', 'crypto', 'scarcity']
  },
  {
    id: 'ethereum',
    title: 'Ethereum (ETH) & Smart Contracts',
    module: 'crypto',
    section: 'Major Cryptos',
    oneLiner: 'A massive global computer network that allows developers to build decentralized apps and self-executing contracts.',
    content: 'If Bitcoin is just a digital calculator that only does one thing (move money from A to B), Ethereum is a massive, programmable smartphone that can run any application you can imagine.\n\nCreated in 2015, Ethereum introduced a revolutionary concept: **Smart Contracts**. A smart contract is simply computer code uploaded to the blockchain that executes automatically when certain conditions are met, completely removing the need for lawyers or middlemen.\n\nFor example, imagine a flight insurance Smart Contract. You pay $10 in Ethereum. If the public airline database shows your flight was delayed by 2 hours, the contract instantly and automatically sends $100 to your wallet. No claims adjusters, no paperwork, no waiting on hold. It just executes the math.\nBecause millions of developers are building apps, games, and financial systems on top of the Ethereum network, you have to pay a fee (in the ETH token) to use it. This gives the ETH token massive real-world utility and value.',
    keyTakeaways: [
      'The second largest cryptocurrency, focused on programmable "Smart Contracts".',
      'Acts as a global, decentralized computer that developers can build apps on.',
      'Smart contracts automate complex agreements without needing lawyers or middlemen.'
    ],
    market: 'both',
    difficulty: 'intermediate',
    icon: 'Cpu',
    visualType: 'flow-diagram',
    relatedConcepts: ['blockchain', 'bitcoin', 'defi'],
    tags: ['ethereum', 'eth', 'smart-contracts', 'crypto', 'dapps']
  },
  {
    id: 'stablecoins',
    title: 'Stablecoins',
    module: 'crypto',
    section: 'Major Cryptos',
    oneLiner: 'Cryptocurrencies designed to have a completely flat, stable price, usually pegged to the US Dollar.',
    content: 'The biggest problem with Bitcoin as actual "money" is volatility. If you own a bakery and sell a cake for $10 worth of Bitcoin, but the next morning that Bitcoin drops in value to $5, your business goes bankrupt. \n\nStablecoins solve this. They are cryptocurrencies that are mathematically or physically pegged 1-to-1 with a real-world currency, almost always the US Dollar. The most famous are Tether (USDT) and USD Coin (USDC). One USDC will always equal exactly $1.00.\n\nHow do they work? The company behind USDC simply takes $1 Billion in real cash, locks it in a real bank vault, and issues 1 Billion digital USDC tokens on the blockchain. \nTraders use stablecoins constantly. If you think Bitcoin is about to crash, you sell your Bitcoin and convert it into USDC. Your money is now safely sitting in "digital dollars" on the blockchain, immune to crashes, waiting until you are ready to buy Bitcoin again.',
    keyTakeaways: [
      'Cryptocurrencies pegged 1:1 to a stable asset, usually the US Dollar.',
      'Removes the wild volatility normally associated with crypto.',
      'Acts as a safe haven and the primary medium of exchange within the crypto ecosystem.'
    ],
    market: 'both',
    difficulty: 'beginner',
    icon: 'Coins',
    visualType: 'comparison',
    relatedConcepts: ['bitcoin', 'ethereum', 'defi'],
    tags: ['stablecoins', 'usdt', 'usdc', 'crypto', 'dollars']
  },
  {
    id: 'defi',
    title: 'DeFi (Decentralized Finance)',
    module: 'crypto',
    section: 'Crypto Trading',
    oneLiner: 'A parallel financial system built on the blockchain that allows lending, borrowing, and trading without banks.',
    content: 'DeFi (Decentralized Finance) is the attempt to rebuild Wall Street entirely out of computer code. It is an ecosystem of applications (mostly built on Ethereum) that allow you to do everything a bank does, but without the bank.\n\nWant a loan? In the real world, you beg a loan officer, show them your credit score, and wait weeks. In DeFi, you lock up some of your Bitcoin as collateral into a Smart Contract, and the code instantly sends you a loan in Stablecoins. \nWant to earn interest? Instead of a bank giving you a pathetic 0.1% interest on your savings, you can lend your crypto directly to other traders via a protocol like Aave, potentially earning 5% to 10% interest. The computer code handles all the interest payments automatically.\n\nIt is incredibly efficient, operates 24/7/365 globally, and asks for zero ID. However, it is the wild west. If there is a bug in the code, a hacker can drain millions of dollars in seconds, and there is no customer service line to call to get your money back.',
    keyTakeaways: [
      'Replaces traditional financial services (banks, brokers) with automated Smart Contracts.',
      'Allows for global, instant lending, borrowing, and trading 24/7.',
      'Highly innovative but carries massive risk of hacks and smart contract bugs.'
    ],
    market: 'both',
    difficulty: 'advanced',
    icon: 'Network',
    visualType: 'mindmap',
    relatedConcepts: ['ethereum', 'stablecoins', 'smart-contracts'],
    tags: ['defi', 'finance', 'lending', 'ethereum', 'crypto']
  },
  {
    id: 'crypto-wallets',
    title: 'Crypto Wallets & Security',
    module: 'crypto',
    section: 'Crypto Trading',
    oneLiner: 'The digital tools used to store your passwords and safely interact with the blockchain.',
    content: 'If you leave your Bitcoin on a major exchange like Coinbase or Binance, you don\'t actually own it. The exchange holds the master password. If the exchange goes bankrupt (like FTX did), your money vanishes forever. The golden rule of crypto is: "Not your keys, not your coins."\n\nTo truly own your crypto, you must withdraw it to your own Crypto Wallet. \nA wallet doesn\'t actually hold coins; it holds your "Private Key"—a complex cryptographic password that proves to the blockchain network that you own the assets.\n\nThere are two main types:\n**Hot Wallets:** Apps on your phone or browser (like MetaMask). They are connected to the internet, making them great for trading quickly, but vulnerable to hackers if you click a bad link.\n**Cold Wallets:** Physical USB devices (like Ledger or Trezor). They store your password completely offline in an encrypted chip. They are practically unhackable and are the only safe way to store large amounts of long-term crypto wealth.',
    keyTakeaways: [
      'A wallet secures the "Private Keys" (passwords) that prove ownership of your crypto.',
      'Leaving funds on an exchange means trusting a corporation not to go bankrupt.',
      'Cold (Hardware) wallets are physical devices and the safest way to store crypto.'
    ],
    market: 'both',
    difficulty: 'intermediate',
    icon: 'Wallet',
    visualType: 'comparison',
    relatedConcepts: ['blockchain', 'bitcoin'],
    tags: ['wallet', 'security', 'keys', 'ledger', 'crypto']
  },
  {
    id: 'crypto-taxation',
    title: 'Crypto Taxation',
    module: 'crypto',
    section: 'Crypto in Retirement',
    oneLiner: 'How governments view and tax cryptocurrency gains (it is not a tax-free wild west).',
    content: 'In the early days, people thought crypto was untraceable and therefore untaxable. Today, tax agencies like the IRS and Indian authorities use incredibly advanced software to track every transaction on the public blockchain. \n\nIn the **US**, the IRS treats crypto exactly like property or stocks. When you sell Bitcoin for a profit, you owe Capital Gains tax. But it goes deeper: if you use Bitcoin to buy a cup of coffee, the IRS considers that "selling" your Bitcoin, and you legally owe tax on the fraction of profit you made on that $5 transaction. Trading one crypto for another (like swapping ETH for Dogecoin) is also a taxable event.\n\nIn **India**, the government introduced a brutal flat 30% tax on all crypto profits, regardless of your income bracket. Furthermore, they do not allow you to use losses on one coin to offset the gains on another, making trading in India extremely difficult and highly penalized compared to regular stocks.',
    keyTakeaways: [
      'In the US, crypto is taxed exactly like stocks (Capital Gains tax on all profits and swaps).',
      'In India, crypto faces a harsh, flat 30% tax on all profits with no ability to offset losses.',
      'Every single trade, swap, or purchase made with crypto is a taxable event.'
    ],
    market: 'both',
    difficulty: 'intermediate',
    icon: 'FileText',
    visualType: 'infographic',
    relatedConcepts: ['bitcoin', 'tax-loss-harvesting'],
    tags: ['taxes', 'crypto', 'irs', 'capital-gains', 'regulation']
  },

  // Module 10: Advanced & Macro
  {
    id: 'gdp-economic-cycles',
    title: 'GDP & Economic Cycles',
    module: 'advanced-macro',
    section: 'Macroeconomics',
    oneLiner: 'The natural breathing rhythm of the economy, cycling between massive growth (boom) and painful contraction (recession).',
    content: 'Gross Domestic Product (GDP) is the ultimate scoreboard for a country. It measures the total dollar value of every single good and service produced inside the country that year. If the GDP is going up, the economy is growing, businesses are hiring, and people are spending. \n\nHowever, economies never grow in a straight upward line. They breathe in and out in what is called the "Economic Cycle," consisting of four phases:\n1. **Expansion:** GDP is rising, unemployment is low, and stock markets are roaring. \n2. **Peak:** The economy overheats. Prices get too high, and growth maxes out.\n3. **Contraction (Recession):** The bubble bursts. GDP falls, companies lay off workers, and stock prices crash.\n4. **Trough:** The absolute bottom of the crash. Prices are dirt cheap, setting the stage for a new expansion.\nAs an investor, you must survive the contractions to ride the massive expansions. Panic selling during a recession (trough) is the most common way amateurs destroy their wealth.',
    keyTakeaways: [
      'GDP is the total value of everything a country produces; the ultimate measure of economic health.',
      'Economies naturally cycle through phases of boom (expansion) and bust (recession).',
      'Stock markets often crash before a recession starts, and recover before the recession ends.'
    ],
    market: 'both',
    difficulty: 'intermediate',
    icon: 'Globe',
    visualType: 'timeline',
    relatedConcepts: ['inflation', 'interest-rates', 'yield-curve'],
    tags: ['gdp', 'recession', 'macro', 'economy', 'cycles']
  },
  {
    id: 'inflation',
    title: 'Inflation',
    module: 'advanced-macro',
    section: 'Macroeconomics',
    oneLiner: 'The invisible force that makes your money worth slightly less every single year as the cost of living goes up.',
    content: 'Think about what a movie ticket or a gallon of gas cost 20 years ago compared to today. That relentless, upward march in prices is Inflation. It is the rate at which the general cost of goods and services rises, meaning the purchasing power of your cash goes down.\n\nA little bit of inflation (around 2% a year) is considered healthy for an economy because it encourages people to spend and invest their money today rather than hoarding it under a mattress.\n\nHowever, if inflation runs completely out of control (like 8% or 10%), it is an economic disaster. Your grocery bills explode, and the cash in your savings account rapidly loses its value. \nThis is the #1 reason why investing is not optional. If inflation is 4% a year, and your bank account only pays you 1% interest, you are mathematically getting poorer every single day. You MUST invest in stocks, real estate, or other assets that grow faster than the rate of inflation just to tread water.',
    keyTakeaways: [
      'Inflation is the gradual loss of purchasing power of your money over time.',
      'Central banks aim for a slow, steady 2% inflation rate to keep the economy moving.',
      'Investing is mathematically required to outpace inflation and protect your wealth.'
    ],
    market: 'both',
    difficulty: 'beginner',
    icon: 'TrendingDown',
    visualType: 'line-chart',
    relatedConcepts: ['interest-rates', 'gdp-economic-cycles', 'bitcoin'],
    tags: ['inflation', 'macro', 'purchasing-power', 'prices']
  },
  {
    id: 'interest-rates',
    title: 'Interest Rates & Central Banks',
    module: 'advanced-macro',
    section: 'Macroeconomics',
    oneLiner: 'The "price of money" controlled by central banks, which acts as the steering wheel for the entire global economy.',
    content: 'The Central Bank (the Federal Reserve in the US, or the RBI in India) has one ultimate weapon to control the economy: The Interest Rate. This is the baseline cost of borrowing money.\n\n**When the economy is crashing:** The Central Bank drastically LOWERS interest rates (e.g., to 0%). Suddenly, mortgages and business loans are incredibly cheap. People buy houses, companies borrow millions to build factories, and the stock market explodes upward because money is basically free. This stimulates the economy.\n\n**When inflation is too high:** The Central Bank RAISES interest rates. Suddenly, credit card debt and mortgages become incredibly expensive. People stop buying houses and cars. Companies stop expanding. This slowing down of the economy chokes off inflation, but usually causes the stock market to crash in the process.\nEvery professional investor on earth watches the Central Bank obsessively. When rates go down, stocks generally go up. When rates go up, stocks usually go down.',
    keyTakeaways: [
      'Interest rates are the baseline cost of borrowing money, controlled by the Central Bank.',
      'Low rates stimulate the economy and pump up stock prices (cheap money).',
      'High rates slow down the economy to fight inflation, but often cause stock market pain.'
    ],
    market: 'both',
    difficulty: 'intermediate',
    icon: 'Percent',
    visualType: 'comparison',
    relatedConcepts: ['inflation', 'gdp-economic-cycles', 'bond-basics'],
    tags: ['interest-rates', 'fed', 'rbi', 'macro', 'borrowing']
  },
  {
    id: 'fear-greed-index',
    title: 'The Fear & Greed Index',
    module: 'advanced-macro',
    section: 'Market Psychology',
    oneLiner: 'A sentiment dial showing whether the stock market is driven by blind panic (fear) or euphoric buying (greed).',
    content: 'Warren Buffett has a famous quote: "Be fearful when others are greedy, and greedy when others are fearful." The Fear & Greed Index is a literal dashboard dial trying to measure exactly that. \n\nDeveloped by CNN Business, the index looks at 7 different market metrics (like market momentum, junk bond demand, and volatility) and mashes them into a single score from 0 (Extreme Fear) to 100 (Extreme Greed).\n\nWhen the market is crashing and the news is terrifying, the dial drops to "Extreme Fear." Ironically, this is historically the absolute best time to buy stocks, because prices have been driven artificially low by human panic.\nWhen the market has been going up for months and everyone is bragging about their profits at parties, the dial hits "Extreme Greed." This is a massive warning sign. When everyone is fully invested and completely confident, there is no one left to buy, and a massive crash is usually right around the corner.',
    keyTakeaways: [
      'Measures the overall emotional sentiment of the stock market from 0 to 100.',
      'Extreme Fear usually indicates stocks are "on sale" and a good buying opportunity.',
      'Extreme Greed acts as a warning sign that the market is overvalued and due for a crash.'
    ],
    market: 'us',
    difficulty: 'intermediate',
    icon: 'Gauge',
    visualType: 'infographic',
    relatedConcepts: ['market-psychology', 'gdp-economic-cycles'],
    tags: ['fear', 'greed', 'psychology', 'sentiment', 'contrarian']
  },
  {
    id: 'modern-portfolio-theory',
    title: 'Modern Portfolio Theory (MPT)',
    module: 'advanced-macro',
    section: 'Portfolio Management',
    oneLiner: 'A Nobel-Prize winning mathematical framework proving that mixing different types of risky assets can actually make a safer portfolio.',
    content: 'In 1952, an economist named Harry Markowitz introduced Modern Portfolio Theory (MPT) and completely changed how Wall Street invests. Before MPT, people just tried to pick the best individual stocks. MPT proved that the relationship *between* the assets is more important than the individual assets themselves.\n\nThe core of MPT is true diversification through "non-correlated" assets. \nImagine owning a sunscreen company and an umbrella company. If it\'s sunny, the sunscreen stock soars and the umbrella stock crashes. If it rains, the opposite happens. Individually, both stocks are highly risky and volatile. But if you combine them into one portfolio, your returns become completely smooth and consistent, regardless of the weather.\n\nMPT proves that by combining entirely different asset classes (like US Stocks, International Stocks, Real Estate, and Government Bonds), you can mathematically maximize your expected return while drastically minimizing your risk of catastrophic loss.',
    keyTakeaways: [
      'A mathematical framework for constructing portfolios to maximize return for a given level of risk.',
      'Proves that holding "non-correlated" assets (assets that don\'t move together) creates a safer portfolio.',
      'The foundation of modern diversification and asset allocation strategies.'
    ],
    market: 'both',
    difficulty: 'advanced',
    icon: 'Network',
    visualType: 'mindmap',
    relatedConcepts: ['sharpe-ratio', 'mutual-funds'],
    tags: ['mpt', 'portfolio', 'diversification', 'risk', 'theory']
  },
  {
    id: 'sharpe-ratio',
    title: 'The Sharpe Ratio',
    module: 'advanced-macro',
    section: 'Portfolio Management',
    oneLiner: 'A mathematical formula that tells you if your investment returns are actually good, or if you just took insane amounts of risk.',
    content: 'Imagine two traders, Alice and Bob. Both made a 20% profit this year. Who is the better trader? \nAlice made her 20% by safely investing in a diversified index fund. \nBob made his 20% by putting his entire life savings into a highly volatile meme cryptocurrency that almost went to zero before bouncing back.\n\nWhile their returns are identical, Bob is a terrible trader who just got lucky. The Sharpe Ratio is a mathematical formula that proves this by measuring "Risk-Adjusted Return."\n\nIt takes the return of a portfolio, subtracts the "risk-free" return (like a Treasury bond), and divides it by the volatility (wild price swings) of the portfolio. \nA high Sharpe Ratio (above 1.0) means you are generating excellent returns for the amount of risk you are taking. A low Sharpe Ratio means your returns are garbage compared to the massive roller-coaster risk you are putting your money through. Institutional investors care far more about the Sharpe Ratio than absolute raw profit.',
    keyTakeaways: [
      'Measures "Risk-Adjusted Return"—how much profit you made per unit of risk taken.',
      'A high Sharpe Ratio proves you are a skilled investor, not just a lucky gambler.',
      'Allows you to accurately compare the performance of wildly different portfolios.'
    ],
    market: 'both',
    difficulty: 'advanced',
    icon: 'Activity',
    visualType: 'calculator',
    relatedConcepts: ['modern-portfolio-theory', 'volatility'],
    tags: ['sharpe-ratio', 'risk', 'volatility', 'portfolio', 'math']
  },
  {
    id: 'dollar-cost-averaging',
    title: 'Dollar-Cost Averaging (DCA)',
    module: 'advanced-macro',
    section: 'Portfolio Management',
    oneLiner: 'The mathematical strategy of investing a fixed amount of money on a strict schedule, completely ignoring the news or price.',
    content: 'Humans are terrible at investing because of emotion. When the market crashes, we get terrified and sell. When the market is booming, we get greedy and buy at the absolute top. Dollar-Cost Averaging (DCA) is a mechanical strategy designed to remove human emotion entirely.\n\nWith DCA, you commit to investing exactly $500 on the 1st of every month, no matter what. \n- When the market is booming and prices are high, your $500 automatically buys fewer shares.\n- When the market crashes and everyone is panicking, your $500 automatically buys significantly MORE shares because they are on sale.\n\nOver the course of 10 years, this mathematically forces you to buy more shares at cheap prices and fewer shares at expensive prices, resulting in a lower average cost per share. It entirely eliminates the stressful, impossible game of trying to "time the bottom" of the market.',
    keyTakeaways: [
      'Investing a fixed dollar amount at regular intervals, regardless of market conditions.',
      'Automatically forces you to buy more shares when prices are low (on sale).',
      'Removes the psychological stress and high failure rate of trying to "time the market."'
    ],
    market: 'both',
    difficulty: 'beginner',
    icon: 'Repeat',
    visualType: 'timeline',
    relatedConcepts: ['sip', 'index-investing'],
    tags: ['dca', 'averaging', 'strategy', 'psychology']
  },
  {
    id: 'reits',
    title: 'REITs (Real Estate Investment Trusts)',
    module: 'advanced-macro',
    section: 'Alternative Investments',
    oneLiner: 'Companies that own and operate income-producing real estate, allowing you to invest in property like buying a stock.',
    content: 'Real estate is a fantastic way to build wealth, but buying an apartment building requires millions of dollars, dealing with broken toilets at 3 AM, and evicting bad tenants. A Real Estate Investment Trust (REIT) allows you to be a real estate mogul with just $50 on your brokerage app.\n\nA REIT is a massive corporation that uses investors\' money to buy, manage, and collect rent on billions of dollars worth of properties—like shopping malls, hospitals, data centers, or massive apartment complexes.\n\nBy law, to maintain their special tax status, a REIT MUST pay out at least 90% of all its taxable income to shareholders as dividends. Because of this legal requirement, REITs are beloved by investors seeking incredibly high, reliable dividend yields. You get all the passive income of owning prime real estate, completely liquid (you can sell it instantly on the stock market), with zero landlord headaches.',
    keyTakeaways: [
      'REITs own and manage income-producing real estate (malls, apartments, data centers).',
      'They trade on the stock market exactly like regular stocks.',
      'Legally required to distribute 90% of their taxable income as dividends, making them incredible for passive income.'
    ],
    market: 'both',
    difficulty: 'intermediate',
    icon: 'Building',
    visualType: 'bar-chart',
    relatedConcepts: ['types-of-stocks', 'index-investing'],
    tags: ['reits', 'real-estate', 'dividends', 'income', 'alternative']
  }
];

export const conceptMap: Record<string, Concept> = concepts.reduce((acc, concept) => {
  acc[concept.id] = concept;
  return acc;
}, {} as Record<string, Concept>);
