---
name: turn-amazon-ppc-search-terms-into-exact-match-tests
description: "Use this playbook to review Amazon Sponsored Products search term data with a chat agent. Set your own performance criteria, identify promising searches across campaigns and decide which deserve an exact-match test. Review irrelevant traffic and investigate placement differences before discarding previous winners."
---

# Turn Amazon PPC Search Terms Into Exact-Match Tests

## Purpose

Help the user turn actual Amazon shopper searches into a reviewable exact-match test plan for each advertised ASIN. Produce a separate negative-target list and watchlist, with evidence behind each decision.

## When to use

Use this when automatic, broad-match or phrase-match campaigns have accumulated search term data, or when a previously successful search performs poorly in exact match.

## Intake questions

Ask these questions first and wait for the user’s answers before continuing.

1. Which advertised ASINs are we reviewing, and what product features or materials make a search clearly irrelevant for each?
2. Can you upload your Sponsored Products search term report or paste its rows, including the reporting dates and campaign-to-ASIN mapping?
3. What target advertising cost of sales (ACoS), minimum clicks and minimum orders should qualify a term for harvesting for each ASIN?
4. What baseline conversion rate should we use to review searches with no orders, if available?
5. Which terms have already been tested in exact match, and can you share their original and exact-match campaign placement results and bid modifiers?

## Branching plan based on answers

The branch rules and “With the user:” tasks are this playbook's adaptations, not the creators' claims.

- **Report available:** Analyze the supplied rows. Without file tools, request a pasted sample containing ASIN, campaign, targeting type, actual search term, clicks, orders, spend and sales. Label the results as sample-only. If product attribution is unclear, hold those rows separately until the user resolves them.
- **Criteria supplied:** Require all supplied minimums and an ACoS at or below the user's target. If criteria are missing, prepare the performance table and leave qualification pending instead of inventing cutoffs.
- **New qualifying term:** Draft an exact-match test. For a term already performing well in exact match, record its existing coverage. For a previous exact-match failure, prepare a placement comparison before recommending another test.
- **No orders:** If a baseline conversion rate is available, calculate the review point in step 7. Otherwise, flag the missing baseline and limit exclusion recommendations to confirmed irrelevance.
- **Unclear relevance or placement evidence:** Put the term on the watchlist and specify what information would resolve the decision.

## Step-by-step actions

1. Open Sponsored Ads reports in the Amazon advertising console [Source 1, 02:00]. Select Sponsored Products, use the longest reporting period shown in the demonstration of 60 days, generate the search term report and download it [Source 1, 02:30]. With the user: Confirm the actual dates available in their console and obtain the export or pasted rows.
2. Consolidate repeated keyword data across campaigns as a pivot table would [Source 1, 03:30]. Separate strong and weak performers by advertised ASIN [Source 1, 08:00]. With the user: Group identical shopper searches within each ASIN, retain source campaigns and match types, and total clicks, orders, spend and sales. Calculate ACoS as total spend divided by total sales, expressed as a percentage. Mark zero-sales ACoS as undefined.
3. Identify successful searches from automatic, broad-match and phrase-match campaigns for potential exact-match tests [Source 1, 07:30]. Apply the target ACoS, minimum clicks and minimum orders supplied for harvesting [Source 1, 08:30]. With the user: Build a shortlist showing each ASIN, search term, originating campaign, match type, performance totals and qualification decision. Keep existing exact-match results separate from the qualifying source data.
4. Retain promising searches that have yet to meet the harvesting criteria on a watchlist [Source 1, 09:00]. Consider search volume and competitive opportunity before selecting a term for further spending [Source 1, 09:30]. With the user: Record the unmet criteria for each near miss and review any available demand evidence. Agree on which qualifying terms deserve an exact-match test and mark unknown search volume explicitly.
5. Investigate placement differences when a broad-match winner struggles in exact match [Source 1, 08:00]. In Bid Adjustments, compare ACoS for top of search, rest of search and product pages [Source 2, 13:00]. Consider testing a different placement or placement modifier [Source 1, 07:30]. With the user: Make a side-by-side comparison of the original and exact campaigns, including available modifiers. Draft a placement experiment for each supported hypothesis or list the missing evidence if the comparison is incomplete.
6. Compare actual exposure in Search Terms with intended targets in Targeting and identify irrelevant traffic [Source 2, 09:00]. Check for incompatible product materials before adjusting bids [Source 2, 09:30]. With the user: Review questionable searches and product targets against each ASIN's features. Separate confirmed mismatches from relevant searches that simply performed poorly.
7. For searches without sales, use roughly three times the expected clicks per sale as a review point [Source 2, 23:00]. At a 10% conversion rate, the expected count is 10 clicks per sale [Source 2, 24:00], giving a 30-click review point that still requires judgment about relevance [Source 2, 24:30]. With the user: Divide three by the supplied conversion rate expressed as a decimal. Flag zero-order terms reaching that count for review and retain highly relevant terms when the user sees a reason to keep testing.
8. Use negative phrase targeting for unwanted wording that should be excluded wherever it occurs, and negative product targeting for individual unwanted products [Source 2, 10:00]. For phrase exclusions, open Negative Targeting, select Add Negative Keywords, choose Negative Phrase, paste the list and select Add Keywords [Source 2, 25:00]. With the user: Prepare separate copy-ready phrase and product lists by source campaign or ad group. Check whether any phrase would also block a desired search, then present the exclusions alongside the exact-match tests, placement experiments and watchlist for approval.

