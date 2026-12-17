---
name: build-an-amazon-product-shortlist-that-fits-your-inventory-budget
description: "Use this playbook to work backward from available capital to affordable inventory quantities and monthly sales filters. Screen Amazon listings for branding, variation-level demand and replenishment costs. Keep a record of completed searches so you can resume research without repeating the same work."
---

# Build an Amazon Product Shortlist That Fits Your Inventory Budget

## Purpose

Help the user identify Amazon private-label products they could afford to stock and replenish. Produce a search log, a candidate shortlist and a specific next search. Keep initial discovery separate from full product validation.

## When to use

Use this when choosing a first product or exploring a new category with limited working capital. It also works when a previous search returned too many listings to review in one sitting.

## Intake questions

Ask these questions first and wait for the user’s answers before continuing.

1. What is your total starting budget and currency, and how much do you want to reserve for marketing and reorders?
2. Which Amazon marketplace, product category and retail price range should we search first?
3. What landed cost per sellable unit can you estimate or document, including shipping and import costs?
4. How many months of initial stock do you want, how long does replenishment take and what monthly unit sales would you like to test?
5. Do you have access to Helium 10 Black Box, its browser extension and Data Dive, or can you paste listing results and previous search records here?

## Branching plan based on answers

The branch rules and “With the user:” tasks are this playbook’s adaptations, not the creator’s claims.

- **Known landed cost:** Calculate affordable units and a monthly sales ceiling. If the user gives a cost range, show both scenarios and use the higher cost for the initial screen.
- **Unknown landed cost:** Calculate the maximum affordable cost from the desired monthly sales and stock coverage. Keep candidates pending a comparable landed-cost estimate. If sales are also unknown, agree on a test scenario before calculating.
- **Long or unknown replenishment time:** If the first order would run out before a replacement could arrive, recalculate the stock requirement or lower the target sales range. If timing is unknown, flag the candidate for a supplier check.
- **Previous searches available:** Resume beside the last completed window. Otherwise, begin with a narrow slice of the preferred price range.
- **Missing tools:** Work from pasted listings, exports or screenshots and maintain two tables in chat. Without listing data, deliver the budget calculation, ready-to-enter filters and empty tracking tables. Mark the search as unrun.

## Step-by-step actions

1. Set aside cash for marketing and another order before allocating the first inventory purchase. The example assigns $6,000–$7,000 of a $10,000 budget to landed inventory [Source 1, 02:00]. With the user: Subtract both reserves from available capital and record the remaining first-order budget in the chosen currency.
2. Open Helium 10 Black Box to filter Amazon products against the starting budget [Source 1, 01:00]. Begin with a narrow retail price window, such as the demonstrated $16–$17 range, aiming for roughly 50–75 products to review [Source 1, 02:30]. With the user: Choose a starting window inside their price range and record its exact endpoints.
3. Select the category and locate Monthly Sales under the advanced filters [Source 1, 03:00]. Work backward from affordable units. The example buys 2,000 units at $3 each with $6,000 and tests 400–420 monthly sales [Source 1, 03:30]. With the user: Divide the first-order budget by landed unit cost and round down. Divide affordable units by planned months of stock and round down again for the monthly ceiling. Agree on a narrow sales window within that ceiling and run the search.
4. Narrow an oversized result set and shift the window slightly in later sessions to reduce repeat reviews [Source 1, 04:00]. Keep searches and promising products on separate spreadsheet tabs [Source 1, 04:30]. With the user: Create a Searches table with marketplace, category, price range, monthly units, seller cap, result count and review status. Create a Candidates table with listing ID, product, price, sales, variations, landed cost, stock requirement and decision. Record the next adjacent window.
5. Set Number of Sellers to a maximum of two and manually skip recognizable branded or licensed products [Source 1, 05:00]. Search unfamiliar brand names on Google for evidence of sales outside Amazon [Source 1, 05:30]. With the user: Update the result count after applying the seller cap, review the available batch and flag unclear brands for follow-up.
6. Check whether reported monthly sales combine multiple variations [Source 1, 06:00]. In the Helium 10 extension, open Review Insights and select Extract Reviews to estimate which variation attracts the most reviews, an imperfect popularity signal [Source 1, 08:00]. With the user: Record the variation count and strongest review signal. Keep listing-wide sales separate from any estimate for the specific size, color or pack being considered.
7. Open Data Dive’s Dive Box for the Amazon search results [Source 2, 01:30]. Load page two and sort by sales to inspect the leading competitors [Source 2, 02:00]. With the user: Compare the sales of similar products with the affordable monthly range. Record the sales pace the user wants to model separately from competitor figures.
8. Estimate monthly inventory spending from unit cost and sales volume. In the cat tower example, 3,000 units at $12–$14 landed exceed $30,000 per month before marketing [Source 2, 03:00]. Account for replenishment time and disqualify opportunities beyond available capital [Source 2, 03:30]. With the user: Multiply target monthly units by landed cost, then calculate the cost of enough units to cover the longer of planned stock coverage or replenishment time. Compare that amount with the first-order budget and check the planned reorder against its reserve. Mark each candidate Advance, Hold or Reject and give the reason.

