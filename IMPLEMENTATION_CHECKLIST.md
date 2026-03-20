# MoneyMind — Implementation Checklist

## Phase 1: Project Setup
- [x] Create GitHub repository `moneymind`
- [x] Push PRD.md as first commit
- [ ] Copy webapp template to `moneymind/`
- [ ] Install dependencies (npm install)
- [ ] Install D3.js for mindmap (`npm install d3 @types/d3`)
- [ ] Configure glassmorphism + teak theme in `index.css`
- [ ] Set up fonts: Cabinet Grotesk + Satoshi (Fontshare) + JetBrains Mono (Google)
- [ ] Configure dark/light mode with teak palette
- [ ] Initial commit: "feat: scaffold project with glassmorphism teak theme"

## Phase 2: Data Layer
- [ ] Create `modules.ts` — Define all 10 modules with metadata
- [ ] Create `concepts.ts` — Define 50+ core concepts with full content
- [ ] Create `relations.ts` — Define concept relationships for mindmap
- [ ] Create shared TypeScript types for Concept, Module, Section, Relation
- [ ] Commit: "feat: add complete financial concepts data layer"

## Phase 3: Layout & Navigation
- [ ] Build `Layout.tsx` — Glass sidebar + content area
- [ ] Build `Sidebar.tsx` — Collapsible module tree with glass styling
- [ ] Build `TopBar.tsx` — Search bar + theme toggle + app logo
- [ ] Set up hash-based routing with wouter
- [ ] Create SVG logo for MoneyMind
- [ ] Commit: "feat: glassmorphism layout with sidebar navigation"

## Phase 4: Core Pages
- [ ] Build `Home.tsx` — Dashboard with module cards grid
- [ ] Build `ModulePage.tsx` — Module overview with section listing
- [ ] Build `ConceptDetail.tsx` — Full concept viewer
- [ ] Build `ConceptCard.tsx` — Reusable glass card component
- [ ] Build `RelatedConcepts.tsx` — Connected concept pills
- [ ] Add breadcrumb navigation
- [ ] Add US/India toggle component
- [ ] Commit: "feat: core pages — home, module, concept detail"

## Phase 5: Mindmap / Concept Graph
- [ ] Build D3 force-directed graph component
- [ ] Implement concept search with fuzzy matching
- [ ] Color-code nodes by module
- [ ] Click → preview card, Double-click → navigate
- [ ] Add zoom, pan, drag interactions
- [ ] Filter by module, difficulty, market
- [ ] Build `MindmapExplorer.tsx` page
- [ ] Commit: "feat: interactive mindmap explorer with D3"

## Phase 6: Interactive Visualizations
- [ ] Candlestick Chart — Interactive with annotations
- [ ] Options Payoff Diagram — Input strike/premium, see P&L
- [ ] Compound Interest Calculator — Visual growth chart
- [ ] Asset Allocation Visualizer — Pie chart by risk profile
- [ ] Yield Curve Visualizer — Interactive bond yield curve
- [ ] Commit: "feat: interactive financial visualizations"

## Phase 7: Polish & QA
- [ ] Playwright screenshots at desktop + mobile
- [ ] Fix any glassmorphism rendering issues
- [ ] Test all routes and navigation
- [ ] Verify dark/light mode consistency
- [ ] Check mobile responsiveness
- [ ] Performance optimization (lazy loading)
- [ ] Commit: "fix: polish UI and responsive fixes"

## Phase 8: Deploy & Final Push
- [ ] Build production bundle
- [ ] Deploy to S3 via deploy_website
- [ ] Push final code to GitHub
- [ ] Tag release v1.0
- [ ] Commit: "release: v1.0 — MoneyMind LMS launch"

---

## Git Commit Convention
```
feat: new feature
fix: bug fix
docs: documentation
style: formatting, no code change
refactor: code restructuring
perf: performance improvement
release: version release
```

## GitHub Config
- Repo: `moneymind`
- User: `sailikhithk`
- Email: `sailikhith108@gmail.com`
