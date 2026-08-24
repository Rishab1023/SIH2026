# InvestIQ

InvestIQ is an explainable portfolio intelligence dashboard and AI portfolio copilot. It helps an investor understand what changed in a portfolio, why it changed, where concentration and risk are coming from, and how a hypothetical allocation change could affect the portfolio before making a decision.

The project is currently a front-end prototype built around a fixed sample portfolio. It is designed to demonstrate the product experience and analytical model, not to connect to a brokerage, execute trades, or provide investment advice.

> **Disclaimer:** InvestIQ is decision-support software only. The analysis is illustrative and is not investment, financial, tax, or legal advice.

## Highlights

- Portfolio dashboard with total value, daily movement, benchmark comparison, performance chart, and sector allocation.
- Holdings view with position weights, sectors, returns, and invested values.
- Explainable health score with a weighted breakdown for diversification, concentration, risk alignment, volatility, sector allocation, drawdown, and drift.
- Attribution view for understanding which holdings contributed to the day's movement.
- AI Doctor view that surfaces portfolio issues and links each diagnosis to an exploratory action.
- Risk and diversity view covering risk tolerance, risk capacity, portfolio alignment, sector balance, and correlation spread.
- News intelligence and action center views for portfolio-aware monitoring and follow-up actions.
- What-if Lab for modelling a single holding or a group of up to three holdings at a target combined allocation.
- AI Copilot with grounded responses based on the displayed portfolio metrics.
- Responsive desktop sidebar and mobile navigation.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Portfolio dashboard and current high-level signals |
| `/portfolio` | Holdings, position weights, values, returns, and sector exposure |
| `/health` | Explainable portfolio health score and methodology breakdown |
| `/attribution` | Holding-level explanation of portfolio movement |
| `/doctor` | Diagnoses for concentration, sector exposure, drift, and upcoming events |
| `/risk` | Risk profile, alignment, diversification, and sector risk |
| `/news` | Portfolio-focused news intelligence |
| `/actions` | Prioritized actions and supporting evidence |
| `/simulator` | Interactive allocation scenarios and projected metric changes |
| `/copilot` | Question-and-answer interface grounded in portfolio data |

## Technology

- [Next.js](https://nextjs.org/) 16.3.2 with the App Router
- React 19.1.0 and React DOM 19.1.0
- JavaScript with JSX, using ES modules
- CSS modules are not used; global styles are split across `app/globals.css`, `app/mobile.css`, and `app/simulator.css`
- Native Node.js test runner via `node:test`
- Inline SVG charts and CSS-based visualizations

## Requirements

- Node.js with npm. Node.js 20 or newer is recommended for the current Next.js release.
- A modern browser with JavaScript enabled.

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in a browser.

The project does not currently require environment variables, a database, an API key, or an external data provider.

## Available Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Next.js development server |
| `npm run build` | Creates a production build |
| `npm start` | Serves the production build |
| `npm test` | Runs the analytics test suite with Node's test runner |

## Project Structure

```text
.
├── analytics.js             # Portfolio data and reusable calculations
├── analytics.test.js        # Tests for weights, contribution, concentration, and scenarios
├── package.json             # Scripts and dependencies
├── app/
│   ├── page.js              # Dashboard route
│   ├── layout.js            # Root layout and metadata
│   ├── globals.css          # Shared visual system and desktop styles
│   ├── mobile.css           # Responsive navigation and mobile layout styles
│   ├── simulator.css        # What-if Lab styles
│   └── [route]/page.js       # Feature routes listed above
└── components/
    ├── AppShell.jsx         # Shared navigation, page header, and metric card
    ├── MobileSidebar.jsx    # Client-side mobile navigation drawer
    └── Charts.jsx            # Performance, allocation, and scenario visualizations
```

## Analytics Model

The sample portfolio is defined in `analytics.js` and contains seven holdings: NVIDIA, Microsoft, Reliance, TCS, HDFC Bank, Infosys, and Gold ETF.

The analytics helpers include:

- `total(items)`: sums holding values.
- `weight(item, items)`: calculates a holding's share of the total portfolio value.
- `contribution(item, items)`: multiplies portfolio weight by the holding's return to estimate percentage-point contribution.
- `hhi(items)`: calculates the Herfindahl-Hirschman concentration index from holding weights.
- `sectorWeights(items)`: groups holding weights by sector.
- `technologyWeight(items)`: returns the technology sector weight.
- `diversificationScore(items)`: derives a bounded score from concentration and the number of holdings.
- `healthScore(items)`: combines concentration, sector balance, diversification, volatility, risk alignment, drawdown, and drift factors into a score out of 100.
- `simulate(items, ticker, pct)`: changes one holding to a target percentage and redistributes the difference proportionally among the other holdings.
- `simulateSelection(items, tickers, pct)`: changes a selected group to a combined target percentage while preserving the group's internal proportions and redistributing the remainder across unselected holdings.

Scenario calculations preserve the total portfolio value. They are analytical reallocations, not return forecasts or recommendations.

## Testing

Run the tests with:

```bash
npm test
```

The current tests verify that:

- Holding weights sum to 100%.
- Contribution uses weight multiplied by return.
- Single-holding simulations preserve total portfolio value.
- HHI concentration stays within the expected bounds for the sample data.
- Multi-holding scenarios preserve the selected group's target allocation and relative mix.

## Data and Product Limitations

- Portfolio values, returns, benchmark values, dates, diagnoses, and news content are static sample data.
- The dashboard does not authenticate users or persist changes.
- The `Add holding` controls are visual placeholders; they do not yet open an input flow.
- AI Copilot replies are deterministic local responses selected from the question text. No external language model is called.
- The charts are presentation components and are not connected to a market-data feed.
- No trade execution, portfolio syncing, alerts, or financial-account integrations are implemented.

## Development Notes

- Shared navigation and page framing live in `components/AppShell.jsx`; new pages should reuse `AppShell` and `PageHeader`.
- Keep reusable portfolio calculations in `analytics.js` so the dashboard, simulator, and tests use the same definitions.
- The simulator is a client component because it owns selection and slider state. Most other pages are server-rendered components.
- When changing calculation behavior, update `analytics.test.js` with a focused test for the invariant or output that changed.
