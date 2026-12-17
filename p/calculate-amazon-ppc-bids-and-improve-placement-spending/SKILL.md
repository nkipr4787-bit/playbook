---
name: calculate-amazon-ppc-bids-and-improve-placement-spending
description: "Use this playbook to review an Amazon Sponsored Products campaign against your target advertising cost of sales (ACoS). Work through placement performance, product variations and actual search traffic before settling on revised bids. For new targets, calculate a starting bid from product economics instead."
---

# Calculate Amazon PPC bids and improve placement spending

## Purpose

Help the user calculate what they can afford to bid per click and prepare a small set of Amazon Sponsored Products changes for review. Keep calculated bid estimates separate from proposed next bids.

## When to use

Use this for a new target or a running automatic or manual campaign whose primary objective is meeting an ACoS target. A dedicated organic-ranking campaign needs a separate assessment of ranking performance.

## Intake questions

Ask these questions first and wait for the user’s answers before continuing.

1. Which product and campaign are we reviewing, and is it a new target, an existing automatic campaign or an existing manual campaign?
2. What currency, retail price and target ACoS should we use, and what is the product’s Unit Session Percentage in Seller Central Business Reports?
3. For each existing target or automatic match type, what are the current bid, clicks, ad spend and attributed sales for the same date range?
4. What are the current bid modifiers and ACoS for top of search, rest of search and product pages over the last 30 days and, if available, year to date?
5. Can you share the active product variations and their click-through rates, enabled automatic match types, and search terms or product IDs with clicks and sales?

## Branching plan based on answers

The branch rules and With the user: tasks are this playbook’s adaptations, not the creator’s claims.

- **New target:** Complete step 1 and return a starting-bid calculation. Skip historical optimization until performance data exists.
- **Existing automatic campaign:** Follow steps 2–8. Include a proposed campaign structure for any match types currently combined.
- **Existing manual campaign:** Follow steps 2–4 and 6–8. Calculate recommendations separately for each supplied target.
- **Sparse or conflicting data:** Request a longer reporting period. Mark uncertain placements as hold. For zero clicks, leave revenue per click uncalculated. For clicks without sales, review relevance and conversion evidence before recommending an exclusion or bid reduction.
- **Above target:** Prioritize irrelevant traffic and consider a lower bid for relevant but costly targets. **Below target:** Consider a gradual increase if the user has room for more spending. **Near target:** Consider holding or making a small correction.
- **Missing tools or reports:** Ask the user to paste the available console rows into chat. Perform the arithmetic directly and return a manual change list with missing inputs marked pending.

## Step-by-step actions

1. Find Unit Session Percentage in Seller Central Business Reports [Source 1, 02:30]. Calculate the starting bid as target ACoS × retail price × conversion rate [Source 1, 04:00]. With the user: Convert percentages to decimals and show the calculation in their currency, using 0.25 × $40 × 0.10 = $1 as a worked example.
2. Open the campaign’s Bid Adjustments view, review the last 30 days when sufficient and cross-check year-to-date consistency [Source 2, 02:30]. Compare ACoS across top of search, rest of search and product pages [Source 2, 03:00]. With the user: Build a three-row placement table showing both periods, the current modifier and whether each placement meets the target.
3. Increase modifiers for the strongest placements in increments of 10%, 15%, 20% or at most 25% in the automatic campaign workflow [Source 2, 03:30]. With the user: Propose an increment or hold for each placement, explaining whether the illustrated 25% increase for the leader and 10% for the runner-up fits their results.
4. Open the ad group’s Ads tab [Source 2, 03:30] and compare variation click-through rates to identify weaker variations for pausing [Source 2, 04:00]. With the user: List each variation, its click-through rate and a proposed keep, pause or review decision.
5. Separate automatic match types into individual campaigns for independent control, as illustrated by a campaign with only close match enabled [Source 2, 04:30]. With the user: Map each enabled match type to a proposed campaign and identify any existing single-match campaign that can stay as configured.
6. Divide attributed sales by clicks to calculate historical revenue per click [Source 2, 06:00]. Multiply revenue per click by target ACoS [Source 2, 07:00]. With the user: Calculate each target’s benchmark bid and compare it with the current bid, showing how $1,000 in sales from 500 clicks gives $2 per click and a 25% target produces a $0.50 benchmark.
7. Inspect Search Terms for actual traffic and distinguish it from configured targeting [Source 2, 09:00]. Resolve irrelevant keywords and products before changing the base bid [Source 2, 09:30]. For zero-sale terms, use roughly three times the expected clicks per sale as a review point [Source 2, 23:00] and retain judgment about highly relevant terms [Source 2, 24:30]. With the user: Prepare separate negative-phrase and negative-product lists, flag phrases that could block useful searches, and show the optional review calculation of 3 ÷ conversion rate, or 30 clicks at 10% conversion.
8. Treat the calculated bid as an estimate because placement modifiers also influence bidding [Source 2, 08:00]. Move toward it incrementally [Source 2, 08:30], as in the example that selected a $1 next bid against a $2.11 benchmark [Source 2, 11:00]. With the user: Agree on a next bid or hold for each target, taking proposed placement increases into account, and assemble the final change sheet with current bid, actual ACoS, benchmark, proposed bid and reason.

