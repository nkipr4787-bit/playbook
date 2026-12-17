---
name: build-a-sku-specific-amazon-ppc-campaign-and-spending-plan
description: "Use this playbook to prepare Amazon advertising for a new or existing product. The chat agent works with your listing details, sales targets and advertising data to produce a campaign setup sheet and a practical spending review routine. The plan accounts for product category, fulfillment method and available funds."
---

# Build a SKU-Specific Amazon PPC Campaign and Spending Plan

## Purpose

Help the seller build a usable Amazon Sponsored Products setup sheet for one product, including its eligible SKUs, spending targets, campaign settings, exclusions and review schedule.

## When to use

Use this when preparing a product launch, restructuring existing campaigns or investigating advertising budgets that run out early.

## Intake questions

Ask these questions first and wait for the user’s answers before continuing.

1. What product are you advertising, what is its category and selling price, and which Amazon-fulfilled or merchant-fulfilled SKUs should receive ads?
2. Is the product launching or established, and what is the status of its listing images, video, bullet points, A+ content and inventory?
3. What are your monthly gross sales target, maximum monthly advertising spend, currency and acceptable advertising cost relative to sales?
4. Which search terms, competitor products and complementary products are relevant, and what suggested bids does Amazon currently show?
5. Can you share recent campaign budgets, daily spend and search-term data showing clicks, orders, spend and attributed sales? Which terms are already known to perform poorly?

## Branching plan based on answers

The branch rules and With the user: tasks are this playbook’s adaptations, not the creator’s claims.

- **Incomplete listing or unavailable stock** — Produce a readiness checklist and mark the campaign sheet as pending. Complete the planning work without recommending immediate activation.
- **New product** — Model the three-month launch spending targets alongside the seller’s spending ceiling. For an established product, compare actual spending with the relevant category benchmark and the seller’s own target.
- **Multiple fulfillment SKUs** — Identify exactly which SKUs belong in each campaign. Flag any newly created SKU missing from existing campaigns.
- **Accessory or companion product** — Include complements as a targeting candidate. For standalone products, leave complements out unless the seller identifies a relevant pairing.
- **Limited funds** — Prioritize specific long-tail terms and propose lower bids where budgets run out early. With more room to experiment, include a separate broad-match test.
- **No historical data or connected tools** — Work from pasted listing details, Amazon bid suggestions and exported report rows. Mark unavailable bids as pending and separate obvious exclusions from terms that need performance data. Provide a copyable setup sheet for manual entry.

## Step-by-step actions

