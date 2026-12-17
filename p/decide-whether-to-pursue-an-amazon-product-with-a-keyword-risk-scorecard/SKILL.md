---
name: decide-whether-to-pursue-an-amazon-product-with-a-keyword-risk-scorecard
description: "Use this playbook to evaluate one Amazon private-label product before committing inventory capital. Work with the user to build a master keyword list, uncover gaps in competitor coverage and assess whether the product offers a credible advantage within budget."
---

# Decide Whether to Pursue an Amazon Product with a Keyword Risk Scorecard

## Purpose

Help the user decide whether to pursue one Amazon private-label product. Build a compact keyword ranking matrix and a risk scorecard that connect search demand, competitive gaps, product features and capital requirements.

## When to use

Use this before ordering inventory or choosing between product ideas. Evaluate one product at a time so the same evidence can be compared across candidates.

## Intake questions

Ask these questions first and wait for the user’s answers before continuing.

1. What product and Amazon marketplace are you evaluating, and which features define a comparable product?
2. Which competing ASINs or listings have you found, and what monthly unit sales estimates do you have for them?
3. Can you access Data Dive or Helium 10 Cerebro, or can you paste keyword volumes, competitor rankings and search-result page information?
4. What is your available launch budget, expected selling price, landed unit cost, planned order quantity and replenishment lead time?
5. What product improvements are you considering, and what demand trends or supplier quotes have you already checked?

## Branching plan based on answers

The branch rules and “With the user:” tasks are this playbook’s adaptations, not the creator’s claims.

- **Data Dive available** — Use Niche Dive and the root filters. Retain the reported keyword categories and coverage figures.
- **Helium 10 available** — Build the matrix from Cerebro exports for the ten highest-unit-selling comparable products. Apply the page-based filters only where page information is available.
- **Neither tool available** — Work from pasted rows using a table in chat. If rankings, page boundaries or volumes are missing, return a partially completed matrix and identify the missing evidence. Keep the decision on hold unless known costs already rule out the product.
- **Inventory exceeds budget** — Return a no-go for the proposed order with the funding gap. Skip further research unless the user wants to evaluate a smaller order or learn from the niche.
- **Leading sellers have similar coverage but different sales** — Investigate outlier terms and listing features. Otherwise, concentrate on relevant searches that leading sellers miss.
- **A potential advantage emerges** — Include a specific feature or keyword hypothesis to validate. If the evidence remains inconclusive, recommend a hold and identify what could resolve it.

## Step-by-step actions