## Checks / done criteria

- The budget calculation shows available capital, both reserves, affordable units and the monthly sales ceiling. Every estimate is labeled.
- The search log distinguishes completed, partial and unrun searches and specifies the next price and sales window.
- Each shortlisted product has a listing identifier, a brand check, a variation note, an estimated inventory requirement and a reason for its decision.
- Advance only candidates whose modeled stock and reorder costs fit the agreed allocations. Hold unresolved cases and record any shortfall for rejected products. An empty shortlist is a valid result.
- Sales estimates and review counts cannot establish future demand or profitability. Confirm supplier costs, fees and cash-flow timing before committing funds.

## Sources

1. [Finding Products to Sell on Amazon in 2021 - $3,000 Profit Product in Under 10 Minutes - Amazon FBA](https://www.youtube.com/watch?v=KisYd-b7y7c&t=60s)
   - [01:00](https://www.youtube.com/watch?v=KisYd-b7y7c&t=60s) — Helium 10 Black Box filters Amazon products using criteria tied to the seller’s starting budget.
   - [02:00](https://www.youtube.com/watch?v=KisYd-b7y7c&t=120s) — The example allocates $6,000–$7,000 of $10,000 to landed inventory and keeps cash for marketing and another order.
   - [02:30](https://www.youtube.com/watch?v=KisYd-b7y7c&t=150s) — The initial search uses a $16–$17 price window and aims for about 50–75 products to review.
   - [03:00](https://www.youtube.com/watch?v=KisYd-b7y7c&t=180s) — The demonstration selects Sports and Outdoors and locates Monthly Sales in the advanced filters.
   - [03:30](https://www.youtube.com/watch?v=KisYd-b7y7c&t=210s) — A $6,000 budget at $3 landed buys 2,000 units. The example tests 400–420 monthly sales.
   - [04:00](https://www.youtube.com/watch?v=KisYd-b7y7c&t=240s) — The search is narrowed after returning over 200 products, with small window changes planned for later sessions.
   - [04:30](https://www.youtube.com/watch?v=KisYd-b7y7c&t=270s) — One spreadsheet tab tracks searches and another holds products for further review.
   - [05:00](https://www.youtube.com/watch?v=KisYd-b7y7c&t=300s) — The seller-count maximum is set to two, and a recognizable branded listing is skipped to avoid branding and licensing.
   - [05:30](https://www.youtube.com/watch?v=KisYd-b7y7c&t=330s) — A Google search can help investigate whether an unfamiliar brand sells outside Amazon.
   - [06:00](https://www.youtube.com/watch?v=KisYd-b7y7c&t=360s) — Some categories combine sales across variations, which may sell at very different rates.
   - [08:00](https://www.youtube.com/watch?v=KisYd-b7y7c&t=480s) — Review Insights and Extract Reviews provide variation-level review counts as an imperfect indicator of popularity.
2. [Why Most Amazon Sellers Pick Wrong Products (And How Not To)](https://www.youtube.com/watch?v=ZCs49v-gbjA&t=90s)
   - [01:30](https://www.youtube.com/watch?v=ZCs49v-gbjA&t=90s) — The demonstration opens Data Dive’s Dive Box to evaluate competing listings.
   - [02:00](https://www.youtube.com/watch?v=ZCs49v-gbjA&t=120s) — The second search-results page is loaded and competitors are sorted by sales.
   - [03:00](https://www.youtube.com/watch?v=ZCs49v-gbjA&t=180s) — At an estimated $12–$14 landed per unit, 3,000 monthly units require over $30,000 in inventory before marketing.
   - [03:30](https://www.youtube.com/watch?v=ZCs49v-gbjA&t=210s) — Replenishment delays increase initial inventory needs, and the cat tower example is ruled out for a $20,000 budget.

Curated from Brandon M. Young's public work. Not affiliated with or endorsed by Brandon M. Young.