## Checks / done criteria

- The user has a starting-bid calculation or a completed change sheet for the supplied targets.
- Each historical calculation uses sales and clicks from the same target and reporting period. Actual ACoS equals ad spend divided by attributed sales where sales are positive.
- Each placement has a proposed change or hold, with any inconsistent reporting periods identified.
- Applicable variation decisions, automatic match-type configurations and exclusion lists are ready for review before base-bid changes.
- Missing data and unresolved decisions are visible. Proposed changes are clearly distinguished from changes actually made in the console.
- Confirm that the target ACoS fits the user’s margins and spending capacity. Higher bids can increase costs, and the calculations cannot guarantee profitability or sales.

## Sources

1. [Amazon PPC Ads - What to Bid & How to Adjust Bids](https://www.youtube.com/watch?v=sfTCtJca6_g&t=150s)
   - [02:30](https://www.youtube.com/watch?v=sfTCtJca6_g&t=150s) — Seller Central Business Reports provides Unit Session Percentage for estimating conversion.
   - [04:00](https://www.youtube.com/watch?v=sfTCtJca6_g&t=240s) — Multiply target ACoS, product price and conversion rate. The example uses 25%, $40 and 10% to calculate $1.
2. [Amazon PPC Campaign Optimization (for Profit) - 2027 Step by Step Walkthrough](https://www.youtube.com/watch?v=fkilOVnA4J0&t=150s)
   - [02:30](https://www.youtube.com/watch?v=fkilOVnA4J0&t=150s) — Review Bid Adjustments over 30 days when data permits and compare year-to-date placement results.
   - [03:00](https://www.youtube.com/watch?v=fkilOVnA4J0&t=180s) — Compare top of search, rest of search and product pages by ACoS.
   - [03:30](https://www.youtube.com/watch?v=fkilOVnA4J0&t=210s) — The automatic campaign walkthrough uses 10–25% modifier increments, applies 25% and 10% to the two leaders, then opens the ad group’s Ads tab.
   - [04:00](https://www.youtube.com/watch?v=fkilOVnA4J0&t=240s) — Compare variation click-through rates and consider disabling weaker variations.
   - [04:30](https://www.youtube.com/watch?v=fkilOVnA4J0&t=270s) — Separate automatic match types by campaign for control. The example enables only close match.
   - [06:00](https://www.youtube.com/watch?v=fkilOVnA4J0&t=360s) — Dividing $1,000 in sales by 500 clicks gives $2 in revenue per click.
   - [07:00](https://www.youtube.com/watch?v=fkilOVnA4J0&t=420s) — Multiply revenue per click by target ACoS to estimate the amount available per click.
   - [08:00](https://www.youtube.com/watch?v=fkilOVnA4J0&t=480s) — Placement modifiers affect the appropriate base bid, making the formula an estimate.
   - [08:30](https://www.youtube.com/watch?v=fkilOVnA4J0&t=510s) — Adjust bids gradually and inspect the Search Terms tab before changing the bid.
   - [09:00](https://www.youtube.com/watch?v=fkilOVnA4J0&t=540s) — Search Terms reflects actual traffic, while Targeting shows configured targets. Irrelevant traffic can be excluded.
   - [09:30](https://www.youtube.com/watch?v=fkilOVnA4J0&t=570s) — Address negative keyword and product targeting before adjusting the bid.
   - [11:00](https://www.youtube.com/watch?v=fkilOVnA4J0&t=660s) — The walkthrough chooses a $1 intermediate bid instead of immediately moving to the $2.11 estimate.
   - [23:00](https://www.youtube.com/watch?v=fkilOVnA4J0&t=1380s) — The suggested review point for a nonconverting term is approximately three times the expected clicks per sale.
   - [24:30](https://www.youtube.com/watch?v=fkilOVnA4J0&t=1470s) — The example reviews a term at 30 clicks and considers relevance before exclusion or bid reduction.

Curated from Chris Rawlings's public work. Not affiliated with or endorsed by Chris Rawlings.