1. Start Data Dive with a best seller to find at least 15 similar sellers [Source 1, 01:30], or select the ten comparable products selling the most units for the Helium 10 workflow [Source 2, 06:00]. With the user: Build a shortlist showing each Amazon product identifier (ASIN), estimated monthly units, price and reason for inclusion.
2. Estimate inventory spending from landed cost and intended sales volume [Source 1, 03:00], then account for replenishment time when judging whether the budget is sufficient [Source 1, 03:30]. With the user: Multiply the planned opening quantity by landed unit cost, add known launch expenses and compare the total with available cash. Show the remaining budget or shortfall and flag missing costs.
3. In Data Dive, inspect the 15 products automatically selected by fit score [Source 1, 06:00], check for omitted fast sellers [Source 1, 06:30] and restore relevant ones before running Dive [Source 1, 07:00]. Alternatively, retrieve indexed keywords and positions through Cerebro reverse-ASIN lookups [Source 3, 08:30], using a minimum word count of one and organic match type [Source 3, 11:30]. With the user: Assemble one row per keyword with search volume and one ranking column per ASIN. Show a compact preview and distinguish missing data from confirmed absence.
4. Remove terms where no selected competitor appears on either of the first two pages and separate the remaining terms into master, residue and outlier groups [Source 1, 08:00]. Apply the master-list minimums of 450 searches and 30% relevancy [Source 1, 09:00], measuring relevancy as the percentage of selected competitors on page one [Source 1, 09:30]. With the user: Calculate each row’s page-one count divided by the full competitor count. Show the qualifying rows and totals. Keep other surviving terms together for review if the export lacks residue and outlier labels.
5. Count competitors covering at least 80% of search volume [Source 1, 10:00] and distinguish page-one keyword coverage from search-volume coverage [Source 4, 02:30]. With the user: For each ASIN, divide the summed volume of its page-one master keywords by total master-list volume. Display that percentage beside its share of master keywords on page one, estimated units and strongest uncovered terms.
6. Test whether each root phrase independently describes the product, as cat tree does while cat alone does not [Source 1, 11:30]. In Data Dive, select only the two leading relevant roots to read their combined volume share [Source 1, 24:00], then examine Google Trends and Amazon search-volume trends [Source 1, 13:30]. With the user: Group phrases by meaningful product names, report the root count and top-two share, and record the observed trend and period. For manual calculations, count each matching keyword once across the two roots to avoid double-counting overlaps.
7. Investigate outlier volume when similar master-list coverage leaves a sales gap unexplained [Source 1, 14:30]. Review relevant Spanish searches and reject overly broad terms [Source 1, 17:00], then check whether an included feature explains unexpected rankings, as a hammock did for a cat tower [Source 1, 20:30]. With the user: Compare the leading listings against the most promising uncovered terms. Record the keyword, volume, competing ASIN, observed feature and a testable explanation for the gap.
8. Mark four or more relevant roots as positive [Source 1, 22:30], over 80% of volume concentrated in the top two roots as negative [Source 1, 23:00] and more than 100 relevant keywords exceeding 450 searches as positive [Source 1, 23:30]. Check supplier pricing against product size and order quantity [Source 1, 25:30] and include freight, handling, labeling and advertising expenses in the profitability estimate [Source 5, 02:30]. With the user: Produce a scorecard with evidence, favorable signals, risks and unknowns. Combine it with the budget calculation, competitor coverage, trend and proposed advantage to recommend go, no-go or hold, followed by the most useful next check.

## Checks / done criteria

- The user can inspect the competitor set, keyword matrix and a worked relevancy calculation. Any sample-only analysis is labeled as partial.
- The master list includes terms at exactly 450 searches when relevancy qualifies. The positive scorecard count uses terms strictly above 450.
- The scorecard shows relevant root count, top-two volume share, qualifying keyword count, competitor coverage, trend, estimated launch cash and potential differentiation. Missing values remain unknown.
- Coverage percentages use the same master list and denominator across competitors. An empty list produces an unavailable coverage figure.
- The recommendation explains the decisive evidence without inventing score weights. A go means further validation is justified. A no-go identifies the blocking issue. A hold names the evidence still needed.
- Search volume and ranking estimates cannot establish actual sales attribution or guarantee profit. Inventory, advertising and fulfillment costs can change the decision.

## Sources

