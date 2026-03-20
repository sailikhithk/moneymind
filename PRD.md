# MoneyMind — Financial Concepts Visualizer & LMS

## Product Requirements Document (PRD)

**Version:** 1.0  
**Author:** Sai Likhith K  
**Date:** March 19, 2026  
**Status:** Draft → Implementation Ready

---

## 1. Vision & Purpose

MoneyMind is a structured, interactive Learning Management System (LMS) that helps absolute beginners understand **every concept** in the stock market, personal finance, and investing — across both **USA and India** markets.

### Core Problem
- Financial education is scattered across thousands of articles, YouTube videos, and courses
- No single tool provides a **structured, interconnected visual map** of all financial concepts
- Beginners get overwhelmed by jargon: "What does P/E ratio have to do with candlestick patterns?"
- US and India markets have different structures (SEC vs SEBI, NYSE vs NSE/BSE) but shared principles

### Solution
A glassmorphism + teak-themed web application that:
1. Provides a **structured index/syllabus** covering ALL financial topics
2. Each concept has an **interactive visual explanation** (diagrams, charts, animations)
3. A **search bar** that accepts any term and shows its **connected mindmap** — how it relates to other concepts
4. Works as a daily study tool with progressive learning paths

---

## 2. Design Direction — Glassmorphism + Teak

