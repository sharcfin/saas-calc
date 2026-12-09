# Glossary

Every metric in the calculator, with its definition, formula, period, and what it tells you. Formulas match the app exactly.

## Conventions

- T12M: Trailing 12 months, ending in the selected month
- T3M: Trailing three months
- Quarter: The three months ending in the selected month; metrics that use sales and marketing spend compare it with the prior quarter's spend
- Signs: Contraction, churn, and costs are entered as positive numbers
- Churn timing: Counted when the customer gives notice
- Fully loaded cost: Salary, bonus, commissions, payroll taxes and benefits; stock-based compensation is shown separately
- T12M approximation: Inputs are company totals, so retention compares ARR 12 months ago with the last 12 months of expansion, contraction and churn. True cohort retention needs customer-level data
- n/m (not meaningful): Shown when a metric cannot be calculated honestly, such as fewer than 13 months of data, no new customers in the quarter, zero churn for LTV, or a cash-flow-positive company for burn multiple. Each tile states the reason
- ARR stage: Sets which peer benchmark range applies

## Growth

### Ending ARR

Annual recurring revenue at the end of the period.

- Formula: Beginning ARR + New ARR + Expansion ARR − Contraction ARR − Churned ARR
- Period: Latest month
- What it tells you: The size of the recurring business today

### ARR growth (Benchmarked)

Year-over-year growth in ending ARR.

- Formula: Ending ARR ÷ Ending ARR 12 months earlier − 1
- Period: Latest month vs. 12 months earlier
- What it tells you: How fast the business is compounding; the main driver of valuation at most stages

### Net new ARR

ARR added in the period after contraction and churn.

- Formula: New ARR + Expansion ARR − Contraction ARR − Churned ARR
- Period: T12M
- What it tells you: The net result of selling, expanding and losing customers

### MRR

Monthly recurring revenue.

- Formula: Ending ARR ÷ 12
- Period: Latest month
- What it tells you: The monthly run rate, useful for cash planning

### ARR bridge

How ARR moved from the start to the end of the period.

- Formula: Beginning ARR → + New → + Expansion → − Contraction → − Churn → Ending ARR
- Period: Selectable
- What it tells you: Which movement is driving growth or holding it back

## Retention

### Logo churn

Share of customers who gave notice over the last 12 months, counted at notice.

- Formula: T12M churned customers ÷ Customers at the start of the window
- Period: T12M
- What it tells you: How many customers leave, independent of their size

### GRR (Benchmarked)

Gross revenue retention: starting ARR kept before expansion.

- Formula: (ARR 12 months ago − T12M contraction − T12M churn) ÷ ARR 12 months ago
- Period: T12M approximation
- What it tells you: How durable the existing base is; capped at 100%

### NRR (Benchmarked)

Net revenue retention: starting ARR kept including expansion.

- Formula: (ARR 12 months ago + T12M expansion − T12M contraction − T12M churn) ÷ ARR 12 months ago
- Period: T12M approximation
- What it tells you: Whether existing customers grow the business on their own; above 100% means they do

## Unit economics

### Gross margin (Benchmarked)

Revenue left after cost of revenue, including product AI cost.

- Formula: (Revenue − Cost of revenue excl. AI − Product AI cost) ÷ Revenue
- Period: Quarter; T12M shown in the tooltip
- What it tells you: How much of each revenue dollar funds sales, R&D and profit

### CAC

Blended cost to win one new customer.

- Formula: Prior-quarter S&M ÷ New customers this quarter
- Period: Quarter (prior-quarter S&M)
- What it tells you: What a new customer costs to acquire

### CAC payback (Benchmarked)

Months of gross profit from new and expansion ARR needed to recover S&M.

- Formula: Prior-quarter S&M ÷ ((New ARR + Expansion ARR this quarter) × Gross margin ÷ 12)
- Period: Quarter (prior-quarter S&M)
- What it tells you: How long acquisition spend is tied up before it returns cash

### Magic number (Benchmarked)

Net new ARR produced per dollar of last quarter's S&M.

- Formula: Net new ARR this quarter ÷ Prior-quarter S&M
- Period: Quarter (prior-quarter S&M)
- What it tells you: Whether more go-to-market spend is likely to pay off

### LTV

Lifetime gross profit from a typical customer.

- Formula: (Ending ARR ÷ Ending customers) × T12M gross margin ÷ T12M logo churn
- Period: T12M margin and churn
- What it tells you: What a customer is worth over its expected life

