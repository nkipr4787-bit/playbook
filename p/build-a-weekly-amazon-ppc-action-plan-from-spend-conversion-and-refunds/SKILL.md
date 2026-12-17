---
name: build-a-weekly-amazon-ppc-action-plan-from-spend-conversion-and-refunds
description: "Use Amazon advertising and business reports to identify wasted spend, inefficient placements and listings that struggle to convert. Compare advertising trends with account targets, investigate spikes and reassess campaign economics after refunds before approving changes."
---

# Build a weekly Amazon PPC action plan from spend, conversion and refunds

## Purpose

Audit Amazon PPC in about fifteen minutes [Source 1, 00:00] and produce a proposed negative keyword list, placement shifts, a split between products to fund or fix, campaign bid cuts and a refund-adjusted list of campaigns to reconsider [Source 1, 05:00]. Use these findings to direct spending toward placements that work [Source 1, 03:00] and products that convert [Source 1, 03:30].

## When to use

- Run the audit weekly, including during growth periods [Source 1, 05:30].
- Use an Amazon Seller Central account with access to advertising reports [Source 1, 01:00] and the Business Report [Source 1, 01:30].
- Use a Claude project with standing account instructions [Source 1, 01:30] containing contribution margin and target ACOS [Source 1, 02:00].
- Have Claude analyze the data and leave decisions to the account operator [Source 1, 01:00].

## Intake questions

1. Can you provide the Search Term report for the last 60 days, Placement report for the last 30 days, Campaign report for the last 7 days and Business Report for the last 60 days?
2. What are your contribution margin and target ACOS?
3. What counts as meaningful clicks for your account, and what is your category's average conversion rate?
4. What is your target TACOS, and can you provide your daily and month-to-date TACOS trends?
5. What is your account's refund rate, and how do you adjust campaign ACOS for it?

## Branching plan based on answers

- If a search term has meaningful clicks and zero orders in 60 days, propose it as a negative keyword [Source 1, 02:00]. Leave approval to the account operator [Source 1, 02:30].
- If product-page ACOS exceeds double the campaign's top-of-search ACOS, flag the campaign [Source 1, 02:30]. Usually propose changing the placement modifier to direct more of the existing budget toward the better placement instead of pausing the keyword [Source 1, 03:00].
- If a product converts above its category average, it can receive more budget immediately [Source 1, 03:30]. If it attracts plenty of clicks but almost no orders, fix the listing before spending more on advertising [Source 1, 03:30].
- If a TACOS spike comes from a single order, investigate its cause before cutting bids [Source 1, 04:00]. Check whether the customer and keyword are legitimate or the spike was a fluke [Source 1, 04:30]. In the demonstrated case, the creator cut bids after verifying the spike [Source 1, 04:30].
- If a campaign ceases to make economic sense after accounting for refunds, include it on the list for possible elimination [Source 1, 05:00].

## Step-by-step actions

1. During minutes zero to three, retrieve the Search Term report for the last 60 days and the Placement report for the last 30 days from Seller Central [Source 1, 01:00]. Retrieve the Campaign report for the last 7 days and the separate Business Report for the last 60 days [Source 1, 01:30]. Load all four files into the Claude project [Source 1, 01:30] and include the account's contribution margin and target ACOS in its standing instructions [Source 1, 02:00].
2. During minutes three to six, identify every search term with meaningful clicks and zero orders over 60 days [Source 1, 02:00]. Total spend for each term, sort by spend and propose every listed term as a negative keyword [Source 1, 02:00].
3. During minutes six to eight, compare placement ACOS within each campaign and flag product-page ACOS more than double top-of-search ACOS [Source 1, 02:30]. The demonstrated campaign had 18% ACOS at top of search and 52% on product pages [Source 1, 03:00]. Usually recommend shifting the placement modifier so more of the same budget goes to the stronger placement [Source 1, 03:00].
4. During minutes eight to eleven, match each product's ad spend with its Business Report unit session percentage [Source 1, 03:00]. Separate above-category-average converters that can take more budget from products with plenty of clicks and almost no orders [Source 1, 03:30]. For the latter, address listing images, price or reviews before increasing advertising [Source 1, 03:30].
5. During minutes eleven to thirteen, compare the trend with the target [Source 1, 03:30]. Review month-to-date and daily TACOS against target and trace spikes to the campaign, order count and spend [Source 1, 04:00]. Account A had a 10% target, month-to-date TACOS of fifteen and a daily spike to 49%, described as five times target [Source 1, 04:00]. The spike came from one campaign with one order and seventy dollars in spend [Source 1, 04:00]. Investigate a single-order spike before cutting bids [Source 1, 04:00] by checking the customer, keyword and possibility of a fluke [Source 1, 04:30].
6. During minutes thirteen to fifteen, adjust every campaign's ACOS for the account's refund rate [Source 1, 04:30]. Account A's rate was near 30% that month, meaning nearly one in three ad-won orders came back [Source 1, 04:30]. Identify campaigns that no longer make economic sense after the adjustment [Source 1, 05:00].
7. Consolidate the five findings into proposed negatives, placement shifts, products to fund or fix, campaign bid cuts and a refund-adjusted elimination list [Source 1, 05:00]. Keep each bid move within about 25% in one pass and budget shifts within about 20% in one week [Source 1, 05:30]. Repeat weekly [Source 1, 05:30].