## Checks / done criteria

- Each recommendation identifies the advertised ASIN, actual search or product target, originating campaign and supporting metrics.
- Every proposed exact-match keyword meets the agreed criteria and has a stated reason for testing. Report an empty shortlist if nothing qualifies.
- Aggregated spend and sales reconcile with the supplied rows. Zero-sales terms have no fabricated ACoS.
- Previous exact-match failures have a placement comparison or a specific request for missing evidence. Campaign-level placement results are labeled as such.
- Each proposed exclusion has a reason and a targeting type. No unresolved phrase conflicts remain on the copy-ready list.
- Each watchlist entry states what evidence would change its status.
- Distinguish proposed changes from actions actually performed. Exact-match tests can consume ad spend without reproducing earlier performance.

## Sources

1. [Claude for Amazon PPC: How to Automate Your Ads in 2026](https://www.youtube.com/watch?v=pftOkU52uXo&t=120s)
   - [02:00](https://www.youtube.com/watch?v=pftOkU52uXo&t=120s) — The report workflow begins in the advertising console's sponsored ads reporting area.
   - [02:30](https://www.youtube.com/watch?v=pftOkU52uXo&t=150s) — The demonstration selects Sponsored Products, uses the maximum 60-day period shown, generates the search term report and downloads it.
   - [03:30](https://www.youtube.com/watch?v=pftOkU52uXo&t=210s) — Repeated keyword performance appears separately across campaigns and can be consolidated using a pivot table or AI analysis.
   - [07:30](https://www.youtube.com/watch?v=pftOkU52uXo&t=450s) — Strong searches from automatic, broad and phrase campaigns can be tested in exact match, video campaigns or different placements and modifiers.
   - [08:00](https://www.youtube.com/watch?v=pftOkU52uXo&t=480s) — Different placements can explain weaker exact-match results, and the manual review separates winners and poor performers by ASIN.
   - [08:30](https://www.youtube.com/watch?v=pftOkU52uXo&t=510s) — The harvesting workflow requests target ACoS, minimum clicks and minimum orders to guide recommendations.
   - [09:00](https://www.youtube.com/watch?v=pftOkU52uXo&t=540s) — Promising terms that fall short of the criteria can be retained for monitoring.
   - [09:30](https://www.youtube.com/watch?v=pftOkU52uXo&t=570s) — Search volume and competitive opportunity inform whether a qualifying term merits further spending.
2. [Amazon PPC Campaign Optimization (for Profit) - 2027 Step by Step Walkthrough](https://www.youtube.com/watch?v=fkilOVnA4J0&t=540s)
   - [09:00](https://www.youtube.com/watch?v=fkilOVnA4J0&t=540s) — Search Terms reflects actual exposure while Targeting reflects intended targets. Irrelevant exposure is reviewed for exclusion.
   - [09:30](https://www.youtube.com/watch?v=fkilOVnA4J0&t=570s) — Incompatible materials illustrate negative phrase candidates, and negative targeting is reviewed before bid changes.
   - [10:00](https://www.youtube.com/watch?v=fkilOVnA4J0&t=600s) — Negative phrase targeting excludes searches containing unwanted wording, while negative product targeting excludes individual products.
   - [13:00](https://www.youtube.com/watch?v=fkilOVnA4J0&t=780s) — The exact-match campaign review compares ACoS across top of search, rest of search and product pages in Bid Adjustments.
   - [23:00](https://www.youtube.com/watch?v=fkilOVnA4J0&t=1380s) — The suggested review point for poorly performing searches is about three times the expected clicks needed for a sale.
   - [24:00](https://www.youtube.com/watch?v=fkilOVnA4J0&t=1440s) — A 10% conversion rate corresponds to an expected sale every 10 clicks, with a longer wait suggested before exclusion.
   - [24:30](https://www.youtube.com/watch?v=fkilOVnA4J0&t=1470s) — The example uses 30 clicks as a review point and preserves discretion for highly relevant searches.
   - [25:00](https://www.youtube.com/watch?v=fkilOVnA4J0&t=1500s) — The console workflow opens Negative Targeting, adds negative keywords, selects negative phrase, pastes the list and adds the keywords.

Curated from Chris Rawlings's public work. Not affiliated with or endorsed by Chris Rawlings.