### LTV:CAC (Benchmarked)

Lifetime gross profit returned per dollar of acquisition cost.

- Formula: LTV ÷ CAC
- Period: Quarter CAC, T12M LTV
- What it tells you: Whether acquiring customers creates value; about 3x is a common floor

## Efficiency and cash

### Net burn

Cash used in the period, excluding financing.

- Formula: Cash 12 months ago − Ending cash + T12M financing inflows
- Period: T12M
- What it tells you: How much cash operations consumed

### Burn multiple (Benchmarked)

Cash burned per dollar of net new ARR.

- Formula: T12M net burn ÷ T12M net new ARR
- Period: T12M
- What it tells you: How efficiently cash turns into growth; above 2x usually calls for slowing spend or fixing go-to-market

### Runway

Months of cash left at the recent burn rate.

- Formula: Ending cash ÷ Average monthly net burn over the last three months
- Period: T3M burn
- What it tells you: How long until the company needs new capital or a lower burn

### Rule of 40 (Benchmarked)

Growth plus profitability.

- Formula: ARR growth + FCF margin
- Period: T12M
- What it tells you: Whether growth and profitability together clear a common investor bar

### FCF margin

Free cash flow as a share of revenue.

- Formula: (T12M operating cash flow − T12M capex) ÷ T12M revenue
- Period: T12M
- What it tells you: How much cash each revenue dollar generates or consumes

### Opex per $ of net new ARR

Operating spend needed to add one dollar of ARR.

- Formula: T12M (S&M + Other opex) ÷ T12M net new ARR
- Period: T12M
- What it tells you: The full cost of growth, including R&D and G&A

## Resource mix and AI

### Revenue per employee

Annual revenue supported by each employee.

- Formula: T12M revenue ÷ average of monthly ending FTE over the window
- Period: T12M
- What it tells you: Labor efficiency against reported revenue

### ARR per employee (Benchmarked)

ARR supported by each employee.

- Formula: Ending ARR ÷ Ending FTE
- Period: Latest month
- What it tells you: Labor efficiency against the recurring base; the standard peer comparison

### Gross profit per employee

Annual gross profit supported by each employee.

- Formula: T12M gross profit ÷ average of monthly ending FTE over the window
- Period: T12M
- What it tells you: Labor efficiency adjusted for margin; fairer for AI-heavy products

### People cost ratio (Framework)

Fully loaded payroll, excluding SBC, as a share of revenue.

- Formula: T12M people spend ÷ T12M revenue
- Period: T12M
- What it tells you: How much of revenue goes to the team

### Resource mix (Framework)

Share of total spend by resource class: People, Outsourced, AI, Systems, Other.

- Formula: Spend by class ÷ Total spend (including cost of revenue)
- Period: T12M
- What it tells you: How the company produces its revenue: people, outsourced work, AI, systems, and other

### Total AI spend (Framework)

AI cost in the product plus AI used to run the company.

- Formula: Product AI cost + Operating AI spend
- Period: T12M
- What it tells you: The full cost of AI, wherever it sits in the P&L

### AI cost ratio (Framework)

Total AI spend as a share of revenue.

- Formula: Total AI spend ÷ Revenue
- Period: T12M
- What it tells you: How AI-intensive the business is

### AI margin drag (Framework)

Gross margin points taken by product AI cost.

- Formula: Product AI cost ÷ Revenue
- Period: T12M
- What it tells you: How much AI in the product compresses gross margin

### Gross margin ex-AI (Framework)

Gross margin before product AI cost, comparable with classic SaaS.

- Formula: (Revenue − Cost of revenue excl. AI) ÷ Revenue
- Period: T12M
- What it tells you: The margin to compare with classic SaaS; compare with T12M gross margin

## Opportunity thresholds

- CAC payback: over 24 months
- Burn multiple: above 2.0x
- NRR: below 100%
- GRR: below 85%
- Gross margin: below 70%
- AI cost ratio: above 15% of revenue
- LTV:CAC: below 3x
- Magic number: under 0.75 (severe under 0.5)
- Rule of 40: under 40%
- Runway: under 18 months

## Benchmark sources

Benchmarkit and Aleph, 2026 SaaS & AI Performance Benchmarks, full-year 2025 data from 342 B2B SaaS and AI-native companies, used with written permission. Ranges match the selected ARR stage; "All stages" marks a figure reported only for the full population.