1. Check the title, lifestyle images, size references, product demonstration video and bullet points [Source 2, 03:00]. Verify that creative is live and inventory is available [Source 2, 04:00]. With the user: Build a short readiness checklist and identify anything that needs attention before advertising begins.
2. Use 11% of gross sales as a general advertising spending reference [Source 1, 03:00]. Compare that with the examples of 6–7% for outdoor products and 15–20% for supplements [Source 1, 03:30]. For launches, consider 30% in month one, 20% in month two and 11% by the end of month three [Source 1, 04:30]. With the user: Multiply projected monthly gross sales by each applicable percentage, compare the result with the spending ceiling and divide the agreed monthly allocation by the number of days in that month to obtain a daily planning figure.
3. Start new campaigns with fixed bids [Source 1, 04:00]. Name each campaign using the SKU or ASIN, product title and targeting method, and generally repeat that name for the ad group [Source 1, 06:00]. Separate different products to reduce the chance that one receives most of the attention [Source 1, 06:30]. Account for advertising at SKU level when adding a new fulfillment SKU [Source 1, 07:00]. With the user: Draft campaign and ad-group names, list the selected fulfillment SKUs and allocate the available daily budget across the proposed campaigns.
4. Evaluate automatic targeting groups individually, including close match and substitutes, and consider group-specific bids [Source 1, 08:00]. Reserve complements primarily for products used alongside other items [Source 1, 08:30]. Keep automatic targeting available to discover new competitors [Source 1, 09:00] and emerging search language [Source 1, 09:30]. With the user: Create an automatic targeting table showing each available group, whether to enable it, the proposed fixed bid based on current seller inputs and the reason for that choice.
5. Add negative keywords for searches already known to perform poorly [Source 1, 10:30]. Use negative exact for an individual unwanted query and take care with negative phrase because it can exclude other searches containing that phrase [Source 1, 14:30]. With the user: Prepare separate negative-exact and negative-phrase lists, explain each exclusion and flag any useful search terms that a phrase exclusion could unintentionally block.
6. Set up manual keyword targeting using broad, phrase or exact match [Source 1, 18:00]. Consider testing the same keyword in separate broad and exact campaigns [Source 1, 18:30]. Group one to five keywords around a common theme [Source 2, 29:00]. Favor longer-tail keywords when funds are limited [Source 2, 05:30]. With the user: Choose a small set of relevant terms, assign match types and proposed bids, and add the manual campaign rows to the setup sheet alongside automatic discovery.
7. Review advertising two or three times weekly and allow 48–72 hours of data before judging changes [Source 2, 17:00]. Verify budgets weekly at campaign level [Source 2, 18:00]. Calculate average daily spend by dividing a full week’s spend by seven [Source 2, 19:30]. Lower bids when campaigns exhaust their budgets prematurely [Source 2, 05:00]. With the user: Create a review calendar and a spending table showing budget, actual average daily spend, early exhaustion, proposed bid changes and the next evaluation date.
8. Review the search-term report weekly [Source 2, 35:00] and sort the demonstrated 65-day view by spend [Source 2, 35:30]. For automatic campaigns, consider negative exact when a term has zero orders and more than 20 clicks over 30–60 days [Source 2, 30:00]. Weigh click cost against retail price before excluding it [Source 2, 30:30], and allow extra consideration for new products with few reviews [Source 2, 31:30]. With the user: Evaluate the highest-spend queries using the appropriate date window and produce a short decision log marking each term as retain, exclude or collect more data, with the supporting figures.

## Checks / done criteria

- The readiness checklist identifies missing creative and stock issues, with a clear launch or pending status.
- Every campaign row includes the intended SKU, campaign and ad-group names, targeting method, bid strategy, proposed bid or missing input, and daily budget.
- Planned daily allocations add up to the agreed daily spending figure. The monthly plan respects the seller’s stated ceiling.
- The sheet distinguishes advertising cost of sales (ACOS), calculated as ad spend divided by ad-attributed sales, from total advertising cost of sales (TACOS), calculated as ad spend divided by total sales. Mark ratios unavailable when their denominator is zero.
- Each exclusion has a match type and a reason. Performance-based exclusions include the reporting period, clicks, orders and spend.
- The review calendar includes a weekly budget check, search-term review and enough time to evaluate recent changes.
- Treat spending percentages as illustrative benchmarks. Advertising costs can exceed the profit available on a sale, and spending more does not guarantee sales or profitability.

## Sources

