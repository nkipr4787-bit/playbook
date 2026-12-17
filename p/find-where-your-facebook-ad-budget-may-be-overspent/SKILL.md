---
name: find-where-your-facebook-ad-budget-may-be-overspent
description: "Use this playbook to audit a Facebook advertising campaign with the user. Compare how much each audience receives, how its reported returns change under incremental attribution and how frequently it sees ads. Turn the findings into a practical recommendation aligned with the advertiser’s goals."
---

# Find Where Your Facebook Ad Budget May Be Overspent

## Purpose

Help the user identify where Facebook ad spend is concentrated and whether reported returns justify that allocation. Produce a three-row audit table and a recommendation about which audience budgets deserve closer control.

## When to use

Use this when a campaign combines multiple customer types, especially when overall return on ad spend (ROAS) looks strong but new customer acquisition is a concern.

## Intake questions

Ask these questions first and wait for the user’s answers before continuing.

1. Which campaign and reporting dates should we audit, and what are its total spend, average daily spend and currency?
2. Is your main goal acquiring new customers, converting engaged prospects or retaining existing customers? What performance target do you use?
3. How are engaged audiences and existing customers currently defined in your advertiser settings, and which pixel or Klaviyo audiences are available?
4. Can you share spend, standard ROAS and incremental ROAS for the new, engaged and existing customer segments?
5. What are the reach, impressions and frequency for each segment over the same reporting period?

## Branching plan based on answers

The branch rules and “With the user:” tasks are this playbook’s adaptations, not the creator’s claims.

- **Missing audience definitions** — Start with a setup checklist. Mark segment comparisons provisional until the user can supply a reliable breakdown.
- **Acquisition priority** — Highlight the share reaching new audiences and examine whether existing customers receive disproportionate spend relative to their incremental returns.
- **Retention priority** — Evaluate existing customers against the user’s retention target and exposure data before proposing a reduction.
- **Concentrated spend and weak incremental returns** — Draft a reallocation test identifying the segment to reduce and the segment to consider funding. If the evidence is mixed, recommend holding the allocation and identify the unresolved question.
- **Missing reporting tools or metrics** — Guide the user through the reporting views and work from pasted figures, screenshots or an export. If incremental attribution is unavailable, deliver a spend and exposure audit with the incremental comparison marked unavailable.

## Step-by-step actions

1. Open Manage Advertiser Settings and check the engaged audience definition for 30-day website visitors and 90-day add-to-cart users [Source 1, 06:00]. Include the Klaviyo non-purchaser list in the example definition and use all-time purchasers from pixel and Klaviyo data for existing customers [Source 1, 06:30]. With the user: Record the actual definitions and flag missing data sources or differences from the example.
2. In the campaign report, open Breakdowns and select Audience segments to separate new, engaged and existing customers [Source 2, 01:30]. With the user: Create one row per segment and enter spend, standard ROAS, incremental ROAS, reach, impressions and frequency as the figures become available.
3. Compare combined engaged and existing customer spend with new-audience spend, as in the example of approximately $55,000 versus $73,000 [Source 2, 02:00]. With the user: Divide each segment’s spend by campaign spend, calculate the combined engaged and existing share, and compare the distribution with the stated goal.
4. Consider the campaign’s daily spending level when assessing a consolidated setup. The example discusses $10,000 or more per day as potentially suitable [Source 2, 02:30] and flags $500, $1,000 and $2,000 per day as cases of concern [Source 2, 03:00]. With the user: Record daily spend alongside the observed allocation and treat these examples as context rather than automatic decision thresholds.
5. Open the report’s column set, choose Compare attribution settings and select incremental attribution [Source 2, 03:30]. With the user: Enter the incremental ROAS beside standard ROAS for every available segment, keeping campaign scope and dates consistent.
6. Compare the two ROAS measures. In the demonstrated account, engaged audiences moved from 5.4 to 2 and existing customers from 6 to 1.3 [Source 2, 04:00], while new audiences moved from 3.3 to 1.6 [Source 2, 04:30]. With the user: Calculate each relative drop as (standard ROAS − incremental ROAS) ÷ standard ROAS × 100 when standard ROAS is positive. Identify any change in the ranking of the three audiences.
7. Examine reach, impressions and frequency together. The example recorded frequencies of 8 for engaged audiences, 14.8 for existing customers and 5 for new audiences, with new-audience reach of 1.75 million [Source 2, 05:00]. With the user: Check frequency against impressions divided by positive reach where available. Flag possible overexposure where comparatively high frequency coincides with concentrated spend and weak incremental returns.
8. Consider separate budget management for prospecting, retargeting and retention [Source 2, 06:30]. With the user: Deliver the completed table and a short recommendation to hold or test a shift in allocation. Name the affected audiences, supporting figures, relevant business target and what the user should measure before adopting the change.

