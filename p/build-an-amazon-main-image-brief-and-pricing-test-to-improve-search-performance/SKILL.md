---
name: build-an-amazon-main-image-brief-and-pricing-test-to-improve-search-performance
description: "Use this playbook to plan an Amazon product launch or investigate a listing that has lost sales momentum. Work with the seller to choose a search query, make relevant packaging wording visible in the main image and design a temporary pricing experiment. Check the economics before recommending any discount."
---

# Build an Amazon Main-Image Brief and Pricing Test to Improve Search Performance

## Purpose

Help the seller produce a main-image brief built around a specific Amazon search query and a pricing experiment with measurable outcomes and financial limits.

## When to use

Use this for a new Amazon listing or an established product whose sales or Best Sellers Rank (BSR) have deteriorated. The seller should be able to review pricing and inventory during the experiment.

## Intake questions

Ask these questions first and wait for the user’s answers before continuing.

1. What product are you selling, and is it a new launch or an established listing losing momentum?
2. Which relevant queries appear in your Amazon Search Query Performance report, and what impressions and clicks do you have for each?
3. What wording is already printed on the packaging, what does the current main image show, and can you change the packaging?
4. What are your current and intended selling prices, currency, per-unit product costs, Amazon fees and fulfillment costs?
5. What are your recent sales, Best Sellers Rank, available inventory, maximum acceptable loss and preferred test dates?

## Branching plan based on answers

The branch rules and “With the user:” portions are this playbook’s adaptations, not the creator’s claims.

- **New launch** — Prepare an eight-week price ramp toward the intended selling price. Mark missing historical metrics as unavailable and establish the first observed baseline.
- **Established listing** — Prepare a temporary discount followed by restoration of the original price. Compare performance before, during and after the reduction.
- **Packaging already contains the query** — Brief a new photograph that makes the existing wording visible. If the packaging can change, draft accurate wording for approval. If it cannot change, select a relevant phrase already present or flag the image experiment as blocked.
- **Missing tools or reports** — Ask for pasted report rows, a description of the packaging and manually recorded price history. If no query data exists, label the seller’s proposed phrase provisional and leave the baseline open. Provide a copyable tracker in chat.
- **Insufficient cost or inventory information** — Produce an illustrative pricing scenario and identify missing inputs. Hold the discount recommendation until the seller can assess the exposure. If the proposed discount exceeds the seller’s limits, model a smaller reduction or proceed with the image test alone.

## Step-by-step actions

1. Select a target phrase from Amazon’s Search Query Performance report [Source 1, 00:30]. With the user: Review the supplied rows, choose one phrase that accurately describes the product and record its impressions, clicks and click-through rate (CTR), calculated as clicks divided by impressions when impressions are positive.
2. Make the target wording visible on the product packaging in the main image [Source 1, 00:30]. Reuse existing printed wording when the packaging already contains the phrase [Source 1, 02:30]. With the user: Write a short photography brief identifying the exact wording, the package face to show, the product arrangement and any packaging revision needed. Check that the proposed image represents what buyers receive and meets current category requirements.
3. Focus the CTR evaluation on one to three keywords or a closely related cluster [Source 1, 02:30]. Consider an A/B test of the main images [Source 1, 06:00]. With the user: Define the current and proposed image versions, select the queries to track and create a comparison row for each. If an A/B test is unavailable, agree on comparable observation periods and record any overlapping price changes.
4. Review the listing’s price history alongside its sales volume [Source 1, 03:00] and historical BSR [Source 1, 03:30]. With the user: Build a baseline row containing dates, price, units sold and BSR. Calculate estimated contribution per unit at each candidate price by subtracting product costs, applicable fees and fulfillment costs from that price. Flag missing costs and avoid counting the same fee twice.
5. For a launch, model a starting price about 50% below the intended price and gradual increases of roughly 10% over eight weeks [Source 1, 05:00]. For an established listing, model a temporary reduction followed by a return to the previous price [Source 1, 04:00], using the demonstrated recovery period of fewer than ten days as a reference [Source 1, 05:30]. With the user: Produce only the relevant schedule, showing dates, prices and estimated contribution per unit. For launches, agree on the timing and percentage basis of each increase so the schedule ends at the intended price. For recovery, specify the discount amount and restoration date.
6. Account for the risk of leaving a discount unattended, illustrated by a reported $5,000 loss on 500 units over 30 days [Source 1, 05:30]. With the user: Multiply any estimated loss per unit by the proposed discounted sales volume. Compare that exposure with the loss budget and available stock, then agree on review dates, a stock reserve, a stop condition and who will restore the price.
7. Check whether BSR improvements persist after restoring the price, as in the example where a $7 price coincided with a BSR near 27,000 that held after the price rose [Source 1, 04:30]. With the user: Deliver a tracker with columns for date, image version, query, impressions, clicks, CTR, price, units sold, BSR, estimated total contribution and remaining stock. Fill in the available baseline and leave future observations blank. Agree on how to decide whether to retain the image, restore the price or end the experiment.

## Checks / done criteria

- The image brief identifies a specific query, its evidence, the packaging wording and what the photograph must show.
- The pricing schedule contains the starting price, dated changes, final price and estimated contribution at each stage. Any unresolved financial inputs are clearly marked.
- The seller has an explicit loss limit, inventory reserve, review schedule and price restoration plan before starting a discount.
- The tracker separates query-level CTR from product-level BSR and sales. A lower numerical BSR indicates an improved sales rank. Record organic keyword positions separately if available.
- After the test, compare observed results with the baseline and flag changes that make attribution uncertain. Discounts can reduce profit or exhaust inventory, and neither higher CTR nor improved ranking is guaranteed.

## Sources

1. [How to Rank #1 on Amazon with SEO (No PPC required)](https://www.youtube.com/watch?v=vYbA6U65cUc&t=30s)
   - [00:30](https://www.youtube.com/watch?v=vYbA6U65cUc&t=30s) — The seller chose a phrase from Search Query Performance and placed it on packaging visible in the main image.
   - [02:30](https://www.youtube.com/watch?v=vYbA6U65cUc&t=150s) — Existing packaging can reveal a target phrase in the main image, and CTR can be examined for individual keywords or a small cluster.
   - [03:00](https://www.youtube.com/watch?v=vYbA6U65cUc&t=180s) — The example listing was selling about 600 units monthly at $8 when its pricing history was reviewed.
   - [03:30](https://www.youtube.com/watch?v=vYbA6U65cUc&t=210s) — The historical review compares an $8 selling price with changes in Best Sellers Rank.
   - [04:00](https://www.youtube.com/watch?v=vYbA6U65cUc&t=240s) — The example shows a temporary price reduction and subsequent price increase alongside a recovery in BSR.
   - [04:30](https://www.youtube.com/watch?v=vYbA6U65cUc&t=270s) — The listing reached approximately 27,000 BSR at $7 and retained that level after the price increased.
   - [05:00](https://www.youtube.com/watch?v=vYbA6U65cUc&t=300s) — The proposed launch strategy starts approximately 50% below the target price and raises it gradually over eight weeks in roughly 10% increments.
   - [05:30](https://www.youtube.com/watch?v=vYbA6U65cUc&t=330s) — The recovery discount lasted fewer than ten days. A separate unattended discount reportedly caused a $5,000 loss across 500 units in 30 days.
   - [06:00](https://www.youtube.com/watch?v=vYbA6U65cUc&t=360s) — An A/B test is suggested for comparing main-image alternatives.

Curated from My Amazon Guy's public work. Not affiliated with or endorsed by My Amazon Guy.
