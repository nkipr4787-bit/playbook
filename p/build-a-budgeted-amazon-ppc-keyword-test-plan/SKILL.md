---
name: build-a-budgeted-amazon-ppc-keyword-test-plan
description: "Use this playbook to expand Amazon advertising coverage while controlling experimental spending. Work with the chat agent to research relevant keywords, design a manageable test and evaluate results against your product economics. Reuse the tracker to replace unsuccessful keywords and find new opportunities in existing campaigns."
---

# Build a Budgeted Amazon PPC Keyword Test Plan

## Purpose

Help the user build and maintain an Amazon PPC keyword portfolio that tests both high-volume and low-volume searches. Produce a working tracker that connects each keyword to its spending limit, performance and next decision.

## When to use

Use this when launching Amazon ads, expanding keyword coverage or replacing expensive search traffic that produces too few profitable orders.

## Intake questions

Ask these questions first and wait for the user’s answers before continuing.

1. What product are you advertising, in which Amazon marketplace, and what are its selling price and distinguishing features?
2. What is your profit per sale before advertising, after product costs and marketplace fees, or your known break-even advertising cost of sales (ACoS)?
3. How much can you spend on this test in total, and what spending limit per keyword are you comfortable with?
4. Which competing products should we research, and can you provide Data Dive keyword results with search volumes or another keyword list?
5. Do you have existing campaigns? If so, can you share a search term report and current keyword match types or a bulk sheet?

## Branching plan based on answers

The branch rules and With the user: sections are this playbook’s adaptations, not the creator’s claims.

- **Research data available.** Rank relevant terms using the supplied volumes. Without Data Dive, use pasted keyword exports or competitor listing text. Mark unverified volumes as unknown and produce a provisional shortlist.
- **Known product economics.** Calculate break-even ACoS as pre-advertising profit per sale divided by selling price, expressed as a percentage. If costs are missing, prepare a test plan with profitability decisions pending.
- **Limited budget.** Reduce the first batch to fit the agreed spending limits, retaining candidates from both volume groups where possible. Put the remaining terms in a replacement queue. If spending limits are undecided, draft the shortlist without recommending a launch.
- **Existing campaigns.** Include a search-term audit and check for existing match types. For a new account, prepare an empty results tracker and defer the audit until reports are available.
- **No account or spreadsheet access.** Work from pasted rows and return Markdown tables the user can copy into a spreadsheet. Clearly distinguish proposed campaign changes from changes actually made.

## Step-by-step actions

1. Treat each Amazon keyword as a separate funnel [Source 1, 03:30]. With the user: Create a tracker with columns for keyword, search volume, intent, impressions, clicks, orders, spend, attributed sales and decision.
2. Run Data Dive research on the advertised product and competing products, selecting relevant terms from both high and low search volumes [Source 1, 04:30]. With the user: Combine the supplied results, remove duplicates, exclude searches the product cannot satisfy and rank the remaining candidates within each volume group.
3. Use five very high-volume keywords and ten very low-volume keywords as an example starting mix [Source 1, 05:00]. With the user: Choose a first batch that fits the budget, assign each term an agreed spending limit and show the combined planned exposure. Reserve unused candidates for later tests.
4. Consider lower placement for broad browsing searches and stronger visibility for specific searches with clearer purchase intent [Source 2, 10:30]. With the user: Annotate each selected term with a placement hypothesis and a short explanation based on the product features the shopper specifies.
5. Organize campaigns with one ad group and no more than five keywords as the demonstrated approach [Source 3, 06:00]. With the user: Group the selected terms into proposed campaigns, keeping their volume groups and placement hypotheses visible in the launch table.
6. Review search-term return on ad spend and click-through rate [Source 2, 11:00]. With the user: Enter available results, calculate click-through rate as clicks divided by impressions and return on ad spend as attributed sales divided by spend. Calculate ACoS as spend divided by attributed sales. Mark ratios with zero denominators as unavailable and flag spend without orders separately.
7. Retain profitable keywords, stop spending on unsuccessful terms and continue testing replacements [Source 1, 05:30]. With the user: Compare results with the agreed spending limits and break-even ACoS. Mark each row keep, stop, review or awaiting data, explain the decision and select replacements within the remaining budget.
8. Extract profitable search terms from automatic, broad and phrase campaigns [Source 1, 06:30]. Search the downloaded bulk sheet for each term and identify match types where it is absent [Source 3, 05:00]. With the user: Build a short expansion queue showing each profitable shopper query, existing match types and missing broad, phrase or exact opportunities. Prioritize candidates without duplicating existing targets.

## Checks / done criteria

- The launch table contains relevant keywords from both ends of the available volume range, or explicitly identifies missing research data.
- Every proposed launch keyword has a campaign assignment, placement hypothesis and agreed spending limit. Combined planned spending fits the test budget.
- The tracker distinguishes targeted keywords from shopper search terms and separates actual performance from hypotheses.
- Each reviewed keyword has a decision supported by its spend, orders and available profitability data. Terms without sufficient evidence remain open for review.
- The replacement queue identifies what to test next and flags any match types that still need verification.
- Advertising can consume the test budget without producing sales. The example keyword mix is optional, and spending limits in the tracker require monitoring during execution.

## Sources

1. [How to Grow Your Sales on Amazon: Step-by-Step Guide 2025](https://www.youtube.com/watch?v=qGpja4gcdjU&t=210s)
   - [03:30](https://www.youtube.com/watch?v=qGpja4gcdjU&t=210s) — Models individual Amazon keywords as separate funnels.
   - [04:30](https://www.youtube.com/watch?v=qGpja4gcdjU&t=270s) — Uses Data Dive on the seller’s product and competitors to select relevant high- and low-volume keywords.
   - [05:00](https://www.youtube.com/watch?v=qGpja4gcdjU&t=300s) — Illustrates testing five very high-volume keywords and ten very low-volume keywords.
   - [05:30](https://www.youtube.com/watch?v=qGpja4gcdjU&t=330s) — Keeps profitable keywords, stops spending on poor performers and continues testing additional terms.
   - [06:30](https://www.youtube.com/watch?v=qGpja4gcdjU&t=390s) — Extracts profitable shopper searches from automatic, broad and phrase campaigns for separate campaigns.
2. [Full Amazon PPC Guide 2025 - Beginner to Advanced Sellers](https://www.youtube.com/watch?v=UMlSU6AtWTA&t=630s)
   - [10:30](https://www.youtube.com/watch?v=UMlSU6AtWTA&t=630s) — Suggests lower placement for browsing queries and higher placement for more specific purchase-intent queries.
   - [11:00](https://www.youtube.com/watch?v=UMlSU6AtWTA&t=660s) — Uses search-term return on ad spend and click-through rate to evaluate advertising performance.
3. [3 TOP Amazon PPC Ad Strategies - Amazon Advertising Hacks](https://www.youtube.com/watch?v=PRJPElT4tB8&t=300s)
   - [05:00](https://www.youtube.com/watch?v=PRJPElT4tB8&t=300s) — Manually searches a downloaded bulk sheet for existing keyword match types to identify missing targeting opportunities.
   - [06:00](https://www.youtube.com/watch?v=PRJPElT4tB8&t=360s) — Prefers one ad group per campaign and a maximum of five keywords to limit uneven spending and impressions.

Curated from Mina Elias's public work. Not affiliated with or endorsed by Mina Elias.