1. [Why Most Amazon Sellers Pick Wrong Products (And How Not To)](https://www.youtube.com/watch?v=ZCs49v-gbjA&t=90s)
   - [01:30](https://www.youtube.com/watch?v=ZCs49v-gbjA&t=90s) — Data Dive uses a best seller to locate at least 15 similar selling products.
   - [03:00](https://www.youtube.com/watch?v=ZCs49v-gbjA&t=180s) — The inventory example multiplies intended unit volume by estimated landed cost and excludes marketing.
   - [03:30](https://www.youtube.com/watch?v=ZCs49v-gbjA&t=210s) — Replenishment delays can require additional opening inventory and make a product unaffordable.
   - [06:00](https://www.youtube.com/watch?v=ZCs49v-gbjA&t=360s) — Sorting by fit score reveals the 15 automatically selected competitors.
   - [06:30](https://www.youtube.com/watch?v=ZCs49v-gbjA&t=390s) — The selection is reviewed for relevance and omitted high-volume sellers.
   - [07:00](https://www.youtube.com/watch?v=ZCs49v-gbjA&t=420s) — A strong seller is restored before running Dive to retrieve competitor keyword rankings.
   - [08:00](https://www.youtube.com/watch?v=ZCs49v-gbjA&t=480s) — Terms with no competitor on the first two pages are discarded before separating master, residue and outlier keywords.
   - [09:00](https://www.youtube.com/watch?v=ZCs49v-gbjA&t=540s) — The demonstrated master list uses minimums of 450 search volume and 30% relevancy.
   - [09:30](https://www.youtube.com/watch?v=ZCs49v-gbjA&t=570s) — Relevancy measures the percentage of comparable competitors ranking on page one.
   - [10:00](https://www.youtube.com/watch?v=ZCs49v-gbjA&t=600s) — The overview counts competitors ranked across at least 80% of search volume.
   - [11:30](https://www.youtube.com/watch?v=ZCs49v-gbjA&t=690s) — A relevant root should identify the product independently, illustrated by cat tree versus cat.
   - [13:30](https://www.youtube.com/watch?v=ZCs49v-gbjA&t=810s) — Google Trends and Amazon search-volume trends help assess whether demand is expanding or shrinking.
   - [14:30](https://www.youtube.com/watch?v=ZCs49v-gbjA&t=870s) — The example investigates outlier volume to explain different sales estimates despite similar master-list coverage.
   - [17:00](https://www.youtube.com/watch?v=ZCs49v-gbjA&t=1020s) — The outlier review accepts relevant Spanish terms and rejects generic accessory searches.
   - [20:30](https://www.youtube.com/watch?v=ZCs49v-gbjA&t=1230s) — A competitor listing includes a hammock that helps explain its hammock-related rankings.
   - [22:30](https://www.youtube.com/watch?v=ZCs49v-gbjA&t=1350s) — Four or more relevant roots receive a positive assessment.
   - [23:00](https://www.youtube.com/watch?v=ZCs49v-gbjA&t=1380s) — More than 80% of volume concentrated in the two leading roots receives a negative assessment.
   - [23:30](https://www.youtube.com/watch?v=ZCs49v-gbjA&t=1410s) — More than 100 relevant master-list keywords above 450 search volume receive a positive assessment.
   - [24:00](https://www.youtube.com/watch?v=ZCs49v-gbjA&t=1440s) — Selecting only the two leading roots in Data Dive displays their combined search-volume percentage.
   - [25:30](https://www.youtube.com/watch?v=ZCs49v-gbjA&t=1530s) — Alibaba supplier prices vary with product size and order quantity.
2. [Part 3: How to Find Products to Sell for Amazon Private Label - Keyword Research Master Keyword List](https://www.youtube.com/watch?v=mLv-kEU3yCE&t=360s)
   - [06:00](https://www.youtube.com/watch?v=mLv-kEU3yCE&t=360s) — The Helium 10 analysis selects the ten comparable products with the highest unit sales and collects their keyword positions.
3. [Amazon Private Label Keyword and Product Research In 2020 (NEW Strategy)](https://www.youtube.com/watch?v=_jsoVjXb-ms&t=510s)
   - [08:30](https://www.youtube.com/watch?v=_jsoVjXb-ms&t=510s) — Cerebro reverse-ASIN lookups retrieve indexed keywords and ranking positions.
   - [11:30](https://www.youtube.com/watch?v=_jsoVjXb-ms&t=690s) — The demonstrated settings retain single-word searches and select organic match type.
4. [Selling on Amazon Data, What is a Master Keyword List™ How to Find Products for Amazon Private Label](https://www.youtube.com/watch?v=S6z4kiBw8Mk&t=150s)
   - [02:30](https://www.youtube.com/watch?v=S6z4kiBw8Mk&t=150s) — The demonstration distinguishes the percentage of keywords covered from the percentage of search volume covered on page one.
5. [Amazon FBA Product Research 2021 - Top 5 DEADLY Mistakes That Will Destroy Your Amazon FBA Business](https://www.youtube.com/watch?v=1Wky6R3RcDM&t=150s)
   - [02:30](https://www.youtube.com/watch?v=1Wky6R3RcDM&t=150s) — Freight, third-party handling, relabeling and advertising expenses affect estimated net profitability.

Curated from Brandon M. Young's public work. Not affiliated with or endorsed by Brandon M. Young.