## Checks / done criteria

- The audit identifies the campaign, date range, currency, daily spend and business objective.
- The table contains new, engaged and existing customer rows, with spend, spend share, both ROAS measures, relative ROAS drop, reach, impressions and frequency. Missing values are explicitly marked.
- Segment spend reconciles with the campaign total, or the discrepancy is recorded.
- The recommendation cites the user’s figures and distinguishes possible overexposure from confirmed wasted spend.
- Incremental attribution is treated as an estimate. A budget change can reduce performance, and the audit cannot guarantee additional sales or profit.
- If data is incomplete, the user receives a partial audit and a precise list of missing inputs.

## Sources

1. [The Best Facebook Ads Strategy for 2025](https://www.youtube.com/watch?v=mVfKPu6BqZw&t=360s)
   - [06:00](https://www.youtube.com/watch?v=mVfKPu6BqZw&t=360s) — Advertiser settings allow audience definitions. The example includes website visitors from 30 days and add-to-cart users from 90 days.
   - [06:30](https://www.youtube.com/watch?v=mVfKPu6BqZw&t=390s) — The engaged group includes people who never purchased, while existing customers include all-time purchasers identified through pixel and Klaviyo data.
2. [DON’T Use One Facebook Ads Campaign (Do This Instead)](https://www.youtube.com/watch?v=m7jsPB3qMIU&t=90s)
   - [01:30](https://www.youtube.com/watch?v=m7jsPB3qMIU&t=90s) — The Audience segments breakdown separates new audiences, existing customers and engaged customers.
   - [02:00](https://www.youtube.com/watch?v=m7jsPB3qMIU&t=120s) — The example spends approximately $55,000 on engaged and existing customers combined and $73,000 on new audiences.
   - [02:30](https://www.youtube.com/watch?v=m7jsPB3qMIU&t=150s) — The presenter considers consolidated campaigns potentially workable at daily spending of $10,000 or more.
   - [03:00](https://www.youtube.com/watch?v=m7jsPB3qMIU&t=180s) — The presenter highlights potential overspending on engaged and existing customers at daily budgets of $500, $1,000 and $2,000.
   - [03:30](https://www.youtube.com/watch?v=m7jsPB3qMIU&t=210s) — The report’s Compare attribution settings option provides an incremental attribution selection.
   - [04:00](https://www.youtube.com/watch?v=m7jsPB3qMIU&t=240s) — Engaged ROAS changes from 5.4 to 2 and existing customer ROAS from 6 to 1.3 under incremental attribution.
   - [04:30](https://www.youtube.com/watch?v=m7jsPB3qMIU&t=270s) — New-audience ROAS changes from 3.3 to 1.6, and the presenter favors new and engaged audiences in this example.
   - [05:00](https://www.youtube.com/watch?v=m7jsPB3qMIU&t=300s) — The example compares reach and impressions, with frequencies of 8 for engaged, 14.8 for existing and 5 for new audiences. New-audience reach is 1.75 million.
   - [06:30](https://www.youtube.com/watch?v=m7jsPB3qMIU&t=390s) — The proposed structure separates prospecting, retargeting and retention into distinct areas of campaign management.

Curated from Sam Piliero's public work. Not affiliated with or endorsed by Sam Piliero.