1. [PPC FULL GUIDE - Amazon Advertising](https://www.youtube.com/watch?v=6g-niHLIIFE&t=180s)
   - [03:00](https://www.youtube.com/watch?v=6g-niHLIIFE&t=180s) — Uses 11% of gross sales as a general total advertising spending reference.
   - [03:30](https://www.youtube.com/watch?v=6g-niHLIIFE&t=210s) — Gives category examples of 6–7% TACOS for outdoor products and 15–20% for supplements.
   - [04:00](https://www.youtube.com/watch?v=6g-niHLIIFE&t=240s) — Recommends fixed bids for new campaigns or products.
   - [04:30](https://www.youtube.com/watch?v=6g-niHLIIFE&t=270s) — Describes launch TACOS targets of 30%, 20% and 11% across the first three months.
   - [06:00](https://www.youtube.com/watch?v=6g-niHLIIFE&t=360s) — Combines SKU or ASIN, product title and targeting method in campaign names and generally repeats the name for the ad group.
   - [06:30](https://www.youtube.com/watch?v=6g-niHLIIFE&t=390s) — Explains that combining products can concentrate advertising on the product Amazon expects to convert best.
   - [07:00](https://www.youtube.com/watch?v=6g-niHLIIFE&t=420s) — Advertising operates at SKU level, so a new fulfillment SKU must be added to existing campaigns or covered by new ones.
   - [08:00](https://www.youtube.com/watch?v=6g-niHLIIFE&t=480s) — Discusses setting bids by automatic targeting group and evaluating close match and substitutes.
   - [08:30](https://www.youtube.com/watch?v=6g-niHLIIFE&t=510s) — Suggests complements primarily for accessories or products used with other items.
   - [09:00](https://www.youtube.com/watch?v=6g-niHLIIFE&t=540s) — Automatic targeting can reach competitor products introduced after campaign creation.
   - [09:30](https://www.youtube.com/watch?v=6g-niHLIIFE&t=570s) — Recommends maintaining automatic campaigns to capture changing search terminology.
   - [10:30](https://www.youtube.com/watch?v=6g-niHLIIFE&t=630s) — Uses negative keywords to exclude searches known to perform poorly for the product.
   - [14:30](https://www.youtube.com/watch?v=6g-niHLIIFE&t=870s) — Demonstrates an exact exclusion and warns that phrase exclusions affect searches containing the phrase.
   - [18:00](https://www.youtube.com/watch?v=6g-niHLIIFE&t=1080s) — Shows manual keyword targeting with broad, phrase and exact match options.
   - [18:30](https://www.youtube.com/watch?v=6g-niHLIIFE&t=1110s) — Suggests comparing separate broad and exact campaigns for the same keyword.
2. [Amazon PPC \[Master Class\] - ACOS Hacks](https://www.youtube.com/watch?v=gudIjpDMLto&t=180s)
   - [03:00](https://www.youtube.com/watch?v=gudIjpDMLto&t=180s) — Checks listing titles, lifestyle images, scale references, demonstration videos and bullet points before advertising.
   - [04:00](https://www.youtube.com/watch?v=gudIjpDMLto&t=240s) — Emphasizes having creative live and maintaining inventory availability.
   - [05:00](https://www.youtube.com/watch?v=gudIjpDMLto&t=300s) — Recommends lowering bids to keep advertising within budget when funds run out early.
   - [05:30](https://www.youtube.com/watch?v=gudIjpDMLto&t=330s) — Recommends increasingly specific long-tail keywords as advertising funds become more limited.
   - [17:00](https://www.youtube.com/watch?v=gudIjpDMLto&t=1020s) — Suggests two or three reviews per week and 48–72 hours of data to assess changes.
   - [18:00](https://www.youtube.com/watch?v=gudIjpDMLto&t=1080s) — Recommends weekly budget verification and campaign-level budget management.
   - [19:30](https://www.youtube.com/watch?v=gudIjpDMLto&t=1170s) — Calculates average daily spending by dividing a full week’s spend by seven.
   - [29:00](https://www.youtube.com/watch?v=gudIjpDMLto&t=1740s) — Recommends separating keyword themes and generally keeping one to five keywords per campaign.
   - [30:00](https://www.youtube.com/watch?v=gudIjpDMLto&t=1800s) — Uses zero orders and more than 20 clicks during 30–60 days as a conditional negative-exact criterion for automatic campaigns.
   - [30:30](https://www.youtube.com/watch?v=gudIjpDMLto&t=1830s) — Explains why higher-priced products may justify more clicks before exclusion.
   - [31:30](https://www.youtube.com/watch?v=gudIjpDMLto&t=1890s) — Allows additional clicks for some new products with few or no reviews.
   - [35:00](https://www.youtube.com/watch?v=gudIjpDMLto&t=2100s) — Identifies the search-term report as a key weekly review activity.
   - [35:30](https://www.youtube.com/watch?v=gudIjpDMLto&t=2130s) — Demonstrates selecting the last 65 days and sorting search terms by spend to locate waste.

Curated from My Amazon Guy's public work. Not affiliated with or endorsed by My Amazon Guy.