### 2.1 Visual Identity
- **Glassmorphism**: Frosted glass panels with `backdrop-filter: blur(16px)`, semi-transparent backgrounds (rgba with 0.15-0.25 opacity), subtle light borders (1px rgba white at 0.18)
- **Teak Wood**: Warm teak-brown tones as the base aesthetic — evoking a premium study desk / library feel
- **Background**: Rich dark teak gradient with subtle grain texture, animated gradient orbs (green = growth, gold = wealth)
- **Cards**: Glass panels floating over the teak background
- **Accent**: Emerald green (#10B981) for growth/positive + Gold (#F59E0B) for wealth/premium

### 2.2 Color Palette (HSL for Tailwind)

**Dark Mode (Primary — study-friendly):**
| Role | Color | HSL |
|---|---|---|
| Background | Deep Teak | `25 30% 8%` |
| Surface / Card Glass | Teak Glass | `25 20% 12%` |
| Surface-2 | Warm Glass | `30 15% 15%` |
| Border | Teak Border | `25 15% 22%` |
| Text Primary | Warm White | `35 15% 88%` |
| Text Muted | Teak Gray | `30 8% 55%` |
| Primary (Growth) | Emerald | `160 84% 39%` |
| Secondary (Wealth) | Gold | `38 92% 50%` |
| Accent (Info) | Teal | `183 80% 35%` |
| Error / Loss | Red | `0 72% 51%` |
| Chart Up | Green | `142 71% 45%` |
| Chart Down | Red | `4 90% 58%` |

**Light Mode:**
| Role | Color | HSL |
|---|---|---|
| Background | Light Teak | `35 25% 95%` |
| Surface / Card Glass | White Glass | `35 20% 98%` |
| Border | Teak Border Light | `30 15% 82%` |
| Text Primary | Dark Teak | `25 30% 12%` |
| Text Muted | Teak Gray | `30 10% 45%` |
| Primary | Emerald | `160 84% 32%` |
| Secondary | Gold | `38 92% 42%` |

### 2.3 Typography
- **Display/Headings**: "Cabinet Grotesk" (Fontshare) — clean, modern, authoritative
- **Body**: "Satoshi" (Fontshare) — highly readable, warm, tech-meets-human
- **Code/Numbers**: "JetBrains Mono" (Google) — for financial figures, data tables

### 2.4 Glassmorphism CSS Recipe
```css
.glass-card {
  background: rgba(255, 255, 255, 0.06);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
}

.glass-card-light {
  background: rgba(255, 255, 255, 0.65);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.3);
}
```

---

## 3. Content Architecture — Complete Taxonomy

### Module 1: Stock Market Fundamentals (🏛️ Foundation)
```
1.1 What is a Stock Market?
    ├── Why companies go public
    ├── How stock exchanges work
    ├── Primary vs Secondary markets
    └── Market participants (retail, institutional, market makers)

1.2 Stock Exchanges
    ├── 🇺🇸 USA
    │   ├── NYSE (New York Stock Exchange)
    │   ├── NASDAQ
    │   ├── AMEX
    │   └── OTC Markets
    └── 🇮🇳 India
        ├── BSE (Bombay Stock Exchange)
        ├── NSE (National Stock Exchange)
        ├── MCX (Multi Commodity Exchange)
        └── NCDEX

1.3 Market Regulators
    ├── 🇺🇸 SEC (Securities & Exchange Commission)
    ├── 🇺🇸 FINRA
    ├── 🇮🇳 SEBI (Securities & Exchange Board of India)
    └── 🇮🇳 RBI (as it relates to markets)

1.4 Key Market Indices
    ├── 🇺🇸 S&P 500 (top 500 US companies)
    ├── 🇺🇸 Dow Jones Industrial Average (DJIA)
    ├── 🇺🇸 NASDAQ Composite
    ├── 🇺🇸 Russell 2000
    ├── 🇮🇳 NIFTY 50
    ├── 🇮🇳 SENSEX (BSE 30)
    ├── 🇮🇳 NIFTY Bank
    └── 🇮🇳 NIFTY IT

1.5 Types of Stocks
    ├── By Size: Large-cap, Mid-cap, Small-cap, Micro-cap
    ├── By Style: Growth vs Value
    ├── By Sector: Technology, Healthcare, Finance, Energy, etc.
    ├── By Dividend: Dividend Aristocrats, High-yield
    └── Special: Blue-chip, Penny stocks, Meme stocks
```

### Module 2: How Trading Works (📊 Mechanics)
```
2.1 Order Types
    ├── Market Order
    ├── Limit Order
    ├── Stop-Loss Order
    ├── Stop-Limit Order
    ├── Trailing Stop
    └── Good-Til-Cancelled (GTC) vs Day Order

2.2 Trading Mechanics
    ├── Bid-Ask Spread
    ├── Market Depth (Level 2)
    ├── Volume & Liquidity
    ├── Market Hours (US: 9:30-4pm ET / India: 9:15-3:30pm IST)
    ├── Pre-market & After-hours trading
    └── Settlement (T+1 in US, T+1 in India)

2.3 Account Types
    ├── 🇺🇸 Brokerage Account (Taxable)
    ├── 🇺🇸 Margin Account
    ├── 🇮🇳 Demat Account
    ├── 🇮🇳 Trading Account
    └── Paper Trading / Demo Accounts

2.4 Reading Stock Quotes
    ├── Ticker Symbols
    ├── Open, High, Low, Close (OHLC)
    ├── 52-week High/Low
    ├── Market Cap
    ├── P/E Ratio
    ├── EPS (Earnings Per Share)
    └── Volume indicators
```

### Module 3: Fundamental Analysis (🔬 Deep Dive)
```
3.1 Financial Statements
    ├── Income Statement (Revenue, Expenses, Net Income)
    ├── Balance Sheet (Assets, Liabilities, Equity)
    ├── Cash Flow Statement (Operating, Investing, Financing)
    └── How they connect to each other

3.2 Key Ratios & Metrics
    ├── Valuation: P/E, P/B, P/S, PEG, EV/EBITDA
    ├── Profitability: ROE, ROA, ROIC, Gross/Net Margin
    ├── Liquidity: Current Ratio, Quick Ratio
    ├── Debt: Debt-to-Equity, Interest Coverage
    ├── Efficiency: Asset Turnover, Inventory Turnover
    └── Per Share: EPS, Book Value, Dividend Yield

3.3 Earnings & Reports
    ├── Quarterly Earnings (10-Q)
    ├── Annual Reports (10-K)
    ├── Earnings Calls
    ├── Revenue Guidance
    ├── Earnings Surprises
    └── 🇮🇳 Indian equivalents (Quarterly Results, Annual Report)

3.4 Industry & Sector Analysis
    ├── GICS Sector Classification
    ├── Competitive Moats (Warren Buffett concept)
    ├── Porter's Five Forces
    ├── TAM/SAM/SOM
    └── Industry Life Cycle
```

### Module 4: Technical Analysis (📈 Chart Mastery)
```
4.1 Candlestick Basics
    ├── Anatomy of a Candlestick (Open, High, Low, Close)
    ├── Bullish vs Bearish candles
    ├── Timeframes (1min, 5min, 15min, 1hr, Daily, Weekly)
    └── Reading price action

4.2 Candlestick Patterns (with visual demos)
    ├── Single: Doji, Hammer, Shooting Star, Spinning Top, Marubozu
    ├── Double: Engulfing, Harami, Tweezer Top/Bottom, Piercing Line
    ├── Triple: Morning Star, Evening Star, Three White Soldiers, Three Black Crows
    └── Complex: Abandoned Baby, Rising/Falling Three Methods

4.3 Chart Patterns
    ├── Reversal: Head & Shoulders, Double Top/Bottom, Triple Top/Bottom
    ├── Continuation: Flags, Pennants, Wedges, Rectangles
    ├── Triangles: Ascending, Descending, Symmetrical
    └── Cup and Handle, Rounding Bottom

4.4 Technical Indicators
    ├── Trend: Moving Averages (SMA, EMA), MACD, ADX
    ├── Momentum: RSI, Stochastic Oscillator, CCI
    ├── Volume: OBV, VWAP, Volume Profile
    ├── Volatility: Bollinger Bands, ATR, Keltner Channels
    └── Support/Resistance, Fibonacci Retracements, Pivot Points

4.5 Chart Reading Strategies
    ├── Trend identification
    ├── Support & Resistance levels
    ├── Breakout trading
    ├── Gap analysis
    └── Multi-timeframe analysis
```

### Module 5: Derivatives — Futures & Options (🎯 Advanced)
```
5.1 Futures
    ├── What is a Futures Contract?
    ├── Long vs Short positions
    ├── Margin requirements (Initial & Maintenance)
    ├── Mark-to-Market
    ├── Contract specifications
    ├── Futures pricing (Cost of Carry model)
    └── Index Futures (S&P 500 Futures, Nifty Futures)

5.2 Options Basics
    ├── Call Options vs Put Options
    ├── Strike Price, Premium, Expiration
    ├── In-the-Money, At-the-Money, Out-of-the-Money
    ├── Intrinsic Value vs Time Value
    ├── American vs European options
    └── Options Chain reading

5.3 Options Greeks
    ├── Delta (price sensitivity)
    ├── Gamma (delta's rate of change)
    ├── Theta (time decay)
    ├── Vega (volatility sensitivity)
    ├── Rho (interest rate sensitivity)
    └── Visualizing Greeks with interactive charts

5.4 Options Strategies
    ├── Basic: Covered Call, Protective Put, Cash-Secured Put
    ├── Spreads: Bull Call Spread, Bear Put Spread, Calendar Spread
    ├── Income: Iron Condor, Iron Butterfly, Straddle, Strangle
    ├── Advanced: Collar, Ratio Spread, Jade Lizard
    └── Strategy P&L diagrams (interactive)

5.5 Options in India
    ├── NIFTY Options
    ├── Bank NIFTY Options
    ├── Stock Options (F&O segment)
    ├── Weekly vs Monthly expiry
    └── SEBI margin rules
```

### Module 6: Mutual Funds & ETFs (🎪 Pooled Investing)
```
6.1 Mutual Funds
    ├── How mutual funds work
    ├── Types: Equity, Debt, Hybrid, Index, Sector
    ├── Active vs Passive management
    ├── NAV (Net Asset Value)
    ├── Expense Ratio
    ├── Load vs No-Load funds
    ├── 🇮🇳 SIP (Systematic Investment Plan)
    └── 🇮🇳 ELSS (Equity Linked Savings Scheme)

6.2 ETFs (Exchange Traded Funds)
    ├── ETF vs Mutual Fund
    ├── Index ETFs (SPY, QQQ, VOO)
    ├── Sector ETFs
    ├── Bond ETFs
    ├── Commodity ETFs (Gold, Silver, Oil)
    ├── Leveraged & Inverse ETFs
    └── 🇮🇳 Indian ETFs (Nifty BeES, Gold BeES)

6.3 Index Investing
    ├── S&P 500 indexing philosophy
    ├── Total Market Index
    ├── International Index funds
    ├── Small-cap Index
    └── Bogleheads 3-Fund Portfolio
```

### Module 7: Bonds & Fixed Income (🏦 Stability)
```
7.1 Bond Basics
    ├── What is a Bond?
    ├── Face Value, Coupon Rate, Maturity
    ├── Bond Pricing (Premium, Par, Discount)
    ├── Yield to Maturity (YTM)
    └── Bond Rating (Moody's, S&P, Fitch / CRISIL, ICRA)

7.2 Types of Bonds
    ├── 🇺🇸 US Treasury (T-Bills, T-Notes, T-Bonds, TIPS)
    ├── 🇺🇸 Corporate Bonds
    ├── 🇺🇸 Municipal Bonds
    ├── 🇮🇳 Government Securities (G-Sec)
    ├── 🇮🇳 Corporate Bonds (India)
    ├── 🇮🇳 RBI Bonds
    └── Junk Bonds / High-Yield

7.3 Bond Market Dynamics
    ├── Interest Rate & Bond Price (inverse relationship)
    ├── Yield Curve (Normal, Inverted, Flat)
    ├── Duration & Convexity
    ├── Credit Spread
    └── Fed Funds Rate impact
```

### Module 8: Personal Finance & Retirement (💰 Life Planning)
```
8.1 Tax-Advantaged Accounts (🇺🇸 USA)
    ├── 401(k) — Employer retirement plan
    │   ├── Traditional 401(k) (pre-tax)
    │   ├── Roth 401(k) (post-tax)
    │   ├── Employer matching
    │   └── Contribution limits ($23,500 in 2025)
    ├── IRA (Individual Retirement Account)
    │   ├── Traditional IRA (tax-deferred)
    │   ├── Roth IRA (tax-free growth)
    │   ├── Backdoor Roth IRA
    │   ├── Mega Backdoor Roth
    │   └── Contribution limits ($7,000 in 2025)
    ├── HSA (Health Savings Account)
    │   ├── Triple tax advantage
    │   ├── Contribution limits ($4,300 individual / $8,550 family in 2025)
    │   ├── HSA as stealth retirement account
    │   └── Investment options within HSA
    ├── 529 Plan (Education savings)
    ├── SEP-IRA & Solo 401(k) (Self-employed)
    └── FSA (Flexible Spending Account) vs HSA

8.2 Insurance-Based Products
    ├── IUL (Indexed Universal Life)
    │   ├── How IUL works
    │   ├── Cash value accumulation
    │   ├── Cap rates & floor rates
    │   ├── Cost of insurance (COI)
    │   ├── Pros & Cons vs term life + investing
    │   └── When IUL makes sense
    ├── Whole Life Insurance
    ├── Term Life Insurance
    ├── Variable Universal Life (VUL)
    └── Annuities (Fixed, Variable, Indexed)

8.3 Tax Strategies
    ├── Capital Gains Tax (Short-term vs Long-term)
    ├── Tax-Loss Harvesting
    ├── Wash Sale Rule
    ├── Qualified Dividends vs Ordinary
    ├── 🇮🇳 STCG & LTCG in India
    ├── 🇮🇳 Section 80C, 80D deductions
    └── 🇮🇳 NRI taxation on investments

8.4 Retirement Planning
    ├── FIRE (Financial Independence, Retire Early)
    ├── 4% Withdrawal Rule
    ├── Social Security (USA)
    ├── NPS (National Pension System — India)
    ├── EPF/PPF (India)
    ├── Asset allocation by age
    └── Retirement calculators
```

### Module 9: Cryptocurrency & Digital Assets (₿ New Frontier)
```
9.1 Blockchain Fundamentals
    ├── What is blockchain?
    ├── Consensus mechanisms (PoW, PoS)
    ├── Smart contracts
    ├── Decentralization concept
    └── Web3 overview

9.2 Major Cryptocurrencies
    ├── Bitcoin (BTC) — digital gold
    ├── Ethereum (ETH) — smart contract platform
    ├── Stablecoins (USDT, USDC, DAI)
    ├── Altcoins & categories
    └── Meme coins (DOGE, SHIB)

9.3 Crypto Trading & Investing
    ├── Exchanges (Coinbase, Binance, WazirX)
    ├── Wallets (Hot vs Cold)
    ├── DeFi (Decentralized Finance)
    ├── Staking & Yield Farming
    ├── NFTs (brief overview)
    └── Crypto taxation (US & India)

9.4 Crypto in Retirement
    ├── Bitcoin in 401(k) plans
    ├── Crypto IRA options
    └── Regulatory landscape
```

### Module 10: Advanced & Macro Concepts (🌍 Big Picture)
```
10.1 Macroeconomics for Investors
    ├── GDP & economic cycles
    ├── Inflation & CPI
    ├── Interest Rates (Fed/RBI)
    ├── Unemployment data
    ├── Consumer Confidence
    └── PMI (Purchasing Managers' Index)

10.2 Market Psychology
    ├── Fear & Greed Index
    ├── Market cycles (Accumulation, Markup, Distribution, Markdown)
    ├── Behavioral biases (Confirmation, Anchoring, Loss Aversion)
    ├── Contrarian investing
    └── Herd mentality

10.3 Portfolio Management
    ├── Modern Portfolio Theory (MPT)
    ├── Efficient Frontier
    ├── Sharpe Ratio
    ├── Alpha & Beta
    ├── Correlation & Diversification
    ├── Dollar-Cost Averaging (DCA) / SIP
    └── Rebalancing strategies

10.4 Alternative Investments
    ├── Real Estate (REITs)
    ├── Commodities (Gold, Silver, Oil)
    ├── Forex (Currency trading)
    ├── Private Equity / Venture Capital
    └── Hedge Funds

10.5 Global & Cross-Border
    ├── ADRs & GDRs
    ├── Foreign Direct Investment (FDI)
    ├── 🇮🇳 LRS (Liberalized Remittance Scheme)
    ├── Currency hedging
    └── Global macro events impact
```

---

## 4. Features Specification

### 4.1 Structured Index / Sidebar Navigation
- Collapsible module tree (10 modules, ~100+ sub-topics)
- Progress tracking with visual indicators
- Bookmark/favorite concepts
- Search filter within sidebar
- Module completion badges

### 4.2 Concept Pages
Each concept page includes:
- **Title & Breadcrumb** (e.g., Module 4 > Technical Analysis > Candlestick Patterns)
- **One-liner definition** in a highlighted glass card
- **Visual Explanation** — animated diagram or interactive chart
- **Detailed Text** — beginner-friendly explanation (2-4 paragraphs)
- **Key Takeaways** — bullet points in a glass card
- **🇺🇸 vs 🇮🇳 Comparison** — where applicable (side-by-side)
- **Related Concepts** — clickable pills linking to connected topics
- **Quiz/Check** — 1-2 quick questions to test understanding

### 4.3 Mindmap / Concept Graph
- **Search Input**: Type any financial term
- **Force-directed graph** (D3.js) showing:
  - The searched term as center node
  - Connected concepts as satellite nodes
  - Color-coded by module
  - Click any node to navigate to its concept page
  - Zoom, pan, drag interaction
- **Relationship types**: "is a type of", "depends on", "related to", "opposite of"

### 4.4 Interactive Visualizations
- **Candlestick Chart Demo**: Interactive candlestick with annotations
- **Options Payoff Calculator**: Input strike, premium → see P&L diagram
- **Compound Interest Calculator**: Visual growth chart
- **Asset Allocation Visualizer**: Pie chart by age/risk
- **Tax Comparison**: Traditional vs Roth, STCG vs LTCG
- **Yield Curve Visualizer**: Interactive bond yield curve
- **Market Cycle Clock**: Where are we in the cycle?

### 4.5 US vs India Comparison Mode
- Toggle between 🇺🇸 and 🇮🇳 context
- Side-by-side comparison cards for equivalent concepts
- Market-specific examples and data

---

## 5. Technical Architecture

### 5.1 Stack
- **Frontend**: React + Vite + TypeScript
- **Styling**: Tailwind CSS v3 + shadcn/ui + Custom glassmorphism layer
- **Charts**: Recharts (standard charts) + D3.js (mindmap/force-graph)
- **Routing**: wouter with hash-based routing
- **State**: React Query + React Context for theme/navigation state
- **Backend**: Express.js (minimal — serves concept data as JSON)
- **Data**: JSON files for concept content (no external DB needed initially)

### 5.2 Data Model
```typescript
// Concept — the fundamental unit
interface Concept {
  id: string;                    // e.g., "candlestick-patterns"
  title: string;                 // "Candlestick Patterns"
  slug: string;                  // URL-friendly
  module: ModuleId;              // "technical-analysis"
  section: string;               // "4.2"
  oneLiner: string;              // Quick definition
  content: string;               // Markdown content
  keyTakeaways: string[];        // Bullet points
  market: 'both' | 'us' | 'india';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  icon: string;                  // Lucide icon name
  visualType: VisualizationType; // What kind of visual
  relatedConcepts: string[];     // IDs of connected concepts
  usEquivalent?: string;         // ID of US equivalent (for India concepts)
  indiaEquivalent?: string;      // ID of India equivalent (for US concepts)
  tags: string[];                // For search
}

// Module — top-level grouping
interface Module {
  id: string;
  title: string;
  icon: string;
  color: string;          // Module accent color
  description: string;
  sections: Section[];
}

// Section — sub-grouping within a module
interface Section {
  id: string;
  title: string;
  concepts: string[];     // Concept IDs
}

// Relationship — for mindmap
interface ConceptRelation {
  source: string;         // Concept ID
  target: string;         // Concept ID
  type: 'prerequisite' | 'related' | 'comparison' | 'child' | 'opposite';
  label?: string;
}

type VisualizationType = 
  | 'candlestick'    // Interactive candlestick chart
  | 'line-chart'     // Price/growth line chart
  | 'bar-chart'      // Comparison bar chart
  | 'pie-chart'      // Allocation/composition
  | 'flow-diagram'   // Process flow (e.g., how an IPO works)
  | 'comparison'     // Side-by-side US vs India
  | 'calculator'     // Interactive calculator
  | 'mindmap'        // Sub-concept map
  | 'payoff'         // Options payoff diagram
  | 'tree'           // Hierarchical tree
  | 'timeline'       // Historical timeline
  | 'infographic'    // Static visual summary
  ;
```

### 5.3 File Structure
```
moneymind/
├── client/
│   ├── src/
│   │   ├── App.tsx
│   │   ├── index.css              # Glassmorphism + Teak theme
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── Sidebar.tsx     # Module tree navigation
│   │   │   │   ├── TopBar.tsx      # Search + theme toggle
│   │   │   │   └── Layout.tsx      # Main layout wrapper
│   │   │   ├── concept/
│   │   │   │   ├── ConceptPage.tsx  # Main concept viewer
│   │   │   │   ├── ConceptCard.tsx  # Glass card for concept preview
│   │   │   │   └── RelatedConcepts.tsx
│   │   │   ├── visualizations/
│   │   │   │   ├── CandlestickChart.tsx
│   │   │   │   ├── OptionsPayoff.tsx
│   │   │   │   ├── CompoundGrowth.tsx
│   │   │   │   ├── YieldCurve.tsx
│   │   │   │   └── AssetAllocation.tsx
│   │   │   ├── mindmap/
│   │   │   │   ├── MindmapView.tsx  # D3 force graph
│   │   │   │   └── SearchMindmap.tsx
│   │   │   └── ui/                  # shadcn components
│   │   ├── data/
│   │   │   ├── modules.ts           # Module definitions
│   │   │   ├── concepts.ts          # All concept data
│   │   │   └── relations.ts         # Concept relationships
│   │   ├── pages/
│   │   │   ├── Home.tsx             # Dashboard / landing
│   │   │   ├── ModulePage.tsx       # Module overview
│   │   │   ├── ConceptDetail.tsx    # Individual concept
│   │   │   ├── MindmapExplorer.tsx  # Full mindmap view
│   │   │   └── SearchResults.tsx
│   │   ├── hooks/
│   │   │   ├── useSearch.ts
│   │   │   └── useMindmap.ts
│   │   └── lib/
│   │       ├── conceptGraph.ts      # Graph traversal logic
│   │       └── utils.ts
│   └── index.html
├── server/
│   ├── routes.ts
│   └── storage.ts
├── shared/
│   └── schema.ts
├── PRD.md
└── IMPLEMENTATION_CHECKLIST.md
```

---

## 6. Page Specifications

### 6.1 Home / Dashboard
- Hero section with app name "MoneyMind" and tagline
- Quick stats: "X concepts | 10 modules | US & India"
- Module cards grid (glass cards with module icon, title, progress)
- "Start Learning" CTA for beginners
- Recent/bookmarked concepts

### 6.2 Module Overview Page
- Module header with icon, title, description
- Section list with concept cards
- Progress indicator
- Visual: Module mindmap showing all concepts in this module

### 6.3 Concept Detail Page
- Breadcrumb navigation
- Glass card with one-liner definition
- Main content area with visual + text
- Key takeaways card
- US/India toggle (where applicable)
- Related concepts pills
- Previous/Next navigation

### 6.4 Mindmap Explorer
- Full-screen D3 force-directed graph
- Search bar at top
- Filter by module, difficulty, market
- Click node → shows concept preview card
- Double-click → navigates to concept page

---

## 7. Concept Relationships Map (for Mindmap)

Key relationship clusters:
```
S&P 500 ─── Index Funds ─── ETFs ─── VOO/SPY ─── Passive Investing
  │                                                        │
  ├── NYSE/NASDAQ ─── Market Cap ─── Large Cap             │
  │                                                        │
  └── NIFTY 50 ─── NSE ─── SEBI ─── India Markets    Bogleheads

Futures ─── Margin ─── Leverage ─── Risk
  │           │
  └── Options ├── Greeks ─── Delta ─── Gamma
      │       │                         │
      ├── Strike Price                  Theta
      ├── Premium                       │
      ├── Strategies ─── Iron Condor    Vega
      │       │
      └── Hedging ─── Risk Management

Roth IRA ─── Tax-Free Growth ─── Compound Interest
  │                                     │
  ├── 401(k) ─── Employer Match   HSA (Triple Tax)
  │                                     │
  ├── Traditional IRA             Tax-Loss Harvesting
  │                                     │
  └── Backdoor Roth               Capital Gains Tax

Candlestick ─── OHLC ─── Price Action ─── Technical Analysis
  │                                              │
  ├── Doji ─── Indecision               Moving Averages
  ├── Hammer ─── Reversal               │
  ├── Engulfing ─── Trend Change        RSI ─── Momentum
  └── Morning Star                      │
                                        MACD ─── Trend
```

---

## 8. MVP Scope (v1.0)

For the initial build, we'll implement:
1. ✅ All 10 modules with sidebar navigation
2. ✅ 50+ core concept pages with content
3. ✅ Glassmorphism + teak theme (dark/light)
4. ✅ Mindmap explorer with search
5. ✅ 5 interactive visualizations (candlestick, options payoff, compound growth, asset allocation, yield curve)
6. ✅ US/India market comparison where applicable
7. ✅ Responsive design (mobile + desktop)
8. ✅ Concept search functionality

---

## 9. Success Metrics
- User can find any financial concept within 3 clicks
- Every concept has at least one visual/interactive element
- Mindmap shows meaningful connections (not random)
- US and India concepts are clearly labeled and comparable
- Site loads in under 3 seconds
- Works on mobile for daily study