## Checks / done criteria

- Confirm the analysis uses contribution margin and target ACOS [Source 1, 02:00].
- Keep negatives pending human approval and never apply them automatically [Source 1, 02:30]. An incorrect exclusion can block a term that converts every December [Source 1, 02:30].
- Check placement performance before proposing a keyword pause [Source 1, 03:00]. The same keyword can be profitable at top of search and lose money on product pages [Source 1, 01:00].
- Exclude nonconverting products from budget increases until their listings are fixed [Source 1, 03:30].
- Check the cause of a single-order spike before proposing a bid cut [Source 1, 04:00]. Verify the customer and keyword and consider whether the spike was a fluke [Source 1, 04:30].
- Check every campaign using refund-adjusted ACOS because the ads dashboard misses the effect of returns [Source 1, 04:30]. Campaigns that initially appear viable can fail this check [Source 1, 05:00].
- Confirm the action plan contains all five outputs [Source 1, 05:00] and respects the limits of about 25% per bid move in one pass and about 20% of budget in one week [Source 1, 05:30].

## Sources

1. [Audit Any Amazon Account's PPC in 15 Minutes with Claude](https://www.youtube.com/watch?v=mt3Uvxbs5Do&t=0s)
   - [00:00](https://www.youtube.com/watch?v=mt3Uvxbs5Do&t=0s) — The creator runs the same five-check audit using four reports and obtained a fix list in about fifteen minutes after finding about $70 in ad spend for a single $140 order.
   - [01:00](https://www.youtube.com/watch?v=mt3Uvxbs5Do&t=60s) — Claude reads the data while the operator decides. Minutes zero to three cover Seller Central downloads, including the last 60 days of search terms and last 30 days of placements. A keyword can perform very differently across placements.
   - [01:30](https://www.youtube.com/watch?v=mt3Uvxbs5Do&t=90s) — Retrieve the last 7 days of campaign data and last 60 days of the separate Business Report for conversion data. Upload all four files to a Claude project with standing account instructions.
   - [02:00](https://www.youtube.com/watch?v=mt3Uvxbs5Do&t=120s) — Supply contribution margin and target ACOS. During minutes three to six, find terms with meaningful clicks and zero orders in 60 days, total spend by term, sort by spend and propose each as a negative.
   - [02:30](https://www.youtube.com/watch?v=mt3Uvxbs5Do&t=150s) — Require human approval for negatives because an exclusion could block recurring December conversions. During minutes six to eight, flag campaigns whose product-page ACOS is more than double top-of-search ACOS.
   - [03:00](https://www.youtube.com/watch?v=mt3Uvxbs5Do&t=180s) — The example compares 18% top-of-search ACOS with 52% product-page ACOS. The usual response is a placement modifier shift instead of a keyword pause. Minutes eight to eleven match product ad spend with unit session percentage.
   - [03:30](https://www.youtube.com/watch?v=mt3Uvxbs5Do&t=210s) — Above-category-average converters can receive more budget immediately. Products with plenty of clicks and almost no orders need listing work on images, price or reviews before more ad spending. Minutes eleven to thirteen compare trends against targets.
   - [04:00](https://www.youtube.com/watch?v=mt3Uvxbs5Do&t=240s) — Account A had a 10% TACOS target, fifteen month to date and a 49% daily spike described as five times target. One campaign spent seventy dollars for one order. Single-order spikes require investigation before bid cuts.
   - [04:30](https://www.youtube.com/watch?v=mt3Uvxbs5Do&t=270s) — The creator checked customer and keyword legitimacy and whether the spike was a fluke before cutting bids. During minutes thirteen to fifteen, adjust each campaign's ACOS for refunds. Account A's rate was near 30% that month, nearly one in three ad-won orders, an effect absent from the ads dashboard.
   - [05:00](https://www.youtube.com/watch?v=mt3Uvxbs5Do&t=300s) — Identify campaigns that cease to make economic sense after refunds. Collect proposed negatives, placement changes, product funding or listing decisions, campaign bid cuts and a refund-adjusted elimination list.
   - [05:30](https://www.youtube.com/watch?v=mt3Uvxbs5Do&t=330s) — The creator limits bid changes to about 25% in one pass and budget shifts to about 20% in one week, scheduling the audit weekly even during growth.

Curated from Seller Copilot's public work. Not affiliated with or endorsed by Seller Copilot.
