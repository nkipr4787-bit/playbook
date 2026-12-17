---
name: build-a-campaign-specific-amazon-ppc-negative-keyword-list
description: "Use this playbook to identify search terms that consume advertising spend without generating enough sales. Work through two spreadsheet filters, check for important sales and ranking exceptions, and prepare campaign-specific changes for review. Choose between manual entry and a spreadsheet macro if available."
---

# Build a campaign-specific Amazon PPC negative keyword list

## Purpose

Help the user audit Amazon PPC search terms and produce a campaign-specific list of proposed negatives. Separate important sales and ranking terms from candidates for exclusion, and identify individual targets that warrant bid review.

## When to use

Use this when the user has Amazon advertising performance data and wants to investigate wasted spend without indiscriminately blocking expensive search terms.

## Intake questions

Ask these questions first and wait for the user’s answers before continuing.

1. Can you upload your Amazon search term report for the last 30 days or paste its rows with campaign, targeting type, search term, spend, orders, sales and ACOS?
2. What is the selling price and currency for each product, and which campaigns advertise it?
3. What zero-order spend limit and high advertising cost of sales (ACOS) threshold suit your margins, or should we explore the example thresholds of half the selling price and 85% ACOS?
4. Which search terms are you deliberately supporting for organic ranking, and which are important sales drivers?
5. Would you prefer a manual Campaign Manager checklist or do you have a negatives macro for preparing a bulk upload?

## Branching plan based on answers

The branch rules and the With the user: portions are this playbook’s adaptations, not the creator’s claims.

- **Report available:** Analyze the supplied rows. If file tools are unavailable, work from pasted rows and return a copyable Markdown table. If no data is available yet, guide the user through the export and provide a blank audit table.
- **Different product prices:** Calculate separate spending limits for each product. Hold rows with uncertain product mappings for clarification.
- **Custom thresholds:** Apply the user's limits. If the user chooses the examples, use approximately half the selling price for zero-order spend and ACOS above 85% for the second screen. Label these as examples.
- **Ranking or sales exceptions:** Move confirmed exceptions into a protected list. Keep uncertain cases pending review until the user clarifies their purpose.
- **Individual exact or product targets:** Put underperforming targets into a separate bid-or-pause review list. Keep expanded ASIN targeting eligible for the negative search term audit.
- **Implementation preference:** Prepare a campaign-by-campaign checklist for manual entry or a reviewed input table for the user's existing macro. If the macro is unavailable, use the manual checklist.

## Step-by-step actions

1. Open Campaign Manager, go to Reports, download the last 30 days of search term data and enable spreadsheet filters [Source 1, 00:30]. With the user: Confirm the reporting period and identify the columns needed for the audit.
2. Restrict the negative search term review to automatic, broad, phrase and expanded ASIN targeting [Source 1, 01:30]. Handle individual exact and product targets through lower bids or pauses [Source 1, 01:00]. With the user: Separate the eligible rows from individual targets and retain each row's original campaign.
3. Use roughly half the product's selling price as an example spending limit without sales, such as $15 for a $30 product [Source 1, 01:00]. Filter orders to zero, apply the spend filter and highlight matching rows in yellow [Source 1, 01:30]. With the user: Calculate and display each agreed spending limit, then label qualifying rows as zero-order spend.
4. Run a separate filter with orders and sales unrestricted, using ACOS above 85% as the demonstrated example [Source 1, 01:30]. With the user: Clear the previous spend and order filters while retaining the targeting scope, then identify rows above the agreed ACOS threshold.
5. Focus the high-ACOS review on search terms with one to four orders and low sales, leaving substantial sales drivers alone even at 85%, 100% or 120% ACOS [Source 1, 02:00]. With the user: Compare orders and sales for each flagged term, mark low-sales candidates in yellow and record important sellers separately.
6. Check whether high ACOS reflects deliberate spending to support organic ranking before proposing a negative [Source 2, 00:00]. With the user: Match the candidate rows against the user's ranking priorities and move protected or uncertain terms out of the proposed negatives.
7. Filter the spreadsheet to show the yellow-highlighted rows from both screens together [Source 1, 02:00]. With the user: Produce a compact table with campaign, targeting type, search term, spend, orders, sales, ACOS, decision and reason, keeping separate entries for the same term in different campaigns.
8. Add each selected negative to its originating campaign in Campaign Manager or use a spreadsheet macro to generate an Amazon bulk upload sheet [Source 1, 02:30]. With the user: Review the proposed changes together and deliver the approved campaign checklist or macro input table, clearly identifying any changes still awaiting implementation.

## Checks / done criteria

- The audit identifies the reporting period, product prices and thresholds actually used.
- Every proposed negative has an originating campaign, eligible targeting type, supporting metrics and a reason.
- Both screening passes are represented, with duplicate recommendations removed within the same campaign.
- Protected sales drivers, ranking investments and unresolved cases are excluded from the implementation list.
- Individual exact and product targets appear separately for bid or pause review.
- The user receives a copyable implementation list and a protected-term list, even if either is empty.
- Distinguish proposed changes from completed changes. Blocking useful search terms can reduce sales, and historical spending does not establish future savings.

## Sources

1. [3 TOP Amazon PPC Ad Strategies - Amazon Advertising Hacks](https://www.youtube.com/watch?v=PRJPElT4tB8&t=30s)
   - [00:30](https://www.youtube.com/watch?v=PRJPElT4tB8&t=30s) — Download the last 30 days of search term data from Campaign Manager Reports and enable filtering for two separate performance screens.
   - [01:00](https://www.youtube.com/watch?v=PRJPElT4tB8&t=60s) — Consider bid reductions or pauses for individual exact and product targets. The example zero-sale spending limit is approximately half the selling price, or $15 for a $30 product.
   - [01:30](https://www.youtube.com/watch?v=PRJPElT4tB8&t=90s) — Filter automatic, broad, phrase and expanded ASIN rows for zero orders and spend, highlight them in yellow, then run a separate unrestricted-orders screen with example ACOS above 85%.
   - [02:00](https://www.youtube.com/watch?v=PRJPElT4tB8&t=120s) — Avoid excluding substantial sales drivers even at 85–120% ACOS. Prioritize low-sales terms with one to four orders and consolidate yellow-highlighted rows.
   - [02:30](https://www.youtube.com/watch?v=PRJPElT4tB8&t=150s) — Add negatives manually to the corresponding campaigns or use a spreadsheet macro to produce a bulk upload sheet.
2. [How We Manage PPC For 200+ Brands on Amazon Using AI & The Adlabs MCP](https://www.youtube.com/watch?v=EF-gbTLBvYM&t=0s)
   - [00:00](https://www.youtube.com/watch?v=EF-gbTLBvYM&t=0s) — Deliberate organic ranking objectives can justify tolerating high ACOS, so expensive keywords need contextual review before exclusion.

Curated from Mina Elias's public work. Not affiliated with or endorsed by Mina Elias.
